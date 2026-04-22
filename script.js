/* ============================================================
   CHAM RESTAURANT — Premium JavaScript
   Address: R. das Salinas, Santa Maria 4111, Cape Verde
   Contact: +238 913 9848
   ============================================================ */

'use strict';

/* ============================================================
   1. LOADER
   ============================================================ */
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2400);
});

document.body.style.overflow = 'hidden';

/* ============================================================
   2. NAVBAR — scroll + smart hide/show
   ============================================================ */
const navbar = document.querySelector('.navbar');
let lastScrollY = 0;
let rafPending  = false;

function updateNavbar() {
  if (!navbar) return;
  const sy = window.scrollY;

  navbar.classList.toggle('scrolled', sy > 80);

  if (sy > lastScrollY && sy > 350) {
    navbar.style.transform = 'translateY(-100%)';
  } else {
    navbar.style.transform = 'translateY(0)';
  }

  lastScrollY = sy;
  rafPending  = false;
}

window.addEventListener('scroll', () => {
  if (!rafPending) {
    requestAnimationFrame(updateNavbar);
    rafPending = true;
  }
}, { passive: true });

if (navbar) {
  navbar.style.transition =
    'transform 0.45s ease, background 0.45s ease, height 0.45s ease, border-color 0.45s ease, box-shadow 0.45s ease';
}

/* Active nav link */
document.addEventListener('DOMContentLoaded', () => {
  const links   = document.querySelectorAll('.nav-links a, .mobile-menu a');
  const current = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    if (link.getAttribute('href') === current ||
       (current === '' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });
});

/* ============================================================
   3. MOBILE MENU
   ============================================================ */
const hamburger  = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

function openMenu()  {
  if (!hamburger || !mobileMenu) return;
  hamburger.classList.add('open');
  mobileMenu.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  if (!hamburger || !mobileMenu) return;
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger?.addEventListener('click', () =>
  hamburger.classList.contains('open') ? closeMenu() : openMenu()
);

document.querySelectorAll('.mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ============================================================
   4. HERO PARALLAX + BG ZOOM
   ============================================================ */
function initHeroParallax() {
  const heroBg = document.querySelector('.hero-bg');
  if (!heroBg) return;

  setTimeout(() => heroBg.classList.add('loaded'), 150);

  window.addEventListener('scroll', () => {
    if (window.scrollY > window.innerHeight) return;
    heroBg.style.transform = `scale(1) translateY(${window.scrollY * 0.22}px)`;
  }, { passive: true });
}

initHeroParallax();

/* Also handle inner page hero bg */
document.addEventListener('DOMContentLoaded', () => {
  const pgBg = document.querySelector('.page-hero-bg');
  if (pgBg) setTimeout(() => pgBg.classList.add('loaded'), 120);
});

/* ============================================================
   5. CHAMPAGNE PARTICLE CANVAS — warm floating dust
   ============================================================ */
function initChampParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;

  const COUNT  = window.innerWidth < 768 ? 40 : 80;
  const COLORS = [
    'rgba(212, 168, 75, ',   /* champagne gold */
    'rgba(232, 194, 114, ',  /* light gold */
    'rgba(200,  98, 26, ',   /* amber */
    'rgba(245, 223, 160, ',  /* pale champagne */
    'rgba(160, 120,  40, ',  /* dark gold */
    'rgba(194, 216, 232, ',  /* cool navy highlight */
  ];

  class Particle {
    constructor() { this.init(true); }

    init(random = false) {
      this.x       = Math.random() * W;
      this.y       = random ? Math.random() * H : H + 10;
      this.size    = Math.random() * 1.8 + 0.4;
      this.speedY  = -(Math.random() * 0.55 + 0.15);
      this.speedX  = (Math.random() - 0.5) * 0.22;
      this.opacity = Math.random() * 0.5 + 0.08;
      this.flicker = Math.random() * Math.PI * 2;
      this.flickerSpeed = 0.012 + Math.random() * 0.018;
      this.color   = COLORS[Math.floor(Math.random() * COLORS.length)];
    }

    update() {
      this.x       += this.speedX;
      this.y       += this.speedY;
      this.flicker += this.flickerSpeed;
      this.speedX  += (Math.random() - 0.5) * 0.004;
      this.speedX   = Math.max(-0.28, Math.min(0.28, this.speedX));
      if (this.y < -10) this.init();
    }

    draw() {
      const op = this.opacity * (0.65 + 0.35 * Math.sin(this.flicker));
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.color + op + ')';
      ctx.fill();

      if (this.size > 1.3) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = this.color + (op * 0.12) + ')';
        ctx.fill();
      }
    }
  }

  const particles = Array.from({ length: COUNT }, () => new Particle());

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });
}

