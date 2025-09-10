// Lista global para almacenar los productos del carrito
let carritoProductos = [];

// Función para agregar un producto al carrito
function agregarAlCarrito(producto) {
    // Verificar si el producto ya existe en el carrito
    const productoExistente = carritoProductos.find(item => item.id === producto.id);
    
    if (productoExistente) {
        // Si existe, aumentar la cantidad
        productoExistente.cantidad += 1;
    } else {
        // Si no existe, agregar nuevo producto con cantidad 1
        carritoProductos.push({
            ...producto,
            cantidad: 1
        });
    }
    
    // Actualizar la visualización del carrito
    actualizarCarrito();
    
    // Mostrar mensaje de confirmación
    mostrarMensaje(`${producto.nombre} agregado al carrito`);
    
    guardarCarritoEnStorage();
}

function crearCartaProducto(producto) {
    const carta = document.createElement('div');
    carta.className = 'carta-producto';
    carta.innerHTML = `
        <div class="imagen-producto">
            <img src="${producto.imagen}" alt="${producto.nombre}">
        </div>
        <div class="info-producto">
            <h3>${producto.nombre}</h3>
            <p class="descripcion">${producto.descripcion}</p>
            <p class="precio">$${producto.precio}</p>
            <button class="btn-agregar" onclick="agregarAlCarrito({
                id: ${producto.id},
                nombre: '${producto.nombre}',
                precio: ${producto.precio},
                imagen: '${producto.imagen}',
                descripcion: '${producto.descripcion}'
            })">
                Agregar al Carrito
            </button>
        </div>
    `;
    
    return carta;
}

// Función para actualizar la visualización del carrito
function actualizarCarrito() {
    const contadorCarrito = document.getElementById('contador-carrito');
    const totalProductos = carritoProductos.reduce((total, producto) => total + producto.cantidad, 0);
    
    if (contadorCarrito) {
        contadorCarrito.textContent = totalProductos;
    }
    
    console.log('Carrito actualizado:', carritoProductos);
}

