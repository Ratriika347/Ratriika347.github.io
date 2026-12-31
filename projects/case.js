// Step-by-step walkthrough for the case-study pages.
// Without JavaScript every step stays visible, one after another.
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.step-btn'));
  var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
  if (!tabs.length) return;

  function show(i, focus, fromHash) {
    tabs.forEach(function (t, k) {
      var on = k === i;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('done', k < i);
      panels[k].hidden = !on;
    });
    if (focus) tabs[i].focus();
    if (!fromHash) {
      history.replaceState(null, '', '#' + panels[i].dataset.step);
      if (window.innerWidth < 640) tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i, false); });
    t.addEventListener('keydown', function (e) {
      var n = tabs.length, j = null;
      if (e.key === 'ArrowRight') j = (i + 1) % n;
      if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
      if (e.key === 'Home') j = 0;
      if (e.key === 'End') j = n - 1;
      if (j !== null) { e.preventDefault(); show(j, true); }
    });
  });

  // previous / next buttons inside each panel
  panels.forEach(function (p, i) {
    var prev = p.querySelector('[data-go="prev"]');
    var next = p.querySelector('[data-go="next"]');
    if (prev) { prev.disabled = i === 0; prev.addEventListener('click', function () { show(i - 1, true); }); }
    if (next) {
      next.disabled = i === panels.length - 1;
      next.addEventListener('click', function () {
        show(i + 1, true);
        document.getElementById('walk').scrollIntoView({ block: 'start' });
      });
    }
  });

  // open the step named in the address (e.g. #results), otherwise the first one
  var start = panels.findIndex(function (p) { return '#' + p.dataset.step === location.hash; });
  show(start < 0 ? 0 : start, false, true);
})();
