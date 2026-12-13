# Audio Tecnología · Tienda web

Sitio de Audio Tecnología, tienda de tecnología y electrodomésticos en Santa Marta.
El cliente navega el catálogo, arma su carrito y lo envía por WhatsApp con el pedido listo.
No hay pasarela de pago: el pago y el envío se acuerdan por chat.

Sitio estático (HTML, CSS y JavaScript sin dependencias). Funciona abriendo `index.html`
o desde cualquier hosting de archivos.

## Ver la página en tu computador

```bash
python3 -m http.server 5178
```

Luego abre <http://localhost:5178>.

## Dónde se actualiza cada cosa

| Qué | Dónde |
| --- | --- |
| Número de WhatsApp, Instagram, mapa | `js/config.js` → `whatsapp: "573001234567"` (vacío = modo prueba) |
| Aviso de productos demo | `js/config.js` → `avisoDemo: false` cuando el inventario sea real |
| Productos, precios, variantes, destacados | `js/productos.js` (cada campo está explicado arriba del archivo) |
| Precio por confirmar | `precio: null` → se muestra «Por cotizar» y va aparte en el mensaje |
| Fotos de productos | `img/productos/` (cuadradas, 1200 × 1200, fondo claro) |
| Fotos de categorías | `img/categorias/` (960 × 1200) |
| Portada | `img/portada/` (versión escritorio 1440 y 2560 px, versión celular vertical) |
| Foto del local | `img/tienda/local-santa-marta.webp` |
| Logos y favicon | `img/marca/` (sacados del manual LOGOS.pdf) |

## Cómo funciona el pedido

- El carrito se guarda en el navegador (`localStorage`), así que sobrevive a recargar la
  página y a volver desde WhatsApp.
- «Enviar pedido por WhatsApp» arma un mensaje con una línea por artículo: nombre,
  variante, cantidad, precio unitario y subtotal. Los artículos «por cotizar» van en un
  bloque aparte y el mensaje cierra con:
  «¿Me confirman la disponibilidad, cómo puedo pagar y cuánto cuesta el envío?»
- Sin número configurado, el botón abre WhatsApp para elegir un chat de prueba y también
  se puede copiar el resumen.

## Pendiente antes de publicar

- Reemplazar los 12 productos demo (marcados «Demo») por el inventario real, con precios
  confirmados y fotos del fabricante o de la tienda.
- Poner el número oficial de WhatsApp en `js/config.js`.
- Cambiar la foto del local por la original: la actual es un recorte de la publicación de
  Instagram (756 px de ancho).
- Las fotos de portada, categorías y productos son generadas con IA (Canva) como apoyo
  visual de la vista previa.
