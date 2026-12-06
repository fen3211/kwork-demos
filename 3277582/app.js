(function (root) {
  'use strict';

  var NICHES = [
    { id: 'auto', label: 'Авто по каналу', benchCpm: 800 },
    { id: 'finance', label: 'Финансы и банки', benchCpm: 1200 },
    { id: 'food', label: 'Еда и город', benchCpm: 650 },
    { id: 'crypto', label: 'Крипта и трейдинг', benchCpm: 1400 },
    { id: 'tech', label: 'IT и технологии', benchCpm: 950 },
    { id: 'business', label: 'Бизнес и маркетинг', benchCpm: 1150 },
    { id: 'news', label: 'Новости и медиа', benchCpm: 550 },
    { id: 'lifestyle', label: 'Лайфстайл и блоги', benchCpm: 600 }
  ];

  var FORMATS = [
    { id: '1/24', label: '1/24', topHours: 1, feedHours: 24 },
    { id: '2/48', label: '2/48', topHours: 2, feedHours: 48 },
    { id: '3/72', label: '3/72', topHours: 3, feedHours: 72 },
    { id: 'forever', label: 'Без уд.', fullLabel: 'Без удаления', topHours: 2, feedHours: 0 }
  ];

  var PRESETS = [
    {
      id: 'fintech',
      title: 'Финтех Дэйли',
      shortLabel: 'Финансы',
      input: {
        handle: '@fintech_daily',
        niche: 'finance',
        price: 11500,
        format: '1/24',
        topHours: 1,
        feedHours: 24
      },
      stats: {
        title: 'Финтех Дэйли',
        niche: 'finance',
        subs: 48200,
        avgViews: 13500,
        reactRate: 1.9,
        botRiskPct: 9,
        adsPerWeek: 4,
        viewCurve: 'Ровная динамика 24 ч'
      }
    },
    {
      id: 'food',
      title: 'Москва: где есть',
      shortLabel: 'Еда и город',
      input: {
        handle: '@moscow_food_guide',
        niche: 'food',
        price: 6200,
        format: '1/24',
        topHours: 1,
        feedHours: 24
      },
      stats: {
        title: 'Москва: где есть',
        niche: 'food',
        subs: 34600,
        avgViews: 6400,
        reactRate: 1.15,
        botRiskPct: 28,
        adsPerWeek: 5,
        viewCurve: 'Небольшой пик в 1-й час'
      }
    },
    {
      id: 'crypto',
      title: 'Crypto Signals VIP',
      shortLabel: 'Крипта',
      input: {
        handle: '@crypto_signals_vip',
        niche: 'crypto',
        price: 24000,
        format: '1/24',
        topHours: 1,
        feedHours: 24
      },
      stats: {
        title: 'Crypto Signals VIP',
        niche: 'crypto',
        subs: 82400,
        avgViews: 7900,
        reactRate: 0.22,
        botRiskPct: 76,
        adsPerWeek: 11,
        viewCurve: 'Резкий скачок просмотров за 15 мин'
      }
    }
  ];

  var WEIGHTS = {
    cpm: 0.30,
    er: 0.20,
    auth: 0.25,
    place: 0.15,
    load: 0.10
  };

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function normalizeHandle(raw) {
    var s = String(raw || '').trim();
    if (!s) return '';
    s = s.replace(/^https?:\/\/(www\.)?(t\.me|telegram\.me)\//i, '');
    s = s.replace(/^t\.me\//i, '');
    s = s.split(/[/?#]/)[0];
    s = s.replace(/^@+/, '');
    if (!/^[a-zA-Z0-9_]{4,32}$/.test(s)) return '';
    return '@' + s.toLowerCase();
  }

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getNicheObj(id) {
    for (var i = 0; i < NICHES.length; i++) {
      if (NICHES[i].id === id) return NICHES[i];
    }
    return NICHES[0];
  }

  function inferNicheFromHandle(handle) {
    var h = handle.toLowerCase();
    if (/(fin|bank|invest|rub|money|econom)/.test(h)) return 'finance';
    if (/(food|eda|eat|cafe|bar|moscow|spb|city|gastro)/.test(h)) return 'food';
    if (/(crypt|btc|ton|trade|signal|coin|web3)/.test(h)) return 'crypto';
    if (/(dev|code|tech|ai|it_|data|python|js)/.test(h)) return 'tech';
    if (/(biz|market|smm|ad|agency|sales|vc)/.test(h)) return 'business';
    if (/(news|media|live|today|novost)/.test(h)) return 'news';
    return 'lifestyle';
  }

  function getChannelStats(normalizedHandle, chosenNiche) {
    for (var i = 0; i < PRESETS.length; i++) {
      if (PRESETS[i].input.handle === normalizedHandle) {
        var base = PRESETS[i].stats;
        var resolvedNiche = chosenNiche && chosenNiche !== 'auto' ? chosenNiche : base.niche;
        return {
          title: base.title,
          niche: resolvedNiche,
          subs: base.subs,
          avgViews: base.avgViews,
          reactRate: base.reactRate,
          botRiskPct: base.botRiskPct,
          adsPerWeek: base.adsPerWeek,
          viewCurve: base.viewCurve,
          isPreset: true
        };
      }
    }

    var seed = hashString(normalizedHandle);
    var r1 = ((seed & 0xff) / 255);
    var r2 = (((seed >> 8) & 0xff) / 255);
    var r3 = (((seed >> 16) & 0xff) / 255);
    var r4 = (((seed >> 24) & 0xff) / 255);

    var nicheId = chosenNiche && chosenNiche !== 'auto' ? chosenNiche : inferNicheFromHandle(normalizedHandle);
    var subs = Math.round((8000 + r1 * 64000) / 100) * 100;
    var erPct = 11 + r2 * 21;
    var avgViews = Math.max(900, Math.round((subs * (erPct / 100)) / 50) * 50);
    var botRiskPct = Math.round(10 + r3 * 46);
    var reactRate = Number((0.45 + (1 - botRiskPct / 100) * 1.85).toFixed(2));
    var adsPerWeek = Math.round(3 + r4 * 7);

    return {
      title: normalizedHandle,
      niche: nicheId,
      subs: subs,
      avgViews: avgViews,
      reactRate: reactRate,
      botRiskPct: botRiskPct,
      adsPerWeek: adsPerWeek,
      viewCurve: botRiskPct > 45 ? 'Неравномерные всплески просмотров' : 'Плавный набор охватов за 24 ч',
      isPreset: false
    };
  }

  function toneFor(score) {
    if (score >= 75) return 'pos';
    if (score >= 50) return 'mid';
    return 'neg';
  }

  function evaluate(rawInput) {
    var handle = normalizeHandle(rawInput.handle);
    if (!handle) {
      throw new Error('Укажите корректный @handle или ссылку t.me/channel');
    }
    var price = Number(rawInput.price);
    if (!isFinite(price) || price < 300 || price > 5000000) {
      throw new Error('Введите цену размещения от 300 до 5 000 000 ₽');
    }

    var format = rawInput.format || '1/24';
    var topHours = clamp(Number(rawInput.topHours) || 0, 0, 24);
    var feedHours = format === 'forever' ? 0 : clamp(Number(rawInput.feedHours) || 24, 6, 168);

    var stats = getChannelStats(handle, rawInput.niche || 'auto');
    var nicheObj = getNicheObj(stats.niche);
    var benchCpm = nicheObj.benchCpm;

    var cpm = (price / stats.avgViews) * 1000;
    var cpmRatio = cpm / benchCpm;
    var sCpm = clamp(Math.round(125 - 50 * cpmRatio), 0, 100);

    var er = (stats.avgViews / stats.subs) * 100;
    var erPart = clamp((er / 28) * 70, 0, 70);
    var reactPart = clamp((stats.reactRate / 2.2) * 30, 0, 30);
    var sEr = clamp(Math.round(erPart + reactPart), 0, 100);

    var sAuth = clamp(Math.round(100 - stats.botRiskPct), 0, 100);

    var topPts = topHours <= 0
      ? 14
      : clamp(24 + Math.min(topHours, 3) * 10 + Math.max(0, topHours - 3) * 2, 24, 54);
    var feedPts = format === 'forever'
      ? 46
      : clamp(Math.round(16 + Math.min(feedHours, 96) * 0.42), 16, 44);
    var sPlace = clamp(topPts + feedPts, 0, 100);

    var sLoad = clamp(Math.round(108 - stats.adsPerWeek * 7), 10, 100);

    var rawTotal =
      WEIGHTS.cpm * sCpm +
      WEIGHTS.er * sEr +
      WEIGHTS.auth * sAuth +
      WEIGHTS.place * sPlace +
      WEIGHTS.load * sLoad;

    var capApplied = sAuth < 40 && rawTotal > 35;
    var total = Math.round(capApplied ? 35 : rawTotal);

    var fairPrice = Math.max(500, Math.round(((stats.avgViews / 1000) * benchCpm * 0.90) / 100) * 100);
    var cpmDiffPct = Math.round((cpmRatio - 1) * 100);

    var verdict;
    if (total >= 75) {
      verdict = {
        key: 'buy',
        tone: 'pos',
        label: 'Брать',
        icon: 'i-check',
        summary: 'Цена ниже рынка, аудитория живая. Размещение с высокой вероятностью окупится.'
      };
    } else if (total >= 50) {
      verdict = {
        key: 'negotiate',
        tone: 'mid',
        label: 'Торговаться',
        icon: 'i-warn',
        summary: 'Канал рабочий, но цена завышена. Предложите размещение около ' + formatRub(fairPrice) + '.'
      };
    } else {
      verdict = {
        key: 'skip',
        tone: 'neg',
        label: 'Пропустить',
        icon: 'i-x',
        summary: sAuth < 40
          ? 'Высокий риск накрутки (' + stats.botRiskPct + '%) и завышенный CPM. Бюджет лучше перенести в другой канал.'
          : 'Сильная переплата относительно охватов. В текущих условиях размещение не окупится.'
      };
    }

    var botLabel = stats.botRiskPct <= 18
      ? 'Низкий риск'
      : stats.botRiskPct <= 40
        ? 'Умеренный риск'
        : 'Высокий риск';

    var placeLabel = format === 'forever'
      ? topHours + ' ч в топе · без удаления'
      : topHours + ' ч в топе · ' + feedHours + ' ч в ленте';

    var factors = [
      {
        key: 'cpm',
        symbol: 'S_cpm',
        name: 'Цена за 1000 просмотров',
        weight: WEIGHTS.cpm,
        weightLabel: '30%',
        score: sCpm,
        tone: toneFor(sCpm),
        desc: 'Сравнивает фактический CPM с медианной ценой в выбранной тематике.',
        metric: formatRub(Math.round(cpm)) + ' при рынке ' + formatRub(benchCpm)
      },
      {
        key: 'auth',
        symbol: 'S_auth',
        name: 'Чистота аудитории',
        weight: WEIGHTS.auth,
        weightLabel: '25%',
        score: sAuth,
        tone: toneFor(sAuth),
        desc: 'Проверяет кривую набора просмотров, долю мёртвых подписчиков и аномальные пики.',
        metric: botLabel + ' (' + stats.botRiskPct + '%) · ' + stats.viewCurve
      },
      {
        key: 'er',
        symbol: 'S_er',
        name: 'Вовлечённость (ER)',
        weight: WEIGHTS.er,
        weightLabel: '20%',
        score: sEr,
        tone: toneFor(sEr),
        desc: 'Учитывает отношение суточных просмотров к подписчикам и долю реакций/пересылок.',
        metric: 'ER ' + er.toFixed(1).replace('.', ',') + '% · реакции ' + stats.reactRate.toFixed(2).replace('.', ',') + '%'
      },
      {
        key: 'place',
        symbol: 'S_place',
        name: 'Условия размещения',
        weight: WEIGHTS.place,
        weightLabel: '15%',
        score: sPlace,
        tone: toneFor(sPlace),
        desc: 'Оценивает время в топе ленты и длительность жизни рекламного поста.',
        metric: placeLabel
      },
      {
        key: 'load',
        symbol: 'S_load',
        name: 'Рекламная нагрузка',
        weight: WEIGHTS.load,
        weightLabel: '10%',
        score: sLoad,
        tone: toneFor(sLoad),
        desc: 'Чем чаще в канале выходит реклама, тем быстрее выгорает отклик подписчиков.',
        metric: stats.adsPerWeek + ' рекл. постов / нед.'
      }
    ];

    return {
      handle: handle,
      title: stats.title,
      niche: nicheObj,
      price: price,
      format: format,
      topHours: topHours,
      feedHours: feedHours,
      subs: stats.subs,
      avgViews: stats.avgViews,
      cpm: cpm,
      benchCpm: benchCpm,
      cpmDiffPct: cpmDiffPct,
      er: er,
      reactRate: stats.reactRate,
      botRiskPct: stats.botRiskPct,
      botLabel: botLabel,
      adsPerWeek: stats.adsPerWeek,
      auth: sAuth,
      fairPrice: fairPrice,
      rawTotal: rawTotal,
      capApplied: capApplied,
      total: total,
      verdict: verdict,
      factors: factors
    };
  }

  function formatInt(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function formatRub(n) {
    return formatInt(n) + ' ₽';
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      NICHES: NICHES,
      FORMATS: FORMATS,
      PRESETS: PRESETS,
      WEIGHTS: WEIGHTS,
      normalizeHandle: normalizeHandle,
      evaluate: evaluate
    };
  }

  if (typeof document === 'undefined') {
    return;
  }

  // ===== Browser UI Controller =====
  var state = {
    handle: PRESETS[0].input.handle,
    niche: PRESETS[0].input.niche,
    price: PRESETS[0].input.price,
    format: PRESETS[0].input.format,
    topHours: PRESETS[0].input.topHours,
    feedHours: PRESETS[0].input.feedHours,
    activePresetId: PRESETS[0].id,
    stale: false,
    lastResult: null,
    rafId: 0
  };

  var els = {};

  function qs(id) {
    return document.getElementById(id);
  }

  function setTheme(theme, persist) {
    var next = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'dark' ? '#060B17' : '#F3F5F8');

    var buttons = document.querySelectorAll('[data-theme-set]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute('aria-checked', buttons[i].getAttribute('data-theme-set') === next ? 'true' : 'false');
    }

    if (persist) {
      try {
        localStorage.setItem('tgscore-theme', next);
      } catch (e) { /* ignore */ }
    }
  }

  function renderNicheSelect() {
    els.fNiche.innerHTML = NICHES.map(function (n) {
      return '<option value="' + n.id + '">' + n.label + '</option>';
    }).join('');
  }

  function renderFormatSegment() {
    els.fFormat.innerHTML = FORMATS.map(function (f) {
      return '<button type="button" class="segmented__btn" role="radio" data-format="' + f.id + '" aria-checked="' + (state.format === f.id ? 'true' : 'false') + '">' + f.label + '</button>';
    }).join('');
  }

  function renderPresets() {
    els.presets.innerHTML = PRESETS.map(function (p) {
      var res = evaluate(p.input);
      var active = state.activePresetId === p.id;
      return (
        '<button type="button" class="preset" role="listitem" data-preset="' + p.id + '" aria-pressed="' + (active ? 'true' : 'false') + '">' +
          '<span class="preset__handle">' + p.input.handle + '</span>' +
          '<span class="preset__meta">' + p.shortLabel + '</span>' +
          '<span class="preset__score preset__score--' + res.verdict.tone + '">' + res.total + ' / 100</span>' +
        '</button>'
      );
    }).join('');
  }

  function syncFormFromState() {
    els.fHandle.value = state.handle.replace(/^@/, '');
    els.fPrice.value = formatInt(state.price);
    els.fNiche.value = state.niche;

    var fmtBtns = els.fFormat.querySelectorAll('[data-format]');
    for (var i = 0; i < fmtBtns.length; i++) {
      fmtBtns[i].setAttribute('aria-checked', fmtBtns[i].getAttribute('data-format') === state.format ? 'true' : 'false');
    }

    els.vTop.textContent = state.topHours + ' ч';
    var topGroup = document.querySelector('[data-stepper="top"]');
    if (topGroup) {
      topGroup.querySelector('[data-step="-1"]').disabled = state.topHours <= 0;
      topGroup.querySelector('[data-step="1"]').disabled = state.topHours >= 12;
    }

    var feedGroup = document.querySelector('[data-stepper="feed"]');
    var isForever = state.format === 'forever';
    els.vFeed.textContent = isForever ? 'Без уд.' : state.feedHours + ' ч';
    if (feedGroup) {
      feedGroup.querySelector('[data-step="-1"]').disabled = isForever || state.feedHours <= 12;
      feedGroup.querySelector('[data-step="1"]').disabled = isForever || state.feedHours >= 168;
    }

    var presetBtns = els.presets.querySelectorAll('[data-preset]');
    for (var j = 0; j < presetBtns.length; j++) {
      presetBtns[j].setAttribute('aria-pressed', presetBtns[j].getAttribute('data-preset') === state.activePresetId ? 'true' : 'false');
    }
  }

  function markStale(isStale) {
    state.stale = isStale;
    els.staleNote.hidden = !isStale;
  }

  function clearErrors() {
    els.fHandleErr.textContent = '';
    els.fPriceErr.textContent = '';
    els.fHandle.parentElement.classList.remove('input--invalid');
    els.fPrice.parentElement.classList.remove('input--invalid');
  }

  function readPriceInput() {
    var digits = String(els.fPrice.value || '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : NaN;
  }

  function validateForm() {
    clearErrors();
    var ok = true;
    var norm = normalizeHandle(els.fHandle.value);
    if (!norm) {
      els.fHandleErr.textContent = 'Введите @username (4–32 лат. символа) или ссылку t.me/...';
      els.fHandle.parentElement.classList.add('input--invalid');
      ok = false;
    }
    var price = readPriceInput();
    if (!isFinite(price) || price < 300 || price > 5000000) {
      els.fPriceErr.textContent = 'Укажите цену от 300 до 5 000 000 ₽';
      els.fPrice.parentElement.classList.add('input--invalid');
      ok = false;
    }
    return ok ? { handle: norm, price: price } : null;
  }

  function renderLoading() {
    els.result.setAttribute('aria-busy', 'true');
    els.evalBtn.classList.add('is-loading');
    els.evalBtn.disabled = true;
    els.result.innerHTML =
      '<div class="card skeleton">' +
        '<div class="skeleton__bar" style="width:52%"></div>' +
        '<div class="skeleton__arc"></div>' +
        '<div class="skeleton__bar" style="width:76%;margin:0 auto"></div>' +
      '</div>';
  }

  function animateGauge(targetScore) {
    if (state.rafId) cancelAnimationFrame(state.rafId);

    var arc = qs('gaugeArc');
    var num = qs('gaugeNum');
    if (!arc || !num) return;

    var length = 282.74; // Math.PI * 90 (semi-circle radius 90)
    var targetOffset = length * (1 - clamp(targetScore, 0, 100) / 100);
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) {
      arc.style.strokeDashoffset = String(targetOffset);
      num.textContent = String(targetScore);
      return;
    }

    arc.style.strokeDashoffset = String(length);
    num.textContent = '0';

    var startTime = performance.now();
    var duration = 680;

    requestAnimationFrame(function () {
      arc.style.strokeDashoffset = String(targetOffset);
    });

    function tick(now) {
      var t = clamp((now - startTime) / duration, 0, 1);
      var eased = 1 - Math.pow(1 - t, 3);
      num.textContent = String(Math.round(eased * targetScore));
      if (t < 1) {
        state.rafId = requestAnimationFrame(tick);
      } else {
        num.textContent = String(targetScore);
        state.rafId = 0;
      }
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function renderResult(res) {
    state.lastResult = res;
    els.result.setAttribute('aria-busy', 'false');
    els.evalBtn.classList.remove('is-loading');
    els.evalBtn.disabled = false;
    markStale(false);

    var cpmSign = res.cpmDiffPct > 0 ? '+' : '';
    var cpmDeltaTone = res.cpmDiffPct <= 0 ? 'pos' : res.cpmDiffPct <= 35 ? 'mid' : 'neg';
    var cpmDeltaLabel = res.cpmDiffPct === 0
      ? 'в рынке'
      : cpmSign + res.cpmDiffPct + '% к рынку';

    var erTone = res.er >= 22 ? 'pos' : res.er >= 14 ? 'mid' : 'neg';
    var botTone = res.botRiskPct <= 18 ? 'pos' : res.botRiskPct <= 40 ? 'mid' : 'neg';
    var fairTone = res.price <= res.fairPrice * 1.08 ? 'pos' : res.price <= res.fairPrice * 1.45 ? 'mid' : 'neg';
    var fairDelta = res.price <= res.fairPrice
      ? 'выгоднее рынка'
      : 'переплата ' + formatRub(res.price - res.fairPrice);

    var breakdownHtml = res.factors.map(function (f) {
      return (
        '<div class="factor-row">' +
          '<div class="factor-row__top">' +
            '<span><span class="factor-row__name">' + f.name + '</span><span class="factor-row__weight">' + f.weightLabel + '</span></span>' +
            '<span class="factor-row__pts">' + f.score + '/100</span>' +
          '</div>' +
          '<div class="factor-row__bar"><div class="factor-row__fill factor-row__fill--' + f.tone + '" style="width:' + f.score + '%"></div></div>' +
          '<div class="factor-row__note">' + f.metric + '</div>' +
        '</div>'
      );
    }).join('');

    els.result.innerHTML =
      '<article class="score-card">' +
        '<div class="score-card__top">' +
          '<div class="score-card__chan">' +
            '<div class="score-card__name">' + res.handle + '</div>' +
            '<div class="score-card__sub">' + formatInt(res.subs) + ' подп. · ' + formatInt(res.avgViews) + ' просм.</div>' +
          '</div>' +
          '<span class="verdict-badge verdict-badge--' + res.verdict.tone + '">' +
            '<svg width="14" height="14" aria-hidden="true"><use href="#' + res.verdict.icon + '"/></svg>' +
            '<span>' + res.verdict.label + '</span>' +
          '</span>' +
        '</div>' +

        '<div class="gauge" role="img" aria-label="Оценка канала ' + res.total + ' из 100">' +
          '<svg class="gauge__svg" viewBox="0 0 220 124">' +
            '<path class="gauge__track" d="M 20 108 A 90 90 0 0 1 200 108" />' +
            '<path id="gaugeArc" class="gauge__arc gauge__arc--' + res.verdict.tone + '" d="M 20 108 A 90 90 0 0 1 200 108" stroke-dasharray="282.74" stroke-dashoffset="282.74" />' +
          '</svg>' +
          '<div class="gauge__center">' +
            '<span class="gauge__num" id="gaugeNum">0</span>' +
            '<span class="gauge__den">из 100 баллов</span>' +
          '</div>' +
        '</div>' +

        '<p class="score-card__summary">' + res.verdict.summary + '</p>' +
        (res.capApplied
          ? '<p class="score-card__cap">Сработал потолок 35/100: чистота аудитории ниже 40 баллов.</p>'
          : '') +
      '</article>' +

      '<div class="kpi-grid">' +
        '<div class="kpi">' +
          '<span class="kpi__label">CPM (цена 1000 просм.)</span>' +
          '<span class="kpi__val">' + formatRub(Math.round(res.cpm)) + '</span>' +
          '<span class="kpi__delta kpi__delta--' + cpmDeltaTone + '">' + cpmDeltaLabel + '</span>' +
        '</div>' +
        '<div class="kpi">' +
          '<span class="kpi__label">Вовлечённость (ER)</span>' +
          '<span class="kpi__val">' + res.er.toFixed(1).replace('.', ',') + '%</span>' +
          '<span class="kpi__delta kpi__delta--' + erTone + '">реакции ' + res.reactRate.toFixed(2).replace('.', ',') + '%</span>' +
        '</div>' +
        '<div class="kpi">' +
          '<span class="kpi__label">Риск накрутки</span>' +
          '<span class="kpi__val">' + res.botRiskPct + '%</span>' +
          '<span class="kpi__delta kpi__delta--' + botTone + '">' + res.botLabel + '</span>' +
        '</div>' +
        '<div class="kpi">' +
          '<span class="kpi__label">Справедливая цена</span>' +
          '<span class="kpi__val">' + formatRub(res.fairPrice) + '</span>' +
          '<span class="kpi__delta kpi__delta--' + fairTone + '">' + fairDelta + '</span>' +
        '</div>' +
      '</div>' +

      '<section class="card breakdown" aria-label="Разбор факторов">' +
        '<div class="breakdown__head">' +
          '<h3 class="breakdown__title">Разбор по факторам</h3>' +
          '<span class="breakdown__sub">' + res.niche.label + '</span>' +
        '</div>' +
        breakdownHtml +
      '</section>';

    animateGauge(res.total);
    renderMethodology(res);
  }

  function renderMethodology(res) {
    els.mChannel.textContent = res.handle + ' · ' + formatRub(res.price);

    var order = ['cpm', 'er', 'auth', 'place', 'load'];
    var byKey = {};
    for (var i = 0; i < res.factors.length; i++) {
      byKey[res.factors[i].key] = res.factors[i];
    }

    var termsHtml = order.map(function (k, idx) {
      var f = byKey[k];
      var wStr = f.weight.toFixed(2).replace('.', ',');
      var contrib = (f.weight * f.score).toFixed(1).replace('.', ',');
      return (
        (idx > 0 ? '<span class="term__op">+</span>' : '') +
        '<span class="term" title="' + f.name + '"><span class="term__w">' + wStr + '×' + f.score + '</span><span class="term__v">(' + contrib + ')</span></span>'
      );
    }).join('');

    els.mLive.innerHTML =
      termsHtml +
      '<span class="term__op">=</span>' +
      '<span class="term term--total term--' + res.verdict.tone + '">' + res.total + ' / 100 · ' + res.verdict.label + '</span>';

    if (res.capApplied) {
      els.mCap.classList.add('is-active');
      els.mCap.innerHTML = 'Ограничение активно: S<sub>auth</sub> = ' + res.auth + ' (&lt; 40), поэтому расчётные ' + Math.round(res.rawTotal) + ' ограничены до 35.';
    } else {
      els.mCap.classList.remove('is-active');
      els.mCap.innerHTML = 'Ограничение: если S<sub>auth</sub> &lt; 40, итог не поднимается выше 35 — при накрутке дешёвая цена не спасает.';
    }

    els.mFactors.innerHTML = res.factors.map(function (f) {
      return (
        '<article class="m-factor">' +
          '<div class="m-factor__top">' +
            '<span class="m-factor__name">' + f.name + '</span>' +
            '<span class="m-factor__meta">' +
              '<span class="m-factor__weight">вес ' + f.weightLabel + '</span>' +
              '<span class="m-factor__score m-factor__score--' + f.tone + '">' + f.score + '</span>' +
            '</span>' +
          '</div>' +
          '<p class="m-factor__desc">' + f.desc + '</p>' +
          '<p class="m-factor__val">' + f.metric + '</p>' +
        '</article>'
      );
    }).join('');

    els.mMarker.style.left = clamp(res.total, 2, 98) + '%';
  }

  function runEvaluation(instant) {
    var valid = validateForm();
    if (!valid) return;

    state.handle = valid.handle;
    state.price = valid.price;
    state.niche = els.fNiche.value;

    var computeAndShow = function () {
      var res = evaluate({
        handle: state.handle,
        niche: state.niche,
        price: state.price,
        format: state.format,
        topHours: state.topHours,
        feedHours: state.feedHours
      });
      renderResult(res);
    };

    if (instant) {
      computeAndShow();
      return;
    }

    renderLoading();
    window.setTimeout(computeAndShow, 180);
  }

  function applyPreset(presetId) {
    var found = null;
    for (var i = 0; i < PRESETS.length; i++) {
      if (PRESETS[i].id === presetId) {
        found = PRESETS[i];
        break;
      }
    }
    if (!found) return;

    state.activePresetId = found.id;
    state.handle = found.input.handle;
    state.niche = found.input.niche;
    state.price = found.input.price;
    state.format = found.input.format;
    state.topHours = found.input.topHours;
    state.feedHours = found.input.feedHours;

    clearErrors();
    syncFormFromState();
    runEvaluation(true);
  }

  function bindEvents() {
    var themeBtns = document.querySelectorAll('[data-theme-set]');
    for (var i = 0; i < themeBtns.length; i++) {
      themeBtns[i].addEventListener('click', function () {
        setTheme(this.getAttribute('data-theme-set'), true);
      });
    }

    els.appThemeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark', true);
    });

    els.tgClose.addEventListener('click', function () {
      var tg = window.Telegram && window.Telegram.WebApp;
      if (tg && typeof tg.close === 'function' && tg.initData) {
        tg.close();
      } else {
        applyPreset(PRESETS[0].id);
        els.appScroll.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });

    els.presets.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-preset]');
      if (!btn) return;
      applyPreset(btn.getAttribute('data-preset'));
    });

    els.fHandle.addEventListener('input', function () {
      state.activePresetId = '';
      syncPresetHighlight();
      markStale(true);
    });

    els.fPrice.addEventListener('input', function () {
      var digits = els.fPrice.value.replace(/[^\d]/g, '');
      if (digits) {
        els.fPrice.value = formatInt(parseInt(digits, 10));
      }
      state.activePresetId = '';
      syncPresetHighlight();
      markStale(true);
    });

    els.fNiche.addEventListener('change', function () {
      state.niche = els.fNiche.value;
      state.activePresetId = '';
      syncPresetHighlight();
      markStale(true);
    });

    els.fFormat.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-format]');
      if (!btn) return;
      var fmtId = btn.getAttribute('data-format');
      for (var k = 0; k < FORMATS.length; k++) {
        if (FORMATS[k].id === fmtId) {
          state.format = FORMATS[k].id;
          state.topHours = FORMATS[k].topHours;
          state.feedHours = FORMATS[k].feedHours;
          break;
        }
      }
      state.activePresetId = '';
      syncFormFromState();
      markStale(true);
    });

    document.addEventListener('click', function (e) {
      var stepBtn = e.target.closest('[data-step]');
      if (!stepBtn || stepBtn.disabled) return;
      var group = stepBtn.closest('[data-stepper]');
      if (!group) return;

      var dir = Number(stepBtn.getAttribute('data-step'));
      var kind = group.getAttribute('data-stepper');

      if (kind === 'top') {
        state.topHours = clamp(state.topHours + dir, 0, 12);
      } else if (kind === 'feed' && state.format !== 'forever') {
        var delta = dir * 12;
        state.feedHours = clamp(state.feedHours + delta, 12, 168);
      }
      state.activePresetId = '';
      syncFormFromState();
      markStale(true);
    });

    els.scoreForm.addEventListener('submit', function (e) {
      e.preventDefault();
      runEvaluation(false);
    });
  }

  function syncPresetHighlight() {
    var presetBtns = els.presets.querySelectorAll('[data-preset]');
    for (var i = 0; i < presetBtns.length; i++) {
      presetBtns[i].setAttribute('aria-pressed', 'false');
    }
  }

  function initTelegramBridge() {
    var tg = window.Telegram && window.Telegram.WebApp;
    if (!tg) return;
    try {
      tg.ready();
      tg.expand();
      var saved = null;
      try { saved = localStorage.getItem('tgscore-theme'); } catch (e) { /* ignore */ }
      if (!saved && (tg.colorScheme === 'dark' || tg.colorScheme === 'light')) {
        setTheme(tg.colorScheme, false);
      }
    } catch (e) { /* running outside Telegram */ }
  }

  function init() {
    els.presets = qs('presets');
    els.scoreForm = qs('scoreForm');
    els.fHandle = qs('fHandle');
    els.fPrice = qs('fPrice');
    els.fNiche = qs('fNiche');
    els.fFormat = qs('fFormat');
    els.fHandleErr = qs('fHandleErr');
    els.fPriceErr = qs('fPriceErr');
    els.vTop = qs('vTop');
    els.vFeed = qs('vFeed');
    els.result = qs('result');
    els.evalBtn = qs('evalBtn');
    els.staleNote = qs('staleNote');
    els.appScroll = qs('appScroll');
    els.appThemeToggle = qs('appThemeToggle');
    els.tgClose = qs('tgClose');
    els.mChannel = qs('mChannel');
    els.mLive = qs('mLive');
    els.mCap = qs('mCap');
    els.mFactors = qs('mFactors');
    els.mMarker = qs('mMarker');

    var initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
    setTheme(initialTheme, false);

    renderNicheSelect();
    renderFormatSegment();
    renderPresets();
    syncFormFromState();
    bindEvents();
    initTelegramBridge();
    runEvaluation(true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
