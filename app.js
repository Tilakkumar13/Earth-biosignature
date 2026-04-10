'use strict';
/* ═══════════════════════════════════════════════
   Earth Biosignature app.js
   Scientific data + visualisations
   ═══════════════════════════════════════════════ */

// ─────────────────────────────────────────────
// SCIENTIFIC DATA
// All values from published sources
// ─────────────────────────────────────────────

const MOLECULES = {
  H2O: {
    name: 'Water Vapour',
    formula: 'H₂O',
    color: '#38bdf8',
    concentration: '0.4',
    unit: '% (variable)',
    wavelengths: [1.38, 1.87, 2.7, 6.3],
    bioSignificance: 'strong',
    badge: 'Habitability marker',
    badgeColor: '#0c4a6e',
    description: 'Water vapour is essential for life as we know it and indicates liquid water on the surface. Its presence in an exoplanet atmosphere is the first thing astrobiologists look for. Earth\'s variable water vapour creates the largest atmospheric spectral features visible from space.',
    verdict: 'Essential. Present on all known habitable worlds',
    verdictColor: '#38bdf8',
    absorption: [
      { wl: 0.72, depth: 0.15 }, { wl: 0.82, depth: 0.18 },
      { wl: 0.94, depth: 0.35 }, { wl: 1.14, depth: 0.4 },
      { wl: 1.38, depth: 0.85 }, { wl: 1.87, depth: 0.78 },
      { wl: 2.7,  depth: 0.92 }, { wl: 3.2,  depth: 0.45 },
      { wl: 5.0,  depth: 0.3  }, { wl: 6.3,  depth: 0.88 },
      { wl: 7.0,  depth: 0.55 }
    ]
  },
  CO2: {
    name: 'Carbon Dioxide',
    formula: 'CO₂',
    color: '#f97316',
    concentration: '422',
    unit: 'ppm',
    wavelengths: [2.01, 2.69, 4.26, 15.0],
    bioSignificance: 'moderate',
    badge: 'Planetary carbon cycle',
    badgeColor: '#431407',
    description: 'CO₂ is present on Mars, Venus, and Earth, but it alone does not indicate life. However, Earth\'s CO₂ level is maintained far below thermodynamic equilibrium by the biological carbon cycle. Its coexistence with O₂ and CH₄ is the critical biosignature combination. Current levels at 422ppm are the highest in 800,000 years.',
    verdict: 'Present on dead and living worlds. Context is critical',
    verdictColor: '#f97316',
    absorption: [
      { wl: 1.05, depth: 0.06 }, { wl: 1.21, depth: 0.08 },
      { wl: 1.6,  depth: 0.18 }, { wl: 2.01, depth: 0.55 },
      { wl: 2.69, depth: 0.72 }, { wl: 4.26, depth: 0.98 },
      { wl: 10.4, depth: 0.25 }, { wl: 15.0, depth: 0.90 }
    ]
  },
  O3: {
    name: 'Ozone',
    formula: 'O₃',
    color: '#a3e635',
    concentration: '300',
    unit: 'Dobson units',
    wavelengths: [0.25, 9.6],
    bioSignificance: 'very strong',
    badge: 'Photosynthesis proxy',
    badgeColor: '#1a2e05',
    description: 'Ozone forms when UV light splits O₂, making it a proxy for free oxygen in the atmosphere, which is almost certainly biological in origin. Earth\'s ozone layer absorbs UV strongly at 9.6 μm, a feature JWST can detect. Ozone was the key biosignature in Sagan\'s 1993 Galileo flyby detection of life on Earth.',
    verdict: 'Strong biosignature: proxy for photosynthetic oxygen',
    verdictColor: '#a3e635',
    absorption: [
      { wl: 0.25, depth: 0.95 }, { wl: 0.31, depth: 0.75 },
      { wl: 0.60, depth: 0.15 }, { wl: 9.6,  depth: 0.88 }
    ]
  },
  CH4: {
    name: 'Methane',
    formula: 'CH₄',
    color: '#c084fc',
    concentration: '1923',
    unit: 'ppb',
    wavelengths: [1.66, 2.3, 3.3, 7.7],
    bioSignificance: 'very strong',
    badge: 'Biological disequilibrium',
    badgeColor: '#3b0764',
    description: 'Methane is the smoking gun. It reacts with oxygen and should not exist in appreciable quantities in an oxygen-rich atmosphere, yet Earth maintains ~1900 ppb of CH₄, produced overwhelmingly by biological sources (wetlands, microbes, animals). CH₄ + O₂ coexistence is thermodynamically impossible without constant biological replenishment. This is the disequilibrium Carl Sagan called evidence of life.',
    verdict: 'Critical: coexistence with O₂ demands biological explanation',
    verdictColor: '#c084fc',
    absorption: [
      { wl: 1.66, depth: 0.22 }, { wl: 2.3,  depth: 0.48 },
      { wl: 3.3,  depth: 0.82 }, { wl: 6.0,  depth: 0.12 },
      { wl: 7.7,  depth: 0.78 }
    ]
  },
  N2O: {
    name: 'Nitrous Oxide',
    formula: 'N₂O',
    color: '#fb7185',
    concentration: '336',
    unit: 'ppb',
    wavelengths: [3.9, 4.5, 7.8, 17.0],
    bioSignificance: 'strong',
    badge: 'Biological nitrogen cycle',
    badgeColor: '#4c0519',
    description: 'Nitrous oxide is almost entirely produced by biological nitrogen cycling, specifically denitrifying bacteria in soils and oceans. It has no significant abiotic source at detectable levels. N₂O in an exoplanet atmosphere would be a compelling biosignature. JWST has the sensitivity to detect it on nearby temperate worlds if present at Earth-like abundances.',
    verdict: 'Almost exclusively biological. A compelling biosignature',
    verdictColor: '#fb7185',
    absorption: [
      { wl: 2.87, depth: 0.12 }, { wl: 3.9,  depth: 0.45 },
      { wl: 4.5,  depth: 0.68 }, { wl: 7.8,  depth: 0.55 },
      { wl: 8.6,  depth: 0.3  }, { wl: 17.0, depth: 0.4  }
    ]
  }
};

