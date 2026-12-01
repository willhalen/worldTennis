// Catálogo WT São Bernardo Plaza — interações básicas (sem dependências)
document.addEventListener("DOMContentLoaded", function () {
  // Menu mobile (hambúrguer)
  var toggle = document.querySelector(".nav-toggle");
  var mainNav = document.querySelector(".main-nav__list");
  var subNav = document.querySelector(".sub-nav__list");

  if (toggle) {
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      if (mainNav) mainNav.classList.toggle("is-open");
      if (subNav) subNav.classList.toggle("is-open");
    });
  }

  // Botões de navegação dos carrosséis (scroll horizontal suave, sem barra visível)
  document.querySelectorAll("[data-carousel]").forEach(function (section) {
    var track = section.querySelector(".carousel-track");
    var prev = section.querySelector("[data-carousel-prev]");
    var next = section.querySelector("[data-carousel-next]");
    if (!track) return;

    function cardStep() {
      var card = track.querySelector(":scope > *");
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 16);
      var cardWidth = card ? card.getBoundingClientRect().width : 240;
      // Avança aproximadamente a largura visível do carrossel, em múltiplos de card.
      var visibleCards = Math.max(1, Math.floor(track.clientWidth / (cardWidth + gap)));
      return (cardWidth + gap) * visibleCards;
    }

    function scrollByCards(direction) {
      track.scrollBy({ left: direction * cardStep(), behavior: "smooth" });
    }

    function updateArrowsState() {
      var maxScroll = track.scrollWidth - track.clientWidth - 1;
      if (prev) prev.disabled = track.scrollLeft <= 0;
      if (next) next.disabled = track.scrollLeft >= maxScroll;
    }

    if (prev) prev.addEventListener("click", function () { scrollByCards(-1); });
    if (next) next.addEventListener("click", function () { scrollByCards(1); });

    track.addEventListener("scroll", updateArrowsState, { passive: true });
    window.addEventListener("resize", updateArrowsState);
    updateArrowsState();
  });

  document.addEventListener("DOMContentLoaded", () => {

  const navToggle = document.querySelector(".nav-toggle");
  const mainMenu = document.querySelector("#menu-principal");

  if (!navToggle || !mainMenu) {
    return;
  }

  /* =======================================================
     MENU MOBILE
     ======================================================= */

  navToggle.addEventListener("click", () => {

    const isOpen =
      navToggle.getAttribute("aria-expanded") === "true";

    navToggle.setAttribute(
      "aria-expanded",
      String(!isOpen)
    );

    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Abrir menu" : "Fechar menu"
    );

    mainMenu.classList.toggle("is-open", !isOpen);
  });


  /* =======================================================
     FECHAR MENU AO CLICAR EM UM LINK
     ======================================================= */

  mainMenu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

      if (window.innerWidth <= 768) {

        mainMenu.classList.remove("is-open");

        navToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        navToggle.setAttribute(
          "aria-label",
          "Abrir menu"
        );

        /* fecha possíveis submenus */

        mainMenu
          .querySelectorAll(".has-submenu.is-open")
          .forEach((item) => {
            item.classList.remove("is-open");
          });
      }

    });

  });


  /* =======================================================
     SUBMENU MOBILE
     ======================================================= */

  const submenuParents =
    mainMenu.querySelectorAll(".has-submenu");

  submenuParents.forEach((parent) => {

    const link = parent.querySelector(":scope > a");

    if (!link) {
      return;
    }

    link.addEventListener("click", (event) => {

      if (window.innerWidth > 768) {
        return;
      }

      event.preventDefault();

      parent.classList.toggle("is-open");

    });

  });


  /* =======================================================
     RESET AO VOLTAR PARA DESKTOP
     ======================================================= */

  window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

      mainMenu.classList.remove("is-open");

      navToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      navToggle.setAttribute(
        "aria-label",
        "Abrir menu"
      );

      mainMenu
        .querySelectorAll(".has-submenu.is-open")
        .forEach((item) => {
          item.classList.remove("is-open");
        });
    }

  });

});
});
