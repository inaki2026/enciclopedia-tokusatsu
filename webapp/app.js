/* ============================================
   ENCICLOPEDIA TOKUSATSU - APP LOGIC
   ============================================ */

// State
let currentSection = 'home';
let currentFilter = 'all';
let currentTheme = localStorage.getItem('tokusatsu-theme') || 'dark';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.setAttribute('data-theme', currentTheme);
  renderHome();
  renderTimeline();
  renderComparison();
  renderPhrases();
  renderFranchiseSections();
});

// ============================================
// IMAGE HELPERS
// ============================================

function createPlaceholder(name, color, size = 120) {
  const initials = name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  return `<div class="placeholder-avatar" style="width:${size}px;height:${size}px;background:linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -30)} 100%);font-size:${size * 0.25}rem;">${initials}</div>`;
}

function createImageWithFallback(src, name, color, size = 120) {
  if (!src || src === '') {
    return createPlaceholder(name, color, size);
  }
  return `<img src="${src}" alt="${name}" class="character-image" style="width:${size}px;height:${size}px;" onerror="this.outerHTML=createPlaceholder('${name.replace(/'/g, "\\'")}','${color}',${size})" loading="lazy">`;
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.min(255, Math.max(0, (num >> 16) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amount));
  const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amount));
  return `#${(1 << 24 | r << 16 | g << 8 | b).toString(16).slice(1)}`;
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
}

// ============================================
// NAVIGATION
// ============================================

function showSection(section) {
  currentSection = section;

  // Hide all sections
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));

  // Show target section
  const target = document.getElementById(`section-${section}`);
  if (target) {
    target.classList.add('active');
  }

  // Update nav links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.section === section);
  });

  // Update franchise theme
  if (['kamenRider', 'superSentai', 'ultraman', 'powerRangers'].includes(section)) {
    document.documentElement.setAttribute('data-franchise', section);
  } else {
    document.documentElement.setAttribute('data-franchise', 'none');
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// THEME
// ============================================

function toggleTheme() {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('tokusatsu-theme', currentTheme);
}

// ============================================
// SEARCH
// ============================================

let searchTimeout;
function handleSearch(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    if (query.length < 2) {
      if (currentSection === 'search') {
        showSection('home');
      }
      return;
    }
    performSearch(query);
  }, 300);
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  const query = document.getElementById('searchInput').value;
  if (query.length >= 2) {
    performSearch(query);
  }
}

