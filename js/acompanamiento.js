/* Fase E · Acompañamiento.
   Un proceso con concepto favorable se prepara, registra intervención,
   seguimiento y cierre. No es historia clínica. */

const aviso = document.getElementById('aviso-aco');
const cuerpo = document.getElementById('aco-body');
const filtroBusqueda = document.getElementById('filtro-busqueda');
const filtroEstado = document.getElementById('filtro-estado');
const filtroServicio = document.getElementById('filtro-servicio');

const detalleCard = document.getElementById('detalle-card');
const detalleTitulo = document.getElementById('detalle-titulo');
const detalleLead = document.getElementById('detalle-lead');
const detalleDatos = document.getElementById('detalle-datos');
const btnPreparacion = document.getElementById('btn-preparacion');
const btnSeguimiento = document.getElementById('btn-seguimiento');
const btnCerrarDetalle = document.getElementById('btn-cerrar-detalle');

const actForm = document.getElementById('act-form');
const actTipo = document.getElementById('act-tipo');
const actFecha = document.getElementById('act-fecha');
const actProfesional = document.getElementById('act-profesional');
const actTaller = document.getElementById('act-taller');
const actServicio = document.getElementById('act-servicio');
const actModalidad = document.getElementById('act-modalidad');
const actSustancia = document.getElementById('act-sustancia');
const actDosis = document.getElementById('act-dosis');
const actVia = document.getElementById('act-via');
const actResultado = document.getElementById('act-resultado');
const actEvento = document.getElementById('act-evento');
const eventoCampos = document.getElementById('evento-campos');
const evTipo = document.getElementById('ev-tipo');
const evFecha = document.getElementById('ev-fecha');
const evGravedad = document.getElementById('ev-gravedad');
const evTiempo = document.getElementById('ev-tiempo');
const evConducta = document.getElementById('ev-conducta');
const evDesenlace = document.getElementById('ev-desenlace');
const actBody = document.getElementById('act-body');
const evBody = document.getElementById('ev-body');

const segForm = document.getElementById('seg-form');
const segFecha = document.getElementById('seg-fecha');
const segProfesional = document.getElementById('seg-profesional');
const segRequiere = document.getElementById('seg-requiere');
const segEvolucion = document.getElementById('seg-evolucion');
const segResultado = document.getElementById('seg-resultado');
const segBody = document.getElementById('seg-body');

const cierreForm = document.getElementById('cierre-form');
const cierreMotivo = document.getElementById('cierre-motivo');
const btnCerrarProceso = document.getElementById('btn-cerrar-proceso');

const modelo = window.VIBA_MODELO;
const ESTADOS_CURSO = ['CONCEPTO_EMITIDO', 'EN_PREPARACION', 'ACTIVA', 'SEGUIMIENTO', 'CERRADA'];
const CONCEPTOS_ENTRADA = ['FAVORABLE', 'FAVORABLE_CONDICIONADO', 'NO_APLICA'];

let personas = [];
let profesionales = [];
let talleres = [];
let solicitudes = [];
let evaluaciones = [];
let actividades = [];
let eventos = [];
let seguimientos = [];
let solicitudAbiertaId = null;

