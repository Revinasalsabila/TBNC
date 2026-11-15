/**
 * page-transition.js — Smooth Page Transition & Loading Indicator
 * Tefa Bakery & Coffee
 *
 * Memberikan animasi transisi halus saat berpindah antar halaman internal,
 * menampilkan progress bar animasi di bagian atas, dan scroll reveal untuk elemen.
 */
(function () {
  'use strict';

  // 1. Buat Progress Bar Elemen jika belum ada
  var progressBar = document.getElementById('page-progress-bar');
  if (!progressBar) {
    progressBar = document.createElement('div');
    progressBar.id = 'page-progress-bar';
    document.body.appendChild(progressBar);
  }

  // Tampilkan progress saat halaman baru dimuat
  window.addEventListener('DOMContentLoaded', function () {
    progressBar.style.width = '70%';
  });

  window.addEventListener('load', function () {
    progressBar.style.width = '100%';
    setTimeout(function () {
      progressBar.style.opacity = '0';
      setTimeout(function () {
        progressBar.style.width = '0%';
        progressBar.style.opacity = '1';
      }, 300);
    }, 200);
  });

  /**
   * Handle klik link internal agar terjadi transisi keluar yang mulus
   */
  function handleLinkClick(e) {
    var target = e.target.closest('a');
    if (!target) return;

    var href = target.getAttribute('href');
    if (!href) return;

    // Abaikan anchor link hash dalam halaman (#beranda, #produk, dll)
    if (href.startsWith('#')) return;

    // Abaikan protokol luar, mailto, tel, target _blank, atau modifier key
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

    // Hanya tangani link halaman internal (.html)
    if (href.endsWith('.html') || href.includes('.html#')) {
      e.preventDefault();

      // Mulai progress bar & animasi page leaving
      progressBar.style.opacity = '1';
      progressBar.style.width = '65%';
      document.body.classList.add('page-leaving');

      setTimeout(function () {
        window.location.href = href;
      }, 200);
    }
  }

  document.addEventListener('click', handleLinkClick);

  // Tangani bfcache (ketika user klik tombol Back di browser)
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      document.body.classList.remove('page-leaving');
      progressBar.style.width = '0%';
    }
  });

  // 2. Intersection Observer untuk Scroll Reveal animasi konten
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    });

    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback jika browser tidak support observer
    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      el.classList.add('is-revealed');
    });
  }

})();
