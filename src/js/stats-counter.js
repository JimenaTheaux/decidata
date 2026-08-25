(function () {
  var DURATION = 1200;

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count-to'), 10);
    var start = performance.now();

    function tick(now) {
      var progress = Math.min((now - start) / DURATION, 1);
      var value = Math.round(target * progress);
      el.textContent = value.toLocaleString('es-AR');
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  var section = document.querySelector('.stats');
  if (!section) return;

  var numbers = section.querySelectorAll('.stats__number[data-count-to]');
  if (!numbers.length) return;

  var observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  numbers.forEach(function (el) {
    observer.observe(el);
  });
})();