const PLANETS = [
  {
    name: 'Earth',
    type: 'Rocky · Inhabited · 1 AU',
    isEarth: true,
    verdictText: 'Life confirmed',
    verdictColor: '#34d399',
    signatures: [
      { mol: 'H₂O', present: true,  detail: '0.4% variable' },
      { mol: 'O₂',  present: true,  detail: '21% (biotic)' },
      { mol: 'O₃',  present: true,  detail: '300 DU' },
      { mol: 'CH₄', present: true,  detail: '1923 ppb' },
      { mol: 'N₂O', present: true,  detail: '336 ppb' },
    ],
    spectrumColor: '#34d399',
    complexity: 'high'
  },
  {
    name: 'Mars',
    type: 'Rocky · Dead · 1.52 AU',
    isEarth: false,
    verdictText: 'No biosignatures',
    verdictColor: '#f87171',
    signatures: [
      { mol: 'H₂O', present: false, detail: 'Trace ice only' },
      { mol: 'O₂',  present: false, detail: '0.13% (abiotic)' },
      { mol: 'O₃',  present: false, detail: 'Undetectable' },
      { mol: 'CH₄', present: false, detail: 'Disputed ppb' },
      { mol: 'N₂O', present: false, detail: 'Absent' },
    ],
    spectrumColor: '#f87171',
    complexity: 'low'
  },
  {
    name: 'K2-18b',
    type: 'Sub-Neptune · Ocean world? · 124 ly',
    isEarth: false,
    verdictText: 'Possible biosignatures',
    verdictColor: '#fbbf24',
    signatures: [
      { mol: 'H₂O', present: true,  detail: 'Detected by JWST' },
      { mol: 'O₂',  present: false, detail: 'Not detected' },
      { mol: 'O₃',  present: false, detail: 'Not detected' },
      { mol: 'CH₄', present: true,  detail: 'Detected by JWST' },
      { mol: 'DMS', present: true,  detail: 'Tentative, 2023' },
    ],
    spectrumColor: '#fbbf24',
    complexity: 'medium'
  },
  {
    name: 'TRAPPIST-1e',
    type: 'Rocky · Temperate · 39 ly',
    isEarth: false,
    verdictText: 'Unknown, active target',
    verdictColor: '#60a5fa',
    signatures: [
      { mol: 'H₂O', present: null,  detail: 'Not yet observed' },
      { mol: 'O₂',  present: null,  detail: 'Not yet observed' },
      { mol: 'O₃',  present: null,  detail: 'Not yet observed' },
      { mol: 'CH₄', present: null,  detail: 'Not yet observed' },
      { mol: 'CO₂', present: null,  detail: 'Not yet observed' },
    ],
    spectrumColor: '#60a5fa',
    complexity: 'unknown'
  }
];

// Active molecule toggles
const activeMols = new Set(['H2O', 'CO2', 'O3', 'CH4', 'N2O']);
let compareMode = 'none';
let wavelengthMode = 'full';

