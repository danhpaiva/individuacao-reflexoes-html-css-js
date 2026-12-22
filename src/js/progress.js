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

    var maxScroll = 0;
    var ticking = false;

    var render = function () {
      ticking = false;
      var scrollTop = global.pageYOffset || document.documentElement.scrollTop || 0;
      var ratio = maxScroll > 0 ? Math.min(Math.max(scrollTop / maxScroll, 0), 1) : 0;
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };

    var measureAndRender = function () {
      maxScroll = Math.max(
        document.documentElement.scrollHeight - document.documentElement.clientHeight,
        0
      );
      render();
    };

    var schedule = function () {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(render);
      }
    };

    global.addEventListener('scroll', schedule, { passive: true });
    global.addEventListener('resize', measureAndRender, { passive: true });
    global.addEventListener('load', measureAndRender, { once: true });

    // Atualiza o cache quando seções expandem/contraem (ex.: diário aberto)
    if (typeof global.ResizeObserver === 'function' && document.body) {
      var resizeObserver = new global.ResizeObserver(measureAndRender);
      resizeObserver.observe(document.body);
    }

    measureAndRender();
  }

  global.IndividuacaoProgress = {
    init: initProgress
  };
})(window);
