/* Ayudas del modelo SI-VIBA. El documento se lee como texto y el bigint queda de respaldo. */
(function () {
    function texto(valor) {
        return String(valor == null ? '' : valor).trim();
    }

    window.VIBA_MODELO = {
        normalizarDocumento: function (valor) {
            return texto(valor).replace(/\s+/g, '');
        },

        documentoNumero: function (persona) {
            if (!persona) return '';
            const txt = texto(persona.numero_documento_txt);
            if (txt) return txt;
            if (persona.numero_documento != null && persona.numero_documento !== '') {
                return String(persona.numero_documento);
            }
            return '';
        },

        documentoVisible: function (persona) {
            if (!persona) return '—';
            const numero = this.documentoNumero(persona) || '—';
            return texto(persona.tipo_documento) + ' ' + numero;
        },

        nombreVisible: function (persona) {
            if (!persona) return '—';
            const armado = [texto(persona.nombres), texto(persona.apellidos)].filter(Boolean).join(' ');
            return texto(persona.nombre_apellidos) || armado || '—';
        },

        bigintCompatible: function (documento) {
            const limpio = this.normalizarDocumento(documento);
            if (!/^[0-9]+$/.test(limpio)) return null;
            if (limpio.length > 15) return null;
            const numero = Number(limpio);
            if (!Number.isSafeInteger(numero) || numero <= 0) return null;
            return numero;
        },

        telefonoTxt: function (persona) {
            if (!persona) return '';
            const txt = texto(persona.telefono_txt);
            if (txt) return txt;
            if (persona.telefono != null && persona.telefono !== '') return String(persona.telefono);
            return '';
        },

        esquemaFaltante: function (error) {
            const msg = [
                error && error.message,
                error && error.details,
                error && error.hint,
                error && error.code
            ].join(' ');
            return /column|schema cache|Could not find|PGRST20[245]|does not exist|relation|42P01|42703/i.test(msg);
        },

        detectarFaseB: async function () {
            if (window.VIBA_FASE_B === true || window.VIBA_FASE_B === false) {
                return window.VIBA_FASE_B;
            }
            try {
                const persona = await supabaseClient.from('personas').select('numero_documento_txt').limit(1);
                const solicitud = await supabaseClient.from('solicitudes').select('id').limit(1);
                window.VIBA_FASE_B = !persona.error && !solicitud.error;
            } catch (e) {
                window.VIBA_FASE_B = false;
            }
            return window.VIBA_FASE_B;
        },

        detectarFaseF: async function () {
            if (window.VIBA_FASE_F === true || window.VIBA_FASE_F === false) {
                return window.VIBA_FASE_F;
            }
            try {
                const cargo = await supabaseClient.from('cargos').select('id').limit(1);
                window.VIBA_FASE_F = !cargo.error;
            } catch (e) {
                window.VIBA_FASE_F = false;
            }
            return window.VIBA_FASE_F;
        },

        detectarFaseE: async function () {
            if (window.VIBA_FASE_E === true || window.VIBA_FASE_E === false) {
                return window.VIBA_FASE_E;
            }
            try {
                const actividad = await supabaseClient.from('actividades').select('id').limit(1);
                window.VIBA_FASE_E = !actividad.error;
            } catch (e) {
                window.VIBA_FASE_E = false;
            }
            return window.VIBA_FASE_E;
        }
    };
})();
