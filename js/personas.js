/* Ficha de la persona. Se reconoce por tipo y número de documento.
   La edad se calcula al mostrar y no se guarda.
   Los conteos de talleres, acompañamientos y valoraciones siguen la lógica de v_persona_actividad.
   No se elimina si ya tiene un diligenciamiento, una inscripción, una valoración o una solicitud. */

/* Programas que el modelo cuenta como acompañamiento. */
const PROGRAMAS_ACOMPANAMIENTO = {
    ASA: true,
    ADAM: true,
    ANIMK: true,
    RENASER: true,
    FENESER: true,
    MICRODOSIS: true
};

const ESTADOS_CUPO = { INSCRITA: true, ASISTIO: true };
const personaForm = document.getElementById('persona-form');
const personaIdInput = document.getElementById('persona-id');
const tipoDocumentoSelect = document.getElementById('tipo_documento');
const numeroDocumentoInput = document.getElementById('numero_documento');
const paisDocumentoInput = document.getElementById('pais_documento');
const nombresInput = document.getElementById('nombres');
const apellidosInput = document.getElementById('apellidos');
const nombreInput = document.getElementById('nombre_apellidos');
const sexoSelect = document.getElementById('sexo');
const sexoAlNacerSelect = document.getElementById('sexo_al_nacer');
const generoSelect = document.getElementById('genero');
const generoOtroInput = document.getElementById('genero_otro');
const fechaNacimientoInput = document.getElementById('fecha_nacimiento');
const paisResidenciaInput = document.getElementById('pais_residencia');
const departamentoInput = document.getElementById('departamento_residencia');
const municipioInput = document.getElementById('municipio_residencia');
const direccionInput = document.getElementById('direccion_residencia');
const ocupacionInput = document.getElementById('ocupacion');
const educacionSelect = document.getElementById('educacion');
const situacionLaboralSelect = document.getElementById('situacion_laboral');
const estadoCivilSelect = document.getElementById('estado_civil');
const emailInput = document.getElementById('email');
const telefonoInput = document.getElementById('telefono');
const btnGuardar = document.getElementById('btn-guardar');
const btnCancelar = document.getElementById('btn-cancelar');
const searchInput = document.getElementById('search-input');
const personasTbody = document.getElementById('personas-tbody');
const modelo = window.VIBA_MODELO;

function etiqueta(lista, codigo) {
    const par = (lista || []).find(function (item) { return item[0] === codigo; });
    return par ? par[1] : (codigo || '—');
}

function llenarSelect(select, opciones, placeholder) {
    if (!select) return;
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
}

function escapar(valor) {
    return String(valor ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function edadCumplida(fecha) {
    if (!fecha) return '—';
    const nacimiento = new Date(fecha + 'T00:00:00');
    if (Number.isNaN(nacimiento.getTime())) return '—';
    const hoy = new Date();
    let anios = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) anios -= 1;
    return anios >= 0 ? String(anios) : '—';
}

function soloDigitos(valor) {
    return String(valor || '').replace(/\D/g, '');
}

function hoyISO() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return hoy.getFullYear() + '-' + mes + '-' + dia;
}

function textoONull(valor) {
    const limpio = String(valor || '').trim();
    return limpio || null;
}

function nombreArmado() {
    const nombres = textoONull(nombresInput && nombresInput.value);
    const apellidos = textoONull(apellidosInput && apellidosInput.value);
    const junto = [nombres, apellidos].filter(Boolean).join(' ');
    return junto || textoONull(nombreInput.value);
}

function partirNombre(persona) {
    if (persona.nombres || persona.apellidos) {
        return { nombres: persona.nombres || '', apellidos: persona.apellidos || '' };
    }
    const completo = String(persona.nombre_apellidos || '').trim();
    if (!completo) return { nombres: '', apellidos: '' };
    const partes = completo.split(/\s+/);
    if (partes.length === 1) return { nombres: partes[0], apellidos: '' };
    return { nombres: partes.slice(-1).join(' '), apellidos: partes.slice(0, -1).join(' ') };
}

