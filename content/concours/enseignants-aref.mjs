/* Concours de recrutement des enseignants du primaire : accès au cycle de
 * qualification des cadres enseignants des CRMEF (jusqu'en 2023 : concours
 * des cadres des AREF). Faits vérifiés le 2026-10-19 à partir des relais
 * cités dans `sources`. Session de novembre 2026 (vérifiée le 2026-11-08) :
 * annonce du 3 novembre (reproduite par Alwadifa-Maroc, PDF sur men.gov.ma),
 * annonce complémentaire du 4 novembre (places portées à 17 953), calendrier
 * de l'annexe 2 relayé par Le Matin. Les fiches officielles (PDF) n'ont pas pu
 * être lues, d'où les mentions « relayé » sur les durées et coefficients.
 * 2026-11-23 : bilan des candidatures (301 373 au 20 novembre, communiqué du
 * ministère du 22 novembre relayé par Hespress et Alyaoum24).
 * 2026-11-28 : listes des admis à l'écrit publiées le 25 novembre (124 971
 * candidats, sept par place au lieu de six), écrit tenu le 28 novembre
 * (Hespress FR, 25 et 28 novembre) ; candidatures des cadres spécialistes
 * closes le 25 novembre.
 * 2026-11-29 : listes des convoqués aux épreuves pratiques d'EPS publiées par
 * académie à partir du 28 novembre (liens par AREF relayés par Alwadifa-Maroc).
 * 2026-11-30 : bilan de l'écrit (communiqué du ministère du 29 novembre relayé
 * par Hespress FR (MAP), Hespress et Le360) : 108 411 présents sur 125 009
 * convoqués (86,72 %), 463 cas de fraude, fuites de sujets sous enquête.
 * 2026-12-01 : cadres spécialistes, délai du 30 novembre passé ; listes des
 * convoqués à l'écrit annoncées à partir du 30 novembre (aucun relais ne les
 * donnait encore le 1er décembre), recours les 1er et 2 décembre, écrit le
 * 5 décembre (calendrier de l'annonce du ministère).
 * 2026-12-03 : cadres spécialistes, listes des convoqués à l'écrit publiées
 * le 2 décembre sur men.gov.ma (une par académie, plus un avis donnant
 * l'horaire de l'écrit), deux jours après la date de l'annonce (Barlamane et
 * Nichane, 2 décembre ; liens par académie relayés par Alwadifa-Maroc) ;
 * recours propres à chaque académie (liens de l'Oriental et de Marrakech-Safi
 * relayés) ; écrit toujours le 5 décembre. men.gov.ma reste illisible depuis
 * le bac à sable : l'horaire de l'écrit n'a pas été lu. Enseignants : aucun
 * changement au calendrier (résultats de l'écrit attendus le 9 décembre,
 * Hespress du 1er décembre).
 * 2026-12-04 : cadres spécialistes, horaire de l'écrit du 5 décembre relayé
 * par Wadifaprepa et Alouadifa (2 décembre, d'après l'horaire officiel en PDF
 * lié depuis men.gov.ma, illisible depuis le bac à sable) : les trois
 * spécialités composent de 8 h 30 à 11 h 30 (épreuve de 3 h) puis de 14 h 30
 * à 16 h 30 (épreuve de 2 h). Les deux relais concordent.
 * 2026-12-06 : cadres spécialistes, l'écrit du 5 décembre est passé (aucun
 * report relayé, aucun bilan publié) : la fiche annonce désormais les
 * résultats de l'écrit le 11 décembre (calendrier de l'annonce, toujours
 * repris par Orientation-Chabab et Tawjih.pro le 2 et le 5 décembre), puis
 * l'oral du 16 au 23 décembre. Enseignants : résultats de l'écrit toujours
 * attendus le 9 décembre.
 * 2026-12-14 : enseignants, résultats de l'écrit et listes des convoqués à
 * l'oral publiés par académie le jeudi 10 décembre, un jour après la date du
 * calendrier (Dreamjob et Tawjihnet, 10-11 décembre) ; oral toujours du 14
 * au 23 décembre, résultats définitifs à partir du 29 décembre. Cadres
 * spécialistes : résultats de l'écrit et listes des convoqués à l'oral
 * publiés par académie à partir du samedi 12 décembre (Rabat-Salé-Kénitra et
 * Dakhla-Oued Ed-Dahab d'abord, selon Dreamjob ; Alwadifa-Club, 12 décembre),
 * oral du 16 au 23 décembre. men.gov.ma reste illisible depuis le bac à sable :
 * aucun bilan chiffré n'a été relayé. */
