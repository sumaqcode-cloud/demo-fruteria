/* =========================================================
   catalog.js — Canasta interactiva, canastas listas y temporada
   Frutas y verduras ilustradas en SVG (no requieren fotos).
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC, cfg = SC.cfg, esc = SC.esc;

    var leaf = function (x, y, r, c) {
        return '<path d="M' + x + ' ' + y + 'c8-14 22-18 34-14-6 12-20 18-34 14z" fill="' + (c || '#3a9d4a') + '" transform="rotate(' + (r || 0) + ' ' + x + ' ' + y + ')"/>';
    };
    var shine = function (cx, cy, rx, ry) {
        return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" opacity=".35" transform="rotate(-30 ' + cx + ' ' + cy + ')"/>';
    };
    var ART = {
        mandarina: function () {
            return '<circle cx="60" cy="68" r="40" fill="#ff8a1f"/>' +
                '<path d="M60 108a40 40 0 0 0 40-40c0 22-18 34-40 34s-36-10-40-30a40 40 0 0 0 40 36z" fill="#e8700c" opacity=".55"/>' +
                shine(44, 52, 10, 6) + '<path d="M58 30c0-6 2-10 6-12" stroke="#7a4a1c" stroke-width="4" stroke-linecap="round" fill="none"/>' + leaf(62, 26, -10) +
                '<g fill="#e8700c" opacity=".5"><circle cx="72" cy="60" r="1.6"/><circle cx="80" cy="74" r="1.6"/><circle cx="52" cy="84" r="1.6"/><circle cx="66" cy="90" r="1.6"/></g>';
        },
        sandia: function () {
            return '<path d="M12 50a48 48 0 0 0 96 0z" fill="#3a9d4a"/><path d="M18 50a42 42 0 0 0 84 0z" fill="#d9f2c7"/><path d="M23 50a37 37 0 0 0 74 0z" fill="#f2475a"/>' +
                '<g fill="#3b2a20"><ellipse cx="44" cy="62" rx="2.5" ry="4" transform="rotate(20 44 62)"/><ellipse cx="60" cy="70" rx="2.5" ry="4"/><ellipse cx="76" cy="62" rx="2.5" ry="4" transform="rotate(-20 76 62)"/><ellipse cx="52" cy="78" rx="2.5" ry="4" transform="rotate(10 52 78)"/><ellipse cx="68" cy="78" rx="2.5" ry="4" transform="rotate(-10 68 78)"/></g>' +
                '<path d="M30 54h60" stroke="#fff" stroke-width="3" opacity=".35" stroke-linecap="round"/>';
        },
        palta: function () {
            return '<path d="M60 14c18 0 26 22 32 42 8 26-6 52-32 52S20 82 28 56c6-20 14-42 32-42z" fill="#2f6b2a"/>' +
                '<path d="M60 22c14 0 21 20 26 36 7 22-5 42-26 42S27 80 34 58c5-16 12-36 26-36z" fill="#c9e58a"/>' +
                '<circle cx="60" cy="72" r="15" fill="#8a5a33"/>' + shine(54, 66, 5, 3);
        },
        fresa: function () {
            return '<path d="M60 108C34 92 22 70 26 52c3-14 18-18 34-12 16-6 31-2 34 12 4 18-8 40-34 56z" fill="#e8475f"/>' +
                '<path d="M60 108c26-16 38-38 34-56-1 22-14 40-34 52z" fill="#c72f47" opacity=".6"/>' +
                '<g fill="#ffe08a"><circle cx="44" cy="58" r="2"/><circle cx="58" cy="54" r="2"/><circle cx="74" cy="58" r="2"/><circle cx="50" cy="72" r="2"/><circle cx="66" cy="70" r="2"/><circle cx="58" cy="86" r="2"/><circle cx="72" cy="82" r="2"/><circle cx="44" cy="84" r="2"/></g>' +
                '<path d="M60 44l-14-14 6 14-16-4 14 10M60 44l14-14-6 14 16-4-14 10M60 44V26" fill="#3a9d4a" stroke="#3a9d4a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>';
        },
        platano: function () {
            return '<path d="M18 40c4 34 30 58 66 54 10-1 18-6 20-12-26 10-58-4-74-40-2-4-12-6-12-2z" fill="#ffd23f"/>' +
                '<path d="M30 42c10 22 32 40 62 40" stroke="#e8b10f" stroke-width="4" fill="none" stroke-linecap="round"/>' +
                '<path d="M14 36l8-6 4 10z" fill="#6b4a1c"/><circle cx="103" cy="82" r="3" fill="#6b4a1c"/>';
        },
        pina: function () {
            return '<path d="M60 40l-6-24 6 10 6-18 4 16 10-12-6 26z" fill="#3a9d4a"/><path d="M48 40l-12-14 18 8M72 40l14-12-18 8" stroke="#3a9d4a" stroke-width="6" stroke-linecap="round"/>' +
                '<ellipse cx="60" cy="76" rx="30" ry="36" fill="#ffb627"/>' +
                '<path d="M36 56l48 48M32 76l36 36M44 44l44 44M84 56l-48 48M88 76l-36 36M76 44l-44 44" stroke="#e08a00" stroke-width="2.5" opacity=".6"/>' + shine(48, 62, 8, 5);
        },
        mango: function () {
            return '<path d="M30 70c-4-26 16-48 42-46 22 2 30 22 24 42-8 28-30 42-48 36-10-4-16-14-18-32z" fill="#ffb02e"/>' +
                '<path d="M68 26c22 4 30 22 26 40-6 24-26 38-44 36 28-6 40-30 34-52-2-10-8-18-16-24z" fill="#f05a3a" opacity=".6"/>' +
                shine(46, 58, 9, 5) + leaf(70, 26, -40);
        },
        uva: function () {
            var g = '';
            [[48, 44], [66, 44], [84, 44], [40, 60], [58, 60], [76, 60], [50, 76], [68, 76], [58, 92]].forEach(function (p) {
                g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="#8e3fa8"/><circle cx="' + (p[0] - 3) + '" cy="' + (p[1] - 3) + '" r="3" fill="#fff" opacity=".35"/>';
            });
            return '<path d="M66 32c0-8 4-14 10-18" stroke="#6b4a1c" stroke-width="4" fill="none" stroke-linecap="round"/>' + leaf(68, 26, -20) + g;
        },
        tomate: function () {
            return '<circle cx="60" cy="68" r="38" fill="#ef3b36"/><path d="M60 106a38 38 0 0 0 38-38c-2 20-18 32-38 32s-34-12-38-30a38 38 0 0 0 38 36z" fill="#c92621" opacity=".5"/>' +
                shine(44, 54, 9, 5) + '<path d="M60 36l-10-8 6 10-14 0 14 6-6 8 10-8 10 8-6-8 14-6-14 0 6-10z" fill="#3a9d4a"/>';
        },
        lechuga: function () {
            return '<circle cx="60" cy="66" r="40" fill="#7cc75b"/><path d="M24 60c10-20 30-28 48-22 16 6 24 20 22 36" fill="none" stroke="#5aa83a" stroke-width="5" stroke-linecap="round"/>' +
                '<path d="M34 76c6-16 22-24 36-18 10 4 14 14 12 24" fill="none" stroke="#5aa83a" stroke-width="5" stroke-linecap="round"/>' +
                '<circle cx="60" cy="72" r="14" fill="#c4eb9f"/><path d="M60 58v28M48 66l12 6 12-6" stroke="#9fd67a" stroke-width="3" fill="none"/>';
        },
        zanahoria: function () {
            return '<path d="M44 40c10-6 24-4 30 4L48 108c-4 4-8 2-8-2z" fill="#ff8a1f" transform="rotate(-20 60 70)"/>' +
                '<path d="M48 54h14M46 68h12M44 82h10" stroke="#e8700c" stroke-width="3" stroke-linecap="round" transform="rotate(-20 60 70)"/>' +
                '<path d="M62 34c-4-12-2-20 4-24M66 34c2-12 8-18 16-18M58 36c-8-8-16-10-22-8" stroke="#3a9d4a" stroke-width="6" stroke-linecap="round" fill="none"/>';
        },
        limon: function () {
            return '<path d="M18 64c4-4 8-6 10-6 6-18 22-28 36-26 16 2 26 14 28 28 2 0 6 2 10 4-4 4-8 6-10 6-4 16-20 26-34 26-16-2-28-14-30-28-2 0-6-2-10-4z" fill="#a6d93b"/>' +
                '<path d="M30 70c4 14 18 24 32 24" stroke="#7fb51e" stroke-width="4" fill="none" stroke-linecap="round"/>' + shine(48, 52, 9, 5);
        },
        jugo: function (c) {
            c = c || '#ffa630';
            return '<path d="M78 14l-12 34" stroke="#3a9d4a" stroke-width="6" stroke-linecap="round"/>' +
                '<path d="M32 36h56l-8 70c0 4-4 6-8 6H48c-4 0-8-2-8-6z" fill="#fff" opacity=".85" stroke="#e6dccb" stroke-width="3"/>' +
                '<path d="M36 52h48l-6 52c0 2-2 4-4 4H46c-2 0-4-2-4-4z" fill="' + c + '"/>' +
                '<circle cx="88" cy="38" r="14" fill="#ffd23f" stroke="#ffb627" stroke-width="3"/><path d="M88 26v24M76 38h24M80 30l16 16M96 30L80 46" stroke="#ffb627" stroke-width="2"/>' +
                '<ellipse cx="48" cy="70" rx="4" ry="10" fill="#fff" opacity=".35"/>';
        },
        canasta: function () {
            return '<path d="M30 52c0-22 14-36 30-36s30 14 30 36" fill="none" stroke="#a0672e" stroke-width="7" stroke-linecap="round"/>' +
                '<circle cx="46" cy="50" r="14" fill="#ff8a1f"/><circle cx="72" cy="48" r="13" fill="#e8475f"/><circle cx="60" cy="42" r="10" fill="#7cc75b"/>' +
                '<path d="M18 56h84l-10 46c-1 4-4 6-8 6H36c-4 0-7-2-8-6z" fill="#c98a45"/>' +
                '<path d="M24 72h72M28 88h64M44 58l-4 48M60 58v48M76 58l4 48" stroke="#a0672e" stroke-width="3"/>';
        }
    };
    function art(name, color) {
        return '<svg viewBox="0 0 120 120" class="art" aria-hidden="true">' + (ART[name] || ART.mandarina)(color) + '</svg>';
    }
    document.querySelectorAll('[data-art]').forEach(function (el) { el.innerHTML = art(el.getAttribute('data-art')); });

    /* ---------- Temporada ---------- */
    var season = document.querySelector('[data-season]');
    if (season) season.innerHTML = (cfg.season || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');

    /* ---------- Canasta ---------- */
    var products = cfg.products || [];
    var qty = products.map(function () { return 0; });
    var tabs = document.querySelector('[data-tabs]');
    var itemsBox = document.querySelector('[data-items]');
    var list = document.querySelector('[data-list]');
    var empty = document.querySelector('[data-empty]');
    var totalEl = document.querySelector('[data-total]');
    var countEl = document.querySelector('[data-count]');
    var sendBtn = document.querySelector('[data-send]');
    var clearBtn = document.querySelector('[data-clear]');
    var prog = document.querySelector('[data-progress]');
    var progText = document.querySelector('[data-progress-text]');
    var fab = document.createElement('a');
    fab.className = 'basket-fab';
    fab.href = '#canasta-resumen';
    fab.hidden = true;
    document.body.appendChild(fab);
    var basketEl = document.querySelector('[data-basket]');
    if (basketEl) basketEl.id = 'canasta-resumen';

    // "2 kg", "1 vaso", "3 unidades", "2 x 500 g"
    function qtyText(q, unit) {
        if (unit === 'kg') return q + ' kg';
        if (/^\d/.test(unit)) return q + ' x ' + unit;
        if (q === 1) return '1 ' + unit;
        return q + ' ' + (unit === 'unidad' ? 'unidades' : unit + 's');
    }

    var currentCat = (cfg.categories && cfg.categories[0]) ? cfg.categories[0].id : null;
    var tints = { frutas: '#ffe4c4', verduras: '#dcf2cf', jugos: '#ffe0e4' };

    function stepper(i) {
        return qty[i] > 0
            ? '<div class="stepper"><button type="button" data-step="-1" data-i="' + i + '" aria-label="Quitar uno">−</button><output>' + qty[i] + '</output><button type="button" data-step="1" data-i="' + i + '" aria-label="Agregar uno">+</button></div>'
            : '<button type="button" class="add-btn" data-step="1" data-i="' + i + '">+ Agregar</button>';
    }
    function renderItems() {
        itemsBox.innerHTML = products.map(function (p, i) {
            if (currentCat && p.category !== currentCat) return '';
            return '<article class="item reveal' + (qty[i] ? ' in-basket' : '') + '" data-card="' + i + '">' +
                '<div class="item-media' + (p.photo ? ' has-photo' : '') + '" style="--tint:' + (tints[p.category] || '#fff1dc') + '">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy" width="560" height="560">' : art(p.icon, p.color)) + (p.tag ? '<span class="item-tag">' + esc(p.tag) + '</span>' : '') + '</div>' +
                '<h3>' + esc(p.name) + '</h3>' +
                '<p class="item-price"><strong>' + SC.money(p.price) + '</strong> <span>x ' + esc(p.unit) + '</span></p>' +
                '<div class="item-ctrl" data-ctrl="' + i + '">' + stepper(i) + '</div>' +
            '</article>';
        }).join('');
        SC.observeReveal(itemsBox);
    }
    function renderBasket() {
        var total = 0, count = 0, rows = [];
        products.forEach(function (p, i) {
            if (!qty[i]) return;
            var sub = qty[i] * p.price;
            total += sub; count += qty[i];
            rows.push('<li><span class="bl-ico' + (p.photo ? ' has-photo' : '') + '">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="" width="40" height="40">' : art(p.icon, p.color)) + '</span><div><strong>' + esc(p.name) + '</strong><small>' + esc(qtyText(qty[i], p.unit)) + '</small></div><span class="bl-sub">' + SC.money(sub) + '</span></li>');
        });
        list.innerHTML = rows.join('');
        empty.hidden = rows.length > 0;
        clearBtn.hidden = rows.length === 0;
        totalEl.textContent = SC.money(total);
        countEl.textContent = count;
        countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
        sendBtn.disabled = rows.length === 0;
        fab.hidden = rows.length === 0;
        fab.innerHTML = '🧺 Ver canasta <b>' + count + '</b> · ' + SC.money(total);
        var min = cfg.minDelivery || 0;
        if (min) {
            var pct = Math.min(100, Math.round(total / min * 100));
            prog.style.width = pct + '%';
            progText.textContent = total >= min ? '🎉 ¡Tienes delivery gratis!' : 'Te faltan ' + SC.money(min - total) + ' para delivery gratis';
        }
    }
    if (tabs && itemsBox) {
        tabs.innerHTML = (cfg.categories || []).map(function (c, i) {
            return '<button type="button" role="tab" aria-selected="' + (i === 0) + '" data-cat="' + esc(c.id) + '">' + esc(c.name) + '</button>';
        }).join('');
        tabs.addEventListener('click', function (e) {
            var b = e.target.closest('[data-cat]');
            if (!b) return;
            tabs.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
            currentCat = b.getAttribute('data-cat');
            renderItems();
        });
        itemsBox.addEventListener('click', function (e) {
            var b = e.target.closest('[data-step]');
            if (!b) return;
            var i = +b.getAttribute('data-i');
            qty[i] = Math.max(0, Math.min(30, qty[i] + +b.getAttribute('data-step')));
            var ctrl = itemsBox.querySelector('[data-ctrl="' + i + '"]');
            if (ctrl) ctrl.innerHTML = stepper(i);
            var card = itemsBox.querySelector('[data-card="' + i + '"]');
            if (card) card.classList.toggle('in-basket', qty[i] > 0);
            var focusBtn = ctrl && ctrl.querySelector('[data-step="' + b.getAttribute('data-step') + '"]');
            if (focusBtn) focusBtn.focus();
            renderBasket();
        });
        clearBtn.addEventListener('click', function () { qty = qty.map(function () { return 0; }); renderItems(); renderBasket(); });
        sendBtn.addEventListener('click', function () {
            var total = 0, lines = [cfg.messages.order || 'Hola, quiero pedir:'];
            products.forEach(function (p, i) {
                if (!qty[i]) return;
                total += qty[i] * p.price;
                lines.push('• ' + qtyText(qty[i], p.unit) + ' de ' + p.name + ' — ' + SC.money(qty[i] * p.price));
            });
            lines.push('Total aprox.: ' + SC.money(total));
            window.open(SC.waUrl(lines.join('\n')), '_blank', 'noopener');
        });
        renderItems();
        renderBasket();
    }

    /* ---------- Canastas listas ---------- */
    var bk = document.querySelector('[data-baskets]');
    if (bk) {
        bk.innerHTML = (cfg.baskets || []).map(function (b) {
            var msg = (cfg.messages.basket || 'Hola, quiero pedir la ') + b.name + ' (' + SC.money(b.price) + ').';
            return '<article class="bcard reveal" style="--c:' + esc(b.color) + '">' +
                (b.photo ? '<div class="bcard-photo"><img src="' + esc(b.photo) + '" alt="' + esc(b.name) + '" loading="lazy" width="800" height="560"></div>' : '<div class="bcard-art">' + (b.icons || []).map(function (n) { return '<span>' + art(n) + '</span>'; }).join('') + '</div>') +
                '<h3>' + esc(b.name) + '</h3>' +
                '<p>' + esc(b.items) + '</p>' +
                '<div class="bcard-foot"><strong>' + SC.money(b.price) + '</strong>' +
                '<a class="btn btn-white" href="' + SC.waUrl(msg) + '" target="_blank" rel="noopener noreferrer">La quiero</a></div>' +
            '</article>';
        }).join('');
    }
})();
