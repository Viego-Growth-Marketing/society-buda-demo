// Buda Club: socias y dirección. Datos y precios de ejemplo.
import {
  h, icono, euros, fecha, fechaLarga, diaYMes, diaCorto, hoy, sumarDias, diaSemana, iso, deIso,
  minutos, ahoraMin, cuando, iniciales, semilla, crearApp, barraRaiz, barraDetalle, progreso, interruptor, anadirCalendario,
} from "../core/ui.js";
import {
  pantallaAvisos, pantallaAviso, listaPagos, pantallaPagos, pantallaJustificante, pantallaPreferencias,
  pantallaCobros, pantallaAvisosAdmin, pantallaAvisoAdmin, pantallaClaseAdmin, accionesComunes, resumenCobros,
} from "../core/comun.js";

/* ---------- Datos ---------- */

const TIPOS = {
  barre: { nombre: "Barre", filtro: "barre" },
  sculpt: { nombre: "Pilates Mat Sculpt", filtro: "pilates" },
  flow: { nombre: "Pilates Mat Flow", filtro: "pilates" },
  yoga: { nombre: "Vinyasa Power Yoga", filtro: "yoga" },
};
const LUNES = [["07:30", "flow", "Alba"], ["09:30", "barre", "Irene"], ["18:00", "sculpt", "Irene"], ["19:00", "yoga", "Carmen"], ["20:00", "barre", "Noelia"]];
const MARTES = [["07:30", "barre", "Noelia"], ["09:30", "sculpt", "Irene"], ["18:00", "flow", "Alba"], ["19:00", "barre", "Irene"], ["20:00", "yoga", "Carmen"]];
const HORARIO = {
  1: LUNES, 2: MARTES, 3: LUNES, 4: MARTES,
  5: [["07:30", "flow", "Alba"], ["09:30", "sculpt", "Irene"], ["18:00", "barre", "Noelia"], ["19:00", "yoga", "Carmen"]],
  6: [["10:00", "sculpt", "Irene"], ["11:00", "barre", "Noelia"]],
};
const FESTIVOS = new Set(["2026-12-25", "2027-01-01", "2027-01-06"]);
const PLAZAS = 12;
const DURACION = 50;
const CLASE_SUELTA = 12;

const PLANES = [
  { id: "b4", nombre: "Bono 4", detalle: "4 clases al mes", clases: 4, precio: 39 },
  { id: "b8", nombre: "Bono 8", detalle: "8 clases al mes", clases: 8, precio: 59 },
  { id: "ilim", nombre: "Ilimitado", detalle: "Todas las clases que quieras", clases: 99, precio: 79 },
];

const PROFESIONALES = { lucia: { nombre: "Lucía", cabina: "Cabina 1" }, sara: { nombre: "Sara", cabina: "Cabina 2" } };
const SERVICIOS = [
  { id: "relajante", grupo: "Masajes", nombre: "Masaje relajante", min: 50, precio: 45, quien: ["lucia", "sara"] },
  { id: "deportivo", grupo: "Masajes", nombre: "Masaje deportivo", min: 50, precio: 50, quien: ["sara"] },
  { id: "drenaje", grupo: "Masajes", nombre: "Drenaje linfático", min: 60, precio: 55, quien: ["lucia"] },
  { id: "madero", grupo: "Masajes", nombre: "Maderoterapia", min: 50, precio: 50, quien: ["lucia"] },
  { id: "facial", grupo: "Estética", nombre: "Limpieza facial", min: 60, precio: 45, quien: ["sara"] },
  { id: "maquillaje", grupo: "Estética", nombre: "Maquillaje", min: 45, precio: 35, quien: ["sara"] },
];
const HORAS_CABINA = ["10:00", "11:00", "12:00", "13:00", "16:00", "17:00", "18:00", "19:00"];

const NOMBRES = ["Lucía", "Paula", "Elena", "Sara", "Laura", "Cristina", "Ana", "Beatriz", "Nuria", "Rocío", "Silvia", "Patricia", "Irene", "Marina", "Carmen", "Raquel", "Eva", "Sonia", "Alicia", "Teresa", "Pilar", "Inés"];
const APELLIDOS = ["García", "López", "Pérez", "Gómez", "Díaz", "Moreno", "Muñoz", "Romero", "Alonso", "Navarro", "Torres", "Ruiz", "Gil", "Serrano", "Molina", "Castro", "Ortega", "Delgado", "Rubio", "Martín"];

const YO = { nombre: "Marta Sánchez", id: "yo" };
const HECHAS_MES = 3;

const AVISOS = [
  { id: "navidad", titulo: "Horario de Navidad", resumen: "Cerramos el 25, el 1 y el 6. El resto, como siempre.", cuando: "Hace 2 h",
    texto: ["En Navidad seguimos abiertas, salvo el 25 de diciembre y el 1 y el 6 de enero.", "Si teníais reserva esos días, la hemos anulado y la clase ha vuelto a vuestro bono."] },
  { id: "wrapped", titulo: "Ya tienes tu 2026 en Buda", resumen: "Tus clases del año, tu hora y tu mejor racha.", cuando: "Ayer",
    texto: ["Lo tienes en Inicio.", "Si te apetece, compártelo en Instagram."] },
  { id: "taller", titulo: "Taller de respiración el sábado 19", resumen: "De 12:00 a 13:30. Plazas limitadas.", cuando: "Hace 3 días",
    texto: ["El sábado 19 hacemos un taller de respiración con Carmen, de 12:00 a 13:30.", "Cuesta 15 € y se paga desde la app. Quedan pocas plazas."] },
  { id: "barre", titulo: "Nueva clase de Barre los sábados", resumen: "A las 11:00, con Noelia.", cuando: "Hace 1 semana",
    texto: ["Desde este sábado tenéis Barre también a las 11:00, con Noelia.", "Ya se puede reservar."] },
];

/* ---------- Calendario de clases ---------- */

const cerrado = (d) => diaSemana(d) === 7 || FESTIVOS.has(iso(d));

function sesionesDelDia(d) {
  if (cerrado(d)) return [];
  return (HORARIO[diaSemana(d)] || []).map(([hora, tipo, profe]) => {
    const clave = `${iso(d)}~${hora.replace(":", "")}`;
    const azar = semilla(clave);
    const r = azar();
    const llena = (["18:00", "19:00"].includes(hora) && r > 0.55) || r > 0.9;
    const base = llena ? PLAZAS : 5 + Math.floor(r * 7);
    return { clave, fecha: d, hora, tipo, nombre: TIPOS[tipo].nombre, profe, base, espera: llena ? 1 + Math.floor(azar() * 3) : 0 };
  });
}

function sesionPorClave(clave) {
  const [f, hhmm] = clave.split("~");
  return sesionesDelDia(deIso(f)).find((s) => s.hora.replace(":", "") === hhmm) || null;
}

const empezada = (s) => s.fecha < hoy() || (iso(s.fecha) === iso(hoy()) && minutos(s.hora) <= ahoraMin());
const apuntadas = (app, s) => Math.min(PLAZAS, s.base + (app.estado.reservas.has(s.clave) ? 1 : 0));
const libres = (app, s) => PLAZAS - apuntadas(app, s);

function siguientes(dias, filtro = () => true) {
  const out = [];
  for (let i = 0; i < dias; i++) for (const s of sesionesDelDia(sumarDias(hoy(), i))) if (!empezada(s) && filtro(s)) out.push(s);
  return out;
}

function misReservas(app) {
  return [...app.estado.reservas].map(sesionPorClave).filter((s) => s && !empezada(s)).sort((a, b) => a.fecha - b.fecha || minutos(a.hora) - minutos(b.hora));
}

function bono(app) {
  const plan = PLANES.find((p) => p.id === app.estado.plan);
  const reservadas = misReservas(app).filter((s) => s.fecha.getMonth() === hoy().getMonth()).length;
  return { plan, hechas: HECHAS_MES, reservadas, libres: Math.max(0, plan.clases - HECHAS_MES - reservadas) };
}

function alumnasDe(app, s) {
  const azar = semilla(s.tipo + s.hora);
  const usados = new Set([YO.nombre]);
  const otras = [];
  while (otras.length < s.base) {
    const nombre = `${NOMBRES[Math.floor(azar() * NOMBRES.length)]} ${APELLIDOS[Math.floor(azar() * APELLIDOS.length)]}`;
    if (!usados.has(nombre)) { usados.add(nombre); otras.push({ id: `a${otras.length}`, nombre }); }
  }
  const todas = app.estado.reservas.has(s.clave) ? [YO, ...otras.slice(0, PLAZAS - 1)] : otras;
  const s2 = semilla(s.clave);
  const ausente = s2() < 0.5 ? todas[Math.floor(s2() * todas.length)]?.id : null;
  return todas.sort((a, b) => a.nombre.localeCompare(b.nombre, "es")).map((a) => ({ ...a, avisa: a.id === ausente && a.id !== "yo" }));
}

/* ---------- Agenda de cabinas ---------- */

const CLIENTAS_CABINA = ["Lucía Romero", "Paula Navarro", "Elena Díaz", "Cristina Gil", "Ana Torres", "Beatriz Molina", "Nuria Castro", "Silvia Ortega", "Raquel Rubio", "Inés Serrano", "Teresa López", "Pilar Moreno"];

