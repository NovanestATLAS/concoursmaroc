/* Page shell: <head> (SEO, social, structured data), header, footer. */
import { html, raw, esc } from './html.mjs';
import { icon, logo } from './icons.mjs';
import { t } from './strings.mjs';
import { appBadge } from './pages/app-landing.mjs';
import { navCta, appBanner, footerStore, appLive } from './app-funnel.mjs';
import { monetagHead } from './monetag.mjs';

/* Relative prefix from a page (site-relative output path) to the site root. */
export function rootOf(pagePath) {
  const clean = pagePath.replace(/index\.html$/, '').replace(/[^/]+\.html$/, '');
  const depth = clean.split('/').filter(Boolean).length;
  return depth === 0 ? './' : '../'.repeat(depth);
}

/* Link mode. "site" (default): relative links between static pages.
 * "app" (Cordova build, scripts/build-app.mjs): every page is a route of the
 * single-page shell ("#/concours/ensa/") and assets are addressed from the
 * www root with the folder names of the app (css/, js/, img/, data/, i18n/). */
let LINK_MODE = 'site';
export function setLinkMode(mode) { LINK_MODE = mode; }
export function linkMode() { return LINK_MODE; }

/* Link to a screen of the trainer ('' = its home, 'mock', 'setup'…), optionally
   for one concours. Website: entrainement/?concours=ensa#/mock; app (routes of
   the shell): #/entrainement/mock?concours=ensa. */
export function practiceHref(link, pfx, screen = '', concours = '') {
  const q = concours ? `?concours=${concours}` : '';
  const base = link(`${pfx}entrainement/`);
  return LINK_MODE === 'app' ? `${base}${screen}${q}` : `${base}${q}${screen ? `#/${screen}` : ''}`;
}

