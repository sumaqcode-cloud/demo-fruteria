/* =========================================================
   Frutería El Mandarino — Configuración central
   Cambia precios, productos y canastas aquí sin tocar el HTML.
   ========================================================= */
window.siteConfig = {
    businessName: 'Frutería El Mandarino',
    tagline: 'Lo mejor de la chacra, directo a tu mesa.',

    /* ---------- Contacto ---------- */
    phone: '51945625991',
    phoneDisplay: '+51 945 625 991',
    whatsapp: '51945625991',
    email: 'pedidos@elmandarino.pe',
    address: 'Av. Los Jazmines 444',
    city: 'Arequipa, Perú',
    currency: 'S/',

    schedule: [
        ['Lunes a sábado', '7:00 a.m. – 9:00 p.m.'],
        ['Domingos', '8:00 a.m. – 3:00 p.m.']
    ],
    openingHours: {
        timezone: 'America/Lima',
        days: {
            0: ['08:00', '15:00'],
            1: ['07:00', '21:00'], 2: ['07:00', '21:00'], 3: ['07:00', '21:00'],
            4: ['07:00', '21:00'], 5: ['07:00', '21:00'], 6: ['07:00', '21:00']
        }
    },
    minDelivery: 30,   // Pedido mínimo para delivery gratis (S/)

    social: {
        facebook: 'https://facebook.com/',
        instagram: 'https://instagram.com/',
        tiktok: 'https://tiktok.com/'
    },

    /* ---------- De temporada ---------- */
    season: ['Mandarina', 'Palta fuerte', 'Fresa', 'Mango', 'Uva'],

    /* ---------- Catálogo ----------
       photo: ruta de la foto (img/productos/…). Si no hay foto se usa el dibujo.
       icon: mandarina | sandia | palta | fresa | platano | pina | mango | uva | tomate | lechuga | zanahoria | limon | jugo */
    categories: [
        { id: 'frutas', name: 'Frutas' },
        { id: 'verduras', name: 'Verduras' },
        { id: 'jugos', name: 'Jugos' }
    ],
    products: [
        { name: 'Mandarina', category: 'frutas', unit: 'kg', price: 5.0, icon: 'mandarina', tag: 'Temporada', photo: 'img/productos/mandarina.webp' },
        { name: 'Palta fuerte', category: 'frutas', unit: 'kg', price: 9.0, icon: 'palta', tag: 'Temporada', photo: 'img/productos/palta.webp' },
        { name: 'Fresa', category: 'frutas', unit: '500 g', price: 7.0, icon: 'fresa', photo: 'img/productos/fresa.webp' },
        { name: 'Sandía', category: 'frutas', unit: 'kg', price: 2.5, icon: 'sandia', photo: 'img/productos/sandia.webp' },
        { name: 'Plátano de seda', category: 'frutas', unit: 'mano', price: 4.5, icon: 'platano', photo: 'img/productos/platano.webp' },
        { name: 'Piña golden', category: 'frutas', unit: 'unidad', price: 6.5, icon: 'pina', photo: 'img/productos/pina.webp' },
        { name: 'Mango', category: 'frutas', unit: 'kg', price: 6.0, icon: 'mango', photo: 'img/productos/mango.webp' },
        { name: 'Uva red globe', category: 'frutas', unit: 'kg', price: 8.0, icon: 'uva', photo: 'img/productos/uva.webp' },
        { name: 'Tomate', category: 'verduras', unit: 'kg', price: 4.0, icon: 'tomate', photo: 'img/productos/tomate.webp' },
        { name: 'Lechuga', category: 'verduras', unit: 'unidad', price: 2.5, icon: 'lechuga', photo: 'img/productos/lechuga.webp' },
        { name: 'Zanahoria', category: 'verduras', unit: 'kg', price: 2.8, icon: 'zanahoria', photo: 'img/productos/zanahoria.webp' },
        { name: 'Limón', category: 'verduras', unit: 'kg', price: 6.0, icon: 'limon', photo: 'img/productos/limon.webp' },
        { name: 'Jugo de naranja', category: 'jugos', unit: 'vaso', price: 7.0, icon: 'jugo', color: '#ffa630', photo: 'img/productos/jugo-naranja.webp' },
        { name: 'Jugo surtido', category: 'jugos', unit: 'vaso', price: 8.0, icon: 'jugo', color: '#ff6f61', photo: 'img/productos/jugo-surtido.webp' },
        { name: 'Jugo verde', category: 'jugos', unit: 'vaso', price: 9.0, icon: 'jugo', color: '#7cc75b', photo: 'img/productos/jugo-verde.webp' }
    ],

    /* ---------- Canastas armadas ---------- */
    baskets: [
        { name: 'Canasta familiar', price: 45, items: '2 kg mandarina · 1 kg palta · 1 mano de plátano · 1 piña · 1 kg manzana', color: '#ff8a1f', icons: ['mandarina', 'palta', 'pina'], photo: 'img/canastas/canasta-familiar.webp' },
        { name: 'Canasta ensalada', price: 20, items: '1 kg tomate · 2 lechugas · 1 kg zanahoria · ½ kg limón · 1 palta', color: '#3a9d4a', icons: ['lechuga', 'tomate', 'zanahoria'], photo: 'img/canastas/canasta-ensalada.webp' },
        { name: 'Canasta jugos', price: 25, items: '2 kg naranja · 1 papaya · 1 piña · ½ kg fresa · 1 kg plátano', color: '#e8475f', icons: ['fresa', 'pina', 'jugo'], photo: 'img/canastas/canasta-jugos.webp' }
    ],

    /* ---------- Mensajes de WhatsApp ---------- */
    messages: {
        general: 'Hola, quisiera saber qué frutas tienen hoy.',
        order: 'Hola, quiero pedir esta canasta en Frutería El Mandarino:',
        basket: 'Hola, quiero pedir la '
    }
};
