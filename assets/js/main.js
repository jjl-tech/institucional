/* Takeizi — interações do site */
(function () {
  'use strict';

  var WHATSAPP = '5543984479356';

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu-principal');
  var toggleLabel = toggle ? toggle.querySelector('.sr-only') : null;

  function setMenu(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (toggleLabel) toggleLabel.textContent = open ? 'Fechar menu' : 'Abrir menu';
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* ---------- Cabeçalho ao rolar ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Animações de entrada + link ativo ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObs.observe(el); });

    var navLinks = document.querySelectorAll('.main-nav li a');
    var sectionObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          var active = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', active);
          if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { sectionObs.observe(s); });

    /* Esconde o botão flutuante do WhatsApp quando o contato já está na tela */
    var waFloat = document.querySelector('.wa-float');
    var hideZones = document.querySelectorAll('#contato, .site-footer');
    if (waFloat && hideZones.length) {
      var visibleZones = new Set();
      var zoneObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visibleZones.add(entry.target); else visibleZones.delete(entry.target);
        });
        waFloat.classList.toggle('is-hidden', visibleZones.size > 0);
      }, { threshold: 0.05 });
      hideZones.forEach(function (z) { zoneObs.observe(z); });
    }
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Palavra que se reescreve no título ---------- */
  var rot = document.querySelector('.rot[data-words]');
  if (rot && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var words = rot.getAttribute('data-words').split('|');
    var w = 0, txt = words[0], deleting = true;
    var tick = function () {
      var target = words[w];
      if (deleting) {
        txt = txt.slice(0, -1);
        rot.textContent = txt;
        if (!txt) { deleting = false; w = (w + 1) % words.length; }
        setTimeout(tick, 45);
      } else {
        target = words[w];
        txt = target.slice(0, txt.length + 1);
        rot.textContent = txt;
        if (txt === target) { deleting = true; setTimeout(tick, 2200); }
        else setTimeout(tick, 85);
      }
    };
    setTimeout(tick, 2600);
  }

  /* ---------- Notificações em sequência no topo ---------- */
  var notifs = document.querySelectorAll('.notif-stack .notif');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (notifs.length > 1 && !reduceMotion) {
    var current = 0;
    setInterval(function () {
      var prev = notifs[current];
      prev.classList.remove('is-on'); prev.classList.add('is-off');
      setTimeout(function () { prev.classList.remove('is-off'); }, 500);
      current = (current + 1) % notifs.length;
      notifs[current].classList.add('is-on');
    }, 2800);
  }

  /* ---------- Carrossel no celular (Exemplos e Segmentos) ----------
     Abaixo de 768px a lista vira um carrossel com deslize, bolinhas e
     avanço automático. Quando a pessoa mexe no carrossel, o avanço pausa e
     volta sozinho alguns segundos depois. */
  var carouselMq = window.matchMedia('(max-width: 767px)');
  document.querySelectorAll('[data-carousel]').forEach(function (track) {
    var items = Array.prototype.slice.call(track.children);
    if (items.length < 2) return;
    var dots = document.createElement('div');
    dots.className = 'carousel-dots';
    items.forEach(function (item, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Ir para o item ' + (i + 1) + ' de ' + items.length);
      b.addEventListener('click', function () { pause(); go(i); });
      dots.appendChild(b);
    });
    track.parentNode.insertBefore(dots, track.nextSibling);
    var buttons = dots.querySelectorAll('button');
    var index = 0, timer = null, resume = null, inView = false, paused = false, off = reduceMotion;

    function go(i) {
      var left = items[i].offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft);
      track.scrollTo({ left: left, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
    function mark() {
      var pad = parseFloat(getComputedStyle(track).paddingLeft);
      var best = 0, dist = Infinity;
      items.forEach(function (item, i) {
        var d = Math.abs(item.offsetLeft - track.offsetLeft - pad - track.scrollLeft);
        if (d < dist) { dist = d; best = i; }
      });
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) best = items.length - 1;
      index = best;
      buttons.forEach(function (b, i) { b.setAttribute('aria-current', i === best ? 'true' : 'false'); });
    }
    function pause() {
      paused = true; clearInterval(timer); timer = null; clearTimeout(resume);
      resume = setTimeout(function () { paused = false; sync(); }, 3000);
    }
    function sync() {
      clearInterval(timer); timer = null;
      if (!off && !paused && inView && carouselMq.matches && !document.hidden) {
        timer = setInterval(function () { go(index >= items.length - 1 ? 0 : index + 1); }, 4000);
      }
    }
    var raf = null;
    track.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = null; mark(); });
    }, { passive: true });
    ['pointerdown', 'touchstart', 'touchmove', 'wheel', 'focusin'].forEach(function (ev) {
      track.addEventListener(ev, pause, { passive: true });
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting; sync();
      }, { rootMargin: '-35% 0px -35% 0px' }).observe(track);
    }
    document.addEventListener('visibilitychange', sync);
    carouselMq.addEventListener('change', sync);
    mark();
  });

  /* ---------- Aviso de cookies ----------
     As métricas (Analytics e Clarity) só carregam depois do "Aceitar".
     A escolha fica salva no navegador; "Preferências de cookies" no rodapé reabre o aviso. */
  var cookieBanner = document.getElementById('cookie-banner');
  if (cookieBanner) {
    var COOKIE_KEY = 'takeizi-cookies';
    var getChoice = function () { try { return localStorage.getItem(COOKIE_KEY); } catch (e) { return null; } };
    var showBanner = function (focus) {
      cookieBanner.hidden = false;
      document.body.classList.add('cookie-open');
      if (focus) cookieBanner.querySelector('[data-cookie="aceito"]').focus();
    };
    var hideBanner = function () {
      cookieBanner.hidden = true;
      document.body.classList.remove('cookie-open');
    };
    cookieBanner.querySelectorAll('[data-cookie]').forEach(function (b) {
      b.addEventListener('click', function () {
        var choice = b.getAttribute('data-cookie');
        var before = getChoice();
        try { localStorage.setItem(COOKIE_KEY, choice); } catch (e) {}
        hideBanner();
        if (choice === 'aceito' && window.takeiziMetricas) window.takeiziMetricas();
        /* Se a pessoa aceitou antes e agora recusou, recarrega para as métricas pararem. */
        if (choice === 'recusado' && before === 'aceito' && window.takeiziMetricasOn) location.reload();
      });
    });
    document.querySelectorAll('[data-cookie-prefs]').forEach(function (b) {
      b.addEventListener('click', function () { showBanner(true); });
    });
    if (!getChoice()) showBanner(false);
  }

  /* ---------- Ano no rodapé ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Fotos opcionais ----------
     Cada elemento com data-photo só mostra a imagem se o arquivo existir.
     Assim basta salvar a foto em assets/img/fotos/ com o nome indicado. */
  document.querySelectorAll('[data-photo]').forEach(function (slot) {
    var img = new Image();
    img.onload = function () {
      img.alt = slot.getAttribute('data-alt') || '';
      img.decoding = 'async';
      if (slot.getAttribute('data-pos')) img.style.objectPosition = slot.getAttribute('data-pos');
      slot.appendChild(img);
      slot.classList.add('has-photo');
      var host = slot.closest('.example, .process-layout, .mock-stage, .site-hero, .seg');
      if (host) host.classList.add('with-photo');
    };
    img.src = slot.getAttribute('data-photo');
  });

  /* ---------- Formulário de contato ---------- */
  var form = document.getElementById('form-contato');
  if (!form) return;

  /* Botões com data-formato pré-selecionam "Por onde quer começar?" */
  document.querySelectorAll('[data-formato]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var select = form.elements.formato;
      var value = btn.getAttribute('data-formato');
      if (select && value) {
        for (var i = 0; i < select.options.length; i++) {
          if (select.options[i].text === value) { select.selectedIndex = i; break; }
        }
      }
      form.classList.remove('is-flash');
      void form.offsetWidth;
      form.classList.add('is-flash');
    });
  });

  var success = document.getElementById('form-sucesso');
  var waLink = document.getElementById('form-wa-link');

  function validate(field) {
    var el = form.elements[field];
    var err = document.getElementById(field + '-erro');
    var ok = el.value.trim().length > 1;
    el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (err) {
      err.hidden = ok;
      if (!ok) el.setAttribute('aria-describedby', (el.getAttribute('aria-describedby') || '').replace(err.id, '').trim() + ' ' + err.id);
    }
    return ok;
  }

  ['nome', 'retorno', 'desafio'].forEach(function (f) {
    form.elements[f].addEventListener('blur', function () {
      if (this.getAttribute('aria-invalid') === 'true' || this.value) validate(f);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var fields = ['nome', 'retorno', 'desafio'];
    var firstInvalid = null;
    fields.forEach(function (f) {
      if (!validate(f) && !firstInvalid) firstInvalid = form.elements[f];
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    var d = {
      nome: form.elements.nome.value.trim(),
      empresa: form.elements.empresa.value.trim(),
      formato: form.elements.formato ? form.elements.formato.value : '',
      retorno: form.elements.retorno.value.trim(),
      desafio: form.elements.desafio.value.trim()
    };

    var msg = 'Olá, Takeizi! Meu nome é ' + d.nome +
      (d.empresa ? ', da empresa ' + d.empresa : '') + '.\n\n' +
      'Gostaria de melhorar este processo:\n' + d.desafio + '\n\n' +
      (d.formato && d.formato !== 'Ainda não sei' ? 'Tenho interesse em: ' + d.formato + '\n' : '') +
      'Contato para retorno: ' + d.retorno;

    var url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg);

    /* Para enviar a um backend/CRM em vez do WhatsApp, troque o trecho abaixo por um fetch() ao seu endpoint. */
    if (waLink) waLink.href = url;
    if (success) success.hidden = false;
    window.open(url, '_blank', 'noopener');
  });
})();
