document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.querySelector(".nav__menu");

  if (!toggle || !menu) return;

  const seleccionFocuseable = "a[href], button:not([disabled])";
  let ultimoFoco = null;

  const atraparTab = (evento) => {
    if (evento.key !== "Tab") return;

    const focuseables = Array.from(menu.querySelectorAll(seleccionFocuseable));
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
    if (evento.key === "Escape" && menu.classList.contains("is-open")) {
      cerrar();
    } else {
      atraparTab(evento);
    }
  };

  const cerrar = () => {
    toggle.classList.remove("is-open");
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    document.removeEventListener("keydown", alTeclado);
    if (ultimoFoco) ultimoFoco.focus();
  };

  const abrir = () => {
    ultimoFoco = document.activeElement;
    toggle.classList.add("is-open");
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", alTeclado);

    const primerLink = menu.querySelector(seleccionFocuseable);
    if (primerLink) primerLink.focus();
  };

  toggle.addEventListener("click", () => {
    const abierto = menu.classList.contains("is-open");
    abierto ? cerrar() : abrir();
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", cerrar);
  });
});
