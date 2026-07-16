
(() => {
  const body = document.body;
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  const banner = document.querySelector('[data-cookie-banner]');

  const trackConversion = (action, details = {}) => {
    const eventDetail = { action, ...details };
    document.dispatchEvent(new CustomEvent('rb:conversion', { detail: eventDetail }));

    if (localStorage.getItem('rb-cookie-choice') !== 'accepted') return;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'rb_conversion', ...eventDetail });
  };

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
    const compute = (source = 'input') => {
      const km = Math.min(500, Math.max(1, parseFloat(distance.value || '1')));
      const rate = km > 50 ? 28 : 30;
      const result = Math.max(100, Math.round((20 + km * rate) / 10) * 10);
      price.textContent = new Intl.NumberFormat('cs-CZ').format(result) + ' Kč';
      rateLabel.textContent = `Sazba ${rate} Kč/km + nástup 20 Kč · minimum 100 Kč`;
      return { km, result, source };
    };

    calc.querySelector('[data-calc]')?.addEventListener('click', () => {
      const result = compute('button');
      trackConversion('calculator_submit', result);
    });
    calc.querySelectorAll('[data-km]').forEach(btn => btn.addEventListener('click', () => {
      distance.value = btn.dataset.km;
      calc.querySelectorAll('[data-km]').forEach(item => item.setAttribute('aria-pressed', String(item === btn)));
      const result = compute('preset');
      trackConversion('calculator_preset', { ...result, route: btn.textContent.trim() });
    }));
    distance.addEventListener('input', () => compute('input'));
    compute();
  }

  document.querySelectorAll('a[href^="tel:"]').forEach(link => link.addEventListener('click', () => {
    trackConversion('phone_click', { placement: link.closest('header, .home-hero, .mobile-sticky, .final-cta, .order-panel')?.className || 'content' });
  }));
  document.querySelectorAll('a[href^="https://rbweb.esol.cz"]').forEach(link => link.addEventListener('click', () => {
    trackConversion('order_click', { label: link.textContent.trim() });
  }));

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