initChampParticles();

/* ============================================================
   6. SCROLL REVEAL
   ============================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .stagger');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), 60);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
}

document.addEventListener('DOMContentLoaded', initScrollReveal);

/* ============================================================
   7. COUNTER ANIMATION
   ============================================================ */
function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-target'), 10);
  const suffix   = el.getAttribute('data-suffix') || '';
  const duration = 2400;
  const steps    = duration / 16;
  const inc      = target / steps;
  let   current  = 0;

  const timer = setInterval(() => {
    current += inc;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = Math.floor(current).toLocaleString() + suffix;
  }, 16);
}

function initCounters() {
  const els = document.querySelectorAll('[data-target]');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  els.forEach(el => io.observe(el));
}

document.addEventListener('DOMContentLoaded', initCounters);

/* ============================================================
   8. MENU FILTER
   ============================================================ */
function initMenuFilter() {
  const btns = document.querySelectorAll('.filter-btn');
  const cats = document.querySelectorAll('.menu-category');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');

      cats.forEach(cat => {
        const show = f === 'all' || cat.getAttribute('data-category') === f;
        cat.style.display   = show ? '' : 'none';
        cat.style.animation = show ? 'fadeUp 0.5s ease forwards' : '';
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initMenuFilter);

/* ============================================================
   9. RESERVATION FORM — Formspree ready
   ============================================================ */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const dateInput = form.querySelector('input[type="date"]');
  if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = form.querySelector('.form-submit');
    const orig = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled    = true;
    btn.style.opacity = '0.7';

    const fid = form.getAttribute('data-formspree');

    if (fid && fid !== 'YOUR_FORMSPREE_ID') {
      try {
        const res = await fetch(`https://formspree.io/f/${fid}`, {
          method: 'POST', body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        res.ok ? showResSuccess(form) : showFormError(btn, orig);
      } catch { showFormError(btn, orig); }
    } else {
      setTimeout(() => showResSuccess(form), 1500);
    }
  });
}

function showResSuccess(form) {
  const wrap = form.closest('.reservation-form-wrap') || form.parentElement;
  wrap.innerHTML = `
    <div style="text-align:center; padding:4rem 1.5rem;">
      <div style="font-size:3.5rem; margin-bottom:1rem; color:var(--champ);">✦</div>
      <h3 style="font-family:var(--font-display); font-size:1.9rem; font-weight:900;
                 color:var(--cream); letter-spacing:1px; margin-bottom:0.8rem;">
        Reservation Received
      </h3>
      <p style="font-size:0.88rem; color:var(--text-muted); line-height:1.8; font-weight:300;
                max-width:360px; margin:0 auto 2rem;">
        Thank you for choosing Cham. We will confirm your table
        via phone or email shortly.
      </p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
        <a href="menu.html" class="btn-champ">View Our Menu</a>
        <button onclick="location.reload()" class="btn-outline-champ">Make Another</button>
      </div>
    </div>`;
}

function showFormError(btn, orig) {
  btn.textContent   = 'Try Again';
  btn.disabled      = false;
  btn.style.opacity = '1';
  btn.style.background = '#7a1a0a';
  setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 3500);
}

document.addEventListener('DOMContentLoaded', initReservationForm);

/* ============================================================
   10. CONTACT FORM — Formspree ready
   ============================================================ */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn  = form.querySelector('.form-submit, .contact-submit');
    const orig = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled    = true;
    btn.style.opacity = '0.7';

    const fid = form.getAttribute('data-formspree');

    if (fid && fid !== 'YOUR_FORMSPREE_ID') {
      try {
        const res = await fetch(`https://formspree.io/f/${fid}`, {
          method: 'POST', body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        res.ok ? showContactSuccess(form) : showFormError(btn, orig);
      } catch { showFormError(btn, orig); }
    } else {
      setTimeout(() => showContactSuccess(form), 1500);
    }
  });
}

