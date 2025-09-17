document.addEventListener("DOMContentLoaded", () => {
  window.carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  const tabla = document.getElementById("items-carrito");
  const total = document.getElementById("total");
  const btnFinalizar = document.getElementById("finalizar");
  const btnVaciar = document.getElementById("vaciar");

  function mostrarCarrito() {
    tabla.innerHTML = "";
    let suma = 0;

    if (window.carrito.length === 0) {
      tabla.innerHTML = `<tr><td colspan="4">Tu carrito está vacío.</td></tr>`;
      total.textContent = "Total: $0";
      actualizarContador();
      return;
    }

    window.carrito.forEach((item, index) => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td>${item.titulo}</td>
        <td>$${item.precio}</td>
        <td>
          <input type="number" min="1" value="${item.cantidad || 1}" 
                 class="form-control form-control-sm text-center cantidad-input" 
                 data-index="${index}" style="max-width: 70px;">
        </td>
        <td>
          <button class="btn btn-outline-danger btn-sm" onclick="eliminarDelCarrito(${index})">Eliminar</button>
        </td>
      `;
      tabla.appendChild(fila);

      suma += item.precio * (item.cantidad || 1);
    });

    total.textContent = "Total: $" + suma;
    actualizarContador();

    document.querySelectorAll(".cantidad-input").forEach(input => {
      input.addEventListener("change", (e) => {
        const i = e.target.dataset.index;
        const nuevaCantidad = parseInt(e.target.value);

        if (nuevaCantidad > 0) {
          window.carrito[i].cantidad = nuevaCantidad;
          localStorage.setItem("carrito", JSON.stringify(window.carrito));
          mostrarCarrito();
        }
      });
    });
  }

  window.eliminarDelCarrito = function (indice) {
    const eliminado = window.carrito[indice];
    window.carrito.splice(indice, 1);
    localStorage.setItem("carrito", JSON.stringify(window.carrito));
    mostrarCarrito();

    showToast("error", `${eliminado.titulo} fue eliminado ❌`);
  };

  btnFinalizar.addEventListener("click", () => {
    if (window.carrito.length === 0) {
      showToast("warning", "Tu carrito está vacío 🛒");
    } else {
      showAlert(
        "info",
        "¿Finalizar compra?",
        "Una vez confirmada no podrás deshacer la acción",
        "Sí, comprar",
        "Cancelar"
      ).then((result) => {
        if (result.isConfirmed) {
          window.carrito = [];
          localStorage.setItem("carrito", JSON.stringify(window.carrito));
          mostrarCarrito();

          showToast("success", "¡Compra realizada con éxito! 🎉");
        }
      });
    }
  });

  btnVaciar.addEventListener("click", () => {
    if (window.carrito.length === 0) {
      showToast("warning", "Tu carrito ya está vacío 🛒");
    } else {
      showAlert(
        "warning",
        "¿Vaciar carrito?",
        "Se eliminarán todos los productos",
        "Sí, vaciar",
        "Cancelar"
      ).then((result) => {
        if (result.isConfirmed) {
          window.carrito = [];
          localStorage.setItem("carrito", JSON.stringify(window.carrito));
          mostrarCarrito();

          showToast("info", "Carrito vaciado 🗑️");
        }
      });
    }
  });

  function actualizarContador() {
    const contador = document.getElementById("cart-count");
    if (contador) {
      contador.textContent = window.carrito.length;
    }
  }

  mostrarCarrito();
});
