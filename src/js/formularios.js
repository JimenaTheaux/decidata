/* Envía los formularios (.js-form) a Formspree sin salir de la página. */
document.querySelectorAll(".js-form").forEach(function (form) {
  var boton = form.querySelector('button[type="submit"]');
  var estado = form.querySelector(".form__estado");
  var original = boton.textContent;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    boton.disabled = true; boton.textContent = "Enviando…"; estado.hidden = true;
    fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (r) {
        if (!r.ok) throw new Error("Formspree respondió con error");
        form.reset();
        estado.textContent = form.id === "contacto-form" ? "¡Listo! Te vamos a responder a la brevedad." : "Listo, te avisamos cuando esté disponible.";
      })
      .catch(function () { estado.textContent = "No pudimos enviarlo. Probá de nuevo o escribinos por WhatsApp."; })
      .then(function () { estado.hidden = false; boton.disabled = false; boton.textContent = original; });
  });
});
