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
    '.zzb-launcher{position:fixed;right:24px;bottom:86px;z-index:940;display:inline-flex;align-items:center;gap:10px;padding:12px 18px;border:0;border-radius:999px;background:linear-gradient(135deg,#104781 0%,#0B3563 100%);color:#fff;cursor:pointer;box-shadow:0 12px 28px rgba(11,53,99,.34),0 0 0 1px rgba(255,255,255,.14);transition:transform .2s ease,box-shadow .2s ease,background .2s ease}',
    '.zzb-launcher:hover{transform:translateY(-2px);box-shadow:0 16px 34px rgba(11,53,99,.42)}',
    '.zzb-launcher:focus-visible{outline:2px solid #FF612E;outline-offset:3px}',
    '.zzb-launcher-dot{width:10px;height:10px;border-radius:50%;background:#FF612E;box-shadow:0 0 0 4px rgba(255,97,46,.28);flex:none}',
    '.zzb-launcher-lbl{font-family:var(--font-display,"Futuris",sans-serif);font-size:14px;font-weight:700;letter-spacing:.01em;white-space:nowrap}',
    '.zzb-window{position:fixed;right:24px;bottom:86px;z-index:950;width:376px;max-width:calc(100vw - 24px);height:540px;max-height:calc(100vh - 110px);background:#fff;border:1px solid #D3E0EE;border-radius:14px;box-shadow:0 24px 56px rgba(7,25,50,.28);display:none;flex-direction:column;overflow:hidden}',
    '.zzb-window.open{display:flex}',
    '.zzb-head{background:linear-gradient(135deg,#0B3563 0%,#104781 100%);color:#fff;padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;border-bottom:2px solid #FF612E;flex:none}',
    '.zzb-head-info{display:flex;align-items:center;gap:10px;min-width:0}',
    '.zzb-avatar{width:34px;height:34px;border-radius:9px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);display:grid;place-items:center;flex:none;color:#fff}',
    '.zzb-head-title{font-family:var(--font-display,"Futuris",sans-serif);font-size:15px;font-weight:700;line-height:1.2;color:#fff}',
    '.zzb-head-sub{font-size:12px;color:rgba(255,255,255,.82);margin-top:2px;display:flex;align-items:center;gap:6px}',
    '.zzb-head-sub::before{content:"";width:7px;height:7px;border-radius:50%;background:#34D399;display:inline-block}',
    '.zzb-head-actions{display:flex;align-items:center;gap:4px}',
    '.zzb-icon-btn{width:32px;height:32px;border:0;border-radius:8px;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;display:grid;place-items:center;transition:background .15s ease}',
    '.zzb-icon-btn:hover{background:rgba(255,255,255,.22)}',
    '.zzb-icon-btn:focus-visible{outline:2px solid #FF612E;outline-offset:1px}',
    '.zzb-msgs{flex:1;overflow-y:auto;padding:14px;background:#F4F8FD;display:flex;flex-direction:column;gap:10px}',
    '.zzb-msg{max-width:88%;padding:10px 13px;border-radius:12px;font-size:13.5px;line-height:1.45;word-wrap:break-word;white-space:pre-line}',
    '.zzb-msg.bot{align-self:flex-start;background:#fff;color:#12263F;border:1px solid #DCE6F2;border-bottom-left-radius:4px;box-shadow:0 2px 6px rgba(16,71,129,.05)}',
    '.zzb-msg.user{align-self:flex-end;background:#104781;color:#fff;border-bottom-right-radius:4px}',
    '.zzb-opts{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}',
    '.zzb-opt-btn{padding:8px 12px;border-radius:8px;border:1px solid #C5D6EA;background:#fff;color:#0B3563;font-family:var(--font-display,"Futuris",sans-serif);font-size:12.5px;font-weight:700;cursor:pointer;transition:all .15s ease;text-align:left}',
    '.zzb-opt-btn:hover{background:#EAF2FB;border-color:#104781}',
    '.zzb-opt-btn:focus-visible{outline:2px solid #FF612E;outline-offset:1px}',
    '.zzb-opt-btn.accent{background:#FF612E;border-color:#FF612E;color:#fff}',
    '.zzb-opt-btn.accent:hover{background:#E85220;border-color:#E85220}',
    '.zzb-form-card{background:#fff;border:1px solid #D3E0EE;border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;width:100%}',
    '.zzb-form-title{font-family:var(--font-display,"Futuris",sans-serif);font-size:13px;font-weight:700;color:#0B3563}',
    '.zzb-summary{font-size:12px;color:#4B637E;background:#F4F8FD;padding:8px 10px;border-radius:6px;border-left:3px solid #FF612E;line-height:1.4}',
    '.zzb-field{width:100%;padding:9px 10px;border:1px solid #CBD8E6;border-radius:7px;font-size:13px;color:#12263F;background:#fff}',
    '.zzb-field:focus{outline:none;border-color:#104781;box-shadow:0 0 0 2px rgba(16,71,129,.14)}',
    '.zzb-submit{width:100%;padding:10px 12px;border:0;border-radius:8px;background:#FF612E;color:#fff;font-family:var(--font-display,"Futuris",sans-serif);font-size:13.5px;font-weight:700;cursor:pointer;transition:background .15s ease}',
    '.zzb-submit:hover{background:#E85220}',
    '.zzb-submit:disabled{opacity:.65;cursor:not-allowed}',
    '.zzb-form-err{font-size:12px;color:#B91C1C;font-weight:700}',
    '.zzb-form-ok{font-size:12.5px;color:#0F766E;font-weight:700;line-height:1.4}',
    '.zzb-foot{padding:10px 12px;background:#fff;border-top:1px solid #DCE6F2;display:flex;gap:8px;align-items:center;flex:none}',
    '.zzb-input{flex:1;min-width:0;padding:9px 12px;border:1px solid #CBD8E6;border-radius:8px;font-size:13px;color:#12263F}',
    '.zzb-input:focus{outline:none;border-color:#104781}',
    '.zzb-send{width:38px;height:38px;border:0;border-radius:8px;background:#104781;color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;transition:background .15s ease}',
    '.zzb-send:hover{background:#0B3563}',
    '.zzb-send:focus-visible{outline:2px solid #FF612E;outline-offset:1px}',
    '@media (max-width:767px){.zzb-launcher{right:14px;bottom:72px;padding:11px 15px}.zzb-launcher-lbl{font-size:13px}}',
    '@media (max-width:639px){.zzb-window{left:12px;right:12px;bottom:12px;width:auto;height:auto;max-height:82vh}}'
  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.textContent = CSS;
  document.head.appendChild(styleEl);

  var root = document.createElement('div');
  root.className = 'zzb-root';
  root.innerHTML = [
    '<button type="button" class="zzb-launcher" id="zzbLauncher" aria-label="Открыть онлайн-помощник ИРИСТОН">',
    '  <span class="zzb-launcher-dot" aria-hidden="true"></span>',
    '  <span class="zzb-launcher-lbl">Подобрать опору · Чат</span>',
    '</button>',
    '<section class="zzb-window" id="zzbWindow" role="dialog" aria-label="Онлайн-помощник ПКФ ИРИСТОН">',
    '  <header class="zzb-head">',
    '    <div class="zzb-head-info">',
    '      <div class="zzb-avatar" aria-hidden="true">',
    '        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    '      </div>',
    '      <div>',
    '        <div class="zzb-head-title">Помощник ИРИСТОН</div>',
    '        <div class="zzb-head-sub">Завод в Златоусте · Онлайн</div>',
    '      </div>',
    '    </div>',
    '    <div class="zzb-head-actions">',
    '      <button type="button" class="zzb-icon-btn" id="zzbResetBtn" title="Начать заново" aria-label="Начать заново">',
    '        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
    '      </button>',
    '      <button type="button" class="zzb-icon-btn" id="zzbCloseBtn" title="Свернуть" aria-label="Закрыть чат">',
    '        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    '      </button>',
    '    </div>',
    '  </header>',
    '  <div class="zzb-msgs" id="zzbMsgs"></div>',
    '  <form class="zzb-foot" id="zzbForm">',
    '    <input type="text" class="zzb-input" id="zzbText" placeholder="Напишите вопрос (ГОСТ, сроки, цены)..." autocomplete="off" />',
    '    <button type="submit" class="zzb-send" aria-label="Отправить сообщение">',
    '      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    '    </button>',
    '  </form>',
    '</section>'
  ].join('\n');
  document.body.appendChild(root);

  var launcher = document.getElementById('zzbLauncher');
  var win = document.getElementById('zzbWindow');
  var msgsEl = document.getElementById('zzbMsgs');
  var formEl = document.getElementById('zzbForm');
  var textEl = document.getElementById('zzbText');
  var closeBtn = document.getElementById('zzbCloseBtn');
  var resetBtn = document.getElementById('zzbResetBtn');

  var state = {};
  var initialized = false;

  function scrollBottom() {
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  function clearOpts() {
    var old = msgsEl.querySelectorAll('.zzb-opts');
    for (var i = 0; i < old.length; i++) old[i].remove();
  }

  function addMsg(role, text) {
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
    if (state.poleType) parts.push('Серия: ' + state.poleType);
    if (state.mount) parts.push('Установка: ' + state.mount);
    if (state.height) parts.push('Высота: ' + state.height);
    if (state.bracket) parts.push('Кронштейн: ' + state.bracket);
    if (state.qty) parts.push('Количество: ' + state.qty);
    return parts.length ? parts.join(' | ') : 'Быстрая заявка / консультация специалиста';
  }

  function showLeadForm(titleText) {
    clearOpts();
    var summary = buildSummaryText();
    var card = document.createElement('div');
    card.className = 'zzb-form-card';
    card.innerHTML = [
      '<div class="zzb-form-title">' + (titleText || 'Оставьте контакты для расчёта') + '</div>',
      '<div class="zzb-summary">' + summary + '</div>',
      '<input type="text" class="zzb-field" data-f="name" placeholder="Ваше имя" />',
      '<input type="text" class="zzb-field" data-f="contact" placeholder="Телефон или email *" required />',
      '<input type="text" class="zzb-field" data-f="note" placeholder="Комментарий или город доставки (необязательно)" />',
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
        _subject: 'Заявка из чат-бота ZZIR: ' + (state.poleType || state.product || 'Консультация'),
        _template: 'table',
        _captcha: 'false',
        Имя: nameIn.value.trim() || 'Не указано',
        Контакт: contact,
        Подбор: summary,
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
          card.innerHTML = '<div class="zzb-form-ok">Заявка отправлена! Инженер свяжется с вами в ближайшее время.</div>';
          addOptions([{ label: 'В главное меню', onClick: showMainMenu }]);
        })
        .catch(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Отправить заявку';
          errEl.textContent = 'Не удалось отправить автоматически. Позвоните нам: ' + cfg.brandPhone + ' или напишите на ' + cfg.brandEmail;
          errEl.style.display = 'block';
        });
    });
  }

  function showMainMenu() {
    state = {};
    addMsg('bot', 'Чем помочь? Выберите раздел или напишите вопрос ниже:');
    addOptions([
      { label: 'Подобрать опоры освещения', accent: true, onClick: startPolesFlow },
      { label: 'Другая продукция завода', onClick: showOtherProducts },
      { label: 'Сроки, ГОСТ и доставка', onClick: showFaqMenu },
      { label: 'Заказать звонок / КП', onClick: function () { showLeadForm('Заказать обратный звонок'); } }
    ]);
  }

  function startPolesFlow() {
    state.product = 'Опоры стационарного электрического освещения';
    addMsg('bot', 'Какой тип опор рассматриваете?');
    addOptions([
      { label: 'Несиловые (ОГН)', onClick: function () { state.poleType = 'Несиловые ОГН'; askMount(); } },
      { label: 'Силовые (ОГС)', onClick: function () { state.poleType = 'Силовые ОГС'; askMount(); } },
      { label: 'Нужна помощь с выбором', onClick: function () { state.poleType = 'Требуется подбор (ОГН / ОГС)'; askMount(); } }
    ]);
  }

  function askMount() {
    addMsg('bot', 'Какой способ установки требуется?');
    addOptions([
      { label: 'Фланцевые (на фундамент)', onClick: function () { state.mount = 'Фланцевая (Ф)'; askHeight(); } },
      { label: 'Прямостоечные (в грунт)', onClick: function () { state.mount = 'Прямостоечная (П)'; askHeight(); } },
      { label: 'Подскажет инженер', onClick: function () { state.mount = 'По рекомендации инженера'; askHeight(); } }
    ]);
  }

  function askHeight() {
    addMsg('bot', 'Какая ориентировочная высота опоры?');
    addOptions([
      { label: '3 – 6 м', onClick: function () { state.height = '3–6 м'; askBracket(); } },
      { label: '7 – 10 м', onClick: function () { state.height = '7–10 м'; askBracket(); } },
      { label: '11 – 16 м', onClick: function () { state.height = '11–16 м'; askBracket(); } }
    ]);
  }

  function askBracket() {
    addMsg('bot', 'Какой кронштейн нужен под светильники?');
    addOptions([
      { label: 'Г-образный', onClick: function () { state.bracket = 'Г-образный'; askQty(); } },
      { label: 'Т-образный', onClick: function () { state.bracket = 'Т-образный'; askQty(); } },
      { label: 'Декоративный', onClick: function () { state.bracket = 'Декоративный'; askQty(); } },
      { label: 'Без кронштейна', onClick: function () { state.bracket = 'Без кронштейна'; askQty(); } }
    ]);
  }

  function askQty() {
    addMsg('bot', 'Примерное количество опор в заказе?');
    addOptions([
      { label: 'до 10 шт.', onClick: function () { state.qty = 'до 10 шт.'; showLeadForm('Расчёт стоимости и сроков'); } },
      { label: '10 – 50 шт.', onClick: function () { state.qty = '10–50 шт.'; showLeadForm('Расчёт стоимости и сроков'); } },
      { label: 'более 50 шт.', onClick: function () { state.qty = 'более 50 шт.'; showLeadForm('Расчёт стоимости и сроков'); } }
    ]);
  }

  function showOtherProducts() {
    addMsg('bot', 'ООО «ПКФ ИРИСТОН» также производит:');
    addOptions([
      { label: 'Барьерные ограждения', onClick: function () { state.product = 'Барьерные ограждения'; addMsg('bot', 'Дорожные барьерные ограждения по ГОСТ. Подготовить КП?'); showLeadForm('Запрос КП: барьерные ограждения'); } },
      { label: 'Пешеходные ограждения', onClick: function () { state.product = 'Пешеходные ограждения'; addMsg('bot', 'Пешеходные перильные ограждения для городов и трасс. Оставить заявку?'); showLeadForm('Запрос КП: пешеходные ограждения'); } },
      { label: 'Опоры светофоров и знаков', onClick: function () { state.product = 'Опоры светофоров и дорожных знаков'; addMsg('bot', 'Гранёные и трубчатые опоры для светофоров и дорожных знаков.'); showLeadForm('Запрос КП: опоры светофоров и знаков'); } },
      { label: 'Мостовые ограждения (МО)', onClick: function () { state.product = 'Мостовые ограждения (МО)'; addMsg('bot', 'Мостовые ограждения под проектные нагрузки.'); showLeadForm('Запрос КП: мостовые ограждения'); } }
    ]);
  }

  function showFaqMenu() {
    addMsg('bot', 'Выберите интересующий вопрос:');
    addOptions([
      { label: 'Сроки и 3 склада', onClick: function () { addMsg('bot', 'Наличие трёх пополняемых складов в г. Златоуст позволяет отгружать типовые позиции в кратчайшие сроки и держать заводские цены без посредников.'); showFaqAfter(); } },
      { label: 'ГОСТ, СТО и гарантия', onClick: function () { addMsg('bot', 'Все опоры соответствуют СТО 94787331-009-2021, ГОСТ 32947-2014, ТР ТС 014/2011. Горячее цинкование по ГОСТ 9.307, гарантия до 5 лет.'); showFaqAfter(); } },
      { label: 'Доставка по РФ', onClick: function () { addMsg('bot', 'Организуем доставку автотранспортом и ж/д по всей России напрямую с завода в Челябинской области.'); showFaqAfter(); } },
      { label: 'Контакты завода', onClick: function () { addMsg('bot', 'г. Златоуст, пр. Мира, 28А\nТел.: ' + cfg.brandPhone + ' (бесплатно по РФ)\nEmail: ' + cfg.brandEmail); showFaqAfter(); } }
    ]);
  }

  function showFaqAfter() {
    addOptions([
      { label: 'Запросить расчёт / КП', accent: true, onClick: function () { showLeadForm('Запрос коммерческого предложения'); } },
      { label: 'Другие вопросы', onClick: showFaqMenu },
      { label: 'В главное меню', onClick: showMainMenu }
    ]);
  }

  function handleUserText(raw) {
    var q = raw.toLowerCase();
    if (/цен|стоим|скольк|прайс|кп|расч[её]т|заказ|купить/.test(q)) {
      addMsg('bot', 'Стоимость зависит от высоты опоры, толщины стенки и типа кронштейна. Давайте соберём параметры за 30 секунд или оставьте контакт для КП.');
      addOptions([
        { label: 'Подобрать опору', accent: true, onClick: startPolesFlow },
        { label: 'Сразу оставить контакт', onClick: function () { showLeadForm('Запрос цены и КП'); } }
      ]);
      return;
    }
    if (/гост|сто|сертиф|гарант|цинк|тр тс/.test(q)) {
      addMsg('bot', 'Продукция сертифицирована по СТО 94787331-009-2021, ГОСТ 32947-2014 и ТР ТС 014/2011. Покрытие — горячее цинкование (ГОСТ 9.307), гарантия до 5 лет.');
      showFaqAfter();
      return;
    }
    if (/срок|склад|достав|отгруз|наличи/.test(q)) {
      addMsg('bot', 'У нас 3 пополняемых склада в г. Златоуст (Челябинская обл.). Доставляем по всей России автотранспортом и ж/д.');
      showFaqAfter();
      return;
    }
    if (/огн|огс|опор|кронштейн|фланц|прямосто/.test(q)) {
      addMsg('bot', 'Производим несиловые (ОГН-Ф / ОГН-П, 3–16 м) и силовые (ОГС-Ф / ОГС-П, 8–14 м) опоры, а также Г-образные, Т-образные и декоративные кронштейны.');
      addOptions([
        { label: 'Подобрать опору', accent: true, onClick: startPolesFlow },
        { label: 'Заказать звонок', onClick: function () { showLeadForm('Консультация по опорам'); } }
      ]);
      return;
    }
    if (/тел|почт|email|адрес|контакт|златоуст/.test(q)) {
      addMsg('bot', 'ООО «ПКФ ИРИСТОН» — г. Златоуст, пр. Мира, 28А.\nТелефон: ' + cfg.brandPhone + '\nEmail: ' + cfg.brandEmail);
      showFaqAfter();
      return;
    }
    addMsg('bot', 'Передам ваш вопрос инженеру, чтобы вы получили точный ответ. Выберите действие или оставьте контакт:');
    addOptions([
      { label: 'Подобрать опоры освещения', accent: true, onClick: startPolesFlow },
      { label: 'Заказать звонок', onClick: function () { showLeadForm('Задать вопрос специалисту'); } },
      { label: 'В главное меню', onClick: showMainMenu }
    ]);
  }

  function openChat() {
    win.classList.add('open');
    launcher.style.display = 'none';
    if (!initialized) {
      initialized = true;
      addMsg('bot', 'Здравствуйте! Я онлайн-помощник завода «ПКФ ИРИСТОН».');
      showMainMenu();
    }
  }

  function closeChat() {
    win.classList.remove('open');
    launcher.style.display = 'inline-flex';
  }

  launcher.addEventListener('click', openChat);
  closeBtn.addEventListener('click', closeChat);
  resetBtn.addEventListener('click', function () {
    msgsEl.innerHTML = '';
    addMsg('bot', 'Диалог сброшен. Начнём заново!');
    showMainMenu();
  });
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
