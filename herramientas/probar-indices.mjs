import assert from 'node:assert/strict';
import {readFile,readdir} from 'node:fs/promises';
import {fold,matches} from '../coincidencias.mjs';

const files = (await readdir('indices')).filter(file=>file.endsWith('.json')).sort();
assert.deepEqual(files, ['01','02','03','04','05','06','07'].map(id=>id+'.json'));
const docs = await Promise.all(files.map(async file => JSON.parse(await readFile('indices/'+file,'utf8'))));
assert.deepEqual(docs.map(doc=>doc.length),[19,13,15,25,25,26,26]);
assert.ok(docs.flat().every(page=>typeof page === 'string' && page.length));
const counts = q => docs[6].map(page=>matches(page,fold(q)).length);
for (const [term,total,pages] of [['Einstein',50,19],['GRAVEDAD',8,4],['física de partículas',1,1],['zzzznohaycoincidencias',0,0]]) {
  const perPage = counts(term);
  assert.equal(perPage.reduce((a,b)=>a+b,0),total);
  assert.equal(perPage.filter(Boolean).length,pages);
}
assert.equal(counts('gravedad')[18],5);
assert.deepEqual(counts('fisica de   particulas'),counts('física de partículas'));
assert.deepEqual(matches('La fíSICA   de partículas', 'fisica de particulas'),[[3,26]]);
console.log('Índices I–VII verificados.');
