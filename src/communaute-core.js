// Logique pure de la communauté VIP MAROC (testable, sans DOM).
// Site statique 0 € : le profil et les contributions vivent sur l'appareil
// (localStorage). Aucun mot de passe n'est demandé ni stocké : il n'y a pas
// de faux système d'authentification. Les comptes multi-appareils et les
// commentaires publics réels exigent un backend gratuit (voir
// ARCHITECTURE-COMMUNAUTE.md), non activé.
export const COMMUNITY_LANGS = ['fr', 'en', 'ar', 'es'];

export const IDENTITY = {
  name: 'VIP MAROC',
  signature: 'THE WORLD LOVES MOROCCO',
  motto: {
    fr: 'Un pays, mille histoires, une communauté sans frontières.',
    en: 'One country, a thousand stories, a community without borders.',
    ar: 'بلد واحد، ألف حكاية، مجتمع بلا حدود.',
    es: 'Un país, mil historias, una comunidad sin fronteras.',
  },
};

// Distinctions symboliques et critères transparents publiés.
// Attribution uniquement sur contributions réelles vérifiées par modération.
export const DISTINCTIONS = [
  { id: 'ambassadeur', icon: '✦',
    name: { fr: 'Ambassadeur du patrimoine', en: 'Heritage Ambassador', ar: 'سفير التراث', es: 'Embajador del patrimonio' },
    criteria: {
      fr: 'Au moins 10 contributions validées par la modération et une présence régulière et bienveillante dans la communauté.',
      en: 'At least 10 contributions approved by moderation and a regular, kind presence in the community.',
      ar: 'عشر مساهمات على الأقل معتمدة من الإشراف وحضور منتظم ولطيف في المجتمع.',
      es: 'Al menos 10 contribuciones aprobadas por la moderación y una presencia regular y amable en la comunidad.' } },
  { id: 'gardien', icon: '❖',
    name: { fr: 'Gardien de la mémoire', en: 'Guardian of Memory', ar: 'حارس الذاكرة', es: 'Guardián de la memoria' },
    criteria: {
      fr: 'A partagé au moins 3 souvenirs, témoignages ou connaissances locales documentés et validés.',
      en: 'Has shared at least 3 documented memories, testimonies or local knowledge items, all approved.',
      ar: 'شارك ثلاث ذكريات أو شهادات أو معارف محلية موثقة ومعتمدة على الأقل.',
      es: 'Ha compartido al menos 3 recuerdos, testimonios o conocimientos locales documentados y aprobados.' } },
  { id: 'explorateur', icon: '◆',
    name: { fr: 'Explorateur du Maroc', en: 'Explorer of Morocco', ar: 'مستكشف المغرب', es: 'Explorador de Marruecos' },
    criteria: {
      fr: 'A proposé au moins 3 villages ou lieux à découvrir, avec des informations vérifiables.',
      en: 'Has proposed at least 3 villages or places to discover, with verifiable information.',
      ar: 'اقترح ثلاث قرى أو أماكن للاكتشاف على الأقل، بمعلومات قابلة للتحقق.',
      es: 'Ha propuesto al menos 3 pueblos o lugares por descubrir, con información verificable.' } },
  { id: 'contributeur', icon: '✿',
    name: { fr: 'Contributeur historique', en: 'Historical Contributor', ar: 'مساهم تاريخي', es: 'Contribuidor histórico' },
    criteria: {
      fr: 'A apporté au moins 1 source, correction ou précision historique vérifiée et retenue par la rédaction.',
      en: 'Has provided at least 1 verified historical source, correction or detail retained by the editors.',
      ar: 'قدم مصدرا تاريخيا واحدا على الأقل أو تصحيحا أو تدقيقا متحققا منه واعتمدته هيئة التحرير.',
      es: 'Ha aportado al menos 1 fuente, corrección o precisión histórica verificada y retenida por la redacción.' } },
];

