// Sóciety Dance Studio: familias, profes y dirección. Datos y precios de ejemplo.
import {
  h, icono, euros, fecha, fechaLarga, diaYMes, diaCorto, hoy, sumarDias, diaSemana, iso, deIso,
  lunesDe, minutos, ahoraMin, cuando, iniciales, semilla, qr, crearApp, barraRaiz, barraDetalle, progreso,
} from "../core/ui.js";
import {
  pantallaAvisos, pantallaAviso, listaPagos, pantallaPagos, pantallaJustificante, pantallaPreferencias,
  pantallaCobros, pantallaAvisosAdmin, pantallaAvisoAdmin, pantallaClaseAdmin, accionesComunes, resumenCobros,
} from "../core/comun.js";

/* ---------- Datos ---------- */

const MUESTRA = new Date(2026, 11, 21);
const ENSAYO = new Date(2026, 11, 19);
const NAVIDAD = [new Date(2026, 11, 22), new Date(2027, 0, 6)];
const PRECIO_ENTRADA = 8;
const AFORO = 420;
const VENDIDAS = 312;

const CLASES = [
  { id: "baby", nombre: "Baby Dance", corto: "Baby", dias: [1, 3], hora: "17:00", dur: 45, profe: "Claudia", sala: "Sala 2", plazas: 12, apuntados: 10, espera: 0, grupo: "baby" },
  { id: "hhk", nombre: "Hip Hop Kids", corto: "HH Kids", dias: [1, 3], hora: "17:30", dur: 60, profe: "Dani", sala: "Sala 1", plazas: 16, apuntados: 16, espera: 2, grupo: "hhk" },
  { id: "hhk2", nombre: "Hip Hop Kids", corto: "HH Kids", dias: [2, 4], hora: "17:30", dur: 60, profe: "Dani", sala: "Sala 2", plazas: 16, apuntados: 13, espera: 0, grupo: "hhk" },
  { id: "teens", nombre: "Urban Teens", corto: "Teens", dias: [2, 4], hora: "18:30", dur: 75, profe: "Paula", sala: "Sala 1", plazas: 18, apuntados: 17, espera: 0, grupo: "teens" },
  { id: "teens2", nombre: "Urban Teens", corto: "Teens", dias: [1, 3], hora: "18:45", dur: 75, profe: "Paula", sala: "Sala 2", plazas: 18, apuntados: 15, espera: 0, grupo: "teens" },
  { id: "contemp", nombre: "Contemporáneo", corto: "Contemp.", dias: [5], hora: "18:00", dur: 75, profe: "Claudia", sala: "Sala 2", plazas: 14, apuntados: 14, espera: 1, grupo: "contemp" },
  { id: "commercial", nombre: "Commercial", corto: "Comm.", dias: [1, 3], hora: "20:00", dur: 75, profe: "Nerea", sala: "Sala 1", plazas: 20, apuntados: 18, espera: 0, grupo: "adultos" },
  { id: "heels", nombre: "Heels", corto: "Heels", dias: [2, 4], hora: "20:00", dur: 75, profe: "Nerea", sala: "Sala 2", plazas: 14, apuntados: 14, espera: 3, grupo: "adultos" },
  { id: "hhad", nombre: "Hip Hop Adultos", corto: "HH Ad.", dias: [5], hora: "19:30", dur: 75, profe: "Dani", sala: "Sala 1", plazas: 20, apuntados: 12, espera: 0, grupo: "adultos" },
];

const HIJAS = [
  { id: "vega", nombre: "Vega", completo: "Vega Martín", clases: ["hhk"], cuota: 45, resumen: "Hip Hop Kids · lunes y miércoles", asistencia: [22, 24] },
  { id: "lola", nombre: "Lola", completo: "Lola Martín", clases: ["teens", "contemp"], cuota: 55, resumen: "Urban Teens y Contemporáneo · 3\u00a0días", asistencia: [35, 40] },
];
const CUOTA = (HIJAS[0].cuota + HIJAS[1].cuota) * 0.9;
const PROFE = "Dani";

const NOMBRES = ["Lucía", "Martina", "Hugo", "Leo", "Sara", "Daniela", "Mateo", "Valeria", "Alba", "Noa", "Julia", "Marco", "Irene", "Carla", "Emma", "Olivia", "Álex", "Nora", "Aitana", "Elena", "Gael", "Vera", "Iker", "Lara", "Adriana", "Mía", "Ainhoa", "Pablo", "Claudia", "Diego"];
const APELLIDOS = ["García", "López", "Sánchez", "Pérez", "Gómez", "Díaz", "Moreno", "Muñoz", "Romero", "Alonso", "Navarro", "Torres", "Ruiz", "Gil", "Serrano", "Molina", "Castro", "Ortega", "Delgado", "Rubio"];

const AVISOS = [
  { id: "ensayo", titulo: "Ensayo general el sábado", resumen: "Sábado 19, de 11:00 a 13:00. Todos los grupos.", cuando: "Hace 2 h", importante: true,
    texto: ["El sábado 19 de diciembre hacemos el ensayo general de la muestra, de 11:00 a 13:00 en la academia.", "Venid con el vestuario puesto y el pelo recogido. Las familias podéis esperar en la entrada."] },
  { id: "fotos", titulo: "Fotos y vídeo de la muestra", resumen: "Necesitamos tu permiso para cada alumna.", cuando: "Ayer", autorizacion: { personas: ["Vega Martín", "Lola Martín"] },
    texto: ["En la muestra haremos fotos y grabaremos vídeo para las familias y para nuestras redes.", "Dinos si autorizas que salga cada una. Si no, la colocamos donde no se la vea."] },
  { id: "vestuario", titulo: "Vestuario de la muestra", resumen: "Hip Hop Kids: camiseta blanca y vaqueros.", cuando: "Hace 3 días",
    texto: ["Hip Hop Kids: camiseta blanca, vaqueros y zapatillas blancas.", "Urban Teens: todo negro. Contemporáneo: el maillot y la falda que os damos en clase."] },
  { id: "navidad", titulo: "Vacaciones de Navidad", resumen: "Sin clases del 22 de diciembre al 6 de enero.", cuando: "Hace 1 semana",
    texto: ["Después de la muestra paramos por Navidad. No hay clases del 22 de diciembre al 6 de enero.", "Volvemos el jueves 7 de enero con el horario de siempre."] },
];

/* ---------- Calendario ---------- */

const enNavidad = (d) => d >= NAVIDAD[0] && d <= NAVIDAD[1];
const mismoDia = (a, b) => iso(a) === iso(b);
const horaFin = (s) => {
  const m = minutos(s.hora) + s.dur;
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};
const NOMBRE_DIAS = { 1: "lunes", 2: "martes", 3: "miércoles", 4: "jueves", 5: "viernes" };
const textoDias = (dias) => dias.map((d) => NOMBRE_DIAS[d]).join(" y ");

