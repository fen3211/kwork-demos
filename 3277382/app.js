(() => {
  'use strict';

  /* ========================================================================
     1. Default Funnel Data & Configuration
     ======================================================================== */

  const MEDIA_PRESETS = {
    guide: {
      badge: 'PDF · 2.4 МБ',
      title: 'Чек-лист запуска курса за 7 дней',
      defaultCaption: 'mini-guide-checklist.pdf'
    },
    case: {
      badge: 'КЕЙС',
      title: 'Как ученица вышла на 180 000 ₽ за 5 недель',
      defaultCaption: 'Разбор результата и скриншот оплаты'
    },
    program: {
      badge: 'ПРОГРАММА',
      title: '6 модулей + проверка домашних заданий',
      defaultCaption: 'Карта обучения и тарифный план'
    },
    offer: {
      badge: 'ОФФЕР',
      title: 'Спецдоступ на поток со скидкой',
      defaultCaption: 'Условия участия и бонусные уроки'
    },
    access: {
      badge: 'ДОСТУП ОТКРЫТ',
      title: 'Личный кабинет и закрытый чат потока',
      defaultCaption: 'Ссылка на платформу и вводный урок'
    },
    reminder: {
      badge: 'ДЕДЛАЙН',
      title: 'Бронь места по спеццене истекает',
      defaultCaption: 'Последнее напоминание перед закрытием'
    }
  };

  const EDGES = [
    { id: 'e-trig-sub', from: 'trigger', to: 'subcheck', kind: 'main', label: '' },
    { id: 'e-sub-guide', from: 'subcheck', to: 'guide', kind: 'main', label: 'Подписан' },
    { id: 'e-guide-w1', from: 'guide', to: 'warmup1', kind: 'main', label: 'Старт прогрева' },
    { id: 'e-w1-w2', from: 'warmup1', to: 'warmup2', kind: 'main', label: '' },
    { id: 'e-w2-w3', from: 'warmup2', to: 'warmup3', kind: 'main', label: '' },
    { id: 'e-w3-rem', from: 'warmup3', to: 'reminder', kind: 'warn', label: 'Не оплатил' },
    { id: 'e-w3-pay', from: 'warmup3', to: 'payment', kind: 'success', label: 'Оплатил' },
    { id: 'e-rem-pay', from: 'reminder', to: 'payment', kind: 'success', label: 'Оплата' },
    { id: 'e-pay-stop', from: 'payment', to: 'stop', kind: 'success', label: 'Стоп' }
  ];

  const BUDGET_TIERS = {
    1000: { bothelp: 1290, label: 'до 1 000 подписчиков' },
    2500: { bothelp: 2290, label: 'до 2 500 подписчиков' },
    5000: { bothelp: 3490, label: 'до 5 000 подписчиков' },
    10000: { bothelp: 5690, label: 'до 10 000 подписчиков' }
  };

  const GATEWAYS = {
    yookassa: { name: 'ЮKassa', fee: 3.5, desc: 'СБП, банковские карты РФ, чеки 54-ФЗ, webhook в BotHelp' },
    prodamus: { name: 'Prodamus', fee: 3.5, desc: 'Карты РФ и зарубежные, встроенная рассрочка и автокасса' },
    cloudpayments: { name: 'CloudPayments', fee: 3.2, desc: 'Рекуррентные платежи, виджет оплаты, webhook-события' }
  };

  function createDefaultState() {
    return {
      keyword: 'КУРС',
      channel: '@academy_design_pro',
      coursePrice: 24900,
      selectedNodeId: 'trigger',
      budgetTier: 1000,
      budgetGateway: 'yookassa',
      nodes: [
        {
          id: 'trigger',
          kind: 'trigger',
          kindLabel: 'Триггер',
          title: 'Кодовое слово',
          delayEditable: false,
          delayValue: 0,
          delayUnit: 'min',
          hasPrice: false,
          mediaEnabled: false,
          mediaPreset: 'guide',
          mediaCaption: '',
          buttonLabel: 'Открыть Telegram-бот',
          message: 'Вижу ваш комментарий «{keyword}»! Переходим к выдаче бесплатного мини-гайда в Telegram-боте.'
        },
        {
          id: 'subcheck',
          kind: 'condition',
          kindLabel: 'Условие',
          title: 'Проверка подписки',
          delayEditable: false,
          delayValue: 0,
          delayUnit: 'min',
          hasPrice: false,
          mediaEnabled: false,
          mediaPreset: 'guide',
          mediaCaption: '',
          buttonLabel: 'Проверить подписку',
          message: 'Чтобы забрать бесплатный мини-гайд, подпишитесь на наш канал {channel} и нажмите кнопку ниже.'
        },
        {
          id: 'guide',
          kind: 'lead',
          kindLabel: 'Лид-магнит',
          title: 'Мини-гайд',
          delayEditable: false,
          delayValue: 0,
          delayUnit: 'min',
          hasPrice: false,
          mediaEnabled: true,
          mediaPreset: 'guide',
          mediaCaption: 'mini-guide-checklist.pdf · 2.4 МБ',
          buttonLabel: 'Скачать мини-гайд PDF',
          message: 'Подписка подтверждена! Держите бесплатный мини-гайд — внутри пошаговая схема, с которой можно начать уже сегодня.'
        },
        {
          id: 'warmup1',
          kind: 'warmup',
          kindLabel: 'Прогрев',
          title: 'Прогрев 1 · Кейс',
          delayEditable: true,
          delayValue: 2,
          delayUnit: 'hours',
          hasPrice: false,
          mediaEnabled: true,
          mediaPreset: 'case',
          mediaCaption: 'Кейс выпускницы потока · 5 недель',
          buttonLabel: 'Посмотреть разбор кейса',
          message: 'Успели изучить гайд? Показываю, как наша ученица внедрила те же 3 шага и закрыла первые заказы без выгорания.'
        },
        {
          id: 'warmup2',
          kind: 'warmup',
          kindLabel: 'Прогрев',
          title: 'Прогрев 2 · Программа',
          delayEditable: true,
          delayValue: 24,
          delayUnit: 'hours',
          hasPrice: false,
          mediaEnabled: true,
          mediaPreset: 'program',
          mediaCaption: '6 модулей + обратная связь куратора',
          buttonLabel: 'Изучить программу курса',
          message: 'Собрал полную программу курса и ответы на 5 главных вопросов: сколько времени нужно в день и как устроена проверка работ.'
        },
        {
          id: 'warmup3',
          kind: 'offer',
          kindLabel: 'Оффер',
          title: 'Прогрев 3 · Оффер',
          delayEditable: true,
          delayValue: 48,
          delayUnit: 'hours',
          hasPrice: true,
          mediaEnabled: true,
          mediaPreset: 'offer',
          mediaCaption: 'Спецусловия для читателей мини-гайда',
          buttonLabel: 'Оплатить курс · {price} ₽',
          message: 'Открываем запись на поток. Для всех, кто скачал мини-гайд по слову «{keyword}», действует цена {price} ₽ и мгновенный доступ к вводному модулю.'
        },
        {
          id: 'reminder',
          kind: 'reminder',
          kindLabel: 'Дожим',
          title: 'Дожим (не оплатил)',
          delayEditable: true,
          delayValue: 12,
          delayUnit: 'hours',
          hasPrice: true,
          mediaEnabled: true,
          mediaPreset: 'reminder',
          mediaCaption: 'Последний слот по цене {price} ₽',
          buttonLabel: 'Успеть оплатить · {price} ₽',
          message: 'Напоминаю: через {delay} закроем бронь по цене {price} ₽. Если остались вопросы по формату или рассрочке — напишите сюда, либо завершите оплату ниже.'
        },
        {
          id: 'payment',
          kind: 'payment',
          kindLabel: 'Оплата',
          title: 'Оплата и доступ',
          delayEditable: false,
          delayValue: 0,
          delayUnit: 'min',
          hasPrice: true,
          mediaEnabled: true,
          mediaPreset: 'access',
          mediaCaption: 'Чек на {price} ₽ и приглашение на платформу',
          buttonLabel: 'Перейти в личный кабинет',
          message: 'Оплата {price} ₽ прошла успешно! Доступ к личному кабинету и закрытому чату потока уже открыт по кнопке ниже.'
        },
        {
          id: 'stop',
          kind: 'stop',
          kindLabel: 'Стоп',
          title: 'Стоп прогрева',
          delayEditable: false,
          delayValue: 0,
          delayUnit: 'min',
          hasPrice: false,
          mediaEnabled: false,
          mediaPreset: 'access',
          mediaCaption: '',
          buttonLabel: 'Сценарий завершён',
          message: 'Присвоен тег paid. Ветка дожима и все отложенные напоминания немедленно отменены — клиент не получит ни одного лишнего сообщения.'
        }
      ]
    };
  }

  let state = createDefaultState();

  let sim = {
    subscribed: false,
    stage: 'idle', // idle | subcheck_blocked | guide | warmup1 | warmup2 | warmup3 | deferred | reminder | stopped
    paid: false,
    visited: new Set(),
    cancelled: new Set(),
    activeNodeId: null,
    tags: ['stage:idle'],
    messages: [],
    simMinutes: 12 * 60 + 40
  };

  /* ========================================================================
     2. Formatting & Helper Utilities
     ======================================================================== */

  function formatRub(amount) {
    const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
    return safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  }

  function formatDelay(node) {
    if (!node.delayEditable || !node.delayValue) {
      return 'Мгновенно';
    }
    const unitMap = { min: 'мин', hours: 'ч', days: 'дн' };
    return `${node.delayValue} ${unitMap[node.delayUnit] || 'ч'}`;
  }

  function delayToHours(node) {
    if (!node.delayEditable || !node.delayValue) return 0;
    if (node.delayUnit === 'min') return node.delayValue / 60;
    if (node.delayUnit === 'days') return node.delayValue * 24;
    return node.delayValue;
  }

  function delayToMinutes(node) {
    if (!node.delayEditable || !node.delayValue) return 0;
    if (node.delayUnit === 'min') return node.delayValue;
    if (node.delayUnit === 'days') return node.delayValue * 24 * 60;
    return node.delayValue * 60;
  }

  function formatClock(totalMinutes) {
    const mins = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
    const h = String(Math.floor(mins / 60)).padStart(2, '0');
    const m = String(mins % 60).padStart(2, '0');
    return `${h}:${m}`;
  }

  function interpolate(text, node) {
    const delayText = node ? formatDelay(node) : '12 ч';
    return String(text || '')
      .replace(/\{keyword\}/g, state.keyword || 'КУРС')
      .replace(/\{price\}/g, formatRub(state.coursePrice))
      .replace(/\{channel\}/g, state.channel || '@academy_design_pro')
      .replace(/\{delay\}/g, delayText);
  }

  function getNode(id) {
    return state.nodes.find((n) => n.id === id);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ========================================================================
     3. DOM References
     ======================================================================== */

  const els = {
    summaryKeyword: document.getElementById('summary-keyword'),
    summaryPrice: document.getElementById('summary-price'),
    summaryCycle: document.getElementById('summary-cycle'),
    statusLabel: document.getElementById('funnel-status-label'),
    canvasStage: document.getElementById('canvas-stage'),
    canvasEdges: document.getElementById('canvas-edges'),
    canvasNodes: document.getElementById('canvas-nodes'),

    inspectorBadge: document.getElementById('inspector-badge'),
    inspectorTitle: document.getElementById('inspector-title'),
    fieldKeywordWrap: document.getElementById('field-keyword-wrap'),
    fieldChannelWrap: document.getElementById('field-channel-wrap'),
    inputKeyword: document.getElementById('input-keyword'),
    errorKeyword: document.getElementById('error-keyword'),
    inputChannel: document.getElementById('input-channel'),
    inputMessage: document.getElementById('input-message'),
    charCount: document.getElementById('message-char-count'),
    inputPrice: document.getElementById('input-price'),
    inputDelayValue: document.getElementById('input-delay-value'),
    inputDelayUnit: document.getElementById('input-delay-unit'),
    delayCaption: document.getElementById('delay-caption'),
    inputMediaEnabled: document.getElementById('input-media-enabled'),
    mediaEditorRow: document.getElementById('media-editor-row'),
    inputMediaPreset: document.getElementById('input-media-preset'),
    inputMediaCaption: document.getElementById('input-media-caption'),
    inputButtonLabel: document.getElementById('input-button-label'),

    btnResetFunnel: document.getElementById('btn-reset-funnel'),
    btnQuickTest: document.getElementById('btn-quick-test'),
    btnSimReset: document.getElementById('btn-sim-reset'),
    btnSubFalse: document.getElementById('btn-sub-false'),
    btnSubTrue: document.getElementById('btn-sub-true'),

    tgClock: document.getElementById('tg-clock'),
    tgBotStatus: document.getElementById('tg-bot-status'),
    tgPaymentBadge: document.getElementById('tg-payment-badge'),
    tgTags: document.getElementById('tg-tags'),
    tgMessages: document.getElementById('tg-messages'),
    tgActionBar: document.getElementById('tg-action-bar'),
    tgComposer: document.getElementById('tg-composer'),
    tgInput: document.getElementById('tg-input'),

    budgetCoursePrice: document.getElementById('budget-course-price'),
    tierPills: document.getElementById('tier-pills'),
    gatewayPills: document.getElementById('gateway-pills'),
    budgetTbody: document.getElementById('budget-tbody'),
    budgetFixedTotal: document.getElementById('budget-fixed-total'),
    budgetNetSale: document.getElementById('budget-net-sale')
  };

  /* ========================================================================
     4. Inline SVG Icon Helpers (Zero Emoji Policy)
     ======================================================================== */

  function iconSvg(name) {
    const icons = {
      trigger: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
      condition: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M12 3 4 7v5c0 5 3.5 8.5 8 9.5 4.5-1 8-4.5 8-9.5V7l-8-4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
      lead: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 3v5h5" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
      warmup: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
      offer: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/></svg>',
      reminder: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9ZM13.7 21a2 2 0 0 1-3.4 0" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      payment: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><rect x="2.5" y="5" width="19" height="14" rx="2.5" stroke="currentColor" stroke-width="2"/><path d="M2.5 10h19" stroke="currentColor" stroke-width="2"/></svg>',
      stop: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/></svg>',
      checks: '<svg width="13" height="10" viewBox="0 0 16 12" fill="none"><path d="m1 6.5 3 3L10.5 2M6.5 6.5l3 3L15.5 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      clip: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="m21.4 11.1-9.2 9.2a6 6 0 0 1-8.5-8.5l9.2-9.2a4 4 0 0 1 5.7 5.7l-9.2 9.2a2 2 0 0 1-2.8-2.8l8.5-8.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      fastForward: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="m13 17 5-5-5-5M6 17l5-5-5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      send: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M21 3 10 14M21 3l-6.5 18-3.5-7-7-3.5L21 3Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      checkCircle: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="m8.5 12.2 2.4 2.4 4.8-5.1" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
    };
    return icons[name] || '';
  }

  /* ========================================================================
     5. Render Top Summary & Flow Nodes
     ======================================================================== */

  function renderSummary() {
    els.summaryKeyword.textContent = state.keyword || 'КУРС';
    els.summaryPrice.textContent = `${formatRub(state.coursePrice)} ₽`;

    const warmupIds = ['warmup1', 'warmup2', 'warmup3'];
    const totalHours = warmupIds.reduce((sum, id) => {
      const node = getNode(id);
      return sum + (node ? delayToHours(node) : 0);
    }, 0);
    const roundedHours = Number.isInteger(totalHours) ? totalHours : totalHours.toFixed(1);
    els.summaryCycle.textContent = `${roundedHours} ч`;

    if (sim.paid) {
      els.statusLabel.textContent = 'Оплата получена · Дожим остановлен';
    } else if (sim.stage !== 'idle') {
      const activeNode = getNode(sim.activeNodeId);
      els.statusLabel.textContent = activeNode ? `Активный шаг: ${activeNode.title}` : 'Симуляция запущена';
    } else {
      els.statusLabel.textContent = 'Схема готова · 9 узлов';
    }

    els.tgInput.placeholder = `Напишите кодовое слово (${state.keyword || 'КУРС'})...`;
  }

  function renderNodes() {
    const html = state.nodes.map((node) => {
      const isSelected = node.id === state.selectedNodeId;
      const isActiveSim = node.id === sim.activeNodeId;
      const isPassed = sim.visited.has(node.id);
      const isCancelled = sim.cancelled.has(node.id);

      const classes = ['flow-node'];
      if (isSelected) classes.push('is-selected');
      if (isActiveSim) classes.push('is-active-sim');
      if (isPassed) classes.push('is-passed');
      if (isCancelled) classes.push('is-cancelled-sim');
      if (node.id === 'stop') classes.push('is-stopped-node');

      let simBadgeHtml = '<span class="node-sim-state state-idle">Редактировать</span>';
      if (isCancelled) {
        simBadgeHtml = '<span class="node-sim-state state-cancelled">Отменён · Стоп</span>';
      } else if (isActiveSim) {
        simBadgeHtml = '<span class="node-sim-state state-active">В работе</span>';
      } else if (isPassed) {
        simBadgeHtml = '<span class="node-sim-state state-passed">Пройден</span>';
      }

      let metaHtml = '';
      if (node.id === 'trigger') {
        metaHtml = `<span class="node-meta-pill mono">${escapeHtml(state.keyword)}</span>`;
      } else if (node.id === 'subcheck') {
        metaHtml = `<span class="node-meta-pill mono">${escapeHtml(state.channel)}</span>`;
      } else if (node.hasPrice) {
        metaHtml = `<span class="node-meta-pill price-pill tabular">${formatRub(state.coursePrice)} ₽</span>`;
      } else if (node.mediaEnabled) {
        metaHtml = `<span class="node-meta-pill">${iconSvg('clip')}<span>Медиа</span></span>`;
      } else {
        metaHtml = `<span class="node-meta-pill">Автоправило</span>`;
      }

      const preview = interpolate(node.message, node);

      return `
        <button
          type="button"
          class="${classes.join(' ')}"
          data-node-id="${node.id}"
          role="listitem"
          aria-pressed="${isSelected ? 'true' : 'false'}"
        >
          <div class="node-top">
            <span class="node-kind kind-${node.kind}">
              ${iconSvg(node.kind)}
              <span>${escapeHtml(node.kindLabel)}</span>
            </span>
            <span class="node-delay-badge tabular">${escapeHtml(formatDelay(node))}</span>
          </div>
          <div class="node-title">${escapeHtml(node.title)}</div>
          <div class="node-preview">${escapeHtml(preview)}</div>
          <div class="node-foot">
            ${metaHtml}
            ${simBadgeHtml}
          </div>
        </button>
      `;
    }).join('');

    els.canvasNodes.innerHTML = html;

    els.canvasNodes.querySelectorAll('.flow-node').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectNode(btn.dataset.nodeId);
      });
    });

    requestAnimationFrame(drawEdges);
  }

  /* ========================================================================
     6. Dynamic SVG Bezier Connector Engine
     ======================================================================== */

  function drawEdges() {
    const stageRect = els.canvasStage.getBoundingClientRect();
    if (!stageRect.width || !stageRect.height) return;

    const svg = els.canvasEdges;
    svg.setAttribute('viewBox', `0 0 ${stageRect.width} ${stageRect.height}`);
    svg.setAttribute('width', String(stageRect.width));
    svg.setAttribute('height', String(stageRect.height));

    const nodeRects = {};
    els.canvasNodes.querySelectorAll('.flow-node').forEach((el) => {
      const r = el.getBoundingClientRect();
      nodeRects[el.dataset.nodeId] = {
        left: r.left - stageRect.left,
        right: r.right - stageRect.left,
        top: r.top - stageRect.top,
        bottom: r.bottom - stageRect.top,
        cx: r.left - stageRect.left + r.width / 2,
        cy: r.top - stageRect.top + r.height / 2,
        width: r.width,
        height: r.height
      };
    });

    const isSingleCol = window.innerWidth <= 760;

    const defs = `
      <defs>
        <marker id="arrow-main" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#818CF8"/>
        </marker>
        <marker id="arrow-main-active" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#4F46E5"/>
        </marker>
        <marker id="arrow-warn" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#D97706"/>
        </marker>
        <marker id="arrow-success" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#059669"/>
        </marker>
        <marker id="arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#CBD5E1"/>
        </marker>
      </defs>
    `;

    const paths = [];
    const labels = [];

    EDGES.forEach((edge) => {
      const a = nodeRects[edge.from];
      const b = nodeRects[edge.to];
      if (!a || !b) return;

      // In single-column mobile mode, skip non-adjacent cross-branch lines that overlap cards
      if (isSingleCol && edge.id === 'e-w3-pay') {
        return;
      }

      let d = '';
      let lx = 0;
      let ly = 0;

      const sameRow = Math.abs(a.cy - b.cy) < 26;

      if (isSingleCol) {
        const x1 = a.cx;
        const y1 = a.bottom;
        const x2 = b.cx;
        const y2 = b.top - 4;
        const midY = (y1 + y2) / 2;
        d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
        lx = x1 + 48;
        ly = midY;
      } else if (sameRow) {
        const x1 = a.right;
        const y1 = a.cy;
        const x2 = b.left - 4;
        const y2 = b.cy;
        const dx = Math.max(20, (x2 - x1) * 0.5);
        d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
        lx = (x1 + x2) / 2;
        ly = y1 - 12;
      } else {
        // Cross-row routed smooth Bezier through the horizontal row gutter
        const startOffset = edge.id === 'e-w3-rem' ? -14 : (edge.id === 'e-w3-pay' ? 14 : 0);
        const x1 = a.cx + startOffset;
        const y1 = a.bottom;
        const x2 = b.cx;
        const y2 = b.top - 4;
        const gutterY = a.bottom + (b.top - a.bottom) * (edge.id === 'e-w3-rem' ? 0.36 : 0.62);
        const r = 14;
        const dir = x2 < x1 ? -1 : 1;

        if (Math.abs(x2 - x1) < 30) {
          const midY = (y1 + y2) / 2;
          d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
          lx = x1 + 36;
          ly = midY;
        } else {
          d = [
            `M ${x1} ${y1}`,
            `L ${x1} ${gutterY - r}`,
            `Q ${x1} ${gutterY}, ${x1 + dir * r} ${gutterY}`,
            `L ${x2 - dir * r} ${gutterY}`,
            `Q ${x2} ${gutterY}, ${x2} ${gutterY + r}`,
            `L ${x2} ${y2}`
          ].join(' ');
          lx = edge.id === 'e-w3-rem'
            ? (b.cx + Math.min(x1, b.cx + 130)) / 2
            : (x1 + x2) / 2;
          ly = gutterY;
        }
      }

      const traversed = sim.visited.has(edge.from) && sim.visited.has(edge.to) && !(edge.id === 'e-w3-pay' && sim.visited.has('reminder'));
      const cancelled = sim.cancelled.has(edge.to) || sim.cancelled.has(edge.from);
      const isLiveTarget = sim.visited.has(edge.from) && sim.activeNodeId === edge.to;

      const cls = ['edge-path', `edge-${edge.kind}`];
      if (traversed) cls.push('is-traversed');
      if (cancelled) cls.push('is-cancelled');

      let marker = `url(#arrow-${edge.kind})`;
      if (cancelled) {
        marker = 'url(#arrow-muted)';
      } else if (traversed && edge.kind === 'main') {
        marker = 'url(#arrow-main-active)';
      }

      paths.push(`<path class="${cls.join(' ')}" d="${d}" marker-end="${marker}"/>`);

      if (isLiveTarget && !cancelled) {
        paths.push(`<path class="edge-flow edge-${edge.kind}" d="${d}"/>`);
      }

      if (edge.label && !isSingleCol && !sameRow) {
        const textWidth = edge.label.length * 6.2 + 16;
        labels.push(`
          <g class="edge-label">
            <rect class="edge-label-bg" x="${lx - textWidth / 2}" y="${ly - 9}" width="${textWidth}" height="18" rx="9"/>
            <text class="edge-label-text" x="${lx}" y="${ly + 3.5}" text-anchor="middle">${escapeHtml(edge.label)}</text>
          </g>
        `);
      }
    });

    svg.innerHTML = defs + paths.join('') + labels.join('');
  }

  /* ========================================================================
     7. Node Inspector (Live Editing)
     ======================================================================== */

  function selectNode(nodeId) {
    const node = getNode(nodeId);
    if (!node) return;
    state.selectedNodeId = node.id;
    renderNodes();
    populateInspector(node);
  }

  function populateInspector(node) {
    els.inspectorBadge.textContent = node.kindLabel;
    els.inspectorTitle.textContent = node.title;

    els.fieldKeywordWrap.hidden = node.id !== 'trigger';
    els.fieldChannelWrap.hidden = node.id !== 'subcheck';

    els.inputKeyword.value = state.keyword;
    els.errorKeyword.textContent = '';
    els.inputChannel.value = state.channel;
    els.inputMessage.value = node.message;
    els.charCount.textContent = `${node.message.length} символов`;
    els.inputPrice.value = String(state.coursePrice);

    els.inputDelayValue.value = String(node.delayValue);
    els.inputDelayUnit.value = node.delayUnit;
    els.inputDelayValue.disabled = !node.delayEditable;
    els.inputDelayUnit.disabled = !node.delayEditable;
    els.delayCaption.textContent = node.delayEditable
      ? 'Отсчёт от предыдущего сообщения'
      : 'Этот узел срабатывает мгновенно';

    els.inputMediaEnabled.checked = Boolean(node.mediaEnabled);
    els.inputMediaPreset.value = node.mediaPreset || 'guide';
    els.inputMediaCaption.value = node.mediaCaption || '';
    syncMediaRowState();

    els.inputButtonLabel.value = node.buttonLabel || '';
  }

  function syncMediaRowState() {
    const enabled = els.inputMediaEnabled.checked;
    els.inputMediaPreset.disabled = !enabled;
    els.inputMediaCaption.disabled = !enabled;
    els.mediaEditorRow.classList.toggle('is-disabled', !enabled);
  }

  function bindInspectorEvents() {
    els.inputKeyword.addEventListener('input', () => {
      const cleaned = els.inputKeyword.value.trim().toUpperCase();
      if (!cleaned) {
        els.errorKeyword.textContent = 'Укажите кодовое слово (минимум 1 символ)';
        return;
      }
      els.errorKeyword.textContent = '';
      state.keyword = cleaned;
      onFunnelEdited();
    });

    els.inputChannel.addEventListener('input', () => {
      const val = els.inputChannel.value.trim();
      state.channel = val ? (val.startsWith('@') ? val : `@${val}`) : '@academy_design_pro';
      onFunnelEdited();
    });

    els.inputMessage.addEventListener('input', () => {
      const node = getNode(state.selectedNodeId);
      if (!node) return;
      node.message = els.inputMessage.value;
      els.charCount.textContent = `${node.message.length} символов`;
      onFunnelEdited();
    });

    els.inputPrice.addEventListener('input', () => {
      const num = parseInt(els.inputPrice.value, 10);
      if (!Number.isFinite(num) || num < 0) return;
      state.coursePrice = Math.min(500000, num);
      onFunnelEdited();
      renderBudget();
    });

    document.querySelectorAll('[data-price-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.dataset.pricePreset, 10);
        if (!Number.isFinite(val)) return;
        state.coursePrice = val;
        els.inputPrice.value = String(val);
        onFunnelEdited();
        renderBudget();
      });
    });

    els.inputDelayValue.addEventListener('input', () => {
      const node = getNode(state.selectedNodeId);
      if (!node || !node.delayEditable) return;
      const num = parseInt(els.inputDelayValue.value, 10);
      node.delayValue = Number.isFinite(num) && num >= 0 ? Math.min(720, num) : 0;
      onFunnelEdited();
    });

    els.inputDelayUnit.addEventListener('change', () => {
      const node = getNode(state.selectedNodeId);
      if (!node || !node.delayEditable) return;
      node.delayUnit = els.inputDelayUnit.value;
      onFunnelEdited();
    });

    els.inputMediaEnabled.addEventListener('change', () => {
      const node = getNode(state.selectedNodeId);
      if (!node) return;
      node.mediaEnabled = els.inputMediaEnabled.checked;
      if (node.mediaEnabled && !node.mediaCaption) {
        const preset = MEDIA_PRESETS[node.mediaPreset] || MEDIA_PRESETS.guide;
        node.mediaCaption = preset.defaultCaption;
        els.inputMediaCaption.value = node.mediaCaption;
      }
      syncMediaRowState();
      onFunnelEdited();
    });

    els.inputMediaPreset.addEventListener('change', () => {
      const node = getNode(state.selectedNodeId);
      if (!node) return;
      node.mediaPreset = els.inputMediaPreset.value;
      const preset = MEDIA_PRESETS[node.mediaPreset];
      if (preset) {
        node.mediaCaption = preset.defaultCaption;
        els.inputMediaCaption.value = node.mediaCaption;
      }
      onFunnelEdited();
    });

    els.inputMediaCaption.addEventListener('input', () => {
      const node = getNode(state.selectedNodeId);
      if (!node) return;
      node.mediaCaption = els.inputMediaCaption.value;
      onFunnelEdited();
    });

    els.inputButtonLabel.addEventListener('input', () => {
      const node = getNode(state.selectedNodeId);
      if (!node) return;
      node.buttonLabel = els.inputButtonLabel.value;
      onFunnelEdited();
    });

    document.querySelectorAll('[data-insert-var]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const token = chip.dataset.insertVar;
        const input = els.inputMessage;
        const start = input.selectionStart || input.value.length;
        const end = input.selectionEnd || input.value.length;
        const nextVal = input.value.slice(0, start) + token + input.value.slice(end);
        input.value = nextVal;
        input.focus();
        input.setSelectionRange(start + token.length, start + token.length);
        const node = getNode(state.selectedNodeId);
        if (node) {
          node.message = nextVal;
          els.charCount.textContent = `${node.message.length} символов`;
          onFunnelEdited();
        }
      });
    });
  }

  function onFunnelEdited() {
    renderSummary();
    renderNodes();
    renderTelegram(false);
    renderBudget();
  }

  /* ========================================================================
     8. Live Telegram Bot Simulator Engine
     ======================================================================== */

  function resetSimulation(keepSubscription = true) {
    const prevSub = keepSubscription ? sim.subscribed : false;
    sim = {
      subscribed: prevSub,
      stage: 'idle',
      paid: false,
      visited: new Set(),
      cancelled: new Set(),
      activeNodeId: null,
      tags: ['stage:idle', prevSub ? 'sub:yes' : 'sub:no'],
      messages: [
        {
          type: 'divider',
          text: 'Отправьте кодовое слово, чтобы запустить автоворонку'
        }
      ],
      simMinutes: 12 * 60 + 40
    };
    syncSubButtons();
    renderSummary();
    renderNodes();
    renderTelegram(true);
  }

  function setSubscribedState(isSub) {
    sim.subscribed = Boolean(isSub);
    sim.tags = sim.tags.filter((t) => !t.startsWith('sub:'));
    sim.tags.push(sim.subscribed ? 'sub:yes' : 'sub:no');
    syncSubButtons();
    renderTelegram(false);
  }

  function syncSubButtons() {
    els.btnSubFalse.classList.toggle('is-active', !sim.subscribed);
    els.btnSubFalse.setAttribute('aria-pressed', String(!sim.subscribed));
    els.btnSubTrue.classList.toggle('is-active', sim.subscribed);
    els.btnSubTrue.setAttribute('aria-pressed', String(sim.subscribed));
  }

  function pushUserMsg(text) {
    sim.simMinutes += 1;
    sim.messages.push({
      type: 'user',
      text,
      time: formatClock(sim.simMinutes)
    });
  }

  function pushDivider(text, isStop = false) {
    sim.messages.push({
      type: 'divider',
      text,
      isStop
    });
  }

  function pushBotNodeMsg(nodeId, buttons = []) {
    sim.simMinutes += 1;
    sim.visited.add(nodeId);
    sim.activeNodeId = nodeId;
    sim.messages.push({
      type: 'bot',
      nodeId,
      buttons,
      time: formatClock(sim.simMinutes)
    });
  }

  function updateTags(newTags) {
    const base = new Set(newTags);
    sim.tags = Array.from(base);
  }

  function handleUserInput(rawText) {
    const text = rawText.trim();
    if (!text) return;

    pushUserMsg(text);

    if (sim.paid) {
      sim.messages.push({
        type: 'bot-raw',
        title: 'Поддержка',
        text: 'Оплата уже подтверждена, доступ к курсу открыт. Нажмите «Начать заново», чтобы протестировать другой сценарий.',
        time: formatClock(sim.simMinutes)
      });
      renderTelegram(true);
      return;
    }

    const expected = (state.keyword || 'КУРС').trim().toLowerCase();
    if (sim.stage === 'idle') {
      if (text.toLowerCase() === expected) {
        startFunnelFromKeyword();
      } else {
        sim.messages.push({
          type: 'bot-raw',
          title: 'Триггер кодового слова',
          text: `Слово «${text}» не совпадает с триггером. Для запуска этой воронки отправьте «${state.keyword}».`,
          time: formatClock(sim.simMinutes)
        });
        renderTelegram(true);
      }
      return;
    }

    // If already mid-funnel, acknowledge cleanly
    sim.messages.push({
      type: 'bot-raw',
      title: 'Бот курса',
      text: 'Сценарий уже запущен. Используйте кнопки под сообщениями или панель перемотки времени внизу экрана.',
      time: formatClock(sim.simMinutes)
    });
    renderTelegram(true);
  }

  function startFunnelFromKeyword() {
    sim.visited.add('trigger');
    pushBotNodeMsg('trigger', []);

    if (sim.subscribed) {
      sim.visited.add('subcheck');
      pushDivider(`Подписка на ${state.channel} подтверждена`);
      deliverGuide();
    } else {
      sim.stage = 'subcheck_blocked';
      updateTags([`kw:${state.keyword}`, 'sub:no', 'stage:subcheck']);
      pushBotNodeMsg('subcheck', [
        { action: 'subscribe', label: `Подписаться на ${state.channel}`, style: 'accent' },
        { action: 'recheck', labelNodeButton: true, style: 'default' }
      ]);
      selectNode('subcheck');
      renderSummary();
      renderNodes();
      renderTelegram(true);
    }
  }

  function deliverGuide() {
    sim.stage = 'guide';
    updateTags([`kw:${state.keyword}`, 'sub:ok', 'lead:guide_sent', 'stage:guide']);
    pushBotNodeMsg('guide', [
      { action: 'download-guide', labelNodeButton: true, style: 'accent' }
    ]);
    selectNode('guide');
    renderSummary();
    renderNodes();
    renderTelegram(true);
  }

  function advanceToWarmup(targetId) {
    if (sim.paid) return;
    const node = getNode(targetId);
    if (!node) return;

    const mins = delayToMinutes(node);
    sim.simMinutes += Math.max(2, mins);
    pushDivider(`Прошло ${formatDelay(node)} · ${node.title}`);

    if (targetId === 'warmup1') {
      sim.stage = 'warmup1';
      updateTags([`kw:${state.keyword}`, 'sub:ok', 'stage:warmup_1']);
      pushBotNodeMsg('warmup1', [
        { action: 'noop-case', labelNodeButton: true, style: 'default' }
      ]);
    } else if (targetId === 'warmup2') {
      sim.stage = 'warmup2';
      updateTags([`kw:${state.keyword}`, 'sub:ok', 'stage:warmup_2']);
      pushBotNodeMsg('warmup2', [
        { action: 'noop-program', labelNodeButton: true, style: 'default' }
      ]);
    } else if (targetId === 'warmup3') {
      sim.stage = 'warmup3';
      updateTags([`kw:${state.keyword}`, 'sub:ok', 'stage:offer']);
      pushBotNodeMsg('warmup3', [
        { action: 'pay', labelNodeButton: true, style: 'pay' },
        { action: 'defer', label: 'Отложить оплату', style: 'warn' }
      ]);
    }

    selectNode(targetId);
    renderSummary();
    renderNodes();
    renderTelegram(true);
  }

  function handleDeferPayment() {
    if (sim.paid) return;
    const remNode = getNode('reminder');
    sim.stage = 'deferred';
    updateTags([`kw:${state.keyword}`, 'sub:ok', 'offer:deferred', `timer:${formatDelay(remNode)}`]);
    pushDivider(`Оплата отложена · Запущен таймер дожима (+${formatDelay(remNode)})`);
    renderSummary();
    renderNodes();
    renderTelegram(true);
  }

  function triggerReminder() {
    if (sim.paid) return;
    const remNode = getNode('reminder');
    sim.simMinutes += Math.max(2, delayToMinutes(remNode));
    sim.stage = 'reminder';
    updateTags([`kw:${state.keyword}`, 'sub:ok', 'stage:reminder', 'unpaid']);
    pushDivider(`Прошло ${formatDelay(remNode)} · Автодожим (не оплатил)`);
    pushBotNodeMsg('reminder', [
      { action: 'pay', labelNodeButton: true, style: 'pay' }
    ]);
    selectNode('reminder');
    renderSummary();
    renderNodes();
    renderTelegram(true);
  }

  function handlePaymentSuccess() {
    if (sim.paid) return;
    sim.paid = true;
    sim.stage = 'stopped';

    // If reminder hasn't fired yet, mark it explicitly cancelled by Stop node
    if (!sim.visited.has('reminder')) {
      sim.cancelled.add('reminder');
    }

    pushDivider(`Webhook оплаты: ${formatRub(state.coursePrice)} ₽ получены`);
    pushBotNodeMsg('payment', [
      { action: 'noop-access', labelNodeButton: true, style: 'accent' }
    ]);

    sim.visited.add('stop');
    sim.activeNodeId = 'stop';
    updateTags([`kw:${state.keyword}`, 'paid', 'access:granted', 'stop:reminder_cancelled']);

    const stopNode = getNode('stop');
    pushDivider('СТОП ПРОГРЕВА · Дожим мгновенно отменён', true);
    sim.messages.push({
      type: 'bot',
      nodeId: 'stop',
      buttons: [],
      time: formatClock(sim.simMinutes)
    });

    if (stopNode) {
      selectNode('stop');
    }
    renderSummary();
    renderNodes();
    renderTelegram(true);
  }

  function handleInlineAction(action) {
    if (action === 'subscribe') {
      setSubscribedState(true);
      pushDivider(`Вы подписались на канал ${state.channel}`);
      renderTelegram(true);
      return;
    }

    if (action === 'recheck') {
      if (sim.stage !== 'subcheck_blocked') return;
      if (sim.subscribed) {
        pushDivider(`Проверка пройдена · Подписка на ${state.channel} активна`);
        deliverGuide();
      } else {
        sim.messages.push({
          type: 'bot-raw',
          title: 'Проверка подписки',
          text: `Подписка на ${state.channel} пока не найдена. Нажмите «Подписаться на ${state.channel}» выше или переключите статус в панели симулятора.`,
          time: formatClock(sim.simMinutes)
        });
        renderTelegram(true);
      }
      return;
    }

    if (action === 'download-guide') {
      pushDivider('Мини-гайд открыт · Запущен таймер Прогрева 1');
      renderTelegram(true);
      return;
    }

    if (action === 'noop-case') {
      pushDivider('Открыт разбор кейса ученицы');
      renderTelegram(true);
      return;
    }

    if (action === 'noop-program') {
      pushDivider('Открыта полная программа 6 модулей');
      renderTelegram(true);
      return;
    }

    if (action === 'noop-access') {
      pushDivider('Переход в личный кабинет ученика');
      renderTelegram(true);
      return;
    }

    if (action === 'defer') {
      if (sim.stage === 'warmup3') {
        handleDeferPayment();
      }
      return;
    }

    if (action === 'pay') {
      handlePaymentSuccess();
    }
  }

  function renderTelegram(scrollToBottom) {
    els.tgClock.textContent = formatClock(sim.simMinutes);

    // Header payment badge & bot status
    if (sim.paid) {
      els.tgPaymentBadge.textContent = `Оплачено · ${formatRub(state.coursePrice)} ₽`;
      els.tgPaymentBadge.classList.add('is-paid');
      els.tgBotStatus.textContent = 'доступ выдан · дожим остановлен';
    } else {
      els.tgPaymentBadge.textContent = 'Не оплачено';
      els.tgPaymentBadge.classList.remove('is-paid');
      const statusMap = {
        idle: `бот · ждёт слово «${state.keyword}»`,
        subcheck_blocked: 'ждёт подписку на канал',
        guide: 'мини-гайд выдан · прогрев активен',
        warmup1: 'цепочка прогрева · шаг 1',
        warmup2: 'цепочка прогрева · шаг 2',
        warmup3: 'оффер отправлен · ждёт решения',
        deferred: 'таймер дожима запущен',
        reminder: 'отправлен дожим · ждёт оплату'
      };
      els.tgBotStatus.textContent = statusMap[sim.stage] || 'бот · автоворонка';
    }

    // Render BotHelp tags
    els.tgTags.innerHTML = sim.tags.map((tag) => {
      let cls = 'tag-chip';
      if (tag === 'paid' || tag === 'sub:ok' || tag === 'access:granted') cls += ' tag-ok';
      else if (tag.startsWith('stop:')) cls += ' tag-stop';
      else if (tag === 'sub:no' || tag === 'unpaid' || tag.startsWith('timer:')) cls += ' tag-warn';
      return `<span class="${cls}">${escapeHtml(tag)}</span>`;
    }).join('');

    // Render messages
    const msgHtml = sim.messages.map((msg, idx) => {
      if (msg.type === 'divider') {
        return `<div class="tg-divider${msg.isStop ? ' is-stop' : ''}">${escapeHtml(msg.text)}</div>`;
      }

      if (msg.type === 'user') {
        return `
          <div class="tg-bubble-wrap is-user">
            <div class="tg-bubble">
              ${escapeHtml(msg.text)}
              <div class="tg-bubble-meta">
                <span>${escapeHtml(msg.time)}</span>
                ${iconSvg('checks')}
              </div>
            </div>
          </div>
        `;
      }

      if (msg.type === 'bot-raw') {
        return `
          <div class="tg-bubble-wrap is-bot">
            <div class="tg-bubble">
              <div class="tg-node-tag">${escapeHtml(msg.title)}</div>
              <div>${escapeHtml(msg.text)}</div>
              <div class="tg-bubble-meta"><span>${escapeHtml(msg.time)}</span></div>
            </div>
          </div>
        `;
      }

      // Live node-backed bot message (auto-reflects all edits!)
      const node = getNode(msg.nodeId);
      if (!node) return '';

      let mediaHtml = '';
      if (node.mediaEnabled) {
        const preset = MEDIA_PRESETS[node.mediaPreset] || MEDIA_PRESETS.guide;
        const caption = interpolate(node.mediaCaption || preset.defaultCaption, node);
        mediaHtml = `
          <div class="tg-media-card">
            <div class="tg-media-visual preset-${escapeHtml(node.mediaPreset)}">
              <div class="tg-media-title">${escapeHtml(preset.title)}</div>
              <span class="tg-media-badge">${escapeHtml(preset.badge)}</span>
            </div>
            <div class="tg-media-caption">
              ${iconSvg('clip')}
              <span>${escapeHtml(caption)}</span>
            </div>
          </div>
        `;
      }

      const bodyText = interpolate(node.message, node);

      let keyboardHtml = '';
      if (msg.buttons && msg.buttons.length) {
        const isLastBotGroup = idx >= sim.messages.length - 2;
        const btns = msg.buttons.map((b) => {
          const rawLabel = b.labelNodeButton ? (node.buttonLabel || 'Продолжить') : b.label;
          const label = interpolate(rawLabel, node);
          const styleClass = b.style === 'pay'
            ? 'btn-tg-pay'
            : (b.style === 'accent' ? 'btn-tg-accent' : (b.style === 'warn' ? 'btn-tg-warn' : ''));
          const disabled = (sim.paid && (b.action === 'pay' || b.action === 'defer')) ||
            (b.action === 'recheck' && sim.stage !== 'subcheck_blocked') ||
            (b.action === 'defer' && sim.stage !== 'warmup3') ||
            (!isLastBotGroup && b.action === 'subscribe' && sim.subscribed);
          return `
            <button
              type="button"
              class="tg-inline-btn ${styleClass}"
              data-tg-action="${escapeHtml(b.action)}"
              ${disabled ? 'disabled' : ''}
            >${escapeHtml(label)}</button>
          `;
        }).join('');
        keyboardHtml = `<div class="tg-keyboard">${btns}</div>`;
      }

      return `
        <div class="tg-bubble-wrap is-bot" data-msg-node="${node.id}">
          <div class="tg-bubble">
            <div class="tg-node-tag">
              ${iconSvg(node.kind)}
              <span>${escapeHtml(node.title)}</span>
            </div>
            ${mediaHtml}
            <div>${escapeHtml(bodyText)}</div>
            <div class="tg-bubble-meta"><span>${escapeHtml(msg.time)}</span></div>
          </div>
          ${keyboardHtml}
        </div>
      `;
    }).join('');

    els.tgMessages.innerHTML = msgHtml;

    els.tgMessages.querySelectorAll('[data-tg-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleInlineAction(btn.dataset.tgAction);
      });
    });

    renderActionBar();

    if (scrollToBottom) {
      els.tgMessages.scrollTop = els.tgMessages.scrollHeight;
    }
  }

  function renderActionBar() {
    let html = '';

    if (sim.stage === 'idle') {
      html = `
        <button type="button" class="tg-step-btn" data-step-cmd="send-keyword">
          ${iconSvg('send')}
          <span>Отправить кодовое слово «${escapeHtml(state.keyword)}»</span>
        </button>
      `;
    } else if (sim.stage === 'subcheck_blocked') {
      html = sim.subscribed
        ? `
          <button type="button" class="tg-step-btn" data-step-cmd="recheck">
            ${iconSvg('checkCircle')}
            <span>Проверить подписку и получить гайд</span>
          </button>
        `
        : `
          <button type="button" class="tg-step-btn" data-step-cmd="sub-and-check">
            ${iconSvg('checkCircle')}
            <span>Подписаться на канал и проверить</span>
          </button>
        `;
    } else if (sim.stage === 'guide') {
      const w1 = getNode('warmup1');
      html = `
        <button type="button" class="tg-step-btn" data-step-cmd="to-warmup1">
          ${iconSvg('fastForward')}
          <span>Промотать +${escapeHtml(formatDelay(w1))} · Прогрев 1</span>
        </button>
      `;
    } else if (sim.stage === 'warmup1') {
      const w2 = getNode('warmup2');
      html = `
        <button type="button" class="tg-step-btn" data-step-cmd="to-warmup2">
          ${iconSvg('fastForward')}
          <span>Промотать +${escapeHtml(formatDelay(w2))} · Прогрев 2</span>
        </button>
      `;
    } else if (sim.stage === 'warmup2') {
      const w3 = getNode('warmup3');
      html = `
        <button type="button" class="tg-step-btn" data-step-cmd="to-warmup3">
          ${iconSvg('fastForward')}
          <span>Промотать +${escapeHtml(formatDelay(w3))} · Прогрев 3 (Оффер)</span>
        </button>
      `;
    } else if (sim.stage === 'warmup3') {
      html = `
        <button type="button" class="tg-step-btn" data-step-cmd="pay-now">
          <span>Оплатить ${formatRub(state.coursePrice)} ₽</span>
        </button>
        <button type="button" class="tg-step-btn is-secondary" data-step-cmd="defer-now">
          <span>Отложить оплату</span>
        </button>
      `;
    } else if (sim.stage === 'deferred') {
      const rem = getNode('reminder');
      html = `
        <button type="button" class="tg-step-btn" data-step-cmd="to-reminder">
          ${iconSvg('fastForward')}
          <span>Промотать +${escapeHtml(formatDelay(rem))} · Дожим</span>
        </button>
      `;
    } else if (sim.stage === 'reminder') {
      html = `
        <button type="button" class="tg-step-btn" data-step-cmd="pay-now">
          <span>Оплатить после дожима · ${formatRub(state.coursePrice)} ₽</span>
        </button>
      `;
    } else if (sim.stage === 'stopped') {
      html = `
        <button type="button" class="tg-step-btn is-success-done" data-step-cmd="restart">
          ${iconSvg('checkCircle')}
          <span>Дожим остановлен · Протестировать снова</span>
        </button>
      `;
    }

    els.tgActionBar.innerHTML = html;

    els.tgActionBar.querySelectorAll('[data-step-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = btn.dataset.stepCmd;
        if (cmd === 'send-keyword') {
          handleUserInput(state.keyword);
        } else if (cmd === 'sub-and-check') {
          setSubscribedState(true);
          pushDivider(`Вы подписались на канал ${state.channel}`);
          deliverGuide();
        } else if (cmd === 'recheck') {
          handleInlineAction('recheck');
        } else if (cmd === 'to-warmup1') {
          advanceToWarmup('warmup1');
        } else if (cmd === 'to-warmup2') {
          advanceToWarmup('warmup2');
        } else if (cmd === 'to-warmup3') {
          advanceToWarmup('warmup3');
        } else if (cmd === 'pay-now') {
          handlePaymentSuccess();
        } else if (cmd === 'defer-now') {
          handleDeferPayment();
        } else if (cmd === 'to-reminder') {
          triggerReminder();
        } else if (cmd === 'restart') {
          resetSimulation(true);
        }
      });
    });
  }

  /* ========================================================================
     9. Service Budget & Architecture Calculator
     ======================================================================== */

  function renderBudget() {
    const tier = BUDGET_TIERS[state.budgetTier] || BUDGET_TIERS[1000];
    const gw = GATEWAYS[state.budgetGateway] || GATEWAYS.yookassa;
    const feeRub = Math.round((state.coursePrice * gw.fee) / 100);
    const netSale = Math.max(0, state.coursePrice - feeRub);

    els.budgetCoursePrice.textContent = `${formatRub(state.coursePrice)} ₽`;

    const rows = [
      {
        name: 'BotHelp',
        sub: `Тариф: ${tier.label}`,
        role: 'Визуальный редактор воронки, проверка подписки, таймеры прогрева, тег paid и стоп дожима',
        cost: `${formatRub(tier.bothelp)} ₽ / мес`
      },
      {
        name: 'Telegram Bot API',
        sub: 'Официальный бот через @BotFather',
        role: 'Доставка мини-гайда, прогревочных сообщений, inline-кнопок и ссылок на оплату',
        cost: '0 ₽ / мес'
      },
      {
        name: gw.name,
        sub: `Комиссия ${gw.fee}% с успешной оплаты`,
        role: gw.desc,
        cost: `${formatRub(feeRub)} ₽ / продажа`
      },
      {
        name: 'Выдача уроков',
        sub: 'Закрытый Telegram-канал или GetCourse',
        role: 'Автоматическое приглашение в канал после вебхука оплаты (без ручной модерации)',
        cost: '0 ₽ / мес'
      }
    ];

    els.budgetTbody.innerHTML = rows.map((r) => `
      <tr>
        <td>
          <strong>${escapeHtml(r.name)}</strong>
          <small>${escapeHtml(r.sub)}</small>
        </td>
        <td>${escapeHtml(r.role)}</td>
        <td class="num">${escapeHtml(r.cost)}</td>
      </tr>
    `).join('');

    els.budgetFixedTotal.textContent = `${formatRub(tier.bothelp)} ₽ / мес`;
    els.budgetNetSale.textContent = `${formatRub(netSale)} ₽`;
  }

  function bindBudgetEvents() {
    els.tierPills.querySelectorAll('[data-tier]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.budgetTier = parseInt(btn.dataset.tier, 10);
        els.tierPills.querySelectorAll('[data-tier]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderBudget();
      });
    });

    els.gatewayPills.querySelectorAll('[data-gateway]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.budgetGateway = btn.dataset.gateway;
        els.gatewayPills.querySelectorAll('[data-gateway]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        renderBudget();
      });
    });
  }

  /* ========================================================================
     10. Global Controls & Initialization
     ======================================================================== */

  function bindGlobalEvents() {
    els.tgComposer.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = els.tgInput.value;
      els.tgInput.value = '';
      handleUserInput(val);
    });

    els.btnSubFalse.addEventListener('click', () => {
      setSubscribedState(false);
    });

    els.btnSubTrue.addEventListener('click', () => {
      setSubscribedState(true);
    });

    els.btnSimReset.addEventListener('click', () => {
      resetSimulation(true);
    });

    els.btnResetFunnel.addEventListener('click', () => {
      state = createDefaultState();
      populateInspector(getNode(state.selectedNodeId));
      resetSimulation(false);
      renderBudget();
      // Sync budget pill UI
      els.tierPills.querySelectorAll('[data-tier]').forEach((b) => {
        b.classList.toggle('is-active', parseInt(b.dataset.tier, 10) === state.budgetTier);
      });
      els.gatewayPills.querySelectorAll('[data-gateway]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.gateway === state.budgetGateway);
      });
    });

    els.btnQuickTest.addEventListener('click', () => {
      const simEl = document.getElementById('simulator');
      if (simEl && window.innerWidth <= 980) {
        simEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (sim.stage === 'idle') {
        handleUserInput(state.keyword);
      } else {
        els.tgInput.focus();
      }
    });

    // Active nav highlight
    document.querySelectorAll('[data-nav-link]').forEach((link) => {
      link.addEventListener('click', () => {
        document.querySelectorAll('[data-nav-link]').forEach((l) => l.classList.remove('is-active'));
        link.classList.add('is-active');
      });
    });

    // Redraw SVG Bezier connectors on resize or font load
    let resizeRaf = 0;
    window.addEventListener('resize', () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(drawEdges);
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        requestAnimationFrame(drawEdges);
      });
    }
  }

  function init() {
    bindInspectorEvents();
    bindBudgetEvents();
    bindGlobalEvents();

    populateInspector(getNode(state.selectedNodeId));
    renderSummary();
    renderNodes();
    renderBudget();
    resetSimulation(false);
  }

  init();
})();
