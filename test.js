(function () {
  'use strict';
  function notify() {
    if (window.Lampa && Lampa.Noty && typeof Lampa.Noty.show === 'function') {
      Lampa.Noty.show('GitHub Pages: JavaScript OK');
      return true;
    }
    return false;
  }
  if (!notify()) {
    var attempts = 0;
    var timer = setInterval(function () {
      if (notify() || ++attempts >= 30) clearInterval(timer);
    }, 1000);
  }
})();
