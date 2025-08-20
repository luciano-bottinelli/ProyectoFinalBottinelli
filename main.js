
const productos = [
  { id: 1, nombre: "Remera Negra", precio: 3500, descripcion: "Remera de algodón 100% con diseño clásico.", imagen: "img/remera-negra.jpg" },
  { id: 2, nombre: "Buzo Hoodie", precio: 7800, descripcion: "Buzo con capucha, ideal para invierno.", imagen: "img/buzo-hoodie.jpg" },
  { id: 3, nombre: "Pantalón Cargo", precio: 9200, descripcion: "Pantalón cómodo y resistente para uso diario.", imagen: "img/pantalon-cargo.jpg" },
  { id: 4, nombre: "Campera de Jean", precio: 12000, descripcion: "Campera clásica de jean azul.", imagen: "img/camperadejean.jpg" },
  { id: 5, nombre: "Gorra Negra", precio: 2500, descripcion: "Gorra estilo urbano color negro.", imagen: "img/gorra-negra.jpg" },
  { id: 6, nombre: "Zapatillas Blancas", precio: 15000, descripcion: "Zapatillas blancas cómodas y modernas.", imagen: "img/zapato-blanco.jpg" }
];


const usuarios = [
  { "usuario": "lucho", "contraseña": "1234" },
  { "usuario": "raul", "contraseña": "5678" },
  { "usuario": "pedro", "contraseña": "9101" }
];


let carrito = [];
let total = 0;


const loginContainer = document.getElementById("login-container");
const shopContainer = document.getElementById("shop-container");
const usuarioInput = document.getElementById("usuario");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");
const userWelcome = document.getElementById("user-welcome");
const btnLogin = document.getElementById("btn-login");
const btnLogout = document.getElementById("btn-logout");
const btnFinalizarCompra = document.getElementById("btn-finalizar-compra");
const modalPago = document.getElementById("modal-pago");
const pagoError = document.getElementById("pago-error");
const formPago = document.getElementById("form-pago");


function mostrarTienda() {
  loginContainer.classList.add("hidden");
  shopContainer.classList.remove("hidden");
}


btnLogin.addEventListener("click", (e) => {
  e.preventDefault();

  const usuario = usuarioInput.value;
  const password = passwordInput.value;

 
  const usuarioValido = usuarios.find(u => u.usuario === usuario && u.contraseña === password);

  if (usuarioValido) {
    loginError.textContent = "";
    userWelcome.textContent = `Bienvenido, ${usuario}!`;
    mostrarTienda();
    mostrarProductos();
  } else {
    loginError.textContent = "Usuario o contraseña incorrectos.";
  }
});


btnLogout.addEventListener("click", () => {
  loginContainer.classList.remove("hidden");
  shopContainer.classList.add("hidden");
  usuarioInput.value = "";
  passwordInput.value = "";
  userWelcome.textContent = "";
  carrito = [];
  total = 0;
  actualizarCarritoUI();
});


function mostrarProductos() {
  const productosContainer = document.getElementById("productos-container");
  productosContainer.innerHTML = ""; 

  productos.forEach((producto) => {
    const div = document.createElement("div");
    div.classList.add("card"); 

    div.innerHTML = `
      <img src="${producto.imagen}" alt="${producto.nombre}" />
      <h2>${producto.nombre}</h2>
      <p class="description">${producto.descripcion}</p>
      <p class="price">$${producto.precio}</p>
      <button onclick="agregarAlCarrito(${producto.id})">Agregar al carrito</button>
    `;

    productosContainer.appendChild(div);
  });
}


function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  total += producto.precio;
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const carritoCantidad = document.getElementById("cantidad-carrito");
  const carritoTotal = document.getElementById("total-carrito");
  carritoCantidad.textContent = carrito.length;
  carritoTotal.textContent = `$${total}`;
  btnFinalizarCompra.disabled = carrito.length === 0;
}


btnFinalizarCompra.addEventListener("click", () => {
  abrirModalPago();
});


function abrirModalPago() {
  modalPago.style.display = "block";
}


function cerrarModalPago() {
  modalPago.style.display = "none";
}


formPago.addEventListener("submit", (e) => {
  e.preventDefault();
  pagoError.textContent = "";

  const tarjeta = formPago.tarjeta.value.trim();
  const fecha = formPago.fecha.value.trim();
  const cvv = formPago.cvv.value.trim();

 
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
  cerrarModalPago();
  Swal.fire({
    icon: 'success',
    title: '¡Compra realizada con éxito!',
    text: 'Gracias por tu compra 🛍️',
    confirmButtonColor: '#0a74da'
  });
}


window.addEventListener("load", () => {
  loginContainer.classList.remove("hidden");
  shopContainer.classList.add("hidden");
  loginError.textContent = "";
});


const btnCarrito = document.getElementById("carrito");
const modalCarrito = document.getElementById("modal-carrito");
const listaCarrito = document.getElementById("lista-carrito");
const totalFinal = document.getElementById("total-final");


btnCarrito.addEventListener("click", () => {
  listaCarrito.innerHTML = "";

  carrito.forEach((producto, index) => {
    const item = document.createElement("p");
    item.innerHTML = `
      ${producto.nombre} - $${producto.precio}
      <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;
    listaCarrito.appendChild(item);
  });

  totalFinal.textContent = `Total: $${total}`;
  modalCarrito.style.display = "flex";
});


document.querySelectorAll(".modal-close").forEach(btn => {
  btn.addEventListener("click", () => {
    modalCarrito.style.display = "none";
  });
});


function eliminarDelCarrito(index) {
  total -= carrito[index].precio;
  carrito.splice(index, 1);
  actualizarCarritoUI();
 
  btnCarrito.click();
}