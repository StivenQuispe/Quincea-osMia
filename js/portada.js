/* ==========================================================================
   LÓGICA DE LA TARJETA DE PORTADA (index.html)
   - Polvo de estrellas suave estilo Cenicienta
   - Transición elegante hacia invitacion.html activando la música de entrada
   ========================================================================== */

(function () {
  'use strict';

  /* --- 1. Polvo de estrellas sutil en el fondo --- */
  function iniciarPolvoEstrellas() {
    const canvas = document.getElementById('stardust-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let ancho = (canvas.width = window.innerWidth);
    let alto = (canvas.height = window.innerHeight);

    const cantidad = Math.min(48, Math.floor((ancho * alto) / 22000));
    const particulas = [];

    for (let i = 0; i < cantidad; i++) {
      particulas.push({
        x: Math.random() * ancho,
        y: Math.random() * alto,
        radio: Math.random() * 1.8 + 0.6,
        velocidadY: -(Math.random() * 0.28 + 0.08),
        velocidadX: (Math.random() - 0.5) * 0.18,
        alfa: Math.random() * 0.6 + 0.2,
        pulso: Math.random() * Math.PI * 2,
        dorado: Math.random() > 0.45,
      });
    }

    function redimensionar() {
      ancho = canvas.width = window.innerWidth;
      alto = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', redimensionar);

    function animar() {
      ctx.clearRect(0, 0, ancho, alto);

      for (const p of particulas) {
        p.y += p.velocidadY;
        p.x += p.velocidadX;
        p.pulso += 0.02;

        if (p.y < -10) {
          p.y = alto + 10;
          p.x = Math.random() * ancho;
        }
        if (p.x < -10) p.x = ancho + 10;
        if (p.x > ancho + 10) p.x = -10;

        const opacidad = p.alfa * (0.55 + 0.45 * Math.sin(p.pulso));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fillStyle = p.dorado
          ? `rgba(245, 224, 154, ${opacidad.toFixed(3)})`
          : `rgba(170, 214, 255, ${opacidad.toFixed(3)})`;
        ctx.fill();
      }

      requestAnimationFrame(animar);
    }

    animar();
  }

  /* --- 2. Apertura elegante hacia invitacion.html --- */
  function configurarApertura() {
    const tarjeta = document.getElementById('tarjeta-invitacion');
    if (!tarjeta) return;

    tarjeta.addEventListener('click', function (evento) {
      evento.preventDefault();

      // Indicamos a la segunda página que debe reproducir la música de entrada
      try {
        sessionStorage.setItem('xv_activar_musica', '1');
      } catch (_) {
        // Ignorar si el navegador restringe sessionStorage
      }

      document.body.classList.add('abriendo');

      const destino = tarjeta.getAttribute('href') || 'invitacion.html?play=1';
      setTimeout(function () {
        window.location.href = destino;
      }, 520);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    iniciarPolvoEstrellas();
    configurarApertura();
  });
})();
