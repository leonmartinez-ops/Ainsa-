import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const code=fs.readFileSync('assets/scripts/app.js','utf8').split('const search =')[1].split('const closeMenu')[0];
const products=[{textContent:'Lámina rolada en frío',dataset:{category:'aceros'}},{textContent:'Tubo Cédula 30',dataset:{category:'tuberias'}}];
function control(value=''){return{value,addEventListener(e,fn){this[e]=fn},focus(){}}}
const search=control(),area=control('todos'),clear=control(),status={},empty={};
const map={'[data-product-search]':search,'[data-product-area]':area,'[data-clear-search]':clear,'[data-result-count]':status,'[data-search-empty]':empty};
const document={querySelector:s=>map[s],querySelectorAll:()=>products};
vm.runInNewContext('const search ='+code,{document});
search.value='lamina';search.input();assert.equal(products[0].hidden,false);assert.equal(products[1].hidden,true);assert.equal(status.textContent,'1 producto encontrado');
search.value='zzzzz';search.input();assert.equal(empty.hidden,false);
clear.click();assert(products.every(p=>!p.hidden));assert.equal(empty.hidden,true);
area.value='tuberias';area.change();assert.equal(products[0].hidden,true);assert.equal(products[1].hidden,false);
console.log('OK: accent-insensitive search, zero result, reset and category filter.');
