/* Shared navigation and client-side guide search. */
(() => {
  const base = /\/(exercises|nutrition|recovery)\//.test(location.pathname) ? '../' : '';
  const destinations = {
    Home: 'index.html', Workouts: 'exercises/index.html', Running: 'exercises/running.html',
    Nutrition: 'nutrition/index.html', Yoga: 'exercises/yoga.html', Recovery: 'recovery/index.html'
  };
  const workouts = {
    warmup: 'Warm-Up', mobility: 'Mobility & Activation', 'home-workout': 'Home Workouts',
    gym: 'Gym & Weighted', core: 'Core Training', cardio: 'Cardio', cooldown: 'Cool-Down',
    stretching: 'Stretching', yoga: 'Yoga'
  };
  const nutrition = {
    'muscle-gain': 'Muscle Gain', 'fat-loss': 'Fat Loss', maintenance: 'Maintenance',
    'meal-plans': 'Meal Plans', 'pre-post-workout': 'Pre & Post-Workout', supplements: 'Supplements'
  };
  const icon = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
  const search = icon('<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>');
  const close = icon('<path d="m6 6 12 12M6 18 18 6"/>');
  const menu = icon('<path d="M3 6h18M3 12h18M3 18h18"/>');

  function section() {
    const path = location.pathname;
    if (path.endsWith('/running.html')) return 'Running';
    if (path.endsWith('/yoga.html')) return 'Yoga';
    if (path.includes('/exercises/')) return 'Workouts';
    if (path.includes('/nutrition/')) return 'Nutrition';
    if (path.includes('/recovery/')) return 'Recovery';
    return 'Home';
  }

  function loadData(name, file) {
    if (window[name]) return Promise.resolve(window[name]);
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = base + 'js/' + file + '.js';
      script.onload = () => resolve(window[name]);
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function buildIndex() {
    const entries = [];
    const add = (name, group, url, keywords = '') => entries.push({ name, group, url: base + url, keywords });
    for (const [slug, name] of Object.entries(workouts)) add(name, 'Workouts', 'exercises/' + slug + '.html');
    for (const [slug, name] of Object.entries(nutrition)) add(name, 'Nutrition', 'nutrition/' + slug + '.html');
    for (const [name, url] of Object.entries(destinations)) {
      if (!entries.some(entry => entry.url === base + url)) add(name, 'IGNITE', url);
    }
    const [exercises, gym, running] = await Promise.all([
      loadData('EXERCISE_DATA', 'exercise-data'), loadData('GYM_MUSCLE_DATA', 'gym-muscle-data'),
      loadData('RUNNING_DATA', 'running-data')
    ]);
    for (const [category, list] of Object.entries(exercises)) {
      if (category === 'gym') continue;
      for (const ex of list) add(ex.name, workouts[category], 'exercises/' + category + '.html#' + ex.slug);
    }
    for (const [page, data] of [['gym', gym], ['running', running]]) {
      for (const cat of data) {
        for (const group of cat.muscles || [cat]) {
          for (const ex of group.exercises) {
            const id = window.igniteExerciseId(cat, group === cat ? null : group, ex);
            add(ex.name, (page === 'gym' ? 'Gym' : 'Running') + ' · ' + cat.label +
              (group === cat ? '' : ' / ' + group.label), 'exercises/' + page + '.html#' + id, cat.key);
          }
        }
      }
    }
    return entries;
  }

  // The same stable fragment is used in search results and the muscle library.
  window.igniteExerciseId = (cat, group, ex) => {
    const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    return ex.id || [cat.key, group && slug(group.label), slug(ex.name)].filter(Boolean).join('-');
  };

  class IgniteHeader extends HTMLElement {
    connectedCallback() {
      const current = section();
      this.innerHTML = `
        <header class="site-header">
          <div class="container nav-bar">
            <a href="${base}index.html" class="brand"><span class="brand-mark"><svg viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M13 2 3 14h7l-1 8 11-14h-7l1-6z"/></svg></span>IGNITE</a>
            <nav id="primary" aria-label="Main">
              ${Object.entries(destinations).map(([name, url]) =>
                `<a href="${base + url}" ${name === current ? 'aria-current="location"' : ''}>${name}</a>`).join('')}
            </nav>
            <button class="open-search" type="button" aria-label="Search guides" aria-haspopup="dialog">${search}<span>Search</span></button>
            <button class="open-menu" type="button" aria-controls="primary" aria-expanded="false" aria-label="Menu">${menu}</button>
          </div>
        </header>
        <dialog class="guide-search" aria-label="Search IGNITE">
          <div class="search-line">${search}<input type="search" aria-label="Search exercises and guides" placeholder="Search exercises and guides">
            <button type="button" aria-label="Close search">${close}</button>
          </div>
          <div class="search-results"></div>
        </dialog>`;
      const toggle = this.querySelector('.open-menu');
      const nav = this.querySelector('nav');
      const setMenu = open => {
        toggle.setAttribute('aria-expanded', open);
        toggle.innerHTML = open ? close : menu;
        nav.classList.toggle('is-open', open);
        if (open) nav.querySelector('a').focus();
      };
      toggle.onclick = () => setMenu(!nav.classList.contains('is-open'));
      document.addEventListener('click', e => {
        if (nav.classList.contains('is-open') && !e.composedPath().includes(toggle)) setMenu(false);
      });
      this.addEventListener('keydown', e => {
        if (e.key === 'Escape' && nav.classList.contains('is-open')) {
          setMenu(false);
          toggle.focus();
        }
      });

      const dialog = this.querySelector('dialog');
      const input = dialog.querySelector('input');
      const results = dialog.querySelector('.search-results');
      let entries;
      function showMatches() {
        if (!entries) return;
        const normalize = s => s.toLowerCase().replace(/[^a-z0-9]/g, '');
        const q = normalize(input.value);
        const matches = entries.filter(e => q
          ? normalize(e.name + e.group).includes(q) || normalize(e.keywords).includes(q)
          : !e.url.includes('#'));
        if (q) matches.sort((a,b) => Number(normalize(b.name).startsWith(q)) - Number(normalize(a.name).startsWith(q)));
        results.replaceChildren();
        if (!matches.length) results.textContent = 'No matches. Try a movement or category.';
        for (const entry of matches) {
          const link = document.createElement('a');
          link.href = entry.url;
          link.textContent = entry.name;
          const label = document.createElement('small');
          label.textContent = entry.group;
          link.append(label);
          results.append(link);
        }
        results.scrollTop = 0;
      }
      this.querySelector('.open-search').onclick = async () => {
        setMenu(false);
        input.value = '';
        dialog.showModal();
        input.focus();
        try {
          entries ||= await buildIndex();
          showMatches();
        } catch {
          results.textContent = 'Could not load the guides. Close search and try again.';
        }
      };
      input.oninput = showMatches;
      input.onkeydown = e => {
        if (e.key !== 'Enter' || e.isComposing) return;
        e.preventDefault();
        results.querySelector('a')?.click();
      };
      dialog.onclick = e => {
        if (e.target === dialog || e.target.closest('button, a')) dialog.close();
      };
    }
  }
  customElements.define('ignite-header', IgniteHeader);
})();
