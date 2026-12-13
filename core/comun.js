// Pantallas que comparten las dos apps: avisos, pagos, justificantes, preferencias,
// y para dirección: cobros, avisos con lecturas y pasar lista.
import { h, crudo, icono, euros, numero, fecha, diaYMes, barraRaiz, barraDetalle, progreso, interruptor, iniciales } from "./ui.js";

/* ---------- Avisos para familias y clientas ---------- */

export function pantallaAvisos(app, { raiz = true } = {}) {
  const { avisos, leidos } = app.estado;
  return h`${raiz ? barraRaiz(app) : barraDetalle("Inicio")}
    <h1 class="titulo-grande">Avisos</h1>
    <div class="seccion">
      <div class="lista">${avisos.map((a) => {
        const nuevo = !leidos.has(a.id);
        const pendiente = a.autorizacion && !respondidoTodo(app, a);
        return h`<button class="fila aviso-fila" type="button" data-ir="aviso/${a.id}">
          <span class="punto-nuevo ${nuevo ? "si" : ""}" aria-label="${nuevo ? "Sin leer" : ""}"></span>
          <span class="fila-cuerpo">
            <span class="fila-titulo">${a.titulo}</span>
            <span class="fila-sub una-linea">${a.resumen}</span>
            ${pendiente ? h`<span class="estado aviso mt-8">Falta tu respuesta</span>` : ""}
          </span>
          <span class="fila-fin pequeno">${a.cuando}</span>
        </button>`;
      })}</div>
    </div>
    <p class="nota seccion">Qué te llega al móvil o al correo lo eliges en Perfil.</p>`;
}

const respondidoTodo = (app, a) => a.autorizacion.personas.every((p) => app.estado.respuestas[`${a.id}|${p}`]);

export function pantallaAviso(app, id) {
  const a = app.estado.avisos.find((x) => x.id === id);
  if (!a) return pantallaAvisos(app);
  app.estado.leidos.add(id);
  return h`${barraDetalle("Avisos")}
    <article class="aviso-detalle">
      ${a.importante ? h`<span class="estado aviso sin-punto">Importante</span>` : ""}
      <h1 class="titulo-grande aviso-titulo">${a.titulo}</h1>
      <p class="subtitulo">${app.negocio.nombre} · ${a.cuando}</p>
      <div class="seccion aviso-texto">${a.texto.map((p) => h`<p>${p}</p>`)}</div>
      ${a.autorizacion ? bloqueAutorizacion(app, a) : ""}
    </article>`;
}

function bloqueAutorizacion(app, a) {
  return h`<div class="seccion">
    <div class="lista">${a.autorizacion.personas.map((p) => {
      const r = app.estado.respuestas[`${a.id}|${p}`];
      return h`<div class="fila">
        <span class="avatar">${iniciales(p)}</span>
        <span class="fila-cuerpo"><span class="fila-titulo">${p}</span>
          <span class="segmentado mt-8" style="width:100%" role="group" aria-label="${p}">
            <button type="button" aria-pressed="${String(r === "si")}" data-accion="responder" data-valor="${a.id}|${p}|si">Autorizo</button>
            <button type="button" aria-pressed="${String(r === "no")}" data-accion="responder" data-valor="${a.id}|${p}|no">No autorizo</button>
          </span>
        </span>
      </div>`;
    })}</div>
    <p class="nota mt-8">Puedes cambiarlo cuando quieras desde aquí.</p>
  </div>`;
}

/* ---------- Pagos y justificantes ---------- */

export function listaPagos(app, pagos, { limite = 4 } = {}) {
  return h`<div class="lista">${pagos.slice(0, limite).map((p) => h`
    <button class="fila" type="button" data-ir="justificante/${p.id}">
      <span class="fila-icono ok">${icono("check")}</span>
      <span class="fila-cuerpo"><span class="fila-titulo">${p.concepto}</span><span class="fila-sub">Pagado el ${diaYMes(p.fecha)}</span></span>
      <span class="fila-fin"><span class="cifra-fila">${euros(p.importe)}</span>${icono("derecha")}</span>
    </button>`)}</div>`;
}

