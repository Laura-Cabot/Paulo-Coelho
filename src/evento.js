document.addEventListener("DOMContentLoaded", () => {
  window.carrito = window.carrito || JSON.parse(localStorage.getItem("carrito")) || [];

  const btnEntradas = document.getElementById("btnEntradas");

  btnEntradas.addEventListener("click", () => {
    const entrada = {
      id: "evento1",
      titulo: "Entrada Café Literario",
      precio: 0,
      cantidad: 1
    };

    window.carrito.push(entrada);
    localStorage.setItem("carrito", JSON.stringify(window.carrito));

    mostrarReservaExitosa();
    console.log("Entrada guardada. Carrito ahora:", window.carrito);
  });
});
