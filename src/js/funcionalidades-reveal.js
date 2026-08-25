(function () {
  var grid = document.querySelector('.funcionalidades__grid');
  if (!grid) return;

  var items = grid.querySelectorAll('.funcionalidades__item');
  if (!items.length) return;

  items.forEach(function (item, i) {
    item.style.transitionDelay = (i * 80) + 'ms';
  });

  var observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        items.forEach(function (item) {
          item.classList.add('is-visible');
        });
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  observer.observe(grid);
})();