// Pays (code ISO, noms FR/EN). Liste ouverte : « autre » + saisie libre.
const C = (code, fr, en) => ({ code, fr, en });
export const COUNTRIES = [
  C('MA', 'Maroc', 'Morocco'), C('FR', 'France', 'France'), C('BE', 'Belgique', 'Belgium'),
  C('ES', 'Espagne', 'Spain'), C('IT', 'Italie', 'Italy'), C('NL', 'Pays-Bas', 'Netherlands'),
  C('DE', 'Allemagne', 'Germany'), C('GB', 'Royaume-Uni', 'United Kingdom'), C('CH', 'Suisse', 'Switzerland'),
  C('CA', 'Canada', 'Canada'), C('US', 'États-Unis', 'United States'), C('DZ', 'Algérie', 'Algeria'),
  C('TN', 'Tunisie', 'Tunisia'), C('MR', 'Mauritanie', 'Mauritania'), C('SN', 'Sénégal', 'Senegal'),
  C('ML', 'Mali', 'Mali'), C('CI', 'Côte d’Ivoire', 'Ivory Coast'), C('EG', 'Égypte', 'Egypt'),
  C('SA', 'Arabie saoudite', 'Saudi Arabia'), C('AE', 'Émirats arabes unis', 'United Arab Emirates'),
  C('QA', 'Qatar', 'Qatar'), C('KW', 'Koweït', 'Kuwait'), C('LB', 'Liban', 'Lebanon'),
  C('JO', 'Jordanie', 'Jordan'), C('PS', 'Palestine', 'Palestine'), C('TR', 'Turquie', 'Türkiye'),
  C('PT', 'Portugal', 'Portugal'), C('SE', 'Suède', 'Sweden'), C('NO', 'Norvège', 'Norway'),
  C('DK', 'Danemark', 'Denmark'), C('AT', 'Autriche', 'Austria'), C('LU', 'Luxembourg', 'Luxembourg'),
  C('IE', 'Irlande', 'Ireland'), C('AU', 'Australie', 'Australia'), C('JP', 'Japon', 'Japan'),
  C('CN', 'Chine', 'China'), C('IN', 'Inde', 'India'), C('BR', 'Brésil', 'Brazil'),
  C('MX', 'Mexique', 'Mexico'), C('AR', 'Argentine', 'Argentina'), C('ZA', 'Afrique du Sud', 'South Africa'),
  C('NG', 'Nigeria', 'Nigeria'), C('GH', 'Ghana', 'Ghana'), C('CM', 'Cameroun', 'Cameroon'),
  C('other', 'Autre pays', 'Other country'),
];

export const CONTRIBUTION_TYPES = ['village', 'souvenir', 'connaissance', 'commentaire'];
export const MODERATION_STATES = ['pending', 'approved', 'rejected'];

const clean = (v, max) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);
const cleanMultiline = (v, max) => String(v ?? '').replace(/\r/g, '').trim().slice(0, max);

// Anti-spam basique et transparent : liens multiples, répétitions, longueur.
export function spamScore(text) {
  const s = String(text ?? '');
  let score = 0;
  const links = (s.match(/https?:\/\/|www\./gi) || []).length;
  if (links > 2) score += 3; else if (links === 2) score += 1;
  if (/(.)\1{9,}/.test(s)) score += 2;
  const words = s.toLowerCase().split(/\W+/).filter(Boolean);
  if (words.length >= 8) {
    const counts = {};
    for (const w of words) counts[w] = (counts[w] || 0) + 1;
    if (Math.max(...Object.values(counts)) / words.length > 0.4) score += 2;
  }
  if (s.length > 20 && s === s.toUpperCase()) score += 1;
  return score;
}

