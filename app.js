const $ = (id) => document.getElementById(id);
const names = [
  "Antigüedad",
  "Edad Media",
  "Renacimiento",
  "Mecánica clásica",
  "Mecánica analítica",
  "Electromagnetismo",
  "Relatividad",
  "Física cuántica",
  "Física de partículas",
  "Cosmología",
  "Física contemporánea",
];
const dates = [
  "Hasta el siglo V",
  "Siglos V–XV",
  "Siglos XV–XVII",
  "Siglo XVII",
  "Siglo XVIII",
  "Siglo XIX",
  "Desde 1905",
  "Desde 1900",
  "Siglos XX–XXI",
  "Siglos XX–XXI",
  "Actualidad",
];
const notes = [
  "¿Por qué flota un barco de metal? Arquímedes relacionó el empuje sobre un cuerpo sumergido con el peso del fluido desplazado. Un casco hueco puede desplazar suficiente agua para equilibrar el peso del barco antes de que el agua alcance la borda.",
  "¿Cómo llega una imagen al ojo? Ibn al-Haytham estudió cómo la luz viaja desde los objetos hasta el observador. En una cámara oscura, los rayos que atraviesan un orificio pequeño forman una imagen invertida en la pared opuesta. Esta experiencia permite investigar la visión mediante la geometría.",
  "¿Por qué los planetas parecen retroceder? En el modelo de Copérnico, la Tierra también se mueve. Al adelantar a Marte, lo vemos desplazarse temporalmente hacia atrás respecto a las estrellas. Kepler usó las observaciones de Tycho Brahe para describir las órbitas mediante elipses.",
  "¿Qué tienen en común una caída y una órbita? Newton explicó ambas mediante la gravitación. La Luna cae continuamente hacia la Tierra, pero su movimiento lateral hace que la trayectoria se curve alrededor del planeta. La misma ley permite estudiar objetos terrestres y celestes.",
  "Para describir un péndulo basta seguir su ángulo si la longitud del hilo es fija. La mecánica de Lagrange permite elegir coordenadas adaptadas al problema y obtener las ecuaciones de movimiento a partir de la energía cinética y la potencial. Así se simplifican problemas con restricciones.",
  "Maxwell mostró que los campos eléctricos y magnéticos variables pueden propagarse como ondas. La velocidad calculada coincidía con la de la luz, una pista decisiva sobre su naturaleza. En paralelo, la física estadística vinculó propiedades como la temperatura con el movimiento de muchas partículas.",
  "Dos relojes que recorren trayectorias distintas pueden registrar tiempos diferentes al reunirse. La relatividad especial relaciona estas diferencias con el movimiento. La general incorpora la gravedad mediante la geometría del espacio-tiempo. Los sistemas de navegación por satélite deben considerar ambos efectos.",
  "Los átomos emiten luz en líneas de colores definidos. En el modelo cuántico, los electrones ocupan estados con energías discretas. Cuando un átomo pasa a un estado de menor energía puede emitir un fotón cuya energía corresponde a la diferencia entre los dos niveles.",
  "Un protón contiene quarks ligados por la interacción fuerte. El modelo estándar describe las partículas elementales y las interacciones electromagnética, débil y fuerte. El hallazgo del bosón de Higgs en 2012 confirmó una predicción central de la teoría. La gravedad queda fuera del modelo.",
  "La luz de las galaxias lejanas suele llegar con longitudes de onda mayores que las de emisión. Este corrimiento al rojo, relacionado con la expansión del universo, se estudia junto con la radiación cósmica de fondo para reconstruir la evolución del cosmos.",
  "¿Cómo describir la gravedad cuando los efectos cuánticos importan? La teoría de cuerdas es una propuesta aún sin confirmación experimental directa. Mientras se investiga esa frontera, la computación cuántica explora cómo aprovechar la superposición y el entrelazamiento para resolver problemas específicos.",
];
function art(i, hero = false) {
  let shapes = "";
  for (let j = 0; j < (hero ? 115 : 7); j++) {
    let x = (j * 139.17) % 640,
      y = (j * j * 19.4) % 360;
    shapes +=
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="' +
      (j % 9 === 0 ? 1.6 : 0.7) +
      '" fill="currentColor" opacity=".65"/>';
  }
  for (let j = 0; j < (hero ? 10 : 13); j++) {
    let r = 42 + j * 29,
      angle = hero ? -25 + j * 1.2 : i * 17 + j * ((i % 4) + 1) * 3;
    shapes +=
      '<g transform="rotate(' +
      angle +
      ' 320 180)"><ellipse cx="320" cy="180" rx="' +
      r +
      '" ry="' +
      (hero ? r * 0.48 : 42 + j * 7) +
      '" stroke="currentColor" stroke-width="' +
      (hero ? 0.8 : 1.8) +
      '" opacity=".6"/>' +
      (j % 3 === 1
        ? '<circle cx="' +
          (320 + r) +
          '" cy="180" r="' +
          (j === 7 ? 13 : 6) +
          '" fill="currentColor"/>'
        : "") +
      "</g>";
  }
  return (
    '<svg aria-hidden="true" viewBox="0 0 640 360" fill="none">' +
    shapes +
    '<circle cx="320" cy="180" r="31" fill="currentColor"/><circle cx="320" cy="180" r="37" stroke="currentColor"/></svg>'
  );
}
$("cosmos").innerHTML = art(0, true);
let state = { fav: [], read: [], last: 0, dark: false },
  filter = 0,
  current = 0;