function performSearch(query) {
  const results = [];
  const q = query.toLowerCase();

  const data = ENCYCLOPEDIA_DATA;

  // Search in Kamen Rider
  if (currentFilter === 'all' || currentFilter === 'kamenRider') {
    data.franchises.kamenRider.eras.forEach(era => {
      era.series.forEach(series => {
        if (series.name.toLowerCase().includes(q) || series.rider.toLowerCase().includes(q)) {
          results.push({
            type: 'series',
            franchise: 'kamenRider',
            franchiseName: 'Kamen Rider',
            title: series.name,
            meta: `Rider: ${series.rider} | Año: ${series.year} | Episodios: ${series.episodes}`,
            era: era.name,
            image: series.image || '',
            color: series.color || '#e94560'
          });
        }
      });
    });
    data.franchises.kamenRider.villains.showa.forEach(v => {
      if (v.toLowerCase().includes(q)) {
        results.push({ type: 'villain', franchise: 'kamenRider', franchiseName: 'Kamen Rider', title: v, meta: 'Villano - Era Showa' });
      }
    });
    data.franchises.kamenRider.villains.heisei.forEach(v => {
      if (v.toLowerCase().includes(q)) {
        results.push({ type: 'villain', franchise: 'kamenRider', franchiseName: 'Kamen Rider', title: v, meta: 'Villano - Era Heisei' });
      }
    });
    data.franchises.kamenRider.villains.reiwa.forEach(v => {
      if (v.toLowerCase().includes(q)) {
        results.push({ type: 'villain', franchise: 'kamenRider', franchiseName: 'Kamen Rider', title: v, meta: 'Villano - Era Reiwa' });
      }
    });
  }

  // Search in Super Sentai
  if (currentFilter === 'all' || currentFilter === 'superSentai') {
    data.franchises.superSentai.series.forEach(series => {
      if (series.name.toLowerCase().includes(q) || series.team.toLowerCase().includes(q)) {
        results.push({
          type: 'series',
          franchise: 'superSentai',
          franchiseName: 'Super Sentai',
          title: series.name,
          meta: `Equipo: ${series.team} | Año: ${series.year} | Episodios: ${series.episodes}`,
          image: series.image || '',
          color: series.color || '#e94560'
        });
      }
    });
    data.franchises.superSentai.rollCalls.forEach(rc => {
      if (rc.series.toLowerCase().includes(q) || rc.call.toLowerCase().includes(q)) {
        results.push({
          type: 'rollCall',
          franchise: 'superSentai',
          franchiseName: 'Super Sentai',
          title: `Roll Call: ${rc.series}`,
          meta: `"${rc.call}"`
        });
      }
    });
  }

  // Search in Ultraman
  if (currentFilter === 'all' || currentFilter === 'ultraman') {
    data.franchises.ultraman.ultraBrothers.forEach(hero => {
      if (hero.name.toLowerCase().includes(q)) {
        results.push({
          type: 'hero',
          franchise: 'ultraman',
          franchiseName: 'Ultraman',
          title: hero.name,
          meta: `Año: ${hero.year} | Episodios: ${hero.episodes}`,
          image: hero.image || '',
          color: hero.color || '#e43f5a'
        });
      }
    });
    data.franchises.ultraman.modernHeroes.forEach(hero => {
      if (hero.name.toLowerCase().includes(q) || hero.concept.toLowerCase().includes(q)) {
        results.push({
          type: 'hero',
          franchise: 'ultraman',
          franchiseName: 'Ultraman',
          title: hero.name,
          meta: `Año: ${hero.year} | Concepto: ${hero.concept}`,
          image: hero.image || '',
          color: hero.color || '#e43f5a'
        });
      }
    });
    data.franchises.ultraman.kaiju.forEach(k => {
      if (k.name.toLowerCase().includes(q) || k.description.toLowerCase().includes(q)) {
        results.push({
          type: 'kaiju',
          franchise: 'ultraman',
          franchiseName: 'Ultraman',
          title: k.name,
          meta: k.description,
          image: k.image || '',
          color: k.color || '#8b4513'
        });
      }
    });
  }

  // Search in Power Rangers
  if (currentFilter === 'all' || currentFilter === 'powerRangers') {
    data.franchises.powerRangers.seasons.forEach(season => {
      if (season.name.toLowerCase().includes(q) || season.source.toLowerCase().includes(q)) {
        results.push({
          type: 'season',
          franchise: 'powerRangers',
          franchiseName: 'Power Rangers',
          title: season.name,
          meta: `Fuente: ${season.source} | Año: ${season.year} | Era: ${season.era}`,
          image: season.image || '',
          color: season.color || '#e94560'
        });
      }
    });
    data.franchises.powerRangers.morphCalls.forEach(mc => {
      if (mc.season.toLowerCase().includes(q) || mc.call.toLowerCase().includes(q)) {
        results.push({
          type: 'morphCall',
          franchise: 'powerRangers',
          franchiseName: 'Power Rangers',
          title: `Morph Call: ${mc.season}`,
          meta: `"${mc.call}"`
        });
      }
    });
  }

  // Search in phrases
  if (currentFilter === 'all') {
    data.iconicPhrases.forEach(phrase => {
      if (phrase.phrase.toLowerCase().includes(q) || phrase.character.toLowerCase().includes(q)) {
        const franchiseNames = { kamenRider: 'Kamen Rider', superSentai: 'Super Sentai', ultraman: 'Ultraman', powerRangers: 'Power Rangers' };
        results.push({
          type: 'phrase',
          franchise: phrase.franchise,
          franchiseName: franchiseNames[phrase.franchise],
          title: `"${phrase.phrase}"`,
          meta: `${phrase.context} - ${phrase.character}`
        });
      }
    });
  }

  // Search in fun facts
  if (currentFilter === 'all') {
    data.funFacts.forEach(fact => {
      if (fact.toLowerCase().includes(q)) {
        results.push({
          type: 'funFact',
          franchise: 'all',
          franchiseName: 'General',
          title: 'Dato Curioso',
          meta: fact
        });
      }
    });
  }

  displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
  const container = document.getElementById('searchResults');
  const header = document.getElementById('searchResultsHeader');

  header.textContent = `${results.length} resultado(s) para "${query}"`;

  if (results.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <div class="no-results-text">No se encontraron resultados para "${query}"</div>
      </div>
    `;
  } else {
    const franchiseColors = {
      kamenRider: '#e94560',
      superSentai: '#0f3460',
      ultraman: '#e43f5a',
      powerRangers: '#e94560'
    };

    container.innerHTML = results.map(result => {
      const tagClass = {
        kamenRider: 'tag-kr',
        superSentai: 'tag-ss',
        ultraman: 'tag-ur',
        powerRangers: 'tag-pr',
        all: 'tag-kr'
      }[result.franchise] || 'tag-kr';

      const color = result.color || franchiseColors[result.franchise] || '#e94560';
      const imageHtml = result.image 
        ? createImageWithFallback(result.image, result.title, color, 60)
        : `<div class="search-result-placeholder" style="background:linear-gradient(135deg, ${color} 0%, ${adjustColor(color, -30)} 100%);">${getInitials(result.title)}</div>`;

      return `
        <div class="search-result-item" onclick="navigateToResult('${result.franchise}')">
          <div class="search-result-with-image">
            ${imageHtml}
            <div>
              <span class="tag ${tagClass}">${result.franchiseName}</span>
              <div class="search-result-title">${result.title}</div>
              <div class="search-result-meta">${result.meta}</div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  // Show search section
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.getElementById('section-search').classList.add('active');
}

function navigateToResult(franchise) {
  if (['kamenRider', 'superSentai', 'ultraman', 'powerRangers'].includes(franchise)) {
    showSection(franchise);
  } else {
    showSection('home');
  }
}

// ============================================
// HOME RENDERING
// ============================================

function renderHome() {
  renderFunFacts();
  renderFranchiseCards();
}

function renderFunFacts() {
  const grid = document.getElementById('funFactsGrid');
  const icons = ['🎯', '🏆', '🎬', '💰', '🎭', '⏱️', '🎬', '🥊', '📺', '🌏'];

  grid.innerHTML = ENCYCLOPEDIA_DATA.funFacts.map((fact, i) => `
    <div class="fun-fact-card">
      <div class="fun-fact-icon">${icons[i] || '⭐'}</div>
      <div class="fun-fact-text">${fact}</div>
    </div>
  `).join('');
}

function renderFranchiseCards() {
  const grid = document.getElementById('franchiseGrid');
  const franchises = ENCYCLOPEDIA_DATA.franchises;

  const cards = [
    { ...franchises.kamenRider, icon: '🦏', color: 'var(--kr-primary)', bgColor: '#e94560' },
    { ...franchises.superSentai, icon: '⚔️', color: 'var(--ss-primary)', bgColor: '#0f3460' },
    { ...franchises.ultraman, icon: '🌟', color: 'var(--ur-primary)', bgColor: '#e43f5a' },
    { ...franchises.powerRangers, icon: '⚡', color: 'var(--pr-primary)', bgColor: '#e94560' }
  ];

  grid.innerHTML = cards.map(f => `
    <div class="franchise-card" data-franchise="${f.id}" onclick="showSection('${f.id}')">
      <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;">
        ${createPlaceholder(f.name, f.bgColor, 80)}
        <div>
          <div class="franchise-card-title">${f.name}</div>
          <div class="franchise-card-subtitle">${f.nameJp} | ${f.startYear} - Presente</div>
        </div>
      </div>
      <div class="franchise-card-description">${f.description}</div>
      <div class="franchise-card-stats">
        <div class="stat">
          <div class="stat-value" style="color: ${f.color}">${f.totalSeries}+</div>
          <div class="stat-label">Series</div>
        </div>
        <div class="stat">
          <div class="stat-value" style="color: ${f.color}">${f.startYear}</div>
          <div class="stat-label">Inicio</div>
        </div>
        <div class="stat">
          <div class="stat-value" style="color: ${f.color}">✅</div>
          <div class="stat-label">Activo</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ============================================
// FRANCHISE SECTIONS
// ============================================

function renderFranchiseSections() {
  renderKamenRider();
  renderSuperSentai();
  renderUltraman();
  renderPowerRangers();
}

function renderKamenRider() {
  const container = document.getElementById('kamenRiderContent');
  const kr = ENCYCLOPEDIA_DATA.franchises.kamenRider;

  let erasHTML = kr.eras.map(era => `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">📜</span>
        Era ${era.name} (${era.years})
      </div>
      <div>
        ${era.series.map(s => `
          <div class="series-card-with-image">
            ${createImageWithFallback(s.image, s.name, s.color || '#e94560', 80)}
            <div class="series-card-info">
              <div class="series-card-name">${s.name}</div>
              <div class="series-card-rider">${s.rider}</div>
              <div class="series-card-meta">
                <span>${s.year}</span>
                <span>${s.episodes} episodios</span>
              </div>
              ${renderCharacterButtons('kamenRider', s.name, s.color || '#e94560')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');

  let villainsHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">💀</span>
        Villanos Principales
      </div>
      <div style="margin-bottom: 1rem;">
        <strong>Era Showa:</strong><br>
        ${kr.villains.showa.map(v => `<span class="tag tag-kr">${v}</span>`).join(' ')}
      </div>
      <div style="margin-bottom: 1rem;">
        <strong>Era Heisei:</strong><br>
        ${kr.villains.heisei.map(v => `<span class="tag tag-kr">${v}</span>`).join(' ')}
      </div>
      <div>
        <strong>Era Reiwa:</strong><br>
        ${kr.villains.reiwa.map(v => `<span class="tag tag-kr">${v}</span>`).join(' ')}
      </div>
    </div>
  `;

  let moviesHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">🎬</span>
        Películas Principales
      </div>
      <ul class="movie-list">
        ${kr.movies.map(m => `
          <li class="movie-item">
            <span class="movie-icon">🎥</span>
            ${m}
          </li>
        `).join('')}
      </ul>
    </div>
  `;

  container.innerHTML = erasHTML + villainsHTML + moviesHTML;
}

function renderSuperSentai() {
  const container = document.getElementById('superSentaiContent');
  const ss = ENCYCLOPEDIA_DATA.franchises.superSentai;

  let seriesHTML = `
    <div class="content-card full-width-card">
      <div class="content-card-title">
        <span class="content-card-icon">📋</span>
        Lista de Series (${ss.series.length} series)
      </div>
      <div>
        ${ss.series.map(s => `
          <div class="series-card-with-image">
            ${createImageWithFallback(s.image, s.name, s.color || '#e94560', 80)}
            <div class="series-card-info">
              <div class="series-card-name">${s.name}</div>
              <div class="series-card-rider">${s.team}</div>
              <div class="series-card-meta">
                <span>${s.year}</span>
                <span>${s.episodes} episodios</span>
              </div>
              ${renderCharacterButtons('superSentai', s.name, s.color || '#e94560')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  let rollCallsHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">🗣️</span>
        Roll Calls por Temporada
      </div>
      <ul class="series-list">
        ${ss.rollCalls.map(rc => `
          <li class="series-item">
            <span class="series-name">${rc.series}</span>
            <div class="series-meta">
              <span style="font-style: italic;">"${rc.call}"</span>
            </div>
          </li>
        `).join('')}
      </ul>
    </div>
  `;

  container.innerHTML = seriesHTML + rollCallsHTML;
}

function renderUltraman() {
  const container = document.getElementById('ultramanContent');
  const ur = ENCYCLOPEDIA_DATA.franchises.ultraman;

  let brothersHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">👨‍👦</span>
        Los Ultra Brothers
      </div>
      <div>
        ${ur.ultraBrothers.map(hero => `
          <div class="hero-card">
            ${createImageWithFallback(hero.image, hero.name, hero.color || '#e43f5a', 80)}
            <div class="series-card-info">
              <div class="series-card-name">${hero.name}</div>
              <div class="series-card-meta">
                <span>${hero.year}</span>
                <span>${hero.episodes} episodios</span>
              </div>
              ${renderCharacterButtons('ultraman', hero.name, hero.color || '#e43f5a')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  let modernHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">🚀</span>
        Ultra Heroes Modernos
      </div>
      <div>
        ${ur.modernHeroes.map(hero => `
          <div class="hero-card">
            ${createImageWithFallback(hero.image, hero.name, hero.color || '#e43f5a', 80)}
            <div class="series-card-info">
              <div class="series-card-name">${hero.name}</div>
              <div class="series-card-meta">
                <span>${hero.year}</span>
                <span>${hero.concept}</span>
              </div>
              ${renderCharacterButtons('ultraman', hero.name, hero.color || '#e43f5a')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  let kaijuHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">🐉</span>
        Kaiju Icónicos
      </div>
      <div>
        ${ur.kaiju.map(k => `
          <div class="kaiju-card">
            ${createImageWithFallback(k.image, k.name, k.color || '#8b4513', 70)}
            <div class="series-card-info">
              <div class="series-card-name">${k.name}</div>
              <div class="series-card-meta">
                <span>${k.description}</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.innerHTML = brothersHTML + modernHTML + kaijuHTML;
}

function renderPowerRangers() {
  const container = document.getElementById('powerRangersContent');
  const pr = ENCYCLOPEDIA_DATA.franchises.powerRangers;

  let seasonsHTML = `
    <div class="content-card full-width-card">
      <div class="content-card-title">
        <span class="content-card-icon">📺</span>
        Temporadas (${pr.seasons.length} series)
      </div>
      <div>
        ${pr.seasons.map(s => `
          <div class="series-card-with-image">
            ${createImageWithFallback(s.image, s.name, s.color || '#e94560', 80)}
            <div class="series-card-info">
              <div class="series-card-name">${s.name}</div>
              <div class="series-card-meta">
                <span>Fuente: ${s.source}</span>
                <span>${s.year}</span>
                <span class="tag tag-pr">${s.era}</span>
              </div>
              ${renderCharacterButtons('powerRangers', s.name, s.color || '#e94560')}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  let differencesHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">🔄</span>
        Diferencias con Super Sentai
      </div>
      <ul class="series-list">
        ${pr.differences.map(d => `
          <li class="series-item">
            <span class="series-name">${d.aspect}</span>
            <div class="series-meta">
              <span style="color: var(--ss-primary)">SS: ${d.sentai}</span>
              <span style="color: var(--pr-primary)">PR: ${d.rangers}</span>
            </div>
          </li>
        `).join('')}
      </ul>
    </div>
  `;

  let morphCallsHTML = `
    <div class="content-card">
      <div class="content-card-title">
        <span class="content-card-icon">🗣️</span>
        Morphin Calls
      </div>
      <ul class="series-list">
        ${pr.morphCalls.map(mc => `
          <li class="series-item">
            <span class="series-name">${mc.season}</span>
            <div class="series-meta">
              <span style="font-style: italic;">"${mc.call}"</span>
            </div>
          </li>
        `).join('')}
      </ul>
    </div>
  `;

  container.innerHTML = seasonsHTML + differencesHTML + morphCallsHTML;
}

// ============================================
// TIMELINE
// ============================================

function renderTimeline() {
  const container = document.getElementById('timelineContainer');
  const timeline = ENCYCLOPEDIA_DATA.timeline;

  // Sort by year
  const sorted = [...timeline].sort((a, b) => a.year - b.year);

  const franchiseNames = {
    kamenRider: 'Kamen Rider',
    superSentai: 'Super Sentai',
    ultraman: 'Ultraman',
    powerRangers: 'Power Rangers'
  };

  const timelineHTML = sorted.map(item => `
    <div class="timeline-item">
      <div class="timeline-dot" data-franchise="${item.franchise}"></div>
      <div class="timeline-year" style="color: var(--${item.franchise === 'kamenRider' ? 'kr' : item.franchise === 'superSentai' ? 'ss' : item.franchise === 'ultraman' ? 'ur' : 'pr'}-primary)">${item.year}</div>
      <div class="timeline-event">${item.event}</div>
      <div class="timeline-franchise">
        <span class="tag tag-${item.franchise === 'kamenRider' ? 'kr' : item.franchise === 'superSentai' ? 'ss' : item.franchise === 'ultraman' ? 'ur' : 'pr'}">${franchiseNames[item.franchise]}</span>
      </div>
    </div>
  `).join('');

  // Keep the line, add items after it
  container.innerHTML = '<div class="timeline-line"></div>' + timelineHTML;
}

// ============================================
// COMPARISON
// ============================================

function renderComparison() {
  const container = document.getElementById('comparisonContent');
  const comparisons = ENCYCLOPEDIA_DATA.comparisons;

  const tableHTML = `
    <table class="comparison-table">
      <thead>
        <tr>
          <th>Aspecto</th>
          <th>🦏 Kamen Rider</th>
          <th>⚔️ Super Sentai</th>
          <th>🌟 Ultraman</th>
          <th>⚡ Power Rangers</th>
        </tr>
      </thead>
      <tbody>
        ${comparisons.map(c => `
          <tr>
            <td>${c.aspect}</td>
            <td>${c.kr}</td>
            <td>${c.ss}</td>
            <td>${c.ur}</td>
            <td>${c.pr}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;

  container.innerHTML = tableHTML;
}

// ============================================
// PHRASES
// ============================================

function renderPhrases() {
  const grid = document.getElementById('phrasesGrid');
  const phrases = ENCYCLOPEDIA_DATA.iconicPhrases;

  const franchiseNames = {
    kamenRider: 'Kamen Rider',
    superSentai: 'Super Sentai',
    ultraman: 'Ultraman',
    powerRangers: 'Power Rangers'
  };

  const franchiseColors = {
    kamenRider: 'var(--kr-primary)',
    superSentai: 'var(--ss-primary)',
    ultraman: 'var(--ur-primary)',
    powerRangers: 'var(--pr-primary)'
  };

  grid.innerHTML = phrases.map(p => `
    <div class="phrase-card">
      <div class="phrase-franchise">${franchiseNames[p.franchise]}</div>
      <div class="phrase-text" style="color: ${franchiseColors[p.franchise]}">"${p.phrase}"</div>
      <div class="phrase-context">${p.context}</div>
      <div class="phrase-character">- ${p.character}</div>
    </div>
  `).join('');
}

// ============================================
// CHARACTER BUTTONS & MODAL
// ============================================

function getCharactersForSeries(franchise, seriesName) {
  if (!CHARACTERS_DATA[franchise]) return null;
  for (const [key, chars] of Object.entries(CHARACTERS_DATA[franchise])) {
    if (seriesName.includes(key) || key.includes(seriesName) || seriesName === key) {
      return chars;
    }
  }
  return null;
}

function renderCharacterButtons(franchise, seriesName, seriesColor) {
  const chars = getCharactersForSeries(franchise, seriesName);
  if (!chars || chars.length === 0) return '';

  return `
    <div class="character-buttons">
      ${chars.map((c, i) => `
        <button class="character-btn" style="--btn-color: ${c.color || seriesColor}" onclick="openCharacterModal('${franchise}','${seriesName.replace(/'/g, "\\'")}',${i})">
          <span class="character-btn-avatar" style="background: linear-gradient(135deg, ${c.color || seriesColor}, ${adjustColor(c.color || seriesColor, -30)});">
            ${createImageWithFallback(c.image, c.name, c.color || seriesColor, 32).includes('<img') 
              ? `<img src="${c.image}" style="width:32px;height:32px;border-radius:50%;object-fit:cover;" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span style="display:none;width:32px;height:32px;border-radius:50%;align-items:center;justify-content:center;font-size:12px;color:#fff;font-weight:700;">${getInitials(c.name)}</span>`
              : `<span style="width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;color:#fff;font-weight:700;">${getInitials(c.name)}</span>`
            }
          </span>
          <span class="character-btn-name">${c.name}</span>
          <span class="character-btn-role">${c.role}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function openCharacterModal(franchise, seriesName, index) {
  const chars = getCharactersForSeries(franchise, seriesName);
  if (!chars || !chars[index]) return;
  const c = chars[index];

  const modal = document.getElementById('characterModal');
  const modalBody = document.getElementById('modalBody');

  const franchiseColor = {
    kamenRider: 'var(--kr-primary)',
    superSentai: 'var(--ss-primary)',
    ultraman: 'var(--ur-primary)',
    powerRangers: 'var(--pr-primary)'
  }[franchise] || 'var(--kr-primary)';

  modalBody.innerHTML = `
    <div class="modal-header" style="background: linear-gradient(135deg, ${c.color || '#e94560'} 0%, ${adjustColor(c.color || '#e94560', -40)} 100%);">
      <div class="modal-character-image">
        ${c.image ? `<img src="${c.image}" alt="${c.name}" onerror="this.outerHTML=createPlaceholder('${c.name.replace(/'/g, "\\'")}','${c.color || '#e94560'}',120)">` : createPlaceholder(c.name, c.color || '#e94560', 120)}
      </div>
      <div class="modal-character-info">
        <h2 class="modal-character-name">${c.name}</h2>
        <div class="modal-character-role">${c.role}</div>
      </div>
    </div>
    <div class="modal-content-body">
      <div class="modal-detail-row">
        <span class="modal-detail-label">Serie</span>
        <span class="modal-detail-value">${seriesName}</span>
      </div>
      <div class="modal-detail-row">
        <span class="modal-detail-label">Franquicia</span>
        <span class="modal-detail-value" style="color: ${franchiseColor};">${franchise === 'kamenRider' ? 'Kamen Rider' : franchise === 'superSentai' ? 'Super Sentai' : franchise === 'ultraman' ? 'Ultraman' : 'Power Rangers'}</span>
      </div>
      <div class="modal-description">
        <h3>Descripción</h3>
        <p>${c.description}</p>
      </div>
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCharacterModal() {
  const modal = document.getElementById('characterModal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCharacterModal();
});