// ─────────────────────────────────────────────
// STARFIELD
// ─────────────────────────────────────────────
function initStarfield() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
    buildStars();
  }

  function buildStars() {
    stars = [];
    const n = Math.floor((canvas.width * canvas.height) / 4000);
    for (let i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.2,
        o: 0.1 + Math.random() * 0.8,
        twinkle: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.015
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = performance.now() / 1000;
    stars.forEach(s => {
      const opacity = s.o * (0.5 + 0.5 * Math.sin(t * s.speed * 10 + s.twinkle));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248,250,252,${opacity})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  draw();
}

// ─────────────────────────────────────────────
// NAV SCROLL
// ─────────────────────────────────────────────
function initNav() {
  window.addEventListener('scroll', () => {
    document.getElementById('nav').classList.toggle('scrolled', scrollY > 60);
  }, { passive: true });
}

// ─────────────────────────────────────────────
// HERO SPECTRUM - preview animation
// ─────────────────────────────────────────────
function drawHeroSpectrum() {
  const canvas = document.getElementById('heroSpectrum');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = canvas.offsetWidth  * devicePixelRatio;
  canvas.height = canvas.offsetHeight * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const W = canvas.offsetWidth;
  const H = canvas.offsetHeight;

  // Draw a beautiful stylised Earth spectrum
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0.00, '#a78bfa');
  grad.addColorStop(0.10, '#60a5fa');
  grad.addColorStop(0.25, '#34d399');
  grad.addColorStop(0.45, '#a3e635');
  grad.addColorStop(0.60, '#fbbf24');
  grad.addColorStop(0.80, '#fb923c');
  grad.addColorStop(1.00, '#f87171');

  // Base continuum
  ctx.beginPath();
  ctx.moveTo(0, H * 0.3);

  // Generate smooth spectrum with absorption features
  const absorptions = [
    { x: 0.08, w: 0.015, d: 0.15 }, // O2
    { x: 0.14, w: 0.02,  d: 0.35 }, // H2O
    { x: 0.22, w: 0.025, d: 0.18 }, // CO2
    { x: 0.28, w: 0.015, d: 0.45 }, // H2O
    { x: 0.36, w: 0.02,  d: 0.85 }, // H2O deep
    { x: 0.44, w: 0.025, d: 0.78 }, // H2O
    { x: 0.52, w: 0.03,  d: 0.92 }, // CO2+H2O
    { x: 0.60, w: 0.02,  d: 0.55 }, // CH4
    { x: 0.68, w: 0.025, d: 0.78 }, // CH4
    { x: 0.75, w: 0.02,  d: 0.30 }, // N2O
    { x: 0.82, w: 0.025, d: 0.88 }, // H2O
    { x: 0.90, w: 0.03,  d: 0.65 }, // CO2
  ];

  const baseY = H * 0.25;
  const maxDepth = H * 0.55;

  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    let depth = 0;
    absorptions.forEach(a => {
      const dist = Math.abs(t - a.x) / a.w;
      if (dist < 3) {
        depth += a.d * Math.exp(-dist * dist * 0.5);
      }
    });
    const y = baseY + depth * maxDepth;
    i === 0 ? ctx.moveTo(t * W, y) : ctx.lineTo(t * W, y);
  }
  ctx.lineTo(W, baseY);

  // Fill
  const fillGrad = ctx.createLinearGradient(0, baseY, 0, H);
  fillGrad.addColorStop(0, 'rgba(251,191,36,0.15)');
  fillGrad.addColorStop(1, 'rgba(251,191,36,0.02)');

  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fillStyle = fillGrad;
  ctx.fill();

  // Redraw line on top
  ctx.beginPath();
  for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    let depth = 0;
    absorptions.forEach(a => {
      const dist = Math.abs(t - a.x) / a.w;
      if (dist < 3) depth += a.d * Math.exp(-dist * dist * 0.5);
    });
    const y = baseY + depth * maxDepth;
    i === 0 ? ctx.moveTo(t * W, y) : ctx.lineTo(t * W, y);
  }
  ctx.strokeStyle = 'rgba(251,191,36,0.9)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Coloured wavelength bar at top
  const barH = 4;
  const barGrad = ctx.createLinearGradient(0, 0, W, 0);
  barGrad.addColorStop(0,    '#a78bfa');
  barGrad.addColorStop(0.12, '#60a5fa');
  barGrad.addColorStop(0.28, '#34d399');
  barGrad.addColorStop(0.48, '#a3e635');
  barGrad.addColorStop(0.65, '#fbbf24');
  barGrad.addColorStop(0.82, '#fb923c');
  barGrad.addColorStop(1,    '#f87171');
  ctx.fillStyle = barGrad;
  ctx.fillRect(0, 0, W, barH);

  // Molecule labels
  const labels = [
    { x: 0.28, label: 'H₂O', color: '#38bdf8' },
    { x: 0.52, label: 'CO₂', color: '#f97316' },
    { x: 0.68, label: 'CH₄', color: '#c084fc' },
    { x: 0.14, label: 'O₃',  color: '#a3e635' },
    { x: 0.75, label: 'N₂O', color: '#fb7185' },
  ];
  ctx.font = `${9 * devicePixelRatio < 2 ? 9 : 9}px JetBrains Mono, monospace`;
  labels.forEach(l => {
    let depth = 0;
    absorptions.forEach(a => {
      const dist = Math.abs(l.x - a.x) / a.w;
      if (dist < 3) depth += a.d * Math.exp(-dist * dist * 0.5);
    });
    const y = baseY + depth * maxDepth;
    ctx.fillStyle = l.color;
    ctx.textAlign = 'center';
    ctx.fillText(l.label, l.x * W, y + 14);
  });
}

