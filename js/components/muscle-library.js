/* ==========================================================================
   <ignite-muscle-library> — the muscle/target-first exercise browser used by
   Gym & Weighted and Running. Reads a global data array — defaults to
   window.GYM_MUSCLE_DATA, or pass source="RUNNING_DATA" (etc.) to point it
   at a different one; that script must load before this component does.

   Layout: big category tabs across the top — only ONE category's panel is
   visible below at a time. Inside a panel, the left sidebar is an accordion
   of muscles; opening one reveals its exercises (styled like the plain
   exercise list on every other category page). Clicking an exercise
   updates the right-hand detail panel — image gallery + selection guidance + a short
   note — exactly like <ignite-exercise-explorer>, just one drill-down
   level deeper (category → muscle → exercise instead of category → exercise).
   ========================================================================== */
(function () {
  'use strict';

  const picks = { first: 'First pick', alternative: 'Alternative', support: 'Accessory' };

  function labelFor(ex) {
    return picks[ex.pick] || ex.level || ex.purpose || '';
  }

  var ICON_CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_CHEV_RIGHT = '<svg class="eli-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  class MuscleLibrary extends HTMLElement {
    connectedCallback() {
      var sourceName = this.getAttribute('source') || 'GYM_MUSCLE_DATA';
      this._data = window[sourceName] || [];
      this._base = /\/(exercises|nutrition|recovery)\//.test(window.location.pathname) ? '../' : '';
      this._openMuscle = {};  // categoryKey -> open muscle index (-1 = none)
      this._selected = {};    // categoryKey -> selected exercise id
      this._index = Object.create(null);       // exercise id -> { catKey, catLabel, muscleLabel, muscleIndex, ex }
      this._activeCategory = this._data.length ? this._data[0].key : null;

      this._buildIndex();
      this._render();
      this._wire();
      this._applyInitial();
    }

    _buildIndex() {
      var self = this;
      this._data.forEach(function (cat) {
        if (cat.muscles) {
          cat.muscles.forEach(function (m, mi) {
            m.exercises.forEach(function (ex) {
              var id = window.igniteExerciseId(cat, m, ex);
              ex._id = id;
              self._index[id] = { catKey: cat.key, catLabel: cat.label, muscleLabel: m.label, muscleIndex: mi, tip: m.tip, ex: ex };
              for (const alias of ex.aliases || []) self._index[alias] = self._index[id];
            });
          });
          self._openMuscle[cat.key] = 0;
          if (cat.muscles[0] && cat.muscles[0].exercises[0]) self._selected[cat.key] = cat.muscles[0].exercises[0]._id;
        } else if (cat.exercises) {
          cat.exercises.forEach(function (ex) {
            var id = window.igniteExerciseId(cat, null, ex);
            ex._id = id;
            self._index[id] = { catKey: cat.key, catLabel: cat.label, muscleLabel: null, muscleIndex: -1, ex: ex };
          });
          if (cat.exercises[0]) self._selected[cat.key] = cat.exercises[0]._id;
        }
      });
    }

    _render() {
      var self = this;
      var tabs = this._data.map(function (cat) {
        var active = cat.key === self._activeCategory;
        return (
          '<button type="button" class="muscle-tab' + (active ? ' is-active' : '') + '" data-key="' + cat.key + '" data-accent="' + cat.accent + '" role="tab" aria-controls="panel-' + cat.key + '" tabindex="' + (active ? 0 : -1) + '" aria-selected="' + active + '">' +
            '<span class="muscle-tab-icon">' + cat.emoji + '</span>' +
            '<span class="muscle-tab-label">' + esc(cat.label) + '</span>' +
          '</button>'
        );
      }).join('');

      var panels = this._data.map(function (cat) { return self._renderPanel(cat); }).join('');

      this.innerHTML =
        '<div class="muscle-tabs" role="tablist" aria-label="Training categories">' + tabs + '</div>' +
        '<div class="muscle-panels">' + panels + '</div>';
    }

    _renderPanel(cat) {
      var self = this;
      var hiddenAttr = cat.key === this._activeCategory ? '' : ' hidden';
      var noteHtml = cat.note ? '<p class="muscle-panel-note">' + esc(cat.note) + '</p>' : '';
      var sidebarInner = cat.muscles
        ? cat.muscles.map(function (m, i) { return self._renderMuscleGroup(cat, m, i); }).join('')
        : (cat.exercises || []).map(function (ex) { return self._renderExerciseRow(cat, ex); }).join('');

      return (
        '<div class="muscle-panel" role="tabpanel" id="panel-' + cat.key + '" data-key="' + cat.key + '"' + hiddenAttr + '>' +
          noteHtml +
          '<div class="exercise-explorer">' +
            '<div class="explorer-sidebar"><div class="exercise-list muscle-accordion" role="group" aria-label="Exercise choices">' + sidebarInner + '</div></div>' +
            '<div class="exercise-detail" tabindex="-1" data-detail-for="' + cat.key + '"></div>' +
          '</div>' +
        '</div>'
      );
    }

    _renderMuscleGroup(cat, muscle, index) {
      var self = this;
      var isOpen = this._openMuscle[cat.key] === index;
      var rows = muscle.exercises.map(function (ex) { return self._renderExerciseRow(cat, ex); }).join('');
      return (
        '<div class="muscle-group-item' + (isOpen ? ' is-open' : '') + '" data-muscle-index="' + index + '">' +
          '<button type="button" class="muscle-group-head" aria-expanded="' + isOpen + '">' + esc(muscle.label) + ICON_CHEV + '</button>' +
          '<div class="muscle-group-body">' + rows + '</div>' +
        '</div>'
      );
    }

    _renderExerciseRow(cat, ex) {
      var isActive = this._selected[cat.key] === ex._id;

      const guide = window.MOVEMENT_GUIDES[ex.name];
      const src = (ex.images || guide.images)?.[0];
      const thumb = src
        ? '<img loading="lazy" src="' + this._base + src + '" alt="">'
        : window.igniteMedia.diagram(guide.muscles);
      const label = labelFor(ex);
      const rank = label ? '<span class="exercise-role">' + esc(label) + '</span> · ' : '';
      return (
        '<button type="button" class="exercise-list-item' + (isActive ? ' is-active' : '') + '" aria-pressed="' + isActive + '" data-cat="' + cat.key + '" data-ex-id="' + ex._id + '">' +
          '<span class="eli-thumb">' + thumb + '</span>' +
          '<span class="eli-body">' +
            '<span class="eli-name">' + esc(ex.name) + '</span>' +
            '<span class="eli-meta">' + rank + esc(ex.equipment) + '</span>' +
          '</span>' +
          ICON_CHEV_RIGHT +
        '</button>'
      );
    }

    _wire() {
      var self = this;
      window.addEventListener('hashchange', () => this._resolveDeepLink());
      this.addEventListener('keydown', e => {
        const tab = e.target.closest('.muscle-tab');
        if (!tab || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        e.preventDefault();
        const tabs = [...this.querySelectorAll('.muscle-tab')];
        const next = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length-1 :
          (tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
        tabs[next].click();
        tabs[next].focus();
      });
      this.addEventListener('click', function (e) {
        var tab = e.target.closest('.muscle-tab');
        if (tab) {
          self._selectCategory(tab.dataset.key);
          self._selectExercise(tab.dataset.key, self._selected[tab.dataset.key]);
          return;
        }

        var head = e.target.closest('.muscle-group-head');
        if (head) { self._toggleMuscleGroup(head.closest('.muscle-group-item')); return; }

        var item = e.target.closest('.exercise-list-item');
        if (item) {
          self._selectExercise(item.dataset.cat, item.dataset.exId);
          if (matchMedia('(max-width: 840px)').matches) {
            const detail = item.closest('.exercise-explorer').querySelector('.exercise-detail');
            detail.focus({ preventScroll: true });
            detail.scrollIntoView({block: 'start'});
          }
        }
      });
    }

    _selectCategory(key) {
      if (key === this._activeCategory || !key) return;
      this._activeCategory = key;
      this.querySelectorAll('.muscle-tab').forEach(function (t) {
        var active = t.getAttribute('data-key') === key;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active);
        t.tabIndex = active ? 0 : -1;
      });
      this.querySelectorAll('.muscle-panel').forEach(function (p) {
        p.hidden = p.getAttribute('data-key') !== key;
      });
    }

    _toggleMuscleGroup(groupEl) {
      if (!groupEl) return;
      var panel = groupEl.closest('.muscle-panel');
      var catKey = panel.getAttribute('data-key');
      var index = Number(groupEl.getAttribute('data-muscle-index'));
      var wasOpen = groupEl.classList.contains('is-open');

      this._openMuscleGroupByIndex(catKey, wasOpen ? -1 : index);
      if (!wasOpen) {
        this._selectExercise(catKey, groupEl.querySelector('.exercise-list-item').dataset.exId);
        const list = groupEl.parentElement;
        list.scrollTop += groupEl.getBoundingClientRect().top - list.getBoundingClientRect().top - 8;
      }
    }

    _openMuscleGroupByIndex(catKey, index) {
      var panel = this.querySelector('.muscle-panel[data-key="' + catKey + '"]');
      if (!panel) return;
      panel.querySelectorAll('.muscle-group-item').forEach((group, i) => {
        group.classList.toggle('is-open', i === index);
        group.querySelector('button').setAttribute('aria-expanded', i === index);
      });
      this._openMuscle[catKey] = index;
    }

    _selectExercise(catKey, exId) {
      var entry = this._index[exId];
      if (!entry) return;
      this._selected[catKey] = exId;
      if (location.hash !== '#' + exId) {
        try { history.replaceState(null, '', '#' + exId); } catch {}
      }

      var panel = this.querySelector('.muscle-panel[data-key="' + catKey + '"]');
      panel.querySelectorAll('.exercise-list-item').forEach(function (el) {
        el.setAttribute('aria-pressed', el.dataset.exId === exId);
        el.classList.toggle('is-active', el.getAttribute('data-ex-id') === exId);
      });

      this._renderDetail(panel.querySelector('.exercise-detail'), entry);
    }

    _renderDetail(container, entry) {
      if (!container || !entry) return;
      var ex = entry.ex;
      var base = this._base;

      const label = labelFor(ex);
      const metaTags =
        (label ? '<span class="badge ' + (ex.pick === 'first' ? 'badge-beginner' : 'badge-neutral') + '">' + esc(label) + '</span>' : '') +
        '<span class="tag">' + esc(ex.equipment) + '</span>' +
        (entry.muscleLabel ? '<span class="tag">' + esc(entry.muscleLabel) + '</span>' : '');
      const guide = window.MOVEMENT_GUIDES[ex.name];
      const gallery = window.igniteMedia.gallery({ ...guide, ...ex }, base);
      container.innerHTML =
        '<div class="exercise-detail-head"><div>' +
          '<h3>' + esc(ex.name) + '</h3>' +
          '<div class="exercise-detail-meta">' + metaTags + '</div>' +
        '</div></div>' +
        (entry.tip ? '<p class="exercise-detail-note group-tip">' + esc(entry.tip) + '</p>' : '') +
        gallery +
        (this.hasAttribute('show-focus') && ex.images?.length
          ? '<div class="exercise-detail-steps"><h4>Training focus</h4><p>' + esc(guide.muscles.join(' · ')) + '</p></div>'
          : '') +
        '<h4>How to do it</h4><p>' + esc(guide.cue) + '</p>' +
        (ex.note ? '<p class="exercise-detail-note">' + esc(ex.note) + '</p>' : '');
    }

    _applyInitial() {
      if (this._index[location.hash.slice(1)]) {
        this._resolveDeepLink();
        return;
      }
      const entry = this._index[this._selected[this._activeCategory]];
      this._renderDetail(this.querySelector('.exercise-detail'), entry);
    }

    _resolveDeepLink() {
      var hash = window.location.hash.replace('#', '');
      var entry = hash && this._index[hash];
      if (!entry) return;

      this._selectCategory(entry.catKey);
      if (entry.muscleIndex > -1) this._openMuscleGroupByIndex(entry.catKey, entry.muscleIndex);
      this._selectExercise(entry.catKey, entry.ex._id);

      const panel = this.querySelector('.muscle-panel:not([hidden])');
      const list = panel.querySelector('.exercise-list');
      const active = list.querySelector('.is-active');
      list.scrollTop += active.getBoundingClientRect().top - list.getBoundingClientRect().top - 48;
      requestAnimationFrame(() => panel.querySelector('.exercise-detail').scrollIntoView({block: 'start'}));
    }
  }

  customElements.define('ignite-muscle-library', MuscleLibrary);
})();
