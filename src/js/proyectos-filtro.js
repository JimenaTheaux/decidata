document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".proyectos__filtro");
  const tarjetas = document.querySelectorAll(".proyectos__card");

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const categoria = boton.dataset.categoria;

      botones.forEach((b) => b.classList.remove("is-active"));
      boton.classList.add("is-active");

      tarjetas.forEach((tarjeta) => {
        const coincide = categoria === "todos" || tarjeta.dataset.categoria === categoria;
        tarjeta.hidden = !coincide;
      });
    });
  });
});
