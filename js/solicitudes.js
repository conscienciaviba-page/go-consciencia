/* Fase D · Backoffice de proceso.
   La bandeja lleva una solicitud de Recibida a Concepto emitido. */

const form = document.getElementById('sol-form');
const idInput = document.getElementById('sol-id');
const personaSelect = document.getElementById('sol-persona');
const canalSelect = document.getElementById('sol-canal');
const origenSelect = document.getElementById('sol-origen');
const frenteSelect = document.getElementById('sol-frente');
const servicioSelect = document.getElementById('sol-servicio');
const modalidadSelect = document.getElementById('sol-modalidad');
const estadoSelect = document.getElementById('sol-estado');
const autorizaDatos = document.getElementById('sol-autoriza-datos');
const autorizaInv = document.getElementById('sol-autoriza-inv');
const alertaInput = document.getElementById('sol-alerta');
const aviso = document.getElementById('aviso-sol');
const cuerpo = document.getElementById('sol-body');
const titulo = document.getElementById('titulo-solicitud');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const filtroEstado = document.getElementById('filtro-estado');
const filtroOrigen = document.getElementById('filtro-origen');
const filtroFrente = document.getElementById('filtro-frente');
const filtroBusqueda = document.getElementById('filtro-busqueda');

const detalleCard = document.getElementById('detalle-card');
const detalleTitulo = document.getElementById('detalle-titulo');
const detalleLead = document.getElementById('detalle-lead');
const detalleDatos = document.getElementById('detalle-datos');
const detallePersonas = document.getElementById('detalle-personas');
const detalleRespuestas = document.getElementById('detalle-respuestas');
const clasifForm = document.getElementById('clasif-form');
const clasifFrente = document.getElementById('clasif-frente');
const clasifRecomendado = document.getElementById('clasif-recomendado');
const clasifModalidad = document.getElementById('clasif-modalidad');
const clasifAlerta = document.getElementById('clasif-alerta');
const btnEvaluacion = document.getElementById('btn-evaluacion');
const btnCerrarDetalle = document.getElementById('btn-cerrar-detalle');

const evalForm = document.getElementById('eval-form');
const evalSolicitud = document.getElementById('eval-solicitud');
const evalTipo = document.getElementById('eval-tipo');
const evalProfesional = document.getElementById('eval-profesional');
const evalConcepto = document.getElementById('eval-concepto');
const evalResultado = document.getElementById('eval-resultado');
const evalConducta = document.getElementById('eval-conducta');
const evalBody = document.getElementById('eval-body');

const modelo = window.VIBA_MODELO;
let personas = [];
let profesionales = [];
let solicitudes = [];
let evaluaciones = [];
let vinculos = [];
let respuestas = [];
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

function hoyISO() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return hoy.getFullYear() + '-' + mes + '-' + dia;
}

function solicitudPorId(id) {
    return solicitudes.find(function (fila) { return String(fila.id) === String(id); });
}

document.addEventListener('DOMContentLoaded', async function () {
    const catalogos = window.VIBA_CATALOGOS;
    llenarSelect(canalSelect, catalogos.canalFormulario, 'Seleccione');
    llenarSelect(origenSelect, catalogos.origenSolicitud, 'Seleccione');
    llenarSelect(frenteSelect, catalogos.frente, 'Seleccione');
    llenarSelect(servicioSelect, catalogos.servicioActivo, 'Seleccione el servicio');
    llenarSelect(modalidadSelect, catalogos.modalidad, 'Sin registrar');
    llenarSelect(estadoSelect, catalogos.estadoSolicitud, 'Seleccione');
    llenarSelect(filtroEstado, catalogos.estadoSolicitud, 'Todos los estados');
    llenarSelect(filtroOrigen, catalogos.origenSolicitud, 'Todos los orígenes');
    llenarSelect(filtroFrente, catalogos.frente, 'Todos los frentes');
    llenarSelect(clasifFrente, catalogos.frente, 'Seleccione');
    llenarSelect(clasifRecomendado, catalogos.servicioActivo, 'Seleccione el servicio');
    llenarSelect(clasifModalidad, catalogos.modalidad, 'Sin registrar');
    llenarSelect(evalTipo, catalogos.tipoEvaluacion, 'Seleccione');
    llenarSelect(evalConcepto, catalogos.conceptoEvaluacion, 'Seleccione');
    canalSelect.value = 'INTERNO';
    origenSelect.value = 'INTERNO';
    estadoSelect.value = 'RECIBIDA';

    form.addEventListener('submit', guardarSolicitud);
    btnCancelar.addEventListener('click', resetearFormulario);
    filtroEstado.addEventListener('change', pintarSolicitudes);
    filtroOrigen.addEventListener('change', pintarSolicitudes);
    filtroFrente.addEventListener('change', pintarSolicitudes);
    filtroBusqueda.addEventListener('input', pintarSolicitudes);
    clasifForm.addEventListener('submit', clasificarSolicitud);
    btnEvaluacion.addEventListener('click', pasarAEvaluacion);
    btnCerrarDetalle.addEventListener('click', cerrarDetalle);
    evalForm.addEventListener('submit', guardarEvaluacion);
    cuerpo.addEventListener('click', onTablaClick);

    await cargarTodo();
});

