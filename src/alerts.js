function showToast(type, message) {
  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: type,
    title: message,
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true
  });
}

function showAlert(type, title, text, confirmText = "Aceptar", cancelText = "Cancelar") {
  return Swal.fire({
    icon: type,
    title: title,
    text: text,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText
  });
}

function mostrarReservaExitosa() {
  Swal.fire({
    title: "Reserva confirmada",
    text: "Tu entrada gratuita ha sido registrada. ¡Nos vemos en el Café Literario!",
    icon: "success",
    confirmButtonText: "Aceptar",
    confirmButtonColor: "var(--accent)"
  });
}
