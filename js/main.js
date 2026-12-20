/* =====================================================================
   MI HISTORIA · EL MOTOR
   ---------------------------------------------------------------------
   Lee DATOS (data/datos.js) y monta la página. Para cambiar textos, fotos
   o marcas no hace falta tocar nada de aquí.

   Índice
    1. Utilidades
    2. Piezas que se repiten (títulos, fotos, cifras)
    3. Cabecera, menú y modo claro
    4. Portada: cielo, sol, agua y palmeras
    5. Secciones 01 a 16 y pie
    6. Visor de fotos
    7. Lo que pasa al bajar
    8. Arranque
   ===================================================================== */
"use strict";


/* ========== 1. Utilidades ============================================ */

const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];
const entre = (n, min, max) => Math.min(max, Math.max(min, n));
const decimal = (n) => n.toLocaleString("es-ES", { maximumFractionDigits: 2 });

// Si en Ajustes del Mac o del iPhone está activo «Reducir movimiento», todo se queda quieto
const QUIETO = matchMedia("(prefers-reduced-motion: reduce)");

// h("p.clase", { atributo: valor }, hijos…) crea un elemento de la página
function h(selector, ...resto) {
  const [etiqueta, ...clases] = selector.split(".");
  const nodo = document.createElement(etiqueta);
  if (clases.length) nodo.className = clases.join(" ");
  if (resto[0] && resto[0].constructor === Object) {
    for (const [clave, valor] of Object.entries(resto.shift())) {
      if (valor == null || valor === false) continue;
      if (clave.startsWith("on")) nodo.addEventListener(clave.slice(2), valor);
      else nodo.setAttribute(clave, valor === true ? "" : valor);
    }
  }
  nodo.append(...resto.flat(Infinity).filter((hijo) => hijo != null && hijo !== false));
  return nodo;
}

// Lo mismo para dibujos SVG
function svg(etiqueta, atributos = {}, ...hijos) {
  const nodo = document.createElementNS("http://www.w3.org/2000/svg", etiqueta);
  for (const [clave, valor] of Object.entries(atributos)) nodo.setAttribute(clave, valor);
  nodo.append(...hijos);
  return nodo;
}
const icono = (id) => svg("svg", { class: "icono", "aria-hidden": "true" }, svg("use", { href: "#" + id }));

// Pequeña memoria en el navegador (modo claro y lista de 2027). Si no deja guardar, no pasa nada
const memoria = {
  leer(clave) { try { return localStorage.getItem("mi_historia." + clave); } catch { return null; } },
  guardar(clave, valor) { try { localStorage.setItem("mi_historia." + clave, valor); } catch { /* sin memoria */ } }
};

// Llama a accion(nodo) una sola vez, cuando el nodo entra en pantalla
function alVerse(nodos, accion, margen = "0px 0px -10% 0px") {
  const ojo = new IntersectionObserver((entradas) => {
    for (const { isIntersecting, target } of entradas) {
      if (isIntersecting) { ojo.unobserve(target); accion(target); }
    }
  }, { rootMargin: margen });
  nodos.forEach((nodo) => ojo.observe(nodo));
}

// Repite pintar(segundos) unas 30 veces por segundo, solo mientras el nodo se ve
function bucle(nodo, pintar) {
  let visible = false, anterior = 0, turno = 0;
  const paso = (ms) => {
    turno = requestAnimationFrame(paso);
    if (ms - anterior < 32) return;
    anterior = ms;
    pintar(ms / 1000);
  };
  const revisar = () => {
    const andar = visible && !document.hidden && !QUIETO.matches;
    if (andar && !turno) turno = requestAnimationFrame(paso);
    if (!andar && turno) { cancelAnimationFrame(turno); turno = 0; }
  };
  new IntersectionObserver((entradas) => { visible = entradas.at(-1).isIntersecting; revisar(); }).observe(nodo);
  document.addEventListener("visibilitychange", revisar);
  QUIETO.addEventListener("change", revisar);
}

