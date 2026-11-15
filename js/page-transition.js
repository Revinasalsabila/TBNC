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

  // 2. Intersection Observer untuk Scroll Reveal konten halaman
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
