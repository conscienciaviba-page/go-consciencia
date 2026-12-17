/* Fase F · Finanzas.
   Valor acordado, pagos, donaciones y listado para la contadora.
   Reutiliza persona y solicitud. No muestra narrativas de ingreso ni de salud. */

const aviso = document.getElementById('aviso-fin');
const cuerpo = document.getElementById('fin-body');
const filtroBusqueda = document.getElementById('filtro-busqueda');
const filtroEstado = document.getElementById('filtro-estado');
const filtroServicio = document.getElementById('filtro-servicio');

const detalleCard = document.getElementById('detalle-card');
const detalleTitulo = document.getElementById('detalle-titulo');
const detalleLead = document.getElementById('detalle-lead');
const detalleDatos = document.getElementById('detalle-datos');
const btnCerrarDetalle = document.getElementById('btn-cerrar-detalle');
const btnCondonar = document.getElementById('btn-condonar');
const btnCsv = document.getElementById('btn-csv');

const cargoForm = document.getElementById('cargo-form');
const cargoServicio = document.getElementById('cargo-servicio');
const cargoValor = document.getElementById('cargo-valor');
const cargoNota = document.getElementById('cargo-nota');

const pagoForm = document.getElementById('pago-form');
const pagoMedio = document.getElementById('pago-medio');
const pagoFecha = document.getElementById('pago-fecha');
const pagoBruto = document.getElementById('pago-bruto');
const pagoComision = document.getElementById('pago-comision');
const pagoReferencia = document.getElementById('pago-referencia');
const pagoCuenta = document.getElementById('pago-cuenta');
const pagoResponsable = document.getElementById('pago-responsable');
const pagoMoneda = document.getElementById('pago-moneda');
const pagoOriginal = document.getElementById('pago-original');
const pagoTasa = document.getElementById('pago-tasa');
const pagoVerificado = document.getElementById('pago-verificado');
const pagoBody = document.getElementById('pago-body');

const donacionForm = document.getElementById('donacion-form');
const donNombre = document.getElementById('don-nombre');
const donDocumento = document.getElementById('don-documento');
const donEmail = document.getElementById('don-email');
const donMedio = document.getElementById('don-medio');
const donFecha = document.getElementById('don-fecha');
const donValor = document.getElementById('don-valor');
const donReferencia = document.getElementById('don-referencia');
const donVerificado = document.getElementById('don-verificado');
const donBody = document.getElementById('don-body');
const contaBody = document.getElementById('conta-body');

const modelo = window.VIBA_MODELO;

let personas = [];
let profesionales = [];
let solicitudes = [];
let cargos = [];
let pagos = [];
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

function numero(valor) {
    const n = Number(valor);
    return Number.isFinite(n) ? n : 0;
}

function cop(valor) {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(numero(valor));
}

function nombrePersona(id) {
    const persona = personas.find(function (fila) { return String(fila.id) === String(id); });
    if (!persona) return id ? 'Persona ' + id : '—';
    return modelo.documentoVisible(persona) + ' · ' + modelo.nombreVisible(persona);
}

function personaPorId(id) {
    return personas.find(function (fila) { return String(fila.id) === String(id); });
}

function codigoVisible(fila) {
    return fila.codigo_publico || ('#' + fila.id);
}

function solicitudPorId(id) {
    return solicitudes.find(function (fila) { return String(fila.id) === String(id); });
}

function servicioProceso(fila) {
    return fila.servicio_recibido || fila.servicio_recomendado || fila.servicio_solicitado;
}

function cargoDe(solicitudId) {
    return cargos.find(function (item) { return String(item.solicitud_id) === String(solicitudId); });
}

function pagosDe(solicitudId) {
    return pagos.filter(function (item) {
        return item.tipo === 'APORTE' && String(item.solicitud_id) === String(solicitudId);
    });
}

function pagadoVerificado(solicitudId) {
    return pagosDe(solicitudId)
        .filter(function (item) { return item.estado === 'VERIFICADO'; })
        .reduce(function (suma, item) { return suma + numero(item.valor_neto); }, 0);
}