// ─────────────────────────────────────────────
// TRANSIT DIAGRAM
// ─────────────────────────────────────────────
function drawTransitDiagram() {
  const canvas = document.getElementById('transitDiagram');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = canvas.offsetWidth  * devicePixelRatio;
  canvas.height = canvas.offsetHeight * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const W = canvas.offsetWidth;
  const H = canvas.offsetHeight;

  // Star
  const starR = H * 0.32;
  const starX = W * 0.28;
  const starY = H * 0.5;

  const starGrad = ctx.createRadialGradient(starX, starY, 0, starX, starY, starR);
  starGrad.addColorStop(0,   'rgba(255,240,180,0.95)');
  starGrad.addColorStop(0.4, 'rgba(255,200,80,0.7)');
  starGrad.addColorStop(0.8, 'rgba(255,150,30,0.3)');
  starGrad.addColorStop(1,   'rgba(255,100,0,0)');
  ctx.beginPath();
  ctx.arc(starX, starY, starR * 1.3, 0, Math.PI * 2);
  ctx.fillStyle = starGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(starX, starY, starR, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,220,100,0.9)';
  ctx.fill();

  // Light rays
  ctx.strokeStyle = 'rgba(255,220,100,0.06)';
  ctx.lineWidth = 1;
  const planetX = W * 0.68;
  const topY = starY - starR * 0.6;
  const botY = starY + starR * 0.6;

  ctx.beginPath();
  ctx.moveTo(starX + starR, topY);
  ctx.lineTo(W, topY - 10);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(starX + starR, botY);
  ctx.lineTo(W, botY + 10);
  ctx.stroke();

  // Atmosphere glow
  const atmR = H * 0.11;
  const atmGrad = ctx.createRadialGradient(planetX, starY, atmR * 0.6, planetX, starY, atmR * 1.4);
  atmGrad.addColorStop(0,   'rgba(52,211,153,0)');
  atmGrad.addColorStop(0.5, 'rgba(52,211,153,0.15)');
  atmGrad.addColorStop(0.8, 'rgba(52,211,153,0.08)');
  atmGrad.addColorStop(1,   'rgba(52,211,153,0)');
  ctx.beginPath();
  ctx.arc(planetX, starY, atmR * 1.4, 0, Math.PI * 2);
  ctx.fillStyle = atmGrad;
  ctx.fill();

  // Planet
  const planetR = H * 0.10;
  const planetGrad = ctx.createRadialGradient(
    planetX - planetR * 0.3, starY - planetR * 0.3, 0,
    planetX, starY, planetR
  );
  planetGrad.addColorStop(0,   '#1d4ed8');
  planetGrad.addColorStop(0.4, '#065f46');
  planetGrad.addColorStop(0.7, '#1e3a5f');
  planetGrad.addColorStop(1,   '#020617');
  ctx.beginPath();
  ctx.arc(planetX, starY, planetR, 0, Math.PI * 2);
  ctx.fillStyle = planetGrad;
  ctx.fill();

  // Atmosphere ring
  ctx.beginPath();
  ctx.arc(planetX, starY, atmR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(52,211,153,0.5)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Spectrum arrow
  const specX = W * 0.88;
  ctx.fillStyle = 'rgba(251,191,36,0.8)';
  ctx.font = '10px JetBrains Mono, monospace';
  ctx.textAlign = 'center';

  // Mini spectrum preview at right
  const sx = W * 0.82;
  const sy = H * 0.25;
  const sw = W * 0.14;
  const sh = H * 0.5;

  ctx.strokeStyle = 'rgba(251,191,36,0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const t = i / 40;
    const absDips = [0.2, 0.38, 0.55, 0.72, 0.88].reduce((acc, d) => {
      const dist = Math.abs(t - d) / 0.04;
      return acc + Math.exp(-dist * dist) * 0.7;
    }, 0);
    const y = sy + sh * 0.15 + absDips * sh * 0.7;
    i === 0 ? ctx.moveTo(sx + t * sw, y) : ctx.lineTo(sx + t * sw, y);
  }
  ctx.stroke();

  // Labels
  ctx.fillStyle = 'rgba(203,213,225,0.6)';
  ctx.font = '8px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('Spectrum', sx + sw / 2, sy - 8);
  ctx.fillText('Star', starX, starY + starR + 16);
  ctx.fillText('Earth', planetX, starY + atmR * 1.4 + 16);
}

