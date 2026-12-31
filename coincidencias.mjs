// Mantener los saltos de línea como espacios tanto al indexar como al leer.
export function pageText(items) {
  return items.map(item => item.str + (item.hasEOL ? ' ' : '')).join('');
}
export function compact(text) {
  return text.replace(/\s+/gu, ' ').trim();
}
export function fold(text) {
  return compact(text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase());
}

// Las posiciones normalizadas no siempre corresponden a los índices UTF-16 originales.
export function matches(text, query) {
  if (!query || !fold(text).includes(query)) return [];
  const positions = [];
  let key = '';
  for (let i = 0; i < text.length;) {
    const ch = String.fromCodePoint(text.codePointAt(i));
    let normalized = ch.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    if (/\s/u.test(ch)) normalized = key.endsWith(' ') ? '' : ' ';
    for (let unit = 0; unit < normalized.length; ++unit) positions.push(i);
    key += normalized;
    i += ch.length;
  }
  positions.push(text.length);
  const found = [];
  for (let i = key.indexOf(query); i !== -1; i = key.indexOf(query, i + query.length)) {
    found.push([positions[i], positions[i + query.length]]);
  }
  return found;
}
