// Arranque de la main page introductoria: decide intro vs app antes del
// primer render de main.js. Se saltea si la visita ya entró una vez, si
// viene de un enlace compartido (?build=) o de vuelta de OAuth (?code/?state).
(function () {
  try {
    var params = new URLSearchParams(location.search);
    var seen = false;
    try { seen = localStorage.getItem('d2-intro-seen') === '1'; } catch (e) { /* ignore */ }
    var bypass = seen || params.has('build') || params.has('code') || params.has('state');
    var intro = document.getElementById('introScreen');
    var app = document.getElementById('app');
    if (intro) intro.hidden = bypass;
    if (app) app.hidden = !bypass;
  } catch (e) { /* ante cualquier duda se queda la intro visible */ }
})();
