/* ===================================================
   Application Entry Point
=================================================== */

(function (app) {
  'use strict';

  function init() {
    app.decorations.init();
    app.fireworks.init();
    app.effects.init();
    app.countdown.init();
    app.modal.init();
    app.steps.init();

    document
      .getElementById('btn-shower-flowers')
      .addEventListener('click', app.effects.triggerFlowerShower);

    document
      .getElementById('btn-launch-fireworks')
      .addEventListener('click', () => app.fireworks.launchSalvo(5));

    const openLetterAlt = document.getElementById('btn-open-heart-finale');
    if (openLetterAlt) {
      openLetterAlt.addEventListener('click', () => {
        document.getElementById('btn-open-heart').click();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window.NewYearApp);
