// Mapa estelar interactivo: Sirius (Canis Major), Orión y Capricornio
const constellationWrap = document.getElementById('constellationWrap');
const constellationCanvas = document.getElementById('constellationCanvas');
const astroTitle = document.getElementById('astroTitle');
const astroCoords = document.getElementById('astroCoords');
const constellationBtns = document.querySelectorAll('.constellation-btn');

const constellations = {
  sirius: {
    label: 'ASTRO_MAP // SIRIUS',
    coords: 'RA 06h 45m · DEC -16°',
    stars: [
      { name: 'Sirius', x: 0.44, y: 0.28, r: 4.3, color: 'cyan', dx: -12, dy: -6, align: 'right' },
      { name: 'Mirzam', x: 0.24, y: 0.37, r: 3.1, color: 'lilac', dx: -10, dy: 4, align: 'right' },
      { name: 'Muliphein', x: 0.57, y: 0.22, r: 2.3, color: 'lilac', dx: 10, dy: 2, align: 'left' },
      { name: 'Theta CMa', x: 0.48, y: 0.13, r: 2.2, color: 'lilac', dx: 10, dy: 4, align: 'left' },
      { name: 'Wezen', x: 0.58, y: 0.61, r: 3.5, color: 'magenta', dx: 12, dy: 3, align: 'left' },
      { name: 'Adhara', x: 0.45, y: 0.78, r: 3.6, color: 'cyan', dx: 0, dy: 16, align: 'center' },
      { name: 'Furud', x: 0.25, y: 0.75, r: 2.4, color: 'lilac', dx: -8, dy: 14, align: 'right' },
      { name: 'Aludra', x: 0.77, y: 0.72, r: 2.9, color: 'lilac', dx: 0, dy: 16, align: 'center' },
    ],
    edges: [
      [3, 0], [3, 2], [2, 0],
      [0, 1], [0, 4],
      [4, 5], [5, 6], [4, 7],
    ],
  },
  orion: {
    label: 'ASTRO_MAP // ORIÓN',
    coords: 'RA 05h 35m · DEC +05°',
    stars: [
      { name: 'Meissa', x: 0.50, y: 0.14, r: 2.3, color: 'lilac', dx: 10, dy: 4, align: 'left' },
      { name: 'Betelgeuse', x: 0.31, y: 0.27, r: 3.9, color: 'magenta', dx: -12, dy: 4, align: 'right' },
      { name: 'Bellatrix', x: 0.67, y: 0.30, r: 3.1, color: 'cyan', dx: 12, dy: 4, align: 'left' },
      { name: 'Alnitak', x: 0.43, y: 0.54, r: 2.8, color: 'cyan', dx: -10, dy: 14, align: 'right' },
      { name: 'Alnilam', x: 0.50, y: 0.51, r: 3.1, color: 'lilac', dx: 0, dy: -12, align: 'center' },
      { name: 'Mintaka', x: 0.57, y: 0.48, r: 2.6, color: 'cyan', dx: 12, dy: 4, align: 'left' },
      { name: 'Saiph', x: 0.36, y: 0.81, r: 2.7, color: 'lilac', dx: -12, dy: 4, align: 'right' },
      { name: 'Rigel', x: 0.68, y: 0.79, r: 3.9, color: 'cyan', dx: 12, dy: 4, align: 'left' },
    ],
    edges: [
      [0, 1], [0, 2], [1, 2],
      [1, 3], [2, 5],
      [3, 4], [4, 5],
      [3, 6], [5, 7], [6, 7],
    ],
  },
  capricornus: {
    label: 'ASTRO_MAP // CAPRICORNIO',
    coords: 'RA 21h 00m · DEC -20°',
    stars: [
      { name: 'Algiedi', x: 0.17, y: 0.26, r: 3.3, color: 'magenta', dx: 0, dy: -12, align: 'center' },
      { name: 'Dabih', x: 0.22, y: 0.38, r: 3.1, color: 'cyan', dx: -10, dy: 4, align: 'right' },
      { name: 'Theta Cap', x: 0.46, y: 0.43, r: 2.4, color: 'lilac', dx: 0, dy: -11, align: 'center' },
      { name: 'Nashira', x: 0.69, y: 0.36, r: 3.1, color: 'cyan', dx: -6, dy: -12, align: 'right' },
      { name: 'Deneb Algedi', x: 0.82, y: 0.28, r: 3.9, color: 'cyan', dx: 0, dy: -12, align: 'center' },
      { name: 'Zeta Cap', x: 0.67, y: 0.66, r: 2.8, color: 'lilac', dx: 10, dy: 5, align: 'left' },
      { name: 'Omega Cap', x: 0.46, y: 0.78, r: 2.7, color: 'lilac', dx: 0, dy: 16, align: 'center' },
      { name: 'Psi Cap', x: 0.31, y: 0.69, r: 2.6, color: 'lilac', dx: -10, dy: 6, align: 'right' },
    ],
    edges: [
      [0, 1], [1, 2], [2, 3], [3, 4],
      [4, 5], [5, 6], [6, 7], [7, 1],
    ],
  },
};