function citasDelDia(app, d, quien) {
  if (cerrado(d)) return [];
  const horas = diaSemana(d) === 6 ? HORAS_CABINA.slice(0, 4) : HORAS_CABINA;
  const azar = semilla(`${iso(d)}~${quien}`);
  const out = [];
  for (const hora of horas) {
    const r = azar();
    if (r < 0.62) {
      const opciones = SERVICIOS.filter((x) => x.quien.includes(quien));
      const servicio = opciones[Math.floor(azar() * opciones.length)];
      out.push({ hora, servicio, clienta: CLIENTAS_CABINA[Math.floor(azar() * CLIENTAS_CABINA.length)], pagada: azar() < 0.7 });
    }
  }
  const c = app.estado.cita;
  if (c && c.profesional === quien && iso(c.fecha) === iso(d)) out.push({ hora: c.hora, servicio: SERVICIOS.find((x) => x.id === c.servicio), clienta: YO.nombre, pagada: true, nueva: true });
  return out.sort((a, b) => minutos(a.hora) - minutos(b.hora));
}

function horaLibre(app, d, quien, hora) {
  if (iso(d) === iso(hoy()) && minutos(hora) <= ahoraMin() + 60) return false;
  return !citasDelDia(app, d, quien).some((c) => c.hora === hora);
}

/* ---------- Piezas ---------- */

const FOTO_CLASE = "../assets/buda/clase.jpg";
const FOTO_WELLNESS = "../assets/buda/wellness.jpg";

function tiraDias(elegido, dias, accion, { marcar = () => false } = {}) {
  return h`<div class="dias">${dias.map((d) => {
    const si = iso(d) === elegido;
    return h`<button class="dia ${cerrado(d) ? "cerrado" : ""}" type="button" aria-pressed="${String(si)}" ${si ? h`data-centrar` : ""} data-accion="${accion}" data-valor="${iso(d)}" aria-label="${fechaLarga(d)}">
      <small>${diaCorto(d)}</small><strong>${d.getDate()}</strong><i class="${marcar(d) ? "si" : ""}"></i></button>`;
  })}</div>`;
}

const textoPlazas = (app, s) => {
  const n = libres(app, s);
  if (n <= 0) return h`<span class="plazas pocas">Completa${s.espera ? ` · ${s.espera} en espera` : ""}</span>`;
  return h`<span class="plazas ${n <= 3 ? "pocas" : ""}">${n === 1 ? "Queda 1 plaza" : `${n} plazas`}</span>`;
};

function botonClase(app, s) {
  if (empezada(s)) return h`<span class="plazas">Terminada</span>`;
  if (app.estado.reservas.has(s.clave)) return h`<button class="boton pequeno hecho" type="button" data-accion="verClase" data-valor="${s.clave}">${icono("check")}Reservada</button>`;
  if (app.estado.espera.has(s.clave)) return h`<button class="boton pequeno espera" type="button" data-accion="verClase" data-valor="${s.clave}">En espera</button>`;
  if (libres(app, s) <= 0) return h`<button class="boton pequeno" type="button" data-accion="apuntarEspera" data-valor="${s.clave}">Avisarme</button>`;
  return h`<button class="boton pequeno" type="button" data-accion="reservar" data-valor="${s.clave}">Reservar</button>`;
}

const textoBono = (b) => (b.plan.clases > 50 ? "Ilimitado" : `${b.libres} ${b.libres === 1 ? "clase libre" : "clases libres"} en tu bono`);

/* ---------- Socia ---------- */

function inicio(_p, app) {
  const [proxima] = misReservas(app);
  const b = bono(app);
  const nuevos = AVISOS.some((a) => !app.estado.leidos.has(a.id));
  const enDiciembre = hoy().getMonth() === 11;
  const semanaQueViene = misReservas(app).find((s) => s.fecha < sumarDias(hoy(), 7));
  const c = app.estado.cita;
  return h`${barraRaiz(app, { campana: true, puntoCampana: nuevos })}
    <h1 class="titulo-grande">Hola, Marta</h1>
    <p class="subtitulo">${fechaLarga(hoy())}</p>
    <div class="seccion">
      ${proxima ? h`<button class="foto" type="button" style="background-image:url(${FOTO_CLASE})" data-accion="verClase" data-valor="${proxima.clave}">
          <span class="foto-texto">
            <span class="estado sin-punto">Reservada</span>
            <span class="foto-cuando">${cuando(proxima.fecha)} · ${proxima.hora}</span>
            <span class="foto-titulo">${proxima.nombre}</span>
            <span class="foto-sub">con ${proxima.profe} · ${DURACION} min</span>
          </span>
        </button>
        <button class="boton ancho mt-12" type="button" data-accion="calendarioClase" data-valor="${proxima.clave}">${icono("calendarioMas")}Añadir al calendario</button>`
        : h`<button class="foto" type="button" style="background-image:url(${FOTO_CLASE})" data-ir="/clienta/reservar">
          <span class="foto-texto"><span class="foto-titulo">Reserva tu próxima clase</span><span class="foto-sub">Barre, pilates y yoga, de lunes a sábado</span></span>
        </button>`}
    </div>
    ${c ? h`<div class="seccion"><div class="lista"><button class="fila" type="button" data-accion="verCita">
      <span class="fila-icono">${icono("chispas")}</span>
      <span class="fila-cuerpo"><span class="fila-titulo">${SERVICIOS.find((x) => x.id === c.servicio).nombre}</span><span class="fila-sub">${cuando(c.fecha)} · ${c.hora} · con ${PROFESIONALES[c.profesional].nombre}</span></span>
      ${icono("derecha")}</button></div></div>` : ""}
    <div class="seccion tarjeta">
      <div class="fila-flex"><span class="fila-titulo">${b.plan.nombre} · ${fecha(hoy(), { month: "long" })}</span><button class="enlace" type="button" data-ir="/clienta/perfil">Cambiar</button></div>
      ${b.plan.clases > 50 ? h`<p class="mt-8 texto-2">Ilimitado: reserva todas las que quieras.</p>` : h`
        <div class="plan-cifras mt-8"><span class="cifra">${b.libres}</span><span class="texto-2">${b.libres === 1 ? "clase libre" : "clases libres"} de ${b.plan.clases}</span></div>
        <div class="progreso partido mt-12" role="img" aria-label="${b.hechas} hechas, ${b.reservadas} reservadas y ${b.libres} libres">${Array.from({ length: b.plan.clases }, (_, i) => h`<i class="${i < b.hechas ? "hecha" : i < b.hechas + b.reservadas ? "reservada" : ""}"></i>`)}</div>
        <p class="nota mt-8">${b.hechas} hechas · ${b.reservadas} reservadas · se renueva el 1 de ${fecha(sumarDias(new Date(hoy().getFullYear(), hoy().getMonth() + 1, 1), 0), { month: "long" })}</p>`}
    </div>
    <div class="seccion tarjeta racha">
      <span class="racha-icono">${icono("llama")}</span>
      <div>
        <p class="fila-titulo">7 semanas seguidas</p>
        <p class="nota">${semanaQueViene ? `Con tu clase del ${fecha(semanaQueViene.fecha, { weekday: "long" })} llegas a 8.` : "Reserva esta semana y llegas a 8."}</p>
        <div class="semanas" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => h`<i class="${i >= 3 ? "si" : ""}"></i>`)}</div>
      </div>
    </div>
    ${enDiciembre ? h`<div class="seccion">
      <button class="wrapped-tarjeta" type="button" data-accion="abrirResumen">
        <span class="marca"></span>
        <strong>Tu ${hoy().getFullYear()} en Buda</strong>
        <span class="ver">Verlo</span>
      </button>
    </div>` : ""}
    <div class="seccion"><div class="lista">
      <button class="fila" type="button" data-ir="/clienta/ranking">
        <span class="fila-icono">${icono("trofeo")}</span>
        <span class="fila-cuerpo"><span class="fila-titulo">${app.estado.ranking.visible ? `Vas 4ª en el ranking de ${hoy().getFullYear()}` : "Ranking del club"}</span><span class="fila-sub">${app.estado.ranking.visible ? `Con 86 clases, como «${app.estado.ranking.apodo}»` : "No apareces. Puedes unirte con un apodo."}</span></span>
        ${icono("derecha")}
      </button>
    </div></div>`;
}

function reservar(_p, app) {
  const e = app.estado.reservar;
  const dias = Array.from({ length: 14 }, (_, i) => sumarDias(hoy(), i));
  const elegido = deIso(e.dia);
  const pasa = (s) => e.filtro === "todas" || TIPOS[s.tipo].filtro === e.filtro;
  const sesiones = sesionesDelDia(elegido).filter(pasa);
  const b = bono(app);
  const chip = (id, texto) => h`<button class="chip" type="button" aria-pressed="${String(e.filtro === id)}" data-accion="filtroClases" data-valor="${id}">${texto}</button>`;
  return h`${barraRaiz(app, { campana: true, puntoCampana: AVISOS.some((a) => !app.estado.leidos.has(a.id)) })}
    <h1 class="titulo-grande">Reservar</h1>
    <p class="subtitulo">${textoBono(b)}</p>
    <div class="seccion"><div class="chips">${chip("todas", "Todas")}${chip("barre", "Barre")}${chip("pilates", "Pilates")}${chip("yoga", "Yoga")}</div></div>
    <div class="seccion" style="margin-top:14px">${tiraDias(e.dia, dias, "diaClases", { marcar: (d) => sesionesDelDia(d).some((s) => app.estado.reservas.has(s.clave)) })}</div>
    <div class="seccion">
      <h2 class="seccion-titulo">${fechaLarga(elegido)}</h2>
      ${sesiones.length ? h`<div class="lista mt-12">${sesiones.map((s) => h`<div class="fila">
          <span class="clase-hora">${s.hora}<small>${DURACION} min</small></span>
          <span class="fila-cuerpo"><span class="fila-titulo">${s.nombre}</span><span class="fila-sub">con ${s.profe}</span>${textoPlazas(app, s)}</span>
          ${botonClase(app, s)}
        </div>`)}</div>`
        : h`<p class="vacio">${cerrado(elegido) ? (diaSemana(elegido) === 7 ? "Los domingos descansamos." : "Festivo: el club está cerrado.") : "Ese día no hay clases de este tipo."}</p>`}
      <p class="nota mt-12">Puedes cancelar hasta 2 horas antes y la clase vuelve a tu bono.</p>
    </div>`;
}

