/**
 * product-carousel.js — Horizontal product carousel (mobile)
 * Tefa Bakery & Coffee
 *
 * On narrow viewports the product grid scrolls horizontally.
 * This script manages the previous / next navigation buttons.
 */
(function () {
  'use strict';

  var carousel = document.querySelector('.product-carousel');
  if (!carousel) return;

  var grid           = carousel.querySelector('.product-grid');
  var previousButton = carousel.querySelector('.product-carousel-previous');
  var nextButton     = carousel.querySelector('.product-carousel-next');
  var TOLERANCE      = 2; // px — avoids sub-pixel edge cases

  /**
   * Show or hide carousel buttons based on current scroll position.
   */
  function updateButtons() {
    var maxScrollLeft = grid.scrollWidth - grid.clientWidth;
    var canScroll     = maxScrollLeft > TOLERANCE;

    previousButton.hidden = !canScroll || grid.scrollLeft <= TOLERANCE;
    nextButton.hidden     = !canScroll || grid.scrollLeft >= maxScrollLeft - TOLERANCE;
  }

  /**
   * Scroll the grid by one card width in the given direction.
   * @param {number} direction — 1 for next, -1 for previous
   */
  function scrollByCard(direction) {
    var card = grid.querySelector('.product-card');
    if (!card) return;

    var styles = window.getComputedStyle(grid);
    var gap    = parseFloat(styles.columnGap) || 0;

    grid.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: 'smooth',
    });
  }

  /* ── Event Listeners ──────────────────────────────────────────────────── */

  previousButton.addEventListener('click', function () {
    scrollByCard(-1);
  });

  nextButton.addEventListener('click', function () {
    scrollByCard(1);
  });

  grid.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);

  /* Initial state */
  updateButtons();
})();
