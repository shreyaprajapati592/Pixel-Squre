// Our Service
$(".heading-h4").click(function () {
  let i = $(this).index(".heading-h4");
  let isActive = $(this).hasClass("active");
  $(".heading-h4, .our-service-containt-right").removeClass("active");
  if (!isActive) {
    $(this).addClass("active");
    $(".our-service-containt-right").eq(i).addClass("active");
  }
});

// testimonial
const progressBar = document.querySelector(".swiper-progress-bar");

const swiper = new Swiper(".testimonial-slider", {
  slidesPerView: 3,
  spaceBetween: 30,
  navigation: {
    nextEl: ".arrow-next",
    prevEl: ".arrow-prev",
  },
  on: {
    slideChange: updateProgress,
    resize: updateProgress,
  },
  breakpoints: {
    1440: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 2.5,
      spaceBetween: 25,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    480: {
      slidesPerView: 1.5,
      spaceBetween: 15,
    },
    0: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
  },
});

function updateProgress() {
  const totalSlides = swiper.slides.length - (swiper.params.slidesPerView - 1);
  if (totalSlides > 0) {
    const progress = ((swiper.realIndex + 1) / totalSlides) * 100;
    progressBar.style.width = progress + "%";
  }
}

updateProgress();

// faq-containt
$(function () {
  $(".faq-containt h5").on("click", function () {
    const $parent = $(this).closest(".faq-containt");

    if ($parent.hasClass("active")) {
      $parent.removeClass("active").find("p").slideUp();
    } else {
      $(".faq-containt").removeClass("active").find("p").slideUp();
      $parent.addClass("active").find("p").slideDown();
    }
  });
});

//  Our Customer
const customers = new Swiper(".customer-swiper", {
  slidesPerView: 6,
  spaceBetween: 10,
  speed: 400,
  centeredSlides: true,
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    1440: {
      slidesPerView: 6,
    },
    1024: {
      slidesPerView: 4,
    },
    768: {
      slidesPerView: 3,
    },
    480: {
      slidesPerView: 2.5,
    },
    0: {
      slidesPerView: 2,
    },
  },
});

const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".navbar-menu");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");

  if (navMenu.classList.contains("active")) {
    document.body.classList.add("no-scroll");
  } else {
    document.body.classList.remove("no-scroll");
  }
});
