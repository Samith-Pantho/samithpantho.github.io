const allProjects = [
  ...projects.enterprise.map((p) => ({ ...p, type: 'enterprise' })),
  ...projects.self.map((p) => ({ ...p, type: 'self' })),
  ...(projects.university || []).map((p) => ({ ...p, type: 'university' })),
];

const badgeLabel = (type) => ({ enterprise: 'Enterprise', self: 'Self Project', university: 'University Project' }[type] || 'Project');
const badgeClass = (type) => ({ enterprise: 'tag-accent', self: 'tag-accent-2', university: 'tag-neutral' }[type] || 'tag-accent');
const heroIconFor = (type) => ({ enterprise: 'ph-bank', self: 'ph-laptop', university: 'ph-graduation-cap' }[type] || 'ph-laptop');

function cmykNum(value, extraClass = '') {
  return `<div class="cmyk-num ${extraClass}">
    <span class="paper">${value}</span>
    <span class="plate plate-c" aria-hidden="true">${value}</span>
    <span class="plate plate-m" aria-hidden="true">${value}</span>
    <span class="plate plate-y" aria-hidden="true">${value}</span>
  </div>`;
}

/* ---------- navigation ---------- */
function initNav() {
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  links.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- home page ---------- */
function initHeroSlider() {
  const slider = document.getElementById('heroSlider');
  if (!slider || !allProjects.length) return;

  const iconEl = document.getElementById('heroIcon');
  const badgeEl = document.getElementById('heroBadge');
  const titleEl = document.getElementById('heroTitle');
  const blurbEl = document.getElementById('heroBlurb');
  const openEl = document.getElementById('heroOpen');
  const countEl = document.getElementById('heroCount');
  const prevEl = document.getElementById('heroPrev');
  const nextEl = document.getElementById('heroNext');
  let index = 0;
  let timer = null;

  function blurbFor(p) {
    return p.description.length > 90 ? p.description.slice(0, 90).trim() + '…' : p.description;
  }

  function render() {
    const p = allProjects[index];
    iconEl.className = `ph-duotone ${heroIconFor(p.type)}`;
    badgeEl.textContent = badgeLabel(p.type);
    badgeEl.className = `tag ${badgeClass(p.type)}`;
    titleEl.textContent = p.title;
    blurbEl.textContent = blurbFor(p);
    openEl.href = `projects.html?open=${encodeURIComponent(p.id)}`;
    countEl.textContent = `${index + 1} / ${allProjects.length}`;
  }

  function step(delta) {
    index = (index + delta + allProjects.length) % allProjects.length;
    render();
  }

  function restartAutoplay() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => step(1), 3500);
  }

  prevEl.addEventListener('click', () => {
    step(-1);
    restartAutoplay();
  });
  nextEl.addEventListener('click', () => {
    step(1);
    restartAutoplay();
  });

  if (allProjects.length < 2) {
    prevEl.hidden = true;
    nextEl.hidden = true;
  }

  render();
  slider.hidden = false;
  restartAutoplay();
}

function initSkills() {
  const grid = document.getElementById('skillsGrid');
  if (!grid) return;
  grid.innerHTML = skillGroups
    .map(
      (grp) => `
      <div class="card elev-sm">
        <div class="card-kicker">${grp.title}</div>
        <div class="skill-chips">
          ${grp.items.map((it) => `<span class="tag tag-outline"><i class="ph-duotone ${it.icon}"></i>${it.label}</span>`).join('')}
        </div>
      </div>
    `
    )
    .join('');
}