function escapar(valor) {
    return String(valor ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function etiqueta(clave, codigo) {
    const par = (window.VIBA_CATALOGOS[clave] || []).find(function (item) { return item[0] === codigo; });
    return par ? par[1] : (codigo || '—');
}

function etiquetaServicio(codigo) {
    const activo = etiqueta('servicioActivo', codigo);
    if (activo !== (codigo || '—')) return activo;
    return etiqueta('servicio', codigo);
}

function llenarSelect(select, opciones, placeholder) {
    const actual = select.value;
    select.innerHTML = '';
    const vacio = document.createElement('option');
    vacio.value = '';
    vacio.textContent = placeholder;
    select.appendChild(vacio);
    opciones.forEach(function (item) {
        const option = document.createElement('option');
        option.value = item[0];
        option.textContent = item[1];
        select.appendChild(option);
    });
    if ([...select.options].some(function (opcion) { return opcion.value === actual; })) {
        select.value = actual;
    }
}

function mostrarAviso(texto, tipo) {
    aviso.textContent = texto || '';
    aviso.className = 'aviso' + (tipo ? ' ' + tipo : '');
}

function textoONull(valor) {
    const limpio = String(valor || '').trim();
    return limpio || null;
}

function hoyISO() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return hoy.getFullYear() + '-' + mes + '-' + dia;
}

function nombrePersona(id) {
    const persona = personas.find(function (fila) { return String(fila.id) === String(id); });
    if (!persona) return id ? 'Persona ' + id : '—';
    return modelo.documentoVisible(persona) + ' · ' + modelo.nombreVisible(persona);
}

function nombreProfesional(id) {
    if (!id) return '—';
    const profesional = profesionales.find(function (fila) { return String(fila.id) === String(id); });
    return profesional ? profesional.nombre : 'Profesional ' + id;
}

function codigoVisible(fila) {
    return fila.codigo_publico || ('#' + fila.id);
}

function solicitudPorId(id) {
    return solicitudes.find(function (fila) { return String(fila.id) === String(id); });
}

function conceptoDe(solicitudId) {
    const fila = evaluaciones.find(function (item) { return String(item.solicitud_id) === String(solicitudId); });
    return fila ? fila.concepto : null;
}

function entraAcompanamiento(fila) {
    if (ESTADOS_CURSO.indexOf(fila.estado) === -1) return false;
    if (fila.estado !== 'CONCEPTO_EMITIDO') return true;
    const concepto = conceptoDe(fila.id);
    return !concepto || CONCEPTOS_ENTRADA.indexOf(concepto) !== -1;
}

function servicioProceso(fila) {
    return fila.servicio_recibido || fila.servicio_recomendado || fila.servicio_solicitado;
}

function tieneIntervencion(solicitudId) {
    return actividades.some(function (item) {
        return String(item.solicitud_id) === String(solicitudId) && item.tipo === 'INTERVENCION';
    });
}

document.addEventListener('DOMContentLoaded', async function () {
    const catalogos = window.VIBA_CATALOGOS;
    llenarSelect(filtroEstado, catalogos.estadoSolicitud.filter(function (item) {
        return ESTADOS_CURSO.indexOf(item[0]) !== -1;
    }), 'Todos los estados');
    llenarSelect(filtroServicio, catalogos.servicioActivo, 'Todos los servicios');
    llenarSelect(actTipo, catalogos.tipoActividad, 'Seleccione');
    llenarSelect(actServicio, catalogos.servicioActivo, 'Usar el del proceso');
    llenarSelect(actModalidad, catalogos.modalidad, 'Sin registrar');
    llenarSelect(actSustancia, catalogos.sustancia, 'Sin sustancia');
    llenarSelect(actVia, catalogos.viaAdministracion, 'Sin registrar');
    llenarSelect(evGravedad, catalogos.gravedadEvento, 'Sin registrar');
    llenarSelect(segRequiere, catalogos.sn, 'Sin definir');
    actFecha.value = hoyISO();
    evFecha.value = hoyISO();
    segFecha.value = hoyISO();
    actTipo.value = 'INTERVENCION';

    filtroEstado.addEventListener('change', pintarBandeja);
    filtroServicio.addEventListener('change', pintarBandeja);
    filtroBusqueda.addEventListener('input', pintarBandeja);
    cuerpo.addEventListener('click', onTablaClick);
    btnPreparacion.addEventListener('click', pasarAPreparacion);
    btnSeguimiento.addEventListener('click', pasarASeguimiento);
    btnCerrarDetalle.addEventListener('click', cerrarDetalle);
    actEvento.addEventListener('change', mostrarEvento);
    actForm.addEventListener('submit', guardarActividad);
    segForm.addEventListener('submit', guardarSeguimiento);
    cierreForm.addEventListener('submit', cerrarProceso);

    await cargarTodo();
});

async function cargarTodo() {
    const faseB = await modelo.detectarFaseB();
    const faseE = await modelo.detectarFaseE();
    if (!faseB && !window.VIBA_MODO_LOCAL) {
        mostrarAviso('Fase B aún no está aplicada en Supabase. Ejecuta sql/fase_b.sql.', 'error');
        cuerpo.innerHTML = '<tr><td colspan="6">Esquema pendiente.</td></tr>';
        return;
    }
    if (!faseE && !window.VIBA_MODO_LOCAL) {
        mostrarAviso('Fase E aún no está aplicada en Supabase. Ejecuta sql/fase_e.sql en el SQL Editor.', 'error');
        cuerpo.innerHTML = '<tr><td colspan="6">Esquema pendiente.</td></tr>';
        return;
    }

    const [per, sol, eva, prof, tall, act, ev, seg] = await Promise.all([
        supabaseClient.from('personas').select('*').order('nombre_apellidos', { ascending: true }),
        supabaseClient.from('solicitudes').select('*').order('id', { ascending: false }),
        supabaseClient.from('evaluaciones').select('*').order('id', { ascending: false }),
        supabaseClient.from('profesionales').select('*').order('nombre', { ascending: true }),
        supabaseClient.from('talleres').select('*').order('fecha_programada', { ascending: false }),
        supabaseClient.from('actividades').select('*').order('id', { ascending: false }),
        supabaseClient.from('eventos_adversos').select('*').order('id', { ascending: false }),
        supabaseClient.from('seguimientos').select('*').order('id', { ascending: false })
    ]);
    if (per.error || sol.error || act.error) {
        mostrarAviso('No se pudieron cargar los procesos de acompañamiento.', 'error');
        return;
    }
    personas = per.data || [];
    solicitudes = sol.data || [];
    evaluaciones = eva.data || [];
    profesionales = prof.data || [];
    talleres = tall.data || [];
    actividades = act.data || [];
    eventos = ev.data || [];
    seguimientos = seg.data || [];

    llenarSelect(actProfesional, profesionales.map(function (fila) {
        return [String(fila.id), fila.nombre];
    }), 'Sin profesional');
    llenarSelect(segProfesional, profesionales.map(function (fila) {
        return [String(fila.id), fila.nombre];
    }), 'Sin profesional');
    llenarSelect(actTaller, talleres.map(function (fila) {
        return [String(fila.id), (fila.fecha_programada || '') + ' · ' + fila.nombre];
    }), 'Sin taller');

    pintarBandeja();
    if (solicitudAbiertaId) abrirDetalle(solicitudAbiertaId, false);
    const listos = solicitudes.filter(entraAcompanamiento);
    mostrarAviso(listos.length ? '' : 'Aún no hay procesos con concepto favorable para acompañar.', '');
}

function filasFiltradas() {
    const estado = filtroEstado.value;
    const servicio = filtroServicio.value;
    const busqueda = String(filtroBusqueda.value || '').trim().toLowerCase();
    return solicitudes.filter(function (fila) {
        if (!entraAcompanamiento(fila)) return false;
        if (estado && fila.estado !== estado) return false;
        if (servicio && servicioProceso(fila) !== servicio) return false;
        if (!busqueda) return true;
        const texto = [
            fila.codigo_publico,
            fila.estado,
            servicioProceso(fila),
            nombrePersona(fila.persona_principal_id),
            etiqueta('conceptoEvaluacion', conceptoDe(fila.id))
        ].join(' ').toLowerCase();
        return texto.indexOf(busqueda) !== -1;
    });
}

function pintarBandeja() {
    const filas = filasFiltradas();
    cuerpo.innerHTML = '';
    if (!filas.length) {
        cuerpo.innerHTML = '<tr><td colspan="6">No hay procesos con ese criterio.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        if (String(fila.id) === String(solicitudAbiertaId)) tr.className = 'fila-activa';
        tr.innerHTML =
            '<td>' + escapar(codigoVisible(fila)) + '</td>' +
            '<td>' + escapar(nombrePersona(fila.persona_principal_id)) + '</td>' +
            '<td>' + escapar(etiquetaServicio(servicioProceso(fila))) + '</td>' +
            '<td>' + escapar(etiqueta('conceptoEvaluacion', conceptoDe(fila.id))) + '</td>' +
            '<td><span class="estado-pill">' + escapar(etiqueta('estadoSolicitud', fila.estado)) + '</span></td>' +
            '<td class="actions-cell"><button class="btn-warning" type="button" data-abrir="' + escapar(fila.id) + '">Abrir</button></td>';
        cuerpo.appendChild(tr);
    });
}

