/* =========================================================
   Seeneen · Green Energy — app.js
   Nav · scroll-spy · reveal · bars · counters · modal · WhatsApp
   Dependency-free. ~2KB minified.
   ========================================================= */
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ----- Mobile nav toggle ----- */
  const navLinks = $('#navLinks');
  const menuBtn  = $('#menuBtn');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
    });
    navLinks.addEventListener('click', e => {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----- Scroll progress + scroll-spy ----- */
  const pb = $('#pb');
  const sections = $$('main section[id]');
  const links    = $$('#navLinks a[data-target]');
  const byId     = Object.fromEntries(links.map(a => [a.dataset.target, a]));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      // Progress
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (pb) pb.style.width = Math.min(100, (h.scrollTop / max) * 100) + '%';

      // Active section
      const mid = h.scrollTop + window.innerHeight * 0.35;
      let current = sections[0]?.id;
      for (const s of sections) {
        if (s.offsetTop <= mid) current = s.id;
      }
      links.forEach(a => a.classList.toggle('active', a.dataset.target === current));

      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ----- Reveal on scroll ----- */
  const io = ('IntersectionObserver' in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 })
    : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

  /* ----- Animate bars when visible ----- */
  const barsIO = ('IntersectionObserver' in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            $$('.t', e.target).forEach(t => {
              const w = t.getAttribute('data-w') || '0';
              t.style.width = w + '%';
            });
            barsIO.unobserve(e.target);
          }
        });
      }, { threshold: 0.25 })
    : null;
  $$('.bars').forEach(el => barsIO ? barsIO.observe(el) : $$('.t', el).forEach(t => t.style.width = (t.dataset.w || 0) + '%'));

  /* ----- Counter animation ----- */
  const counterIO = ('IntersectionObserver' in window)
    ? new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const el = e.target;
            const target = parseInt(el.dataset.count || '0', 10);
            const dur = 1400;
            const start = performance.now();
            const step = now => {
              const p = Math.min(1, (now - start) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = Math.round(target * eased).toLocaleString('ar-EG');
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            counterIO.unobserve(el);
          }
        });
      }, { threshold: 0.3 })
    : null;
  $$('[data-count]').forEach(el => counterIO ? counterIO.observe(el) : el.textContent = el.dataset.count);

  /* ----- Smooth anchor offset for fixed nav ----- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

  /* ----- Order Modal ----- */
  const modal = $('#orderModal');
  const open  = $('#openOrder');
  const close = modal?.querySelector('.modal-close');
  const form  = $('#orderForm');

  function openModal() {
    if (!modal) return;
    modal.hidden = false;
    requestAnimationFrame(() => modal.setAttribute('data-open', 'true'));
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#orderName')?.focus(), 280);
  }
  function closeModal() {
    if (!modal) return;
    modal.setAttribute('data-open', 'false');
    setTimeout(() => { modal.hidden = true; }, 250);
    document.body.style.overflow = '';
  }
  open?.addEventListener('click', openModal);
  close?.addEventListener('click', closeModal);
  modal?.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal && !modal.hidden) closeModal(); });

  form?.addEventListener('submit', e => {
    e.preventDefault();
    const name    = $('#orderName').value.trim();
    const company = $('#orderCompany').value.trim();
    const phone   = $('#orderPhone').value.trim();
    const notes   = $('#orderNotes').value.trim();
    const units   = $$('.chip input:checked').map(c => c.value);

    if (!name || !phone) {
      alert('يرجى إدخال الاسم ورقم الجوال');
      return;
    }

    const lines = [
      '*طلب شراكة واستثمار — Seeneen · Green Energy*',
      '',
      `• الاسم: ${name}`,
      company ? `• الجهة / الشركة: ${company}` : null,
      `• الجوال: ${phone}`,
      units.length ? `• مجال الاهتمام: ${units.join('، ')}` : null,
      notes ? `• تفاصيل الشراكة: ${notes}` : null,
    ].filter(Boolean);

    const text = encodeURIComponent(lines.join('\n'));
    window.open(`https://wa.me/966599343529?text=${text}`, '_blank', 'noopener');
    closeModal();
  });
})();
