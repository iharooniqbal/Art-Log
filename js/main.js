document.addEventListener('DOMContentLoaded', () => {
  AL.router.register('dashboard', el => AL.modules.dashboard.render(el));
  AL.router.register('items', el => AL.modules.items.render(el));
  AL.router.register('logs', el => AL.modules.logs.render(el));
  AL.router.register('settings', el => AL.modules.settings.render(el));
  AL.app.init();
});