function wellness(_p, app) {
  const c = app.estado.cita;
  const grupos = [...new Set(SERVICIOS.map((s) => s.grupo))];
  return h`${barraRaiz(app, { campana: true, puntoCampana: AVISOS.some((a) => !app.estado.leidos.has(a.id)) })}
    <h1 class="titulo-grande">Wellness</h1>
    <div class="seccion">
      <div class="foto" style="background-image:url(${FOTO_WELLNESS});min-height:200px" role="img" aria-label="Cabina de masajes de Buda Club">
        <span class="foto-texto"><span class="foto-titulo">Reserva tu cita</span><span class="foto-sub">Con Lucía o Sara, de lunes a sábado</span></span>
      </div>
    </div>
    ${c ? h`<div class="seccion">
      <h2 class="seccion-titulo">Tu cita</h2>
      <div class="lista mt-12"><button class="fila" type="button" data-accion="verCita">
        <span class="fila-icono ok">${icono("check")}</span>
        <span class="fila-cuerpo"><span class="fila-titulo">${SERVICIOS.find((x) => x.id === c.servicio).nombre}</span><span class="fila-sub">${cuando(c.fecha)} · ${c.hora} · con ${PROFESIONALES[c.profesional].nombre} · pagada</span></span>
        ${icono("derecha")}
      </button></div>
    </div>` : ""}
    ${grupos.map((g) => h`<div class="seccion">
      <h2 class="seccion-titulo">${g}</h2>
      <div class="lista mt-12">${SERVICIOS.filter((s) => s.grupo === g).map((s) => h`<button class="fila" type="button" data-ir="cita/${s.id}">
        <span class="fila-cuerpo"><span class="fila-titulo">${s.nombre}</span><span class="fila-sub">${s.min} min · con ${s.quien.map((q) => PROFESIONALES[q].nombre).join(" o ")}</span></span>
        <span class="fila-fin"><span class="servicio-precio">${euros(s.precio)}</span>${icono("derecha")}</span>
      </button>`)}</div>
    </div>`)}`;
}

function cita(id, app) {
  const s = SERVICIOS.find((x) => x.id === id);
  if (!s) return wellness("", app);
  const f = app.estado.formCita;
  if (f.servicio !== id) Object.assign(f, { servicio: id, quien: s.quien.length > 1 ? "cualquiera" : s.quien[0], dia: iso(primerDiaAbierto()), hora: null });
  const c = app.estado.cita;
  if (c && c.servicio === id && c.recien) return citaConfirmada(app, s, c);
  const dias = Array.from({ length: 14 }, (_, i) => sumarDias(hoy(), i));
  const d = deIso(f.dia);
  const quienes = f.quien === "cualquiera" ? s.quien : [f.quien];
  const libre = (hora) => quienes.some((q) => horaLibre(app, d, q, hora));
  const horas = cerrado(d) ? [] : diaSemana(d) === 6 ? HORAS_CABINA.slice(0, 4) : HORAS_CABINA;
  const seg = (q, texto) => h`<button type="button" aria-pressed="${String(f.quien === q)}" data-accion="citaQuien" data-valor="${q}">${texto}</button>`;
  return h`${barraDetalle("Wellness")}
    <h1 class="titulo-grande">${s.nombre}</h1>
    <p class="subtitulo">${s.min} min · ${euros(s.precio)}</p>
    ${s.quien.length > 1 ? h`<div class="seccion"><h2 class="seccion-titulo">Con quién</h2><div class="segmentado mt-12">${seg("cualquiera", "Me da igual")}${s.quien.map((q) => seg(q, PROFESIONALES[q].nombre))}</div></div>`
      : h`<div class="seccion"><p class="texto-2">Con ${PROFESIONALES[s.quien[0]].nombre}, en la ${PROFESIONALES[s.quien[0]].cabina.toLowerCase()}.</p></div>`}
    <div class="seccion"><h2 class="seccion-titulo">Día</h2><div class="mt-12">${tiraDias(f.dia, dias, "citaDia")}</div></div>
    <div class="seccion">
      <h2 class="seccion-titulo">Hora</h2>
      ${horas.length ? h`<div class="horas mt-12">${horas.map((hora) => h`<button class="hora" type="button" aria-pressed="${String(f.hora === hora)}" data-accion="citaHora" data-valor="${hora}" ${libre(hora) ? "" : h`disabled aria-label="${hora}, ocupada"`}>${hora}</button>`)}</div>`
        : h`<p class="vacio">${diaSemana(d) === 7 ? "Los domingos descansamos." : "Festivo: el club está cerrado."}</p>`}
    </div>
    <div class="seccion">
      <button class="boton ancho primario" type="button" data-accion="pagarCita" ${f.hora ? "" : h`disabled`}>${f.hora ? `Reservar y pagar ${euros(s.precio)}` : "Elige una hora"}</button>
      <p class="nota mt-8">Si cancelas con 24 horas de antelación, te devolvemos el dinero.</p>
    </div>`;
}

function citaConfirmada(app, s, c) {
  return h`${barraDetalle("Wellness")}
    <div class="seccion" style="text-align:center;margin-top:40px">
      <div class="procesando" style="padding:0"><div class="hecho-circulo">${icono("check")}</div></div>
      <h1 class="titulo-grande" style="margin:18px 0 6px">Tu cita está reservada</h1>
      <p class="texto-2">Te hemos enviado el justificante.</p>
    </div>
    <div class="seccion lista">
      <div class="fila"><span class="fila-icono">${icono("chispas")}</span><span class="fila-cuerpo"><span class="fila-sub">Servicio</span><span class="fila-titulo">${s.nombre} · ${s.min} min</span></span></div>
      <div class="fila"><span class="fila-icono">${icono("calendario")}</span><span class="fila-cuerpo"><span class="fila-sub">Cuándo</span><span class="fila-titulo">${fechaLarga(c.fecha)} · ${c.hora}</span></span></div>
      <div class="fila"><span class="fila-icono">${icono("persona")}</span><span class="fila-cuerpo"><span class="fila-sub">Con</span><span class="fila-titulo">${PROFESIONALES[c.profesional].nombre} · ${PROFESIONALES[c.profesional].cabina}</span></span></div>
      <div class="fila"><span class="fila-icono ok">${icono("check")}</span><span class="fila-cuerpo"><span class="fila-sub">Pagado</span><span class="fila-titulo">${euros(s.precio)} · ${c.metodo}</span></span></div>
    </div>
    <div class="seccion botones columna">
      <button class="boton ancho primario" type="button" data-accion="calendarioCita">${icono("calendarioMas")}Añadir al calendario</button>
      <button class="boton ancho" type="button" data-accion="volverWellness">Listo</button>
    </div>`;
}

function primerDiaConClases() {
  for (let i = 0; i < 10; i++) {
    const d = sumarDias(hoy(), i);
    if (sesionesDelDia(d).some((s) => !empezada(s))) return d;
  }
  return hoy();
}

function primerDiaAbierto() {
  for (let i = 0; i < 10; i++) {
    const d = sumarDias(hoy(), i);
    if (!cerrado(d) && (i > 0 || ahoraMin() < minutos("18:00"))) return d;
  }
  return hoy();
}

const RANKING_ANIO = [["Bea R.", 131], ["La de las 7:30", 118], ["Carmen G.", 97], [null, 86], ["Nuria", 84], ["Pili barre", 80], ["Sole", 77], ["Ana M.", 71], ["Rocío", 66], ["Elena V.", 63]];
const RANKING_MES = [["Bea R.", 13], ["La de las 7:30", 12], ["Nuria", 11], ["Carmen G.", 10], ["Sole", 9], ["Pili barre", 9], ["Ana M.", 8], ["Elena V.", 7], ["Rocío", 6], ["Laura P.", 6]];

