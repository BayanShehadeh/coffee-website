const menuOpenBottun = document.querySelector('#menu-open-bottun');
const menuCloseBottun = document.querySelector('#menu-close-bottun');
menuOpenBottun.addEventListener("click" ,()=>{
    // Toggle mobile menu visibility
 document.body.classList.toggle("show-mobile-menu");
});

// Close menu when the close button is clicked 
menuCloseBottun.addEventListener("click" ,()=> menuOpenBottun.click());

// Initialize Swiper

const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor:true,
  spaceBetween:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true ,
    dynamicBullets: true ,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

// Responsive breakpoint
  breakpoints:{
    0:{
        slidesPerView:1
    },

    268:{
        slidesPerView:2
    },

    1024:{
        slidesPerView:3
    }
  }
});

