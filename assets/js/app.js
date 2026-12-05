const UNIVERSIDAD = "Universidad Tecnológica de Pereira";
const DEVS = [
  { nombre: "Nicolas Steven Castrillon Ossa", iniciales: "NC",
    descripcion: "Página de un cinéfilo para cinéfilos.",
    correo: "nicolas.castrillon@utp.edu.co", github: "", foto: "" },
  { nombre: "Samuel Alejandro García Espinosa", iniciales: "SG",
    descripcion: "Co-creador de Perfect Movie.",
    correo: "Samuel.garcia3@utp.edu.co", github: "", foto: "" }
];

// Puntuaciones de usuario de TMDB consultadas el 5 de diciembre de 2026.
const PELICULAS = [
  { id: "el-padrino", titulo: "El Padrino", anio: 1972, puntuacion: 8.7, generos: ["Drama", "Crimen"],
    director: "Francis Ford Coppola", actores: ["Marlon Brando", "Al Pacino", "James Caan"],
    sinopsis: "La historia de la familia Corleone, una poderosa dinastía de la mafia en Nueva York, y del difícil relevo de poder entre un padre y su hijo menor.",
    resena: "Un clásico imprescindible: actuaciones enormes y una historia que se siente como tragedia familiar.",
    colores: ["#0a0a0a", "#2a0a10", "#7a1626"], poster: "assets/img/posters/el padrino.jpg" },
  { id: "volver-al-futuro-3", titulo: "Volver al Futuro III", anio: 1990, puntuacion: 7.5, generos: ["Ciencia ficción", "Aventura"],
    director: "Robert Zemeckis", actores: ["Michael J. Fox", "Christopher Lloyd", "Mary Steenburgen"],
    sinopsis: "Marty McFly viaja al Viejo Oeste de 1885 para rescatar al doctor Brown y encontrar la forma de volver a su tiempo.",
    resena: "Un cierre divertido y lleno de corazón para la trilogía, con un western muy simpático.",
    colores: ["#3b1d6b", "#c2503a", "#f2a65a"], poster: "assets/img/posters/volver al futuro 3.jpg" },
  { id: "interstellar", titulo: "Interstellar", anio: 2014, puntuacion: 8.5, generos: ["Ciencia ficción", "Drama"],
    director: "Christopher Nolan", actores: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    sinopsis: "Con la Tierra al borde del colapso, un grupo de astronautas cruza un agujero de gusano en busca de un nuevo hogar para la humanidad.",
    resena: "Ambiciosa y emotiva: mezcla ciencia, espectáculo visual y una historia de padre e hija que conmueve.",
    colores: ["#050914", "#0b2146", "#123a6e"], poster: "assets/img/posters/interstellar.jpg" },
  { id: "blade-runner-2049", titulo: "Blade Runner 2049", anio: 2017, puntuacion: 7.6, generos: ["Ciencia ficción", "Acción"],
    director: "Denis Villeneuve", actores: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"],
    sinopsis: "Un nuevo blade runner descubre un secreto enterrado que podría cambiar el orden de la sociedad y lo lleva a buscar a Rick Deckard.",
    resena: "Lenta pero hipnótica: una de las películas más hermosas visualmente de su década.",
    colores: ["#07252e", "#0e5560", "#f08a4b"], poster: "assets/img/posters/blade runner 2049.jpg" },
  { id: "pulp-fiction", titulo: "Pulp Fiction", anio: 1994, puntuacion: 8.5, generos: ["Crimen", "Drama"],
    director: "Quentin Tarantino", actores: ["John Travolta", "Samuel L. Jackson", "Uma Thurman"],
    sinopsis: "Varias historias de criminales de Los Ángeles se cruzan en un relato no lineal lleno de humor negro y diálogos memorables.",
    resena: "Diálogos afilados y estructura original; cambió la forma de contar historias de crimen.",
    colores: ["#1a1200", "#7a5a00", "#e6b422"], poster: "assets/img/posters/pulp fiction.jpg" },
  { id: "el-rey-leon", titulo: "El Rey León", anio: 1994, puntuacion: 8.3, generos: ["Animación", "Drama"],
    director: "Roger Allers y Rob Minkoff", actores: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones"],
    sinopsis: "El joven león Simba debe superar la pérdida de su padre y regresar para reclamar su lugar como rey de las Tierras del Reino.",
    resena: "Música inolvidable y una historia sobre crecer y asumir responsabilidades que funciona a cualquier edad.",
    colores: ["#4a1d00", "#c2570a", "#ffc24b"], poster: "assets/img/posters/el rey leon.jpg" },
  { id: "parasitos", titulo: "Parásitos", anio: 2019, puntuacion: 8.5, generos: ["Drama", "Thriller"],
    director: "Bong Joon-ho", actores: ["Song Kang-ho", "Choi Woo-shik", "Park So-dam"],
    sinopsis: "Una familia sin recursos se infiltra poco a poco en la vida de una familia rica, hasta que todo se sale de control.",
    resena: "Humor, tensión y crítica social en una sola historia; ganó el Óscar a mejor película.",
    colores: ["#0b1b12", "#1f4d36", "#8fb59a"], poster: "assets/img/posters/parasitos.jpg" },
  { id: "matrix", titulo: "Matrix", anio: 1999, puntuacion: 8.3, generos: ["Ciencia ficción", "Acción"],
    director: "Lana y Lilly Wachowski", actores: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    sinopsis: "Un programador descubre que el mundo que conoce es una simulación y se une a la rebelión contra las máquinas.",
    resena: "Acción innovadora con ideas filosóficas; sus efectos siguen influyendo en el cine.",
    colores: ["#000a03", "#033d12", "#16c548"], poster: "assets/img/posters/matrix.jpg" },
  { id: "alien", titulo: "Alien, el octavo pasajero", anio: 1979, puntuacion: 8.2, generos: ["Terror", "Ciencia ficción"],
    director: "Ridley Scott", actores: ["Sigourney Weaver", "Tom Skerritt", "John Hurt"],
    sinopsis: "La tripulación de una nave de carga recibe una señal desconocida y, sin saberlo, sube a bordo a una criatura mortal.",
    resena: "Terror claustrofóbico en el espacio; la tensión se siente en cada pasillo.",
    colores: ["#05080a", "#16262c", "#4f7d86"], poster: "assets/img/posters/alien el octavo pasajero.jpg" },
  { id: "coco", titulo: "Coco", anio: 2017, puntuacion: 8.2, generos: ["Animación", "Fantasía"],
    director: "Lee Unkrich", actores: ["Anthony Gonzalez", "Gael García Bernal", "Benjamin Bratt"],
    sinopsis: "Miguel sueña con ser músico, aunque su familia lo prohíbe. En el Día de Muertos viaja al mundo de los ancestros para descubrir su historia.",
    resena: "Colorida y emotiva: una carta de amor a la familia y a la cultura mexicana.",
    colores: ["#2a0a4a", "#8a2be2", "#ff9a3c"], poster: "assets/img/posters/coco.jpg" },
  { id: "la-comunidad-del-anillo", titulo: "El Señor de los Anillos: La Comunidad del Anillo", anio: 2001, puntuacion: 8.5, generos: ["Fantasía", "Aventura"],
    director: "Peter Jackson", actores: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"],
    sinopsis: "Frodo recibe un anillo con un poder oscuro y emprende, junto a una comunidad de héroes, el viaje para destruirlo.",
    resena: "Un mundo enorme y bien construido; el inicio perfecto de una gran trilogía.",
    colores: ["#0f1f0a", "#2f5d1e", "#c9a227"], poster: "assets/img/posters/el señor de los anillos.jpg" },
  { id: "psicosis", titulo: "Psicosis", anio: 1960, puntuacion: 8.4, generos: ["Terror", "Thriller"],
    director: "Alfred Hitchcock", actores: ["Anthony Perkins", "Janet Leigh", "Vera Miles"],
    sinopsis: "Una mujer que huye con dinero robado se hospeda en un motel solitario, administrado por un joven muy peculiar.",
    resena: "El maestro del suspenso en su punto más alto; su famosa escena sigue funcionando.",
    colores: ["#0a0a0a", "#3a3a3a", "#cfcfcf"], poster: "assets/img/posters/psicosis.jpg" }
];

