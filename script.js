
document.addEventListener('DOMContentLoaded', () => {
  /* =======================================================================
     1. SMART IMAGE EXTENSION RESOLVER (.jpg / .png / .jpeg / .webp)
        Automatically loads your images from images/ folder regardless of file extension.
     ======================================================================= */
const EXTENSIONS = ['jpeg', 'jpg', 'png', 'webp'];

  function resolveImage(imgEl, baseName) {
    let idx = 0;
    imgEl.src = `images/${baseName}.${EXTENSIONS[idx]}`;
    imgEl.onerror = function () {
      idx++;
      if (idx < EXTENSIONS.length) {
        imgEl.src = `images/${baseName}.${EXTENSIONS[idx]}`;
      } else {
        imgEl.onerror = null;
      }
    };
  }

  document.querySelectorAll('img[data-asset]').forEach(img => {
    resolveImage(img, img.dataset.asset);
  });



  /* =======================================================================
     3. HERO MULTI-IMAGE SLIDER WITH LIVE PROGRESS BAR
     ======================================================================= */
  const progressBar = document.getElementById('slideProgress');
  const slideCounter = document.getElementById('slideCurrent');
  const SLIDE_DELAY = 5000;

  function animateProgressBar() {
    progressBar.style.transition = 'none';
    progressBar.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        progressBar.style.transition = `width ${SLIDE_DELAY}ms linear`;
        progressBar.style.width = '100%';
      });
    });
  }

  const heroSwiper = new Swiper('.heroSwiper', {
    effect: 'fade',
    fadeEffect: { crossFade: true },
    speed: 1100,
    loop: true,
    autoplay: {
      delay: SLIDE_DELAY,
      disableOnInteraction: false
    },
    navigation: {
      nextEl: '#heroNext',
      prevEl: '#heroPrev'
    },
    on: {
      init(swiper) {
        slideCounter.textContent = '0' + (swiper.realIndex + 1);
        animateProgressBar();
      },
      slideChangeTransitionStart(swiper) {
        slideCounter.textContent = '0' + (swiper.realIndex + 1);
        animateProgressBar();
      }
    }
  });

  /* =======================================================================
     4. INTERACTIVE SIGNATURE RITUALS PREVIEW SWITCHER
     ======================================================================= */
  const ritualPreviewImg = document.getElementById('ritualPreviewImg');
  const ritualPreviewTitle = document.getElementById('ritualPreviewTitle');

  document.querySelectorAll('.ritual-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      document.querySelectorAll('.ritual-item').forEach(r => r.classList.remove('active'));
      item.classList.add('active');
      ritualPreviewImg.style.opacity = '0.35';
      setTimeout(() => {
        resolveImage(ritualPreviewImg, item.dataset.img);
        ritualPreviewTitle.textContent = item.dataset.label;
        ritualPreviewImg.style.opacity = '1';
      }, 160);
    });
  });

  /* =======================================================================
     5. POPULATE ALL 26 LOOKBOOK IMAGES (luxurysalon1 to luxurysalon26)
     ======================================================================= */
  const masonryGallery = document.getElementById('masonryGallery');
  const categories = ['bridal', 'hair', 'studio'];
  const titles = {
    bridal: 'Bridal Couture',
    hair: 'Hair Architecture',
    studio: 'Studio & Academy'
  };

  

  /* Filter Pills */
  

  /* =======================================================================
     6. FULLSCREEN LIGHTBOX (FOR LOOKBOOK + PRICING RATE CARDS)
     ======================================================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxTitle.textContent = title || '';
    lightbox.classList.add('open');
  }

  document.querySelectorAll('.rate-card').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      const title = card.querySelector('h4')?.textContent || 'Rate Card';
      openLightbox(img.src, title);
    });
  });

  document.getElementById('lightboxClose').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });

  /* =======================================================================
     7. REVIEWS SWIPER, HEADER SCROLL & WHATSAPP BOOKING
     ======================================================================= */
  /* ---------------- PRICING LEFT-RIGHT SLIDER ---------------- */
new Swiper('.pricingSwiper', {
  slidesPerView: 1.15,
  spaceBetween: 24,
  grabCursor: true,
  navigation: {
    nextEl: '#priceNext',
    prevEl: '#pricePrev'
  },
  pagination: {
    el: '.pricingSwiper .swiper-pagination',
    clickable: true
  },
  breakpoints: {
    640: { slidesPerView: 2, spaceBetween: 24 },
    1024: { slidesPerView: 3, spaceBetween: 28 }
  }
});

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });

  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = `Hello Luxury Salon & Makeup Academy,%0AName: ${encodeURIComponent(f.name.value)}%0APhone: ${encodeURIComponent(f.phone.value)}%0AService: ${encodeURIComponent(f.service.value)}%0ADate: ${encodeURIComponent(f.date.value)}`;
    window.open(`https://wa.me/919507178364?text=${msg}`, '_blank');
    f.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
});
