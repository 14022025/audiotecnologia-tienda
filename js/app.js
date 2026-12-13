/* ============================================================
   Audio Tecnología — catálogo, ficha, carrito y pedido por WhatsApp.
   Los datos se editan en js/config.js y js/productos.js.
   ============================================================ */
(function () {
  'use strict';

  const T = window.TIENDA || {};
  const CATS = window.CATEGORIAS || [];
  const PRODS = window.PRODUCTOS || [];
  const CLAVE = 'audiotecnologia.carrito.v1';
  const CIERRE = '¿Me confirman la disponibilidad, cómo puedo pagar y cuánto cuesta el envío?';
  const MAX = 99;

  const WA_PATH = 'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.9a11.82 11.82 0 0 0-3.48-8.41Z';
  const ICO = {
    carrito: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.3 10.6a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.4L21 8H6.1"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    cerrar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    menos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg>',
    mas: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    basura: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7"/></svg>',
    copiar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    wa: '<svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="' + WA_PATH + '"/></svg>'
  };

  /* ---------- utilidades ---------- */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const pesos = (n) => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const plural = (n, uno, varios) => n + ' ' + (n === 1 ? uno : varios);
  const numeroWhatsApp = () => String(T.whatsapp || '').replace(/\D/g, '');
  const urlWhatsApp = (texto) => (numeroWhatsApp() ? 'https://wa.me/' + numeroWhatsApp() : 'https://wa.me/') + '?text=' + encodeURIComponent(texto);

  const porId = new Map(PRODS.map((p) => [p.id, p]));
  const catPorId = new Map(CATS.map((c) => [c.id, c]));
  const nombreCat = (id) => (catPorId.get(id) || {}).nombre || '';
  const opciones = (p) => (p.variantes && p.variantes.opciones) || [];
  const opcion = (p, v) => { const o = opciones(p); return o.length ? (o.find((x) => x.id === v) || o[0]) : null; };
  const vInicial = (p) => (opciones(p)[0] || {}).id || '';
  const esColor = (p) => !!(p.variantes && /color/i.test(p.variantes.tipo));
  const precioDe = (p, v) => {
    const o = opcion(p, v);
    if (o && Object.prototype.hasOwnProperty.call(o, 'precio')) return o.precio == null ? null : o.precio;
    return p.precio == null ? null : p.precio;
  };
  const imagenDe = (p, v) => { const o = opcion(p, v); return (o && o.imagen) || p.imagen; };
  const altDe = (p, v) => { const o = opcion(p, v); return (p.alt || p.nombre) + (o && esColor(p) ? ', color ' + o.nombre.toLowerCase() : ''); };
  const textoVariante = (p, v) => { const o = opcion(p, v); return o ? p.variantes.tipo + ': ' + o.nombre : 'Variante: única'; };
  const textoBusqueda = new Map(PRODS.map((p) => [p.id, norm([p.nombre, nombreCat(p.categoria), p.descripcion, opciones(p).map((o) => o.nombre).join(' ')].join(' '))]));

  // variante elegida en las tarjetas (se comparte entre destacados y catálogo)
  const elegida = new Map();
  const vTarjeta = (p) => elegida.get(p.id) || vInicial(p);

  /* ---------- carrito: estado y persistencia ---------- */
  function leer() {
    let datos = [];
    try { datos = JSON.parse(localStorage.getItem(CLAVE) || '[]'); } catch (e) { datos = []; }
    if (!Array.isArray(datos)) return [];
    const out = [];
    datos.forEach((l) => {
      const p = l && porId.get(l.id);
      if (!p) return;
      const o = opcion(p, l.v);
      const v = o ? o.id : '';
      const c = Math.max(1, Math.min(MAX, parseInt(l.c, 10) || 1));
      const ya = out.find((x) => x.id === p.id && x.v === v);
      if (ya) ya.c = Math.min(MAX, ya.c + c); else out.push({ id: p.id, v: v, c: c });
    });
    return out;
  }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(carrito)); } catch (e) { /* sin almacenamiento */ } }
  let carrito = leer();

  function agregar(id, v, c) {
    const p = porId.get(id); if (!p) return;
    const o = opcion(p, v); v = o ? o.id : '';
    const ya = carrito.find((x) => x.id === id && x.v === v);
    if (ya) ya.c = Math.min(MAX, ya.c + c); else carrito.push({ id: id, v: v, c: Math.min(MAX, c) });
    guardar(); pintarCarrito(true);
  }
  function cambiarCantidad(clave, delta) {
    const l = carrito.find((x) => x.id + '|' + x.v === clave); if (!l) return;
    l.c = Math.max(1, Math.min(MAX, l.c + delta));
    guardar(); pintarCarrito();
  }
  function quitar(clave) {
    carrito = carrito.filter((x) => x.id + '|' + x.v !== clave);
    guardar(); pintarCarrito();
  }
  function lineas() {
    return carrito.map((l) => {
      const p = porId.get(l.id);
      const pu = precioDe(p, l.v);
      return { clave: l.id + '|' + l.v, p: p, v: l.v, c: l.c, pu: pu, sub: pu == null ? null : pu * l.c };
    });
  }

  /* ---------- mensaje de WhatsApp ---------- */
  function mensaje() {
    const ls = lineas();
    const con = ls.filter((x) => x.pu != null);
    const sin = ls.filter((x) => x.pu == null);
    const out = ['¡Hola, ' + (T.nombre || 'Audio Tecnología') + '! Quiero hacer este pedido desde la página web:', ''];
    if (con.length) {
      out.push('*Artículos con precio*');
      con.forEach((x, i) => out.push((i + 1) + '. ' + x.p.nombre + ' | ' + textoVariante(x.p, x.v) + ' | Cantidad: ' + x.c + ' | Precio unitario: ' + pesos(x.pu) + ' | Subtotal: ' + pesos(x.sub)));
      out.push('*Total artículos con precio: ' + pesos(con.reduce((a, x) => a + x.sub, 0)) + '*');
      out.push('');
    }
    if (sin.length) {
      out.push('*Por cotizar*');
      sin.forEach((x, i) => out.push((i + 1) + '. ' + x.p.nombre + ' | ' + textoVariante(x.p, x.v) + ' | Cantidad: ' + x.c + ' | Precio unitario: por cotizar | Subtotal: por cotizar'));
      out.push('');
    }
    out.push(CIERRE);
    return out.join('\n');
  }

  /* ---------- elementos ---------- */
  const el = {
    cabecera: $('#cabecera'), menu: $('#btn-menu'), nav: $('#nav'),
    contador: $('#contador'), btnCarrito: $('#btn-carrito'),
    categorias: $('#lista-categorias'), destacados: $('#lista-destacados'),
    filtros: $('#filtros'), buscar: $('#buscar'), limpiar: $('#limpiar-busqueda'),
    resultado: $('#resultado'), lista: $('#lista-productos'), sin: $('#sin-resultados'),
    capa: $('#capa'), ficha: $('#ficha'), fichaPanel: $('#ficha-panel'),
    carrito: $('#carrito'), carritoCuerpo: $('#carrito-cuerpo'), carritoPie: $('#carrito-pie'), carritoTitulo: $('#titulo-carrito'),
    barra: $('#barra-pedido'), barraTexto: $('#barra-pedido-texto'), barraTotal: $('#barra-pedido-total'),
    aviso: $('#aviso')
  };

  /* ---------- tarjetas ---------- */
  function htmlPrecio(pr) { return pr == null ? 'Por cotizar' : pesos(pr); }

  function htmlVariantesTarjeta(p, v) {
    const ops = opciones(p);
    if (!ops.length) return '';
    if (esColor(p)) {
      return '<div class="muestras" role="group" aria-label="' + esc(p.variantes.tipo) + '">' +
        ops.map((o) => '<button class="muestra" type="button" data-muestra="' + esc(o.id) + '" aria-pressed="' + (o.id === v) + '" aria-label="' + esc(p.variantes.tipo + ' ' + o.nombre) + '" title="' + esc(o.nombre) + '"><span style="background:' + esc(o.muestra || '#ccc') + '"></span></button>').join('') +
        '</div>';
    }
    const idSel = 'sel-' + p.id + '-' + Math.random().toString(36).slice(2, 7);
    return '<div><label class="solo-lector" for="' + idSel + '">' + esc(p.variantes.tipo) + '</label>' +
      '<select class="selector" id="' + idSel + '" data-selector>' +
      ops.map((o) => '<option value="' + esc(o.id) + '"' + (o.id === v ? ' selected' : '') + '>' + esc(o.nombre) + '</option>').join('') +
      '</select></div>';
  }

  function tarjeta(p) {
    const v = vTarjeta(p);
    const pr = precioDe(p, v);
    const li = document.createElement('li');
    li.innerHTML =
      '<article class="producto" data-id="' + esc(p.id) + '" data-v="' + esc(v) + '">' +
        '<button class="producto__foto" type="button" data-abrir aria-label="Ver ficha de ' + esc(p.nombre) + '">' +
          '<img src="' + esc(imagenDe(p, v)) + '" alt="' + esc(altDe(p, v)) + '" width="1200" height="1200" loading="lazy" decoding="async">' +
          (p.demo ? '<span class="etiqueta-demo">Demo</span>' : '') +
        '</button>' +
        '<div class="producto__cuerpo">' +
          '<h3 class="producto__h"><button class="producto__nombre" type="button" data-abrir>' + esc(p.nombre) + '</button></h3>' +
          htmlVariantesTarjeta(p, v) +
          '<p class="producto__precio' + (pr == null ? ' cotizar' : '') + '" data-precio>' + htmlPrecio(pr) + '</p>' +
          '<div class="producto__accion"><button class="btn btn--tinta" type="button" data-agregar>' + ICO.carrito + '<span>Agregar al carrito</span></button></div>' +
        '</div>' +
      '</article>';
    return li;
  }

  function actualizarTarjetas(id, v) {
    const p = porId.get(id);
    elegida.set(id, v);
    $$('.producto[data-id="' + id + '"]').forEach((art) => {
      art.dataset.v = v;
      const img = $('.producto__foto img', art);
      const src = imagenDe(p, v);
      if (img.getAttribute('src') !== src) { img.src = src; img.alt = altDe(p, v); }
      $$('[data-muestra]', art).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.muestra === v)));
      const sel = $('[data-selector]', art); if (sel && sel.value !== v) sel.value = v;
      const pr = precioDe(p, v);
      const pe = $('[data-precio]', art);
      pe.textContent = htmlPrecio(pr);
      pe.classList.toggle('cotizar', pr == null);
    });
  }

  /* ---------- categorías, destacados y catálogo ---------- */
  const estado = { cat: 'todos', q: '' };
  const contarCat = (id) => PRODS.filter((p) => p.categoria === id).length;

  function pintarCategorias() {
    el.categorias.innerHTML = CATS.map((c) => {
      const n = contarCat(c.id);
      return '<li><button class="categoria" type="button" data-cat="' + esc(c.id) + '">' +
        '<img class="categoria__foto" src="' + esc(c.imagen) + '" alt="' + esc(c.alt || c.nombre) + '" width="960" height="1200" loading="lazy" decoding="async">' +
        '<span class="categoria__pie"><span class="categoria__nombre">' + esc(c.nombre) + '</span>' +
        '<span class="categoria__fila"><span class="categoria__conteo">' + plural(n, 'producto', 'productos') + '</span>' +
        '<span class="categoria__flecha" aria-hidden="true">' + ICO.flecha + '</span></span></span>' +
        '</button></li>';
    }).join('');
  }

  function pintarDestacados() {
    const lista = PRODS.filter((p) => p.destacado);
    el.destacados.replaceChildren.apply(el.destacados, lista.map(tarjeta));
    $('#destacados').hidden = !lista.length;
  }

  function pintarFiltros() {
    const chips = [{ id: 'todos', nombre: 'Todos', n: PRODS.length }].concat(CATS.map((c) => ({ id: c.id, nombre: c.nombre, n: contarCat(c.id) })));
    el.filtros.innerHTML = chips.map((c) => '<button class="filtro" type="button" data-filtro="' + esc(c.id) + '" aria-pressed="' + (estado.cat === c.id) + '">' + esc(c.nombre) + ' <small>' + c.n + '</small></button>').join('');
  }

  function pintarCatalogo() {
    const terminos = norm(estado.q).split(/\s+/).filter(Boolean);
    const lista = PRODS.filter((p) => (estado.cat === 'todos' || p.categoria === estado.cat) && terminos.every((t) => textoBusqueda.get(p.id).includes(t)));
    el.lista.replaceChildren.apply(el.lista, lista.map(tarjeta));
    el.sin.hidden = lista.length > 0;
    $$('[data-filtro]', el.filtros).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === estado.cat)));
    const dondeCat = estado.cat === 'todos' ? '' : ' en ' + nombreCat(estado.cat);
    const dondeQ = estado.q.trim() ? ' para «' + estado.q.trim() + '»' : '';
    el.resultado.textContent = lista.length
      ? (lista.length === PRODS.length ? plural(PRODS.length, 'producto', 'productos') : 'Mostrando ' + lista.length + ' de ' + PRODS.length + ' productos' + dondeCat + dondeQ)
      : 'Sin resultados' + dondeCat + dondeQ;
    el.limpiar.hidden = !estado.q;
  }

  function elegirCategoria(cat, desplazar) {
    estado.cat = cat;
    pintarCatalogo();
    if (desplazar) $('#catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- capas (ficha y carrito) ---------- */
  let focoPrevio = null;
  function mostrar(nodo) {
    if (!nodo.hidden) return;
    focoPrevio = focoPrevio || document.activeElement;
    el.capa.hidden = false; nodo.hidden = false;
    void nodo.offsetWidth;
    el.capa.classList.add('visible'); nodo.classList.add('visible');
    document.documentElement.classList.add('bloqueado');
    cerrarMenu();
  }
  function ocultar(nodo) {
    if (nodo.hidden) return;
    nodo.classList.remove('visible');
    setTimeout(() => { if (!nodo.classList.contains('visible')) nodo.hidden = true; }, 300);
    const otro = nodo === el.carrito ? el.ficha : el.carrito;
    if (otro.hidden || !otro.classList.contains('visible')) {
      el.capa.classList.remove('visible');
      setTimeout(() => { if (!el.capa.classList.contains('visible')) el.capa.hidden = true; }, 260);
      document.documentElement.classList.remove('bloqueado');
      if (focoPrevio && document.contains(focoPrevio)) focoPrevio.focus({ preventScroll: true });
      focoPrevio = null;
    } else {
      const f = $('button, a[href]', otro); if (f) f.focus({ preventScroll: true });
    }
  }
  const abierto = (nodo) => !nodo.hidden && nodo.classList.contains('visible');

  /* ---------- ficha de producto ---------- */
  let ficha = null; // { id, v, c }

  function abrirFicha(id, v, desdeHistorial) {
    const p = porId.get(id); if (!p) return;
    ficha = { id: id, v: (opcion(p, v) || {}).id || '', c: 1 };
    pintarFicha();
    mostrar(el.ficha);
    el.fichaPanel.scrollTop = 0;
    setTimeout(() => { const b = $('.ficha__cerrar', el.fichaPanel); if (b) b.focus({ preventScroll: true }); }, 40);
    if (!desdeHistorial) history.pushState({ ficha: id }, '', '#producto-' + id);
  }
  function cerrarFicha(desdeHistorial) {
    if (el.ficha.hidden) return;
    ocultar(el.ficha);
    ficha = null;
    if (!desdeHistorial && history.state && history.state.ficha) history.back();
  }

  function pintarFicha() {
    const p = porId.get(ficha.id);
    const ops = opciones(p);
    let variantes = '';
    if (ops.length) {
      const color = esColor(p);
      variantes = '<div class="ficha__grupo"><span class="ficha__etiqueta" id="ficha-variante">' + esc(p.variantes.tipo) + ': <span data-ficha-vnombre></span></span>' +
        '<div class="opciones" role="group" aria-labelledby="ficha-variante">' +
        ops.map((o) => '<button class="opcion' + (color ? '' : ' opcion--texto') + '" type="button" data-opcion="' + esc(o.id) + '" aria-pressed="false">' +
          (color ? '<span class="opcion__punto" style="background:' + esc(o.muestra || '#ccc') + '"></span>' : '') + esc(o.nombre) + '</button>').join('') +
        '</div></div>';
    }
    el.fichaPanel.innerHTML =
      '<button class="icono-btn ficha__cerrar" type="button" data-cerrar-ficha aria-label="Cerrar ficha">' + ICO.cerrar + '</button>' +
      '<div class="ficha__grid">' +
        '<div class="ficha__foto"><img data-ficha-img src="" alt="" width="1200" height="1200" decoding="async">' + (p.demo ? '<span class="etiqueta-demo">Demo</span>' : '') + '</div>' +
        '<div class="ficha__info">' +
          '<span class="ficha__categoria">' + esc(nombreCat(p.categoria)) + '</span>' +
          '<h2 id="ficha-nombre">' + esc(p.nombre) + '</h2>' +
          '<p class="ficha__precio" data-ficha-precio></p>' +
          '<p class="ficha__nota" data-ficha-nota hidden>Te confirmamos el precio por WhatsApp.</p>' +
          (p.descripcion ? '<p class="ficha__descripcion">' + esc(p.descripcion) + '</p>' : '') +
          variantes +
          '<div class="ficha__grupo"><span class="ficha__etiqueta" id="ficha-cantidad">Cantidad</span>' +
            '<div class="ficha__comprar">' +
              '<div class="cantidad" role="group" aria-labelledby="ficha-cantidad">' +
                '<button type="button" data-ficha-cant="-1" aria-label="Quitar uno">' + ICO.menos + '</button>' +
                '<output data-ficha-c aria-live="polite">1</output>' +
                '<button type="button" data-ficha-cant="1" aria-label="Agregar uno">' + ICO.mas + '</button>' +
              '</div>' +
              '<button class="btn btn--naranja" type="button" data-agregar-ficha>' + ICO.carrito + '<span>Agregar al carrito</span></button>' +
            '</div>' +
          '</div>' +
          '<button class="ficha__seguir" type="button" data-cerrar-ficha>Seguir viendo productos</button>' +
        '</div>' +
      '</div>';
    actualizarFicha();
  }

  function actualizarFicha() {
    const p = porId.get(ficha.id);
    const img = $('[data-ficha-img]', el.fichaPanel);
    const src = imagenDe(p, ficha.v);
    if (img.getAttribute('src') !== src) img.src = src;
    img.alt = altDe(p, ficha.v);
    const pr = precioDe(p, ficha.v);
    const pe = $('[data-ficha-precio]', el.fichaPanel);
    pe.textContent = htmlPrecio(pr);
    pe.classList.toggle('cotizar', pr == null);
    $('[data-ficha-nota]', el.fichaPanel).hidden = pr != null;
    const o = opcion(p, ficha.v);
    const vn = $('[data-ficha-vnombre]', el.fichaPanel); if (vn && o) vn.textContent = o.nombre;
    $$('[data-opcion]', el.fichaPanel).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.opcion === ficha.v)));
    $('[data-ficha-c]', el.fichaPanel).textContent = ficha.c;
    $('[data-ficha-cant="-1"]', el.fichaPanel).disabled = ficha.c <= 1;
    $('[data-ficha-cant="1"]', el.fichaPanel).disabled = ficha.c >= MAX;
  }

  /* ---------- carrito: interfaz ---------- */
  function abrirCarrito() {
    ocultarAviso();
    pintarCarrito(); mostrar(el.carrito);
    document.body.classList.add('carrito-abierto');
    setTimeout(() => { const b = $('[data-cerrar-carrito]', el.carrito); if (b) b.focus({ preventScroll: true }); }, 40);
  }
  function cerrarCarrito() { ocultar(el.carrito); document.body.classList.remove('carrito-abierto'); }

  function htmlLinea(x) {
    return '<li class="linea">' +
      '<button class="linea__foto" type="button" data-abrir-linea="' + esc(x.p.id) + '" data-v="' + esc(x.v) + '" aria-label="Ver ficha de ' + esc(x.p.nombre) + '">' +
        '<img src="' + esc(imagenDe(x.p, x.v)) + '" alt="" width="160" height="160" loading="lazy" decoding="async"></button>' +
      '<div class="linea__info">' +
        '<div class="linea__arriba"><p class="linea__nombre">' + esc(x.p.nombre) + '</p>' +
          '<button class="icono-btn linea__quitar" type="button" data-quitar="' + esc(x.clave) + '" aria-label="Eliminar ' + esc(x.p.nombre) + ' del carrito">' + ICO.basura + '</button></div>' +
        '<p class="linea__variante">' + esc(textoVariante(x.p, x.v)) + '</p>' +
        '<p class="linea__unitario">' + (x.pu == null ? 'Precio por cotizar' : pesos(x.pu) + ' c/u') + '</p>' +
        '<div class="linea__abajo">' +
          '<div class="cantidad" role="group" aria-label="Cantidad de ' + esc(x.p.nombre) + '">' +
            '<button type="button" data-delta="-1" data-clave="' + esc(x.clave) + '" aria-label="Quitar uno"' + (x.c <= 1 ? ' disabled' : '') + '>' + ICO.menos + '</button>' +
            '<output aria-live="polite">' + x.c + '</output>' +
            '<button type="button" data-delta="1" data-clave="' + esc(x.clave) + '" aria-label="Agregar uno"' + (x.c >= MAX ? ' disabled' : '') + '>' + ICO.mas + '</button>' +
          '</div>' +
          '<span class="linea__subtotal' + (x.sub == null ? ' cotizar' : '') + '">' + (x.sub == null ? 'Por cotizar' : pesos(x.sub)) + '</span>' +
        '</div>' +
      '</div>' +
    '</li>';
  }

  let firmaPintada = '';
  function pintarCarrito(salto) {
    const ls = lineas();
    const unidades = ls.reduce((a, x) => a + x.c, 0);
    const con = ls.filter((x) => x.pu != null);
    const sin = ls.filter((x) => x.pu == null);
    const total = con.reduce((a, x) => a + x.sub, 0);
    firmaPintada = JSON.stringify(carrito);

    // contador y barra
    el.contador.hidden = unidades === 0;
    el.contador.textContent = unidades > MAX ? MAX + '+' : unidades;
    el.btnCarrito.setAttribute('aria-label', unidades ? 'Abrir carrito, ' + plural(unidades, 'artículo', 'artículos') : 'Abrir carrito (vacío)');
    if (salto) { el.contador.classList.remove('salta'); void el.contador.offsetWidth; el.contador.classList.add('salta'); }
    el.barra.hidden = unidades === 0;
    document.body.classList.toggle('con-barra', unidades > 0);
    el.barraTexto.textContent = 'Ver pedido (' + plural(unidades, 'artículo', 'artículos') + ')';
    el.barraTotal.textContent = con.length ? pesos(total) : '';
    el.carritoTitulo.innerHTML = 'Tu pedido' + (unidades ? ' <small>' + plural(unidades, 'artículo', 'artículos') + '</small>' : '');

    if (!ls.length) {
      el.carritoCuerpo.innerHTML = '<div class="carrito__vacio">' + ICO.carrito + '<strong>Tu carrito está vacío</strong><p>Agrega productos del catálogo y envíanos el pedido por WhatsApp.</p>' +
        '<button class="btn btn--naranja" type="button" data-ir-catalogo>Ver catálogo</button></div>';
      el.carritoPie.hidden = true;
      return;
    }

    const detallesAbiertos = !!($('.mensaje', el.carritoCuerpo) && $('.mensaje', el.carritoCuerpo).open);
    let cuerpo = '';
    if (sin.length && con.length) cuerpo += '<p class="carrito__grupo-titulo">Con precio</p>';
    if (con.length) cuerpo += '<ul>' + con.map(htmlLinea).join('') + '</ul>';
    if (sin.length) {
      cuerpo += '<div class="carrito__grupo"><p class="carrito__grupo-titulo">Por cotizar <span>· te confirmamos el precio por chat</span></p><ul>' + sin.map(htmlLinea).join('') + '</ul></div>';
    }
    // notas y vista del mensaje: dentro de la lista, para que el pie fijo quede compacto en celulares
    cuerpo += '<div class="carrito__extra">' +
      '<p class="totales__nota">El pago y el envío se acuerdan por WhatsApp. Precios en pesos colombianos.</p>' +
      (numeroWhatsApp() ? '' : '<p class="prueba"><strong>Modo prueba:</strong> falta el número oficial de WhatsApp. El botón abre WhatsApp para elegir un chat de prueba; también puedes copiar el resumen.</p>') +
      '<details class="mensaje"' + (detallesAbiertos ? ' open' : '') + '><summary>Ver el mensaje que se enviará</summary><pre id="mensaje-pedido"></pre></details>' +
    '</div>';
    el.carritoCuerpo.innerHTML = cuerpo;

    el.carritoPie.hidden = false;
    el.carritoPie.innerHTML =
      '<div class="totales">' +
        '<div class="totales__fila"><span>' + (sin.length ? 'Total artículos con precio' : 'Total') + '</span><strong>' + (con.length ? pesos(total) : 'Por cotizar') + '</strong></div>' +
        (sin.length ? '<p class="totales__nota">+ ' + plural(sin.reduce((a, x) => a + x.c, 0), 'artículo por cotizar', 'artículos por cotizar') + ' (precio por chat).</p>' : '') +
      '</div>' +
      '<a class="btn btn--naranja btn--bloque carrito__enviar" id="enviar-whatsapp" href="' + esc(urlWhatsApp(mensaje())) + '" target="_blank" rel="noopener">' + ICO.wa + '<span>Enviar pedido por WhatsApp</span></a>' +
      '<div class="carrito__botones">' +
        '<button class="btn btn--contorno" type="button" data-copiar>' + ICO.copiar + '<span>Copiar resumen</span></button>' +
        '<button class="btn btn--contorno" type="button" data-cerrar-carrito>Seguir comprando</button>' +
      '</div>';
    $('#mensaje-pedido').textContent = mensaje();
  }

  function recargarSiCambio() {
    const nuevo = leer();
    if (JSON.stringify(nuevo) !== firmaPintada) { carrito = nuevo; pintarCarrito(); }
  }

  /* ---------- aviso emergente ---------- */
  let avisoTimer = null;
  function avisar(texto, accion) {
    el.aviso.innerHTML = ICO.check + '<span>' + esc(texto) + '</span>' + (accion ? '<button type="button">' + esc(accion.texto) + '</button>' : '');
    if (accion) $('button', el.aviso).addEventListener('click', () => { ocultarAviso(); accion.fn(); });
    el.aviso.classList.add('visible');
    clearTimeout(avisoTimer);
    avisoTimer = setTimeout(ocultarAviso, 3800);
  }
  function ocultarAviso() { el.aviso.classList.remove('visible'); }

  async function copiarTexto(texto) {
    try { await navigator.clipboard.writeText(texto); return true; } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = texto; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      ta.remove(); return ok;
    }
  }

  /* ---------- menú ---------- */
  function cerrarMenu() { el.cabecera.classList.remove('menu-abierto'); el.menu.setAttribute('aria-expanded', 'false'); el.menu.setAttribute('aria-label', 'Abrir menú'); }
  el.menu.addEventListener('click', () => {
    const abrir = !el.cabecera.classList.contains('menu-abierto');
    el.cabecera.classList.toggle('menu-abierto', abrir);
    el.menu.setAttribute('aria-expanded', String(abrir));
    el.menu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
  });
  el.nav.addEventListener('click', (e) => { if (e.target.closest('a')) cerrarMenu(); });

  /* ---------- eventos ---------- */
  document.addEventListener('click', (e) => {
    const t = e.target;
    let b;

    if ((b = t.closest('[data-cat]'))) { elegirCategoria(b.dataset.cat, true); return; }
    if ((b = t.closest('[data-filtro]'))) { elegirCategoria(b.dataset.filtro, false); return; }

    if ((b = t.closest('[data-muestra]'))) {
      const art = b.closest('.producto'); actualizarTarjetas(art.dataset.id, b.dataset.muestra); return;
    }
    if ((b = t.closest('[data-abrir]'))) {
      const art = b.closest('.producto'); abrirFicha(art.dataset.id, art.dataset.v); return;
    }
    if ((b = t.closest('[data-agregar]'))) {
      const art = b.closest('.producto');
      const p = porId.get(art.dataset.id);
      agregar(p.id, art.dataset.v, 1);
      const o = opcion(p, art.dataset.v);
      avisar('Agregado: ' + p.nombre + (o ? ' (' + o.nombre + ')' : ''), { texto: 'Ver pedido', fn: abrirCarrito });
      const span = $('span', b);
      b.classList.add('hecho'); span.textContent = 'Agregado';
      clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('hecho'); span.textContent = 'Agregar al carrito'; }, 1400);
      return;
    }

    // ficha
    if ((b = t.closest('[data-cerrar-ficha]'))) { cerrarFicha(); return; }
    if ((b = t.closest('[data-opcion]')) && ficha) { ficha.v = b.dataset.opcion; actualizarFicha(); actualizarTarjetas(ficha.id, ficha.v); return; }
    if ((b = t.closest('[data-ficha-cant]')) && ficha) { ficha.c = Math.max(1, Math.min(MAX, ficha.c + Number(b.dataset.fichaCant))); actualizarFicha(); return; }
    if ((b = t.closest('[data-agregar-ficha]')) && ficha) {
      const p = porId.get(ficha.id); const o = opcion(p, ficha.v);
      agregar(ficha.id, ficha.v, ficha.c);
      avisar(plural(ficha.c, 'unidad agregada', 'unidades agregadas') + ': ' + p.nombre + (o ? ' (' + o.nombre + ')' : ''), { texto: 'Ver pedido', fn: abrirCarrito });
      ficha.c = 1; actualizarFicha();
      return;
    }

    // carrito
    if ((b = t.closest('#btn-carrito, #barra-pedido'))) { abrirCarrito(); return; }
    if ((b = t.closest('[data-cerrar-carrito]'))) { cerrarCarrito(); return; }
    if ((b = t.closest('[data-delta]'))) {
      const clave = b.dataset.clave, delta = b.dataset.delta;
      cambiarCantidad(clave, Number(delta));
      // la lista se vuelve a pintar: devolver el foco al mismo botón (o al otro si quedó deshabilitado)
      const sel = '[data-clave="' + CSS.escape(clave) + '"]';
      const mismo = $(sel + '[data-delta="' + delta + '"]', el.carritoCuerpo);
      const otro = $(sel + '[data-delta="' + (delta === '1' ? '-1' : '1') + '"]', el.carritoCuerpo);
      const f = mismo && !mismo.disabled ? mismo : otro;
      if (f) f.focus({ preventScroll: true });
      return;
    }
    if ((b = t.closest('[data-quitar]'))) {
      const clave = b.dataset.quitar; const l = carrito.find((x) => x.id + '|' + x.v === clave);
      quitar(clave);
      if (l) avisar('Eliminado: ' + porId.get(l.id).nombre, { texto: 'Deshacer', fn: () => { agregar(l.id, l.v, l.c); } });
      const f = $('[data-quitar], [data-ir-catalogo]', el.carrito); if (f) f.focus({ preventScroll: true });
      return;
    }
    if ((b = t.closest('[data-abrir-linea]'))) { abrirFicha(b.dataset.abrirLinea, b.dataset.v); return; }
    if ((b = t.closest('[data-ir-catalogo]'))) { cerrarCarrito(); setTimeout(() => $('#catalogo').scrollIntoView({ behavior: 'smooth' }), 120); return; }
    if ((b = t.closest('[data-copiar]'))) {
      copiarTexto(mensaje()).then((ok) => {
        avisar(ok ? 'Resumen copiado. Pégalo en el chat de WhatsApp.' : 'No se pudo copiar. Abre «Ver el mensaje» y cópialo a mano.');
        if (!ok) { const d = $('.mensaje', el.carritoCuerpo); if (d) { d.open = true; d.scrollIntoView({ block: 'nearest' }); } }
      });
      return;
    }
    if (t === el.capa) {
      if (abierto(el.carrito)) cerrarCarrito(); else if (abierto(el.ficha)) cerrarFicha();
    }
  });

  // clic fuera del panel de la ficha (en el espacio libre)
  el.ficha.addEventListener('click', (e) => { if (e.target === el.ficha) cerrarFicha(); });

  document.addEventListener('change', (e) => {
    const s = e.target.closest('[data-selector]');
    if (s) { const art = s.closest('.producto'); actualizarTarjetas(art.dataset.id, s.value); }
  });

  // búsqueda
  let tBusqueda = null;
  el.buscar.addEventListener('input', () => {
    clearTimeout(tBusqueda);
    tBusqueda = setTimeout(() => { estado.q = el.buscar.value; pintarCatalogo(); }, 120);
  });
  el.buscar.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); el.buscar.blur(); } });
  el.limpiar.addEventListener('click', () => { el.buscar.value = ''; estado.q = ''; pintarCatalogo(); el.buscar.focus(); });
  $('#ver-todo').addEventListener('click', () => { el.buscar.value = ''; estado.q = ''; elegirCategoria('todos', false); });
  $('#btn-buscar').addEventListener('click', () => {
    cerrarMenu();
    $('#catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => el.buscar.focus({ preventScroll: true }), 500);
  });

  // teclado: Esc y foco dentro de las capas
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (abierto(el.carrito)) cerrarCarrito();
      else if (abierto(el.ficha)) cerrarFicha();
      else if (el.cabecera.classList.contains('menu-abierto')) { cerrarMenu(); el.menu.focus(); }
      return;
    }
    if (e.key === 'Tab') {
      const capa = abierto(el.carrito) ? el.carrito : (abierto(el.ficha) ? el.ficha : null);
      if (!capa) return;
      const f = $$('a[href], button:not([disabled]), input, select, summary, [tabindex]:not([tabindex="-1"])', capa).filter((n) => n.offsetParent !== null);
      if (!f.length) return;
      const primero = f[0], ultimo = f[f.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
      else if (!capa.contains(document.activeElement)) { e.preventDefault(); primero.focus(); }
    }
  });

  // historial: atrás cierra la ficha
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.ficha) abrirFicha(e.state.ficha, null, true);
    else if (!el.ficha.hidden) cerrarFicha(true);
  });

  // carrito al volver de WhatsApp, al recargar o desde otra pestaña
  window.addEventListener('storage', (e) => { if (e.key === CLAVE) recargarSiCambio(); });
  window.addEventListener('pageshow', recargarSiCambio);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') recargarSiCambio(); });

  // cabecera sólida al desplazarse
  let ticking = false;
  function alDesplazar() {
    el.cabecera.classList.toggle('solida', window.scrollY > 40);
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(alDesplazar); } }, { passive: true });

  // enlace activo en la navegación
  if ('IntersectionObserver' in window) {
    const enlaces = $$('.nav__enlace');
    const io = new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) enlaces.forEach((a) => a.classList.toggle('activo', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['catalogo', 'categorias', 'tienda', 'como-comprar'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- inicio ---------- */
  function iniciar() {
    $('#cta-whatsapp').href = urlWhatsApp('¡Hola, ' + (T.nombre || 'Audio Tecnología') + '! Quiero información sobre un producto.');
    $('#tienda-instagram').href = T.instagram || '#';
    $('#tienda-instagram').textContent = T.usuarioInstagram || 'Instagram';
    $('#pie-instagram').href = T.instagram || '#';
    $('#tienda-mapa').href = T.mapa || '#';
    $('#anio').textContent = new Date().getFullYear();
    $('#aviso-demo').hidden = !(T.avisoDemo && PRODS.some((p) => p.demo));

    pintarCategorias();
    pintarDestacados();
    pintarFiltros();
    pintarCatalogo();
    pintarCarrito();
    alDesplazar();

    const m = location.hash.match(/^#producto-(.+)$/);
    if (m && porId.has(decodeURIComponent(m[1]))) {
      const id = decodeURIComponent(m[1]);
      history.replaceState(null, '', location.pathname + location.search);
      abrirFicha(id, null);
    }
  }
  iniciar();

  // acceso para pruebas desde la consola
  window.AudioTecnologia = { mensaje: mensaje, carrito: () => JSON.parse(JSON.stringify(carrito)), urlWhatsApp: () => urlWhatsApp(mensaje()) };
})();