// Números al azar que siempre salen igual: así las palmeras no cambian al girar el móvil
function azarFijo(semilla) {
  return () => {
    semilla = (semilla + 0x6D2B79F5) | 0;
    let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fechas de datos.js ("2027-01-01") y días de calendario entre dos fechas
const aFecha = (texto) => { const [anio, mes, dia] = texto.split("-").map(Number); return new Date(anio, mes - 1, dia); };
const diasEntre = (a, b) => Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);

function edad(nacimiento) {
  const [anio, mes, dia] = nacimiento.split("-").map(Number);
  const hoy = new Date();
  const yaHaSido = hoy.getMonth() + 1 > mes || (hoy.getMonth() + 1 === mes && hoy.getDate() >= dia);
  return hoy.getFullYear() - anio - (yaHaSido ? 0 : 1);
}


/* ========== 2. Piezas que se repiten ================================= */

const titulo = (s) => h("div.cab",
  h("span.cab__num", { "aria-hidden": "true" }, s.n),
  h("h2.cab__titulo", { id: "t-" + s.id }, s.titulo));

const ancho = (...hijos) => h("div.ancho", hijos);

const bloque = (b) => h("div.texto-bloque", h("h3.titulillo", b.titulo), h("p", b.texto));

// Marca un nodo para que aparezca al bajar; i lo retrasa un poco respecto al anterior
function aparece(nodo, i = 0) {
  nodo.classList.add("aparece");
  if (i) nodo.style.setProperty("--i", i);
  return nodo;
}

// Cifra que cuenta desde cero al verse. El lector de pantalla oye solo la final
const cifra = (n) => [
  h("span.cifra", { "data-cifra": n, "aria-hidden": "true" }, decimal(n)),
  h("span.solo-lector", decimal(n))
];

// «centro» (opcional, en datos.js) dice qué parte de la foto debe verse siempre: "50% 20%"
const imagen = (f, mas = {}) => h("img", { loading: "lazy", decoding: "async", alt: f.alt || "", style: f.centro && "object-position:" + f.centro, ...mas, src: "img/" + f.archivo });

const hueco = (f, clases = "foto") => h("div", { class: clases + " foto--falta", role: "img", "aria-label": "Foto pendiente: " + f.archivo },
  h("strong", "Foto pendiente"), h("span", "img/" + f.archivo));

// Foto que se amplía al pulsarla. Si el archivo no está, queda el hueco con su nombre
function foto(f, clase = "") {
  const img = imagen(f);
  const boton = h("button.foto" + clase, { type: "button", "aria-label": "Ampliar la foto: " + f.alt, onclick: () => abrirVisor(f) }, img);
  img.addEventListener("error", () => boton.replaceWith(hueco(f, boton.className)));
  return boton;
}

// Recorte sin fondo (PNG). Si falta, el mismo hueco
function recorte(f, clase, medidas) {
  const img = imagen(f, { class: clase, loading: "eager", decoding: "sync", ...medidas });
  img.addEventListener("error", () => img.replaceWith(hueco(f, clase + " foto")));
  return img;
}

const figura = (f) => h("figure.figura", foto(f), f.pie && h("figcaption", f.pie));


/* ========== 3. Cabecera, menú y modo claro =========================== */

function montarMenu() {
  const raiz = document.documentElement;
  const boton = $("#boton-menu"), menu = $("#menu");
  const resto = [$("main"), $("#pie")];

  $("#menu-lista").append(...DATOS.secciones.map((s) =>
    h("li", h("a.menu__enlace", { href: "#" + s.id, "data-id": s.id },
      h("span.menu__num", s.n), h("span.menu__corto", s.corto), h("span.menu__largo", s.titulo)))));

  const poner = (abierto) => {
    raiz.classList.toggle("menu-abierto", abierto);
    boton.setAttribute("aria-expanded", abierto);
    boton.setAttribute("aria-label", abierto ? "Cerrar el menú" : "Abrir el menú");
    resto.forEach((nodo) => { nodo.inert = abierto; });       // con el menú abierto, lo de detrás no se puede enfocar
  };
  const abierto = () => raiz.classList.contains("menu-abierto");

  boton.addEventListener("click", () => {
    poner(!abierto());
    if (abierto()) ($("[aria-current]", menu) || $("a", menu)).focus({ preventScroll: true });
  });
  $("#cabecera").addEventListener("click", (e) => { if (e.target.closest("a")) poner(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && abierto()) { poner(false); boton.focus(); }
  });
  matchMedia("(min-width: 1261px)").addEventListener("change", (e) => { if (e.matches) poner(false); });
}

function montarTema() {
  const raiz = document.documentElement, boton = $("#boton-tema");
  const reflejar = () => {
    const claro = raiz.dataset.tema === "claro";
    boton.setAttribute("aria-pressed", claro);
    $('meta[name="theme-color"]').content = claro ? "#fff6f4" : "#0b0b12";
  };
  boton.addEventListener("click", () => {
    raiz.dataset.tema = raiz.dataset.tema === "claro" ? "oscuro" : "claro";
    memoria.guardar("tema", raiz.dataset.tema);
    reflejar();
  });
  reflejar();
}


/* ========== 4. Portada ================================================
   El nombre es un horizonte de edificios. Detrás, mi atardecer de verdad;
   debajo, el agua, que es un espejo hecho a tiras; delante, las palmeras. */

function montarPortada() {
  const p = DATOS.perfil;

  p.nombre.forEach((parte, i) => {
    if (i) $("#nombre").append(" ");
    $("#nombre").append(h("span.portada__parte", parte, h("span.portada__base")));
  });

  $("#orilla").append(
    h("div.portada__texto",
      h("p.portada__lugar", `${edad(p.nacimiento)} años · ${p.lugar}`),
      h("p.portada__frase", `«${p.frasePortada}»`),
      h("a.boton-neon", { href: "#quien-soy" }, p.botonPortada)),
    h("div.portada__yo", recorte(p.fotoPortada, "", { width: 960, height: 934 })));

  pintarEscena(p.cielo);
}

function pintarEscena(archivoCielo) {
  const portada = $("#portada"), nombre = $("#nombre");
  const cielo = $("#lienzo-cielo"), agua = $("#lienzo-agua"), palmeras = $("#lienzo-palmeras");
  const reflejo = document.createElement("canvas");
  const c = cielo.getContext("2d"), a = agua.getContext("2d"), v = palmeras.getContext("2d"), r = reflejo.getContext("2d");
  const foto = new Image();

  let W = 0, H = 0, hor = 0;      // ancho, alto y altura del horizonte, en píxeles
  let nitidez = 1, sol = null, bosque = [], destellos = [];
  let hondura = null, noche = null, horizonte = null;      // los tres degradados del agua
  const SOBRA = 34;               // el reflejo es un poco más ancho que la pantalla para que, al bailar, no deje huecos

  const ajustar = (lienzo, ctx, w, alto) => {
    lienzo.width = Math.round(w * nitidez);
    lienzo.height = Math.round(alto * nitidez);
    lienzo.style.width = w + "px";
    lienzo.style.height = alto + "px";
    ctx.setTransform(nitidez, 0, 0, nitidez, 0, 0);
  };

  const degradado = (ctx, x0, y0, x1, y1, ...pasos) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    pasos.forEach(([donde, color]) => g.addColorStop(donde, color));
    return g;
  };
  const halo = (ctx, x, y, radio, ...pasos) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radio);
    pasos.forEach(([donde, color]) => g.addColorStop(donde, color));
    return g;
  };

  /* --- Cielo: la foto, teñida de Miami, y el sol a medio esconder --- */
  function pintarCielo() {
    if (foto.naturalWidth) {
      const k = Math.max(W / foto.naturalWidth, hor / foto.naturalHeight);
      c.drawImage(foto, 0, hor - foto.naturalHeight * k, foto.naturalWidth * k, foto.naturalHeight * k);
    } else {
      c.fillStyle = degradado(c, 0, 0, 0, hor, [0, "#35206a"], [.5, "#b0447f"], [.82, "#ff8452"], [1, "#ffc46b"]);
      c.fillRect(0, 0, W, hor);
    }

    // tinte: violeta arriba, rosa en medio, naranja abajo
    c.globalCompositeOperation = "color";
    c.globalAlpha = .62;
    c.fillStyle = degradado(c, 0, 0, 0, hor, [0, "#5a2bd0"], [.38, "#d52b9a"], [.7, "#ff4f5e"], [1, "#ff9a2e"]);
    c.fillRect(0, 0, W, hor);
    c.globalAlpha = 1;
    c.globalCompositeOperation = "multiply";
    c.fillStyle = degradado(c, 0, 0, 0, hor, [0, "#2a1552"], [.3, "#6b3a9c"], [.62, "#f0a0c0"], [.85, "#ffffff"]);
    c.fillRect(0, 0, W, hor);

    // resplandor y sol
    c.globalCompositeOperation = "screen";
    c.fillStyle = halo(c, sol.x, hor, sol.r * 4.6, [0, "rgb(255 150 60 / .8)"], [.24, "rgb(255 104 64 / .62)"], [.55, "rgb(255 46 136 / .28)"], [1, "rgb(255 46 136 / 0)"]);
    c.fillRect(0, 0, W, hor);
    c.globalCompositeOperation = "source-over";
    c.fillStyle = degradado(c, 0, hor - sol.r, 0, hor, [0, "#fff6cf"], [.45, "#ffe08a"], [1, "#ffab4a"]);
    c.beginPath();
    c.arc(sol.x, hor, sol.r, Math.PI, 0);
    c.fill();
  }

  /* --- Palmeras: cada hoja es un nervio que se dobla por su peso, con foliolos --- */
  function hoja(inicio, largo, azar) {                // inicio: 0 hacia arriba, negativo a la izquierda
    const trazo = new Path2D(), pasos = 38, nervio = [];
    const doblez = Math.sign(inicio) * (.8 + azar() * .45);
    let x = 0, y = 0;
    for (let i = 0; i <= pasos; i++) {
      const t = i / pasos, rumbo = entre(inicio + doblez * t * (.55 + .45 * t), -2.9, 2.9);
      nervio.push([x, y, rumbo]);
      x += Math.sin(rumbo) * largo / pasos;
      y -= Math.cos(rumbo) * largo / pasos;
    }
    for (let i = 3; i <= pasos; i++) {
      const [px, py, rumbo] = nervio[i], t = i / pasos;
      const tam = largo * .3 * Math.sin(Math.PI * (.12 + t * .8)) ** .8 * (.82 + azar() * .36);
      const gx = Math.sin(rumbo) * largo * .0075, gy = -Math.cos(rumbo) * largo * .0075;
      for (const lado of [-1, 1]) {
        const giro = rumbo + lado * (1.1 - t * .7), sx = Math.sin(giro) * tam, sy = -Math.cos(giro) * tam;
        trazo.moveTo(px - gx, py - gy);
        trazo.quadraticCurveTo(px + sx * .6 - gx, py + sy * .6 - gy, px + sx, py + sy + tam * .5);
        trazo.quadraticCurveTo(px + sx * .5 + gx, py + sy * .5 + gy + tam * .06, px + gx, py + gy);
      }
    }
    const borde = (lado) => nervio.map(([px, py, rumbo], i) => {
      const g = lado * largo * .012 * (1 - i / pasos);
      return [px + Math.cos(rumbo) * g, py + Math.sin(rumbo) * g];
    });
    [...borde(-1), ...borde(1).reverse()].forEach(([px, py], i) => trazo[i ? "lineTo" : "moveTo"](px, py));
    return trazo;
  }

  function palmera(x, y, largo, pie, semilla, cuantas = 15) {
    const azar = azarFijo(semilla);
    const hojas = Array.from({ length: cuantas }, (_, i) => {
      const inicio = -2.1 + (i / (cuantas - 1)) * 4.2 + (azar() - .5) * .22;
      const tam = largo * (.78 + .3 * Math.sin(Math.abs(inicio))) * (.9 + azar() * .2);
      return { trazo: hoja(inicio || .1, tam, azar), fase: azar() * 6 };
    });
    return { x, y, largo, pie, hojas, fase: azar() * 6 };
  }

  function dibujarPalmera(ctx, q, t) {
    const viento = Math.sin(t * .55 + q.fase) * .6 + Math.sin(t * 1.3 + q.fase * 2) * .25;
    const x = q.x + viento * q.largo * .02, y = q.y;
    const abajo = q.largo * .07, arriba = q.largo * .034;
    const medioX = q.pie.x + (x - q.pie.x) * .2, medioY = (q.pie.y + y) / 2;
    ctx.beginPath();                                  // tronco
    ctx.moveTo(q.pie.x - abajo, q.pie.y);
    ctx.quadraticCurveTo(medioX - abajo * .7, medioY, x - arriba, y);
    ctx.lineTo(x + arriba, y);
    ctx.quadraticCurveTo(medioX + abajo * .7, medioY, q.pie.x + abajo, q.pie.y);
    ctx.fill();
    for (const { trazo, fase } of q.hojas) {          // copa
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(viento * .03 + Math.sin(t * 1.1 + fase) * .018);
      ctx.fill(trazo);
      ctx.restore();
    }
  }

  function pintarPalmeras(t) {
    v.clearRect(0, 0, W, H);
    v.fillStyle = "#07060c";
    bosque.forEach((q) => dibujarPalmera(v, q, t));
  }

  /* --- Agua: el cielo y las letras del revés, a tiras que bailan --- */
  function pintarReflejo() {
    r.setTransform(nitidez, 0, 0, -nitidez, 0, hor * nitidez);
    r.drawImage(cielo, 0, 0, W + SOBRA * 2, hor);     // rellena lo que sobra por los lados
    r.drawImage(cielo, SOBRA, 0, W, hor);
    r.fillStyle = "rgb(28 8 34 / .62)";
    r.font =`${parseFloat(getComputedStyle(nombre).fontSize)}px Anton`;
    const caja = portada.getBoundingClientRect();
    $$(".portada__parte", nombre).forEach((parte, i) => {
      const x = parte.getBoundingClientRect().left - caja.left + SOBRA;
      const y = $(".portada__base", parte).getBoundingClientRect().bottom - caja.top;
      if (hor - y < 4) r.fillText(DATOS.perfil.nombre[i].toLocaleUpperCase("es"), x, y);     // en el móvil, solo el último renglón
    });
  }

  function pintarAgua(t) {
    const fondo = H - hor;
    a.globalCompositeOperation = "source-over";
    for (let y = 0; y < fondo;) {
      const z = y / fondo, alto = 1 + z * 2;          // z: 0 en el horizonte, 1 a mis pies
      const fase = 24 * Math.log(1 + y / 44);         // olas finas a lo lejos y anchas cerca
      const racha = .6 + .4 * Math.sin(fase * .37 - t * .5);      // unas zonas se mueven más que otras
      const baile = (Math.sin(fase - t * 1.6) * (.4 + z * 8) + Math.sin(fase * .39 + t * .9) * (.5 + z * 12)) * racha;
      const desde = entre(y + Math.sin(fase * 1.3 + t * 1.2) * (.3 + z * 7), 0, hor - alto - 1);
      a.drawImage(reflejo, 0, desde * nitidez, reflejo.width, alto * nitidez, baile - SOBRA, y, W + SOBRA * 2, alto + .6);
      y += alto;
    }
    a.globalCompositeOperation = "multiply";
    a.fillStyle = hondura;
    a.fillRect(0, 0, W, fondo);
    a.globalCompositeOperation = "source-over";
    a.fillStyle = noche;
    a.fillRect(0, 0, W, fondo);
    a.fillStyle = horizonte;
    a.fillRect(0, 0, W, 1.5);
    a.globalCompositeOperation = "lighter";
    for (const d of destellos) {                      // camino de luz que deja el sol
      const fuerza = Math.max(0, Math.sin(t * d.ritmo + d.fase)) ** 2 * d.brillo;
      if (fuerza < .02) continue;
      a.fillStyle = `rgb(255 ${d.verde} 120 / ${fuerza.toFixed(3)})`;
      a.beginPath();
      a.ellipse(d.x + Math.sin(t * .7 + d.fase) * 5, d.y, d.largo, d.grosor, 0, 0, Math.PI * 2);
      a.fill();
    }
  }

  function preparar() {
    const caja = portada.getBoundingClientRect();
    const bases = $$(".portada__base", nombre).map((b) => b.getBoundingClientRect().bottom - caja.top);
    const nuevo = [Math.round(caja.width), Math.round(caja.height), Math.round(Math.max(...bases))];
    if (nuevo[0] === W && nuevo[1] === H && nuevo[2] === hor && foto.dataset.puesta === String(foto.complete)) return;
    [W, H, hor] = nuevo;
    foto.dataset.puesta = String(foto.complete);
    nitidez = Math.min(2, devicePixelRatio || 1);

    ajustar(cielo, c, W, hor);
    ajustar(reflejo, r, W + SOBRA * 2, hor);
    ajustar(agua, a, W, H - hor);
    ajustar(palmeras, v, W, H);
    agua.style.top = hor + "px";

    // El sol se pone en el hueco entre las dos primeras palabras; en el móvil, detrás del nombre
    const partes = $$(".portada__parte", nombre).map((n) => n.getBoundingClientRect());
    const movil = partes[1].top > partes[0].top + 4;   // el nombre va en tres renglones
    const huecos = [0, 1].map((i) => (partes[i].right + partes[i + 1].left) / 2 - caja.left);
    sol = { x: movil ? W * .47 : huecos[0], r: entre(W * .14, 112, 330) };
    pintarCielo();

    // Palmeras: dos grandes en primer plano y, si caben, dos pequeñas en el horizonte, entre palabra y palabra
    const g = movil ? W * .27 : Math.min(W * .145, H * .24);
    bosque = movil
      ? [palmera(-W * .01, H * .165, g, { x: -W * .03, y: H + 20 }, 7), palmera(W * 1.005, H * .115, g * 1.08, { x: W * 1.03, y: H + 20 }, 21)]
      : [palmera(W * .036, H * .14, g, { x: W * .008, y: H + 20 }, 7), palmera(W * .966, H * .105, g * 1.1, { x: W * 1.002, y: H + 20 }, 21)];
    if (!movil) {
      const tam = W * .0175;
      c.fillStyle = "#0b0b12";
      huecos.forEach((x, i) => dibujarPalmera(c, palmera(x + tam * .12, hor - tam * (2.5 + i * .35), tam, { x: x - tam * .1, y: hor + 2 }, 40 + i, 11), 0));
    }
    pintarReflejo();

    const fondo = H - hor, azar = azarFijo(3);
    hondura = degradado(a, 0, 0, 0, fondo, [0, "#ffdcc8"], [.22, "#e88f96"], [.5, "#8a3a6c"], [1, "#2a1234"]);
    noche = degradado(a, 0, 0, 0, fondo, [0, "rgb(11 11 18 / 0)"], [.38, "rgb(11 11 18 / .22)"], [.8, "rgb(11 11 18 / .95)"], [1, "#0b0b12"]);
    horizonte = degradado(a, 0, 0, W, 0, [0, "rgb(255 190 130 / .25)"], [entre(sol.x / W, .1, .9), "rgb(255 240 200 / .95)"], [1, "rgb(255 150 120 / .25)"]);
    destellos = Array.from({ length: movil ? 50 : 90 }, () => {
      const z = azar() ** 1.6, y = 2 + z * fondo * .36;
      return {
        y, x: sol.x + (azar() - .5) * (sol.r * 1.7 + y * .9), largo: 4 + azar() * 9 + z * 16, grosor: .5 + z * .8,
        ritmo: .6 + azar() * 1.6, fase: azar() * 6.28, brillo: .8 - z * .6, verde: Math.round(160 + azar() * 70)
      };
    });

    pintarAgua(1);
    pintarPalmeras(1);
  }

  foto.addEventListener("load", preparar);
  foto.addEventListener("error", preparar);
  foto.src = "img/" + archivoCielo;
  preparar();
  document.fonts.load("100px Anton").then(() => { W = 0; preparar(); }, () => {});
  new ResizeObserver(preparar).observe(portada);
  bucle(portada, (t) => { pintarAgua(t); pintarPalmeras(t); });
}