/* ---------- project detail rendering (shared) ---------- */
function renderDetailHtml(proj, { showBack }) {
  const featureCategories = Object.entries(proj.features || {}).map(([name, cat]) => ({ name, icon: cat.icon, groups: cat.features }));
  const hasImpact = !!(proj.impact && proj.impact.length);

  return `
    ${showBack ? `<a href="javascript:void(0)" class="btn btn-ghost detail-back" id="detailBack"><i class="ph-duotone ph-arrow-left"></i> Back to Projects</a>` : ''}

    <h6 class="detail-kicker">${badgeLabel(proj.type)} Project</h6>
    <h1>${proj.title}</h1>
    <p class="detail-lead">${proj.description}</p>

    ${proj.backstory ? `<blockquote class="detail-backstory"><i class="ph-duotone ph-quotes"></i> ${proj.backstory}</blockquote>` : ''}

    <div class="detail-meta-grid">
      <div><div class="detail-meta-label">My Role</div><div class="detail-meta-value">${proj.role}</div></div>
      <div><div class="detail-meta-label">Timeline</div><div class="detail-meta-value">${proj.timeline}</div></div>
      <div><div class="detail-meta-label">Platform</div><div class="detail-meta-value">${proj.platform}</div></div>
      <div><div class="detail-meta-label">Client</div><div class="detail-meta-value">${proj.client}</div></div>
    </div>

    <div class="detail-body">
      <h3>Objective</h3><p>${proj.objective}</p>
      <h3>The Problem</h3><p>${proj.problem}</p>
      <h3>Solution</h3><p>${proj.solution}</p>
    </div>

    <h3>Technologies Used</h3>
    <div class="detail-tech-list">
      ${proj.technologies.map((t) => `<span class="tag tag-accent">${t}</span>`).join('')}
    </div>

    <h3>Key Features</h3>
    <div class="feature-categories">
      ${featureCategories
        .map(
          (cat) => `
        <div>
          <div class="feature-cat-head"><i class="ph-duotone ${cat.icon}"></i><h4>${cat.name}</h4></div>
          <div class="feature-groups">
            ${cat.groups
              .map(
                (grp) => `
              <div class="card feature-group">
                <div class="feature-group-head"><i class="ph-duotone ${grp.icon}"></i><div class="card-title">${grp.title}</div></div>
                <ul>${grp.items.map((item) => `<li>${item}</li>`).join('')}</ul>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `
        )
        .join('')}
    </div>

    ${
      hasImpact
        ? `
      <div class="impact-section">
        <h3>Impact &amp; Results</h3>
        <div class="impact-grid">
          ${proj.impact
            .map(
              (imp) => `
            <div>
              ${cmykNum(imp.value)}
              <div class="impact-text">${imp.text}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `
        : ''
    }

    ${
      proj.publication
        ? `<div class="detail-body" style="margin-bottom: var(--space-4);"><h3>Publication</h3><p>${proj.publication}</p></div>`
        : ''
    }

    ${
      proj.github
        ? `<a href="${proj.github}" target="_blank" rel="noopener" class="btn btn-secondary" style="margin-bottom: var(--space-8);"><i class="ph-duotone ph-github-logo"></i> View on GitHub</a>`
        : ''
    }
  `;
}

/* ---------- projects list/detail page ---------- */
function initProjectsPage() {
  const grid = document.getElementById('projectGrid');
  const listEl = document.getElementById('projectList');
  const detailEl = document.getElementById('projectDetail');
  if (!grid || !listEl || !detailEl) return;

  let filter = 'all';

  function renderGrid() {
    const filtered = allProjects.filter((p) => filter === 'all' || p.type === filter);
    grid.innerHTML = filtered
      .map(
        (p) => `
      <div class="card elev-sm proj-card" data-id="${p.id}">
        <div class="proj-card-top"><span class="tag ${badgeClass(p.type)}">${badgeLabel(p.type)}</span></div>
        <div class="card-title">${p.title}</div>
        <p class="card-body">${p.description}</p>
        <div class="proj-card-tech">
          ${p.technologies.slice(0, 3).map((t) => `<span class="tag tag-neutral">${t}</span>`).join('')}
        </div>
        <div class="card-meta"><i class="ph-duotone ph-user"></i>${p.role}</div>
      </div>
    `
      )
      .join('');

    grid.querySelectorAll('.proj-card').forEach((card) => {
      card.addEventListener('click', () => openDetail(card.dataset.id));
    });
  }

  function openDetail(id) {
    const proj = allProjects.find((p) => p.id === id);
    if (!proj) return;
    listEl.hidden = true;
    detailEl.hidden = false;
    detailEl.innerHTML = renderDetailHtml(proj, { showBack: true });
    document.getElementById('detailBack').addEventListener('click', closeDetail);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeDetail() {
    detailEl.hidden = true;
    listEl.hidden = false;
    detailEl.innerHTML = '';
    history.replaceState(null, '', 'projects.html');
  }

  document.querySelectorAll('input[name="filter"]').forEach((input) => {
    input.addEventListener('change', () => {
      filter = input.value;
      renderGrid();
    });
  });

  renderGrid();

  const openId = new URLSearchParams(location.search).get('open');
  if (openId) openDetail(openId);
}

/* ---------- standalone project-detail.html ---------- */
function initStandaloneDetailPage() {
  const detailEl = document.getElementById('projectDetail');
  if (!detailEl || document.getElementById('projectGrid')) return;

  const params = new URLSearchParams(location.search);
  const id = params.get('id') || params.get('open');
  const proj = id ? allProjects.find((p) => p.id === id) : null;

  if (!proj) {
    detailEl.innerHTML = `
      <p class="text-muted">No project selected.</p>
      <a href="projects.html" class="btn btn-secondary"><i class="ph-duotone ph-arrow-left"></i> Back to Projects</a>
    `;
    return;
  }

  detailEl.innerHTML = renderDetailHtml(proj, { showBack: false });
  const back = document.createElement('a');
  back.href = 'projects.html';
  back.className = 'btn btn-ghost detail-back';
  back.innerHTML = '<i class="ph-duotone ph-arrow-left"></i> Back to Projects';
  detailEl.prepend(back);
}

/* ---------- hobbies page ---------- */
function initHobbiesPage() {
  const genreRow = document.getElementById('genreRow');
  if (!genreRow) return;

  genreRow.innerHTML = bookGenres.map((g) => `<span class="tag tag-accent-2">${g}</span>`).join('');

  document.getElementById('bengaliList').innerHTML = bengaliBooks
    .map((b) => `<li class="bengali">${b}</li>`)
    .join('');
  document.getElementById('internationalList').innerHTML = internationalBooks
    .map((b) => `<li>${b}</li>`)
    .join('');

  const galleryGrid = document.getElementById('galleryGrid');
  galleryGrid.innerHTML = galleryImages
    .map((img) => `<figure class="halftone"><img src="${img.src}" alt="${img.alt}" loading="lazy"></figure>`)
    .join('');

  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  galleryGrid.querySelectorAll('figure').forEach((fig) => {
    fig.addEventListener('click', () => {
      const img = fig.querySelector('img');
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modal.classList.add('active');
    });
  });
  document.getElementById('imageModalClose').addEventListener('click', () => modal.classList.remove('active'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
  });
}

/* ---------- about page ---------- */
function initAboutPage() {
  const expList = document.getElementById('expList');
  if (!expList) return;

  expList.innerHTML = experience
    .map(
      (job) => `
    <div class="exp-item">
      <div class="exp-date">${job.date}</div>
      <h3>${job.org}</h3>
      <div class="exp-role">${job.role}</div>
      <p>${job.desc}</p>
    </div>
  `
    )
    .join('');

  document.getElementById('expertiseChips').innerHTML = expertiseTags
    .map((t) => `<span class="tag tag-accent">${t}</span>`)
    .join('');

  document.getElementById('eduList').innerHTML = education
    .map(
      (ed) => `
    <div class="edu-item">
      <div class="edu-date">${ed.date}</div>
      <h4>${ed.title}</h4>
      <p>${ed.org}</p>
    </div>
  `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initHeroSlider();
  initSkills();
  initProjectsPage();
  initStandaloneDetailPage();
  initHobbiesPage();
  initAboutPage();
});
