document.addEventListener("DOMContentLoaded", () => {
  const iframes = document.querySelectorAll(".notebook-mockup__iframe");

  const escalarTodos = () => {
    iframes.forEach((iframe) => {
      const lienzo = iframe.parentElement;
      const escala = lienzo.clientWidth / 1280;
      iframe.style.transform = `scale(${escala})`;
    });
  };

  escalarTodos();
  window.addEventListener("resize", escalarTodos);

  document.querySelectorAll("[data-notebook-tabs]").forEach((grupo) => {
    const notebookId = grupo.dataset.notebookTabs;
    const iframe = document.querySelector(`[data-notebook-iframe="${notebookId}"]`);
    const tabs = grupo.querySelectorAll(".notebook-mockup__tab");

    if (!iframe) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        if (tab.classList.contains("is-active")) return;
        tabs.forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        iframe.src = tab.dataset.ruta;
      });
    });
  });
});
