// Logique pure de la boutique de concepts (testable, sans DOM).
// Aucun produit n'est disponible à la vente : prix et stock restent non définis
// tant qu'aucun fournisseur réel n'existe. Le panier est local et sans paiement.
export const LANGS = ['fr', 'en', 'ar', 'es'];
export const COLLECTIONS = [
  { id: 'femmes', icon: '✿', name: { fr: 'Femmes', en: 'Women', ar: 'نساء', es: 'Mujeres' } },
  { id: 'hommes', icon: '◆', name: { fr: 'Hommes', en: 'Men', ar: 'رجال', es: 'Hombres' } },
  { id: 'enfants', icon: '✦', name: { fr: 'Enfants', en: 'Children', ar: 'أطفال', es: 'Niños' } },
  { id: 'adolescents', icon: '▲', name: { fr: 'Adolescents', en: 'Teens', ar: 'مراهقون', es: 'Adolescentes' } },
  { id: 'familles', icon: '❖', name: { fr: 'Familles & couples', en: 'Families & couples', ar: 'عائلات وأزواج', es: 'Familias y parejas' } },
  { id: 'unisexe', icon: '●', name: { fr: 'Unisexe', en: 'Unisex', ar: 'للجنسين', es: 'Unisex' } },
  { id: 'maison', icon: '⌂', name: { fr: 'Maison & décoration', en: 'Home & decor', ar: 'المنزل والديكور', es: 'Hogar y decoración' } },
  { id: 'artisanat', icon: '✋', name: { fr: 'Artisanat marocain', en: 'Moroccan craft', ar: 'الحرف المغربية', es: 'Artesanía marroquí' } },
  { id: 'maroquinerie', icon: '▣', name: { fr: 'Maroquinerie', en: 'Leather goods', ar: 'المنتجات الجلدية', es: 'Marroquinería' } },
];
// name: [fr, en, ar, es]. Concepts uniquement : aucune matière, origine,
// fabricant ou certification n'est affirmée.
const P = (id, collection, fr, en, ar, es) => ({ id, collection, name: { fr, en, ar, es }, status: 'concept', price: null, stock: null });
export const PRODUCTS = [
  P('fem-caftan', 'femmes', 'Caftan brodé — concept', 'Embroidered caftan — concept', 'قفطان مطرز — تصميم تصوري', 'Caftán bordado — concepto'),
  P('fem-foulard', 'femmes', 'Foulard motifs zellige — concept', 'Zellige-pattern scarf — concept', 'وشاح بنقوش الزليج — تصميم تصوري', 'Pañuelo motivos zellige — concepto'),
  P('fem-bijou', 'femmes', 'Bijou pendentif étoile — concept', 'Star pendant jewel — concept', 'قلادة نجمة — تصميم تصوري', 'Colgante estrella — concepto'),
  P('fem-robe', 'femmes', 'Robe longue inspiration médina — concept', 'Medina-inspired long dress — concept', 'فستان طويل مستوحى من المدينة القديمة — تصميم تصوري', 'Vestido largo inspiración medina — concepto'),
  P('hom-djellaba', 'hommes', 'Djellaba contemporaine — concept', 'Contemporary djellaba — concept', 'جلابة عصرية — تصميم تصوري', 'Djellaba contemporánea — concepto'),
  P('hom-chemise', 'hommes', 'Chemise broderie discrète — concept', 'Shirt with discreet embroidery — concept', 'قميص بتطريز خفيف — تصميم تصوري', 'Camisa bordado discreto — concepto'),
  P('hom-babouches', 'hommes', 'Babouches — concept', 'Babouche slippers — concept', 'بلغة — تصميم تصوري', 'Babuchas — concepto'),
  P('hom-casquette', 'hommes', 'Casquette motif géométrique — concept', 'Geometric-pattern cap — concept', 'قبعة بنقش هندسي — تصميم تصوري', 'Gorra motivo geométrico — concepto'),
  P('enf-tee', 'enfants', 'T-shirt petit explorateur — concept', 'Little explorer T-shirt — concept', 'قميص المستكشف الصغير — تصميم تصوري', 'Camiseta pequeño explorador — concepto'),
  P('enf-livre', 'enfants', 'Livre illustré histoire du Maroc — concept', 'Illustrated Moroccan history book — concept', 'كتاب مصور عن تاريخ المغرب — تصميم تصوري', 'Libro ilustrado historia de Marruecos — concepto'),
  P('enf-peluche', 'enfants', 'Peluche lion de l’Atlas — concept', 'Atlas lion plush — concept', 'دمية أسد الأطلس — تصميم تصوري', 'Peluche león del Atlas — concepto'),
  P('enf-sac', 'enfants', 'Petit sac à dos école — concept', 'Small school backpack — concept', 'حقيبة ظهر مدرسية صغيرة — تصميم تصوري', 'Mochila escolar pequeña — concepto'),
  P('ado-hoodie', 'adolescents', 'Hoodie motifs urbains — concept', 'Urban-motif hoodie — concept', 'هودي بنقوش حضرية — تصميم تصوري', 'Sudadera motivos urbanos — concepto'),
  P('ado-coque', 'adolescents', 'Coque téléphone zellige — concept', 'Zellige phone case — concept', 'غطاء هاتف زليج — تصميم تصوري', 'Funda teléfono zellige — concepto'),
  P('ado-stickers', 'adolescents', 'Stickers monuments — concept', 'Monuments stickers — concept', 'ملصقات المعالم — تصميم تصوري', 'Pegatinas monumentos — concepto'),
  P('ado-casquette', 'adolescents', 'Casquette street médina — concept', 'Medina street cap — concept', 'قبعة شارع المدينة — تصميم تصوري', 'Gorra street medina — concepto'),
  P('fam-coffret', 'familles', 'Coffret découverte famille — concept', 'Family discovery box — concept', 'علبة اكتشاف عائلية — تصميم تصوري', 'Caja descubrimiento familiar — concepto'),
  P('fam-duo', 'familles', 'Duo assorti couple — concept', 'Matching couple duo — concept', 'ثنائي متناسق للأزواج — تصميم تصوري', 'Dúo a juego pareja — concepto'),
  P('fam-jeu', 'familles', 'Jeu de société voyage au Maroc — concept', 'Journey through Morocco board game — concept', 'لعبة لوحية رحلة في المغرب — تصميم تصوري', 'Juego de mesa viaje a Marruecos — concepto'),
  P('fam-album', 'familles', 'Album souvenirs familial — concept', 'Family memories album — concept', 'ألبوم ذكريات عائلي — تصميم تصوري', 'Álbum recuerdos familiar — concepto'),
  P('uni-tote', 'unisexe', 'Tote bag calligraphie — concept', 'Calligraphy tote bag — concept', 'حقيبة قماشية بالخط العربي — تصميم تصوري', 'Bolso tote caligrafía — concepto'),
  P('uni-tee', 'unisexe', 'T-shirt étoile géométrique — concept', 'Geometric star T-shirt — concept', 'قميص نجمة هندسية — تصميم تصوري', 'Camiseta estrella geométrica — concepto'),
  P('uni-mug', 'unisexe', 'Mug motifs andalous — concept', 'Andalusian-motif mug — concept', 'كوب بنقوش أندلسية — تصميم تصوري', 'Taza motivos andalusíes — concepto'),
  P('uni-carnet', 'unisexe', 'Carnet couverture zellige — concept', 'Zellige-cover notebook — concept', 'دفتر بغلاف زليج — تصميم تصوري', 'Cuaderno portada zellige — concepto'),
  P('mai-lanterne', 'maison', 'Lanterne ajourée — concept', 'Pierced lantern — concept', 'فانوس مخرم — تصميم تصوري', 'Linterna calada — concepto'),
  P('mai-coussin', 'maison', 'Coussin brodé — concept', 'Embroidered cushion — concept', 'وسادة مطرزة — تصميم تصوري', 'Cojín bordado — concepto'),
  P('mai-tapis', 'maison', 'Petit tapis motifs berbères — concept', 'Small Berber-motif rug — concept', 'سجادة صغيرة بنقوش أمازيغية — تصميم تصوري', 'Alfombra pequeña motivos bereberes — concepto'),
  P('mai-theiere', 'maison', 'Service à thé — concept', 'Tea set — concept', 'طقم شاي — تصميم تصوري', 'Juego de té — concepto'),
  P('art-poterie', 'artisanat', 'Poterie peinte à la main — concept', 'Hand-painted pottery — concept', 'فخار مرسوم يدويا — تصميم تصوري', 'Cerámica pintada a mano — concepto'),
  P('art-zellige', 'artisanat', 'Carreau zellige décoratif — concept', 'Decorative zellige tile — concept', 'بلاط زليج زخرفي — تصميم تصوري', 'Azulejo zellige decorativo — concepto'),
  P('art-tissage', 'artisanat', 'Tissage mural — concept', 'Wall weaving — concept', 'نسيج جداري — تصميم تصوري', 'Tapiz tejido — concepto'),
  P('art-bois', 'artisanat', 'Boîte en bois sculpté — concept', 'Carved wooden box — concept', 'علبة خشبية منحوتة — تصميم تصوري', 'Caja de madera tallada — concepto'),
  P('mar-sac-main', 'maroquinerie', 'Sac à main cuir — concept', 'Leather handbag — concept', 'حقيبة يد جلدية — تصميم تصوري', 'Bolso de mano de cuero — concepto'),
  P('mar-bandouliere', 'maroquinerie', 'Sac bandoulière cuir — concept', 'Leather crossbody bag — concept', 'حقيبة كتف جلدية — تصميم تصوري', 'Bandolera de cuero — concepto'),
  P('mar-pochette', 'maroquinerie', 'Pochette cuir — concept', 'Leather pouch — concept', 'محفظة صغيرة جلدية — تصميم تصوري', 'Neceser de cuero — concepto'),
  P('mar-portefeuille', 'maroquinerie', 'Portefeuille cuir — concept', 'Leather wallet — concept', 'محفظة جلدية — تصميم تصوري', 'Cartera de cuero — concepto'),
  P('mar-porte-cartes', 'maroquinerie', 'Porte-cartes cuir — concept', 'Leather card holder — concept', 'حامل بطاقات جلدي — تصميم تصوري', 'Tarjetero de cuero — concepto'),
  P('mar-ceinture', 'maroquinerie', 'Ceinture cuir — concept', 'Leather belt — concept', 'حزام جلدي — تصميم تصوري', 'Cinturón de cuero — concepto'),
];
export function filterProducts(products, { collection = 'all', query = '', lang = 'fr', favoritesOnly = false, favorites = [] } = {}) {
  const q = String(query).trim().toLocaleLowerCase(lang);
  return products.filter((p) =>
    (collection === 'all' || p.collection === collection) &&
    (!favoritesOnly || favorites.includes(p.id)) &&
    (!q || LANGS.some((l) => p.name[l].toLocaleLowerCase(l).includes(q))));
}
export function cartAdd(cart, id) {
  const next = { ...cart };
  next[id] = Math.min(99, (next[id] || 0) + 1);
  return next;
}
export function cartSet(cart, id, qty) {
  const next = { ...cart };
  const n = Math.max(0, Math.min(99, Math.floor(Number(qty) || 0)));
  if (n === 0) delete next[id]; else next[id] = n;
  return next;
}
export function cartCount(cart) { return Object.values(cart).reduce((a, b) => a + b, 0); }
export function sanitizeCart(raw, products = PRODUCTS) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const ids = new Set(products.map((p) => p.id));
  const out = {};
  for (const [id, qty] of Object.entries(raw)) {
    if (ids.has(id) && Number.isFinite(Number(qty)) && Number(qty) > 0) out[id] = Math.min(99, Math.floor(Number(qty)));
  }
  return out;
}
export function sanitizeOverrides(raw) {
  // Surcouches admin locales : visibilité et note interne uniquement.
  // Aucun prix/stock « réel » ne peut être publié depuis l'admin locale.
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const ids = new Set(PRODUCTS.map((p) => p.id));
  const out = {};
  for (const [id, v] of Object.entries(raw)) {
    if (!ids.has(id) || !v || typeof v !== 'object') continue;
    out[id] = { hidden: v.hidden === true, note: String(v.note || '').slice(0, 200) };
  }
  return out;
}
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// --- Campagne de lancement VIP ---
// Visuels de présentation générés par IA : ce ne sont PAS des photos de
// produits fabriqués. Chaque produit sans visuel dédié utilise le visuel
// de sa collection, toujours étiqueté « produit en préparation ».
export const PRODUCT_VISUALS = {
  'fem-caftan': 'src/assets/vip/fem-caftan.webp', 'fem-foulard': 'src/assets/vip/fem-foulard.webp',
  'fem-bijou': 'src/assets/vip/fem-bijou.webp', 'fem-robe': 'src/assets/vip/fem-robe.webp',
  'hom-djellaba': 'src/assets/vip/hom-djellaba.webp', 'hom-chemise': 'src/assets/vip/hom-chemise.webp',
  'hom-babouches': 'src/assets/vip/hom-babouches.webp', 'hom-casquette': 'src/assets/vip/hom-casquette.webp',
  'enf-tee': 'src/assets/vip/enf-tee.webp', 'enf-livre': 'src/assets/vip/enf-livre.webp',
  'enf-peluche': 'src/assets/vip/enf-peluche.webp', 'enf-sac': 'src/assets/vip/enf-sac.webp',
  'ado-hoodie': 'src/assets/vip/ado-hoodie.webp', 'ado-coque': 'src/assets/vip/ado-coque.webp',
  'ado-stickers': 'src/assets/vip/ado-stickers.webp', 'ado-casquette': 'src/assets/vip/ado-casquette.webp',
  'fam-coffret': 'src/assets/vip/fam-coffret.webp', 'fam-duo': 'src/assets/vip/fam-duo.webp',
  'fam-jeu': 'src/assets/vip/fam-jeu.webp', 'fam-album': 'src/assets/vip/fam-album.webp',
  'uni-tote': 'src/assets/vip/uni-tote.webp', 'uni-tee': 'src/assets/vip/uni-tee.webp',
  'uni-mug': 'src/assets/vip/uni-mug.webp', 'uni-carnet': 'src/assets/vip/uni-carnet.webp',
  'mai-lanterne': 'src/assets/vip/mai-lanterne.webp', 'mai-coussin': 'src/assets/vip/mai-coussin.webp',
  'mai-tapis': 'src/assets/vip/mai-tapis.webp', 'mai-theiere': 'src/assets/vip/mai-theiere.webp',
  'art-poterie': 'src/assets/vip/art-poterie.webp', 'art-zellige': 'src/assets/vip/art-zellige.webp',
  'art-tissage': 'src/assets/vip/art-tissage.webp', 'art-bois': 'src/assets/vip/art-bois.webp',
  'mar-sac-main': 'src/assets/vip/mar-sac-main.webp', 'mar-bandouliere': 'src/assets/vip/mar-bandouliere.webp',
  'mar-pochette': 'src/assets/vip/mar-pochette.webp', 'mar-portefeuille': 'src/assets/vip/mar-portefeuille.webp',
  'mar-porte-cartes': 'src/assets/vip/mar-porte-cartes.webp', 'mar-ceinture': 'src/assets/vip/mar-ceinture.webp',
};
export const HERO_VISUAL = 'src/assets/vip/hero-vip.webp';
export const UNIVERS_VISUALS = [
  { id: 'medina', img: 'src/assets/vip/univers-medina.webp', name: { fr: 'Médinas & portes traditionnelles', en: 'Medinas & traditional doors', ar: 'المدن القديمة والأبواب التقليدية', es: 'Medinas y puertas tradicionales' } },
  { id: 'riad', img: 'src/assets/vip/univers-riad.webp', name: { fr: 'Riads & zellige de Fès', en: 'Riads & Fes zellige', ar: 'الرياض وزليج فاس', es: 'Riads y zellige de Fez' } },
  { id: 'streetwear', img: 'src/assets/vip/uni-polo.webp', name: { fr: 'Mode moderne & streetwear', en: 'Modern fashion & streetwear', ar: 'الموضة العصرية والستريت وير', es: 'Moda moderna y streetwear' } },
];
export const COLLECTION_VISUALS = {
  femmes: 'src/assets/vip/fem-caftan.webp', hommes: 'src/assets/vip/hom-djellaba.webp',
  enfants: 'src/assets/vip/enf-peluche.webp', adolescents: 'src/assets/vip/ado-hoodie.webp',
  familles: 'src/assets/vip/fam-coffret.webp', unisexe: 'src/assets/vip/uni-tote.webp',
  maison: 'src/assets/vip/mai-lanterne.webp', artisanat: 'src/assets/vip/art-zellige.webp',
  maroquinerie: 'src/assets/vip/mar-sac-main.webp',
};
export function productVisual(product) {
  return PRODUCT_VISUALS[product.id] || COLLECTION_VISUALS[product.collection] || 'src/assets/concept.svg';
}
export const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]{2,}$/;
export function validateVipEntry(raw) {
  // Retourne {ok, errors[], entry} — consentement explicite obligatoire,
  // au moins un produit souhaité, e-mail valide. Aucune commande/paiement.
  const errors = [];
  const firstName = String(raw?.firstName || '').trim().slice(0, 80);
  const email = String(raw?.email || '').trim().slice(0, 200).toLowerCase();
  const ids = new Set(PRODUCTS.map((p) => p.id));
  const wanted = [...new Set(Array.isArray(raw?.wanted) ? raw.wanted : [])].filter((id) => ids.has(id));
  if (!firstName) errors.push('firstName');
  if (!EMAIL_RE.test(email)) errors.push('email');
  if (!wanted.length) errors.push('wanted');
  if (raw?.consent !== true) errors.push('consent');
  return { ok: errors.length === 0, errors, entry: errors.length ? null : { firstName, email, wanted, consent: true, lang: LANGS.includes(raw.lang) ? raw.lang : 'fr' } };
}
export function sanitizeVipList(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const item of raw.slice(-500)) {
    const v = validateVipEntry(item);
    if (v.ok) out.push({ ...v.entry, at: String(item.at || '').slice(0, 40) });
  }
  return out;
}
export function vipStats(list) {
  const clean = sanitizeVipList(list);
  const byProduct = {};
  for (const e of clean) for (const id of e.wanted) byProduct[id] = (byProduct[id] || 0) + 1;
  const ranking = Object.entries(byProduct).map(([id, count]) => ({ id, count })).sort((a, b) => b.count - a.count);
  return { total: clean.length, byProduct, ranking };
}
export function vipToCsv(list) {
  const clean = sanitizeVipList(list);
  const cell = (s) => `"${String(s).replace(/"/g, '""')}"`;
  const rows = [['date', 'prenom', 'email', 'langue', 'produits_souhaites'].join(';')];
  for (const e of clean) rows.push([e.at, e.firstName, e.email, e.lang, e.wanted.join(',')].map(cell).join(';'));
  return rows.join('\n');
}
