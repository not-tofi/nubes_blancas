(function () {
  const button = document.getElementById("abrir-menu");
  const panel = document.getElementById("menu-lateral");

  if (!button || !panel) return;

  const label = button.querySelector("p");
  const backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";
  backdrop.hidden = true;
  document.body.appendChild(backdrop);

  function syncMenuState() {
    const isOpen = panel.hidden === false;
    button.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    panel.setAttribute("aria-hidden", isOpen ? "false" : "true");
    button.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    if (label) label.textContent = isOpen ? "Cerrar" : "Menú";
    backdrop.hidden = !isOpen;
  }

  function openMenu() {
    panel.hidden = false;
    panel.classList.add("open");
    const panelWidth = panel.getBoundingClientRect().width;
    button.style.transform = `translateX(${panelWidth}px)`;
    syncMenuState();
  }

  function closeMenu() {
    panel.hidden = true;
    panel.classList.remove("open");
    button.style.transform = "translateX(0)";
    syncMenuState();
  }

  button.addEventListener("click", function (event) {
    event.stopImmediatePropagation();
    if (panel.hidden === false) {
      closeMenu();
    } else {
      openMenu();
    }
  }, true);

  button.addEventListener("mousedown", function (event) {
    event.stopPropagation();
  }, true);

  backdrop.addEventListener("click", function () {
    if (panel.hidden === false) closeMenu();
  });

  panel.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (panel.hidden === false) closeMenu();
    });
  });

  document.addEventListener("mousedown", function (event) {
    if (
      panel.hidden === false &&
      !panel.contains(event.target) &&
      !button.contains(event.target)
    ) {
      closeMenu();
    }
  }, true);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && panel.hidden === false) {
      event.stopImmediatePropagation();
      closeMenu();
      button.focus();
    }
  }, true);

  syncMenuState();

  function setupReveal() {
    const revealElements = Array.from(document.querySelectorAll(
      "body h1, body h2, body h3, body p, body section, body .contacto-link, body .detalle-salida"
    )).filter(function (element) {
      return !element.closest("#abrir-menu, #menu-lateral");
    });

    revealElements.forEach(function (element, index) {
      element.classList.add("reveal-item");
      element.style.transitionDelay = `${Math.min(index * 70, 420)}ms`;
    });

    requestAnimationFrame(function () {
      revealElements.forEach(function (element, index) {
        window.setTimeout(function () {
          element.classList.add("is-visible");
        }, index * 70);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupReveal, { once: true });
  } else {
    setupReveal();
  }
})();
