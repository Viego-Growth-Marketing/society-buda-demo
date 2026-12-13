// Núcleo común: plantillas, iconos, formatos, navegación, hojas, avisos breves y pago.

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapar = (v) => String(v).replace(/[&<>"']/g, (c) => ESCAPES[c]);

export const crudo = (html) => ({ __html: String(html), toString() { return this.__html; } });

function valor(v) {
  if (v == null || v === false || v === true) return "";
  if (Array.isArray(v)) return v.map(valor).join("");
  if (typeof v === "object" && "__html" in v) return v.__html;
  return escapar(v);
}

/** Plantilla que escapa todo lo que no sea otra plantilla. */
export function h(partes, ...valores) {
  let out = partes[0];
  valores.forEach((v, i) => { out += valor(v) + partes[i + 1]; });
  return crudo(out);
}

/* Iconos de trazo, 24 × 24 */
const TRAZOS = {
  inicio: '<path d="M3.5 10.5 12 3.5l8.5 7"/><path d="M5.5 9v10.5a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V9"/>',
  calendario: '<rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M3.5 9.5h17M8 2.5v4M16 2.5v4"/>',
  campana: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
  persona: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.2-3.8 4.2-5.8 7.5-5.8s6.3 2 7.5 5.8"/>',
  euro: '<path d="M17.5 6.4a7 7 0 1 0 0 11.2"/><path d="M4 10.2h9M4 13.8h9"/>',
  megafono: '<path d="M3.5 10v4a1 1 0 0 0 1 1H7l8.5 5V4L7 9H4.5a1 1 0 0 0-1 1z"/><path d="M19 9a4.2 4.2 0 0 1 0 6"/>',
  cuadricula: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
  hoy: '<path d="M3.5 20.5h17M7 16.5v-5M12 16.5V6M17 16.5V9.5"/>',
  chispas: '<path d="M11 3.5l1.9 5 5 1.9-5 1.9-1.9 5-1.9-5-5-1.9 5-1.9z"/><path d="M18.5 14.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s6.5-5.8 6.5-11a6.5 6.5 0 0 0-13 0c0 5.2 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  derecha: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  izquierda: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  mas: '<path d="M12 5v14M5 12h14"/>',
  menos: '<path d="M5 12h14"/>',
  entrada: '<path d="M4 6h16a1 1 0 0 1 1 1v3a2 2 0 0 0 0 4v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-3a2 2 0 0 0 0-4V7a1 1 0 0 1 1-1z"/><path d="M15 6.5v11" stroke-dasharray="1.6 2.4"/>',
  tarjeta: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6 15h4"/>',
  compartir: '<path d="M12 3.5v11M7.5 8 12 3.5 16.5 8"/><path d="M5.5 12v7a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7"/>',
  descargar: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5"/><path d="M5 20h14"/>',
  usuarios: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M15.5 4.6a3.5 3.5 0 0 1 0 6.8M17.5 14.6c2 .8 3.3 2.6 3.8 5.4"/>',
  llama: '<path d="M12 21c-3.9 0-7-2.8-7-6.6 0-3.1 2-5.2 3.6-7 .4 2 1.4 3.2 2.6 3.7C11 8 12.4 5.3 14.5 3c.4 3.2 4.5 5.8 4.5 11.4 0 3.8-3.1 6.6-7 6.6z"/>',
  trofeo: '<path d="M7.5 4h9v5a4.5 4.5 0 0 1-9 0z"/><path d="M7.5 6H4.5a3 3 0 0 0 3.2 4M16.5 6h3a3 3 0 0 1-3.2 4M12 13.5v4M8 20.5h8"/>',
  cambiar: '<path d="M7 4 3.5 7.5 7 11M3.5 7.5h14M17 13l3.5 3.5L17 20M20.5 16.5h-14"/>',
  candado: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5v-3a4 4 0 0 1 8 0v3"/>',
  alerta: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17v.2"/>',
  banco: '<path d="M3 9.5 12 4l9 5.5M5.5 10.5v7M10 10.5v7M14 10.5v7M18.5 10.5v7M3 20.5h18"/>',
  efectivo: '<rect x="2.5" y="6" width="19" height="12" rx="2.2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/>',
  transferencia: '<path d="M4 8.5h15l-3.5-3.5M20 15.5H5l3.5 3.5"/>',
  ojo: '<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
  calendarioMas: '<rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M3.5 9.5h17M8 2.5v4M16 2.5v4M12 12.5v5M9.5 15h5"/>',
  sobre: '<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  movil: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.6"/><path d="M10.5 18.5h3"/>',
  luna: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
  persona_mas: '<circle cx="10" cy="8" r="3.8"/><path d="M3 20c1-3.6 3.8-5.6 7-5.6 1.4 0 2.7.4 3.8 1.1M18 13.5v6M15 16.5h6"/>',
  puerta: '<path d="M5 20.5V4.5a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16"/><path d="M3 20.5h18M14.5 12.5v.2"/>',
  estrella: '<path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/>',
};

export function icono(nombre, clase = "") {
  return crudo(
    `<svg class="${clase}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TRAZOS[nombre] || ""}</svg>`
  );
}

/* Formatos en español */
const EUR0 = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const EUR2 = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });
const NUM = new Intl.NumberFormat("es-ES");
export const euros = (n, decimales = false) => (decimales || n % 1 ? EUR2 : EUR0).format(n);
export const numero = (n) => NUM.format(n);
export const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const fecha = (d, opciones) => new Intl.DateTimeFormat("es-ES", opciones).format(d);
export const fechaLarga = (d) => capital(fecha(d, { weekday: "long", day: "numeric", month: "long" }));
export const diaYMes = (d) => fecha(d, { day: "numeric", month: "long" });
export const diaCorto = (d) => capital(fecha(d, { weekday: "short" }).replace(".", ""));

