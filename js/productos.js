/* ============================================================
   CATÁLOGO — categorías y productos.

   Cómo agregar o cambiar un producto:
   - id:          texto único, sin espacios (no lo cambien después de publicar:
                  es lo que guarda el carrito del cliente).
   - nombre:      como aparece en la tarjeta y en el mensaje de WhatsApp.
   - categoria:   el id de una de las CATEGORIAS de abajo.
   - precio:      número en pesos, sin puntos (1299900). Si no hay precio
                  confirmado, pongan null y la página muestra «Por cotizar».
   - imagen:      ruta de la foto (carpeta img/productos/). Cuadrada, producto
                  completo y centrado sobre fondo claro; 1200 × 1200 px ideal.
   - alt:         descripción corta de la foto (accesibilidad).
   - destacado:   true para mostrarlo en «Productos destacados».
   - demo:        true mientras sea una referencia de demostración.
   - variantes:   opcional. tipo "Color" cambia la foto al elegir el color
                  (cada opción con su propia imagen y su muestra de color).
                  Cualquier otro tipo (Capacidad, Almacenamiento…) puede
                  tener su propio precio por opción.
   ============================================================ */

window.CATEGORIAS = [
  { id: "celulares",  nombre: "Celulares",            imagen: "img/categorias/celulares.webp",         alt: "Celular con pantalla de colores" },
  { id: "tablets",    nombre: "Tablets",              imagen: "img/categorias/tablets.webp",           alt: "Tablet con pantalla verde azulada" },
  { id: "audio",      nombre: "Audio",                imagen: "img/categorias/audio.webp",             alt: "Audífonos de diadema grises" },
  { id: "relojes",    nombre: "Relojes inteligentes", imagen: "img/categorias/relojes.webp",           alt: "Reloj inteligente con correa naranja" },
  { id: "electro",    nombre: "Electrodomésticos",    imagen: "img/categorias/electrodomesticos.webp", alt: "Lavadora de carga frontal blanca" },
  { id: "aires",      nombre: "Aires acondicionados", imagen: "img/categorias/aires.webp",             alt: "Aire acondicionado de pared blanco" }
];