try {
  Object.assign(state, JSON.parse(localStorage.getItem("fisica1")));
} catch {}
function save() {
  try {
    localStorage.setItem("fisica1", JSON.stringify(state));
  } catch {}
}
const clean = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const num = (i) => String(i + 1).padStart(2, "0");
const fav = (i) => state.fav.includes(i),
  read = (i) => state.read.includes(i);
function render() {
  document.body.classList.toggle("dark", state.dark);
  $("tema").textContent = state.dark ? "☀" : "☾";
  $("nf").textContent = state.fav.length;
  $("avance").textContent = state.read.length + " de 11 leídas";
  $("seguir").textContent = state.started
    ? "Continuar lectura →"
    : "Comenzar lectura →";
  document
    .querySelectorAll("[data-f]")
    .forEach((el) => el.setAttribute("aria-pressed", +el.dataset.f === filter));
  let q = clean($("buscar").value.trim()),
    count = 0;
  $("grid").innerHTML =
    catalogo
      .map(([title, desc], i) => {
        if (
          ![true, fav(i), !read(i), read(i)][filter] ||
          !clean(
            [title, desc, names[i], notes[i], dates[i]].join(" "),
          ).includes(q)
        )
          return "";
        count++;
        return `<article class="card"><div class="cover c${i % 4}"><img src="portadas/${i+1}.svg" alt=""><b>${num(i)}</b><button data-save="${i}" aria-label="Guardar ${names[i]}" aria-pressed="${fav(i)}">${fav(i) ? "★" : "☆"}</button></div><div class="body"><small>${dates[i]} ${read(i) ? " · ✓ Leída" : ""}</small><h3>${names[i]}</h3><p>${desc}</p><button class="link" data-open="${i}">Leer ficha &nbsp; ↗</button>${recursos(i)}</div></article>`;
      })
      .join("") ||
    '<p>Sin coincidencias. <button id="reset">Ver todas</button></p>';
  $("cuenta").textContent = count + " / 11";
}
function toggle(key, i) {
  let a = state[key];
  if (a.includes(i)) a.splice(a.indexOf(i), 1);
  else a.push(i);
  save();
  render();
}
function recursos(i) {
  const base = 'medios/' + String(i + 1).padStart(2, '0');
  const titulo = names[i];
  return `<div class="recursos">
    <div><a href="${base}.pdf" target="_blank" rel="noopener" aria-label="Abrir ficha breve de ${titulo} en PDF">Ficha breve · PDF ↗</a>
    <a href="${base}.pdf" download="${titulo}.pdf" aria-label="Descargar ficha breve de ${titulo}">Descargar ↓</a></div>
    <div><span>Audio breve</span><a href="${base}.m4a" download="${titulo}.m4a" aria-label="Descargar audio de ${titulo}">M4A ↓</a></div>
    <audio controls preload="none" aria-label="Resumen breve de ${titulo}" src="${base}.m4a"></audio>
    ${i === 0 ? '<div><a href="antiguedad.pdf" target="_blank" rel="noopener">Informe original ↗</a><a href="antiguedad.pdf" download>PDF ↓</a></div>' : ''}
  </div>`;
}
function pauseOthers(except) {
  document.querySelectorAll("audio").forEach(a => {
    if (a !== except && !a.paused) a.pause();
  });
}
document.addEventListener("play", e => pauseOthers(e.target), true);
let dlg = document.querySelector("dialog");
dlg.addEventListener("close", () => dlg.querySelector("audio")?.pause());
function labels() {
  $("guardar").textContent = fav(current) ? "★ Guardada" : "☆ Guardar";
  $("leido").textContent = read(current)
    ? "✓ Leída · Desmarcar"
    : "Marcar como leída";
}
function openCard(i) {
  pauseOthers();
  current = i;
  state.last = i;
  state.started = true;
  save();
  $("seguir").textContent = "Continuar lectura →";
  $("texto").innerHTML =
    `<small>Ficha breve · ${num(i)} / 11</small><h2 id="titulo">${catalogo[i][0]}</h2><p>${notes[i]}</p>${recursos(i)}`;
  $("prev").disabled = i === 0;
  $("next").disabled = i === 10;
  labels();
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
}
function setFilter(i) {
  filter = i;
  $("buscar").value = "";
  render();
}
document.onclick = (e) => {
  let el = e.target.closest("button");
  if (!el) return;
  let d = el.dataset;
  if (d.f != null) setFilter(+d.f);
  if (d.open != null) openCard(+d.open);
  if (d.save != null) toggle("fav", +d.save);
  if (el.id === "reset") setFilter(0);
};
$("tema").onclick = () => {
  state.dark = !state.dark;
  save();
  render();
};
$("favs").onclick = () => {
  setFilter(1);
  $("etapas").scrollIntoView();
};
$("buscar").oninput = render;
$("seguir").onclick = () => openCard(state.last);
$("cerrar").onclick = () => dlg.close();
$("prev").onclick = () => openCard(current - 1);
$("next").onclick = () => openCard(current + 1);
$("guardar").onclick = () => {
  toggle("fav", current);
  labels();
};
$("leido").onclick = () => {
  toggle("read", current);
  labels();
};
$("print").onclick = () => window.print();
render();