export function hoy() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export const sumarDias = (d, n) => {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
};

/** 1 = lunes … 7 = domingo */
export const diaSemana = (d) => ((d.getDay() + 6) % 7) + 1;
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const deIso = (s) => {
  const [a, m, d] = s.split("-").map(Number);
  return new Date(a, m - 1, d);
};
export const lunesDe = (d) => sumarDias(d, 1 - diaSemana(d));
export const minutos = (hhmm) => {
  const [hh, mm] = hhmm.split(":").map(Number);
  return hh * 60 + mm;
};
export const ahoraMin = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

/** «Hoy», «Mañana» o el día de la semana. */
export function cuando(d) {
  const dif = Math.round((d - hoy()) / 86400000);
  if (dif === 0) return "Hoy";
  if (dif === 1) return "Mañana";
  if (dif > 1 && dif < 7) return capital(fecha(d, { weekday: "long" }));
  return capital(fecha(d, { weekday: "long", day: "numeric", month: "long" }));
}

export function iniciales(nombre) {
  return nombre
    .split(/\s+/)
    .filter((p) => p && p[0] === p[0].toUpperCase())
    .slice(0, 2)
    .map((p) => p[0])
    .join("");
}

/** Números pseudoaleatorios estables a partir de un texto. */
export function semilla(texto) {
  let a = 2166136261;
  for (const c of texto) a = Math.imul(a ^ c.charCodeAt(0), 16777619);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Código QR de muestra (dibujo estable, no codifica datos). */
export function qr(texto) {
  const n = 29;
  const azar = semilla(texto);
  const celdas = [];
  const enFinder = (x, y) => [[0, 0], [n - 7, 0], [0, n - 7]].some(([fx, fy]) => x >= fx - 1 && x <= fx + 7 && y >= fy - 1 && y <= fy + 7);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!enFinder(x, y) && azar() > 0.52) celdas.push(`M${x} ${y}h1v1h-1z`);
  const finder = (fx, fy) => `M${fx} ${fy}h7v7h-7zM${fx + 1} ${fy + 1}v5h5v-5zM${fx + 2} ${fy + 2}h3v3h-3z`;
  const d = celdas.join("") + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7);
  return crudo(`<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="Código QR de la entrada"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#111" fill-rule="evenodd"/></svg>`);
}

