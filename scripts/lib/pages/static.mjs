/* About, sources, contact, privacy, legal notice, 404 and offline pages. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { html, inline, raw } from '../html.mjs';
import { icon } from '../icons.mjs';
import { linker, breadcrumb, breadcrumbLd, basePath, publisherLd, sitePath, linkMode } from '../layout.mjs';
import { t, formatDate } from '../strings.mjs';
import { guidePath } from './concours.mjs';
import { appPrivacyTitle, appPrivacyContent } from './app-privacy.mjs';
import { monetagEnabled } from '../monetag.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');

/* Placeholder for the "last updated" line of the legal pages. build.mjs leaves
   it out of the page hash and replaces it with the date of the page's last real
   change (docs/lastmod.json), so the date only moves when the text does. */
export const UPDATED_SLOT = '<!--cm:updated-->';

function simplePage(site, lang, slug, title, description, blocks, extra = {}) {
  const pfx = lang === 'ar' ? 'ar/' : '';
  const p = `${pfx}${slug}/index.html`;
  const link = linker(p);
  const crumbs = [[pfx, t(lang, 'home')], [`${pfx}${slug}/`, extra.crumb || title]];
  return {
    path: p, lang, title, description, alternate: `${lang === 'ar' ? '' : 'ar/'}${slug}/`, updated: extra.updated,
    jsonld: [breadcrumbLd(site, crumbs), ...(extra.jsonld || [])], noSearch: extra.noSearch, scripts: extra.scripts, section: extra.section,
    body: html`${breadcrumb(lang, link, crumbs)}<div class="container narrow" style="padding-bottom:40px"><header class="page-head"><h1>${extra.h1 || title}</h1>${extra.lead ? html`<p class="lead">${extra.lead}</p>` : ''}${extra.showUpdated ? raw(UPDATED_SLOT) : ''}</header>
${blocks(link, pfx)}</div>`,
  };
}

const P = (s) => html`<p>${inline(s)}</p>`;
const UL = (a) => html`<ul>${a.map((s) => html`<li>${inline(s)}</li>`)}</ul>`;
const H2 = (s) => html`<h2>${s}</h2>`;


