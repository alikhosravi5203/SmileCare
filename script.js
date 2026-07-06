/* ===================================================================
   SmileCare Dental Clinic — Main Script
   ماژولار، بدون وابستگی خارجی (Vanilla JS)
=================================================================== */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initHeader();
  initMobileNav();
  initScrollProgress();
  initRevealOnScroll();
  initCounters();
  initRipple();
  initTestimonialSlider();
  initGalleryLightbox();
  initBookingForm();
  initBackToTop();
  initSmoothAnchors();
});

/* ---------------------------------------------------------------
   1. Loading Screen
--------------------------------------------------------------- */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  const hide = () => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  };

  // حداقل زمان نمایش برای تجربه بصری بهتر، حداکثر زمان انتظار برای جلوگیری از گیر کردن
  const minDelay = new Promise((res) => setTimeout(res, 600));
  const pageLoad = new Promise((res) => {
    if (document.readyState === 'complete') res();
    else window.addEventListener('load', res, { once: true });
  });

  Promise.all([minDelay, pageLoad]).then(hide);
  // ایمنی: حداکثر ۴ ثانیه صبر می‌کنیم
  setTimeout(hide, 4000);
}

/* ---------------------------------------------------------------
   2. Header: Sticky + Scrolled State + Active Link
--------------------------------------------------------------- */
function initHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 30);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // فعال‌سازی لینک منو بر اساس بخش قابل‌مشاهده
  const sections = document.querySelectorAll('main section[id], section[id]');
  const navLinks = document.querySelectorAll('.nav-list a');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
  );
  sections.forEach((sec) => observer.observe(sec));
}

