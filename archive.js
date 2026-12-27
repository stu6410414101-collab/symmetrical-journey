// Use the original project values as filter keys and English labels for display.
function initArchive(projects, createCard, appendCard) {
  const grid = document.getElementById('projectsGrid');
  const loadMore = document.getElementById('loadMore');
  const panels = document.getElementById('filterPanels');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const views = document.querySelectorAll('[data-view]');
  const search = document.getElementById('searchInput');
  const clearSearch = document.getElementById('searchClear');
  const summary = document.getElementById('filterSummary');
  const filterValues = document.getElementById('filterValues');
  const resultCount = document.getElementById('resultCount');
  const status = document.getElementById('searchStatus');
  const pageSize = 9;
  let view = 'grid';
  let matches = [];
  let gridLimit = pageSize;

  // Add subtle count badge element to each category/year/size/location filter button
  const countBadges = new Map();
  for (const button of filters) {
    if (button.dataset.filter === 'search') continue;
    const badge = document.createElement('span');
    badge.className = 'filter-count';
    badge.setAttribute('aria-hidden', 'true');
    button.append(badge);
    countBadges.set(button.dataset.filter, badge);
  }

  const unique = key => [...new Set(projects.map(p => p[key]))];
  const options = {
    category: unique('category'),
    year: unique('year').sort().reverse(),
    size: ['small', 'medium', 'large'],
    location: unique('location')
  };
  const locations = new Map(projects.map(p => [p.location, p]));
  const choices = [];
  for (const [field, values] of Object.entries(options)) {
    const panel = document.createElement('div');
    panel.className = 'filter-panel';
    panel.id = 'panel-' + field;
    panel.hidden = true;
    for (const value of values) {
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.name = field;
      box.value = value;
      const text = document.createElement('span');
      label.append(box, text);
      panel.append(label);
      choices.push({ box, text, label });
    }
    panels.append(panel);
  }

  function displayPanel(active) {
    for (const button of filters) {
      const open = active === button;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    }
    if (active?.dataset.filter === 'search') search.focus();
  }
  for (const button of filters) {
    button.setAttribute('aria-controls', 'panel-' + button.dataset.filter);
    button.addEventListener('click', () => {
      displayPanel(button.getAttribute('aria-expanded') === 'true' ? null : button);
    });
  }
  displayPanel(null);
  for (const button of views) {
    button.addEventListener('click', () => {
      view = button.dataset.view;
      displayPanel(null);
      render();
    });
  }
  document.querySelector('.archive-tools').addEventListener('keydown', event => {
    const active = filters.find(button => button.getAttribute('aria-expanded') === 'true');
    if (active && (event.key === 'Escape' || (event.key === 'Enter' && event.target === search))) {
      event.preventDefault();
      displayPanel(null);
      active.focus();
    }
  });

  function makeActiveChip(label, onRemove) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'active-chip';
    chip.setAttribute('aria-label', I18N.t('archive.removeFilter', { label }));
    const span = document.createElement('span');
    span.textContent = label;
    const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    icon.setAttribute('viewBox', '0 0 16 16');
    icon.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M4 4l8 8M12 4l-8 8');
    icon.append(path);
    chip.append(span, icon);
    chip.addEventListener('click', onRemove);
    return chip;
  }

  function appendGrid() {
    const end = Math.min(gridLimit, matches.length);
    const shown = grid.querySelectorAll('.project-card').length;
    for (let i = shown; i < end; i++) appendCard(createCard(matches[i], i));
    loadMore.hidden = end >= matches.length;
  }
  function nextBatch() {
    if (view !== 'grid' || loadMore.hidden) return;
    gridLimit += pageSize;
    appendGrid();
  }
  loadMore.addEventListener('click', nextBatch);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) nextBatch();
    }, { rootMargin: '0px 0px 240px' });
    observer.observe(loadMore);
  }

  function render() {
    const query = search.value.trim().toLowerCase();
    for (const item of choices) item.label.classList.toggle('checked', item.box.checked);
    const selected = choices.filter(item => item.box.checked);
    const groups = new Map();
    for (const {box} of selected) {
      if (!groups.has(box.name)) groups.set(box.name, new Set());
      groups.get(box.name).add(box.value);
    }
    const available = projects.filter(p => {
      for (const [key, values] of groups) {
        if (key !== 'location' && !values.has(p[key])) return false;
      }
      return !query || [p.id, p.title, p.titleEn, p.category, I18N.localizeCategory(p.category),
        p.location, p.locationEn, p.year, p.area, p.areaEn, p.concept, p.conceptEn]
        .some(value => String(value || '').toLowerCase().includes(query));
    });
    const provinces = groups.get('location');
    matches = provinces ? available.filter(p => provinces.has(p.location)) : available;

    for (const button of filters) {
      const field = button.dataset.filter;
      button.classList.toggle('selected', field === 'search' ? !!query : groups.has(field));
      const badge = countBadges.get(field);
      if (badge) {
        const count = groups.get(field)?.size || 0;
        badge.textContent = count > 0 ? String(count) : '';
      }
    }
    for (const button of views) button.setAttribute('aria-pressed', String(view === button.dataset.view));
    clearSearch.hidden = !search.value;

    filterValues.replaceChildren();
    for (const item of selected) {
      filterValues.append(makeActiveChip(item.text.textContent, () => {
        item.box.checked = false;
        filtersChanged();
      }));
    }
    if (query) {
      filterValues.append(makeActiveChip('“' + search.value.trim() + '”', () => {
        search.value = '';
        filtersChanged();
      }));
    }
    if (resultCount) resultCount.textContent = I18N.t('archive.count', { n: matches.length });
    summary.hidden = !filterValues.childElementCount;
    status.hidden = !!matches.length;
    status.textContent = matches.length ? '' : I18N.t('archive.empty');

    grid.replaceChildren();
    if (view === 'grid') {
      grid.className = 'projects-grid';
      appendGrid();
    } else {
      grid.className = 'projects-list';
      loadMore.hidden = true;
      for (const category of options.category) {
        const rows = matches.filter(p => p.category === category);
        if (!rows.length) continue;
        const heading = document.createElement('h2');
        heading.textContent = I18N.localizeCategory(category);
        grid.append(heading);
        rows.forEach((project, index) => grid.append(createCard(project, index, true)));
      }
    }
  }

  function filtersChanged() {
    gridLimit = pageSize;
    render();
  }
  panels.addEventListener('input', filtersChanged);
  clearSearch.addEventListener('click', () => {
    search.value = '';
    search.focus();
    filtersChanged();
  });
  function resetFilters() {
    search.value = '';
    for (const {box} of choices) box.checked = false;
    displayPanel(null);
    filtersChanged();
  }
  document.getElementById('resetFilters').addEventListener('click', () => {
    filters[0].focus({preventScroll: true});
    resetFilters();
  });
  document.querySelector('a[href="#work"]').addEventListener('click', resetFilters);

  function initializeFilters() {
    for (const {box, text} of choices) {
      if (box.name === 'category') text.textContent = I18N.localizeCategory(box.value);
      if (box.name === 'year') text.textContent = box.value;
      if (box.name === 'location') text.textContent = I18N.localizeField(locations.get(box.value), 'location');
      if (box.name === 'size') text.textContent = I18N.t('archive.' + box.value);
    }
    for (const button of document.querySelectorAll('.tool-row button[aria-label]')) {
      button.title = button.getAttribute('aria-label');
    }
    render();
  }
  initializeFilters();
}
