/* ===================================================
   Festive Visual Decorations
   - Floating Bokeh Lights
   - Rotating Rangoli / Mandala SVG
   - Swaying Marigold Toran
   - Bottom Flickering Diyas
=================================================== */

(function (app) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  function addSvgEl(parent, tag, attrs) {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [key, value] of Object.entries(attrs)) {
      el.setAttribute(key, value);
    }
    parent.appendChild(el);
    return el;
  }

  function renderBokehLights() {
    const layer = document.getElementById('bokeh-layer');
    const { count, colors } = app.config.bokeh;

    for (let i = 0; i < count; i++) {
      const dot = document.createElement('div');
      const size = 18 + (i % 4) * 16;

      dot.className = 'absolute rounded-full blur-xl animate-bokeh';
      dot.style.left = ((i * 19 + 4) % 95) + '%';
      dot.style.top = ((i * 27 + 6) % 90) + '%';
      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.backgroundColor = colors[i % colors.length];
      dot.style.setProperty('--dur', (6 + (i % 5) * 1.8) + 's');
      dot.style.setProperty('--op', (0.12 + (i % 3) * 0.06).toString());
      dot.style.animationDelay = ((i % 6) * 0.7) + 's';

      layer.appendChild(dot);
    }
  }

  function renderMandala() {
    const svg = document.getElementById('mandala-svg');

    addSvgEl(svg, 'circle', {
      cx: 200, cy: 200, r: 190,
      fill: 'none', stroke: '#FFD166', 'stroke-width': 1.2, 'stroke-dasharray': '4 6'
    });
    addSvgEl(svg, 'circle', {
      cx: 200, cy: 200, r: 162,
      fill: 'none', stroke: '#FF758F', 'stroke-width': 1.5
    });
    addSvgEl(svg, 'circle', {
      cx: 200, cy: 200, r: 118,
      fill: 'none', stroke: '#FF9F1C', 'stroke-width': 1.2
    });

    for (let i = 0; i < 12; i++) {
      const group = addSvgEl(svg, 'g', { transform: `rotate(${i * 30} 200 200)` });

      // Outer Lotus Petal
      addSvgEl(group, 'path', {
        d: 'M200 22 C222 68 228 112 200 148 C172 112 178 68 200 22 Z',
        fill: i % 2 === 0 ? '#FF9F1C' : '#FF4D6D',
        'fill-opacity': '0.35',
        stroke: '#FFD166',
        'stroke-width': '1'
      });

      // Inner Gold Petal
      addSvgEl(group, 'path', {
        d: 'M200 72 C214 102 214 128 200 155 C186 128 186 102 200 72 Z',
        fill: '#FFD166',
        'fill-opacity': '0.42'
      });

      // Outer Jewel Dot
      addSvgEl(group, 'circle', { cx: 200, cy: 14, r: 3.5, fill: '#FFD166' });
    }

    addSvgEl(svg, 'circle', {
      cx: 200, cy: 200, r: 28,
      fill: '#D81B60', 'fill-opacity': '0.6', stroke: '#FFD166', 'stroke-width': 2
    });
    addSvgEl(svg, 'circle', { cx: 200, cy: 200, r: 10, fill: '#FFD166' });
  }

  function renderToran() {
    const container = document.getElementById('toran-container');
    const count = app.config.toranCount;

    for (let i = 0; i < count; i++) {
      const strand = document.createElement('div');
      strand.className = 'animate-sway flex flex-col items-center';
      strand.style.animationDelay = (i * 0.28) + 's';
      strand.innerHTML = `
        <svg width="34" height="58" viewBox="0 0 34 58" class="w-7 sm:w-9 h-auto drop-shadow-md">
          <line x1="17" y1="0" x2="17" y2="10" stroke="#FFD166" stroke-width="2" />
          <path d="M17 6 C8 14 5 22 17 28 C29 22 26 14 17 6 Z" fill="#2E7D32" />
          <circle cx="17" cy="21" r="8" fill="#FF9F1C" />
          <circle cx="17" cy="21" r="4" fill="#FFD166" />
          <circle cx="17" cy="36" r="7" fill="#FF6D00" />
          <circle cx="17" cy="36" r="3" fill="#FFD166" />
          <circle cx="17" cy="49" r="4.5" fill="#FF4D6D" />
        </svg>
      `;
      container.appendChild(strand);
    }
  }

  function renderDiyas() {
    const container = document.getElementById('diyas-container');
    const count = app.config.diyaCount;

    for (let i = 0; i < count; i++) {
      const wrap = document.createElement('div');
      wrap.className = i % 2 === 1 ? 'hidden sm:block' : 'block';
      wrap.innerHTML = `
        <svg width="56" height="56" viewBox="0 0 56 56" class="w-12 h-12 sm:w-14 sm:h-14 drop-shadow-[0_0_12px_rgba(255,159,28,0.55)]">
          <defs>
            <radialGradient id="glow-${i}" cx="50%" cy="40%" r="50%">
              <stop offset="0%" stop-color="#FFF3B0" stop-opacity="0.9" />
              <stop offset="50%" stop-color="#FF9F1C" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#FF9F1C" stop-opacity="0" />
            </radialGradient>
          </defs>
          <circle cx="28" cy="20" r="18" fill="url(#glow-${i})" />
          <g class="diya-flame" style="animation-delay:${i * 0.17}s">
            <path d="M28 8 C22 18 22 26 28 29 C34 26 34 18 28 8 Z" fill="#FF9F1C" />
            <path d="M28 14 C25 20 25 25 28 27 C31 25 31 20 28 14 Z" fill="#FFF8D6" />
          </g>
          <path d="M10 31 Q28 49 46 31 Q42 48 28 48 Q14 48 10 31 Z" fill="#B84A27" stroke="#FFD166" stroke-width="1.2" />
          <ellipse cx="28" cy="31" rx="18" ry="4.5" fill="#7A2811" stroke="#FFD166" stroke-width="1" />
        </svg>
      `;
      container.appendChild(wrap);
    }
  }

  app.decorations = {
    init() {
      renderBokehLights();
      renderMandala();
      renderToran();
      renderDiyas();
    }
  };
})(window.NewYearApp);
