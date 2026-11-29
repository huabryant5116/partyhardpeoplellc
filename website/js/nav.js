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
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
