/* ===================================================
   Step-by-Step Cute Journey Controller
=================================================== */

(function (app) {
  'use strict';

  const STEP_META = [
    { label: 'Welcome', emoji: '🎀' },
    { label: 'Countdown', emoji: '⏳' },
    { label: 'Why You', emoji: '💝' },
    { label: 'Letter', emoji: '💌' },
    { label: 'Celebrate', emoji: '🎆' }
  ];

  const REASON_TOASTS = [
    'Your smile is literally my favorite thing in the world 😊💖',
    'Sending you the tightest virtual teddy hug right now 🤗🧸',
    'Here is to a million more silly laughs together in 2027 😂✨'
  ];

  let currentStep = 0;
  let panels = [];
  let dots = [];
  let stepCaption;

  function renderStep(index) {
    const safeIndex = Math.max(0, Math.min(index, panels.length - 1));
    const isEnteringFinale = safeIndex === panels.length - 1 && currentStep !== safeIndex;
    currentStep = safeIndex;

    panels.forEach((panel, i) => {
      if (i === currentStep) {
        panel.classList.remove('hidden');
        panel.classList.remove('step-enter');
        // Force reflow so the slide-in animation replays cleanly
        void panel.offsetWidth;
        panel.classList.add('step-enter');
      } else {
        panel.classList.add('hidden');
        panel.classList.remove('step-enter');
      }
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('step-dot-active', i === currentStep);
      dot.classList.toggle('step-dot-done', i < currentStep);
      dot.setAttribute('aria-current', i === currentStep ? 'step' : 'false');
    });

    const meta = STEP_META[currentStep];
    stepCaption.textContent = `${meta.emoji} Step ${currentStep + 1} of ${panels.length} • ${meta.label}`;

    if (isEnteringFinale) {
      app.effects.triggerFlowerShower();
      app.fireworks.launchSalvo(4);
    } else if (safeIndex > 0) {
      app.fireworks.launchSalvo(1);
    }
  }

  app.steps = {
    goTo: renderStep,
    init() {
      panels = Array.from(document.querySelectorAll('.step-panel'));
      dots = Array.from(document.querySelectorAll('.step-dot'));
      stepCaption = document.getElementById('step-caption');

      dots.forEach((dot, index) => {
        dot.addEventListener('click', () => renderStep(index));
      });

      document.querySelectorAll('[data-step-next]').forEach((btn) => {
        btn.addEventListener('click', () => renderStep(currentStep + 1));
      });

      document.querySelectorAll('[data-step-prev]').forEach((btn) => {
        btn.addEventListener('click', () => renderStep(currentStep - 1));
      });

      document.querySelectorAll('[data-step-goto]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = Number(btn.getAttribute('data-step-goto'));
          renderStep(target);
        });
      });

      // Cute interactive reason cards
      document.querySelectorAll('.reason-card').forEach((card, index) => {
        card.addEventListener('click', () => {
          card.classList.remove('pop-cute');
          void card.offsetWidth;
          card.classList.add('pop-cute');
          const msg = REASON_TOASTS[index] || 'I love you so much! 💖';
          app.effects.showToast(msg);
        });
      });

      renderStep(0);
    }
  };
})(window.NewYearApp);