function ranking(_p, app) {
  const r = app.estado.ranking;
  const anio = app.estado.vistaRanking === "anio";
  const base = anio ? RANKING_ANIO : RANKING_MES;
  const filas = base.map(([apodo, n]) => ({ apodo: apodo ?? r.apodo, n, yo: apodo === null }));
  if (!anio) filas.push({ apodo: r.apodo, n: HECHAS_MES, yo: true, puesto: 23 });
  const visibles = filas.filter((x) => r.visible || !x.yo);
  const [a, b, c] = visibles;
  const seg = (id, texto) => h`<button type="button" aria-pressed="${String(app.estado.vistaRanking === id)}" data-accion="vistaRanking" data-valor="${id}">${texto}</button>`;
  return h`${barraDetalle("Inicio")}
    <h1 class="titulo-grande">Ranking</h1>
    <p class="subtitulo">Por clases hechas. Solo sale quien quiere, con el apodo que elige.</p>
    <div class="seccion"><div class="segmentado">${seg("anio", String(hoy().getFullYear()))}${seg("mes", capitalMes())}</div></div>
    <div class="seccion podio">
      ${[b, a, c].map((x, i) => h`<div><span>${["2ª", "1ª", "3ª"][i]}</span><strong>${x.n}</strong><span>${x.apodo}</span></div>`)}
    </div>
    <div class="lista" style="margin:10px 20px 0">${visibles.slice(3).map((x, i) => h`<div class="fila ${x.yo ? "yo" : ""}">
      <span class="puesto">${x.puesto || i + 4}</span>
      <span class="fila-cuerpo"><span class="fila-titulo">${x.apodo}${x.yo ? " (tú)" : ""}</span></span>
      <span class="fila-fin">${x.n} clases</span>
    </div>`)}</div>
    <div class="seccion">
      <div class="lista">
        <div class="fila"><span class="fila-cuerpo"><span class="fila-titulo">Aparecer en el ranking</span><span class="fila-sub">Si lo quitas, nadie ve tus clases</span></span>${interruptor("visible", r.visible, "rankingVisible", "Aparecer en el ranking")}</div>
        <button class="fila" type="button" data-accion="cambiarApodo"><span class="fila-cuerpo"><span class="fila-titulo">Tu apodo</span><span class="fila-sub">${r.apodo}</span></span><span class="fila-fin">Cambiar${icono("derecha")}</span></button>
      </div>
    </div>`;
}

const capitalMes = () => { const m = fecha(hoy(), { month: "long" }); return m[0].toUpperCase() + m.slice(1); };

/* Resumen del año: historias como las de Instagram y una imagen para compartir */
const HISTORIAS = [
  { fondo: "", previo: "Marta, tu año en Buda", enorme: "86", texto: "clases. Son 4.300 minutos sudando." },
  { fondo: "crema", previo: "Tu clase", grande: "Pilates Mat Sculpt", texto: "34 veces este año, casi siempre con Irene." },
  { fondo: "arena", previo: "Tu hora", enorme: "18:00", texto: "Sobre todo los lunes y los miércoles." },
  { fondo: "gris", previo: "Tu mejor racha", enorme: "11", texto: "semanas seguidas sin faltar. Ahora llevas 7." },
  { fondo: "", final: true },
];

function wrapped(_p, app) {
  const n = Math.max(0, Math.min(HISTORIAS.length - 1, app.estado.historia));
  const x = HISTORIAS[n];
  const anio = hoy().getFullYear();
  return h`<div class="historia ${x.fondo}" role="dialog" aria-label="Tu ${anio} en Buda, ${n + 1} de ${HISTORIAS.length}">
    <div class="historia-barras" aria-hidden="true">${HISTORIAS.map((_, i) => h`<i class="${i < n ? "vista" : i === n ? "actual" : ""}"><b></b></i>`)}</div>
    <div class="historia-cabeza"><span class="marca"></span><button type="button" data-accion="cerrarHistoria" aria-label="Cerrar">${icono("x")}</button></div>
    <button class="historia-toque atras" type="button" data-paso="-1" aria-label="Anterior"></button>
    ${x.final ? "" : h`<button class="historia-toque adelante" type="button" data-paso="1" aria-label="Siguiente"></button>`}
    <div class="historia-cuerpo">
      ${x.final ? h`
        <small>Tu ${anio} en Buda</small>
        <div class="resumen-anio">
          <div><span>Clases</span><strong>86</strong></div>
          <div><span>Minutos</span><strong>4.300</strong></div>
          <div><span>Tu clase</span><strong>Mat Sculpt</strong></div>
          <div><span>Tu hora</span><strong>18:00</strong></div>
          <div><span>Mejor racha</span><strong>11 semanas</strong></div>
          <div><span>Ranking</span><strong>4ª del club</strong></div>
        </div>`
        : h`<small>${x.previo}</small>${x.enorme ? h`<span class="enorme">${x.enorme}</span>` : h`<span class="grande">${x.grande}</span>`}<p>${x.texto}</p>`}
    </div>
    ${x.final ? h`<div class="historia-pie">
      <button class="boton ancho claro" type="button" data-accion="compartirResumen">${icono("compartir")}Compartir en Instagram</button>
      <button class="boton ancho contorno" type="button" data-accion="guardarResumen" style="color:#fff;box-shadow:inset 0 0 0 1.5px #fff">${icono("descargar")}Guardar imagen</button>
    </div>` : ""}
  </div>`;
}

/* Como en Instagram: pasan solas, un toque a la derecha avanza y a la izquierda vuelve,
   el dedo apoyado pausa y deslizar hacia abajo cierra. */
function historias(app) {
  const { raiz } = app;
  const paso = (d) => {
    const n = Math.max(0, app.estado.historia + d);
    if (n >= HISTORIAS.length) return;
    app.estado.historia = n;
    app.refrescar();
  };
  const cerrar = () => app.ir("/clienta/inicio", { reemplazar: true });
  let dedo = null;
  raiz.addEventListener("pointerdown", (e) => {
    const el = e.target.closest(".historia");
    if (!el || !e.isPrimary || e.target.closest("button:not(.historia-toque)")) return;
    el.setPointerCapture(e.pointerId);
    el.classList.add("pausada");
    dedo = { el, x: e.clientX, y: e.clientY, t: e.timeStamp };
  });
  raiz.addEventListener("pointermove", (e) => {
    if (!dedo) return;
    const dy = Math.max(0, e.clientY - dedo.y);
    dedo.el.style.transition = "none";
    dedo.el.style.transform = dy ? `translateY(${dy}px) scale(${1 - Math.min(dy, 400) / 2000})` : "";
  });
  const soltar = (e) => {
    if (!dedo) return;
    const { el, x, y, t } = dedo;
    dedo = null;
    const dx = e.clientX - x;
    const dy = e.clientY - y;
    if (e.type === "pointerup" && dy > 100) return cerrar();
    el.style.transition = "transform 0.2s ease-out";
    el.style.transform = "";
    el.classList.remove("pausada");
    if (e.type === "pointerup" && Math.hypot(dx, dy) < 10 && e.timeStamp - t < 300) {
      const r = el.getBoundingClientRect();
      paso(e.clientX < r.left + r.width / 3 ? -1 : 1);
    }
  };
  raiz.addEventListener("pointerup", soltar);
  raiz.addEventListener("pointercancel", soltar);
  // Con teclado o lector de pantalla se usan los botones de los lados (el toque ya lo resuelve soltar).
  raiz.addEventListener("click", (e) => {
    const b = e.target.closest(".historia-toque");
    if (b && e.detail === 0) paso(Number(b.dataset.paso));
  });
  raiz.addEventListener("animationend", (e) => { if (e.target.matches(".historia .actual b")) paso(1); });
  addEventListener("keydown", (e) => {
    if (!raiz.querySelector(".historia")) return;
    if (e.key === "ArrowRight") paso(1);
    else if (e.key === "ArrowLeft") paso(-1);
    else if (e.key === "Escape") cerrar();
  });
  document.addEventListener("visibilitychange", () => raiz.querySelector(".historia")?.classList.toggle("pausada", document.hidden));
}

async function imagenResumen() {
  await Promise.all([document.fonts.load("400 60px Alata"), document.fonts.load("600 40px Inter"), document.fonts.load("800 200px Inter")]);
  const lienzo = Object.assign(document.createElement("canvas"), { width: 1080, height: 1920 });
  const g = lienzo.getContext("2d");
  const fondo = g.createRadialGradient(1080, 0, 100, 1080, 0, 2100);
  fondo.addColorStop(0, "#7a90a8");
  fondo.addColorStop(0.45, "#5b6f87");
  fondo.addColorStop(1, "#404a57");
  g.fillStyle = fondo;
  g.fillRect(0, 0, 1080, 1920);
  const b = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = "../assets/buda/b.png"; });
  const tenida = (color) => {
    const capa = Object.assign(document.createElement("canvas"), { width: b.width, height: b.height });
    const cg = capa.getContext("2d");
    cg.drawImage(b, 0, 0);
    cg.globalCompositeOperation = "source-in";
    cg.fillStyle = color;
    cg.fillRect(0, 0, b.width, b.height);
    return capa;
  };
  g.drawImage(tenida("rgba(255,255,255,0.13)"), 520, 1180, 760, 760 * (b.height / b.width));
  g.drawImage(tenida("#fff"), 90, 130, 70, 70 * (b.height / b.width));
  g.fillStyle = "#fff";
  g.font = "400 60px Alata";
  g.fillText(`Mi ${hoy().getFullYear()} en Buda Club`, 90, 330);
  g.font = "800 260px Inter";
  g.fillText("86", 76, 600);
  g.font = "600 42px Inter";
  g.fillText("clases · 4.300 minutos", 90, 690);
  const datos = [["Mi clase", "Pilates Mat Sculpt"], ["Mi hora", "18:00"], ["Mejor racha", "11 semanas"], ["Ranking", "4ª del club"]];
  datos.forEach(([k, v], i) => {
    const y = 880 + i * 170;
    g.globalAlpha = 0.85;
    g.font = "600 40px Inter";
    g.fillText(k, 90, y);
    g.globalAlpha = 1;
    g.font = "700 72px Inter";
    g.fillText(v, 90, y + 84);
  });
  g.font = "600 38px Inter";
  g.globalAlpha = 0.9;
  g.fillText("budaclub.es", 90, 1810);
  return new Promise((r) => lienzo.toBlob(r, "image/png"));
}

