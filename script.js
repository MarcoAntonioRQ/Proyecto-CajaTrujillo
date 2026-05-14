// Configuración de Supabase
const supabaseUrl = 'https://ajsantdjsclaonzvwhki.supabase.co'; // Cámbialo por tu URL de proyecto
const supabaseKey = 'sb_publishable_RCoZzIBw2YBoX3OPeQYi5A_V7t3tzLM'; // Cámbialo por tu clave anon

// CORRECCIÓN: Usamos el objeto global 'supabase' del CDN
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

const loginForm = document.querySelector('.login-form');
const btnSubmit = document.querySelector('.btn-submit');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    btnSubmit.innerText = 'CARGANDO...';
    btnSubmit.disabled = true;

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        // Intentar iniciar sesión
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password,
        });

        if (error) throw error;

        // Si el login es exitoso, Supabase guarda la sesión automáticamente en el LocalStorage
        console.log('Login exitoso:', data);
        
        // Redirigir al dashboard
        window.location.href = 'dashboard.html';

    } catch (error) {
        alert('Error de autenticación: ' + error.message);
    } finally {
        btnSubmit.innerText = 'INGRESAR';
        btnSubmit.disabled = false;
    }
});

// Lógica para mostrar/ocultar contraseña
document.querySelector('.view-password-btn').addEventListener('click', function() {
    const passInput = document.getElementById('password');
    const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passInput.setAttribute('type', type);
});