/* SutraScan Heritage Motion & Interaction Controller
 * Zero external libraries. Fully progressive-enhanced behind html.js-motion
 * and respects prefers-reduced-motion: reduce strictly.
 */
(() => {
  const prefersReduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;

  // 1. Progressive-enhancement motion gate
  if (!prefersReduced && hasIO) {
    document.documentElement.classList.add('js-motion');
  }

  // 2. Accessible mobile navigation drawer + staggered link indices
  const toggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const closeBtn = document.querySelector('[data-menu-close]');
  const backdrop = document.querySelector('[data-menu-backdrop]');

  if (toggle && drawer) {
    let lastFocus = null;
    drawer.querySelectorAll('.mobile-drawer-links a').forEach((link, idx) => {
      link.style.setProperty('--i', String(idx));
    });

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute(
        'aria-label',
        open ? 'Close navigation menu' : 'Open navigation menu'
      );
      document.body.style.overflow = open ? 'hidden' : '';

      if (open) {
        lastFocus = document.activeElement;
        if (closeBtn) closeBtn.focus();
      } else if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
        lastFocus = null;
      }
    }

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      setOpen(!isOpen);
    });

    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));
    if (backdrop) backdrop.addEventListener('click', () => setOpen(false));

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
      }
    });
  }

  // 3. Sticky header .is-scrolled state & 2px burnished-gold scroll progress hairline
  const header = document.querySelector('.site-header');
  let progressBar = null;
  if (header && !prefersReduced) {
    progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.setAttribute('aria-hidden', 'true');
    header.appendChild(progressBar);
  }

  let scrollTicking = false;
  const revealNodes = [...document.querySelectorAll('[data-reveal]')];

  function revealElement(el) {
    el.classList.add('is-visible');
  }

  function revealAllRemaining() {
    revealNodes.forEach((el) => {
      if (!el.classList.contains('is-visible')) revealElement(el);
    });
  }

  function updateScrollUI() {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) {
      header.classList.toggle('is-scrolled', y > 16);
    }
    if (progressBar) {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    // Reveal elements already scrolled into or past the viewport on fast jumps
    if (document.documentElement.classList.contains('js-motion')) {
      const vh = window.innerHeight;
      if (y + vh >= document.documentElement.scrollHeight - 80) {
        revealAllRemaining();
      } else {
        revealNodes.forEach((el) => {
          if (!el.classList.contains('is-visible')) {
            const rect = el.getBoundingClientRect();
            if (rect.top < vh + 48) revealElement(el);
          }
        });
      }
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );

  // 4. Staggered reveals + IntersectionObserver + 2.5s safety sweep
  function applyStaggerDelays() {
    document.querySelectorAll('[data-stagger]').forEach((container) => {
      const children = [...container.children];
      children.forEach((child, idx) => {
        if (!child.hasAttribute('data-reveal')) {
          child.setAttribute(
            'data-reveal',
            container.getAttribute('data-stagger') === 'fast' ? 'fast' : ''
          );
          if (!revealNodes.includes(child)) revealNodes.push(child);
        }
        if (!child.hasAttribute('data-delay')) {
          const step = container.getAttribute('data-stagger') === 'fast' ? 45 : 70;
          child.style.setProperty('--reveal-delay', `${idx * step}ms`);
        }
      });
    });

    revealNodes.forEach((el) => {
      const explicitDelay = el.getAttribute('data-delay');
      if (explicitDelay !== null) {
        el.style.setProperty('--reveal-delay', `${explicitDelay}ms`);
      }
    });
  }

  applyStaggerDelays();
  updateScrollUI();

  if (!prefersReduced && hasIO) {
    const revealIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            revealIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px 48px 0px' }
    );

    revealNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 24 && rect.bottom > -24) {
        // Trigger hero/above-fold choreography on next paint
        requestAnimationFrame(() => revealElement(el));
      } else {
        revealIO.observe(el);
      }
    });

    // 2.5s safety sweep so no element can remain hidden near page bottom
    window.setTimeout(() => {
      revealNodes.forEach((el) => {
        if (el.classList.contains('is-visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 160) {
          revealElement(el);
          revealIO.unobserve(el);
        }
      });
    }, 2500);
  } else {
    revealAllRemaining();
  }

  // 5. Animated corpus metric counters (exact integer, preserves comma formatting)
  const countNodes = [...document.querySelectorAll('[data-count]')];
  if (countNodes.length && !prefersReduced && hasIO) {
    countNodes.forEach((el) => {
      el.dataset.originalText = (el.textContent || '').trim();
    });

    function animateCount(el) {
      if (el.dataset.counted === '1') return;
      el.dataset.counted = '1';
      const target = Number(el.getAttribute('data-count'));
      const original = el.dataset.originalText || String(target);
      if (!Number.isFinite(target) || target <= 0) {
        el.textContent = original;
        return;
      }
      const duration = 900;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(target * eased);
        el.textContent = current.toLocaleString('en-US');
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = original;
        }
      }

      requestAnimationFrame(tick);
    }

    const countIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    countNodes.forEach((el) => countIO.observe(el));
  }

  // 6. Desktop-only damped 3D micro-tilt on hero showcase (max ±2.5deg)
  const canTilt =
    !prefersReduced &&
    window.matchMedia &&
    window.matchMedia('(pointer: fine)').matches;

  if (canTilt) {
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      let rafId = null;
      let targetRX = 0;
      let targetRY = 0;

      el.addEventListener('pointermove', (e) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        targetRY = Math.max(-2.5, Math.min(2.5, (px - 0.5) * 5));
        targetRX = Math.max(-2.5, Math.min(2.5, (0.5 - py) * 5));
        if (!rafId) {
          rafId = requestAnimationFrame(() => {
            rafId = null;
            el.classList.add('is-tilting');
            el.style.transform = `rotateX(${targetRX.toFixed(2)}deg) rotateY(${targetRY.toFixed(2)}deg)`;
          });
        }
      });

      el.addEventListener('pointerleave', () => {
        el.classList.remove('is-tilting');
        el.style.transform = '';
      });
    });
  }

  // 7. Smooth native <details> FAQ accordions via Web Animations API
  const canAnimate =
    !prefersReduced && typeof Element.prototype.animate === 'function';

  document.querySelectorAll('details.faq-item').forEach((details) => {
    const summary = details.querySelector('summary');
    if (!summary || !canAnimate) return;

    let anim = null;
    let isClosing = false;
    let isExpanding = false;

    summary.addEventListener('click', (e) => {
      e.preventDefault();
      details.style.overflow = 'hidden';

      if (isClosing || !details.open) {
        // Open
        details.style.height = `${details.offsetHeight}px`;
        details.open = true;
        window.requestAnimationFrame(() => {
          isExpanding = true;
          const startHeight = `${details.offsetHeight}px`;
          const answer = details.querySelector('.faq-answer');
          const endHeight = `${summary.offsetHeight + (answer ? answer.offsetHeight : 0)}px`;
          if (anim) anim.cancel();
          anim = details.animate(
            { height: [startHeight, endHeight] },
            { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
          );
          anim.onfinish = () => {
            anim = null;
            isExpanding = false;
            details.style.height = '';
            details.style.overflow = '';
          };
          anim.oncancel = () => {
            isExpanding = false;
          };
        });
      } else if (isExpanding || details.open) {
        // Close
        isClosing = true;
        const startHeight = `${details.offsetHeight}px`;
        const endHeight = `${summary.offsetHeight}px`;
        if (anim) anim.cancel();
        anim = details.animate(
          { height: [startHeight, endHeight] },
          { duration: 220, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
        );
        anim.onfinish = () => {
          details.open = false;
          anim = null;
          isClosing = false;
          details.style.height = '';
          details.style.overflow = '';
        };
        anim.oncancel = () => {
          isClosing = false;
        };
      }
    });
  });

  // 8. Legal & Support TOC scroll-spy
  const tocNav = document.querySelector('[data-toc-spy]');
  if (tocNav && hasIO) {
    const pills = [...tocNav.querySelectorAll('a[href^="#"]')];
    const sections = pills
      .map((a) => {
        const id = a.getAttribute('href').slice(1);
        const el = document.getElementById(id);
        return el ? { id, el, a } : null;
      })
      .filter(Boolean);

    function setActive(id) {
      sections.forEach(({ id: sid, a }) => {
        const active = sid === id;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      });
    }

    if (sections.length) {
      setActive(sections[0].id);
      const visibleSet = new Set();
      const spyIO = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visibleSet.add(entry.target.id);
            else visibleSet.delete(entry.target.id);
          });
          const first = sections.find((s) => visibleSet.has(s.id));
          if (first) setActive(first.id);
        },
        { rootMargin: '-12% 0px -65% 0px', threshold: 0 }
      );
      sections.forEach((s) => spyIO.observe(s.el));
    }
  }
})();
