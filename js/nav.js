/* Barra común. La página activa se marca con data-pagina en el body. */
(function () {
    const pagina = document.body.dataset.pagina || 'personas';
    const header = document.getElementById('app-header');
    if (!header) return;

    const enlaces = [
        ['personas', 'index.html', 'Personas'],
        ['solicitudes', 'solicitudes.html', 'Solicitudes'],
        ['acompanamiento', 'acompanamiento.html', 'Acompañamiento'],
        ['finanzas', 'finanzas.html', 'Finanzas'],
        ['formularios', 'formularios.html', 'Formularios'],
        ['talleres', 'talleres.html', 'Talleres'],
        ['valoraciones', 'valoraciones.html', 'Valoraciones'],
        ['ingreso', 'ingreso.html', 'Ingreso']
    ];

    const nav = enlaces.map(function (item) {
        const activo = item[0] === pagina ? ' class="active"' : '';
        return '<a href="' + item[1] + '"' + activo + '>' + item[2] + '</a>';
    }).join('');

    header.innerHTML =
        '<div class="brand">' +
            '<strong>SI-VIBA</strong>' +
            '<span>Sistema Integral de Información y Gestión de ConscienciaVIBA</span>' +
        '</div>' +
        '<nav>' + nav + '</nav>';
})();