/* ========== 5. Secciones ============================================== */

const SECCIONES = {

  /* ---------- 01 · Quién soy ---------- */
  "quien-soy"(s) {
    const p = DATOS.perfil;
    const dato = (d, i) => aparece(h("div.ficha__dato.tarjeta" + (d.alta ? ".ficha__dato--alta" : ""),
      h("dt.etiqueta", d.etiqueta),
      h("dd.ficha__valor", d.cifra != null ? [cifra(d.cifra), " ", d.unidad] : d.valor.replace("{edad}", edad(p.nacimiento))),
      d.nota && h("dd.ficha__nota", d.nota)), i % 3);

    return ancho(
      titulo(s),
      h("div.quien",
        h("div.quien__lado",
          aparece(h("div.quien__palabras", h("p.etiqueta", "Mis tres palabras"), h("p.palabras3", p.palabras.map((w) => h("span", w + " "))))),
          aparece(h("div.texto-bloque", h("h3.titulillo", "Mis objetivos"), h("ul.lista-guion", p.objetivos.map((o) => h("li", o)))), 1)),
        h("dl.ficha", p.ficha.map(dato))),
      h("figure.letrero",
        h("blockquote.letrero__texto", p.meGustariaOir.texto),
        h("figcaption.etiqueta", p.meGustariaOir.titulo)),
      h("div.trio", p.frases.map((f, i) => aparece(bloque(f), i))));
  },

  /* ---------- 02 · Mi historia ---------- */
  historia(s) {
    const etapas = DATOS.historia.map(montarEtapa);
    const abiertas = () => etapas.filter((li) => li.classList.contains("abierta")).length;
    const boton = h("button.boton-texto", { type: "button" }, "Abrir todo");
    const refrescar = () => { boton.textContent = abiertas() === etapas.length ? "Cerrar todo" : "Abrir todo"; };

    boton.addEventListener("click", () => {
      const abrir = abiertas() < etapas.length;
      etapas.forEach((li) => ponerEtapa(li, abrir));
      refrescar();
    });
    etapas.forEach((li) => $(".etapa__boton", li).addEventListener("click", () => {
      ponerEtapa(li, !li.classList.contains("abierta"));
      refrescar();
    }));
    ponerEtapa(etapas[0], true);

    const r = DATOS.seRepite;
    const brasas = h("canvas.repite__brasas", { "aria-hidden": "true" });
    encenderBrasas(brasas);

    return ancho(
      h("div.historia__cab", titulo(s), recorte(DATOS.historiaFoto, "historia__nino", { width: 281, height: 900 })),
      h("div.historia__barra", boton),
      h("ol.historia__lista", etapas),
      h("div.repite",
        brasas,
        h("h3.titulillo", r.titulo),
        h("p.repite__golpe", r.golpe),
        h("h4.titulillo", r.aunAsiTitulo),
        h("ul.repite__lista", r.aunAsi.map((x) => h("li", icono("i-hecho"), x))),
        h("div.repite__serie", h("p", r.serieAntes), h("strong", r.serie))));
  },

  /* ---------- 03 · Estudios ---------- */
  estudios(s) {
    const e = DATOS.estudios;
    const modulo = (m) => h("li.modulo",
      h("span.modulo__nombre", m.nombre),
      m.nota && h("span.modulo__notas", h("span.solo-lector", "Nota: "),
        [m.nota].flat().map((n, i) => [i > 0 && " y ", h("span.modulo__nota", { "data-n": parseInt(n, 10) }, n)])),      // una nota o varias
      m.detalle && h("span.modulo__detalle", m.detalle));

    return ancho(
      titulo(s),
      h("div.nota-media",
        cifra(e.titulo.cifra),
        h("div.nota-media__texto", h("p.titulillo", e.titulo.unidad), h("p", e.titulo.texto))),
      h("div.cursos", e.cursos.map((c, i) => aparece(h("section.curso", { "aria-label": `${c.nombre}, curso ${c.curso}` },
        h("div.curso__cab", h("h3", c.nombre), h("span.etiqueta", c.curso)),
        h("ul", c.modulos.map(modulo))), i))),
      h("div.estudios__mas",
        aparece(h("div",
          h("h3.titulillo", e.mejorProfesor.titulo),
          h("p.profesor__nombre", e.mejorProfesor.nombre),
          h("p.muted", e.mejorProfesor.detalle),
          h("div.estudios__favoritas", h("h3.titulillo", e.favoritas.titulo), h("ul.lista-guion", e.favoritas.lista.map((x) => h("li", x)))))),
        h("div.dos", [e.comoMeVa, e.despues, e.mereceLaPena, e.puntoDebil].map((b, i) => aparece(bloque(b), i)))));
  },

  /* ---------- 04 · Prácticas en el hospital ---------- */
  practicas(s) {
    const p = DATOS.practicas;
    return ancho(
      titulo(s),
      aparece(h("div.panel",
        h("div.panel__cab", h("p.titulillo", p.centro), h("p.muted", "Mi tutor: " + p.tutor)),
        h("ul", p.tareas.map((t, i) => h("li.panel__fila",
          h("span.led", { "aria-hidden": "true", style: "--i:" + i }),
          icono("i-" + t.icono), h("h3", t.titulo), h("p", t.texto)))))));
  },

  /* ---------- 05 · Proyectos y webs ---------- */
  proyectos(s) {
    const { lista: [primero, ...otros], creativa, suenos } = DATOS.proyectos;
    const cabeza = (p) => h("div.proyecto__cab",
      h("span.proyecto__icono", icono("i-" + p.icono)),
      h("div", h("h3", p.nombre), p.tipo && h("p", p.tipo)));

    return ancho(
      titulo(s),
      aparece(h("article.destacado.tarjeta",
        foto(primero.captura, ".destacado__captura"),
        h("div.destacado__texto", cabeza(primero), h("p.proyecto__texto", primero.texto)))),
      h("div.proyectos", otros.map((p, i) => aparece(h("article.proyecto.tarjeta" + (p.captura ? ".proyecto--foto" : ""),
        p.captura && foto(p.captura),
        h("div.proyecto__cuerpo", cabeza(p), h("p.proyecto__texto", p.texto))), i))),
      h("div.creativa",
        cabeza(creativa),
        h("div.creativa__muro", creativa.capturas.map((f, i) => aparece(figura(f), i))),
        h("ul.enumera", creativa.piezas.map((x) => h("li", x)))),
      h("div.suenos", suenos.map((x, i) => aparece(h("div.sueno",
        icono("i-" + x.icono), h("h3.titulillo", x.titulo),
        x.nombre && h("p.sueno__nombre", x.nombre), h("p.muted", x.texto)), i))));
  },

  /* ---------- 06 · Gimnasio ---------- */
  gimnasio(s) {
    const g = DATOS.gimnasio;
    return [
      h("div.gym-heroe",
        h("div.ancho.gym-heroe__rejilla",
          h("div.gym-heroe__foto", foto(g.fotoGrande)),
          h("div.gym-heroe__texto", titulo(s), h("p.gym-heroe__frase", g.frase)))),
      h("div.tubo", { "aria-hidden": "true" }),
      h("div.barras",
        h("ul.barras__lista.ancho", g.barras.map((b, i) => aparece(h("li",
          barraCargada(b.kg),
          h("p.barras__peso", cifra(b.kg), h("small", " kg")),
          h("p", b.ejercicio + (b.nota ? ` (${b.nota})` : ""))), i)))),
      h("div.gym.ancho",
        h("div.gym__dos",
          h("table.marcas",
            h("caption.titulillo", "Mis marcas"),
            h("thead", h("tr", h("th", { scope: "col" }, "Ejercicio"), h("th", { scope: "col" }, "Marca"))),
            h("tbody", g.marcas.map(([ejercicio, marca]) => h("tr", h("th", { scope: "row" }, ejercicio), h("td", marca))))),
          h("div.gym__lado",
            h("div", h("h3.titulillo", "Desde cuándo entreno"), h("ol.camino", g.camino.map((c) => h("li", h("strong", c.fecha), h("span", c.texto))))),
            h("div", h("h3.titulillo", g.medidas.titulo), h("ul.medidas", g.medidas.lista.map((m) => h("li", m.valor, m.etiqueta && h("span", m.etiqueta))))))),
        h("div.gym__fotos", g.fotos.map((f, i) => aparece(figura(f), i))),
        h("div.trio", g.datos.map((d, i) => aparece(bloque(d), i % 3))),
        h("div.gym__dos",
          h("div", h("h3.titulillo", g.canciones.titulo), h("ul.temas", g.canciones.lista.map((t) => h("li", h("strong", t.tema), h("span", t.artista), t.nota && h("em", t.nota))))),
          h("div", h("h3.titulillo", g.idolos.titulo), h("ul.idolos", g.idolos.lista.map((x) => h("li", x))))))
    ];
  },

  /* ---------- 07 · Cómo me organizo ---------- */
  organizo(s) {
    const o = DATOS.organizo, ultima = o.arbol.carpetas.length - 1;
    return ancho(
      titulo(s),
      h("div.orden",
        aparece(h("div",
          h("pre.arbol.tarjeta", { role: "img", "aria-label": `Carpetas de mi ${o.arbol.raiz}: ${o.arbol.carpetas.join(", ")}` },
            h("b", o.arbol.raiz), o.arbol.carpetas.map((c, i) => ["\n", h("i", i === ultima ? "└── " : "├── "), c])),
          h("p.orden__nota", o.notaArbol))),
        aparece(h("div",
          h("ul.sistema", o.sistema.map((x) => h("li", h("strong", x.nombre), h("span", x.texto)))),
          h("p.orden__porque", o.porque)), 1)));
  },

  /* ---------- 08 · Mis cosas ---------- */
  cosas(s) {
    const c = DATOS.cosas;
    const aparato = (d, falta) => h("li.aparato" + (falta ? ".aparato--falta" : ""), icono("d-" + d.icono), h("h3", d.nombre), h("p", d.nota));
    return ancho(
      titulo(s),
      h("ul.estante", c.dispositivos.map((d) => aparato(d)), aparato(c.falta, true)),
      h("div.cosas__mas",
        aparece(h("div.setup", h("h3", c.setup.titulo), h("p.setup__lema", c.setup.texto), h("ul", c.setup.piezas.map((x) => h("li", x))))),
        h("div.dos", aparece(bloque(c.porqueMac), 1), aparece(bloque(c.mania), 2))));
  },

  /* ---------- 09 · Gustos ---------- */
  gustos(s) {
    const tonos = { sable: "#a868ff", mascara: "#ff2e88", pizza: "#ff8a00", bebida: "#b98cff", ropa: "#ff2e88", terror: "#ff1f3d", cine: "#ffb35c" };
    const larga = (g) => g.lineas.reduce((n, l) => n + l.texto.length, 0) > 100;      // con mucho texto ocupa dos huecos
    return ancho(
      titulo(s),
      h("div.caratulas", DATOS.gustos.map((g, i) => aparece(h("article.caratula" + (larga(g) ? ".caratula--ancha" : ""), { style: "--tono:" + (tonos[g.arte] || "#ff8a00") },
        h("div.caratula__arte", g.foto ? foto(g.foto) : icono("a-" + g.arte)),
        h("div", h("h3", g.titulo), h("dl", g.lineas.map((l) => h("div", h("dt", l.fuerte), h("dd", l.texto)))))), i % 4))));
  },

  /* ---------- 10 · Cal ---------- */
  cal(s) {
    const c = DATOS.cal;
    return [
      h("div.cal-heroe",
        titulo(s),
        recorte(c.recorte, "cal-heroe__gato", { width: 685, height: 1300 }),
        h("div.cal-heroe__texto",
          h("div.cal-heroe__historia", h("p", c.historia), h("p", c.nombre)),
          h("div.cal-heroe__datos", [c.comoEs, c.sonreir, c.siHablara, c.capsula].map((b, i) => aparece(bloque(b), i))))),
      h("div.cal-fotos.ancho", c.fotos.map((f, i) => aparece(figura(f), i)))
    ];
  },

  /* ---------- 11 · Mi gente ---------- */
  gente(s) {
    const g = DATOS.gente;
    return ancho(
      titulo(s),
      h("figure.consejo",
        h("h3.titulillo", g.consejo.titulo),
        h("blockquote", `«${g.consejo.texto}»`),
        h("figcaption.etiqueta", g.consejo.de)),
      h("ul.personas", g.personas.map((p) => h("li.persona",
        h("h3", p.nombre), h("div", h("p.etiqueta", p.papel), p.texto && h("p", p.texto))))),
      aparece(h("div.gente__padres", bloque(g.aMisPadres))));
  },

  /* ---------- 12 · Cómo estoy (la caja del 024 está fija en index.html) ---------- */
  "como-estoy"(s) {
    const e = DATOS.comoEstoy, m = e.metafora;
    return ancho(
      titulo(s),
      h("p.ahora", e.ahora),
      h("div.calor",
        bloque(m),
        h("ul.ventiladores", m.refrigeracion.map((x) => h("li", icono("i-ventilador"), x)))),
      h("div.ayuda", h("h3.titulillo", e.ayuda.titulo), h("ul", e.ayuda.lista.map((x) => h("li", x)))),
      h("div.trio", e.bloques.map(bloque)));
  },

  /* ---------- 13 · En mis palabras ---------- */
  palabras: montarPalabras,

  /* ---------- 14 · Logros ---------- */
  logros(s) {
    return ancho(
      titulo(s),
      h("ul.vitrina", DATOS.logros.map((l, i) => {
        const n = l.desde ? diasEntre(aFecha(l.desde), new Date()) : l.cifra;
        return h("li.logro" + (n > 9999 || l.nota ? ".logro--ancho" : ""),
          aparece(h("p.logro__cifra", l.antes && h("span.logro__antes", l.antes), cifra(n),
            l.icono && h("span.logro__adorno", { "aria-hidden": "true" }, Array.from({ length: n }, () => icono("i-" + l.icono)))), i % 3),
          h("p.logro__texto", h("strong", l.texto), l.nota && h("span", l.nota)));
      })));
  },

  /* ---------- 15 · Lo que viene ---------- */
  "lo-que-viene"(s) {
    const l = DATOS.loQueViene;
    return [
      h("div.camino-heroe",
        imagen(l.foto, { class: "camino-heroe__foto" }),
        h("div.camino-heroe__marco", h("p.camino-heroe__anio", { "aria-hidden": "true" }, l.anio), titulo(s))),
      h("div.viene.ancho",
        h("div",
          h("h3.titulillo", l.pasosTitulo),
          h("ol.pasos", l.pasos.map((p) => h("li",
            h("strong", p.texto), p.nota && h("p", p.nota),
            p.opciones && h("div.opciones", p.opciones.map((x, i) => [i > 0 && h("span", "o"), h("b", x)])))))),
        montarDeseos(l))
    ];
  },

  /* ---------- 16 · Carta a mi yo de 2027 ---------- */
  carta: montarCarta
};

