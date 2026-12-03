/**
 * page-transition.js — Smooth Page Transition & Loading Indicator
 * Tefa Bakery & Coffee
 *
 * Memberikan animasi progress bar halus saat navigasi dan scroll reveal.
 * Tidak ada efek layar putih / page blank saat berpindah halaman.
 */
(function () {
  'use strict';

  // 1. Progress Bar Elemen di bagian atas layar
  var progressBar = document.getElementById('page-progress-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'page-progress-bar';
    document.body.appendChild(progressBar);
  }

  // Tampilkan progress halus saat halaman selesai dimuat
  window.addEventListener('load', function () {
    progressBar.style.width = '100%';
    setTimeout(function () {
      progressBar.style.opacity = '0';
      setTimeout(function () {
        progressBar.style.width = '0%';
        progressBar.style.opacity = '1';
      }, 300);
    }, 150);
  });

  /**
   * Handle klik link internal: jalankan progress bar tanpa mematikan opacity body
   */
  function handleLinkClick(e) {
    var target = e.target.closest('a');
    if (!target) return;

    var href = target.getAttribute('href');
    if (!href) return;

    // Abaikan hash link dalam halaman (#beranda, #produk, dll)
    if (href.startsWith('#')) return;

    // Abaikan protokol luar, mailto, tel, target _blank, atau shortcut keyboard
    if (
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      target.target === '_blank' ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey
    ) {
      return;
    }

    // Jalankan progress bar sebagai feedback instan ke user saat navigasi dimulai
    if (href.endsWith('.html') || href.includes('.html#')) {
      progressBar.style.opacity = '1';
      progressBar.style.width = '75%';
    }
  }

  document.addEventListener('click', handleLinkClick);

  // 2. Navigate to the adjacent homepage section with the arrow keys
  var pageSections = Array.prototype.slice.call(
    document.querySelectorAll('.page > section:not(.features), .page > .site-footer-frame')
  );

  if (pageSections.length > 1) {
    document.body.setAttribute('tabindex', '-1');
    window.addEventListener('load', function () {
      document.body.focus({ preventScroll: true });
    });

    var sectionScrollAnimation = null;
    var sectionScrollTargetIndex = null;
    var cancelSectionScroll = function () {
      if (sectionScrollAnimation !== null) {
        cancelAnimationFrame(sectionScrollAnimation);
        sectionScrollAnimation = null;
        sectionScrollTargetIndex = null;
      }
    };

    window.addEventListener('wheel', cancelSectionScroll, { passive: true });
    window.addEventListener('touchstart', cancelSectionScroll, { passive: true });

    var scrollToSection = function (targetY, targetIndex, reducedMotion) {
      cancelSectionScroll();

      if (reducedMotion) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
        return;
      }

      sectionScrollTargetIndex = targetIndex;
      var startY = window.scrollY;
      var distance = targetY - startY;
      var startTime = null;
      var duration = 1500;

      var animate = function (time) {
        if (startTime === null) startTime = time;

        var progress = Math.min((time - startTime) / duration, 1);
        var eased = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo({
          top: startY + distance * eased,
          behavior: 'instant'
        });

        if (progress < 1) {
          sectionScrollAnimation = requestAnimationFrame(animate);
        } else {
          sectionScrollAnimation = null;
          sectionScrollTargetIndex = null;
        }
      };

      sectionScrollAnimation = requestAnimationFrame(animate);
    };

    var handleSectionKeydown = function (e) {
      if (
        (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        document.body.classList.contains('splash-active') ||
        e.target.closest('input, textarea, select, [contenteditable="true"]')
      ) {
        return;
      }

      var header = document.querySelector('.site-header-frame');
      var headerHeight = header ? header.getBoundingClientRect().height : 0;
      var currentIndex = sectionScrollTargetIndex;

      if (currentIndex === null) {
        var currentDocumentY = window.scrollY + headerHeight;
        currentIndex = 0;

        pageSections.forEach(function (section, index) {
          if (section.offsetTop <= currentDocumentY + 1) {
            currentIndex = index;
          }
        });
      }

      var direction = e.key === 'ArrowDown' ? 1 : -1;
      var targetIndex = Math.max(0, Math.min(pageSections.length - 1, currentIndex + direction));
      e.preventDefault();

      if (targetIndex !== currentIndex) {
        var targetScrollY = pageSections[targetIndex].offsetTop - headerHeight;
        var maxScrollY = document.documentElement.scrollHeight - window.innerHeight;
        var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        scrollToSection(
          Math.max(0, Math.min(targetScrollY, maxScrollY)),
          targetIndex,
          reducedMotion
        );
      }
    };

    document.addEventListener('keydown', handleSectionKeydown, true);

    document.querySelectorAll('.site-header-frame, .site-footer-frame').forEach(function (frame) {
      var bindFrameKeyboard = function () {
        if (frame.contentDocument) {
          frame.contentDocument.addEventListener('keydown', handleSectionKeydown, true);
        }
      };

      frame.addEventListener('load', bindFrameKeyboard);
      bindFrameKeyboard();
    });
  }

  // 3. Intersection Observer untuk Scroll Reveal konten halaman
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -30px 0px',
      threshold: 0.1
    });

    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      el.classList.add('is-revealed');
    });
  }

})();
