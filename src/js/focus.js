// ========================================
// MODO FOCO (UMA PERGUNTA POR VEZ)
// ========================================

(function (global) {
  'use strict';

  function initFocusMode() {
    var dialog = document.getElementById('focus-mode');
    var journal = global.IndividuacaoJournal;
    if (!dialog || !journal || typeof journal.getItems !== 'function') {
      return;
    }

    var items = journal.getItems();
    if (items.length === 0) {
      return;
    }

    var actEl = dialog.querySelector('.focus-act');
    var counterEl = dialog.querySelector('.focus-counter');
    var progressBar = dialog.querySelector('.focus-progress-bar');
    var numberEl = dialog.querySelector('.focus-number');
    var questionEl = dialog.querySelector('.focus-question');
    var hintDetails = dialog.querySelector('.focus-hint');
    var hintText = dialog.querySelector('.focus-hint-text');
    var textarea = dialog.querySelector('.focus-textarea');
    var textareaLabel = dialog.querySelector('.focus-textarea-label');
    var statusEl = dialog.querySelector('.focus-status');
    var dotsContainer = dialog.querySelector('.focus-dots');
    var closeBtn = dialog.querySelector('.js-focus-close');
    var prevBtn = dialog.querySelector('.js-focus-prev');
    var nextBtn = dialog.querySelector('.js-focus-next');
    var openButtons = Array.prototype.slice.call(document.querySelectorAll('.js-open-focus'));

    var currentIndex = 0;
    var isOpen = false;
    var lastTrigger = null;
    var saveTimer = null;

    var dotButtons = items.map(function (item, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'focus-dot';
      btn.setAttribute('aria-label', 'Ir para pergunta ' + item.number);
      btn.addEventListener('click', function () {
        flushSave();
        goTo(index);
      });
      if (dotsContainer) {
        dotsContainer.appendChild(btn);
      }
      return btn;
    });

    function autoResize() {
      if (!textarea) {
        return;
      }
      textarea.style.height = 'auto';
      if (textarea.scrollHeight > 0) {
        textarea.style.height = Math.max(textarea.scrollHeight, 128) + 'px';
      }
    }

    function flushSave() {
      if (saveTimer !== null) {
        global.clearTimeout(saveTimer);
        saveTimer = null;
      }
      if (!textarea) {
        return;
      }
      var item = items[currentIndex];
      var existing = journal.getEntry(item.id);
      var existingText = existing ? existing.text : '';
      if (textarea.value !== existingText) {
        var result = journal.setEntry(item.id, textarea.value);
        if (statusEl) {
          statusEl.textContent = result.statusText;
        }
        syncDots();
      }
    }

    function syncDots() {
      dotButtons.forEach(function (btn, index) {
        var hasNote = Boolean(journal.getEntry(items[index].id));
        btn.classList.toggle('is-current', index === currentIndex);
        btn.classList.toggle('has-note', hasNote);
        if (index === currentIndex) {
          btn.setAttribute('aria-current', 'step');
        } else {
          btn.removeAttribute('aria-current');
        }
      });
    }

    function renderStep(shouldFocusText) {
      var item = items[currentIndex];
      var entry = journal.getEntry(item.id);

      if (actEl) {
        actEl.textContent = item.act;
      }
      if (counterEl) {
        counterEl.textContent = item.number + ' / ' + String(items.length).padStart(2, '0');
      }
      if (progressBar) {
        progressBar.style.transform = 'scaleX(' + ((currentIndex + 1) / items.length).toFixed(4) + ')';
      }
      if (numberEl) {
        numberEl.textContent = item.number;
      }
      if (questionEl) {
        questionEl.textContent = item.question;
      }
      if (hintDetails && hintText) {
        if (item.hint) {
          hintText.textContent = item.hint;
          hintDetails.hidden = false;
        } else {
          hintText.textContent = '';
          hintDetails.hidden = true;
        }
        hintDetails.open = false;
      }
      if (textareaLabel) {
        textareaLabel.textContent = 'Sua reflexão sobre: ' + item.question;
      }
      if (textarea) {
        textarea.value = entry ? entry.text : '';
        autoResize();
      }
      if (statusEl) {
        statusEl.textContent = entry
          ? 'Nota carregada deste navegador.'
          : 'Escreva no seu ritmo — salvo apenas neste navegador.';
      }
      if (prevBtn) {
        prevBtn.disabled = currentIndex === 0;
      }
      if (nextBtn) {
        nextBtn.textContent = currentIndex === items.length - 1 ? 'Ver meu diário →' : 'Próxima →';
      }

      syncDots();

      if (shouldFocusText && closeBtn) {
        closeBtn.focus();
      }
    }

    function goTo(index) {
      var clamped = Math.max(0, Math.min(items.length - 1, index));
      currentIndex = clamped;
      renderStep(false);
    }

    function open(startIndex, trigger) {
      lastTrigger = trigger || null;
      currentIndex = typeof startIndex === 'number' ? Math.max(0, Math.min(items.length - 1, startIndex)) : 0;
      isOpen = true;
      dialog.hidden = false;
      document.body.classList.add('has-focus-open');
      renderStep(true);
    }

    function close(options) {
      if (!isOpen) {
        return;
      }
      flushSave();
      isOpen = false;
      dialog.hidden = true;
      document.body.classList.remove('has-focus-open');

      var goToSummary = options && options.toSummary === true;
      if (goToSummary) {
        var summary = document.getElementById('meu-resumo');
        if (summary && typeof summary.scrollIntoView === 'function') {
          var prefersReduced =
            global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
          summary.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
        return;
      }

      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    function trapFocus(event) {
      var focusables = Array.prototype.slice
        .call(dialog.querySelectorAll('button:not([disabled]), textarea, a[href], [tabindex]:not([tabindex="-1"])'))
        .filter(function (el) {
          return !el.hidden;
        });
      if (focusables.length === 0) {
        return;
      }
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetId = btn.getAttribute('data-focus-start');
        var idx = 0;
        if (targetId) {
          var found = items.findIndex(function (item) {
            return item.id === targetId;
          });
          if (found >= 0) {
            idx = found;
          }
        }
        open(idx, btn);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        close();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        flushSave();
        goTo(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        flushSave();
        if (currentIndex === items.length - 1) {
          close({ toSummary: true });
        } else {
          goTo(currentIndex + 1);
        }
      });
    }

    if (textarea) {
      textarea.addEventListener('input', function () {
        autoResize();
        if (statusEl) {
          statusEl.textContent = 'Salvando...';
        }
        if (saveTimer !== null) {
          global.clearTimeout(saveTimer);
        }
        saveTimer = global.setTimeout(function () {
          saveTimer = null;
          var result = journal.setEntry(items[currentIndex].id, textarea.value);
          if (statusEl) {
            statusEl.textContent = result.statusText;
          }
          syncDots();
        }, 250);
      });

      textarea.addEventListener('blur', flushSave);
    }

    document.addEventListener('keydown', function (event) {
      if (!isOpen) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }

      if (event.key === 'Tab') {
        trapFocus(event);
        return;
      }

      var isTyping = document.activeElement === textarea;
      if (!isTyping && event.key === 'ArrowLeft' && currentIndex > 0) {
        event.preventDefault();
        flushSave();
        goTo(currentIndex - 1);
      } else if (!isTyping && event.key === 'ArrowRight' && currentIndex < items.length - 1) {
        event.preventDefault();
        flushSave();
        goTo(currentIndex + 1);
      }
    });

    journal.onChange(function () {
      if (!isOpen) {
        return;
      }
      syncDots();
      if (textarea && document.activeElement !== textarea && saveTimer === null) {
        var entry = journal.getEntry(items[currentIndex].id);
        var nextText = entry ? entry.text : '';
        if (textarea.value !== nextText) {
          textarea.value = nextText;
          autoResize();
        }
      }
    });
  }

  global.IndividuacaoFocus = {
    init: initFocusMode
  };
})(window);
