/* =========================================================
   PERFECT MOVIE · app.js
   PARTE 1: tus datos (edita aquí)
   PARTE 2: películas y estrenos (datos tipo TMDB)
   PARTE 3: funciones de la página
   ========================================================= */

/* ---------- PARTE 1: datos de los devs (cámbialos aquí y se actualiza en toda la web) ----------
   Para agregar el GitHub de alguien, escribe su enlace en "github" y aparecerá un botón. */
const UNIVERSIDAD = "Universidad Tecnológica de Pereira";
const DEVS = [
  { nombre: "Nicolas Steven Castrillon Ossa", iniciales: "NC",
    descripcion: "Página de un cinéfilo para cinéfilos.",
    correo: "nicolas.castrillon@utp.edu.co", github: "", foto: "" },
  { nombre: "Samuel Alejandro García Espinosa", iniciales: "SG",
    descripcion: "Co-creador de Perfect Movie.",
    correo: "Samuel.garcia3@utp.edu.co", github: "", foto: "" }
  // foto: ruta de la imagen, por ejemplo "assets/img/nicolas.jpg" (vacío = iniciales)
];

/* ---------- PARTE 2: datos ----------
   Las puntuaciones son ejemplos aproximados: reemplázalas con las de TMDB.
   Para agregar una película, copia un bloque { ... } y cambia sus datos.
   "colores" son los 3 tonos del póster ilustrado. Si tienes la imagen real,
   guárdala en assets/img/ y escribe su ruta en "poster". */
