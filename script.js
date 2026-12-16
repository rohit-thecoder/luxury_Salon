
document.addEventListener('DOMContentLoaded', () => {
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

  if (window.Swiper) new Swiper('.heroSwiper', {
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
        ritualPreviewImg.src = `images/previews/${item.dataset.img}.webp`;
        ritualPreviewTitle.textContent = item.dataset.label;
        ritualPreviewImg.style.opacity = '1';
      }, 160);
    });
  });

  const tiles = [...document.querySelectorAll('.gallery-tile')];
  const filters = document.querySelectorAll('[data-filter]');
  const more = document.getElementById('galleryMore');
  const count = document.getElementById('galleryCount');
  const batchSize = 10;
  let collection = tiles;
  let limit = batchSize;

  function renderGallery() {
    const visible = collection.slice(0, limit);
    tiles.forEach(tile => {
      tile.hidden = !visible.includes(tile);
      tile.classList.toggle('featured', tile === visible[0] && collection === tiles);
    });
    count.textContent = `${visible.length} of ${collection.length} photos`;
    more.hidden = visible.length === collection.length;
  }

  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(filter => filter.setAttribute('aria-pressed', filter === button));
    const category = button.dataset.filter;
    collection = category === 'all' ? tiles : tiles.filter(tile => tile.dataset.category === category);
    limit = batchSize;
    renderGallery();
  }));
  more.addEventListener('click', () => {
    const next = collection[limit];
    limit += batchSize;
    renderGallery();
    next?.focus({ preventScroll: true });
  });
  renderGallery();

  const viewer = document.getElementById('lightbox');
  const photo = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxTitle');
  const prev = document.getElementById('photoPrev');
  const next = document.getElementById('photoNext');
  let current = -1;

  function preview(img, full, title) {
    prev.hidden = next.hidden = current === -1;
    photo.src = img.src;
    photo.alt = img.alt;
    caption.textContent = title;
    if (!viewer.open) viewer.showModal();
    // Keep the preview visible until the selected original is ready.
    const original = new Image();
    original.onload = () => {
      if (viewer.open && photo.src === img.src) photo.src = original.src;
    };
    original.src = full;
  }

  function showPhoto(index) {
    current = (index + collection.length) % collection.length;
    const tile = collection[current];
    const img = tile.querySelector('img');
    preview(img, tile.href, `${current + 1} / ${collection.length} · ${img.alt}`);
  }

  tiles.forEach(tile => tile.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    showPhoto(collection.indexOf(tile));
  }));
  prev.onclick = () => showPhoto(current - 1);
  next.onclick = () => showPhoto(current + 1);
  viewer.addEventListener('keydown', event => {
    if (current < 0) return;
    if (event.key === 'ArrowLeft') showPhoto(current - 1);
    if (event.key === 'ArrowRight') showPhoto(current + 1);
  });
  document.getElementById('lightboxClose').onclick = () => viewer.close();
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });

  // The full menu and card preview share a single set of prices.
  const priceDialog = document.getElementById('priceDialog');
  const priceDetails = document.getElementById('priceDetails');
  const cards = [...document.querySelectorAll('.rate-card')];
  const jump = document.getElementById('priceJump');

  function openPrice(card) {
    const content = card.firstElementChild.cloneNode(true);
    content.querySelector('h3').id = 'priceHeading';
    priceDetails.replaceChildren(content);
    document.getElementById('originalMenu').href = card.dataset.original;
    priceDialog.showModal();
    priceDetails.scrollTop = 0;
  }
  cards.forEach(card => card.addEventListener('click', () => openPrice(card)));
  priceDialog.querySelector('.price-close').onclick = () => priceDialog.close();
  priceDialog.querySelector('.btn-gold').onclick = () => priceDialog.close();
  priceDialog.addEventListener('click', event => {
    if (event.target === priceDialog) priceDialog.close();
  });
  const pricing = window.Swiper && new Swiper('.pricingSwiper', {
    slidesPerView: 1,
    spaceBetween: 22,
    grabCursor: true,
    navigation: { nextEl: '#priceNext', prevEl: '#pricePrev' },
    pagination: { el: '.pricingSwiper .swiper-pagination', clickable: true },
    breakpoints: { 700: { slidesPerView: 2 }, 1080: { slidesPerView: 3 } }
  });
  jump.addEventListener('change', () => {
    const index = Number(jump.value);
    pricing?.slideTo?.(index);
    if (index) openPrice(cards[index]);
    jump.value = '';
  });

  const header = document.getElementById('header');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  const links = [...navLinks.querySelectorAll('a')];
  const sections = [...document.querySelectorAll('section[id]')];
  let activeId;
  function updateNavigation() {
    header.classList.toggle('scrolled', window.scrollY > 50);
    const line = header.offsetHeight + window.innerHeight * 0.2;
    const id = sections.findLast(section => section.getBoundingClientRect().top <= line)?.id;
    if (id === activeId) return;
    activeId = id;
    links.forEach(link => {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', updateNavigation, { passive: true });
  window.addEventListener('resize', updateNavigation);
  window.addEventListener('load', updateNavigation);
  updateNavigation();

  function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', open);
  }
  menuToggle.onclick = () => setMenu(!navLinks.classList.contains('open'));
  links.forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') setMenu(false);
  });

  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.target;
    const msg = `Hello Luxury Salon & Makeup Academy,%0AName: ${encodeURIComponent(f.name.value)}%0APhone: ${encodeURIComponent(f.phone.value)}%0AService: ${encodeURIComponent(f.service.value)}%0ADate: ${encodeURIComponent(f.date.value)}`;
    window.open(`https://wa.me/919507178364?text=${msg}`, '_blank');
    f.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
});
