/* ==========================================================================
   AURA FLOWERS · CONFIGURACIÓN
   --------------------------------------------------------------------------
   Todo lo que Aura Flowers puede cambiar sin tocar el diseño.
   · Respeta las comillas "" y las comas del final de cada línea.
   · Un valor vacío ("") desactiva / oculta lo que depende de él.
   · NUNCA pongas aquí contraseñas ni claves privadas: este archivo es público.
   Guía completa: CONFIGURACION.md
   ========================================================================== */

window.AURA_CONFIG = {

  marca: {
    nombre: "Aura Flowers",
    creadora: "Amanda",
    ciudad: "Lloret de Mar",
    url: "https://auraflowers21.com"
  },

  contacto: {
    // WhatsApp: número internacional sin "+" ni espacios
    whatsapp: "34633847052",
    telefono: "+34 633 84 70 52",
    // Email público de atención al cliente (vacío = no se muestra)
    email: "auraflowers21@gmail.com"
  },

  /* Redes sociales: pega la URL completa del perfil. Vacío = el botón no aparece. */
  redes: {
    instagram: "https://www.instagram.com/aura_flowers21/",
    instagramUsuario: "aura_flowers21",
    // Vídeo destacado de la portada (archivo MP4 alojado en la web). Vacío = no se muestra.
    videoDestacado: "assets/video/aura-reel-silice.mp4",
    videoPortada: "assets/video/aura-reel-silice-portada.jpg",
    // Publicación original en Instagram (para el enlace "Verlo en Instagram").
    reelDestacado: "https://www.instagram.com/reel/Dee66YEC9qu/",
    tiktok: "",      // p. ej. "https://www.tiktok.com/@tu_usuario"
    facebook: "",    // p. ej. "https://www.facebook.com/tu_pagina"
    pinterest: ""
  },

  /* ------------------------------------------------------------------------
     PEDIDOS
     endpoint: URL de la "Aplicación web" de Google Apps Script que guarda los
     pedidos en Google Sheets y descuenta el stock (ver CONFIGURACION.md, paso 2).
     Mientras esté vacío, el cliente completa todo el checkout y el pedido se
     envía a Aura Flowers por WhatsApp con todos sus datos (no se simula nada).
     ------------------------------------------------------------------------ */
  pedidos: {
    endpoint: "",
    prefijo: "AF",
    // Horas en las que Aura Flowers se compromete a confirmar el pedido
    horasConfirmacion: 24
  },

  /* ------------------------------------------------------------------------
     PAGOS · Bizum y transferencia bancaria
     Rellena estos datos cuando quieras que aparezcan en la confirmación del
     pedido. Si están vacíos, al cliente se le indica que los recibirá junto
     con la confirmación (por email o WhatsApp).
     ------------------------------------------------------------------------ */
  pagos: {
    bizum: {
      activo: false,       // Desactivado: solo se acepta transferencia
      telefono: "",        // Teléfono asociado a Bizum de Aura Flowers
      titular: ""          // Nombre que verá el cliente al enviar el Bizum
    },
    transferencia: {
      activo: true,
      iban: "BE64 9059 7050 8952", // IBAN de la cuenta de Aura Flowers
      titular: "Amanda Carrasco Guijarro", // Titular de la cuenta
      banco: ""            // Opcional
    },
    // Texto adicional que se muestra junto a las instrucciones de pago (opcional)
    instrucciones: "",
    // Plazo para realizar el pago una vez confirmado el pedido
    plazoPagoHoras: 48
  },

  /* ------------------------------------------------------------------------
     SEGUIMIENTO Y PUBLICIDAD
     Pega solo el ID (no el script completo). Solo se cargan si el visitante
     acepta las cookies en el aviso que aparece automáticamente.
     ------------------------------------------------------------------------ */
  seguimiento: {
    metaPixelId: "",               // Meta (Facebook/Instagram) Pixel, p. ej. "123456789012345"
    googleAnalyticsId: "",         // Google Analytics 4, empieza por "G-"
    googleAdsId: "",               // Google Ads, empieza por "AW-"
    googleAdsEtiquetaPedido: "",   // Etiqueta de la conversión "Pedido" de Google Ads
    tiktokPixelId: ""              // TikTok Pixel
  },

  /* Datos legales (obligatorios en una tienda online en España: LSSI-CE). */
  legal: {
    titular: "Amanda Carrasco Guijarro", // Nombre y apellidos o razón social
    nif: "",
    domicilio: "Carrer de les Puntaires, 17310 Lloret de Mar (Girona)",
    email: "auraflowers21@gmail.com"
  }
};
