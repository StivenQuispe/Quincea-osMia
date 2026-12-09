/* ==========================================================================
   CONFIGURACIÓN CENTRAL DE LA INVITACIÓN — XV AÑOS MIA DARLEY
   --------------------------------------------------------------------------
   Edita únicamente este archivo para personalizar:
   - Nombre, frase, fecha y hora de la cuenta regresiva
   - Música de entrada (audio/musica.mp3)
   - Dirección y enlaces GPS (Google Maps / Waze)
   - Itinerario detallado del evento
   - Número de WhatsApp para recibir confirmaciones de asistencia
   ========================================================================== */

const CONFIG = {
  /* 1. DATOS PRINCIPALES */
  quinceanera: {
    nombre: 'Mia Darley',
    titulo: 'Mis Quince Años',
    fraseBienvenida:
      'Con la bendición de Dios y el amor de mi familia, tengo el honor de invitarte a mis quince años.',
    fechaTexto: 'Sábado, 16 de Enero de 2027',
    horaTexto: '7:00 PM',
    codigoVestimenta: 'Elegante / Formal (Evitar color azul celeste)',
  },

  /* 2. FECHA EXACTA PARA LA CUENTA REGRESIVA (Formato: AAAA-MM-DDTHH:MM:SS) */
  fechaEventoISO: '2027-01-16T19:00:00',

  /* 2B. LIBRO DE CUENTO DE HADAS (FOTO DE LA QUINCEAÑERA + HISTORIA)
     Coloca la foto de tu quinceañera dentro de la carpeta /imagenes
     y escribe aquí el nombre del archivo (actual: imagenes/quinceanera.png) */
  libro: {
    foto: 'imagenes/quinceanera.png',
    letraCapital: 'H',
    tituloResto: 'abía una vez…',
    parrafos: [
      'Una niña soñaba con vivir un día mágico, lucir su vestido de princesa y celebrar sus quince años junto a quienes más ama.',
      'Hoy ese sueño se hace realidad gracias al inmenso amor, esfuerzo y sacrificio de su mamita, quien nunca dejó de luchar por verla feliz.',
      'Comienza un capítulo inolvidable lleno de magia y alegría, y tu presencia lo hará aún más especial.',
    ],
    cierre: '¡Ven y celebra conmigo esta noche mágica!',
    despedida: 'Con cariño,',
    firma: 'Mia Darley',
  },

  /* 3. MÚSICA DE ENTRADA
     Tu canción actual está en: audio/musica.mpeg
     Si el archivo no llegara a cargar, sonará automáticamente una melodía
     suave de caja de música estilo Cenicienta como respaldo. */
  musica: {
    archivo: 'audio/musica.mpeg',
    volumen: 0.55,
    tituloCancion: 'Vals de Cenicienta',
  },

  /* 3B. VIDEO PRINCIPAL DEL HERO (formato vertical 9:16)
     Copiado y organizado sin espacios en: video/invitacion.mp4 */
  videoHero: {
    mostrar: true,
    archivo: 'video/invitacion.mp4',
    etiqueta: 'Video Oficial — Mis XV Años',
  },

  /* 4. UBICACIÓN Y GPS
     Puedes dejar 1 o 2 lugares (ej. Ceremonia y Recepción).
     Para obtener los links: busca el lugar en Google Maps -> Compartir -> Copiar enlace. */
  ubicaciones: [
    {
      etiqueta: 'Recepción y Fiesta',
      nombreLugar: 'Salón Los Ángeles',
      direccion: 'Av. Principal Nº 123 (Edita esta dirección en js/config.js)',
      hora: '7:00 PM',
      googleMapsUrl: 'https://maps.google.com/?q=-8.37915,-74.55387',
      wazeUrl: 'https://waze.com/ul?ll=-8.37915,-74.55387&navigate=yes',
    },
    /* Si también hay ceremonia religiosa, quita las barras de comentario:
    {
      etiqueta: 'Ceremonia Religiosa',
      nombreLugar: 'Parroquia Principal',
      direccion: 'Calle de las Flores Nº 45',
      hora: '5:30 PM',
      googleMapsUrl: 'https://maps.google.com/?q=-8.37915,-74.55387',
      wazeUrl: 'https://waze.com/ul?ll=-8.37915,-74.55387&navigate=yes',
    },
    */
  ],

  /* 5. ITINERARIO DETALLADO DEL EVENTO
     Iconos disponibles: 'recepcion', 'entrada', 'vals', 'brindis', 'cena', 'pastel', 'fiesta' */
  itinerario: [
    {
      hora: '7:00 PM',
      titulo: 'Recepción de Invitados',
      descripcion: 'Disfruta de este momento especial y sesión de fotos de bienvenida.',
      icono: 'recepcion',
    },
    {
      hora: '8:00 PM',
      titulo: 'Gran Entrada y Vals Real',
      descripcion: 'Presentación oficial de Mia Darley, cambio de zapatilla y vals.',
      icono: 'entrada',
    },
    {
      hora: '9:00 PM',
      titulo: 'Cena y Brindis',
      descripcion: 'Compartamos juntos una cena especial y brindis de honor.',
      icono: 'cena',
    },
    {
      hora: '10:30 PM',
      titulo: 'Pastel, Baile y Diversión',
      descripcion: 'Corte del pastel y apertura de pista para celebrar con alegría.',
      icono: 'pastel',
    },
    {
      hora: '1:00 AM',
      titulo: 'Fin del Evento',
      descripcion: 'Gracias por ser parte de esta noche mágica e inolvidable.',
      icono: 'vals',
    },
  ],

  /* 6. CONFIRMACIÓN DE ASISTENCIA (WHATSAPP)
     Escribe el número CON código de país, SIN signos +, espacios ni guiones.
     Ejemplos: Perú 51987654321 | Colombia 573001234567 | México 5215512345678 */
  rsvp: {
    numeroWhatsApp: '51999999999',
    fechaLimiteTexto: 'Por favor confirma tu asistencia antes del 5 de Enero de 2027',
    maxAcompanantes: 5,
  },
};
