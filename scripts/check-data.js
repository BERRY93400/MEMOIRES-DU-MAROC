import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const corpusPath = path.join(root, 'src/data/entries.json');
const data = JSON.parse(fs.readFileSync(corpusPath, 'utf8'));
const sourceTypeLabels = JSON.parse(fs.readFileSync(path.join(root, 'src/data/source-type-labels.json'), 'utf8'));
const errors = [];
const langs = ['fr', 'en', 'ar', 'es'];
const uniqueIds = (items, label) => {
  const ids = items.map((item) => item.id);
  if (new Set(ids).size !== ids.length) errors.push(`${label}: duplicate id`);
  return new Set(ids);
};
const periodIds = uniqueIds(data.periods, 'periods');
const categoryIds = uniqueIds(data.categories, 'categories');
const sourceIds = uniqueIds(data.sources, 'sources');
const entryIds = uniqueIds(data.entries, 'entries');
for (const source of data.sources) {
  try { if (new URL(source.url).protocol !== 'https:') errors.push(`source ${source.id}: URL must use HTTPS`); }
  catch { errors.push(`source ${source.id}: invalid URL`); }
  if (!source.title || !source.author) errors.push(`source ${source.id}: title or author missing`);
  if (source.type) {
    for (const lang of langs) {
      if (!sourceTypeLabels[source.type]?.[lang]) errors.push(`source ${source.id}: missing ${lang} type label`);
    }
  }
}
for (const type of Object.keys(sourceTypeLabels)) {
  for (const lang of langs) if (!sourceTypeLabels[type]?.[lang]) errors.push(`source type ${type}: missing ${lang} label`);
}
for (const item of data.entries) {
  if (!periodIds.has(item.period)) errors.push(`entry ${item.id}: unknown period ${item.period}`);
  if (!categoryIds.has(item.category)) errors.push(`entry ${item.id}: unknown category ${item.category}`);
  if (!Array.isArray(item.sourceIds) || item.sourceIds.length === 0) errors.push(`entry ${item.id}: no sources`);
  for (const id of item.sourceIds || []) if (!sourceIds.has(id)) errors.push(`entry ${item.id}: unknown source ${id}`);
  for (const id of item.related || []) if (!entryIds.has(id)) errors.push(`entry ${item.id}: unknown related entry ${id}`);
  if (!Number.isFinite(item.yearStart) || !Number.isFinite(item.yearEnd) || item.yearStart > item.yearEnd) errors.push(`entry ${item.id}: invalid chronology`);
  for (const lang of langs) {
    const tr = item.translations?.[lang];
    if (!tr?.title || !tr?.summary || !Array.isArray(tr?.body) || tr.body.length === 0) errors.push(`entry ${item.id}: incomplete ${lang} translation`);
    if (!item.dateLabel?.[lang]) errors.push(`entry ${item.id}: missing ${lang} date label`);
  }
}
if (errors.length) {
  console.error(errors.map((error) => `ERROR ${error}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log(`OK: ${data.entries.length} entries, ${data.sources.length} references, ${Object.keys(sourceTypeLabels).length} localized source types, ${langs.length} languages, ${data.periods.length} periods, ${data.categories.length} categories.`);
}