export function pantallaPagos(app) {
  return h`${barraDetalle("Perfil")}
    <h1 class="titulo-grande">Pagos y justificantes</h1>
    <p class="subtitulo">Cada pago tiene su justificante. Tócalo para verlo o guardarlo.</p>
    <div class="seccion">${listaPagos(app, app.estado.pagos, { limite: 50 })}</div>`;
}

export function pantallaJustificante(app, id) {
  const p = app.estado.pagos.find((x) => x.id === id) || app.estado.pagos[0];
  const n = app.negocio;
  return h`${barraDetalle("Pagos")}
    <div class="recibo">
      <div class="recibo-cabeza">
        <span class="marca"></span>
        <div><strong>${n.nombre}</strong><div class="pequeno" style="color:#6b665e">${n.direccion}</div></div>
      </div>
      <dl>
        <dt>Justificante</dt><dd>${p.numero}</dd>
        <dt>Fecha</dt><dd>${fecha(p.fecha, { day: "numeric", month: "long", year: "numeric" })}</dd>
        <dt>Nombre</dt><dd>${app.estado.titular}</dd>
        <dt>Concepto</dt><dd>${p.concepto}</dd>
        ${p.detalle ? h`<dt>Detalle</dt><dd>${p.detalle}</dd>` : ""}
        <dt>Forma de pago</dt><dd>${p.metodo}</dd>
      </dl>
      <div class="recibo-total"><span>Total</span><strong>${euros(p.importe, true)}</strong></div>
      <span class="sello">PAGADO</span>
    </div>
    <div class="seccion botones">
      <button class="boton" type="button" data-accion="compartirJustificante" data-valor="${p.id}">${icono("compartir")}Compartir</button>
      <button class="boton" type="button" data-accion="imprimir">${icono("descargar")}Guardar PDF</button>
    </div>`;
}

/* ---------- Preferencias de avisos ---------- */

export function pantallaPreferencias(app) {
  const { tiposAviso, prefs, silencio } = app.estado;
  return h`${barraDetalle("Perfil")}
    <h1 class="titulo-grande">Avisos</h1>
    <p class="subtitulo">Dentro de la app los tienes siempre. Aquí eliges qué te llega también al móvil o al correo.</p>
    <div class="seccion">
      <div class="lista prefs">
        <div class="fila prefs-cabeza"><span class="fila-cuerpo"></span><span class="prefs-col">${icono("movil")}Móvil</span><span class="prefs-col">${icono("sobre")}Correo</span></div>
        ${tiposAviso.map((t) => h`<div class="fila">
          <span class="fila-cuerpo"><span class="fila-titulo">${t.nombre}</span><span class="fila-sub">${t.ejemplo}</span></span>
          <span class="prefs-col">${interruptor(`${t.id}|movil`, prefs[t.id].movil, "preferencia", `${t.nombre} al móvil`)}</span>
          <span class="prefs-col">${interruptor(`${t.id}|correo`, prefs[t.id].correo, "preferencia", `${t.nombre} por correo`)}</span>
        </div>`)}
      </div>
    </div>
    <div class="seccion">
      <div class="lista">
        <div class="fila">
          <span class="fila-icono">${icono("luna")}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">Sin avisos de noche</span><span class="fila-sub">De 22:00 a 8:00 no suena nada. Lo verás por la mañana.</span></span>
          ${interruptor("silencio", silencio, "silencio", "Sin avisos de noche")}
        </div>
      </div>
    </div>`;
}

/* ---------- Dirección: cobros ---------- */

