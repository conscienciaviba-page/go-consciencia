// =======================================================
// Cliente de datos de Go-Consciencia.
// MODO_LOCAL = true → sesión y tablas en este navegador.
// MODO_LOCAL = false → Auth y tablas reales de Supabase.
// No apagar el modo local hasta aplicar Datos_y_modelo/rls_politicas.sql
// y crear el usuario de prueba en Authentication → Users.
// =======================================================
(function () {
    if (window.supabaseClient) return;

    /* false = Auth y tablas en Supabase. true = solo este navegador. */
    const MODO_LOCAL = false;
    window.VIBA_MODO_LOCAL = MODO_LOCAL;

    /* Nombres que usa la app → nombres reales de sql.sql. */
    const TABLAS_SQL = {
        personas: 'persona',
        formularios: 'formulario',
        formulario_categorias: 'formulario_categoria_emocional',
        formulario_servicios_feneser: 'formulario_servicio_feneser',
        formulario_sustancias: 'formulario_sustancia',
        profesionales: 'profesional',
        disponibilidades: 'disponibilidad_profesional',
        talleres: 'taller',
        inscripciones: 'inscripcion',
        valoraciones: 'valoracion',
        solicitudes: 'solicitud',
        solicitud_personas: 'solicitud_persona',
        solicitud_respuestas: 'solicitud_respuesta',
        evaluaciones: 'evaluacion',
        perfiles: 'perfil_usuario',
        actividades: 'actividad',
        eventos_adversos: 'evento_adverso',
        seguimientos: 'seguimiento_proceso',
        cargos: 'cargo_proceso',
        pagos: 'pago'
    };

    function tablaSql(nombreApp) {
        return TABLAS_SQL[nombreApp] || nombreApp;
    }

    if (!MODO_LOCAL) {
        const SUPABASE_URL = 'https://gofggyynbqfalsduqwhg.supabase.co';
        const SUPABASE_ANON_KEY = 'sb_publishable_oSxa10N5qEmqVqHkvnXk6A_5PM6wa5X';
        const cliente = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        const fromOriginal = cliente.from.bind(cliente);
        cliente.from = function (nombreApp) {
            return fromOriginal(tablaSql(nombreApp));
        };
        window.supabaseClient = cliente;
        return;
    }

    const CLAVES = {
        usuarios: 'viba-local:usuarios',
        sesion: 'viba-local:sesion',
        clientes: 'viba-local:clientes',
        proyectos: 'viba-local:proyectos',
        personas: 'viba-local:personas',
        formularios: 'viba-local:formularios',
        formulario_categorias: 'viba-local:formulario_categorias',
        formulario_servicios_feneser: 'viba-local:formulario_servicios_feneser',
        formulario_sustancias: 'viba-local:formulario_sustancias',
        profesionales: 'viba-local:profesionales',
        disponibilidades: 'viba-local:disponibilidades',
        talleres: 'viba-local:talleres',
        inscripciones: 'viba-local:inscripciones',
        valoraciones: 'viba-local:valoraciones',
        solicitudes: 'viba-local:solicitudes',
        solicitud_personas: 'viba-local:solicitud_personas',
        solicitud_respuestas: 'viba-local:solicitud_respuestas',
        evaluaciones: 'viba-local:evaluaciones',
        perfiles: 'viba-local:perfiles',
        actividades: 'viba-local:actividades',
        eventos_adversos: 'viba-local:eventos_adversos',
        seguimientos: 'viba-local:seguimientos',
        cargos: 'viba-local:cargos',
        pagos: 'viba-local:pagos'
    };

    function leer(clave, defecto) {
        try {
            const raw = localStorage.getItem(clave);
            return raw ? JSON.parse(raw) : defecto;
        } catch (e) {
            return defecto;
        }
    }

    function guardar(clave, valor) {
        localStorage.setItem(clave, JSON.stringify(valor));
    }

    function siguienteId(filas) {
        return filas.reduce((max, fila) => Math.max(max, Number(fila.id) || 0), 0) + 1;
    }

    function asegurarDatos() {
        if (!localStorage.getItem(CLAVES.usuarios)) {
            guardar(CLAVES.usuarios, [
                { id: 1, email: 'demo@consciencia.local', password: 'demo1234' }
            ]);
        }

        if (!localStorage.getItem(CLAVES.clientes)) {
            guardar(CLAVES.clientes, [
                {
                    id: 1,
                    nombre: 'María Pérez',
                    email: 'maria@correo.com',
                    telefono: '+57 300 111 1111',
                    empresa: 'Programa Semilla',
                    estado: 'Activo',
                    created_at: '2026-09-01T12:00:00.000Z'
                },
                {
                    id: 2,
                    nombre: 'Juan Gómez',
                    email: 'juan@correo.com',
                    telefono: '+57 301 222 2222',
                    empresa: 'Programa Raíz',
                    estado: 'Prospecto',
                    created_at: '2026-09-15T12:00:00.000Z'
                },
                {
                    id: 3,
                    nombre: 'Ana López',
                    email: 'ana@correo.com',
                    telefono: '',
                    empresa: 'Programa Cosecha',
                    estado: 'Inactivo',
                    created_at: '2026-09-20T12:00:00.000Z'
                }
            ]);
        }

        if (!localStorage.getItem(CLAVES.personas)) {
            guardar(CLAVES.personas, [
                {
                    id: 1,
                    tipo_documento: 'CC',
                    numero_documento: 1010101010,
                    nombre_apellidos: 'Ana Ejemplo',
                    sexo: 'MUJ',
                    fecha_nacimiento: '1988-04-12',
                    municipio_residencia: 'Medellín',
                    direccion_residencia: '',
                    ocupacion: 'Docente',
                    email: 'ana.ejemplo@correo.com',
                    telefono: 573001112233,
                    created_at: '2026-09-01T12:00:00.000Z'
                },
                {
                    id: 2,
                    tipo_documento: 'CE',
                    numero_documento: 2020202020,
                    nombre_apellidos: 'Luis Ejemplo',
                    sexo: 'HOM',
                    fecha_nacimiento: '1995-11-03',
                    municipio_residencia: 'Envigado',
                    direccion_residencia: '',
                    ocupacion: 'Diseñador',
                    email: 'luis.ejemplo@correo.com',
                    telefono: 573004445566,
                    created_at: '2026-09-15T12:00:00.000Z'
                }
            ]);
        }

        if (!localStorage.getItem(CLAVES.formularios)) {
            guardar(CLAVES.formularios, []);
        }
        if (!localStorage.getItem(CLAVES.formulario_categorias)) guardar(CLAVES.formulario_categorias, []);
        if (!localStorage.getItem(CLAVES.formulario_servicios_feneser)) guardar(CLAVES.formulario_servicios_feneser, []);
        if (!localStorage.getItem(CLAVES.formulario_sustancias)) guardar(CLAVES.formulario_sustancias, []);

        /* Agenda, talleres e inscripciones empiezan vacíos. No se inventan registros. */
        if (!localStorage.getItem(CLAVES.profesionales)) guardar(CLAVES.profesionales, []);
        if (!localStorage.getItem(CLAVES.disponibilidades)) guardar(CLAVES.disponibilidades, []);
        if (!localStorage.getItem(CLAVES.talleres)) guardar(CLAVES.talleres, []);
        if (!localStorage.getItem(CLAVES.inscripciones)) guardar(CLAVES.inscripciones, []);
        if (!localStorage.getItem(CLAVES.valoraciones)) guardar(CLAVES.valoraciones, []);
        if (!localStorage.getItem(CLAVES.solicitudes)) guardar(CLAVES.solicitudes, []);
        if (!localStorage.getItem(CLAVES.solicitud_personas)) guardar(CLAVES.solicitud_personas, []);
        if (!localStorage.getItem(CLAVES.solicitud_respuestas)) guardar(CLAVES.solicitud_respuestas, []);
        if (!localStorage.getItem(CLAVES.evaluaciones)) guardar(CLAVES.evaluaciones, []);
        if (!localStorage.getItem(CLAVES.perfiles)) guardar(CLAVES.perfiles, []);
        if (!localStorage.getItem(CLAVES.actividades)) guardar(CLAVES.actividades, []);
        if (!localStorage.getItem(CLAVES.eventos_adversos)) guardar(CLAVES.eventos_adversos, []);
        if (!localStorage.getItem(CLAVES.seguimientos)) guardar(CLAVES.seguimientos, []);
        if (!localStorage.getItem(CLAVES.cargos)) guardar(CLAVES.cargos, []);
        if (!localStorage.getItem(CLAVES.pagos)) guardar(CLAVES.pagos, []);

        if (!localStorage.getItem(CLAVES.proyectos)) {
            guardar(CLAVES.proyectos, [
                {
                    id: 1,
                    titulo: 'Huerta comunitaria',
                    cliente_nombre: 'María Pérez',
                    presupuesto: 1500,
                    prioridad: 'Alta',
                    descripcion: 'Siembra y seguimiento del primer ciclo.',
                    created_at: '2026-09-10T12:00:00.000Z'
                },
                {
                    id: 2,
                    titulo: 'Taller de liderazgo',
                    cliente_nombre: 'Juan Gómez',
                    presupuesto: 800,
                    prioridad: 'Media',
                    descripcion: 'Cuatro sesiones con el grupo de jóvenes.',
                    created_at: '2026-09-18T12:00:00.000Z'
                }
            ]);
        }
    }

    function coincide(fila, filtro) {
        if (filtro.tipo === 'eq') {
            return String(fila[filtro.col]) === String(filtro.val);
        }

        if (filtro.tipo === 'or') {
            return filtro.expr.split(',').some((parte) => {
                const match = parte.match(/^([a-zA-Z0-9_]+)\.ilike\.%([\s\S]*)%$/);
                if (!match) return false;
                return String(fila[match[1]] ?? '').toLowerCase().includes(match[2].toLowerCase());
            });
        }

        return true;
    }

    function ejecutar(tabla, estado) {
        asegurarDatos();
        const clave = CLAVES[tabla];
        if (!clave) {
            return { data: null, error: { message: 'Tabla no disponible en modo local' } };
        }

        let filas = leer(clave, []);

        if (estado.operacion === 'select') {
            let resultado = filas.filter((fila) => estado.filtros.every((filtro) => coincide(fila, filtro)));

            if (estado.orden) {
                const { col, asc } = estado.orden;
                resultado = resultado.slice().sort((a, b) => {
                    const av = a[col] ?? '';
                    const bv = b[col] ?? '';
                    if (av < bv) return asc ? -1 : 1;
                    if (av > bv) return asc ? 1 : -1;
                    return 0;
                });
            }

            if (estado.limite != null) {
                resultado = resultado.slice(0, estado.limite);
            }

            if (estado.unico) {
                if (!resultado.length) {
                    if (estado.unico === 'maybe') return { data: null, error: null };
                    return { data: null, error: { message: 'No se encontró el registro' } };
                }
                return { data: { ...resultado[0] }, error: null };
            }

            return { data: resultado.map((fila) => ({ ...fila })), error: null };
        }

        if (estado.operacion === 'insert') {
            const nuevas = [];
            (estado.datos || []).forEach((fila) => {
                const nueva = { ...fila };
                /* Las tablas de detalle del formulario usan clave compuesta, sin id propio. */
                if (!Object.prototype.hasOwnProperty.call(nueva, 'id') &&
                    tabla !== 'formulario_categorias' &&
                    tabla !== 'formulario_servicios_feneser' &&
                    tabla !== 'formulario_sustancias' &&
                    tabla !== 'solicitud_personas' &&
                    tabla !== 'perfiles') {
                    nueva.id = siguienteId(filas);
                }
                if (!Object.prototype.hasOwnProperty.call(nueva, 'created_at') &&
                    (tabla === 'valoraciones' || tabla === 'formularios' || tabla === 'personas' ||
                        tabla === 'solicitudes' || tabla === 'evaluaciones' || tabla === 'solicitud_respuestas' ||
                        tabla === 'actividades' || tabla === 'eventos_adversos' || tabla === 'seguimientos' ||
                        tabla === 'cargos' || tabla === 'pagos')) {
                    nueva.created_at = new Date().toISOString();
                }
                filas.push(nueva);
                nuevas.push({ ...nueva });
            });
            guardar(clave, filas);
            if (estado.unico) {
                return { data: nuevas[0] || null, error: null };
            }
            return { data: nuevas, error: null };
        }

        if (estado.operacion === 'update') {
            let actualizados = 0;
            filas = filas.map((fila) => {
                if (!estado.filtros.every((filtro) => coincide(fila, filtro))) return fila;
                actualizados += 1;
                return { ...fila, ...estado.datos, id: fila.id, created_at: fila.created_at };
            });
            if (!actualizados) {
                return { data: null, error: { message: 'No se encontró el registro' } };
            }
            guardar(clave, filas);
            return { data: null, error: null };
        }

        if (estado.operacion === 'delete') {
            const restantes = filas.filter((fila) => !estado.filtros.every((filtro) => coincide(fila, filtro)));
            if (restantes.length === filas.length) {
                return { data: null, error: { message: 'No se encontró el registro' } };
            }
            guardar(clave, restantes);
            return { data: null, error: null };
        }

        return { data: null, error: { message: 'Operación no soportada' } };
    }

    function crearConsulta(tabla) {
        const estado = {
            operacion: 'select',
            filtros: [],
            orden: null,
            limite: null,
            unico: false,
            datos: null
        };

        const consulta = {
            select() {
                /* Tras insert/update, select solo pide devolver las filas afectadas. */
                if (estado.operacion === 'insert' || estado.operacion === 'update') {
                    return consulta;
                }
                estado.operacion = 'select';
                return consulta;
            },
            insert(filas) {
                estado.operacion = 'insert';
                estado.datos = filas;
                return consulta;
            },
            update(datos) {
                estado.operacion = 'update';
                estado.datos = datos;
                return consulta;
            },
            delete() {
                estado.operacion = 'delete';
                return consulta;
            },
            eq(col, val) {
                estado.filtros.push({ tipo: 'eq', col, val });
                return consulta;
            },
            or(expr) {
                estado.filtros.push({ tipo: 'or', expr });
                return consulta;
            },
            order(col, opciones) {
                estado.orden = { col, asc: !opciones || opciones.ascending !== false };
                return consulta;
            },
            limit(cantidad) {
                estado.limite = cantidad;
                return consulta;
            },
            single() {
                estado.unico = true;
                return consulta;
            },
            maybeSingle() {
                estado.unico = 'maybe';
                return consulta;
            },
            then(resolve, reject) {
                return Promise.resolve()
                    .then(() => ejecutar(tabla, estado))
                    .then(resolve, reject);
            }
        };

        return consulta;
    }

    window.supabaseClient = {
        auth: {
            async getSession() {
                return { data: { session: leer(CLAVES.sesion, null) }, error: null };
            },
            async signInWithPassword({ email, password }) {
                asegurarDatos();
                const usuarios = leer(CLAVES.usuarios, []);
                const usuario = usuarios.find((item) => item.email.toLowerCase() === String(email || '').trim().toLowerCase());

                if (!usuario || usuario.password !== password) {
                    return {
                        data: { session: null, user: null },
                        error: { message: 'Credenciales inválidas' }
                    };
                }

                const sesion = { user: { id: usuario.id, email: usuario.email } };
                guardar(CLAVES.sesion, sesion);
                return { data: { session: sesion, user: sesion.user }, error: null };
            },
            async signUp() {
                return {
                    data: { session: null, user: null },
                    error: { message: 'El registro de cuentas está deshabilitado' }
                };
            },
            async signOut() {
                localStorage.removeItem(CLAVES.sesion);
                return { error: null };
            }
        },
        from(tabla) {
            return crearConsulta(tabla);
        },
        async rpc(nombre, args) {
            asegurarDatos();
            if (nombre !== 'fn_ingreso_solicitud') {
                return { data: null, error: { message: 'Función no disponible en modo local' } };
            }
            const payload = (args && args.payload) || {};
            if (!payload.autoriza_datos) {
                return { data: { ok: false, error: 'Se requiere autorización de tratamiento de datos' }, error: null };
            }
            const personaIn = payload.persona || {};
            const tipo = String(personaIn.tipo_documento || '').toUpperCase();
            const doc = String(personaIn.numero_documento || '').replace(/\s+/g, '').toUpperCase();
            const nombres = String(personaIn.nombres || '').trim();
            const apellidos = String(personaIn.apellidos || '').trim();
            const nombreCompleto = [nombres, apellidos].filter(Boolean).join(' ');
            if (!tipo || !doc || !nombreCompleto) {
                return { data: { ok: false, error: 'Tipo, número de documento y nombre son obligatorios' }, error: null };
            }
            const personas = leer(CLAVES.personas, []);
            let persona = personas.find(function (fila) {
                return fila.tipo_documento === tipo &&
                    String(fila.numero_documento_txt || fila.numero_documento || '') === doc;
            });
            const reutilizada = !!persona;
            if (!persona) {
                persona = {
                    id: siguienteId(personas),
                    tipo_documento: tipo,
                    numero_documento: /^[0-9]{1,15}$/.test(doc) ? Number(doc) : null,
                    numero_documento_txt: doc,
                    nombre_apellidos: nombreCompleto,
                    nombres: nombres,
                    apellidos: apellidos,
                    fecha_nacimiento: personaIn.fecha_nacimiento || null,
                    email: personaIn.email || null,
                    telefono_txt: personaIn.telefono || null,
                    municipio_residencia: personaIn.municipio_residencia || null
                };
                personas.push(persona);
            } else {
                persona.nombres = nombres || persona.nombres;
                persona.apellidos = apellidos || persona.apellidos;
                persona.nombre_apellidos = nombreCompleto || persona.nombre_apellidos;
                persona.email = personaIn.email || persona.email;
                persona.telefono_txt = personaIn.telefono || persona.telefono_txt;
            }
            guardar(CLAVES.personas, personas);

            const solicitudes = leer(CLAVES.solicitudes, []);
            const id = siguienteId(solicitudes);
            const servicio = payload.servicio_solicitado === 'SIN_CLARIDAD' ? 'SESION_INFO' : (payload.servicio_solicitado || (payload.canal === 'FENESER' ? 'FENESER' : null));
            const solicitud = {
                id: id,
                codigo_publico: 'SV-' + String(id).padStart(6, '0'),
                origen: 'EXTERNO',
                canal_formulario: payload.canal,
                frente: payload.canal === 'FENESER' ? 'FENESER' : (payload.frente || null),
                servicio_solicitado: payload.canal === 'FENESER' ? 'FENESER' : servicio,
                estado: 'RECIBIDA',
                persona_principal_id: persona.id,
                solicitante_persona_id: persona.id,
                autoriza_datos: true,
                autoriza_investigacion: !!payload.autoriza_investigacion,
                autoriza_contacto_investigacion: !!payload.autoriza_contacto_investigacion,
                autoriza_novedades: !!payload.autoriza_novedades,
                version_formulario: payload.version,
                resumen_alerta: payload.resumen_alerta || null,
                created_at: new Date().toISOString()
            };
            solicitudes.push(solicitud);
            guardar(CLAVES.solicitudes, solicitudes);
            const vinculos = leer(CLAVES.solicitud_personas, []);
            vinculos.push({ solicitud_id: id, persona_id: persona.id, rol: 'SOLICITANTE' });
            vinculos.push({ solicitud_id: id, persona_id: persona.id, rol: 'BENEFICIARIO' });
            guardar(CLAVES.solicitud_personas, vinculos);
            const respuestas = leer(CLAVES.solicitud_respuestas, []);
            (payload.respuestas || []).forEach(function (item) {
                respuestas.push({
                    id: siguienteId(respuestas),
                    solicitud_id: id,
                    bloque: item.bloque,
                    pregunta_codigo: item.pregunta,
                    valor_texto: item.valor_texto,
                    valor_json: item.valor_json || null
                });
            });
            guardar(CLAVES.solicitud_respuestas, respuestas);
            return { data: { ok: true, codigo_publico: solicitud.codigo_publico, persona_reutilizada: reutilizada }, error: null };
        }
    };
})();
