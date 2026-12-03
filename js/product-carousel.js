/**
 * product-carousel.js — Interactive Product Carousel
 * Tefa Bakery & Coffee
 *
 * Features:
 * - Menampilkan 3 kartu sekaligus di desktop, 2 di tablet, 1 di mobile.
 * - Navigasi tombol panah (side button & header button).
 * - Pagination dots & counter halaman dinamis.
 * - Dukungan mouse drag / touch swipe yang halus.
 * - Dukungan navigasi keyboard (panah kiri/kanan).
 */
(function () {
  'use strict';

  var section = document.getElementById('produk');
  if (!section) return;

  var carousel = section.querySelector('.product-carousel');
  var grid = section.querySelector('.product-grid');
  var cards = Array.from(section.querySelectorAll('.product-card'));
  if (!carousel || !grid || cards.length === 0) return;

  // Tombol navigasi samping
  var sidePrevBtn = carousel.querySelector('.product-carousel-previous');
  var sideNextBtn = carousel.querySelector('.product-carousel-next');

  // Tombol navigasi atas (inline di header)
  var inlinePrevBtn = section.querySelector('.carousel-prev-btn');
  var inlineNextBtn = section.querySelector('.carousel-next-btn');

  // Indikator dots & counter
  var dotsContainer = section.querySelector('.carousel-dots');
  var counterEl = section.querySelector('.carousel-counter');

  var TOLERANCE = 4; // Toleransi pixel batas scroll

  /**
   * Menghitung berapa kartu yang terlihat sekaligus dalam container saat ini
   */
  function getVisibleCardsCount() {
    var width = window.innerWidth;
    if (width <= 640) return 1;
    if (width <= 1100) return 2;
    return 3;
  }

  /**
   * Menghitung total "halaman" atau slide grup
   */
  function getTotalPages() {
    var visible = getVisibleCardsCount();
    return Math.max(1, Math.ceil(cards.length / visible));
  }

  /**
   * Mendapatkan index halaman saat ini berdasarkan scrollLeft
   */
  function getCurrentPageIndex() {
    var scrollWidth = grid.scrollWidth - grid.clientWidth;
    if (scrollWidth <= 0) return 0;

    var progress = grid.scrollLeft / scrollWidth;
    var totalPages = getTotalPages();
    var page = Math.round(progress * (totalPages - 1));
    return Math.min(Math.max(0, page), totalPages - 1);
  }

  /**
   * Membangun pagination dots sesuai jumlah halaman
   */
  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    var totalPages = getTotalPages();

    for (var i = 0; i < totalPages; i++) {
      (function (index) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (index === 0 ? ' is-active' : '');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', 'Pergi ke slide halaman ' + (index + 1));
        dot.addEventListener('click', function () {
          goToPage(index);
        });
        dotsContainer.appendChild(dot);
      })(i);
    }
  }

  /**
   * Mengupdate status tombol navigasi, dots, dan teks counter
   */
  function updateState() {
    var maxScrollLeft = grid.scrollWidth - grid.clientWidth;
    var canScroll = maxScrollLeft > TOLERANCE;

    var isAtStart = !canScroll || grid.scrollLeft <= TOLERANCE;
    var isAtEnd = !canScroll || grid.scrollLeft >= maxScrollLeft - TOLERANCE;

    // Update disabled state tombol samping
    if (sidePrevBtn) sidePrevBtn.disabled = isAtStart;
    if (sideNextBtn) sideNextBtn.disabled = isAtEnd;

    // Update disabled state tombol header
    if (inlinePrevBtn) inlinePrevBtn.disabled = isAtStart;
    if (inlineNextBtn) inlineNextBtn.disabled = isAtEnd;

    // Update dots aktif
    var currentPage = getCurrentPageIndex();
    var totalPages = getTotalPages();

    if (dotsContainer) {
      var dots = dotsContainer.querySelectorAll('.carousel-dot');
      dots.forEach(function (dot, idx) {
        var isActive = idx === currentPage;
        dot.classList.toggle('is-active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });
    }

    // Update counter
    if (counterEl) {
      counterEl.textContent = 'Halaman ' + (currentPage + 1) + ' dari ' + totalPages;
    }
  }

  /**
   * Berpindah ke halaman tertentu
   * @param {number} pageIndex
   */
  function goToPage(pageIndex) {
    var visible = getVisibleCardsCount();
    var targetCardIndex = Math.min(pageIndex * visible, cards.length - 1);
    var targetCard = cards[targetCardIndex];

    if (targetCard) {
      var paddingLeft = parseFloat(window.getComputedStyle(grid).paddingLeft) || 0;
      grid.scrollTo({
        left: targetCard.offsetLeft - grid.offsetLeft - paddingLeft,
        behavior: 'smooth'
      });
    }
  }

  /**
   * Scroll sebanyak satu halaman/grup kartu
   * @param {number} direction 1 (next) atau -1 (prev)
   */
  function scrollPage(direction) {
    var card = cards[0];
    if (!card) return;

    var styles = window.getComputedStyle(grid);
    var gap = parseFloat(styles.gap || styles.columnGap) || 0;
    var visible = getVisibleCardsCount();
    var scrollDistance = (card.getBoundingClientRect().width + gap) * visible;

    grid.scrollBy({
      left: direction * scrollDistance,
      behavior: 'smooth'
    });
  }

  /* ── Event Listener Tombol Navigasi ────────────────────────────────────── */

  function handlePrev() {
    scrollPage(-1);
  }

  function handleNext() {
    scrollPage(1);
  }

  if (sidePrevBtn) sidePrevBtn.addEventListener('click', handlePrev);
  if (sideNextBtn) sideNextBtn.addEventListener('click', handleNext);
  if (inlinePrevBtn) inlinePrevBtn.addEventListener('click', handlePrev);
  if (inlineNextBtn) inlineNextBtn.addEventListener('click', handleNext);

  /* ── Drag to Scroll (Mouse & Touch interactivity) ─────────────────────── */

  var isDown = false;
  var startX = 0;
  var scrollLeftStart = 0;
  var hasDragged = false;

  grid.addEventListener('mousedown', function (e) {
    isDown = true;
    hasDragged = false;
    grid.classList.add('is-dragging');
    startX = e.pageX - grid.offsetLeft;
    scrollLeftStart = grid.scrollLeft;
  });

  window.addEventListener('mouseup', function () {
    if (!isDown) return;
    isDown = false;
    grid.classList.remove('is-dragging');
  });

  grid.addEventListener('mouseleave', function () {
    if (!isDown) return;
    isDown = false;
    grid.classList.remove('is-dragging');
  });

  grid.addEventListener('mousemove', function (e) {
    if (!isDown) return;
    e.preventDefault();
    var x = e.pageX - grid.offsetLeft;
    var walk = (x - startX) * 1.4; // Multiplier kecepatan drag
    if (Math.abs(walk) > 5) {
      hasDragged = true;
    }
    grid.scrollLeft = scrollLeftStart - walk;
  });

  // Mencegah klik link saat sedang drag
  grid.addEventListener('click', function (e) {
    if (hasDragged) {
      e.preventDefault();
      e.stopPropagation();
      hasDragged = false;
    }
  }, true);

  /* ── Keyboard Arrow Navigation ─────────────────────────────────────────── */

  grid.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  });

  /* ── Scroll & Resize Observer ─────────────────────────────────────────── */

  var scrollTimeout;
  grid.addEventListener('scroll', function () {
    window.clearTimeout(scrollTimeout);
    scrollTimeout = window.setTimeout(updateState, 50);
  }, { passive: true });

  var resizeTimeout;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimeout);
    resizeTimeout = window.setTimeout(function () {
      buildDots();
      updateState();
    }, 100);
  });

  /* ── Init ──────────────────────────────────────────────────────────────── */

  buildDots();
  updateState();

})();
