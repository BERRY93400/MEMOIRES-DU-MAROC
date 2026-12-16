const normalize = (value, locale) => String(value ?? '').normalize('NFKC').toLocaleLowerCase(locale);

export function filterEntries(entries, options) {
  const {
    lang = 'fr', query = '', period = 'all', category = 'all', view = 'browse',
    favorites = new Set(), periodLabel = () => '', categoryLabel = () => ''
  } = options;
  const q = normalize(query.trim(), lang);
  const rows = entries.filter((item) => {
    const translation = item.translations[lang] || item.translations.fr;
    const haystack = normalize([
      translation.title,
      translation.summary,
      ...(translation.body || []),
      ...(item.tags || []),
      periodLabel(item.period),
      categoryLabel(item.category)
    ].join(' '), lang);
    return (!q || haystack.includes(q)) &&
      (period === 'all' || item.period === period) &&
      (category === 'all' || item.category === category) &&
      (view !== 'favorites' || favorites.has(item.id));
  });
  return view === 'timeline' ? rows.slice().sort((a, b) => a.yearStart - b.yearStart) : rows;
}