function perfil(_p, app) {
  const b = bono(app);
  const sig = app.estado.planSiguiente && PLANES.find((p) => p.id === app.estado.planSiguiente);
  return h`${barraRaiz(app, { campana: true, puntoCampana: AVISOS.some((a) => !app.estado.leidos.has(a.id)) })}
    <div class="perfil-cabeza"><h1 class="titulo-grande">Marta Sánchez</h1><p class="subtitulo">Socia desde marzo de 2024</p></div>
    <div class="seccion">
      <h2 class="seccion-titulo">Tu plan</h2>
      <div class="lista mt-12">
        <div class="fila"><span class="fila-icono">${icono("estrella")}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">${b.plan.nombre} · ${euros(b.plan.precio)} al mes</span><span class="fila-sub">${app.estado.pausaEnero ? "Enero en pausa: no se cobra" : sig ? `Desde enero, ${sig.nombre} · ${euros(sig.precio)}` : `${b.plan.detalle} · se renueva el día 1`}</span></span></div>
        <button class="fila" type="button" data-accion="cambiarPlan"><span class="fila-icono">${icono("cambiar")}</span><span class="fila-cuerpo"><span class="fila-titulo">Cambiar o pausar el plan</span></span>${icono("derecha")}</button>
      </div>
    </div>
    <div class="seccion">
      <h2 class="seccion-titulo">Cómo pagas</h2>
      <div class="lista mt-12"><button class="fila" type="button" data-accion="formaPago">
        <span class="fila-icono">${icono(app.estado.metodo === "sepa" ? "banco" : "tarjeta")}</span>
        <span class="fila-cuerpo"><span class="fila-titulo">${app.estado.metodo === "sepa" ? "Domiciliación bancaria" : "Tarjeta"}</span><span class="fila-sub">${app.estado.metodo === "sepa" ? "ES76 ···· ···· 3302" : "Visa ···· 4242"}</span></span>
        <span class="fila-fin">Cambiar${icono("derecha")}</span>
      </button></div>
    </div>
    <div class="seccion">
      <div class="seccion-cabeza"><h2 class="seccion-titulo">Pagos y justificantes</h2><button class="enlace" type="button" data-ir="pagos">Ver todos</button></div>
      ${listaPagos(app, app.estado.pagos, { limite: 3 })}
    </div>
    <div class="seccion"><div class="lista">
      <button class="fila" type="button" data-ir="/clienta/ranking"><span class="fila-icono">${icono("trofeo")}</span><span class="fila-cuerpo"><span class="fila-titulo">Ranking</span><span class="fila-sub">${app.estado.ranking.visible ? `Apareces como «${app.estado.ranking.apodo}»` : "No apareces"}</span></span>${icono("derecha")}</button>
      <button class="fila" type="button" data-ir="preferencias"><span class="fila-icono">${icono("campana")}</span><span class="fila-cuerpo"><span class="fila-titulo">Avisos</span><span class="fila-sub">Qué te llega al móvil y al correo</span></span>${icono("derecha")}</button>
      <button class="fila" type="button" data-accion="cambiarPerfil"><span class="fila-icono">${icono("cambiar")}</span><span class="fila-cuerpo"><span class="fila-titulo">Cambiar de perfil</span><span class="fila-sub">Socia o dirección</span></span>${icono("derecha")}</button>
    </div></div>`;
}

function hojaPlan(app) {
  const actual = app.estado.planSiguiente || app.estado.plan;
  return h`<h2>Tu plan</h2>
    <p class="nota">El cambio se aplica desde el próximo mes. Este mes sigues con tu bono.</p>
    <div class="lista mt-16" role="radiogroup" aria-label="Plan">${PLANES.map((p) => h`<button class="fila" type="button" role="radio" aria-checked="${String(actual === p.id)}" data-accion="elegirPlan" data-valor="${p.id}">
      <span class="fila-cuerpo"><span class="fila-titulo">${p.nombre} · ${euros(p.precio)} al mes</span><span class="fila-sub">${p.detalle}</span></span><span class="radio"></span></button>`)}</div>
    <div class="lista mt-16"><div class="fila">
      <span class="fila-cuerpo"><span class="fila-titulo">Pausar enero</span><span class="fila-sub">Por viaje o lesión. Ese mes no se cobra.</span></span>
      ${interruptor("pausa", app.estado.pausaEnero, "pausarEnero", "Pausar enero")}
    </div></div>`;
}

function hojaClase(app, s) {
  const reservada = app.estado.reservas.has(s.clave);
  const enEspera = app.estado.espera.has(s.clave);
  const n = libres(app, s);
  const faltan = minutos(s.hora) - ahoraMin();
  const tarde = iso(s.fecha) === iso(hoy()) && faltan < 120;
  return h`<h2>${s.nombre}</h2>
    <p class="nota">${fechaLarga(s.fecha)} · ${s.hora} · ${DURACION} min · con ${s.profe}</p>
    <div class="lista mt-16">
      <div class="fila"><span class="fila-icono">${icono("usuarios")}</span><span class="fila-cuerpo"><span class="fila-titulo">${apuntadas(app, s)} de ${PLAZAS} plazas ocupadas</span><span class="fila-sub">${n > 0 ? (n === 1 ? "Queda 1 libre" : `Quedan ${n} libres`) : `Completa${s.espera ? ` · ${s.espera} en lista de espera` : ""}`}</span></span></div>
      <div class="fila"><span class="fila-icono">${icono("pin")}</span><span class="fila-cuerpo"><span class="fila-titulo">Sala principal</span><span class="fila-sub">C/ Joaquina Santander, 46</span></span></div>
    </div>
    ${reservada ? h`
      <button class="boton ancho mt-24" type="button" data-accion="calendarioClase" data-valor="${s.clave}">${icono("calendarioMas")}Añadir al calendario</button>
      <button class="boton ancho peligro mt-8" type="button" data-accion="cancelarReserva" data-valor="${s.clave}">Cancelar reserva</button>
      <p class="nota mt-8">${tarde ? "Faltan menos de 2 horas: si cancelas, la clase cuenta como hecha." : "La clase vuelve a tu bono."}</p>`
    : enEspera ? h`
      <p class="mt-16">Estás en la lista de espera. Si alguien cancela, te llega un aviso y tienes 1 hora para aceptarla.</p>
      <button class="boton ancho mt-16" type="button" data-accion="salirEspera" data-valor="${s.clave}">Salir de la lista</button>`
    : n > 0 ? h`<button class="boton ancho primario mt-24" type="button" data-accion="reservar" data-valor="${s.clave}">Reservar</button>`
    : h`<button class="boton ancho primario mt-24" type="button" data-accion="apuntarEspera" data-valor="${s.clave}">Avisarme si queda sitio</button>`}`;
}

/* ---------- Dirección ---------- */

function ultimoDiaAbierto() {
  for (let i = 1; i < 10; i++) if (!cerrado(sumarDias(hoy(), -i))) return sumarDias(hoy(), -i);
  return sumarDias(hoy(), -1);
}
const DIA_FALTAS = ultimoDiaAbierto();
const textoDiaFaltas = iso(DIA_FALTAS) === iso(sumarDias(hoy(), -1)) ? "ayer" : `el ${fecha(DIA_FALTAS, { weekday: "long" })}`;
const NO_VINIERON = ["Paula Navarro", "Raquel Rubio", "Inés Serrano"].map((nombre, i) => {
  const s = sesionesDelDia(DIA_FALTAS);
  const x = s[i % s.length];
  return { id: `n${i}`, nombre, clase: `${x.nombre} · ${x.hora}` };
});
const CADUCAN = [{ nombre: "Elena Díaz", quedan: 3 }, { nombre: "Cristina Gil", quedan: 2 }, { nombre: "Teresa López", quedan: 2 }, { nombre: "Ana Torres", quedan: 1 }, { nombre: "Sonia Ortega", quedan: 1 }];

function diaConClases() {
  for (let i = 0; i < 10; i++) {
    const d = sumarDias(hoy(), i);
    const lista = sesionesDelDia(d).filter((s) => i > 0 || !empezada(s));
    if (lista.length) return { d, lista };
  }
  return { d: hoy(), lista: [] };
}

