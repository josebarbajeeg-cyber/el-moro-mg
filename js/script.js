(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const raiz = document.documentElement;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const movil = matchMedia('(max-width: 899px)');
  const WA = 'https://wa.me/524871016212?text=';

  gsap.registerPlugin(ScrollTrigger, Flip);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.ticker.lagSmoothing(300, 150); // en equipos lentos la entrada salta cuadros en vez de alargarse
  if (quieto) raiz.classList.add('quieto');

  /* ---------- Videos: se cargan y corren solo cuando se ven ---------- */
  const ahorro = navigator.connection && navigator.connection.saveData;
  let pausado = quieto || ahorro;
  const correr = v => {
    if (pausado) return;
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  };

  const paneles = $$('.panel');
  const videosHero = paneles.map(p => $('video', p));
  const barras = $$('.avance i');
  let heroVisible = true, activa = 0, reloj = 0, previo = 0;

  function pintarHero() {
    paneles.forEach((p, i) => p.classList.toggle('activa', i === activa));
    videosHero.forEach((v, i) => {
      if (heroVisible && !pausado && (!movil.matches || i === activa)) correr(v); else v.pause();
    });
  }
  function avanzar(t) {
    const dt = Math.min(t - previo, 100);
    previo = t;
    if (movil.matches && heroVisible && !pausado && !document.hidden) {
      reloj += dt / 6000;
      if (reloj >= 1) { reloj = 0; activa = (activa + 1) % paneles.length; pintarHero(); }
      barras.forEach((b, i) => b.style.setProperty('--p', (i < activa ? 100 : i === activa ? reloj * 100 : 0) + '%'));
    }
    requestAnimationFrame(avanzar);
  }
  new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; pintarHero(); }).observe($('.hero'));
  movil.addEventListener('change', pintarHero);
  if (!quieto) requestAnimationFrame(avanzar);

  const clips = $$('.clip video');
  const verClips = new IntersectionObserver(es => es.forEach(e => {
    e.target.dataset.visto = e.isIntersecting ? '1' : '';
    e.isIntersecting ? correr(e.target) : e.target.pause();
  }), { threshold: .25 });
  clips.forEach(v => verClips.observe(v));

  const botonPausa = $('#pausa');
  function pintarPausa() {
    botonPausa.setAttribute('aria-pressed', pausado);
    $('use', botonPausa).setAttribute('href', pausado ? '#i-play' : '#i-pausa');
    $('.vh', botonPausa).textContent = pausado ? 'Reproducir videos' : 'Pausar videos';
  }
  botonPausa.addEventListener('click', () => {
    pausado = !pausado;
    pintarPausa();
    pintarHero();
    clips.forEach(v => (v.dataset.visto && !pausado ? correr(v) : v.pause()));
  });
  pintarPausa();

  /* ---------- Cabecera y menú ---------- */
  const cabecera = $('#cabecera');
  const menu = $('#menu');
  const abrirMenu = $('#abrirMenu');
  const flotante = $('.flotante');

  function menuAbierto(si) {
    menu.classList.toggle('abierto', si);
    raiz.classList.toggle('con-menu', si);
    abrirMenu.setAttribute('aria-expanded', si);
    document.body.style.overflow = si ? 'hidden' : '';
  }
  abrirMenu.addEventListener('click', () => menuAbierto(!menu.classList.contains('abierto')));
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { menuAbierto(false); abrirMenu.focus(); }
  });

  let ultimoY = scrollY;
  function alDesplazar() {
    const y = scrollY;
    const finHero = $('.hero').offsetHeight - cabecera.offsetHeight;
    cabecera.classList.toggle('solida', y >= finHero);
    raiz.classList.toggle('en-portada', y < finHero);
    if (Math.abs(y - ultimoY) > 6) {
      cabecera.classList.toggle('oculta', y > ultimoY && y > finHero + 80);
      ultimoY = y;
    }
    raiz.classList.toggle('cabecera-visible', !cabecera.classList.contains('oculta'));
    flotante.classList.toggle('fuera', y < finHero * .5);
  }
  addEventListener('scroll', alDesplazar, { passive: true });

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const destino = $(a.getAttribute('href'));
    if (!destino) return;
    e.preventDefault();
    menuAbierto(false);
    if (a.dataset.ir) elegirTipo(a.dataset.ir);
    destino.scrollIntoView({ behavior: quieto ? 'auto' : 'smooth' });
    history.replaceState(null, '', a.getAttribute('href'));
    if (a.classList.contains('saltar')) { destino.tabIndex = -1; destino.focus({ preventScroll: true }); }
  });

  const enlaces = $$('.menu a');
  const verSeccion = new IntersectionObserver(es => es.forEach(e => {
    const a = enlaces.find(x => x.hash === '#' + e.target.id);
    if (a) e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
  }), { rootMargin: '-50% 0px -50% 0px' });
  $$('main > section[id]').forEach(s => verSeccion.observe(s));

  /* ---------- Tienda ---------- */
  const pesos = n => '$' + n.toLocaleString('es-MX');
  const dosCifras = n => String(n).padStart(2, '0');
  const foto = (id, ancho) => `assets/images/products/product-${dosCifras(id)}-${ancho}.webp`;

  const productos = Array.from({ length: TOTAL_PRODUCTOS }, (_, i) => {
    const id = i + 1;
    const tipo = CABALLERO.includes(id) ? 'caballero' : BOLSOS.concat(CARTERAS).includes(id) ? 'bolso' : 'dama';
    const clase = CARTERAS.includes(id) ? 'Cartera' : tipo === 'bolso' ? 'Bolso' : tipo === 'caballero' ? 'Bota de caballero' : 'Bota de dama';
    const d = PRODUCTS[id] || SIN_DATOS[id] || {};
    const nombre = d.model ? `${d.brand} ${d.model}` : d.brand ? `${clase} ${d.brand}` : clase;
    return { id, tipo, clase, nombre, color: d.color, precio: d.price, tallas: d.sizes || [] };
  });

  const rejilla = $('#rejilla');
  rejilla.innerHTML = productos.map(p => `
    <article class="pieza" data-id="${p.id}">
      <div class="pieza-foto"><img src="${foto(p.id, 480)}" srcset="${foto(p.id, 480)} 480w, ${foto(p.id, 1000)} 1000w" sizes="(min-width:1181px) 23vw, (min-width:900px) 31vw, 46vw" alt="${p.clase}${p.color ? ', ' + p.color : ''}" loading="lazy" decoding="async"></div>
      <button type="button" aria-haspopup="dialog">
        <span class="pieza-fila"><span class="pieza-nombre">${p.nombre}</span><span class="pieza-precio">${p.precio ? pesos(p.precio) : ''}</span></span>
        <small>${p.color || 'Pregunta precio y tallas'}</small>
        ${p.tallas.length ? `<small>Tallas ${p.tallas.join(', ')}</small>` : ''}
        <small>Ref. ${dosCifras(p.id)}</small>
      </button>
    </article>`).join('');

  const piezas = $$('.pieza', rejilla);
  const tipos = $$('.tipos button');
  const selTalla = $('#talla');
  const verMas = $('#verMas');
  const PASO = 12;
  let tipo = 'todos', limite = PASO, visibles = [], recalculo;

  const todasTallas = [...new Set(productos.flatMap(p => p.tallas))].sort((a, b) => a - b);
  selTalla.insertAdjacentHTML('beforeend', todasTallas.map(t => `<option>${t}</option>`).join(''));

  function pintarTienda(animar = true) {
    const talla = selTalla.value;
    visibles = productos.filter(p => (tipo === 'todos' || p.tipo === tipo) && (!talla || p.tallas.includes(talla)));
    const mostrar = new Set(visibles.slice(0, limite).map(p => p.id));
    const estado = animar && !quieto ? Flip.getState(piezas) : null;

    piezas.forEach(el => { el.hidden = !mostrar.has(+el.dataset.id); });
    tipos.forEach(b => b.setAttribute('aria-pressed', b.dataset.tipo === tipo));
    verMas.hidden = visibles.length <= limite;

    const n = visibles.length;
    $('#conteo').textContent = n
      ? `${n} ${n === 1 ? 'modelo' : 'modelos'}${talla ? ` con talla ${talla}` : ''}`
      : talla ? `Aún no publicamos tallas de estos modelos. Pregúntanos por la ${talla} en WhatsApp.` : '';

    if (estado) {
      Flip.from(estado, {
        duration: .7, ease: 'power3.inOut', absoluteOnLeave: true, nested: true,
        onEnter: els => gsap.fromTo(els, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .7, ease: 'power3.out', stagger: .04, delay: .15, clearProps: 'opacity,transform' }),
        onLeave: els => gsap.to(els, { opacity: 0, duration: .25 }),
        onComplete: () => gsap.set(piezas, { clearProps: 'all' })
      });
      recalculo?.kill();
      recalculo = gsap.delayedCall(.75, () => ScrollTrigger.refresh());
    } else ScrollTrigger.refresh();
  }
  function elegirTipo(t) { tipo = t; limite = PASO; selTalla.value = ''; pintarTienda(); }

  tipos.forEach(b => b.addEventListener('click', () => { tipo = b.dataset.tipo; limite = PASO; pintarTienda(); }));
  selTalla.addEventListener('change', () => { limite = PASO; pintarTienda(); });
  verMas.addEventListener('click', () => {
    const siguiente = visibles[limite];
    limite += PASO;
    pintarTienda();
    if (siguiente) $(`.pieza[data-id="${siguiente.id}"] button`).focus({ preventScroll: true });
  });

  /* ---------- Ficha: la foto de la tarjeta crece hasta su lugar ---------- */
  const ficha = $('#ficha');
  const fichaFoto = $('#fichaFoto');
  let actual = null;

  function mensaje() {
    const p = actual;
    const marcada = $('input:checked', ficha);
    const talla = marcada ? marcada.value : '';
    const partes = [p.nombre, p.color, `Ref. ${dosCifras(p.id)}`, talla && `talla ${talla}`, p.precio && pesos(p.precio)].filter(Boolean);
    const fin = p.precio ? '¿Lo tienen disponible?' : '¿Me pasan precio y disponibilidad?';
    $('#fichaWa').href = WA + encodeURIComponent(`Hola, me interesa este modelo del sitio: ${partes.join(', ')}. ${fin}`);
    $('#fichaWa span').textContent = talla ? `Preguntar por talla ${talla}` : p.precio ? 'Preguntar por este modelo' : 'Preguntar precio';
  }
  function llenarFicha(p) {
    actual = p;
    fichaFoto.src = foto(p.id, 1000);
    fichaFoto.alt = p.clase + (p.color ? ', ' + p.color : '');
    $('#fichaRef').textContent = `Ref. ${dosCifras(p.id)}`;
    $('#fichaTitulo').textContent = p.nombre;
    $('#fichaColor').textContent = p.color || '';
    $('#fichaPrecio').textContent = p.precio ? `${pesos(p.precio)} MXN` : '';
    $('#fichaTallas').hidden = !p.tallas.length;
    $('.chips', ficha).innerHTML = p.tallas.map(t => `<label><input type="radio" name="talla" value="${t}"${t === selTalla.value ? ' checked' : ''}><span>${t}</span></label>`).join('');
    mensaje();
  }
  $('.chips', ficha).addEventListener('change', mensaje);

  function abrirFicha(p, tarjeta) {
    llenarFicha(p);
    ficha.showModal();
    document.body.style.overflow = 'hidden';
    if (quieto) return;
    const a = $('.pieza-foto', tarjeta).getBoundingClientRect();
    const marco = $('.ficha-foto', ficha);
    const b = marco.getBoundingClientRect();
    gsap.set(ficha, { overflow: 'visible' });
    gsap.timeline({ onComplete: () => gsap.set([ficha, marco], { clearProps: 'all' }) })
      .fromTo(marco,
        { x: a.left - b.left, y: a.top - b.top, scaleX: a.width / b.width, scaleY: a.height / b.height, transformOrigin: '0 0' },
        { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: .75, ease: 'expo.inOut' }, 0)
      .fromTo(ficha, { backgroundColor: 'rgba(255,255,255,0)' }, { backgroundColor: '#fff', duration: .4 }, .3)
      .fromTo('.ficha-datos > *, .ficha-botones', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .5, stagger: .04, ease: 'power3.out', clearProps: 'opacity,transform' }, .5);
  }
  function moverFicha(paso) {
    const i = visibles.findIndex(p => p.id === actual.id);
    llenarFicha(visibles[(i + paso + visibles.length) % visibles.length]);
    if (!quieto) gsap.fromTo([fichaFoto, '.ficha-datos'], { opacity: 0, x: 40 * paso }, { opacity: 1, x: 0, duration: .5, ease: 'power3.out', clearProps: 'all' });
  }
  rejilla.addEventListener('click', e => {
    const boton = e.target.closest('button');
    if (!boton) return;
    const tarjeta = boton.closest('.pieza');
    abrirFicha(productos[tarjeta.dataset.id - 1], tarjeta);
  });
  $('#fichaPrevia').addEventListener('click', () => moverFicha(-1));
  $('#fichaSiguiente').addEventListener('click', () => moverFicha(1));
  $('#fichaCerrar').addEventListener('click', () => ficha.close());

  /* ---------- Videos del taller con sonido ---------- */
  const cine = $('#cine');
  const cineVideo = $('video', cine);
  $$('.clip').forEach(b => b.addEventListener('click', () => {
    cineVideo.src = b.dataset.video;
    cine.showModal();
    document.body.style.overflow = 'hidden';
    cineVideo.play().catch(() => {});
  }));
  $('#cineCerrar').addEventListener('click', () => cine.close());
  cine.addEventListener('close', () => { cineVideo.pause(); cineVideo.removeAttribute('src'); cineVideo.load(); });
  [ficha, cine].forEach(d => {
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => { document.body.style.overflow = ''; });
  });

  /* ---------- Abierto ahora (hora de Ríoverde) ---------- */
  (() => {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    const dia = f.find(x => x.type === 'weekday').value;
    const hora = +f.find(x => x.type === 'hour').value;
    const el = $('#abierto');
    el.textContent = dia === 'Sun'
      ? (hora >= 16 ? 'Cerrado. Abrimos el lunes a las 9:00 a.m.' : 'Hoy domingo atendemos hasta las 4:00 p.m.')
      : hora < 9 ? 'Cerrado. Abrimos hoy a las 9:00 a.m.'
      : hora < 19 ? 'Abierto ahora, cerramos a las 7:00 p.m.'
      : dia === 'Sat' ? 'Cerrado. Mañana domingo hay horario reducido.' : 'Cerrado. Abrimos mañana a las 9:00 a.m.';
    el.hidden = false;
  })();
  $('#anio').textContent = new Date().getFullYear();

  /* ---------- Cinta de marcas ---------- */
  const lista = $('.cinta-lista');
  if (!quieto) {
    $$('li', lista).forEach(li => {
      const copia = li.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      lista.append(copia);
    });
    const cinta = gsap.to(lista, { xPercent: -50, duration: 48, ease: 'none', repeat: -1 });
    const empuje = gsap.quickTo(cinta, 'timeScale', { duration: .6 });
    ScrollTrigger.create({
      trigger: '.cinta', start: 'top bottom', end: 'bottom top',
      onUpdate: s => empuje(1 + Math.min(Math.abs(s.getVelocity()) / 350, 7)),
      onToggle: s => (s.isActive ? cinta.play() : cinta.pause())
    });
    ScrollTrigger.addEventListener('scrollEnd', () => empuje(1));
    lista.addEventListener('pointerenter', () => cinta.pause());
    lista.addEventListener('pointerleave', () => cinta.play());
  } else {
    lista.style.cssText = 'flex-wrap:wrap;width:auto;padding:0 var(--lado)';
  }

  pintarTienda(false);
  alDesplazar();

  /* ---------- Movimiento al desplazarse ---------- */
  function animarPagina() {
    const frase = $('.frase');
    const textoFrase = frase.textContent;
    frase.setAttribute('aria-label', textoFrase);
    frase.innerHTML = textoFrase.split(' ').map(p => `<span aria-hidden="true">${p}</span>`).join(' ');
    gsap.fromTo('.frase span', { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: frase, start: 'top 80%', end: 'bottom 45%', scrub: .4 } });

    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      gsap.to(paneles, {
        yPercent: i => [-26, -10, -34, -16, -22][i], ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });

      const riel = $('.riel');
      const largo = () => riel.scrollWidth - innerWidth;
      const recorrido = gsap.to(riel, {
        x: () => -largo(), ease: 'none',
        scrollTrigger: { trigger: '.riel-marco', start: 'top top', end: () => '+=' + largo(), pin: true, scrub: .6, invalidateOnRefresh: true }
      });
      gsap.fromTo('.riel-avance i', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: '.riel-marco', start: 'top top', end: () => '+=' + largo(), scrub: .6 } });
      $$('.cat-foto img').forEach(img => gsap.fromTo(img, { xPercent: -6 }, {
        xPercent: 6, ease: 'none',
        scrollTrigger: { trigger: img.parentNode, containerAnimation: recorrido, start: 'left right', end: 'right left', scrub: true }
      }));

      // El foco del teclado dentro del riel mueve la página, no el contenedor
      const alEnfocar = e => {
        const st = recorrido.scrollTrigger;
        $('.riel-marco').scrollLeft = 0;
        $('.catalogo').scrollLeft = 0;
        const x = e.target.offsetLeft - innerWidth * .3;
        if (e.target.matches(':focus-visible')) scrollTo(0, st.start + gsap.utils.clamp(0, largo(), x));
      };
      riel.addEventListener('focusin', alEnfocar);
      return () => riel.removeEventListener('focusin', alEnfocar);
    });

    gsap.set('.redes-texto > *', { autoAlpha: 0, y: 50 });
    const acercar = gsap.timeline({
      scrollTrigger: { trigger: '.redes', start: 'top top', end: 'bottom bottom', scrub: .5, invalidateOnRefresh: true }
    });
    acercar
      .to('.redes-centro', { width: '100vw', height: '100vh', duration: 1, ease: 'power2.inOut' }, 0)
      .fromTo('.redes-centro img', { scale: 1.25 }, { scale: 1, duration: 1, ease: 'power2.inOut' }, 0)
      .to('.l1', { xPercent: -170, yPercent: -70, duration: .9, ease: 'power2.in' }, 0)
      .to('.l2', { xPercent: -150, yPercent: 80, duration: .9, ease: 'power2.in' }, 0)
      .to('.l3', { xPercent: 150, yPercent: -80, duration: .9, ease: 'power2.in' }, 0)
      .to('.l4', { xPercent: 170, yPercent: 70, duration: .9, ease: 'power2.in' }, 0)
      .to('.redes-centro', { '--velo': 1, duration: .3 }, .75)
      .to('.redes-texto > *', { autoAlpha: 1, y: 0, stagger: .08, duration: .35, ease: 'power3.out' }, .85)
      .to({}, { duration: .3 });

    gsap.fromTo('.clip', { clipPath: 'inset(100% 0 0 0)' }, {
      clipPath: 'inset(0% 0 0 0)', duration: 1.2, ease: 'expo.inOut', stagger: .12,
      scrollTrigger: { trigger: '.rep-clips', start: 'top 75%' }
    });

    gsap.fromTo('.nos-foto', { clipPath: 'inset(18% 24% 18% 24%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.nos-foto', start: 'top 90%', end: 'center 55%', scrub: .5 } });
    gsap.fromTo('.nos-foto img', { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.nos-foto', start: 'top 90%', end: 'center 55%', scrub: .5 } });

    gsap.from('.pie-logo', { yPercent: 25, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.pie', start: 'top 85%', end: 'top 25%', scrub: .5 } });
  }

  /* ---------- Entrada: el caballo se borda y luego se acomoda en la cabecera ---------- */
  function acomodarLogo() {
    // El logo grande viaja hasta el hueco del logo chico, que lo releva al terminar la portada
    [['.hero-caballo', '.marca-caballo'], ['.hero-letras', '.marca-letras']].forEach(([grande, chico]) => {
      const g = $(grande), c = $(chico);
      // offset* ignora las transformaciones, así que sirve en cualquier punto del recorrido
      const medir = () => {
        const b = c.getBoundingClientRect(), cab = cabecera.getBoundingClientRect();
        const caja = g.offsetParent;
        return {
          x: b.left + b.width / 2 - (caja.offsetLeft + g.offsetLeft + g.offsetWidth / 2),
          y: b.top - cab.top + b.height / 2 - (caja.offsetTop + g.offsetTop + g.offsetHeight / 2),
          s: b.width / g.offsetWidth
        };
      };
      const fin = () => $('.hero').offsetHeight - cabecera.offsetHeight;
      gsap.to(g, {
        x: () => medir().x,
        y: () => medir().y + fin(),
        scale: () => medir().s,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 0, end: () => fin(), scrub: true, invalidateOnRefresh: true }
      });
    });
    gsap.to('.hero-pie, .pausa, .avance, .hero-lema', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 0, end: '35% top', scrub: true } });
  }

  function entrada() {
    const mascara = $('.trazo-mascara');
    const largo = mascara.getTotalLength();
    gsap.set(mascara, { strokeDasharray: largo, strokeDashoffset: largo });
    gsap.set('.trazo-lineas', { opacity: 0 });
    gsap.set('.pespunte', { opacity: 1 });
    gsap.set('.hero-pie, .pausa, .avance', { visibility: 'visible' });

    const tl = gsap.timeline({
      onComplete: () => { gsap.set(paneles, { clearProps: 'clipPath' }); raiz.classList.add('entro'); acomodarLogo(); ScrollTrigger.refresh(); }
    });
    tl.to(mascara, { strokeDashoffset: 0, duration: 1.5, ease: 'power2.inOut' })
      .to('.trazo-lineas', { opacity: 1, duration: .35 }, .95)
      .to('.relleno', { opacity: 1, duration: .5 }, 1.25)
      .to('.pespunte', { opacity: 0, duration: .5 }, 1.4)
      .set('.hero-letras', { opacity: 1 }, 1.15)
      .fromTo('.hero-letras', { clipPath: 'inset(0 50% 0 50%)' }, { clipPath: 'inset(0 0% 0 0%)', duration: .9, ease: 'expo.inOut' }, 1.15);
    tl.to('.hero-lema', { opacity: 1, duration: .6 }, 1.75);
    if (movil.matches) tl.from('.paneles', { opacity: 0, scale: 1.12, duration: 1.2, ease: 'power3.out' }, 1.3);
    else tl.fromTo(paneles, { clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0% 0 0% 0)', duration: 1.2, ease: 'expo.inOut', stagger: { each: .08, from: 'center' } }, 1.25)
      .from(videosHero, { scale: 1.35, duration: 1.6, ease: 'power3.out', stagger: { each: .08, from: 'center' }, clearProps: 'transform' }, 1.4);
    tl.from('.hero h1, .hero-acciones, .pausa, .avance, .menu, .cab-wa, .abrir-menu', { opacity: 0, duration: .7, stagger: .05, clearProps: 'opacity' }, 2.1);

    const apurar = () => tl.timeScale(4);
    ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(ev => addEventListener(ev, apurar, { once: true, passive: true }));
    if (scrollY > 60 || location.hash.length > 1) tl.progress(1);
  }

  window.moroListo = true;
  if (!quieto) {
    animarPagina();
    entrada();
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
})();
