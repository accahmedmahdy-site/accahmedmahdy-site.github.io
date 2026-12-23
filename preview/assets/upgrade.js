/* v4 upgrade layer — navigation, progress, mobile CTA, hero fallback.
   Defensive: every block exits quietly if its element is missing. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header state + progress ---------- */
  var nav = document.getElementById('nv');
  var bar = document.querySelector('.u-progress b');
  var top = document.querySelector('.u-top');
  var ubar = document.querySelector('.u-bar');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle('s', y > 24);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    if (top) top.classList.toggle('on', y > 900);
    if (ubar) ubar.classList.toggle('on', y > (window.innerHeight * 0.7));
    spy(y);
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { ticking = false; onScroll(); });
  }, { passive: true });

  if (top) top.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- scrollspy ---------- */
  var links = [].slice.call(document.querySelectorAll('.nl a[href^="#"]'));
  var targets = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });
  function spy(y) {
    if (!links.length) return;
    var best = -1, bestTop = -Infinity;
    targets.forEach(function (t, i) {
      if (!t) return;
      var off = t.getBoundingClientRect().top + y - 120;
      if (off <= y + 4 && off > bestTop) { bestTop = off; best = i; }
    });
    links.forEach(function (a, i) { a.classList.toggle('is-active', i === best); });
  }

  /* ---------- hero: lighter media on small screens / data saver ---------- */
  var conn = navigator.connection || {};
  var lightMedia = window.innerWidth < 861 || conn.saveData === true;
  if (lightMedia) {
    var sl = document.getElementById('hs');
    if (sl) {
      sl.classList.add('u-still');
      sl.style.backgroundImage = 'url("/preview/assets/hero/cairo-sky.webp")';
      [].slice.call(sl.querySelectorAll('video')).forEach(function (v) { v.remove(); });
    }
  }

  onScroll();
})();
