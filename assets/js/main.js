
(() => {
  const body = document.body;
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  const banner = document.querySelector('[data-cookie-banner]');

  const syncUiState = () => {
    const menuOpen = Boolean(menu?.classList.contains('is-open'));
    const cookieOpen = Boolean(banner?.classList.contains('is-visible'));

    body.classList.toggle('rb-menu-open', menuOpen);
    body.classList.toggle('rb-cookie-open', cookieOpen);

    if (toggle) {
      toggle.setAttribute('aria-expanded', String(menuOpen));
      toggle.setAttribute('aria-label', menuOpen ? 'Zavřít menu' : 'Otevřít menu');
    }
  };

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('is-open');
      syncUiState();
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      menu.classList.remove('is-open');
      syncUiState();
    }));
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !menu.classList.contains('is-open')) return;
      menu.classList.remove('is-open');
      syncUiState();
      toggle.focus();
    });
  }

  const calc = document.querySelector('[data-calculator]');
  if (calc) {
    const distance = calc.querySelector('[data-distance]');
    const price = calc.querySelector('[data-price]');
    const rateLabel = calc.querySelector('[data-rate]');
    const compute = () => {
      const km = Math.max(0, parseFloat(distance.value || '0'));
      const rate = km > 50 ? 28 : 30;
      const result = Math.max(100, Math.round((20 + km * rate) / 10) * 10);
      price.textContent = new Intl.NumberFormat('cs-CZ').format(result) + ' Kč';
      rateLabel.textContent = `Sazba ${rate} Kč/km + nástup 20 Kč · minimum 100 Kč`;
    };
    calc.querySelector('[data-calc]')?.addEventListener('click', compute);
    calc.querySelectorAll('[data-km]').forEach(btn => btn.addEventListener('click', () => { distance.value = btn.dataset.km; compute(); }));
    distance.addEventListener('input', compute);
    compute();
  }

  if (banner && !localStorage.getItem('rb-cookie-choice')) banner.classList.add('is-visible');
  document.querySelector('[data-cookie-accept]')?.addEventListener('click', () => {
    localStorage.setItem('rb-cookie-choice','accepted');
    banner?.classList.remove('is-visible');
    syncUiState();
  });
  document.querySelector('[data-cookie-decline]')?.addEventListener('click', () => {
    localStorage.setItem('rb-cookie-choice','declined');
    banner?.classList.remove('is-visible');
    syncUiState();
  });

  syncUiState();

  document.querySelectorAll('[data-mailto-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const subject = form.dataset.subject || 'Zpráva z webu RB Taxi';
      const body = [...data.entries()].map(([k,v]) => `${k}: ${v}`).join('\n');
      window.location.href = `mailto:${form.dataset.to || 'info@rbgroup.cz'}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  });
})();