// ─────────────────────────────────────────────
// MAIN INTERACTIVE SPECTRUM
// ─────────────────────────────────────────────

function getWavelengthRange() {
  switch (wavelengthMode) {
    case 'visible': return [0.5, 1.0];
    case 'nir':     return [1.0, 5.0];
    case 'mir':     return [5.0, 14.0];
    default:        return [0.5, 14.0];
  }
}

function wavelengthToColor(wl) {
  if (wl < 0.7)  return '#a78bfa';
  if (wl < 1.0)  return '#f87171';
  if (wl < 2.5)  return '#fb923c';
  if (wl < 5.0)  return '#fbbf24';
  if (wl < 8.0)  return '#f97316';
  return '#ef4444';
}

function getSpectrumY(wl, range, W, H, mode, compareTarget) {
  const pad = { l: 50, r: 20, t: 30, b: 40 };
  const cW = W - pad.l - pad.r;
  const cH = H - pad.t - pad.b;
  const t = (wl - range[0]) / (range[1] - range[0]);
  if (t < 0 || t > 1) return null;
  const x = pad.l + t * cW;

  let depth = 0;

  if (mode === 'earth') {
    Object.entries(MOLECULES).forEach(([key, mol]) => {
      if (!activeMols.has(key)) return;
      mol.absorption.forEach(a => {
        if (a.wl >= range[0] && a.wl <= range[1]) {
          const dist = Math.abs(wl - a.wl) / 0.12;
          depth += a.depth * Math.exp(-dist * dist * 0.5) * 0.85;
        }
      });
    });
  } else if (mode === 'mars') {
    // Mars: only CO2 features, shallow
    MOLECULES.CO2.absorption.forEach(a => {
      const dist = Math.abs(wl - a.wl) / 0.12;
      depth += a.depth * 0.4 * Math.exp(-dist * dist * 0.5);
    });
  } else if (mode === 'venus') {
    // Venus: deep CO2, thick clouds
    MOLECULES.CO2.absorption.forEach(a => {
      const dist = Math.abs(wl - a.wl) / 0.12;
      depth += a.depth * 0.9 * Math.exp(-dist * dist * 0.5);
    });
    depth += 0.3; // thick cloud baseline
  } else if (mode === 'k218b') {
    // K2-18b: H2O + CH4 from JWST observation
    MOLECULES.H2O.absorption.forEach(a => {
      const dist = Math.abs(wl - a.wl) / 0.12;
      depth += a.depth * 0.6 * Math.exp(-dist * dist * 0.5);
    });
    MOLECULES.CH4.absorption.forEach(a => {
      const dist = Math.abs(wl - a.wl) / 0.12;
      depth += a.depth * 0.5 * Math.exp(-dist * dist * 0.5);
    });
  }

  depth = Math.min(1, depth);
  const baseY = pad.t + cH * 0.15;
  const y = baseY + depth * cH * 0.72;
  return { x, y };
}