/* ---------------------------------------------------------------
   3. Mobile Navigation Toggle
--------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');
  if (!toggle || !navList) return;

  const closeMenu = () => {
    navList.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* ---------------------------------------------------------------
   4. Scroll Progress Bar
--------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

/* ---------------------------------------------------------------
   5. Reveal-on-Scroll (Fade/Up Animation)
--------------------------------------------------------------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------------
   6. Animated Counters (شمارش آماری هنگام ورود به دید)
--------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const toPersianDigits = (num) => {
    const fa = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(num).replace(/\d/g, (d) => fa[d]);
  };

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    const duration = 1600;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.floor(eased * target);
      el.textContent = toPersianDigits(value.toLocaleString('en-US'));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = toPersianDigits(target.toLocaleString('en-US'));
      }
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* ---------------------------------------------------------------
   7. Ripple Effect on Buttons
--------------------------------------------------------------- */
function initRipple() {
  const buttons = document.querySelectorAll('[data-ripple]');
  buttons.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.style.position = this.style.position || 'relative';
      this.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* ---------------------------------------------------------------
   8. Testimonial Slider (بدون کتابخانه خارجی)
--------------------------------------------------------------- */
function initTestimonialSlider() {
  const track = document.getElementById('testiTrack');
  const dotsWrap = document.getElementById('testiDots');
  const nextBtn = document.getElementById('testiNext');
  const prevBtn = document.getElementById('testiPrev');
  if (!track || !dotsWrap) return;

  const cards = Array.from(track.children);
  let perView = getPerView();
  let index = 0;
  let autoplayId = null;

  function getPerView() {
    const w = window.innerWidth;
    if (w <= 660) return 1;
    if (w <= 980) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, cards.length - perView);
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    const dotCount = getMaxIndex() + 1;
    for (let i = 0; i < dotCount; i++) {
      const dot = document.createElement('button');
      dot.className = 'testi-dot' + (i === index ? ' active' : '');
      dot.setAttribute('aria-label', `اسلاید ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  function update() {
    const cardWidth = cards[0].getBoundingClientRect().width;
    const gap = 24;
    const offset = index * (cardWidth + gap);
    // در RTL، چیدمان از راست شروع می‌شود اما translateX استاندارد برای محتوای flex با dir وراثتی به‌خوبی کار می‌کند
    track.style.transform = `translateX(${offset}px)`;
    Array.from(dotsWrap.children).forEach((dot, i) => dot.classList.toggle('active', i === index));
  }

  function goTo(i) {
    const max = getMaxIndex();
    index = Math.min(Math.max(i, 0), max);
    update();
  }

  function next() {
    const max = getMaxIndex();
    index = index >= max ? 0 : index + 1;
    update();
  }

  function prev() {
    const max = getMaxIndex();
    index = index <= 0 ? max : index - 1;
    update();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayId = setInterval(next, 5500);
  }
  function stopAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
  }

  nextBtn?.addEventListener('click', () => { next(); startAutoplay(); });
  prevBtn?.addEventListener('click', () => { prev(); startAutoplay(); });

  track.addEventListener('mouseenter', stopAutoplay);
  track.addEventListener('mouseleave', startAutoplay);

  // پشتیبانی از کشیدن با لمس (Swipe) برای موبایل
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; stopAutoplay(); }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 40) {
      // در RTL، کشیدن به راست یعنی برو به آیتم بعدی منطقی
      diff > 0 ? prev() : next();
    }
    startAutoplay();
  }, { passive: true });

  window.addEventListener('resize', () => {
    const newPerView = getPerView();
    if (newPerView !== perView) {
      perView = newPerView;
      buildDots();
    }
    goTo(Math.min(index, getMaxIndex()));
  });

  buildDots();
  update();
  startAutoplay();
}

/* ---------------------------------------------------------------
   9. Gallery Lightbox
--------------------------------------------------------------- */
function initGalleryLightbox() {
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const frame = document.getElementById('lightboxFrame');
  const caption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const nextBtn = document.getElementById('lightboxNext');
  const prevBtn = document.getElementById('lightboxPrev');
  if (!items.length || !lightbox) return;

  let currentIndex = 0;

  function openAt(i) {
    currentIndex = (i + items.length) % items.length;
    const item = items[currentIndex];
    const svg = item.querySelector('svg');
    frame.innerHTML = svg ? svg.outerHTML : '';
    caption.textContent = item.getAttribute('data-caption') || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => openAt(i));
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openAt(i);
      }
    });
  });

  closeBtn?.addEventListener('click', close);
  nextBtn?.addEventListener('click', () => openAt(currentIndex + 1));
  prevBtn?.addEventListener('click', () => openAt(currentIndex - 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') openAt(currentIndex + 1);
    if (e.key === 'ArrowRight') openAt(currentIndex - 1);
  });
}

/* ---------------------------------------------------------------
   10. Booking Form Validation + Submit Feedback
--------------------------------------------------------------- */
function initBookingForm() {
  const form = document.getElementById('bookingForm');
  if (!form) return;

  const successBox = document.getElementById('formSuccess');

  // جلوگیری از انتخاب تاریخ گذشته
  if (form.date) {
    const today = new Date().toISOString().split('T')[0];
    form.date.setAttribute('min', today);
  }

  const fields = {
    fullName: { el: form.fullName, errEl: document.getElementById('err-fullName'), validate: (v) => v.trim().length >= 3, msg: 'نام باید حداقل ۳ حرف باشد.' },
    phone: { el: form.phone, errEl: document.getElementById('err-phone'), validate: (v) => /^[0-9۰-۹+\s-]{9,14}$/.test(v.trim()), msg: 'شماره تماس معتبر وارد کنید.' },
    service: { el: form.service, errEl: document.getElementById('err-service'), validate: (v) => v !== '', msg: 'لطفاً نوع خدمت را انتخاب کنید.' },
    date: { el: form.date, errEl: document.getElementById('err-date'), validate: (v) => v !== '', msg: 'لطفاً تاریخ را انتخاب کنید.' },
    time: { el: form.time, errEl: document.getElementById('err-time'), validate: (v) => v !== '', msg: 'لطفاً ساعت را انتخاب کنید.' },
  };

  function validateField(key) {
    const field = fields[key];
    if (!field) return true;
    const isValid = field.validate(field.el.value || '');
    field.errEl.textContent = isValid ? '' : field.msg;
    field.el.style.borderColor = isValid ? '' : '#DC2626';
    return isValid;
  }

  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    field.el?.addEventListener('blur', () => validateField(key));
    field.el?.addEventListener('input', () => {
      if (field.errEl.textContent) validateField(key);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const keys = Object.keys(fields);
    const results = keys.map(validateField);
    const allValid = results.every(Boolean);

    if (!allValid) {
      const firstInvalidKey = keys[results.indexOf(false)];
      fields[firstInvalidKey]?.el?.focus();
      successBox.classList.remove('show');
      return;
    }

    // در نبود بک‌اند واقعی، اطلاعات را شبیه‌سازی می‌کنیم و پیام موفقیت نشان می‌دهیم
    successBox.classList.add('show');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });

    setTimeout(() => {
      form.reset();
      successBox.classList.remove('show');
    }, 4500);
  });
}

/* ---------------------------------------------------------------
   11. Back To Top Button
--------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('show', window.scrollY > 500);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------------
   12. Smooth Scroll for Anchor Links (با احتساب ارتفاع هدر)
--------------------------------------------------------------- */
function initSmoothAnchors() {
  const header = document.getElementById('siteHeader');
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const headerHeight = header ? header.getBoundingClientRect().height : 0;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}