/* ---------- Una etapa de la línea del tiempo ---------- */
function montarEtapa(e) {
  return h("li.etapa", { "data-luz": e.luz },
    h("span.etapa__linea", { "aria-hidden": "true" }),
    h("h3.etapa__cabeza", h("button.etapa__boton", { type: "button", "aria-expanded": "false", "aria-controls": e.id },
      h("span.etapa__periodo", e.periodo),
      h("span.etapa__nodo", { "aria-hidden": "true" }),
      h("span.etapa__nombre", h("span.etapa__titulo", e.titulo), h("span.etapa__resumen", e.resumen)),
      h("span.etapa__mas", icono("i-mas")))),
    h("div.etapa__panel", { id: e.id, inert: true },
      h("div.etapa__recorte",
        h("div.etapa__interior" + (e.fotos ? ".etapa__interior--lado" : ""),
          h("div",
            h("ol.hitos", e.hitos.map((x) => h("li.hito" + (x.clave ? ".hito--clave" : ""),
              h("p.hito__fecha", x.fecha), h("p.hito__texto", x.texto)))),
            e.cifras && h("div.etapa__cifras", e.cifras.map((c) => h("div.etapa__cifra", c.antes && h("span", c.antes), cifra(c.cifra), h("span", c.unidad))))),
          e.fotos && h("div.etapa__fotos", e.fotos.map(figura))))));
}

