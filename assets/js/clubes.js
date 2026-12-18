/* «Nuestros clubes»: ver los clubes en tarjetas o en lista. Sin JS se ven las tarjetas. */
(() => {
  const grupo = document.querySelector(".gc-vista");
  const grilla = document.querySelector(".gc-clubes-grid");
  if (!grupo || !grilla) return;
  const botones = grupo.querySelectorAll("button");
  const usar = (vista) => {
    grilla.classList.toggle("is-lista", vista === "lista");
    botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === vista)));
    try { localStorage.setItem("geclub-vista-clubes", vista); } catch (e) { /* sin almacenamiento */ }
  };
  botones.forEach((b) => b.addEventListener("click", () => usar(b.dataset.vista)));
  let guardada = null;
  try { guardada = localStorage.getItem("geclub-vista-clubes"); } catch (e) { /* sin almacenamiento */ }
  if (guardada === "lista") usar("lista");
  grupo.hidden = false;
})();