export function resumenCobros(app) {
  const { cobros, cobrosOtros } = app.estado;
  const suma = (estados) => cobros.filter((c) => estados.includes(c.estado)).reduce((s, c) => s + c.importe, 0);
  const cobrado = suma(["pagado"]) + cobrosOtros.importe;
  const pendiente = suma(["pendiente", "reintento"]);
  const devuelto = suma(["devuelto"]);
  const cuenta = (estados) => cobros.filter((c) => estados.includes(c.estado)).length;
  return {
    cobrado, pendiente, devuelto, total: cobrado + pendiente + devuelto,
    n: { pendiente: cuenta(["pendiente", "reintento"]), devuelto: cuenta(["devuelto"]), pagado: cuenta(["pagado"]) + cobrosOtros.n },
  };
}

const ESTADO_COBRO = {
  pagado: ["ok", "Pagado"],
  pendiente: ["aviso", "Pendiente"],
  reintento: ["aviso", "Se reintenta"],
  devuelto: ["error", "Devuelto"],
};

export function pantallaCobros(app) {
  const r = resumenCobros(app);
  const filtro = app.estado.filtroCobros;
  const pasa = (c) => filtro === "todos" || c.estado === filtro || (filtro === "pendiente" && c.estado === "reintento");
  const orden = { devuelto: 0, pendiente: 1, reintento: 1, pagado: 2 };
  const lista = app.estado.cobros.filter(pasa).sort((a, b) => orden[a.estado] - orden[b.estado]);
  const pct = (v) => `${((v / r.total) * 100).toFixed(2)}%`;
  const chip = (id, texto, n) => h`<button class="chip" type="button" aria-pressed="${String(filtro === id)}" data-accion="filtroCobros" data-valor="${id}">${texto}${n != null ? h` <span class="chip-n">${n}</span>` : ""}</button>`;
  const otros = filtro === "todos" || filtro === "pagado";
  return h`${barraRaiz(app)}
    <h1 class="titulo-grande">Cobros</h1>
    <p class="subtitulo">${app.estado.mesCobros}</p>
    <div class="seccion tarjeta resumen-cobros">
      <p><span class="cifra cifra-grande">${euros(r.cobrado)}</span> <span class="texto-2">de ${euros(r.total)}</span></p>
      <div class="apilada mt-12" aria-hidden="true">
        <span style="flex-basis:${pct(r.cobrado)};background:var(--ok)"></span>
        <span style="flex-basis:${pct(r.pendiente)};background:var(--aviso)"></span>
        <span style="flex-basis:${pct(r.devuelto)};background:var(--error)"></span>
      </div>
      <div class="leyenda mt-12">
        <span><i style="background:var(--ok)"></i>Cobrado<strong>${euros(r.cobrado)}</strong></span>
        <span><i style="background:var(--aviso)"></i>Pendiente<strong>${euros(r.pendiente)}</strong></span>
        <span><i style="background:var(--error)"></i>Devuelto<strong>${euros(r.devuelto)}</strong></span>
      </div>
    </div>
    <div class="seccion botones">
      <button class="boton primario" type="button" data-accion="nuevoCobro">${icono("mas")}Nuevo cobro</button>
    </div>
    <div class="seccion">
      <div class="chips">
        ${chip("todos", "Todos")}${chip("pendiente", "Pendientes", r.n.pendiente)}${chip("devuelto", "Devueltos", r.n.devuelto)}${chip("pagado", "Pagados", r.n.pagado)}
      </div>
      <div class="lista mt-12">
        ${lista.map((c) => h`<button class="fila" type="button" data-accion="verCobro" data-valor="${c.id}">
          <span class="avatar">${iniciales(c.nombre)}</span>
          <span class="fila-cuerpo"><span class="fila-titulo una-linea">${c.nombre}</span><span class="fila-sub una-linea">${c.concepto}</span></span>
          <span class="cobro-fin"><strong class="cifra-fila">${euros(c.importe)}</strong><span class="estado ${ESTADO_COBRO[c.estado][0]}">${ESTADO_COBRO[c.estado][1]}</span></span>
        </button>`)}
        ${otros ? h`<div class="fila"><span class="fila-cuerpo texto-2">Y ${numero(app.estado.cobrosOtros.n)} recibos más cobrados sin incidencias · ${euros(app.estado.cobrosOtros.importe)}</span></div>` : ""}
      </div>
    </div>`;
}