function datoDetalle(etiquetaCampo, valor) {
    return '<div class="detalle-item"><span>' + escapar(etiquetaCampo) + '</span><strong>' + escapar(valor || '—') + '</strong></div>';
}

function abrirDetalle(id, hacerScroll) {
    const fila = solicitudPorId(id);
    if (!fila) return;
    solicitudAbiertaId = fila.id;
    detalleCard.hidden = false;
    detalleTitulo.textContent = codigoVisible(fila);
    detalleLead.textContent = etiqueta('estadoSolicitud', fila.estado) + ' · ' + nombrePersona(fila.persona_principal_id);
    detalleDatos.innerHTML =
        datoDetalle('Concepto', etiqueta('conceptoEvaluacion', conceptoDe(fila.id))) +
        datoDetalle('Frente', etiqueta('frente', fila.frente)) +
        datoDetalle('Servicio recomendado', etiquetaServicio(fila.servicio_recomendado)) +
        datoDetalle('Servicio recibido', etiquetaServicio(fila.servicio_recibido)) +
        datoDetalle('Modalidad', etiqueta('modalidad', fila.modalidad)) +
        datoDetalle('Motivo de cierre', fila.motivo_cierre || 'Sin cierre');

    actServicio.value = servicioProceso(fila) || '';
    actModalidad.value = fila.modalidad || '';
    actualizarAcciones(fila);
    pintarActividades(fila.id);
    pintarEventos(fila.id);
    pintarSeguimientos(fila.id);
    pintarBandeja();
    if (hacerScroll !== false) {
        detalleCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function actualizarAcciones(fila) {
    const cerrado = fila.estado === 'CERRADA' || fila.estado === 'CANCELADA';
    btnPreparacion.disabled = fila.estado !== 'CONCEPTO_EMITIDO';
    btnSeguimiento.disabled = fila.estado !== 'ACTIVA' || !tieneIntervencion(fila.id);
    actForm.querySelector('button[type="submit"]').disabled = cerrado || fila.estado === 'CONCEPTO_EMITIDO';
    segForm.querySelector('button[type="submit"]').disabled = cerrado || (fila.estado !== 'ACTIVA' && fila.estado !== 'SEGUIMIENTO');
    btnCerrarProceso.disabled = cerrado || !tieneIntervencion(fila.id);
}

function pintarActividades(solicitudId) {
    const filas = actividades.filter(function (item) { return String(item.solicitud_id) === String(solicitudId); });
    actBody.innerHTML = '';
    if (!filas.length) {
        actBody.innerHTML = '<tr><td colspan="6">Sin actividades.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + escapar(fila.fecha || '—') + '</td>' +
            '<td>' + escapar(etiqueta('tipoActividad', fila.tipo)) + '</td>' +
            '<td>' + escapar(nombreProfesional(fila.profesional_id)) + '</td>' +
            '<td>' + escapar(etiquetaServicio(fila.servicio)) + '</td>' +
            '<td>' + escapar(fila.resultado_breve || '—') + '</td>' +
            '<td>' + (fila.hubo_evento_adverso ? 'Sí' : 'No') + '</td>';
        actBody.appendChild(tr);
    });
}

function pintarEventos(solicitudId) {
    const filas = eventos.filter(function (item) { return String(item.solicitud_id) === String(solicitudId); });
    evBody.innerHTML = '';
    if (!filas.length) {
        evBody.innerHTML = '<tr><td colspan="6">Sin eventos adversos.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + escapar(fila.fecha || '—') + '</td>' +
            '<td>' + escapar(fila.tipo) + '</td>' +
            '<td>' + escapar(etiqueta('gravedadEvento', fila.gravedad)) + '</td>' +
            '<td>' + escapar(fila.tiempo_ingesta || '—') + '</td>' +
            '<td>' + escapar(fila.conducta || '—') + '</td>' +
            '<td>' + escapar(fila.desenlace || '—') + '</td>';
        evBody.appendChild(tr);
    });
}

