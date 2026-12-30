/* ===================================================
   Shared App Namespace & Configuration
=================================================== */

window.NewYearApp = window.NewYearApp || {};

window.NewYearApp.config = {
  year: 2027,
  targetDate: new Date('2027-01-01T00:00:00').getTime(),
  defaultToName: 'Anjali',
  defaultFromName: 'Rahul',

  bokeh: {
    count: 16,
    colors: ['#FFD166', '#FF758F', '#FF9F1C', '#E91E63']
  },

  toranCount: 12,
  diyaCount: 7,

  fireworks: {
    colors: ['#FFD166', '#FF758F', '#FF9F1C', '#E91E63', '#FFF3B0', '#FF4D6D'],
    autoIntervalMs: 2200,
    maxAutoParticles: 280,
    welcomeSalvoCount: 3,
    salvoDelayMs: 260
  },

  shower: {
    petalCount: 42,
    petalLifetimeMs: 6800,
    toastDurationMs: 3600
  }
};
