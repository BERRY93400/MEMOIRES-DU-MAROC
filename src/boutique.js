import { COLLECTIONS, PRODUCTS, filterProducts, cartAdd, cartSet, cartCount, sanitizeCart, sanitizeOverrides, esc } from './boutique-core.js';

const T = {
  fr: { kicker:'BOUTIQUE — CONCEPTS', title:'Mémoires du Maroc Collections', intro:'Une boutique en préparation : chaque pièce est un concept illustré, pas un produit disponible. Aucune vente, aucun paiement, aucun stock pour l’instant.', all:'Toutes les collections', search:'Rechercher un concept…', favOnly:'Mes favoris', concept:'Concept — non disponible à la vente', price:'Prix : non défini', stock:'Stock : aucun produit disponible', details:'Voir la fiche', addCart:'Ajouter au panier local', fav:'Favori', close:'Fermer', cart:'Panier local', cartEmpty:'Votre panier local est vide.', cartNote:'Panier de démonstration, conservé sur cet appareil. Aucune commande ni paiement n’est possible pour l’instant.', qty:'Quantité', remove:'Retirer', clearCart:'Vider le panier', checkout:'Commande indisponible', giftTitle:'Fiches cadeaux (concepts)', giftText:'Idées de coffrets cadeaux à offrir plus tard : coffret découverte, duo famille, carnet + mug. Aucune carte cadeau n’est vendue ni rechargeable aujourd’hui.', artisansTitle:'Artisans & savoir-faire', artisansText:'Le projet veut mettre en valeur les savoir-faire marocains — zellige, tissage, poterie, maroquinerie — sans inventer d’atelier, d’origine ou de certification. Les artisans partenaires seront présentés ici uniquement avec leur accord et des informations vérifiées.', legalTitle:'Livraison, retours, confidentialité, conditions', delivery:'Livraison : aucune expédition n’existe encore. Les zones, délais et frais seront publiés avant toute première vente.', returns:'Retours : aucun produit n’étant vendu, aucun retour n’est possible. Le droit de rétractation applicable sera décrit dans les conditions définitives.', privacy:'Confidentialité : ce site ne collecte aucune donnée sur un serveur. Favoris, panier et préférences restent dans le navigateur de votre appareil (localStorage). Aucun traceur publicitaire. L’hébergeur (GitHub Pages) et les sites externes ouverts au clic (ex. Google Maps, Wikimedia) appliquent leurs propres journaux et politiques.', terms:'Conditions générales : brouillon non contractuel. Avant toute vente : identité du vendeur, prix TTC, TVA, livraison, rétractation, médiation et garanties devront être publiés et validés.', contactTitle:'Contact & service client', contactText:'Le formulaire ci-dessous enregistre votre message uniquement sur cet appareil : il n’est envoyé à personne tant qu’aucun canal de contact officiel n’est ouvert.', name:'Votre nom', email:'Votre e-mail', message:'Votre message', saveMsg:'Enregistrer sur cet appareil', msgSaved:'Message enregistré localement (non envoyé).', adminTitle:'Administration locale (préparation)', adminText:'Espace de préparation sur cet appareil uniquement : masquer un concept, ajouter une note interne, exporter/importer la configuration. Aucun mot de passe n’est stocké dans le code public ; une vraie administration multi-utilisateurs exigera un backend et des comptes protégés (voir ARCHITECTURE-COMMERCE.md).', hidden:'Masqué', note:'Note interne', exportCfg:'Exporter la configuration (JSON)', importCfg:'Importer', stats:'Concepts', visible:'visibles', inCart:'dans le panier', favs:'favoris', visualAlt:'Illustration conceptuelle originale, produit non disponible', desc:'Direction créative inspirée du patrimoine marocain. Matière, dimensions, origine et fabrication restent à définir avec de vrais partenaires ; rien n’est affirmé ici.', collection:'Collection', invalidJson:'JSON invalide', noResults:'Aucun concept ne correspond à votre recherche.' },
  en: { kicker:'SHOP — CONCEPTS', title:'Mémoires du Maroc Collections', intro:'A shop in preparation: every piece is an illustrated concept, not an available product. No sales, no payment, no stock for now.', all:'All collections', search:'Search a concept…', favOnly:'My favorites', concept:'Concept — not available for sale', price:'Price: not set', stock:'Stock: no products available', details:'View details', addCart:'Add to local cart', fav:'Favorite', close:'Close', cart:'Local cart', cartEmpty:'Your local cart is empty.', cartNote:'Demo cart kept on this device. No order or payment is possible yet.', qty:'Quantity', remove:'Remove', clearCart:'Clear cart', checkout:'Ordering unavailable', giftTitle:'Gift ideas (concepts)', giftText:'Future gift-box ideas: discovery box, family duo, notebook + mug. No gift card is sold or reloadable today.', artisansTitle:'Artisans & know-how', artisansText:'The project aims to highlight Moroccan know-how — zellige, weaving, pottery, leather goods — without inventing workshops, origins or certifications. Partner artisans will appear here only with their consent and verified information.', legalTitle:'Delivery, returns, privacy, terms', delivery:'Delivery: no shipping exists yet. Areas, times and fees will be published before any first sale.', returns:'Returns: as nothing is sold, no returns are possible. Applicable withdrawal rights will be described in the final terms.', privacy:'Privacy: this site collects no data on a server. Favorites, cart and preferences stay in your device browser (localStorage). No advertising trackers. The host (GitHub Pages) and external sites opened on click (e.g. Google Maps, Wikimedia) apply their own logs and policies.', terms:'Terms: non-contractual draft. Before any sale: seller identity, prices incl. tax, VAT, delivery, withdrawal, mediation and warranties must be published and validated.', contactTitle:'Contact & customer care', contactText:'The form below saves your message only on this device: it is sent to nobody until an official contact channel opens.', name:'Your name', email:'Your email', message:'Your message', saveMsg:'Save on this device', msgSaved:'Message saved locally (not sent).', adminTitle:'Local administration (preparation)', adminText:'Preparation space on this device only: hide a concept, add an internal note, export/import configuration. No password is stored in public code; real multi-user administration will require a backend and protected accounts (see ARCHITECTURE-COMMERCE.md).', hidden:'Hidden', note:'Internal note', exportCfg:'Export configuration (JSON)', importCfg:'Import', stats:'Concepts', visible:'visible', inCart:'in cart', favs:'favorites', visualAlt:'Original concept illustration, product unavailable', desc:'Creative direction inspired by Moroccan heritage. Material, dimensions, origin and making remain to be defined with real partners; nothing is claimed here.', collection:'Collection', invalidJson:'Invalid JSON', noResults:'No concept matches your search.' },
  ar: { kicker:'المتجر — تصاميم تصورية', title:'Mémoires du Maroc Collections', intro:'متجر قيد التحضير: كل قطعة تصميم تصوري مصور، وليست منتجا متاحا. لا بيع ولا دفع ولا مخزون حاليا.', all:'كل المجموعات', search:'ابحث عن تصميم…', favOnly:'مفضلتي', concept:'تصميم تصوري — غير متاح للبيع', price:'الثمن: غير محدد', stock:'المخزون: لا منتجات متاحة', details:'عرض البطاقة', addCart:'أضف إلى السلة المحلية', fav:'مفضلة', close:'إغلاق', cart:'السلة المحلية', cartEmpty:'سلتك المحلية فارغة.', cartNote:'سلة تجريبية محفوظة على هذا الجهاز. لا طلب ولا دفع ممكن حاليا.', qty:'الكمية', remove:'حذف', clearCart:'إفراغ السلة', checkout:'الطلب غير متاح', giftTitle:'أفكار هدايا (تصاميم)', giftText:'أفكار علب هدايا مستقبلية: علبة اكتشاف، ثنائي عائلي، دفتر + كوب. لا تباع أي بطاقة هدية اليوم.', artisansTitle:'الحرفيون والمهارات', artisansText:'يهدف المشروع إلى إبراز المهارات المغربية — الزليج والنسيج والفخار والجلد — دون اختراع ورشات أو أصول أو شهادات. سيعرض الحرفيون الشركاء هنا فقط بموافقتهم ومعلومات متحقق منها.', legalTitle:'التوصيل والإرجاع والخصوصية والشروط', delivery:'التوصيل: لا يوجد شحن بعد. ستنشر المناطق والآجال والرسوم قبل أول بيع.', returns:'الإرجاع: بما أنه لا يباع شيء، لا إرجاع ممكن. سيوصف حق التراجع في الشروط النهائية.', privacy:'الخصوصية: هذا الموقع لا يجمع أي بيانات على خادم. تبقى المفضلة والسلة والتفضيلات في متصفح جهازك. لا متتبعات إعلانية. يطبق المضيف (GitHub Pages) والمواقع الخارجية المفتوحة عند النقر سجلاتها وسياساتها الخاصة.', terms:'الشروط: مسودة غير تعاقدية. قبل أي بيع يجب نشر هوية البائع والأسعار والضريبة والتوصيل والتراجع والوساطة والضمانات والتحقق منها.', contactTitle:'اتصل بنا وخدمة الزبناء', contactText:'النموذج أسفله يحفظ رسالتك على هذا الجهاز فقط: لا ترسل إلى أحد حتى تفتح قناة اتصال رسمية.', name:'اسمك', email:'بريدك الإلكتروني', message:'رسالتك', saveMsg:'حفظ على هذا الجهاز', msgSaved:'حفظت الرسالة محليا (لم ترسل).', adminTitle:'الإدارة المحلية (تحضير)', adminText:'فضاء تحضير على هذا الجهاز فقط: إخفاء تصميم، إضافة ملاحظة داخلية، تصدير/استيراد الإعدادات. لا كلمة سر في الكود العام؛ الإدارة الحقيقية متعددة المستخدمين تتطلب خادما وحسابات محمية.', hidden:'مخفي', note:'ملاحظة داخلية', exportCfg:'تصدير الإعدادات (JSON)', importCfg:'استيراد', stats:'التصاميم', visible:'ظاهرة', inCart:'في السلة', favs:'مفضلة', visualAlt:'رسم تصوري أصلي، المنتج غير متاح', desc:'اتجاه إبداعي مستوحى من التراث المغربي. المادة والأبعاد والأصل والصنع ستحدد مع شركاء حقيقيين؛ لا شيء مؤكد هنا.', collection:'المجموعة', invalidJson:'JSON غير صالح', noResults:'لا تصميم يطابق بحثك.' },
  es: { kicker:'TIENDA — CONCEPTOS', title:'Mémoires du Maroc Collections', intro:'Una tienda en preparación: cada pieza es un concepto ilustrado, no un producto disponible. Sin ventas, sin pago, sin stock por ahora.', all:'Todas las colecciones', search:'Buscar un concepto…', favOnly:'Mis favoritos', concept:'Concepto — no disponible para la venta', price:'Precio: no definido', stock:'Stock: ningún producto disponible', details:'Ver ficha', addCart:'Añadir al carrito local', fav:'Favorito', close:'Cerrar', cart:'Carrito local', cartEmpty:'Tu carrito local está vacío.', cartNote:'Carrito de demostración guardado en este dispositivo. Ningún pedido ni pago es posible todavía.', qty:'Cantidad', remove:'Quitar', clearCart:'Vaciar carrito', checkout:'Pedido no disponible', giftTitle:'Ideas de regalo (conceptos)', giftText:'Futuras cajas de regalo: caja descubrimiento, dúo familiar, cuaderno + taza. Hoy no se vende ninguna tarjeta regalo.', artisansTitle:'Artesanos y saber hacer', artisansText:'El proyecto quiere destacar el saber hacer marroquí — zellige, tejido, cerámica, marroquinería — sin inventar talleres, orígenes ni certificaciones. Los artesanos socios aparecerán solo con su acuerdo e información verificada.', legalTitle:'Entrega, devoluciones, privacidad, condiciones', delivery:'Entrega: aún no hay envíos. Zonas, plazos y gastos se publicarán antes de la primera venta.', returns:'Devoluciones: al no venderse nada, no hay devoluciones. El derecho de desistimiento se describirá en las condiciones finales.', privacy:'Privacidad: este sitio no recoge datos en un servidor. Favoritos, carrito y preferencias quedan en el navegador de tu dispositivo. Sin rastreadores publicitarios. El alojamiento (GitHub Pages) y los sitios externos abiertos al hacer clic aplican sus propios registros y políticas.', terms:'Condiciones: borrador no contractual. Antes de vender: identidad del vendedor, precios con impuestos, IVA, entrega, desistimiento, mediación y garantías deberán publicarse y validarse.', contactTitle:'Contacto y atención al cliente', contactText:'El formulario guarda tu mensaje solo en este dispositivo: no se envía a nadie hasta abrir un canal oficial.', name:'Tu nombre', email:'Tu correo', message:'Tu mensaje', saveMsg:'Guardar en este dispositivo', msgSaved:'Mensaje guardado localmente (no enviado).', adminTitle:'Administración local (preparación)', adminText:'Espacio de preparación solo en este dispositivo: ocultar un concepto, nota interna, exportar/importar configuración. Ninguna contraseña en el código público; la administración real multiusuario exigirá backend y cuentas protegidas.', hidden:'Oculto', note:'Nota interna', exportCfg:'Exportar configuración (JSON)', importCfg:'Importar', stats:'Conceptos', visible:'visibles', inCart:'en el carrito', favs:'favoritos', visualAlt:'Ilustración conceptual original, producto no disponible', desc:'Dirección creativa inspirada en el patrimonio marroquí. Material, dimensiones, origen y fabricación se definirán con socios reales; nada se afirma aquí.', collection:'Colección', invalidJson:'JSON no válido', noResults:'Ningún concepto coincide con tu búsqueda.' },
};
const $ = (id) => document.getElementById(id);
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || JSON.stringify(d)); } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
let lang = 'fr', collection = 'all', query = '', favOnly = false;
let cart = sanitizeCart(load('mm-cart', {}));
const rawFavs = load('mm-shop-favorites', []); let favorites = (Array.isArray(rawFavs) ? rawFavs : []).filter((id) => PRODUCTS.some((p) => p.id === id));
let overrides = sanitizeOverrides(load('mm-admin-overrides', {}));
const t = () => T[lang] || T.fr;
const visibleProducts = () => PRODUCTS.filter((p) => !overrides[p.id]?.hidden);