function hoyDireccion(_p, app) {
  const r = resumenCobros(app);
  const { d, lista } = diaConClases();
  const titulo = iso(d) === iso(hoy()) ? "Clases de hoy" : iso(d) === iso(sumarDias(hoy(), 1)) ? "Clases de mañana" : `Clases del ${fecha(d, { weekday: "long" })}`;
  const semana = siguientes(7);
  const ocup = Math.round((semana.reduce((s, x) => s + apuntadas(app, x), 0) / (semana.length * PLAZAS)) * 100);
  const perdonadas = app.estado.perdonadas.size;
  return h`${barraRaiz(app)}
    <h1 class="titulo-grande">Hoy</h1>
    <p class="subtitulo">${fechaLarga(hoy())}</p>
    <div class="seccion"><div class="kpis">
      <button class="tarjeta kpi" type="button" data-ir="cobros"><span class="kpi-pie">Cobrado en ${fecha(hoy(), { month: "long" })}</span><span class="cifra">${euros(r.cobrado)}</span>${progreso(r.cobrado, r.total)}<span class="kpi-pie">de ${euros(r.total)} previstos</span></button>
      <div class="tarjeta kpi"><span class="kpi-pie">Socias activas</span><span class="cifra">214</span><span class="kpi-pie">9 altas y 2 bajas este mes</span></div>
      <div class="tarjeta kpi"><span class="kpi-pie">Clases esta semana</span><span class="cifra">${ocup} %</span>${progreso(ocup, 100)}<span class="kpi-pie">de ocupación · ${semana.length} clases</span></div>
    </div></div>
    <div class="seccion">
      <h2 class="seccion-titulo">Para hoy</h2>
      <div class="lista mt-12">
        ${r.n.devuelto ? h`<button class="fila" type="button" data-accion="irDevueltos"><span class="fila-icono error">${icono("alerta")}</span><span class="fila-cuerpo"><span class="fila-titulo">${r.n.devuelto} ${r.n.devuelto === 1 ? "recibo devuelto" : "recibos devueltos"}</span><span class="fila-sub">${euros(r.devuelto)} que el banco no ha pagado</span></span>${icono("derecha")}</button>` : ""}
        <button class="fila" type="button" data-accion="verNoVinieron"><span class="fila-icono aviso">${icono("puerta")}</span><span class="fila-cuerpo"><span class="fila-titulo">${NO_VINIERON.length - perdonadas} no vinieron ${textoDiaFaltas}</span><span class="fila-sub">Reservaron y no avisaron: la clase se descuenta</span></span>${icono("derecha")}</button>
        <button class="fila" type="button" data-accion="verCaducan"><span class="fila-icono">${icono("reloj")}</span><span class="fila-cuerpo"><span class="fila-titulo">${CADUCAN.length} bonos con clases sin usar</span><span class="fila-sub">${app.estado.avisadasCaducan ? "Ya les has avisado" : `Caducan el ${diaYMes(new Date(hoy().getFullYear(), hoy().getMonth() + 1, 0))}`}</span></span>${icono("derecha")}</button>
      </div>
    </div>
    <div class="seccion">
      <h2 class="seccion-titulo">${titulo}</h2>
      <div class="lista mt-12">${lista.map((s) => h`<button class="fila" type="button" data-ir="clase-admin/${s.clave}">
        <span class="clase-hora">${s.hora}</span>
        <span class="fila-cuerpo"><span class="fila-titulo">${s.nombre}</span><span class="fila-sub">${s.profe}${s.espera && libres(app, s) <= 0 ? h` · <span style="color:var(--aviso)">${s.espera} en espera</span>` : ""}</span></span>
        <span class="ocupacion">${progreso(apuntadas(app, s), PLAZAS, libres(app, s) <= 0 ? "lleno" : "")}<span>${apuntadas(app, s)}/${PLAZAS}</span></span>
      </button>`)}</div>
    </div>`;
}

function claseAdmin(clave, app) {
  const s = sesionPorClave(clave);
  if (!s) return hoyDireccion("", app);
  return pantallaClaseAdmin(app, {
    clave: s.clave, volver: "Hoy", nombre: s.nombre,
    sub: `${fechaLarga(s.fecha)} · ${s.hora} · ${s.profe}`,
    plazas: PLAZAS, espera: libres(app, s) <= 0 ? s.espera : 0, alumnos: alumnasDe(app, s),
  });
}

function agenda(_p, app) {
  const e = app.estado.agenda;
  const dias = Array.from({ length: 14 }, (_, i) => sumarDias(hoy(), i));
  const d = deIso(e.dia);
  const sabado = diaSemana(d) === 6;
  const inicioMin = minutos("10:00");
  const horas = sabado ? 4 : 10;
  const columnas = Object.entries(PROFESIONALES).map(([id, p]) => ({ id, ...p, citas: citasDelDia(app, d, id) }));
  const huecos = sabado ? 4 : 8;
  const ocupadas = columnas.reduce((s, c) => s + c.citas.length, 0);
  const ingresos = columnas.reduce((s, c) => s + c.citas.reduce((t, x) => t + x.servicio.precio, 0), 0);
  return h`${barraRaiz(app)}
    <h1 class="titulo-grande">Cabinas</h1>
    <p class="subtitulo">Masajes y estética</p>
    <div class="seccion" style="margin-top:16px">${tiraDias(e.dia, dias, "diaAgenda")}</div>
    ${cerrado(d) ? h`<p class="vacio seccion">${diaSemana(d) === 7 ? "Domingo: cerrado." : "Festivo: cerrado."}</p>` : h`
    <div class="seccion metricas tres">
      <div class="tarjeta"><span class="cifra cifra-grande">${ocupadas}</span><span class="pequeno texto-2">citas</span></div>
      <div class="tarjeta"><span class="cifra cifra-grande">${Math.round((ocupadas / (huecos * 2)) * 100)} %</span><span class="pequeno texto-2">ocupado</span></div>
      <div class="tarjeta"><span class="cifra cifra-grande">${euros(ingresos)}</span><span class="pequeno texto-2">en citas</span></div>
    </div>
    <div class="seccion">
      <div class="agenda" style="--horas:${horas}">
        <div class="agenda-cabeza"><span></span>${columnas.map((c) => h`<span>${c.nombre} · ${c.cabina}</span>`)}</div>
        <div class="agenda-horas">${Array.from({ length: horas }, (_, i) => h`<span>${10 + i}:00</span>`)}</div>
        ${columnas.map((c) => h`<div class="agenda-col">
          ${sabado ? "" : h`<div style="position:absolute;left:0;right:0;top:${4 * 56}px;height:${2 * 56}px;border-radius:8px;background:repeating-linear-gradient(-45deg,transparent 0 6px,var(--linea) 6px 7px)" aria-hidden="true"></div>`}
          ${c.citas.map((x) => {
            const top = ((minutos(x.hora) - inicioMin) / 60) * 56 + 2;
            const alto = (x.servicio.min / 60) * 56 - 4;
            return h`<button class="cita ${x.nueva ? "nueva" : x.pagada ? "pagada" : ""}" type="button" style="top:${top}px;height:${alto}px" data-accion="verCitaAdmin" data-valor="${c.id}|${x.hora}">
              <strong>${x.clienta.split(" ")[0]}</strong><span>${x.servicio.nombre}</span></button>`;
          })}
        </div>`)}
      </div>
      <div class="leyenda-agenda mt-12 nota">Azul: pagada en la app · Claro: paga en el club${app.estado.cita ? " · Arena: reservada hace un momento" : ""}</div>
    </div>`}`;
}

/* ---------- Acciones ---------- */

