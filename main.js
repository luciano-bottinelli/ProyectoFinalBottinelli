// Credenciales ficticias para login
const usuarioValido = "lucho";
const passwordValido = "1234";

// Productos (simulados con JSON)
const productosJSON = [
  { id: 1, nombre: "Remera Negra", precio: 3500, descripcion: "Remera de algodón 100% con diseño clásico.", imagen: "img/remera-negra.jpg" },
  { id: 2, nombre: "Buzo Hoodie", precio: 7800, descripcion: "Buzo con capucha, ideal para invierno.", imagen: "img/buzo-hoodie.jpg" },
  { id: 3, nombre: "Pantalón Cargo", precio: 9200, descripcion: "Pantalón cómodo y resistente para uso diario.", imagen: "img/pantalon-cargo.jpg" },
  { id: 4, nombre: "Campera de Jean", precio: 12000, descripcion: "Campera clásica de jean azul.", imagen: "img/camperadejean.jpg" },
  { id: 5, nombre: "Gorra Negra", precio: 2500, descripcion: "Gorra estilo urbano color negro.", imagen: "img/gorra-negra.jpg" },
  { id: 6, nombre: "Zapatillas Blancas", precio: 15000, descripcion: "Zapatillas blancas cómodas y modernas.", imagen: "img/zapato-blanco.jpg" }
];

// Variables para carrito y usuario
let carrito = [];
let total = 0;

// DOM Elements
const loginContainer = document.getElementById("login-container");
const shopContainer = document.getElementById("shop-container");
const usuarioInput = document.getElementById("usuario");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");
const userWelcome = document.getElementById("user-welcome");
const carritoCantidad = document.getElementById("cantidad-carrito");
const carritoTotal = document.getElementById("total-carrito");
const productosContainer = document.getElementById("productos-container");
const modalCarrito = document.getElementById("modal-carrito");
const modalPago = document.getElementById("modal-pago");
const modalConfirmacion = document.getElementById("modal-confirmacion");
const listaCarrito = document.getElementById("lista-carrito");
const totalFinal = document.getElementById("total-final");
const pagoError = document.getElementById("pago-error");
const btnFinalizarCompra = document.getElementById("btn-finalizar-compra");
const btnLogin = document.getElementById("btn-login");
const btnLogout = document.getElementById("btn-logout");
const formPago = document.getElementById("form-pago");

// --------------------- ESTADO INICIAL LIMPIO ---------------------

// Forzar modales cerrados y formulario reseteado al inicio
function inicializarEstado() {
  modalPago.setAttribute("aria-hidden", "true");
  modalPago.style.display = "none";

  modalConfirmacion.setAttribute("aria-hidden", "true");
  modalConfirmacion.style.display = "none";

  modalCarrito.setAttribute("aria-hidden", "true");
  modalCarrito.style.display = "none";

  formPago.reset();
}

// Ejecutar al cargar la página
window.addEventListener('load', () => {
  inicializarEstado();
  cargarCarritoDeStorage();
  actualizarCarritoUI();
  // Mostrar login y ocultar tienda
  loginContainer.classList.remove("hidden");
  shopContainer.classList.add("hidden");
  loginError.textContent = "";
});

// --------------------- FUNCIONES ---------------------

// Validación y login
btnLogin.addEventListener("click", e => {
  e.preventDefault();
  const usuario = usuarioInput.value.trim();
  const password = passwordInput.value.trim();

  if (!usuario || !password) {
    loginError.textContent = "Por favor completa ambos campos.";
    return;
  }

  if (usuario === usuarioValido && password === passwordValido) {
    loginError.textContent = "";
    iniciarSesion(usuario);
  } else {
    loginError.textContent = "Usuario o contraseña incorrectos.";
  }
});

btnLogout.addEventListener("click", () => {
  cerrarSesion();
});

function iniciarSesion(usuario) {
  loginContainer.classList.add("hidden");
  shopContainer.classList.remove("hidden");
  userWelcome.textContent = `Bienvenido, ${usuario}!`;
  cargarProductos();

  // Cargar carrito desde storage y actualizar UI
  cargarCarritoDeStorage();
  actualizarCarritoUI();

  // Asegurar que no haya modales abiertos
  inicializarEstado();
}

function cerrarSesion() {
  carrito = [];
  total = 0;
  actualizarCarritoUI();
  guardarCarritoEnStorage();
  shopContainer.classList.add("hidden");
  loginContainer.classList.remove("hidden");
  usuarioInput.value = "";
  passwordInput.value = "";
  loginError.textContent = "";
}