function hojaCobro(app, c) {
  const [clase, texto] = ESTADO_COBRO[c.estado];
  const acciones = {
    devuelto: h`<button class="boton ancho primario" type="button" data-accion="reintentarCobro" data-valor="${c.id}">Volver a pasar el recibo</button>
      <button class="boton ancho" type="button" data-accion="marcarPagado" data-valor="${c.id}">Marcar como pagado</button>
      <button class="boton ancho" type="button" data-accion="recordarCobro" data-valor="${c.id}">Enviar recordatorio</button>`,
    pendiente: h`<button class="boton ancho primario" type="button" data-accion="marcarPagado" data-valor="${c.id}">Marcar como pagado</button>
      <button class="boton ancho" type="button" data-accion="recordarCobro" data-valor="${c.id}">Enviar recordatorio</button>`,
    reintento: h`<button class="boton ancho" type="button" data-accion="marcarPagado" data-valor="${c.id}">Marcar como pagado</button>`,
    pagado: h`<button class="boton ancho" type="button" data-accion="cerrarHoja">Listo</button>`,
  };
  return h`<div class="cobro-hoja">
    <span class="avatar grande">${iniciales(c.nombre)}</span>
    <h2>${c.nombre}</h2>
    <p class="texto-2">${c.concepto}</p>
    <p class="cifra cifra-grande mt-12">${euros(c.importe)}</p>
    <p class="mt-8"><span class="estado ${clase}">${texto}</span></p>
    ${c.detalle ? h`<p class="nota mt-12">${c.detalle}</p>` : ""}
  </div>
  <div class="mt-24">${acciones[c.estado]}</div>`;
}

function hojaMetodo(c) {
  const opcion = (id, ic, texto) => h`<button class="fila" type="button" data-accion="cobroPagado" data-valor="${c.id}|${texto}">
    <span class="fila-icono">${icono(ic)}</span><span class="fila-cuerpo"><span class="fila-titulo">${texto}</span></span>${icono("derecha")}</button>`;
  return h`<h2>¿Cómo ha pagado?</h2>
    <p class="nota">${c.nombre} · ${euros(c.importe)}. Le llega el justificante al momento.</p>
    <div class="lista mt-16">${opcion("e", "efectivo", "Efectivo")}${opcion("t", "transferencia", "Transferencia")}${opcion("c", "tarjeta", "Tarjeta en el local")}</div>`;
}

function hojaNuevoCobro(app) {
  const f = app.estado.formCobro;
  const grupos = app.estado.grupos;
  const para = (id, texto) => h`<button type="button" aria-pressed="${String(f.para === id)}" data-accion="formCobroPara" data-valor="${id}">${texto}</button>`;
  return h`<h2>Nuevo cobro</h2>
    <p class="nota">Para un adelanto, una matrícula o cualquier extra.</p>
    <div class="segmentado mt-16">${para("persona", app.estado.textos.unaPersona)}${para("grupo", "Un grupo")}${para("todos", "Todos")}</div>
    ${f.para === "grupo" ? h`<div class="chips mt-12" style="padding:2px 0;margin:0">${grupos.map((g) => h`<button class="chip" type="button" aria-pressed="${String(f.grupo === g.id)}" data-accion="formCobroGrupo" data-valor="${g.id}">${g.nombre}</button>`)}</div>` : ""}
    ${f.para === "persona" ? h`<label class="campo"><span>${app.estado.textos.quien}</span><input name="persona" value="${f.persona}" autocomplete="off"></label>` : ""}
    <label class="campo"><span>Concepto</span><input name="concepto" value="${f.concepto}" autocomplete="off"></label>
    <label class="campo"><span>Importe por ${app.estado.textos.cada}</span><input name="importe" value="${f.importe}" inputmode="decimal" autocomplete="off"></label>
    <div class="lista mt-16" role="radiogroup" aria-label="Cómo se cobra">
      <button class="fila" type="button" role="radio" aria-checked="${String(f.como === "recibo")}" data-accion="formCobroComo" data-valor="recibo">
        <span class="fila-cuerpo"><span class="fila-titulo">Con su recibo</span><span class="fila-sub">Se cobra con su forma de pago de siempre</span></span><span class="radio"></span>
      </button>
      <button class="fila" type="button" role="radio" aria-checked="${String(f.como === "app")}" data-accion="formCobroComo" data-valor="app">
        <span class="fila-cuerpo"><span class="fila-titulo">Que lo paguen en la app</span><span class="fila-sub">Les llega un aviso con el botón de pagar</span></span><span class="radio"></span>
      </button>
    </div>
    <button class="boton ancho primario mt-24" type="button" data-accion="crearCobro">Crear cobro</button>`;
}

