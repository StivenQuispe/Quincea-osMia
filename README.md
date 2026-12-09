# Invitación Digital XV Años — Mia Darley (Estilo Cenicienta)

Proyecto limpio y organizado en **HTML, CSS y JavaScript puro** (sin dependencias ni frameworks).

## Estructura del proyecto

```text
quinceañosMia/
├── index.html             # Página 1: Tarjeta portada (invitacion1.png) interactiva
├── invitacion.html        # Página 2: Invitación completa (música, contador, GPS, itinerario, RSVP)
├── css/
│   ├── variables.css      # Paleta Cenicienta (azul zafiro, oro champagne, tipografías)
│   ├── portada.css        # Estilos de la tarjeta de entrada
│   └── invitacion.css     # Estilos de la invitación completa
├── js/
│   ├── config.js          # ARCHIVO ÚNICO DE CONFIGURACIÓN (edita aquí tus datos)
│   ├── portada.js         # Polvo de estrellas y transición mágica hacia invitacion.html
│   └── invitacion.js      # Cuenta regresiva, música, GPS, itinerario y confirmación WhatsApp
├── imagenes/
│   ├── invitacion1.png        # Tarjeta principal y vista previa al compartir
│   ├── fondo-portada.jpg      # Fondo mágico de la portada (rosas, mariposas y castillo)
│   ├── fondo-laterales.jpg    # Guirnaldas de rosas azules y mariposas en los costados (PC/Tablet)
│   ├── libro-cenicienta.jpg   # Libro abierto de cuento de hadas estilo Cenicienta
│   ├── quinceanera.jpg        # (Coloca aquí la foto de tu quinceañera para el libro)
│   ├── escena-hero.jpg        # Escena Cenicienta, castillo bajo la luna y rosas azules
│   ├── escena-ubicacion.jpg   # Escena carroza de cristal y zapatilla sobre cojín real
│   └── escena-escalera.jpg    # Escena escalinata del palacio, mariposas y rosas azules
├── audio/
│   └── musica.mpeg            # Música de entrada
└── video/
    └── invitacion.mp4         # Video mágico vertical (9:16) del Hero
```

## Cómo personalizarla en 2 minutos

1. Abre **`js/config.js`** y modifica:
   - `fechaEventoISO`: fecha y hora exacta para la cuenta regresiva.
   - `quinceanera`: fecha en texto, hora, frase y código de vestimenta.
   - `ubicaciones`: nombre del salón, dirección, enlace de **Google Maps** y enlace de **Waze**.
   - `itinerario`: horarios, títulos y descripciones de cada momento.
   - `rsvp.numeroWhatsApp`: tu número con código de país (sin `+` ni espacios) donde llegarán las confirmaciones.
2. Copia tu canción favorita en **`audio/musica.mp3`** (si aún no la pones, suena una melodía suave de caja de música de respaldo).
3. Si deseas ajustar colores o fuentes, están centralizados al inicio de **`css/variables.css`**.

## Cómo subirla gratis para compartir por WhatsApp

- **Netlify Drop:** entra a [app.netlify.com/drop](https://app.netlify.com/drop), arrastra la carpeta `quinceañosMia` y te dará el link listo para compartir en segundos.
- **GitHub Pages / Vercel:** sube la carpeta a un repositorio de GitHub y activa Pages o conéctalo a Vercel.
