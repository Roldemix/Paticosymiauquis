// Sistema de inicio de sesión simple
let usuarioActual = null;

// Base de datos simple de usuarios (en la vida real sería una base de datos)
const usuarios = [
    {
        usuario: "admin@duocuc.cl",
        contraseña: "123456",
        nombre: "Administrador"
    },
    {
        usuario: "es.ramosn@duocuc.cl",
        contraseña: "12356",
        nombre: "Estefi"
    },
    {
        usuario: "destructordemeteoritos@duocuc.cl",
        contraseña: "123456",
        nombre: "justiciero707"
    },
        {
        usuario: "rold",
        contraseña: "123456",
        nombre: "roldemix"
    }
];

// Función para validar el inicio de sesión
function iniciarSesion(event) {
    event.preventDefault(); 
    
    // Obtener valores del formulario usando IDs específicos
    const usuarioInput = document.getElementById('usuario').value.trim();
    const contraseñaInput = document.getElementById('password').value.trim();

    if (!usuarioInput || !contraseñaInput) {
        limpiarFormulario();
        return false;
    }
    
    const usuarioEncontrado = usuarios.find(user => 
        user.usuario === usuarioInput && user.contraseña === contraseñaInput
    );
    
    if (usuarioEncontrado) {
        // Login exitoso
        usuarioActual = usuarioEncontrado;
         
        localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioEncontrado));
        window.location.href = 'index.html';
        
    } else {
        // Login fallido - solo limpiar formulario
        limpiarFormulario();
    }
    
    return false;
}

// Función para limpiar el formulario
function limpiarFormulario() {
    document.getElementById('usuario').value = '';
    document.getElementById('password').value = '';
    document.getElementById('usuario').focus();
}

// Función para verificar si hay una sesión activa
function verificarSesion() {
    const usuarioGuardado = localStorage.getItem('usuarioLogueado');
    if (usuarioGuardado) {
        usuarioActual = JSON.parse(usuarioGuardado);
        return true;
    }
    return false;
}

// Función para cerrar sesión
function cerrarSesion() {
    usuarioActual = null;
    localStorage.removeItem('usuarioLogueado');
    window.location.href = 'index.html';
}

// Función para obtener el usuario actual
function obtenerUsuarioActual() {
    return usuarioActual;
}

// Función para mostrar información de usuario en otras páginas
function mostrarInfoUsuario() {
    if (verificarSesion()) {
        const infoDiv = document.createElement('div');
        infoDiv.id = 'info-usuario';
        infoDiv.innerHTML = `
            <span style="color: black; margin-right: 10px;">Hola, ${usuarioActual.nombre}</span>
            <button onclick="cerrarSesion()" class="cerrar_sesion">Cerrar Sesión</button>
        `;
        
        // Agregar al nav si existe
        const nav = document.querySelector('nav ul');
        if (nav) {
            const li = document.createElement('li');
            li.appendChild(infoDiv);
            nav.appendChild(li);
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    const paginaActual = window.location.pathname;
    
    if (paginaActual.includes('inicio-sesion.html')) {
        // Estamos en la página de login
        const formulario = document.querySelector('form');
        if (formulario) {
            formulario.addEventListener('submit', iniciarSesion);
        }
        
        // Si ya hay sesión activa, redirigir a index
        if (verificarSesion()) {
            // Redirigir inmediatamente sin mensaje
            window.location.href = 'index.html';
        }
        
        // Focus en el primer input
        const primerInput = document.getElementById('usuario');
        if (primerInput) {
            primerInput.focus();
        }
        
    } else if (paginaActual.includes('index.html') || paginaActual === '/') {
        // Estamos en index.html, mostrar info de usuario si está logueado
        verificarSesion();
        mostrarInfoUsuario();
    }
});