function ponerEtapa(li, abierta) {
  li.classList.toggle("abierta", abierta);
  $(".etapa__boton", li).setAttribute("aria-expanded", abierta);
  $(".etapa__panel", li).inert = !abierta;
}

/* ---------- Brasas que suben en «Lo que se repite» ---------- */
function encenderBrasas(lienzo) {
  const ctx = lienzo.getContext("2d");
  const azar = azarFijo(11);
  const brasas = Array.from({ length: 70 }, () => ({ x: azar(), y: azar(), v: .035 + azar() * .07, r: .8 + azar() * 2, f: azar() * 6.28, c: Math.round(110 + azar() * 110) }));
  let w = 0, alto = 0;
  const pintar = (t) => {
    ctx.clearRect(0, 0, w, alto);
    ctx.globalCompositeOperation = "lighter";
    for (const b of brasas) {
      const y = 1 - ((b.y + t * b.v) % 1);            // 1 abajo, 0 arriba
      const vida = y * (.6 + .4 * Math.sin(t * 5 + b.f));
      const x = b.x * w + Math.sin(t * .9 + b.f + y * 5) * 22;
      const brillo = ctx.createRadialGradient(x, y * alto, 0, x, y * alto, b.r * 5);
      brillo.addColorStop(0, `rgb(255 ${b.c} 90 / ${(vida * .95).toFixed(3)})`);
      brillo.addColorStop(.28, `rgb(255 ${b.c - 60} 60 / ${(vida * .4).toFixed(3)})`);
      brillo.addColorStop(1, "rgb(255 60 60 / 0)");
      ctx.fillStyle = brillo;
      ctx.fillRect(x - b.r * 5, y * alto - b.r * 5, b.r * 10, b.r * 10);
    }
  };
  new ResizeObserver(() => {
    const n = Math.min(2, devicePixelRatio || 1);
    w = lienzo.clientWidth;
    alto = lienzo.clientHeight;
    lienzo.width = w * n;
    lienzo.height = alto * n;
    ctx.setTransform(n, 0, 0, n, 0, 0);
    pintar(4);
  }).observe(lienzo);
  bucle(lienzo, pintar);
}

