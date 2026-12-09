/* ==========================================================================
   LÓGICA PRINCIPAL DE LA INVITACIÓN (invitacion.html)
   Módulos organizados:
   1. Polvo de hadas / estrellas flotantes
   2. Render de datos desde CONFIG (Hero, Ubicaciones GPS, Itinerario)
   3. Cuenta regresiva en tiempo real
   4. Música de entrada (MP3 propio + caja de música Cenicienta de respaldo)
   5. Formulario RSVP (Nombre, Apellido, Solo o Acompañado -> WhatsApp)
   6. Animación de revelado al hacer scroll
   ========================================================================== */

(function () {
  'use strict';

  /* Coordinación entre el audio del video y la música de fondo (nunca chocan) */
  let pausarMusicaFondo = function () {};
  let silenciarVideoHero = function () {};

  /* ========================================================================
     ICONOS SVG BLANCOS PARA LOS MEDALLONES DEL ITINERARIO
     ======================================================================== */
  const ICONOS_ITINERARIO = {
    recepcion:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6L12 2z"/></svg>',
    entrada:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v2H3v-2zm1-3L2 7l5.5 4L12 4l4.5 7L22 7l-2 8H4z"/></svg>',
    vals:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3" fill="currentColor"/><circle cx="18" cy="16" r="3" fill="currentColor"/></svg>',
    brindis:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 22h8"/><path d="M12 15v7"/><path d="M7 2h10l-1.5 8.5a3.5 3.5 0 0 1-7 0L7 2z"/></svg>',
    cena:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 3v7a3 3 0 0 0 3 3h1v8"/><path d="M7 3v7"/><path d="M10 3v7"/><path d="M17 3v18"/><path d="M17 3c2.4 1.5 3.5 4.2 3.5 7H17"/></svg>',
    pastel:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20h16v-6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v6z"/><path d="M6 12V9a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/><path d="M9 7V4"/><path d="M12 7V4"/><path d="M15 7V4"/></svg>',
    fiesta:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
  };

  /* ========================================================================
     1. POLVO DE HADAS / ESTRELLAS
     ======================================================================== */
  function iniciarPolvoEstrellas() {
    const canvas = document.getElementById('stardust-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let ancho = (canvas.width = window.innerWidth);
    let alto = (canvas.height = window.innerHeight);

    const cantidad = Math.min(54, Math.floor((ancho * alto) / 21000));
    const particulas = Array.from({ length: cantidad }, function () {
      return {
        x: Math.random() * ancho,
        y: Math.random() * alto,
        radio: Math.random() * 1.9 + 0.5,
        vy: -(Math.random() * 0.28 + 0.07),
        vx: (Math.random() - 0.5) * 0.16,
        alfa: Math.random() * 0.65 + 0.2,
        pulso: Math.random() * Math.PI * 2,
        blanca: Math.random() > 0.35,
      };
    });

    window.addEventListener('resize', function () {
      ancho = canvas.width = window.innerWidth;
      alto = canvas.height = window.innerHeight;
    });

    function animar() {
      ctx.clearRect(0, 0, ancho, alto);
      for (const p of particulas) {
        p.y += p.vy;
        p.x += p.vx;
        p.pulso += 0.022;

        if (p.y < -10) {
          p.y = alto + 10;
          p.x = Math.random() * ancho;
        }
        if (p.x < -10) p.x = ancho + 10;
        if (p.x > ancho + 10) p.x = -10;

        const opacidad = p.alfa * (0.45 + 0.55 * Math.sin(p.pulso));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radio, 0, Math.PI * 2);
        ctx.fillStyle = p.blanca
          ? `rgba(235, 247, 255, ${opacidad.toFixed(3)})`
          : `rgba(130, 204, 255, ${opacidad.toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(animar);
    }

    animar();
  }

  /* ========================================================================
     2. RENDERIZAR CONTENIDO DESDE CONFIG
     ======================================================================== */
  function escaparHTML(texto) {
    const div = document.createElement('div');
    div.textContent = texto || '';
    return div.innerHTML;
  }

  function cargarDatosInvitacion() {
    const q = CONFIG.quinceanera;
    document.title = `${q.titulo} — ${q.nombre}`;

    const elTitulo = document.getElementById('hero-titulo');
    const elNombre = document.getElementById('hero-nombre');
    const elFrase = document.getElementById('hero-frase');
    const elFecha = document.getElementById('hero-fecha');
    const elHora = document.getElementById('hero-hora');
    const elPieFirma = document.getElementById('pie-firma');
    const elVestimenta = document.getElementById('texto-vestimenta');
    const elBloqueVestimenta = document.getElementById('bloque-vestimenta');
    const elLimite = document.getElementById('rsvp-limite');

    if (elTitulo) elTitulo.textContent = q.titulo;
    if (elNombre) elNombre.textContent = q.nombre;
    if (elPieFirma) elPieFirma.textContent = q.nombre;
    if (elFrase) elFrase.textContent = q.fraseBienvenida;
    if (elFecha) elFecha.textContent = q.fechaTexto;
    if (elHora) elHora.textContent = q.horaTexto;

    if (q.codigoVestimenta && elVestimenta) {
      elVestimenta.textContent = q.codigoVestimenta;
    } else if (elBloqueVestimenta) {
      elBloqueVestimenta.classList.add('oculto');
    }

    if (elLimite) {
      elLimite.textContent = CONFIG.rsvp.fechaLimiteTexto || '';
    }

    cargarVideoHero();
    cargarLibroCuento();
    renderUbicaciones();
    renderItinerario();
    poblarSelectAcompanantes();
  }

  function cargarVideoHero() {
    const cfg = CONFIG.videoHero;
    const bloque = document.getElementById('hero-video-bloque');
    const videoEl = document.getElementById('video-invitacion');
    const videoFondo = document.getElementById('video-invitacion-fondo');
    const btnAudio = document.getElementById('btn-video-audio');

    if (!bloque || !videoEl) return;

    if (!cfg || !cfg.mostrar || !cfg.archivo) {
      bloque.classList.add('oculto');
      return;
    }

    videoEl.src = cfg.archivo;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.loop = true;

    function actualizarBtnAudio() {
      if (!btnAudio) return;
      const conSonido = !videoEl.muted && videoEl.volume > 0;
      btnAudio.classList.toggle('oculto', conSonido);
    }

    silenciarVideoHero = function () {
      videoEl.muted = true;
      actualizarBtnAudio();
    };

    if (btnAudio) {
      btnAudio.addEventListener('click', function () {
        pausarMusicaFondo();
        videoEl.muted = false;
        videoEl.volume = 0.9;
        videoEl.play().catch(function () {});
        actualizarBtnAudio();
      });
    }

    // Si el invitado activa el volumen desde los controles nativos del video
    videoEl.addEventListener('volumechange', function () {
      if (!videoEl.muted && videoEl.volume > 0) {
        pausarMusicaFondo();
      }
      actualizarBtnAudio();
    });

    if (videoFondo) {
      videoFondo.src = cfg.archivo;
      videoFondo.muted = true;
      videoFondo.playsInline = true;
      videoFondo.loop = true;

      // Mantener sincronizada la capa ambiental desenfocada con el video principal
      videoEl.addEventListener('play', function () {
        videoFondo.currentTime = videoEl.currentTime;
        videoFondo.play().catch(function () {});
      });

      videoEl.addEventListener('pause', function () {
        videoFondo.pause();
      });

      videoEl.addEventListener('seeked', function () {
        videoFondo.currentTime = videoEl.currentTime;
      });
    }

    videoEl.addEventListener('error', function () {
      bloque.classList.add('oculto');
    });

    actualizarBtnAudio();
    videoEl.play().catch(function () {});
  }

  function cargarLibroCuento() {
    const libro = CONFIG.libro;
    if (!libro) return;

    const imgFoto = document.getElementById('libro-foto');
    const placeholder = document.getElementById('libro-foto-placeholder');
    const elLetra = document.getElementById('libro-letra-capital');
    const elResto = document.getElementById('libro-titulo-resto');
    const elParrafos = document.getElementById('libro-parrafos');
    const elCierre = document.getElementById('libro-cierre');
    const elDespedida = document.getElementById('libro-despedida');
    const elFirma = document.getElementById('libro-firma');

    if (elLetra) elLetra.textContent = libro.letraCapital || 'H';
    if (elResto) elResto.textContent = libro.tituloResto || 'abía una vez…';

    if (elParrafos) {
      const lista = Array.isArray(libro.parrafos)
        ? libro.parrafos
        : libro.parrafo
          ? [libro.parrafo]
          : [];
      elParrafos.innerHTML = lista
        .map(function (texto) {
          return `<p class="libro-parrafo">${escaparHTML(texto)}</p>`;
        })
        .join('');
    }

    if (elCierre) elCierre.textContent = libro.cierre || '';
    if (elDespedida) elDespedida.textContent = libro.despedida || '';
    if (elFirma) elFirma.textContent = libro.firma || CONFIG.quinceanera.nombre;

    if (imgFoto) {
      imgFoto.addEventListener('error', function () {
        imgFoto.classList.add('oculto');
        if (placeholder) placeholder.classList.remove('oculto');
      });

      imgFoto.addEventListener('load', function () {
        imgFoto.classList.remove('oculto');
        if (placeholder) placeholder.classList.add('oculto');
      });

      imgFoto.src = libro.foto || 'imagenes/quinceanera.png';
      imgFoto.alt = `Foto de ${CONFIG.quinceanera.nombre}`;
    }
  }

  function renderUbicaciones() {
    const contenedor = document.getElementById('lista-ubicaciones');
    if (!contenedor) return;

    contenedor.innerHTML = CONFIG.ubicaciones
      .map(function (lugar) {
        return `
          <article class="ubicacion-item">
            <div class="ubicacion-cabecera">
              <svg class="ubicacion-pin" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
              </svg>
              <div>
                <span class="ubicacion-badge">${escaparHTML(lugar.etiqueta)}</span>
                <h3 class="ubicacion-nombre">${escaparHTML(lugar.nombreLugar)}</h3>
                <p class="ubicacion-direccion">${escaparHTML(lugar.direccion)}</p>
                <p class="ubicacion-hora">Hora: ${escaparHTML(lugar.hora)}</p>
              </div>
            </div>
            <div class="gps-botones">
              <a
                href="${escaparHTML(lugar.googleMapsUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn-cristal"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>
                </svg>
                <span>Ver en Mapa</span>
              </a>
              ${
                lugar.wazeUrl
                  ? `
                <a
                  href="${escaparHTML(lugar.wazeUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-cristal btn-cristal-secundario"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <polygon points="3 11 22 2 13 21 11 13 3 11" />
                  </svg>
                  <span>Ir con Waze</span>
                </a>
              `
                  : ''
              }
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderItinerario() {
    const lista = document.getElementById('lista-itinerario');
    if (!lista) return;

    lista.innerHTML = CONFIG.itinerario
      .map(function (item) {
        const iconoSvg = ICONOS_ITINERARIO[item.icono] || ICONOS_ITINERARIO.recepcion;
        return `
          <li class="itinerario-fila">
            <span class="itinerario-medallon" aria-hidden="true">${iconoSvg}</span>
            <div class="itinerario-pildora">
              <div class="itinerario-top">
                <h3 class="itinerario-titulo">${escaparHTML(item.titulo)}</h3>
                <span class="itinerario-hora">${escaparHTML(item.hora)}</span>
              </div>
              <p class="itinerario-descripcion">${escaparHTML(item.descripcion)}</p>
            </div>
          </li>
        `;
      })
      .join('');
  }

  function poblarSelectAcompanantes() {
    const select = document.getElementById('rsvp-cantidad');
    if (!select) return;

    const max = Math.max(1, Number(CONFIG.rsvp.maxAcompanantes) || 5);
    select.innerHTML = '';

    for (let i = 1; i <= max; i++) {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = i === 1 ? '1 acompañante' : `${i} acompañantes`;
      select.appendChild(opt);
    }
  }

  /* ========================================================================
     3. CUENTA REGRESIVA EN TIEMPO REAL
     ======================================================================== */
  function iniciarCuentaRegresiva() {
    const fechaObjetivo = new Date(CONFIG.fechaEventoISO).getTime();
    const elDias = document.getElementById('cd-dias');
    const elHoras = document.getElementById('cd-horas');
    const elMinutos = document.getElementById('cd-minutos');
    const elSegundos = document.getElementById('cd-segundos');
    const elMensaje = document.getElementById('contador-mensaje');

    if (Number.isNaN(fechaObjetivo)) return;

    function dosDigitos(valor) {
      return String(valor).padStart(2, '0');
    }

    function actualizar() {
      const ahora = Date.now();
      const diferencia = fechaObjetivo - ahora;

      if (diferencia <= 0) {
        if (elDias) elDias.textContent = '00';
        if (elHoras) elHoras.textContent = '00';
        if (elMinutos) elMinutos.textContent = '00';
        if (elSegundos) elSegundos.textContent = '00';
        if (elMensaje) elMensaje.classList.remove('oculto');
        return;
      }

      const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
      const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
      const segundos = Math.floor((diferencia / 1000) % 60);

      if (elDias) elDias.textContent = dosDigitos(dias);
      if (elHoras) elHoras.textContent = dosDigitos(horas);
      if (elMinutos) elMinutos.textContent = dosDigitos(minutos);
      if (elSegundos) elSegundos.textContent = dosDigitos(segundos);
    }

    actualizar();
    setInterval(actualizar, 1000);
  }

  /* ========================================================================
     4. MÚSICA DE ENTRADA (MP3 PROPIO + CAJA DE MÚSICA CENICIENTA DE RESPALDO)
     ======================================================================== */
  function crearCajaMusicaRespaldo() {
    let audioCtx = null;
    let intervalo = null;
    let indice = 0;
    let sonando = false;

    const melodia = [
      392.0, 493.88, 587.33, 783.99, 739.99, 659.25,
      587.33, 493.88, 440.0, 523.25, 659.25, 587.33,
      392.0, 493.88, 587.33, 659.25, 587.33, 493.88,
      440.0, 493.88, 523.25, 440.0, 392.0, 0,
    ];

    function tocarNota(frecuencia) {
      if (!audioCtx || frecuencia <= 0) return;

      const ahora = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const armonico = audioCtx.createOscillator();
      const ganancia = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frecuencia, ahora);

      armonico.type = 'triangle';
      armonico.frequency.setValueAtTime(frecuencia * 2, ahora);

      ganancia.gain.setValueAtTime(0.0001, ahora);
      ganancia.gain.exponentialRampToValueAtTime(0.08, ahora + 0.03);
      ganancia.gain.exponentialRampToValueAtTime(0.0001, ahora + 1.15);

      osc.connect(ganancia);
      armonico.connect(ganancia);
      ganancia.connect(audioCtx.destination);

      osc.start(ahora);
      armonico.start(ahora);
      osc.stop(ahora + 1.2);
      armonico.stop(ahora + 1.2);
    }

    return {
      iniciar: function () {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return Promise.reject(new Error('Sin Web Audio'));
        if (!audioCtx) audioCtx = new Ctx();

        return audioCtx.resume().then(function () {
          if (sonando) return;
          sonando = true;
          tocarNota(melodia[indice % melodia.length]);
          indice++;
          intervalo = setInterval(function () {
            tocarNota(melodia[indice % melodia.length]);
            indice++;
          }, 520);
        });
      },
      pausar: function () {
        sonando = false;
        if (intervalo) {
          clearInterval(intervalo);
          intervalo = null;
        }
        if (audioCtx && audioCtx.state === 'running') {
          audioCtx.suspend();
        }
      },
    };
  }

  function iniciarMusicaEntrada() {
    const audioEl = document.getElementById('audio-fondo');
    const btnMusica = document.getElementById('btn-musica');
    const bannerMusica = document.getElementById('banner-musica');
    if (!audioEl || !btnMusica) return;

    const cajaRespaldo = crearCajaMusicaRespaldo();
    let usarRespaldo = false;
    let reproduciendo = false;

    const fuente = document.createElement('source');
    fuente.src = CONFIG.musica.archivo;
    fuente.type = 'audio/mpeg';
    fuente.addEventListener('error', function () {
      usarRespaldo = true;
    });

    audioEl.innerHTML = '';
    audioEl.appendChild(fuente);
    audioEl.volume = CONFIG.musica.volumen ?? 0.55;
    audioEl.load();

    audioEl.addEventListener('error', function () {
      usarRespaldo = true;
    });

    function actualizarUI(activo) {
      reproduciendo = activo;
      btnMusica.classList.toggle('reproduciendo', activo);
      btnMusica.setAttribute(
        'aria-label',
        activo ? 'Pausar música de entrada' : 'Reproducir música de entrada'
      );
      if (activo && bannerMusica) {
        bannerMusica.classList.add('oculto');
      }
    }

    function reproducir() {
      // Silenciamos el video si estaba con audio para que nunca suenen dos músicas juntas
      silenciarVideoHero();

      if (usarRespaldo) {
        return cajaRespaldo
          .iniciar()
          .then(function () {
            actualizarUI(true);
            return true;
          })
          .catch(function () {
            actualizarUI(false);
            return false;
          });
      }

      return audioEl
        .play()
        .then(function () {
          actualizarUI(true);
          return true;
        })
        .catch(function (error) {
          if (error && (error.name === 'NotSupportedError' || audioEl.error)) {
            usarRespaldo = true;
            return cajaRespaldo
              .iniciar()
              .then(function () {
                actualizarUI(true);
                return true;
              })
              .catch(function () {
                actualizarUI(false);
                return false;
              });
          }
          actualizarUI(false);
          return false;
        });
    }

    function pausar() {
      if (usarRespaldo) {
        cajaRespaldo.pausar();
      } else {
        audioEl.pause();
      }
      actualizarUI(false);
    }

    pausarMusicaFondo = pausar;

    btnMusica.addEventListener('click', function () {
      if (reproduciendo) {
        pausar();
      } else {
        reproducir();
      }
    });

    if (bannerMusica) {
      bannerMusica.addEventListener('click', function () {
        reproducir();
      });
    }

    try {
      sessionStorage.removeItem('xv_activar_musica');
    } catch (_) {
      // Ignorar si sessionStorage no está disponible
    }

    reproducir().then(function (ok) {
      if (!ok) {
        if (bannerMusica) {
          bannerMusica.classList.remove('oculto');
        }

        const activarAlPrimerToque = function (ev) {
          document.removeEventListener('pointerdown', activarAlPrimerToque);
          document.removeEventListener('keydown', activarAlPrimerToque);

          if (
            ev &&
            ev.target &&
            typeof ev.target.closest === 'function' &&
            ev.target.closest('#btn-musica, #banner-musica, #hero-video-bloque')
          ) {
            return;
          }

          if (!reproduciendo) {
            reproducir();
          }
        };

        document.addEventListener('pointerdown', activarAlPrimerToque, { once: true });
        document.addEventListener('keydown', activarAlPrimerToque, { once: true });
      }
    });
  }

  /* ========================================================================
     5. CONFIRMAR ASISTENCIA (NOMBRE, APELLIDO, SOLO O ACOMPAÑADO)
     ======================================================================== */
  function configurarFormularioRSVP() {
    const form = document.getElementById('form-rsvp');
    const radios = document.querySelectorAll('input[name="modalidad"]');
    const bloqueAcompanantes = document.getElementById('bloque-acompanantes');
    const elError = document.getElementById('rsvp-error');
    const elExito = document.getElementById('rsvp-exito');

    if (!form) return;

    function actualizarBloqueAcompanantes() {
      const seleccionada = form.querySelector('input[name="modalidad"]:checked');
      const vieneAcompanado = seleccionada && seleccionada.value === 'acompanado';
      if (bloqueAcompanantes) {
        bloqueAcompanantes.classList.toggle('oculto', !vieneAcompanado);
      }
    }

    radios.forEach(function (radio) {
      radio.addEventListener('change', actualizarBloqueAcompanantes);
    });
    actualizarBloqueAcompanantes();

    form.addEventListener('submit', function (evento) {
      evento.preventDefault();

      const nombre = (document.getElementById('rsvp-nombre')?.value || '').trim();
      const apellido = (document.getElementById('rsvp-apellido')?.value || '').trim();
      const modalidad =
        form.querySelector('input[name="modalidad"]:checked')?.value || 'solo';
      const cantidad = document.getElementById('rsvp-cantidad')?.value || '1';
      const nombresAcomp = (
        document.getElementById('rsvp-nombres-acompanantes')?.value || ''
      ).trim();
      const mensaje = (document.getElementById('rsvp-mensaje')?.value || '').trim();

      if (elError) elError.classList.add('oculto');
      if (elExito) elExito.classList.add('oculto');

      if (!nombre || !apellido) {
        if (elError) {
          elError.textContent =
            'Por favor escribe tu nombre y tu apellido para confirmar tu asistencia.';
          elError.classList.remove('oculto');
        }
        return;
      }

      const lineas = [
        `✨ *Confirmación de Asistencia — XV Años de ${CONFIG.quinceanera.nombre}* ✨`,
        '',
        `👤 *Invitado:* ${nombre} ${apellido}`,
      ];

      if (modalidad === 'acompanado') {
        const totalPersonas = Number(cantidad) + 1;
        lineas.push(`👥 *Asistencia:* Viene acompañado/a (${totalPersonas} personas en total)`);
        lineas.push(`➕ *Acompañantes:* ${cantidad}`);
        if (nombresAcomp) {
          lineas.push(`📝 *Nombre(s) de acompañante(s):* ${nombresAcomp}`);
        }
      } else {
        lineas.push('👤 *Asistencia:* Asistirá solo/a (1 persona)');
      }

      if (mensaje) {
        lineas.push(`💌 *Dedicatoria:* ${mensaje}`);
      }

      const numeroLimpio = String(CONFIG.rsvp.numeroWhatsApp || '').replace(/\D/g, '');
      const textoCodificado = encodeURIComponent(lineas.join('\n'));
      const urlWhatsApp = `https://wa.me/${numeroLimpio}?text=${textoCodificado}`;

      if (elExito) {
        elExito.innerHTML = `
          ¡Gracias, <strong>${escaparHTML(nombre)} ${escaparHTML(apellido)}</strong>!
          Se está abriendo WhatsApp con tu confirmación lista para enviar.
        `;
        elExito.classList.remove('oculto');
      }

      window.open(urlWhatsApp, '_blank', 'noopener,noreferrer');
    });
  }

  /* ========================================================================
     6. REVELADO SUAVE AL HACER SCROLL
     ======================================================================== */
  function iniciarReveladoScroll() {
    const elementos = document.querySelectorAll('.revelar');
    if (!elementos.length) return;

    if (!('IntersectionObserver' in window)) {
      elementos.forEach(function (el) {
        el.classList.add('visible');
      });
      return;
    }

    const observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visible');
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elementos.forEach(function (el) {
      observador.observe(el);
    });
  }

  /* ========================================================================
     INICIALIZACIÓN GENERAL
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    iniciarPolvoEstrellas();
    cargarDatosInvitacion();
    iniciarCuentaRegresiva();
    iniciarMusicaEntrada();
    configurarFormularioRSVP();
    iniciarReveladoScroll();
  });
})();
