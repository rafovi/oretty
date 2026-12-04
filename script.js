/* ================= ВЫКЛЮЧАТЕЛИ ЭФФЕКТОВ =================
   true — эффект включён, false — выключен (сайт ведёт себя как раньше).
   Быстро сравнить со старой версией: добавить к адресу ?fx=off */
var FX = {
  archSlides: true,    // 1. в арке на главном экране сменяются фото
  readText: true,      // 2. абзац «О салоне» проявляется по словам при прокрутке
  card3d: true,        // 3. сертификат наклоняется за мышкой + блик
  masks: true,         // 4. фото появляются разными формами (круг, арка, сбоку)
  bgFlow: true,        // 6. фон плавно меняет оттенок от блока к блоку
  menu: true,          // 7. красивое мобильное меню
  footerLetters: true  // 8. буквы Oretty в подвале собираются по одной
};
if (/[?&]fx=off/.test(location.search)) Object.keys(FX).forEach(function (k) { FX[k] = false; });

(function () {
  'use strict';
  var doc = document.documentElement;
  Object.keys(FX).forEach(function (k) { if (FX[k]) doc.classList.add('fx-' + k); });
  var body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var IMG = window.IMG;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var lang = 'uk';
  try { lang = localStorage.getItem('oretty-lang') || 'uk'; } catch (e) {}
  var T = function () { return window.I18N[lang] || window.I18N.uk; };
  var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };

  /* ================= Разбивка текста на слова ================= */
  function split(el) {
    var tmp = document.createElement('div');
    tmp.innerHTML = el.innerHTML;
    var out = [], i = 0;
    function push(text, tag) {
      text.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { out.push(' '); return; }
        var inner = tag ? '<' + tag + '>' + part + '</' + tag + '>' : part;
        out.push('<span class="w"><span style="--i:' + (i++) + '">' + inner + '</span></span>');
      });
    }
    tmp.childNodes.forEach(function (n) {
      if (n.nodeType === 3) push(n.textContent);
      else if (n.nodeType === 1) push(n.textContent, n.tagName.toLowerCase());
    });
    el.innerHTML = out.join('');
  }

  /* ================= Ленивые фото и появление при прокрутке ================= */
  function loadImg(img) {
    if (img.dataset.src && !img.getAttribute('src')) img.src = IMG(img.dataset.src, img.dataset.w);
  }
  function imgReady(img) {
    loadImg(img);
    return new Promise(function (res) {
      function done() { (img.decode ? img.decode() : Promise.resolve()).catch(function () {}).then(res); }
      if (img.complete && img.naturalWidth) done();
      else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', res, { once: true }); }
      setTimeout(res, 4000);
    });
  }
  // Подгружаем фото заранее, примерно за полтора экрана
  var preloadIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { loadImg(e.target); preloadIO.unobserve(e.target); } });
  }, { rootMargin: '1400px 0px' });
  // Появление блоков
  var revealIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      revealIO.unobserve(el);
      var img = el.classList.contains('img-reveal') ? $('img', el) : null;
      var go = function () { requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('in'); }); }); };
      if (img) imgReady(img).then(go); else go();
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.01 });

  function observe(root) {
    $$('img[data-src]', root).forEach(function (img) { preloadIO.observe(img); });
    $$('[data-reveal], .img-reveal, [data-split]:not(.hero [data-split]), .footer__word', root).forEach(function (el) {
      if (!el.classList.contains('in')) revealIO.observe(el);
    });
  }

  /* ================= Отрисовка блоков из текстов ================= */
  var chevron = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 9l6 6 6-6"/></svg>';

  function renderTicker() {
    var t = T();
    var items = t.services.map(function (s) {
      return '<span class="ticker__item"><span class="ticker__word">' + s.name + '</span><span class="ticker__pic"><img src="' + IMG(s.img, 240) + '" alt="" loading="lazy"></span></span>';
    }).join('');
    $('.ticker__track').innerHTML = items + items;
  }

  function renderServices() {
    var t = T(), n = t.services.length;
    $('#servicesTrack').innerHTML = t.services.map(function (s, i) {
      return '<article class="spread">' +
        '<figure class="spread__img img-reveal"><img data-src="' + s.img + '" data-w="1000" alt="' + s.name + '"></figure>' +
        '<div class="spread__body">' +
          '<span class="spread__num">' + pad2(i + 1) + ' / ' + pad2(n) + '</span>' +
          '<h3 class="spread__name">' + s.name + '</h3>' +
          '<p class="spread__text">' + s.text + '</p>' +
          '<div class="tags">' + s.tags.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
          '<div class="spread__foot"><span class="spread__price"><small>' + t.from + '</small>' + fmt(s.from) + ' ' + t.uah + '</span>' +
          '<a href="#booking" class="btn btn--dark btn--sm" data-book-cat="' + i + '">' + t['cta.book'] + '</a></div>' +
        '</div></article>';
    }).join('');
  }

  function renderDevices() {
    var t = T();
    $('#devicesList').innerHTML = t.devices.map(function (d, i) {
      return '<div class="device" data-reveal style="--rd:' + (i % 3) * 60 + 'ms">' +
        '<button type="button" class="device__head" aria-expanded="false">' +
          '<span class="device__num">' + pad2(i + 1) + '</span>' +
          '<span class="device__name">' + d.name + '</span>' +
          '<span class="device__type">' + d.type + '</span>' +
          '<span class="device__zones">' + d.zones.map(function (z) { return '<span>' + t['devices.' + z] + '</span>'; }).join('') + '</span>' +
          '<span class="device__plus"></span>' +
        '</button>' +
        '<div class="device__body"><div><p><span class="device__type-m">' + d.type + '</span>' + d.text + '</p></div></div></div>';
    }).join('');
  }

  var priceTab = 0;
  function renderPrices() {
    var t = T();
    $('#priceTabs').innerHTML = t.prices.map(function (p, i) {
      return '<button type="button" role="tab" class="' + (i === priceTab ? 'is-active' : '') + '" data-tab="' + i + '">' + p.tab + '</button>';
    }).join('');
    $('#priceList').innerHTML = t.prices[priceTab].items.map(function (it) {
      return '<div class="price-row"><span class="price-row__name">' + it[0] + '</span><span class="price-row__dots"></span>' +
        '<span class="price-row__val"><small>' + t.from + '</small>' + fmt(it[1]) + ' ' + t.uah + '</span></div>';
    }).join('');
  }

  function renderTeam() {
    var t = T();
    $('#teamGrid').innerHTML = t.team.map(function (m, i) {
      return '<article class="member" data-reveal style="--rd:' + i * 90 + 'ms">' +
        '<figure class="member__img img-reveal"><img data-src="' + m.img + '" data-w="700" alt=""></figure>' +
        '<p class="member__role">' + m.role + '</p><h3 class="member__name">' + m.name + '</h3><p class="member__exp">' + m.exp + '</p></article>';
    }).join('');
  }

  var reviewIdx = 0;
  function renderReviews() {
    var t = T();
    $('#reviewSlides').innerHTML = t.reviews.map(function (r, i) {
      return '<div class="review' + (i === reviewIdx ? ' is-active' : '') + '"><p class="review__text">' + r.text + '</p><p class="review__who">' + r.who + '</p></div>';
    }).join('');
    $('#reviewCount').textContent = pad2(reviewIdx + 1) + ' / ' + pad2(t.reviews.length);
  }

  var openFaq = 0;
  function renderFaq() {
    var t = T();
    $('#faqList').innerHTML = t.faq.map(function (q, i) {
      return '<div class="qa' + (i === openFaq ? ' is-open' : '') + '" data-reveal style="--rd:' + i * 60 + 'ms">' +
        '<button type="button" class="qa__q" aria-expanded="' + (i === openFaq) + '"><span>' + q[0] + '</span><span class="device__plus"></span></button>' +
        '<div class="qa__a"><div><p>' + q[1] + '</p></div></div></div>';
    }).join('');
  }

  /* ================= Языки ================= */
  function applyLang(l, first) {
    lang = window.I18N[l] ? l : 'uk';
    var t = T();
    doc.lang = lang === 'en' ? 'en' : 'uk';
    $$('[data-i18n]').forEach(function (el) {
      var v = t[el.getAttribute('data-i18n')];
      if (v == null) return;
      el.innerHTML = v;
      if (el.hasAttribute('data-split')) split(el);
    });
    $$('.lang button').forEach(function (b) { b.classList.toggle('is-active', b.dataset.lang === lang); });
    try { localStorage.setItem('oretty-lang', lang); } catch (e) {}
    renderTicker(); renderServices(); renderDevices(); renderPrices(); renderTeam(); renderReviews(); renderFaq();
    readSplit(); applyMasks();
    if (window.Booking) window.Booking.refresh();
    observe(document);
    setupHS();
  }
  $$('.lang button').forEach(function (b) { b.addEventListener('click', function () { applyLang(b.dataset.lang); }); });

  /* ================= Аккордеоны, вкладки, отзывы, сертификат ================= */
  document.addEventListener('click', function (e) {
    var dh = e.target.closest('.device__head');
    if (dh) {
      var dev = dh.parentNode, open = !dev.classList.contains('is-open');
      dev.classList.toggle('is-open', open); dh.setAttribute('aria-expanded', open);
    }
    var qq = e.target.closest('.qa__q');
    if (qq) {
      var qa = qq.parentNode, idx = $$('.qa').indexOf(qa), wasOpen = qa.classList.contains('is-open');
      $$('.qa').forEach(function (x) { x.classList.remove('is-open'); $('.qa__q', x).setAttribute('aria-expanded', 'false'); });
      if (!wasOpen) { qa.classList.add('is-open'); qq.setAttribute('aria-expanded', 'true'); }
      openFaq = wasOpen ? -1 : idx;
    }
    var tab = e.target.closest('#priceTabs button');
    if (tab && +tab.dataset.tab !== priceTab) {
      priceTab = +tab.dataset.tab;
      var list = $('#priceList');
      list.classList.add('is-switching');
      $$('#priceTabs button').forEach(function (b) { b.classList.toggle('is-active', b === tab); });
      setTimeout(function () { renderPrices(); list.classList.remove('is-switching'); }, 300);
    }
    var bookCat = e.target.closest('[data-book-cat]');
    if (bookCat && window.Booking) window.Booking.setCat(+bookCat.dataset.bookCat);
  });

  var reviewTimer;
  function showReview(d) {
    var n = T().reviews.length;
    reviewIdx = (reviewIdx + d + n) % n;
    $$('.review').forEach(function (r, i) { r.classList.toggle('is-active', i === reviewIdx); });
    $('#reviewCount').textContent = pad2(reviewIdx + 1) + ' / ' + pad2(n);
  }
  function autoReview() { clearInterval(reviewTimer); reviewTimer = setInterval(function () { showReview(1); }, 8000); }
  $$('.reviews__nav .round-btn').forEach(function (b) { b.addEventListener('click', function () { showReview(+b.dataset.dir); autoReview(); }); });
  autoReview();

  $$('#giftChips button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#giftChips button').forEach(function (x) { x.classList.toggle('is-active', x === b); });
      var sum = $('#giftSum');
      sum.classList.add('is-swap');
      setTimeout(function () { sum.textContent = fmt(b.dataset.sum); $('#giftNo').textContent = b.dataset.sum; sum.classList.remove('is-swap'); }, 220);
    });
  });

  /* ================= Шапка и мобильное меню ================= */
  var header = $('.header'), scrolled = false;
  function onScroll() {
    var s = window.scrollY > 30;
    if (s !== scrolled) { scrolled = s; header.classList.toggle('is-scrolled', s); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  var burger = $('.burger');
  function menu(open) {
    body.classList.toggle('menu-open', open);
    doc.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', open);
    $('.mmenu').setAttribute('aria-hidden', !open);
  }
  burger.addEventListener('click', function () { menu(!body.classList.contains('menu-open')); });
  $$('.mmenu a').forEach(function (a) { a.addEventListener('click', function () { menu(false); }); });

  /* ================= Услуги: горизонтальная лента ================= */
  var hsW = innerWidth;
  function setupHS() {
    var on = window.CSS && CSS.supports('animation-timeline: view()') && matchMedia('(hover: hover) and (min-width: 1025px)').matches && !reduce;
    doc.classList.toggle('hs-on', !!on);
    $('.services__hint').textContent = T()[on ? 'services.hint' : 'services.hintM'];
    var hs = $('.hs'), track = $('#servicesTrack');
    if (!on) { hs.style.removeProperty('--hs-h'); return; }
    var last = track.lastElementChild;
    if (!last) return;
    var padR = parseFloat(getComputedStyle(track).paddingRight) || 0;
    var dist = Math.max(0, last.offsetLeft + last.offsetWidth + padR - track.clientWidth);
    track.style.setProperty('--hs-dist', -dist + 'px');
    hs.style.setProperty('--hs-h', Math.round(dist + innerHeight) + 'px');
  }
  window.addEventListener('resize', function () {
    if (innerWidth !== hsW || matchMedia('(hover: hover)').matches) { hsW = innerWidth; setupHS(); }
  });

  /* ================= Форма записи ================= */
  window.Booking = (function () {
    var form = $('#bookForm');
    var state = { cat: -1, proc: -1, date: null, time: null };
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var view = new Date(today.getFullYear(), today.getMonth(), 1);
    var maxMonth = new Date(today.getFullYear(), today.getMonth() + 2, 1);
    var selects = {};

    function makeSelect(key) {
      var root = $('[data-select="' + key + '"]', form);
      root.innerHTML = '<button type="button" class="select__btn" aria-haspopup="listbox" aria-expanded="false"><span></span>' + chevron + '</button><div class="select__panel" role="listbox"></div>';
      var btn = $('.select__btn', root), panel = $('.select__panel', root);
      var api = { root: root, btn: btn, panel: panel };
      btn.addEventListener('click', function () {
        if (root.classList.contains('is-disabled')) return;
        var open = !root.classList.contains('is-open');
        closeAll();
        if (open) { api.fill(); root.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); var s = $('.is-sel', panel) || $('.select__opt:not(:disabled), .cal__day:not(:disabled)', panel); if (s) s.focus({ preventScroll: true }); }
      });
      root.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { closeAll(); btn.focus(); }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          var opts = $$('.select__opt:not(:disabled)', panel); if (!opts.length) return;
          e.preventDefault();
          var i = opts.indexOf(document.activeElement);
          i = e.key === 'ArrowDown' ? Math.min(opts.length - 1, i + 1) : Math.max(0, i - 1);
          opts[i].focus();
        }
      });
      selects[key] = api;
      return api;
    }
    function closeAll() {
      Object.keys(selects).forEach(function (k) { selects[k].root.classList.remove('is-open'); selects[k].btn.setAttribute('aria-expanded', 'false'); });
    }
    document.addEventListener('click', function (e) { if (!e.target.closest('.select')) closeAll(); });

    function setBtn(api, text, ph) {
      var s = $('span', api.btn); s.textContent = text; s.className = ph ? 'is-ph' : '';
    }
    function clearErr(key) { var f = $('[data-field="' + key + '"]', form); if (f) f.classList.remove('has-err'); }

    var cat = makeSelect('cat'), proc = makeSelect('proc'), date = makeSelect('date'), time = makeSelect('time');

    cat.fill = function () {
      var t = T();
      cat.panel.innerHTML = t.prices.map(function (p, i) {
        return '<button type="button" class="select__opt' + (i === state.cat ? ' is-sel' : '') + '" data-i="' + i + '">' + p.tab + '</button>';
      }).join('');
    };
    cat.panel.addEventListener('click', function (e) {
      var o = e.target.closest('.select__opt'); if (!o) return;
      setCat(+o.dataset.i); closeAll(); cat.btn.focus();
    });
    function setCat(i) {
      if (state.cat !== i) state.proc = -1;
      state.cat = i; clearErr('cat'); refresh();
    }

    proc.fill = function () {
      var t = T(); if (state.cat < 0) { proc.panel.innerHTML = ''; return; }
      proc.panel.innerHTML = t.prices[state.cat].items.map(function (it, i) {
        return '<button type="button" class="select__opt' + (i === state.proc ? ' is-sel' : '') + '" data-i="' + i + '"><span>' + it[0] + '</span><small>' + t.from + ' ' + fmt(it[1]) + '</small></button>';
      }).join('');
    };
    proc.panel.addEventListener('click', function (e) {
      var o = e.target.closest('.select__opt'); if (!o) return;
      state.proc = +o.dataset.i; clearErr('proc'); refresh(); closeAll(); proc.btn.focus();
    });

    date.fill = function () {
      var t = T(), y = view.getFullYear(), m = view.getMonth();
      var first = (new Date(y, m, 1).getDay() + 6) % 7; // понедельник = 0
      var daysIn = new Date(y, m + 1, 0).getDate();
      var html = '<div class="cal__head"><button type="button" class="cal__nav" data-nav="-1" aria-label="Prev"' + (view <= new Date(today.getFullYear(), today.getMonth(), 1) ? ' disabled' : '') + '><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 5l-7 7 7 7"/></svg></button>' +
        '<span class="cal__title">' + t.months[m] + ' ' + y + '</span>' +
        '<button type="button" class="cal__nav" data-nav="1" aria-label="Next"' + (view >= maxMonth ? ' disabled' : '') + '><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5l7 7-7 7"/></svg></button></div><div class="cal__grid">';
      t.days.forEach(function (d) { html += '<span class="cal__dow">' + d + '</span>'; });
      for (var i = 0; i < first; i++) html += '<span></span>';
      for (var d = 1; d <= daysIn; d++) {
        var dt = new Date(y, m, d), off = dt < today || dt.getDay() === 0 || (+dt === +today && new Date().getHours() >= 19); // сегодня после 19:00 свободных часов нет
        var cls = 'cal__day' + (+dt === +today ? ' is-today' : '') + (state.date && +dt === +state.date ? ' is-sel' : '');
        html += '<button type="button" class="' + cls + '" data-d="' + d + '"' + (off ? ' disabled' : '') + '>' + d + '</button>';
      }
      html += '</div><p class="cal__note">' + t['book.sunday'] + '</p>';
      date.panel.innerHTML = html;
    };
    date.panel.addEventListener('click', function (e) {
      e.stopPropagation();
      var nav = e.target.closest('.cal__nav');
      if (nav) { view = new Date(view.getFullYear(), view.getMonth() + (+nav.dataset.nav), 1); date.fill(); return; }
      var day = e.target.closest('.cal__day');
      if (day && !day.disabled) {
        state.date = new Date(view.getFullYear(), view.getMonth(), +day.dataset.d);
        if (state.time && !timeOk(state.time)) state.time = null;
        clearErr('date'); refresh(); closeAll(); date.btn.focus();
      }
    });

    var HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
    function timeOk(h) {
      if (!state.date) return false;
      if (+state.date !== +today) return true;
      return h > new Date().getHours(); // сегодня — только будущие часы
    }
    time.fill = function () {
      time.panel.innerHTML = '<div class="select__times">' + HOURS.map(function (h) {
        return '<button type="button" class="select__opt' + (h === state.time ? ' is-sel' : '') + '" data-h="' + h + '"' + (timeOk(h) ? '' : ' disabled') + '>' + pad2(h) + ':00</button>';
      }).join('') + '</div>';
    };
    time.panel.addEventListener('click', function (e) {
      var o = e.target.closest('.select__opt'); if (!o || o.disabled) return;
      state.time = +o.dataset.h; clearErr('time'); refresh(); closeAll(); time.btn.focus();
    });

    function refresh() {
      var t = T();
      if (state.cat >= 0) setBtn(cat, t.prices[state.cat].tab); else setBtn(cat, t['book.catPh'], true);
      proc.root.classList.toggle('is-disabled', state.cat < 0);
      if (state.cat < 0) setBtn(proc, t['book.procFirst'], true);
      else if (state.proc >= 0) setBtn(proc, t.prices[state.cat].items[state.proc][0]);
      else setBtn(proc, t['book.procPh'], true);
      if (state.date) {
        var wd = state.date.toLocaleDateString(lang === 'en' ? 'en-GB' : 'uk-UA', { weekday: 'short' });
        setBtn(date, state.date.getDate() + ' ' + t.monthsGen[state.date.getMonth()] + ', ' + wd);
      } else setBtn(date, t['book.datePh'], true);
      time.root.classList.toggle('is-disabled', !state.date);
      if (state.time) setBtn(time, pad2(state.time) + ':00'); else setBtn(time, state.date ? '—' : t['book.timePh'], true);
      if (state.date && !state.time) setBtn(time, lang === 'en' ? 'Choose a time' : 'Оберіть час', true);
      Object.keys(selects).forEach(function (k) { if (selects[k].root.classList.contains('is-open')) selects[k].fill(); });
    }

    // Комментарий растёт сам
    var area = $('textarea', form);
    area.addEventListener('input', function () { area.style.height = 'auto'; area.style.height = area.scrollHeight + 'px'; });
    $$('.input', form).forEach(function (inp) {
      inp.addEventListener('input', function () { inp.closest('.field').classList.remove('has-err'); });
    });
    var phone = $('[name="phone"]', form);
    phone.addEventListener('focus', function () { if (!phone.value) phone.value = '+380 '; });
    phone.addEventListener('input', function () { phone.value = phone.value.replace(/[^\d+\s()-]/g, ''); });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = [];
      if (state.cat < 0) bad.push('cat');
      if (state.proc < 0) bad.push('proc');
      if (!state.date) bad.push('date');
      if (!state.time) bad.push('time');
      if (!$('[name="name"]', form).value.trim()) bad.push('name');
      if (phone.value.replace(/\D/g, '').length < 10) bad.push('phone');
      bad.forEach(function (k) { $('[data-field="' + k + '"]', form).classList.add('has-err'); });
      if (bad.length) return;
      form.classList.add('is-sent');
    });
    $('#bookAgain').addEventListener('click', function () {
      form.reset(); area.style.height = '';
      state = { cat: -1, proc: -1, date: null, time: null };
      refresh(); form.classList.remove('is-sent');
    });

    refresh();
    return {
      refresh: refresh,
      setCat: function (serviceIdx) {
        // напрям из «разворота» услуг -> вкладка прайсу
        var map = { nails: 0, brows: 1, hair: 2, face: 3, inject: 3, device: 4, spa: 5 };
        var key = T().services[serviceIdx].key;
        setCat(map[key] != null ? map[key] : -1);
      }
    };
  })();

  /* ================= Карта (настоящая, цветная, метка привязана к точке) ================= */
  var mapDone = false;
  var mapIO = new IntersectionObserver(function (en) {
    if (!en[0].isIntersecting || mapDone || !window.L) return;
    mapDone = true; mapIO.disconnect();
    var ll = [50.4369, 30.5398];
    var map = L.map('map', { scrollWheelZoom: false, zoomControl: true, attributionControl: true }).setView(ll, 16);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
    L.marker(ll, { icon: L.divIcon({ className: '', html: '<div class="pin">O</div>', iconSize: [46, 46], iconAnchor: [23, 23] }) }).addTo(map);
    var wrap = $('.map-wrap');
    map.on('click', function () { map.scrollWheelZoom.enable(); wrap.classList.add('is-active'); });
    map.on('mouseout', function () { map.scrollWheelZoom.disable(); wrap.classList.remove('is-active'); });
  }, { rootMargin: '600px 0px' });
  function startMap() { mapIO.observe($('#map')); }
  if (window.L) startMap(); else window.addEventListener('load', startMap);

  /* ================= НОВЫЕ ЭФФЕКТЫ (каждый — со своим выключателем в FX) ================= */

  // 2. Абзац «О салоне» проявляется по словам — двигает сам браузер (CSS), скрипт только режет на слова
  function readSplit() {
    if (!FX.readText) return;
    var p = $('.about__text p:first-child');
    if (!p) return;
    var words = p.textContent.trim().split(/\s+/), n = words.length;
    p.classList.add('read');
    p.innerHTML = words.map(function (w, i) { return '<span class="rw" style="--p:' + (i / (n - 1)).toFixed(3) + '">' + w + '</span>'; }).join(' ');
  }

  // 4. Разные формы появления фото
  function applyMasks() {
    if (!FX.masks) return;
    var set = function (sel, m) { $$(sel).forEach(function (f, i) { f.dataset.mask = typeof m === 'function' ? m(i) : m; }); };
    set('.about__img', 'arch');
    set('.about__img2', 'circle');
    set('.spread__img', function (i) { return i % 2 ? 'side' : 'circle'; });
    set('.member__img', function (i) { return ['side', 'arch', 'side', 'arch'][i % 4]; });
    set('.booking__img', 'circle');
  }

  // 1. Арка: фото сменяются (лицо → маникюр → брови → уход → SPA)
  function startArch() {
    if (!FX.archSlides || reduce) return;
    var arch = $('.arch');
    var ids = ['1612887390768-fb02affea7a6', '1718720410649-7524fcb0f0a5', '1761718210089-ba3bb5ccb54f', '1639162906614-0603b0ae95fd'];
    var slides = [$('img', arch)];
    ids.forEach(function (id) {
      var img = new Image();
      img.className = 'arch__slide'; img.alt = ''; img.decoding = 'async';
      img.src = IMG(id, innerWidth < 769 ? 700 : 1000);
      // в смену пускаем только полностью расшифрованное фото — тогда анимация плавная
      whenDecoded(img).then(function () { if (img.naturalWidth) img.dataset.ok = 1; });
      arch.appendChild(img);
      slides.push(img);
    });
    slides[0].dataset.ok = 1;
    var cur = 0, z = 2;
    setInterval(function () {
      if (document.hidden) return;
      var next = (cur + 1) % slides.length, img = slides[next];
      if (!img.dataset.ok) return; // ещё не загрузилось — ждём следующий раз
      img.classList.remove('is-on');
      img.style.zIndex = ++z;
      void img.offsetWidth; // перезапуск анимации
      img.classList.add('arch__slide', 'is-on');
      cur = next;
    }, 4200);
  }

  // 3. Сертификат: наклон за мышкой (только компьютер) + блик
  if (FX.card3d) {
    var wrap = $('.gift__card-wrap'), card = $('.gift-card');
    if (matchMedia('(hover: hover)').matches && !reduce) {
      var raf = 0, rx = 0, ry = 0, mx = 50;
      wrap.addEventListener('mousemove', function (e) {
        var r = wrap.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        ry = (x - 0.5) * 16; rx = (0.5 - y) * 12; mx = x * 100;
        if (!raf) raf = requestAnimationFrame(function () {
          raf = 0;
          card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
          card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
          card.style.setProperty('--mx', mx.toFixed(1) + '%');
        });
      });
      wrap.addEventListener('mouseleave', function () {
        card.style.setProperty('--ry', '0deg'); card.style.setProperty('--rx', '0deg'); card.style.setProperty('--mx', '-30%');
      });
    }
  }

  // 6. Фон плавно меняет оттенок: какой блок в середине экрана — такой и цвет
  if (FX.bgFlow) {
    var bgIO = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) body.style.backgroundColor = e.target.dataset.bg; });
    }, { rootMargin: '-48% 0px -48% 0px' });
    var tones = { hero: '#f5efe8', about: '#f4ece4', services: '#ece2d8', devices: '#f5efe8', prices: '#efe4db',
      team: '#f5efe8', reviews: '#f3e8e0', gift: '#f0e0d6', brands: '#f0e0d6', faq: '#f5efe8', booking: '#ece2d8', contacts: '#f5efe8' };
    Object.keys(tones).forEach(function (k) {
      var el = $('.' + k); if (el) { el.dataset.bg = tones[k]; bgIO.observe(el); }
    });
    var tk = $('.ticker'); if (tk) { tk.dataset.bg = '#f5efe8'; bgIO.observe(tk); }
  }

  // 8. Буквы Oretty в подвале
  if (FX.footerLetters) {
    var fw = $('.footer__word span');
    fw.innerHTML = fw.textContent.split('').map(function (c, i) { return '<i style="--i:' + i + '">' + c + '</i>'; }).join('');
  }

  /* ================= Старт: язык, интро, главный экран ================= */
  applyLang(lang, true);
  onScroll();

  var intro = $('.intro');
  // Каждое фото главного экрана показываем, только когда оно реально загрузилось
  // и расшифровано — иначе на медленном интернете (Telegram) оно «выпрыгивает» без анимации.
  function whenDecoded(img) {
    return new Promise(function (res) {
      function done() { (img.decode ? img.decode() : Promise.resolve()).catch(function () {}).then(res); }
      if (img.complete && img.naturalWidth) done();
      else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', res, { once: true }); }
    });
  }
  // …и только когда оно попало на экран (на телефоне арка и круг ниже первого экрана —
  // иначе анимация проходит за краем, а при прокрутке фото уже просто стоит).
  var heroIO = new IntersectionObserver(function (en) {
    en.forEach(function (e) {
      if (!e.isIntersecting) return;
      heroIO.unobserve(e.target);
      whenDecoded($('img', e.target)).then(function () { e.target.classList.add('is-loaded'); });
    });
  }, { threshold: 0.2 });
  $$('.hero .hero-img').forEach(function (f) { heroIO.observe(f); });
  function heroReady() {
    var imgs = $$('.hero img');
    return Promise.race([Promise.all(imgs.map(imgReady)), new Promise(function (r) { setTimeout(r, 4500); })]);
  }
  function showSite() {
    requestAnimationFrame(function () { requestAnimationFrame(function () { body.classList.add('is-ready'); }); });
  }
  function finishIntro() {
    body.classList.remove('is-intro');
    intro.classList.add('is-done');
    doc.classList.remove('lock');
    setupHS();
    setTimeout(startArch, 2600);
  }

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var startY = location.hash ? null : 0;
  if (startY === 0) window.scrollTo(0, 0);

  if (reduce || location.hash) {
    finishIntro(); heroReady().then(showSite);
  } else {
    doc.classList.add('lock');
    var fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise(function (r) { setTimeout(r, 1500); })]) : Promise.resolve();
    fonts.then(function () {
      requestAnimationFrame(function () { intro.classList.add('is-in'); });
      var minTime = new Promise(function (r) { setTimeout(r, 1900); });
      Promise.all([minTime, heroReady()]).then(function () {
        // Логотип из интро летит на место логотипа в шапке
        var from = $('.intro__logo').getBoundingClientRect();
        var to = $('.header .logo').getBoundingClientRect();
        var s = to.width / from.width;
        $('.intro__logo').style.transform = 'translate(' + (to.left - from.left) + 'px,' + (to.top - from.top) + 'px) scale(' + s + ')';
        intro.classList.add('is-fly');
        setTimeout(showSite, 450);
        setTimeout(finishIntro, 1300);
      });
    });
  }
})();
