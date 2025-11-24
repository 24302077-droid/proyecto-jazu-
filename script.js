// CAMBIO DE PÁGINAS
function mostrar(id) {
    document.querySelectorAll(".pagina").forEach(s => s.classList.add("oculto"));
    document.getElementById(id).classList.remove("oculto");

    // Guardar última sección visitada
    localStorage.setItem("pantalla", id);
}

// Restaurar pantalla
window.onload = () => {
    let pantalla = localStorage.getItem("pantalla") || "inicio";
    mostrar(pantalla);
};

// CARRITO — localStorage
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    guardarCarrito();
    actualizarCarrito();
    alert(nombre + " agregado al carrito");
}

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function actualizarCarrito() {
    const lista = document.getElementById("listaCarrito");
    const totalTxt = document.getElementById("total");

    lista.innerHTML = "";
    let total = 0;

    carrito.forEach(item => {
        total += item.precio;
        lista.innerHTML += `<li>${item.nombre} - $${item.precio}</li>`;
    });

    totalTxt.textContent = "Total: $" + total;
}

function vaciarCarrito() {
    carrito = [];
    guardarCarrito();
    actualizarCarrito();
}

actualizarCarrito();

// REGISTRO — localStorage
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

document.getElementById("formRegistro").addEventListener("submit", function(e) {
    e.preventDefault();

    const nuevoUsuario = {
        nombre: document.getElementById("nombre").value,
        email: document.getElementById("email").value,
        password: document.getElementById("pass").value,
        cp: document.getElementById("cp").value,
        direccion: document.getElementById("direccion").value
    };

    usuarios.push(nuevoUsuario);
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    alert("Registro guardado correctamente");
    this.reset();
});