async function cargarTodo() {
    const faseB = await modelo.detectarFaseB();
    if (!faseB && !window.VIBA_MODO_LOCAL) {
        mostrarAviso('Fase B aún no está aplicada en Supabase. Ejecuta sql/fase_b.sql en el SQL Editor.', 'error');
        cuerpo.innerHTML = '<tr><td colspan="10">Esquema pendiente.</td></tr>';
        evalBody.innerHTML = '<tr><td colspan="6">Esquema pendiente.</td></tr>';
        return;
    }

    const [per, sol, eva, prof, vin, resp] = await Promise.all([
        supabaseClient.from('personas').select('*').order('nombre_apellidos', { ascending: true }),
        supabaseClient.from('solicitudes').select('*').order('id', { ascending: false }),
        supabaseClient.from('evaluaciones').select('*').order('id', { ascending: false }),
        supabaseClient.from('profesionales').select('*').order('nombre', { ascending: true }),
        supabaseClient.from('solicitud_personas').select('*'),
        supabaseClient.from('solicitud_respuestas').select('*').order('bloque', { ascending: true })
    ]);
    if (per.error || sol.error) {
        mostrarAviso('No se pudieron cargar las solicitudes.', 'error');
        return;
    }
    if (eva.error || vin.error || resp.error) {
        mostrarAviso('La bandeja cargó, pero faltan vínculos, respuestas o evaluaciones.', 'error');
    }
    personas = per.data || [];
    solicitudes = sol.data || [];
    evaluaciones = eva.data || [];
    profesionales = prof.data || [];
    vinculos = vin.data || [];
    respuestas = resp.data || [];

    personaSelect.innerHTML = '';
    const vacio = document.createElement('option');
    vacio.value = '';
    vacio.textContent = 'Seleccione la persona';
    personaSelect.appendChild(vacio);
    personas.forEach(function (persona) {
        const option = document.createElement('option');
        option.value = persona.id;
        option.textContent = nombrePersona(persona.id);
        personaSelect.appendChild(option);
    });
    llenarSelect(evalSolicitud, solicitudes.map(function (fila) {
        return [String(fila.id), codigoVisible(fila) + ' · ' + nombrePersona(fila.persona_principal_id)];
    }), 'Seleccione la solicitud');
    llenarSelect(evalProfesional, profesionales.map(function (fila) {
        return [String(fila.id), fila.nombre];
    }), 'Sin profesional');

    pintarSolicitudes();
    pintarEvaluaciones();
    if (solicitudAbiertaId) {
        await abrirDetalle(solicitudAbiertaId, false);
    }
    mostrarAviso(solicitudes.length ? '' : 'Aún no hay solicitudes. Pueden llegar desde el ingreso externo o crearse aquí con una persona del directorio.', '');
}

function filasFiltradas() {
    const estado = filtroEstado.value;
    const origen = filtroOrigen.value;
    const frente = filtroFrente.value;
    const busqueda = String(filtroBusqueda.value || '').trim().toLowerCase();
    return solicitudes.filter(function (fila) {
        if (estado && fila.estado !== estado) return false;
        if (origen && fila.origen !== origen) return false;
        if (frente && fila.frente !== frente) return false;
        if (!busqueda) return true;
        const texto = [
            fila.id,
            fila.codigo_publico,
            fila.origen,
            fila.frente,
            fila.servicio_solicitado,
            fila.estado,
            fila.resumen_alerta,
            nombrePersona(fila.persona_principal_id),
            nombrePersona(fila.solicitante_persona_id)
        ].join(' ').toLowerCase();
        return texto.indexOf(busqueda) !== -1;
    });
}

