// ========================================
// INDICADOR DE PROGRESSO DE LEITURA
// ========================================

(function (global) {
  'use strict';

  function initProgress() {
    var bar = document.querySelector('.reading-progress-bar');
    if (!bar) {
      return;
    }

    var ticking = false;

    var update = function () {
      ticking = false;
      var scrollTop = global.pageYOffset || document.documentElement.scrollTop || 0;
      var scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var ratio = scrollHeight > 0 ? Math.min(Math.max(scrollTop / scrollHeight, 0), 1) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };

    var schedule = function () {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(update);
      }
    };

    global.addEventListener('scroll', schedule, { passive: true });
    global.addEventListener('resize', schedule, { passive: true });
    global.addEventListener('load', update, { once: true });
    update();
  }

  global.IndividuacaoProgress = {
    init: initProgress
  };
})(window);