function sesionesDelDia(d) {
  if (enNavidad(d)) return [];
  if (mismoDia(d, MUESTRA)) return [{ especial: "muestra", id: "muestra", nombre: "Muestra de invierno", corto: "Muestra", hora: null, sala: "Teatro Victoria", profe: "", clave: `muestra~${iso(d)}`, fecha: d }];
  const lista = CLASES.filter((c) => c.dias.includes(diaSemana(d))).map((c) => ({ ...c, clave: `${c.id}~${iso(d)}`, fecha: d }));
  if (mismoDia(d, ENSAYO)) lista.push({ especial: "ensayo", id: "ensayo", nombre: "Ensayo general", corto: "Ensayo", hora: "11:00", dur: 120, sala: "Sala 1", profe: "todo el equipo", clave: `ensayo~${iso(d)}`, fecha: d });
  return lista.sort((a, b) => minutos(a.hora) - minutos(b.hora));
}

function sesionPorClave(clave) {
  const [id, f] = clave.split("~");
  if (!f) return null;
  return sesionesDelDia(deIso(f)).find((s) => s.id === id) || null;
}

const yaTerminada = (s) => s.fecha < hoy() || (mismoDia(s.fecha, hoy()) && s.hora && minutos(s.hora) + s.dur < ahoraMin());

function sesionesFamilia(app, d, filtro = "todas") {
  const hijas = HIJAS.filter((x) => filtro === "todas" || x.id === filtro);
  const out = [];
  for (const s of sesionesDelDia(d)) {
    if (s.especial) out.push({ ...s, hijas });
    else for (const hija of hijas) if (hija.clases.includes(s.id)) out.push({ ...s, hija });
  }
  for (const [falta, alt] of app.estado.recuperaciones) {
    const hija = hijas.find((x) => x.id === falta.split("|")[1]);
    const s = sesionPorClave(alt);
    if (hija && s && mismoDia(s.fecha, d)) out.push({ ...s, hija, recuperacion: true });
  }
  return out.sort((a, b) => minutos(a.hora || "23:59") - minutos(b.hora || "23:59"));
}

function proximas(app, n) {
  const out = [];
  for (let i = 0; i < 40 && out.length < n; i++) {
    for (const s of sesionesFamilia(app, sumarDias(hoy(), i))) {
      if (s.especial !== "muestra" && !yaTerminada(s)) out.push(s);
    }
  }
  return out.slice(0, n);
}

function alumnosDe(app, s) {
  const azar = semilla(s.id);
  const fijos = HIJAS.filter((x) => x.clases.includes(s.id)).map((x) => ({ id: x.id, nombre: x.completo }));
  const usados = new Set(fijos.map((x) => x.nombre));
  const otros = [];
  while (otros.length + fijos.length < s.apuntados) {
    const nombre = `${NOMBRES[Math.floor(azar() * NOMBRES.length)]} ${APELLIDOS[Math.floor(azar() * APELLIDOS.length)]}`;
    if (!usados.has(nombre)) {
      usados.add(nombre);
      otros.push({ id: `a${otros.length}`, nombre });
    }
  }
  const avisoSemilla = semilla(s.clave);
  const ausente = avisoSemilla() < 0.45 ? otros[Math.floor(avisoSemilla() * otros.length)]?.id : null;
  return [...fijos, ...otros]
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"))
    .map((a) => ({ ...a, avisa: a.id === ausente || app.estado.ausencias.has(`${s.clave}|${a.id}`) }));
}

const libres = (s) => s.plazas - s.apuntados;

function alternativas(s) {
  const out = [];
  for (let i = 0; i <= 10; i++) {
    for (const x of sesionesDelDia(sumarDias(hoy(), i))) {
      if (x.grupo === s.grupo && x.clave !== s.clave && !x.especial && libres(x) > 0 && !yaTerminada(x)) out.push(x);
    }
  }
  return out.slice(0, 3);
}

/* ---------- Piezas ---------- */

const quien = (s) => (s.hija ? s.hija.nombre : s.hijas.map((x) => x.nombre).join(" y "));

function filaSesion(app, s, { conDia = false } = {}) {
  const destino = s.especial === "muestra" ? "muestra" : s.especial === "ensayo" ? "aviso/ensayo" : `clase/${s.clave}~${s.hija.id}`;
  const noVa = s.hija && app.estado.ausencias.has(`${s.clave}|${s.hija.id}`);
  const sub = conDia ? `${cuando(s.fecha)} · ${quien(s)}` : `${quien(s)} · ${s.sala}${s.profe ? ` · ${s.profe}` : ""}`;
  return h`<button class="fila clase-fila" type="button" data-ir="${destino}">
    ${s.hora ? h`<span class="clase-hora cifra">${s.hora}</span>` : h`<span class="clase-hora">${icono("entrada")}</span>`}
    <span class="fila-cuerpo"><span class="fila-titulo">${s.nombre}</span><span class="fila-sub">${sub}</span></span>
    <span class="fila-fin">${noVa ? h`<span class="estado aviso">No va</span>` : s.recuperacion ? h`<span class="estado ok">Recupera</span>` : icono("derecha")}</span>
  </button>`;
}

function tiraDias(diaElegido, dias, tieneAlgo, accion = "dia") {
  return h`<div class="dias">${dias.map((d) => {
    const elegido = iso(d) === diaElegido;
    return h`<button class="dia" type="button" aria-pressed="${String(elegido)}" ${elegido ? h`data-centrar` : ""} data-accion="${accion}" data-valor="${iso(d)}" aria-label="${fechaLarga(d)}">
      <small>${diaCorto(d)}</small><strong>${d.getDate()}</strong><i class="${tieneAlgo(d) ? "si" : ""}"></i></button>`;
  })}</div>`;
}

const fila = (ic, etiqueta, valor) => h`<div class="fila"><span class="fila-icono">${icono(ic)}</span><span class="fila-cuerpo"><span class="fila-sub">${etiqueta}</span><span class="fila-titulo">${valor}</span></span></div>`;

function cartelPequeno(app) {
  const dias = Math.round((MUESTRA - hoy()) / 86400000);
  if (dias < 0) return "";
  const falta = dias === 0 ? "Es hoy" : dias === 1 ? "Mañana" : `Faltan ${dias} días`;
  return h`<button class="cartel" type="button" data-ir="muestra">
    <span class="cartel-titulo">MUESTRA</span>
    <span class="cartel-sub">Coreográfica de invierno</span>
    <span class="cartel-pie"><span>Lunes 21 · Teatro Victoria</span><span class="estado sin-punto">${app.estado.entradas ? `${app.estado.entradas} entradas` : falta}</span></span>
  </button>`;
}

/* ---------- Familia ---------- */