const PELICULAS = [
  { id: "el-padrino", titulo: "El Padrino", anio: 1972, puntuacion: 8.7, generos: ["Drama", "Crimen"],
    director: "Francis Ford Coppola", actores: ["Marlon Brando", "Al Pacino", "James Caan"],
    sinopsis: "La historia de la familia Corleone, una poderosa dinastía de la mafia en Nueva York, y del difícil relevo de poder entre un padre y su hijo menor.",
    resena: "Un clásico imprescindible: actuaciones enormes y una historia que se siente como tragedia familiar.",
    colores: ["#0a0a0a", "#2a0a10", "#7a1626"], poster: "" },
  { id: "volver-al-futuro-3", titulo: "Volver al Futuro III", anio: 1990, puntuacion: 7.3, generos: ["Ciencia ficción", "Aventura"],
    director: "Robert Zemeckis", actores: ["Michael J. Fox", "Christopher Lloyd", "Mary Steenburgen"],
    sinopsis: "Marty McFly viaja al Viejo Oeste de 1885 para rescatar al doctor Brown y encontrar la forma de volver a su tiempo.",
    resena: "Un cierre divertido y lleno de corazón para la trilogía, con un western muy simpático.",
    colores: ["#3b1d6b", "#c2503a", "#f2a65a"], poster: "" },
  { id: "interstellar", titulo: "Interstellar", anio: 2014, puntuacion: 8.4, generos: ["Ciencia ficción", "Drama"],
    director: "Christopher Nolan", actores: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    sinopsis: "Con la Tierra al borde del colapso, un grupo de astronautas cruza un agujero de gusano en busca de un nuevo hogar para la humanidad.",
    resena: "Ambiciosa y emotiva: mezcla ciencia, espectáculo visual y una historia de padre e hija que conmueve.",
    colores: ["#050914", "#0b2146", "#123a6e"], poster: "" },
  { id: "blade-runner-2049", titulo: "Blade Runner 2049", anio: 2017, puntuacion: 7.5, generos: ["Ciencia ficción", "Acción"],
    director: "Denis Villeneuve", actores: ["Ryan Gosling", "Harrison Ford", "Ana de Armas"],
    sinopsis: "Un nuevo blade runner descubre un secreto enterrado que podría cambiar el orden de la sociedad y lo lleva a buscar a Rick Deckard.",
    resena: "Lenta pero hipnótica: una de las películas más hermosas visualmente de su década.",
    colores: ["#07252e", "#0e5560", "#f08a4b"], poster: "" },
  { id: "pulp-fiction", titulo: "Pulp Fiction", anio: 1994, puntuacion: 8.5, generos: ["Crimen", "Drama"],
    director: "Quentin Tarantino", actores: ["John Travolta", "Samuel L. Jackson", "Uma Thurman"],
    sinopsis: "Varias historias de criminales de Los Ángeles se cruzan en un relato no lineal lleno de humor negro y diálogos memorables.",
    resena: "Diálogos afilados y estructura original; cambió la forma de contar historias de crimen.",
    colores: ["#1a1200", "#7a5a00", "#e6b422"], poster: "" },
  { id: "el-rey-leon", titulo: "El Rey León", anio: 1994, puntuacion: 8.3, generos: ["Animación", "Drama"],
    director: "Roger Allers y Rob Minkoff", actores: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones"],
    sinopsis: "El joven león Simba debe superar la pérdida de su padre y regresar para reclamar su lugar como rey de las Tierras del Reino.",
    resena: "Música inolvidable y una historia sobre crecer y asumir responsabilidades que funciona a cualquier edad.",
    colores: ["#4a1d00", "#c2570a", "#ffc24b"], poster: "" },
  { id: "parasitos", titulo: "Parásitos", anio: 2019, puntuacion: 8.5, generos: ["Drama", "Thriller"],
    director: "Bong Joon-ho", actores: ["Song Kang-ho", "Choi Woo-shik", "Park So-dam"],
    sinopsis: "Una familia sin recursos se infiltra poco a poco en la vida de una familia rica, hasta que todo se sale de control.",
    resena: "Humor, tensión y crítica social en una sola historia; ganó el Óscar a mejor película.",
    colores: ["#0b1b12", "#1f4d36", "#8fb59a"], poster: "" },
  { id: "matrix", titulo: "Matrix", anio: 1999, puntuacion: 8.2, generos: ["Ciencia ficción", "Acción"],
    director: "Lana y Lilly Wachowski", actores: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    sinopsis: "Un programador descubre que el mundo que conoce es una simulación y se une a la rebelión contra las máquinas.",
    resena: "Acción innovadora con ideas filosóficas; sus efectos siguen influyendo en el cine.",
    colores: ["#000a03", "#033d12", "#16c548"], poster: "" },
  { id: "alien", titulo: "Alien, el octavo pasajero", anio: 1979, puntuacion: 8.1, generos: ["Terror", "Ciencia ficción"],
    director: "Ridley Scott", actores: ["Sigourney Weaver", "Tom Skerritt", "John Hurt"],
    sinopsis: "La tripulación de una nave de carga recibe una señal desconocida y, sin saberlo, sube a bordo a una criatura mortal.",
    resena: "Terror claustrofóbico en el espacio; la tensión se siente en cada pasillo.",
    colores: ["#05080a", "#16262c", "#4f7d86"], poster: "" },
  { id: "coco", titulo: "Coco", anio: 2017, puntuacion: 8.2, generos: ["Animación", "Fantasía"],
    director: "Lee Unkrich", actores: ["Anthony Gonzalez", "Gael García Bernal", "Benjamin Bratt"],
    sinopsis: "Miguel sueña con ser músico, aunque su familia lo prohíbe. En el Día de Muertos viaja al mundo de los ancestros para descubrir su historia.",
    resena: "Colorida y emotiva: una carta de amor a la familia y a la cultura mexicana.",
    colores: ["#2a0a4a", "#8a2be2", "#ff9a3c"], poster: "" },
  { id: "la-comunidad-del-anillo", titulo: "El Señor de los Anillos: La Comunidad del Anillo", anio: 2001, puntuacion: 8.4, generos: ["Fantasía", "Aventura"],
    director: "Peter Jackson", actores: ["Elijah Wood", "Ian McKellen", "Viggo Mortensen"],
    sinopsis: "Frodo recibe un anillo con un poder oscuro y emprende, junto a una comunidad de héroes, el viaje para destruirlo.",
    resena: "Un mundo enorme y bien construido; el inicio perfecto de una gran trilogía.",
    colores: ["#0f1f0a", "#2f5d1e", "#c9a227"], poster: "" },
  { id: "psicosis", titulo: "Psicosis", anio: 1960, puntuacion: 8.4, generos: ["Terror", "Thriller"],
    director: "Alfred Hitchcock", actores: ["Anthony Perkins", "Janet Leigh", "Vera Miles"],
    sinopsis: "Una mujer que huye con dinero robado se hospeda en un motel solitario, administrado por un joven muy peculiar.",
    resena: "El maestro del suspenso en su punto más alto; su famosa escena sigue funcionando.",
    colores: ["#0a0a0a", "#3a3a3a", "#cfcfcf"], poster: "" }
];

/* Estrenos: aún no tienen puntuación. Fechas aproximadas: confírmalas en TMDB. */
const ESTRENOS = [
  { id: "avengers-doomsday", titulo: "Avengers: Doomsday", fecha: "2026-12-18", generos: ["Acción", "Ciencia ficción", "Aventura"],
    director: "Anthony y Joe Russo", actores: ["Robert Downey Jr.", "Chris Hemsworth", "Anthony Mackie", "Sebastian Stan"],
    sinopsis: "Los héroes más poderosos de la Tierra enfrentan una nueva amenaza a escala multiversal, con Robert Downey Jr. dando vida a Doctor Doom.",
    colores: ["#07140f", "#0d2a22", "#34d399"] },
  { id: "duna-parte-3", titulo: "Duna: Parte tres", fecha: "2026-12-18", generos: ["Ciencia ficción", "Aventura"],
    director: "Denis Villeneuve", actores: ["Timothée Chalamet", "Zendaya", "Jason Momoa"],
    sinopsis: "Paul Atreides gobierna como emperador mientras una guerra santa se extiende por el universo, en el cierre de la saga basada en la novela de Frank Herbert.",
    colores: ["#2b1606", "#9a5a1c", "#f0b44c"] },
  { id: "jumanji-3", titulo: "Jumanji: En el mundo real", fecha: "2026-12-25", generos: ["Aventura", "Comedia"],
    director: "Jake Kasdan", actores: ["Dwayne Johnson", "Kevin Hart", "Jack Black", "Karen Gillan"],
    sinopsis: "El grupo regresa a la jungla del videojuego para una nueva aventura llena de humor, trampas y peligros.",
    colores: ["#062b12", "#1e7a3a", "#f2c94c"] }
];