/* ---------- Una barra con sus discos, de mayor a menor (colores oficiales) ---------- */
function barraCargada(kg) {
  const discos = [[25, "#e3192f", 104, 15], [20, "#2463d8", 104, 13], [15, "#f4c521", 92, 12], [10, "#25a352", 76, 11], [5, "#f5eef2", 54, 8], [2.5, "#57506b", 44, 7], [1.25, "#b9b4c2", 36, 6]];
  const pieza = (x, w, alto, color, radio = 2) => svg("rect", { x, y: 56 - alto / 2, width: w, height: alto, rx: radio, fill: color });
  const dibujo = svg("svg", { class: "barra-svg", viewBox: "0 0 400 112", "aria-hidden": "true" },
    pieza(60, 280, 5, "#c9c3d2"), pieza(14, 84, 9, "#8f889b"), pieza(302, 84, 9, "#8f889b"), pieza(94, 6, 20, "#b7b0c2"), pieza(300, 6, 20, "#b7b0c2"));
  let falta = (kg - 20) / 2, lejos = 0;               // la barra ya pesa 20 kg
  for (const [peso, color, alto, grosor] of discos) {
    while (falta >= peso) {
      dibujo.append(pieza(93 - lejos - grosor, grosor, alto, color, 3), pieza(307 + lejos, grosor, alto, color, 3));
      lejos += grosor + 1.5;
      falta -= peso;
    }
  }
  return dibujo;
}