function pintarSolicitudes() {
    const filas = filasFiltradas();
    cuerpo.innerHTML = '';
    if (!filas.length) {
        cuerpo.innerHTML = '<tr><td colspan="10">No hay solicitudes con ese criterio.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        if (String(fila.id) === String(solicitudAbiertaId)) tr.className = 'fila-activa';
        tr.innerHTML =
            '<td>#' + escapar(fila.id) + '</td>' +
            '<td>' + escapar(fila.codigo_publico || '—') + '</td>' +
            '<td>' + escapar(etiqueta('origenSolicitud', fila.origen)) + '</td>' +
            '<td>' + escapar(nombrePersona(fila.persona_principal_id)) + '</td>' +
            '<td>' + escapar(etiqueta('frente', fila.frente)) + '</td>' +
            '<td>' + escapar(etiquetaServicio(fila.servicio_solicitado)) + '</td>' +
            '<td><span class="estado-pill">' + escapar(etiqueta('estadoSolicitud', fila.estado)) + '</span></td>' +
            '<td>' + escapar(fila.resumen_alerta || '—') + '</td>' +
            '<td>' + escapar((fila.created_at || '').slice(0, 10) || '—') + '</td>' +
            '<td class="actions-cell">' +
                '<button class="btn-warning" type="button" data-abrir="' + escapar(fila.id) + '">Abrir</button>' +
            '</td>';
        cuerpo.appendChild(tr);
    });
}

function pintarEvaluaciones() {
    evalBody.innerHTML = '';
    if (!evaluaciones.length) {
        evalBody.innerHTML = '<tr><td colspan="6">Aún no hay evaluaciones.</td></tr>';
        return;
    }
    evaluaciones.forEach(function (fila) {
        const solicitud = solicitudPorId(fila.solicitud_id);
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + escapar(solicitud ? codigoVisible(solicitud) : '#' + fila.solicitud_id) + '</td>' +
            '<td>' + escapar(etiqueta('tipoEvaluacion', fila.tipo)) + '</td>' +
            '<td>' + escapar(etiqueta('conceptoEvaluacion', fila.concepto)) + '</td>' +
            '<td>' + escapar(nombreProfesional(fila.profesional_id)) + '</td>' +
            '<td>' + escapar(fila.fecha || '—') + '</td>' +
            '<td>' + escapar(fila.resultado_breve || '—') + '</td>';
        evalBody.appendChild(tr);
    });
}

function datoDetalle(etiquetaCampo, valor) {
    return '<div class="detalle-item"><span>' + escapar(etiquetaCampo) + '</span><strong>' + escapar(valor || '—') + '</strong></div>';
}