const acciones = {
  ...accionesComunes,
  filtroClases: (v, _el, app) => { app.estado.reservar.filtro = v; app.refrescar(); },
  diaClases: (v, _el, app) => { app.estado.reservar.dia = v; app.refrescar(); },
  verClase: (clave, _el, app) => app.hoja(hojaClase(app, sesionPorClave(clave))),
  reservar: (clave, _el, app) => {
    const s = sesionPorClave(clave);
    const b = bono(app);
    if (b.plan.clases < 50 && b.libres <= 0 && s.fecha.getMonth() === hoy().getMonth()) {
      app.hoja(h`<h2>Has usado tu bono de este mes</h2>
        <p class="nota">Puedes pagar esta clase suelta o pasarte a Ilimitado desde el mes que viene.</p>
        <button class="boton ancho primario mt-24" type="button" data-accion="claseSuelta" data-valor="${clave}">Pagar clase suelta · ${euros(CLASE_SUELTA)}</button>
        <button class="boton ancho mt-8" type="button" data-accion="cambiarPlan">Ver planes</button>`);
      return;
    }
    app.estado.reservas.add(clave);
    app.cerrarHoja();
    app.refrescar();
    const quedan = bono(app);
    app.toast(quedan.plan.clases > 50 ? `Reservada: ${s.nombre}, ${cuando(s.fecha).toLowerCase()} a las ${s.hora}.` : `Reservada. Te ${quedan.libres === 1 ? "queda 1 clase" : `quedan ${quedan.libres} clases`} este mes.`);
  },
  claseSuelta: (clave, _el, app) => {
    const s = sesionPorClave(clave);
    app.pagar({
      concepto: `Clase suelta · ${s.nombre}`,
      importe: CLASE_SUELTA,
      alPagar: (metodo) => {
        app.estado.reservas.add(clave);
        app.estado.pagos.unshift({ id: `p-${Date.now()}`, concepto: `Clase suelta · ${s.nombre}`, fecha: new Date(), importe: CLASE_SUELTA, metodo, numero: `B-2026-${2400 + app.estado.pagos.length}` });
        app.refrescar();
        app.toast("Pagada y reservada.");
      },
    });
  },
  cancelarReserva: (clave, _el, app) => {
    app.estado.reservas.delete(clave);
    app.cerrarHoja();
    app.refrescar();
    app.toast("Reserva cancelada. La clase vuelve a tu bono.");
  },
  apuntarEspera: (clave, _el, app) => {
    app.estado.espera.add(clave);
    app.cerrarHoja();
    app.refrescar();
    app.toast("Te avisamos si queda un sitio.");
  },
  salirEspera: (clave, _el, app) => {
    app.estado.espera.delete(clave);
    app.cerrarHoja();
    app.refrescar();
    app.toast("Ya no estás en la lista de espera.");
  },
  calendarioClase: (clave, _el, app) => {
    const s = sesionPorClave(clave);
    const inicio = new Date(s.fecha);
    inicio.setHours(...s.hora.split(":").map(Number));
    anadirCalendario({ titulo: `${s.nombre} · Buda Club`, inicio, minutosDuracion: DURACION, lugar: app.negocio.direccion });
  },
  citaQuien: (v, _el, app) => { Object.assign(app.estado.formCita, { quien: v, hora: null }); app.refrescar(); },
  citaDia: (v, _el, app) => { Object.assign(app.estado.formCita, { dia: v, hora: null }); app.refrescar(); },
  citaHora: (v, _el, app) => { app.estado.formCita.hora = v; app.refrescar(); },
  pagarCita: (_v, _el, app) => {
    const f = app.estado.formCita;
    const s = SERVICIOS.find((x) => x.id === f.servicio);
    const d = deIso(f.dia);
    const profesional = f.quien === "cualquiera" ? s.quien.find((q) => horaLibre(app, d, q, f.hora)) : f.quien;
    app.pagar({
      concepto: `${s.nombre} · ${fechaLarga(d)} · ${f.hora}`,
      importe: s.precio,
      alPagar: (metodo) => {
        app.estado.cita = { servicio: s.id, fecha: d, hora: f.hora, profesional, metodo, recien: true };
        app.estado.pagos.unshift({ id: `p-${Date.now()}`, concepto: s.nombre, fecha: new Date(), importe: s.precio, metodo, numero: `B-2026-${2400 + app.estado.pagos.length}`, detalle: `${fechaLarga(d)} · ${f.hora} · con ${PROFESIONALES[profesional].nombre}` });
        app.refrescar();
      },
    });
  },
  calendarioCita: (_v, _el, app) => {
    const c = app.estado.cita;
    const s = SERVICIOS.find((x) => x.id === c.servicio);
    const inicio = new Date(c.fecha);
    inicio.setHours(...c.hora.split(":").map(Number));
    anadirCalendario({ titulo: `${s.nombre} · Buda Club`, inicio, minutosDuracion: s.min, lugar: app.negocio.direccion });
  },
  volverWellness: (_v, _el, app) => {
    app.estado.cita.recien = false;
    app.estado.formCita.servicio = null;
    app.ir("/clienta/wellness");
  },
  verCita: (_v, _el, app) => {
    const c = app.estado.cita;
    const s = SERVICIOS.find((x) => x.id === c.servicio);
    app.hoja(h`<h2>${s.nombre}</h2>
      <p class="nota">${fechaLarga(c.fecha)} · ${c.hora} · ${s.min} min · con ${PROFESIONALES[c.profesional].nombre} en la ${PROFESIONALES[c.profesional].cabina.toLowerCase()}</p>
      <button class="boton ancho mt-24" type="button" data-accion="calendarioCita">${icono("calendarioMas")}Añadir al calendario</button>
      <button class="boton ancho peligro mt-8" type="button" data-accion="cancelarCita">Cancelar cita</button>
      <p class="nota mt-8">Si cancelas con 24 horas de antelación, te devolvemos los ${euros(s.precio)}.</p>`);
  },
  cancelarCita: (_v, _el, app) => {
    app.estado.cita = null;
    app.estado.formCita.servicio = null;
    app.cerrarHoja();
    app.refrescar();
    app.toast("Cita cancelada. Te devolvemos el dinero.");
  },
  vistaRanking: (v, _el, app) => { app.estado.vistaRanking = v; app.refrescar(); },
  rankingVisible: (_v, el, app) => {
    app.estado.ranking.visible = el.checked;
    app.refrescar();
    app.toast(el.checked ? `Apareces como «${app.estado.ranking.apodo}».` : "Ya no apareces en el ranking.");
  },
  cambiarApodo: (_v, _el, app) => app.hoja(h`<h2>Tu apodo</h2>
    <p class="nota">Es lo único que ven las demás. Mejor que no sea tu nombre completo.</p>
    <label class="campo"><span>Apodo</span><input name="apodo" value="${app.estado.ranking.apodo}" maxlength="18" autocomplete="off"></label>
    <button class="boton ancho primario mt-24" type="button" data-accion="guardarApodo">Guardar</button>`),
  guardarApodo: (_v, _el, app) => {
    const v = app.raiz.querySelector('.hoja [name="apodo"]')?.value.trim();
    if (!v) { app.toast("Escribe un apodo."); return; }
    app.estado.ranking.apodo = v;
    app.cerrarHoja();
    app.refrescar();
    app.toast(`Ahora eres «${v}».`);
  },
  abrirResumen: (_v, _el, app) => { app.estado.historia = 0; app.ir("/clienta/wrapped"); },
  cerrarHistoria: (_v, _el, app) => app.ir("/clienta/inicio", { reemplazar: true }),
  compartirResumen: async (_v, _el, app) => {
    const blob = await imagenResumen();
    const archivo = new File([blob], `mi-${hoy().getFullYear()}-en-buda.png`, { type: "image/png" });
    if (navigator.canShare?.({ files: [archivo] })) {
      try { await navigator.share({ files: [archivo], title: `Mi ${hoy().getFullYear()} en Buda Club` }); } catch { /* cancelado */ }
    } else {
      descargar(blob, archivo.name);
      app.toast("Imagen guardada. Súbela a tu historia.");
    }
  },
  guardarResumen: async (_v, _el, app) => {
    descargar(await imagenResumen(), `mi-${hoy().getFullYear()}-en-buda.png`);
    app.toast("Imagen guardada.");
  },
  cambiarPlan: (_v, _el, app) => app.hoja(hojaPlan(app)),
  elegirPlan: (id, _el, app) => {
    app.estado.planSiguiente = id === app.estado.plan ? null : id;
    app.cambiarHoja(hojaPlan(app));
    app.refrescar();
    const p = PLANES.find((x) => x.id === id);
    app.toast(id === app.estado.plan ? `Sigues con ${p.nombre}.` : `Desde enero, ${p.nombre}.`);
  },
  pausarEnero: (_v, el, app) => {
    app.estado.pausaEnero = el.checked;
    app.refrescar();
    app.toast(el.checked ? "Enero en pausa. No se cobra." : "Enero activo.");
  },
  formaPago: (_v, _el, app) => {
    const op = (id, ic, titulo, sub) => h`<button class="fila" type="button" role="radio" aria-checked="${String(app.estado.metodo === id)}" data-accion="elegirFormaPago" data-valor="${id}">
      <span class="fila-icono">${icono(ic)}</span><span class="fila-cuerpo"><span class="fila-titulo">${titulo}</span><span class="fila-sub">${sub}</span></span><span class="radio"></span></button>`;
    app.hoja(h`<h2>Cómo pagas tu plan</h2>
      <p class="nota">El cambio se aplica desde el próximo cobro.</p>
      <div class="lista mt-16" role="radiogroup" aria-label="Forma de pago">${op("tarjeta", "tarjeta", "Tarjeta", "Visa ···· 4242")}${op("sepa", "banco", "Domiciliación bancaria", "ES76 ···· ···· 3302")}</div>`);
  },
  elegirFormaPago: (v, _el, app) => {
    app.estado.metodo = v;
    app.cerrarHoja();
    app.refrescar();
    app.toast(v === "sepa" ? "Desde enero, por domiciliación." : "Desde enero, con tu tarjeta.");
  },
  irDevueltos: (_v, _el, app) => { app.estado.filtroCobros = "devuelto"; app.ir("/direccion/cobros"); },
  verNoVinieron: (_v, _el, app) => app.hoja(hojaNoVinieron(app)),
  perdonar: (id, _el, app) => {
    app.estado.perdonadas.add(id);
    app.cambiarHoja(hojaNoVinieron(app));
    app.refrescar();
    app.toast("Perdonada: la clase vuelve a su bono.");
  },
  verCaducan: (_v, _el, app) => app.hoja(h`<h2>Bonos con clases sin usar</h2>
    <p class="nota">Caducan a fin de mes. Puedes recordárselo con un aviso.</p>
    <div class="lista mt-16">${CADUCAN.map((x) => h`<div class="fila"><span class="avatar">${iniciales(x.nombre)}</span><span class="fila-cuerpo"><span class="fila-titulo">${x.nombre}</span></span><span class="fila-fin">${x.quedan} ${x.quedan === 1 ? "clase" : "clases"}</span></div>`)}</div>
    <button class="boton ancho primario mt-24" type="button" data-accion="avisarCaducan" ${app.estado.avisadasCaducan ? h`disabled` : ""}>${app.estado.avisadasCaducan ? "Avisadas" : "Enviarles un aviso"}</button>`),
  avisarCaducan: (_v, _el, app) => {
    app.estado.avisadasCaducan = true;
    app.cerrarHoja();
    app.refrescar();
    app.toast(`Aviso enviado a ${CADUCAN.length} socias.`);
  },
  diaAgenda: (v, _el, app) => { app.estado.agenda.dia = v; app.refrescar(); },
  verCitaAdmin: (valor, _el, app) => {
    const [quien, hora] = valor.split("|");
    const x = citasDelDia(app, deIso(app.estado.agenda.dia), quien).find((c) => c.hora === hora);
    app.hoja(h`<h2>${x.clienta}</h2>
      <p class="nota">${x.servicio.nombre} · ${x.hora} · ${x.servicio.min} min · ${PROFESIONALES[quien].nombre}</p>
      <div class="lista mt-16"><div class="fila"><span class="fila-icono ${x.pagada ? "ok" : "aviso"}">${icono(x.pagada ? "check" : "efectivo")}</span><span class="fila-cuerpo"><span class="fila-titulo">${x.pagada ? `Pagada en la app · ${euros(x.servicio.precio)}` : `Paga en el club · ${euros(x.servicio.precio)}`}</span><span class="fila-sub">${x.pagada ? "Ya tiene su justificante" : "Márcala al cobrar y le llega el justificante"}</span></span></div></div>
      ${x.pagada ? h`<button class="boton ancho mt-24" type="button" data-accion="cerrarHoja">Listo</button>` : h`<button class="boton ancho primario mt-24" type="button" data-accion="cobrarCita">Marcar como pagada</button>`}`);
  },
  cobrarCita: (_v, _el, app) => { app.cerrarHoja(); app.toast("Pagada. Le hemos enviado el justificante."); },
};