/* ---------- Dirección: avisos con lecturas ---------- */

export function pantallaAvisosAdmin(app) {
  return h`${barraRaiz(app)}
    <div class="titulo-con-boton">
      <h1 class="titulo-grande">Avisos</h1>
      <button class="boton primario pequeno" type="button" data-accion="nuevoAviso">${icono("mas")}Nuevo</button>
    </div>
    <p class="subtitulo">Sin correos masivos: llegan a la app y sabes quién los ha leído.</p>
    <div class="seccion">
      <div class="lista">${app.estado.enviados.map((a) => h`
        <button class="fila" type="button" data-ir="aviso-admin/${a.id}">
          <span class="fila-cuerpo">
            <span class="fila-titulo">${a.titulo}</span>
            <span class="fila-sub">${a.para} · ${a.cuando}</span>
            <span class="lecturas mt-8">${progreso(a.leidos, a.total)}<span class="pequeno texto-2">${a.leidos === 0 ? "Recién enviado" : h`Leído por ${a.leidos} de ${a.total}${a.segundos ? h` · ${a.segundos} s de media` : ""}`}</span></span>
          </span>
          ${icono("derecha")}
        </button>`)}</div>
    </div>`;
}

export function pantallaAvisoAdmin(app, id) {
  const a = app.estado.enviados.find((x) => x.id === id);
  if (!a) return pantallaAvisosAdmin(app);
  const sinLeer = a.total - a.leidos;
  const pct = Math.round((a.leidos / a.total) * 100);
  const nombres = app.estado.sinLeer.slice(0, Math.min(5, sinLeer));
  return h`${barraDetalle("Avisos")}
    <h1 class="titulo-grande aviso-titulo">${a.titulo}</h1>
    <p class="subtitulo">Para ${a.para.toLowerCase()} · ${a.cuando}</p>
    <div class="seccion metricas">
      <div class="tarjeta"><span class="cifra cifra-grande">${pct} %</span><span class="pequeno texto-2">leído · ${a.leidos} de ${a.total}</span></div>
      <div class="tarjeta"><span class="cifra cifra-grande">${a.segundos ? `${a.segundos} s` : "—"}</span><span class="pequeno texto-2">de lectura media</span></div>
    </div>
    ${a.respuestas ? h`<div class="seccion tarjeta">
      <p class="fila-titulo">Respuestas</p>
      <div class="leyenda mt-12">
        <span><i style="background:var(--ok)"></i>Autorizan<strong>${a.respuestas.si}</strong></span>
        <span><i style="background:var(--error)"></i>No autorizan<strong>${a.respuestas.no}</strong></span>
        <span><i style="background:var(--texto-3)"></i>Sin responder<strong>${a.total - a.respuestas.si - a.respuestas.no}</strong></span>
      </div>
    </div>` : ""}
    ${sinLeer > 0 ? h`<div class="seccion">
      <div class="seccion-cabeza"><h2 class="seccion-titulo">Sin leer</h2><span class="texto-2">${sinLeer}</span></div>
      <div class="lista">${nombres.map((n) => h`<div class="fila"><span class="avatar">${iniciales(n)}</span><span class="fila-cuerpo"><span class="fila-titulo">${n}</span></span></div>`)}
        ${sinLeer > nombres.length ? h`<div class="fila"><span class="fila-cuerpo texto-2">Y ${sinLeer - nombres.length} más</span></div>` : ""}
      </div>
      <button class="boton ancho primario mt-16" type="button" data-accion="recordarAviso" data-valor="${a.id}">Recordárselo a quien no lo ha leído</button>
    </div>` : ""}
    <div class="seccion">
      <h2 class="seccion-titulo">Lo que enviaste</h2>
      <div class="tarjeta mt-12 aviso-texto">${a.texto.map((p) => h`<p>${p}</p>`)}</div>
    </div>`;
}

