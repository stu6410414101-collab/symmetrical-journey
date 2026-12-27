// Shared navigation for the four pages.
(() => {
  const header = document.getElementById('navbar');
  const menu = document.getElementById('navMenu');
  const toggle = document.getElementById('hamburgerBtn');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Toggle navigation menu');
    menu.dispatchEvent(new Event('menuchange'));
  }

  toggle.addEventListener('click', event => {
    setMenu(!menu.classList.contains('open'));
    if (!event.detail && menu.classList.contains('open')) menu.querySelector('a').focus();
  });
  menu.addEventListener('click', event => {
    if (event.target.closest('a') && menu.classList.contains('open')) setMenu(false);
  });
  document.addEventListener('click', event => {
    if (menu.classList.contains('open') && !toggle.contains(event.target) && !menu.contains(event.target)) {
      setMenu(false);
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (window.I18N || !['index', 'works'].includes(document.body.dataset.page)) return;

  // Fallback for project views if i18n.js fails to load.
  const labels = {
    "hero.dotAria": "Go to slide {n}",
    "archive.small": "Under 100 m²",
    "archive.medium": "100–199 m²",
    "archive.large": "200 m² and above",
    "archive.count": "{n} projects",
    "archive.removeFilter": "Remove filter {label}",
    "archive.empty": "No projects match these filters.",
    "modal.galleryAria": "View full-size image: {caption}",
    "modal.coverSuffix": " — Cover",
    "fallback.sub": "CHUAYKIT CREATION • Image coming soon"
  };

  function t(key, values = {}) {
    return (labels[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
  }

  function localizeCategory(category) {
    return /[ก-๙]/.test(category) ? 'Projects' : category;
  }

  function localizeField(project, field) {
    if (field === 'year') return project.year;
    return project[field + 'En'] || (field === 'title' ? project.id : '');
  }

  function localizeCaption(item, project) {
    return item?.captionEn || localizeField(project, 'title');
  }

  window.I18N = { t, localizeCategory, localizeField, localizeCaption };
})();
