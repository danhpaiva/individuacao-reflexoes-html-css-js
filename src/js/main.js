// ========================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ========================================

(function (global) {
  'use strict';

  function init() {
    if (global.IndividuacaoTheme && typeof global.IndividuacaoTheme.init === 'function') {
      global.IndividuacaoTheme.init();
    }

    if (global.IndividuacaoReveal && typeof global.IndividuacaoReveal.init === 'function') {
      global.IndividuacaoReveal.init();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