// Fechas de estreno aproximadas.
const ESTRENOS = [
  { id: "avengers-doomsday", titulo: "Avengers: Doomsday", fecha: "2026-12-18", generos: ["Acción", "Ciencia ficción", "Aventura"],
    director: "Anthony y Joe Russo", actores: ["Robert Downey Jr.", "Chris Hemsworth", "Anthony Mackie", "Sebastian Stan"],
    sinopsis: "Los héroes más poderosos de la Tierra enfrentan una nueva amenaza a escala multiversal, con Robert Downey Jr. dando vida a Doctor Doom.",
    colores: ["#07140f", "#0d2a22", "#34d399"], poster: "assets/img/posters/doomsday.jpg" },
  { id: "dune-parte-3", titulo: "Dune: Parte tres", fecha: "2026-12-18", generos: ["Ciencia ficción", "Aventura"],
    director: "Denis Villeneuve", actores: ["Timothée Chalamet", "Zendaya", "Jason Momoa"],
    sinopsis: "Paul Atreides gobierna como emperador mientras una guerra santa se extiende por el universo, en el cierre de la saga basada en la novela de Frank Herbert.",
    colores: ["#2b1606", "#9a5a1c", "#f0b44c"], poster: "assets/img/posters/dune 3.jpg" },
  { id: "jumanji-3", titulo: "Jumanji: En el mundo real", fecha: "2026-12-25", generos: ["Aventura", "Comedia"],
    director: "Jake Kasdan", actores: ["Dwayne Johnson", "Kevin Hart", "Jack Black", "Karen Gillan"],
    sinopsis: "El grupo regresa a la jungla del videojuego para una nueva aventura llena de humor, trampas y peligros.",
    colores: ["#062b12", "#1e7a3a", "#f2c94c"], poster: "assets/img/posters/jumanji.jpg" }
];

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const pagina = document.body.dataset.page;
const veredicto = n => (n >= 7 ? { texto: "Buena", clase: "" } : { texto: "Mala", clase: "bad" });
const gradiente = c => `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 55%, ${c[2]} 100%)`;
const buscarPeli = id => PELICULAS.find(p => p.id === id) || ESTRENOS.find(p => p.id === id);
const fechaBonita = iso => new Date(iso + "T12:00:00").toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
const norm = t => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function escenaPortada(id, a, b, c) {
  const escenas = {
    "el-padrino": `<path d="M150 286c0-55 18-88 3-129" fill="none" stroke="#79966a" stroke-width="7"/><path d="M148 221c-44-31-54 1-13 20m20-44c34-32 48-8 12 16" fill="${b}"/><g fill="${c}"><ellipse cx="150" cy="134" rx="19" ry="43"/><ellipse cx="150" cy="134" rx="19" ry="43" transform="rotate(60 150 134)"/><ellipse cx="150" cy="134" rx="19" ry="43" transform="rotate(120 150 134)"/></g><circle cx="150" cy="134" r="18" fill="${a}"/><path d="M42 300h216M68 282v-54h24v54m124 0v-54h24v54" stroke="#fff" stroke-opacity=".24" stroke-width="5"/>`,
    "volver-al-futuro-3": `<circle cx="220" cy="105" r="42" fill="${c}" opacity=".8"/><path d="M75 202h144l24 42v34H64v-34z" fill="#17121b"/><path d="M97 202v-43h76l30 43" fill="${b}"/><circle cx="101" cy="282" r="18" fill="#111"/><circle cx="207" cy="282" r="18" fill="#111"/><path d="M34 316h232m-216 14h200M100 154q-30-28 0-45m35 45q-30-28 0-45" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    interstellar: `<circle cx="210" cy="123" r="58" fill="${c}"/><ellipse cx="204" cy="132" rx="110" ry="27" fill="none" stroke="#fff" stroke-width="4" transform="rotate(-18 204 132)"/><path d="M117 245a42 42 0 0 1 66 0l17 49h-99z" fill="#d9e8f4"/><circle cx="150" cy="226" r="35" fill="#182838" stroke="#d9e8f4" stroke-width="8"/><path d="M130 225q20-27 40 0-20 23-40 0" fill="${b}"/>`,
    "blade-runner-2049": `<circle cx="206" cy="128" r="68" fill="${c}" opacity=".75"/><path d="M20 285V202h33v83m12 0V167h44v118m10 0V213h32v72m14 0V151h42v134m10 0V190h39v95m10 0V172h28v113" fill="#10121b" stroke="${b}" stroke-width="3"/><path d="M39 219h14m-1 35h15m53-69h18m34-15h20m35 65h20" stroke="#f7c778" stroke-width="4"/>`,
    "pulp-fiction": `<path d="M52 287V116h196v171z" fill="#17120c" stroke="${c}" stroke-width="5"/><path d="M75 271V139h150v132" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><path d="M104 256v-52q0-24 23-24t23 24v52m22 0v-38q0-20 19-20t19 20v38" fill="${b}"/><circle cx="122" cy="164" r="5" fill="#fff"/><path d="M41 299h218" stroke="#fff" stroke-width="3"/>`,
    "el-rey-leon": `<circle cx="213" cy="112" r="51" fill="${c}"/><path d="M0 281q82-21 153 0t147 0v119H0z" fill="#191208"/><path d="M92 284V175m0 22-38-25m38 37 37-34m-39 33 3-51 26-21 22 21" fill="none" stroke="#0a110a" stroke-width="12" stroke-linecap="round"/><path d="M0 302q80-38 150 0t150 0" fill="none" stroke="${c}" stroke-width="5" opacity=".8"/>`,
    "parasitos": `<path d="M43 280V145h214v135" fill="#111d18" stroke="#fff" stroke-opacity=".65" stroke-width="4"/><path d="M43 146 150 89l107 57" fill="none" stroke="${c}" stroke-width="8"/><path d="M150 150v130M64 178h62v102H64zm110 0h61v43h-61z" fill="${b}" opacity=".65"/><path d="M28 306h87v-22h-20v-22H75v-22H54v-22H33" fill="none" stroke="${c}" stroke-width="9"/>`,
    "matrix": `<g stroke="${c}" stroke-width="4" opacity=".8"><path d="M48 80v65m0 15v55m32-150v33m0 15v90m40-115v77m0 15v47m41-142v61m0 18v64m43-119v44m0 16v75m38-160v71m0 14v60"/></g><path d="M107 294q4-74 43-91 39 17 43 91z" fill="#07100b" stroke="#b6ffc9" stroke-width="3"/><circle cx="150" cy="180" r="31" fill="#07100b" stroke="#b6ffc9" stroke-width="5"/><path d="M130 180q20-24 40 0-20 24-40 0" fill="${c}"/>`,
    "alien": `<path d="M44 290V122h212v168" fill="#111a20" stroke="#9bbac0" stroke-width="5"/><path d="M65 270V143h170v127" fill="none" stroke="${c}" stroke-width="4"/><circle cx="150" cy="204" r="47" fill="#080d12" stroke="${b}" stroke-width="5"/><path d="M123 215q27-53 54 0-27 31-54 0" fill="${c}" opacity=".9"/><circle cx="150" cy="201" r="8" fill="#fff"/>`,
    "coco": `<g fill="${c}" opacity=".9"><circle cx="76" cy="117" r="14"/><circle cx="105" cy="90" r="12"/><circle cx="139" cy="111" r="15"/><circle cx="215" cy="128" r="13"/><circle cx="239" cy="99" r="12"/><circle cx="228" cy="163" r="14"/></g><path d="M142 160q-53 44-17 79 21 15 38-4 16-19 1-36l40-39-21-19-40 39q-17-17-1-20" fill="#1d1025" stroke="#fff" stroke-width="4"/><path d="m155 214 35-36m-60 66 34-32" stroke="${b}" stroke-width="4"/>`,
    "la-comunidad-del-anillo": `<circle cx="150" cy="163" r="67" fill="none" stroke="${c}" stroke-width="13"/><circle cx="150" cy="163" r="48" fill="none" stroke="#fff1b0" stroke-width="3"/><path d="m0 300 66-110 45 70 43-105 51 115 45-87 50 117z" fill="${b}" opacity=".8"/><path d="M150 400q-13-69 4-116 13-38-4-75" fill="none" stroke="#e9d39a" stroke-width="9"/>`,
    "psicosis": `<path d="M0 270q75-40 150 0t150 0v130H0z" fill="#0b0c11"/><path d="m62 205 88-80 88 80v73H62z" fill="#10111a" stroke="#d8d8e1" stroke-width="4"/><path d="M137 278v-51h27v51m-66-36h25v-25H98zm79 0h25v-25h-25z" fill="${c}"/><path d="m229 36-49 90h33l-54 86 82-105h-34z" fill="#fff" opacity=".8"/>`,
    "avengers-doomsday": `<circle cx="150" cy="173" r="95" fill="none" stroke="${c}" stroke-width="3"/><circle cx="150" cy="173" r="68" fill="none" stroke="#fff" stroke-opacity=".65" stroke-width="2"/><path d="m150 50 13 80 74-33-45 67 77 29-81 10 18 80-56-60-56 60 18-80-81-10 77-29-45-67 74 33z" fill="${c}" opacity=".6"/><path d="M95 300q5-52 55-52t55 52z" fill="#17131d"/>`,
    "dune-parte-3": `<circle cx="207" cy="116" r="50" fill="${c}" opacity=".85"/><path d="M0 247q72-80 151 0t149 0v153H0z" fill="${b}"/><path d="M0 292q88-54 168 5t132 0v103H0z" fill="#21170e" opacity=".72"/><path d="M0 342q84-43 169 4t131-1" fill="none" stroke="#f2d394" stroke-width="4" opacity=".8"/>`,
    "jumanji-3": `<path d="M17 289q76-93 11-195m245 195q-76-93-11-195M71 310q43-85 0-170m158 170q-43-85 0-170" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/><path d="m150 147 55 28v66l-55 29-55-29v-66z" fill="${b}" stroke="#f5d98a" stroke-width="4"/><path d="m150 147 55 28-55 29-55-29zm0 57v66m-55-95 55 29 55-29" fill="none" stroke="#f5d98a" stroke-width="3"/><circle cx="150" cy="184" r="6" fill="#fff"/><circle cx="127" cy="225" r="6" fill="#fff"/><circle cx="173" cy="225" r="6" fill="#fff"/>`
  };
  return escenas[id] || `<circle cx="150" cy="158" r="64" fill="${c}" opacity=".72"/><ellipse cx="150" cy="158" rx="112" ry="38" fill="none" stroke="#fff" stroke-width="3" opacity=".8" transform="rotate(-24 150 158)"/><path d="M25 295 91 218l40 38 42-69 102 108z" fill="${b}" opacity=".8"/>`;
}

function portadaSVG(p) {
  const [a, b, c] = p.colores;
  const seed = Array.from(p.id).reduce((total, letra) => total + letra.charCodeAt(0), 0);
  const estrellas = Array.from({ length: 18 }, (_, i) => {
    const x = (seed * (i + 11) * 17) % 280 + 10;
    const y = (seed * (i + 7) * 23) % 300 + 24;
    const radio = i % 4 === 0 ? 2 : 1;
    return `<circle cx="${x}" cy="${y}" r="${radio}" fill="#fff" opacity=".65"/>`;
  }).join("");
  const arte = escenaPortada(p.id, a, b, c);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400"><defs><linearGradient id="bg" x2="0" y2="1"><stop stop-color="${a}"/><stop offset=".58" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="300" height="400" fill="url(#bg)"/><path d="M0 0h300v400H0z" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="12"/>${estrellas}${arte}<path d="M0 320h300v80H0z" fill="#070711" opacity=".22"/></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function leerLista() {
  try { return JSON.parse(localStorage.getItem("pm_lista")) || []; } catch { return []; }
}
function guardarLista(l) {
  try { localStorage.setItem("pm_lista", JSON.stringify(l)); } catch {}
}
const enLista = id => leerLista().includes(id);
function alternarLista(id) {
  const l = leerLista();
  const i = l.indexOf(id);
  i >= 0 ? l.splice(i, 1) : l.push(id);
  guardarLista(l);
}

// Usa portadas originales; cualquier imagen en "poster" debe tener licencia adecuada.
function posterHTML(p, extra = "") {
  const src = p.poster || portadaSVG(p);
  const alt = p.poster ? `Póster de ${p.titulo}` : `Portada ilustrada de ${p.titulo}`;
  const img = `<img src="${src}" alt="${alt}" loading="lazy">`;
  const fav = enLista(p.id) ? `<span class="fav-mark" aria-label="En tu lista">♥</span>` : "";
  const titulo = p.poster ? "" : `<span class="ptitle">${p.titulo}</span>`;
  return `<div class="poster ${extra}" style="background:${gradiente(p.colores)}">${img}${fav}${titulo}</div>`;
}

function tarjetaHTML(p) {
  const v = veredicto(p.puntuacion);
  return `<button class="card" data-id="${p.id}" aria-label="Ver detalles de ${p.titulo}">
    ${posterHTML(p)}
    <div class="meta"><small>${p.anio}</small>
      <div class="score"><span class="num">${p.puntuacion.toFixed(1)}</span><span class="verdict ${v.clase}">${v.texto}</span></div>
    </div></button>`;
}

function abrirDetalle(id) {
  const p = buscarPeli(id);
  const modal = $("#modal");
  if (!p || !modal) return;
  const esEstreno = !!p.fecha;
  let nota;
  if (esEstreno) {
    nota = `<span class="pill soon">Estreno: ${fechaBonita(p.fecha)}</span>`;
  } else {
    const v = veredicto(p.puntuacion);
    nota = `<span class="num">${p.puntuacion.toFixed(1)}</span><span class="pill ${v.clase ? "bad" : "good"}">${v.texto}</span>`;
  }
  $("#modal-content").innerHTML = `
    <div class="dialog-top" style="background:${gradiente(p.colores)}">
      <button class="close" data-close aria-label="Cerrar">✕</button>
      ${posterHTML(p, "detail-poster")}
      <div class="dialog-copy">
        <h2 id="modal-title">${p.titulo}</h2>
        <p class="sub">${esEstreno ? "Próximamente" : p.anio} · ${p.generos.join(" · ")}</p>
      </div>
    </div>
    <div class="dialog-body">
      <div class="full big-score">${nota}</div>
      <div class="full"><h4>Sinopsis</h4><p>${p.sinopsis}</p></div>
      <div><h4>Director</h4><p>${p.director}</p></div>
      <div><h4>Categoría</h4><p>${p.generos.join(", ")}</p></div>
      <div class="full"><h4>Reparto</h4><p>${p.actores.join(", ")}</p></div>
      ${p.resena ? `<div class="full"><h4>Reseña</h4><p class="review">“${p.resena}”</p></div>` : ""}
      <div class="full dialog-actions">
        <button class="btn fav ${enLista(p.id) ? "on" : ""}" data-fav="${p.id}">${enLista(p.id) ? "♥ En mi lista" : "♡ Guardar en mi lista"}</button>
        <a class="btn ghost" href="https://www.themoviedb.org/search?query=${encodeURIComponent(p.titulo)}" target="_blank" rel="noopener">Ver en TMDB</a>
      </div>
    </div>`;
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
  $(".close", modal).focus();
}
function cerrarDetalle() {
  const modal = $("#modal");
  if (!modal) return;
  modal.classList.remove("show");
  document.body.style.overflow = "";
}

function pintarDev() {
  const caja = $("#devs");
  if (caja) {
    caja.innerHTML = DEVS.map(d => `
      <div class="dev">
        <div class="avatar">${d.foto ? `<img src="${d.foto}" alt="Foto de ${d.nombre}">` : d.iniciales}</div>
        <div>
          <h3>${d.nombre}</h3>
          <p>${d.descripcion}</p>
          <small>${UNIVERSIDAD}</small>
          <div class="dev-links">
            <a href="mailto:${d.correo}">Correo</a>
            ${d.github ? `<a href="${d.github}" target="_blank" rel="noopener">GitHub</a>` : ""}
          </div>
        </div>
      </div>`).join("");
  }
  const pie = $("#foot-devs");
  if (pie) {
    pie.innerHTML = DEVS.map(d => `<li>${d.nombre} · <a href="mailto:${d.correo}">${d.correo}</a></li>`).join("")
      + `<li>${UNIVERSIDAD} · Técnicas de modelado de software</li>`;
  }
}

function iniciarMenu() {
  const btn = $("#menu-btn");
  const nav = $("#menu");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const abierto = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", abierto);
  });
  nav.addEventListener("click", e => { if (e.target.closest("a")) nav.classList.remove("open"); });
}

function iniciarSubir() {
  const b = $("#to-top");
  if (!b) return;
  window.addEventListener("scroll", () => b.classList.toggle("show", window.scrollY > 600), { passive: true });
  b.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

document.addEventListener("click", e => {
  const card = e.target.closest("[data-id]");
  if (card && !e.target.closest("[data-fav]")) {
    if (pagina === "inicio") {
      location.href = `segunda.html?peli=${card.dataset.id}`;
    } else {
      abrirDetalle(card.dataset.id);
    }
    return;
  }
  if (e.target.closest("[data-close]") || e.target.id === "modal") cerrarDetalle();
  const fav = e.target.closest("[data-fav]");
  if (fav) {
    alternarLista(fav.dataset.fav);
    abrirDetalle(fav.dataset.fav);
    if (pagina === "catalogo") renderCatalogo();
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarDetalle(); });

function iniciarInicio() {
  const poner = (sel, ids) => {
    const caja = $(sel);
    if (caja) caja.innerHTML = ids.map(i => tarjetaHTML(buscarPeli(i))).join("");
  };
  poner("#clasicos", ["el-padrino", "volver-al-futuro-3"]);
  poner("#scifi", ["interstellar", "blade-runner-2049"]);

  const form = $("#form-buscar");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const q = $("#q").value.trim();
      location.href = "segunda.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  $$(".news .more").forEach(b =>
    b.addEventListener("click", () => {
      const n = b.closest(".news");
      const abierta = n.classList.toggle("open");
      b.textContent = abierta ? "Mostrar menos ↑" : "Leer más →";
    })
  );
}

const FILTROS = ["Todas", "Clásicos", "Ciencia ficción", "Drama", "Animación", "Terror", "Fantasía", "Acción", "Mi lista"];
const estado = { filtro: "Todas", q: "", orden: "puntuacion" };

function coincide(p) {
  const f = estado.filtro;
  if (f === "Clásicos" && p.anio >= 2000) return false;
  if (f === "Mi lista" && !enLista(p.id)) return false;
  if (!["Todas", "Clásicos", "Mi lista"].includes(f) && !p.generos.includes(f)) return false;
  if (estado.q) {
    const texto = norm([p.titulo, p.director, p.actores.join(" "), p.generos.join(" "), p.anio].join(" "));
    if (!texto.includes(norm(estado.q))) return false;
  }
  return true;
}

function renderCatalogo() {
  const lista = PELICULAS.filter(coincide);
  const orden = {
    puntuacion: (a, b) => b.puntuacion - a.puntuacion,
    anio: (a, b) => b.anio - a.anio,
    titulo: (a, b) => a.titulo.localeCompare(b.titulo, "es")
  }[estado.orden];
  lista.sort(orden);
  $("#resultado").innerHTML = lista.length
    ? lista.map(tarjetaHTML).join("")
    : `<div class="empty">No encontramos películas con ese filtro. ${estado.filtro === "Mi lista" ? "Guarda alguna con el botón ♡ de su ficha." : "Prueba con otra palabra."}</div>`;
  $("#contador").textContent = `${lista.length} ${lista.length === 1 ? "película" : "películas"}`;
  $$(".filter").forEach(b => b.classList.toggle("active", b.dataset.filtro === estado.filtro));
}

function iniciarCatalogo() {
  $("#filtros").innerHTML = FILTROS.map(f => `<button class="filter" data-filtro="${f}">${f}</button>`).join("");
  $("#filtros").addEventListener("click", e => {
    const b = e.target.closest("[data-filtro]");
    if (!b) return;
    estado.filtro = b.dataset.filtro;
    renderCatalogo();
  });
  $("#q").addEventListener("input", e => { estado.q = e.target.value; renderCatalogo(); });
  $("#orden").addEventListener("change", e => { estado.orden = e.target.value; renderCatalogo(); });
  $("#form-buscar").addEventListener("submit", e => e.preventDefault());

  const params = new URLSearchParams(location.search);
  if (params.get("q")) { estado.q = params.get("q"); $("#q").value = estado.q; }
  if (FILTROS.includes(params.get("filtro"))) estado.filtro = params.get("filtro");
  renderCatalogo();
  if (params.get("peli")) abrirDetalle(params.get("peli"));
}

function diasPara(iso) {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const fecha = new Date(iso + "T00:00:00");
  return Math.round((fecha - hoy) / 86400000);
}
function textoCuenta(iso) {
  const d = diasPara(iso);
  if (d > 1) return `Faltan ${d} días`;
  if (d === 1) return "¡Se estrena mañana!";
  if (d === 0) return "¡Se estrena hoy!";
  return "Ya está en cines";
}
function iniciarEstrenos() {
  const [destacado, ...resto] = ESTRENOS;
  $("#cuenta").textContent = `${textoCuenta(destacado.fecha)} · ${fechaBonita(destacado.fecha)}`;
  $("#destacado-btn").dataset.id = destacado.id;
  $("#proximos").innerHTML = ESTRENOS.map(p => `
    <button class="up-card" data-id="${p.id}" aria-label="Ver detalles de ${p.titulo}">
      ${posterHTML(p)}
      <div>
        <h3>${p.titulo}</h3>
        <div class="date">${fechaBonita(p.fecha)} · ${textoCuenta(p.fecha)}</div>
        <p>${p.sinopsis}</p>
        <div class="chips">${p.generos.map(g => `<span class="chip">${g}</span>`).join("")}</div>
      </div>
    </button>`).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  pintarDev();
  iniciarMenu();
  iniciarSubir();
  const anio = $("#anio");
  if (anio) anio.textContent = new Date().getFullYear();
  if (pagina === "inicio") iniciarInicio();
  if (pagina === "catalogo") iniciarCatalogo();
  if (pagina === "estrenos") iniciarEstrenos();
});
