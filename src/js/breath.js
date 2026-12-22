// ========================================
// PAUSA GUIADA DE RESPIRAÇÃO (4 · 4 · 6)
// ========================================

(function (global) {
  'use strict';

  var PHASES = [
    { key: 'inhale', label: 'Inspire devagar', seconds: 4 },
    { key: 'hold', label: 'Segure com calma', seconds: 4 },
    { key: 'exhale', label: 'Solte suavemente', seconds: 6 }
  ];
  var TOTAL_CYCLES = 3;

  function initBreath() {
    var toggleBtn = document.querySelector('.js-breath-toggle');
    var panel = document.getElementById('breathing-panel');
    if (!toggleBtn || !panel) {
      return;
    }

    var circle = panel.querySelector('.breath-circle');
    var phaseEl = panel.querySelector('.breath-phase');
    var countEl = panel.querySelector('.breath-count');
    var cycleEl = panel.querySelector('.breath-cycle');
    var announcer = panel.querySelector('.breath-announcer');
    var actionBtn = panel.querySelector('.js-breath-action');
    var closeBtn = panel.querySelector('.js-breath-close');

    var isRunning = false;
    var timerId = null;
    var cycleIndex = 0;
    var phaseIndex = 0;
    var remainingSeconds = 0;

    function clearTimer() {
      if (timerId !== null) {
        global.clearInterval(timerId);
        timerId = null;
      }
    }

    function announce(message) {
      if (announcer) {
        announcer.textContent = message;
      }
    }

    function resetVisuals() {
      if (circle) {
        circle.classList.remove('is-inhale', 'is-hold', 'is-exhale', 'is-running');
        circle.style.removeProperty('--breath-duration');
      }
      if (phaseEl) {
        phaseEl.textContent = 'Pronto para começar';
      }
      if (countEl) {
        countEl.textContent = '4 · 4 · 6';
      }
      if (cycleEl) {
        cycleEl.textContent = TOTAL_CYCLES + ' ciclos · ~42 segundos';
      }
      if (actionBtn) {
        actionBtn.textContent = 'Iniciar pausa';
      }
    }

    function applyPhase() {
      var phase = PHASES[phaseIndex];
      remainingSeconds = phase.seconds;

      if (circle) {
        circle.classList.remove('is-inhale', 'is-hold', 'is-exhale');
        circle.style.setProperty('--breath-duration', phase.seconds + 's');
        circle.classList.add('is-running', 'is-' + phase.key);
      }
      if (phaseEl) {
        phaseEl.textContent = phase.label;
      }
      if (countEl) {
        countEl.textContent = String(remainingSeconds);
      }
      if (cycleEl) {
        cycleEl.textContent = 'Ciclo ' + (cycleIndex + 1) + ' de ' + TOTAL_CYCLES;
      }
      announce(phase.label + ', ' + phase.seconds + ' segundos.');
    }

    function finish() {
      clearTimer();
      isRunning = false;

      if (circle) {
        circle.classList.remove('is-inhale', 'is-hold', 'is-exhale', 'is-running');
        circle.style.removeProperty('--breath-duration');
      }
      if (phaseEl) {
        phaseEl.textContent = 'Que bom que você reservou esse respiro.';
      }
      if (countEl) {
        countEl.textContent = '•';
      }
      if (cycleEl) {
        cycleEl.textContent = 'Pausa concluída';
      }
      if (actionBtn) {
        actionBtn.textContent = 'Repetir pausa';
      }
      announce('Pausa de respiração concluída.');
    }

    function stop() {
      clearTimer();
      isRunning = false;
      resetVisuals();
      announce('Pausa de respiração encerrada.');
    }

    function tick() {
      remainingSeconds -= 1;
      if (remainingSeconds > 0) {
        if (countEl) {
          countEl.textContent = String(remainingSeconds);
        }
        return;
      }

      phaseIndex += 1;
      if (phaseIndex >= PHASES.length) {
        phaseIndex = 0;
        cycleIndex += 1;
      }

      if (cycleIndex >= TOTAL_CYCLES) {
        finish();
        return;
      }

      applyPhase();
    }

    function start() {
      clearTimer();
      isRunning = true;
      cycleIndex = 0;
      phaseIndex = 0;

      if (actionBtn) {
        actionBtn.textContent = 'Parar';
      }

      applyPhase();
      timerId = global.setInterval(tick, 1000);
    }

    function openPanel() {
      panel.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      resetVisuals();
      if (actionBtn) {
        actionBtn.focus();
      }
    }

    function closePanel(returnFocus) {
      if (isRunning) {
        stop();
      } else {
        clearTimer();
      }
      panel.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      if (returnFocus) {
        toggleBtn.focus();
      }
    }

    toggleBtn.addEventListener('click', function () {
      if (panel.hidden) {
        openPanel();
      } else {
        closePanel(false);
      }
    });

    if (actionBtn) {
      actionBtn.addEventListener('click', function () {
        if (isRunning) {
          stop();
        } else {
          start();
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closePanel(true);
      });
    }

    panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePanel(true);
      }
    });
  }

  global.IndividuacaoBreath = {
    init: initBreath
  };
})(window);