function inicioFamilia(_p, app) {
  const [primera, ...resto] = proximas(app, 4);
  const avisosNuevos = AVISOS.filter((a) => !app.estado.leidos.has(a.id));
  return h`<div class="foco" aria-hidden="true"></div>
    ${barraRaiz(app)}
    <h1 class="titulo-grande saludo">Hola, Laura</h1>
    <p class="subtitulo">${fechaLarga(hoy())}</p>
    ${primera ? tarjetaProxima(app, primera) : h`<div class="seccion tarjeta">Sin clases hasta después de Navidad. Volvemos el 7 de enero.</div>`}
    ${resto.length ? h`<div class="seccion despues"><div class="lista">${resto.map((s) => filaSesion(app, s, { conDia: true }))}</div></div>` : ""}
    <div class="seccion">${cartelPequeno(app)}</div>
    <div class="seccion">
      <div class="seccion-cabeza"><h2 class="seccion-titulo">Cuota</h2><button class="enlace" type="button" data-ir="pagos">Ver pagos</button></div>
      <div class="lista">
        ${app.estado.eneroPagado
          ? h`<button class="fila" type="button" data-ir="justificante/p-ene"><span class="fila-icono ok">${icono("check")}</span><span class="fila-cuerpo"><span class="fila-titulo">Enero · ${euros(CUOTA)}</span><span class="fila-sub">Pagada por adelantado</span></span>${icono("derecha")}</button>`
          : h`<div class="fila"><span class="fila-icono">${icono("calendario")}</span><span class="fila-cuerpo"><span class="fila-titulo">Enero · ${euros(CUOTA)}</span><span class="fila-sub">Se cobra el 1 de enero por domiciliación</span></span></div>`}
        <button class="fila" type="button" data-ir="justificante/p-dic"><span class="fila-icono ok">${icono("check")}</span><span class="fila-cuerpo"><span class="fila-titulo">Diciembre · pagada</span><span class="fila-sub">Ver justificante</span></span>${icono("derecha")}</button>
      </div>
    </div>
    ${avisosNuevos.length ? h`<div class="seccion">
      <div class="seccion-cabeza"><h2 class="seccion-titulo">Avisos nuevos</h2><button class="enlace" type="button" data-ir="/familia/avisos">Ver todos</button></div>
      <div class="lista">${avisosNuevos.map((a) => h`<button class="fila aviso-fila" type="button" data-ir="aviso/${a.id}"><span class="punto-nuevo si"></span><span class="fila-cuerpo"><span class="fila-titulo">${a.titulo}</span><span class="fila-sub una-linea">${a.resumen}</span></span><span class="fila-fin pequeno">${a.cuando}</span></button>`)}</div>
    </div>` : ""}`;
}

function tarjetaProxima(app, s) {
  const enCurso = mismoDia(s.fecha, hoy()) && s.hora && minutos(s.hora) <= ahoraMin();
  const clave = s.hija ? `${s.clave}|${s.hija.id}` : "";
  const noVa = s.hija && app.estado.ausencias.has(clave);
  const destino = s.especial === "ensayo" ? "aviso/ensayo" : `clase/${s.clave}~${s.hija.id}`;
  return h`<div class="seccion">
    <button class="tarjeta proxima" type="button" data-ir="${destino}">
      <span class="proxima-cuando">${enCurso ? "Ahora" : cuando(s.fecha)}</span>
      <span class="proxima-linea"><span class="proxima-hora cifra">${s.hora}</span><span class="proxima-nombre">${s.nombre}</span></span>
      <span class="proxima-quien">${quien(s)} · ${s.sala} · con ${s.profe}</span>
      ${noVa ? h`<span class="estado aviso">No va · avisado</span>` : ""}
    </button>
    ${s.hija && !enCurso ? h`<div class="botones mt-12">
      ${noVa
        ? h`<button class="boton" type="button" data-accion="deshacerNoVa" data-valor="${clave}">Sí va</button>`
        : h`<button class="boton" type="button" data-accion="noVa" data-valor="${clave}">No puede ir</button>`}
      <button class="boton" type="button" data-ir="/familia/horario">Horario</button>
    </div>` : ""}
  </div>`;
}

function horarioFamilia(_p, app) {
  const e = app.estado.horario;
  const base = diaSemana(hoy()) === 7 ? sumarDias(hoy(), 1) : hoy();
  const dias = Array.from({ length: 14 }, (_, i) => sumarDias(lunesDe(base), i));
  const elegido = deIso(e.dia);
  const sesiones = sesionesFamilia(app, elegido, e.hija);
  const seg = (id, texto) => h`<button type="button" aria-pressed="${String(e.hija === id)}" data-accion="hija" data-valor="${id}">${texto}</button>`;
  return h`${barraRaiz(app)}
    <h1 class="titulo-grande">Horario</h1>
    <div class="seccion" style="margin-top:16px"><div class="segmentado">${seg("todas", "Las dos")}${seg("vega", "Vega")}${seg("lola", "Lola")}</div></div>
    <div class="seccion" style="margin-top:14px">${tiraDias(e.dia, dias, (d) => sesionesFamilia(app, d, e.hija).length > 0)}</div>
    <div class="seccion">
      <h2 class="seccion-titulo">${fechaLarga(elegido)}</h2>
      ${sesiones.length
        ? h`<div class="lista mt-12">${sesiones.map((s) => filaSesion(app, s))}</div>`
        : h`<p class="vacio">${enNavidad(elegido) ? "Vacaciones de Navidad. Volvemos el 7 de enero." : "Este día no hay clase."}</p>`}
    </div>`;
}

function claseFamilia(param, app) {
  const [id, f, hijaId] = param.split("~");
  const s = sesionPorClave(`${id}~${f}`);
  const hija = HIJAS.find((x) => x.id === hijaId);
  if (!s || !hija) return horarioFamilia("", app);
  const clave = `${s.clave}|${hija.id}`;
  const noVa = app.estado.ausencias.has(clave);
  const recupera = app.estado.recuperaciones.get(clave);
  const [vino, total] = hija.asistencia;
  const pasada = yaTerminada(s);
  return h`${barraDetalle("Atrás")}
    <h1 class="titulo-grande">${s.nombre}</h1>
    <p class="subtitulo">${fechaLarga(s.fecha)} · ${s.hora} a ${horaFin(s)}</p>
    ${noVa ? h`<div class="seccion"><span class="estado aviso">${hija.nombre} no va · avisado a ${s.profe}</span></div>` : ""}
    <div class="seccion lista">
      ${fila("persona", "Alumna", hija.completo)}
      ${fila("usuarios", "Profe", s.profe)}
      ${fila("pin", "Sala", s.sala)}
      ${fila("cuadricula", "Plazas ocupadas", `${s.apuntados - (noVa ? 1 : 0)} de ${s.plazas}`)}
    </div>
    <div class="seccion tarjeta">
      <div class="fila-flex"><span class="texto-2">Asistencia de ${hija.nombre} este trimestre</span><span class="cifra" style="font-size:28px">${Math.round((vino / total) * 100)} %</span></div>
      <div class="mt-12">${progreso(vino, total)}</div>
      <p class="nota mt-8">Ha venido a ${vino} de ${total} clases.</p>
    </div>
    ${pasada ? "" : noVa ? h`
      <div class="seccion">
        <div class="seccion-cabeza"><h2 class="seccion-titulo">Recuperar esta clase</h2></div>
        ${alternativas(s).length ? h`<div class="lista">${alternativas(s).map((x) => h`<div class="fila">
          <span class="clase-hora cifra">${x.hora}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">${cuando(x.fecha)}</span><span class="fila-sub">${x.sala} · ${libres(x)} plazas libres</span></span>
          ${recupera === x.clave
            ? h`<span class="estado ok">Reservada</span>`
            : h`<button class="boton pequeno" type="button" data-accion="recuperar" data-valor="${clave}|${x.clave}">Reservar</button>`}
        </div>`)}</div>` : h`<p class="nota">Esta semana no hay otra clase de este grupo con sitio.</p>`}
        <button class="boton ancho mt-16" type="button" data-accion="deshacerNoVa" data-valor="${clave}">Al final sí va</button>
      </div>` : h`
      <div class="seccion"><button class="boton ancho" type="button" data-accion="noVa" data-valor="${clave}">No puede ir</button>
      <p class="nota mt-8">Avisamos a ${s.profe} y la plaza queda libre para quien espera.</p></div>`}`;
}