function pintarSeguimientos(solicitudId) {
    const filas = seguimientos.filter(function (item) { return String(item.solicitud_id) === String(solicitudId); });
    segBody.innerHTML = '';
    if (!filas.length) {
        segBody.innerHTML = '<tr><td colspan="5">Sin seguimientos.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + escapar(fila.fecha || '—') + '</td>' +
            '<td>' + escapar(nombreProfesional(fila.profesional_id)) + '</td>' +
            '<td>' + escapar(fila.evolucion || '—') + '</td>' +
            '<td>' + escapar(fila.resultado || '—') + '</td>' +
            '<td>' + (fila.requiere_seguimiento === true ? 'Sí' : fila.requiere_seguimiento === false ? 'No' : '—') + '</td>';
        segBody.appendChild(tr);
    });
}

function mostrarEvento() {
    eventoCampos.hidden = !actEvento.checked;
}

function cerrarDetalle() {
    solicitudAbiertaId = null;
    detalleCard.hidden = true;
    pintarBandeja();
}

async function actualizarSolicitud(id, datos) {
    datos.updated_at = new Date().toISOString();
    const { error } = await supabaseClient.from('solicitudes').update(datos).eq('id', id);
    if (error) throw error;
}

async function pasarAPreparacion() {
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila || fila.estado !== 'CONCEPTO_EMITIDO') {
        mostrarAviso('Solo un proceso con concepto emitido pasa a preparación.', 'error');
        return;
    }
    try {
        await actualizarSolicitud(fila.id, { estado: 'EN_PREPARACION' });
        await cargarTodo();
        mostrarAviso('El proceso quedó en preparación.', 'ok');
    } catch (err) {
        mostrarAviso('No se pudo pasar el proceso a preparación.', 'error');
    }
}

