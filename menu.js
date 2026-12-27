/* Menú móvil accesible — glpmurcia.com
   Anuncia si el menú está abierto, lo cierra con Escape y devuelve el foco al botón. */
(function () {
  'use strict';
  var boton = document.querySelector('.nav-hamburger');
  var menu = document.getElementById('navMobile');
  if (!boton || !menu) return;
  function abierto() { return menu.classList.contains('open'); }
  function anunciar() { boton.setAttribute('aria-expanded', abierto() ? 'true' : 'false'); }
  boton.setAttribute('aria-controls', 'navMobile');
  if (document.documentElement.lang === 'en') boton.setAttribute('aria-label', 'Menu');
  anunciar();
  new MutationObserver(anunciar).observe(menu, { attributes: true, attributeFilter: ['class'] });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !abierto()) return;
    var dentro = menu.contains(document.activeElement);
    menu.classList.remove('open');
    if (dentro) boton.focus();
  });
})();
