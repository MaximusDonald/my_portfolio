/* Portfolio Donald Chogou — interactions (langue, projets, réseau de compétences, parcours). */
(function () {
  'use strict';

  const I18N = {
    fr: {
      'nav.projects': 'Réalisations', 'nav.network': 'Réseau', 'nav.notes': 'Carnet',
      'notes.title': 'Carnet', 'notes.lead': 'Ce qu’un projet m’a appris, sous forme de démo. Au DataTour, la fraude ne touchait qu’une petite partie des transactions : voici pourquoi l’exactitude ne veut rien dire dans ce cas, et ce que mesure la PR-AUC.',
      'notes.q': 'Déplacez le seuil : à partir de quel score une transaction devient-elle suspecte ?',
      'notes.take': 'Un modèle qui répond toujours « légitime » obtient 98 % d’exactitude sans détecter une seule fraude. La PR-AUC, elle, vaut 0,02 pour un modèle au hasard : c’est la part de fraudes. Chaque point gagné au-dessus montre que le modèle trouve vraiment les fraudes.',
      'hero.recruiter': 'Version recruteur : une page, sans animation', 'nav.path': 'Parcours', 'nav.about': 'À propos',
      'side.role1': 'Étudiant en IA · Développeur full-stack',
      'side.role2': 'NLP · Agents & RAG · Vision',
      'side.school': 'IFRI, Université d’Abomey-Calavi',
      'cv.preview': 'Aperçu du CV', 'cv.open': 'Ouvrir', 'cv.download': 'Télécharger', 'cv.downloadCv': 'Télécharger le CV',
      'cv.format': 'PDF · français et anglais', 'cv.title': 'Curriculum vitae', 'cv.fr': 'Version FR', 'cv.en': 'Version EN',
      'cv.fallback': 'L’aperçu n’est pas disponible dans ce navigateur.',
      'hero.badge': 'Étudiant en intelligence artificielle à l’IFRI',
      'hero.role': 'Je construis des systèmes d’IA qui servent ici : langues béninoises, droit ouest-africain, données locales.',
      'hero.intro': 'En licence IA à l’IFRI, je passe de l’entraînement de modèles (parole, traduction, vision) à leur mise en service : API, interfaces, pipelines RAG, déploiement cloud. Je mesure avant de conclure, et je préfère un score honnête à une démo flatteuse.',
      'hero.f1': 'au classement national du hackathon DataTour 2026',
      'hero.f2': 'articles de loi indexés par ECO-Compliance Engine',
      'hero.f3': 'phrases de test, jamais vues à l’entraînement, pour évaluer Fongbe Studio',
      'hero.cta': 'Voir les réalisations', 'hero.photo': 'Portrait de Donald Chogou',
      'projects.title': 'Des idées mises en service',
      'projects.lead': 'Treize projets où l’IA fait le travail principal. Ouvrez une carte pour voir le pipeline, les résultats et le code.',
      'projects.filter': 'Filtrer par domaine',
      'projects.open': 'Voir le détail', 'projects.private': 'Dépôt privé', 'projects.count1': 'projet', 'projects.countN': 'projets',
      'network.title': 'Un réseau, pas une liste',
      'network.lead': 'Chaque compétence est reliée aux projets où je l’ai utilisée. Survolez ou choisissez un nœud : le graphe montre ce qui en dépend.',
      'network.pick': 'Choisir une compétence',
      'network.usedIn': 'Utilisée dans', 'network.hint': 'Sélectionnez une compétence pour voir les projets liés.',
      'network.freq': 'Fréquence dans mes projets', 'network.reset': 'Tout afficher', 'network.skill': 'Compétence', 'network.project': 'Projet', 'network.aria': 'Graphe reliant compétences et projets',
      'path.title': 'Parcours', 'path.lead': 'Expériences, compétitions et formation, du plus récent au plus ancien.',
      'path.community': 'Communauté et événements', 'path.see': 'Voir le projet',
      'footer.title': 'Restons en contact', 'footer.lead': 'Pour un stage, un projet ou une discussion autour de l’IA.',
      'footer.by': 'Conçu et développé par', 'footer.time': 'Heure locale au Bénin',
      'dialog.highlights': 'Ce qui compte', 'dialog.pipeline': 'Pipeline', 'dialog.deploy': 'Déploiement', 'dialog.stack': 'Technologies', 'dialog.close': 'Fermer',
      'dialog.private': 'Le code de ce projet est privé.', 'menu.title': 'Navigation', 'menu.open': 'Ouvrir le menu', 'theme': 'Changer de thème'
    },
    en: {
      'nav.projects': 'Work', 'nav.network': 'Network', 'nav.notes': 'Notebook',
      'notes.title': 'Notebook', 'notes.lead': 'What a project taught me, as a demo. At DataTour, fraud only touched a small share of transactions: here is why accuracy means nothing in that case, and what PR-AUC measures.',
      'notes.q': 'Move the threshold: from which score should a transaction be flagged?',
      'notes.take': 'A model that always answers “legitimate” gets 98% accuracy without catching a single fraud. PR-AUC, on the other hand, is 0.02 for a random model: the share of frauds. Every point above that shows the model really finds frauds.',
      'hero.recruiter': 'Recruiter version: one page, no animation', 'nav.path': 'Path', 'nav.about': 'About',
      'side.role1': 'AI student · Full-stack developer',
      'side.role2': 'NLP · Agents & RAG · Vision',
      'side.school': 'IFRI, University of Abomey-Calavi',
      'cv.preview': 'Resume preview', 'cv.open': 'Open', 'cv.download': 'Download', 'cv.downloadCv': 'Download resume',
      'cv.format': 'PDF · French and English', 'cv.title': 'Resume', 'cv.fr': 'French version', 'cv.en': 'English version',
      'cv.fallback': 'Preview is not available in this browser.',
      'hero.badge': 'Artificial intelligence student at IFRI',
      'hero.role': 'I build AI systems that are useful here: Beninese languages, West African law, local data.',
      'hero.intro': 'As an AI undergraduate at IFRI, I go from training models (speech, translation, vision) to shipping them: APIs, interfaces, RAG pipelines, cloud deployment. I measure before drawing conclusions, and I prefer an honest score to a flattering demo.',
      'hero.f1': 'nationwide at the DataTour 2026 hackathon',
      'hero.f2': 'law articles indexed by ECO-Compliance Engine',
      'hero.f3': 'unseen test sentences used to evaluate Fongbe Studio',
      'hero.cta': 'See the work', 'hero.photo': 'Portrait of Donald Chogou',
      'projects.title': 'Ideas put to work',
      'projects.lead': 'Thirteen projects where AI does the main job. Open a card to see the pipeline, the results and the code.',
      'projects.filter': 'Filter by domain',
      'projects.open': 'See details', 'projects.private': 'Private repository', 'projects.count1': 'project', 'projects.countN': 'projects',
      'network.title': 'A network, not a list',
      'network.lead': 'Each skill is linked to the projects where I used it. Hover or pick a node: the graph shows what depends on it.',
      'network.pick': 'Pick a skill',
      'network.usedIn': 'Used in', 'network.hint': 'Select a skill to see the linked projects.',
      'network.freq': 'How often it shows up in my projects', 'network.reset': 'Show all', 'network.skill': 'Skill', 'network.project': 'Project', 'network.aria': 'Graph linking skills and projects',
      'path.title': 'Path', 'path.lead': 'Experience, competitions and education, most recent first.',
      'path.community': 'Community and events', 'path.see': 'See the project',
      'footer.title': 'Let’s keep in touch', 'footer.lead': 'For an internship, a project or a conversation about AI.',
      'footer.by': 'Designed and built by', 'footer.time': 'Local time in Benin',
      'dialog.highlights': 'What matters', 'dialog.pipeline': 'Pipeline', 'dialog.deploy': 'Deployment', 'dialog.stack': 'Technologies', 'dialog.close': 'Close',
      'dialog.private': 'This project’s code is private.', 'menu.title': 'Navigation', 'menu.open': 'Open menu', 'theme': 'Toggle theme'
    }
  };

  const PROJECTS = window.PROJECTS || [];
  const SKILLS = window.SKILLS || {};
  const DOMAINS = window.DOMAINS || [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lang = 'fr';
  try { lang = localStorage.getItem('lang') === 'en' ? 'en' : 'fr'; } catch (e) { /* stockage indisponible */ }
  let currentFilter = 'all';

  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.fr[k] || k;
  const L = (obj) => (obj ? (obj[lang] != null ? obj[lang] : obj.fr) : '');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fmt = (v, d) => new Intl.NumberFormat(lang === 'fr' ? 'fr-FR' : 'en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }).format(v);

  /* ---------- Langue ---------- */
  function applyStaticText() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-i18n-alt]').forEach((el) => { el.setAttribute('alt', t(el.dataset.i18nAlt)); });
    document.querySelectorAll('#hero .num[data-done]').forEach((el) => {
      const suf = (lang === 'en' && el.dataset.suffixEn != null) ? el.dataset.suffixEn : (el.dataset.suffix || '');
      el.textContent = (el.dataset.prefix || '') + fmt(parseFloat(el.dataset.count), parseInt(el.dataset.decimals || '0', 10)) + suf;
    });
    document.querySelectorAll('.lang-toggle').forEach((b) => {
      b.innerHTML = lang === 'fr' ? '<b>FR</b><span>EN</span>' : '<span>FR</span><b>EN</b>';
      b.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
    });
    // Le CV principal suit la langue de la page
    const main = lang === 'fr' ? 'CV_Donald_Chogou.pdf' : 'CV_Donald_Chogou_en.pdf';
    document.querySelectorAll('[data-cv-main]').forEach((a) => { a.href = main; a.setAttribute('download', main); });
    const frame = document.getElementById('cv-frame');
    if (frame && !frame.dataset.loaded) frame.dataset.src = main + '#view=FitH';
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
    renderAll();
  }

  /* ---------- Compteurs animés ---------- */
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const pre = el.dataset.prefix || '';
    const suf = (lang === 'en' && el.dataset.suffixEn != null) ? el.dataset.suffixEn : (el.dataset.suffix || '');
    el.dataset.done = '1';
    if (reduceMotion) { el.textContent = pre + fmt(target, dec) + suf; return; }
    const dur = 1400; const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - p, 4);
      el.textContent = pre + fmt(target * e, dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { animateCount(en.target); countObserver.unobserve(en.target); } });
  }, { threshold: 0.6 });

  function metricHTML(m) {
    const suffix = lang === 'en' && m.suffixEn ? m.suffixEn : (m.suffix || '');
    return `<span class="num" data-count="${m.value}" data-decimals="${m.decimals || 0}" data-prefix="${m.prefix || ''}" data-suffix="${esc(suffix)}">${m.prefix || ''}${fmt(0, m.decimals || 0)}${esc(suffix)}</span>`;
  }

  /* ---------- Graphiques en barres (SVG-free, CSS) ---------- */
  function chartHTML(c) {
    const unit = c.unit || '';
    const rows = c.items.map((it) => {
      const pct = Math.max(3, (it.value / c.max) * 100);
      const label = lang === 'en' && it.labelEn ? it.labelEn : it.label;
      const val = fmt(it.value, c.decimals != null ? c.decimals : (it.value % 1 ? 2 : 0)).replace(c.decimals != null ? /^$/ : /,00$/, '') + (unit ? (lang === 'fr' && unit === '%' ? ' %' : unit) : '');
      return `<div class="bar-row${it.best ? ' is-best' : ''}"><span class="bar-label">${esc(label)}</span><span class="bar-track"><span class="bar-fill" style="--w:${pct}%"></span></span><span class="bar-val">${val}</span></div>`;
    }).join('');
    return `<figure class="chart"><figcaption>${esc(L(c))}</figcaption>${rows}</figure>`;
  }
  const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-drawn'); chartObserver.unobserve(en.target); } });
  }, { threshold: 0.35 });

  /* ---------- Projets ---------- */
  function cardVisual(p) {
    if (p.chart) return chartHTML(p.chart);
    if (p.metrics && p.metrics.length) {
      return `<div class="card-metrics">${p.metrics.map((m) => `<div class="metric">${metricHTML(m)}<span class="metric-label">${esc(L(m))}</span></div>`).join('')}</div>`;
    }
    const steps = L(p.pipeline) || [];
    return `<ol class="mini-pipe" aria-label="${esc(t('dialog.pipeline'))}">${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`;
  }

  function renderFilters() {
    const wrap = document.getElementById('project-filters');
    if (!wrap) return;
    wrap.setAttribute('aria-label', t('projects.filter'));
    wrap.innerHTML = DOMAINS.map((d) => {
      const n = d.id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.domains.includes(d.id)).length;
      return `<button type="button" class="chip" data-filter="${d.id}" aria-pressed="${d.id === currentFilter}">${esc(L(d))}<span class="chip-n">${n}</span></button>`;
    }).join('');
    wrap.querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
      currentFilter = b.dataset.filter;
      wrap.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      applyFilter(true);
    }));
  }

  function renderProjects() {
    const grid = document.getElementById('project-grid');
    if (!grid) return;
    grid.innerHTML = PROJECTS.map((p) => `
      <article class="pcard${p.featured ? ' is-featured' : ''}" data-id="${p.id}" data-domains="${p.domains.join(' ')}">
        <div class="pcard-head">
          <span class="pcard-kind">${esc(L(p.kind))}</span>
          ${p.status ? `<span class="pcard-status">${esc(L(p.status))}</span>` : ''}
        </div>
        <h3 class="pcard-title">${esc(L(p.title))}</h3>
        <p class="pcard-summary">${esc(L(p.summary))}</p>
        <div class="pcard-visual">${cardVisual(p)}</div>
        <div class="pcard-foot">
          <span class="pcard-stack">${p.stack.slice(0, 4).map(esc).join('<i aria-hidden="true">/</i>')}</span>
          <button type="button" class="pcard-open" data-open="${p.id}">${esc(t('projects.open'))}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
        </div>
      </article>`).join('');

    grid.querySelectorAll('.pcard').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        openProject(card.dataset.id, card);
      });
      // Lueur qui suit le curseur à l'intérieur de la carte
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
    grid.querySelectorAll('.chart').forEach((c) => chartObserver.observe(c));
    grid.querySelectorAll('.num[data-count]').forEach((n) => countObserver.observe(n));
    applyFilter(false);
  }

  function applyFilter(animate) {
    const grid = document.getElementById('project-grid');
    if (!grid) return;
    const cards = [...grid.querySelectorAll('.pcard')];
    const first = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
    let shown = 0;
    cards.forEach((c) => {
      const ok = currentFilter === 'all' || c.dataset.domains.split(' ').includes(currentFilter);
      c.hidden = !ok; if (ok) shown++;
      c.classList.toggle('is-featured', ok && currentFilter === 'all' && !!PROJECTS.find((p) => p.id === c.dataset.id).featured);
    });
    const counter = document.getElementById('project-count');
    if (counter) counter.textContent = `${shown} ${shown > 1 ? t('projects.countN') : t('projects.count1')}`;
    if (!animate || reduceMotion) return;
    // Animation FLIP : les cartes glissent vers leur nouvelle place
    cards.filter((c) => !c.hidden).forEach((c, i) => {
      const a = first.get(c); const b = c.getBoundingClientRect();
      if (a.width === 0) {
        c.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 40, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
      } else {
        const dx = a.left - b.left, dy = a.top - b.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
    });
  }

  /* ---------- Fenêtre de détail d'un projet ---------- */
  let lastOpener = null;
  function openProject(id, opener) {
    const p = PROJECTS.find((x) => x.id === id);
    const dlg = document.getElementById('project-dialog');
    if (!p || !dlg) return;
    lastOpener = opener || null;
    const steps = L(p.pipeline) || [];
    const links = (p.links || []).map((l) => `<a class="dlg-link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(L(l))}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 11L11 5M6 5h5v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></a>`).join('');
    dlg.querySelector('.dlg-body').innerHTML = `
      <header class="dlg-head">
        <p class="dlg-kind">${esc(L(p.kind))} <span>${esc(p.year)}</span></p>
        <h3 id="dlg-title">${esc(L(p.title))}</h3>
        <p class="dlg-role">${esc(L(p.role))}</p>
      </header>
      <p class="dlg-summary">${esc(L(p.summary))}</p>
      ${p.metrics ? `<div class="dlg-metrics">${p.metrics.map((m) => `<div class="metric">${metricHTML(m)}<span class="metric-label">${esc(L(m))}</span></div>`).join('')}</div>` : ''}
      ${p.chart ? `<div class="dlg-chart">${chartHTML(p.chart)}</div>` : ''}
      <section><h4>${esc(t('dialog.pipeline'))}</h4>
        <ol class="pipeline">${steps.map((s, i) => `<li style="--i:${i}"><span class="pipe-dot" aria-hidden="true"></span><span class="pipe-text">${esc(s)}</span></li>`).join('')}</ol>
      </section>
      <section><h4>${esc(t('dialog.highlights'))}</h4><ul class="dlg-list">${(L(p.highlights) || []).map((h) => `<li>${esc(h)}</li>`).join('')}</ul></section>
      ${p.deploy ? `<section><h4>${esc(t('dialog.deploy'))}</h4><dl class="deploy">${L(p.deploy).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>` : ''}
      <section><h4>${esc(t('dialog.stack'))}</h4><p class="dlg-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</p></section>
      <div class="dlg-foot">${links || (p.private ? `<p class="dlg-private">${esc(t('dialog.private'))}</p>` : '')}</div>`;
    dlg.querySelector('.dlg-close').setAttribute('aria-label', t('dialog.close'));
    dlg.showModal();
    lockPage(true);
    dlg.querySelector('.dlg-body').scrollTop = 0;
    requestAnimationFrame(() => {
      dlg.classList.add('is-open');
      dlg.querySelectorAll('.num[data-count]').forEach(animateCount);
      dlg.querySelectorAll('.chart').forEach((c) => c.classList.add('is-drawn'));
    });
  }
  function closeProject() {
    const dlg = document.getElementById('project-dialog');
    if (!dlg || !dlg.open) return;
    dlg.classList.remove('is-open');
    setTimeout(() => { dlg.close(); lockPage(false); if (lastOpener) lastOpener.focus({ preventScroll: true }); }, reduceMotion ? 0 : 220);
  }

  // Pendant qu'une fenêtre est ouverte, la molette fait défiler la fenêtre et non la page
  function lockPage(on) {
    document.documentElement.classList.toggle('is-locked', on);
    if (window.lenis) { if (on) window.lenis.stop(); else window.lenis.start(); }
  }

  /* ---------- Réseau de compétences (graphe force) ---------- */
  const graph = { nodes: [], links: [], svg: null, selected: null, hovered: null, raf: 0, alpha: 1, w: 800, h: 520 };

  function buildGraph() {
    const svg = document.getElementById('skill-graph');
    if (!svg) return;
    graph.svg = svg;
    const box = svg.parentElement.getBoundingClientRect();
    graph.w = Math.max(320, box.width); graph.h = box.width < 560 ? 680 : 520;
    svg.setAttribute('viewBox', `0 0 ${graph.w} ${graph.h}`);

    const usage = {};
    PROJECTS.forEach((p) => p.skills.forEach((s) => { usage[s] = (usage[s] || 0) + 1; }));
    const prev = new Map(graph.nodes.map((n) => [n.id, n]));
    const cx = graph.w / 2, cy = graph.h / 2;
    const nodes = [];
    Object.keys(SKILLS).forEach((k, i) => {
      if (!usage[k]) return;
      const a = (i / Object.keys(SKILLS).length) * Math.PI * 2;
      const old = prev.get('s:' + k);
      nodes.push({ id: 's:' + k, key: k, type: 'skill', label: L(SKILLS[k]), lw: L(SKILLS[k]).length * 6, r: 5 + usage[k] * 1.6, n: usage[k],
        x: old ? old.x : cx + Math.cos(a) * graph.w * 0.18, y: old ? old.y : cy + Math.sin(a) * graph.h * 0.18, vx: 0, vy: 0 });
    });
    PROJECTS.forEach((p, i) => {
      const a = (i / PROJECTS.length) * Math.PI * 2 + 0.3;
      const old = prev.get('p:' + p.id);
      nodes.push({ id: 'p:' + p.id, key: p.id, type: 'project', label: L(p.title), lw: L(p.title).length * 6.6, r: 6,
        x: old ? old.x : cx + Math.cos(a) * graph.w * 0.38, y: old ? old.y : cy + Math.sin(a) * graph.h * 0.36, vx: 0, vy: 0 });
    });
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const links = [];
    PROJECTS.forEach((p) => p.skills.forEach((s) => links.push({ s: byId.get('s:' + s), t: byId.get('p:' + p.id) })));
    graph.nodes = nodes; graph.links = links;

    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    const gl = document.createElementNS(ns, 'g'); gl.setAttribute('class', 'g-links');
    const gn = document.createElementNS(ns, 'g'); gn.setAttribute('class', 'g-nodes');
    svg.append(gl, gn);
    links.forEach((l) => { const el = document.createElementNS(ns, 'line'); el.setAttribute('class', 'g-link'); gl.appendChild(el); l.el = el; });
    nodes.forEach((n) => {
      const g = document.createElementNS(ns, 'g');
      g.setAttribute('class', `g-node is-${n.type}`);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', n.label);
      const c = document.createElementNS(ns, n.type === 'project' ? 'rect' : 'circle');
      if (n.type === 'project') { c.setAttribute('width', 11); c.setAttribute('height', 11); c.setAttribute('x', -5.5); c.setAttribute('y', -5.5); c.setAttribute('rx', 2); c.setAttribute('transform', 'rotate(45)'); }
      else c.setAttribute('r', n.r);
      const txt = document.createElementNS(ns, 'text');
      txt.textContent = n.label;
      txt.setAttribute('x', n.type === 'project' ? 10 : n.r + 5);
      txt.setAttribute('y', 4);
      g.append(c, txt);
      gn.appendChild(g); n.el = g;
      g.addEventListener('pointerenter', () => { graph.hovered = n; paintGraph(); });
      g.addEventListener('pointerleave', () => { graph.hovered = null; paintGraph(); });
      g.addEventListener('focus', () => { graph.hovered = n; paintGraph(); });
      g.addEventListener('blur', () => { graph.hovered = null; paintGraph(); });
      const activate = () => { if (n.type === 'project') openProject(n.key, g); else selectSkill(graph.selected === n.key ? null : n.key); };
      g.addEventListener('click', activate);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
      enableDrag(g, n);
    });
    graph.alpha = reduceMotion ? 0 : 1;
    if (reduceMotion) { for (let i = 0; i < 320; i++) tick(0.6); positionGraph(); }
    else startSim();
    paintGraph();
  }

  function tick(alpha) {
    const N = graph.nodes, cx = graph.w / 2, cy = graph.h / 2;
    for (let i = 0; i < N.length; i++) {
      const a = N[i];
      for (let j = i + 1; j < N.length; j++) {
        const b = N[j];
        // distance « elliptique » : les étiquettes sont larges, on écarte davantage à l'horizontale
        let dx = b.x - a.x, dy = b.y - a.y; let d2 = (dx * dx) / 2.2 + dy * dy * 1.6 || 0.01;
        const minD = a.type === 'project' && b.type === 'project' ? 95 : 70;
        const f = (a.type === b.type ? 6500 : 2600) / d2;
        const d = Math.sqrt(d2);
        dx /= d; dy /= d;
        a.vx -= dx * f * alpha; a.vy -= dy * f * alpha; b.vx += dx * f * alpha; b.vy += dy * f * alpha;
        if (d < minD) { const push = (minD - d) * 0.02; a.vx -= dx * push; a.vy -= dy * push; b.vx += dx * push; b.vy += dy * push; }
      }
    }
    // Étiquettes : si deux libellés se chevauchent, on les écarte verticalement
    for (let i = 0; i < N.length; i++) {
      for (let j = i + 1; j < N.length; j++) {
        const a = N[i], b = N[j];
        const ax0 = a.x - a.r, ax1 = a.x + a.r + 6 + a.lw, bx0 = b.x - b.r, bx1 = b.x + b.r + 6 + b.lw;
        const dy = b.y - a.y;
        if (ax0 < bx1 && bx0 < ax1 && Math.abs(dy) < Math.max(a.r, b.r) + 12) {
          const push = ((Math.max(a.r, b.r) + 12) - Math.abs(dy)) * 0.18 * (dy >= 0 ? 1 : -1);
          a.vy -= push; b.vy += push;
        }
      }
    }
    graph.links.forEach((l) => {
      const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y; const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const k = (d - 120) * 0.008 * alpha;
      l.s.vx += (dx / d) * k; l.s.vy += (dy / d) * k; l.t.vx -= (dx / d) * k; l.t.vy -= (dy / d) * k;
    });
    N.forEach((n) => {
      if (n.fixed) { n.vx = n.vy = 0; return; }
      n.vx += (cx - n.x) * 0.003 * alpha; n.vy += (cy - n.y) * 0.005 * alpha;
      n.vx *= 0.82; n.vy *= 0.82;
      n.x += n.vx; n.y += n.vy;
      const pad = 18;
      n.x = Math.max(pad, Math.min(graph.w - pad - n.label.length * (n.type === 'project' ? 6.6 : 6) - 12, n.x));
      n.y = Math.max(pad, Math.min(graph.h - pad, n.y));
    });
  }
  function positionGraph() {
    graph.links.forEach((l) => { l.el.setAttribute('x1', l.s.x); l.el.setAttribute('y1', l.s.y); l.el.setAttribute('x2', l.t.x); l.el.setAttribute('y2', l.t.y); });
    graph.nodes.forEach((n) => n.el.setAttribute('transform', `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`));
  }
  function startSim() {
    cancelAnimationFrame(graph.raf);
    const loop = () => {
      tick(graph.alpha); positionGraph();
      graph.alpha *= 0.985;
      if (graph.alpha > 0.02) graph.raf = requestAnimationFrame(loop);
    };
    graph.raf = requestAnimationFrame(loop);
  }
  function enableDrag(g, n) {
    let dragging = false, moved = false;
    g.addEventListener('pointerdown', (e) => { dragging = true; moved = false; n.fixed = true; g.setPointerCapture(e.pointerId); });
    g.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const pt = graph.svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
      const p = pt.matrixTransform(graph.svg.getScreenCTM().inverse());
      if (Math.abs(p.x - n.x) + Math.abs(p.y - n.y) > 2) moved = true;
      n.x = p.x; n.y = p.y;
      if (!reduceMotion) { graph.alpha = Math.max(graph.alpha, 0.3); startSim(); } else positionGraph();
    });
    const end = () => { dragging = false; n.fixed = false; };
    g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
    g.addEventListener('click', (e) => { if (moved) { e.stopImmediatePropagation(); moved = false; } }, true);
  }

  function neighbours(node) {
    const set = new Set([node.id]);
    graph.links.forEach((l) => { if (l.s === node) set.add(l.t.id); if (l.t === node) set.add(l.s.id); });
    return set;
  }
  function paintGraph() {
    if (!graph.svg) return;
    const focus = graph.hovered || (graph.selected ? graph.nodes.find((n) => n.id === 's:' + graph.selected) : null);
    const set = focus ? neighbours(focus) : null;
    graph.svg.classList.toggle('has-focus', !!focus);
    graph.nodes.forEach((n) => { n.el.classList.toggle('is-lit', !!set && set.has(n.id)); n.el.classList.toggle('is-selected', graph.selected && n.id === 's:' + graph.selected); });
    graph.links.forEach((l) => l.el.classList.toggle('is-lit', !!focus && (l.s === focus || l.t === focus)));
  }

  function selectSkill(key) {
    graph.selected = key;
    paintGraph();
    document.querySelectorAll('#skill-chips .chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.skill === key)));
    document.querySelectorAll('.freq-row').forEach((r) => r.classList.toggle('is-active', r.dataset.skill === key));
    const out = document.getElementById('skill-detail');
    if (!out) return;
    if (!key) { out.innerHTML = `<p class="skill-hint">${esc(t('network.hint'))}</p>`; return; }
    const used = PROJECTS.filter((p) => p.skills.includes(key));
    out.innerHTML = `<p class="skill-name">${esc(L(SKILLS[key]))}</p><p class="skill-used">${esc(t('network.usedIn'))} ${used.length} ${used.length > 1 ? t('projects.countN') : t('projects.count1')}</p>
      <ul>${used.map((p) => `<li><button type="button" data-open="${p.id}">${esc(L(p.title))}</button></li>`).join('')}</ul>`;
    out.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openProject(b.dataset.open, b)));
  }

  function renderSkillControls() {
    const usage = {};
    PROJECTS.forEach((p) => p.skills.forEach((s) => { usage[s] = (usage[s] || 0) + 1; }));
    const sorted = Object.keys(usage).sort((a, b) => usage[b] - usage[a] || L(SKILLS[a]).localeCompare(L(SKILLS[b])));
    const chips = document.getElementById('skill-chips');
    if (chips) {
      chips.setAttribute('aria-label', t('network.pick'));
      chips.innerHTML = sorted.map((k) => `<button type="button" class="chip" data-skill="${k}" aria-pressed="${graph.selected === k}">${esc(L(SKILLS[k]))}</button>`).join('');
      chips.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => selectSkill(graph.selected === c.dataset.skill ? null : c.dataset.skill)));
    }
    const freq = document.getElementById('skill-freq');
    if (freq) {
      const max = usage[sorted[0]];
      freq.innerHTML = sorted.slice(0, 10).map((k) => `
        <button type="button" class="freq-row" data-skill="${k}">
          <span class="freq-label">${esc(L(SKILLS[k]))}</span>
          <span class="freq-track"><span class="freq-fill" style="--w:${(usage[k] / max) * 100}%"></span></span>
          <span class="freq-n">${usage[k]}</span>
        </button>`).join('');
      freq.querySelectorAll('.freq-row').forEach((r) => r.addEventListener('click', () => selectSkill(graph.selected === r.dataset.skill ? null : r.dataset.skill)));
      chartObserver.observe(freq);
    }
    selectSkill(graph.selected);
  }

  /* ---------- Parcours ---------- */
  function renderTimeline() {
    const list = document.getElementById('timeline-list');
    if (list) {
      list.innerHTML = (window.TIMELINE || []).map((it, i) => `
        <div class="timeline-item relative flex flex-col md:flex-row items-center w-full">
          <div class="timeline-dot absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[var(--bg-body)] border-2 border-[var(--accent)] z-10"></div>
          <div class="timeline-card w-full md:w-[46%] ml-10 ${i % 2 ? 'md:ml-auto pl-2 md:pl-8' : 'md:ml-0 md:mr-auto pl-2 md:pl-0 md:pr-8'}">
            <div class="tl-card">
              <div class="tl-meta"><span class="tl-date">${esc(L(it.date))}</span><span class="tl-tag">${esc(L(it.tag))}</span></div>
              <h3 class="tl-title">${esc(L(it.title))}</h3>
              <p class="tl-text">${esc(L(it.text))}</p>
              ${it.project ? `<button type="button" class="tl-link" data-open="${it.project}">${esc(t('path.see'))}</button>` : ''}
            </div>
          </div>
        </div>`).join('');
      list.querySelectorAll('[data-open]').forEach((b) => b.addEventListener('click', () => openProject(b.dataset.open, b)));
    }
    const com = document.getElementById('community-list');
    if (com) com.innerHTML = (window.COMMUNITY || []).map((c) => `<li><strong>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${esc(L(c.title))}</a>` : esc(L(c.title))}</strong><span>${esc(L(c.text))}</span></li>`).join('');
  }

  function renderAll() {
    applyStaticText();
    renderFilters();
    renderProjects();
    buildGraph();
    renderSkillControls();
    renderTimeline();
    document.querySelectorAll('#hero .num[data-count]').forEach((n) => countObserver.observe(n));
    window.dispatchEvent(new Event('timeline:updated'));
  }

  /* ---------- Initialisation ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    document.querySelectorAll('.lang-toggle').forEach((b) => b.addEventListener('click', () => setLang(lang === 'fr' ? 'en' : 'fr')));

    const dlg = document.getElementById('project-dialog');
    if (dlg) {
      dlg.querySelector('.dlg-close').addEventListener('click', closeProject);
      dlg.addEventListener('click', (e) => { if (e.target === dlg) closeProject(); });
      dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeProject(); });
    }

    // Le PDF du CV n'est chargé qu'à l'ouverture de la fenêtre
    const cvModal = document.getElementById('cv-modal');
    const cvFrame = document.getElementById('cv-frame');
    if (cvModal && cvFrame) {
      new MutationObserver(() => {
        lockPage(cvModal.open);
        if (cvModal.open && cvFrame.getAttribute('src') !== cvFrame.dataset.src) { cvFrame.src = cvFrame.dataset.src; }
      }).observe(cvModal, { attributes: true, attributeFilter: ['open'] });
    }

    let resizeT;
    window.addEventListener('resize', () => {
      clearTimeout(resizeT);
      resizeT = setTimeout(() => { const w = graph.svg && graph.svg.parentElement.getBoundingClientRect().width; if (w && Math.abs(w - graph.w) > 40) { buildGraph(); } }, 250);
    });
  });

  window.Portfolio = { openProject, setLang };
})();
