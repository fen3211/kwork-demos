(function () {
  if (window.__zzirChatbotInit) return;
  window.__zzirChatbotInit = true;

  var cfg = Object.assign(
    {
      emailEndpoint: 'https://formsubmit.co/ajax/vlad2.0top@mail.ru',
      brandName: 'ПКФ ИРИСТОН (ZZIR)',
      brandPhone: '8 800 550 69 07',
      brandEmail: 'office@zzir.ru'
    },
    window.ZZIR_CHATBOT_CONFIG || {}
  );

  var CSS = [
    '.zzb-root,.zzb-root *,.zzb-root *::before,.zzb-root *::after{box-sizing:border-box;font-family:var(--font-body,"PT Sans",system-ui,-apple-system,sans-serif)}',
    '@keyframes zzbOrbFloat{0%,100%{transform:scale(1) rotate(0deg)}50%{transform:scale(1.06) rotate(180deg)}}',
    '@keyframes zzbFadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}',
    '.zzb-launcher{position:fixed;right:86px;bottom:24px;z-index:940;display:inline-flex;align-items:center;gap:10px;padding:10px 18px 10px 12px;border:1px solid rgba(16,71,129,.16);border-radius:999px;background:rgba(255,255,255,.92);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);color:#0B3563;cursor:pointer;box-shadow:0 12px 32px rgba(11,53,99,.18),0 2px 6px rgba(11,53,99,.08);transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}',
    '.zzb-launcher:hover{transform:translateY(-2px);border-color:rgba(16,71,129,.35);box-shadow:0 18px 38px rgba(11,53,99,.24)}',
    '.zzb-launcher:focus-visible{outline:2px solid #FF612E;outline-offset:3px}',
    '.zzb-orb-mini{width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#FFB88C 0%,#FF612E 48%,#2B7DE9 100%);box-shadow:0 0 12px rgba(255,97,46,.38);flex:none}',
    '.zzb-launcher-lbl{font-family:var(--font-display,"Futuris",sans-serif);font-size:13.5px;font-weight:700;color:#0B3563;white-space:nowrap}',
    '.zzb-window{position:fixed;right:24px;bottom:86px;z-index:950;width:392px;max-width:calc(100vw - 24px);height:590px;max-height:calc(100vh - 108px);background:rgba(255,255,255,.95);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(203,219,238,.9);border-radius:22px;box-shadow:0 28px 70px rgba(8,35,66,.22),0 4px 16px rgba(8,35,66,.08);display:none;flex-direction:column;overflow:hidden}',
    '.zzb-window.open{display:flex;animation:zzbFadeIn .2s ease}',
    '.zzb-head{padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(215,227,242,.75);background:rgba(255,255,255,.72);flex:none}',
    '.zzb-head-info{display:flex;align-items:center;gap:8px;min-width:0}',
    '.zzb-status-dot{width:8px;height:8px;border-radius:50%;background:#10B981;box-shadow:0 0 0 4px rgba(16,185,129,.16);flex:none}',
    '.zzb-head-title{font-family:var(--font-display,"Futuris",sans-serif);font-size:14px;font-weight:700;color:#0B3563;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.zzb-head-actions{display:flex;align-items:center;gap:4px}',
    '.zzb-icon-btn{width:30px;height:30px;border:1px solid rgba(203,219,238,.8);border-radius:9px;background:#fff;color:#47607D;cursor:pointer;display:grid;place-items:center;transition:all .15s ease}',
    '.zzb-icon-btn:hover{background:#F0F6FC;color:#0B3563;border-color:#9FB9D6}',
    '.zzb-icon-btn:focus-visible{outline:2px solid #FF612E;outline-offset:1px}',
    '.zzb-body{flex:1;overflow-y:auto;display:flex;flex-direction:column;background:radial-gradient(circle at 50% 0%,rgba(232,243,255,.7) 0%,rgba(255,255,255,.85) 65%)}',
    '.zzb-hero{padding:20px 16px 14px;display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px}',
    '.zzb-orb{width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#FFD2B8 0%,#FF612E 44%,#2B7DE9 88%,#0B3563 100%);box-shadow:0 10px 28px rgba(255,97,46,.28),0 0 0 6px rgba(255,255,255,.85);animation:zzbOrbFloat 10s ease-in-out infinite;flex:none}',
    '.zzb-hero-title{font-family:var(--font-display,"Futuris",sans-serif);font-size:19px;font-weight:800;color:#0B3563;margin:4px 0 0;line-height:1.2}',
    '.zzb-hero-sub{font-size:12.5px;color:#526A84;margin:0;max-width:290px;line-height:1.4}',
    '.zzb-prompts{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:6px;text-align:left}',
    '.zzb-prompt-card{padding:10px 11px;border-radius:12px;border:1px solid rgba(203,219,238,.9);background:rgba(255,255,255,.88);cursor:pointer;display:flex;flex-direction:column;gap:3px;transition:all .16s ease;box-shadow:0 2px 8px rgba(11,53,99,.04)}',
    '.zzb-prompt-card:hover{transform:translateY(-1px);border-color:#104781;background:#fff;box-shadow:0 8px 18px rgba(11,53,99,.10)}',
    '.zzb-prompt-card:focus-visible{outline:2px solid #FF612E;outline-offset:1px}',
    '.zzb-prompt-card.accent{background:linear-gradient(135deg,#FFF4EF 0%,#FFFFFF 100%);border-color:rgba(255,97,46,.38)}',
    '.zzb-prompt-card.accent:hover{border-color:#FF612E}',
    '.zzb-prompt-t{font-family:var(--font-display,"Futuris",sans-serif);font-size:12.5px;font-weight:700;color:#0B3563;line-height:1.25}',
    '.zzb-prompt-s{font-size:11px;color:#607892;line-height:1.3}',
    '.zzb-msgs{padding:14px 16px;display:none;flex-direction:column;gap:10px}',
    '.zzb-msgs.active{display:flex}',
    '.zzb-msg{max-width:88%;padding:10px 14px;border-radius:14px;font-size:13px;line-height:1.45;word-wrap:break-word;white-space:pre-line;animation:zzbFadeIn .16s ease}',
    '.zzb-msg.bot{align-self:flex-start;background:rgba(255,255,255,.94);color:#12263F;border:1px solid #DCE6F2;border-bottom-left-radius:5px;box-shadow:0 2px 8px rgba(16,71,129,.05)}',
    '.zzb-msg.user{align-self:flex-end;background:linear-gradient(135deg,#104781 0%,#0B3563 100%);color:#fff;border-bottom-right-radius:5px;box-shadow:0 4px 12px rgba(11,53,99,.18)}',
    '.zzb-opts{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}',
    '.zzb-opt-btn{padding:8px 12px;border-radius:999px;border:1px solid #C8D8EA;background:rgba(255,255,255,.92);color:#0B3563;font-family:var(--font-display,"Futuris",sans-serif);font-size:12px;font-weight:700;cursor:pointer;transition:all .15s ease;text-align:left}',
    '.zzb-opt-btn:hover{background:#EAF2FB;border-color:#104781}',
    '.zzb-opt-btn:focus-visible{outline:2px solid #FF612E;outline-offset:1px}',
    '.zzb-opt-btn.accent{background:#FF612E;border-color:#FF612E;color:#fff}',
    '.zzb-opt-btn.accent:hover{background:#E85220;border-color:#E85220}',
    '.zzb-form-card{background:rgba(255,255,255,.96);border:1px solid #D3E0EE;border-radius:14px;padding:13px;display:flex;flex-direction:column;gap:8px;width:100%;box-shadow:0 8px 20px rgba(11,53,99,.07)}',
    '.zzb-form-title{font-family:var(--font-display,"Futuris",sans-serif);font-size:13.5px;font-weight:700;color:#0B3563}',
    '.zzb-summary{font-size:11.5px;color:#4B637E;background:#F4F8FD;padding:8px 10px;border-radius:8px;border-left:3px solid #FF612E;line-height:1.4}',
    '.zzb-field{width:100%;padding:9px 11px;border:1px solid #CBD8E6;border-radius:9px;font-size:13px;color:#12263F;background:#fff}',
    '.zzb-field:focus{outline:none;border-color:#104781;box-shadow:0 0 0 3px rgba(16,71,129,.12)}',
    '.zzb-submit{width:100%;padding:10px 12px;border:0;border-radius:10px;background:#FF612E;color:#fff;font-family:var(--font-display,"Futuris",sans-serif);font-size:13.5px;font-weight:700;cursor:pointer;transition:background .15s ease}',
    '.zzb-submit:hover{background:#E85220}',
    '.zzb-submit:disabled{opacity:.65;cursor:not-allowed}',
    '.zzb-form-err{font-size:12px;color:#B91C1C;font-weight:700}',
    '.zzb-form-ok{font-size:12.5px;color:#0F766E;font-weight:700;line-height:1.4}',
    '.zzb-foot{padding:10px 12px;background:rgba(255,255,255,.9);border-top:1px solid rgba(215,227,242,.75);display:flex;gap:8px;align-items:center;flex:none}',
    '.zzb-input{flex:1;min-width:0;padding:9px 13px;border:1px solid #CBD8E6;border-radius:999px;font-size:13px;color:#12263F;background:#F8FBFF}',
    '.zzb-input:focus{outline:none;border-color:#104781;background:#fff}',
    '.zzb-send{width:36px;height:36px;border:0;border-radius:50%;background:linear-gradient(135deg,#104781 0%,#0B3563 100%);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;transition:transform .15s ease}',
    '.zzb-send:hover{transform:scale(1.05)}',
    '.zzb-send:focus-visible{outline:2px solid #FF612E;outline-offset:1px}',
    '@media (prefers-reduced-motion:reduce){.zzb-orb,.zzb-window.open,.zzb-msg{animation:none}}',
    '@media (max-width:767px){.zzb-launcher{right:68px;bottom:14px;padding:9px 14px 9px 10px}.zzb-launcher-lbl{font-size:12.5px}}',
    '@media (max-width:639px){.zzb-window{left:12px;right:12px;bottom:12px;width:auto;height:auto;max-height:84vh}.zzb-prompts{gap:6px}}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  var root = document.createElement('div');
  root.className = 'zzb-root';
  root.innerHTML = [
    '<button type="button" class="zzb-launcher" id="zzbLauncher" aria-label="Открыть помощник ИРИСТОН">',
    '  <span class="zzb-orb-mini" aria-hidden="true"></span>',
    '  <span class="zzb-launcher-lbl">Помощник ИРИСТОН</span>',
    '</button>',
    '<section class="zzb-window" id="zzbWindow" role="dialog" aria-label="Помощник ПКФ ИРИСТОН">',
    '  <header class="zzb-head">',
    '    <div class="zzb-head-info">',
    '      <span class="zzb-status-dot" aria-hidden="true"></span>',
    '      <div class="zzb-head-title">Помощник ИРИСТОН · Онлайн</div>',
    '    </div>',
    '    <div class="zzb-head-actions">',
    '      <button type="button" class="zzb-icon-btn" id="zzbResetBtn" title="В начало" aria-label="Вернуться в начало">',
    '        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    '      </button>',
    '      <button type="button" class="zzb-icon-btn" id="zzbCloseBtn" title="Свернуть" aria-label="Закрыть чат">',
    '        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    '      </button>',
    '    </div>',
    '  </header>',
    '  <div class="zzb-body" id="zzbBody">',
    '    <div class="zzb-hero" id="zzbHero">',
    '      <div class="zzb-orb" aria-hidden="true"></div>',
    '      <h3 class="zzb-hero-title">Чем помочь?</h3>',
    '      <p class="zzb-hero-sub">Подберу продукцию завода, подскажу по ГОСТ и рассчитаю коммерческое предложение</p>',
    '      <div class="zzb-prompts" id="zzbPrompts"></div>',
    '    </div>',
    '    <div class="zzb-msgs" id="zzbMsgs"></div>',
    '  </div>',
    '  <form class="zzb-foot" id="zzbForm">',
    '    <input type="text" class="zzb-input" id="zzbText" placeholder="Спросите про опоры, ограждения, ГОСТ..." autocomplete="off" />',
    '    <button type="submit" class="zzb-send" aria-label="Отправить">',
    '      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    '    </button>',
    '  </form>',
    '</section>'
  ].join('\n');
  document.body.appendChild(root);

  var launcher = document.getElementById('zzbLauncher');
  var win = document.getElementById('zzbWindow');
  var bodyEl = document.getElementById('zzbBody');
  var heroEl = document.getElementById('zzbHero');
  var promptsEl = document.getElementById('zzbPrompts');
  var msgsEl = document.getElementById('zzbMsgs');
  var formEl = document.getElementById('zzbForm');
  var textEl = document.getElementById('zzbText');
  var closeBtn = document.getElementById('zzbCloseBtn');
  var resetBtn = document.getElementById('zzbResetBtn');

  var state = {};

  function scrollBottom() {
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }

  function enterChatMode() {
    heroEl.style.display = 'none';
    msgsEl.classList.add('active');
  }

  function resetToHome() {
    state = {};
    msgsEl.innerHTML = '';
    msgsEl.classList.remove('active');
    heroEl.style.display = 'flex';
    bodyEl.scrollTop = 0;
  }

  function clearOpts() {
    var old = msgsEl.querySelectorAll('.zzb-opts');
    for (var i = 0; i < old.length; i++) old[i].remove();
  }

  function addMsg(role, text) {
    enterChatMode();
    var d = document.createElement('div');
    d.className = 'zzb-msg ' + role;
    d.textContent = text;
    msgsEl.appendChild(d);
    scrollBottom();
    return d;
  }

  function addOptions(options) {
    clearOpts();
    var wrap = document.createElement('div');
    wrap.className = 'zzb-opts';
    options.forEach(function (opt) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'zzb-opt-btn' + (opt.accent ? ' accent' : '');
      b.textContent = opt.label;
      b.addEventListener('click', function () {
        clearOpts();
        addMsg('user', opt.label);
        opt.onClick();
      });
      wrap.appendChild(b);
    });
    msgsEl.appendChild(wrap);
    scrollBottom();
  }

  function buildSummaryText() {
    var parts = [];
    if (state.product) parts.push('Продукция: ' + state.product);
    if (state.subtype) parts.push('Исполнение: ' + state.subtype);
    if (state.param1) parts.push(state.param1);
    if (state.param2) parts.push(state.param2);
    if (state.bracket) parts.push('Кронштейн: ' + state.bracket);
    if (state.qty) parts.push('Объём: ' + state.qty);
    return parts.length ? parts.join(' | ') : 'Быстрая заявка / консультация специалиста';
  }

  function showLeadForm(titleText) {
    clearOpts();
    enterChatMode();
    var summary = buildSummaryText();
    var card = document.createElement('div');
    card.className = 'zzb-form-card';
    card.innerHTML = [
      '<div class="zzb-form-title">' + (titleText || 'Оставьте контакты для расчёта') + '</div>',
      '<div class="zzb-summary">' + summary + '</div>',
      '<input type="text" class="zzb-field" data-f="name" placeholder="Ваше имя" />',
      '<input type="text" class="zzb-field" data-f="contact" placeholder="Телефон или email *" required />',
      '<input type="text" class="zzb-field" data-f="note" placeholder="Город доставки или комментарий (необязательно)" />',
      '<button type="button" class="zzb-submit">Отправить заявку</button>',
      '<div class="zzb-form-err" style="display:none;"></div>'
    ].join('');
    msgsEl.appendChild(card);
    scrollBottom();

    var nameIn = card.querySelector('[data-f="name"]');
    var contactIn = card.querySelector('[data-f="contact"]');
    var noteIn = card.querySelector('[data-f="note"]');
    var submitBtn = card.querySelector('.zzb-submit');
    var errEl = card.querySelector('.zzb-form-err');

    submitBtn.addEventListener('click', function () {
      var contact = contactIn.value.trim();
      var digits = contact.replace(/\D/g, '');
      var isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
      if (!contact || (!isEmail && digits.length < 7)) {
        errEl.textContent = 'Укажите корректный номер телефона или email.';
        errEl.style.display = 'block';
        contactIn.focus();
        return;
      }
      errEl.style.display = 'none';
      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка...';

      var payload = {
        _subject: 'Заявка из чат-бота ZZIR: ' + (state.product || 'Консультация'),
        _template: 'table',
        _captcha: 'false',
        Имя: nameIn.value.trim() || 'Не указано',
        Контакт: contact,
        Параметры: summary,
        Комментарий: noteIn.value.trim() || '—',
        Страница: window.location.href
      };

      fetch(cfg.emailEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (r) {
          if (!r.ok) throw new Error('HTTP ' + r.status);
          return r.json();
        })
        .then(function () {
          card.innerHTML = '<div class="zzb-form-ok">Заявка отправлена! Специалист свяжется с вами в ближайшее время.</div>';
          addOptions([{ label: 'На главный экран', onClick: resetToHome }]);
        })
        .catch(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Отправить заявку';
          errEl.textContent = 'Не удалось отправить. Позвоните: ' + cfg.brandPhone + ' или напишите на ' + cfg.brandEmail;
          errEl.style.display = 'block';
        });
    });
  }

  // ===== PRODUCT FLOWS =====
  function startPolesFlow() {
    state = { product: 'Опоры освещения' };
    addMsg('bot', 'Какая серия опор освещения нужна?');
    addOptions([
      { label: 'Несиловые (ОГН)', onClick: function () { state.subtype = 'Несиловые ОГН'; askPoleMount(); } },
      { label: 'Силовые (ОГС)', onClick: function () { state.subtype = 'Силовые ОГС'; askPoleMount(); } },
      { label: 'Поможет инженер', onClick: function () { state.subtype = 'Требуется подбор (ОГН / ОГС)'; askPoleMount(); } }
    ]);
  }
  function askPoleMount() {
    addMsg('bot', 'Способ установки опоры?');
    addOptions([
      { label: 'Фланцевая (Ф)', onClick: function () { state.param1 = 'Установка: Фланцевая'; askPoleHeight(); } },
      { label: 'Прямостоечная (П)', onClick: function () { state.param1 = 'Установка: Прямостоечная'; askPoleHeight(); } }
    ]);
  }
  function askPoleHeight() {
    addMsg('bot', 'Ориентировочная высота ствола?');
    addOptions([
      { label: '3 – 6 м', onClick: function () { state.param2 = 'Высота: 3–6 м'; askPoleBracket(); } },
      { label: '7 – 10 м', onClick: function () { state.param2 = 'Высота: 7–10 м'; askPoleBracket(); } },
      { label: '11 – 16 м', onClick: function () { state.param2 = 'Высота: 11–16 м'; askPoleBracket(); } }
    ]);
  }
  function askPoleBracket() {
    addMsg('bot', 'Какой кронштейн нужен?');
    addOptions([
      { label: 'Г-образный', onClick: function () { state.bracket = 'Г-образный'; askQty('шт.'); } },
      { label: 'Т-образный', onClick: function () { state.bracket = 'Т-образный'; askQty('шт.'); } },
      { label: 'Декоративный', onClick: function () { state.bracket = 'Декоративный'; askQty('шт.'); } },
      { label: 'Без кронштейна', onClick: function () { state.bracket = 'Без кронштейна'; askQty('шт.'); } }
    ]);
  }

  function startBarrierFlow() {
    state = { product: 'Барьерные ограждения' };
    addMsg('bot', 'Выберите тип дорожного барьерного ограждения:');
    addOptions([
      { label: 'Одностороннее (11ДО)', onClick: function () { state.subtype = '11ДО (одностороннее)'; askBarrierHold(); } },
      { label: 'Двустороннее (11ДД)', onClick: function () { state.subtype = '11ДД (двустороннее)'; askBarrierHold(); } }
    ]);
  }
  function askBarrierHold() {
    addMsg('bot', 'Удерживающая способность?');
    addOptions([
      { label: 'У1 – У4', onClick: function () { state.param1 = 'Удерживающая способность: У1–У4'; askLength(); } },
      { label: 'У5 – У7', onClick: function () { state.param1 = 'Удерживающая способность: У5–У7'; askLength(); } },
      { label: 'У8 – У10', onClick: function () { state.param1 = 'Удерживающая способность: У8–У10'; askLength(); } },
      { label: 'По проекту', onClick: function () { state.param1 = 'По проектным данным'; askLength(); } }
    ]);
  }

  function startBridgeFlow() {
    state = { product: 'Мостовые ограждения (МО)' };
    addMsg('bot', 'Выберите тип мостового ограждения:');
    addOptions([
      { label: 'Одностороннее (11МО)', onClick: function () { state.subtype = '11МО (одностороннее)'; askBridgeMount(); } },
      { label: 'Двустороннее (11МД)', onClick: function () { state.subtype = '11МД (двустороннее)'; askBridgeMount(); } }
    ]);
  }
  function askBridgeMount() {
    addMsg('bot', 'Способ крепления на мостовом сооружении?');
    addOptions([
      { label: 'На закладные детали', onClick: function () { state.param1 = 'Крепление: На закладные'; askLength(); } },
      { label: 'На цоколь / анкеры', onClick: function () { state.param1 = 'Крепление: На цоколь'; askLength(); } },
      { label: 'По проекту', onClick: function () { state.param1 = 'Крепление: По проекту'; askLength(); } }
    ]);
  }

  function startPedestrianFlow() {
    state = { product: 'Пешеходные ограждения' };
    addMsg('bot', 'Какой тип пешеходных ограждений рассматриваете?');
    addOptions([
      { label: 'Перильные (ПО)', onClick: function () { state.subtype = 'Перильные ПО'; askCoating(); } },
      { label: 'Ограничивающие (сварные/секционные)', onClick: function () { state.subtype = 'Ограничивающие'; askCoating(); } },
      { label: 'По чертежу заказчика', onClick: function () { state.subtype = 'По чертежу'; askCoating(); } }
    ]);
  }
  function askCoating() {
    addMsg('bot', 'Защитное покрытие?');
    addOptions([
      { label: 'Горячее цинкование', onClick: function () { state.param1 = 'Покрытие: Горячий цинк'; askLength(); } },
      { label: 'Цинк + порошок RAL', onClick: function () { state.param1 = 'Покрытие: Цинк + RAL'; askLength(); } }
    ]);
  }

  function startTrafficFlow() {
    state = { product: 'Опоры светофоров и дорожных знаков' };
    addMsg('bot', 'Какие конструкции требуются?');
    addOptions([
      { label: 'Опоры светофоров (СОД)', onClick: function () { state.subtype = 'Опоры светофоров СОД'; askQty('шт.'); } },
      { label: 'Рамные Г- / П-образные', onClick: function () { state.subtype = 'Рамные опоры Г-/П-образные'; askQty('шт.'); } },
      { label: 'Стойки дорожных знаков', onClick: function () { state.subtype = 'Стойки дорожных знаков'; askQty('шт.'); } }
    ]);
  }

  function startNoiseFlow() {
    state = { product: 'Шумозащитные экраны' };
    addMsg('bot', 'Какой тип панелей нужен?');
    addOptions([
      { label: 'Шумопоглощающие', onClick: function () { state.subtype = 'Шумопоглощающие панели'; askNoiseHeight(); } },
      { label: 'Светопрозрачные', onClick: function () { state.subtype = 'Светопрозрачные панели'; askNoiseHeight(); } },
      { label: 'Комбинированные', onClick: function () { state.subtype = 'Комбинированные'; askNoiseHeight(); } }
    ]);
  }
  function askNoiseHeight() {
    addMsg('bot', 'Высота шумозащитного экрана?');
    addOptions([
      { label: '2 – 3 м', onClick: function () { state.param1 = 'Высота экрана: 2–3 м'; askLength(); } },
      { label: '4 – 6 м', onClick: function () { state.param1 = 'Высота экрана: 4–6 м'; askLength(); } },
      { label: 'По проекту', onClick: function () { state.param1 = 'Высота: По проекту'; askLength(); } }
    ]);
  }

  function askQty(unit) {
    addMsg('bot', 'Примерный объём заказа?');
    addOptions([
      { label: 'до 10 ' + unit, onClick: function () { state.qty = 'до 10 ' + unit; showLeadForm('Расчёт стоимости и сроков'); } },
      { label: '10 – 50 ' + unit, onClick: function () { state.qty = '10–50 ' + unit; showLeadForm('Расчёт стоимости и сроков'); } },
      { label: 'более 50 ' + unit, onClick: function () { state.qty = 'более 50 ' + unit; showLeadForm('Расчёт стоимости и сроков'); } }
    ]);
  }

  function askLength() {
    addMsg('bot', 'Примерная протяжённость участка?');
    addOptions([
      { label: 'до 100 п.м.', onClick: function () { state.qty = 'до 100 п.м.'; showLeadForm('Расчёт стоимости и сроков'); } },
      { label: '100 – 500 п.м.', onClick: function () { state.qty = '100–500 п.м.'; showLeadForm('Расчёт стоимости и сроков'); } },
      { label: 'более 500 п.м.', onClick: function () { state.qty = 'более 500 п.м.'; showLeadForm('Расчёт стоимости и сроков'); } }
    ]);
  }

  function showFaqMenu() {
    addMsg('bot', 'Что именно интересует?');
    addOptions([
      { label: 'Сроки и 3 склада', onClick: function () { addMsg('bot', 'Три пополняемых склада в г. Златоуст обеспечивают быструю отгрузку и заводские цены без посредников.'); showFaqAfter(); } },
      { label: 'ГОСТ, СТО и гарантия', onClick: function () { addMsg('bot', 'Продукция соответствует СТО, ГОСТ, СНиП и ТР ТС 014/2011. Горячее цинкование по ГОСТ 9.307, гарантия до 5 лет.'); showFaqAfter(); } },
      { label: 'Доставка по РФ', onClick: function () { addMsg('bot', 'Отгружаем автотранспортом и ж/д по всей России напрямую с завода в Челябинской области.'); showFaqAfter(); } },
      { label: 'Контакты завода', onClick: function () { addMsg('bot', 'г. Златоуст, пр. Мира, 28А\nТел.: ' + cfg.brandPhone + ' (бесплатно по РФ)\nEmail: ' + cfg.brandEmail); showFaqAfter(); } }
    ]);
  }

  function showFaqAfter() {
    addOptions([
      { label: 'Запросить расчёт / КП', accent: true, onClick: function () { showLeadForm('Запрос коммерческого предложения'); } },
      { label: 'Другой вопрос', onClick: showFaqMenu },
      { label: 'На главный экран', onClick: resetToHome }
    ]);
  }

  var HOME_PROMPTS = [
    { title: 'Опоры освещения', sub: 'ОГН / ОГС, 3–16 м', accent: true, fn: startPolesFlow },
    { title: 'Барьерные ограждения', sub: 'Дорожные 11ДО / 11ДД', fn: startBarrierFlow },
    { title: 'Мостовые ограждения', sub: 'Конструкции 11МО / 11МД', fn: startBridgeFlow },
    { title: 'Пешеходные ограждения', sub: 'Перильные и секционные', fn: startPedestrianFlow },
    { title: 'Светофоры и знаки', sub: 'Опоры СОД, рамные Г/П', fn: startTrafficFlow },
    { title: 'Шумозащитные экраны', sub: 'Панели под ключ', fn: startNoiseFlow },
    { title: 'ГОСТ, сроки и доставка', sub: '3 склада, гарантия 5 лет', fn: showFaqMenu },
    { title: 'Заказать звонок / КП', sub: 'Расчёт от инженера', accent: true, fn: function () { state = {}; showLeadForm('Заказать обратный звонок'); } }
  ];

  HOME_PROMPTS.forEach(function (item) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'zzb-prompt-card' + (item.accent ? ' accent' : '');
    b.innerHTML = '<span class="zzb-prompt-t">' + item.title + '</span><span class="zzb-prompt-s">' + item.sub + '</span>';
    b.addEventListener('click', function () {
      addMsg('user', item.title);
      item.fn();
    });
    promptsEl.appendChild(b);
  });

  function handleUserText(raw) {
    var q = raw.toLowerCase();
    if (/барьер|11до|11дд/.test(q)) { startBarrierFlow(); return; }
    if (/мостов|11мо|11мд/.test(q)) { startBridgeFlow(); return; }
    if (/пешеход|перил/.test(q)) { startPedestrianFlow(); return; }
    if (/светофор|знак|сод|рамн/.test(q)) { startTrafficFlow(); return; }
    if (/шумозащит|экран|панел/.test(q)) { startNoiseFlow(); return; }
    if (/огн|огс|опор|кронштейн|фланц|прямосто/.test(q)) { startPolesFlow(); return; }
    if (/цен|стоим|скольк|прайс|кп|расч[её]т|заказ|купить/.test(q)) {
      addMsg('bot', 'Подготовим точный расчёт под ваш проект. Выберите продукцию или оставьте контакт:');
      addOptions([
        { label: 'Опоры освещения', accent: true, onClick: startPolesFlow },
        { label: 'Барьерные / мостовые', onClick: startBarrierFlow },
        { label: 'Оставить контакт для КП', onClick: function () { showLeadForm('Запрос цены и КП'); } }
      ]);
      return;
    }
    if (/гост|сто|сертиф|гарант|цинк|тр тс/.test(q)) {
      addMsg('bot', 'Продукция сертифицирована по СТО, ГОСТ и ТР ТС 014/2011. Покрытие — горячее цинкование по ГОСТ 9.307, гарантия до 5 лет.');
      showFaqAfter();
      return;
    }
    if (/срок|склад|достав|отгруз|наличи/.test(q)) {
      addMsg('bot', 'У нас 3 пополняемых склада в г. Златоуст. Доставляем автотранспортом и ж/д по всей России.');
      showFaqAfter();
      return;
    }
    if (/тел|почт|email|адрес|контакт|златоуст/.test(q)) {
      addMsg('bot', 'ООО «ПКФ ИРИСТОН» — г. Златоуст, пр. Мира, 28А.\nТел.: ' + cfg.brandPhone + '\nEmail: ' + cfg.brandEmail);
      showFaqAfter();
      return;
    }
    addMsg('bot', 'Передам ваш запрос профильному инженеру. Выберите направление или оставьте контакт:');
    addOptions([
      { label: 'Опоры освещения', accent: true, onClick: startPolesFlow },
      { label: 'Оставить контакт', onClick: function () { showLeadForm('Задать вопрос специалисту'); } },
      { label: 'На главный экран', onClick: resetToHome }
    ]);
  }

  function openChat() {
    win.classList.add('open');
    launcher.style.display = 'none';
  }

  function closeChat() {
    win.classList.remove('open');
    launcher.style.display = 'inline-flex';
  }

  launcher.addEventListener('click', openChat);
  closeBtn.addEventListener('click', closeChat);
  resetBtn.addEventListener('click', resetToHome);
  formEl.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = textEl.value.trim();
    if (!v) return;
    textEl.value = '';
    clearOpts();
    addMsg('user', v);
    handleUserText(v);
  });
})();