export const esAndroid = /Android/i.test(navigator.userAgent) || new URLSearchParams(location.search).has("android");
export const esIOS = !esAndroid && (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
/** Apple Pay donde lo hay (iPhone y Mac); Google Pay en el resto. */
const conApplePay = !esAndroid && (esIOS || /Mac/.test(navigator.platform));
document.documentElement.classList.add(esAndroid ? "android" : "ios");

/* ---------- La app ---------- */

/**
 * config = {
 *   roles: { id: { nombre, descripcion, iniciales, tabs: [{ id, etiqueta, icono }] } },
 *   pantallas: { idRol: { idPantalla: (parametro, app) => h`…` } },
 *   acciones: { nombre: (valor, elemento, app) => void },
 *   estado: {},
 * }
 */
export function crearApp(config) {
  const raiz = document.getElementById("app");
  const contenedor = raiz.querySelector(".pantallas");
  const tabbar = raiz.querySelector(".tabbar");
  const reduceMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pila = [];
  let actual = null;
  let tabActiva = null;
  let hojaAbierta = null;
  let alPagar = null;

  const app = {
    estado: config.estado || {},
    get ruta() { return actual; },
    ir,
    atras,
    refrescar,
    hoja,
    cambiarHoja,
    cerrarHoja,
    toast,
    pagar,
    cambiarRol,
    raiz,
    roles: config.roles,
    negocio: config.negocio,
  };

  const rolPorDefecto = Object.keys(config.roles)[0];

  function leerRuta() {
    const [rol, pantalla, ...resto] = location.hash.replace(/^#\/?/, "").split("/");
    // Solo claves propias: «#/constructor/…» no debe encontrar nada heredado.
    const r = Object.hasOwn(config.roles, rol) ? rol : rolPorDefecto;
    const p = Object.hasOwn(config.pantallas[r], pantalla) ? pantalla : config.roles[r].tabs[0].id;
    return { rol: r, pantalla: p, param: rol === r && pantalla === p ? decodeURIComponent(resto.join("/")) : "", hash: "" };
  }

  const clave = (ruta) => `/${ruta.rol}/${ruta.pantalla}${ruta.param ? "/" + encodeURIComponent(ruta.param) : ""}`;
  const esTab = (ruta) => config.roles[ruta.rol].tabs.some((t) => t.id === ruta.pantalla);

  function ir(destino, { reemplazar = false } = {}) {
    const absoluto = destino.startsWith("/") ? destino : `/${actual.rol}/${destino}`;
    if ("#" + absoluto === location.hash) return;
    if (reemplazar) location.replace("#" + absoluto);
    else location.hash = absoluto;
  }

  function atras() {
    if (pila.length > 1) history.back();
    else ir(`/${actual.rol}/${tabActiva || config.roles[actual.rol].tabs[0].id}`, { reemplazar: true });
  }

  function cambiarRol(rol) {
    cerrarHoja();
    sessionStorage.setItem("rol", rol);
    ir(`/${rol}/${config.roles[rol].tabs[0].id}`, { reemplazar: true });
  }

  function pintar(ruta) {
    const render = config.pantallas[ruta.rol][ruta.pantalla];
    const seccion = document.createElement("section");
    seccion.className = "pantalla";
    seccion.innerHTML = String(render(ruta.param, app));
    centrar(seccion);
    return seccion;
  }

  function mostrar() {
    const ruta = leerRuta();
    const k = clave(ruta);
    if ("#" + k !== location.hash) {
      history.replaceState(null, "", "#" + k);
    }
    let modo;
    if (!actual) modo = "inicio";
    else if (actual.rol !== ruta.rol) modo = "rol";
    else if (pila.length > 1 && pila[pila.length - 2] === k) modo = "atras";
    else if (esTab(ruta)) modo = "tab";
    else modo = "adelante";

    if (modo === "atras") pila.pop();
    else if (modo === "adelante") pila.push(k);
    else pila.splice(0, pila.length, k);

    const previa = pila.length > 1 ? pila[pila.length - 2].split("/")[2] : null;
    etiquetaAtras = config.roles[ruta.rol].tabs.find((t) => t.id === previa)?.etiqueta || null;
    if (esTab(ruta)) tabActiva = ruta.pantalla;
    else if (modo === "rol" || modo === "inicio") tabActiva = config.roles[ruta.rol].tabs[0].id;
    actual = ruta;
    cerrarHoja();

    const anterior = contenedor.lastElementChild;
    const nueva = pintar(ruta);
    contenedor.append(nueva);
    pintarTabs();

    const animar = !reduceMovimiento && anterior;
    if (!anterior) return;
    if (!animar || modo === "tab" || modo === "rol" || modo === "inicio") {
      if (modo === "rol") nueva.classList.add("funde");
      anterior.remove();
      return;
    }
    if (modo === "adelante") {
      nueva.classList.add("entra");
      anterior.classList.add("se-aparta");
    } else {
      contenedor.insertBefore(nueva, anterior);
      nueva.classList.add("vuelve");
      anterior.classList.add("sale");
    }
    const limpiar = () => {
      anterior.remove();
      nueva.classList.remove("entra", "vuelve");
    };
    setTimeout(limpiar, 440);
  }

  function pintarTabs() {
    const tabs = config.roles[actual.rol].tabs;
    tabbar.innerHTML = String(h`${tabs.map(
      (t) => h`<button class="tab" type="button" data-ir="/${actual.rol}/${t.id}" data-tab ${crudo(t.id === tabActiva ? 'aria-current="page"' : "")}>${icono(t.icono)}<span>${t.etiqueta}</span></button>`
    )}`);
  }

  /** Vuelve a pintar la pantalla actual sin moverla de sitio. */
  function refrescar() {
    const sec = contenedor.lastElementChild;
    if (!sec) return;
    const y = sec.scrollTop;
    sec.innerHTML = String(config.pantallas[actual.rol][actual.pantalla](actual.param, app));
    sec.scrollTop = y;
    centrar(sec);
  }

  /* Hojas */
  function hoja(contenido, { clase = "" } = {}) {
    cerrarHoja(true);
    const velo = document.createElement("div");
    velo.className = "velo";
    const panel = document.createElement("div");
    panel.className = `hoja ${clase}`;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.innerHTML = `<button class="hoja-asa" type="button" aria-label="Cerrar" data-accion="cerrarHoja"></button><div class="hoja-cuerpo">${contenido}</div>`;
    raiz.append(velo, panel);
    velo.addEventListener("click", () => cerrarHoja());
    arrastrable(panel);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      velo.classList.add("visible");
      panel.classList.add("visible");
    }));
    hojaAbierta = { velo, panel };
    return panel;
  }

  function cambiarHoja(contenido) {
    if (hojaAbierta) hojaAbierta.panel.querySelector(".hoja-cuerpo").innerHTML = String(contenido);
  }

  function cerrarHoja(inmediato = false) {
    if (!hojaAbierta) return;
    const { velo, panel } = hojaAbierta;
    hojaAbierta = null;
    if (inmediato || reduceMovimiento) {
      velo.remove();
      panel.remove();
      return;
    }
    velo.classList.remove("visible");
    panel.classList.remove("visible");
    panel.style.transform = "";
    setTimeout(() => { velo.remove(); panel.remove(); }, 380);
  }

  function arrastrable(panel) {
    const asa = panel.querySelector(".hoja-asa");
    let inicioY = null;
    let dy = 0;
    asa.addEventListener("pointerdown", (e) => {
      inicioY = e.clientY;
      dy = 0;
      asa.setPointerCapture(e.pointerId);
      panel.classList.add("arrastrando");
    });
    asa.addEventListener("pointermove", (e) => {
      if (inicioY === null) return;
      dy = Math.max(0, e.clientY - inicioY);
      panel.style.transform = `translateY(${dy}px)`;
    });
    const soltar = () => {
      if (inicioY === null) return;
      inicioY = null;
      panel.classList.remove("arrastrando");
      if (dy > 90) cerrarHoja();
      else panel.style.transform = "";
    };
    asa.addEventListener("pointerup", soltar);
    asa.addEventListener("pointercancel", soltar);
  }

  /* Aviso breve */
  let temporizadorToast;
  function toast(texto) {
    raiz.querySelector(".toast")?.remove();
    clearTimeout(temporizadorToast);
    const t = document.createElement("div");
    t.className = "toast";
    t.setAttribute("role", "status");
    t.innerHTML = String(h`${icono("check")}<span>${texto}</span>`);
    raiz.append(t);
    temporizadorToast = setTimeout(() => {
      t.classList.add("se-va");
      setTimeout(() => t.remove(), 260);
    }, 3200);
  }

  /* Pago dentro de la app */
  const metodoNativo = conApplePay ? "apple" : "google";
  function contenidoPago(p, metodo) {
    const nativo = metodo === metodoNativo;
    const etiquetaNativo = conApplePay ? h`<span class="apple">\uF8FF</span>Pay` : h`Google Pay`;
    return h`<div class="pago">
      <p class="pago-concepto">${p.concepto}</p>
      <p class="pago-importe">${euros(p.importe, true)}</p>
      <div class="lista" role="radiogroup" aria-label="Forma de pago">
        <button class="fila" type="button" role="radio" aria-checked="${String(nativo)}" data-accion="metodoPago" data-valor="${metodoNativo}">
          <span class="fila-icono">${icono("movil")}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">${conApplePay ? "Apple Pay" : "Google Pay"}</span></span>
          <span class="radio"></span>
        </button>
        <button class="fila" type="button" role="radio" aria-checked="${String(!nativo)}" data-accion="metodoPago" data-valor="tarjeta">
          <span class="fila-icono">${icono("tarjeta")}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">Tarjeta guardada</span><span class="fila-sub">Visa acabada en 4242</span></span>
          <span class="radio"></span>
        </button>
      </div>
      ${nativo
        ? h`<button class="boton ancho pagar-nativo" type="button" data-accion="confirmarPago">${etiquetaNativo}</button>`
        : h`<button class="boton ancho primario" type="button" data-accion="confirmarPago">Pagar ${euros(p.importe, true)}</button>`}
      <p class="nota">${icono("candado")}Pago seguro sin salir de la app</p>
    </div>`;
  }

  let pagoActual = null;
  let metodoActual = metodoNativo;
  const NOMBRE_METODO = { apple: "Apple Pay", google: "Google Pay", tarjeta: "Visa ···· 4242" };
  function pagar(p) {
    pagoActual = p;
    metodoActual = metodoNativo;
    alPagar = p.alPagar;
    hoja(contenidoPago(p, metodoNativo));
  }

  /* Acciones comunes */
  const acciones = {
    cerrarHoja: () => cerrarHoja(),
    atras: () => atras(),
    metodoPago: (metodo) => {
      metodoActual = metodo;
      cambiarHoja(contenidoPago(pagoActual, metodo));
    },
    confirmarPago: () => {
      cambiarHoja(h`<div class="procesando"><div class="giro"></div><p class="texto-2">Pagando…</p></div>`);
      setTimeout(() => {
        cambiarHoja(h`<div class="procesando"><div class="hecho-circulo">${icono("check")}</div><p><strong>Pagado</strong></p></div>`);
        setTimeout(() => {
          cerrarHoja();
          const fn = alPagar;
          alPagar = null;
          fn?.(NOMBRE_METODO[metodoActual]);
        }, 900);
      }, 1300);
    },
    cambiarPerfil: () => {
      const roles = Object.entries(config.roles);
      hoja(h`<h2>Cambiar de perfil</h2>
        <p class="nota">Una misma persona puede tener varios perfiles. Cada uno ve lo suyo.</p>
        <div class="lista mt-16">${roles.map(([id, r]) => h`
          <button class="fila" type="button" data-accion="elegirRol" data-valor="${id}">
            ${avatarRol(r, "span")}
            <span class="fila-cuerpo"><span class="fila-titulo">${r.nombre}</span><span class="fila-sub">${r.descripcion}</span></span>
            ${id === actual.rol ? h`<span class="fila-fin" style="color:var(--ok)">${icono("check")}</span>` : ""}
          </button>`)}</div>`);
    },
    elegirRol: (rol) => cambiarRol(rol),
  };

  raiz.addEventListener("click", (e) => {
    const destino = e.target.closest("[data-ir]");
    if (destino) {
      e.preventDefault();
      const esPestana = destino.hasAttribute("data-tab");
      ir(destino.dataset.ir, { reemplazar: esPestana });
      if (esPestana && destino.dataset.ir === clave(actual)) contenedor.lastElementChild?.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const accion = e.target.closest("[data-accion]");
    if (accion) {
      const nombre = accion.dataset.accion;
      const fn = (config.acciones && Object.hasOwn(config.acciones, nombre) ? config.acciones[nombre] : null) || (Object.hasOwn(acciones, nombre) ? acciones[nombre] : null);
      fn?.(accion.dataset.valor, accion, app, e);
    }
  });

  addEventListener("hashchange", mostrar);

  if (!location.hash) {
    const guardado = sessionStorage.getItem("rol");
    if (guardado && Object.hasOwn(config.roles, guardado)) history.replaceState(null, "", `#/${guardado}/${config.roles[guardado].tabs[0].id}`);
  }
  mostrar();
  addEventListener("hashchange", () => sessionStorage.setItem("rol", actual.rol));
  return app;
}