function drawMainSpectrum() {
  const canvas = document.getElementById('mainSpectrum');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = canvas.offsetWidth  * devicePixelRatio;
  canvas.height = canvas.offsetHeight * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const W = canvas.offsetWidth;
  const H = canvas.offsetHeight;
  const pad = { l: 50, r: 20, t: 30, b: 40 };
  const cW = W - pad.l - pad.r;
  const cH = H - pad.t - pad.b;
  const range = getWavelengthRange();

  ctx.clearRect(0, 0, W, H);

  // Grid
  ctx.strokeStyle = 'rgba(148,163,184,0.05)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const y = pad.t + (cH / 5) * i;
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + cW, y); ctx.stroke();
  }
  for (let i = 0; i <= 6; i++) {
    const x = pad.l + (cW / 6) * i;
    ctx.beginPath(); ctx.moveTo(x, pad.t); ctx.lineTo(x, pad.t + cH); ctx.stroke();
  }

  // Wavelength colour bar at top
  const barH = 5;
  const barGrad = ctx.createLinearGradient(pad.l, 0, pad.l + cW, 0);
  barGrad.addColorStop(0,   '#a78bfa');
  barGrad.addColorStop(0.15,'#60a5fa');
  barGrad.addColorStop(0.30,'#34d399');
  barGrad.addColorStop(0.50,'#a3e635');
  barGrad.addColorStop(0.65,'#fbbf24');
  barGrad.addColorStop(0.80,'#fb923c');
  barGrad.addColorStop(1,   '#f87171');
  ctx.fillStyle = barGrad;
  ctx.fillRect(pad.l, pad.t - barH - 2, cW, barH);

  // Compare planet spectrum (behind Earth)
  if (compareMode !== 'none') {
    ctx.beginPath();
    let first = true;
    for (let i = 0; i <= 400; i++) {
      const wl = range[0] + (range[1] - range[0]) * (i / 400);
      const pt = getSpectrumY(wl, range, W, H, compareMode);
      if (!pt) continue;
      first ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y);
      first = false;
    }
    ctx.strokeStyle = 'rgba(148,163,184,0.25)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // Earth spectrum
  const specPoints = [];
  for (let i = 0; i <= 600; i++) {
    const wl = range[0] + (range[1] - range[0]) * (i / 600);
    const pt = getSpectrumY(wl, range, W, H, 'earth');
    if (pt) specPoints.push({ wl, ...pt });
  }

  // Fill area
  ctx.beginPath();
  specPoints.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.lineTo(specPoints[specPoints.length - 1].x, pad.t + cH);
  ctx.lineTo(pad.l, pad.t + cH);
  ctx.closePath();
  const fillGrad = ctx.createLinearGradient(0, pad.t, 0, pad.t + cH);
  fillGrad.addColorStop(0, 'rgba(251,191,36,0.12)');
  fillGrad.addColorStop(1, 'rgba(251,191,36,0.01)');
  ctx.fillStyle = fillGrad;
  ctx.fill();

  // Line
  ctx.beginPath();
  specPoints.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = 'rgba(251,191,36,0.9)';
  ctx.lineWidth = 2;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Molecule absorption markers
  Object.entries(MOLECULES).forEach(([key, mol]) => {
    if (!activeMols.has(key)) return;
    mol.absorption.forEach(a => {
      if (a.wl < range[0] || a.wl > range[1]) return;
      const pt = getSpectrumY(a.wl, range, W, H, 'earth');
      if (!pt) return;

      // Vertical tick
      ctx.beginPath();
      ctx.moveTo(pt.x, pad.t);
      ctx.lineTo(pt.x, pt.y - 4);
      ctx.strokeStyle = mol.color + '40';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Label dot
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = mol.color;
      ctx.fill();
    });

    // Formula label at first major absorption
    const major = mol.absorption.filter(a => a.depth > 0.5 && a.wl >= range[0] && a.wl <= range[1]);
    if (major.length > 0) {
      const a = major[0];
      const pt = getSpectrumY(a.wl, range, W, H, 'earth');
      if (pt) {
        ctx.fillStyle = mol.color;
        ctx.font = `bold 9px JetBrains Mono, monospace`;
        ctx.textAlign = 'center';
        ctx.fillText(mol.formula, pt.x, pt.y + 16);
      }
    }
  });

  // Y-axis labels
  ctx.fillStyle = 'rgba(100,116,139,0.8)';
  ctx.font = '9px JetBrains Mono, monospace';
  ctx.textAlign = 'right';
  ctx.fillText('1.0', pad.l - 6, pad.t + 10);
  ctx.fillText('0.5', pad.l - 6, pad.t + cH * 0.5 + 4);
  ctx.fillText('0.0', pad.l - 6, pad.t + cH + 4);

  ctx.save();
  ctx.translate(14, pad.t + cH * 0.5);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.fillText('Transit depth', 0, 0);
  ctx.restore();
}

// ─────────────────────────────────────────────
// MOLECULE TOGGLES
// ─────────────────────────────────────────────
function initToggles() {
  const container = document.getElementById('moleculeToggles');
  Object.entries(MOLECULES).forEach(([key, mol]) => {
    const btn = document.createElement('button');
    btn.className = 'mol-toggle active';
    btn.textContent = mol.formula;
    btn.style.cssText = `color:${mol.color};border-color:${mol.color}`;
    btn.addEventListener('click', () => {
      activeMols.has(key) ? activeMols.delete(key) : activeMols.add(key);
      btn.classList.toggle('active', activeMols.has(key));
      drawMainSpectrum();
    });
    container.appendChild(btn);
  });

  document.getElementById('wavelengthRange')?.addEventListener('change', e => {
    wavelengthMode = e.target.value;
    drawMainSpectrum();
  });

  document.getElementById('compareSelect')?.addEventListener('change', e => {
    compareMode = e.target.value;
    drawMainSpectrum();
  });
}

