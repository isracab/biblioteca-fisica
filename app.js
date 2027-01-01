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
const num = (i) => String(i + 1).padStart(2, "0");
const fav = (i) => state.fav.includes(i),
  read = (i) => state.read.includes(i);
const bookmarkIcon = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/></svg>';
const bookmarkLabel = i => (fav(i) ? "Quitar de favoritos: " : "Guardar en favoritos: ") + names[i];
const coverMovies = {0:"portadas/videos/01-antiguedad.mp4",1:"portadas/videos/02-edad-media.mp4",2:"portadas/videos/03-renacimiento.mp4"};
const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
let coverObserver;
const manuallyPaused = new Set();
const manuallyAllowed = new Set();
function coverArt(i) {
  const still = `<img src="portadas/${i+1}.svg" alt="">`;
  if (!(i in coverMovies)) return `<picture>${i < 5 ? `<source media="(prefers-reduced-motion: no-preference)" type="image/svg+xml" srcset="portadas/animadas/${i+1}.svg">` : ""}${still}</picture>`;
  return `<picture>${still}</picture><video class="cover-movie" data-src="${coverMovies[i]}" data-cover-i="${i}" preload="none" muted playsinline loop aria-hidden="true" tabindex="-1"></video><button type="button" class="cover-motion" data-motion="${i}" aria-label="Reproducir portada de ${names[i]}" title="Reproducir portada">▶</button>`;
}
function coverPlayback(video, visible = video.dataset.visible === "true") {
  if (!video.isConnected) return;
  const i = Number(video.dataset.coverI);
  const button = video.parentElement.querySelector("[data-motion]");
  const allowed = !document.hidden && visible && !manuallyPaused.has(i) && (!motionQuery.matches || manuallyAllowed.has(i));
  if (allowed) {
    if (!video.src) video.src = video.dataset.src;
    video.muted = true;
    video.play().catch(() => {});
  } else video.pause();
  if (button) {
    const label = allowed && !video.paused ? "Pausar" : "Reproducir";
    button.textContent = label === "Pausar" ? "❚❚" : "▶";
    button.setAttribute("aria-label", `${label} portada de ${names[i]}`);
    button.title = `${label} portada`;
  }
}
function initCoverMovies() {
  coverObserver?.disconnect();
  const videos = [...document.querySelectorAll(".cover-movie")];
  if ("IntersectionObserver" in window) {
    coverObserver = new IntersectionObserver(entries => entries.forEach(({target,isIntersecting}) => {
      target.dataset.visible = String(isIntersecting);
      coverPlayback(target);
    }), { threshold: 0.25 });
  }
  for (const video of videos) {
    const button = video.parentElement.querySelector("[data-motion]");
    const sync = () => {
      const label = video.paused ? "Reproducir" : "Pausar";
      button.textContent = video.paused ? "▶" : "❚❚";
      button.setAttribute("aria-label", `${label} portada de ${names[Number(video.dataset.coverI)]}`);
      button.title = `${label} portada`;
    };
    video.addEventListener("playing", () => {video.classList.add("ready"); sync();});
    video.addEventListener("pause", sync);
    video.addEventListener("error", () => {video.classList.remove("ready"); button.hidden = true;});
    button.addEventListener("click", event => {
      event.stopPropagation();
      const i = Number(video.dataset.coverI);
      if (video.paused) {
        manuallyPaused.delete(i); manuallyAllowed.add(i);
        video.dataset.visible = "true";
      } else { manuallyPaused.add(i); manuallyAllowed.delete(i); }
      coverPlayback(video);
    });
    if (coverObserver) coverObserver.observe(video);
    else {video.dataset.visible = "true"; coverPlayback(video);}
  }
}
const refreshCoverPlayback = () => document.querySelectorAll(".cover-movie").forEach(video => coverPlayback(video));
document.addEventListener("visibilitychange", refreshCoverPlayback);
motionQuery.addEventListener?.("change", () => { manuallyAllowed.clear(); refreshCoverPlayback(); });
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
  coverObserver?.disconnect();
  document.querySelectorAll(".cover-movie").forEach(video => video.pause());
  let count = 0;
  $("grid").innerHTML =
    catalogo
      .map(([, desc], i) => {
        if (![true, fav(i), !read(i), read(i)][filter]) return "";
        count++;
        return `<article class="card"><div class="cover c${i % 4}${coverMovies[i] ? " has-video" : ""}" data-open="${i}">${coverArt(i)}<b>${num(i)}</b><button type="button" class="bookmark" data-fav="${i}" aria-label="${bookmarkLabel(i)}" aria-pressed="${fav(i)}">${bookmarkIcon}</button></div><div class="body"><small>${dates[i]} ${read(i) ? " · ✓ Leída" : ""}</small><h3><button class="ficha" data-open="${i}" aria-haspopup="dialog">${names[i]}</button></h3><p>${desc}</p>${recursos(i)}</div></article>`;
      })
      .join("") ||
    '<p>Sin coincidencias. <button id="reset">Ver todas</button></p>';
  $("cuenta").textContent = count + " / 11";
  initCoverMovies();
}
function toggle(key, i) {
  let a = state[key];
  if (a.includes(i)) a.splice(a.indexOf(i), 1);
  else a.push(i);
  save();
  render();
}
const informes = ["antiguedad.pdf", "informes/02.pdf", "informes/03.pdf", "informes/04.pdf", "informes/05.pdf", "informes/06.pdf", "informes/07.pdf", "informes/08.pdf", "informes/09.pdf", "informes/10.pdf", "informes/11.pdf"];
const podcasts = {1: "podcasts/02-Medieval.mp3", 2: "podcasts/03-Renacimiento.mp3", 3: "podcasts/04.mp3", 4: "podcasts/05.mp3", 5: "podcasts/06.mp3", 6: "podcasts/07.mp3", 7: "podcasts/08.mp3", 8: "podcasts/09.mp3", 9: "podcasts/10.mp3", 10: "podcasts/11.mp3"};
const spotifyEpisodes = {}; // Añadir enlaces públicos verificados cuando se publiquen.
function spotifyEpisode(i) {
  const episode = spotifyEpisodes[i];
  return episode
    ? `<a class="spotify-episode" href="${episode}" target="_blank" rel="noopener noreferrer" aria-label="Escuchar ${names[i]} en Spotify">♫ Spotify</a>`
    : `<a class="spotify-episode spotify-soon" href="#spotify" aria-label="Spotify: próximamente para ${names[i]}">♫ Spotify · Próximamente</a>`;
}
function recursos(i) {
  const pdf = informes[i], mp3 = podcasts[i];
  const label = mp3 ? "Escuchar podcast de " : "Podcast no disponible de ";
  return `<div class="recursos">
    ${pdf ? `<a class="resumen" data-report="${i}" href="${pdf}" target="_blank" rel="noopener" aria-label="Ver resumen de ${names[i]} en PDF">Ver resumen</a>` : '<button disabled>Ver resumen</button>'}
    <button class="pod" data-audio="${i}" ${mp3 ? "" : "disabled"} aria-label="${label}${names[i]}" title="${label}${names[i]}">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 17v-5a9 9 0 0118 0v5"/><rect x="3" y="12" width="5" height="9" rx="2"/><rect x="16" y="12" width="5" height="9" rx="2"/></svg>
    </button>
    ${mp3 ? "" : `<span>${pdf ? "Podcast no disponible" : "Resumen y podcast no disponibles"}</span>`}
    ${spotifyEpisode(i)}
  </div>`;
}
const player = document.createElement("dialog");
player.setAttribute("aria-labelledby","episodio");
player.innerHTML = '<form method="dialog"><button aria-label="Cerrar podcast">×</button></form><small>Podcast</small><h2 id="episodio"></h2><audio controls></audio>';
document.body.append(player);
const track = player.querySelector("audio");
player.onclose = () => track.pause();
document.addEventListener("click", e => {
  const link = e.target.closest("[data-report]");
  if (!link) return;
  state.last = Number(link.dataset.report);
  state.started = true;
  save();
  $("seguir").textContent = "Continuar lectura →";
});
function pauseOthers(except) {
  document.querySelectorAll("audio").forEach(a => {
    if (a !== except && !a.paused) a.pause();
  });
}
document.addEventListener("play", e => pauseOthers(e.target), true);
let dlg = document.querySelector("dialog");
dlg.addEventListener("close", () => dlg.querySelector("audio")?.pause());
function labels() {
  const guardar = $("guardar");
  guardar.innerHTML = bookmarkIcon + (fav(current) ? "Guardada" : "Guardar");
  guardar.setAttribute("aria-label", bookmarkLabel(current));
  guardar.setAttribute("aria-pressed", String(fav(current)));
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
  render();
}
$("grid").addEventListener("error", e => {
  if (e.target.matches("picture img")) e.target.previousElementSibling?.remove();
}, true);
document.onclick = (e) => {
  const mark = e.target.closest("[data-fav]");
  if (mark) {
    const i = Number(mark.dataset.fav);
    const index = [...document.querySelectorAll("[data-fav]")].indexOf(mark);
    toggle("fav", i);
    const remaining = document.querySelectorAll("[data-fav]");
    (remaining[Math.min(index, remaining.length - 1)] || $("favs")).focus({preventScroll: true});
    return;
  }
  const ficha = e.target.closest("[data-open]");
  if (ficha) return openCard(Number(ficha.dataset.open));
  let el = e.target.closest("button");
  if (!el) return;
  let d = el.dataset;
  if (d.f != null) setFilter(+d.f);
  if (d.audio != null && podcasts[d.audio]) {
    $("episodio").textContent = names[d.audio];
    track.src = podcasts[d.audio];
    track.setAttribute("aria-label", "Podcast de " + names[d.audio]);
    player.showModal();
    track.play().catch(() => {});
  }

  if (el.id === "reset") setFilter(0);
};
$("tema").onclick = () => {
  state.dark = !state.dark;
  save();
  render();
};
$("favs").onclick = () => {
  pdfMode(false);
  setFilter(1);
  $("etapas").scrollIntoView();
};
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

let searchReady;
function pdfMode(active) {
  $("pdf-toggle").setAttribute("aria-expanded", String(active));
  $("pdf-toggle").querySelector("span").textContent = active ? "Volver a las etapas" : "Buscar en PDF · I–VII";
  $("pdf-search").hidden = !active;
  for (const el of [$("grid"), document.querySelector(".filters")]) el.hidden = active;
  if (!active) return;
  $("pdf-query").focus();
  searchReady ||= import("./buscador.mjs").then(module => module.init(names.slice(0, 7), informes.slice(0, 7))).catch(() => {
    searchReady = null;
    $("pdf-status").textContent = "No se pudo abrir la búsqueda. Comprueba la conexión y vuelve a intentarlo.";
  });
}
$("pdf-toggle").onclick = () => pdfMode($("pdf-search").hidden);
$("pdf-form").onsubmit = async event => {
  event.preventDefault();
  const search = await searchReady;
  if (search) search();
};