/** Centra en su carrusel lo marcado con data-centrar (por ejemplo, el día elegido). */
function centrar(seccion) {
  requestAnimationFrame(() => {
    for (const el of seccion.querySelectorAll("[data-centrar]")) {
      const c = el.parentElement;
      c.scrollLeft = el.offsetLeft - c.clientWidth / 2 + el.clientWidth / 2;
    }
  });
}

/* Piezas de interfaz reutilizables */

/** Avatar de un perfil: sus iniciales o la marca del negocio. */
export const avatarRol = (r, etiqueta = "button") =>
  etiqueta === "button"
    ? h`<button class="avatar ${r.marca ? "marca-avatar" : ""}" type="button" data-accion="cambiarPerfil" aria-label="Cambiar de perfil">${r.marca ? h`<span class="marca"></span>` : r.iniciales}</button>`
    : h`<span class="avatar ${r.marca ? "marca-avatar" : ""}">${r.marca ? h`<span class="marca"></span>` : r.iniciales}</span>`;

export const barraRaiz = (app, { campana = false, puntoCampana = false } = {}) => h`<header class="barra">
    <span class="marca" role="img" aria-label="${document.title}"></span>
    <div class="barra-acciones">
      ${campana ? h`<button class="boton-icono" type="button" data-ir="avisos" aria-label="Avisos">${icono("campana")}${puntoCampana ? h`<span class="punto"></span>` : ""}</button>` : ""}
      ${avatarRol(app.roles[app.ruta.rol])}
    </div>
  </header>`;