function muestra(_p, app) {
  const n = app.estado.cantidad;
  const quedan = AFORO - VENDIDAS - app.estado.entradas;
  return h`<button class="volver flotante" type="button" data-accion="atras" aria-label="Atrás">${icono("izquierda")}</button>
    <div class="cartel grande">
      <span class="cartel-titulo">MUESTRA</span>
      <span class="cartel-sub">Coreográfica de invierno</span>
      <div class="cartel-fecha"><span class="cifra">21 DIC.</span><span>Teatro Victoria</span></div>
    </div>
    <div class="seccion">
      <p style="font-size:17px">${fechaLarga(MUESTRA)}, Teatro Victoria de Talavera de la Reina. Muestra benéfica.</p>
    </div>
    <div class="seccion">
      <h2 class="seccion-titulo">Bailan</h2>
      <div class="lista mt-12">${HIJAS.map((x) => h`<div class="fila"><span class="avatar">${iniciales(x.completo)}</span><span class="fila-cuerpo"><span class="fila-titulo">${x.nombre}</span><span class="fila-sub">${x.resumen.split(" · ")[0]}</span></span></div>`)}</div>
    </div>
    ${app.estado.entradas ? h`<div class="seccion"><button class="boton ancho primario" type="button" data-ir="entradas">${icono("entrada")}Ver mis ${app.estado.entradas} entradas</button></div>` : ""}
    <div class="seccion tarjeta">
      <div class="fila-flex">
        <div><p class="fila-titulo">Entrada</p><p class="texto-2">${euros(PRECIO_ENTRADA)} · quedan ${quedan}</p></div>
        <div class="contador">
          <button class="boton-icono" type="button" data-accion="cantidad" data-valor="-1" aria-label="Una menos" ${n <= 1 ? h`disabled` : ""}>${icono("menos")}</button>
          <output class="cifra" aria-live="polite">${n}</output>
          <button class="boton-icono" type="button" data-accion="cantidad" data-valor="1" aria-label="Una más">${icono("mas")}</button>
        </div>
      </div>
      <button class="boton ancho primario mt-16" type="button" data-accion="comprarEntradas">Comprar ${n} ${n === 1 ? "entrada" : "entradas"} · ${euros(n * PRECIO_ENTRADA)}</button>
    </div>`;
}

function entradas(_p, app) {
  const n = app.estado.entradas;
  return h`${barraDetalle("Muestra")}
    <h1 class="titulo-grande">Tus entradas</h1>
    <p class="subtitulo">Enséñalas en la puerta. Se ven aunque no tengas conexión.</p>
    <div class="entradas mt-24">${Array.from({ length: n }, (_, i) => h`
      <div class="entrada">
        <div class="entrada-cabeza"><strong>MUESTRA</strong><span>21 de diciembre · Teatro Victoria</span></div>
        <div class="entrada-qr">${qr(`SDS-2112-${i}`)}</div>
        <div class="entrada-pie"><span>Entrada ${i + 1} de ${n}</span><strong>SDS-2112-${String(i + 1).padStart(2, "0")}</strong></div>
      </div>`)}</div>`;
}

function perfilFamilia(_p, app) {
  return h`${barraRaiz(app)}
    <div class="perfil-cabeza"><h1 class="titulo-grande">Laura Martín</h1><p class="subtitulo">Familia Martín</p></div>
    <div class="seccion">
      <h2 class="seccion-titulo">Tu familia</h2>
      <div class="lista mt-12">
        ${HIJAS.map((x) => h`<div class="fila"><span class="avatar">${iniciales(x.completo)}</span><span class="fila-cuerpo"><span class="fila-titulo">${x.nombre}</span><span class="fila-sub">${x.resumen}</span></span><span class="fila-fin">${euros(x.cuota)}</span></div>`)}
        <div class="fila"><span class="fila-cuerpo"><span class="fila-titulo">Descuento de hermanas</span><span class="fila-sub">10 % en la cuota de las dos</span></span><span class="fila-fin">−${euros(HIJAS[0].cuota + HIJAS[1].cuota - CUOTA)}</span></div>
        <div class="fila total-fila"><span class="fila-cuerpo"><span class="fila-titulo">Cuota al mes</span></span><span class="fila-fin">${euros(CUOTA)}</span></div>
      </div>
    </div>
    <div class="seccion">
      <h2 class="seccion-titulo">Cómo pagas</h2>
      <div class="lista mt-12">
        <button class="fila" type="button" data-accion="formaPago">
          <span class="fila-icono">${icono(app.estado.metodoCuota === "sepa" ? "banco" : "tarjeta")}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">${app.estado.metodoCuota === "sepa" ? "Domiciliación bancaria" : "Tarjeta"}</span><span class="fila-sub">${app.estado.metodoCuota === "sepa" ? "ES21 ···· ···· 4821" : "Visa ···· 4242"}</span></span>
          <span class="fila-fin">Cambiar${icono("derecha")}</span>
        </button>
        ${app.estado.eneroPagado ? "" : h`<button class="fila" type="button" data-accion="adelantarEnero">
          <span class="fila-icono">${icono("calendarioMas")}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">Pagar enero ahora</span><span class="fila-sub">Se cobra hoy en vez del día 1</span></span>
          ${icono("derecha")}
        </button>`}
      </div>
    </div>
    <div class="seccion">
      <div class="seccion-cabeza"><h2 class="seccion-titulo">Pagos y justificantes</h2><button class="enlace" type="button" data-ir="pagos">Ver todos</button></div>
      ${listaPagos(app, app.estado.pagos, { limite: 3 })}
    </div>
    <div class="seccion">
      <div class="lista">
        <button class="fila" type="button" data-ir="preferencias"><span class="fila-icono">${icono("campana")}</span><span class="fila-cuerpo"><span class="fila-titulo">Avisos</span><span class="fila-sub">Qué te llega al móvil y al correo</span></span>${icono("derecha")}</button>
        <button class="fila" type="button" data-accion="cambiarPerfil"><span class="fila-icono">${icono("cambiar")}</span><span class="fila-cuerpo"><span class="fila-titulo">Cambiar de perfil</span><span class="fila-sub">Familia, profe o dirección</span></span>${icono("derecha")}</button>
      </div>
    </div>`;
}

