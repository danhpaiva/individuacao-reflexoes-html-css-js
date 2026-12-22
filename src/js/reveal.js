// ========================================
// ANIMAÇÃO DE REVELAÇÃO COM INTERSECTION OBSERVER
// ========================================

(function (global) {
  'use strict';

  function isAboveOrInViewport(element) {
    var rect = element.getBoundingClientRect();
    var viewportHeight = global.innerHeight || document.documentElement.clientHeight;
    return rect.top <= viewportHeight;
  }

  function revealImmediately(element) {
    element.classList.remove('is-hidden', 'is-animating');
    element.classList.add('visible');
  }

  function revealWithAnimation(element) {
    if (!element.classList.contains('is-hidden')) {
      element.classList.add('visible');
      return;
    }

    element.classList.add('is-animating');

    var cleanupDone = false;
    var fallbackTimer = null;
    var cleanup = function () {
      if (cleanupDone) {
        return;
      }
      cleanupDone = true;
      if (fallbackTimer !== null) {
        global.clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      element.classList.remove('is-animating');
    };

    element.addEventListener('transitionend', function handleEnd(event) {
      if (event.target === element && (event.propertyName === 'opacity' || event.propertyName === 'transform')) {
        element.removeEventListener('transitionend', handleEnd);
        cleanup();
      }
    });

    global.requestAnimationFrame(function () {
      element.classList.remove('is-hidden');
      element.classList.add('visible');
    });

    // Garante remoção de will-change mesmo se transitionend não disparar
    fallbackTimer = global.setTimeout(cleanup, 600);
  }

  function initReveal() {
    var blocks = Array.prototype.slice.call(document.querySelectorAll('.reflection-block'));
    if (blocks.length === 0) {
      return;
    }

    var prefersReducedMotion =
      global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof global.IntersectionObserver !== 'function') {
      blocks.forEach(revealImmediately);
      return;
    }

    var pendingBlocks = [];

    blocks.forEach(function (block) {
      if (isAboveOrInViewport(block)) {
        revealImmediately(block);
      } else {
        block.classList.add('is-hidden');
        pendingBlocks.push(block);
      }
    });

    if (pendingBlocks.length === 0) {
      return;
    }

    var observer = new global.IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            revealWithAnimation(entry.target);
            observer.unobserve(entry.target);
            pendingBlocks = pendingBlocks.filter(function (item) {
              return item !== entry.target;
            });
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.1
      }
    );

    pendingBlocks.forEach(function (block) {
      observer.observe(block);
    });

    // Fallback seguro caso o IntersectionObserver não dispare em algum cenário
    var ticking = false;
    var checkPending = function () {
      ticking = false;
      if (pendingBlocks.length === 0) {
        global.removeEventListener('scroll', onScrollOrResize);
        global.removeEventListener('resize', onScrollOrResize);
        return;
      }

      var remaining = [];
      pendingBlocks.forEach(function (block) {
        if (isAboveOrInViewport(block)) {
          revealWithAnimation(block);
          observer.unobserve(block);
        } else {
          remaining.push(block);
        }
      });
      pendingBlocks = remaining;
    };

    var onScrollOrResize = function () {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(checkPending);
      }
    };

    global.addEventListener('scroll', onScrollOrResize, { passive: true });
    global.addEventListener('resize', onScrollOrResize, { passive: true });

    // Verificação extra após carregamento completo da janela
    global.addEventListener('load', checkPending, { once: true });
  }

  global.IndividuacaoReveal = {
    init: initReveal
  };
})(window);