export function validateProfile(input = {}) {
  const errors = [];
  const displayName = clean(input.displayName, 60);
  const country = clean(input.country, 40);
  const countryOther = clean(input.countryOther, 60);
  const link = cleanMultiline(input.link, 600);
  if (displayName.length < 2) errors.push('displayName');
  if (!COUNTRIES.some((c) => c.code === country)) errors.push('country');
  if (country === 'other' && countryOther.length < 2) errors.push('countryOther');
  if (input.consent !== true) errors.push('consent');
  if (spamScore(link) >= 3) errors.push('spam');
  return { ok: errors.length === 0, errors,
    profile: { displayName, country, countryOther: country === 'other' ? countryOther : '',
      link, sharePublic: input.sharePublic === true, consent: true,
      lang: COMMUNITY_LANGS.includes(input.lang) ? input.lang : 'fr' } };
}

export function sanitizeProfile(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const v = validateProfile(raw);
  if (!v.ok) return null;
  return { ...v.profile,
    photo: typeof raw.photo === 'string' && raw.photo.startsWith('data:image/') && raw.photo.length < 400000 ? raw.photo : '',
    createdAt: clean(raw.createdAt, 40) };
}

export function validateContribution(input = {}) {
  const errors = [];
  const type = CONTRIBUTION_TYPES.includes(input.type) ? input.type : '';
  const title = clean(input.title, 140);
  const place = clean(input.place, 120);
  const body = cleanMultiline(input.body, 4000);
  const storyRef = clean(input.storyRef, 140);
  if (!type) errors.push('type');
  if (type === 'village' && place.length < 2) errors.push('place');
  if (type !== 'commentaire' && title.length < 3) errors.push('title');
  if (body.length < 10) errors.push('body');
  if (input.consent !== true) errors.push('consent');
  if (spamScore(body) >= 3 || spamScore(title) >= 3) errors.push('spam');
  return { ok: errors.length === 0, errors,
    contribution: { type, title, place, body, storyRef, consent: true,
      lang: COMMUNITY_LANGS.includes(input.lang) ? input.lang : 'fr', status: 'pending' } };
}

export function sanitizeContributions(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const item of raw.slice(0, 500)) {
    if (!item || typeof item !== 'object') continue;
    const v = validateContribution(item);
    if (!v.ok) continue;
    out.push({ ...v.contribution,
      id: clean(item.id, 60) || `c-${out.length}`,
      author: clean(item.author, 60),
      country: clean(item.country, 40),
      status: MODERATION_STATES.includes(item.status) ? item.status : 'pending',
      createdAt: clean(item.createdAt, 40) });
  }
  return out;
}

// File de modération locale : rien n'est « publié » sans approbation explicite.
export function moderate(contributions, id, decision) {
  if (!MODERATION_STATES.includes(decision) || decision === 'pending') return contributions;
  return contributions.map((c) => (c.id === id ? { ...c, status: decision } : c));
}

// Pays réellement représentés (profils/contributions consentis uniquement).
export function representedCountries(profile, contributions = []) {
  const set = new Set();
  if (profile?.sharePublic && profile.country) set.add(profile.country === 'other' ? profile.countryOther : profile.country);
  for (const c of contributions) if (c.status === 'approved' && c.country) set.add(c.country);
  return [...set].sort();
}

// Distinctions gagnées selon les critères publiés (contributions approuvées).
export function earnedDistinctions(contributions = []) {
  const approved = contributions.filter((c) => c.status === 'approved');
  const count = (types) => approved.filter((c) => types.includes(c.type)).length;
  const earned = [];
  if (approved.length >= 10) earned.push('ambassadeur');
  if (count(['souvenir', 'connaissance']) >= 3) earned.push('gardien');
  if (count(['village']) >= 3) earned.push('explorateur');
  if (count(['connaissance']) >= 1) earned.push('contributeur');
  return earned;
}

export function sanitizeStoryFavorites(raw) {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.map((v) => clean(v, 140)).filter(Boolean))].slice(0, 500);
}

// Export RGPD des données locales du membre.
export function exportMemberData(profile, contributions = [], storyFavorites = []) {
  return { exportedAt: new Date().toISOString(), community: 'VIP MAROC',
    note: 'Données conservées uniquement sur cet appareil (site statique, aucun serveur).',
    profile: profile ? { ...profile, photo: profile.photo ? '[photo locale]' : '' } : null,
    contributions, storyFavorites };
}
