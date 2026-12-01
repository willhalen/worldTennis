document.addEventListener("DOMContentLoaded", () => {

  const carousel = document.querySelector("[data-banner-carousel]");

  if (!carousel) {
    return;
  }

  const track = carousel.querySelector(".hero-banner__track");
  const prevButton = carousel.querySelector("[data-banner-prev]");
  const nextButton = carousel.querySelector("[data-banner-next]");
  const dots = carousel.querySelectorAll("[data-banner-dot]");

  if (!track) {
    return;
  }

  const originalItems = Array.from(
    track.querySelectorAll(".hero-banner__item")
  );

  if (originalItems.length <= 1) {
    return;
  }

  const total = originalItems.length;

  /*
   * Clones para criar o efeito de loop infinito
   */
  const firstClone = originalItems[0].cloneNode(true);
  const lastClone = originalItems[total - 1].cloneNode(true);

  track.appendChild(firstClone);
  track.insertBefore(lastClone, track.firstChild);


  let currentIndex = 1;
  let autoPlay = null;
  let isTransitioning = false;


  /*
   * Atualiza os indicadores
   */
  const updateDots = () => {

    let realIndex = currentIndex - 1;

    if (realIndex < 0) {
      realIndex = total - 1;
    }

    if (realIndex >= total) {
      realIndex = 0;
    }

    dots.forEach((dot, index) => {

      dot.classList.toggle(
        "is-active",
        index === realIndex
      );

    });

  };


  /*
   * Move o carrossel
   */
  const moveTo = (index, smooth = true) => {

    currentIndex = index;

    track.style.transition = smooth
      ? "transform 600ms ease-in-out"
      : "none";

    track.style.transform =
      `translateX(-${currentIndex * 100}%)`;

    updateDots();

  };


  /*
   * Próximo
   */
  const next = () => {

    if (isTransitioning) {
      return;
    }

    isTransitioning = true;

    moveTo(currentIndex + 1);

  };


  /*
   * Anterior
   */
  const previous = () => {

    if (isTransitioning) {
      return;
    }

    isTransitioning = true;

    moveTo(currentIndex - 1);

  };


  /*
   * Quando termina a animação
   */
  track.addEventListener("transitionend", () => {

    /*
     * Chegou no clone do primeiro banner
     */
    if (currentIndex === total + 1) {

      moveTo(1, false);

    }

    /*
     * Chegou no clone do último banner
     */
    if (currentIndex === 0) {

      moveTo(total, false);

    }

    isTransitioning = false;

  });


  /*
   * Autoplay
   */
  const startAutoPlay = () => {

    stopAutoPlay();

    autoPlay = setInterval(() => {

      next();

    }, 3000);

  };


  /*
   * Para autoplay
   */
  const stopAutoPlay = () => {

    if (autoPlay) {

      clearInterval(autoPlay);
      autoPlay = null;

    }

  };


  /*
   * Botão próximo
   */
  nextButton?.addEventListener("click", () => {

    next();
    startAutoPlay();

  });


  /*
   * Botão anterior
   */
  prevButton?.addEventListener("click", () => {

    previous();
    startAutoPlay();

  });


  /*
   * Indicadores
   */
  dots.forEach((dot) => {

    dot.addEventListener("click", () => {

      const index = Number(dot.dataset.bannerDot);

      if (Number.isNaN(index)) {
        return;
      }

      if (isTransitioning) {
        return;
      }

      isTransitioning = true;

      moveTo(index + 1);

      startAutoPlay();

    });

  });


  /*
   * Mouse
   */
  carousel.addEventListener("mouseenter", () => {

    stopAutoPlay();

  });


  carousel.addEventListener("mouseleave", () => {

    startAutoPlay();

  });


  /*
   * Touch
   */
  carousel.addEventListener(
    "touchstart",
    () => {

      stopAutoPlay();

    },
    { passive: true }
  );


  carousel.addEventListener(
    "touchend",
    () => {

      startAutoPlay();

    },
    { passive: true }
  );


  /*
   * Estado inicial
   */
  moveTo(1, false);

  startAutoPlay();

});