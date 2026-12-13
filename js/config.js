/* ============================================================
   CONFIGURACIÓN DE LA TIENDA — el único lugar que hay que tocar
   para cambiar el número de WhatsApp y los datos de contacto.
   ============================================================ */
window.TIENDA = {
  nombre: "Audio Tecnología",
  ciudad: "Santa Marta",

  /* Número oficial de WhatsApp: indicativo de Colombia (57) + número,
     solo dígitos, sin espacios ni signos. Ejemplo: "573001234567".
     Mientras esté vacío, la página funciona en MODO PRUEBA:
     el botón abre WhatsApp sin destinatario para que puedas probar
     el mensaje, y el resumen se puede copiar. */
  whatsapp: "",

  instagram: "https://www.instagram.com/audiotecnologia/",
  usuarioInstagram: "@audiotecnologia",

  /* Enlace de «Cómo llegar». Cuando tengan la dirección exacta,
     reemplácenlo por el enlace de Google Maps del local. */
  mapa: "https://www.google.com/maps/search/?api=1&query=Audio+Tecnolog%C3%ADa+Santa+Marta",

  /* Muestra el aviso de referencias de demostración en el catálogo.
     Pásenlo a false cuando el inventario definitivo esté cargado. */
  avisoDemo: true
};
