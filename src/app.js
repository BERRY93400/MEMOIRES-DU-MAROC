import { filterEntries } from './search.js';
import { googleMapsSearchUrl } from './maps.js';
import { renderSourceType } from './source-types.js';

const LANGS = ['fr', 'en', 'ar', 'es'];
const copy = {
  fr: {
    pageTitle: 'Lire l’histoire du Maroc, à travers les siècles.', eyebrow: 'Une bibliothèque historique ouverte',
    intro: 'Des premières traces humaines au Maroc contemporain. Chaque notice est reliée à ses sources.',
    heroAlt: 'Colonnes antiques du Capitole de Volubilis, au Maroc', heroCaption: 'Volubilis · Maroc antique',
    heroNote: 'Une première collection, vivante et soigneusement référencée.', explore: 'Explorer les notices',
    factNotices: 'notices documentées', factSources: 'références', factLanguages: 'langues',
    factNote: 'Les notices sont un point de départ, pas un inventaire exhaustif.',
    searchEyebrow: 'Parcourir la collection', searchHeading: 'Une histoire, plusieurs portes d’entrée.',
    searchLabel: 'Rechercher dans l’encyclopédie', searchPlaceholder: 'Rechercher une personne, une ville, une période…',
    period: 'Toutes les périodes', category: 'Tous les thèmes', clear: 'Effacer les filtres',
    collectionEyebrow: 'L’encyclopédie', browse: 'Parcourir', timeline: 'Chronologie', favorites: 'Favoris',
    landmarks: 'Repères', recent: 'Consultées récemment', recentEmpty: 'Vos notices consultées apparaîtront ici.',
    offline: 'Disponible hors ligne après la première visite', all: 'Toutes les périodes', count: 'notices',
    empty: 'Aucune notice ne correspond à cette recherche.', open: 'Lire la notice', close: 'Fermer la notice',
    sources: 'Références', related: 'Notices reliées', uncertainty: 'Datation et débats',
    save: 'Ajouter aux favoris', unsave: 'Retirer des favoris', export: 'Exporter',
    footer: 'Un projet éditorial en cours — les notices et leurs limites sont documentées.',
    sourceLink: 'Voir les sources', nav: 'Navigation principale', language: 'Langue de l’interface',
    loadError: 'Le corpus ne peut pas être chargé. Réessayez dans quelques instants.',
    mapLink: 'Rechercher ce lieu sur Google Maps',
    mapNote: 'Ouvre une recherche Google Maps : le résultat n’est pas un repère validé et les localités couvertes ne sont pas exhaustives.',
    statusDraft: 'Brouillon', statusReview: 'En vérification', statusValidated: 'Validée'
  },
  en: {
    pageTitle: 'Read Morocco’s history, century by century.', eyebrow: 'An open history library',
    intro: 'From the earliest traces of human life to contemporary Morocco. Every entry links to its sources.',
    heroAlt: 'Ancient columns at the Capitol of Volubilis, Morocco', heroCaption: 'Volubilis · Ancient Morocco',
    heroNote: 'A growing first collection, carefully referenced.', explore: 'Explore the entries',
    factNotices: 'documented entries', factSources: 'references', factLanguages: 'languages',
    factNote: 'These entries are a starting point, not an exhaustive inventory.',
    searchEyebrow: 'Browse the collection', searchHeading: 'Many ways into one history.',
    searchLabel: 'Search the encyclopedia', searchPlaceholder: 'Search for a person, city or period…',
    period: 'All periods', category: 'All topics', clear: 'Clear filters',
    collectionEyebrow: 'The encyclopedia', browse: 'Browse', timeline: 'Timeline', favorites: 'Saved',
    landmarks: 'Landmarks', recent: 'Recently viewed', recentEmpty: 'Your recent entries will appear here.',
    offline: 'Available offline after your first visit', all: 'All periods', count: 'entries',
    empty: 'No entries match this search.', open: 'Read entry', close: 'Close entry',
    sources: 'References', related: 'Related entries', uncertainty: 'Dating and debate',
    save: 'Add to saved entries', unsave: 'Remove from saved entries', export: 'Export',
    footer: 'An editorial project in progress — entries and their limits are documented.',
    sourceLink: 'View sources', nav: 'Main navigation', language: 'Interface language',
    loadError: 'The collection could not be loaded. Please try again shortly.',
    mapLink: 'Search for this place on Google Maps',
    mapNote: 'Opens a Google Maps search: the result is not a verified map point, and covered localities are not exhaustive.',
    statusDraft: 'Draft', statusReview: 'Under review', statusValidated: 'Validated'
  },
  ar: {
    pageTitle: 'اقرأ تاريخ المغرب عبر القرون.', eyebrow: 'مكتبة تاريخية مفتوحة',
    intro: 'من أقدم آثار الوجود البشري إلى المغرب المعاصر. كل مادة مرتبطة بمصادرها.',
    heroAlt: 'أعمدة الكابيتول القديمة في وليلي بالمغرب', heroCaption: 'وليلي · المغرب القديم',
    heroNote: 'مجموعة أولى متجددة وموثقة بعناية.', explore: 'استكشف المواد',
    factNotices: 'مواد موثقة', factSources: 'مراجع', factLanguages: 'لغات',
    factNote: 'هذه المواد نقطة انطلاق وليست جردًا شاملًا.',
    searchEyebrow: 'تصفّح المجموعة', searchHeading: 'تاريخ واحد ومداخل متعددة.',
    searchLabel: 'ابحث في الموسوعة', searchPlaceholder: 'ابحث عن شخصية أو مدينة أو فترة…',
    period: 'كل الفترات', category: 'كل الموضوعات', clear: 'مسح عوامل التصفية',
    collectionEyebrow: 'الموسوعة', browse: 'تصفّح', timeline: 'الخط الزمني', favorites: 'المحفوظات',
    landmarks: 'محطات', recent: 'شوهدت مؤخرًا', recentEmpty: 'ستظهر المواد التي شاهدتها هنا.',
    offline: 'متاحة دون اتصال بعد الزيارة الأولى', all: 'كل الفترات', count: 'مواد',
    empty: 'لا توجد مواد تطابق هذا البحث.', open: 'اقرأ المادة', close: 'إغلاق المادة',
    sources: 'المراجع', related: 'مواد ذات صلة', uncertainty: 'التأريخ والنقاش',
    save: 'أضف إلى المحفوظات', unsave: 'أزل من المحفوظات', export: 'تصدير',
    footer: 'مشروع تحريري قيد الإنجاز — توثّق المواد وحدودها.',
    sourceLink: 'عرض المصادر', nav: 'التنقل الرئيسي', language: 'لغة الواجهة',
    loadError: 'تعذّر تحميل المجموعة. حاول مرة أخرى بعد قليل.',
    mapLink: 'ابحث عن هذا المكان على خرائط Google',
    mapNote: 'يفتح بحثًا في خرائط Google؛ والنتيجة ليست نقطة جغرافية مؤكدة، كما أن الأماكن المشمولة غير شاملة.',
    statusDraft: 'مسودة', statusReview: 'قيد المراجعة', statusValidated: 'معتمدة'
  },
  es: {
    pageTitle: 'Leer la historia de Marruecos, siglo a siglo.', eyebrow: 'Una biblioteca histórica abierta',
    intro: 'Desde las primeras huellas humanas hasta el Marruecos contemporáneo. Cada entrada enlaza sus fuentes.',
    heroAlt: 'Columnas antiguas del Capitolio de Volubilis, Marruecos', heroCaption: 'Volubilis · Marruecos antiguo',
    heroNote: 'Una primera colección en crecimiento, cuidadosamente documentada.', explore: 'Explorar las entradas',
    factNotices: 'entradas documentadas', factSources: 'referencias', factLanguages: 'idiomas',
    factNote: 'Estas entradas son un punto de partida, no un inventario exhaustivo.',
    searchEyebrow: 'Explorar la colección', searchHeading: 'Una historia, muchas puertas de entrada.',
    searchLabel: 'Buscar en la enciclopedia', searchPlaceholder: 'Buscar una persona, ciudad o periodo…',
    period: 'Todos los periodos', category: 'Todos los temas', clear: 'Borrar filtros',
    collectionEyebrow: 'La enciclopedia', browse: 'Explorar', timeline: 'Cronología', favorites: 'Guardados',
    landmarks: 'Hitos', recent: 'Consultados recientemente', recentEmpty: 'Tus entradas recientes aparecerán aquí.',
    offline: 'Disponible sin conexión tras la primera visita', all: 'Todos los periodos', count: 'entradas',
    empty: 'Ninguna entrada coincide con esta búsqueda.', open: 'Leer entrada', close: 'Cerrar entrada',
    sources: 'Referencias', related: 'Entradas relacionadas', uncertainty: 'Datación y debate',
    save: 'Guardar entrada', unsave: 'Quitar de guardados', export: 'Exportar',
    footer: 'Proyecto editorial en curso — se documentan las entradas y sus límites.',
    sourceLink: 'Ver fuentes', nav: 'Navegación principal', language: 'Idioma de la interfaz',
    loadError: 'No se pudo cargar la colección. Vuelve a intentarlo en unos instantes.',
    mapLink: 'Buscar este lugar en Google Maps',
    mapNote: 'Abre una búsqueda de Google Maps: el resultado no es un punto verificado y las localidades incluidas no son exhaustivas.',
    statusDraft: 'Borrador', statusReview: 'En revisión', statusValidated: 'Validada'
  }
};

