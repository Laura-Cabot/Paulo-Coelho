window.carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let productosGlobal = [];

fetch("../data/productos.json")
  .then(res => res.json())
  .then(productos => {
    productosGlobal = productos;
    const path = window.location.pathname;

    if (path.includes("index.html") || path.endsWith("/") || path.endsWith("/index")) {
      mostrarProductos(productos.slice(0, 6));
    } else {
      mostrarProductos(productos);

      const buscador = document.getElementById("buscador");
      if (buscador) {
        buscador.addEventListener("input", (e) => {
          const texto = e.target.value.toLowerCase();
          const filtrados = productosGlobal.filter(p =>
            p.titulo.toLowerCase().includes(texto)
          );
          mostrarProductos(filtrados);
        });
      }
    }
  })
  .catch(err => console.error("Error al cargar productos:", err));

function mostrarProductos(productos) {
  const contenedor = document.getElementById("lista-productos");
  if (!contenedor) return;
  contenedor.innerHTML = "";

  const path = window.location.pathname;
  const detallePath = path.includes("/page/") ? "detalle.html" : "page/detalle.html";

  const fila = document.createElement("div");
  fila.classList.add("row");

  productos.forEach(prod => {
    const col = document.createElement("div");
    col.classList.add("col-lg-3", "col-md-4", "col-sm-6", "mb-4");

    const card = document.createElement("div");
    card.classList.add("card", "h-100");

    card.innerHTML = `
      <img src="../${prod.imagen}" alt="${prod.titulo}" class="card-img-top img-fluid">
      <div class="card-body d-flex flex-column">
        <h5 class="card-title">${prod.titulo}</h5>
        <p class="card-text">${prod.detalle}</p>
        <p class="card-text fw-bold mt-auto">$${prod.precio}</p>
        <a href="${detallePath}?id=${prod.id}" class="btn btn-link">Ver más</a>
        <button class="btn btn-primary btn-agregar">Agregar al carrito</button>
      </div>
    `;

    col.appendChild(card);
    fila.appendChild(col);

    const btnAgregar = card.querySelector(".btn-agregar");
    btnAgregar.addEventListener("click", () => {
      agregarAlCarrito(prod.id, prod.titulo, prod.precio);
    });
  });

  contenedor.appendChild(fila);
}

function agregarAlCarrito(id, titulo, precio) {
  const existente = window.carrito.find(item => item.id === id);

  if (existente) {
    existente.cantidad = (existente.cantidad || 1) + 1;
  } else {
    window.carrito.push({ id, titulo, precio, cantidad: 1 });
  }

  localStorage.setItem("carrito", JSON.stringify(window.carrito));
  actualizarContador();

  showToast("success", `"${titulo}" agregado al carrito.`);
}

function actualizarContador() {
  const contador = document.getElementById("cart-count");
  if (contador) {
    contador.textContent = window.carrito.reduce((total, item) => total + item.cantidad, 0);
  }
}

actualizarContador();