/* ---------- Profe ---------- */

function sesionesProfe(n) {
  const out = [];
  for (let i = 0; i < 40 && out.length < n; i++) {
    for (const s of sesionesDelDia(sumarDias(hoy(), i))) if (s.profe === PROFE && !yaTerminada(s)) out.push(s);
  }
  return out.slice(0, n);
}

function hoyProfe(_p, app) {
  const sesiones = sesionesProfe(6);
  return h`${barraRaiz(app)}
    <h1 class="titulo-grande">Hola, Dani</h1>
    <p class="subtitulo">${fechaLarga(hoy())}</p>
    <div class="seccion">
      <h2 class="seccion-titulo">Tus próximas clases</h2>
      <div class="lista mt-12">${sesiones.map((s) => {
        const al = alumnosDe(app, s);
        const faltan = al.filter((a) => a.avisa).length;
        return h`<button class="fila clase-fila" type="button" data-ir="clase-admin/${s.clave}">
          <span class="clase-hora cifra">${s.hora}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">${s.nombre}</span><span class="fila-sub">${cuando(s.fecha)} · ${s.sala}${faltan ? ` · ${faltan} no ${faltan === 1 ? "viene" : "vienen"}` : ""}</span></span>
          ${icono("derecha")}
        </button>`;
      })}</div>
    </div>
    <p class="nota seccion">Ves tus clases y pasas lista. Los cobros y los datos de las familias solo los ve dirección.</p>`;
}

function perfilProfe(_p, app) {
  return h`${barraRaiz(app)}
    <div class="perfil-cabeza"><h1 class="titulo-grande">Dani Ruiz</h1><p class="subtitulo">Profe de hip hop</p></div>
    <div class="seccion"><div class="lista">
      <button class="fila" type="button" data-ir="preferencias"><span class="fila-icono">${icono("campana")}</span><span class="fila-cuerpo"><span class="fila-titulo">Avisos</span></span>${icono("derecha")}</button>
      <button class="fila" type="button" data-accion="cambiarPerfil"><span class="fila-icono">${icono("cambiar")}</span><span class="fila-cuerpo"><span class="fila-titulo">Cambiar de perfil</span></span>${icono("derecha")}</button>
    </div></div>`;
}

/* ---------- Dirección ---------- */

function diaConClases() {
  for (let i = 0; i < 30; i++) {
    const d = sumarDias(hoy(), i);
    const lista = sesionesDelDia(d).filter((s) => s.especial !== "muestra");
    if (lista.length) return { d, lista };
  }
  return { d: hoy(), lista: [] };
}

function hoyDireccion(_p, app) {
  const r = resumenCobros(app);
  const { d, lista } = diaConClases();
  const titulo = mismoDia(d, hoy()) ? "Clases de hoy" : mismoDia(d, sumarDias(hoy(), 1)) ? "Clases de mañana" : `Clases del ${fecha(d, { weekday: "long", day: "numeric" })}`;
  const vendidas = VENDIDAS + app.estado.entradas;
  const ensayo = app.estado.enviados.find((a) => a.id === "ensayo");
  const pruebasPend = PRUEBAS.filter((p) => !app.estado.pruebas.has(p.id)).length;
  return h`${barraRaiz(app)}
    <h1 class="titulo-grande">Hoy</h1>
    <p class="subtitulo">${fechaLarga(hoy())}</p>
    <div class="seccion"><div class="kpis">
      <button class="tarjeta kpi" type="button" data-ir="cobros"><span class="kpi-pie">Cobrado en diciembre</span><span class="cifra">${euros(r.cobrado)}</span>${progreso(r.cobrado, r.total)}<span class="kpi-pie">de ${euros(r.total)} previstos</span></button>
      <div class="tarjeta kpi"><span class="kpi-pie">Alumnos</span><span class="cifra">186</span><span class="kpi-pie">142 familias · 4 altas este mes</span></div>
      <div class="tarjeta kpi"><span class="kpi-pie">Entradas de la muestra</span><span class="cifra">${vendidas}</span>${progreso(vendidas, AFORO)}<span class="kpi-pie">de ${AFORO} · ${euros(vendidas * PRECIO_ENTRADA)}</span></div>
    </div></div>
    <div class="seccion">
      <h2 class="seccion-titulo">Para hoy</h2>
      <div class="lista mt-12">
        ${r.n.devuelto ? h`<button class="fila" type="button" data-accion="irDevueltos"><span class="fila-icono error">${icono("alerta")}</span><span class="fila-cuerpo"><span class="fila-titulo">${r.n.devuelto} ${r.n.devuelto === 1 ? "recibo devuelto" : "recibos devueltos"}</span><span class="fila-sub">${euros(r.devuelto)} que el banco no ha pagado</span></span>${icono("derecha")}</button>` : ""}
        ${ensayo && ensayo.total > ensayo.leidos ? h`<button class="fila" type="button" data-ir="aviso-admin/ensayo"><span class="fila-icono aviso">${icono("ojo")}</span><span class="fila-cuerpo"><span class="fila-titulo">${ensayo.total - ensayo.leidos} familias sin leer el ensayo</span><span class="fila-sub">Puedes enviarles un recordatorio</span></span>${icono("derecha")}</button>` : ""}
        ${pruebasPend ? h`<button class="fila" type="button" data-accion="verPruebas"><span class="fila-icono ok">${icono("persona_mas")}</span><span class="fila-cuerpo"><span class="fila-titulo">${pruebasPend} ${pruebasPend === 1 ? "clase de prueba pedida" : "clases de prueba pedidas"}</span><span class="fila-sub">Pedidas desde la web</span></span>${icono("derecha")}</button>` : ""}
      </div>
    </div>
    <div class="seccion">
      <h2 class="seccion-titulo">${titulo}</h2>
      ${lista.length ? h`<div class="lista mt-12">${lista.map((s) => filaClaseAdmin(app, s))}</div>` : h`<p class="vacio">Vacaciones de Navidad hasta el 6 de enero.</p>`}
    </div>`;
}

function filaClaseAdmin(app, s) {
  if (s.especial) {
    return h`<button class="fila clase-fila" type="button" data-ir="aviso-admin/ensayo"><span class="clase-hora cifra">${s.hora}</span><span class="fila-cuerpo"><span class="fila-titulo">${s.nombre}</span><span class="fila-sub">${s.sala} · todos los grupos</span></span>${icono("derecha")}</button>`;
  }
  const faltan = alumnosDe(app, s).filter((a) => a.avisa).length;
  const notas = [faltan ? `${faltan} no ${faltan === 1 ? "viene" : "vienen"}` : "", s.espera ? `${s.espera} en espera` : ""].filter(Boolean).join(" · ");
  return h`<button class="fila clase-fila" type="button" data-ir="clase-admin/${s.clave}">
    <span class="clase-hora cifra">${s.hora}</span>
    <span class="fila-cuerpo"><span class="fila-titulo">${s.nombre}</span><span class="fila-sub">${s.sala} · ${s.profe}${notas ? h` · <span style="color:var(--aviso)">${notas}</span>` : ""}</span></span>
    <span class="ocupacion">${progreso(s.apuntados, s.plazas, s.apuntados >= s.plazas ? "lleno" : "")}<span>${s.apuntados}/${s.plazas}</span></span>
  </button>`;
}