// ─────────────────────────────────────────────
// SPECTRUM TOOLTIP
// ─────────────────────────────────────────────
function initSpectrumTooltip() {
  const canvas = document.getElementById('mainSpectrum');
  const tooltip = document.getElementById('specTooltip');
  if (!canvas || !tooltip) return;

  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const range = getWavelengthRange();
    const pad = { l: 50, r: 20 };
    const cW = canvas.offsetWidth - pad.l - pad.r;
    const t = (x - pad.l) / cW;
    if (t < 0 || t > 1) { tooltip.style.display = 'none'; return; }

    const wl = range[0] + t * (range[1] - range[0]);

    // Find nearest molecule
    let nearest = null;
    let nearestDist = Infinity;
    Object.entries(MOLECULES).forEach(([key, mol]) => {
      if (!activeMols.has(key)) return;
      mol.absorption.forEach(a => {
        const dist = Math.abs(wl - a.wl);
        if (dist < nearestDist && dist < 0.3) {
          nearestDist = dist;
          nearest = { mol, a, key };
        }
      });
    });

    if (nearest) {
      tooltip.style.display = 'block';
      tooltip.style.left = `${e.clientX - rect.left + 16}px`;
      tooltip.style.top  = `${e.clientY - rect.top  - 20}px`;
      tooltip.style.borderTopColor = nearest.mol.color;
      tooltip.innerHTML = `
        <span style="color:${nearest.mol.color};font-weight:500">${nearest.mol.formula}</span>
        &nbsp;${nearest.mol.name}<br>
        <span style="color:#64748b">Wavelength: ${nearest.a.wl} μm</span><br>
        <span style="color:#64748b">Absorption: ${Math.round(nearest.a.depth * 100)}%</span><br>
        <span style="color:#94a3b8;font-size:0.68rem">${nearest.mol.badge}</span>
      `;
    } else {
      tooltip.style.display = 'none';
    }
  });

  canvas.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
  });
}

// ─────────────────────────────────────────────
// GAS CARDS
// ─────────────────────────────────────────────
function buildGasCards() {
  const grid = document.getElementById('gasesGrid');
  if (!grid) return;

  Object.entries(MOLECULES).forEach(([key, mol]) => {
    const card = document.createElement('div');
    card.className = 'gas-card';
    card.style.setProperty('--mol-color', mol.color);
    card.innerHTML = `
      <div class="gas-formula">${mol.formula}</div>
      <div class="gas-name">${mol.name}</div>
      <div class="gas-value">${mol.concentration}</div>
      <div class="gas-unit">${mol.unit}</div>
      <div class="gas-bio-badge" style="background:${mol.badgeColor};color:${mol.color}">${mol.badge}</div>
      <div class="gas-bio">${mol.description.substring(0, 90)}...</div>
    `;
    grid.appendChild(card);
  });
}