window.PRODUCTOS = [
  {
    id: "celular-67-256",
    nombre: "Celular 6,7″ 256 GB 5G",
    categoria: "celulares",
    precio: 1299900,
    imagen: "img/productos/celular-67-negro.webp",
    alt: "Celular visto por detrás con triple cámara",
    descripcion: "Pantalla de 6,7 pulgadas, 256 GB de almacenamiento, conexión 5G y triple cámara trasera.",
    destacado: true,
    demo: true,
    variantes: {
      tipo: "Color",
      opciones: [
        { id: "negro", nombre: "Negro",       muestra: "#1E1F22", imagen: "img/productos/celular-67-negro.webp" },
        { id: "lila",  nombre: "Lila",        muestra: "#C7B5E2", imagen: "img/productos/celular-67-lila.webp" },
        { id: "verde", nombre: "Verde menta", muestra: "#BFE3CB", imagen: "img/productos/celular-67-verde.webp" }
      ]
    }
  },
  {
    id: "celular-66-128",
    nombre: "Celular 6,6″ 128 GB",
    categoria: "celulares",
    precio: 699900,
    imagen: "img/productos/celular-66-azul.webp",
    alt: "Celular azul visto por detrás con doble cámara",
    descripcion: "Pantalla de 6,6 pulgadas, 128 GB de almacenamiento y doble cámara. Color azul.",
    demo: true
  },
  {
    id: "tablet-11-128",
    nombre: "Tablet 11″ 128 GB Wi-Fi",
    categoria: "tablets",
    precio: 1049900,
    imagen: "img/productos/tablet-11-grafito.webp",
    alt: "Tablet de 11 pulgadas con pantalla encendida",
    descripcion: "Pantalla de 11 pulgadas para estudiar, trabajar y ver series. 128 GB y conexión Wi-Fi.",
    demo: true,
    variantes: {
      tipo: "Color",
      opciones: [
        { id: "grafito", nombre: "Grafito", muestra: "#3B3E44", imagen: "img/productos/tablet-11-grafito.webp" },
        { id: "plata",   nombre: "Plata",   muestra: "#D9DCDF", imagen: "img/productos/tablet-11-plata.webp" }
      ]
    }
  },
  {
    id: "tablet-8-64",
    nombre: "Tablet 8,7″ 64 GB",
    categoria: "tablets",
    precio: null,
    imagen: "img/productos/tablet-8.webp",
    alt: "Tablet compacta con pantalla naranja",
    descripcion: "Tablet compacta de 8,7 pulgadas y 64 GB, cómoda para leer y para los niños.",
    demo: true
  },
  {
    id: "audifonos-diadema-anc",
    nombre: "Audífonos de diadema con cancelación de ruido",
    categoria: "audio",
    precio: 389900,
    imagen: "img/productos/audifonos-diadema-negro.webp",
    alt: "Audífonos inalámbricos de diadema",
    descripcion: "Inalámbricos, con cancelación activa de ruido y almohadillas acolchadas.",
    destacado: true,
    demo: true,
    variantes: {
      tipo: "Color",
      opciones: [
        { id: "negro", nombre: "Negro", muestra: "#1E1F22", imagen: "img/productos/audifonos-diadema-negro.webp" },
        { id: "crema", nombre: "Crema", muestra: "#E8E0D2", imagen: "img/productos/audifonos-diadema-crema.webp" }
      ]
    }
  },
  {
    id: "audifonos-boton",
    nombre: "Audífonos inalámbricos de botón",
    categoria: "audio",
    precio: 159900,
    imagen: "img/productos/audifonos-boton.webp",
    alt: "Audífonos de botón blancos con su estuche de carga",
    descripcion: "Audífonos de botón con estuche de carga. Color blanco.",
    demo: true
  },
  {
    id: "parlante-bluetooth",
    nombre: "Parlante Bluetooth portátil",
    categoria: "audio",
    precio: 249900,
    imagen: "img/productos/parlante-bluetooth.webp",
    alt: "Parlante Bluetooth cilíndrico azul con correa",
    descripcion: "Parlante portátil con correa para llevar a la playa o al parque. Color azul.",
    demo: true
  },
  {
    id: "reloj-inteligente",
    nombre: "Reloj inteligente 1,9″",
    categoria: "relojes",
    precio: 459900,
    imagen: "img/productos/reloj-negro.webp",
    alt: "Reloj inteligente cuadrado con correa deportiva",
    descripcion: "Pantalla de 1,9 pulgadas, notificaciones del celular y seguimiento de actividad.",
    demo: true,
    variantes: {
      tipo: "Color",
      opciones: [
        { id: "negro", nombre: "Negro", muestra: "#1E1F22", imagen: "img/productos/reloj-negro.webp" },
        { id: "plata", nombre: "Plata", muestra: "#CFD2D6", imagen: "img/productos/reloj-plata.webp" }
      ]
    }
  },
  {
    id: "banda-deportiva",
    nombre: "Banda inteligente deportiva",
    categoria: "relojes",
    precio: null,
    imagen: "img/productos/banda-deportiva.webp",
    alt: "Banda inteligente negra con pantalla alargada",
    descripcion: "Banda liviana para contar pasos y medir la actividad diaria. Color negro.",
    demo: true
  },
  {
    id: "lavadora-doble-tina-12",
    nombre: "Lavadora semiautomática doble tina 12 kg",
    categoria: "electro",
    precio: 1199900,
    imagen: "img/productos/lavadora-doble-tina.webp",
    alt: "Lavadora blanca de doble tina con tapas ahumadas",
    descripcion: "Lavadora de doble tina: lava y centrifuga al mismo tiempo. Capacidad de 12 kg.",
    destacado: true,
    demo: true
  },
  {
    id: "nevera-2-puertas-300",
    nombre: "Nevera No Frost 2 puertas 300 L",
    categoria: "electro",
    precio: 2399900,
    imagen: "img/productos/nevera-2-puertas.webp",
    alt: "Nevera plateada de dos puertas con congelador arriba",
    descripcion: "Nevera No Frost de dos puertas con congelador superior. Capacidad de 300 litros.",
    demo: true
  },
  {
    id: "aire-inverter",
    nombre: "Aire acondicionado Inverter",
    categoria: "aires",
    precio: 1649900,
    imagen: "img/productos/aire-inverter.webp",
    alt: "Aire acondicionado de pared blanco",
    descripcion: "Aire acondicionado de pared con tecnología Inverter. Elige la capacidad según el espacio.",
    destacado: true,
    demo: true,
    variantes: {
      tipo: "Capacidad",
      opciones: [
        { id: "12000", nombre: "12.000 BTU", precio: 1649900 },
        { id: "18000", nombre: "18.000 BTU", precio: 2249900 },
        { id: "24000", nombre: "24.000 BTU", precio: null }
      ]
    }
  }
];
