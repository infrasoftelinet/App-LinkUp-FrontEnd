import Swal from "sweetalert2";

const success = (message = "Solicitud procesada con éxito") => {
  Swal.fire({
    title: message,
    icon: "success",
    toast: true,
    showConfirmButton: false,
    timerProgressBar: true,
    timer: 3000,
    position: "top-right",
    allowOutsideClick: true,
    didOpen: (toast) => {
      toast.addEventListener("mouseenter", Swal.stopTimer);
      toast.addEventListener("mouseleave", Swal.resumeTimer);
    },
  });
};

const error = (message = "Se ha presentado un error.") => {
  Swal.fire({
    title: message,
    icon: "error",
    toast: true,
    showConfirmButton: false,
    timerProgressBar: true,
    timer: 5000,
    position: "top-right",
    didOpen: (toast) => {
      toast.addEventListener("mouseenter", Swal.stopTimer);
      toast.addEventListener("mouseleave", Swal.resumeTimer);
    },
  });
};

const confirm = async (
  message = "Seguro de Continuar?",
  confirmButtonText: string = "OK",
  showCancelButton = true,
  cancelButtonText: string = "Cancelar",
  icon: "question" | "warning" | "error" | "info" | "success" = "question",
  allowOutsideClick = false,
  allowEscapeKey = false
) => {
  const answer = await Swal.fire({
    icon,
    showConfirmButton: true,
    showCancelButton: showCancelButton,
    confirmButtonText: confirmButtonText,
    cancelButtonText: cancelButtonText,
    allowOutsideClick: allowOutsideClick,
    allowEscapeKey: allowEscapeKey,
    html: message,
  });
  return answer.isConfirmed;
};

export default {
  success,
  error,
  confirm,
};
