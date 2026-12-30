/* ===================================================
   Interactive HTML5 Canvas Fireworks (with Hearts)
=================================================== */

(function (app) {
  'use strict';

  let canvas;
  let ctx;
  let width = window.innerWidth;
  let height = window.innerHeight;
  const particles = [];

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
  }

  function createHeartBurst(x, y, scale = 0.42) {
    const count = 46;
    const baseColor = Math.random() > 0.35 ? '#FF758F' : '#FFD166';

    for (let i = 0; i < count; i++) {
      const t = (Math.PI * 2 * i) / count;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );

      particles.push({
        x,
        y,
        vx: hx * scale * (0.85 + Math.random() * 0.2),
        vy: hy * scale * (0.85 + Math.random() * 0.2),
        alpha: 1,
        decay: 0.011 + Math.random() * 0.008,
        color: Math.random() > 0.25 ? baseColor : '#FFF3B0',
        size: 2.2 + Math.random() * 1.6,
        gravity: 0.026
      });
    }
  }

  function createBurst(x, y, isGrand = false) {
    if (Math.random() > 0.45) {
      createHeartBurst(x, y, isGrand ? 0.55 : 0.38);
      return;
    }

    const { colors } = app.config.fireworks;
    const count = isGrand ? 70 : 40;
    const baseColor = colors[Math.floor(Math.random() * colors.length)];

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
      const speed = (isGrand ? 2.4 : 1.7) + Math.random() * (isGrand ? 5.2 : 3.6);

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.012 + Math.random() * 0.012,
        color: Math.random() > 0.35
          ? baseColor
          : colors[Math.floor(Math.random() * colors.length)],
        size: (isGrand ? 2.6 : 1.9) + Math.random() * 1.8,
        gravity: 0.042
      });
    }
  }

  function launchSalvo(count = 4) {
    const { salvoDelayMs } = app.config.fireworks;

    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const rx = width * (0.15 + Math.random() * 0.7);
        const ry = height * (0.14 + Math.random() * 0.36);
        createBurst(rx, ry, true);
      }, i * salvoDelayMs);
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.985;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  app.fireworks = {
    launchSalvo,
    init() {
      const { autoIntervalMs, maxAutoParticles, welcomeSalvoCount } = app.config.fireworks;

      canvas = document.getElementById('fireworks-canvas');
      ctx = canvas.getContext('2d');

      window.addEventListener('resize', resizeCanvas);
      resizeCanvas();

      // Click / Tap anywhere on the night sky for fireworks
      canvas.addEventListener('pointerdown', (e) => {
        createBurst(e.clientX, e.clientY, true);
      });

      // Gentle automatic fireworks
      setInterval(() => {
        if (particles.length < maxAutoParticles) {
          createBurst(
            width * (0.12 + Math.random() * 0.76),
            height * (0.12 + Math.random() * 0.38),
            false
          );
        }
      }, autoIntervalMs);

      animate();
      setTimeout(() => launchSalvo(welcomeSalvoCount), 400);
    }
  };
})(window.NewYearApp);
