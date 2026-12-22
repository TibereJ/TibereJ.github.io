
(function () {
  // réels : chargés et lancés seulement à l'écran, en pause ailleurs
  var vids = document.querySelectorAll('video[data-src]');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!v.paused) v.pause();
      });
    }, { rootMargin: '120px 0px', threshold: 0.25 });
    vids.forEach(function (v) { io.observe(v); });
  }
  // PACEBOARD : les trois montres changent de mise en page ensemble ; l'image suivante est décodée avant l'échange
  var dials = document.querySelectorAll('.dial'), lays = document.querySelectorAll('.lay'), want = 'halo';
  lays.forEach(function (b) {
    b.addEventListener('click', function () {
      var l = want = b.dataset.l;
      lays.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      dials.forEach(function (d) {
        var n = new Image(); n.src = 'media/pb-' + d.dataset.k + '-' + l + '.webp';
        var put = function () { if (want === l) { d.src = n.src; d.alt = d.alt.replace(/, .*$/, ', ' + b.querySelector('b').textContent + ' layout'); } };
        n.decode ? n.decode().then(put, put) : (n.onload = put);
      });
    });
  });
  // filtres du catalogue : on ne fait que basculer un attribut
  var grid = document.getElementById('grid');
  document.querySelectorAll('.fchip').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.fchip').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.dataset.f;
      grid.querySelectorAll('.card').forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.col === f); });
    });
  });
  // venu d'une page d'app par le fil d'Ariane (index.html#dress-watches) : la famille s'ouvre
  var from = location.hash && document.getElementById(location.hash.slice(1));
  if (from && from.classList.contains('fchip')) from.click();
})();