function showContactSuccess(form) {
  form.innerHTML = `
    <div style="text-align:center; padding:3rem 1rem;">
      <div style="font-size:3rem; color:var(--champ); margin-bottom:1rem;">✉</div>
      <h3 style="font-family:var(--font-display); font-size:1.7rem; font-weight:900;
                 color:var(--cream); letter-spacing:1px; margin-bottom:0.8rem;">
        Message Sent!
      </h3>
      <p style="font-size:0.85rem; color:var(--text-muted); line-height:1.8; font-weight:300;
                max-width:340px; margin:0 auto 2rem;">
        Thank you for reaching out to Cham. A member of our team
        will get back to you within a few hours.
      </p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap;">
        <a href="reservation.html" class="btn-champ">Book a Table</a>
        <button onclick="location.reload()" class="btn-outline-champ">Send Another</button>
      </div>
    </div>`;
}

document.addEventListener('DOMContentLoaded', initContactForm);

/* ============================================================
   11. SMOOTH SCROLL
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = (navbar?.offsetHeight || 90) + 20;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    });
  });
});

/* ============================================================
   12. GALLERY LIGHTBOX
   ============================================================ */
function initLightbox() {
  const items = document.querySelectorAll('.gallery-strip-item, [data-lightbox]');
  if (!items.length) return;

  const lb = document.createElement('div');
  lb.id    = 'lightbox';
  lb.innerHTML = `
    <div class="lb-overlay"></div>
    <div class="lb-content">
      <button class="lb-close">&#x2715;</button>
      <button class="lb-prev">&#x2039;</button>
      <img class="lb-img" src="" alt="" />
      <button class="lb-next">&#x203A;</button>
    </div>`;

  const style = document.createElement('style');
  style.textContent = `
    #lightbox { position:fixed; inset:0; z-index:9998; display:none; align-items:center; justify-content:center; }
    #lightbox.open { display:flex; }
    .lb-overlay { position:absolute; inset:0; background:rgba(6,13,26,0.97); cursor:pointer; }
    .lb-content { position:relative; z-index:1; }
    .lb-img { max-width:90vw; max-height:85vh; object-fit:contain; border-radius:8px; border:1px solid rgba(212,168,75,0.2); }
    .lb-close,.lb-prev,.lb-next {
      position:absolute; background:rgba(212,168,75,0.15);
      border:1px solid rgba(212,168,75,0.3); color:var(--champ);
      border-radius:50%; width:42px; height:42px; cursor:pointer;
      display:flex; align-items:center; justify-content:center; transition:background 0.2s;
    }
    .lb-close:hover,.lb-prev:hover,.lb-next:hover { background:var(--champ); color:var(--navy); }
    .lb-close { top:-20px; right:-20px; font-size:0.9rem; }
    .lb-prev  { top:50%; left:-55px; transform:translateY(-50%); font-size:1.7rem; }
    .lb-next  { top:50%; right:-55px; transform:translateY(-50%); font-size:1.7rem; }
    @media(max-width:600px){ .lb-prev{left:-40px} .lb-next{right:-40px} }
  `;
  document.head.appendChild(style);
  document.body.appendChild(lb);

  const lbImg   = lb.querySelector('.lb-img');
  const lbClose = lb.querySelector('.lb-close');
  const lbPrev  = lb.querySelector('.lb-prev');
  const lbNext  = lb.querySelector('.lb-next');
  const lbOvr   = lb.querySelector('.lb-overlay');
  const imgs    = [];
  let   idx     = 0;

  items.forEach((item, i) => {
    const img = item.querySelector('img');
    if (img) imgs.push(img.src);
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => { idx = i; open(); });
  });

  const open  = () => { lbImg.src = imgs[idx]; lb.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };

  lbClose.addEventListener('click', close);
  lbOvr.addEventListener('click', close);
  lbPrev.addEventListener('click', () => { idx = (idx - 1 + imgs.length) % imgs.length; lbImg.src = imgs[idx]; });
  lbNext.addEventListener('click', () => { idx = (idx + 1) % imgs.length; lbImg.src = imgs[idx]; });

  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')     close();
    if (e.key === 'ArrowLeft')  { idx = (idx - 1 + imgs.length) % imgs.length; lbImg.src = imgs[idx]; }
    if (e.key === 'ArrowRight') { idx = (idx + 1) % imgs.length; lbImg.src = imgs[idx]; }
  });
}

document.addEventListener('DOMContentLoaded', initLightbox);

/* ============================================================
   13. LAZY LOAD IMAGES
   ============================================================ */
function initLazyLoad() {
  const imgs = document.querySelectorAll('img[data-src]');
  if (!imgs.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const img  = entry.target;
      img.src    = img.getAttribute('data-src');
      img.removeAttribute('data-src');
      img.style.opacity = '0';
      img.onload = () => { img.style.transition = 'opacity 0.7s ease'; img.style.opacity = '1'; };
      io.unobserve(img);
    });
  }, { rootMargin: '200px' });

  imgs.forEach(img => io.observe(img));
}

