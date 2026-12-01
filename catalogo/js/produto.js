document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     ELEMENTOS
  ========================================= */

  const mainImage =
    document.getElementById("mainProductImage");

  const thumbnails =
    document.querySelectorAll(".thumb");

  const sizeButtons =
    document.querySelectorAll(".options button");

  const zoomContainer =
    document.querySelector(".product-image-zoom");


  /* =========================================
     GALERIA
  ========================================= */

  thumbnails.forEach((thumbnail) => {

    thumbnail.addEventListener("click", () => {

      const image =
        thumbnail.dataset.image;


      if (!image || !mainImage) {
        return;
      }


      /*
       * Troca a imagem principal
       */

      mainImage.src = image;


      /*
       * Remove seleção das outras imagens
       */

      thumbnails.forEach((item) => {

        item.classList.remove("active");

      });


      /*
       * Marca a imagem selecionada
       */

      thumbnail.classList.add("active");


      /*
       * Volta o zoom para o centro
       */

      mainImage.style.transformOrigin =
        "center center";

    });

  });


  /* =========================================
     SELEÇÃO DE TAMANHO
  ========================================= */

  sizeButtons.forEach((button) => {

    button.addEventListener("click", () => {


      /*
       * Remove seleção anterior
       */

      sizeButtons.forEach((item) => {

        item.classList.remove("selected");

      });


      /*
       * Seleciona o tamanho atual
       */

      button.classList.add("selected");

    });

  });


  /* =========================================
     ZOOM
  ========================================= */

  if (zoomContainer && mainImage) {


    /*
     * Movimento do mouse sobre a imagem
     */

    zoomContainer.addEventListener(
      "mousemove",
      (event) => {

        const rect =
          zoomContainer.getBoundingClientRect();


        /*
         * Calcula posição horizontal
         */

        const x =
          ((event.clientX - rect.left) /
            rect.width) * 100;


        /*
         * Calcula posição vertical
         */

        const y =
          ((event.clientY - rect.top) /
            rect.height) * 100;


        /*
         * Define o ponto de origem
         * do zoom
         */

        mainImage.style.transformOrigin =
          `${x}% ${y}%`;

      }
    );


    /*
     * Quando o mouse sai da imagem
     */

    zoomContainer.addEventListener(
      "mouseleave",
      () => {

        mainImage.style.transformOrigin =
          "center center";

      }
    );

  }

});