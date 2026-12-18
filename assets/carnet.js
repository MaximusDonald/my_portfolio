/* Carnet : démo interactive « seuil de décision et PR-AUC » sur des données synthétiques de fraude. */
(function () {
  'use strict';

  const TXT = {
    fr: {
      legit: 'Légitimes', fraud: 'Fraudes', zoom: 'échelle agrandie', threshold: 'Seuil de décision',
      acc: 'Exactitude', prec: 'Précision', rec: 'Rappel',
      caught: (a, b) => `${a} ${a > 1 ? 'fraudes détectées' : 'fraude détectée'} sur ${b}`, alarms: (n) => `${n} ${n > 1 ? 'fausses alertes' : 'fausse alerte'}`,
      ap: 'PR-AUC de ce modèle', apRandom: 'PR-AUC d’un modèle au hasard',
      curve: 'Courbe précision-rappel', axisR: 'Rappel', axisP: 'Précision', score: 'Score de fraude prédit',
      synthetic: 'Données synthétiques : 5 000 transactions, dont 2 % frauduleuses.'
    },
    en: {
      legit: 'Legitimate', fraud: 'Fraud', zoom: 'enlarged scale', threshold: 'Decision threshold',
      acc: 'Accuracy', prec: 'Precision', rec: 'Recall',
      caught: (a, b) => `${a} of ${b} frauds caught`, alarms: (n) => `${n} false alarm${n === 1 ? '' : 's'}`,
      ap: 'This model’s PR-AUC', apRandom: 'PR-AUC of a random model',
      curve: 'Precision-recall curve', axisR: 'Recall', axisP: 'Precision', score: 'Predicted fraud score',
      synthetic: 'Synthetic data: 5,000 transactions, 2% of them fraudulent.'
    }
  };

  // Générateur pseudo-aléatoire reproductible : la démo affiche toujours les mêmes données
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const rnd = mulberry32(2026);
  const gauss = () => { let u = 0, v = 0; while (u === 0) u = rnd(); while (v === 0) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const clamp = (x) => Math.max(0.001, Math.min(0.999, x));

  const N = 5000, FRAUD = 100;
  const data = [];
  for (let i = 0; i < N - FRAUD; i++) data.push({ s: clamp(0.24 + 0.13 * gauss()), y: 0 });
  for (let i = 0; i < FRAUD; i++) data.push({ s: clamp(0.63 + 0.17 * gauss()), y: 1 });
  data.sort((a, b) => b.s - a.s);

  function metricsAt(t) {
    let tp = 0, fp = 0;
    for (const d of data) { if (d.s < t) break; if (d.y) tp++; else fp++; }
    const fn = FRAUD - tp, tn = N - FRAUD - fp;
    return { tp, fp, fn, tn, acc: (tp + tn) / N, prec: tp + fp ? tp / (tp + fp) : 1, rec: tp / FRAUD };
  }
  // Précision moyenne (AP), estimation standard de la PR-AUC
  let ap = 0; { let tp = 0; data.forEach((d, i) => { if (d.y) { tp++; ap += tp / (i + 1); } }); ap /= FRAUD; }
  const curve = []; for (let t = 0.0; t <= 1.0001; t += 0.01) { const m = metricsAt(t); curve.push([m.rec, m.prec]); }

  // Histogramme des scores
  const BINS = 40;
  const hist = { 0: new Array(BINS).fill(0), 1: new Array(BINS).fill(0) };
  data.forEach((d) => { hist[d.y][Math.min(BINS - 1, Math.floor(d.s * BINS))]++; });

  const W = 520, H = 190, PAD = 24;
  const lang = () => (document.documentElement.lang === 'en' ? 'en' : 'fr');
  const fmtP = (x) => new Intl.NumberFormat(lang() === 'fr' ? 'fr-FR' : 'en-US', { style: 'percent', maximumFractionDigits: 1 }).format(x);
  const fmtN = (x, d) => new Intl.NumberFormat(lang() === 'fr' ? 'fr-FR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);

  function histPath(arr, scale) {
    const bw = (W - PAD * 2) / BINS;
    let p = `M${PAD},${H - PAD}`;
    arr.forEach((v, i) => { const y = H - PAD - v * scale; p += ` L${PAD + i * bw},${y} L${PAD + (i + 1) * bw},${y}`; });
    return p + ` L${W - PAD},${H - PAD} Z`;
  }

  function render() {
    const host = document.getElementById('carnet-demo');
    if (!host) return;
    const root = host.querySelector('.cd-view');
    const T = TXT[lang()];
    const t = parseFloat(host.dataset.t || '0.5');
    const lab = host.querySelector('.cd-slider span'); if (lab) lab.innerHTML = `${T.threshold} <b>${fmtN(t, 2)}</b>`;
    host.querySelector('.cd-slider input').setAttribute('aria-label', T.threshold);
    const maxL = Math.max(...hist[0]);
    const maxF = Math.max(...hist[1]);
    // Les fraudes sont 49 fois moins nombreuses : on les met sur leur propre échelle pour qu'on les voie
    const sL = (H - PAD * 2) / maxL, sF = (H - PAD * 2) / maxF * 0.85;
    const x = PAD + t * (W - PAD * 2);
    const m = metricsAt(t);

    const cw = 220, ch = 190, cp = 30;
    const cx = (r) => cp + r * (cw - cp - 8), cy = (p) => ch - cp - p * (ch - cp - 10);
    const cpath = curve.map(([r, p], i) => `${i ? 'L' : 'M'}${cx(r).toFixed(1)},${cy(p).toFixed(1)}`).join(' ');

    root.innerHTML = `
      <div class="cd-main">
        <svg viewBox="0 0 ${W} ${H}" class="cd-hist" role="img" aria-label="${T.score}">
          <path d="${histPath(hist[0], sL)}" class="cd-legit"/>
          <path d="${histPath(hist[1], sF)}" class="cd-fraud"/>
          <rect x="${x}" y="${PAD - 6}" width="${W - PAD - x}" height="${H - PAD * 2 + 6}" class="cd-zone"/>
          <line x1="${x}" x2="${x}" y1="${PAD - 10}" y2="${H - PAD}" class="cd-line"/>
          <line x1="${PAD}" x2="${W - PAD}" y1="${H - PAD}" y2="${H - PAD}" class="cd-axis"/>
          <text x="${PAD}" y="${H - 6}" class="cd-tick">0</text><text x="${W - PAD}" y="${H - 6}" class="cd-tick" text-anchor="end">1</text>
          <text x="${W / 2}" y="${H - 6}" class="cd-tick" text-anchor="middle">${T.score}</text>
        </svg>
        <div class="cd-legend"><span><i class="cd-sw-legit"></i>${T.legit} (${N - FRAUD})</span><span><i class="cd-sw-fraud"></i>${T.fraud} (${FRAUD}, ${T.zoom})</span></div>
        <div class="cd-stats">
          <div><span class="cd-k">${T.acc}</span><span class="cd-v">${fmtP(m.acc)}</span></div>
          <div><span class="cd-k">${T.prec}</span><span class="cd-v">${fmtP(m.prec)}</span></div>
          <div><span class="cd-k">${T.rec}</span><span class="cd-v">${fmtP(m.rec)}</span></div>
        </div>
        <p class="cd-counts">${T.caught(m.tp, FRAUD)} · ${T.alarms(m.fp)}</p>
      </div>
      <figure class="cd-curve">
        <figcaption>${T.curve}</figcaption>
        <svg viewBox="0 0 ${cw} ${ch}" role="img" aria-label="${T.curve}">
          <line x1="${cp}" x2="${cw - 8}" y1="${cy(FRAUD / N)}" y2="${cy(FRAUD / N)}" class="cd-base"/>
          <path d="${cpath}" class="cd-pr"/>
          <circle cx="${cx(m.rec)}" cy="${cy(m.prec)}" r="5" class="cd-dot"/>
          <line x1="${cp}" x2="${cw - 8}" y1="${ch - cp}" y2="${ch - cp}" class="cd-axis"/>
          <line x1="${cp}" x2="${cp}" y1="10" y2="${ch - cp}" class="cd-axis"/>
          <text x="${(cw + cp) / 2}" y="${ch - 8}" class="cd-tick" text-anchor="middle">${T.axisR}</text>
          <text x="10" y="${(ch - cp) / 2}" class="cd-tick" text-anchor="middle" transform="rotate(-90 10 ${(ch - cp) / 2})">${T.axisP}</text>
        </svg>
        <div class="cd-ap"><span>${T.ap}</span><b>${fmtN(ap, 2)}</b></div>
        <div class="cd-ap is-base"><span>${T.apRandom}</span><b>${fmtN(FRAUD / N, 2)}</b></div>
      </figure>
      <p class="cd-note">${T.synthetic}</p>`;
  }

  function init() {
    const host = document.getElementById('carnet-demo');
    if (!host) return;
    // Le curseur est créé une seule fois : seul l'affichage est redessiné quand il bouge
    host.innerHTML = '<label class="cd-slider"><span></span><input type="range" min="0.05" max="0.95" step="0.01" value="0.5"></label><div class="cd-view"></div>';
    const input = host.querySelector('input');
    input.addEventListener('input', () => { host.dataset.t = input.value; render(); });
    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    init();
    document.querySelectorAll('.lang-toggle').forEach((b) => b.addEventListener('click', () => setTimeout(render, 0)));
  });
})();