async function abrirDetalle(id, hacerScroll) {
    const fila = solicitudPorId(id);
    if (!fila) return;
    solicitudAbiertaId = fila.id;
    detalleCard.hidden = false;
    detalleTitulo.textContent = codigoVisible(fila);
    detalleLead.textContent = etiqueta('estadoSolicitud', fila.estado) + ' · ' + nombrePersona(fila.persona_principal_id);
    detalleDatos.innerHTML =
        datoDetalle('Origen', etiqueta('origenSolicitud', fila.origen)) +
        datoDetalle('Canal', etiqueta('canalFormulario', fila.canal_formulario)) +
        datoDetalle('Frente', etiqueta('frente', fila.frente)) +
        datoDetalle('Servicio solicitado', etiquetaServicio(fila.servicio_solicitado)) +
        datoDetalle('Servicio recomendado', etiquetaServicio(fila.servicio_recomendado)) +
        datoDetalle('Modalidad', etiqueta('modalidad', fila.modalidad)) +
        datoDetalle('Beneficiario', nombrePersona(fila.persona_principal_id)) +
        datoDetalle('Solicitante', nombrePersona(fila.solicitante_persona_id)) +
        datoDetalle('Autoriza datos', fila.autoriza_datos ? 'Sí' : 'No') +
        datoDetalle('Alerta', fila.resumen_alerta || 'Sin alerta') +
        datoDetalle('Servicio recibido', etiquetaServicio(fila.servicio_recibido)) +
        datoDetalle('Cierre', fila.motivo_cierre || 'Sin cierre');

    const enlaceAcompanamiento = document.getElementById('detalle-acompanamiento');
    const estadosCurso = ['CONCEPTO_EMITIDO', 'EN_PREPARACION', 'ACTIVA', 'SEGUIMIENTO', 'CERRADA'];
    enlaceAcompanamiento.hidden = estadosCurso.indexOf(fila.estado) === -1;
    const enlaceFinanzas = document.getElementById('detalle-finanzas');
    const enlaceFinanzasHref = document.getElementById('detalle-finanzas-enlace');
    if (enlaceFinanzas && enlaceFinanzasHref) {
        enlaceFinanzas.hidden = false;
        enlaceFinanzasHref.href = 'finanzas.html?solicitud=' + encodeURIComponent(fila.id);
    }

    const ligados = vinculos.filter(function (item) { return String(item.solicitud_id) === String(fila.id); });
    detallePersonas.innerHTML = ligados.length
        ? ligados.map(function (item) {
            return '<li>' + escapar(item.rol) + ': ' + escapar(nombrePersona(item.persona_id)) + '</li>';
        }).join('')
        : '<li>Sin vínculos registrados.</li>';

    const filasResp = respuestas.filter(function (item) { return String(item.solicitud_id) === String(fila.id); });
    detalleRespuestas.innerHTML = '';
    if (!filasResp.length) {
        detalleRespuestas.innerHTML = '<tr><td colspan="3">Esta solicitud no tiene respuestas de ingreso.</td></tr>';
    } else {
        filasResp.forEach(function (item) {
            const valor = item.valor_texto || (item.valor_json != null ? JSON.stringify(item.valor_json) : '');
            if (!valor) return;
            const etiqueta = window.VIBA_INGRESO_BLOQUES && window.VIBA_INGRESO_BLOQUES.etiqueta
                ? window.VIBA_INGRESO_BLOQUES.etiqueta(item.pregunta_codigo, fila.canal_formulario)
                : item.pregunta_codigo;
            const tr = document.createElement('tr');
            tr.innerHTML =
                '<td>' + escapar(item.bloque) + '</td>' +
                '<td>' + escapar(etiqueta) + '</td>' +
                '<td>' + escapar(valor) + '</td>';
            detalleRespuestas.appendChild(tr);
        });
        if (!detalleRespuestas.children.length) {
            detalleRespuestas.innerHTML = '<tr><td colspan="3">Las respuestas de ingreso están vacías.</td></tr>';
        }
    }

    clasifFrente.value = fila.frente || '';
    clasifRecomendado.value = fila.servicio_recomendado || fila.servicio_solicitado || '';
    clasifModalidad.value = fila.modalidad || '';
    clasifAlerta.value = fila.resumen_alerta || '';
    evalSolicitud.value = String(fila.id);
    btnEvaluacion.disabled = fila.estado !== 'CLASIFICADA' && fila.estado !== 'EN_EVALUACION';
    pintarSolicitudes();
    if (hacerScroll !== false) {
        detalleCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function cerrarDetalle() {
    solicitudAbiertaId = null;
    detalleCard.hidden = true;
    document.getElementById('detalle-acompanamiento').hidden = true;
    pintarSolicitudes();
}

async function actualizarSolicitud(id, datos) {
    datos.updated_at = new Date().toISOString();
    const { error } = await supabaseClient.from('solicitudes').update(datos).eq('id', id);
    if (error) throw error;
}

async function clasificarSolicitud(e) {
    e.preventDefault();
    if (!solicitudAbiertaId) {
        mostrarAviso('Abre una solicitud de la bandeja para clasificarla.', 'error');
        return;
    }
    if (!clasifFrente.value || !clasifRecomendado.value) {
        mostrarAviso('Frente y servicio recomendado son obligatorios para clasificar.', 'error');
        return;
    }
    const fila = solicitudPorId(solicitudAbiertaId);
    const siguiente = fila && (fila.estado === 'RECIBIDA' || fila.estado === 'CLASIFICADA')
        ? 'CLASIFICADA'
        : (fila && fila.estado) || 'CLASIFICADA';
    try {
        await actualizarSolicitud(solicitudAbiertaId, {
            frente: clasifFrente.value,
            servicio_recomendado: clasifRecomendado.value,
            modalidad: clasifModalidad.value || null,
            resumen_alerta: textoONull(clasifAlerta.value),
            estado: siguiente
        });
        await cargarTodo();
        mostrarAviso('Solicitud clasificada.', 'ok');
    } catch (err) {
        mostrarAviso('No se pudo clasificar la solicitud.', 'error');
    }
}

async function pasarAEvaluacion() {
    if (!solicitudAbiertaId) return;
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila || (fila.estado !== 'CLASIFICADA' && fila.estado !== 'EN_EVALUACION')) {
        mostrarAviso('Clasifica la solicitud antes de pasarla a evaluación.', 'error');
        return;
    }
    try {
        await actualizarSolicitud(solicitudAbiertaId, { estado: 'EN_EVALUACION' });
        await cargarTodo();
        mostrarAviso('La solicitud quedó en evaluación.', 'ok');
        evalForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } catch (err) {
        mostrarAviso('No se pudo pasar la solicitud a evaluación.', 'error');
    }
}

async function guardarSolicitud(e) {
    e.preventDefault();
    if (!personaSelect.value || !servicioSelect.value || !frenteSelect.value) {
        mostrarAviso('Persona, frente y servicio son obligatorios.', 'error');
        return;
    }
    const datos = {
        origen: origenSelect.value || 'INTERNO',
        canal_formulario: canalSelect.value || 'INTERNO',
        frente: frenteSelect.value,
        servicio_solicitado: servicioSelect.value,
        modalidad: modalidadSelect.value || null,
        estado: estadoSelect.value || 'RECIBIDA',
        persona_principal_id: Number(personaSelect.value),
        solicitante_persona_id: Number(personaSelect.value),
        autoriza_datos: !!autorizaDatos.checked,
        autoriza_investigacion: !!autorizaInv.checked,
        resumen_alerta: textoONull(alertaInput.value),
        version_formulario: 'fase-d-interno',
        updated_at: new Date().toISOString()
    };
    if (datos.estado === 'CERRADA' || datos.estado === 'CANCELADA') {
        datos.cerrada_at = new Date().toISOString();
    }

    try {
        const id = idInput.value;
        let resultado;
        if (id) {
            resultado = await supabaseClient.from('solicitudes').update(datos).eq('id', id).select().single();
        } else {
            resultado = await supabaseClient.from('solicitudes').insert([datos]).select().single();
        }
        if (resultado.error) throw resultado.error;
        const solicitudId = id || (resultado.data && resultado.data.id);
        if (!id && solicitudId) {
            const codigo = 'SV-' + String(solicitudId).padStart(6, '0');
            await supabaseClient.from('solicitudes').update({ codigo_publico: codigo }).eq('id', solicitudId);
            await supabaseClient.from('solicitud_personas').insert([{
                solicitud_id: Number(solicitudId),
                persona_id: Number(personaSelect.value),
                rol: 'BENEFICIARIO'
            }, {
                solicitud_id: Number(solicitudId),
                persona_id: Number(personaSelect.value),
                rol: 'SOLICITANTE'
            }]);
        }
        resetearFormulario();
        await cargarTodo();
        mostrarAviso('Solicitud guardada.', 'ok');
    } catch (err) {
        mostrarAviso('No se pudo guardar la solicitud.', 'error');
    }
}

async function guardarEvaluacion(e) {
    e.preventDefault();
    if (!evalSolicitud.value || !evalTipo.value || !evalConcepto.value) {
        mostrarAviso('Solicitud, tipo y concepto son obligatorios para la evaluación.', 'error');
        return;
    }
    const fila = solicitudPorId(evalSolicitud.value);
    if (fila && fila.estado === 'RECIBIDA') {
        mostrarAviso('Clasifica la solicitud antes de emitir concepto.', 'error');
        return;
    }
    const datos = {
        solicitud_id: Number(evalSolicitud.value),
        tipo: evalTipo.value,
        profesional_id: evalProfesional.value ? Number(evalProfesional.value) : null,
        fecha: hoyISO(),
        concepto: evalConcepto.value,
        resultado_breve: textoONull(evalResultado.value),
        conducta: textoONull(evalConducta.value)
    };
    const { error } = await supabaseClient.from('evaluaciones').insert([datos]);
    if (error) {
        mostrarAviso('No se pudo guardar la evaluación.', 'error');
        return;
    }
    const cambios = { updated_at: new Date().toISOString() };
    if (evalConcepto.value === 'PENDIENTE') {
        cambios.estado = 'EN_EVALUACION';
    } else {
        cambios.estado = 'CONCEPTO_EMITIDO';
    }
    await supabaseClient.from('solicitudes').update(cambios).eq('id', evalSolicitud.value);
    evalForm.reset();
    await cargarTodo();
    mostrarAviso('Evaluación registrada.', 'ok');
}

function onTablaClick(evento) {
    const boton = evento.target.closest('[data-abrir]');
    if (!boton) return;
    abrirDetalle(boton.dataset.abrir, true);
}

function resetearFormulario() {
    idInput.value = '';
    form.reset();
    canalSelect.value = 'INTERNO';
    origenSelect.value = 'INTERNO';
    estadoSelect.value = 'RECIBIDA';
    titulo.textContent = 'Nueva solicitud interna';
    btnGuardar.textContent = 'Guardar';
    btnCancelar.style.display = 'none';
}