// Cargar productos y mostrarlos
function cargarProductos() {
  productosContainer.innerHTML = "";
  productosJSON.forEach(prod => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.tabIndex = 0;
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}" />
      <h2>${prod.nombre}</h2>
      <p class="price">$${prod.precio}</p>
      <p class="description">${prod.descripcion}</p>
      <button aria-label="Agregar ${prod.nombre} al carrito" data-id="${prod.id}">Agregar al carrito</button>
    `;
    productosContainer.appendChild(card);
  });

  // Agregar evento a los botones de agregar
  productosContainer.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", e => {
      const id = Number(e.target.dataset.id);
      agregarAlCarrito(id);
    });
  });
}

// Agregar producto al carrito
function agregarAlCarrito(idProducto) {
  const producto = productosJSON.find(p => p.id === idProducto);
  carrito.push(producto);
  total += producto.precio;
  actualizarCarritoUI();
  guardarCarritoEnStorage();
}

// Actualizar carrito UI
function actualizarCarritoUI() {
  carritoCantidad.textContent = carrito.length;
  carritoTotal.textContent = total;
  btnFinalizarCompra.disabled = carrito.length === 0;
}

// Abrir modal carrito
document.getElementById("carrito").addEventListener("click", abrirCarrito);
modalCarrito.querySelector(".modal-close").addEventListener("click", cerrarCarrito);

function abrirCarrito() {
  listaCarrito.innerHTML = "";
  if (carrito.length === 0) {
    listaCarrito.innerHTML = "<p>Tu carrito está vacío.</p>";
  } else {
    carrito.forEach((item, idx) => {
      const p = document.createElement("p");
      p.textContent = `${item.nombre} - $${item.precio}`;
      // Botón eliminar
      const btnEliminar = document.createElement("button");
      btnEliminar.textContent = "❌";
      btnEliminar.setAttribute("aria-label", `Eliminar ${item.nombre} del carrito`);
      btnEliminar.addEventListener("click", () => eliminarDelCarrito(idx));
      p.appendChild(btnEliminar);
      listaCarrito.appendChild(p);
    });
  }

  totalFinal.textContent = `Total: $${total}`;
  modalCarrito.setAttribute("aria-hidden", "false");
  modalCarrito.style.display = "flex";
}

function cerrarCarrito() {
  modalCarrito.setAttribute("aria-hidden", "true");
  modalCarrito.style.display = "none";
}

// Eliminar producto del carrito
function eliminarDelCarrito(indice) {
  total -= carrito[indice].precio;
  carrito.splice(indice, 1);
  actualizarCarritoUI();
  abrirCarrito();
  guardarCarritoEnStorage();
}

// ------------------ PAGO ------------------

btnFinalizarCompra.addEventListener("click", () => {
  cerrarCarrito();
  abrirPago();
});

modalPago.querySelector(".modal-close").addEventListener("click", cerrarPago);

function abrirPago() {
  pagoError.textContent = "";
  formPago.reset();
  modalPago.setAttribute("aria-hidden", "false");
  modalPago.style.display = "flex";
}

function cerrarPago() {
  modalPago.setAttribute("aria-hidden", "true");
  modalPago.style.display = "none";
}

// Validación y envío del formulario de pago
formPago.addEventListener("submit", e => {
  e.preventDefault();
  pagoError.textContent = "";

  const tarjeta = formPago.tarjeta.value.trim();
  const fecha = formPago.fecha.value.trim();
  const cvv = formPago.cvv.value.trim();

  // Validaciones simples con regex
  const tarjetaValida = /^\d{16}$/.test(tarjeta);
  const fechaValida = /^(0[1-9]|1[0-2])\/\d{2}$/.test(fecha);
  const cvvValido = /^\d{3}$/.test(cvv);

  if (!tarjetaValida) {
    pagoError.textContent = "Número de tarjeta inválido (16 dígitos).";
    return;
  }

  if (!fechaValida) {
    pagoError.textContent = "Fecha inválida. Formato MM/AA.";
    return;
  }

  if (!cvvValido) {
    pagoError.textContent = "CVV inválido (3 dígitos).";
    return;
  }

  procesarPago();
});

function procesarPago() {
  carrito = [];
  total = 0;
  actualizarCarritoUI();
  guardarCarritoEnStorage();
  cerrarPago();
  abrirConfirmacion();
}

// ------------------- MODAL CONFIRMACIÓN --------------------

modalConfirmacion.querySelector(".modal-close").addEventListener("click", cerrarConfirmacion);

function abrirConfirmacion() {
  modalConfirmacion.setAttribute("aria-hidden", "false");
  modalConfirmacion.style.display = "flex";
}

function cerrarConfirmacion() {
  modalConfirmacion.setAttribute("aria-hidden", "true");
  modalConfirmacion.style.display = "none";
}

// ------------- LOCALSTORAGE (persistencia) -----------------

function guardarCarritoEnStorage() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
  localStorage.setItem("total", total.toString());
}

function cargarCarritoDeStorage() {
  const carritoStorage = localStorage.getItem("carrito");
  const totalStorage = localStorage.getItem("total");

  if (carritoStorage) {
    carrito = JSON.parse(carritoStorage);
  } else {
    carrito = [];
  }

  if (totalStorage) {
    total = Number(totalStorage);
  } else {
    total = 0;
  }
}