/* ---------- 13 · Buscador, temas y rondas ---------- */
function montarPalabras(s) {
  const { temas, respuestas } = DATOS.palabras;
  const filtro = { texto: "", tema: "", ronda: 0 };
  const rondas = [1, 2, 3, 4, 5, 6];
  const llano = (t) => t.normalize("NFC").split("").map((l) => l.normalize("NFD")[0]).join("").toLowerCase();

  // Pone <mark> donde coincide, sin hacer caso de tildes ni mayúsculas
  const marcar = (texto) => {
    const aguja = llano(filtro.texto);
    if (!aguja) return [texto];
    const limpio = texto.normalize("NFC"), pajar = llano(limpio), trozos = [];
    let desde = 0;
    for (let i = pajar.indexOf(aguja); i >= 0; i = pajar.indexOf(aguja, desde)) {
      trozos.push(limpio.slice(desde, i), h("mark", limpio.slice(i, i + aguja.length)));
      desde = i + aguja.length;
    }
    return [...trozos, limpio.slice(desde)];
  };

  const caja = h("input", { type: "search", id: "busca", placeholder: "Busca: Miami, miedo, abrazo…", autocomplete: "off", enterkeyhint: "search", spellcheck: "false" });
  const cuenta = h("p.buscador__cuenta", { role: "status" });
  const salida = h("div.palabras__salida");

  const chips = (nombre, clave, opciones) => h("div.filtros", { role: "group", "aria-label": nombre }, opciones.map(([valor, texto]) =>
    h("button.filtro", { type: "button", "data-clave": clave, "data-valor": valor, onclick: () => { filtro[clave] = valor; pintar(); } }, texto)));
  const porTema = chips("Filtrar por tema", "tema", [["", "Todos los temas"], ...temas.map((t) => [t, t])]);
  const porRonda = chips("Filtrar por ronda", "ronda", [[0, "Todas las rondas"], ...rondas.map((n) => [n, n === 6 ? "Ronda 6, la divertida" : "Ronda " + n])]);

  const limpiar = () => { Object.assign(filtro, { texto: "", tema: "", ronda: 0 }); caja.value = ""; pintar(); caja.focus(); };

  function pintar() {
    const aguja = llano(filtro.texto);
    const salen = respuestas.filter((x) =>
      (!filtro.tema || x.tema === filtro.tema) &&
      (!filtro.ronda || x.rondas.includes(filtro.ronda)) &&
      (!aguja || llano(`${x.p} ${x.r}`).includes(aguja)));

    $$(".filtro", buscador).forEach((b) => b.setAttribute("aria-pressed", String(filtro[b.dataset.clave]) === b.dataset.valor));
    cuenta.textContent = salen.length === 1 ? "1 respuesta" : `${salen.length} respuestas`;

    salida.replaceChildren(...(salen.length
      ? temas.filter((t) => salen.some((x) => x.tema === t)).map((t) => h("section.tema",
          h("h3.titulillo", t),
          h("dl.respuestas", salen.filter((x) => x.tema === t).map((x) => h("div.respuesta",
            h("dt.respuesta__p", marcar(x.p)),
            h("dd.respuesta__r", marcar(x.r)),
            h("dd.respuesta__ronda", (x.rondas.length > 1 ? "Rondas " : "Ronda ") + x.rondas.join(" y ")))))))
      : [h("div.vacio", h("p", "Aquí no hay nada con ese filtro. Prueba otra palabra o quita los filtros."), h("button.boton-texto", { type: "button", onclick: limpiar }, "Ver todas las respuestas"))]));
  }

  caja.addEventListener("input", () => { filtro.texto = caja.value.trim(); pintar(); });
  const buscador = h("div.buscador", { role: "search" },
    h("label.solo-lector", { for: "busca" }, "Buscar en mis respuestas"),
    h("div.buscador__campo", icono("i-buscar"), caja),
    porTema, porRonda, cuenta);
  pintar();
  return ancho(titulo(s), buscador, salida);
}

/* ---------- 15 · Lista de 2027, con memoria ---------- */
function montarDeseos(l) {
  let marcados = {};
  try { marcados = JSON.parse(memoria.leer("2027")) || {}; } catch { /* guardado roto: se empieza de cero */ }
  const cuenta = h("p.deseos__cuenta", { role: "status" });
  const contar = () => { const n = $$("input:checked", caja).length; cuenta.textContent = n === l.lista.length ? "Todo hecho" : `${n} de ${l.lista.length}`; };

  const caja = h("div.deseos.tarjeta",
    h("div.deseos__cab", h("h3.titulillo", l.listaTitulo), cuenta),
    h("ul", l.lista.map((d) => {
      const casilla = h("input", { type: "checkbox", checked: marcados[d.id] ?? d.hecho });
      casilla.addEventListener("change", () => {
        marcados[d.id] = casilla.checked;
        memoria.guardar("2027", JSON.stringify(marcados));
        contar();
      });
      return h("li", h("label.deseo", casilla, h("span.deseo__caja", icono("i-hecho")), h("span.deseo__texto", d.texto)));
    })));
  contar();
  return caja;
}