const shell = {
  fr: { skip: 'Aller au contenu' }, en: { skip: 'Skip to content' },
  ar: { skip: 'انتقل إلى المحتوى' }, es: { skip: 'Ir al contenido' }
};
const state = {
  lang: 'fr', data: null, sourceTypeLabels: null, view: 'browse', period: 'all', category: 'all', query: '',
  selected: null, favorites: new Set(readList('mm-favorites')), recent: readList('mm-recent')
};
const $ = (id) => document.getElementById(id);
const t = (key) => copy[state.lang][key] || copy.fr[key] || key;
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const text = (value) => value?.[state.lang] ?? value?.fr ?? '';
function readList(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
function entry(id) { return state.data.entries.find((item) => item.id === id); }
function categoryLabel(id) { return text(state.data.categories.find((item) => item.id === id)?.label) || id; }
function periodLabel(id) { return text(state.data.periods.find((item) => item.id === id)?.label) || id; }

function setLanguage(lang) {
  if (!LANGS.includes(lang)) return;
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dir = document.documentElement.dir;
  try { localStorage.setItem('mm-language', lang); } catch {}
  $('language').value = lang;
  $('language').setAttribute('aria-label', t('language'));
  $('page-title').textContent = t('pageTitle');
  $('skip-link').textContent = shell[lang].skip;
  $('view-tabs').setAttribute('aria-label', t('nav'));
  document.title = `Mémoires du Maroc — ${t('browse')}`;
  document.querySelectorAll('[data-i18n]').forEach((node) => { node.textContent = t(node.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-alt]').forEach((node) => { node.alt = t(node.dataset.i18nAlt); });
  $('search').placeholder = t('searchPlaceholder');
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.querySelector('.tab-label').textContent = t(tab.dataset.view);
  });
  if (state.data) render();
}

function initSelect(select, items, label, selected) {
  select.innerHTML = `<option value="all">${escapeHtml(label)}</option>${items.map((item) => `<option value="${escapeHtml(item.id)}">${escapeHtml(text(item.label))}</option>`).join('')}`;
  select.value = items.some((item) => item.id === selected) ? selected : 'all';
}
function renderPeriods() {
  $('period-list').innerHTML = state.data.periods.map((period) =>
    `<button class="period-link${state.period === period.id ? ' selected' : ''}" type="button" data-period="${escapeHtml(period.id)}" aria-pressed="${state.period === period.id}">${escapeHtml(text(period.label))}</button>`
  ).join('');
  initSelect($('period-filter'), state.data.periods, t('period'), state.period);
  initSelect($('category-filter'), state.data.categories, t('category'), state.category);
}
function renderRecent() {
  const rows = state.recent.map(entry).filter(Boolean).slice(0, 5);
  $('recent-list').innerHTML = rows.map((item) => {
    const title = item.translations[state.lang] || item.translations.fr;
    return `<button class="recent-link" type="button" data-open="${escapeHtml(item.id)}">${escapeHtml(title.title)}</button>`;
  }).join('') || `<span class="recent-link">${escapeHtml(t('recentEmpty'))}</span>`;
}
function activeEntries() {
  return filterEntries(state.data.entries, {
    lang: state.lang, query: state.query, period: state.period, category: state.category,
    view: state.view, favorites: state.favorites, periodLabel, categoryLabel
  });
}
function renderList() {
  const rows = activeEntries();
  $('result-count').textContent = `${rows.length} ${t('count')}`;
  $('empty-state').hidden = rows.length > 0;
  $('empty-state').textContent = t('empty');
  $('results').innerHTML = rows.map((item) => {
    const translation = item.translations[state.lang] || item.translations.fr;
    const saved = state.favorites.has(item.id);
    return `<article class="entry-card">
      <div class="entry-date">${escapeHtml(text(item.dateLabel))}</div>
      <div class="entry-copy">
        <div class="entry-type">${escapeHtml(categoryLabel(item.category))} · ${escapeHtml(periodLabel(item.period))}</div>
        <h3 class="entry-title"><button type="button" data-open="${escapeHtml(item.id)}">${escapeHtml(translation.title)}</button></h3>
        <p class="entry-summary">${escapeHtml(translation.summary)}</p>
        <div class="entry-meta">${item.sourceIds.length} ${escapeHtml(t('sources').toLocaleLowerCase(state.lang))}</div>
      </div>
      <button class="entry-action${saved ? ' is-favorite' : ''}" type="button" data-favorite="${escapeHtml(item.id)}" aria-label="${escapeHtml(saved ? t('unsave') : t('save'))}" title="${escapeHtml(saved ? t('unsave') : t('save'))}">${saved ? '★' : '☆'}</button>
    </article>`;
  }).join('');
  $('favorite-count').textContent = state.favorites.size;
  $('section-kicker').textContent = state.view === 'timeline' ? t('timeline') : state.view === 'favorites' ? t('favorites') : t('explore');
  $('section-title').textContent = state.period === 'all' ? t('all') : periodLabel(state.period);
  document.querySelectorAll('.tab').forEach((tab) => {
    const active = tab.dataset.view === state.view;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
  });
}
function renderDetail() {
  const panel = $('detail-panel');
  const item = state.selected ? entry(state.selected) : null;
  if (!item) { panel.hidden = true; panel.innerHTML = ''; return; }
  const translation = item.translations[state.lang] || item.translations.fr;
  const sources = item.sourceIds.map((id) => state.data.sources.find((source) => source.id === id)).filter(Boolean);
  const related = (item.related || []).map(entry).filter(Boolean);
  const statusKey = item.editorialStatus === 'VALIDÉE' ? 'statusValidated' : item.editorialStatus === 'BROUILLON' ? 'statusDraft' : 'statusReview';
  const mapLink = item.mapQuery
    ? `<aside class="map-search"><a href="${escapeHtml(googleMapsSearchUrl(item.mapQuery))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('mapLink'))} ↗</a><p>${escapeHtml(t('mapNote'))}</p></aside>`
    : '';
  panel.hidden = false;
  panel.innerHTML = `<div class="detail-top"><span class="entry-type">${escapeHtml(categoryLabel(item.category))} · ${escapeHtml(periodLabel(item.period))}</span><button type="button" class="detail-close" data-close>${escapeHtml(t('close'))} ×</button></div>
    <p class="editorial-status">${escapeHtml(t(statusKey))}</p>
    <p class="detail-date">${escapeHtml(text(item.dateLabel))}</p><h2 class="detail-title">${escapeHtml(translation.title)}</h2><p class="detail-summary">${escapeHtml(translation.summary)}</p>
    <div class="detail-body">${(translation.body || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>
    ${translation.note ? `<aside class="uncertainty"><strong>${escapeHtml(t('uncertainty'))} — </strong>${escapeHtml(translation.note)}</aside>` : ''}
    ${mapLink}
    <section class="detail-sources"><h3>${escapeHtml(t('sources'))}</h3><ol>${sources.map((source) => `<li><a href="${escapeHtml(safeUrl(source.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.title)}</a>${source.author ? ` — ${escapeHtml(source.author)}` : ''}${source.year ? ` (${escapeHtml(source.year)})` : ''}${source.type ? renderSourceType(source.type, state.lang, state.sourceTypeLabels) : ''}</li>`).join('')}</ol></section>
    ${related.length ? `<section><h3>${escapeHtml(t('related'))}</h3><div class="related-list">${related.map((relatedItem) => `<button class="related-button" type="button" data-open="${escapeHtml(relatedItem.id)}">${escapeHtml(text(relatedItem.translations[state.lang]?.title || relatedItem.translations.fr.title))}</button>`).join('')}</div></section>` : ''}`;
}
function render() {
  renderPeriods();
  renderRecent();
  renderList();
  renderDetail();
  $('stats-notices').textContent = state.data.entries.length;
  $('stats-sources').textContent = state.data.sources.length;
}
function openEntry(id) {
  const item = entry(id);
  if (!item) return;
  state.selected = item.id;
  state.recent = [item.id, ...state.recent.filter((value) => value !== item.id)].slice(0, 8);
  try { localStorage.setItem('mm-recent', JSON.stringify(state.recent)); } catch {}
  render();
  panelScroll();
}
function panelScroll() {
  $('detail-panel').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
function toggleFavorite(id) {
  if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
  try { localStorage.setItem('mm-favorites', JSON.stringify([...state.favorites])); } catch {}
  render();
}
function safeUrl(value) {
  try { const url = new URL(value); return url.protocol === 'https:' ? url.href : '#'; }
  catch { return '#'; }
}
function exportData() {
  const payload = { exportedAt: new Date().toISOString(), language: state.lang, favorites: [...state.favorites], recent: state.recent, encyclopedia: state.data };
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'memoires-du-maroc-export.json';
  anchor.click();
  URL.revokeObjectURL(url);
}

$('language').addEventListener('change', (event) => setLanguage(event.target.value));
$('search').addEventListener('input', (event) => { state.query = event.target.value; renderList(); });
$('period-filter').addEventListener('change', (event) => { state.period = event.target.value; render(); });
$('category-filter').addEventListener('change', (event) => { state.category = event.target.value; render(); });
$('clear-filters').addEventListener('click', () => {
  state.query = ''; state.period = 'all'; state.category = 'all'; state.view = 'browse';
  $('search').value = '';
  render();
});
$('view-tabs').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-view]');
  if (!tab) return;
  state.view = tab.dataset.view;
  renderList();
});
$('period-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-period]');
  if (!button) return;
  state.period = button.dataset.period;
  render();
});
$('results').addEventListener('click', (event) => {
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) toggleFavorite(favorite.dataset.favorite);
  const open = event.target.closest('[data-open]');
  if (open) openEntry(open.dataset.open);
});
$('recent-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-open]');
  if (button) openEntry(button.dataset.open);
});
$('detail-panel').addEventListener('click', (event) => {
  const close = event.target.closest('[data-close]');
  if (close) { state.selected = null; renderDetail(); return; }
  const open = event.target.closest('[data-open]');
  if (open) openEntry(open.dataset.open);
});
$('export').addEventListener('click', exportData);
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
    event.preventDefault(); $('search').focus();
  }
  if (event.key === 'Escape' && state.selected) { state.selected = null; renderDetail(); }
});

async function start() {
  const preferred = localStorage.getItem('mm-language');
  if (LANGS.includes(preferred)) state.lang = preferred;
  setLanguage(state.lang);
  try {
    const [response, labelsResponse] = await Promise.all([
      fetch('src/data/entries.json'),
      fetch('src/data/source-type-labels.json')
    ]);
    if (!response.ok) throw new Error(`Corpus HTTP ${response.status}`);
    if (!labelsResponse.ok) throw new Error(`Source-type labels HTTP ${labelsResponse.status}`);
    [state.data, state.sourceTypeLabels] = await Promise.all([response.json(), labelsResponse.json()]);
    const required = ['periods', 'categories', 'entries', 'sources'];
    if (!required.every((key) => Array.isArray(state.data[key]))) throw new Error('Invalid corpus structure');
    render();
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
  } catch (error) {
    console.error('Unable to load encyclopedia corpus:', error);
    $('results').innerHTML = '';
    $('empty-state').hidden = false;
    $('empty-state').textContent = t('loadError');
  }
}
start();
