/* ===================================================
   Love Letter Modal, Live Name Sync & Copy Wish
=================================================== */

(function (app) {
  'use strict';

  app.modal = {
    init() {
      const { year, defaultToName, defaultFromName } = app.config;

      const modal = document.getElementById('letter-modal');
      const inputTo = document.getElementById('input-to');
      const inputFrom = document.getElementById('input-from');
      const inputMessage = document.getElementById('input-message');
      const badgeText = document.getElementById('badge-text');
      const heroSubtitle = document.getElementById('hero-subtitle');
      const modalTitle = document.getElementById('modal-title');
      const reachedName = document.getElementById('reached-name');
      const finaleName = document.getElementById('finale-name');
      const copyIcon = document.getElementById('copy-icon');
      const copyLabel = document.getElementById('copy-label');

      function getNames() {
        return {
          to: inputTo.value.trim() || defaultToName,
          from: inputFrom.value.trim() || defaultFromName
        };
      }

      function syncNames() {
        const { to, from } = getNames();
        badgeText.textContent = `🎀 For My Cutest ${to} 💕 • ${year}`;
        modalTitle.textContent = `💌 A Letter for ${to}`;
        reachedName.textContent = to;
        if (finaleName) finaleName.textContent = to;

        const fromSpan = document.createElement('span');
        fromSpan.className = 'text-amber-300 font-semibold';
        fromSpan.textContent = from;

        const toSpan = document.createElement('span');
        toSpan.className = 'text-pink-300 font-semibold';
        toSpan.textContent = to;

        heroSubtitle.replaceChildren(
          'Hey cutiee, from ',
          fromSpan,
          ' to ',
          toSpan,
          ' 🥰 — I made a tiny magical surprise just for you! Ready to open it step by step? 💖'
        );
      }

      function openModal() {
        modal.classList.remove('hidden');
      }

      function closeModal() {
        modal.classList.add('hidden');
      }

      function confirmCopied() {
        copyIcon.textContent = '✅';
        copyLabel.textContent = 'Copied!';
        setTimeout(() => {
          copyIcon.textContent = '📋';
          copyLabel.textContent = 'Copy Wish';
        }, 2400);
      }

      function copyWish() {
        const { to, from } = getNames();
        const msg = inputMessage.value.trim();
        const finalText = `🌸 Happy New Year ${year}, ${to}! ❤️ 🌸\n\n${msg}\n\n— Forever yours, ${from} ✨`;

        try {
          const temp = document.createElement('textarea');
          temp.value = finalText;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
          confirmCopied();
        } catch (err) {
          app.effects.showToast('Please select and copy the text manually ❤️');
        }
      }

      inputTo.addEventListener('input', syncNames);
      inputFrom.addEventListener('input', syncNames);

      document.getElementById('btn-open-heart').addEventListener('click', openModal);
      document.getElementById('btn-close-modal').addEventListener('click', closeModal);
      document.getElementById('btn-cancel-modal').addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });

      document.getElementById('btn-copy-wish').addEventListener('click', copyWish);
    }
  };
})(window.NewYearApp);