function claseAdmin(param, app) {
  const s = sesionPorClave(param);
  if (!s || s.especial) return app.ruta.rol === "profe" ? hoyProfe("", app) : hoyDireccion("", app);
  return pantallaClaseAdmin(app, {
    clave: s.clave,
    volver: "Atrás",
    nombre: s.nombre,
    sub: `${fechaLarga(s.fecha)} · ${s.hora} · ${s.sala} · ${s.profe}`,
    plazas: s.plazas,
    espera: s.espera,
    alumnos: alumnosDe(app, s),
  });
}

function clasesDireccion(_p, app) {
  const base = diaSemana(hoy()) === 7 ? sumarDias(hoy(), 1) : hoy();
  const lunes = lunesDe(base);
  const dias = Array.from({ length: 6 }, (_, i) => sumarDias(lunes, i));
  const media = Math.round((CLASES.reduce((s, c) => s + c.apuntados / c.plazas, 0) / CLASES.length) * 100);
  const completas = CLASES.filter((c) => c.apuntados >= c.plazas).length;
  const espera = CLASES.reduce((s, c) => s + c.espera, 0);
  const vista = app.estado.vistaClases;
  const seg = (id, texto) => h`<button type="button" aria-pressed="${String(vista === id)}" data-accion="vistaClases" data-valor="${id}">${texto}</button>`;
  return h`${barraRaiz(app)}
    <h1 class="titulo-grande">Clases</h1>
    <p class="subtitulo">Semana del ${dias[0].getDate()} al ${diaYMes(dias[5])}</p>
    <div class="seccion metricas tres">
      <div class="tarjeta"><span class="cifra cifra-grande">${media} %</span><span class="pequeno texto-2">ocupación media</span></div>
      <div class="tarjeta"><span class="cifra cifra-grande">${completas}</span><span class="pequeno texto-2">clases completas</span></div>
      <div class="tarjeta"><span class="cifra cifra-grande">${espera}</span><span class="pequeno texto-2">en lista de espera</span></div>
    </div>
    <div class="seccion"><div class="segmentado">${seg("semana", "Semana")}${seg("lista", "Por clase")}</div></div>
    ${vista === "semana" ? h`<div class="seccion">
      <div class="semana">${dias.map((d) => h`<div class="semana-dia">
        <small>${diaCorto(d)}<strong>${d.getDate()}</strong></small>
        ${sesionesDelDia(d).map((s) => s.especial
          ? h`<button class="bloque especial" type="button" data-ir="aviso-admin/ensayo"><b class="cifra">${s.hora || ""}</b><span>${s.corto}</span></button>`
          : h`<button class="bloque ${s.apuntados >= s.plazas ? "lleno" : ""}" type="button" data-ir="clase-admin/${s.clave}" aria-label="${s.nombre}, ${s.hora}, ${s.apuntados} de ${s.plazas}">
              <i style="height:${Math.round((s.apuntados / s.plazas) * 100)}%"></i><b class="cifra">${s.hora}</b><span>${s.corto}</span></button>`)}
      </div>`)}</div>
      <div class="leyenda-semana"><span><i style="background:rgba(255,255,255,.3)"></i>Plazas ocupadas</span><span><i style="background:var(--acento-vivo)"></i>Completa</span></div>
    </div>` : h`<div class="seccion"><div class="lista">${[...CLASES].sort((a, b) => b.apuntados / b.plazas - a.apuntados / a.plazas).map((c) => h`
      <div class="fila clase-fila">
        <span class="fila-cuerpo"><span class="fila-titulo">${c.nombre}</span><span class="fila-sub">${textoDias(c.dias)} · ${c.hora} · ${c.profe}${c.espera ? h` · <span style="color:var(--aviso)">${c.espera} en espera</span>` : ""}</span></span>
        <span class="ocupacion">${progreso(c.apuntados, c.plazas, c.apuntados >= c.plazas ? "lleno" : "")}<span>${c.apuntados}/${c.plazas}</span></span>
      </div>`)}</div></div>`}`;
}

const PRUEBAS = [
  { id: "p1", nombre: "Martina Rubio", clase: "Hip Hop Kids", cuando: "miércoles, 17:30", edad: "8 años" },
  { id: "p2", nombre: "Elena Prieto", clase: "Heels", cuando: "jueves, 20:00", edad: "adulta" },
];

function hojaPruebas(app) {
  return h`<h2>Clases de prueba</h2>
    <p class="nota">Las piden desde la web o la app. Al confirmar, les llega la cita con la dirección.</p>
    <div class="lista mt-16">${PRUEBAS.map((p) => h`<div class="fila">
      <span class="avatar">${iniciales(p.nombre)}</span>
      <span class="fila-cuerpo"><span class="fila-titulo">${p.nombre}</span><span class="fila-sub">${p.clase} · ${p.cuando} · ${p.edad}</span></span>
      ${app.estado.pruebas.has(p.id) ? h`<span class="estado ok">Confirmada</span>` : h`<button class="boton pequeno primario" type="button" data-accion="confirmarPrueba" data-valor="${p.id}">Confirmar</button>`}
    </div>`)}</div>`;
}

/* ---------- Acciones ---------- */