const APP_ASSET_MAP = [
  [/^assets\/css\//, 'css/'],
  [/^assets\/js\//, 'js/'],
  [/^assets\/img\//, 'img/'],
  [/^assets\/search-/, 'data/search-'],
  [/^data\/i18n\//, 'i18n/'],
];
export function appAsset(target) {
  const t = String(target || '').replace(/^\//, '');
  for (const [re, rep] of APP_ASSET_MAP) if (re.test(t)) return t.replace(re, rep);
  return t;
}
export function isAssetPath(target) {
  const p = String(target || '').replace(/^\//, '').split(/[?#]/)[0];
  if (/^(assets|data)\//.test(p)) return true;
  if (/\.html$/.test(p)) return false;
  return /\.[a-z0-9]+$/i.test(p);
}

/* Arabic is the default language of the website (owner's decision, 19 Nov 2026):
 * the Arabic home page is the site root and the French home page is /fr/.
 * Every other page keeps its address ('ar/…' in Arabic, no prefix in French),
 * so pages are still written with those source paths ('' = French home,
 * 'ar/' = Arabic home) and only the website output swaps the two homes;
 * the Android app keeps its own routes. /ar/ redirects to / (docs/_redirects).
 * Takes a source path (with an optional ?query or #hash), returns the
 * published one. Call it once per path: it is not idempotent. */
export function sitePath(target) {
  if (LINK_MODE === 'app') return target;
  const m = String(target == null ? '' : target).match(/^([^?#]*)(.*)$/);
  const p = m[1];
  if (p === '' || p === 'index.html') return 'fr/' + p + m[2];
  if (p === 'ar' || p === 'ar/') return m[2];
  if (p === 'ar/index.html') return 'index.html' + m[2];
  return target;
}

/* Builds a relative link from the current page to a site-relative target. */
export function linker(pagePath) {
  if (LINK_MODE === 'app') {
    return (target) => {
      const tgt = String(target || '').replace(/^\//, '');
      if (isAssetPath(tgt)) return appAsset(tgt);
      return '#/' + tgt.replace(/index\.html(?=$|[?#])/, '');
    };
  }
  const root = rootOf(sitePath(pagePath));
  return (target) => {
    const tgt = sitePath(String(target || '').replace(/^\//, ''));
    const out = (root === './' ? '' : root) + tgt;
    return out === '' ? './' : out;
  };
}

export function basePath(site) {
  const p = new URL(site.siteUrl + '/').pathname;
  return p.endsWith('/') ? p : p + '/';
}

function absUrl(site, path) {
  const p = sitePath(String(path || '').replace(/^\//, '')).replace(/index\.html$/, '');
  return `${site.siteUrl}/${p}`;
}

const NAV = {
  fr: [
    ['concours/', 'navConcours'],
    ['entrainement/', 'navPractice'],
    ['outils/', 'navTools'],
    ['outils/calendrier-concours/', 'navCalendar'],
    ['guides/', 'navGuides'],
    ['contact/', 'navContact'],
  ],
  ar: [
    ['ar/concours/', 'navConcours'],
    ['ar/entrainement/', 'navPractice'],
    ['ar/outils/', 'navTools'],
    ['ar/outils/calendrier-concours/', 'navCalendar'],
    ['ar/guides/', 'navGuides'],
    ['ar/contact/', 'navContact'],
  ],
};

function header(lang, link, page, site) {
  const nav = NAV[lang] || NAV.fr;
  const altHref = page.alternate != null ? link(page.alternate) : link(lang === 'ar' ? '' : 'ar/');
  const homeHref = link(lang === 'ar' ? 'ar/' : '');
  return html`<header class="site-header">
  <div class="container bar">
    <a class="brand" href="${homeHref}" aria-label="Concours Maroc — ${t(lang, 'home')}">${logo(34)}<span>Concours <b>Maroc</b></span></a>
    <nav class="nav" id="site-nav" aria-label="${lang === 'ar' ? 'التنقل الرئيسي' : 'Navigation principale'}">
      ${nav.map(([href, key]) => html`<a href="${link(href)}"${page.section === key ? raw(' aria-current="page"') : ''}>${t(lang, key)}</a>`)}
      ${navCta(site, lang)}
    </nav>
    <div class="hdr-tools">
      <a class="hdr-btn hdr-lang" href="${altHref}" hreflang="${lang === 'ar' ? 'fr' : 'ar'}" lang="${lang === 'ar' ? 'fr' : 'ar'}" title="${t(lang, 'langSwitchLabel')}" aria-label="${t(lang, 'langSwitchLabel')}"><span class="ls-long">${t(lang, 'langSwitch')}</span><span class="ls-short" aria-hidden="true">${lang === 'ar' ? 'FR' : 'ع'}</span></a>
      <div class="search-wrap">
        <button class="hdr-btn" type="button" id="search-btn" aria-expanded="false" aria-controls="search-panel" aria-label="${t(lang, 'search')}">${icon('search')}</button>
        <div class="search-panel" id="search-panel" role="search">
          <label class="visually-hidden" for="search-input">${t(lang, 'search')}</label>
          <input id="search-input" type="search" autocomplete="off" placeholder="${t(lang, 'searchPlaceholder')}">
          <ul class="search-results" id="search-results"></ul>
        </div>
      </div>
      <button class="hdr-btn" type="button" id="theme-btn" aria-label="${t(lang, 'theme')}">${icon('moon')}</button>
      <button class="hdr-btn menu-btn" type="button" id="menu-btn" aria-expanded="false" aria-controls="site-nav" aria-label="${t(lang, 'menu')}">${icon('menu')}</button>
    </div>
  </div>
</header>`;
}

function footer(lang, link, site, footerLinks) {
  const p = lang === 'ar' ? 'ar/' : '';
  const col = (title, items) => html`<div><h2>${title}</h2><ul>${items.map(([href, label]) => html`<li><a href="${link(href)}">${label}</a></li>`)}</ul></div>`;
  return html`<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${link(p)}">${logo(32)}<span>Concours <b>Maroc</b></span></a>
        <p>${t(lang, 'footerAbout')}</p>
        ${appLive(site) ? footerStore(site, lang) : appBadge(site, lang, link)}
      </div>
      ${col(t(lang, 'footerConcours'), footerLinks.postbac)}
      ${col(t(lang, 'footerSecurity'), footerLinks.niveauBac)}
      ${col(t(lang, 'footerTools'), footerLinks.tools)}
      ${col(t(lang, 'footerSite'), [
        [`${p}a-propos/`, t(lang, 'about')],
        ...(site.androidApp ? [[`${p}application/`, lang === 'ar' ? 'تطبيق أندرويد' : 'Application Android']] : []),
        [`${p}sources/`, t(lang, 'sourcesPage')],
        [`${p}contact/`, t(lang, 'contact')],
        [`${p}confidentialite/`, t(lang, 'privacy')],
        [`${p}mentions-legales/`, t(lang, 'legal')],
      ])}
    </div>
    <div class="footer-bottom">
      <span>© ${site.updated.slice(0, 4)} Concours Maroc · ${t(lang, 'rights')} ${t(lang, 'notAffiliated')}</span>
      <span>${t(lang, 'disclaimerShort')}</span>
    </div>
  </div>
</footer>`;
}

/* page = {
 *   path: 'concours/ensa/index.html', lang, title, description, h1?,
 *   alternate: 'ar/concours/ensa/' (site-relative path of the other language),
 *   section: 'navConcours', jsonld: [objects], body: Raw, scripts: ['assets/js/x.js'],
 *   styles: ['assets/css/x.css'], ogImage: 'assets/og/x.png', noindex, type: 'article'|'website',
 *   noAds (no AdSense or Monetag script: AdSense allows no ads on pages without content),
 *   noMonetag (no Monetag script on this page; see monetag.mjs for the pages always without)
 * } */

/* Pages that never load the AdSense script, whatever page.noAds says. AdSense
 * policy forbids ads on screens without publisher content or used for
 * navigation, and auto ads cannot be kept away from answer buttons: contact,
 * legal, privacy, about and sources pages, the app download page, the
 * practice engine and the timed simulator, and the guides / tools / QCM hubs
 * (lists of links). Rejected for "Low value content" on 28 Nov 2026. */
const NO_ADSENSE = /^(ar\/)?(?:(?:entrainement|application|contact|confidentialite|mentions-legales|a-propos|sources|outils\/simulateur-qcm)\/|(?:guides|outils|qcm)\/index\.html$)/;

export function layout(site, page, footerLinks) {
  const lang = page.lang || 'fr';
  const root = page.absolute ? basePath(site) : rootOf(sitePath(page.path));
  const link = page.absolute ? ((target) => root + sitePath(String(target || '').replace(/^\//, ''))) : linker(page.path);
  const canonical = absUrl(site, page.path);
  const altLang = lang === 'ar' ? 'fr' : 'ar';
  const altUrl = page.alternate != null ? absUrl(site, page.alternate) : null;   // '' = French home
  const arUrl = lang === 'ar' ? canonical : altUrl;   // x-default: Arabic, the default language
  const ogImage = absUrl(site, page.ogImage || 'assets/img/og/concours-maroc.png');
  // The brand is appended only when the whole title stays within 60 characters (what search results show).
  const fullTitle = page.titleFull || (page.title.includes('Concours Maroc') || page.title.length + 17 > 60 ? page.title : `${page.title} | Concours Maroc`);
  const jsonld = (page.jsonld || []).filter(Boolean);

  // Theme, then the device classes of the app funnel (app-funnel.mjs): Android
  // banner, no Google Play links on iPhone/iPad, banner closed less than 14 days
  // ago. The banner waits for the 3rd page viewed: a first visit stays on the site.
  const themeInit = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('cm.theme');if(!t||t==='auto'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.setAttribute('data-theme',t)}catch(e){}try{var u=navigator.userAgent||'';if(/Android/i.test(u))d.classList.add('is-android');if(/iPhone|iPad|iPod/i.test(u)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))d.classList.add('is-ios');var b=+localStorage.getItem('cm.appbanner')||0;if(b&&Date.now()-b<12096e5)d.classList.add('appbanner-off');var n=(+localStorage.getItem('cm.pv')||0)+1;localStorage.setItem('cm.pv',n);if(n<3)d.classList.add('appbanner-off')}catch(e){}})();`;

  // Arabic home (the site root): a visitor who picked French with the language
  // button (cm.lang, set by site.js) goes on to the French home. First visits
  // and crawlers, which keep no storage, get the Arabic home.
  const langPref = linkMode() === 'site' && page.path === 'ar/index.html'
    ? raw(`<script>try{if(localStorage.getItem('cm.lang')==='fr')location.replace('fr/'+location.search+location.hash)}catch(e){}</script>\n`) : '';

  const ga = site.ga4 ? raw(`<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(site.ga4)}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(site.ga4)}');</script>`) : '';
  const ads = site.adsenseClient && !page.noAds && !NO_ADSENSE.test(page.path || '') ? raw(`<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(site.adsenseClient)}" crossorigin="anonymous"></script>`) : '';

  return `<!DOCTYPE html>
${html`<html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}" data-root="${root}" data-lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${langPref}<title>${fullTitle}</title>
<meta name="description" content="${page.description}">
${page.noindex ? raw('<meta name="robots" content="noindex, follow">') : raw('<meta name="robots" content="index, follow, max-image-preview:large">')}
<link rel="canonical" href="${canonical}">
${altUrl ? html`<link rel="alternate" hreflang="${lang}" href="${canonical}">
<link rel="alternate" hreflang="${altLang}" href="${altUrl}">
<link rel="alternate" hreflang="x-default" href="${arUrl}">` : html`<link rel="alternate" hreflang="${lang}" href="${canonical}">`}
<meta name="theme-color" content="${site.themeColor}">
<meta name="color-scheme" content="light dark">
<meta property="og:type" content="${page.type === 'article' ? 'article' : 'website'}">
<meta property="og:site_name" content="Concours Maroc">
<meta property="og:locale" content="${lang === 'ar' ? 'ar_MA' : 'fr_MA'}">
<meta property="og:title" content="${page.ogTitle || page.title}">
<meta property="og:description" content="${page.description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
${page.type === 'article' ? html`<meta property="article:modified_time" content="${page.updated || site.updated}">` : ''}
${site.googleSiteVerification ? html`<meta name="google-site-verification" content="${site.googleSiteVerification}">` : ''}
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${root}favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${root}apple-touch-icon.png">
<link rel="manifest" href="${root}manifest.webmanifest">
<link rel="preload" href="${root}assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${lang === 'ar' ? html`<link rel="preload" href="${root}assets/fonts/readex-pro-arabic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>` : ''}
<link rel="stylesheet" href="${root}assets/css/concours-maroc.css?v=${site.assetVersion || '1'}">
${(page.styles || []).map((s) => html`<link rel="stylesheet" href="${root}${s}?v=${site.assetVersion || '1'}">`)}
<script>${raw(themeInit)}</script>
${jsonld.map((o) => raw(`<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`))}
${ga}${ads}${monetagHead(site, page)}
</head>
<body${page.bodyClass ? raw(` class="${esc(page.bodyClass)}"`) : ''}>
<a class="skip-link" href="#main">${t(lang, 'skip')}</a>
${page.noAppBanner ? '' : appBanner(site, lang, link)}
${header(lang, link, page, site)}
<main id="main">
${page.body}
</main>
${footer(lang, link, site, footerLinks[lang] || footerLinks.fr)}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="${root}assets/js/site.js?v=${site.assetVersion || '1'}" defer></script>
${(page.scripts || []).map((s) => html`<script src="${root}${s}?v=${site.assetVersion || '1'}" defer></script>`)}
</body>
</html>`}
`;
}

export function breadcrumb(lang, link, items) {
  return html`<nav class="breadcrumb container" aria-label="${lang === 'ar' ? 'مسار التصفح' : "Fil d'Ariane"}"><ol>
${items.map(([href, label], i) => html`<li>${i < items.length - 1 ? html`<a href="${link(href)}">${label}</a>` : html`<span aria-current="page">${label}</span>`}</li>`)}
</ol></nav>`;
}

/* Publisher of the site as a schema.org Organization (content/site.mjs
 * `publisher`). Short form (name, url, @id) for the author/publisher of a page;
 * full form (logo, email, address, contact point, sameAs) on the home and About
 * pages, which other pages point to through the same @id. */
export function publisherLd(site, lang, full = false) {
  const pub = site.publisher;
  const id = `${site.siteUrl}/#publisher`;
  const logo = { '@type': 'ImageObject', url: `${site.siteUrl}/assets/img/concours-maroc-logo-512.png`, width: 512, height: 512 };
  const base = { '@type': 'Organization', '@id': id, name: pub.name, url: pub.website || `${site.siteUrl}/` };
  if (!full) return { ...base, logo };
  return {
    '@context': 'https://schema.org', ...base, logo,
    description: pub.description[lang] || pub.description.fr,
    email: pub.email,
    address: { '@type': 'PostalAddress', addressLocality: pub.locality, addressCountry: pub.country },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email: pub.email, availableLanguage: ['French', 'Arabic'] }],
    brand: { '@type': 'Brand', name: site.name, logo: logo.url },
    ...(pub.sameAs && pub.sameAs.length ? { sameAs: pub.sameAs } : {}),
  };
}

export function breadcrumbLd(site, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([href, label], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: label,
      item: `${site.siteUrl}/${sitePath(String(href).replace(/^\//, '')).replace(/index\.html$/, '')}`,
    })),
  };
}

export function faqLd(faq, lang) {
  if (!faq || !faq.length) return null;
  const strip = (s) => String(s).replace(/\*\*|\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: lang,
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: strip(f.q),
      acceptedAnswer: { '@type': 'Answer', text: strip(f.a) },
    })),
  };
}
