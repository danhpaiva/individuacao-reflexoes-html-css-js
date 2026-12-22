// ========================================
// DIÁRIO PRIVADO EM LOCALSTORAGE
// ========================================

(function (global) {
  'use strict';

  var STORAGE_KEY = 'individuacao:journal:v1';
  var SYNTHESIS_KEY = '_synthesis';

  function checkStorageAvailable() {
    try {
      var probe = '__individuacao_probe__';
      global.localStorage.setItem(probe, '1');
      global.localStorage.removeItem(probe);
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadEntries(canPersist) {
    if (!canPersist) {
      return {};
    }

    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return {};
      }
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return {};
      }
      var clean = {};
      Object.keys(parsed).forEach(function (key) {
        var entry = parsed[key];
        if (entry && typeof entry.text === 'string' && entry.text.trim().length > 0) {
          clean[key] = {
            text: entry.text,
            updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : new Date().toISOString()
          };
        }
      });
      return clean;
    } catch (e) {
      return {};
    }
  }

  function persistEntries(entries, canPersist) {
    if (!canPersist) {
      return false;
    }

    try {
      if (Object.keys(entries).length === 0) {
        global.localStorage.removeItem(STORAGE_KEY);
      } else {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function autoResize(textarea) {
    if (!textarea) {
      return;
    }
    textarea.style.height = 'auto';
    if (textarea.scrollHeight > 0) {
      textarea.style.height = Math.max(textarea.scrollHeight, 108) + 'px';
    }
  }

  function formatDate(date) {
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).format(date);
    } catch (e) {
      return date.toISOString().slice(0, 10);
    }
  }

  function formatTime(isoString) {
    if (!isoString) {
      return '';
    }
    var date = new Date(isoString);
    if (isNaN(date.getTime())) {
      return '';
    }
    try {
      return new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit',
        minute: '2-digit'
      }).format(date);
    } catch (e) {
      return '';
    }
  }

  function formatSavedStatus(isoString, persisted) {
    var time = formatTime(isoString);
    var suffix = time ? ' · ' + time : '';
    return persisted
      ? 'Salvo neste navegador' + suffix + '.'
      : 'Salvo nesta sessão (armazenamento indisponível)' + suffix + '.';
  }

  function initJournal() {
    var cards = Array.prototype.slice.call(
      document.querySelectorAll('.reflection-block[data-reflection-id]')
    );
    if (cards.length === 0) {
      return;
    }

    var canPersist = checkStorageAvailable();
    var entries = loadEntries(canPersist);
    var totalQuestions = cards.length;
    var saveTimers = {};
    var confirmTimer = null;
    var feedbackTimer = null;
    var isConfirmingClear = false;
    var changeListeners = [];

    function notifyListeners() {
      changeListeners.forEach(function (fn) {
        try {
          fn();
        } catch (e) {
          // Evita que erro de um listener interrompa os demais
        }
      });
    }

    var headerCountLink = document.querySelector('.journal-count-link');
    var headerCountText = document.querySelector('.journal-count-text');
    var summaryCounter = document.querySelector('.summary-counter');
    var summaryPrivacy = document.querySelector('.summary-privacy');
    var summaryEmpty = document.querySelector('.summary-empty');
    var summaryList = document.querySelector('.summary-list');
    var summaryActions = document.querySelector('.summary-actions');
    var summaryFeedback = document.querySelector('.summary-feedback');
    var startBtn = document.querySelector('.js-start-journal');
    var copyBtn = document.querySelector('.js-copy-journal');
    var downloadBtn = document.querySelector('.js-download-journal');
    var clearAllBtn = document.querySelector('.js-clear-journal');
    var cancelClearBtn = document.querySelector('.js-cancel-clear');
    var synthesisTextarea = document.getElementById('note-synthesis');
    var synthesisStatus = document.querySelector('.synthesis-status');

    if (!canPersist && summaryPrivacy) {
      summaryPrivacy.textContent =
        'O armazenamento local do navegador está indisponível. Suas notas valem apenas enquanto esta aba estiver aberta.';
    }

    var itemsMeta = cards.map(function (card) {
      var id = card.getAttribute('data-reflection-id');
      var numberEl = card.querySelector('.question-number');
      var questionEl = card.querySelector('.question');
      var hintEl = card.querySelector('.question-hint-text');
      var actEl = card.closest('.act');
      var actTitleEl = actEl ? actEl.querySelector('.act-title') : null;
      var actLabelEl = actEl ? actEl.querySelector('.act-label') : null;

      return {
        id: id,
        number: numberEl ? numberEl.textContent.trim() : '',
        question: questionEl ? questionEl.textContent.trim() : '',
        hint: hintEl ? hintEl.textContent.trim() : '',
        act: actLabelEl && actTitleEl
          ? actLabelEl.textContent.trim() + ' · ' + actTitleEl.textContent.trim()
          : '',
        card: card,
        badge: card.querySelector('.note-badge'),
        toggleBtn: card.querySelector('.note-toggle'),
        panel: card.querySelector('.note-panel'),
        textarea: card.querySelector('.note-textarea'),
        status: card.querySelector('.note-status'),
        clearSingleBtn: card.querySelector('.note-clear-single')
      };
    });

    function showFeedback(message) {
      if (!summaryFeedback) {
        return;
      }
      summaryFeedback.textContent = message;
      if (feedbackTimer !== null) {
        global.clearTimeout(feedbackTimer);
      }
      feedbackTimer = global.setTimeout(function () {
        summaryFeedback.textContent = '';
        feedbackTimer = null;
      }, 3500);
    }

    function resetClearConfirmation() {
      isConfirmingClear = false;
      if (confirmTimer !== null) {
        global.clearTimeout(confirmTimer);
        confirmTimer = null;
      }
      if (clearAllBtn) {
        clearAllBtn.textContent = 'Limpar tudo';
        clearAllBtn.classList.remove('is-confirming');
      }
      if (cancelClearBtn) {
        cancelClearBtn.hidden = true;
      }
    }

    function openCardEditor(item, options) {
      if (!item || !item.panel || !item.toggleBtn || !item.textarea) {
        return;
      }
      var shouldScroll = options && options.scroll === true;
      var shouldFocus = options && options.focus !== false;

      item.card.classList.remove('is-hidden');
      item.card.classList.add('visible');
      item.panel.hidden = false;
      item.toggleBtn.setAttribute('aria-expanded', 'true');
      item.toggleBtn.textContent = 'Ocultar anotação';
      autoResize(item.textarea);

      if (shouldScroll && typeof item.card.scrollIntoView === 'function') {
        var prefersReduced =
          global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
        item.card.scrollIntoView({
          behavior: prefersReduced ? 'auto' : 'smooth',
          block: 'center'
        });
      }

      if (shouldFocus) {
        global.setTimeout(function () {
          item.textarea.focus({ preventScroll: true });
        }, shouldScroll ? 250 : 0);
      }
    }

    function closeCardEditor(item, returnFocus) {
      if (!item || !item.panel || !item.toggleBtn) {
        return;
      }
      item.panel.hidden = true;
      item.toggleBtn.setAttribute('aria-expanded', 'false');
      syncCardState(item);
      if (returnFocus) {
        item.toggleBtn.focus();
      }
    }

    function syncCardState(item) {
      var hasNote = Boolean(entries[item.id] && entries[item.id].text.trim().length > 0);
      var isOpen = item.panel && !item.panel.hidden;

      item.card.classList.toggle('has-note', hasNote);

      if (item.badge) {
        item.badge.hidden = !hasNote;
      }
      if (item.clearSingleBtn) {
        item.clearSingleBtn.hidden = !hasNote;
      }
      if (item.toggleBtn && !isOpen) {
        item.toggleBtn.textContent = hasNote ? 'Editar reflexão' : 'Escrever para mim';
      }
    }

    function syncSummary() {
      var answered = itemsMeta.filter(function (item) {
        return Boolean(entries[item.id] && entries[item.id].text.trim().length > 0);
      });
      var count = answered.length;
      var hasSynthesis = Boolean(entries[SYNTHESIS_KEY] && entries[SYNTHESIS_KEY].text.trim().length > 0);

      if (headerCountLink && headerCountText) {
        headerCountLink.hidden = count === 0;
        headerCountText.textContent = count + ' / ' + totalQuestions;
      }

      if (summaryCounter) {
        summaryCounter.textContent =
          count + ' de ' + totalQuestions + (count === 1 ? ' reflexão registrada' : ' reflexões registradas');
      }

      if (summaryEmpty) {
        summaryEmpty.hidden = count > 0;
      }

      if (summaryActions) {
        summaryActions.hidden = !(count > 0 || hasSynthesis);
      }

      if (!summaryList) {
        return;
      }

      while (summaryList.firstChild) {
        summaryList.removeChild(summaryList.firstChild);
      }

      summaryList.hidden = count === 0;

      answered.forEach(function (item) {
        var li = document.createElement('li');
        li.className = 'summary-item';

        var header = document.createElement('div');
        header.className = 'summary-item-header';

        var title = document.createElement('h3');
        title.className = 'summary-item-question';
        title.textContent = item.number + ' — ' + item.question;

        var editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'summary-item-edit';
        editBtn.textContent = 'Editar';
        editBtn.addEventListener('click', function () {
          openCardEditor(item, { scroll: true, focus: true });
        });

        var text = document.createElement('p');
        text.className = 'summary-item-text';
        text.textContent = entries[item.id].text.trim();

        header.appendChild(title);
        header.appendChild(editBtn);
        li.appendChild(header);
        li.appendChild(text);
        summaryList.appendChild(li);
      });
    }

    function saveItem(item) {
      if (!item.textarea) {
        return;
      }
      var rawText = item.textarea.value;
      var trimmed = rawText.trim();

      if (trimmed.length === 0) {
        delete entries[item.id];
      } else {
        entries[item.id] = {
          text: rawText,
          updatedAt: new Date().toISOString()
        };
      }

      var saved = persistEntries(entries, canPersist);
      if (item.status) {
        if (trimmed.length === 0) {
          item.status.textContent = 'Nenhuma anotação salva nesta pergunta.';
        } else {
          item.status.textContent = formatSavedStatus(entries[item.id].updatedAt, saved);
        }
      }

      syncCardState(item);
      syncSummary();
      notifyListeners();
    }

    function saveSynthesis() {
      if (!synthesisTextarea) {
        return;
      }
      var rawText = synthesisTextarea.value;
      var trimmed = rawText.trim();

      if (trimmed.length === 0) {
        delete entries[SYNTHESIS_KEY];
      } else {
        entries[SYNTHESIS_KEY] = {
          text: rawText,
          updatedAt: new Date().toISOString()
        };
      }

      var saved = persistEntries(entries, canPersist);
      if (synthesisStatus) {
        synthesisStatus.textContent = trimmed.length === 0
          ? 'Sem síntese registrada ainda.'
          : formatSavedStatus(entries[SYNTHESIS_KEY].updatedAt, saved);
      }

      syncSummary();
      notifyListeners();
    }

    function buildExportText() {
      var lines = [
        'Individuação — Reflexões pessoais',
        'Exportado em ' + formatDate(new Date()),
        ''
      ];

      var currentAct = '';
      itemsMeta.forEach(function (item) {
        var entry = entries[item.id];
        if (!entry || entry.text.trim().length === 0) {
          return;
        }
        if (item.act && item.act !== currentAct) {
          currentAct = item.act;
          lines.push('── ' + currentAct + ' ──');
          lines.push('');
        }
        lines.push(item.number + '. ' + item.question);
        lines.push(entry.text.trim());
        lines.push('');
      });

      var synthesis = entries[SYNTHESIS_KEY];
      if (synthesis && synthesis.text.trim().length > 0) {
        lines.push('── Minha síntese de hoje ──');
        lines.push('');
        lines.push(synthesis.text.trim());
        lines.push('');
      }

      return lines.join('\n').trim() + '\n';
    }

    function copyWithFallback(text) {
      var helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (e) {
        ok = false;
      }
      document.body.removeChild(helper);
      return ok;
    }

    itemsMeta.forEach(function (item) {
      var existing = entries[item.id];
      if (existing && item.textarea) {
        item.textarea.value = existing.text;
        if (item.status) {
          item.status.textContent = formatSavedStatus(existing.updatedAt, canPersist);
        }
      }
      syncCardState(item);

      if (item.toggleBtn) {
        item.toggleBtn.addEventListener('click', function () {
          if (item.panel && item.panel.hidden) {
            openCardEditor(item, { scroll: false, focus: true });
          } else {
            closeCardEditor(item, false);
          }
        });
      }

      if (item.textarea) {
        item.textarea.addEventListener('input', function () {
          autoResize(item.textarea);
          if (item.status) {
            item.status.textContent = 'Salvando...';
          }
          if (saveTimers[item.id]) {
            global.clearTimeout(saveTimers[item.id]);
          }
          saveTimers[item.id] = global.setTimeout(function () {
            delete saveTimers[item.id];
            saveItem(item);
          }, 250);
        });

        item.textarea.addEventListener('blur', function () {
          if (saveTimers[item.id]) {
            global.clearTimeout(saveTimers[item.id]);
            delete saveTimers[item.id];
            saveItem(item);
          }
        });

        item.textarea.addEventListener('keydown', function (event) {
          if (event.key === 'Escape') {
            if (saveTimers[item.id]) {
              global.clearTimeout(saveTimers[item.id]);
              delete saveTimers[item.id];
              saveItem(item);
            }
            closeCardEditor(item, true);
          }
        });
      }

      if (item.clearSingleBtn && item.textarea) {
        item.clearSingleBtn.addEventListener('click', function () {
          if (saveTimers[item.id]) {
            global.clearTimeout(saveTimers[item.id]);
            delete saveTimers[item.id];
          }
          item.textarea.value = '';
          autoResize(item.textarea);
          saveItem(item);
          resetClearConfirmation();
        });
      }
    });

    if (synthesisTextarea) {
      var existingSynthesis = entries[SYNTHESIS_KEY];
      if (existingSynthesis) {
        synthesisTextarea.value = existingSynthesis.text;
        autoResize(synthesisTextarea);
        if (synthesisStatus) {
          synthesisStatus.textContent = formatSavedStatus(existingSynthesis.updatedAt, canPersist);
        }
      }

      synthesisTextarea.addEventListener('input', function () {
        autoResize(synthesisTextarea);
        if (synthesisStatus) {
          synthesisStatus.textContent = 'Salvando...';
        }
        if (saveTimers[SYNTHESIS_KEY]) {
          global.clearTimeout(saveTimers[SYNTHESIS_KEY]);
        }
        saveTimers[SYNTHESIS_KEY] = global.setTimeout(function () {
          delete saveTimers[SYNTHESIS_KEY];
          saveSynthesis();
        }, 250);
      });

      synthesisTextarea.addEventListener('blur', function () {
        if (saveTimers[SYNTHESIS_KEY]) {
          global.clearTimeout(saveTimers[SYNTHESIS_KEY]);
          delete saveTimers[SYNTHESIS_KEY];
          saveSynthesis();
        }
      });
    }

    if (startBtn) {
      startBtn.addEventListener('click', function () {
        openCardEditor(itemsMeta[0], { scroll: true, focus: true });
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = buildExportText();
        if (global.navigator && global.navigator.clipboard && typeof global.navigator.clipboard.writeText === 'function') {
          global.navigator.clipboard.writeText(text).then(
            function () {
              showFeedback('Reflexões copiadas para a área de transferência.');
            },
            function () {
              showFeedback(
                copyWithFallback(text)
                  ? 'Reflexões copiadas para a área de transferência.'
                  : 'Não foi possível copiar automaticamente.'
              );
            }
          );
        } else {
          showFeedback(
            copyWithFallback(text)
              ? 'Reflexões copiadas para a área de transferência.'
              : 'Não foi possível copiar automaticamente.'
          );
        }
      });
    }

    if (downloadBtn) {
      downloadBtn.addEventListener('click', function () {
        var content = buildExportText();
        var blob = new global.Blob([content], { type: 'text/plain;charset=utf-8' });
        var url = global.URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url;
        link.download = 'individuacao-reflexoes.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        global.setTimeout(function () {
          global.URL.revokeObjectURL(url);
        }, 1000);
        showFeedback('Arquivo individuacao-reflexoes.txt baixado.');
      });
    }

    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', function () {
        if (!isConfirmingClear) {
          isConfirmingClear = true;
          clearAllBtn.textContent = 'Confirmar limpeza';
          clearAllBtn.classList.add('is-confirming');
          if (cancelClearBtn) {
            cancelClearBtn.hidden = false;
          }
          confirmTimer = global.setTimeout(resetClearConfirmation, 5000);
          showFeedback('Clique em "Confirmar limpeza" para apagar todas as anotações.');
          return;
        }

        Object.keys(saveTimers).forEach(function (key) {
          global.clearTimeout(saveTimers[key]);
          delete saveTimers[key];
        });

        entries = {};
        persistEntries(entries, canPersist);

        itemsMeta.forEach(function (item) {
          if (item.textarea) {
            item.textarea.value = '';
            autoResize(item.textarea);
          }
          if (item.status) {
            item.status.textContent = 'Nenhuma anotação salva nesta pergunta.';
          }
          if (item.panel && !item.panel.hidden) {
            item.panel.hidden = true;
            if (item.toggleBtn) {
              item.toggleBtn.setAttribute('aria-expanded', 'false');
            }
          }
          syncCardState(item);
        });

        if (synthesisTextarea) {
          synthesisTextarea.value = '';
          autoResize(synthesisTextarea);
        }
        if (synthesisStatus) {
          synthesisStatus.textContent = 'Sem síntese registrada ainda.';
        }

        resetClearConfirmation();
        syncSummary();
        notifyListeners();
        showFeedback('Todas as anotações foram removidas deste navegador.');
      });
    }

    if (cancelClearBtn) {
      cancelClearBtn.addEventListener('click', resetClearConfirmation);
    }

    // Sincroniza anotações entre abas sem interromper um campo em edição ativa
    global.addEventListener('storage', function (event) {
      if (event.key !== STORAGE_KEY && event.key !== null) {
        return;
      }

      var fresh = loadEntries(canPersist);
      entries = fresh;

      itemsMeta.forEach(function (item) {
        var isEditing =
          Boolean(saveTimers[item.id]) ||
          (item.textarea && document.activeElement === item.textarea);

        if (isEditing) {
          return;
        }

        var updated = entries[item.id];
        if (item.textarea) {
          item.textarea.value = updated ? updated.text : '';
          autoResize(item.textarea);
        }
        if (item.status) {
          item.status.textContent = updated
            ? formatSavedStatus(updated.updatedAt, canPersist)
            : 'Nenhuma anotação salva nesta pergunta.';
        }
        syncCardState(item);
      });

      if (synthesisTextarea) {
        var editingSynthesis =
          Boolean(saveTimers[SYNTHESIS_KEY]) ||
          document.activeElement === synthesisTextarea;
        if (!editingSynthesis) {
          var updatedSynthesis = entries[SYNTHESIS_KEY];
          synthesisTextarea.value = updatedSynthesis ? updatedSynthesis.text : '';
          autoResize(synthesisTextarea);
          if (synthesisStatus) {
            synthesisStatus.textContent = updatedSynthesis
              ? formatSavedStatus(updatedSynthesis.updatedAt, canPersist)
              : 'Sem síntese registrada ainda.';
          }
        }
      }

      resetClearConfirmation();
      syncSummary();
      notifyListeners();
    });

    syncSummary();

    global.IndividuacaoJournal.getItems = function () {
      return itemsMeta.map(function (item) {
        return {
          id: item.id,
          number: item.number,
          question: item.question,
          hint: item.hint,
          act: item.act
        };
      });
    };

    global.IndividuacaoJournal.getEntry = function (id) {
      return entries[id] ? { text: entries[id].text, updatedAt: entries[id].updatedAt } : null;
    };

    global.IndividuacaoJournal.setEntry = function (id, rawText) {
      var targetItem = itemsMeta.find(function (item) {
        return item.id === id;
      });
      if (!targetItem) {
        return { statusText: '', hasNote: false };
      }

      if (saveTimers[id]) {
        global.clearTimeout(saveTimers[id]);
        delete saveTimers[id];
      }

      if (targetItem.textarea) {
        targetItem.textarea.value = rawText;
        autoResize(targetItem.textarea);
      }

      saveItem(targetItem);

      var entry = entries[id];
      return {
        statusText: entry
          ? formatSavedStatus(entry.updatedAt, canPersist)
          : 'Nenhuma anotação salva nesta pergunta.',
        hasNote: Boolean(entry)
      };
    };

    global.IndividuacaoJournal.onChange = function (fn) {
      if (typeof fn === 'function') {
        changeListeners.push(fn);
      }
    };
  }

  global.IndividuacaoJournal = {
    init: initJournal
  };
})(window);
