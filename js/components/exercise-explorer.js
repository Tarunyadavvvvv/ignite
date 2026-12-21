/* ==========================================================================
   <ignite-exercise-explorer category="warmup"> — the reusable list+detail
   exercise browser. Reads window.EXERCISE_DATA[category] (exercise-data.js
   must load before this file). Clicking a list item swaps the detail panel
   in place — no page navigation. Deep-links via the URL hash (#slug), which
   is how other pages point at one specific exercise.
   ========================================================================== */
(function () {
  'use strict';

  var ICON_SEARCH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.4-4.4" stroke-linecap="round"/></svg>';
  var ICON_CHEV_RIGHT = '<svg class="eli-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  class ExerciseExplorer extends HTMLElement {
    connectedCallback() {
      this._category = this.getAttribute('category');
      this._exercises = (window.EXERCISE_DATA && window.EXERCISE_DATA[this._category]) || [];
      this._depth = /\/(exercises|nutrition|recovery)\//.test(window.location.pathname) ? 1 : 0;
      this._base = this._depth ? '../' : '';
      this._query = '';
      this._difficulty = 'all';

      var hashSlug = window.location.hash.replace('#', '');
      var initial = this._exercises.find(function (e) { return e.slug === hashSlug; }) || this._exercises[0];
      this._selected = initial ? initial.slug : null;

      this.innerHTML =
        '<div class="exercise-explorer">' +
          '<div class="explorer-sidebar">' +
            '<div class="filter-bar">' +
              '<div class="filter-search">' + ICON_SEARCH + '<input type="text" placeholder="Search…" aria-label="Search exercises"></div>' +
              '<button type="button" class="filter-chip is-active" data-filter="all">All</button>' +
              '<button type="button" class="filter-chip" data-filter="beginner">Beginner</button>' +
              '<button type="button" class="filter-chip" data-filter="intermediate">Intermediate</button>' +
              '<button type="button" class="filter-chip" data-filter="advanced">Advanced</button>' +
            '</div>' +
            '<div class="exercise-list" role="group" aria-label="Exercises"></div>' +
          '</div>' +
          '<div class="exercise-detail" tabindex="-1"></div>' +
        '</div>';

      this._listEl = this.querySelector('.exercise-list');
      this._detailEl = this.querySelector('.exercise-detail');
      this._searchInput = this.querySelector('.filter-search input');
      this._chips = this.querySelectorAll('.filter-chip');

      const levels = new Set(this._exercises.map(ex => ex.difficulty));
      this._chips.forEach(chip => {
        const level = chip.dataset.filter;
        chip.hidden = levels.size < 2 || (level !== 'all' && !levels.has(level));
      });
      this._wire();
      this._renderList();
      if (hashSlug === this._selected) this._jump();
    }

    _wire() {
      var self = this;

      window.addEventListener('hashchange', () => {
        const slug = location.hash.slice(1);
        if (!this._exercises.some(ex => ex.slug === slug)) return;
        this._searchInput.value = this._query = '';
        this._difficulty = 'all';
        this._select(slug);
        this._jump();
      });

      this._searchInput.addEventListener('input', function () {
        self._query = self._searchInput.value.trim().toLowerCase();
        self._renderList();
      });

      this._chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
          self._difficulty = chip.getAttribute('data-filter');
          self._renderList();
        });
      });

      this._listEl.addEventListener('click', function (e) {
        var item = e.target.closest('.exercise-list-item');
        if (!item) return;
        self._select(item.dataset.slug);
        if (matchMedia('(max-width: 840px)').matches) self._jump();
      });

      this._listEl.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        e.preventDefault();
        var items = Array.prototype.slice.call(self._listEl.querySelectorAll('.exercise-list-item'));
        if (!items.length) return;
        var idx = items.findIndex(function (el) { return el.classList.contains('is-active'); });
        idx = e.key === 'ArrowDown' ? Math.min(idx + 1, items.length - 1) : Math.max(idx - 1, 0);
        self._select(items[idx].dataset.slug);
        self._listEl.querySelector('.is-active').focus();
      });
    }

    _visibleExercises() {
      var q = this._query, diff = this._difficulty;
      return this._exercises.filter(function (ex) {
        var matchesQ = !q || [ex.name, ex.equipment, ...ex.muscles].join(' ').toLowerCase().includes(q);
        var matchesDiff = diff === 'all' || ex.difficulty === diff;
        return matchesQ && matchesDiff;
      });
    }

    _jump() {
      requestAnimationFrame(() => {
        this._detailEl.focus({ preventScroll: true });
        this._detailEl.scrollIntoView({block: 'start'});
      });
    }

    _select(slug) {
      this._selected = slug;
      this._renderList();
    }

    _renderList() {
      var self = this;
      var visible = this._visibleExercises();
      this._chips.forEach(chip => {
        const active = this._difficulty === chip.dataset.filter;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active);
      });
      const hadFocus = this._listEl.contains(document.activeElement);
      this._detailEl.hidden = !visible.length;
      if (!visible.length) {
        this._listEl.innerHTML = '<div class="filter-empty" role="status">' + ICON_SEARCH + '<p>No exercises match your filters.</p></div>';
        return;
      }
      if (!visible.some(ex => ex.slug === this._selected)) this._selected = visible[0].slug;
      if (this._detailEl.hasChildNodes() && location.hash !== '#' + this._selected) {
        try { history.replaceState(null, '', '#' + this._selected); } catch {}
      }
      this._renderDetail();

      this._listEl.innerHTML = visible.map(function (ex) {
        var isActive = ex.slug === self._selected;
        var thumb = (ex.images && ex.images.length)
          ? '<span class="eli-thumb"><img src="' + self._base + ex.images[0] + '" alt=""></span>'
          : '<span class="eli-thumb">' + window.igniteMedia.diagram(ex.muscles) + '</span>';
        return (
          '<button type="button" class="exercise-list-item' + (isActive ? ' is-active' : '') + '" data-slug="' + ex.slug + '" aria-pressed="' + isActive + '">' +
            thumb +
            '<span class="eli-body">' +
              '<span class="eli-name">' + esc(ex.name) + '</span>' +
              '<span class="eli-meta"><span class="dot" style="background:var(--diff-' + ex.difficulty + ')"></span>' + cap(ex.difficulty) + ' · ' + esc(ex.equipment) + '</span>' +
            '</span>' +
            ICON_CHEV_RIGHT +
          '</button>'
        );
      }).join('');
      const active = this._listEl.querySelector('.is-active');
      if (hadFocus) active.focus({ preventScroll: true });
      const list = this._listEl;
      const offset = active.getBoundingClientRect().top - list.getBoundingClientRect().top;
      if (offset < 0 || offset + active.offsetHeight > list.clientHeight) list.scrollTop += offset - 8;
    }

    _renderDetail() {
      var ex = this._exercises.find((e) => e.slug === this._selected);
      if (!ex) return;

      var metaTags =
        '<span class="badge badge-' + ex.difficulty + '">' + ex.difficulty + '</span>' +
        '<span class="tag">' + esc(ex.equipment) + '</span>' +
        '<span class="tag">' + esc(ex.duration) + '</span>';

      var gallery = window.igniteMedia.gallery(ex, this._base);
      var stepsHtml =
        '<div class="exercise-detail-steps"><h4>Key Steps</h4><ol>' +
        ex.steps.map((s) => '<li>' + esc(s) + '</li>').join('') +
        '</ol></div>';

      var dosDonts = '';
      if ((ex.dos && ex.dos.length) || (ex.donts && ex.donts.length)) {
        dosDonts =
          '<div class="exercise-detail-dosdonts">' +
            '<div class="callout callout-do callout-compact"><span class="callout-title">✅ Do</span><ul>' +
              (ex.dos || []).map((d) => '<li>' + esc(d) + '</li>').join('') +
            '</ul></div>' +
            '<div class="callout callout-dont callout-compact"><span class="callout-title">❌ Don\'t</span><ul>' +
              (ex.donts || []).map((d) => '<li>' + esc(d) + '</li>').join('') +
            '</ul></div>' +
          '</div>';
      }
      this._detailEl.innerHTML =
        '<div class="exercise-detail-head"><div>' +
          '<h3>' + esc(ex.name) + '</h3>' +
          '<div class="exercise-detail-meta">' + metaTags + '</div>' +
        '</div></div>' +
        gallery + '<p class="exercise-detail-note">' + esc(ex.desc) + '</p>' + stepsHtml + dosDonts;
    }
  }

  customElements.define('ignite-exercise-explorer', ExerciseExplorer);
})();