const acciones = {
  ...accionesComunes,
  hija: (v, _el, app) => { app.estado.horario.hija = v; app.refrescar(); },
  dia: (v, _el, app) => { app.estado.horario.dia = v; app.refrescar(); },
  noVa: (valor, _el, app) => {
    const [clave, hijaId] = valor.split("|");
    const s = sesionPorClave(clave);
    const hija = HIJAS.find((x) => x.id === hijaId);
    const dia = mismoDia(s.fecha, hoy()) ? "hoy" : `el ${fecha(s.fecha, { weekday: "long", day: "numeric" })}`;
    app.hoja(h`<h2>¿${hija.nombre} no irá ${dia}?</h2>
      <p class="nota">Se lo decimos a ${s.profe} y su plaza queda libre para quien está en lista de espera. Después puedes recuperar la clase otro día.</p>
      <button class="boton ancho primario mt-24" type="button" data-accion="confirmarNoVa" data-valor="${valor}">Avisar que no va</button>
      <button class="boton ancho" type="button" data-accion="cerrarHoja">Cancelar</button>`);
  },
  confirmarNoVa: (valor, _el, app) => {
    const s = sesionPorClave(valor.split("|")[0]);
    app.estado.ausencias.add(valor);
    app.cerrarHoja();
    app.refrescar();
    app.toast(`Avisado. ${s.profe} ya lo sabe.`);
  },
  deshacerNoVa: (valor, _el, app) => {
    app.estado.ausencias.delete(valor);
    app.estado.recuperaciones.delete(valor);
    app.refrescar();
    const [clave, hijaId] = valor.split("|");
    app.toast(`${HIJAS.find((x) => x.id === hijaId).nombre} sí va. ${sesionPorClave(clave).profe} ya lo sabe.`);
  },
  recuperar: (valor, _el, app) => {
    const [clave, hijaId, alt] = valor.split("|");
    app.estado.recuperaciones.set(`${clave}|${hijaId}`, alt);
    const s = sesionPorClave(alt);
    const hija = HIJAS.find((x) => x.id === hijaId);
    app.refrescar();
    app.toast(`Reservado: ${hija.nombre} recupera ${cuando(s.fecha).toLowerCase()} a las ${s.hora}.`);
  },
  cantidad: (v, _el, app) => {
    app.estado.cantidad = Math.max(1, Math.min(10, app.estado.cantidad + Number(v)));
    app.refrescar();
  },
  comprarEntradas: (_v, _el, app) => {
    const n = app.estado.cantidad;
    app.pagar({
      concepto: `${n} ${n === 1 ? "entrada" : "entradas"} · Muestra de invierno`,
      importe: n * PRECIO_ENTRADA,
      alPagar: (metodo) => {
        app.estado.entradas += n;
        app.estado.pagos.unshift({ id: `p-ent-${Date.now()}`, concepto: `Entradas de la muestra (${n})`, fecha: new Date(), importe: n * PRECIO_ENTRADA, metodo, numero: `J-2026-${1300 + app.estado.pagos.length}` });
        app.ir("entradas");
        app.toast("Pagado. Las entradas ya están en la app.");
      },
    });
  },
  formaPago: (_v, _el, app) => {
    const op = (id, ic, titulo, sub) => h`<button class="fila" type="button" role="radio" aria-checked="${String(app.estado.metodoCuota === id)}" data-accion="elegirFormaPago" data-valor="${id}">
      <span class="fila-icono">${icono(ic)}</span><span class="fila-cuerpo"><span class="fila-titulo">${titulo}</span><span class="fila-sub">${sub}</span></span><span class="radio"></span></button>`;
    app.hoja(h`<h2>Cómo pagas la cuota</h2>
      <p class="nota">El cambio se aplica desde el próximo recibo.</p>
      <div class="lista mt-16" role="radiogroup" aria-label="Forma de pago">
        ${op("sepa", "banco", "Domiciliación bancaria", "ES21 ···· ···· 4821")}
        ${op("tarjeta", "tarjeta", "Tarjeta", "Visa ···· 4242")}
      </div>`);
  },
  elegirFormaPago: (v, _el, app) => {
    app.estado.metodoCuota = v;
    app.cerrarHoja();
    app.refrescar();
    app.toast(v === "sepa" ? "Desde enero, por domiciliación." : "Desde enero, con tu tarjeta.");
  },
  adelantarEnero: (_v, _el, app) => {
    app.pagar({
      concepto: "Cuota de enero · Vega y Lola",
      importe: CUOTA,
      alPagar: (metodo) => {
        app.estado.eneroPagado = true;
        app.estado.pagos.unshift({ id: "p-ene", concepto: "Cuota de enero", fecha: new Date(), importe: CUOTA, metodo, numero: `J-2026-${1300 + app.estado.pagos.length}`, detalle: "Vega y Lola · −10 % hermanas" });
        app.refrescar();
        app.toast("Enero pagado. El justificante está en Pagos.");
      },
    });
  },
  irDevueltos: (_v, _el, app) => {
    app.estado.filtroCobros = "devuelto";
    app.ir("/direccion/cobros");
  },
  verPruebas: (_v, _el, app) => app.hoja(hojaPruebas(app)),
  confirmarPrueba: (id, _el, app) => {
    app.estado.pruebas.add(id);
    const p = PRUEBAS.find((x) => x.id === id);
    app.cambiarHoja(hojaPruebas(app));
    app.refrescar();
    app.toast(`Confirmada. ${p.nombre.split(" ")[0]} ya tiene su cita.`);
  },
  vistaClases: (v, _el, app) => { app.estado.vistaClases = v; app.refrescar(); },
};

/* ---------- Estado inicial ---------- */

const pago = (id, concepto, f, importe, metodo, numero, detalle) => ({ id, concepto, fecha: f, importe, metodo, numero, detalle });
const SEPA = "Domiciliación · ES21 ···· 4821";