function saldoDe(solicitudId) {
    const cargo = cargoDe(solicitudId);
    if (!cargo) return null;
    if (cargo.estado === 'CONDONADO') return 0;
    return Math.max(0, numero(cargo.valor_acordado) - pagadoVerificado(solicitudId));
}

function estadoCargoCalculado(cargo, solicitudId) {
    if (!cargo) return '';
    if (cargo.estado === 'CONDONADO') return 'CONDONADO';
    const pagado = pagadoVerificado(solicitudId);
    if (pagado <= 0) return 'PENDIENTE';
    if (pagado + 0.009 >= numero(cargo.valor_acordado)) return 'PAGADO';
    return 'PARCIAL';
}

function referenciaAporte(servicio) {
    const par = (window.VIBA_CATALOGOS.aporteReferencia || []).find(function (item) { return item[0] === servicio; });
    return par ? par[1] : '';
}

document.addEventListener('DOMContentLoaded', async function () {
    const catalogos = window.VIBA_CATALOGOS;
    llenarSelect(filtroEstado, catalogos.estadoCargo, 'Todos los cargos');
    llenarSelect(filtroServicio, catalogos.servicioActivo, 'Todos los servicios');
    llenarSelect(cargoServicio, catalogos.servicioActivo, 'Usar el del proceso');
    llenarSelect(pagoMedio, catalogos.medioPago, 'Seleccione');
    llenarSelect(donMedio, catalogos.medioPago, 'Seleccione');
    pagoFecha.value = hoyISO();
    donFecha.value = hoyISO();

    filtroEstado.addEventListener('change', pintarBandeja);
    filtroServicio.addEventListener('change', pintarBandeja);
    filtroBusqueda.addEventListener('input', pintarBandeja);
    cuerpo.addEventListener('click', onTablaClick);
    pagoBody.addEventListener('click', onPagoClick);
    donBody.addEventListener('click', onDonacionClick);
    btnCerrarDetalle.addEventListener('click', cerrarDetalle);
    btnCondonar.addEventListener('click', condonarCargo);
    btnCsv.addEventListener('click', descargarListado);
    cargoForm.addEventListener('submit', guardarCargo);
    pagoForm.addEventListener('submit', guardarPago);
    donacionForm.addEventListener('submit', guardarDonacion);
    cargoServicio.addEventListener('change', function () {
        if (!cargoValor.value) cargoValor.value = referenciaAporte(cargoServicio.value);
    });

    await cargarTodo();
    const pedida = new URLSearchParams(window.location.search).get('solicitud');
    if (pedida) abrirDetalle(pedida, true);
});

async function cargarTodo() {
    const faseB = await modelo.detectarFaseB();
    const faseF = await modelo.detectarFaseF();
    if (!faseB && !window.VIBA_MODO_LOCAL) {
        mostrarAviso('Fase B aún no está aplicada en Supabase. Ejecuta sql/fase_b.sql.', 'error');
        cuerpo.innerHTML = '<tr><td colspan="8">Esquema pendiente.</td></tr>';
        return;
    }
    if (!faseF && !window.VIBA_MODO_LOCAL) {
        mostrarAviso('Fase F aún no está aplicada en Supabase. Ejecuta sql/fase_f.sql en el SQL Editor.', 'error');
        cuerpo.innerHTML = '<tr><td colspan="8">Esquema pendiente.</td></tr>';
        return;
    }

    const [per, sol, prof, car, pag] = await Promise.all([
        supabaseClient.from('personas').select('*').order('nombre_apellidos', { ascending: true }),
        supabaseClient.from('solicitudes').select('*').order('id', { ascending: false }),
        supabaseClient.from('profesionales').select('*').order('nombre', { ascending: true }),
        supabaseClient.from('cargos').select('*').order('id', { ascending: false }),
        supabaseClient.from('pagos').select('*').order('id', { ascending: false })
    ]);
    if (per.error || sol.error || car.error || pag.error) {
        mostrarAviso('No se pudieron cargar los cargos y pagos.', 'error');
        return;
    }
    personas = per.data || [];
    solicitudes = sol.data || [];
    profesionales = prof.data || [];
    cargos = car.data || [];
    pagos = pag.data || [];

    llenarSelect(pagoResponsable, profesionales.map(function (fila) {
        return [String(fila.id), fila.nombre];
    }), 'Sin responsable');

    pintarBandeja();
    pintarDonaciones();
    pintarContabilidad();
    if (solicitudAbiertaId) abrirDetalle(solicitudAbiertaId, false);
    mostrarAviso(solicitudes.length ? '' : 'Aún no hay solicitudes para asignar valor.', '');
}

