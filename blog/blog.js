let allPosts = [];

const SERIES_META = {
  BR: { name: 'Beyond Reliability', color: '#38bdf8' },
  AF: { name: 'Anatomy of Failure', color: '#ef4444' },
  AO: { name: 'Autonomous Operations', color: '#a855f7' },
  HF: { name: 'The Human Factor', color: '#f59e0b' },
  DSR: { name: 'Digital Systemic Risk', color: '#14b8a6' },
  RL: { name: 'Reliability Lab', color: '#22c55e' }
};

function inferSeries(post) {
  if (post.series) return post.series;
  const s = post.slug || '';
  if (s.includes('incident-manager') || s.includes('war-room')) return 'HF';
  if (s.includes('nginx') || s.includes('java4shell') || s.includes('microsoft-365')) return 'AF';
  if (s.includes('monocultura')) return 'DSR';
  if (s.includes('agentes-ia') || s.includes('ia-y-resiliencia')) return 'AO';
  if (s.includes('gamedays') || s.includes('openclaw')) return 'RL';
  if (s.includes('adamuz') || s.includes('mttr') || s.includes('scorecard')) return 'BR';
  return 'ARCHIVE';
}

function renderPosts(postsToRender) {
  const list = document.getElementById('post-list');
  if (!list) return;

  if (!Array.isArray(postsToRender) || postsToRender.length === 0) {
    list.innerHTML = '<div class="mono" style="color: var(--td);">Ningún artículo coincide con el filtro actual. [EOF]</div>';
    return;
  }

  const fmt = new Intl.DateTimeFormat('es-ES', { dateStyle: 'long' });

  list.innerHTML = postsToRender
    .map((post) => {
      const tags = (post.tags || []).map((t) => `<span>${t}</span>`).join('');
      const imgUrl = post.image || (post.slug === 'openclaw-desarrollo-agntico-en-el-workspace-local' ? '/blog/assets/openclaw-infografia.jpg' : `/blog/assets/${encodeURIComponent(post.slug)}.png`);
      const sId = inferSeries(post);
      const sInfo = SERIES_META[sId];
      const badgeHtml = sInfo
        ? `<span class="mono" style="color:${sInfo.color}; font-size:0.7rem; font-weight:700; letter-spacing:0.04em;">${post.episode ? post.episode + ' · ' : ''}${sInfo.name.toUpperCase()}</span>`
        : '';
      const readBadge = post.readingTime ? ` &middot; ${post.readingTime} min` : '';

      return `
        <a class="post-thumb-card glass-card reveal-up tilt-card mag-btn" href="/blog/posts/${encodeURIComponent(post.slug)}.html">
          <div class="gc-glow"></div>
          <div class="post-thumb-wrap">
            <img class="post-thumb-img" src="${imgUrl}" alt="${post.title}" loading="lazy" />
          </div>
          <div class="post-thumb-body">
            ${badgeHtml}
            <span class="mono" style="color: var(--a); font-size: 0.72rem; display: block; margin-top: 0.2rem; margin-bottom: 0.25rem;">// ${fmt.format(new Date(post.date))}${readBadge}</span>
            <h3>${post.title}</h3>
            <p>${post.excerpt || ''}</p>
            <div class="gc-tags">${tags}</div>
          </div>
        </a>
      `;
    })
    .join('');

  initializeDynamicEffects();
}

function applyFilters() {
  const q = (document.getElementById('blog-search')?.value || '').trim().toLowerCase();
  const series = document.getElementById('blog-series-filter')?.value || 'ALL';

  const filtered = allPosts.filter((post) => {
    const sId = inferSeries(post);
    if (series !== 'ALL' && sId !== series) return false;
    if (!q) return true;
    const hay = [
      post.title || '',
      post.excerpt || '',
      post.episode || '',
      sId,
      ...(post.tags || [])
    ].join(' ').toLowerCase();
    return hay.includes(q);
  });

  renderPosts(filtered);
}

async function loadPosts() {
  const list = document.getElementById('post-list');
  if (!list) return;
  list.innerHTML = '<div class="mono" style="color: var(--a);">Leyendo registros...</div>';

  const resp = await fetch('/blog/data/posts.json', { cache: 'no-store' });
  const posts = await resp.json();

  allPosts = (Array.isArray(posts) ? posts : []).sort((a, b) => new Date(b.date) - new Date(a.date));
  renderPosts(allPosts);

  document.getElementById('blog-search')?.addEventListener('input', applyFilters);
  document.getElementById('blog-series-filter')?.addEventListener('change', applyFilters);
}

function initializeDynamicEffects() {
  const list = document.getElementById('post-list');
  if (!list) return;
  const cards = list.querySelectorAll('.post-thumb-card, .gusto-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      card.style.transform = `translateY(-6px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg)`;
      card.style.transformStyle = 'preserve-3d';

      const glow = card.querySelector('.gc-glow');
      if (glow) {
        glow.style.background = `radial-gradient(circle at ${(dx + 1) * 50}% ${(dy + 1) * 50}%, rgba(249,115,22,0.1), transparent 60%)`;
        glow.style.opacity = '1';
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const glow = card.querySelector('.gc-glow');
      if (glow) glow.style.opacity = '0';
    });
  });

  const revObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('vis'), i * 50);
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.05 });

  cards.forEach(card => revObs.observe(card));
}

loadPosts().catch((err) => {
  console.error("Error al cargar posts:", err);
  const list = document.getElementById('post-list');
  if (list) {
    list.innerHTML = '<div class="mono" style="color: #ff5f57;">[ERR] No se pudieron cargar los registros.</div>';
  }
});
