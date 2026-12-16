(function () {
  'use strict';
  var G = window.GREYS;
  var WA = G.marca.whatsapp;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (v) { return 'R$ ' + v.toFixed(2).replace('.', ','); };
  var waLink = function (msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); };
  var SEM_FOTO = {};
  var COVERS = {
    classicos: ['assets/mexicano.webp', 'Mexicano · R$ 20'],
    especiais: ['assets/soberbo.webp', 'Soberbo · R$ 40'],
    batatas: ['assets/batata-cheddar-bacon.webp', 'Cheddar e bacon · R$ 20'],
    bebidas: ['assets/bebidas.webp', 'Gelada, sempre']
  };
  var BADGES = { 'soberbo': 'O monstro', 'mexicano': 'Com Doritos', 'seu-minino': 'Clássico da casa', 'ozzy': '3 carnes', 'junim': 'Pra começar' };

  /* ---------- WhatsApp genérico ---------- */
  $$('[data-wa]').forEach(function (a) { a.href = waLink(a.getAttribute('data-wa')); });

  /* ---------- Marquee + feed ---------- */
  var marqueeItems = ['Batata grátis em todos os burgers', 'Carne artesanal 100g', 'Brioche selado na manteiga', 'Benfica · Quarta a domingo', 'Maionese da casa'];
  var track = $('#marquee-track');
  var seq = marqueeItems.map(function (t) { return '<span>' + t + '</span><span class="dot">✦</span>'; }).join('');
  track.innerHTML = seq + seq;

  var feedFrases = [
    ['“Pivete doido, esse aqui é surreal!”', 'DO INSTAGRAM DA CASA'],
    ['“Mexicano, vai dizer que tu não curte um Doritos?”', 'DO INSTAGRAM DA CASA'],
    ['“Vetim Zoiudo, fala tu se esse não é pressão!”', 'DO INSTAGRAM DA CASA'],
    ['“Juninho Zoião: tá com fome? Achou o teu.”', 'DO INSTAGRAM DA CASA'],
    ['“Seu Zé: não tem como abrir mão de um ovo frito.”', 'DO INSTAGRAM DA CASA'],
    ['“Arriégua, literalmente um clássico bem feito!”', 'DO INSTAGRAM DA CASA']
  ];
  var feedHTML = feedFrases.map(function (f) {
    return '<article class="feed-card"><p>' + f[0] + '</p><span>@GREYS_BURGUER_ · ' + f[1] + '</span></article>';
  }).join('');
  $('#feed-track').innerHTML = feedHTML + feedHTML;

  /* ---------- Render do cardápio ---------- */
  function mediaHTML(item, eager) {
    if (SEM_FOTO[item.id]) {
      return '<div class="placeholder" role="img" aria-label="' + item.nome + ' (foto em breve)" style="background:linear-gradient(150deg,' + item.cores[0] + ',' + item.cores[1] + ')">' +
        '<span class="ph-name">' + item.nome + '</span>' +
        '<span class="ph-file">assets/' + item.id + '.webp · 800×800</span></div>';
    }
    var existing = document.querySelector('.card[data-id="' + item.id + '"] img');
    var src = existing ? existing.getAttribute('src') : 'assets/' + item.id + '.webp';
    return '<img src="' + src + '" alt="' + item.nome + ' — ' + item.descricao + '" width="800" height="800" ' +
      (eager ? '' : 'loading="lazy"') + '>';
  }

  var sectionsEl = $('#menu-sections');
  if (!sectionsEl.querySelector('.card')) G.secoes.forEach(function (sec, idx) {
    var items = G.itens.filter(function (i) { return i.secao === sec.id; });
    var cover = COVERS[sec.id];
    var section = document.createElement('section');
    section.className = 'menu-section ' + (sec.fundo === 'claro' ? 'light' : 'dark');
    section.id = sec.id;
    section.innerHTML =
      '<p class="section-giant" aria-hidden="true">' + sec.nome + '</p>' +
      '<div class="sparks" aria-hidden="true"></div>' +
      '<div class="section-head' + (idx % 2 ? ' flip' : '') + '">' +
        '<div><p class="kicker">' + String(idx + 1).padStart(2, '0') + ' · Cardápio</p>' +
        '<h2 class="split-words">' + sec.nome + '</h2>' +
        '<p class="frase">' + sec.frase + '</p></div>' +
        '<figure class="section-cover">' +
          (cover[0]
            ? '<img src="' + cover[0] + '" alt="Destaque da seção ' + sec.nome + '" width="800" height="800" loading="lazy">'
            : '<div class="placeholder" style="background:linear-gradient(150deg,#3a0d10,#e10613)"><span class="ph-name">Pra apagar<br>o incêndio</span><span class="ph-file">assets/bebidas.webp · 1200×900</span></div>') +
          '<figcaption>' + cover[1] + '</figcaption></figure>' +
      '</div>' +
      '<div class="cards">' + items.map(function (item) {
        return '<a class="card" href="#detalhe-' + item.id + '" data-id="' + item.id + '" data-search="' +
          (item.nome + ' ' + item.descricao + ' ' + item.destaques.join(' ')).toLowerCase() + '" ' +
          'style="--c1:' + item.cores[0] + ';--c2:' + item.cores[1] + '" aria-label="Ver detalhes de ' + item.nome + ', ' + money(item.preco) + '">' +
          '<span class="card-media">' + mediaHTML(item) +
            (BADGES[item.id] ? '<span class="card-badge">' + BADGES[item.id] + '</span>' : '') +
            '<span class="card-price"><small>R$</small> ' + item.preco + '</span></span>' +
          '<span class="card-body"><h3>' + item.nome + '</h3><p>' + item.descricao + '</p>' +
            '<ul class="card-tags">' + item.destaques.map(function (d) { return '<li>' + d + '</li>'; }).join('') + '</ul>' +
            '<span class="card-cta">Ver detalhes <span aria-hidden="true">→</span></span></span>' +
        '</a>';
      }).join('') + '</div>';
    sectionsEl.appendChild(section);
  });

  /* ---------- Faíscas ---------- */
  $$('.sparks').forEach(function (box) {
    var n = box.closest('.hero') ? 42 : 20;
    for (var i = 0; i < n; i++) {
      var s = document.createElement('i');
      var size = 2 + Math.random() * 4;
      s.style.width = s.style.height = size + 'px';
      s.style.left = Math.random() * 100 + '%';
      s.style.setProperty('--drift', (Math.random() * 90 - 45) + 'px');
      s.style.animationDuration = 4.5 + Math.random() * 6 + 's';
      s.style.animationDelay = -Math.random() * 8 + 's';
      if (Math.random() < .35) s.style.background = '#ff5a3c';
      box.appendChild(s);
    }
  });
  var sparkIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) { e.target.classList.toggle('live', e.isIntersecting && !reduced); });
  }, { threshold: .05 });
  $$('.sparks').forEach(function (b) { sparkIO.observe(b); });

  /* ---------- Busca ---------- */
  var search = $('#search');
  search.addEventListener('input', function () {
    var q = search.value.trim().toLowerCase();
    var visible = 0;
    $$('.card').forEach(function (card) {
      var show = !q || card.getAttribute('data-search').indexOf(q) > -1;
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    $$('.menu-section').forEach(function (sec) {
      var any = $$('.card', sec).some(function (c) { return c.style.display !== 'none'; });
      sec.style.display = any ? '' : 'none';
    });
    $('#search-empty').hidden = visible > 0;
  });

  /* ---------- Header / menu mobile ---------- */
  var header = $('#header');
  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  var menuBtn = $('#menu-btn'), menuMobile = $('#menu-mobile');
  function toggleMenu(force) {
    var open = typeof force === 'boolean' ? force : !menuMobile.classList.contains('open');
    menuMobile.classList.toggle('open', open);
    menuBtn.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuBtn.addEventListener('click', function (e) { e.preventDefault(); toggleMenu(); });
  $$('#menu-mobile a').forEach(function (a) { a.addEventListener('click', function () { toggleMenu(false); }); });

  /* ---------- Barra de seções ativa ---------- */
  var pill = $('#section-pill'), bar = $('#section-bar');
  function movePill(link) {
    if (!link) return;
    pill.style.left = link.offsetLeft + 'px';
    pill.style.width = link.offsetWidth + 'px';
  }
  var secIO = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      $$('#section-bar a').forEach(function (a) { a.classList.toggle('active', a.dataset.sec === e.target.id); });
      movePill($('#section-bar a[data-sec="' + e.target.id + '"]'));
    });
  }, { rootMargin: '-38% 0px -52% 0px' });
  $$('.menu-section').forEach(function (s) { secIO.observe(s); });
  window.addEventListener('resize', function () { movePill($('#section-bar a.active')); });
  setTimeout(function () { movePill($('#section-bar a[data-sec="classicos"]')); }, 60);

  /* ---------- Manifesto palavra a palavra ---------- */
  var man = $('#manifesto-text');
  var hot = { 'artesanal': 1, 'Benfica,': 1, 'arrego.': 1 };
  man.innerHTML = man.textContent.trim().split(/\s+/).map(function (w) {
    return '<span class="w' + (hot[w] ? ' hot' : '') + '">' + w + '</span>';
  }).join(' ');
  var manWords = $$('.w', man);
  if (reduced) { manWords.forEach(function (w) { w.classList.add('on'); }); }

  /* ---------- Pedido (carrinho simples) ---------- */
  var order = {}; // id -> qtd
  var drawer = $('#pedido');
  function orderCount() { return Object.keys(order).reduce(function (s, id) { return s + order[id]; }, 0); }
  function orderTotal() {
    return Object.keys(order).reduce(function (s, id) {
      var item = G.itens.find(function (i) { return i.id === id; });
      return s + item.preco * order[id];
    }, 0);
  }
  function renderOrder() {
    $('#order-count').textContent = orderCount();
    var box = $('#order-items');
    var ids = Object.keys(order);
    $('#order-empty').style.display = ids.length ? 'none' : '';
    box.innerHTML = ids.map(function (id) {
      var item = G.itens.find(function (i) { return i.id === id; });
      return '<div class="order-item">' +
        (SEM_FOTO[id] ? '' : '<img src="' + ((document.querySelector('.card[data-id="' + id + '"] img') || {}).src || ('assets/' + id + '.webp')) + '" alt="" width="58" height="58">') +
        '<div class="oi-info"><strong>' + item.nome + '</strong><span>' + money(item.preco) + ' cada' +
        (item.secao === 'classicos' || item.secao === 'especiais' ? ' · batata grátis' : '') + '</span></div>' +
        '<div class="oi-qty"><button type="button" data-dec="' + id + '" aria-label="Tirar um ' + item.nome + '">−</button>' +
        '<span>' + order[id] + '</span>' +
        '<button type="button" data-inc="' + id + '" aria-label="Adicionar um ' + item.nome + '">+</button></div></div>';
    }).join('');
    $('#order-total').textContent = money(orderTotal());
    var lines = ids.map(function (id) {
      var item = G.itens.find(function (i) { return i.id === id; });
      return order[id] + 'x ' + item.nome + ' — ' + money(item.preco * order[id]);
    });
    var msg = "Olá! Quero fazer um pedido pelo site da Grey's Burguer:\n\n" + lines.join('\n') +
      '\n\nTotal: ' + money(orderTotal()) + '\n(os burgers acompanham batata grátis)';
    $('#order-wa').href = waLink(msg);
    $$('#order-items [data-inc]').forEach(function (b) {
      b.addEventListener('click', function () { order[b.dataset.inc]++; renderOrder(); });
    });
    $$('#order-items [data-dec]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.dataset.dec;
        order[id]--; if (order[id] <= 0) delete order[id];
        renderOrder();
      });
    });
  }
  var toastTimer;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function addToOrder(id, qty) {
    order[id] = (order[id] || 0) + qty;
    renderOrder();
    var btn = $('#order-btn');
    btn.classList.remove('pulse'); void btn.offsetWidth; btn.classList.add('pulse');
    var item = G.itens.find(function (i) { return i.id === id; });
    toast(qty + 'x ' + item.nome + ' no pedido. Batata grátis junto!');
  }
  function toggleDrawer(open) {
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('#order-close').focus();
  }
  $('#order-btn').addEventListener('click', function (e) { e.preventDefault(); toggleDrawer(true); });
  $('#order-close').addEventListener('click', function (e) { e.preventDefault(); toggleDrawer(false); });
  $('#order-backdrop').addEventListener('click', function (e) { e.preventDefault(); toggleDrawer(false); });
  renderOrder();

  /* ---------- Detalhe (overlay + hash) ---------- */
  var detail = $('#detail'), currentId = null, qty = 1, lastPoint = null, lastFocus = null;
  function itemIndex(id) { return G.itens.findIndex(function (i) { return i.id === id; }); }

  function fillDetail(item) {
    var sec = G.secoes.find(function (s) { return s.id === item.secao; });
    $('#detail-bg').style.background =
      'radial-gradient(900px 600px at 22% 40%, ' + item.cores[1] + '55, transparent 65%),' +
      'linear-gradient(155deg, #171310 0%, ' + item.cores[1] + ' 130%)';
    $('#detail-giant').textContent = item.nome;
    $('#detail-media').innerHTML = mediaHTML(item, true);
    $('#detail-sec').textContent = sec.nome + " · Grey's Burguer";
    $('#detail-name').innerHTML = item.nome.split('').map(function (ch) {
      return '<span class="ch">' + (ch === ' ' ? '&nbsp;' : ch) + '</span>';
    }).join('');
    $('#detail-desc').textContent = item.descricao;
    $('#detail-tags').innerHTML = item.destaques.map(function (d) { return '<li>' + d + '</li>'; }).join('');
    $('#detail-promo').style.display =
      (item.secao === 'classicos' || item.secao === 'especiais') ? '' : 'none';
    qty = 1; $('#qty-num').textContent = qty;
    updateDetailPrice(item);
    $('#detail-scroll').scrollTop = 0;
  }
  function updateDetailPrice(item) {
    $('#detail-price').textContent = money(item.preco * qty);
    $('#detail-wa').href = waLink(
      "Olá! Quero pedir " + qty + 'x ' + item.nome + ' (' + money(item.preco * qty) + ") pelo site da Grey's Burguer." +
      ((item.secao === 'classicos' || item.secao === 'especiais') ? ' Com a batata grátis, né?' : ''));
  }
  function animateDetailIn() {
    if (reduced || !window.gsap) return;
    gsap.fromTo('#detail-media', { y: 46, scale: .94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: .7, ease: 'power3.out' });
    gsap.fromTo('#detail-name .ch', { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .028, ease: 'power3.out' });
    gsap.fromTo('#detail-tags li', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .45, stagger: .07, delay: .18, ease: 'power2.out' });
    gsap.fromTo('.detail-desc,.detail-promo,.detail-buy,.detail-actions',
      { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: .55, stagger: .08, delay: .12, ease: 'power2.out' });
  }
  function openDetail(id, point, push) {
    var item = G.itens.find(function (i) { return i.id === id; });
    if (!item) return;
    currentId = id;
    lastFocus = document.activeElement;
    fillDetail(item);
    detail.hidden = false;
    document.body.style.overflow = 'hidden';
    if (point) lastPoint = point;
    if (!reduced && lastPoint && detail.animate) {
      detail.animate([
        { clipPath: 'circle(0px at ' + lastPoint.x + 'px ' + lastPoint.y + 'px)' },
        { clipPath: 'circle(150vmax at ' + lastPoint.x + 'px ' + lastPoint.y + 'px)' }
      ], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
    }
    animateDetailIn();
    if (push !== false && location.hash !== '#' + id) history.pushState({ item: id }, '', '#' + id);
    $('#detail-close').focus({ preventScroll: true });
  }
  function closeDetail(push) {
    if (detail.hidden) return;
    var done = function () {
      detail.hidden = true;
      document.body.style.overflow = '';
      currentId = null;
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };
    if (!reduced && lastPoint && detail.animate) {
      var anim = detail.animate([
        { clipPath: 'circle(150vmax at ' + lastPoint.x + 'px ' + lastPoint.y + 'px)' },
        { clipPath: 'circle(0px at ' + lastPoint.x + 'px ' + lastPoint.y + 'px)' }
      ], { duration: 480, easing: 'cubic-bezier(.55,0,.55,.2)' });
      anim.onfinish = done;
    } else done();
    if (push !== false && location.hash) history.pushState({}, '', location.pathname + location.search);
  }
  function stepDetail(dir) {
    var idx = (itemIndex(currentId) + dir + G.itens.length) % G.itens.length;
    var item = G.itens[idx];
    currentId = item.id;
    fillDetail(item);
    animateDetailIn();
    history.replaceState({ item: item.id }, '', '#' + item.id);
  }
  $$('.card').forEach(function (card) {
    card.addEventListener('click', function (e) {
      e.preventDefault();
      openDetail(card.dataset.id, { x: e.clientX, y: e.clientY });
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var r = card.getBoundingClientRect();
        openDetail(card.dataset.id, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }
    });
  });
  $('#detail-close').addEventListener('click', function () { closeDetail(); });
  $('#detail-prev').addEventListener('click', function () { stepDetail(-1); });
  $('#detail-next').addEventListener('click', function () { stepDetail(1); });
  $('#qty-plus').addEventListener('click', function () {
    qty = Math.min(20, qty + 1); $('#qty-num').textContent = qty;
    updateDetailPrice(G.itens[itemIndex(currentId)]);
  });
  $('#qty-minus').addEventListener('click', function () {
    qty = Math.max(1, qty - 1); $('#qty-num').textContent = qty;
    updateDetailPrice(G.itens[itemIndex(currentId)]);
  });
  $('#detail-add').addEventListener('click', function () { addToOrder(currentId, qty); });
  $$('.static-add').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); addToOrder(b.dataset.id, 1); });
  });
  var touchX = null;
  detail.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  detail.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 64) stepDetail(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });
  window.addEventListener('popstate', function () {
    var id = location.hash.replace('#', '');
    if (G.itens.some(function (i) { return i.id === id; })) openDetail(id, null, false);
    else closeDetail(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!drawer.hidden) toggleDrawer(false);
      else if (!detail.hidden) closeDetail();
      else toggleMenu(false);
    }
    if (!detail.hidden && e.key === 'ArrowRight') stepDetail(1);
    if (!detail.hidden && e.key === 'ArrowLeft') stepDetail(-1);
  });

  /* ---------- Tilt + brilho nos cards (desktop) ---------- */
  if (fine && !reduced) {
    $$('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', px * 100 + '%');
        card.style.setProperty('--my', py * 100 + '%');
        card.style.transform = 'perspective(900px) rotateX(' + (0.5 - py) * 7 + 'deg) rotateY(' + (px - 0.5) * 9 + 'deg) translateY(-4px)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });

    /* Cursor personalizado + botões magnéticos */
    document.body.classList.add('has-cursor');
    var dot = $('.cursor-dot'), ring = $('.cursor-ring'), rx = -100, ry = -100, tx = -100, ty = -100;
    window.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      dot.style.left = tx + 'px'; dot.style.top = ty + 'px';
    }, { passive: true });
    (function cursorLoop() {
      rx += (tx - rx) * .16; ry += (ty - ry) * .16;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(cursorLoop);
    })();
    $$('.card').forEach(function (card) {
      card.addEventListener('pointerenter', function () { ring.classList.add('grow'); });
      card.addEventListener('pointerleave', function () { ring.classList.remove('grow'); });
    });
    $$('.magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * .22 + 'px,' +
          (e.clientY - r.top - r.height / 2) * .32 + 'px)';
      });
      btn.addEventListener('pointerleave', function () { btn.style.transform = ''; });
    });
  }

  /* ---------- Loader + entrada ---------- */
  var loader = $('#loader'), fill = $('#loader-fill'), num = $('#loader-num'); // num pode nao existir: % e CSS puro
  function heroIntro() {
    if (reduced || !window.gsap) {
      $$('[data-count]').forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
      return;
    }
    var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.hero', { '--zoom': 1 }, { duration: .1 })
      .from('.hero-burger', { y: 90, scale: .82, opacity: 0, duration: 1.05 }, 0)
      .from('.hero-title .line > span', { yPercent: 115, duration: .9, stagger: .11 }, .08)
      .from('.hero-kicker', { y: 18, opacity: 0, duration: .6 }, .25)
      .from('.hero-frame', { opacity: 0, duration: .8 }, .55)
      .from('.reveal-hero', { y: 30, opacity: 0, duration: .7, stagger: .13 }, .6)
      .from('#header', { y: -30, opacity: 0, duration: .6 }, .7);
    /* contadores */
    $$('[data-count]').forEach(function (el) {
      var target = +el.dataset.count, suffix = el.dataset.suffix || '';
      var obj = { v: 0 };
      gsap.to(obj, {
        v: target, duration: 1.5, delay: .75, ease: 'power2.out',
        onUpdate: function () { el.textContent = Math.round(obj.v) + suffix; }
      });
    });
  }
  if (reduced) {
    loader.style.display = 'none';
    $$('[data-count]').forEach(function (el) { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
  } else {
    var start = performance.now(), DUR = 1150;
    (function tick(now) {
      var p = Math.min(1, (now - start) / DUR);
      var eased = 1 - Math.pow(1 - p, 3);
      fill.style.width = eased * 100 + '%';
      if (num) num.textContent = Math.round(eased * 100);
      if (p < 1) requestAnimationFrame(tick);
      else {
        loader.classList.add('done');
        heroIntro();
        setTimeout(function () { loader.style.display = 'none'; }, 850);
      }
    })(start);
  }

  /* ---------- Lenis + GSAP ScrollTrigger ---------- */
  if (!reduced && window.Lenis) {
    var lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) lenis.on('scroll', ScrollTrigger.update);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var target = $(id);
        if (!target || target === detail) return;
        e.preventDefault();
        lenis.scrollTo(target, { offset: -120, duration: 1.25 });
      });
    });
  }

  if (!reduced && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    /* parallax leve do hero */
    gsap.to('.hero-burger', {
      yPercent: 16, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.hero-title', {
      yPercent: -12, opacity: .25, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    /* manifesto acende palavra a palavra */
    ScrollTrigger.create({
      trigger: '.manifesto', start: 'top 78%', end: 'bottom 45%', scrub: true,
      onUpdate: function (self) {
        var on = Math.floor(self.progress * manWords.length);
        manWords.forEach(function (w, i) { w.classList.toggle('on', i <= on); });
      }
    });

    /* títulos de seção + capas + cards em lote */
    $$('.menu-section').forEach(function (sec) {
      gsap.from($('.section-head h2', sec), {
        y: 60, opacity: 0, duration: .85, ease: 'power3.out',
        scrollTrigger: { trigger: sec, start: 'top 72%' }
      });
      gsap.fromTo($('.section-cover img', sec), { yPercent: -7 }, {
        yPercent: 7, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true }
      });
      gsap.from($$('.card', sec), {
        y: 54, opacity: 0, duration: .7, stagger: .055, ease: 'power3.out',
        scrollTrigger: { trigger: $('.cards', sec), start: 'top 86%' },
        clearProps: 'transform,opacity'
      });
    });

    gsap.from('.promo h2, .final h2', {
      y: 60, opacity: 0, duration: .9, stagger: .1, ease: 'power3.out',
      scrollTrigger: { trigger: '.promo', start: 'top 74%' }
    });
    gsap.from('.sobre-logo img', {
      rotate: -7, scale: .88, opacity: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.sobre', start: 'top 72%' }
    });
  } else {
    manWords.forEach(function (w) { w.classList.add('on'); });
  }

  /* ---------- Deep link inicial (#item) ---------- */
  var initial = location.hash.replace('#', '').replace('detalhe-', '');
  if (G.itens.some(function (i) { return i.id === initial; })) {
    setTimeout(function () { openDetail(initial, { x: innerWidth / 2, y: innerHeight / 2 }, false); }, reduced ? 60 : 1350);
  }
  document.body.classList.add('js-on');
})();
