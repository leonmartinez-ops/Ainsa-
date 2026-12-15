import fs from 'node:fs';
import assert from 'node:assert/strict';
const products=fs.readFileSync('productos/index.html','utf8');
const home=fs.readFileSync('index.html','utf8');
const ids=[...products.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
assert.equal((products.match(/data-product[ =]/g)||[]).length,26);
let sections='';
for(const slug of ['aceros','valvulas','tuberias','conexiones','ferreteria','contra-incendio']){
 assert(ids.includes(slug));assert(home.includes(`productos/${slug}/`));
 const content=fs.readFileSync(`productos/${slug}/index.html`,'utf8'); sections+=content;
 assert(content.includes("Ver catálogo"));assert(content.includes("https://wa.me/528114982892?text=Asesor%C3%ADa"));
 assert(content.includes('class="crumbs"'));
 assert.equal((content.match(/<details\b/g)||[]).length,(content.match(/<\/details>/g)||[]).length);
}
for(const provider of ['Villacero','Miller','Worcester','Emsa','Truper','Milwaukee','Urrea'])assert(sections.toLowerCase().includes(provider.toLowerCase()) || fs.readFileSync('catalogo/index.html','utf8').includes(provider),provider);
assert.equal((sections.match(/data-product[ =]/g)||[]).length,27);
assert(products.includes('data-product-search'));assert(products.includes('data-search-empty'));assert(products.includes('data-result-count'));
assert(!products.includes('supplier-cover'),'Downloads centralized');
assert(products.includes('ptr-cuadrado/'),'Existing detailed product retained');
console.log('OK: 26 products, 6 category routes, source suppliers, existing detail, search and central library.');
for(const slug of ['mangueras','juntas-y-empaques']) {
 assert(ids.includes(slug));
 assert(home.includes(`productos/${slug}/`));
 assert(fs.readFileSync(`productos/${slug}/index.html`,'utf8').includes("Asesoría"));
}
const ac=fs.readFileSync('productos/aceros/index.html','utf8');
for(const grade of ['1018','1045']) assert(ac.includes(`>Cold Rolled ${grade}</h3>`));
assert(!/12\s*L\s*14/i.test(ac));
assert(home.includes('assets/logos/urrea-oficial-rojo.png'));
assert(!home.includes('assets/logos/urrea.png'));
