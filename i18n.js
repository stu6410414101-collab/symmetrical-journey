// English labels for dynamic project views and policy dialogs.
(() => {
  const CATEGORY_MAP = {
    'ทั้งหมด': 'All',
    'ที่พักอาศัย': 'Residential',
    'คาเฟ่และร้านค้า': 'Cafe & Retail',
    'สำนักงานและห้องประชุม': 'Office & Meeting',
    'สถาบันการศึกษาและห้องสมุด': 'Education & Library'
  };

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
    "fallback.sub": "CHUAYKIT CREATION • Image coming soon",
    'policy.privacy.title': 'Privacy Policy',
    'policy.privacy.html': `
      <p>CHUAYKIT CREATION Co., Ltd. values the privacy of every website visitor and client. Information shared via LINE, email, or phone is used strictly for project consultation, cost estimation, and coordination.</p>
      <p>We do not disclose or sell your personal information to third parties unless required by law or authorized directly by you.</p>
      <p>For inquiries or requests to update your personal information, please contact chuaykit.creation@gmail.com or call +66 83-101-7805.</p>
    `,
    'policy.terms.title': 'Terms of Use',
    'policy.terms.html': `
      <p>All photographs, 3D visualizations, and content on this website are the copyright of CHUAYKIT CREATION Co., Ltd. Copying, modification, or commercial use without prior written permission is prohibited.</p>
      <p>Project details are presented to illustrate our design approach and experience. Actual scopes of work and service fees are governed by each project’s quotation and contract.</p>
    `
  };

  function t(key, values = {}) {
    return (labels[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
  }

  function localizeCategory(category) {
    return CATEGORY_MAP[category] || (/[\u0E00-\u0E7F]/.test(category) ? 'Other' : category || '');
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