export function buildStaticPages(site, all, lang, banks) {
  const ar = lang === 'ar';
  const pages = [];
  const repoIssues = `${site.repoUrl}/issues`;
  const nq = Object.values(banks).reduce((s, b) => s + b.length, 0);

  // About: publisher (brand-first, owner's decision of 22 Nov 2026), method,
  // non-affiliation. Organization JSON-LD in full, AboutPage pointing to it.
  const pub = site.publisher;
  const mail = `[${pub.email}](mailto:${pub.email})`;
  const aboutUrl = `${site.siteUrl}/${sitePath(`${ar ? 'ar/' : ''}a-propos/`)}`;
  pages.push(simplePage(site, lang, 'a-propos',
    ar ? 'من نحن ومنهجيتنا' : 'À propos de Concours Maroc et méthode de vérification',
    ar ? 'Concours Maroc دليل مستقل ومجاني للمباريات بالمغرب تنشره Novanest ATLAS بالدار البيضاء: الناشر ومنهجية إعداد المحتوى والتواصل.' : "Concours Maroc, guide indépendant et gratuit des concours au Maroc édité par Novanest ATLAS (Casablanca) : éditeur, méthode de vérification, contact.",
    (link, pfx) => ar ? html`${P('Concours Maroc دليل **مستقل ومجاني** موجه إلى الحاصلين على البكالوريا والمترشحين بمستوى البكالوريا الذين يستعدون لمباراة بالمغرب. ويجمع، لكل مباراة، شروط الولوج وطريقة الانتقاء والاختبارات وعدد المقاعد المعروف والأجندة، مع تمارين ملائمة. وتنشره **Novanest ATLAS**.')}
${H2('الناشر')}${P('**فريق التحرير – Novanest ATLAS** — ناشر مستقل للتطبيقات التعليمية ومنصات التحضير للامتحانات والمباريات، مقره في الدار البيضاء، المغرب.')}
${P(`الموقع: [novanest-atlas.net](${pub.website}) — للتواصل: ${mail}`)}${linkMode() === 'app' ? '' : P(`وتنشر Novanest ATLAS أيضًا [تطبيق Concours Maroc على أندرويد](${link(pfx + 'application/')}).`)}
${H2('منهجية إعداد المحتوى')}${P('تُعدّ الأسئلة التدريبية والأدلة بشكل مستقل، انطلاقًا من الأطر العمومية للاختبارات: إعلانات المباريات، وبطاقات توصيف الاختبارات، والبرامج والنصوص الرسمية، وتُحدَّث مع كل دورة.')}${UL([
  '**المصادر الأولية أولًا**: الإعلانات الرسمية للمؤسسات، والمنصات العمومية (Cursus Sup، بوابات التوظيف) والنصوص المنشورة.',
  '**معلومة مؤرخة وموثقة المصدر**: تشير كل بطاقة إلى الدورة التي تم التحقق منها وتسرد مصادرها. وكل رقم لا تتداوله إلا الصحافة أو المواقع المتخصصة يُشار إليه على هذا الأساس.',
  '**أسئلة أصلية**: الأسئلة التدريبية، وعددها ' + nq + '، محررة ومراجعة خصيصًا للموقع؛ وهي تحاكي مستوى الاختبارات وأسلوبها دون نسخ مواضيع رسمية.',
  '**تحديث حسب كل دورة**: تُراجع البطاقات قبل كل حملة تسجيل. ويُميَّز بين التواريخ القادمة والتقديرات.',
])}
${H2('إخلاء مسؤولية')}${P('هذا الموقع (maroc-concour.com) منصة تعليمية مستقلة تابعة لـ Novanest ATLAS، ولا يرتبط بأي وزارة أو مؤسسة حكومية أو جهة رسمية منظمة للمباريات أو الامتحانات، ولا بأي قوة أمنية أو مؤسسة عسكرية أو مؤسسة مذكورة. ولا تُستعمل أسماء المباريات إلا لوصف المحتوى. **وحده الإعلان الرسمي لكل دورة هو المعتمد.**')}
${H2('الإبلاغ عن خطأ')}${P(`تغيّر تاريخ أو نُشرت عتبة؟ أبلغنا بذلك عبر صفحة [الاتصال](${link(pfx + 'contact/')}) أو على ${mail}. وكل تصحيح يتم التحقق منه يُدمج بسرعة.`)}`
      : html`${P("Concours Maroc est un guide **indépendant et gratuit** pour les bacheliers et les candidats de niveau bac qui préparent un concours au Maroc. Il réunit, pour chaque concours, les conditions d'accès, le mode de sélection, les épreuves, le nombre de places connu et le calendrier, avec un entraînement adapté. Il est édité par **Novanest ATLAS**.")}
${H2('Éditeur')}${P("**Équipe éditoriale Novanest ATLAS** — Éditeur indépendant d'applications éducatives et de plateformes de préparation aux examens et concours, basé à Casablanca, Maroc.")}
${P(`Site : [novanest-atlas.net](${pub.website}) — Contact : ${mail}`)}${linkMode() === 'app' ? '' : P(`Novanest ATLAS publie aussi [l'application Android Concours Maroc](${link(pfx + 'application/')}).`)}
${H2('Comment le contenu est vérifié')}${P("Les questions d'entraînement et les guides sont recherchés et rédigés de façon indépendante à partir des cadres publics des épreuves : avis de concours, fiches de description des épreuves, programmes et textes officiels. Ils sont mis à jour à chaque session.")}${UL([
  "**Sources primaires d'abord** : avis officiels des établissements, plateformes publiques (Cursus Sup, portails de recrutement) et textes publiés.",
  '**Information datée et sourcée** : chaque fiche indique la session vérifiée et liste ses sources. Un chiffre relayé uniquement par la presse ou des sites spécialisés est signalé comme tel.',
  "**Questions originales** : les " + nq + " questions d'entraînement sont rédigées et relues pour le site ; elles reproduisent le niveau et le style des épreuves sans copier de sujets officiels.",
  "**Mise à jour par session** : les fiches sont revues avant chaque campagne d'inscription. Les dates à venir sont distinguées des estimations.",
])}
${H2('Non-affiliation')}${P("Ce site (maroc-concour.com) est une ressource éducative indépendante éditée par Novanest ATLAS et n'est affilié à aucun ministère, organisme public ou centre d'examen officiel, ni à aucune force de sécurité, institution militaire ou établissement cité. Les noms des concours ne sont utilisés que pour décrire le contenu. **Seul l'avis officiel de chaque session fait foi.**")}
${H2('Signaler une erreur')}${P(`Une date a changé, un seuil est publié ? Signalez-le depuis la page [contact](${link(pfx + 'contact/')}) ou à ${mail}. Chaque correction vérifiée est intégrée rapidement.`)}`,
    {
      crumb: ar ? 'من نحن' : 'À propos',
      updated: '2026-11-22',
      jsonld: [
        { '@context': 'https://schema.org', '@type': 'AboutPage', url: aboutUrl, inLanguage: lang, name: ar ? 'من نحن ومنهجيتنا' : 'À propos de Concours Maroc', about: { '@id': `${site.siteUrl}/#publisher` }, publisher: { '@id': `${site.siteUrl}/#publisher` } },
        publisherLd(site, lang, true),
      ],
    }));

  pages.push(simplePage(site, lang, 'contact',
    ar ? 'اتصل بنا وصحّح معلومة' : 'Contact et signalement d’erreur',
    ar ? 'راسل Concours Maroc لتصحيح معلومة أو اقتراح مباراة.' : 'Contacter Concours Maroc : signaler une erreur, une nouvelle date ou proposer un concours à ajouter.',
    () => html`${P(ar ? 'لتصحيح معلومة أو اقتراح إضافة، يرجى ذكر الصفحة المعنية والمصدر الرسمي (رابط الإعلان).' : "Pour signaler une erreur ou proposer un ajout, indiquez la page concernée et, si possible, le lien vers l'avis officiel.")}
<form class="cform" id="contact-form" data-key="${site.contactKey || ''}" novalidate>
<div class="cf-row">
<div class="field"><label for="cf-name">${ar ? 'الاسم' : 'Votre nom'} <small class="cf-opt">${ar ? '(اختياري)' : '(facultatif)'}</small></label><input id="cf-name" name="name" type="text" autocomplete="name" maxlength="80"></div>
<div class="field"><label for="cf-email">${ar ? 'البريد الإلكتروني' : 'Votre e-mail'} <small class="cf-opt">${ar ? '(اختياري، لنتمكن من الرد)' : '(facultatif, pour vous répondre)'}</small></label><input id="cf-email" name="email" type="email" autocomplete="email" maxlength="120" inputmode="email" dir="ltr"></div>
</div>
<div class="field"><label for="cf-topic">${ar ? 'الموضوع' : 'Objet'}</label><select id="cf-topic" name="topic">${(ar
  ? [['erreur', 'خطأ في معلومة أو سؤال'], ['ajout', 'اقتراح مباراة أو إضافة'], ['probleme', 'مشكلة في الموقع أو التطبيق'], ['autre', 'موضوع آخر']]
  : [['erreur', 'Une erreur dans une fiche ou un QCM'], ['ajout', 'Proposer un concours ou un ajout'], ['probleme', "Un problème sur le site ou l'application"], ['autre', 'Autre chose']]
).map(([v, l]) => html`<option value="${v}">${l}</option>`)}</select></div>
<div class="field"><label for="cf-msg">${ar ? 'الرسالة' : 'Message'}</label><textarea id="cf-msg" name="message" rows="7" maxlength="5000" required></textarea></div>
<input class="cf-hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">
<div class="cf-send"><button class="btn" type="submit">${icon('pen')} ${ar ? 'إرسال الرسالة' : 'Envoyer le message'}</button><p class="cf-status" role="status" aria-live="polite"></p></div>
</form>
${P(ar ? 'يمكنك أيضًا فتح بلاغ عام على GitHub:' : 'Vous pouvez aussi ouvrir un signalement public sur GitHub :')}
<div class="btn-row"><a class="btn ghost" href="${repoIssues}" rel="noopener" target="_blank">${icon('doc')} ${ar ? 'فتح بلاغ على GitHub' : 'Ouvrir un signalement sur GitHub'}</a></div>
${P(ar ? 'لا نجيب عن طلبات النتائج الفردية: النتائج تُنشر فقط على المنصات الرسمية.' : "Nous ne pouvons pas répondre aux questions sur un dossier individuel : les résultats sont publiés uniquement par les plateformes officielles.")}`,
    { crumb: ar ? 'اتصل بنا' : 'Contact', scripts: ['assets/js/contact.js'], section: 'navContact' }));

  pages.push(simplePage(site, lang, 'confidentialite',
    ar ? 'سياسة الخصوصية' : 'Politique de confidentialité',
    ar ? 'كيف يتعامل Concours Maroc مع بياناتك: لا حساب، والتقدم محفوظ على جهازك فقط.' : 'Comment Concours Maroc traite vos données : pas de compte, progression enregistrée uniquement sur votre appareil.',
    (link, pfx) => ar ? html`${P('لا يطلب الموقع إنشاء حساب ولا يجمع هويتك. يُحفظ تقدمك في التمرين (النتائج، المفضلة، الملاحظات، البرنامج) في المتصفح على جهازك فقط عبر localStorage، ويمكنك حذفه من الإعدادات.')}
${site.adsenseClient ? html`${H2('الإعلانات (Google AdSense)')}${P('يعرض الموقع إعلانات تقدمها Google AdSense لتمويل تشغيله. يستعمل مزودون خارجيون، من بينهم Google، ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع أو لمواقع أخرى. وتتيح ملفات تعريف الارتباط الإعلانية لـ Google وشركائها عرض إعلانات بناءً على زياراتك لهذا الموقع و/أو لمواقع أخرى على الإنترنت. وقد تستعمل شبكات إعلانية أخرى معتمدة من Google ملفات تعريف الارتباط بدورها.')}
${P('يمكنك إيقاف الإعلانات المخصصة من [إعدادات الإعلانات في Google](https://www.google.com/settings/ads)، أو إيقاف ملفات تعريف الارتباط الخاصة بالمزودين الآخرين عبر [www.aboutads.info](https://www.aboutads.info/choices). عندما يفرض القانون ذلك، يُعرض عليك طلب موافقة من Google. للمزيد: [كيف تستعمل Google المعلومات المستقاة من المواقع الشريكة](https://policies.google.com/technologies/partner-sites).')}` : ''}
${monetagEnabled(site) ? html`${H2('الإعلانات (Monetag)')}${P('تعرض بعض صفحات الموقع أيضًا إعلانات تقدمها **Monetag** بصيغتين فقط: بطاقة صغيرة أعلى الشاشة (In-Page Push) وإعلان وسط الصفحة يُغلق بزر «إغلاق» (Vignette). لا نستعمل النوافذ المنبثقة ولا إشعارات Monetag. يظهر إعلان الوسط مرة واحدة على الأكثر كل ' + (Number(site.monetag.vignetteHours) || 12) + ' ساعة، ولا يظهر أبدًا في أول صفحة تفتحها ولا في صفحات التمرين. قد تستعمل Monetag ملفات تعريف الارتباط وعنوان IP لعرض الإعلانات وقياسها. هذه الإعلانات ليست صادرة عن Concours Maroc ولا عن أي إدارة: الروابط الرسمية في الموقع معروضة دائمًا تحت عنوان «روابط رسمية».')}` : ''}
${H2('قياس الزيارات')}${P(site.ga4 ? 'يستعمل الموقع Google Analytics 4 لقياس عدد الزيارات والصفحات الأكثر استعمالًا والنقرات نحو التطبيق على Google Play بشكل مجمّع (عبر ملفات تعريف الارتباط). لا يحتفظ Google Analytics 4 بعناوين IP، ولا تُرسل إليه هويتك ولا أجوبتك. يمكنك رفض هذا القياس عبر [إضافة إلغاء الاشتراك في Google Analytics](https://tools.google.com/dlpage/gaoptout).' : 'لا يستعمل الموقع حاليًا أي أداة لقياس الزيارات، وستُحدَّث هذه الصفحة إن تغير ذلك.')}
${site.pushAlerts ? html`${H2('التنبيهات عبر الإشعارات')}${P('إذا فعّلت تنبيهات مباراة ما، يرسل إلينا متصفحك **عنوان اشتراك** تقنيًا تقدمه خدمة الإشعارات الخاصة به (Google أو Mozilla أو Apple أو Microsoft)، مع لائحة المباريات المختارة ولغة الموقع. لا شيء غير ذلك: لا اسم ولا رقم ولا بريد إلكتروني. يُستعمل فقط لإرسال تذكيرات هذه المباريات، ويُحذف فور إيقاف آخر تنبيه أو تلقائيًا عندما يلغيه المتصفح. الاستضافة والتخزين لدى Cloudflare.')}` : ''}
${H2('تطبيق أندرويد')}${P(`لتطبيق Concours Maroc على أندرويد [سياسة خصوصية خاصة به](${link(pfx + 'application/confidentialite/')}) (الإعلانات والموافقة والقراءة بصوت مرتفع).`)}
${site.contactKey ? html`${H2('نموذج الاتصال')}${P('عند إرسال رسالة عبر [نموذج الاتصال](' + link(pfx + 'contact/') + ')، تُرسَل رسالتك (واسمك وبريدك الإلكتروني إن ذكرتهما) عبر خدمة Web3Forms إلى بريدنا. نستعملها فقط لقراءة رسالتك والرد عليها، ولا نشاركها مع أحد. ذكر الاسم والبريد اختياري.')}` : ''}
${H2('حقوقك')}${P('وفقًا للقانون 09-08 المتعلق بحماية الأشخاص الذاتيين تجاه معالجة المعطيات ذات الطابع الشخصي، يمكنك التواصل معنا عبر صفحة الاتصال.')}`
      : html`${P("Concours Maroc ne demande **aucun compte** et ne collecte pas votre identité. Votre progression d'entraînement (scores, favoris, notes, planning, checklist) est enregistrée **uniquement dans votre navigateur** (localStorage). Vous pouvez l'exporter ou l'effacer à tout moment depuis les réglages de l'entraînement.")}
${site.adsenseClient ? html`${H2('Publicité (Google AdSense)')}${P("Le site affiche des annonces fournies par **Google AdSense** pour financer son fonctionnement. Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces en fonction de vos visites précédentes sur ce site ou sur d'autres sites. Grâce aux cookies publicitaires, Google et ses partenaires adaptent les annonces à vos visites sur ce site et/ou sur d'autres sites Internet. D'autres réseaux publicitaires certifiés par Google peuvent aussi utiliser des cookies.")}
${P("Vous pouvez désactiver la publicité personnalisée dans les [paramètres des annonces Google](https://www.google.com/settings/ads), ou refuser les cookies d'autres fournisseurs sur [www.aboutads.info](https://www.aboutads.info/choices). Lorsque la réglementation l'exige, un formulaire de consentement de Google vous est présenté. En savoir plus : [comment Google utilise les informations des sites partenaires](https://policies.google.com/technologies/partner-sites).")}` : ''}
${monetagEnabled(site) ? html`${H2('Publicité (Monetag)')}${P("Certaines pages affichent aussi des annonces fournies par **Monetag**, sous deux formes seulement : une petite carte en haut de l’écran (In-Page Push) et une annonce au centre de la page qui se ferme avec « Fermer » (Vignette). Nous n’utilisons ni pop-up, ni pop-under, ni notifications Monetag. L’annonce centrale s’affiche au plus une fois toutes les " + (Number(site.monetag.vignetteHours) || 12) + " heures, jamais sur la première page ouverte ni pendant l’entraînement. Monetag peut utiliser des cookies et votre adresse IP pour diffuser et mesurer ses annonces. Ces annonces ne viennent ni de Concours Maroc ni d’une administration : les liens officiels du site sont toujours présentés sous le titre « Liens officiels ».")}` : ''}
${H2('Mesure d’audience')}${P(site.ga4 ? "Le site utilise **Google Analytics 4** pour mesurer sa fréquentation de façon agrégée : pages vues, concours préparés, séances lancées et terminées, clics vers l’application sur Google Play (cookies de mesure). Google Analytics 4 ne conserve pas les adresses IP ; ni votre identité ni vos réponses ne lui sont envoyées. Vous pouvez refuser cette mesure avec le [module de désactivation de Google Analytics](https://tools.google.com/dlpage/gaoptout)." : "Le site n'utilise actuellement aucun outil de mesure d'audience ; cette page sera mise à jour si cela change.")}
${site.pushAlerts ? html`${H2('Alertes par notification')}${P("Si vous activez les alertes d'un concours, votre navigateur nous transmet une **adresse d'abonnement** technique, fournie par son service de notifications (Google, Mozilla, Apple ou Microsoft), avec la liste des concours choisis et la langue du site. Rien d'autre : ni nom, ni numéro, ni e-mail. Elle sert uniquement à vous envoyer les rappels de ces concours. Elle est supprimée dès que vous désactivez la dernière alerte, ou automatiquement quand le navigateur l'annule. Vous pouvez aussi bloquer les notifications du site dans les réglages du navigateur.")}` : ''}
${H2('Hébergement')}${P("Le site est hébergé par Cloudflare Pages (Cloudflare, Inc.), qui peut conserver des journaux techniques (adresse IP) pour des raisons de sécurité. Les abonnements aux alertes sont stockés chez Cloudflare (Workers KV).")}
${site.contactKey ? html`${H2('Formulaire de contact')}${P("Lorsque vous écrivez avec le [formulaire de contact](" + link(pfx + 'contact/') + "), votre message (et, si vous les indiquez, votre nom et votre adresse e-mail) est transmis par le service d'envoi **Web3Forms** jusqu'à notre boîte de réception. Il sert uniquement à lire votre message et à vous répondre ; il n'est partagé avec personne. Le nom et l'e-mail sont facultatifs.")}` : ''}
${H2('Application Android')}${P(`L'application Android Concours Maroc a sa propre [politique de confidentialité](${link(pfx + 'application/confidentialite/')}) (publicité, consentement, lecture à voix haute).`)}
${H2('Vos droits')}${P("Conformément à la loi n° 09-08 relative à la protection des personnes physiques à l'égard du traitement des données à caractère personnel, vous pouvez nous contacter pour toute question via la page contact.")}`,
    { crumb: ar ? 'الخصوصية' : 'Confidentialité', showUpdated: true }));

  pages.push(simplePage(site, lang, 'application/confidentialite',
    appPrivacyTitle(lang),
    ar ? 'سياسة خصوصية تطبيق Concours Maroc على أندرويد: بدون حساب، تقدم محفوظ على الهاتف، إعلانات Google AdMob وطلب الموافقة.' : "Confidentialité de l'application Android Concours Maroc : pas de compte, progression gardée sur le téléphone, publicité Google AdMob et consentement.",
    (link) => appPrivacyContent(site, lang, link),
    { crumb: ar ? 'خصوصية التطبيق' : 'Application' }));

  pages.push(simplePage(site, lang, 'mentions-legales',
    ar ? 'إشعار قانوني' : 'Mentions légales',
    ar ? 'الإشعار القانوني لموقع Concours Maroc: الناشر، الاستضافة، المسؤولية والملكية الفكرية.' : 'Mentions légales du site Concours Maroc : éditeur, hébergement, responsabilité et propriété intellectuelle.',
    (link, pfx) => ar ? html`${H2('الناشر')}${P(`موقع Concours Maroc (maroc-concour.com) تنشره **${pub.name}**، ${pub.description.ar.replace(/^ناشر/, 'وهو ناشر')}`)}
${P(`الموقع: [novanest-atlas.net](${pub.website}) — البريد الإلكتروني: ${mail} — أو عبر [صفحة الاتصال](${link(pfx + 'contact/')}).`)}
${H2('الاستضافة')}${P('Cloudflare Pages — Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107، الولايات المتحدة الأمريكية.')}
${H2('المسؤولية')}${P('تُقدَّم المعلومات على سبيل الإرشاد ويتم التحقق منها بعناية، غير أن شروط المباريات وتواريخها وصيغها تتغير. **وحده الإعلان الرسمي الصادر عن الجهة المنظمة هو المعتمد.** ولا يتحمل Concours Maroc مسؤولية أي قرار يُتخذ بالاعتماد على الموقع وحده.')}
${H2('الملكية الفكرية')}${P('النصوص والأسئلة التدريبية والأدوات والرسوم في الموقع إبداعات أصلية. ولا يُستعمل أي شعار أو رمز رسمي. وتعود العلامات وأسماء المؤسسات المذكورة إلى أصحابها.')}`
      : html`${H2('Éditeur')}${P(`Le site Concours Maroc (maroc-concour.com) est édité par **${pub.name}**, ${pub.description.fr.charAt(0).toLowerCase()}${pub.description.fr.slice(1)}`)}
${P(`Site : [novanest-atlas.net](${pub.website}) — E-mail : ${mail} — ou la [page contact](${link(pfx + 'contact/')}).`)}
${H2('Hébergement')}${P('Cloudflare Pages — Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.')}
${H2('Responsabilité')}${P("Les informations sont fournies à titre indicatif et vérifiées avec soin, mais les conditions, dates et formats des concours évoluent. **Seul l'avis officiel publié par l'organisme organisateur fait foi.** Concours Maroc ne peut être tenu responsable d'une décision prise sur la seule base du site.")}
${H2('Propriété intellectuelle')}${P("Les textes, questions d'entraînement, outils et visuels du site sont des créations originales. Aucun logo ni emblème officiel n'est utilisé. Les marques et noms d'établissements cités appartiennent à leurs titulaires.")}`,
    { crumb: ar ? 'إشعار قانوني' : 'Mentions légales', showUpdated: true }));

  // Sources page: every external source cited by the guides + question sources
  const qs = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/sources.json'), 'utf8'));
  pages.push(simplePage(site, lang, 'sources',
    ar ? 'المصادر المعتمدة' : 'Sources utilisées par Concours Maroc',
    ar ? 'لائحة المصادر الرسمية والمراجع المستعملة في الأدلة والأسئلة.' : 'Liste des sources officielles et références utilisées pour les fiches concours et les questions d’entraînement, avec dates de consultation.',
    (link, pfx) => html`${all.filter((c) => (c.sources || []).length || (c.official || []).length).map((c) => html`<h2><a href="${link(guidePath(c, lang))}">${(c[lang] || c.fr).short}</a></h2><ul class="sources">${[...(c.official || []).map((o) => ({ title: o.label, url: o.url })), ...(c.sources || [])].map((s) => html`<li><a href="${s.url}" rel="noopener nofollow" target="_blank">${s.title}</a>${s.date ? html` <small class="muted">(${s.date})</small>` : ''}</li>`)}</ul>`)}
<h2>${ar ? 'مصادر الأسئلة' : "Sources des questions d'entraînement"}</h2><ul class="sources">${qs.sources.map((s) => html`<li>${s.url ? html`<a href="${s.url}" rel="noopener nofollow" target="_blank">${s.title}</a>` : s.title} <small class="muted">— ${s.org}</small></li>`)}</ul>`,
    { crumb: ar ? 'المصادر' : 'Sources' }));

  // 404 + offline (FR only; Cloudflare Pages serves /404.html)
  if (!ar) {
    const link = linker('404.html');
    const B = basePath(site);
    pages.push({
      path: '404.html', lang, title: 'Page introuvable', description: 'Cette page n’existe pas ou a été déplacée.', noindex: true, noSearch: true, noAds: true, absolute: true,
      body: html`<div class="container narrow" style="padding:50px 20px 60px;text-align:center"><div class="state"><div class="st-star" style="width:56px;height:56px;margin:0 auto 16px;background:var(--accent);clip-path:var(--star)"></div></div>
<h1>Page introuvable</h1><p class="lead">La page demandée n’existe pas ou a changé d’adresse. Essayez la recherche ou l’un de ces liens.</p>
<div class="btn-row" style="justify-content:center"><a class="btn" href="${B}fr/">Accueil</a><a class="btn ghost" href="${B}concours/">Tous les concours</a><a class="btn ghost" href="${B}entrainement/">Entraînement</a></div>
<p class="muted" style="margin-top:20px" lang="ar" dir="rtl">الصفحة غير موجودة. <a href="${B}">العودة إلى الرئيسية</a></p></div>`,
    });
    pages.push({
      path: 'offline.html', lang, title: 'Hors ligne', description: 'Vous êtes hors ligne.', noindex: true, noSearch: true, noAds: true,
      body: html`<div class="container narrow" style="padding:50px 20px;text-align:center"><h1>Vous êtes hors ligne</h1><p class="lead">Cette page n'a pas encore été enregistrée sur votre appareil. L'entraînement reste disponible s'il a déjà été ouvert une fois.</p><a class="btn" href="${link('entrainement/')}">Ouvrir l'entraînement</a></div>`,
    });
  }
  return pages;
}
