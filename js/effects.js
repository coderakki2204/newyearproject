/* ===================================================
   Toast Notifications & Flower / Heart Shower
=================================================== */

(function (app) {
  'use strict';

  let petalLayer;
  let toast;
  let toastText;
  let toastTimer = null;

  function showToast(message) {
    toastText.textContent = message;
    toast.classList.remove('hidden');
    toast.classList.add('toast-active');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
      toast.classList.remove('toast-active');
    }, app.config.shower.toastDurationMs);
  }

  function triggerFlowerShower() {
    const { petalCount, petalLifetimeMs } = app.config.shower;
    const toInput = document.getElementById('input-to');
    const toName = (toInput && toInput.value.trim()) || app.config.defaultToName;

    showToast(`Sending you a million hugs & love, ${toName}! ❤️`);
    app.fireworks.launchSalvo(3);

    for (let i = 0; i < petalCount; i++) {
      const el = document.createElement('div');
      const isHeart = i % 5 === 0;
      const isMarigold = i % 3 === 0;
      const size = 12 + Math.random() * 14;
      const color = isMarigold
        ? (i % 2 === 0 ? '#FF9F1C' : '#FFD166')
        : (i % 2 === 0 ? '#FF4D6D' : '#FF8FA3');

      el.className = 'absolute -top-8 animate-petal';
      el.style.left = (Math.random() * 100) + '%';
      el.style.setProperty('--drift', ((Math.random() - 0.5) * 160) + 'px');
      el.style.setProperty('--dur', (3.1 + Math.random() * 2.6) + 's');
      el.style.animationDelay = (Math.random() * 0.9) + 's';

      if (isHeart) {
        el.innerHTML = `<span style="font-size:${size}px; filter:drop-shadow(0 0 6px rgba(255,77,109,0.8))">❤️</span>`;
      } else {
        el.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24"><path d="M12 2 C18 6 22 12 12 22 C2 12 6 6 12 2 Z" fill="${color}" fill-opacity="0.92"/></svg>`;
      }

      petalLayer.appendChild(el);
      setTimeout(() => el.remove(), petalLifetimeMs);
    }
  }

  app.effects = {
    showToast,
    triggerFlowerShower,
    init() {
      petalLayer = document.getElementById('petal-layer');
      toast = document.getElementById('toast');
      toastText = document.getElementById('toast-text');
    }
  };
})(window.NewYearApp);