function hojaNoVinieron(app) {
  return h`<h2>No vinieron ${textoDiaFaltas}</h2>
    <p class="nota">Reservaron y no avisaron, así que la clase se descuenta del bono. Si hubo un motivo, perdónala.</p>
    <div class="lista mt-16">${NO_VINIERON.map((x) => h`<div class="fila">
      <span class="avatar">${iniciales(x.nombre)}</span>
      <span class="fila-cuerpo"><span class="fila-titulo">${x.nombre}</span><span class="fila-sub">${x.clase}</span></span>
      ${app.estado.perdonadas.has(x.id) ? h`<span class="estado ok">Perdonada</span>` : h`<button class="boton pequeno" type="button" data-accion="perdonar" data-valor="${x.id}">Perdonar</button>`}
    </div>`)}</div>`;
}

function descargar(blob, nombre) {
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement("a"), { href: url, download: nombre });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ---------- Estado inicial ---------- */

function reservasIniciales() {
  const elegidas = [];
  const sculpt = siguientes(10, (s) => s.tipo === "sculpt" && s.base < PLAZAS && s.fecha > hoy());
  if (sculpt[0]) elegidas.push(sculpt[0]);
  const barre = siguientes(10, (s) => s.tipo === "barre" && s.base < PLAZAS && sculpt[0] && s.fecha > sculpt[0].fecha);
  if (barre[0]) elegidas.push(barre[0]);
  return new Set(elegidas.map((s) => s.clave));
}

const pago = (id, concepto, f, importe, metodo, numero, detalle) => ({ id, concepto, fecha: f, importe, metodo, numero, detalle });
const VISA = "Visa ···· 4242";

const estado = {
  titular: YO.nombre,
  plan: "b8",
  planSiguiente: null,
  pausaEnero: false,
  metodo: "tarjeta",
  reservas: reservasIniciales(),
  espera: new Set(),
  reservar: { filtro: "todas", dia: iso(primerDiaConClases()) },
  formCita: { servicio: null },
  cita: null,
  ranking: { visible: true, apodo: "Marta S." },
  vistaRanking: "anio",
  historia: 0,
  avisos: AVISOS,
  leidos: new Set(["taller", "barre"]),
  respuestas: {},
  pagos: [
    pago("p-dic", "Bono 8 · diciembre", new Date(2026, 11, 1), 59, VISA, "B-2026-2301", "8 clases de grupo"),
    pago("p-masaje", "Masaje relajante", new Date(2026, 10, 21), 45, "Apple Pay", "B-2026-2188", "Con Lucía · 50 min"),
    pago("p-nov", "Bono 8 · noviembre", new Date(2026, 10, 1), 59, VISA, "B-2026-2102", "8 clases de grupo"),
    pago("p-oct", "Bono 8 · octubre", new Date(2026, 9, 1), 59, VISA, "B-2026-1911", "8 clases de grupo"),
  ],
  tiposAviso: [
    { id: "reservas", nombre: "Reservas", ejemplo: "Recordatorio 2 horas antes y plazas libres" },
    { id: "pagos", nombre: "Pagos", ejemplo: "Cobros y justificantes" },
    { id: "club", nombre: "Novedades del club", ejemplo: "Horarios, talleres y clases nuevas" },
  ],
  prefs: { reservas: { movil: true, correo: false }, pagos: { movil: false, correo: true }, club: { movil: true, correo: false } },
  silencio: true,

  agenda: { dia: iso(primerDiaAbierto()) },
  perdonadas: new Set(),
  avisadasCaducan: false,
  mesCobros: capitalMes() + " de " + hoy().getFullYear(),
  cobros: [
    { id: "c1", nombre: "Laura Pérez", concepto: "Bono 8 · diciembre", importe: 59, estado: "devuelto", detalle: "El banco devolvió el recibo el 2 de diciembre: no había saldo." },
    { id: "c2", nombre: "Cristina Moreno", concepto: "Ilimitado · diciembre", importe: 79, estado: "devuelto", detalle: "La tarjeta caducó en noviembre. Le hemos pedido una nueva." },
    { id: "c3", nombre: "Paula Ruiz", concepto: "Bono 4 · diciembre", importe: 39, estado: "pendiente", detalle: "Paga por transferencia." },
    { id: "c4", nombre: "Ana Belén Torres", concepto: "Bono 8 · diciembre", importe: 59, estado: "pendiente", detalle: "Paga en efectivo en recepción." },
    { id: "c5", nombre: "Silvia Gómez", concepto: "Masaje deportivo", importe: 50, estado: "pendiente", detalle: "Cita del jueves. Paga en el club." },
    { id: "c6", nombre: "Marta Sánchez", concepto: "Bono 8 · diciembre", importe: 59, estado: "pagado", detalle: "Tarjeta, cobrada el 1 de diciembre." },
    { id: "c7", nombre: "Elena Díaz", concepto: "Ilimitado · diciembre", importe: 79, estado: "pagado", detalle: "Domiciliación, cobrada el 1 de diciembre." },
    { id: "c8", nombre: "Rocío Martín", concepto: "Bono 8 · diciembre", importe: 59, estado: "pagado", detalle: "Tarjeta, cobrada el 1 de diciembre." },
    { id: "c9", nombre: "Beatriz López", concepto: "Bono 4 · diciembre", importe: 39, estado: "pagado", detalle: "Apple Pay, el 1 de diciembre." },
  ],
  cobrosOtros: { n: 196, importe: 11840 },
  filtroCobros: "todos",
  fechaReintento: diaYMes(sumarDias(hoy(), 3)),
  grupos: [
    { id: "b4", nombre: "Bono 4", n: 48 },
    { id: "b8", nombre: "Bono 8", n: 102 },
    { id: "ilim", nombre: "Ilimitado", n: 64 },
  ],
  totalPersonas: 214,
  textos: { plural: "socias", unaPersona: "Una socia", quien: "Socia", cada: "socia" },
  formCobro: { para: "todos", grupo: "b8", persona: "Marta Sánchez", concepto: "Taller de respiración", importe: "15", como: "app" },
  enviados: [
    { id: "navidad", titulo: "Horario de Navidad", para: "Todas", cuando: "hace 2 h", leidos: 162, total: 214, segundos: 21, texto: AVISOS[0].texto },
    { id: "wrapped", titulo: "Ya tienes tu 2026 en Buda", para: "Todas", cuando: "ayer", leidos: 188, total: 214, segundos: 12, texto: AVISOS[1].texto },
    { id: "taller", titulo: "Taller de respiración el sábado 19", para: "Todas", cuando: "hace 3 días", leidos: 201, total: 214, segundos: 26, texto: AVISOS[2].texto },
    { id: "barre", titulo: "Nueva clase de Barre los sábados", para: "Barre", cuando: "hace 1 semana", leidos: 92, total: 96, segundos: 15, texto: AVISOS[3].texto },
  ],
  sinLeer: ["Laura Pérez", "Paula Ruiz", "Sonia Ortega", "Teresa López", "Inés Serrano"],
  destinatarios: [
    { id: "todos", nombre: "Todas", n: 214 },
    { id: "barre", nombre: "Barre", n: 96 },
    { id: "pilates", nombre: "Pilates", n: 142 },
    { id: "yoga", nombre: "Yoga", n: 58 },
    { id: "wellness", nombre: "Wellness", n: 120 },
    { id: "equipo", nombre: "Equipo", n: 6, plural: "personas del equipo" },
  ],
  formAviso: { para: "todos", titulo: "", texto: "", importante: false },
  formAvisoVacio: { para: "todos", titulo: "", texto: "", importante: false },
  asistencia: {},
  plazasOfrecidas: new Set(),
  primeroEnEspera: "Nuria Castro",
};

historias(crearApp({
  negocio: { nombre: "Buda Club", direccion: "C/ Joaquina Santander, 46" },
  roles: {
    clienta: {
      nombre: "Marta Sánchez", descripcion: "Socia · Bono 8 y wellness", iniciales: "MS",
      tabs: [
        { id: "inicio", etiqueta: "Inicio", icono: "inicio" },
        { id: "reservar", etiqueta: "Reservar", icono: "calendario" },
        { id: "wellness", etiqueta: "Wellness", icono: "chispas" },
        { id: "perfil", etiqueta: "Perfil", icono: "persona" },
      ],
    },
    direccion: {
      nombre: "Dirección", descripcion: "Clases, cabinas, cobros y avisos", marca: true,
      tabs: [
        { id: "hoy", etiqueta: "Hoy", icono: "hoy" },
        { id: "agenda", etiqueta: "Cabinas", icono: "reloj" },
        { id: "cobros", etiqueta: "Cobros", icono: "euro" },
        { id: "avisos", etiqueta: "Avisos", icono: "megafono" },
      ],
    },
  },
  pantallas: {
    clienta: {
      inicio, reservar, wellness, perfil, cita, ranking, wrapped,
      avisos: (_p, app) => pantallaAvisos(app, { raiz: false }),
      aviso: (p, app) => pantallaAviso(app, p),
      pagos: (_p, app) => pantallaPagos(app),
      justificante: (p, app) => pantallaJustificante(app, p),
      preferencias: (_p, app) => pantallaPreferencias(app),
    },
    direccion: {
      hoy: hoyDireccion,
      agenda,
      cobros: (_p, app) => pantallaCobros(app),
      avisos: (_p, app) => pantallaAvisosAdmin(app),
      "clase-admin": claseAdmin,
      "aviso-admin": (p, app) => pantallaAvisoAdmin(app, p),
    },
  },
  acciones,
  estado,
}));
