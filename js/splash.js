/**
 * splash.js — Splash screen controller
 * Tefa Bakery & Coffee
 *
 * Menampilkan splash screen hanya 1x selama sesi kunjungan pengguna (sessionStorage).
 * Jika pengguna sudah pernah melihat splash (misal pindah ke halaman produk lalu
 * kembali ke beranda), splash screen tidak akan ditampilkan kembali.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'tefa_splash_shown';
  var splash = document.getElementById('splash');

  // Cek apakah splash sudah pernah ditampilkan dalam sesi ini
  var hasShown = false;
  try {
    hasShown = sessionStorage.getItem(STORAGE_KEY) === 'true';
  } catch (e) {
    // Penanganan jika sessionStorage diblokir / privacy mode
    hasShown = false;
  }

  // Jika sudah pernah muncul, hapus splash screen segera tanpa animasi
  if (hasShown) {
    if (splash) {
      splash.remove();
    }
    document.body.classList.remove('splash-active');
    return;
  }

  // Jika belum ada splash elemen di DOM, hentikan
  if (!splash) return;

  // Tandai bahwa splash telah dilihat untuk sesi kunjungan ini
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true');
  } catch (e) {
    // Abaikan jika storage gagal
  }

  var timeoutId;
  var completed = false;

  /**
   * Hapus overlay splash dan kembalikan scroll halaman
   */
  function done() {
    if (completed) return;
    completed = true;

    window.clearTimeout(timeoutId);
    if (splash && splash.parentNode) {
      splash.remove();
    }
    document.body.classList.remove('splash-active');
  }

  // Event ketika animasi CSS 'splash-lift' selesai
  splash.addEventListener('animationend', function (e) {
    if (e.target === splash && e.animationName === 'splash-lift') {
      done();
    }
  });

  // Fallback pengaman — otomatis hilangkan setelah maksimal 3.5 detik
  timeoutId = window.setTimeout(done, 3500);
})();
