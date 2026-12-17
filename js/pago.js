/* Reporte público de pago y donación.
   No lee el directorio. El código de solicitud basta para vincular el aporte. */

const avisoPago = document.getElementById('aviso-pago');
const avisoDon = document.getElementById('aviso-don');
const pagoForm = document.getElementById('pago-publico-form');
const donForm = document.getElementById('don-publico-form');

function llenarSelect(select, opciones, placeholder) {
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

function hoyISO() {
    const hoy = new Date();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return hoy.getFullYear() + '-' + mes + '-' + dia;
}

function mostrar(nodo, texto, tipo) {
    nodo.textContent = texto || '';
    nodo.className = 'aviso' + (tipo ? ' ' + tipo : '');
}

function texto(id) {
    return String(document.getElementById(id).value || '').trim();
}

document.addEventListener('DOMContentLoaded', function () {
    llenarSelect(document.getElementById('pub-medio'), window.VIBA_CATALOGOS.medioPago, 'Seleccione');
    llenarSelect(document.getElementById('don-medio'), window.VIBA_CATALOGOS.medioPago, 'Seleccione');
    document.getElementById('pub-fecha').value = hoyISO();
    document.getElementById('don-fecha').value = hoyISO();
    const codigo = new URLSearchParams(window.location.search).get('codigo');
    if (codigo) document.getElementById('pub-codigo').value = codigo;
    pagoForm.addEventListener('submit', enviarPago);
    donForm.addEventListener('submit', enviarDonacion);
});

async function enviarPago(e) {
    e.preventDefault();
    const codigo = texto('pub-codigo').toUpperCase();
    if (!codigo) {
        mostrar(avisoPago, 'Indica el código de la solicitud.', 'error');
        return;
    }
    const consulta = await supabaseClient.rpc('fn_consultar_codigo_pago', { p_codigo: codigo });
    if (consulta.error) {
        mostrar(avisoPago, 'Fase F aún no está aplicada en Supabase. Ejecuta sql/fase_f.sql.', 'error');
        return;
    }
    if (!consulta.data || consulta.data.ok === false) {
        mostrar(avisoPago, (consulta.data && consulta.data.error) || 'No encontramos ese código.', 'error');
        return;
    }

    const resultado = await supabaseClient.rpc('fn_reporte_pago', {
        payload: {
            codigo: codigo,
            medio: texto('pub-medio'),
            fecha: texto('pub-fecha'),
            valor_bruto: texto('pub-valor'),
            comision: texto('pub-comision') || '0',
            referencia: texto('pub-referencia'),
            cuenta_receptora: texto('pub-cuenta'),
            responsable_texto: texto('pub-responsable')
        }
    });
    if (resultado.error) {
        mostrar(avisoPago, 'No se pudo enviar el reporte.', 'error');
        return;
    }
    if (!resultado.data || resultado.data.ok === false) {
        mostrar(avisoPago, (resultado.data && resultado.data.error) || 'No se pudo enviar el reporte.', 'error');
        return;
    }
    pagoForm.reset();
    document.getElementById('pub-fecha').value = hoyISO();
    document.getElementById('pub-comision').value = '0';
    document.getElementById('pub-codigo').value = codigo;
    mostrar(avisoPago, 'Reporte recibido para ' + codigo + '. Administración lo verificará antes de actualizar el saldo.', 'ok');
}

async function enviarDonacion(e) {
    e.preventDefault();
    const resultado = await supabaseClient.rpc('fn_reporte_donacion', {
        payload: {
            donante_nombre: texto('don-nombre'),
            donante_documento: texto('don-documento'),
            donante_email: texto('don-email'),
            medio: texto('don-medio'),
            fecha: texto('don-fecha'),
            valor_bruto: texto('don-valor'),
            referencia: texto('don-referencia'),
            responsable_texto: texto('don-responsable')
        }
    });
    if (resultado.error) {
        mostrar(avisoDon, 'Fase F aún no está aplicada en Supabase. Ejecuta sql/fase_f.sql.', 'error');
        return;
    }
    if (!resultado.data || resultado.data.ok === false) {
        mostrar(avisoDon, (resultado.data && resultado.data.error) || 'No se pudo enviar la donación.', 'error');
        return;
    }
    donForm.reset();
    document.getElementById('don-fecha').value = hoyISO();
    mostrar(avisoDon, 'Donación recibida. Administración la verificará.', 'ok');
}
