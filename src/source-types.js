const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

export function localizedSourceType(type, language, translations) {
  return translations?.[type]?.[language] ?? translations?.[type]?.fr ?? type ?? '';
}

export function renderSourceType(type, language, translations) {
  const label = localizedSourceType(type, language, translations);
  return `<small class="source-type">${escapeHtml(label)}</small>`;
}
