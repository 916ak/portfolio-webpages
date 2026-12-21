(function () {
  const sectionIds = ['home', 'about', 'expertise', 'selected-work', 'experience', 'contact'];
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const isHomepage = sectionIds.some(function (id) {
    return Boolean(document.getElementById(id));
  });
  let scrollTick = false;

  function setMenuOpen(isOpen) {
    if (!mobileToggle || !mobileMenu) return;
    if (isOpen) {
      mobileMenu.removeAttribute('hidden');
      mobileToggle.setAttribute('aria-expanded', 'true');
      mobileToggle.setAttribute('aria-label', 'Close navigation menu');
    } else {
      mobileMenu.setAttribute('hidden', '');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.setAttribute('aria-label', 'Open navigation menu');
    }
  }

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      const indicator = link.querySelector('.nav-indicator');
      const isActive = link.getAttribute('data-nav-link') === id;
      link.classList.toggle('text-on-surface', isActive);
      link.classList.toggle('text-ink-muted', !isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
      if (!indicator) return;
      indicator.classList.toggle('hidden', !isActive);
      indicator.classList.toggle('inline-block', isActive);
    });
  }

  function getActiveSectionId() {
    const headerOffset = 96;
    let current = sectionIds[0];
    sectionIds.forEach(function (id) {
      const section = document.getElementById(id);
      if (!section) return;
      if (section.getBoundingClientRect().top - headerOffset <= 0) {
        current = id;
      }
    });
    const scrolledToBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (scrolledToBottom) current = 'contact';
    return current;
  }

  function syncActiveNav() {
    if (!isHomepage) {
      setActiveNav('selected-work');
      return;
    }
    setActiveNav(getActiveSectionId());
  }

  function onScroll() {
    if (scrollTick) return;
    scrollTick = true;
    window.requestAnimationFrame(function () {
      syncActiveNav();
      scrollTick = false;
    });
  }

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', function () {
      setMenuOpen(mobileMenu.hasAttribute('hidden'));
    });

    mobileMenu.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.hasAttribute('hidden')) {
        setMenuOpen(false);
        mobileToggle.focus();
      }
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      setActiveNav(link.getAttribute('data-nav-link'));
    });
  });

  if (isHomepage) {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', syncActiveNav);
    window.addEventListener('resize', syncActiveNav);
  }
  syncActiveNav();
})();