document.addEventListener('DOMContentLoaded', initLazyLoad);

/* ============================================================
   14. GUEST SELECTOR
   ============================================================ */
function initGuestSelector() {
  const minus   = document.getElementById('guest-minus');
  const plus    = document.getElementById('guest-plus');
  const display = document.getElementById('guest-display');
  const input   = document.getElementById('guests');
  if (!minus || !plus || !display || !input) return;

  let count = 2;

  function update(val) {
    count              = Math.max(1, Math.min(8, val));
    display.textContent = count;
    input.value        = count;
    minus.style.opacity = count <= 1 ? '0.35' : '1';
    plus.style.opacity  = count >= 8 ? '0.35' : '1';
  }

  minus.addEventListener('click', () => update(count - 1));
  plus.addEventListener('click',  () => update(count + 1));
  update(2);
}

document.addEventListener('DOMContentLoaded', initGuestSelector);

/* ============================================================
   15. OCCASION SELECTOR
   ============================================================ */
function initOccasionSelector() {
  const btns  = document.querySelectorAll('.occasion-btn, .occ-card');
  const input = document.getElementById('occasion');
  if (!btns.length || !input) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      input.value = btn.getAttribute('data-value');
    });
  });
}

document.addEventListener('DOMContentLoaded', initOccasionSelector);

/* ============================================================
   16. SUBJECT TABS (contact page)
   ============================================================ */
function initSubjectTabs() {
  const tabs    = document.querySelectorAll('.sub-tab');
  const input   = document.getElementById('subject-input');
  const starWrap = document.getElementById('star-wrap');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      if (input) input.value = tab.getAttribute('data-subject');
      if (starWrap) {
        starWrap.style.display =
          tab.getAttribute('data-subject') === 'Feedback' ? 'flex' : 'none';
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initSubjectTabs);

/* ============================================================
   17. STAR RATING (contact page)
   ============================================================ */
function initStarRating() {
  const stars  = document.querySelectorAll('.rating-star');
  const ratingV = document.getElementById('rating-value');
  if (!stars.length) return;

  stars.forEach(s => {
    s.addEventListener('mouseover', () => {
      const v = parseInt(s.getAttribute('data-val'));
      stars.forEach((st, i) => st.classList.toggle('lit', i < v));
    });
    s.addEventListener('click', () => {
      const v = s.getAttribute('data-val');
      if (ratingV) ratingV.value = v;
      stars.forEach((st, i) => st.classList.toggle('lit', i < parseInt(v)));
    });
  });

  document.querySelector('.star-rating-wrap')?.addEventListener('mouseleave', () => {
    const cur = parseInt(ratingV?.value) || 0;
    stars.forEach((st, i) => st.classList.toggle('lit', i < cur));
  });
}

document.addEventListener('DOMContentLoaded', initStarRating);

/* ============================================================
   18. FAQ ACCORDION
   ============================================================ */
function initFaq() {
  const items = document.querySelectorAll('.faq-item');
  if (!items.length) return;

  items.forEach(item => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const open = item.classList.contains('open');
      items.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', initFaq);

/* ============================================================
   19. BACK TO TOP
   ============================================================ */
function initBackToTop() {
  const btn = document.createElement('button');
  btn.id    = 'back-to-top';
  btn.innerHTML = '&#8679;';
  btn.setAttribute('aria-label', 'Back to top');
  btn.style.cssText = `
    position:fixed; bottom:2rem; right:2rem;
    width:46px; height:46px; border-radius:3px;
    background:var(--champ); color:var(--navy);
    border:none; font-size:1.4rem; font-weight:700;
    cursor:pointer; z-index:500;
    opacity:0; visibility:hidden;
    transition:opacity 0.3s, visibility 0.3s, transform 0.3s, background 0.2s;
    display:flex; align-items:center; justify-content:center;
    box-shadow:0 6px 24px rgba(212,168,75,0.35);
    line-height:1;
  `;
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    const show = window.scrollY > 500;
    btn.style.opacity    = show ? '1' : '0';
    btn.style.visibility = show ? 'visible' : 'hidden';
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  btn.addEventListener('mouseenter', () => {
    btn.style.background = 'var(--champ-light)';
    btn.style.transform  = 'translateY(-4px)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.background = 'var(--champ)';
    btn.style.transform  = '';
  });
}

initBackToTop();

/* ============================================================
   20. CURSOR GLOW — warm amber radial
   ============================================================ */
function initCursorGlow() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed; width:380px; height:380px; border-radius:50%;
    background:radial-gradient(circle, rgba(212,168,75,0.055) 0%, rgba(200,98,26,0.025) 40%, transparent 70%);
    pointer-events:none; z-index:0;
    transform:translate(-50%,-50%);
    top:-400px; left:-400px;
    transition:top 0.06s, left 0.06s;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.top  = e.clientY + 'px';
    glow.style.left = e.clientX + 'px';
  });
}

