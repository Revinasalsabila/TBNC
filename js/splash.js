/**
 * splash.js — Splash screen controller
 * Tefa Bakery & Coffee
 *
 * Removes the splash overlay after its CSS animation completes,
 * or after a fallback timeout of 3.5 seconds.
 */
(function () {
  'use strict';

  var splash = document.getElementById('splash');
  if (!splash) return;

  var timeoutId;
  var completed = false;

  /**
   * Remove the splash overlay and restore page scrolling.
   */
  function done() {
    if (completed) return;
    completed = true;

    window.clearTimeout(timeoutId);
    splash.remove();
    document.body.classList.remove('splash-active');
  }

  /* Listen for the CSS lift animation to finish */
  splash.addEventListener('animationend', function (e) {
    if (e.target === splash && e.animationName === 'splash-lift') {
      done();
    }
  });

  /* Safety fallback — auto-dismiss after 3.5 s */
  timeoutId = window.setTimeout(done, 3500);
})();
