import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src=fs.readFileSync(new URL('../src/audiences.js',import.meta.url),'utf8');
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
test('men, children, teens, families/couples and unisex have navigable translated concepts',()=>{
 for(const x of ["['Homme','Men','رجال','Hombre']","['Enfant','Children','أطفال','Infantil']","['Adolescent','Teen','مراهقون','Adolescentes']","['Famille','Family','عائلة','Familia']","['Unisexe','Unisex','للجميع','Unisex']"]) assert.ok(src.includes(x),`missing audience ${x}`);
 for(const term of ['T-shirt zellige','Polo patrimoine','T-shirt motifs géométriques','streetwear','Coffret découverte familial','T-shirt coupe universelle']) assert.ok(src.toLowerCase().includes(term.toLowerCase()),`missing concept ${term}`);
 for(const lang of ['fr','en','ar','es']) assert.ok(src.includes(`${lang}:{title:`),`missing ${lang}`);
 assert.match(html,/id="audience-filter"/);assert.match(html,/id="audience-detail"/);
 assert.match(src,/CONCEPT — NON DISPONIBLE/);assert.match(src,/no item is available for sale/i);
});
