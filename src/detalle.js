const params = new URLSearchParams(window.location.search);
const idProducto = params.get("id");

fetch("../data/productos.json")
  .then(res => res.json())
  .then(productos => {
    const producto = productos.find(p => p.id == idProducto);

    if (producto) {
      document.getElementById("titulo").textContent = producto.titulo;
      document.getElementById("descripcion").textContent = producto.descripcion;
      document.getElementById("precio").textContent = `Precio: $${producto.precio}`;
      document.getElementById("imagen").src = `../${producto.imagen}`;
      document.getElementById("imagen").alt = producto.titulo;

      const btnCarrito = document.getElementById("agregar");
      btnCarrito.addEventListener("click", () => {
        agregarAlCarrito(producto.id, producto.titulo, producto.precio);
      });
    } else {
      document.getElementById("detalle").innerHTML = "<p>Producto no encontrado.</p>";
    }
  })
  .catch(err => console.error("Error al cargar detalle:", err));