/* ---------- 16 · El sobre, que no se abre hasta su fecha ---------- */
function montarCarta(s) {
  const c = DATOS.carta, cuando = aFecha(c.abre);
  const texto = (c.texto || "").replace(/<!--[\s\S]*?-->/g, "").trim();      // el TODO no cuenta como carta
  const dia = cuando.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  const dibujo = (id, clase) => h("span." + clase, svg("svg", { viewBox: "0 0 620 400", "aria-hidden": "true" }, svg("use", { href: "#" + id })));

  const papel = h("div.sobre__papel", { tabindex: "-1" });
  const hoja = h("div.sobre__hoja", { id: "carta-hoja", inert: true }, papel);
  const nombre = h("span.solo-lector");
  const boton = h("button.sobre__cuerpo", { type: "button", "aria-controls": "carta-hoja", "aria-describedby": "carta-tiempo carta-aviso" },
    nombre, dibujo("s-dentro", "sobre__fondo"),
    h("span.sobre__solapa", dibujo("s-solapa", "sobre__cara"), dibujo("s-forro", "sobre__cara.sobre__cara--forro"),
      h("span.sobre__sello", { "aria-hidden": "true" }, h("b", cuando.getFullYear()))),
    dibujo("s-bolsillo", "sobre__bolsillo"));
  const sobre = h("div.sobre", hoja, boton, h("span.sobre__sol", { "aria-hidden": "true" }));
  const tiempo = h("p.espera__tiempo", { id: "carta-tiempo" }), aviso = h("p.espera__aviso", { id: "carta-aviso", role: "status" });

  // Cada párrafo, separado por una línea en blanco. La carta no está en la página hasta que se abre
  const escribir = () => papel.append(...texto.split(/\n\s*\n/).map((p) =>
    h("p", p.split("\n").map((linea, i) => [i > 0 && h("br"), linea.trim()]))));
  if (!texto) {
    papel.append(document.createComment(" TODO: aquí va el texto de mi carta. Se escribe en data/datos.js, en «carta» "),
      h("p", "Aquí no hay nada escrito todavía. La carta se escribe en data/datos.js, en «carta»."));
  }

  const medir = () => hoja.style.setProperty("--largo", papel.offsetHeight + "px");     // cuánto tiene que crecer la hoja
  new ResizeObserver(medir).observe(papel);

  const cambiar = (nodo, t) => { if (nodo.textContent !== t) nodo.textContent = t; };
  let abierta = false, reloj = 0, insiste = 0;         // insiste: hasta cuándo se ve el «Todavía no»

  function refrescar() {
    clearTimeout(reloj);
    const falta = cuando - Date.now(), lista = falta <= 0;
    sobre.dataset.estado = abierta ? "abierto" : lista ? "listo" : "cerrado";
    boton.setAttribute("aria-expanded", abierta);
    boton.setAttribute("aria-disabled", !lista);
    cambiar(nombre, abierta ? "Cerrar la carta" : "Abrir la carta");
    if (lista) {
      const rotular = () => {
        cambiar(tiempo, abierta ? "" : "Ya se puede abrir");
        cambiar(aviso, abierta ? "Toca el sobre para cerrarla." : "Toca el sobre.");
      };
      if (abierta) reloj = setTimeout(rotular, 1000); else rotular();      // al abrir, espera a que salga la carta
      return;
    }
    const dias = diasEntre(new Date(), cuando), segundos = Math.ceil(falta / 1000);
    const reloj24 = () => [segundos / 3600, segundos / 60 % 60, segundos % 60].map((n) => String(Math.floor(n)).padStart(2, "0")).join(":");
    cambiar(tiempo, dias > 1 ? `${dias} días` : reloj24());            // el último día, con segundero
    cambiar(aviso, insiste > Date.now() ? `Todavía no. Se abre el ${dia}.` : `para abrirla, el ${dia}`);
    reloj = setTimeout(refrescar, dias > 1 ? (insiste > Date.now() ? 4100 : 60000) : falta % 1000 || 1000);
  }

  boton.addEventListener("click", () => {
    if (cuando > Date.now()) {                         // aún no toca: el sobre dice que no
      insiste = Date.now() + 4000;
      sobre.classList.remove("sobre--no");
      void sobre.offsetWidth;
      sobre.classList.add("sobre--no");
      refrescar();
      return;
    }
    abierta = !abierta;
    hoja.inert = !abierta;
    if (abierta && !papel.hasChildNodes()) escribir();
    medir();
    refrescar();
    if (abierta) papel.focus({ preventScroll: true });
    if (sobre.getBoundingClientRect().top < 100) sobre.scrollIntoView();      // que se vea el principio
  });
  document.addEventListener("visibilitychange", refrescar);
  refrescar();

  return ancho(
    titulo(s),
    aparece(h("div.sobre__sitio", sobre)),
    h("div.espera", tiempo, aviso, !texto && h("p.espera__falta", "Aún está vacía. La carta se escribe en data/datos.js, en «carta».")));
}


/* ========== 6. Visor de fotos ========================================= */

function abrirVisor(f) {
  const visor = $("#visor"), img = $(".visor__foto", visor);
  img.src = "img/" + f.archivo;
  img.alt = f.alt || "";
  $(".visor__pie", visor).textContent = f.pie || "";
  visor.showModal();
}

function montarVisor() {
  const visor = $("#visor");
  visor.addEventListener("click", (e) => { if (!e.target.closest(".visor__foto")) visor.close(); });
}


/* ========== 7. Lo que pasa al bajar =================================== */

function montarMovimiento() {
  const raiz = document.documentElement, cabecera = $("#cabecera"), lectura = $("#lectura");
  const etapas = $$(".etapa"), camino = $(".camino-heroe");

  // Barra de lectura, línea del tiempo que se dibuja y amanecer del camino
  let pedido = false;
  const mirar = () => {
    pedido = false;
    const alto = innerHeight, cabeza = alto * .68;
    const leido = scrollY / Math.max(1, raiz.scrollHeight - alto);
    const cajas = etapas.map((li) => li.getBoundingClientRect());
    const c = camino && camino.getBoundingClientRect();

    lectura.style.transform = `scaleX(${entre(leido, 0, 1)})`;
    cabecera.classList.toggle("cabecera--firme", scrollY > 24);
    etapas.forEach((li, i) => {
      li.style.setProperty("--p", entre((cabeza - cajas[i].top) / cajas[i].height, 0, 1).toFixed(4));
      li.classList.toggle("alcanzada", QUIETO.matches || cabeza > cajas[i].top + 44);
    });
    if (c) camino.style.setProperty("--alba", QUIETO.matches ? 1 : entre((alto - c.top) / (alto * .4 + c.height * .75), 0, 1).toFixed(3));
  };
  const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(mirar); } };
  addEventListener("scroll", pedir, { passive: true });
  new ResizeObserver(pedir).observe(document.body);
  mirar();

  // Enlace del menú de la sección en la que estoy
  const enlaces = $$(".menu__enlace");
  const espia = new IntersectionObserver((entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      enlaces.forEach((a) => a.dataset.id === e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    }
  }, { rootMargin: "-40% 0px -59% 0px" });
  $$("main > section").forEach((s) => espia.observe(s));

  // Aparecer, encender el letrero y contar
  alVerse($$(".aparece"), (nodo) => nodo.classList.add("visto"));
  alVerse($$(".letrero"), (nodo) => nodo.classList.add("encendido"), "0px 0px -30% 0px");
  alVerse($$("[data-cifra]"), contar, "0px 0px -15% 0px");

  // El borde de neón sigue al ratón
  document.addEventListener("pointermove", (e) => {
    const tarjeta = e.target.closest?.(".tarjeta");
    if (!tarjeta) return;
    const c = tarjeta.getBoundingClientRect();
    tarjeta.style.setProperty("--mx", e.clientX - c.left + "px");
    tarjeta.style.setProperty("--my", e.clientY - c.top + "px");
  }, { passive: true });
}

function contar(nodo) {
  if (QUIETO.matches) return;
  const fin = Number(nodo.dataset.cifra), decimales = (nodo.dataset.cifra.split(".")[1] || "").length;
  const inicio = performance.now(), dura = 1500;
  const paso = (ahora) => {
    const t = entre((ahora - inicio) / dura, 0, 1), suave = 1 - (1 - t) ** 4;
    nodo.textContent = (fin * suave).toLocaleString("es-ES", { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
    if (t < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}


/* ========== 8. Arranque =============================================== */

function arrancar() {
  // Si a datos.js le falta una coma o unas comillas, avisa en vez de dejar la página en blanco
  if (typeof DATOS === "undefined") {
    $("main").replaceChildren(h("div.aviso.ancho", h("h1.titulillo", "No puedo leer data/datos.js"), h("p", "Casi seguro que falta una coma o unas comillas en la última línea que cambiaste. Corrígela, guarda y recarga.")));
    return;
  }

  montarTema();
  montarMenu();
  montarPortada();

  for (const s of DATOS.secciones) {
    const montar = SECCIONES[s.id], seccion = document.getElementById(s.id);
    if (!montar || !seccion) continue;
    const destino = $(".seccion__cuerpo", seccion) || seccion;
    try {
      destino.append(...[montar(s)].flat());
      seccion.setAttribute("aria-labelledby", "t-" + s.id);
    } catch (error) {
      console.error(`Sección «${s.titulo}»:`, error);
      destino.append(ancho(titulo(s), h("p.aviso", "Esta parte no se ha podido montar. Revisa su bloque en data/datos.js.")));
    }
    for (const { seccion: donde, que } of DATOS.pendientes) {
      if (donde === s.id) seccion.prepend(document.createComment(` TODO: preguntar a Iván. ${que} `));
    }
  }

  $("#pie").append(h("p", DATOS.pie));
  montarVisor();
  montarMovimiento();
}

arrancar();
