// Furrydaus — navbar scroll state, hero blob idle handling.
(function () {
  'use strict';

  var navbar = document.getElementById('navbar');

  /* ---------- Scroll state without a scroll listener ---------- */

  /* A 1px sentinel sits 60px down the hero; once it leaves the viewport the
     navbar takes the icon's grey. IntersectionObserver replaces the
     per-scroll-event handler entirely, so scrolling costs nothing on the
     main thread. */
  var sentinel = document.getElementById('nav-sentinel');
  new IntersectionObserver(function (entries) {
    navbar.classList.toggle('scrolled', !entries[0].isIntersecting);
  }).observe(sentinel);

  /* ---------- Idle the hero blobs when off-screen ---------- */

  /* The four drifting gradient layers animate forever, so the compositor is
     never idle — that is what made scrolling through the page feel heavy.
     Freeze them the moment the hero leaves the viewport; the frozen frame
     continues seamlessly when it scrolls back into view. */
  var hero = document.querySelector('.hero');
  new IntersectionObserver(function (entries) {
    hero.classList.toggle('blobs-idle', !entries[0].isIntersecting);
  }).observe(hero);
})();