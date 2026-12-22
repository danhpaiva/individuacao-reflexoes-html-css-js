// ========================================
// INICIALIZAÇÃO DA APLICAÇÃO
// ========================================

(function (global) {
  'use strict';

  function init() {
    if (global.IndividuacaoTheme && typeof global.IndividuacaoTheme.init === 'function') {
      global.IndividuacaoTheme.init();
    }

    if (global.IndividuacaoProgress && typeof global.IndividuacaoProgress.init === 'function') {
      global.IndividuacaoProgress.init();
    }

    if (global.IndividuacaoReveal && typeof global.IndividuacaoReveal.init === 'function') {
      global.IndividuacaoReveal.init();
    }

    if (global.IndividuacaoJournal && typeof global.IndividuacaoJournal.init === 'function') {
      global.IndividuacaoJournal.init();
    }

    if (global.IndividuacaoFocus && typeof global.IndividuacaoFocus.init === 'function') {
      global.IndividuacaoFocus.init();
    }

    if (global.IndividuacaoBreath && typeof global.IndividuacaoBreath.init === 'function') {
      global.IndividuacaoBreath.init();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