/* ---------- PARTE 3: funciones ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const pagina = document.body.dataset.page; // "inicio", "catalogo" o "estrenos"
const veredicto = n => (n >= 7 ? { texto: "Buena", clase: "" } : { texto: "Mala", clase: "bad" });
const gradiente = c => `linear-gradient(180deg, ${c[0]} 0%, ${c[1]} 55%, ${c[2]} 100%)`;
const buscarPeli = id => PELICULAS.find(p => p.id === id) || ESTRENOS.find(p => p.id === id);
const fechaBonita = iso => new Date(iso + "T12:00:00").toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
const norm = t => t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

/* Mi lista (se guarda en el navegador) */
function leerLista() {
  try { return JSON.parse(localStorage.getItem("pm_lista")) || []; } catch { return []; }
}
function guardarLista(l) {
  try { localStorage.setItem("pm_lista", JSON.stringify(l)); } catch { /* sin almacenamiento */ }
}
const enLista = id => leerLista().includes(id);
function alternarLista(id) {
  const l = leerLista();
  const i = l.indexOf(id);
  i >= 0 ? l.splice(i, 1) : l.push(id);
  guardarLista(l);
}

/* Póster ilustrado (o imagen real si la pones en "poster") */
function posterHTML(p, extra = "") {
  const img = p.poster ? `<img src="${p.poster}" alt="Póster de ${p.titulo}" loading="lazy">` : "";
  const fav = enLista(p.id) ? `<span class="fav-mark" aria-label="En tu lista">♥</span>` : "";
  return `<div class="poster ${extra}" style="background:${gradiente(p.colores)}">${img}${fav}<span class="ptitle">${p.titulo}</span></div>`;
}

/* Tarjeta de película */
function tarjetaHTML(p) {
  const v = veredicto(p.puntuacion);
  return `<button class="card" data-id="${p.id}" aria-label="Ver detalles de ${p.titulo}">
    ${posterHTML(p)}
    <div class="meta"><small>${p.anio}</small>
      <div class="score"><span class="num">${p.puntuacion.toFixed(1)}</span><span class="verdict ${v.clase}">${v.texto}</span></div>
    </div></button>`;
}

/* ----- Ventana de detalle ----- */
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
      <h2 id="modal-title">${p.titulo}</h2>
      <p class="sub">${esEstreno ? "Próximamente" : p.anio} · ${p.generos.join(" · ")}</p>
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

/* ----- Datos de los devs en toda la web ----- */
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

/* ----- Menú del celular ----- */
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

/* ----- Botón "volver arriba" ----- */
function iniciarSubir() {
  const b = $("#to-top");
  if (!b) return;
  window.addEventListener("scroll", () => b.classList.toggle("show", window.scrollY > 600), { passive: true });
  b.addEventListener("click", () => window.scrollTo({ top: 0 }));
}

/* ----- Clics globales: tarjetas, cerrar ventana, favoritos ----- */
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
    abrirDetalle(fav.dataset.fav);        // refresca el botón
    if (pagina === "catalogo") renderCatalogo(); // refresca corazones y filtro "Mi lista"
  }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarDetalle(); });

/* ================= PÁGINA: INICIO ================= */
function iniciarInicio() {
  const poner = (sel, ids) => {
    const caja = $(sel);
    if (caja) caja.innerHTML = ids.map(i => tarjetaHTML(buscarPeli(i))).join("");
  };
  poner("#clasicos", ["el-padrino", "volver-al-futuro-3"]);
  poner("#scifi", ["interstellar", "blade-runner-2049"]);

  // buscador: manda la búsqueda al catálogo
  const form = $("#form-buscar");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const q = $("#q").value.trim();
      location.href = "segunda.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  }

  // noticias: "Leer más" despliega el resto del texto
  $$(".news .more").forEach(b =>
    b.addEventListener("click", () => {
      const n = b.closest(".news");
      const abierta = n.classList.toggle("open");
      b.textContent = abierta ? "Mostrar menos ↑" : "Leer más →";
    })
  );
}

/* ================= PÁGINA: CATÁLOGO ================= */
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

  // lee lo que llegó en el enlace: ?q=...  ?filtro=...  ?peli=...
  const params = new URLSearchParams(location.search);
  if (params.get("q")) { estado.q = params.get("q"); $("#q").value = estado.q; }
  if (FILTROS.includes(params.get("filtro"))) estado.filtro = params.get("filtro");
  renderCatalogo();
  if (params.get("peli")) abrirDetalle(params.get("peli"));
}

/* ================= PÁGINA: ESTRENOS ================= */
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

/* ---------- Arranque ---------- */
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
