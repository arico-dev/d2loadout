// Landing sobre la app: solo se oculta al venir de un enlace compartido
// (?build=) o de vuelta de OAuth (?code/?state), donde se entra directo a
// la build. En el resto de visitas la landing va arriba y la app debajo.
(function () {
  try {
    var params = new URLSearchParams(location.search);
    var bypass = params.has('build') || params.has('code') || params.has('state');
    var intro = document.getElementById('introScreen');
    if (intro) intro.hidden = bypass;
  } catch (e) { /* ante cualquier duda se queda la landing visible */ }
})();