function actividadPorPersona(inscripciones, talleres, valoraciones) {
    const tallerPorId = {};
    (talleres || []).forEach(function (taller) {
        tallerPorId[String(taller.id)] = taller;
    });
    const mapa = {};
    function fila(id) {
        const clave = String(id);
        if (!mapa[clave]) {
            mapa[clave] = { talleres: {}, acompanamientos: {}, valoraciones: 0 };
        }
        return mapa[clave];
    }
    (inscripciones || []).forEach(function (inscripcion) {
        if (!ESTADOS_CUPO[inscripcion.estado]) return;
        const act = fila(inscripcion.persona_id);
        const tallerId = String(inscripcion.taller_id);
        act.talleres[tallerId] = true;
        const taller = tallerPorId[tallerId];
        if (taller && PROGRAMAS_ACOMPANAMIENTO[taller.programa]) {
            act.acompanamientos['t:' + tallerId] = true;
        }
    });
    (valoraciones || []).forEach(function (valoracion) {
        const act = fila(valoracion.persona_id);
        act.valoraciones += 1;
        if (PROGRAMAS_ACOMPANAMIENTO[valoracion.programa]) {
            act.acompanamientos['v:' + valoracion.id] = true;
        }
    });
    const salida = {};
    Object.keys(mapa).forEach(function (clave) {
        salida[clave] = {
            talleres: Object.keys(mapa[clave].talleres).length,
            acompanamientos: Object.keys(mapa[clave].acompanamientos).length,
            valoraciones: mapa[clave].valoraciones
        };
    });
    return salida;
}

document.addEventListener('DOMContentLoaded', () => {
    const catalogos = window.VIBA_CATALOGOS;
    llenarSelect(tipoDocumentoSelect, catalogos.tipoDocumento, 'Seleccione');
    llenarSelect(sexoSelect, catalogos.sexo, 'Sin registrar');
    llenarSelect(generoSelect, catalogos.sexo, 'Sin registrar');
    llenarSelect(sexoAlNacerSelect, catalogos.sexoAlNacer, 'Sin registrar');
    llenarSelect(educacionSelect, catalogos.educacion, 'Sin registrar');
    llenarSelect(situacionLaboralSelect, catalogos.situacionLaboral, 'Sin registrar');
    llenarSelect(estadoCivilSelect, catalogos.estadoCivil, 'Sin registrar');
    modelo.detectarFaseB().then(function () { cargarPersonas(); });

    personaForm.addEventListener('submit', guardarPersona);
    btnCancelar.addEventListener('click', resetearFormulario);
    searchInput.addEventListener('input', (e) => cargarPersonas(e.target.value));
    if (nombresInput && apellidosInput && nombreInput) {
        const sync = function () {
            const armado = nombreArmado();
            if (armado) nombreInput.value = armado;
        };
        nombresInput.addEventListener('input', sync);
        apellidosInput.addEventListener('input', sync);
    }
});

async function cargarPersonas(filtro = '') {
    try {
        /* El modelo no guarda created_at en persona; se ordena por id.
           El filtro de texto se aplica en cliente: el documento legado es bigint. */
        const [{ data: todas, error }, insc, tall, vals] = await Promise.all([
            supabaseClient.from('personas').select('*').order('id', { ascending: false }),
            supabaseClient.from('inscripciones').select('*'),
            supabaseClient.from('talleres').select('*'),
            supabaseClient.from('valoraciones').select('*')
        ]);
        if (error) throw error;

        const texto = filtro.trim().toLowerCase();
        const personas = !texto
            ? (todas || [])
            : (todas || []).filter(function (persona) {
                return [
                    modelo.nombreVisible(persona),
                    persona.email,
                    modelo.documentoNumero(persona),
                    persona.municipio_residencia,
                    persona.departamento_residencia
                ].some(function (campo) {
                    return String(campo ?? '').toLowerCase().includes(texto);
                });
            });

        const actividad = actividadPorPersona(insc.data, tall.data, vals.data);

        personasTbody.innerHTML = '';
        if (!personas || personas.length === 0) {
            personasTbody.innerHTML = '<tr><td colspan="9">No hay personas con ese criterio.</td></tr>';
            return;
        }

        const catalogos = window.VIBA_CATALOGOS;
        personas.forEach(function (persona) {
            const conteo = actividad[String(persona.id)] || { talleres: 0, acompanamientos: 0, valoraciones: 0 };
            const tr = document.createElement('tr');
            tr.innerHTML =
                '<td><strong>' + escapar(modelo.nombreVisible(persona)) + '</strong></td>' +
                '<td>' + escapar(modelo.documentoVisible(persona)) + '</td>' +
                '<td>' + escapar(etiqueta(catalogos.sexo, persona.genero || persona.sexo)) + '</td>' +
                '<td>' + escapar(edadCumplida(persona.fecha_nacimiento)) + '</td>' +
                '<td>' + escapar(persona.municipio_residencia || '—') + '</td>' +
                '<td>' + conteo.talleres + '</td>' +
                '<td>' + conteo.acompanamientos + '</td>' +
                '<td>' + conteo.valoraciones + '</td>' +
                '<td class="actions-cell">' +
                    '<button class="btn-warning" type="button" data-editar="' + escapar(persona.id) + '">Editar</button>' +
                    '<button class="btn-danger" type="button" data-eliminar="' + escapar(persona.id) + '">Eliminar</button>' +
                '</td>';
            personasTbody.appendChild(tr);
        });
    } catch (err) {
        personasTbody.innerHTML = '<tr><td colspan="9">No se pudo cargar el directorio.</td></tr>';
    }
}

