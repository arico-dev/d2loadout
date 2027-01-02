// Landing pública ("/"). La app vive en "/app": los enlaces viejos con
// parámetros de la app se redirigen directo, y una sesión de Bungie activa
// salta la landing.
(() => {
  const APP_PARAMS = [
    'build', 'activity', 'variant', 'mods', 'class', 'subclass',
    'code', 'state', 'error', 'oauth', 'oauth_error', 'message'
  ];
  const initialParams = new URLSearchParams(location.search);
  if (APP_PARAMS.some(key => initialParams.has(key))) {
    location.replace('/app' + location.search + location.hash);
    return;
  }

  const root = document.documentElement;
  const I18N = window.D2I18N;
  if (!I18N) return;
  const { detectLang, translator, applyMeta } = I18N;
  let LANG = detectLang();
  const t = translator(() => LANG);

  // La cookie d2_authed (no HttpOnly, sin datos sensibles) solo evita mostrar
  // la landing un instante a quien ya está conectado; la sesión real la
  // confirma /api/oauth/status.
  const hasAuthHint = () => document.cookie.split(';').some(part => part.trim() === 'd2_authed=1');
  const clearAuthHint = () => { document.cookie = 'd2_authed=; Path=/; Max-Age=0; SameSite=Lax'; };
  const hinted = hasAuthHint();
  if (hinted) root.classList.add('auth-pending');

  function appHref() {
    return `/app?lang=${encodeURIComponent(LANG)}`;
  }

  function showLanding() {
    root.classList.remove('auth-pending');
  }

  const authCheck = fetch('/api/oauth/status', { headers: { accept: 'application/json' } })
    .then(res => (res.ok ? res.json() : null))
    .catch(() => null);
  const pendingTimer = setTimeout(showLanding, 1200);
  authCheck.then(data => {
    clearTimeout(pendingTimer);
    if (data && data.connected) {
      location.replace(appHref());
      return;
    }
    if (hinted) clearAuthHint();
    showLanding();
  });

  let statusTimer = null;
  function setStatus(msg, isError = false) {
    const el = document.getElementById('landingStatus');
    if (!el) return;
    if (statusTimer) { clearTimeout(statusTimer); statusTimer = null; }
    el.textContent = msg || '';
    el.hidden = !msg;
    el.classList.toggle('error', !!isError);
    if (msg && !isError) {
      statusTimer = setTimeout(() => { el.hidden = true; statusTimer = null; }, 6000);
    }
  }

  function protocolBlockedText() {
    if (location.protocol === 'https:') return '';
    if (location.protocol === 'http:' && (location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
      return t('useHttps');
    }
    return t('httpBlocked');
  }

  async function startOAuth() {
    const blocked = protocolBlockedText();
    if (blocked) { setStatus(blocked, true); return; }
    setStatus(t('oauthStarting'));
    try {
      const res = await fetch('/api/oauth/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId: '', apiKey: '', redirectUri: location.origin + '/oauth/callback' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data?.message || data?.error || `HTTP ${res.status}`);
      if (!data.authUrl) throw new Error('Missing authUrl');
      window.location.href = data.authUrl;
    } catch (err) {
      setStatus(t('oauthStartFail', err.message || err), true);
    }
  }

  function applyCopy() {
    applyMeta(LANG);
    const setText = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
    for (const flag of document.querySelectorAll('[data-lang]')) {
      const active = flag.dataset.lang === LANG;
      flag.classList.toggle('is-active', active);
      flag.setAttribute('aria-pressed', String(active));
    }
    setText('.kicker', 'Destiny 2');
    setText('#loginBtn', t('login'));
    setText('#landingKicker', t('landingKicker'));
    setText('#landingTitle1', t('landingTitle1'));
    setText('#landingTitle2', t('landingTitle2'));
    setText('#landingTitle3', t('landingTitle3'));
    setText('#landingLead', t('landingLead'));
    setText('#landingCtaLabel', t('landingCta'));
    setText('#landingHow', t('landingHow'));
    setText('#landingTrust', t('landingTrust'));
    setText('#step1Title', t('step1Title'));
    setText('#step1Body', t('step1Body'));
    setText('#step2Title', t('step2Title'));
    setText('#step2Body', t('step2Body'));
    setText('#step3Title', t('step3Title'));
    setText('#step3Body', t('step3Body'));
    setText('#introConnectBtn', t('landingConnect'));
    setText('#handoffText', t('handoffText'));
    setText('#landingCtaLabel2', t('handoffCta'));
    setText('#pvTag', t('pvTag'));
    setText('#pvActivity', t('pvActivity'));
    setText('#pvMods', t('pvMods'));
    setText('#pvStatus', t('pvStatus'));
    setText('#pvTitle', t('pvTitle'));
    const pvMeta = document.getElementById('pvMeta');
    if (pvMeta) {
      pvMeta.setAttribute('aria-label', t('pvMeta'));
      pvMeta.setAttribute('title', t('pvMeta'));
    }
    setText('#pvLoadoutLabel', t('pvLoadoutLabel'));
    setText('#pvItem1', t('pvItem1'));
    setText('#pvItemSlot1', t('pvItemSlot1'));
    setText('#pvItem2', t('pvItem2'));
    setText('#pvItemSlot2', t('pvItemSlot2'));
    setText('#pvChecklistLabel', t('pvChecklistLabel'));
    setText('#pvCheck1', t('pvCheck1'));
    setText('#pvCheck2', t('pvCheck2'));
    setText('#pvCheck3', t('pvCheck3'));
    setText('#pvDim', t('pvDim'));
    setText('#pvCopy', t('pvCopy'));
    setText('#previewCaption', t('pvCaption'));
    const steps = document.getElementById('landingSteps');
    if (steps) steps.setAttribute('aria-label', t('landingHow'));
    setText('#landingGuidesKicker', t('landingGuidesKicker'));
    setText('#landingGuidesTitle', t('landingGuidesTitle'));
    setText('#landingGuidesLead', t('landingGuidesLead'));
    setText('#landingGuidesAll', t('landingGuidesAll'));
    for (const key of [
      'guideOcasoTitle', 'guideOcasoDesc',
      'guideRaidTitle', 'guideRaidDesc',
      'guideDungeonTitle', 'guideDungeonDesc',
      'guidePvpTitle', 'guidePvpDesc',
      'guideGambitTitle', 'guideGambitDesc',
      'guideCampaignTitle', 'guideCampaignDesc'
    ]) {
      setText(`#${key}`, t(key));
    }
    setText('#footerNote', t('footerNote'));
    setText('#footerDim', t('footerDim'));
    setText('#footerGuides', t('footerGuides'));
    setText('#footerFaq', t('footerFaq'));
    setText('#footerPrivacy', t('footerPrivacy'));
    setText('#footerTerms', t('footerTerms'));
    setText('#footerIssues', t('footerIssues'));
    const docHrefs = LANG === 'en'
      ? { footerFaq: '/en/faq', footerPrivacy: '/en/privacy', footerTerms: '/en/terms' }
      : { footerFaq: '/faq', footerPrivacy: '/privacidad', footerTerms: '/terminos' };
    for (const [id, href] of Object.entries(docHrefs)) {
      const el = document.getElementById(id);
      if (el) el.setAttribute('href', href);
    }
    const footerLinks = document.getElementById('footerLinks');
    if (footerLinks) footerLinks.setAttribute('aria-label', t('footerLinksLabel'));
    for (const link of document.querySelectorAll('[data-app-link]')) {
      link.setAttribute('href', appHref());
    }
  }

  function setLanguage(v) {
    if (!v || v === LANG) return;
    LANG = v;
    try {
      localStorage.setItem('d2-lang', v);
      const u = new URL(location.href);
      u.searchParams.set('lang', v);
      history.replaceState({}, '', u.toString());
    } catch { /* ignore */ }
    applyCopy();
  }

  function init() {
    applyCopy();
    for (const flag of document.querySelectorAll('[data-lang]')) {
      flag.addEventListener('click', () => setLanguage(flag.dataset.lang));
    }
    const loginBtn = document.getElementById('loginBtn');
    const connectBtn = document.getElementById('introConnectBtn');
    if (loginBtn) loginBtn.addEventListener('click', startOAuth);
    if (connectBtn) connectBtn.addEventListener('click', startOAuth);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  window.addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    fetch('/api/oauth/status', { headers: { accept: 'application/json' } })
      .then(res => (res.ok ? res.json() : null))
      .then(data => { if (data && data.connected) location.replace(appHref()); })
      .catch(() => {});
  });
})();