// Función para mostrar mensaje de confirmación
function mostrarMensaje(mensaje) {
    // Crear elemento de mensaje
    const mensajeDiv = document.createElement('div');
    mensajeDiv.className = 'mensaje-carrito';
    mensajeDiv.textContent = mensaje;
    mensajeDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        padding: 10px 20px;
        border-radius: 5px;
        z-index: 1000;
        animation: fadeInOut 3s ease-in-out;
    `;
    
    document.body.appendChild(mensajeDiv);
    
    // Remover mensaje después de 3 segundos
    setTimeout(() => {
        document.body.removeChild(mensajeDiv);
    }, 3000);
}

// Función para guardar el carrito en localStorage
function guardarCarritoEnStorage() {
    localStorage.setItem('carrito', JSON.stringify(carritoProductos));
}

// Función para cargar el carrito desde localStorage
function cargarCarritoDesdeStorage() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carritoProductos = JSON.parse(carritoGuardado);
        // Actualizar el contador inmediatamente después de cargar
        setTimeout(() => {
            actualizarCarrito();
        }, 100);
    }
}

// Función para obtener el carrito completo
function obtenerCarrito() {
    return carritoProductos;
}

// Función para vaciar el carrito
function vaciarCarrito() {
    carritoProductos = [];
    actualizarCarrito();
    guardarCarritoEnStorage();
}

// Función para eliminar un producto específico del carrito
function eliminarDelCarrito(productoId) {
    carritoProductos = carritoProductos.filter(producto => producto.id !== productoId);
    actualizarCarrito();
    guardarCarritoEnStorage();
}

// Función para inicializar la página de productos
function inicializarProductos() {
    const contenedorProductos = document.getElementById('productos-container');
    
    if (contenedorProductos) {
        productosEjemplo.forEach(producto => {
            const carta = crearCartaProducto(producto);
            contenedorProductos.appendChild(carta);
        });
    }
    
    // Cargar carrito desde localStorage al inicializar
    cargarCarritoDesdeStorage();
}

// Función para mostrar el carrito en carrito.html
function mostrarCarrito() {
    const contenedorCarrito = document.getElementById('productos-carrito');
    const carritoVacio = document.getElementById('carrito-vacio');
    const resumenCarrito = document.getElementById('resumen-carrito');
    
    if (!contenedorCarrito) return; // No estamos en la página del carrito
    
    // Limpiar contenedor
    contenedorCarrito.innerHTML = '';
    
    if (carritoProductos.length === 0) {
        // Mostrar mensaje de carrito vacío
        carritoVacio.style.display = 'block';
        resumenCarrito.style.display = 'none';
    } else {
        // Ocultar mensaje de carrito vacío
        carritoVacio.style.display = 'none';
        resumenCarrito.style.display = 'block';
        
        // Mostrar productos
        carritoProductos.forEach(producto => {
            const productoHTML = `
                <div class="col s12 m6 l4">
                    <div class="card">
                        <div class="card-image">
                            <img src="${producto.imagen}" alt="${producto.nombre}" style="height: 200px; object-fit: cover;">
                        </div>
                        <div class="card-content">
                            <span class="card-title">${producto.nombre}</span>
                            <p>${producto.descripcion}</p>
                            <p><strong>Precio: $${producto.precio}</strong></p>
                            <p><strong>Cantidad: ${producto.cantidad}</strong></p>
                            <p><strong>Subtotal: $${(producto.precio * producto.cantidad).toFixed(2)}</strong></p>
                        </div>
                        <div class="card-action">
                            <button class="btn-small waves-effect waves-light" style="background-color: #c3e3e7; color: black;" onclick="aumentarCantidad(${producto.id})">
                                +
                            </button>
                            <button class="btn-small waves-effect waves-light orange" onclick="disminuirCantidad(${producto.id})">
                                -
                            </button>
                            <button class="btn-small waves-effect waves-light red" onclick="eliminarDelCarritoCompleto(${producto.id})">
                                Eliminar
                            </button>
                        </div>
                    </div>
                </div>
            `;
            contenedorCarrito.innerHTML += productoHTML;
        });
        
        // Actualizar resumen
        actualizarResumen();
    }
}

// Función para actualizar el resumen de compra
function actualizarResumen() {
    const totalProductos = carritoProductos.reduce((total, producto) => total + producto.cantidad, 0);
    const totalPrecio = carritoProductos.reduce((total, producto) => total + (producto.precio * producto.cantidad), 0);
    
    const totalProductosElement = document.getElementById('total-productos');
    const totalPrecioElement = document.getElementById('total-precio');
    
    if (totalProductosElement) totalProductosElement.textContent = totalProductos;
    if (totalPrecioElement) totalPrecioElement.textContent = totalPrecio.toFixed(2);
}

// Función para aumentar cantidad de un producto
function aumentarCantidad(productoId) {
    const producto = carritoProductos.find(item => item.id === productoId);
    if (producto) {
        producto.cantidad += 1;
        mostrarCarrito();
        actualizarCarrito();
        guardarCarritoEnStorage(); // Guardar cambios
    }
}

// Función para disminuir cantidad de un producto
function disminuirCantidad(productoId) {
    const producto = carritoProductos.find(item => item.id === productoId);
    if (producto && producto.cantidad > 1) {
        producto.cantidad -= 1;
        mostrarCarrito();
        actualizarCarrito();
        guardarCarritoEnStorage(); // Guardar cambios
    }
}

// Función para eliminar producto completamente del carrito
function eliminarDelCarritoCompleto(productoId) {
    carritoProductos = carritoProductos.filter(producto => producto.id !== productoId);
    mostrarCarrito();
    actualizarCarrito();
    guardarCarritoEnStorage(); // Guardar cambios
    mostrarMensaje('Producto eliminado del carrito');
}

// Función para vaciar todo el carrito
function vaciarCarritoCompleto() {
    carritoProductos = [];
    mostrarCarrito();
    actualizarCarrito();
    guardarCarritoEnStorage(); // Guardar cambios
    mostrarMensaje('Carrito vaciado');
}

// Función para procesar la compra
function procesarCompra() {
    if (carritoProductos.length === 0) {
        mostrarMensaje('El carrito está vacío');
        return;
    }
    
    const totalPrecio = carritoProductos.reduce((total, producto) => total + (producto.precio * producto.cantidad), 0);
    
    alert(`¡Compra procesada!\nTotal: $${totalPrecio.toFixed(2)} (CLP)\n¡Gracias por tu compra!`);
    
    // Vaciar carrito después de la compra
    vaciarCarritoCompleto();
}

// Ejemplo de productos para testing
const productosEjemplo = [
    {
        id: 1,
        nombre: "Producto 1",
        precio: 29.99,
        imagen: "assets/img/producto1.jpg",
        descripcion: "Descripción del producto 1"
    },
    {
        id: 2,
        nombre: "Producto 2",
        precio: 39.99,
        imagen: "assets/img/producto2.jpg",
        descripcion: "Descripción del producto 2"
    },
    {
        id: 3,
        nombre: "Producto 3",
        precio: 19.99,
        imagen: "assets/img/producto3.jpg",
        descripcion: "Descripción del producto 3"
    }
];

// CSS para las animaciones
const estilosCSS = `
    @keyframes fadeInOut {
        0% { opacity: 0; transform: translateX(100%); }
        20% { opacity: 1; transform: translateX(0); }
        80% { opacity: 1; transform: translateX(0); }
        100% { opacity: 0; transform: translateX(100%); }
    }
    
    .carta-producto {
        border: 1px solid #ddd;
        border-radius: 8px;
        padding: 15px;
        margin: 10px;
        text-align: center;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        transition: transform 0.2s;
    }
    
    .carta-producto:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    
    .imagen-producto img {
        width: 100%;
        max-width: 200px;
        height: 150px;
        object-fit: cover;
        border-radius: 5px;
    }
    
    .btn-agregar {
        background: #c3e3e7;
        color: black;
        border: none;
        padding: 10px 20px;
        border-radius: 5px;
        cursor: pointer;
        margin-top: 10px;
        transition: background 0.2s;
    }
    
    .btn-agregar:hover {
        background: #a8d5da;
    }
`;


// Agregar estilos al documento
const style = document.createElement('style');
style.textContent = estilosCSS;
document.head.appendChild(style);

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Cargar carrito desde localStorage primero
    cargarCarritoDesdeStorage();
    
    // Detectar en qué página estamos
    const paginaActual = window.location.pathname;
    
    if (paginaActual.includes('carrito.html')) {
        // Estamos en la página del carrito
        mostrarCarrito();
    } else {
        // Estamos en index.html u otra página
        inicializarProductos();
        // Asegurar que el contador se actualice después de cargar
        setTimeout(() => {
            actualizarCarrito();
        }, 200);
    }
});