function filasFiltradas() {
    const estado = filtroEstado.value;
    const servicio = filtroServicio.value;
    const busqueda = String(filtroBusqueda.value || '').trim().toLowerCase();
    return solicitudes.filter(function (fila) {
        const cargo = cargoDe(fila.id);
        const estadoCargo = estadoCargoCalculado(cargo, fila.id);
        if (estado && estadoCargo !== estado) return false;
        if (estado && !cargo) return false;
        if (servicio && servicioProceso(fila) !== servicio) return false;
        if (!busqueda) return true;
        const texto = [
            fila.codigo_publico,
            fila.estado,
            servicioProceso(fila),
            nombrePersona(fila.persona_principal_id),
            estadoCargo
        ].join(' ').toLowerCase();
        return texto.indexOf(busqueda) !== -1;
    });
}

function pintarBandeja() {
    const filas = filasFiltradas();
    cuerpo.innerHTML = '';
    if (!filas.length) {
        cuerpo.innerHTML = '<tr><td colspan="8">No hay procesos con ese criterio.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const cargo = cargoDe(fila.id);
        const tr = document.createElement('tr');
        if (String(fila.id) === String(solicitudAbiertaId)) tr.className = 'fila-activa';
        const saldo = saldoDe(fila.id);
        tr.innerHTML =
            '<td>' + escapar(codigoVisible(fila)) + '</td>' +
            '<td>' + escapar(nombrePersona(fila.persona_principal_id)) + '</td>' +
            '<td>' + escapar(etiquetaServicio(servicioProceso(fila))) + '</td>' +
            '<td>' + escapar(cargo ? cop(cargo.valor_acordado) : 'Sin valor') + '</td>' +
            '<td>' + escapar(cargo ? cop(pagadoVerificado(fila.id)) : '—') + '</td>' +
            '<td>' + escapar(saldo == null ? '—' : cop(saldo)) + '</td>' +
            '<td><span class="estado-pill">' + escapar(cargo ? etiqueta('estadoCargo', estadoCargoCalculado(cargo, fila.id)) : 'Sin cargo') + '</span></td>' +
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
    const persona = personaPorId(fila.persona_principal_id);
    const cargo = cargoDe(fila.id);
    solicitudAbiertaId = fila.id;
    detalleCard.hidden = false;
    detalleTitulo.textContent = codigoVisible(fila);
    detalleLead.textContent = etiqueta('estadoSolicitud', fila.estado) + ' · ' + nombrePersona(fila.persona_principal_id);
    detalleDatos.innerHTML =
        datoDetalle('Persona', persona ? modelo.nombreVisible(persona) : '—') +
        datoDetalle('Documento', persona ? modelo.documentoVisible(persona) : '—') +
        datoDetalle('Correo', persona && persona.email ? persona.email : '—') +
        datoDetalle('Teléfono', persona ? (modelo.telefonoTxt(persona) || '—') : '—') +
        datoDetalle('Servicio', etiquetaServicio(servicioProceso(fila))) +
        datoDetalle('Valor acordado', cargo ? cop(cargo.valor_acordado) : 'Sin asignar') +
        datoDetalle('Verificado', cop(pagadoVerificado(fila.id))) +
        datoDetalle('Saldo', cargo ? cop(saldoDe(fila.id)) : '—');

    cargoServicio.value = (cargo && cargo.servicio) || servicioProceso(fila) || '';
    cargoValor.value = cargo ? cargo.valor_acordado : (referenciaAporte(servicioProceso(fila)) || '');
    cargoNota.value = cargo && cargo.nota ? cargo.nota : '';
    btnCondonar.disabled = !cargo || cargo.estado === 'CONDONADO';
    pintarPagos(fila.id);
    pintarBandeja();
    if (hacerScroll !== false) {
        detalleCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function pintarPagos(solicitudId) {
    const filas = pagosDe(solicitudId);
    pagoBody.innerHTML = '';
    if (!filas.length) {
        pagoBody.innerHTML = '<tr><td colspan="8">Sin pagos.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        const acciones = fila.estado === 'REPORTADO'
            ? '<button class="btn-primary" type="button" data-verificar="' + escapar(fila.id) + '">Verificar</button>' +
              '<button class="btn-secondary" type="button" data-rechazar="' + escapar(fila.id) + '">Rechazar</button>'
            : '—';
        tr.innerHTML =
            '<td>' + escapar(fila.fecha || '—') + '</td>' +
            '<td>' + escapar(etiqueta('medioPago', fila.medio)) + '</td>' +
            '<td>' + escapar(fila.referencia || fila.responsable_texto || '—') + '</td>' +
            '<td>' + escapar(cop(fila.valor_bruto)) + '</td>' +
            '<td>' + escapar(cop(fila.comision)) + '</td>' +
            '<td>' + escapar(cop(fila.valor_neto)) + '</td>' +
            '<td><span class="estado-pill">' + escapar(etiqueta('estadoPago', fila.estado)) + '</span></td>' +
            '<td class="actions-cell">' + acciones + '</td>';
        pagoBody.appendChild(tr);
    });
}

function donanteVisible(fila) {
    if (fila.persona_id) return nombrePersona(fila.persona_id);
    return fila.donante_nombre || 'Donante';
}

function pintarDonaciones() {
    const filas = pagos.filter(function (item) { return item.tipo === 'DONACION'; });
    donBody.innerHTML = '';
    if (!filas.length) {
        donBody.innerHTML = '<tr><td colspan="7">Sin donaciones.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        const acciones = fila.estado === 'REPORTADO'
            ? '<button class="btn-primary" type="button" data-verificar-don="' + escapar(fila.id) + '">Verificar</button>' +
              '<button class="btn-secondary" type="button" data-rechazar-don="' + escapar(fila.id) + '">Rechazar</button>'
            : '—';
        tr.innerHTML =
            '<td>' + escapar(fila.fecha || '—') + '</td>' +
            '<td>' + escapar(donanteVisible(fila)) + '</td>' +
            '<td>' + escapar(etiqueta('medioPago', fila.medio)) + '</td>' +
            '<td>' + escapar(fila.referencia || '—') + '</td>' +
            '<td>' + escapar(cop(fila.valor_neto)) + '</td>' +
            '<td><span class="estado-pill">' + escapar(etiqueta('estadoPago', fila.estado)) + '</span></td>' +
            '<td class="actions-cell">' + acciones + '</td>';
        donBody.appendChild(tr);
    });
}

function filasContables() {
    return pagos.filter(function (fila) { return fila.estado === 'VERIFICADO'; }).map(function (fila) {
        const solicitud = fila.solicitud_id ? solicitudPorId(fila.solicitud_id) : null;
        const persona = fila.persona_id ? personaPorId(fila.persona_id) : null;
        const cargo = fila.solicitud_id ? cargoDe(fila.solicitud_id) : null;
        return {
            fecha: fila.fecha || '',
            tipo: fila.tipo === 'DONACION' ? 'Donación' : 'Aporte',
            codigo: solicitud ? codigoVisible(solicitud) : '',
            nombre: persona ? modelo.nombreVisible(persona) : (fila.donante_nombre || ''),
            documento: persona ? modelo.documentoVisible(persona) : (fila.donante_documento || ''),
            servicio: cargo ? etiquetaServicio(cargo.servicio) : (solicitud ? etiquetaServicio(servicioProceso(solicitud)) : ''),
            medio: etiqueta('medioPago', fila.medio),
            referencia: fila.referencia || fila.cuenta_receptora || fila.responsable_texto || '',
            bruto: numero(fila.valor_bruto),
            comision: numero(fila.comision),
            neto: numero(fila.valor_neto)
        };
    });
}

function pintarContabilidad() {
    const filas = filasContables();
    contaBody.innerHTML = '';
    if (!filas.length) {
        contaBody.innerHTML = '<tr><td colspan="11">Sin movimientos verificados.</td></tr>';
        return;
    }
    filas.forEach(function (fila) {
        const tr = document.createElement('tr');
        tr.innerHTML =
            '<td>' + escapar(fila.fecha) + '</td>' +
            '<td>' + escapar(fila.tipo) + '</td>' +
            '<td>' + escapar(fila.codigo || '—') + '</td>' +
            '<td>' + escapar(fila.nombre || '—') + '</td>' +
            '<td>' + escapar(fila.documento || '—') + '</td>' +
            '<td>' + escapar(fila.servicio || '—') + '</td>' +
            '<td>' + escapar(fila.medio) + '</td>' +
            '<td>' + escapar(fila.referencia || '—') + '</td>' +
            '<td>' + escapar(cop(fila.bruto)) + '</td>' +
            '<td>' + escapar(cop(fila.comision)) + '</td>' +
            '<td>' + escapar(cop(fila.neto)) + '</td>';
        contaBody.appendChild(tr);
    });
}

function cerrarDetalle() {
    solicitudAbiertaId = null;
    detalleCard.hidden = true;
    pintarBandeja();
}

async function sincronizarEstadoCargo(solicitudId) {
    const cargo = cargoDe(solicitudId);
    if (!cargo || cargo.estado === 'CONDONADO') return;
    const estado = estadoCargoCalculado(cargo, solicitudId);
    if (estado === cargo.estado) return;
    const { error } = await supabaseClient.from('cargos').update({
        estado: estado,
        updated_at: new Date().toISOString()
    }).eq('id', cargo.id);
    if (error) throw error;
}

async function guardarCargo(e) {
    e.preventDefault();
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila) {
        mostrarAviso('Abre un proceso para asignar el valor.', 'error');
        return;
    }
    if (!fila.persona_principal_id) {
        mostrarAviso('El proceso no tiene persona principal.', 'error');
        return;
    }
    const valor = numero(cargoValor.value);
    if (cargoValor.value === '' || valor < 0) {
        mostrarAviso('Indica el valor acordado.', 'error');
        return;
    }
    const existente = cargoDe(fila.id);
    const datos = {
        solicitud_id: Number(fila.id),
        persona_id: Number(fila.persona_principal_id),
        servicio: cargoServicio.value || servicioProceso(fila) || null,
        valor_acordado: valor,
        moneda: 'COP',
        nota: textoONull(cargoNota.value),
        updated_at: new Date().toISOString()
    };
    let error;
    if (existente) {
        datos.estado = existente.estado === 'CONDONADO' ? 'CONDONADO' : existente.estado;
        const resultado = await supabaseClient.from('cargos').update(datos).eq('id', existente.id);
        error = resultado.error;
    } else {
        datos.estado = 'PENDIENTE';
        const resultado = await supabaseClient.from('cargos').insert([datos]);
        error = resultado.error;
    }
    if (error) {
        mostrarAviso('No se pudo guardar el valor acordado.', 'error');
        return;
    }
    await cargarTodo();
    await sincronizarEstadoCargo(fila.id);
    await cargarTodo();
    mostrarAviso('Valor acordado guardado.', 'ok');
}