const estado = {
  titular: "Laura Martín",
  horario: { hija: "todas", dia: iso(diaSemana(hoy()) === 7 ? sumarDias(hoy(), 1) : hoy()) },
  ausencias: new Set(),
  recuperaciones: new Map(),
  cantidad: 2,
  entradas: 0,
  metodoCuota: "sepa",
  eneroPagado: false,
  avisos: AVISOS,
  leidos: new Set(["vestuario", "navidad"]),
  respuestas: {},
  pagos: [
    pago("p-dic", "Cuota de diciembre", new Date(2026, 11, 1), CUOTA, SEPA, "J-2026-1207", "Vega y Lola · −10 % hermanas"),
    pago("p-nov", "Cuota de noviembre", new Date(2026, 10, 2), CUOTA, SEPA, "J-2026-1102", "Vega y Lola · −10 % hermanas"),
    pago("p-oct", "Cuota de octubre", new Date(2026, 9, 1), CUOTA, SEPA, "J-2026-0988", "Vega y Lola · −10 % hermanas"),
    pago("p-mat", "Matrícula 2026/27", new Date(2026, 8, 1), 40, "Visa ···· 4242", "J-2026-0712", "Vega y Lola"),
  ],
  tiposAviso: [
    { id: "clases", nombre: "Clases", ejemplo: "Cambios de horario y ausencias de profes" },
    { id: "pagos", nombre: "Pagos", ejemplo: "Recibos y justificantes" },
    { id: "eventos", nombre: "Eventos", ejemplo: "Muestras, entradas y ensayos" },
    { id: "novedades", nombre: "Novedades", ejemplo: "Noticias de la academia" },
  ],
  prefs: { clases: { movil: true, correo: false }, pagos: { movil: true, correo: true }, eventos: { movil: true, correo: false }, novedades: { movil: false, correo: false } },
  silencio: true,

  mesCobros: "Diciembre de 2026",
  cobros: [
    { id: "c1", nombre: "Familia Romero", concepto: "Diciembre · 2 alumnas", importe: 90, estado: "devuelto", detalle: "El banco devolvió el recibo el 3 de diciembre: no había saldo." },
    { id: "c2", nombre: "Sergio Molina", concepto: "Diciembre · Commercial", importe: 45, estado: "devuelto", detalle: "El banco devolvió el recibo el 3 de diciembre: lo rechazó el titular." },
    { id: "c3", nombre: "Familia Pérez", concepto: "Diciembre · Urban Teens", importe: 80, estado: "devuelto", detalle: "El banco devolvió el recibo el 4 de diciembre: cuenta cerrada." },
    { id: "c4", nombre: "Familia Gil", concepto: "Diciembre · paga en efectivo", importe: 55, estado: "pendiente", detalle: "Paga en efectivo en la academia. Aún no ha pasado." },
    { id: "c5", nombre: "Irene Castro", concepto: "Diciembre · Heels", importe: 45, estado: "pendiente", detalle: "Dijo que hacía transferencia el día 15." },
    { id: "c6", nombre: "Familia Sanz", concepto: "Diciembre · 2 alumnos", importe: 90, estado: "pendiente", detalle: "Paga en efectivo en la academia." },
    { id: "c7", nombre: "Marta León", concepto: "Diciembre · Hip Hop Adultos", importe: 45, estado: "pendiente", detalle: "Primera cuota; aún no ha dado la cuenta." },
    { id: "c8", nombre: "Familia Ruiz", concepto: "Diciembre · 3 alumnos", importe: 100, estado: "pendiente", detalle: "Paga por transferencia a primeros de mes." },
    { id: "c9", nombre: "Carla Díaz", concepto: "Diciembre · Baby Dance", importe: 35, estado: "pendiente", detalle: "Paga en efectivo en la academia." },
    { id: "c10", nombre: "Familia Martín", concepto: "Diciembre · Vega y Lola", importe: CUOTA, estado: "pagado", detalle: "Domiciliación, cobrada el 1 de diciembre." },
    { id: "c11", nombre: "Familia López", concepto: "Diciembre · Hip Hop Kids", importe: 45, estado: "pagado", detalle: "Domiciliación, cobrada el 1 de diciembre." },
    { id: "c12", nombre: "Familia Ortega", concepto: "Diciembre · 3 alumnos", importe: 100, estado: "pagado", detalle: "Domiciliación, cobrada el 1 de diciembre." },
    { id: "c13", nombre: "Lucía Moreno", concepto: "Diciembre · Heels", importe: 45, estado: "pagado", detalle: "Tarjeta, cobrada el 1 de diciembre." },
  ],
  cobrosOtros: { n: 128, importe: 8790 },
  filtroCobros: "todos",
  fechaReintento: diaYMes(sumarDias(hoy(), 3)),
  grupos: [
    { id: "hhk", nombre: "Hip Hop Kids", n: 29 },
    { id: "teens", nombre: "Urban Teens", n: 33 },
    { id: "baby", nombre: "Baby Dance", n: 10 },
    { id: "adultos", nombre: "Adultos", n: 44 },
  ],
  totalPersonas: 142,
  textos: { plural: "familias", unaPersona: "Una familia", quien: "Familia o alumno", cada: "familia" },
  formCobro: { para: "grupo", grupo: "hhk", persona: "Familia Martín", concepto: "Vestuario de la muestra", importe: "15", como: "app" },
  enviados: [
    { id: "ensayo", titulo: "Ensayo general el sábado", para: "Todos", cuando: "hace 2 h", leidos: 118, total: 142, segundos: 34, texto: AVISOS[0].texto },
    { id: "fotos", titulo: "Fotos y vídeo de la muestra", para: "Familias", cuando: "ayer", leidos: 104, total: 120, segundos: 52, respuestas: { si: 88, no: 8 }, texto: AVISOS[1].texto },
    { id: "vestuario", titulo: "Vestuario de la muestra", para: "Todos", cuando: "hace 3 días", leidos: 131, total: 142, segundos: 41, texto: AVISOS[2].texto },
    { id: "navidad", titulo: "Vacaciones de Navidad", para: "Todos", cuando: "hace 1 semana", leidos: 139, total: 142, segundos: 18, texto: AVISOS[3].texto },
  ],
  sinLeer: ["Familia Romero", "Familia Navarro", "Familia Torres", "Familia Serrano", "Familia Castro"],
  destinatarios: [
    { id: "todos", nombre: "Todos", n: 142 },
    { id: "hhk", nombre: "Hip Hop Kids", n: 29 },
    { id: "teens", nombre: "Urban Teens", n: 33 },
    { id: "baby", nombre: "Baby Dance", n: 10 },
    { id: "adultos", nombre: "Adultos", n: 44 },
    { id: "profes", nombre: "Profes", n: 4, plural: "profes" },
  ],
  formAviso: { para: "todos", titulo: "", texto: "", importante: false },
  formAvisoVacio: { para: "todos", titulo: "", texto: "", importante: false },
  asistencia: {},
  plazasOfrecidas: new Set(),
  primeroEnEspera: "Hugo Serrano",
  vistaClases: "semana",
  pruebas: new Set(),
};

crearApp({
  negocio: { nombre: "Sóciety Dance Studio", direccion: "Av. Ciudad de Plasencia, 27 · Talavera de la Reina" },
  roles: {
    familia: {
      nombre: "Laura Martín", descripcion: "Familia · madre de Vega y Lola", iniciales: "LM",
      tabs: [
        { id: "inicio", etiqueta: "Inicio", icono: "inicio" },
        { id: "horario", etiqueta: "Horario", icono: "calendario" },
        { id: "avisos", etiqueta: "Avisos", icono: "campana" },
        { id: "perfil", etiqueta: "Perfil", icono: "persona" },
      ],
    },
    direccion: {
      nombre: "Dirección", descripcion: "Clases, cobros y avisos de la academia", marca: true,
      tabs: [
        { id: "hoy", etiqueta: "Hoy", icono: "hoy" },
        { id: "clases", etiqueta: "Clases", icono: "cuadricula" },
        { id: "cobros", etiqueta: "Cobros", icono: "euro" },
        { id: "avisos", etiqueta: "Avisos", icono: "megafono" },
      ],
    },
    profe: {
      nombre: "Dani Ruiz", descripcion: "Profe · ve sus clases y pasa lista", iniciales: "DR",
      tabs: [
        { id: "hoy", etiqueta: "Mis clases", icono: "calendario" },
        { id: "perfil", etiqueta: "Perfil", icono: "persona" },
      ],
    },
  },
  pantallas: {
    familia: {
      inicio: inicioFamilia,
      horario: horarioFamilia,
      avisos: (_p, app) => pantallaAvisos(app),
      perfil: perfilFamilia,
      clase: claseFamilia,
      muestra,
      entradas,
      aviso: (p, app) => pantallaAviso(app, p),
      pagos: (_p, app) => pantallaPagos(app),
      justificante: (p, app) => pantallaJustificante(app, p),
      preferencias: (_p, app) => pantallaPreferencias(app),
    },
    direccion: {
      hoy: hoyDireccion,
      clases: clasesDireccion,
      cobros: (_p, app) => pantallaCobros(app),
      avisos: (_p, app) => pantallaAvisosAdmin(app),
      "clase-admin": claseAdmin,
      "aviso-admin": (p, app) => pantallaAvisoAdmin(app, p),
    },
    profe: {
      hoy: hoyProfe,
      perfil: perfilProfe,
      "clase-admin": claseAdmin,
      preferencias: (_p, app) => pantallaPreferencias(app),
    },
  },
  acciones,
  estado,
});