// ─────────────────────────────────────────────
// MOLECULE DEEP DIVE CARDS
// ─────────────────────────────────────────────
function buildMoleculeCards() {
  const grid = document.getElementById('moleculesGrid');
  if (!grid) return;

  Object.entries(MOLECULES).forEach(([key, mol]) => {
    const card = document.createElement('div');
    card.className = 'mol-card';
    card.style.setProperty('--mol-color', mol.color);
    card.innerHTML = `
      <div class="mol-header">
        <div class="mol-symbol">${mol.formula}</div>
        <div>
          <div class="mol-full-name">${mol.name}</div>
          <div class="mol-wavelengths">Absorbs at: ${mol.wavelengths.join(', ')} μm</div>
        </div>
      </div>
      <div class="mol-desc">${mol.description}</div>
      <div class="mol-verdict">
        <div class="verdict-dot" style="background:${mol.color}"></div>
        <span style="color:${mol.color}">${mol.verdict}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ─────────────────────────────────────────────
// PLANET COMPARISON CARDS
// ─────────────────────────────────────────────
function drawPlanetSpectrum(canvas, planet) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = canvas.offsetWidth  * devicePixelRatio;
  canvas.height = canvas.offsetHeight * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const W = canvas.offsetWidth;
  const H = canvas.offsetHeight;

  const modeMap = { Earth: 'earth', Mars: 'mars', 'K2-18b': 'k218b', 'TRAPPIST-1e': 'unknown' };
  const mode = modeMap[planet.name] || 'earth';
  const range = [0.5, 14.0];
  const pad = { l: 8, r: 8, t: 8, b: 8 };
  const cW = W - pad.l - pad.r;
  const cH = H - pad.t - pad.b;

  ctx.clearRect(0, 0, W, H);

  if (mode === 'unknown') {
    // Question marks for unobserved
    ctx.fillStyle = 'rgba(96,165,250,0.2)';
    ctx.font = `bold ${Math.min(W, H) * 0.3}px Outfit, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('?', W / 2, H * 0.65);
    return;
  }

  // Spectrum line
  const points = [];
  for (let i = 0; i <= 200; i++) {
    const wl = range[0] + (range[1] - range[0]) * (i / 200);
    const pt = getSpectrumY(wl, range, W, H, mode);
    if (pt) {
      const x = pad.l + ((wl - range[0]) / (range[1] - range[0])) * cW;
      let depth = 0;
      if (mode === 'earth') {
        Object.entries(MOLECULES).forEach(([key, mol]) => {
          mol.absorption.forEach(a => {
            const dist = Math.abs(wl - a.wl) / 0.12;
            depth += a.depth * Math.exp(-dist * dist * 0.5) * 0.85;
          });
        });
      } else if (mode === 'mars') {
        MOLECULES.CO2.absorption.forEach(a => {
          const dist = Math.abs(wl - a.wl) / 0.12;
          depth += a.depth * 0.4 * Math.exp(-dist * dist * 0.5);
        });
      } else if (mode === 'k218b') {
        MOLECULES.H2O.absorption.forEach(a => {
          const dist = Math.abs(wl - a.wl) / 0.12;
          depth += a.depth * 0.6 * Math.exp(-dist * dist * 0.5);
        });
        MOLECULES.CH4.absorption.forEach(a => {
          const dist = Math.abs(wl - a.wl) / 0.12;
          depth += a.depth * 0.5 * Math.exp(-dist * dist * 0.5);
        });
      }
      depth = Math.min(1, depth);
      const y = pad.t + cH * 0.1 + depth * cH * 0.75;
      points.push({ x, y });
    }
  }

  // Fill
  ctx.beginPath();
  points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.lineTo(points[points.length - 1].x, pad.t + cH);
  ctx.lineTo(pad.l, pad.t + cH);
  ctx.closePath();
  ctx.fillStyle = planet.spectrumColor + '18';
  ctx.fill();

  // Line
  ctx.beginPath();
  points.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.strokeStyle = planet.spectrumColor;
  ctx.lineWidth = 1.5;
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function buildComparisonCards() {
  const grid = document.getElementById('comparisonGrid');
  if (!grid) return;

  PLANETS.forEach(planet => {
    const card = document.createElement('div');
    card.className = `planet-card${planet.isEarth ? ' earth' : ''}`;

    const sigsHTML = planet.signatures.map(s => {
      const present = s.present === null
        ? '<span class="sig-absent">unknown</span>'
        : s.present
          ? `<span class="sig-present">✓ ${s.detail}</span>`
          : `<span class="sig-absent">✗ ${s.detail}</span>`;
      const dotColor = s.present === null ? '#60a5fa' : s.present ? '#34d399' : '#ef4444';
      return `<div class="sig-row">
        <div class="sig-dot" style="background:${dotColor}"></div>
        <span class="sig-name">${s.mol}</span>
        ${present}
      </div>`;
    }).join('');

    card.innerHTML = `
      <div class="planet-header">
        <div class="planet-name">${planet.name}</div>
        <div class="planet-type">${planet.type}</div>
      </div>
      <div class="planet-spectrum">
        <canvas id="spec_${planet.name.replace(/[^a-z0-9]/gi,'')}" height="80"></canvas>
      </div>
      <div class="planet-sigs">
        <div class="planet-sig-title">Detected signatures</div>
        ${sigsHTML}
      </div>
      <div class="planet-verdict" style="color:${planet.verdictColor}">
        ${planet.verdictText}
      </div>
    `;
    grid.appendChild(card);

    setTimeout(() => {
      const c = document.getElementById(`spec_${planet.name.replace(/[^a-z0-9]/gi,'')}`);
      if (c) drawPlanetSpectrum(c, planet);
    }, 100);
  });
}

// ─────────────────────────────────────────────
// SCROLL ANIMATIONS
// ─────────────────────────────────────────────
function initScrollAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.08 });

  const targets = document.querySelectorAll(
    '.gas-card, .mol-card, .planet-card, .sci-card, .ref-item, .dhw-item'
  );
  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity .5s ${i * 0.05}s ease, transform .5s ${i * 0.05}s ease`;
    observer.observe(el);
  });
}

// ─────────────────────────────────────────────
// REDRAW ON RESIZE
// ─────────────────────────────────────────────
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    drawHeroSpectrum();
    drawTransitDiagram();
    drawMainSpectrum();
  }, 150);
});

// ─────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initStarfield();
  initNav();
  buildGasCards();
  buildMoleculeCards();
  buildComparisonCards();
  initToggles();
  initSpectrumTooltip();
  initScrollAnimations();

  // Slight delay to ensure layout is complete
  setTimeout(() => {
    drawHeroSpectrum();
    drawTransitDiagram();
    drawMainSpectrum();
  }, 100);
});
