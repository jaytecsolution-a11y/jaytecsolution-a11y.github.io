/* JayTech Solutions · site interactions */
(() => {
  // ====== Contact settings (change these in one place) ======
  const CONTACT_EMAIL = 'jaytecsolution@gmail.com';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.documentElement.classList.remove('no-js');
  $('#year').textContent = new Date().getFullYear();

  /* ---------- Header: background on scroll ---------- */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const nav = $('#nav');
  const toggle = $('#navToggle');
  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    $('use', toggle).setAttribute('href', open ? '#i-close' : '#i-menu');
  };
  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  $$('a', nav).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Active nav link while scrolling ---------- */
  const links = $$('.nav a[href^="#"]:not(.btn)');
  const sections = links.map((a) => $(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Reveal on scroll (with stagger inside grids) ---------- */
  const revealEls = $$('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const siblings = $$(':scope > .reveal', el.parentElement);
        const i = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = `${Math.min(i, 6) * 80}ms`;
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- Card spotlight follows the mouse ---------- */
  $$('.card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  /* ---------- Hero 3D tilt ---------- */
  const tilt = $('[data-tilt]');
  if (tilt && !reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    const hero = $('.hero');
    hero.addEventListener('pointermove', (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      tilt.style.transform = `perspective(1400px) rotateY(${x * 6}deg) rotateX(${-y * 5}deg)`;
    });
    hero.addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }

  /* ---------- POS tabs ---------- */
  const tabs = $$('.tab');
  const selectTab = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => selectTab(t));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      selectTab(next, true);
    });
  });
  $$('[data-open-tab]').forEach((a) =>
    a.addEventListener('click', () => selectTab($('#tab-' + a.dataset.openTab)))
  );

  /* ---------- Screenshot galleries ---------- */
  $$('[data-gallery]').forEach((g) => {
    const main = $('[data-main]', g);
    const caption = $('[data-caption]', g);
    $$('.thumb', g).forEach((th) => {
      th.addEventListener('click', () => {
        if (th.classList.contains('active')) return;
        $$('.thumb', g).forEach((x) => x.classList.toggle('active', x === th));
        main.classList.add('swap');
        setTimeout(() => {
          main.src = th.dataset.src;
          main.alt = th.dataset.label;
          caption.textContent = th.dataset.label;
          main.onload = () => main.classList.remove('swap');
          if (main.complete) main.classList.remove('swap');
        }, reduceMotion ? 0 : 180);
      });
    });
  });

  /* ---------- Lightbox ---------- */
  const lb = $('#lightbox');
  const lbImg = $('img', lb);
  let lastFocus = null;
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ''; lastFocus?.focus(); };
  $$('.gallery-zoom').forEach((btn) =>
    btn.addEventListener('click', () => {
      const img = $('img', btn);
      lbImg.src = img.src; lbImg.alt = img.alt;
      lastFocus = btn;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      $('.lightbox-close', lb).focus();
    })
  );
  lb.addEventListener('click', (e) => { if (e.target !== lbImg) closeLb(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ---------- "Request demo" buttons pre-select the interest ---------- */
  const interest = $('#interest');
  $$('[data-interest]').forEach((a) =>
    a.addEventListener('click', () => { interest.value = a.dataset.interest; })
  );

  /* ---------- Contact form → opens the visitor's email app ---------- */
  const form = $('#contactForm');
  const note = $('#formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    let ok = true;
    ['name', 'contact'].forEach((n) => {
      const field = form.elements[n].closest('.field');
      const bad = !data[n].trim();
      field.classList.toggle('invalid', bad);
      if (bad) ok = false;
    });
    if (!ok) {
      note.textContent = 'Please add your name and a way to contact you.';
      note.className = 'form-note err';
      return;
    }
    const subject = `Website enquiry: ${data.interest}${data.business ? ' · ' + data.business : ''}`;
    const body = [
      `Name: ${data.name}`,
      `Business: ${data.business || '-'}`,
      `Contact: ${data.contact}`,
      `Interested in: ${data.interest}`,
      '',
      data.message || '',
    ].join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = 'Your email app should open now. Just press send! You can also message us on Facebook.';
    note.className = 'form-note ok';
  });
  $$('input', form).forEach((inp) =>
    inp.addEventListener('input', () => inp.closest('.field').classList.remove('invalid'))
  );
})();