function hojaNuevoAviso(app) {
  const f = app.estado.formAviso;
  return h`<h2>Nuevo aviso</h2>
    <p class="nota">Para</p>
    <div class="chips mt-8" style="padding:2px 0;margin:0">${app.estado.destinatarios.map((d) => h`<button class="chip" type="button" aria-pressed="${String(f.para === d.id)}" data-accion="formAvisoPara" data-valor="${d.id}">${d.nombre}</button>`)}</div>
    <label class="campo"><span>Título</span><input name="titulo" value="${f.titulo}" placeholder="Por ejemplo: cambio de horario" autocomplete="off"></label>
    <label class="campo"><span>Mensaje</span><textarea name="texto" rows="4" placeholder="Escribe aquí">${f.texto}</textarea></label>
    <div class="lista mt-16"><div class="fila">
      <span class="fila-cuerpo"><span class="fila-titulo">Importante</span><span class="fila-sub">Sale destacado y llega como notificación a quien las tenga activadas</span></span>
      ${interruptor("importante", f.importante, "formAvisoImportante", "Importante")}
    </div></div>
    <button class="boton ancho primario mt-24" type="button" data-accion="enviarAviso">Enviar</button>`;
}

/* ---------- Dirección: una clase y pasar lista ---------- */

export function pantallaClaseAdmin(app, clase) {
  const presentes = app.estado.asistencia[clase.clave] ?? new Set(clase.alumnos.filter((a) => !a.avisa).map((a) => a.id));
  app.estado.asistencia[clase.clave] = presentes;
  const ofrecida = app.estado.plazasOfrecidas.has(clase.clave);
  return h`${barraDetalle(clase.volver)}
    <h1 class="titulo-grande">${clase.nombre}</h1>
    <p class="subtitulo">${clase.sub}</p>
    <div class="seccion tarjeta">
      <div class="fila-flex"><span><span class="cifra cifra-grande">${clase.alumnos.length}</span> <span class="texto-2">de ${clase.plazas} plazas</span></span>
      ${clase.espera ? h`<span class="estado aviso">${clase.espera} en espera</span>` : ""}</div>
      <div class="mt-12">${progreso(clase.alumnos.length, clase.plazas, clase.alumnos.length >= clase.plazas ? "lleno" : "")}</div>
      ${clase.alumnos.some((a) => a.avisa) && clase.espera
        ? h`<button class="boton ancho mt-16" type="button" data-accion="ofrecerPlaza" data-valor="${clase.clave}" ${crudo(ofrecida ? "disabled" : "")}>${ofrecida ? "Plaza ofrecida" : "Ofrecer la plaza a quien espera"}</button>`
        : ""}
    </div>
    <div class="seccion">
      <div class="seccion-cabeza"><h2 class="seccion-titulo">Pasar lista</h2><span class="texto-2">${presentes.size} de ${clase.alumnos.length}</span></div>
      <div class="lista">${clase.alumnos.map((a) => {
        const esta = presentes.has(a.id);
        return h`<button class="fila" type="button" data-accion="asistencia" data-valor="${clase.clave}|${a.id}" aria-pressed="${String(esta)}">
          <span class="avatar">${iniciales(a.nombre)}</span>
          <span class="fila-cuerpo"><span class="fila-titulo">${a.nombre}</span>${a.avisa ? h`<span class="fila-sub" style="color:var(--aviso)">Avisó que no viene</span>` : ""}</span>
          <span class="marca-lista ${esta ? "si" : ""}">${icono("check")}</span>
        </button>`;
      })}</div>
      <button class="boton ancho primario mt-16" type="button" data-accion="guardarLista">Guardar lista</button>
    </div>`;
}