function leerPagoBase(medio, bruto, comision, referencia, cuenta, responsableTexto) {
    if (!medio) return { ok: false, mensaje: 'Elige el medio de pago.' };
    if (!(bruto > 0)) return { ok: false, mensaje: 'El valor debe ser mayor que cero.' };
    if (comision < 0 || comision > bruto) return { ok: false, mensaje: 'La comisión no puede superar el valor.' };
    if (medio !== 'EFECTIVO' && !referencia) return { ok: false, mensaje: 'Indica la referencia o el identificador.' };
    if (medio === 'EFECTIVO' && !responsableTexto) return { ok: false, mensaje: 'Indica quién recibió el efectivo.' };
    if (medio === 'TRANSFERENCIA_LLAVE' && !cuenta) return { ok: false, mensaje: 'Indica la cuenta o llave receptora.' };
    return { ok: true };
}

async function guardarPago(e) {
    e.preventDefault();
    const fila = solicitudPorId(solicitudAbiertaId);
    if (!fila) {
        mostrarAviso('Abre un proceso para registrar el pago.', 'error');
        return;
    }
    const cargo = cargoDe(fila.id);
    if (!cargo) {
        mostrarAviso('Guarda el valor acordado antes de registrar el pago.', 'error');
        return;
    }
    if (cargo.estado === 'CONDONADO') {
        mostrarAviso('El cargo está condonado.', 'error');
        return;
    }
    const medio = pagoMedio.value;
    const bruto = numero(pagoBruto.value);
    const comision = numero(pagoComision.value);
    const referencia = textoONull(pagoReferencia.value);
    const cuenta = textoONull(pagoCuenta.value);
    const profesional = profesionales.find(function (item) { return String(item.id) === String(pagoResponsable.value); });
    const responsableTexto = profesional ? profesional.nombre : null;
    const leido = leerPagoBase(medio, bruto, comision, referencia, cuenta, responsableTexto);
    if (!leido.ok) {
        mostrarAviso(leido.mensaje, 'error');
        return;
    }
    if (!pagoFecha.value) {
        mostrarAviso('Indica la fecha del pago.', 'error');
        return;
    }
    const verificado = !!pagoVerificado.checked;
    const datos = {
        tipo: 'APORTE',
        cargo_id: Number(cargo.id),
        solicitud_id: Number(fila.id),
        persona_id: Number(fila.persona_principal_id),
        medio: medio,
        fecha: pagoFecha.value,
        valor_bruto: bruto,
        comision: comision,
        valor_neto: bruto - comision,
        moneda: 'COP',
        moneda_original: textoONull(pagoMoneda.value),
        valor_original: pagoOriginal.value ? numero(pagoOriginal.value) : null,
        tasa_conversion: pagoTasa.value ? numero(pagoTasa.value) : null,
        referencia: referencia,
        cuenta_receptora: cuenta,
        responsable_id: pagoResponsable.value ? Number(pagoResponsable.value) : null,
        responsable_texto: responsableTexto,
        estado: verificado ? 'VERIFICADO' : 'REPORTADO',
        origen: 'INTERNO',
        verificado_at: verificado ? new Date().toISOString() : null
    };
    const { error } = await supabaseClient.from('pagos').insert([datos]);
    if (error) {
        mostrarAviso('No se pudo registrar el pago.', 'error');
        return;
    }
    pagoForm.reset();
    pagoFecha.value = hoyISO();
    pagoComision.value = '0';
    pagoVerificado.checked = true;
    await cargarTodo();
    if (verificado) {
        try {
            await sincronizarEstadoCargo(fila.id);
        } catch (err) {
            mostrarAviso('El pago quedó guardado, pero no se actualizó el saldo.', 'error');
            await cargarTodo();
            return;
        }
        await cargarTodo();
    }
    mostrarAviso(verificado ? 'Pago verificado. El saldo quedó actualizado.' : 'Pago reportado. Falta verificarlo.', 'ok');
}

