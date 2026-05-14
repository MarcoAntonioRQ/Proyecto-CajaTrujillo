// Configuración de Supabase con tus credenciales integradas
const SUPABASE_URL = 'https://ajsantdjsclaonzvwhki.supabase.co';
const SUPABASE_KEY = 'sb_publishable_RCoZzIBw2YBoX3OPeQYi5A_V7t3tzLM';

// Inicialización del cliente
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Elementos de la interfaz
const btnLogout = document.getElementById('btn-logout');
const userEmailSpan = document.getElementById('user-email');

/**
 * Función para verificar la sesión al cargar la página
 * Si no hay usuario, redirige al login.
 */
async function checkUser() {
    const { data: { session }, error } = await supabaseClient.auth.getSession();

    if (error || !session) {
        // Si hay error o no hay sesión, regresamos al index
        window.location.href = 'index.html';
    } else {
        // Si todo está bien, ponemos el correo en el navbar
        userEmailSpan.innerText = session.user.email;
        console.log("Usuario autenticado:", session.user.email);
    }
}

/**
 * Lógica del botón Cerrar Sesión
 */
btnLogout.addEventListener('click', async () => {
    const { error } = await supabaseClient.auth.signOut();
    
    if (error) {
        alert('Error al cerrar sesión: ' + error.message);
    } else {
        // Limpieza exitosa, volvemos al inicio
        window.location.href = 'index.html';
    }
});

// Ejecutar la comprobación al entrar al Dashboard
checkUser();