/* ---------- Acciones de todas estas pantallas ---------- */

export const accionesComunes = {
  responder: (valor, _el, app) => {
    const [id, persona, r] = valor.split("|");
    app.estado.respuestas[`${id}|${persona}`] = r;
    app.refrescar();
    app.toast(r === "si" ? `Guardado: autorizas a ${persona.split(" ")[0]}.` : `Guardado: no autorizas a ${persona.split(" ")[0]}.`);
  },
  compartirJustificante: async (id, _el, app) => {
    const p = app.estado.pagos.find((x) => x.id === id);
    const texto = `Justificante ${p.numero} · ${app.negocio.nombre} · ${p.concepto} · ${euros(p.importe, true)}`;
    if (navigator.share) {
      try { await navigator.share({ title: "Justificante de pago", text: texto }); } catch { /* cancelado */ }
    } else {
      app.toast("Justificante copiado");
      navigator.clipboard?.writeText(texto);
    }
  },
  imprimir: () => window.print(),
  preferencia: (valor, el, app) => {
    const [tipo, canal] = valor.split("|");
    app.estado.prefs[tipo][canal] = el.checked;
  },
  silencio: (_v, el, app) => {
    app.estado.silencio = el.checked;
    app.toast(el.checked ? "De noche no sonará nada." : "Los avisos pueden llegar a cualquier hora.");
  },
  filtroCobros: (valor, _el, app) => {
    app.estado.filtroCobros = valor;
    app.refrescar();
  },
  verCobro: (id, _el, app) => {
    const c = app.estado.cobros.find((x) => x.id === id);
    app.hoja(hojaCobro(app, c));
  },
  marcarPagado: (id, _el, app) => app.cambiarHoja(hojaMetodo(app.estado.cobros.find((x) => x.id === id))),
  cobroPagado: (valor, _el, app) => {
    const [id, metodo] = valor.split("|");
    const c = app.estado.cobros.find((x) => x.id === id);
    Object.assign(c, { estado: "pagado", detalle: `${metodo}, marcado a mano hoy.` });
    app.cerrarHoja();
    app.refrescar();
    app.toast(`${c.nombre}: pagado. Le hemos enviado el justificante.`);
  },
  reintentarCobro: (id, _el, app) => {
    const c = app.estado.cobros.find((x) => x.id === id);
    Object.assign(c, { estado: "reintento", detalle: `El recibo se vuelve a pasar el ${app.estado.fechaReintento}. Le hemos avisado.` });
    app.cerrarHoja();
    app.refrescar();
    app.toast(`Se vuelve a pasar el ${app.estado.fechaReintento}.`);
  },
  recordarCobro: (id, _el, app) => {
    const c = app.estado.cobros.find((x) => x.id === id);
    app.cerrarHoja();
    app.toast(`Recordatorio enviado a ${c.nombre}.`);
  },
  nuevoCobro: (_v, _el, app) => app.hoja(hojaNuevoCobro(app)),
  formCobroPara: (v, _el, app) => { leerFormCobro(app); app.estado.formCobro.para = v; app.cambiarHoja(hojaNuevoCobro(app)); },
  formCobroGrupo: (v, _el, app) => { leerFormCobro(app); app.estado.formCobro.grupo = v; app.cambiarHoja(hojaNuevoCobro(app)); },
  formCobroComo: (v, _el, app) => { leerFormCobro(app); app.estado.formCobro.como = v; app.cambiarHoja(hojaNuevoCobro(app)); },
  crearCobro: (_v, _el, app) => {
    leerFormCobro(app);
    const f = app.estado.formCobro;
    const importe = Number(String(f.importe).replace(",", ".")) || 0;
    if (!f.concepto.trim() || importe <= 0) {
      app.toast("Falta el concepto o el importe.");
      return;
    }
    const g = app.estado.grupos.find((x) => x.id === f.grupo);
    const n = f.para === "grupo" ? g.n : f.para === "todos" ? app.estado.totalPersonas : 1;
    const nombre = f.para === "grupo" ? `${g.nombre} · ${n} ${app.estado.textos.plural}` : f.para === "todos" ? `Todos · ${n} ${app.estado.textos.plural}` : f.persona;
    app.estado.cobros.unshift({ id: `nuevo-${Date.now()}`, nombre, concepto: f.concepto, importe: importe * n, estado: "pendiente", detalle: f.como === "app" ? "Les ha llegado un aviso para pagarlo desde la app." : "Se cobra con su próximo recibo." });
    app.estado.filtroCobros = "todos";
    app.cerrarHoja();
    app.refrescar();
    app.toast(n > 1 ? `Cobro creado para ${n} ${app.estado.textos.plural}.` : `Cobro creado para ${nombre}.`);
  },
  nuevoAviso: (_v, _el, app) => app.hoja(hojaNuevoAviso(app)),
  formAvisoPara: (v, _el, app) => { leerFormAviso(app); app.estado.formAviso.para = v; app.cambiarHoja(hojaNuevoAviso(app)); },
  formAvisoImportante: (_v, el, app) => { app.estado.formAviso.importante = el.checked; },
  enviarAviso: (_v, _el, app) => {
    leerFormAviso(app);
    const f = app.estado.formAviso;
    if (!f.titulo.trim()) {
      app.toast("Ponle un título al aviso.");
      return;
    }
    const d = app.estado.destinatarios.find((x) => x.id === f.para);
    app.estado.enviados.unshift({ id: `nuevo-${Date.now()}`, titulo: f.titulo, para: d.nombre, cuando: "ahora", leidos: 0, total: d.n, segundos: 0, texto: f.texto ? f.texto.split("\n").filter(Boolean) : [] });
    app.estado.formAviso = { ...app.estado.formAvisoVacio };
    app.cerrarHoja();
    app.refrescar();
    app.toast(`Enviado a ${d.n} ${d.plural || app.estado.textos.plural}.`);
  },
  recordarAviso: (id, _el, app) => {
    const a = app.estado.enviados.find((x) => x.id === id);
    app.toast(`Recordatorio enviado a ${a.total - a.leidos} ${app.estado.textos.plural}, solo dentro de la app.`);
  },
  asistencia: (valor, _el, app) => {
    const [clave, id] = valor.split("|");
    const s = app.estado.asistencia[clave];
    s.has(id) ? s.delete(id) : s.add(id);
    app.refrescar();
  },
  guardarLista: (_v, _el, app) => app.toast("Lista guardada."),
  ofrecerPlaza: (clave, _el, app) => {
    app.estado.plazasOfrecidas.add(clave);
    app.refrescar();
    app.toast(`Plaza ofrecida a ${app.estado.primeroEnEspera}. Tiene 2 horas para aceptarla.`);
  },
};

function leerFormCobro(app) {
  const panel = app.raiz.querySelector(".hoja");
  if (!panel) return;
  const f = app.estado.formCobro;
  for (const nombre of ["persona", "concepto", "importe"]) {
    const campo = panel.querySelector(`[name="${nombre}"]`);
    if (campo) f[nombre] = campo.value;
  }
}

function leerFormAviso(app) {
  const panel = app.raiz.querySelector(".hoja");
  if (!panel) return;
  const f = app.estado.formAviso;
  for (const nombre of ["titulo", "texto"]) {
    const campo = panel.querySelector(`[name="${nombre}"]`);
    if (campo) f[nombre] = campo.value;
  }
}