async function cambiarEstadoPago(id, estado) {
    const pago = pagos.find(function (item) { return String(item.id) === String(id); });
    if (!pago) return;
    const { error } = await supabaseClient.from('pagos').update({
        estado: estado,
        verificado_at: estado === 'VERIFICADO' ? new Date().toISOString() : null
    }).eq('id', pago.id);
    if (error) {
        mostrarAviso('No se pudo actualizar el pago.', 'error');
        return;
    }
    await cargarTodo();
    if (pago.solicitud_id && estado === 'VERIFICADO') {
        try {
            await sincronizarEstadoCargo(pago.solicitud_id);
        } catch (err) {
            mostrarAviso('El pago se verificó, pero no se actualizó el saldo.', 'error');
            await cargarTodo();
            return;
        }
        await cargarTodo();
    }
    mostrarAviso(estado === 'VERIFICADO' ? 'Pago verificado.' : 'Pago rechazado.', 'ok');
}

async function guardarDonacion(e) {
    e.preventDefault();
    const nombre = textoONull(donNombre.value);
    const medio = donMedio.value;
    const bruto = numero(donValor.value);
    const referencia = textoONull(donReferencia.value);
    if (!nombre) {
        mostrarAviso('Indica el nombre de quien dona.', 'error');
        return;
    }
    if (!medio) {
        mostrarAviso('Elige el medio de la donación.', 'error');
        return;
    }
    if (!(bruto > 0)) {
        mostrarAviso('El valor de la donación debe ser mayor que cero.', 'error');
        return;
    }
    if (medio !== 'EFECTIVO' && !referencia) {
        mostrarAviso('Indica la referencia de la donación.', 'error');
        return;
    }
    if (!donFecha.value) {
        mostrarAviso('Indica la fecha de la donación.', 'error');
        return;
    }
    const verificado = !!donVerificado.checked;
    const { error } = await supabaseClient.from('pagos').insert([{
        tipo: 'DONACION',
        donante_nombre: nombre,
        donante_documento: textoONull(donDocumento.value),
        donante_email: textoONull(donEmail.value),
        medio: medio,
        fecha: donFecha.value,
        valor_bruto: bruto,
        comision: 0,
        valor_neto: bruto,
        moneda: 'COP',
        referencia: referencia,
        estado: verificado ? 'VERIFICADO' : 'REPORTADO',
        origen: 'INTERNO',
        verificado_at: verificado ? new Date().toISOString() : null
    }]);
    if (error) {
        mostrarAviso('No se pudo registrar la donación.', 'error');
        return;
    }
    donacionForm.reset();
    donFecha.value = hoyISO();
    donVerificado.checked = true;
    await cargarTodo();
    mostrarAviso(verificado ? 'Donación verificada.' : 'Donación reportada.', 'ok');
}