async function pasarASeguimiento() {
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila || fila.estado !== 'ACTIVA' || !tieneIntervencion(fila.id)) {
        mostrarAviso('Registra la intervención antes de pasar a seguimiento.', 'error');
        return;
    }
    try {
        await actualizarSolicitud(fila.id, { estado: 'SEGUIMIENTO' });
        await cargarTodo();
        mostrarAviso('El proceso quedó en seguimiento.', 'ok');
    } catch (err) {
        mostrarAviso('No se pudo pasar el proceso a seguimiento.', 'error');
    }
}

async function guardarActividad(e) {
    e.preventDefault();
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila) {
        mostrarAviso('Abre un proceso para registrar la actividad.', 'error');
        return;
    }
    if (fila.estado === 'CONCEPTO_EMITIDO') {
        mostrarAviso('Pasa el proceso a preparación antes de registrar la actividad.', 'error');
        return;
    }
    if (fila.estado === 'CERRADA' || fila.estado === 'CANCELADA') {
        mostrarAviso('El proceso ya está cerrado.', 'error');
        return;
    }
    if (!actTipo.value || !actFecha.value) {
        mostrarAviso('Tipo y fecha son obligatorios.', 'error');
        return;
    }
    if (actEvento.checked && !String(evTipo.value || '').trim()) {
        mostrarAviso('El evento adverso necesita un tipo.', 'error');
        return;
    }

    const datos = {
        solicitud_id: Number(fila.id),
        persona_id: Number(fila.persona_principal_id),
        profesional_id: actProfesional.value ? Number(actProfesional.value) : null,
        taller_id: actTaller.value ? Number(actTaller.value) : null,
        tipo: actTipo.value,
        fecha: actFecha.value,
        servicio: actServicio.value || servicioProceso(fila) || null,
        modalidad: actModalidad.value || null,
        sustancia: actSustancia.value || null,
        dosis: textoONull(actDosis.value),
        via: actVia.value || null,
        resultado_breve: textoONull(actResultado.value),
        hubo_evento_adverso: !!actEvento.checked
    };

    const resultado = await supabaseClient.from('actividades').insert([datos]).select().single();
    if (resultado.error) {
        mostrarAviso('No se pudo guardar la actividad.', 'error');
        return;
    }
    if (actEvento.checked) {
        const evento = await supabaseClient.from('eventos_adversos').insert([{
            actividad_id: Number(resultado.data.id),
            solicitud_id: Number(fila.id),
            tipo: String(evTipo.value).trim(),
            fecha: evFecha.value || actFecha.value,
            gravedad: evGravedad.value || null,
            tiempo_ingesta: textoONull(evTiempo.value),
            conducta: textoONull(evConducta.value),
            desenlace: textoONull(evDesenlace.value)
        }]);
        if (evento.error) {
            mostrarAviso('La actividad quedó guardada, pero no el evento adverso.', 'error');
            await cargarTodo();
            return;
        }
    }

    const cambios = {};
    if (actTipo.value === 'INTERVENCION') {
        cambios.estado = fila.estado === 'SEGUIMIENTO' ? 'SEGUIMIENTO' : 'ACTIVA';
        cambios.servicio_recibido = datos.servicio;
    }
    if (Object.keys(cambios).length) {
        try {
            await actualizarSolicitud(fila.id, cambios);
        } catch (err) {
            mostrarAviso('La actividad se guardó, pero no se actualizó el estado.', 'error');
            await cargarTodo();
            return;
        }
    }
    actForm.reset();
    actFecha.value = hoyISO();
    evFecha.value = hoyISO();
    actTipo.value = 'INTERVENCION';
    mostrarEvento();
    await cargarTodo();
    mostrarAviso('Actividad registrada.', 'ok');
}