if (constellationCanvas && constellationWrap) {
  const ctx = constellationCanvas.getContext('2d');
  let activeKey = 'sirius';
  let width = 320;
  let height = 280;
  let targetParallax = { x: 0, y: 0 };
  let currentParallax = { x: 0, y: 0 };

  // Estrellas de fondo con distribución fija
  const bgStars = Array.from({ length: 52 }, (_, i) => ({
    x: ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1,
    y: ((Math.sin(i * 78.233) * 24634.6345) % 1 + 1) % 1,
    r: 0.6 + (i % 3) * 0.45,
    depth: 0.3 + (i % 4) * 0.2,
    phase: i * 0.7,
  }));

  const starPalette = {
    lilac: { core: '#F3EEF8', glow: 'rgba(196, 155, 255, 0.85)' },
    cyan: { core: '#E6FFFE', glow: 'rgba(44, 230, 224, 0.9)' },
    magenta: { core: '#FFE6F2', glow: 'rgba(255, 46, 151, 0.9)' },
  };

  function resizeCanvas() {
    const rect = constellationWrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(rect.width, 200);
    height = Math.max(rect.height, 200);
    constellationCanvas.width = Math.round(width * dpr);
    constellationCanvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawStarChart(time) {
    ctx.clearRect(0, 0, width, height);

    currentParallax.x += (targetParallax.x - currentParallax.x) * 0.08;
    currentParallax.y += (targetParallax.y - currentParallax.y) * 0.08;

    const cx = width * 0.5;
    const cy = height * 0.5;

    // Retícula astronómica
    ctx.save();
    ctx.strokeStyle = 'rgba(196, 155, 255, 0.09)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 5]);
    [0.28, 0.44].forEach((factor) => {
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(width, height) * factor, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(196, 155, 255, 0.06)';
    ctx.beginPath();
    ctx.moveTo(cx, 12);
    ctx.lineTo(cx, height - 12);
    ctx.moveTo(12, cy);
    ctx.lineTo(width - 12, cy);
    ctx.stroke();
    ctx.restore();

    // Estrellas de fondo
    bgStars.forEach((s) => {
      const twinkle = prefersReducedMotion
        ? 0.55
        : 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(time * 0.0018 + s.phase));
      const sx = s.x * width + currentParallax.x * 6 * s.depth;
      const sy = s.y * height + currentParallax.y * 6 * s.depth;
      ctx.fillStyle = `rgba(212, 181, 255, ${twinkle.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Líneas de la constelación activa
    const data = constellations[activeKey];
    const pts = data.stars.map((s) => ({
      ...s,
      px: s.x * width + currentParallax.x * 12,
      py: s.y * height + currentParallax.y * 12,
    }));

    ctx.save();
    ctx.strokeStyle = 'rgba(196, 155, 255, 0.62)';
    ctx.lineWidth = 1.4;
    data.edges.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(pts[a].px, pts[a].py);
      ctx.lineTo(pts[b].px, pts[b].py);
      ctx.stroke();
    });
    ctx.restore();

    // Estrellas principales y nombres
    ctx.font = '10px "JetBrains Mono", monospace';
    pts.forEach((s, idx) => {
      const pal = starPalette[s.color] || starPalette.lilac;
      const pulse = prefersReducedMotion
        ? 1
        : 0.88 + 0.18 * Math.sin(time * 0.0025 + idx * 1.1);

      ctx.save();
      ctx.shadowColor = pal.glow;
      ctx.shadowBlur = 12 * pulse;
      ctx.fillStyle = pal.core;
      ctx.beginPath();
      ctx.arc(s.px, s.py, s.r * pulse, 0, Math.PI * 2);
      ctx.fill();

      if (s.r >= 3.4) {
        ctx.strokeStyle = pal.glow;
        ctx.lineWidth = 0.85;
        const arm = s.r * 2.5;
        ctx.beginPath();
        ctx.moveTo(s.px - arm, s.py);
        ctx.lineTo(s.px + arm, s.py);
        ctx.moveTo(s.px, s.py - arm);
        ctx.lineTo(s.px, s.py + arm);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle =
        s.color === 'magenta'
          ? 'rgba(255, 130, 195, 0.92)'
          : s.color === 'cyan'
          ? 'rgba(140, 240, 236, 0.88)'
          : 'rgba(168, 155, 185, 0.88)';
      ctx.textAlign = s.align || 'left';
      ctx.fillText(s.name, s.px + (s.dx || 10), s.py + (s.dy || -8));
    });
  }

  function animateStars(time) {
    drawStarChart(time);
    if (!prefersReducedMotion) requestAnimationFrame(animateStars);
  }

  constellationWrap.addEventListener('mousemove', (e) => {
    if (prefersReducedMotion) return;
    const rect = constellationWrap.getBoundingClientRect();
    targetParallax.x = ((e.clientX - rect.left) / rect.width - 0.5) * 1.2;
    targetParallax.y = ((e.clientY - rect.top) / rect.height - 0.5) * 1.2;
  });

  constellationWrap.addEventListener('mouseleave', () => {
    targetParallax.x = 0;
    targetParallax.y = 0;
  });

  constellationBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.constellation;
      if (!constellations[key]) return;
      activeKey = key;
      constellationBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      astroTitle.textContent = constellations[key].label;
      astroCoords.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-neonCyan shadow-[0_0_6px_#2CE6E0]"></span>${constellations[key].coords}`;
      if (prefersReducedMotion) drawStarChart(0);
    });
  });

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (prefersReducedMotion) drawStarChart(0);
  });



  resizeCanvas();
  requestAnimationFrame(animateStars);
}
