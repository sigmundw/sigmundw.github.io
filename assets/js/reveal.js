/* Scroll reveals and count-ups. Content stays visible without JS or with reduced motion. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;

  var groups = [
    ['.home-hero__content > *', 90],
    ['.home-research-story__text > *, .home-map', 110],
    ['.featured-paper > *, .featured-paper__body > *', 80],
    ['.education-item', 120],
    ['.research-opening > *', 110],
    ['.chapter-head > *', 90],
    ['.observed-block > h3, .observed-figure > *', 110],
    ['.motivation-bridge', 0],
    ['.ratio-definition', 0],
    ['.ratio-questions > li', 130],
    ['.data-story__map', 0],
    ['.data-facts > div', 130],
    ['.driver-spectrum > div', 110],
    ['.preprint-note', 0],
    ['.prior-work__list > li', 90],
    ['.research-project', 0],
    ['.list__item--publication', 100],
    ['.research-next > *', 80]
  ];

  var items = [];
  groups.forEach(function (g) {
    var byParent = new Map();
    document.querySelectorAll(g[0]).forEach(function (el) {
      if (el.classList.contains('reveal')) return;
      var n = byParent.get(el.parentNode) || 0;
      byParent.set(el.parentNode, n + 1);
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', (n * g[1]) + 'ms');
      items.push(el);
    });
  });
  if (!items.length) return;
  document.documentElement.classList.add('has-reveal');

  function countUp(el) {
    var node = el.firstChild;
    if (!node || node.nodeType !== 3) return;
    var target = parseInt(node.nodeValue, 10);
    if (!target) return;
    var start = null, dur = 900;
    function tick(t) {
      if (start === null) start = t;
      var p = Math.min((t - start) / dur, 1);
      node.nodeValue = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    node.nodeValue = '0';
    requestAnimationFrame(tick);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      el.classList.add('is-in');
      io.unobserve(el);
      var dt = el.querySelector && el.querySelector('.data-facts dt, :scope > dt');
      if (dt) setTimeout(function () { countUp(dt); }, parseInt(el.style.getPropertyValue('--reveal-delay'), 10) || 0);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  items.forEach(function (el) { io.observe(el); });
  // Safety net: never leave anything hidden if the observer misses it.
  window.addEventListener('load', function () {
    setTimeout(function () {
      items.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('is-in');
      });
    }, 1200);
  });
})();
