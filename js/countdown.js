/* ===================================================
   Live Countdown Timer to January 1, 2027
=================================================== */

(function (app) {
  'use strict';

  app.countdown = {
    init() {
      const targetDate = app.config.targetDate;
      const cdDays = document.getElementById('cd-days');
      const cdHours = document.getElementById('cd-hours');
      const cdMins = document.getElementById('cd-mins');
      const cdSecs = document.getElementById('cd-secs');
      const countdownWrapper = document.getElementById('countdown-wrapper');
      const newYearReached = document.getElementById('new-year-reached');

      function update() {
        const diff = targetDate - Date.now();

        if (diff <= 0) {
          countdownWrapper.classList.add('hidden');
          newYearReached.classList.remove('hidden');
          return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        cdDays.textContent = String(days).padStart(2, '0');
        cdHours.textContent = String(hours).padStart(2, '0');
        cdMins.textContent = String(mins).padStart(2, '0');
        cdSecs.textContent = String(secs).padStart(2, '0');
      }

      update();
      setInterval(update, 1000);
    }
  };
})(window.NewYearApp);
