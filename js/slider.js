document.addEventListener("DOMContentLoaded", () => {
  const toggles = document.querySelectorAll(".toggle");

  function setExpanded(button, expanded) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    button.setAttribute("aria-expanded", String(expanded));
    button.classList.toggle("highlight", expanded);
    panel.hidden = !expanded;

  }

  toggles.forEach((button) => {
    button.addEventListener("click", () => {
      const expand = button.getAttribute("aria-expanded") !== "true";
      toggles.forEach((other) => setExpanded(other, other === button && expand));
    });
  });

});
