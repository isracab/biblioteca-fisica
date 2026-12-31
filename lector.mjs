import {matches, pageText} from './coincidencias.mjs';
const el = id => document.getElementById(id);
const reader = el('reader'), frame = el('paper-frame');
let loading, drawing, version = 0, zoom, current, path, query, pageCount;
let highlights = [], selected = 0;

function focusHit(index) {
  if (!highlights.length) return;
  highlights[selected].forEach(node => node.classList.remove('active-hit'));
  selected = (index + highlights.length) % highlights.length;
  const group = highlights[selected];
  group.forEach(node => node.classList.add('active-hit'));
  el('hit-index').textContent = 'Coincidencia ' + (selected+1) + ' de ' + highlights.length;
  group[0]?.scrollIntoView({block:'center',inline:'center'});
}

// PDF.js genera un span por elemento de texto. Una frase puede cruzar varios.
export function markText(items, divs, term) {
  const ranges = matches(pageText(items), term);
  const groups = ranges.map(() => []);
  let offset = 0, first = 0;
  items.forEach((item,i) => {
    const end = offset + item.str.length;
    const div = divs[i];
    while (first < ranges.length && ranges[first][1] <= offset) first++;
    if (div && item.str.trim() && first < ranges.length && ranges[first][0] < end) {
      let cursor = offset;
      div.replaceChildren();
      for (let j=first; j<ranges.length && ranges[j][0]<end; j++) {
        const start = Math.max(offset,ranges[j][0]);
        const stop = Math.min(end,ranges[j][1]);
        const mark = document.createElement('mark');
        mark.textContent = item.str.slice(start-offset,stop-offset);
        div.append(item.str.slice(cursor-offset,start-offset),mark);
        groups[j].push(mark);
        cursor = stop;
      }
      div.append(item.str.slice(cursor-offset));
    }
    offset = end + (item.hasEOL ? 1 : 0);
  });
  return groups.filter(group => group.length);
}

async function display(page, hit=0) {
  if (page < 1 || page > pageCount) return;
  const turn = ++version;
  drawing?.cancel();
  current = page;
  highlights = [];
  el('page-number').textContent = 'Pág. '+page+' de '+pageCount;
  el('page-prev').disabled = page === 1;
  el('page-next').disabled = page === pageCount;
  el('reader-link').href = path + '#page=' + page;
  el('hit-index').textContent = 'Cargando página…';
  el('hit-prev').disabled = el('hit-next').disabled = true;
  el('zoom-in').disabled = zoom >= 3;
  el('zoom-out').disabled = zoom <= 1;
  frame.replaceChildren();
  frame.scrollTo(0,0);
  try {
    const pdfjs = await import('./vendor/pdfjs/pdf.min.mjs');
    if (turn !== version) return;
    pdfjs.GlobalWorkerOptions.workerSrc = new URL('./vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href;
    loading ||= pdfjs.getDocument({url:path, isEvalSupported:false, disableAutoFetch:true, disableStream:true});
    const pdf = await loading.promise;
    if (turn !== version) return;
    const sheet = await pdf.getPage(page);
    if (turn !== version) return;
    const scale = frame.clientWidth * zoom / sheet.getViewport({scale:1}).width;
    const viewport = sheet.getViewport({scale});
    const pixel = Math.min(devicePixelRatio || 1, 2, 2600/viewport.width);
    const surface = document.createElement('div');
    surface.className = 'pdf-sheet';
    surface.style.width = viewport.width + 'px';
    surface.style.height = viewport.height + 'px';
    surface.style.setProperty('--total-scale-factor', scale * viewport.userUnit);
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width*pixel);
    canvas.height = Math.floor(viewport.height*pixel);
    canvas.setAttribute('aria-hidden','true');
    const layer = document.createElement('div');
    layer.className = 'textLayer';
    surface.append(canvas,layer);
    frame.append(surface);
    drawing = sheet.render({canvasContext:canvas.getContext('2d'),viewport,transform:[pixel,0,0,pixel,0,0]});
    const [content] = await Promise.all([sheet.getTextContent(), drawing.promise]);
    if (turn !== version) return;
    const text = new pdfjs.TextLayer({textContentSource:content,container:layer,viewport});
    await text.render();
    if (turn !== version) return;
    highlights = markText(content.items, text.textDivs, query);
    selected = 0;
    el('hit-prev').disabled = el('hit-next').disabled = highlights.length < 2;
    if (highlights.length) focusHit(hit);
    else el('hit-index').textContent = 'Sin coincidencias aquí';
    sheet.cleanup();
  } catch (error) {
    if (turn !== version) return;
    console.error(error);
    el('hit-index').textContent = 'Abre el PDF original';
    frame.textContent = 'No se pudo mostrar esta página. Usa el enlace superior para ir al documento.';
  }
}

export function openReader(file, title, row, term) {
  path = file;
  query = term;
  pageCount = row.count;
  zoom = 1;
  el('reader-title').textContent = title;
  reader.showModal();
  display(row.page);
}
el('reader-close').onclick = () => reader.close();
el('page-prev').onclick = () => display(current-1);
el('page-next').onclick = () => display(current+1);
el('hit-prev').onclick = () => focusHit(selected-1);
el('hit-next').onclick = () => focusHit(selected+1);
el('zoom-in').onclick = () => { zoom = Math.min(3, zoom+.5); display(current, selected); };
el('zoom-out').onclick = () => { zoom = Math.max(1, zoom-.5); display(current, selected); };
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { if (reader.open) display(current, selected); }, 180);
});
reader.onclose = () => {
  version++;
  drawing?.cancel();
  drawing = null;
  loading?.destroy();
  loading = null;
  highlights = [];
  frame.replaceChildren();
};
