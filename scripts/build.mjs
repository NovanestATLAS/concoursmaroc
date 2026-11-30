#!/usr/bin/env node
/* Concours Maroc — static site generator (zero dependencies, Node >= 18).
 *
 *   node scripts/build.mjs          build everything into docs/
 *   node scripts/build.mjs --check  build into a temp dir and fail if docs/ is stale
 *
 * Sources: content/ (guides, concours, questions), src/ (css, js, i18n, img).
 * Output:  docs/ — served as-is by GitHub Pages ("Deploy from a branch", /docs).
 */
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

import site from '../content/site.mjs';
import { layout, sitePath } from './lib/layout.mjs';
import { monetagAdsTxt } from './lib/monetag.mjs';
import { buildGuide, buildDirectory, guidePath } from './lib/pages/concours.mjs';
import { buildHome } from './lib/pages/home.mjs';
import { buildToolsPages } from './lib/pages/tools.mjs';
import { buildPracticePage } from './lib/pages/practice.mjs';
import { buildQcmPages } from './lib/pages/qcm.mjs';
import { buildGuidesPages } from './lib/pages/guides.mjs';
import { buildStaticPages, UPDATED_SLOT } from './lib/pages/static.mjs';
import { html, raw } from './lib/html.mjs';
import { t, formatDate } from './lib/strings.mjs';
import { buildAppLanding } from './lib/pages/app-landing.mjs';
import { loadQuestionBanks } from './lib/questions.mjs';
import { checkBanks } from './lib/math.mjs';
import { dataFiles, searchIndex } from './lib/data.mjs';
import { sitemapXml, robotsTxt, manifestJson } from './lib/seo.mjs';
import { alertsData } from './lib/alerts.mjs';
import { GROUPS, SUBJECTS, BAC } from '../content/taxonomy.mjs';
import { CALENDAR } from '../content/calendar.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const OUT = CHECK ? fs.mkdtempSync(path.join(os.tmpdir(), 'cm-build-')) : path.join(ROOT, 'docs');

function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.name === 'package.json') continue; // vendor/katex: Node module type only
    if (entry.isDirectory()) copyDir(s, d);
    else { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(s, d); }
  }
}

async function loadConcours() {
  const dir = path.join(ROOT, 'content/concours');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort();
  const list = [];
  for (const f of files) {
    const mod = await import(pathToFileURL(path.join(dir, f)).href);
    const c = mod.default;
    if (!c || !c.id) throw new Error(`content/concours/${f}: missing default export or id`);
    if (`${c.id}.mjs` !== f) throw new Error(`content/concours/${f}: id "${c.id}" must match the file name`);
    list.push(c);
  }
  return list.sort((a, b) => a.order - b.order);
}

function footerLinks(all) {
  const pick = (lang, level, n) => all.filter((c) => c[lang] && (Array.isArray(level) ? level.includes(c.level) : c.level === level))
    .slice(0, n).map((c) => [guidePath(c, lang), c[lang].short]);
  const tools = (lang) => {
    const p = lang === 'ar' ? 'ar/' : '';
    const L = lang === 'ar'
      ? ['حاسبة نقطة البكالوريا', 'التوجيه بعد البكالوريا', 'أجندة المباريات', 'برنامج المراجعة', 'لائحة الوثائق', 'محاكي سلم التنقيط']
      : ['Calcul note du bac', 'Orientation après le bac', 'Calendrier des concours', 'Planning de révision', 'Checklist du dossier', 'Simulateur de barème QCM'];
    return ['calcul-note-bac', 'orientation-apres-bac', 'calendrier-concours', 'planning-revision', 'checklist-dossier', 'simulateur-qcm']
      .map((s, i) => [`${p}outils/${s}/`, L[i]]);
  };
  return {
    fr: { postbac: pick('fr', ['postbac', 'bac2'], 9), niveauBac: pick('fr', 'bac', 8), tools: tools('fr') },
    ar: { postbac: pick('ar', ['postbac', 'bac2'], 9), niveauBac: pick('ar', 'bac', 8), tools: tools('ar') },
  };
}

function stripTags(s) { return String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }

