import {fold, matches} from './coincidencias.mjs';

const el = id => document.getElementById(id);
const cache = new Map();
const number = i => String(i + 1).padStart(2, '0');
function pages(i) {
  if (!cache.has(i)) {
    cache.set(i, fetch('indices/' + number(i) + '.json').then(response => {
      if (!response.ok) throw Error('Índice no disponible');
      return response.json();
    }).catch(error => {
      cache.delete(i);
      throw error;
    }));
  }
  return cache.get(i);
}

function snippet(text, ranges) {
  const line = document.createElement('span');
  let cursor = Math.max(0, ranges[0][0] - 76);
  const end = Math.min(text.length, ranges[0][1] + 110);
  if (cursor) line.append('…');
  for (const [from,to] of ranges) {
    if (from >= end) break;
    const mark = document.createElement('mark');
    mark.textContent = text.slice(from,to);
    line.append(text.slice(cursor,from),mark);
    cursor = to;
  }
  line.append(text.slice(cursor,end));
  if (end < text.length) line.append('…');
  return line;
}

export function init(names, paths) {
  const scope = el('pdf-scope'), field = el('pdf-query');
  const status = el('pdf-status'), results = el('pdf-results');
  names.forEach((name,i) => scope.add(new Option(number(i) + ' · ' + name, i)));
  let generation = 0, timer;
  async function search() {
    clearTimeout(timer);
    const token = ++generation;
    const query = fold(field.value);
    results.replaceChildren();
    if (!query) {
      status.textContent = 'Busca en el texto completo, con o sin tildes.';
      return;
    }
    status.textContent = 'Buscando en los documentos…';
    const docs = scope.value === '' ? paths.map((_,i) => i) : [Number(scope.value)];
    const data = await Promise.allSettled(docs.map(pages));
    if (token !== generation) return;
    const rows = [];
    let total = 0, failures = 0;
    data.forEach((result,k) => {
      if (result.status !== 'fulfilled') { failures++; return; }
      const i = docs[k];
      result.value.forEach((text,p) => {
        const ranges = matches(text, query);
        if (!ranges.length) return;
        total += ranges.length;
        rows.push({i, text, ranges, page:p+1, count:result.value.length});
      });
    });
    status.textContent = total ? total + (total===1?' coincidencia':' coincidencias') + ' en ' +
      rows.length + (rows.length===1?' página':' páginas') :
      failures ? 'Búsqueda incompleta.' : 'Sin coincidencias. Prueba con otra palabra o frase.';
    if (failures) status.append(' Faltan ' + failures + ' índices. Pulsa Buscar para reintentar.');
    let offset = 0;
    function batch() {
      for (const row of rows.slice(offset,offset+20)) {
        const {i,page,ranges} = row;
        const button = document.createElement('button');
        button.className = 'pdf-result';
        button.setAttribute('aria-haspopup','dialog');
        const heading = document.createElement('strong');
        heading.textContent = number(i) + ' · ' + names[i] + '  /  Pág. ' + page;
        const count = document.createElement('small');
        count.textContent = ranges.length + (ranges.length===1?' coincidencia':' coincidencias') + '  →';
        button.append(heading,snippet(row.text,ranges),count);
        button.onclick = async () => {
          button.disabled = true;
          try {
            const {openReader} = await import('./lector.mjs');
            openReader(paths[i], names[i], row, query);
          } catch {
            status.textContent = 'No se pudo cargar el lector. Intenta de nuevo.';
          } finally { button.disabled = false; }
        };
        results.append(button);
      }
      offset += 20;
      if (offset < rows.length) {
        const more = document.createElement('button');
        more.className = 'pdf-more';
        more.textContent = 'Ver más páginas (' + (rows.length-offset) + ')';
        more.onclick = () => {
          more.remove();
          const next = results.children.length;
          batch();
          results.children[next].focus();
        };
        results.append(more);
      }
    }
    batch();
  }
  field.oninput = () => {
    generation++;
    clearTimeout(timer);
    timer = setTimeout(search, 320);
  };
  scope.onchange = search;
  if (field.value) search();
  return search;
}