async function condonarCargo() {
    const cargo = cargoDe(solicitudAbiertaId);
    if (!cargo) {
        mostrarAviso('Guarda el valor acordado antes de condonar.', 'error');
        return;
    }
    const { error } = await supabaseClient.from('cargos').update({
        estado: 'CONDONADO',
        updated_at: new Date().toISOString()
    }).eq('id', cargo.id);
    if (error) {
        mostrarAviso('No se pudo condonar el cargo.', 'error');
        return;
    }
    await cargarTodo();
    mostrarAviso('Cargo condonado. El saldo quedó en cero.', 'ok');
}

function csvCelda(valor) {
    const texto = String(valor == null ? '' : valor);
    if (/[",\n]/.test(texto)) return '"' + texto.replace(/"/g, '""') + '"';
    return texto;
}

function descargarListado() {
    const filas = filasContables();
    if (!filas.length) {
        mostrarAviso('No hay movimientos verificados para el listado.', 'error');
        return;
    }
    const encabezado = ['Fecha', 'Tipo', 'Codigo', 'Persona', 'Documento', 'Servicio', 'Medio', 'Referencia', 'Bruto', 'Comision', 'Neto'];
    const lineas = [encabezado.join(',')].concat(filas.map(function (fila) {
        return [fila.fecha, fila.tipo, fila.codigo, fila.nombre, fila.documento, fila.servicio, fila.medio, fila.referencia, fila.bruto, fila.comision, fila.neto]
            .map(csvCelda).join(',');
    }));
    const blob = new Blob([lineas.join('\n')], { type: 'text/csv;charset=utf-8' });
    const enlace = document.createElement('a');
    enlace.href = URL.createObjectURL(blob);
    enlace.download = 'listado-contable.csv';
    enlace.click();
    URL.revokeObjectURL(enlace.href);
    mostrarAviso('Listado descargado.', 'ok');
}

function onTablaClick(evento) {
    const boton = evento.target.closest('[data-abrir]');
    if (!boton) return;
    abrirDetalle(boton.dataset.abrir, true);
}

function onPagoClick(evento) {
    const verificar = evento.target.closest('[data-verificar]');
    const rechazar = evento.target.closest('[data-rechazar]');
    if (verificar) cambiarEstadoPago(verificar.dataset.verificar, 'VERIFICADO');
    if (rechazar) cambiarEstadoPago(rechazar.dataset.rechazar, 'RECHAZADO');
}

function onDonacionClick(evento) {
    const verificar = evento.target.closest('[data-verificar-don]');
    const rechazar = evento.target.closest('[data-rechazar-don]');
    if (verificar) cambiarEstadoPago(verificar.dataset.verificarDon, 'VERIFICADO');
    if (rechazar) cambiarEstadoPago(rechazar.dataset.rechazarDon, 'RECHAZADO');
}
