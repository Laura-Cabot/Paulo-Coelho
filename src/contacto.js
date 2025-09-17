document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();

      if (!nombre || !email || !mensaje) {
        showAlert("error", "Campos incompletos", "Por favor, completa todos los campos.");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showAlert("warning", "Correo inválido", "Por favor, ingresa un correo electrónico válido.");
        return;
      }

      showAlert("success", "¡Mensaje enviado! 📩", "Gracias por contactarnos, te responderemos a la brevedad.");

      form.reset();
    });
  }
});