export default {
  id: 'enseignants-aref',
  updated: '2026-12-14',
  order: 61,
  group: 'enseignement',
  level: 'bac3',
  type: 'public',
  icon: 'pen',
  bac: [],
  seuils: null,
  age: { max: 40, ref: 'exam', at: { fr: '40 ans au plus à la date du concours (session de novembre 2026)', ar: '40 سنة على الأكثر في تاريخ المباراة (دورة نونبر 2026)' } },
  published: '2026-10-19',
  practice: {
    subjects: ['primaire', 'education', 'arabe', 'francais', 'calcul'],
    mock: {
      minutes: 120,
      sections: [
        { subjects: ['arabe'], count: 8 },
        { subjects: ['francais'], count: 8 },
        { subjects: ['calcul'], count: 8 },
        { subjects: ['primaire'], count: 25 },
        { subjects: ['education'], count: 15 },
      ],
      scoring: { correct: 1, wrong: -1, blank: 0 },
      official: false,
    },
    difficulty: 'selectif',
  },
  related: ['ens-education', 'universite', 'fonction-publique'],
  official: [
    { label: 'Portail de candidature wolouj.men.gov.ma', url: 'https://wolouj.men.gov.ma' },
    { label: 'Ministère de l’Éducation nationale — annonce de la session de novembre 2026 (PDF)', url: 'https://www.men.gov.ma/sites/default/files/2026-11/%D8%A5%D8%B9%D9%84%D8%A7%D9%86_0.pdf' },
    { label: 'Ministère de l’Éducation nationale — page de la session de novembre 2025', url: 'https://www.men.gov.ma/%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA/%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA-%D9%88%D9%84%D9%88%D8%AC-%D8%B3%D9%84%D9%83-%D8%AA%D8%A3%D9%87%D9%8A%D9%84-%D8%A3%D8%B7%D8%B1-%D8%A7%D9%84%D8%AA%D8%AF%D8%B1%D9%8A%D8%B3-%D8%A8%D8%A7%D9%84%D9%85%D8%B1%D8%A7%D9%83%D8%B2-%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A%D8%A9-%D9%84%D9%85%D9%87%D9%86-%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9-%D9%88%D8%A7%D9%84%D8%AA%D9%83%D9%88%D9%8A%D9%86-%D8%AF%D9%88%D8%B1%D8%A9-%D9%86%D9%88%D9%81%D9%85%D8%A8%D8%B1-2025' },
    { label: 'Portail national du Maroc — ouverture des candidatures (session de novembre 2025)', url: 'https://www.maroc.ma/fr/actualites/acces-au-cycle-de-qualification-des-cadres-enseignants-ouverture-des-candidatures-pour-la-session-de' },
  ],
  sources: [
    { title: 'Dreamjob — Concours des cadres spécialistes, décembre 2026 : résultats de l’écrit et listes des convoqués à l’oral publiés à partir du 12 décembre par académie (Rabat-Salé-Kénitra et Dakhla-Oued Ed-Dahab d’abord), oral du 16 au 23 décembre (relais)', url: 'https://www.dreamjob.ma/emploi-public/resultats-concours/resultats-ecrit-concours-mokhtassin-decembre-2026/', date: '2026-12-12' },
    { title: 'Dreamjob — Concours de l’enseignement, session de novembre 2026 : résultats de l’écrit publiés le jeudi 10 décembre par académie, oral du 14 au 23 décembre, résultats définitifs à partir du 29 décembre (relais)', url: 'https://www.dreamjob.ma/emploi-public/resultats-concours/resultats-ecrit-concours-taalim-novembre-2026/', date: '2026-12-10' },
    { title: 'Tawjihnet — Résultats de l’écrit et listes des convoqués à l’oral, CRMEF 17 953 places, par académie (mis à jour le 10 décembre 2026, dates et centres de l’oral le 11 décembre)', url: 'https://www.tawjihnet.net/resultats-ecrit-et-listes-oral-crmef-17953-postes-2026/', date: '2026-12-11' },
    { title: 'Wadifaprepa — Cadres spécialistes des CRMEF : listes des convoqués à l’écrit et horaire du 5 décembre 2026 par spécialité, 8 h 30 – 11 h 30 et 14 h 30 – 16 h 30 (relais de l’horaire officiel, 2 décembre 2026)', url: 'https://wadifaprepa.com/resultats-preselection-cadres-specialises-crmef-decembre-2026/', date: '2026-12-02' },
    { title: 'Alouadifa — Cadres spécialistes : listes des admis et horaire des épreuves écrites du 5 décembre 2026, durées et coefficients (relais, 2 décembre 2026)', url: 'https://alouadifa.ma/emploi-public/listes-admis-horaires-examens-cadres-specialises-2026/', date: '2026-12-02' },
    { title: 'Barlamane — Le ministère de l’Éducation nationale publie les listes des candidats admis à l’écrit des concours des cadres spécialistes (pédagogiques, sociaux, économie et administration), session de décembre 2026, et l’horaire des épreuves', url: 'https://barlamane.com/%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A%D8%A9-%D8%AA%D8%B9%D9%84%D9%86-%D9%84%D9%88%D8%A7%D8%A6%D8%AD-%D8%A7%D9%84%D9%85%D9%82-2/', date: '2026-12-02' },
    { title: 'Alwadifa-Maroc — Cadres spécialistes des CRMEF : listes des candidats convoqués à l’écrit par académie et horaire de l’écrit (liens vers men.gov.ma relayés, 2 décembre 2026)', url: 'https://alwadifa-maroc.com/offre/show/id/23924', date: '2026-12-02' },
    { title: 'Hespress FR (MAP) — Concours des enseignants : 463 cas de fraude lors des épreuves écrites ; 108 411 candidats présents sur 125 009 convoqués, 86,72 % (communiqué du ministère du 29 novembre 2026)', url: 'https://fr.hespress.com/498495-concours-des-enseignants-463-cas-de-fraude-enregistres-lors-des-epreuves-ecrites.html', date: '2026-11-29' },
    { title: 'Le360 — Concours des enseignants : 463 cas de fraude et des fuites de sujets signalés (bilan provisoire du ministère, 29 novembre 2026)', url: 'https://fr.le360.ma/societe/concours-des-enseignants-463-cas-de-fraude-et-des-fuites-de-sujets-signales_FSVEUJU3UBEEZEGZNPOEUSOM3Q/', date: '2026-11-29' },
    { title: 'Hespress — Les concours de l’enseignement enregistrent 463 cas de fraude (communiqué du ministère, 29 novembre 2026)', url: 'https://www.hespress.com/%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%AA%D8%B3%D8%AC%D9%84-463-%D8%AD%D8%A7%D9%84%D8%A9-%D8%BA%D8%B4-1847820.html', date: '2026-11-29' },
    { title: 'Alwadifa-Maroc — Listes des candidats convoqués aux épreuves pratiques d’éducation physique et sportive, par académie (liens relayés, 28 novembre 2026)', url: 'https://alwadifa-maroc.com/offre/show/id/23909', date: '2026-11-28' },
    { title: 'Hespress FR — Concours de l’enseignement : coup d’envoi des écrits le samedi 28 novembre 2026 pour près de 125 000 candidats', url: 'https://fr.hespress.com/498264-concours-enseignement-benabdallah-promet-transparence-et-egalite-des-chances-pour-pres-de-125-000-candidats.html', date: '2026-11-28' },
    { title: 'Hespress FR — Le ministère publie les listes des candidats admis à l’écrit : 124 971 candidats, sept candidats par place au lieu de six (25 novembre 2026)', url: 'https://fr.hespress.com/497922-le-men-publie-les-listes-des-candidats-admis-aux-concours-dacces-au-cycle-de-qualification-des-cadres-denseignement.html', date: '2026-11-25' },
    { title: 'Hespress — 301 000 candidatures aux concours de l’enseignement : 301 373 au vendredi 20 novembre 2026, répartition par âge (communiqué du ministère, 22 novembre 2026)', url: 'https://www.hespress.com/301-%D8%A3%D9%84%D9%81-%D8%AA%D8%B1%D8%B4%D9%8A%D8%AD-%D9%84%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A8%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8-1843739.html', date: '2026-11-22' },
    { title: 'Alyaoum24 — Concours de l’enseignement 2026 : plus de 301 000 candidatures au 20 novembre, dépôt possible dans les CRMEF pendant les quatre derniers jours', url: 'https://alyaoum24.com/2059237.html', date: '2026-11-22' },
    { title: 'Ministère de l’Éducation nationale — annonce des concours d’accès au cycle de qualification des cadres enseignants, session de novembre 2026 (PDF)', url: 'https://www.men.gov.ma/sites/default/files/2026-11/%D8%A5%D8%B9%D9%84%D8%A7%D9%86_0.pdf', date: '2026-11' },
    { title: 'Ministère de l’Éducation nationale — annonce des concours d’accès au cycle de formation des cadres spécialistes (pédagogiques, sociaux, économie et administration), session de décembre 2026, avec places et calendrier en annexe (PDF)', url: 'https://www.men.gov.ma/sites/default/files/2026-11/%D8%A5%D8%B9%D9%84%D8%A7%D9%86_2.pdf', date: '2026-11-09' },
    { title: 'Alwadifa-Maroc — Annonce des concours des cadres spécialistes reproduite : 1 759 places, candidatures du 11 au 25 novembre 2026 (16 h 30), écrit le 5 décembre', url: 'https://alwadifa-maroc.com/offre/show/id/23816', date: '2026-11-09' },
    { title: 'Ecopress — Concours des cadres spécialistes 2026 : spécialités, épreuves et délais d’inscription', url: 'https://ecopress.ma/%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA-%D8%AA%D9%83%D9%88%D9%8A%D9%86-%D8%A3%D8%B7%D8%B1-%D8%A7%D9%84%D9%85%D8%AE%D8%AA%D8%B5%D9%8A%D9%86-2026-%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AA/', date: '2026-11-10' },
    { title: 'Alwadifa-Maroc — Annonce de la session de novembre 2026 reproduite : candidatures du 5 au 19 novembre (16 h 30), écrit le 28 novembre, 40 ans au plus, présélection sur dossier', url: 'https://alwadifa-maroc.com/offre/show/id/23794', date: '2026-11-04' },
    { title: 'Alwadifa-Maroc — Annonce complémentaire du 4 novembre 2026 : places révisées à la hausse (17 953), autres dispositions inchangées', url: 'https://alwadifa-maroc.com/offre/show/id/23799', date: '2026-11-05' },
    { title: 'Le Matin — Concours de l’enseignement 2026 : 15 590 places, la limite d’âge portée à 40 ans (calendrier complet de la session)', url: 'https://lematin.ma/enseignement/concours-de-lenseignement-15590-places-la-limite-dage-portee-a-40-ans/374010', date: '2026-11-04' },
    { title: 'Le Matin — Concours de l’enseignement 2026 : le nombre de places en hausse à 17 953 (primaire 7 023, collégial 8 870, qualifiant 2 060)', url: 'https://lematin.ma/enseignement/concours-de-lenseignement-2026-le-nombre-de-places-en-hausse-a-17953/374134', date: '2026-11-05' },
    { title: 'iJob — Concours de l’enseignement 2026 : l’annonce attendue fin octobre (en 2025 : annonce le 29 octobre, écrit le 22 novembre)', url: 'https://ijob.ma/actualite/concours-enseignement-2026-annonce-attendue-preparation/', date: '2026-10' },
    { title: 'Le Matin — Tout savoir sur le concours d’enseignement 2025 : âge limite, calendrier et conditions d’accès', url: 'https://lematin.ma/enseignement/tout-savoir-sur-le-concours-denseignement-2025-au-maroc/310673', date: '2025-11' },
    { title: 'Le Nouvelliste — Concours d’enseignement 2025 : les modalités et le calendrier dévoilés (âge limite de 30 à 35 ans)', url: 'https://www.lenouvelliste.ma/concours-denseignement-2025-les-modalites-et-le-calendrier-devoiles/', date: '2025-10' },
    { title: 'Hespress — De 30 à 35 ans : le ministère modifie la limite d’âge des concours de l’enseignement', url: 'https://www.hespress.com/%D9%85%D9%86-30-%D8%A5%D9%84%D9%89-35-%D8%B3%D9%86%D8%A9-%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9-%D8%AA%D8%B9%D8%AF%D9%84-%D8%AA%D8%B3%D9%82%D9%8A%D9%81-%D8%A7-1647690.html', date: '2025-10' },
    { title: 'Ostad Maroc — Concours de l’enseignement 2025 : 19 000 places (primaire 3 383), présélection et dispense des licences en éducation', url: 'https://www.ostadmaroc.com/2025/10/mobarat-taalim-2025.html', date: '2025-10' },
    { title: 'Dreamjob — Concours AREF 2025 : 3 383 postes au primaire (amazighe 1 000, bilingue 2 383)', url: 'https://www.dreamjob.ma/emploi-public/concours-de-recrutement-cadres-aref-taalim-2025/', date: '2025-10' },
    { title: 'Hespress — Berrada : la dispense de présélection valorise la licence en sciences de l’éducation', url: 'https://www.hespress.com/%D8%A8%D8%B1%D8%A7%D8%AF%D8%A9-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A8%D9%84%D8%A7-%D8%A7%D9%86%D8%AA%D9%82%D8%A7%D8%A1-%D8%AA%D8%AD%D9%81%D9%91-1563196.html', date: '2025-05' },
    { title: 'Alwadifa Club — Fiches de description des épreuves écrites, session de novembre 2025 (primaire bilingue : matières, didactique, sciences de l’éducation)', url: 'https://alwadifa-club.com/maroc-news/%D8%AA%D9%88%D8%B5%D9%8A%D9%81-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-2025-2026/71632/', date: '2025-11' },
    { title: 'Alwadifa Club — Concours de l’enseignement, session de novembre 2025 (épreuves, durées et coefficients relayés)', url: 'https://alwadifa-club.com/emploi-public/%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-2025-%D8%AF%D9%88%D8%B1%D8%A9-%D9%86%D9%88%D9%86%D8%A8%D8%B1-wolouj-men-gov-ma/70559/', date: '2025-11' },
    { title: 'Tarbawyat — Programmes officiels et fiches de description des épreuves, session de novembre 2025', url: 'https://www.tarbawyat.com/2025/11/POFD2025.html', date: '2025-11' },
    { title: 'MesConcours — Primaire, sciences de l’éducation (novembre 2025) : 25 QCM, 1 h, coefficient 8 (corrigé non officiel)', url: 'https://mesconcours.ma/ar/concours/enseignement/2025-122/', date: '2025-11' },
    { title: 'MesConcours — Primaire, didactique de l’arabe (2023) : 25 questions fermées, 45 minutes', url: 'https://mesconcours.ma/ar/concours/enseignement/2023-500/', date: '2023' },
    { title: 'Hespress — Le barème « canadien » des concours de l’enseignement (session de janvier 2025)', url: 'https://www.hespress.com/%D8%A7%D9%84%D8%AA%D9%86%D9%82%D9%8A%D8%B7-%D8%A7%D9%84%D9%83%D9%86%D8%AF%D9%8A-%D9%8A%D8%BA%D8%B6%D8%A8-%D9%85%D8%AA%D8%B1%D8%B4%D8%AD%D9%8A-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D8%AA-1500925.html', date: '2025-01' },
    { title: 'Jarida Tarbawiya — Guide des épreuves orales, session de novembre 2025 (test professionnel et entretiens)', url: 'https://www.jarida-tarbawiya.com/2025/11/2025_27.html', date: '2025-11' },
    { title: 'Chamaly — Le ministère publie les résultats définitifs (4 janvier 2026)', url: 'https://chamaly.ma/2026/01/04/%D9%88%D8%B2%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D8%AA%D8%B1%D8%A8%D9%8A%D8%A9-%D8%A7%D9%84%D9%88%D8%B7%D9%86%D9%8A%D8%A9-%D8%AA%D8%B9%D9%84%D9%86-%D8%A7%D9%84%D9%86%D8%AA%D8%A7%D8%A6%D8%AC-%D8%A7%D9%84/', date: '2026-01' },
    { title: 'Hespress — Les délibérations retardent les résultats du concours de l’enseignement', url: 'https://www.hespress.com/%D8%A7%D9%84%D9%85%D8%AF%D8%A7%D9%88%D9%84%D8%A7%D8%AA-%D8%AA%D8%BA%D9%8A%D9%91%D8%A8-%D9%86%D8%AA%D8%A7%D8%A6%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-1674691.html', date: '2025-12' },
    { title: 'Emploi-public.ma — Professeur de l’enseignement primaire 2e grade, échelle 10 (442 postes, session de janvier 2025)', url: 'https://www.emploi-public.ma/fr/concours/details/f725baa6-c135-11ef-810d-506b8df7d43c', date: '2024-12' },
    { title: 'Alwadifa-Maroc — Session de janvier 2025 du primaire (442 postes) : conditions de diplôme et d’âge', url: 'https://alwadifa-maroc.com/offre/show/id/20718', date: '2024-12' },
    { title: 'Alwadifa-Maroc — Session de janvier 2025 du primaire (442 postes) : report au 18 janvier, candidatures jusqu’au 10 janvier', url: 'https://alwadifa-maroc.com/offre/show/id/20730', date: '2025-01' },
    { title: 'Tarbawyat — Concours d’accès au cycle de qualification, session d’octobre 2024', url: 'https://www.tarbawyat.com/2024/09/wolouj.men.gov.ma_01333793549.html', date: '2024-09' },
    { title: 'Moutamadris — Résultats de la session d’octobre 2024 (écrit le 5 octobre, oraux du 15 au 23 octobre, résultats le 28 octobre)', url: 'https://moutamadris.ma/%D9%86%D8%AA%D8%A7%D8%A6%D8%AC-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85/', date: '2024-10' },
    { title: 'Base de données juridiques (MTNRA) — Décret n° 2-24-140 du 23 février 2024 portant statut particulier des fonctionnaires du ministère chargé de l’éducation nationale', url: 'http://bdj.mmsp.gov.ma/Ar/Document/10606-D%C3%A9cret-n-2-24-140-du-13-cha%C3%A2bane-1445-23-f%C3%A9vrier.aspx?KeyPath=594/596/599/601/10606', date: '2024-02' },
    { title: 'Cariat Maaref — Annonce du concours de l’enseignement « cadres des académies » 2023-2024', url: 'https://www.cariatmaaref.com/2023/10/concours-taalim-2023.html', date: '2023-10' },
  ],
  fr: {
    short: 'Enseignants du primaire (CRMEF)',
    name: 'Concours de l’enseignement primaire — accès au cycle de qualification des CRMEF (ex-concours des cadres des AREF)',
    title: 'Concours enseignement primaire 2026 : résultats et oral',
    description: 'Concours de l’enseignement 2026 : résultats de l’écrit publiés le 10 décembre par académie, oral du 14 au 23 décembre, résultats définitifs dès le 29.',
    keywords: ['concours enseignement 2026', 'résultats concours enseignement 2026', 'concours enseignement primaire', 'concours enseignement 40 ans', 'concours aref', 'concours crmef', 'wolouj men gov ma', 'concours cadres spécialistes crmef 2026', 'مباراة التعليم 2026'],
    intro: "Pour devenir **professeur de l'enseignement primaire** dans le public, il faut réussir, après la licence, le **concours d'accès au cycle de qualification des cadres enseignants** des CRMEF, appelé jusqu'en 2023 « concours des cadres des AREF ». **Session de novembre 2026** : les candidatures, reçues du 5 au 19 novembre sur wolouj.men.gov.ma, sont closes. Le ministère en a compté **301 373** au 20 novembre, pour **17 953 places** (dont **7 023** au primaire), avec une limite d'âge portée à **40 ans**. L'écrit s'est tenu le **samedi 28 novembre 2026** : selon le bilan du ministère du 29 novembre, **108 411 candidats** l'ont passé sur **125 009 convoqués** (86,72 %), et **463 cas de fraude** ont été relevés. Les **résultats de l'écrit** ont été publiés le **jeudi 10 décembre** (un jour après la date prévue), une liste par académie : ces listes convoquent les candidats retenus à l'**oral**, programmé **du 14 au 23 décembre** selon le planning de chaque académie. Les **résultats définitifs** sont attendus **à partir du 29 décembre**. Autre concours des CRMEF : **1 759 cadres spécialistes** (non enseignants), écrit passé le **samedi 5 décembre**, résultats de l'écrit publiés par académie depuis le **12 décembre** et oral du **16 au 23 décembre** (voir plus bas).",
    facts: [['Diplôme', 'Licence ou diplôme équivalent'], ['Âge', '40 ans au plus (session 2026)'], ['Épreuves', 'Écrit QCM (matières, didactique, sciences de l’éducation) puis oral'], ['Places au primaire 2026', '7 023 (6 023 double spécialité, 1 000 amazighe)'], ['Candidatures', '301 373 (closes, bilan du 20 novembre 2026)'], ['Écrit', 'Samedi 28 novembre 2026 : 108 411 présents sur 125 009 convoqués'], ['Résultats écrit', 'Publiés le 10 décembre 2026'], ['Oral', 'Du 14 au 23 décembre 2026']],
    sections: [
      { id: 'cadre', h: 'Du « concours des cadres des AREF » au cycle de qualification', blocks: [
        { p: "Jusqu'en 2023, le concours était organisé sous le nom de **concours de recrutement des cadres des académies régionales (AREF)**. Après l'adoption du **statut particulier des fonctionnaires du ministère de l'Éducation nationale** (décret n° 2-24-140 du 23 février 2024, Bulletin officiel n° 7277 du 26 février 2024), les sessions de 2024 et de 2025 se sont tenues sous le nom de **concours d'accès au cycle de qualification des cadres enseignants** dans les **centres régionaux des métiers de l'éducation et de la formation (CRMEF)**, avec une candidature en ligne sur **wolouj.men.gov.ma**." },
        { p: "Les lauréats suivent la formation qualifiante du CRMEF. Pour la session de janvier 2025, la fiche du portail de l'emploi public indiquait le grade de **professeur de l'enseignement primaire du 2e grade (échelle 10)**." },
        { callout: 'info', text: "Cette fiche porte sur le **cycle primaire, double spécialité** (dite bilingue : arabe et français). Le primaire compte aussi une **spécialité langue amazighe** (1 000 des 7 023 places en 2026, 1 000 des 3 383 en 2025), qui a ses propres fiches d'épreuves." },
      ] },
      { id: 'conditions', h: 'Conditions (session de novembre 2026)', blocks: [
        { table: { head: ['Condition', 'Session de novembre 2026'], rows: [
          ['Nationalité', 'Marocaine, avec la jouissance des droits civiques et l’aptitude physique ; ne pas être lié à un autre employeur'],
          ['Diplôme', 'Licence en éducation ou d’un parcours universitaire d’éducation, licence fondamentale ou professionnelle, ou diplôme équivalent ; au primaire, toutes les spécialités de licence sont acceptées (selon les relais de l’annonce)'],
          ['Âge', '40 ans au plus à la date du concours (35 ans en 2025, 30 ans auparavant)'],
          ['Candidature', 'Un seul cycle : primaire, collégial ou qualifiant (une licence de mathématiques ou de français permet le collégial et le qualifiant) ; choix de l’académie et ordre des CRMEF ; pièces en PDF sur wolouj.men.gov.ma'],
          ['Présélection', 'Sur dossier ; dispense pour les titulaires d’une licence en éducation ou d’une filière universitaire d’éducation'],
        ] } },
        { callout: 'warn', text: "Les critères chiffrés de la présélection (poids des mentions, année d'obtention…) ne figurent pas dans les relais que nous avons consultés : reportez-vous à l'annonce officielle de la session. L'âge maximum était de **30 ans** aux sessions d'octobre 2024 et de janvier 2025, puis de **35 ans** en novembre 2025." },
      ] },
      { id: 'deroulement', h: 'Déroulement du concours', blocks: [
        { steps: [
          "**Candidature en ligne** sur wolouj.men.gov.ma (en 2026 : du 5 au 19 novembre, 16 h 30).",
          "**Présélection** et publication des listes des candidats convoqués à l'écrit.",
          "**Écrit** en une journée : QCM sur les matières, leur didactique et les sciences de l'éducation (détail ci-dessous).",
          "**Oral** pour les admissibles : un **test professionnel** (رائز مهني) puis un **entretien individuel** devant une commission spécialisée (communication, motivation, gestion d'une situation d'enseignement).",
          "**Résultats définitifs** et liste d'attente, puis **inscription au CRMEF** et formation qualifiante.",
        ] },
        { callout: 'info', text: "**Barème négatif.** Depuis la session de janvier 2025, la consigne relayée par la presse est : **+1** par bonne réponse, **−1** par mauvaise réponse, **0** sans réponse. Le ministère l'a justifié par la correction automatisée et l'égalité des chances. Vérifiez la consigne imprimée sur votre sujet." },
      ] },
      { id: 'referentiel', h: 'Écrit du primaire (spécialité bilingue) : épreuves et référentiel', blocks: [
        { p: "Selon les fiches de description publiées par le ministère pour la session de novembre 2025, telles que les relaient les sites spécialisés, l'écrit du primaire bilingue comprend **trois composantes** : les **matières de la spécialité** (arabe, français, mathématiques, sciences), leur **didactique**, et une épreuve commune de **sciences de l'éducation**. Chaque matière est passée en deux parties séparées : les connaissances, puis la didactique." },
        { table: { head: ['Épreuve', 'Ce qui est évalué', 'Durée et coefficient (relayés)'], rows: [
          ['Langue arabe (spécialité)', 'Connaissances de la langue', '60 min · coef. 6'],
          ['Langue française (spécialité)', 'Connaissances de la langue', '60 min · coef. 6'],
          ['Mathématiques (spécialité)', 'Nombres et calcul, géométrie, mesure', '60 min · coef. 6'],
          ['Sciences (spécialité)', 'Notions scientifiques enseignées au primaire', '60 min · coefficient non confirmé'],
          ['Didactique de chacune des quatre matières', 'Faire apprendre ces contenus : objectifs, situations, activités, évaluation et soutien', '45 min · coef. 3 par matière'],
          ['Sciences de l’éducation (épreuve commune)', 'En novembre 2025 : 25 QCM à cinq choix', '1 h · coef. 8'],
        ] } },
        { callout: 'warn', text: "**À vérifier sur les fiches officielles.** Selon le ministère, ces fiches « définissent les domaines essentiels des épreuves, délimitent les axes principaux et le degré d'importance de chaque domaine et de chaque axe selon chaque spécialité ». Nous n'avons pas pu lire les PDF officiels : les durées et coefficients ci-dessus viennent de relais concordants, et la liste exacte des axes et de leur poids n'est pas reproduite ici. **Pour la session de novembre 2026**, un site spécialisé indique que l'annonce modifie l'organisation des épreuves, leur durée et leurs coefficients : téléchargez les fiches de description de la session sur men.gov.ma avant de réviser." },
        { h3: 'Ce que montrent les sujets récents' },
        { ul: [
          "**Sciences de l'éducation (novembre 2025)** : 25 questions numérotées de 101 à 125, cinq choix, une heure. Elles portent sur les théories de l'apprentissage (constructivisme, socioconstructivisme, cognitivisme, Gestalt), la psychologie du développement (Piaget, Freud, Erikson, Rogers), puis les objectifs, les compétences et l'évaluation.",
          "**Didactique de l'arabe (2023)** : 25 questions fermées à quatre choix en 45 minutes, sur les fondements du curriculum révisé, la lecture, l'écriture, les phénomènes linguistiques, la communication orale, le projet de l'unité, l'évaluation et le soutien.",
          "**Mathématiques** : la partie spécialité porte sur les nombres, la géométrie et la mesure ; la partie didactique sur la manière de les enseigner (erreurs d'élèves, situations, progression).",
          "Les corrigés diffusés en ligne sont **non officiels** : les sites qui publient ces sujets indiquent qu'aucune clé de correction officielle n'est disponible.",
        ] },
        { p: "Nos [QCM enseignement primaire](@/qcm/enseignement-primaire-didactique/) suivent ces trois composantes. Ils ne contiennent pas de législation scolaire : aucune des sources consultées ne la place à l'écrit du primaire." },
      ] },
      { id: 'calendrier', h: 'Calendrier de la session 2026 et des précédentes', blocks: [
        { p: "**Session de novembre 2026** : annonce publiée le 3 novembre 2026, places révisées à la hausse par une annonce complémentaire le 4 novembre (17 953 au total : 7 023 au primaire, 8 870 au collégial, 2 060 au qualifiant). Calendrier de l'annexe de l'annonce, tel que le relaie la presse :" },
        { table: { head: ['Étape', 'Novembre 2026'], rows: [
          ['Candidature', 'Du 5 au 19 novembre 2026, 16 h 30, sur wolouj.men.gov.ma'],
          ['Convoqués à l’écrit', '124 971 candidats sur les listes du 25 novembre (prévues à partir du 24) ; 125 009 convoqués selon le bilan du 29 novembre'],
          ['Écrit', 'Samedi 28 novembre 2026 : 108 411 présents (86,72 %)'],
          ['Pratique (EPS)', 'Du 1er au 4 décembre (éducation physique et sportive seulement) ; listes des convoqués publiées par académie depuis le 28 novembre'],
          ['Résultats écrit', '10 décembre (prévus le 9), par académie'],
          ['Oral', 'Du 14 au 23 décembre'],
          ['Résultats finaux', 'À partir du 29 décembre (inscription en CRMEF du 31 décembre au 2 janvier, début de la formation le 4 janvier 2027)'],
        ] } },
        { p: "**Bilan des candidatures.** Le ministère a annoncé le **22 novembre 2026** avoir reçu **301 373 candidatures** au vendredi 20 novembre, soit près de **17 par place**, tous cycles confondus. Pendant les quatre derniers jours, les candidats qui n'arrivaient pas à finir leur dossier en ligne ont pu le déposer dans les CRMEF et les directions provinciales. Répartition par âge :" },
        { table: { head: ['Âge', 'Candidatures'], rows: [
          ['18 à 25 ans', '116 785 (38,75 %)'],
          ['26 à 30 ans', '95 622 (31,73 %)'],
          ['31 à 35 ans', '58 948 (19,56 %)'],
          ['36 à 40 ans', '30 018 (9,96 %)'],
        ] } },
        { p: "Les 36 à 40 ans, admis grâce à la nouvelle limite d'âge, font près d'une candidature sur dix." },
        { p: "**Présélection.** Le ministère a publié le **25 novembre 2026** sur men.gov.ma les listes des candidats admis à l'écrit : **124 971 candidats**, tous cycles confondus. Il a retenu **sept candidats par place au lieu de six**, ainsi que tous les candidats à égalité avec le dernier retenu : l'ancienne règle en aurait retenu 103 232, soit 21 739 de moins. La publication des listes vaut convocation ; l'heure et le centre de l'écrit figurent sur le portail du ministère." },
        { p: "**Bilan de l'écrit.** Selon le communiqué du ministère du **dimanche 29 novembre 2026**, **108 411 candidats** ont passé l'écrit du 28 novembre sur **125 009 convoqués**, soit un taux de présence de **86,72 %**, dans 294 centres. **463 cas de fraude** ont été relevés (0,43 % des présents) : chacun a fait l'objet d'un procès-verbal transmis aux commissions régionales, qui décident des sanctions. Le ministère signale aussi des **fuites de sujets** pendant les épreuves : une partie a été traitée sur-le-champ, l'enquête se poursuit pour les autres. Les résultats de l'écrit ont été publiés le **10 décembre**, par académie, avec les listes des candidats convoqués à l'oral." },
        { p: 'Les sessions précédentes, pour comparaison :' },
        { table: { head: ['Étape', 'Octobre 2024', 'Janvier 2025 (primaire)', 'Novembre 2025'], rows: [
          ['Places au primaire', '4 052', '442', '3 383 (2 383 bilingue, 1 000 amazighe)'],
          ['Âge maximum', '30 ans', '30 ans', '35 ans'],
          ['Candidature', '6 – 23 septembre 2024', 'fin décembre 2024 – 10 janvier 2025', '30 octobre – 13 novembre 2025'],
          ['Convoqués à l’écrit', '1er octobre 2024', 'non relayé', '17 novembre 2025'],
          ['Écrit', '5 octobre 2024', '18 janvier 2025', '22 novembre 2025'],
          ['Oral', '15 – 23 octobre 2024', 'convoqués publiés le 25 janvier 2025', '2 – 11 décembre 2025'],
          ['Résultats définitifs', '28 octobre 2024', 'février 2025 (inscription en CRMEF les 24 et 25 février)', '4 janvier 2026 (inscription en CRMEF du 6 au 9 janvier)'],
        ] } },
        { p: "Toutes les dates de la session 2026 figurent dans notre [calendrier des concours](@/outils/calendrier-concours/), avec rappel dans votre agenda. Les listes et les résultats sont publiés sur men.gov.ma et wolouj.men.gov.ma." },
        { callout: 'info', text: "Les résultats définitifs de la session 2025, annoncés pour le 16 décembre, n'ont été publiés que le **4 janvier 2026**, après des délibérations retardées : la date du 29 décembre 2026 peut, elle aussi, glisser." },
      ] },
      { id: 'cadres-specialistes', h: 'Cadres spécialistes des CRMEF : 1 759 places (décembre 2026)', blocks: [
        { callout: 'info', text: "L’écrit s’est tenu le **samedi 5 décembre 2026** (horaire relayé : 8 h 30 – 11 h 30 puis 14 h 30 – 16 h 30). Les **résultats de l’écrit** et les listes des candidats convoqués à l’**oral** sont publiés par académie **depuis le samedi 12 décembre** (l’annonce les prévoyait le 11) : chaque académie fixe le lieu et l’horaire de ses oraux. **L’oral est programmé du 16 au 23 décembre**, puis les **résultats définitifs** sont attendus **à partir du 29 décembre**. Une note inférieure à 5/20 à l’écrit est éliminatoire. Ce concours est distinct de celui des enseignants : il forme des cadres qui n’enseignent pas." },
        { p: "Le ministère de l’Éducation nationale a annoncé le **9 novembre 2026** les concours d’accès au **cycle de formation des cadres spécialistes** des CRMEF (session de décembre 2026). Il faut une **licence** (fondamentale ou professionnelle) ou un diplôme équivalent, dans les filières que l’annonce fixe pour chaque spécialité, et **40 ans au plus** à la date du concours. 25 % des places sont réservées aux résistants, anciens combattants, anciens militaires et à leurs ayants droit, et 7 % aux personnes en situation de handicap." },
        { ul: [
          '**1 000** spécialistes sociaux ;',
          '**559** spécialistes en économie et administration ;',
          '**200** spécialistes pédagogiques : 100 pour la préparation des laboratoires scolaires et 100 pour la surveillance pédagogique et la documentation.',
        ] },
        { steps: [
          '**25 novembre, 16 h 30** : fin des candidatures sur wolouj.men.gov.ma.',
          '**27 novembre** : présélection sur dossier. **2 décembre** : listes des candidats convoqués à l’écrit, par académie (l’annonce les prévoyait le 30 novembre).',
          '**Samedi 5 décembre 2026** : écrit, deux épreuves propres à la spécialité : 8 h 30 – 11 h 30 (3 h, coef. 3) et 14 h 30 – 16 h 30 (2 h, coef. 2), selon l’horaire relayé.',
          '**À partir du 12 décembre** : résultats de l’écrit et listes des convoqués à l’oral, par académie (l’annonce les prévoyait le vendredi 11).',
          '**Du 16 au 23 décembre** : oral (15 minutes de préparation, 30 minutes d’entretien, coef. 3). Une note inférieure à 5/20 à l’écrit est éliminatoire.',
          '**À partir du 29 décembre** : résultats définitifs. Inscription au CRMEF du **31 décembre au 2 janvier 2027**, formation à partir du **4 janvier 2027**.',
        ] },
        { p: "Calendrier tiré de l’annexe de l’annonce officielle, publiée sur men.gov.ma. L’entraînement de cette page prépare l’écrit des enseignants du primaire, pas celui des cadres spécialistes." },
      ] },
      { id: 'preparation', h: 'Préparation', blocks: [
        { ul: [
          "**Téléchargez les fiches de description** de votre spécialité dès leur publication : elles fixent les domaines évalués et leur poids.",
          "**Matières** : grammaire et orthographe arabes et françaises, nombres, fractions et décimaux, géométrie et mesure, notions scientifiques du primaire.",
          "**Didactique** : transposition et contrat didactiques, obstacles et erreurs, situations-problèmes, démarche d'investigation, organisation du curriculum révisé en unités de cinq semaines.",
          "**Sciences de l'éducation** : théories de l'apprentissage, psychologie du développement, objectifs, compétences et évaluation.",
          "**Barème négatif** : ne répondez que si vous êtes raisonnablement sûr ; avec −1 par erreur, une réponse donnée au hasard fait perdre des points en moyenne.",
          "**Oral** : préparez la présentation de votre parcours et de votre motivation, et l'analyse d'une situation de classe.",
        ] },
        { practice: true },
        { p: "L'examen blanc reprend la structure de l'écrit (matières, didactique, sciences de l'éducation) au format QCM, avec le barème +1 / −1 : ce n'est pas un sujet officiel." },
      ] },
    ],
    faq: [
      { q: 'Le concours des cadres des AREF existe-t-il encore ?', a: "Plus sous ce nom : depuis 2024, le recrutement des enseignants passe par le concours d'accès au cycle de qualification des cadres enseignants des CRMEF, avec candidature sur wolouj.men.gov.ma. Les résultats sont publiés par région et par centre." },
      { q: 'Quel est l’âge maximum pour le concours de l’enseignement ?', a: "40 ans à la date du concours pour la session de novembre 2026 (écrit le 28 novembre 2026), contre 35 ans en novembre 2025 et 30 ans de 2021 à janvier 2025." },
      { q: 'Quelles sont les épreuves écrites du concours de l’enseignement primaire ?', a: "Des QCM sur quatre matières (arabe, français, mathématiques, sciences), sur leur didactique, et une épreuve commune de sciences de l'éducation (25 questions en une heure en novembre 2025)." },
      { q: 'Faut-il une licence en éducation pour enseigner au primaire ?', a: "Non : pour le primaire, toutes les spécialités de licence sont acceptées (session de novembre 2026, selon les relais de l'annonce). Les titulaires d'une licence en éducation ou d'une filière universitaire d'éducation sont dispensés de la présélection sur dossier." },
      { q: 'Quand a lieu le concours de l’enseignement 2026 ?', a: "L'écrit s'est tenu le samedi 28 novembre 2026 : 108 411 candidats l'ont passé sur 125 009 convoqués, selon le bilan du ministère du 29 novembre, après des candidatures reçues du 5 au 19 novembre 2026 sur wolouj.men.gov.ma. Les résultats de l'écrit ont été publiés le 10 décembre par académie ; l'oral est programmé du 14 au 23 décembre et les résultats définitifs sont attendus à partir du 29 décembre." },
      { q: 'Où voir les résultats de l’écrit du concours de l’enseignement 2026 ?', a: "Les résultats de l'écrit de la session de novembre 2026 ont été publiés le jeudi 10 décembre, une liste par académie, avec des liens depuis men.gov.ma. Ces listes des candidats retenus valent convocation à l'oral, du 14 au 23 décembre : chaque académie fixe le lieu et l'horaire. Les résultats définitifs, avec la liste d'attente, sont attendus à partir du 29 décembre." },
      { q: 'Les CRMEF recrutent-ils d’autres profils que des enseignants ?', a: "Oui. Le concours d'accès au cycle de formation des cadres spécialistes (session de décembre 2026) offre 1 759 places : 1 000 spécialistes sociaux, 559 spécialistes en économie et administration et 200 spécialistes pédagogiques (laboratoires scolaires, surveillance pédagogique et documentation). Il faut une licence et 40 ans au plus ; les candidatures, reçues du 11 au 25 novembre 2026 sur wolouj.men.gov.ma, sont closes. Les listes des convoqués à l’écrit ont été publiées par académie le 2 décembre et l’écrit s’est tenu le samedi 5 décembre 2026 ; les résultats de l’écrit sont publiés par académie depuis le 12 décembre, l’oral est programmé du 16 au 23 décembre et les résultats définitifs sont attendus à partir du 29 décembre." },
      { q: 'Combien de places au concours de l’enseignement 2026 ?', a: "17 953 places après l'annonce complémentaire du 4 novembre 2026 : 7 023 au primaire (6 023 en double spécialité et 1 000 en amazighe), 8 870 au collégial et 2 060 au qualifiant. L'annonce initiale du 3 novembre en prévoyait 15 590." },
      { q: 'Combien de candidats au concours de l’enseignement 2026 ?', a: "301 373 candidatures au vendredi 20 novembre 2026, selon le ministère, pour 17 953 places : près de 17 par place. 38,75 % viennent de candidats de 18 à 25 ans et 9,96 % (30 018) de candidats de 36 à 40 ans, admis grâce à la limite d'âge portée à 40 ans. Après la présélection, 124 971 candidats figuraient sur les listes du 25 novembre ; selon le bilan du ministère, 108 411 des 125 009 convoqués ont passé l'écrit du 28 novembre (86,72 %)." },
    ],
  },
  ar: {
    short: 'أساتذة التعليم الابتدائي',
    name: 'مباراة التعليم الابتدائي — ولوج سلك تأهيل أطر التدريس بالمراكز الجهوية (مباراة أطر الأكاديميات سابقا)',
    title: 'مباراة التعليم الابتدائي 2026: نتائج الكتابي والشفوي',
    description: 'مباراة التعليم 2026: نُشرت نتائج الكتابي يوم 10 دجنبر حسب الأكاديميات، والشفوي من 14 إلى 23 دجنبر، والنتائج النهائية ابتداءً من 29 دجنبر.',
    keywords: ['مباراة التعليم 2026', 'نتائج مباراة التعليم 2026', 'مباراة التعليم الابتدائي', 'مباراة التعليم 40 سنة', 'أطر الأكاديميات', 'ولوج سلك تأهيل أطر التدريس', 'مباراة أطر المختصين 2026', 'توصيف مباراة التعليم 2026 2027', 'wolouj.men.gov.ma'],
    intro: 'لتصبح **أستاذا للتعليم الابتدائي** في التعليم العمومي، عليك أن تنجح بعد الإجازة في **مباراة ولوج سلك تأهيل أطر التدريس** بالمراكز الجهوية لمهن التربية والتكوين، التي كانت تسمى إلى غاية 2023 «مباراة توظيف أطر الأكاديميات». **دورة نونبر 2026**: انتهى الترشيح الذي جرى من 5 إلى 19 نونبر عبر wolouj.men.gov.ma، وأحصت الوزارة **301373 ترشيحا** إلى غاية 20 نونبر، على **17953 مقعدا** (منها **7023** بالابتدائي)، مع رفع السن الأقصى إلى **40 سنة**. وأُجري الاختبار الكتابي يوم **السبت 28 نونبر 2026**: وحسب حصيلة الوزارة ليوم 29 نونبر، اجتازه **108411 مترشحا** من أصل **125009 مدعوين** (86,72%)، وضُبطت **463 حالة غش**. ونُشرت **نتائج الاختبار الكتابي** يوم **الخميس 10 دجنبر** (بعد يوم من الموعد المقرر)، لائحة لكل أكاديمية، وهي تستدعي المقبولين لاجتياز **الاختبار الشفوي** المبرمج **من 14 إلى 23 دجنبر** حسب برمجة كل أكاديمية. أما **النتائج النهائية** فمرتقبة **ابتداءً من 29 دجنبر**. وهناك مباراة أخرى بالمراكز الجهوية: **1759 منصبًا لأطر المختصين** (غير المدرّسين)، أُجري كتابيها يوم **السبت 5 دجنبر**، وتُنشر نتائجه حسب الأكاديميات منذ **12 دجنبر**، والشفوي من **16 إلى 23 دجنبر** (انظر أسفله).',
    facts: [['الشهادة', 'الإجازة أو ما يعادلها'], ['السن', '40 سنة على الأكثر (دورة 2026)'], ['الاختبارات', 'كتابي بأسئلة متعددة الاختيارات (المواد، الديداكتيك، علوم التربية) ثم شفوي'], ['مقاعد الابتدائي 2026', '7023 (6023 مزدوج، 1000 أمازيغية)'], ['الترشيحات', '301373 (انتهى الترشيح، حصيلة 20 نونبر 2026)'], ['الاختبار الكتابي', 'السبت 28 نونبر 2026: حضر 108411 من أصل 125009 مدعوين'], ['نتائج الكتابي', 'نُشرت يوم 10 دجنبر 2026'], ['الشفوي', 'من 14 إلى 23 دجنبر 2026']],
    sections: [
      { id: 'cadre', h: 'من «مباراة أطر الأكاديميات» إلى سلك التأهيل', blocks: [
        { p: 'إلى غاية 2023 كانت المباراة تُنظم باسم **مباراة توظيف أطر الأكاديميات الجهوية للتربية والتكوين**. وبعد اعتماد **النظام الأساسي الخاص بموظفي الوزارة المكلفة بالتربية الوطنية** (المرسوم رقم 2.24.140 الصادر في 23 فبراير 2024، الجريدة الرسمية عدد 7277 بتاريخ 26 فبراير 2024)، نُظمت دورتا 2024 و2025 باسم **مباريات ولوج سلك تأهيل أطر التدريس** بـ**المراكز الجهوية لمهن التربية والتكوين**، مع ترشيح إلكتروني عبر **wolouj.men.gov.ma**.' },
        { p: 'يتابع الناجحون التكوين التأهيلي بالمركز الجهوي. وبالنسبة لدورة يناير 2025، كانت بطاقة بوابة التشغيل العمومي تذكر إطار **أستاذ التعليم الابتدائي من الدرجة الثانية (السلم 10)**.' },
        { callout: 'info', text: 'تخص هذه البطاقة **سلك التعليم الابتدائي، التخصص المزدوج** (العربية والفرنسية). ويضم الابتدائي أيضا **تخصص اللغة الأمازيغية** (1000 من أصل 7023 مقعدا سنة 2026، و1000 من أصل 3383 سنة 2025)، وله بطاقات توصيف خاصة به.' },
      ] },
      { id: 'conditions', h: 'الشروط (دورة نونبر 2026)', blocks: [
        { table: { head: ['الشرط', 'دورة نونبر 2026'], rows: [
          ['الجنسية', 'مغربية، مع التمتع بالحقوق الوطنية والقدرة البدنية؛ وألا يكون المترشح مرتبطا بمشغل آخر'],
          ['الشهادة', 'الإجازة في التربية أو في أحد المسالك الجامعية للتربية، أو الإجازة الأساسية أو المهنية، أو شهادة معادلة؛ وبالنسبة للابتدائي تُقبل جميع تخصصات الإجازة (حسب ما نقلته المواقع عن الإعلان)'],
          ['السن', '40 سنة على الأكثر في تاريخ إجراء المباراة (35 سنة في 2025، و30 سنة قبل ذلك)'],
          ['الترشيح', 'سلك واحد فقط: الابتدائي أو الإعدادي أو التأهيلي (تسمح الإجازة في الرياضيات أو الفرنسية بالإعدادي والتأهيلي)؛ اختيار الأكاديمية وترتيب المراكز؛ الوثائق بصيغة PDF عبر wolouj.men.gov.ma'],
          ['الانتقاء الأولي', 'على أساس الملفات؛ يُستثنى حاملو الإجازة في التربية أو خريجو المسالك الجامعية للتربية'],
        ] } },
        { callout: 'warn', text: 'لا تتضمن المصادر التي اطلعنا عليها المعايير المرقمة للانتقاء الأولي (وزن الميزات، سنة الحصول على الشهادة…): ارجع إلى الإعلان الرسمي للدورة. وكان السن الأقصى **30 سنة** في دورتي أكتوبر 2024 ويناير 2025، ثم **35 سنة** في نونبر 2025.' },
      ] },
      { id: 'deroulement', h: 'مراحل المباراة', blocks: [
        { steps: [
          '**الترشيح الإلكتروني** عبر wolouj.men.gov.ma (في 2026: من 5 إلى 19 نونبر، الساعة 16:30).',
          '**الانتقاء الأولي** ونشر لوائح المدعوين لاجتياز الاختبار الكتابي.',
          '**الاختبار الكتابي** في يوم واحد: أسئلة متعددة الاختيارات في المواد وديداكتيكها وعلوم التربية (التفاصيل أسفله).',
          '**الاختبار الشفوي** للناجحين في الكتابي: **رائز مهني** ثم **مقابلة فردية** أمام لجنة تخصصية (التواصل، الدافعية، تدبير وضعية تعليمية).',
          '**النتائج النهائية** ولائحة الانتظار، ثم **التسجيل بالمركز الجهوي** والتكوين التأهيلي.',
        ] },
        { callout: 'info', text: '**التنقيط السلبي.** منذ دورة يناير 2025، التعليمة التي نقلتها الصحافة هي: **+1** للجواب الصحيح، و**−1** للجواب الخاطئ، و**0** لعدم الإجابة. وبررته الوزارة بالتصحيح الآلي وتكافؤ الفرص. تحقق من التعليمة المطبوعة على ورقة الامتحان.' },
      ] },
      { id: 'referentiel', h: 'توصيف مباراة التعليم 2026-2027: الاختبار الكتابي للابتدائي (التخصص المزدوج)', blocks: [
        { p: 'حسب بطاقات التوصيف التي أصدرتها الوزارة لدورة نونبر 2025، كما نقلتها المواقع المتخصصة، يتكون الاختبار الكتابي للابتدائي المزدوج من **ثلاثة مكونات**: **مواد التخصص** (العربية، الفرنسية، الرياضيات، العلوم)، و**ديداكتيكها**، واختبار مشترك في **علوم التربية**. وتُجتاز كل مادة في شقين منفصلين: المعارف ثم الديداكتيك.' },
        { table: { head: ['الاختبار', 'ما يقيسه', 'المدة والمعامل (حسب المصادر الناقلة)'], rows: [
          ['اللغة العربية (التخصص)', 'معارف اللغة', '60 دقيقة · المعامل 6'],
          ['اللغة الفرنسية (التخصص)', 'معارف اللغة', '60 دقيقة · المعامل 6'],
          ['الرياضيات (التخصص)', 'الأعداد والحساب، الهندسة، القياس', '60 دقيقة · المعامل 6'],
          ['العلوم (التخصص)', 'المفاهيم العلمية المدرَّسة في الابتدائي', '60 دقيقة · المعامل غير مؤكد'],
          ['ديداكتيك كل مادة من المواد الأربع', 'تدريس هذه المضامين: الأهداف، الوضعيات، الأنشطة، التقويم والدعم', '45 دقيقة · المعامل 3 لكل مادة'],
          ['علوم التربية (اختبار مشترك)', 'في نونبر 2025: 25 سؤالا متعدد الاختيارات بخمسة اختيارات', 'ساعة واحدة · المعامل 8'],
        ] } },
        { callout: 'warn', text: '**يجب التحقق من البطاقات الرسمية.** حسب الوزارة، «تحدد هذه التوصيفات المجالات الأساسية للاختبارات، وتحصر المحاور الرئيسية ودرجة أهمية كل مجال وكل محور حسب كل تخصص». لم نتمكن من قراءة ملفات PDF الرسمية: المدد والمعاملات أعلاه مأخوذة من مصادر ناقلة متطابقة، أما اللائحة الدقيقة للمحاور وأوزانها فلا نعرضها هنا. **بالنسبة لدورة نونبر 2026**، يشير موقع متخصص إلى أن الإعلان يعدّل تنظيم الاختبارات ومددها ومعاملاتها: حمّل بطاقات توصيف الدورة من men.gov.ma قبل المراجعة.' },
        { h3: 'ما تُظهره المواضيع الأخيرة' },
        { ul: [
          '**علوم التربية (نونبر 2025)**: 25 سؤالا مرقمة من 101 إلى 125، بخمسة اختيارات، في ساعة واحدة. تتناول نظريات التعلم (البنائية، السوسيوبنائية، المعرفية، الجشطلت)، وعلم النفس النمائي (بياجي، فرويد، إريكسون، روجرز)، ثم الأهداف والكفايات والتقويم.',
          '**ديداكتيك اللغة العربية (2023)**: 25 سؤالا مغلقا بأربعة اختيارات في 45 دقيقة، حول مرتكزات المنهاج المنقح، والقراءة، والكتابة، والظواهر اللغوية، والتواصل الشفهي، ومشروع الوحدة، والتقويم والدعم.',
          '**الرياضيات**: يتناول شق التخصص الأعداد والهندسة والقياس، ويتناول شق الديداكتيك طريقة تدريسها (أخطاء المتعلمين، الوضعيات، التدرج).',
          'التصحيحات المنشورة على الإنترنت **غير رسمية**: تشير المواقع التي تنشر هذه المواضيع إلى عدم توفر أي مفتاح تصحيح رسمي.',
        ] },
        { p: 'تتبع [أسئلة التعليم الابتدائي المصححة](@/qcm/enseignement-primaire-didactique/) هذه المكونات الثلاثة، ولا تتضمن أسئلة في التشريع المدرسي، إذ لم نجد أي مصدر يدرجه في الاختبار الكتابي للابتدائي.' },
      ] },
      { id: 'calendrier', h: 'مواعيد دورة 2026 والدورات السابقة', blocks: [
        { p: '**دورة نونبر 2026**: نُشر الإعلان يوم 3 نونبر 2026، ثم رُفع عدد المقاعد بإعلان تكميلي يوم 4 نونبر (17953 في المجموع: 7023 بالابتدائي، و8870 بالإعدادي، و2060 بالتأهيلي). البرمجة الزمنية الواردة في ملحق الإعلان، كما نقلتها الصحافة:' },
        { table: { head: ['المرحلة', 'نونبر 2026'], rows: [
          ['الترشيح', 'من 5 إلى 19 نونبر 2026، الساعة 16:30، عبر wolouj.men.gov.ma'],
          ['لوائح المدعوين', '124971 مترشحا في لوائح 25 نونبر (كانت مقررة ابتداءً من 24 نونبر)؛ و125009 مدعوين حسب حصيلة 29 نونبر'],
          ['الاختبار الكتابي', 'السبت 28 نونبر 2026: حضر 108411 (86,72%)'],
          ['الاختبار التطبيقي', 'من 1 إلى 4 دجنبر (التربية البدنية والرياضية فقط)؛ لوائح المدعوين تُنشر حسب الأكاديميات منذ 28 نونبر'],
          ['نتائج الكتابي', '10 دجنبر (كانت مقررة يوم 9)، حسب الأكاديميات'],
          ['الاختبار الشفوي', 'من 14 إلى 23 دجنبر'],
          ['النتائج النهائية', 'ابتداءً من 29 دجنبر (التسجيل بالمراكز من 31 دجنبر إلى 2 يناير، وانطلاق التكوين يوم 4 يناير 2027)'],
        ] } },
        { p: '**حصيلة الترشيحات.** أعلنت الوزارة يوم **22 نونبر 2026** أنها توصلت بـ**301373 ترشيحا** إلى غاية يوم الجمعة 20 نونبر، أي قرابة **17 ترشيحا لكل مقعد** في جميع الأسلاك. وخلال الأيام الأربعة الأخيرة، تمكن المترشحون الذين تعذر عليهم إتمام ملفاتهم عبر الإنترنت من إيداعها بالمراكز الجهوية لمهن التربية والتكوين والمديريات الإقليمية. التوزيع حسب السن:' },
        { table: { head: ['السن', 'الترشيحات'], rows: [
          ['من 18 إلى 25 سنة', '116785 (38,75%)'],
          ['من 26 إلى 30 سنة', '95622 (31,73%)'],
          ['من 31 إلى 35 سنة', '58948 (19,56%)'],
          ['من 36 إلى 40 سنة', '30018 (9,96%)'],
        ] } },
        { p: 'تمثل فئة 36 إلى 40 سنة، التي فتحها رفع السن الأقصى، قرابة ترشيح من كل عشرة.' },
        { p: '**الانتقاء الأولي.** نشرت الوزارة يوم **25 نونبر 2026** على men.gov.ma لوائح المترشحين المدعوين لاجتياز الاختبار الكتابي: **124971 مترشحا** في جميع الأسلاك. واعتمدت **سبعة مترشحين لكل منصب بدل ستة**، مع الاحتفاظ بكل المترشحين المتساوين في النقطة مع آخر مترشح منتقى: كانت القاعدة السابقة ستنتقي 103232 مترشحا، أي أقل بـ21739. ويُعد نشر اللوائح بمثابة استدعاء، وتوقيت الاختبار ومركزه منشوران على بوابة الوزارة.' },
        { p: '**حصيلة الاختبار الكتابي.** حسب بلاغ الوزارة الصادر يوم **الأحد 29 نونبر 2026**، اجتاز الاختبار الكتابي ليوم 28 نونبر **108411 مترشحا** من أصل **125009 مدعوين**، أي بنسبة حضور بلغت **86,72%**، في 294 مركزا. وضُبطت **463 حالة غش** (0,43% من الحاضرين)، حُررت بشأنها محاضر أُحيلت على اللجان الجهوية المختصة للبت فيها واتخاذ العقوبات. ورصدت الوزارة كذلك **حالات تسريب لمواضيع الاختبارات** أثناء إجرائها: جرى التعامل الفوري مع عدد منها، فيما لا تزال التحريات جارية بشأن الحالات الأخرى. ونُشرت نتائج الكتابي يوم **10 دجنبر**، حسب الأكاديميات، مع لوائح المدعوين لاجتياز الاختبار الشفوي.' },
        { p: 'الدورات السابقة للمقارنة:' },
        { table: { head: ['المرحلة', 'أكتوبر 2024', 'يناير 2025 (الابتدائي)', 'نونبر 2025'], rows: [
          ['مقاعد الابتدائي', '4052', '442', '3383 (2383 مزدوج، 1000 أمازيغية)'],
          ['السن الأقصى', '30 سنة', '30 سنة', '35 سنة'],
          ['الترشيح', '6 – 23 شتنبر 2024', 'أواخر دجنبر 2024 – 10 يناير 2025', '30 أكتوبر – 13 نونبر 2025'],
          ['لوائح المدعوين للكتابي', 'فاتح أكتوبر 2024', 'لم تنقلها المصادر', '17 نونبر 2025'],
          ['الاختبار الكتابي', '5 أكتوبر 2024', '18 يناير 2025', '22 نونبر 2025'],
          ['الاختبار الشفوي', '15 – 23 أكتوبر 2024', 'نُشرت لوائح المدعوين يوم 25 يناير 2025', '2 – 11 دجنبر 2025'],
          ['النتائج النهائية', '28 أكتوبر 2024', 'فبراير 2025 (التسجيل بالمراكز يومي 24 و25 فبراير)', '4 يناير 2026 (التسجيل بالمراكز من 6 إلى 9 يناير)'],
        ] } },
        { p: 'كل مواعيد دورة 2026 موجودة في [أجندة المباريات](@/outils/calendrier-concours/) مع إمكانية إضافتها إلى مفكرتك. وتُنشر اللوائح والنتائج على men.gov.ma وwolouj.men.gov.ma.' },
        { callout: 'info', text: 'أُعلن أن النتائج النهائية لدورة 2025 ستصدر يوم 16 دجنبر، لكنها لم تُنشر إلا يوم **4 يناير 2026** بعد تأخر المداولات: قد يتأخر بدوره موعد 29 دجنبر 2026.' },
      ] },
      { id: 'cadres-specialistes', h: 'أطر المختصين بالمراكز الجهوية: 1759 منصبًا (دجنبر 2026)', blocks: [
        { callout: 'info', text: 'أُجري الاختبار الكتابي يوم **السبت 5 دجنبر 2026** (حسب التوقيت المتداول: من 8:30 إلى 11:30 ثم من 14:30 إلى 16:30). وتُنشر **نتائج الكتابي** ولوائح المدعوين لاجتياز **الاختبار الشفوي** حسب الأكاديميات **منذ السبت 12 دجنبر** (كان الإعلان يحددها يوم 11)، وتحدد كل أكاديمية مكان وتوقيت الشفوي. **بُرمج الشفوي من 16 إلى 23 دجنبر**، ثم تُرتقب **النتائج النهائية ابتداءً من 29 دجنبر**. وكل نقطة تقل عن 5/20 في الكتابي موجبة للإقصاء. وهذه المباراة مختلفة عن مباراة أطر التدريس: فهي تكوّن أطرًا لا يمارسون التدريس.' },
        { p: 'أعلنت وزارة التربية الوطنية يوم **9 نونبر 2026** عن مباريات ولوج **سلك تكوين أطر المختصين التربويين والمختصين الاجتماعيين ومختصي الاقتصاد والإدارة** بالمراكز الجهوية لمهن التربية والتكوين (دورة دجنبر 2026). ويُشترط الحصول على **الإجازة** (الأساسية أو المهنية) أو ما يعادلها، في المسالك التي يحددها الإعلان لكل تخصص، وألا يتجاوز السن **40 سنة** في تاريخ إجراء المباراة. ويُخصص 25% من المناصب لقدماء المقاومين وقدماء المحاربين وقدماء العسكريين وذوي حقوقهم، و7% للأشخاص في وضعية إعاقة.' },
        { ul: [
          '**1000** من المختصين الاجتماعيين؛',
          '**559** من مختصي الاقتصاد والإدارة؛',
          '**200** من المختصين التربويين: 100 لتحضير المختبرات المدرسية و100 للحراسة التربوية والتوثيق.',
        ] },
        { steps: [
          '**25 نونبر، الساعة 16:30**: انتهاء الترشيح عبر wolouj.men.gov.ma.',
          '**27 نونبر**: الانتقاء الأولي على أساس الملفات. **2 دجنبر**: لوائح المدعوين لاجتياز الاختبار الكتابي حسب الأكاديميات (كان الإعلان يحددها في 30 نونبر).',
          '**السبت 5 دجنبر 2026**: الاختبار الكتابي، وهو اختباران خاصان بالتخصص: من 8:30 إلى 11:30 (3 ساعات، المعامل 3) ومن 14:30 إلى 16:30 (ساعتان، المعامل 2)، حسب التوقيت المتداول.',
          '**ابتداءً من 12 دجنبر**: نتائج الاختبار الكتابي ولوائح المدعوين للشفوي، حسب الأكاديميات (كان الإعلان يحددها يوم الجمعة 11).',
          '**من 16 إلى 23 دجنبر**: الاختبار الشفوي (15 دقيقة للتحضير و30 دقيقة للمناقشة، المعامل 3). وكل نقطة تقل عن 5/20 في الكتابي موجبة للإقصاء.',
          '**ابتداءً من 29 دجنبر**: النتائج النهائية. التسجيل بالمراكز من **31 دجنبر إلى 2 يناير 2027**، وانطلاق التكوين يوم **4 يناير 2027**.',
        ] },
        { p: 'هذه المواعيد مأخوذة من ملحق الإعلان الرسمي المنشور على men.gov.ma. أما التدريب في هذه الصفحة فيُعدّ للاختبار الكتابي لأساتذة الابتدائي، وليس لمباراة أطر المختصين.' },
      ] },
      { id: 'preparation', h: 'التحضير', blocks: [
        { ul: [
          '**حمّل بطاقات التوصيف** الخاصة بتخصصك فور صدورها: فهي تحدد المجالات المقيَّمة وأوزانها.',
          '**المواد**: النحو والإملاء بالعربية والفرنسية، الأعداد والكسور والأعداد العشرية، الهندسة والقياس، المفاهيم العلمية في الابتدائي.',
          '**الديداكتيك**: النقل والعقد الديداكتيكيان، العوائق والأخطاء، الوضعيات المشكلة، نهج التقصي، تنظيم المنهاج المنقح في وحدات من خمسة أسابيع.',
          '**علوم التربية**: نظريات التعلم، علم النفس النمائي، الأهداف والكفايات والتقويم.',
          '**التنقيط السلبي**: لا تجب إلا إذا كنت متأكدا بما يكفي؛ فمع خصم نقطة عن كل خطأ، يُفقد الجواب العشوائي نقطا في المتوسط.',
          '**الشفوي**: حضّر تقديم مسارك ودوافعك، وتحليل وضعية من داخل القسم.',
        ] },
        { practice: true },
        { p: 'يحاكي الامتحان التجريبي بنية الاختبار الكتابي (المواد، الديداكتيك، علوم التربية) بصيغة أسئلة متعددة الاختيارات وبسلم +1 / −1، وهو ليس موضوعا رسميا.' },
      ] },
    ],
    faq: [
      { q: 'أين أجد توصيف مباراة التعليم 2026-2027؟', a: 'تنشر وزارة التربية الوطنية بطاقات توصيف الاختبارات الكتابية لكل تخصص على men.gov.ma مع إعلان الدورة، وهي تحدد مجالات الاختبار ومحاوره ووزن كل منها. وتلخص هذه الصفحة توصيف دورة نونبر 2025 للابتدائي المزدوج كما نقلته المواقع المتخصصة: مواد التخصص وديدكتيكها وعلوم التربية. وتشير المواقع المتخصصة إلى أن إعلان دورة 2026 يعدّل تنظيم الاختبارات ومدتها ومعاملاتها، فحمّل بطاقات الدورة من men.gov.ma قبل المراجعة.' },
      { q: 'هل ما زالت مباراة أطر الأكاديميات قائمة؟', a: 'ليس بهذا الاسم: منذ 2024 يتم توظيف الأساتذة عبر مباراة ولوج سلك تأهيل أطر التدريس بالمراكز الجهوية لمهن التربية والتكوين، مع الترشيح عبر wolouj.men.gov.ma. وتُنشر النتائج حسب الجهة والمركز.' },
      { q: 'ما هو السن الأقصى لاجتياز مباراة التعليم؟', a: '40 سنة في تاريخ المباراة بالنسبة لدورة نونبر 2026 (الاختبار الكتابي يوم 28 نونبر 2026)، مقابل 35 سنة في نونبر 2025 و30 سنة من 2021 إلى يناير 2025.' },
      { q: 'ما هي الاختبارات الكتابية لمباراة التعليم الابتدائي؟', a: 'أسئلة متعددة الاختيارات في أربع مواد (العربية، الفرنسية، الرياضيات، العلوم) وفي ديداكتيكها، واختبار مشترك في علوم التربية (25 سؤالا في ساعة واحدة في نونبر 2025).' },
      { q: 'هل يشترط الحصول على الإجازة في التربية للتدريس بالابتدائي؟', a: 'لا: بالنسبة للابتدائي تُقبل جميع تخصصات الإجازة (دورة نونبر 2026، حسب ما نقلته المواقع عن الإعلان). ويُستثنى حاملو الإجازة في التربية أو خريجو المسالك الجامعية للتربية من الانتقاء الأولي على أساس الملفات.' },
      { q: 'متى تُجرى مباراة التعليم 2026؟', a: 'أُجري الاختبار الكتابي يوم السبت 28 نونبر 2026، واجتازه 108411 مترشحا من أصل 125009 مدعوين حسب حصيلة الوزارة ليوم 29 نونبر، بعد ترشيحات استُقبلت من 5 إلى 19 نونبر 2026 عبر wolouj.men.gov.ma. ونُشرت نتائج الكتابي يوم 10 دجنبر حسب الأكاديميات، وبُرمج الاختبار الشفوي من 14 إلى 23 دجنبر، والنتائج النهائية مرتقبة ابتداءً من 29 دجنبر.' },
      { q: 'أين أجد نتائج الكتابي لمباراة التعليم 2026؟', a: 'نُشرت نتائج الاختبار الكتابي لدورة نونبر 2026 يوم الخميس 10 دجنبر، لائحة لكل أكاديمية، مع روابط على men.gov.ma. وهذه اللوائح بمثابة استدعاء لاجتياز الاختبار الشفوي من 14 إلى 23 دجنبر، وتحدد كل أكاديمية مكانه وتوقيته. أما النتائج النهائية، مع لائحة الانتظار، فمرتقبة ابتداءً من 29 دجنبر.' },
      { q: 'هل توظف المراكز الجهوية لمهن التربية والتكوين أطرًا غير الأساتذة؟', a: 'نعم. تتضمن مباريات ولوج سلك تكوين أطر المختصين (دورة دجنبر 2026) 1759 منصبًا: 1000 من المختصين الاجتماعيين، و559 من مختصي الاقتصاد والإدارة، و200 من المختصين التربويين (المختبرات المدرسية، والحراسة التربوية والتوثيق). ويُشترط الحصول على الإجازة وألا يتجاوز السن 40 سنة؛ وقد انتهى الترشيح، الذي جرى من 11 إلى 25 نونبر 2026 عبر wolouj.men.gov.ma؛ ونُشرت لوائح المدعوين للكتابي حسب الأكاديميات يوم 2 دجنبر، وأُجري الاختبار الكتابي يوم السبت 5 دجنبر 2026؛ وتُنشر نتائج الكتابي حسب الأكاديميات منذ 12 دجنبر، وبُرمج الشفوي من 16 إلى 23 دجنبر، والنتائج النهائية مرتقبة ابتداءً من 29 دجنبر.' },
      { q: 'كم عدد المقاعد في مباراة التعليم 2026؟', a: '17953 مقعدا بعد الإعلان التكميلي ليوم 4 نونبر 2026: 7023 بالابتدائي (6023 للتخصص المزدوج و1000 للأمازيغية)، و8870 بالإعدادي، و2060 بالتأهيلي. وكان الإعلان الأول ليوم 3 نونبر يتضمن 15590 مقعدا.' },
      { q: 'كم عدد المترشحين لمباراة التعليم 2026؟', a: '301373 ترشيحا إلى غاية يوم الجمعة 20 نونبر 2026 حسب الوزارة، على 17953 مقعدا، أي قرابة 17 ترشيحا لكل مقعد. 38,75% منها لمترشحين من 18 إلى 25 سنة، و9,96% (30018) لمترشحين من 36 إلى 40 سنة، قُبلوا بفضل رفع السن الأقصى إلى 40 سنة. وبعد الانتقاء الأولي، ضمت لوائح 25 نونبر 124971 مترشحا؛ وحسب حصيلة الوزارة، اجتاز 108411 من أصل 125009 مدعوين الاختبار الكتابي يوم 28 نونبر (86,72%).' },
    ],
  },
};
