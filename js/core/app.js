const AL = window.AL || {};
AL.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    AL.router.init();
  },
  applyTheme() {
    let t = AL.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = AL.storage.getSettings(); s.theme = theme; AL.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    AL.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for ArtLog' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    AL.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    AL.utils.toast('Sample data loaded', 'success');
    AL.router.navigate('dashboard');
  }
};
window.AL = AL;