async function main() {
  const t0 = Date.now();
  // Sitemap <lastmod>: a page keeps the date of its last real change. The
  // previous build's fingerprints are read before docs/ is cleared.
  const LASTMOD_FILE = 'lastmod.json';
  let prevLastmod = {};
  try { prevLastmod = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs', LASTMOD_FILE), 'utf8')); } catch (e) { /* first build */ }
  if (!CHECK && fs.existsSync(OUT)) fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });

  // Cache-busting token for CSS/JS URLs (changes whenever an asset changes).
  // src/app/ belongs to the Android app only and is left out.
  const ah = crypto.createHash('sha256');
  (function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(dir, e.name);
      if (full === path.join(ROOT, 'src', 'app')) continue;
      if (e.isDirectory()) walk(full); else ah.update(fs.readFileSync(full));
    }
  })(path.join(ROOT, 'src'));
  site.assetVersion = ah.digest('hex').slice(0, 10);

  const all = await loadConcours();
  const banks = loadQuestionBanks(path.join(ROOT, 'content/questions'));
  checkBanks(banks); // every $...$ formula must be valid LaTeX
  const links = footerLinks(all);
  const pages = [];
  const add = (p) => { if (p) pages.push(p); };

  for (const lang of site.languages) {
    add(buildHome(site, all, lang, banks));
    add(buildDirectory(site, all, lang));
    for (const c of all) add(buildGuide(site, c, lang, all, banks));
    buildToolsPages(site, all, lang).forEach(add);
    add(buildPracticePage(site, all, lang, banks));
    buildQcmPages(site, all, lang, banks).forEach(add);
    (await buildGuidesPages(site, all, lang, ROOT, banks)).forEach(add);
    buildStaticPages(site, all, lang, banks).forEach(add);
    add(buildAppLanding(site, lang, all, banks));
  }

  // Last real change of each page: unchanged content keeps its previous date,
  // changed content gets the editorial date (site.updated).
  const lastmod = {};
  for (const p of pages) {
    const body = String(p.body);
    const h = crypto.createHash('sha1').update(`${p.title}\n${p.description}\n${body.replace(UPDATED_SLOT, '')}`).digest('hex').slice(0, 16);
    const prev = prevLastmod[p.path];
    p.updated = prev && prev.h === h ? prev.d : (p.updated || site.updated);
    lastmod[p.path] = { h, d: p.updated };
    // Legal pages show the date of their last real change (static.mjs UPDATED_SLOT).
    if (body.includes(UPDATED_SLOT)) p.body = raw(body.replace(UPDATED_SLOT, String(html`<p class="updated"><span>${t(p.lang, 'updated')} ${formatDate(p.updated, p.lang)}</span></p>`)));
  }
  write(LASTMOD_FILE, JSON.stringify(lastmod, null, 0));

  // Render pages
  const seen = new Set();
  for (const p of pages) {
    if (seen.has(p.path)) throw new Error(`Duplicate page path: ${p.path}`);
    seen.add(p.path);
    write(sitePath(p.path), layout(site, p, links));
  }

  // Static assets
  copyDir(path.join(ROOT, 'src/css'), path.join(OUT, 'assets/css'));
  copyDir(path.join(ROOT, 'src/js'), path.join(OUT, 'assets/js'));
  copyDir(path.join(ROOT, 'src/img'), path.join(OUT, 'assets/img'));
  copyDir(path.join(ROOT, 'src/fonts'), path.join(OUT, 'assets/fonts'));
  copyDir(path.join(ROOT, 'src/vendor'), path.join(OUT, 'assets/vendor')); // KaTeX
  copyDir(path.join(ROOT, 'src/root'), OUT); // favicon, icons, etc.

  // Data for the practice app and the tools, search indexes
  const { files: data, manifest } = dataFiles(site, all, banks, ROOT);
  for (const [rel, content] of Object.entries(data)) write(rel, content);
  copyDir(path.join(ROOT, 'src/i18n'), path.join(OUT, 'data/i18n'));
  for (const lang of site.languages) write(`assets/search-${lang}.json`, searchIndex(pages, lang));
  // Alerts (push/api.mjs reads it): concours, calendar entries and their texts.
  write('data/alertes.json', alertsData(site, all));
  // Cloudflare Pages: only /api/* runs the Functions (functions/), the rest
  // stays plain static files.
  write('_routes.json', JSON.stringify({ version: 1, include: ['/api/*'], exclude: [] }));

  // SEO files
  write('sitemap.xml', sitemapXml(site, pages));
  write('robots.txt', robotsTxt(site));
  write('manifest.webmanifest', manifestJson(site));
  write('.nojekyll', '');
  // Arabic is the default language: the Arabic home page moved from /ar/ to /
  // (the French one is /fr/, see sitePath in scripts/lib/layout.mjs).
  write('_redirects', ['/ar / 301', '/ar/ / 301', ''].join('\n'));
  if (site.customDomain) write('CNAME', `${site.customDomain}\n`);
  if (site.indexNowKey) write(`${site.indexNowKey}.txt`, site.indexNowKey);
  // Cloudflare Pages response headers (ignored by other hosts). CSS and JS are
  // linked with ?v=<hash of src/>, so browsers may keep them; files fetched
  // without that token (search index, question banks, sw.js) stay short-lived.
  write('_headers', [
    '/assets/css/*', '  Cache-Control: public, max-age=2592000',
    '/assets/js/*', '  Cache-Control: public, max-age=604800',
    '/assets/fonts/*', '  Cache-Control: public, max-age=31536000, immutable',
    '/assets/vendor/*', '  Cache-Control: public, max-age=31536000, immutable',
    '/assets/img/*', '  Cache-Control: public, max-age=604800',
    '/data/*', '  Cache-Control: public, max-age=3600',
    // live content of the Android app: the manifest is checked each time, the
    // packs have their hash in their name
    '/app/live/manifest.json', '  Cache-Control: no-cache',
    '/app/ads.json', '  Cache-Control: no-cache',
    '/app/annonce.json', '  Cache-Control: no-cache',
    '/app/live/packs/*', '  Cache-Control: public, max-age=31536000, immutable',
    '/sw.js', '  Cache-Control: no-cache',
    '/*', '  X-Content-Type-Options: nosniff', '  Referrer-Policy: strict-origin-when-cross-origin',
    '',
  ].join('\n'));
  // Announcement popup of the Android app (src/app/js/notices.js), edited in
  // content/app-annonce.json; GitHub Pages serves it with CORS open.
  const annonce = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/app-annonce.json'), 'utf8'));
  write('app/annonce.json', JSON.stringify({ annonces: annonce.annonces || [] }));
  // content/app-ads.json: interstitial rules of the Android app (read by
  // src/app/js/app.js, bounded in ads-service.js). Only the rule keys travel.
  const adRules = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/app-ads.json'), 'utf8'));
  write('app/ads.json', JSON.stringify(Object.fromEntries(['minGapMs', 'maxGapMs', 'setQuestions', 'betweenQuestions']
    .filter((k) => k in adRules).map((k) => [k, adRules[k]]))));
  // Live content of the Android app (src/app/js/live.js): its pages and data,
  // rendered for the app, published with every build, so that a change of the
  // content reaches the installed apps without a new version on Google Play.
  execFileSync(process.execPath, [path.join(ROOT, 'scripts/build-app.mjs'), '--live', OUT], { stdio: ['ignore', CHECK ? 'ignore' : 'inherit', 'inherit'] });
  if (site.adsenseClient) {
    // AdSense (site) and AdMob (Android app) share the publisher ID: ads.txt
    // for the site, app-ads.txt for the app when this domain is the
    // developer website of its Google Play listing.
    const sellers = `google.com, ${site.adsenseClient.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`;
    // Monetag runs on the website only: its lines go to ads.txt, not app-ads.txt.
    write('ads.txt', sellers + monetagAdsTxt(site).map((l) => l + '\n').join(''));
    write('app-ads.txt', sellers);
  }

  // Service worker: precache the shell, version = hash of every output file.
  const hash = crypto.createHash('sha256');
  const files = [];
  (function walk(dir) {
    for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) walk(full);
      else { files.push(path.relative(OUT, full).split(path.sep).join('/')); hash.update(fs.readFileSync(full)); }
    }
  })(OUT);
  const version = hash.digest('hex').slice(0, 12);
  const precache = files.filter((f) => /^(assets\/(css|js)\/|assets\/fonts\/.*\.woff2$|assets\/vendor\/katex\/(katex\.min\.(js|css)|fonts\/.*\.woff2)$|data\/(manifest|concours|outils|sources)\.json|data\/i18n\/|favicon\.svg|manifest\.webmanifest|entrainement\/index\.html|ar\/entrainement\/index\.html|index\.html|fr\/index\.html|offline\.html)/.test(f));
  const sw = fs.readFileSync(path.join(ROOT, 'src/sw.template.js'), 'utf8')
    .replace('__VERSION__', version)
    .replace('__PRECACHE__', JSON.stringify(precache));
  write('sw.js', sw);

  if (CHECK) {
    const stale = compareDirs(OUT, path.join(ROOT, 'docs'));
    fs.rmSync(OUT, { recursive: true, force: true });
    if (stale.length) {
      console.error(`docs/ is out of date (${stale.length} files differ), run "npm run build":\n  ` + stale.slice(0, 20).join('\n  '));
      process.exit(1);
    }
    console.log('docs/ is up to date.');
    return;
  }
  console.log(`Built ${pages.length} pages, ${manifest.totalQuestions} questions in ${Date.now() - t0} ms → docs/`);
}

function compareDirs(a, b) {
  const list = (dir) => {
    const out = [];
    (function walk(d) {
      if (!fs.existsSync(d)) return;
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const full = path.join(d, e.name);
        if (e.isDirectory()) walk(full); else out.push(path.relative(dir, full));
      }
    })(dir);
    return out.sort();
  };
  const la = list(a), lb = list(b);
  const diff = new Set();
  const sb = new Set(lb);
  for (const f of la) {
    if (!sb.has(f)) { diff.add(f); continue; }
    if (!fs.readFileSync(path.join(a, f)).equals(fs.readFileSync(path.join(b, f)))) diff.add(f);
  }
  const sa = new Set(la);
  for (const f of lb) if (!sa.has(f)) diff.add(f);
  return [...diff];
}

main().catch((e) => { console.error(e); process.exit(1); });

export { stripTags };