async function documentoRepetido(tipo, numero, idActual) {
    const { data, error } = await supabaseClient.from('personas').select('*');
    if (error) throw error;
    const buscado = modelo.normalizarDocumento(numero).toUpperCase();
    return (data || []).some(function (persona) {
        return persona.tipo_documento === tipo &&
            modelo.normalizarDocumento(modelo.documentoNumero(persona)).toUpperCase() === buscado &&
            String(persona.id) !== String(idActual || '');
    });
}

function datosPersona(faseB) {
    const tipo = tipoDocumentoSelect.value;
    const numero = modelo.normalizarDocumento(numeroDocumentoInput.value);
    const nombre = nombreArmado();
    const telefono = soloDigitos(telefonoInput.value);
    const legado = {
        tipo_documento: tipo,
        numero_documento: modelo.bigintCompatible(numero),
        nombre_apellidos: nombre,
        sexo: sexoSelect.value || generoSelect.value || null,
        fecha_nacimiento: fechaNacimientoInput.value || null,
        municipio_residencia: textoONull(municipioInput.value),
        direccion_residencia: textoONull(direccionInput.value),
        ocupacion: textoONull(ocupacionInput.value),
        email: textoONull(emailInput.value),
        telefono: telefono ? Number(telefono) : null
    };
    if (!faseB) return legado;
    return Object.assign({}, legado, {
        nombres: textoONull(nombresInput.value),
        apellidos: textoONull(apellidosInput.value),
        pais_documento: textoONull(paisDocumentoInput.value),
        numero_documento_txt: numero,
        sexo_al_nacer: sexoAlNacerSelect.value || null,
        genero: generoSelect.value || null,
        genero_otro: textoONull(generoOtroInput.value),
        pais_residencia: textoONull(paisResidenciaInput.value),
        departamento_residencia: textoONull(departamentoInput.value),
        educacion: educacionSelect.value || null,
        situacion_laboral: situacionLaboralSelect.value || null,
        estado_civil: estadoCivilSelect.value || null,
        telefono_txt: telefono || null
    });
}

async function guardarPersona(e) {
    e.preventDefault();

    const tipo = tipoDocumentoSelect.value;
    const numero = modelo.normalizarDocumento(numeroDocumentoInput.value);
    const nombre = nombreArmado();
    if (!tipo || !numero || !nombre) {
        alert('Tipo de documento, número y nombre son obligatorios.');
        return;
    }

    const faseB = await modelo.detectarFaseB();
    if (!faseB && modelo.bigintCompatible(numero) == null) {
        alert('Hasta aplicar sql/fase_b.sql el documento debe ser numérico.');
        return;
    }

    const fechaNacimiento = fechaNacimientoInput.value || null;
    if (fechaNacimiento && fechaNacimiento > hoyISO()) {
        alert('La fecha de nacimiento no puede ser futura.');
        return;
    }

    const id = personaIdInput.value;
    if (await documentoRepetido(tipo, numero, id)) {
        alert('Ya existe una persona con ese tipo y número de documento.');
        return;
    }

    const telefono = soloDigitos(telefonoInput.value);
    if (telefono && Number(telefono) <= 0) {
        alert('El teléfono debe ser mayor que cero.');
        return;
    }

    const datos = datosPersona(faseB);

    try {
        let resultado;
        if (id) {
            resultado = await supabaseClient.from('personas').update(datos).eq('id', id);
        } else {
            resultado = await supabaseClient.from('personas').insert([datos]);
        }
        if (resultado.error && faseB && modelo.esquemaFaltante(resultado.error)) {
            window.VIBA_FASE_B = false;
            const legado = datosPersona(false);
            resultado = id
                ? await supabaseClient.from('personas').update(legado).eq('id', id)
                : await supabaseClient.from('personas').insert([legado]);
        }
        if (resultado.error) throw resultado.error;
        resetearFormulario();
        cargarPersonas(searchInput.value);
    } catch (err) {
        alert('No se pudo guardar la persona.');
    }
}