function render() {
  lang = document.documentElement.lang || 'fr'; if (!T[lang]) lang = 'fr';
  const x = t();
  $('boutique-kicker').textContent = x.kicker; $('boutique-title').textContent = x.title; $('boutique-intro').textContent = x.intro;
  $('boutique-search').placeholder = x.search; $('boutique-search').setAttribute('aria-label', x.search);
  $('boutique-favonly').textContent = `★ ${x.favOnly}`; $('boutique-favonly').setAttribute('aria-pressed', String(favOnly));
  $('boutique-cart-btn').textContent = `🛒 ${x.cart} (${cartCount(cart)})`;
  $('boutique-filters').innerHTML = [`<button type="button" data-col="all" aria-pressed="${collection === 'all'}">${esc(x.all)}</button>`,
    ...COLLECTIONS.map((c) => `<button type="button" data-col="${c.id}" aria-pressed="${collection === c.id}">${c.icon} ${esc(c.name[lang])}</button>`)].join('');
  const list = filterProducts(visibleProducts(), { collection, query, lang, favoritesOnly: favOnly, favorites });
  $('boutique-grid').innerHTML = list.map((p) => {
    const col = COLLECTIONS.find((c) => c.id === p.collection);
    return `<article class="b-card"><div class="b-visual"><img src="src/assets/concept.svg" alt="${esc(p.name[lang])} — ${esc(x.visualAlt)}" loading="lazy"><span class="b-badge">${esc(x.concept)}</span></div>
    <div class="b-copy"><p class="b-col">${col.icon} ${esc(col.name[lang])}</p><h3>${esc(p.name[lang])}</h3>
    <p class="b-meta">${esc(x.price)} · ${esc(x.stock)}</p>
    <div class="b-actions"><button type="button" data-detail="${p.id}">${esc(x.details)}</button>
    <button type="button" data-add="${p.id}">${esc(x.addCart)}</button>
    <button type="button" data-fav="${p.id}" aria-pressed="${favorites.includes(p.id)}" aria-label="${esc(x.fav)}: ${esc(p.name[lang])}">${favorites.includes(p.id) ? '★' : '☆'}</button></div></div></article>`;
  }).join('') || `<p class="b-empty">${esc(x.noResults)}</p>`;
  renderCart(); renderStatic(); renderAdmin();
}
function renderCart() {
  const x = t(); const items = Object.entries(cart);
  $('cart-title').textContent = x.cart; $('cart-note').textContent = x.cartNote;
  $('cart-items').innerHTML = items.length ? items.map(([id, qty]) => {
    const p = PRODUCTS.find((v) => v.id === id);
    return `<div class="cart-row"><span>${esc(p.name[lang])}<br><small>${esc(x.concept)}</small></span>
    <label>${esc(x.qty)} <input type="number" min="0" max="99" value="${qty}" data-qty="${id}" inputmode="numeric"></label>
    <button type="button" data-remove="${id}">${esc(x.remove)}</button></div>`;
  }).join('') : `<p>${esc(x.cartEmpty)}</p>`;
  $('cart-clear').textContent = x.clearCart; $('cart-checkout').textContent = x.checkout; $('cart-close').textContent = `${x.close} ×`;
}
function renderStatic() {
  const x = t();
  $('gift-title').textContent = x.giftTitle; $('gift-text').textContent = x.giftText;
  $('artisans-title').textContent = x.artisansTitle; $('artisans-text').textContent = x.artisansText;
  $('legal-title').textContent = x.legalTitle;
  $('legal-body').innerHTML = [x.delivery, x.returns, x.privacy, x.terms].map((s) => `<p>${esc(s)}</p>`).join('');
  $('contact-title').textContent = x.contactTitle; $('contact-text').textContent = x.contactText;
  $('contact-name-label').textContent = x.name; $('contact-email-label').textContent = x.email; $('contact-message-label').textContent = x.message;
  $('contact-save').textContent = x.saveMsg;
}
function renderAdmin() {
  const x = t();
  $('admin-title').textContent = x.adminTitle; $('admin-text').textContent = x.adminText;
  $('admin-stats').textContent = `${x.stats}: ${PRODUCTS.length} · ${visibleProducts().length} ${x.visible} · ${cartCount(cart)} ${x.inCart} · ${favorites.length} ${x.favs}`;
  $('admin-export').textContent = x.exportCfg; $('admin-import-label').textContent = x.importCfg;
  $('admin-list').innerHTML = PRODUCTS.map((p) => `<div class="admin-row"><span>${esc(p.name[lang])}</span>
    <label><input type="checkbox" data-hide="${p.id}" ${overrides[p.id]?.hidden ? 'checked' : ''}> ${esc(x.hidden)}</label>
    <input type="text" maxlength="200" placeholder="${esc(x.note)}" value="${esc(overrides[p.id]?.note || '')}" data-note="${p.id}"></div>`).join('');
}
function openDetail(id) {
  const p = PRODUCTS.find((v) => v.id === id); if (!p) return; const x = t();
  const col = COLLECTIONS.find((c) => c.id === p.collection);
  $('boutique-detail').innerHTML = `<article class="b-dialog" role="dialog" aria-modal="true" aria-label="${esc(p.name[lang])}">
    <button type="button" id="detail-close">${esc(x.close)} ×</button>
    <img src="src/assets/concept.svg" alt="${esc(p.name[lang])} — ${esc(x.visualAlt)}">
    <p class="b-col">${esc(x.collection)} : ${col.icon} ${esc(col.name[lang])}</p><h3>${esc(p.name[lang])}</h3>
    <p><strong>${esc(x.concept)}</strong></p><p>${esc(x.desc)}</p><p>${esc(x.price)} · ${esc(x.stock)}</p>
    <div class="b-actions"><button type="button" data-add="${p.id}">${esc(x.addCart)}</button>
    <button type="button" data-fav="${p.id}" aria-pressed="${favorites.includes(p.id)}">${favorites.includes(p.id) ? '★' : '☆'} ${esc(x.fav)}</button></div></article>`;
  $('boutique-detail').hidden = false; $('detail-close').focus();
  $('detail-close').onclick = () => { $('boutique-detail').hidden = true; };
}
document.addEventListener('click', (e) => {
  const col = e.target.closest('[data-col]'); if (col) { collection = col.dataset.col; render(); return; }
  const add = e.target.closest('[data-add]'); if (add) { cart = cartAdd(cart, add.dataset.add); save('mm-cart', cart); render(); return; }
  const fav = e.target.closest('[data-fav]'); if (fav) { const id = fav.dataset.fav; favorites = favorites.includes(id) ? favorites.filter((v) => v !== id) : [...favorites, id]; save('mm-shop-favorites', favorites); render(); if (!$('boutique-detail').hidden) openDetail(id); return; }
  const det = e.target.closest('[data-detail]'); if (det) { openDetail(det.dataset.detail); return; }
  const rem = e.target.closest('[data-remove]'); if (rem) { cart = cartSet(cart, rem.dataset.remove, 0); save('mm-cart', cart); render(); }
});
$('boutique-search').addEventListener('input', (e) => { query = e.target.value; render(); });
$('boutique-favonly').addEventListener('click', () => { favOnly = !favOnly; render(); });
$('boutique-cart-btn').addEventListener('click', () => { $('cart-panel').hidden = false; $('cart-close').focus(); });
$('cart-close').addEventListener('click', () => { $('cart-panel').hidden = true; });
$('cart-clear').addEventListener('click', () => { cart = {}; save('mm-cart', cart); render(); });
$('cart-items').addEventListener('change', (e) => { const i = e.target.closest('[data-qty]'); if (i) { cart = cartSet(cart, i.dataset.qty, i.value); save('mm-cart', cart); render(); } });
$('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const rawMsgs = load('mm-contact-local', []); const msgs = Array.isArray(rawMsgs) ? rawMsgs : [];
  msgs.push({ at: new Date().toISOString(), name: $('contact-name').value.slice(0, 100), email: $('contact-email').value.slice(0, 200), message: $('contact-message').value.slice(0, 2000) });
  save('mm-contact-local', msgs.slice(-20)); $('contact-status').textContent = t().msgSaved; e.target.reset();
});
$('admin-list').addEventListener('change', (e) => {
  const h = e.target.closest('[data-hide]'); const n = e.target.closest('[data-note]');
  if (h) overrides[h.dataset.hide] = { ...overrides[h.dataset.hide], hidden: h.checked };
  if (n) overrides[n.dataset.note] = { ...overrides[n.dataset.note], note: n.value.slice(0, 200) };
  overrides = sanitizeOverrides(overrides); save('mm-admin-overrides', overrides); render();
});
$('admin-export').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), overrides, cart, favorites }, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'memoires-du-maroc-config.json'; a.click(); URL.revokeObjectURL(a.href);
});
$('admin-import').addEventListener('change', async (e) => {
  const f = e.target.files[0]; if (!f) return; if (f.size > 262144) { $('admin-status').textContent = t().invalidJson; return; }
  try { const data = JSON.parse(await f.text()); if (!data || typeof data !== 'object' || Array.isArray(data) || !data.overrides || typeof data.overrides !== 'object' || !data.cart || typeof data.cart !== 'object') throw new Error('shape'); overrides = sanitizeOverrides(data.overrides); cart = sanitizeCart(data.cart); save('mm-admin-overrides', overrides); save('mm-cart', cart); render(); } catch { $('admin-status').textContent = t().invalidJson; }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { $('boutique-detail').hidden = true; $('cart-panel').hidden = true; } });
$('language').addEventListener('change', () => queueMicrotask(render));
render();
const ld=document.createElement('script');ld.type='application/ld+json';ld.textContent=JSON.stringify({'@context':'https://schema.org','@type':'WebSite',name:'Mémoires du Maroc',url:'https://berry93400.github.io/MEMOIRES-DU-MAROC/',inLanguage:['fr','en','ar','es']});document.head.appendChild(ld);
