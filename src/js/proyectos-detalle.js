document.addEventListener("DOMContentLoaded", () => {
  const modal = document.querySelector("[data-proyecto-modal]");
  if (!modal) return;

  const logo = modal.querySelector("[data-proyecto-modal-logo]");
  const nombre = modal.querySelector("[data-proyecto-modal-nombre]");
  const problema = modal.querySelector("[data-proyecto-modal-problema]");
  const solucion = modal.querySelector("[data-proyecto-modal-solucion]");
  const resultado = modal.querySelector("[data-proyecto-modal-resultado]");
  const resultadoBloque = modal.querySelector("[data-proyecto-modal-resultado-bloque]");
  const cerrarBoton = modal.querySelector(".proyectos__modal-cerrar");

  const seleccionFocuseable = "a[href], button:not([disabled])";
  let ultimoFoco = null;

  const atraparTab = (evento) => {
    if (evento.key !== "Tab") return;

    const focuseables = Array.from(modal.querySelectorAll(seleccionFocuseable)).filter(
      (el) => !el.hidden && el.offsetParent !== null
    );
    if (focuseables.length === 0) return;

    const primero = focuseables[0];
    const ultimo = focuseables[focuseables.length - 1];

    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  };

  const alTeclado = (evento) => {
    if (evento.key === "Escape") {
      cerrar();
    } else {
      atraparTab(evento);
    }
  };

  const abrir = (boton) => {
    nombre.textContent = boton.dataset.nombre;
    problema.textContent = boton.dataset.problema;
    solucion.textContent = boton.dataset.solucion;

    if (boton.dataset.resultado) {
      resultado.textContent = boton.dataset.resultado;
      resultadoBloque.hidden = false;
    } else {
      resultadoBloque.hidden = true;
    }

    if (boton.dataset.logo) {
      logo.src = boton.dataset.logo;
      logo.alt = "Logo de " + boton.dataset.nombre;
      logo.hidden = false;
    } else {
      logo.hidden = true;
    }

    ultimoFoco = boton;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", alTeclado);
    if (cerrarBoton) cerrarBoton.focus();
  };

  const cerrar = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    document.removeEventListener("keydown", alTeclado);
    if (ultimoFoco) ultimoFoco.focus();
  };

  document.querySelectorAll("[data-proyecto-detalle]").forEach((boton) => {
    boton.addEventListener("click", () => abrir(boton));
  });

  modal.querySelectorAll("[data-proyecto-modal-cerrar]").forEach((el) => {
    el.addEventListener("click", cerrar);
  });
});
