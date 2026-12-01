document.addEventListener("DOMContentLoaded", () => {
  const carousels = document.querySelectorAll("[data-carousel]");

  carousels.forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const prevButton = carousel.querySelector("[data-carousel-prev]");
    const nextButton = carousel.querySelector("[data-carousel-next]");

    if (!track) return;

    const originalItems = Array.from(
      track.querySelectorAll(".brand-item")
    );

    if (originalItems.length < 2) return;

    // Cria cópias dos itens para permitir o loop infinito
    originalItems.forEach((item) => {
      track.appendChild(item.cloneNode(true));
    });

    originalItems.forEach((item) => {
      track.insertBefore(
        item.cloneNode(true),
        track.firstChild
      );
    });

    let items = Array.from(track.querySelectorAll(".brand-item"));
    let currentIndex = originalItems.length;

    let autoPlay = null;
    let isMoving = false;

    const getStep = () => {
      if (items.length < 2) return 0;

      const item1 = items[0].getBoundingClientRect();
      const item2 = items[1].getBoundingClientRect();

      return item2.left - item1.left;
    };

    const moveTo = (index, smooth = true) => {
      const step = getStep();

      track.scrollTo({
        left: index * step,
        behavior: smooth ? "smooth" : "auto"
      });

      currentIndex = index;
    };

    const next = () => {
      if (isMoving) return;

      isMoving = true;

      currentIndex++;

      const step = getStep();

      track.scrollTo({
        left: currentIndex * step,
        behavior: "smooth"
      });

      setTimeout(() => {
        // Chegou na cópia final
        if (currentIndex >= originalItems.length * 2) {
          currentIndex = originalItems.length;

          track.scrollTo({
            left: currentIndex * step,
            behavior: "auto"
          });
        }

        isMoving = false;
      }, 500);
    };

    const previous = () => {
      if (isMoving) return;

      isMoving = true;

      currentIndex--;

      const step = getStep();

      track.scrollTo({
        left: currentIndex * step,
        behavior: "smooth"
      });

      setTimeout(() => {
        // Chegou na cópia inicial
        if (currentIndex < originalItems.length) {
          currentIndex = originalItems.length * 2 - 1;

          track.scrollTo({
            left: currentIndex * step,
            behavior: "auto"
          });
        }

        isMoving = false;
      }, 500);
    };

    const startAutoPlay = () => {
      stopAutoPlay();

      autoPlay = setInterval(() => {
        next();
      }, 3000);
    };

    const stopAutoPlay = () => {
      if (autoPlay) {
        clearInterval(autoPlay);
        autoPlay = null;
      }
    };

    nextButton?.addEventListener("click", () => {
      next();
      startAutoPlay();
    });

    prevButton?.addEventListener("click", () => {
      previous();
      startAutoPlay();
    });

    carousel.addEventListener("mouseenter", stopAutoPlay);
    carousel.addEventListener("mouseleave", startAutoPlay);

    carousel.addEventListener("touchstart", stopAutoPlay, {
      passive: true
    });

    carousel.addEventListener("touchend", startAutoPlay, {
      passive: true
    });

    // Posiciona inicialmente no primeiro item original
    requestAnimationFrame(() => {
      const step = getStep();

      track.scrollTo({
        left: currentIndex * step,
        behavior: "auto"
      });

      startAutoPlay();
    });

    // Recalcula posição quando a janela mudar de tamanho
    window.addEventListener("resize", () => {
      const step = getStep();

      track.scrollTo({
        left: currentIndex * step,
        behavior: "auto"
      });
    });
  });
});