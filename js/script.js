document.addEventListener("DOMContentLoaded", () => {
  //  비주얼 슬라이더
  const teamSlider = new Swiper(".team-slider", {
    // Optional parameters
    // direction: "vertical",
    loop: true,
    slidesPerView: 1,
    // If we need pagination
    pagination: {
      el: ".swiper-pagination",
    },

    breakpoints: {
      // when window width is >= 480px
      480: {
        slidesPerView: 1.5,
        spaceBetween: 24,
      },
      // when window width is >= 640px
      640: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },

    // Navigation arrows
    // navigation: {
    //   nextEl: ".swiper-button-next",
    //   prevEl: ".swiper-button-prev",
    // },

    // And if we need scrollbar
    // scrollbar: {
    //   el: ".swiper-scrollbar",
    // },
  });
});
