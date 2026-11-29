/**
 * Party Hard People: mobile navigation menu.
 * Adds a menu button to the header on small screens and opens the
 * existing nav links as a full-width panel. Loaded on every public page.
 */
(function () {
  function init() {
    var header = document.querySelector('.header');
    var wrapper = header && header.querySelector('.nav-wrapper');
    var list = wrapper && wrapper.querySelector('.nav-links');
    if (!wrapper || !list || wrapper.querySelector('.nav-menu-toggle')) return;
    var nav = list.closest('nav') || list;
    if (!list.id) list.id = 'site-nav-links';

    // Put the quote button inside the menu panel too, so it's reachable on phones.
    var cta = wrapper.querySelector('.nav-actions .btn-primary');
    if (cta && !list.querySelector('.nav-mobile-cta')) {
      var li = document.createElement('li');
      li.className = 'nav-mobile-cta';
      var a = document.createElement('a');
      a.href = cta.getAttribute('href') || 'index.html#party-builder';
      a.className = 'btn btn-primary';
      a.textContent = 'Build Event Quote';
      li.appendChild(a);
      list.appendChild(li);
    }

    // Owner login lives in the footer instead of the public header.
    var legal = document.querySelector('.footer-legal-links');
    if (legal && !legal.querySelector('a[href="admin.html"]')) {
      var owner = document.createElement('a');
      owner.href = 'admin.html';
      owner.textContent = 'Owner Login';
      legal.appendChild(owner);
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-menu-toggle';
    btn.setAttribute('aria-label', 'Open menu');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', list.id);
    btn.innerHTML = '<span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>';
    wrapper.appendChild(btn);

    function setOpen(open) {
      header.classList.toggle('nav-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.classList.toggle('nav-lock', open);
    }

    btn.addEventListener('click', function () {
      setOpen(!header.classList.contains('nav-open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); btn.focus(); }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1100 && header.classList.contains('nav-open')) setOpen(false);
    });
  }
  // Scroll-reveal: sections and cards fade and rise into view as you scroll.
  function initReveal() {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    var selectors = [
      'main .section-title-wrap',
      'main .grid-2 > *',
      'main .grid-3 > *',
      'main .trust-pillar-item',
      'main .faq-item',
      'main .hero-quick-selector',
      'main .community-quote-container > *',
      'main .card',
      'footer .footer-col'
    ];
    var items = [];
    function collect(list) {
    document.querySelectorAll(list.join(',')).forEach(function (el) {
      // Leave interactive widgets alone (party builder, modals, hero, gallery grid).
      if (el.closest('#party-builder, .hero-section, [role="dialog"], .job-modal, .lightbox, #public-gallery-grid, .reveal')) return;
      if (items.indexOf(el) !== -1) return;
      for (var i = 0; i < items.length; i++) { if (items[i].contains(el) || el.contains(items[i])) return; }
      items.push(el);
    });
    }
    // Small pieces first (cards, titles), then the opening block of inner pages
    // only where it isn't already covered by those pieces.
    collect(selectors);
    collect([
      'main > section:first-of-type:not(.hero-section) > .container > *',
      'main > section:first-of-type:not(.hero-section) > .container > div > *'
    ]);
    items.forEach(function (el) {
      el.classList.add('reveal');
      // Stagger siblings so cards in a row cascade in.
      var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) { return items.indexOf(c) !== -1; });
      var i = siblings.indexOf(el);
      if (i > 0) el.style.setProperty('--reveal-delay', Math.min(i, 5) * 0.09 + 's');
    });
    document.documentElement.classList.add('js-reveal');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
    // Safety net: reveal anything left once the visitor reaches the bottom of the page.
    window.addEventListener('scroll', function onScroll() {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        items.forEach(function (el) { el.classList.add('is-visible'); });
        window.removeEventListener('scroll', onScroll);
      }
    }, { passive: true });
  }

  function start() { init(); initReveal(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
