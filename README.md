# Frutería El Mandarino — Plantilla demo

Landing page para negocio local, hecha con **HTML, CSS y JavaScript puro** (sin frameworks ni dependencias).

**Estilo:** Alegre y redondeado, con colores de fruta y notas escritas a mano.

## Qué incluye
- **Arma tu canasta** con botones + / −, total en vivo y barra de "delivery gratis" desde un monto mínimo.
- En celular aparece un botón flotante **Ver canasta** con la cantidad y el total.
- **Canastas listas** (familiar, ensalada, jugos) con pedido directo.
- Cinta "De temporada" y frutas y verduras ilustradas en SVG (no requiere fotos).
- Botón flotante y enlaces a **WhatsApp** con mensajes ya escritos.
- Menú móvil, diseño adaptable a celular, tablet y escritorio, y animaciones suaves (se desactivan si el usuario prefiere menos movimiento).
- Mapa de Google, horarios y redes sociales.

## Cómo personalizar
Todo se edita en **`config/site-config.js`**, sin tocar el HTML:

- Nombre, teléfono, WhatsApp (`whatsapp: '51XXXXXXXXX'`), correo, dirección y horarios.
- `openingHours`: horario real para el indicador *Abierto / Cerrado* (0 = domingo).
- `social`: deja el valor vacío (`''`) para ocultar una red.
- `products`: nombre, categoría, unidad (kg, 500 g, unidad, mano, vaso), precio, `icon` y `tag` opcional.
- `baskets`, `season` y `minDelivery`.
- `messages`: textos que se envían por WhatsApp.

Los colores y la tipografía están al inicio de `css/style.css` (variables `:root`).

## Estructura
```
index.html
config/site-config.js   ← datos del negocio
css/style.css           ← estilos
css/responsive.css      ← celular y tablet
js/main.js              ← menú, WhatsApp, horario, formularios (común)
js/catalog.js           ← secciones propias de este rubro
js/contact.js           ← ayudas del formulario
assets/                 ← logo e ilustraciones
```

## Publicar
Sube la carpeta tal cual (con `index.html` en la raíz) a GitHub y conéctala a Cloudflare Pages: sin comando de build y con el directorio de salida `/`.

---
Negocio ficticio de demostración · Plantilla de [SumaqCodeStudio](https://sumaqcodestudio.com/)
