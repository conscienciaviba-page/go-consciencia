// =======================================================
// LÓGICA DE AUTENTICACIÓN Y SESIONES (js/auth.js)
// =======================================================

document.addEventListener('DOMContentLoaded', () => {
    const ruta = window.location.pathname;
    const isLoginPage = ruta.includes('login.html');
    const isIngresoPublico = ruta.includes('ingreso.html') || ruta.includes('ingreso-feneser.html') || ruta.includes('pago.html');

    // 1. Validar el estado de la sesión al cargar la página
    verificarSesion(isLoginPage, isIngresoPublico);

    if (isLoginPage) {
        inicializarInterfazAuth();
    } else {
        inyectarBotonCerrarSesion();
    }
});

// Verificación y protección de rutas
async function verificarSesion(isLoginPage, isIngresoPublico) {
    const { data: { session } } = await supabaseClient.auth.getSession();

    if (!session && !isLoginPage && !isIngresoPublico) {
        window.location.href = 'login.html';
    } else if (session && isLoginPage) {
        window.location.href = 'index.html';
    }
}

// Inicio de sesión
async function iniciarSesion(email, password) {
    const msgDiv = document.getElementById('auth-message');
    msgDiv.innerText = 'Verificando credenciales...';
    msgDiv.style.color = '#2b6cb0';

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        msgDiv.innerText = 'Error de acceso: ' + error.message;
        msgDiv.style.color = '#e53e3e';
    } else {
        msgDiv.innerText = '¡Acceso concedido! Entrando...';
        msgDiv.style.color = '#38a169';
        setTimeout(() => window.location.href = 'index.html', 1000);
    }
}

// Cierre de sesión
async function cerrarSesion() {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
        alert('Error al cerrar sesión: ' + error.message);
    } else {
        window.location.href = 'login.html';
    }
}

// Hacer visible la función globalmente
window.cerrarSesion = cerrarSesion;

// Manejo de eventos del formulario y pestañas
function inicializarInterfazAuth() {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-password').value;
        iniciarSesion(email, pass);
    });

}

// Inyección dinámica de datos del usuario y botón de salida en el header
async function inyectarBotonCerrarSesion() {
    const header = document.querySelector('header');
    if (!header) return;

    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
        let etiquetaRol = '';
        try {
            const { data: perfil } = await supabaseClient
                .from('perfiles')
                .select('*')
                .eq('user_id', session.user.id)
                .maybeSingle();
            if (perfil && perfil.rol) {
                const par = (window.VIBA_CATALOGOS && window.VIBA_CATALOGOS.rolApp || [])
                    .find(function (item) { return item[0] === perfil.rol; });
                etiquetaRol = par ? par[1] : perfil.rol;
            }
        } catch (e) {
            etiquetaRol = '';
        }

        const userDiv = document.createElement('div');
        userDiv.className = 'user-badge';
        userDiv.innerHTML = `
            <span>${session.user.email}${etiquetaRol ? ' · ' + etiquetaRol : ''}</span>
            <button type="button" class="btn-danger" id="btn-logout">Salir</button>
        `;
        header.appendChild(userDiv);

        // Asignar listener explícito al botón inyectado
        document.getElementById('btn-logout').addEventListener('click', cerrarSesion);
    }
}