async function guardarSeguimiento(e) {
    e.preventDefault();
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila || (fila.estado !== 'ACTIVA' && fila.estado !== 'SEGUIMIENTO')) {
        mostrarAviso('El seguimiento se registra cuando el proceso está activo o en seguimiento.', 'error');
        return;
    }
    if (!segFecha.value) {
        mostrarAviso('La fecha de seguimiento es obligatoria.', 'error');
        return;
    }
    const { error } = await supabaseClient.from('seguimientos').insert([{
        solicitud_id: Number(fila.id),
        profesional_id: segProfesional.value ? Number(segProfesional.value) : null,
        fecha: segFecha.value,
        evolucion: textoONull(segEvolucion.value),
        resultado: textoONull(segResultado.value),
        requiere_seguimiento: segRequiere.value === 'S' ? true : segRequiere.value === 'N' ? false : null
    }]);
    if (error) {
        mostrarAviso('No se pudo guardar el seguimiento.', 'error');
        return;
    }
    if (fila.estado === 'ACTIVA') {
        await actualizarSolicitud(fila.id, { estado: 'SEGUIMIENTO' });
    }
    segForm.reset();
    segFecha.value = hoyISO();
    await cargarTodo();
    mostrarAviso('Seguimiento registrado.', 'ok');
}

async function cerrarProceso(e) {
    e.preventDefault();
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila) return;
    if (!tieneIntervencion(fila.id)) {
        mostrarAviso('Registra la intervención antes de cerrar el proceso.', 'error');
        return;
    }
    const motivo = String(cierreMotivo.value || '').trim();
    if (!motivo) {
        mostrarAviso('Indica el motivo de cierre.', 'error');
        return;
    }
    try {
        await actualizarSolicitud(fila.id, {
            estado: 'CERRADA',
            motivo_cierre: motivo,
            cerrada_at: new Date().toISOString()
        });
        cierreForm.reset();
        await cargarTodo();
        mostrarAviso('Proceso cerrado.', 'ok');
    } catch (err) {
        mostrarAviso('No se pudo cerrar el proceso.', 'error');
    }
}

function onTablaClick(evento) {
    const boton = evento.target.closest('[data-abrir]');
    if (!boton) return;
    abrirDetalle(boton.dataset.abrir, true);
}
