document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contacto-form");
  if (!form) return;

  const boton = form.querySelector(".contacto__submit");
  const estado = form.querySelector("[data-contacto-estado]");
  const textoOriginal = boton.textContent;

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    boton.disabled = true;
    boton.textContent = "Enviando…";
    estado.hidden = true;

    try {
      const respuesta = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!respuesta.ok) throw new Error("Formspree respondió con error");

      form.reset();
      estado.textContent = "¡Listo! Te vamos a responder a la brevedad.";
    } catch (error) {
      estado.textContent = "No pudimos enviar el mensaje. Probá de nuevo o escribinos por WhatsApp.";
    } finally {
      estado.hidden = false;
      boton.disabled = false;
      boton.textContent = textoOriginal;
    }
  });
});