personasTbody.addEventListener('click', async function (evento) {
    const editar = evento.target.closest('[data-editar]');
    const eliminar = evento.target.closest('[data-eliminar]');
    if (editar) await prepararEdicion(editar.dataset.editar);
    if (eliminar) await eliminarPersona(eliminar.dataset.eliminar);
});

async function prepararEdicion(id) {
    const { data, error } = await supabaseClient.from('personas').select('*').eq('id', id).single();
    if (error) {
        alert('No se encontró la persona.');
        return;
    }

    const partes = partirNombre(data);
    personaIdInput.value = data.id;
    tipoDocumentoSelect.value = data.tipo_documento || '';
    numeroDocumentoInput.value = modelo.documentoNumero(data);
    if (paisDocumentoInput) paisDocumentoInput.value = data.pais_documento || '';
    if (nombresInput) nombresInput.value = partes.nombres;
    if (apellidosInput) apellidosInput.value = partes.apellidos;
    nombreInput.value = data.nombre_apellidos || '';
    sexoSelect.value = data.sexo || '';
    if (sexoAlNacerSelect) sexoAlNacerSelect.value = data.sexo_al_nacer || '';
    if (generoSelect) generoSelect.value = data.genero || data.sexo || '';
    if (generoOtroInput) generoOtroInput.value = data.genero_otro || '';
    fechaNacimientoInput.value = data.fecha_nacimiento || '';
    if (paisResidenciaInput) paisResidenciaInput.value = data.pais_residencia || '';
    if (departamentoInput) departamentoInput.value = data.departamento_residencia || '';
    municipioInput.value = data.municipio_residencia || '';
    direccionInput.value = data.direccion_residencia || '';
    ocupacionInput.value = data.ocupacion || '';
    if (educacionSelect) educacionSelect.value = data.educacion || '';
    if (situacionLaboralSelect) situacionLaboralSelect.value = data.situacion_laboral || '';
    if (estadoCivilSelect) estadoCivilSelect.value = data.estado_civil || '';
    emailInput.value = data.email || '';
    telefonoInput.value = modelo.telefonoTxt(data);

    document.getElementById('form-title').textContent = 'Editar persona';
    btnGuardar.textContent = 'Actualizar';
    btnCancelar.style.display = 'inline-block';
}

async function eliminarPersona(id) {
    if (!confirm('¿Eliminar esta persona del directorio?')) return;

    const formularios = await supabaseClient.from('formularios').select('*');
    const inscripciones = await supabaseClient.from('inscripciones').select('*');
    const valoraciones = await supabaseClient.from('valoraciones').select('*');
    const solicitudes = await supabaseClient.from('solicitudes').select('*');
    const vinculos = await supabaseClient.from('solicitud_personas').select('*');
    const usadaEnFormulario = (formularios.data || []).some(function (fila) {
        return String(fila.persona_id) === String(id) || String(fila.persona_diligencia_id) === String(id);
    });
    const usadaEnTaller = (inscripciones.data || []).some(function (fila) {
        return String(fila.persona_id) === String(id);
    });
    const usadaEnValoracion = (valoraciones.data || []).some(function (fila) {
        return String(fila.persona_id) === String(id);
    });
    const usadaEnSolicitud = (solicitudes.data || []).some(function (fila) {
        return String(fila.persona_principal_id) === String(id) || String(fila.solicitante_persona_id) === String(id);
    }) || (vinculos.data || []).some(function (fila) {
        return String(fila.persona_id) === String(id);
    });
    if (usadaEnFormulario || usadaEnTaller || usadaEnValoracion || usadaEnSolicitud) {
        alert('Esta persona ya tiene un diligenciamiento, una inscripción, una valoración o una solicitud. No se elimina para no dejar datos sueltos.');
        return;
    }

    const { error } = await supabaseClient.from('personas').delete().eq('id', id);
    if (error) {
        alert('No se pudo eliminar.');
        return;
    }
    if (String(personaIdInput.value) === String(id)) resetearFormulario();
    cargarPersonas(searchInput.value);
}

function resetearFormulario() {
    personaIdInput.value = '';
    personaForm.reset();
    document.getElementById('form-title').textContent = 'Registrar persona';
    btnGuardar.textContent = 'Guardar';
    btnCancelar.style.display = 'none';
}