/** Nombre de la pestaña de la que se viene, para el botón de volver (como en iOS). */
let etiquetaAtras = null;
export const barraDetalle = (titulo = "Atrás") =>
  h`<header class="barra"><button class="volver" type="button" data-accion="atras">${icono("izquierda")}<span>${etiquetaAtras || titulo}</span></button></header>`;

export const progreso = (valor, total, clase = "") =>
  h`<div class="progreso ${clase}" role="meter" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${valor}"><span style="width:${Math.min(100, (valor / total) * 100).toFixed(1)}%"></span></div>`;

export const interruptor = (nombre, activo, accion, etiqueta) =>
  h`<label class="interruptor"><input type="checkbox" ${crudo(activo ? "checked" : "")} data-accion="${accion}" data-valor="${nombre}" aria-label="${etiqueta}"><span></span></label>`;

/** Descarga un .ics para añadir la cita al calendario del móvil. */
export function anadirCalendario({ titulo, inicio, minutosDuracion, lugar }) {
  const f = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const fin = new Date(inicio.getTime() + minutosDuracion * 60000);
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Prototipo//ES", "BEGIN:VEVENT",
    `UID:${Date.now()}@prototipo`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(inicio)}`, `DTEND:${f(fin)}`,
    `SUMMARY:${titulo}`, `LOCATION:${lugar}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "cita.ics" });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