initCursorGlow();

/* ============================================================
   21. CARD TILT — subtle 3D hover
   ============================================================ */
function initCardTilt() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const cards = document.querySelectorAll('.menu-card, .team-card, .testimonial-card, .value-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const rotX   = ((e.clientY - rect.top  - rect.height / 2) / (rect.height / 2)) * -4;
      const rotY   = ((e.clientX - rect.left - rect.width  / 2) / (rect.width  / 2)) *  4;
      card.style.transform  = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.55s ease, border-color 0.42s ease, box-shadow 0.42s ease';
    });
  });
}

document.addEventListener('DOMContentLoaded', initCardTilt);

/* ============================================================
   22. OPEN STATUS — live indicator
   ============================================================ */
function initOpenStatus() {
  const els = document.querySelectorAll('.open-status');
  if (!els.length) return;

  const now  = new Date();
  const day  = now.getDay();
  const time = now.getHours() + now.getMinutes() / 60;

  /* Cham hours: Mon–Sun 12:00–23:00 (open every day) */
  const isOpen = time >= 12 && time < 23;

  els.forEach(el => {
    el.textContent = isOpen ? '● Open Now' : '○ Closed';
    el.style.color = isOpen ? '#6dbe8d' : 'var(--text-muted)';
  });
}

document.addEventListener('DOMContentLoaded', initOpenStatus);

/* ============================================================
   23. TODAY HOURS HIGHLIGHT
   ============================================================ */
function initTodayHighlight() {
  const dayMap = { 0:'sun',1:'mon',2:'tue',3:'wed',4:'thu',5:'fri',6:'sat' };
  const key    = dayMap[new Date().getDay()];
  const row    = document.getElementById('h-' + key);
  if (!row) return;
  row.classList.add('today-row');
  const dayEl = row.querySelector('.day');
  if (dayEl) dayEl.innerHTML += '<span class="today-tag">Today</span>';
}

document.addEventListener('DOMContentLoaded', initTodayHighlight);

/* ============================================================
   24. RESERVATION STEP TRACKER
   ============================================================ */
function initStepTracker() {
  const form = document.getElementById('reservation-form');
  if (!form) return;

  const dots = [
    document.getElementById('dot-1'),
    document.getElementById('dot-2'),
    document.getElementById('dot-3'),
    document.getElementById('dot-4'),
  ].filter(Boolean);

  if (!dots.length) return;

  function updateDots() {
    const name  = form.querySelector('#first-name')?.value.trim();
    const email = form.querySelector('#email')?.value.trim();
    const date  = form.querySelector('#date')?.value;
    const time  = form.querySelector('#time')?.value;

    const d1 = !!(name && email);
    const d2 = !!(d1 && date && time);

    dots[0].className = 'progress-dot active';
    dots[1].className = 'progress-dot ' + (d1 ? 'done' : '');
    dots[2].className = 'progress-dot ' + (d2 ? 'done' : d1 ? 'active' : '');
    dots[3].className = 'progress-dot ' + (d2 ? 'active' : '');
  }

  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input',  updateDots);
    el.addEventListener('change', updateDots);
  });

  updateDots();
}

document.addEventListener('DOMContentLoaded', initStepTracker);

/* ============================================================
   25. INIT ALL + CONSOLE SIGNATURE
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
  initCounters();
  initMenuFilter();
  initReservationForm();
  initContactForm();
  initLightbox();
  initLazyLoad();
  initGuestSelector();
  initOccasionSelector();
  initSubjectTabs();
  initStarRating();
  initFaq();
  initCardTilt();
  initOpenStatus();
  initTodayHighlight();
  initStepTracker();

  console.log(
    '%c✦ Cham Restaurant · R. das Salinas, Santa Maria, Cape Verde',
    'color:#d4a84b; font-size:13px; font-weight:bold; font-family:Georgia, serif;'
  );
});
