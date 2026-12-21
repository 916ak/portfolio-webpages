(function () {
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)');

  function pad(value) {
    return String(value).padStart(2, '0');
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function prefersReducedMotion() {
    return REDUCED_MOTION.matches;
  }

  function initGallery(root) {
    if (root.dataset.galleryReady === 'true') return;

    const track = root.querySelector('.gallery-track');
    if (!track) return;

    const slides = Array.from(track.querySelectorAll('.gallery-slide'));
    const label = root.getAttribute('aria-label') || root.getAttribute('data-gallery-label') || 'Image gallery';

    root.setAttribute('aria-roledescription', 'carousel');
    if (!root.getAttribute('aria-label')) {
      root.setAttribute('aria-label', label);
    }

    track.setAttribute('tabindex', '0');
    track.setAttribute('role', 'group');
    track.setAttribute('aria-label', label + '. Use arrow keys to change image.');

    let prevButton = root.querySelector('[data-gallery-prev]');
    let nextButton = root.querySelector('[data-gallery-next]');
    let indicators = root.querySelector('[data-gallery-indicators]');
    let status = root.querySelector('[data-gallery-status]');
    let caption = root.querySelector('[data-gallery-caption]');
    let tag = root.querySelector('[data-gallery-tag]');
    let toolbar = root.querySelector('.gallery-toolbar');
    const plainCounter = root.getAttribute('data-gallery-counter') === 'plain';

    if (!toolbar) {
      toolbar = document.createElement('div');
      toolbar.className = 'gallery-toolbar';
      root.appendChild(toolbar);
    }

    if (!prevButton || !nextButton) {
      const controls = document.createElement('div');
      controls.className = 'gallery-controls';

      if (!prevButton) {
        prevButton = document.createElement('button');
        prevButton.type = 'button';
        prevButton.setAttribute('data-gallery-prev', '');
        prevButton.innerHTML = '<span aria-hidden="true">←</span><span class="gallery-button-label"> Previous</span>';
        controls.appendChild(prevButton);
      }

      if (!status) {
        status = document.createElement('p');
        status.className = 'gallery-status';
        status.setAttribute('data-gallery-status', '');
        status.setAttribute('aria-live', 'polite');
        controls.appendChild(status);
      }

      if (!nextButton) {
        nextButton = document.createElement('button');
        nextButton.type = 'button';
        nextButton.setAttribute('data-gallery-next', '');
        nextButton.innerHTML = '<span class="gallery-button-label">Next </span><span aria-hidden="true">→</span>';
        controls.appendChild(nextButton);
      }

      toolbar.appendChild(controls);
    }

    prevButton.classList.add('gallery-button');
    nextButton.classList.add('gallery-button');
    prevButton.setAttribute('aria-label', 'Previous image');
    nextButton.setAttribute('aria-label', 'Next image');

    if (!status) {
      status = document.createElement('p');
      status.className = 'gallery-status';
      status.setAttribute('data-gallery-status', '');
      status.setAttribute('aria-live', 'polite');
      toolbar.insertBefore(status, nextButton);
    }

    if (!indicators) {
      indicators = document.createElement('div');
      indicators.className = 'gallery-indicators';
      indicators.setAttribute('data-gallery-indicators', '');
      toolbar.appendChild(indicators);
    } else {
      indicators.classList.add('gallery-indicators');
    }

    slides.forEach(function (slide, index) {
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', 'Image ' + (index + 1) + ' of ' + slides.length);

      const image = slide.querySelector('img');
      if (!image) {
        markMissing(slide, 'Image unavailable');
        return;
      }

      if (!image.getAttribute('alt')) {
        image.setAttribute('alt', label + ' image ' + (index + 1));
      }

      image.addEventListener('error', function () {
        markMissing(slide, image.getAttribute('alt') || 'Image unavailable');
      });

      if (image.complete && image.naturalWidth === 0) {
        markMissing(slide, image.getAttribute('alt') || 'Image unavailable');
      }
    });

    if (slides.length === 0) {
      root.classList.add('is-empty');
      const empty = document.createElement('p');
      empty.className = 'gallery-empty';
      empty.textContent = 'No images are available in this gallery.';
      track.appendChild(empty);
      toolbar.hidden = true;
      root.dataset.galleryReady = 'true';
      return;
    }

    if (slides.length === 1) {
      root.classList.add('is-single');
    }

    indicators.innerHTML = '';
    slides.forEach(function (_slide, index) {
      const indicator = document.createElement('button');
      indicator.type = 'button';
      indicator.className = 'gallery-indicator';
      indicator.setAttribute('aria-label', 'Show image ' + (index + 1) + ' of ' + slides.length);
      indicator.addEventListener('click', function () {
        goTo(index);
        track.focus({ preventScroll: true });
      });
      indicators.appendChild(indicator);
    });

    let currentIndex = 0;
    let scrollTick = false;
    let scrollTimer = null;

    function markMissing(slide, message) {
      if (slide.classList.contains('is-missing')) return;
      slide.classList.add('is-missing');
      const image = slide.querySelector('img');
      if (image) image.hidden = true;
      const fallback = document.createElement('p');
      fallback.className = 'gallery-missing';
      fallback.textContent = message;
      slide.appendChild(fallback);
    }

    function updateUI() {
      const total = slides.length;
      status.textContent = plainCounter
        ? (currentIndex + 1) + ' / ' + total
        : pad(currentIndex + 1) + ' / ' + pad(total);
      prevButton.disabled = currentIndex === 0;
      nextButton.disabled = currentIndex === total - 1;

      if (caption) {
        const captionText = slides[currentIndex].getAttribute('data-caption') || '';
        caption.textContent = captionText;
        caption.hidden = !captionText;
      }

      if (tag) {
        const tagText = slides[currentIndex].getAttribute('data-tag') || '';
        tag.textContent = tagText;
        tag.hidden = !tagText;
      }

      Array.from(indicators.children).forEach(function (indicator, index) {
        if (index === currentIndex) {
          indicator.setAttribute('aria-current', 'true');
        } else {
          indicator.removeAttribute('aria-current');
        }
      });

      slides.forEach(function (slide, index) {
        slide.setAttribute('aria-hidden', index === currentIndex ? 'false' : 'true');
      });
    }

    function slideOffset(index) {
      return slides[index].offsetLeft;
    }

    function scrollTrackTo(left, smooth) {
      if (scrollTimer) {
        window.clearTimeout(scrollTimer);
        scrollTimer = null;
      }

      const useSmooth = smooth && !prefersReducedMotion();
      track.style.scrollBehavior = useSmooth ? 'smooth' : 'auto';
      track.scrollLeft = left;

      if (useSmooth) {
        scrollTimer = window.setTimeout(function () {
          if (Math.abs(track.scrollLeft - left) > 4) {
            track.style.scrollBehavior = 'auto';
            track.scrollLeft = left;
          }
          track.style.scrollBehavior = '';
          scrollTimer = null;
        }, 420);
      }
    }

    function goTo(index) {
      currentIndex = clamp(index, 0, slides.length - 1);
      scrollTrackTo(slideOffset(currentIndex), true);
      updateUI();
    }

    function syncFromScroll() {
      const trackBox = track.getBoundingClientRect();
      const midpoint = trackBox.left + trackBox.width / 2;
      let nearest = 0;
      let nearestDistance = Infinity;

      slides.forEach(function (slide, index) {
        const box = slide.getBoundingClientRect();
        const distance = Math.abs(box.left + box.width / 2 - midpoint);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearest = index;
        }
      });

      if (nearest !== currentIndex) {
        currentIndex = nearest;
        updateUI();
      }
    }

    prevButton.addEventListener('click', function () {
      goTo(currentIndex - 1);
    });

    nextButton.addEventListener('click', function () {
      goTo(currentIndex + 1);
    });

    track.addEventListener('scroll', function () {
      if (scrollTick) return;
      scrollTick = true;
      window.requestAnimationFrame(function () {
        syncFromScroll();
        scrollTick = false;
      });
    }, { passive: true });

    root.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goTo(currentIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        goTo(currentIndex + 1);
      } else if (event.key === 'Home') {
        event.preventDefault();
        goTo(0);
      } else if (event.key === 'End') {
        event.preventDefault();
        goTo(slides.length - 1);
      }
    });

    function snapToCurrent() {
      scrollTrackTo(slideOffset(currentIndex), false);
    }

    slides.forEach(function (slide) {
      const image = slide.querySelector('img');
      if (!image) return;
      image.addEventListener('load', snapToCurrent);
    });

    window.addEventListener('resize', snapToCurrent);

    updateUI();
    root.dataset.galleryReady = 'true';
  }

  function initAll() {
    document.querySelectorAll('[data-gallery]').forEach(initGallery);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();
