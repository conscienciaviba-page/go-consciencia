/* Ingreso externo. Autorización de datos primero; luego bloques 01–09 y envío.
   El envío usa fn_ingreso_solicitud: reutiliza persona por tipo y documento. */

(function () {
    const canal = document.body.dataset.canal || 'UNIFICADO';
    const catalogos = window.VIBA_CATALOGOS;
    const modelo = window.VIBA_MODELO;
    let paso = 0;

    function $(id) { return document.getElementById(id); }

    function llenarSelect(select, opciones, placeholder) {
        if (!select) return;
        select.innerHTML = '';
        const vacio = document.createElement('option');
        vacio.value = '';
        vacio.textContent = placeholder || 'Seleccione';
        select.appendChild(vacio);
        (opciones || []).forEach(function (item) {
            const option = document.createElement('option');
            option.value = item[0];
            option.textContent = item[1];
            select.appendChild(option);
        });
    }

    function valor(id) {
        const el = $(id);
        if (!el) return '';
        if (el.type === 'checkbox') return el.checked;
        return String(el.value || '').trim();
    }

    function mostrarPaso(n) {
        paso = n;
        document.querySelectorAll('[data-paso]').forEach(function (bloque) {
            bloque.hidden = Number(bloque.dataset.paso) !== n;
        });
        document.querySelectorAll('[data-paso-ind]').forEach(function (ind) {
            ind.classList.toggle('activo', Number(ind.dataset.pasoInd) === n);
        });
        window.scrollTo(0, 0);
    }

    function aviso(texto, tipo) {
        const el = $('ingreso-aviso');
        if (!el) return;
        el.textContent = texto || '';
        el.className = 'aviso' + (tipo ? ' ' + tipo : '');
    }

    function edad(fecha) {
        if (!fecha) return null;
        const nacimiento = new Date(fecha + 'T00:00:00');
        if (Number.isNaN(nacimiento.getTime())) return null;
        const hoy = new Date();
        let anios = hoy.getFullYear() - nacimiento.getFullYear();
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) anios -= 1;
        return anios;
    }

    function radio(name) {
        const marcado = document.querySelector('input[name="' + name + '"]:checked');
        return marcado ? marcado.value : '';
    }

    function checks(name) {
        return [...document.querySelectorAll('input[name="' + name + '"]:checked')].map(function (el) {
            return el.value;
        });
    }

    function toggleOtro(selectId, wrapId, codigoOtro) {
        const wrap = $(wrapId);
        if (!wrap) return;
        wrap.hidden = valor(selectId) !== (codigoOtro || 'OTRO') && valor(selectId) !== 'OTRA' && valor(selectId) !== 'OTR';
    }

    function pasoFinal() {
        return canal === 'FENESER' ? 7 : 10;
    }

    function contextoBloques() {
        return {
            canal: canal,
            servicio: canal === 'UNIFICADO' ? valor('servicio_interes') : 'FENESER',
            propia: canal !== 'FENESER' || radio('final_vida_propio') === 'S',
            base: radio('base_tercero') || '',
            nombres: valor('nombres'),
            apellidos: valor('apellidos'),
            edad: edad(valor('fecha_nacimiento')),
            pais: valor('pais_residencia'),
            departamento: valor('departamento_residencia'),
            municipio: valor('municipio_residencia')
        };
    }

    function validarPaso(n) {
        if (n === 0) {
            if (radio('autoriza_datos') !== 'SI') {
                aviso('Para continuar debes autorizar el tratamiento de datos.', 'error');
                return false;
            }
            return true;
        }
        if (n === 1) {
            const obligatorios = ['nombres', 'apellidos', 'tipo_documento', 'numero_documento', 'fecha_nacimiento', 'pais_residencia', 'municipio_residencia', 'telefono', 'email'];
            if (canal === 'UNIFICADO') {
                obligatorios.push('sexo_al_nacer', 'genero', 'direccion_residencia', 'estado_civil', 'educacion', 'situacion_laboral', 'ocupacion');
            }
            for (let i = 0; i < obligatorios.length; i += 1) {
                if (!valor(obligatorios[i])) {
                    aviso('Completa los campos obligatorios de identificación.', 'error');
                    return false;
                }
            }
            if (valor('tipo_documento') === 'OTRO' && !valor('tipo_documento_otro')) {
                aviso('Indica cuál es el otro tipo de documento.', 'error');
                return false;
            }
            if (valor('genero') === 'OTR' && !valor('genero_otro')) {
                aviso('Indica el género con el que te identificas.', 'error');
                return false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor('email'))) {
                aviso('El correo no es válido.', 'error');
                return false;
            }
            const tel = String(valor('telefono')).replace(/\D/g, '');
            if (tel.length < 10) {
                aviso('El teléfono debe incluir el indicativo del país.', 'error');
                return false;
            }
            const anios = edad(valor('fecha_nacimiento'));
            if (anios == null || anios < 0) {
                aviso('La fecha de nacimiento no es válida.', 'error');
                return false;
            }
            if (canal === 'UNIFICADO' && anios < 18) {
                aviso('Este formulario es para personas adultas.', 'error');
                return false;
            }
            actualizarEdad();
            return true;
        }
        if (n === 2) {
            if (!valor('como_conocio')) {
                aviso('Indica cómo conociste ConscienciaVIBA.', 'error');
                return false;
            }
            if ((valor('como_conocio') === 'OTRA') && !valor('como_conocio_otro')) {
                aviso('Especifica cómo nos conociste.', 'error');
                return false;
            }
            if (canal === 'UNIFICADO') {
                if (!valor('servicio_interes')) {
                    aviso('Selecciona el servicio de interés.', 'error');
                    return false;
                }
                if (valor('servicio_interes') === 'OTRO' && !valor('servicio_otro')) {
                    aviso('Especifica el otro servicio.', 'error');
                    return false;
                }
                if (!radio('participo_antes')) {
                    aviso('Indica si has participado antes en un acompañamiento.', 'error');
                    return false;
                }
                if (radio('participo_antes') === 'S' && !checks('acompanamiento_previo').length) {
                    aviso('Indica en cuáles acompañamientos has participado.', 'error');
                    return false;
                }
            } else {
                if (!valor('servicio_feneser') || !radio('final_vida_propio') || !checks('destinatario').length) {
                    aviso('Completa el servicio, el destinatario y si la solicitud es propia.', 'error');
                    return false;
                }
                if (radio('final_vida_propio') === 'N') {
                    if (!valor('relacion_feneser')) {
                        aviso('Indica tu relación con la persona en final de vida.', 'error');
                        return false;
                    }
                    if (valor('relacion_feneser') === 'OTRA' && !valor('relacion_feneser_otro')) {
                        aviso('Especifica tu relación con la persona.', 'error');
                        return false;
                    }
                    if (!radio('base_tercero')) {
                        aviso('Indica si cuentas con autorización para compartir datos de un tercero.', 'error');
                        return false;
                    }
                    if ((radio('base_tercero') === 'SI' || radio('base_tercero') === 'REPRESENTACION') && !valor('beneficiario_nombre')) {
                        aviso('Escribe el nombre de la persona en final de vida.', 'error');
                        return false;
                    }
                    if (!radio('conoce_solicitud')) {
                        aviso('Indica si la persona conoce esta solicitud.', 'error');
                        return false;
                    }
                }
                const destinos = checks('destinatario');
                if (destinos.indexOf('SIN_CLARIDAD') !== -1 && destinos.length > 1) {
                    aviso('Si no tienes claridad, deja solo esa opción.', 'error');
                    return false;
                }
            }
            return true;
        }
        if (window.VIBA_INGRESO_BLOQUES) {
            window.VIBA_INGRESO_BLOQUES.setContexto(contextoBloques());
            const errorBloque = window.VIBA_INGRESO_BLOQUES.validarPaso(canal, n);
            if (errorBloque) {
                aviso(errorBloque, 'error');
                return false;
            }
            if (n !== pasoFinal()) return true;
        }
        if (n === pasoFinal()) {
            if (!radio('autoriza_investigacion') || !radio('autoriza_contacto_inv') || !radio('autoriza_novedades')) {
                aviso('Responde las autorizaciones voluntarias. Puedes decir que no.', 'error');
                return false;
            }
            if (!$('declaracion') || !$('declaracion').checked) {
                aviso('Debes confirmar la declaración final.', 'error');
                return false;
            }
            return true;
        }
        return true;
    }

    function frenteDe(servicio) {
        if (servicio === 'VAL_SALUD') return 'RENASER';
        if (servicio === 'FENESER') return 'FENESER';
        return 'FLORESER';
    }

    function armarPayload() {
        const servicio = canal === 'FENESER' ? 'FENESER' : valor('servicio_interes');
        const propia = canal !== 'FENESER' || radio('final_vida_propio') === 'S';
        const respuestas = [];
        function add(bloque, pregunta, texto, json) {
            respuestas.push({
                bloque: bloque,
                pregunta: pregunta,
                valor_texto: texto == null ? null : String(texto),
                valor_json: json || null
            });
        }
        add('10', canal === 'FENESER' ? '41' : '53', 'SI');
        add('01', 'nombres', valor('nombres'));
        add('01', 'apellidos', valor('apellidos'));
        add('01', 'tipo_documento', valor('tipo_documento'));
        add('01', 'tipo_documento_otro', valor('tipo_documento_otro'));
        add('01', 'numero_documento', modelo.normalizarDocumento(valor('numero_documento')));
        add('01', 'fecha_nacimiento', valor('fecha_nacimiento'));
        add('01', 'edad_calculada', String(edad(valor('fecha_nacimiento'))));
        add('01', 'telefono', String(valor('telefono')).replace(/\D/g, ''));
        add('01', 'email', valor('email'));
        add('01', 'pais_residencia', valor('pais_residencia'));
        add('01', 'departamento_residencia', valor('departamento_residencia'));
        add('01', 'municipio_residencia', valor('municipio_residencia'));
        if (canal === 'UNIFICADO') {
            add('01', 'sexo_al_nacer', valor('sexo_al_nacer'));
            add('01', 'genero', valor('genero'));
            add('01', 'genero_otro', valor('genero_otro'));
            add('01', 'direccion_residencia', valor('direccion_residencia'));
            add('01', 'estado_civil', valor('estado_civil'));
            add('01', 'educacion', valor('educacion'));
            add('01', 'situacion_laboral', valor('situacion_laboral'));
            add('01', 'ocupacion', valor('ocupacion'));
            add('02', 'como_conocio', valor('como_conocio'));
            add('02', 'como_conocio_otro', valor('como_conocio_otro'));
            add('02', 'servicio_interes', valor('servicio_interes'));
            add('02', 'servicio_otro', valor('servicio_otro'));
            add('02', 'participo_antes', radio('participo_antes'));
            add('02', 'acompanamiento_previo', checks('acompanamiento_previo').join(','), checks('acompanamiento_previo'));
        } else {
            add('02', 'como_conocio', valor('como_conocio'));
            add('02', 'como_conocio_otro', valor('como_conocio_otro'));
            add('02', 'servicio_feneser', valor('servicio_feneser'));
            add('02', 'final_vida_propio', radio('final_vida_propio'));
            add('02', 'relacion_feneser', valor('relacion_feneser'));
            add('02', 'relacion_feneser_otro', valor('relacion_feneser_otro'));
            add('02', 'destinatario', checks('destinatario').join(','), checks('destinatario'));
            add('02', 'conoce_solicitud', radio('conoce_solicitud'));
            add('10', '42', radio('base_tercero'));
            add('03', 'beneficiario_nombre', valor('beneficiario_nombre'));
        }
        add('10', canal === 'FENESER' ? '43' : '54', radio('autoriza_investigacion'));
        add('10', canal === 'FENESER' ? '44' : '55', radio('autoriza_contacto_inv'));
        add('10', canal === 'FENESER' ? '45' : '56', radio('autoriza_novedades'));
        add('10', canal === 'FENESER' ? '46' : '57', 'SI');
        if (window.VIBA_INGRESO_BLOQUES) {
            window.VIBA_INGRESO_BLOQUES.setContexto(contextoBloques());
            window.VIBA_INGRESO_BLOQUES.respuestas(canal).forEach(function (item) {
                respuestas.push(item);
            });
        }

        const alertas = [];
        if (servicio === 'SIN_CLARIDAD' || valor('servicio_feneser') === 'SIN_CLARIDAD') {
            alertas.push('Sin claridad sobre el acompañamiento');
        }
        if (window.VIBA_INGRESO_BLOQUES) {
            window.VIBA_INGRESO_BLOQUES.alertas(canal).forEach(function (texto) {
                if (alertas.indexOf(texto) === -1) alertas.push(texto);
            });
        }

        return {
            canal: canal,
            version: canal === 'FENESER' ? 'feneser-1.1' : 'unificado-1.1',
            autoriza_datos: true,
            autoriza_investigacion: radio('autoriza_investigacion') === 'SI',
            autoriza_contacto_investigacion: radio('autoriza_contacto_inv') === 'SI',
            autoriza_novedades: radio('autoriza_novedades') === 'SI',
            servicio_solicitado: servicio,
            frente: canal === 'FENESER' ? 'FENESER' : frenteDe(servicio === 'SIN_CLARIDAD' ? 'SESION_INFO' : servicio),
            resumen_alerta: alertas.length ? alertas.join('. ') : null,
            solicitud_propia: propia,
            autoriza_datos_tercero: radio('base_tercero') || null,
            persona: {
                tipo_documento: valor('tipo_documento'),
                numero_documento: modelo.normalizarDocumento(valor('numero_documento')),
                nombres: valor('nombres'),
                apellidos: valor('apellidos'),
                fecha_nacimiento: valor('fecha_nacimiento'),
                sexo_al_nacer: valor('sexo_al_nacer') || null,
                genero: valor('genero') || null,
                genero_otro: valor('genero_otro') || null,
                pais_residencia: valor('pais_residencia'),
                departamento_residencia: valor('departamento_residencia'),
                municipio_residencia: valor('municipio_residencia'),
                direccion_residencia: valor('direccion_residencia') || null,
                estado_civil: valor('estado_civil') || null,
                educacion: valor('educacion') || null,
                situacion_laboral: valor('situacion_laboral') || null,
                ocupacion: valor('ocupacion') || null,
                telefono: String(valor('telefono')).replace(/\D/g, ''),
                email: valor('email'),
                pais_documento: valor('pais_documento') || null
            },
            beneficiario: {
                nombre: valor('beneficiario_nombre')
            },
            respuestas: respuestas
        };
    }

    function actualizarEdad() {
        if (!$('edad-calculada')) return;
        const anios = edad(valor('fecha_nacimiento'));
        $('edad-calculada').textContent = anios == null ? 'Se calcula al continuar' : String(anios);
    }

    async function enviar() {
        const boton = $('ingreso-form').querySelector('button[type="submit"]');
        if (boton) boton.disabled = true;
        aviso('Enviando solicitud…', '');
        try {
            const payload = armarPayload();
            if (!window.supabaseClient) {
                aviso('No se pudo conectar con el registro de solicitudes.', 'error');
                return;
            }
            const { data, error } = await supabaseClient.rpc('fn_ingreso_solicitud', { payload: payload });
            if (error) {
                const faltante = modelo && modelo.esquemaFaltante(error);
                aviso(faltante
                    ? 'Falta aplicar sql/fase_c.sql en Supabase.'
                    : ('No se pudo enviar: ' + (error.message || 'error')), 'error');
                return;
            }
            const resultado = data || {};
            if (!resultado.ok) {
                aviso(resultado.error || 'No se pudo registrar la solicitud.', 'error');
                return;
            }
            $('ingreso-form').hidden = true;
            $('ingreso-ok').hidden = false;
            $('codigo-publico').textContent = resultado.codigo_publico || '';
            aviso('');
        } catch (err) {
            aviso('No se pudo enviar la solicitud. Intenta de nuevo.', 'error');
        } finally {
            if (boton && (!$('ingreso-ok') || $('ingreso-ok').hidden)) {
                boton.disabled = false;
            }
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        llenarSelect($('tipo_documento'), catalogos.tipoDocumentoIngreso, 'Seleccione');
        llenarSelect($('sexo_al_nacer'), catalogos.sexoAlNacer, 'Seleccione');
        llenarSelect($('genero'), catalogos.generoIngreso, 'Seleccione');
        llenarSelect($('estado_civil'), catalogos.estadoCivilIngreso, 'Seleccione');
        llenarSelect($('educacion'), catalogos.educacionIngreso, 'Seleccione');
        llenarSelect($('situacion_laboral'), catalogos.ocupacionIngreso, 'Seleccione');
        llenarSelect($('como_conocio'), catalogos.comoConocio.filter(function (item) {
            return canal === 'FENESER' || item[0] !== 'INSTITUCION';
        }), 'Seleccione');
        llenarSelect($('servicio_interes'), catalogos.servicioInteres, 'Seleccione');
        llenarSelect($('servicio_feneser'), catalogos.servicioFeneserIngreso, 'Seleccione');
        llenarSelect($('relacion_feneser'), catalogos.relacionFeneser, 'Seleccione');

        const previos = $('lista-previos');
        if (previos) {
            previos.innerHTML = catalogos.acompanamientoPrevio.map(function (item) {
                return '<label class="opcion-check"><input type="checkbox" name="acompanamiento_previo" value="' + item[0] + '"> ' + item[1] + '</label>';
            }).join('');
        }
        const dest = $('lista-destinatario');
        if (dest) {
            dest.innerHTML = catalogos.destinatarioFeneser.map(function (item) {
                return '<label class="opcion-check"><input type="checkbox" name="destinatario" value="' + item[0] + '"> ' + item[1] + '</label>';
            }).join('');
        }

        if ($('fecha_nacimiento')) {
            $('fecha_nacimiento').addEventListener('change', actualizarEdad);
        }

        ['tipo_documento', 'genero', 'como_conocio', 'servicio_interes', 'estado_civil', 'situacion_laboral', 'relacion_feneser'].forEach(function (id) {
            const el = $(id);
            if (!el) return;
            el.addEventListener('change', function () {
                toggleOtro(id, id + '_otro_wrap', id === 'genero' ? 'OTR' : (id === 'como_conocio' || id === 'relacion_feneser' ? 'OTRA' : 'OTRO'));
            });
        });

        document.querySelectorAll('[data-siguiente]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                aviso('');
                if (!validarPaso(paso)) return;
                if (window.VIBA_INGRESO_BLOQUES) window.VIBA_INGRESO_BLOQUES.setContexto(contextoBloques());
                mostrarPaso(paso + 1);
            });
        });
        document.querySelectorAll('[data-atras]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                aviso('');
                mostrarPaso(Math.max(0, paso - 1));
            });
        });
        $('ingreso-form').addEventListener('submit', function (e) {
            e.preventDefault();
            aviso('');
            if (!validarPaso(pasoFinal())) return;
            enviar();
        });

        const propio = document.querySelectorAll('input[name="final_vida_propio"]');
        propio.forEach(function (el) {
            el.addEventListener('change', function () {
                const tercero = radio('final_vida_propio') === 'N';
                if ($('bloque-tercero')) $('bloque-tercero').hidden = !tercero;
            });
        });
        const antes = document.querySelectorAll('input[name="participo_antes"]');
        antes.forEach(function (el) {
            el.addEventListener('change', function () {
                if ($('bloque-previos')) $('bloque-previos').hidden = radio('participo_antes') !== 'S';
            });
        });

        if (window.VIBA_INGRESO_BLOQUES) {
            window.VIBA_INGRESO_BLOQUES.montar(canal);
            window.VIBA_INGRESO_BLOQUES.setContexto(contextoBloques());
        }

        mostrarPaso(0);
    });
})();
