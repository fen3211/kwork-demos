(() => {
  'use strict';

  /* -------------------- Initial Catalog & Data -------------------- */
  const PRODUCTS = [
    {
      sku: 'SKU-TRM-01',
      name: 'Термостакан Kontur Matte 420 мл',
      price: 3490,
      weightG: 380,
      stock: 46,
      category: 'Термопосуда',
      icon: 'cup'
    },
    {
      sku: 'SKU-DRP-02',
      name: 'Набор пуровер + весы с таймером',
      price: 6890,
      weightG: 920,
      stock: 19,
      category: 'Альтернатива',
      icon: 'scale'
    },
    {
      sku: 'SKU-GRN-03',
      name: 'Ручная кофемолка Steel Burr V2',
      price: 8490,
      weightG: 740,
      stock: 12,
      category: 'Оборудование',
      icon: 'grinder'
    },
    {
      sku: 'SKU-BND-04',
      name: 'Стартовый бандл Home Barista',
      price: 12900,
      weightG: 1650,
      stock: 8,
      category: 'Наборы',
      icon: 'bundle'
    }
  ];

  const INITIAL_CREATORS = [
    {
      code: 'KIRA10',
      name: 'Кира Соколова',
      handle: '@kira.brew',
      discountPct: 10,
      commissionPct: 12,
      orders: 18,
      clicks: 281,
      revenue: 112400,
      pendingPayout: 13488,
      settledPayout: 24100
    },
    {
      code: 'MAX15',
      name: 'Максим Орлов',
      handle: '@max.gear',
      discountPct: 15,
      commissionPct: 10,
      orders: 24,
      clicks: 308,
      revenue: 164800,
      pendingPayout: 16480,
      settledPayout: 31900
    },
    {
      code: 'LERA10',
      name: 'Лера Громова',
      handle: '@lera.home',
      discountPct: 10,
      commissionPct: 15,
      orders: 14,
      clicks: 237,
      revenue: 89600,
      pendingPayout: 13440,
      settledPayout: 15200
    },
    {
      code: 'DIMA5',
      name: 'Дмитрий Волков',
      handle: '@dima.daily',
      discountPct: 5,
      commissionPct: 10,
      orders: 9,
      clicks: 214,
      revenue: 47200,
      pendingPayout: 4720,
      settledPayout: 8400
    }
  ];

  const STAGES = [
    { key: 'paid', label: 'Оплачен', badgeClass: 'status-paid', note: 'Платёж подтверждён шлюзом, создан заказ в CRM' },
    { key: 'packing', label: 'Сборка 3PL', badgeClass: 'status-packing', note: 'Вебхук принят складом Москва-Юг 3PL, идёт комплектация' },
    { key: 'shipping', label: 'В пути', badgeClass: 'status-shipping', note: 'Посылка передана в службу доставки, присвоен трек-номер' },
    { key: 'delivered', label: 'Доставлен', badgeClass: 'status-delivered', note: 'Заказ вручён получателю, отправлен триггер в Telegram-бот' }
  ];

  const INITIAL_RULES = [
    {
      id: 'R-01',
      name: 'Payment -> 3PL Auto-Dispatch',
      flow: 'WHEN payment.succeeded -> POST /v1/3pl/dispatch (HMAC-SHA256)',
      enabled: true,
      hits: 42
    },
    {
      id: 'R-02',
      name: 'Promo -> Creator Attribution',
      flow: 'WHEN order.promo_code != null -> CREDIT creator_ledger.pending',
      enabled: true,
      hits: 37
    },
    {
      id: 'R-03',
      name: 'Delivered -> Review Bot Trigger',
      flow: 'WHEN 3pl.status == delivered -> SEND @KonturCareBot rating_prompt',
      enabled: true,
      hits: 29
    },
    {
      id: 'R-04',
      name: 'Low Rating (1-3) -> CRM Escalation',
      flow: 'WHEN bot.rating <= 3 -> HIDE public_links + CREATE crm.escalation',
      enabled: true,
      hits: 4
    },
    {
      id: 'R-05',
      name: 'High Rating (4-5) -> Public Review + Bonus',
      flow: 'WHEN bot.rating >= 4 -> ISSUE coupon 500 RUB + SEND review_cta',
      enabled: true,
      hits: 25
    }
  ];

  /* -------------------- Helpers -------------------- */
  function nowTime() {
    const d = new Date();
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  function shortTime() {
    const d = new Date();
    return d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  }

  function formatRub(val) {
    return `${Math.round(val).toLocaleString('ru-RU')} ₽`;
  }

  function pluralRu(n, one, few, many) {
    const abs = Math.abs(n) % 100;
    const mod10 = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (mod10 > 1 && mod10 < 5) return few;
    if (mod10 === 1) return one;
    return many;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fakeHash(seed) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i += 1) {
      h ^= seed.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    const hex = (h >>> 0).toString(16).padStart(8, '0');
    return `sha256=${hex}a94f3c8e21b07d65`;
  }

  function productSvg(type) {
    if (type === 'cup') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10l-1 15a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2L7 4z"/><path d="M5 4h14"/><path d="M9 9h6"/></svg>';
    }
    if (type === 'scale') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7 15h10"/><circle cx="12" cy="10" r="2.2"/></svg>';
    }
    if (type === 'grinder') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="14" rx="2"/><path d="M12 7V3h6"/><circle cx="19" cy="3" r="1.2"/></svg>';
    }
    return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>';
  }

  function starSvg(filled) {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="${filled ? '#F59E0B' : 'none'}" stroke="${filled ? '#F59E0B' : 'currentColor'}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
  }

  function checkSvg() {
    return '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
  }

  function highlightJson(obj) {
    const raw = escapeHtml(JSON.stringify(obj, null, 2));
    return raw.replace(
      /(&quot;(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\&]|&(?!quot;))*&quot;(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      (match) => {
        if (/^&quot;/.test(match)) {
          if (/:$/.test(match)) {
            return `<span class="json-key">${match}</span>`;
          }
          return `<span class="json-str">${match}</span>`;
        }
        if (/true|false|null/.test(match)) {
          return `<span class="json-bool">${match}</span>`;
        }
        return `<span class="json-num">${match}</span>`;
      }
    );
  }

  /* -------------------- Reactive State -------------------- */
  const state = {
    orderSeq: 4825,
    escalationSeq: 105,
    webhookSeq: 904,
    selectedSku: 'SKU-DRP-02',
    appliedPromo: 'KIRA10',
    payMethod: 'СБП (QR)',
    crmFilter: 'all',
    whFilter: 'all',
    selectedOrderId: 'ORD-4824',
    selectedWebhookId: 'WH-904',
    botOrderId: 'ORD-4821',
    drawerOpen: false,
    drawerTab: 'rules',
    lastCreatedOrderId: null,
    creators: INITIAL_CREATORS.map((c) => ({ ...c })),
    rules: INITIAL_RULES.map((r) => ({ ...r })),
    orders: [
      {
        id: 'ORD-4824',
        createdAt: '14:18',
        customer: 'Екатерина Смирнова',
        phone: '+7 (925) 301-44-12',
        telegram: '@kate_smirnova',
        address: 'г. Санкт-Петербург, наб. Фонтанки, 54',
        delivery: 'СДЭК Курьер',
        payMethod: 'СБП (QR)',
        sku: 'SKU-GRN-03',
        productName: 'Ручная кофемолка Steel Burr V2',
        weightG: 740,
        subtotal: 8490,
        discount: 1274,
        shipping: 0,
        total: 7216,
        promoCode: 'MAX15',
        creatorName: 'Максим Орлов',
        commission: 722,
        stageIndex: 1,
        trackingCode: 'CDEK-90218471',
        timestamps: ['14:18', '14:21', null, null],
        escalated: false,
        escalationTicket: null,
        escalationReason: null,
        rating: null,
        reviewText: null,
        bonusCode: null
      },
      {
        id: 'ORD-4823',
        createdAt: '12:40',
        customer: 'Илья Козлов',
        phone: '+7 (903) 712-88-55',
        telegram: '@ilya_kozlov',
        address: 'г. Москва, ул. Малая Бронная, 18',
        delivery: 'Яндекс Доставка',
        payMethod: 'Карта РФ',
        sku: 'SKU-BND-04',
        productName: 'Стартовый бандл Home Barista',
        weightG: 1650,
        subtotal: 12900,
        discount: 1290,
        shipping: 0,
        total: 11610,
        promoCode: 'LERA10',
        creatorName: 'Лера Громова',
        commission: 1742,
        stageIndex: 2,
        trackingCode: 'YNDX-7741902',
        timestamps: ['12:40', '12:44', '13:15', null],
        escalated: false,
        escalationTicket: null,
        escalationReason: null,
        rating: null,
        reviewText: null,
        bonusCode: null
      },
      {
        id: 'ORD-4822',
        createdAt: '10:05',
        customer: 'Мария Петрова',
        phone: '+7 (911) 609-12-09',
        telegram: '@masha_p',
        address: 'г. Казань, ул. Баумана, 32',
        delivery: 'СДЭК ПВЗ',
        payMethod: 'ЮKassa Pay',
        sku: 'SKU-TRM-01',
        productName: 'Термостакан Kontur Matte 420 мл',
        weightG: 380,
        subtotal: 3490,
        discount: 349,
        shipping: 390,
        total: 3531,
        promoCode: 'KIRA10',
        creatorName: 'Кира Соколова',
        commission: 377,
        stageIndex: 3,
        trackingCode: 'CDEK-88120341',
        timestamps: ['10:05', '10:09', '11:30', '13:52'],
        escalated: false,
        escalationTicket: null,
        escalationReason: null,
        rating: 5,
        reviewText: 'Отлично держит тепло 6 часов, матовое покрытие супер.',
        bonusCode: 'THX-4822-500'
      },
      {
        id: 'ORD-4821',
        createdAt: '09:12',
        customer: 'Сергей Новиков',
        phone: '+7 (916) 244-70-18',
        telegram: '@s_novikov',
        address: 'г. Москва, Ленинский пр-т, 78',
        delivery: 'СДЭК Курьер',
        payMethod: 'СБП (QR)',
        sku: 'SKU-DRP-02',
        productName: 'Набор пуровер + весы с таймером',
        weightG: 920,
        subtotal: 6890,
        discount: 689,
        shipping: 0,
        total: 6201,
        promoCode: 'KIRA10',
        creatorName: 'Кира Соколова',
        commission: 620,
        stageIndex: 3,
        trackingCode: 'CDEK-88114029',
        timestamps: ['09:12', '09:16', '10:25', '13:10'],
        escalated: false,
        escalationTicket: null,
        escalationReason: null,
        rating: null,
        reviewText: null,
        bonusCode: null
      }
    ],
    webhooks: [
      {
        id: 'WH-904',
        category: '3pl',
        event: '3pl.order.packing',
        method: 'POST',
        endpoint: 'https://api.kontur-ops.ru/v1/inbound/3pl-webhook',
        status: '200 OK',
        latencyMs: 34,
        orderId: 'ORD-4824',
        time: '14:21:08',
        isAlert: false,
        payload: {
          event_id: 'WH-904',
          event: '3pl.order.packing',
          order_id: 'ORD-4824',
          warehouse: 'MSK-SOUTH-3PL',
          tracking_code: 'CDEK-90218471',
          sku: 'SKU-GRN-03',
          weight_g: 740,
          idempotency_key: 'idem_ord4824_packing',
          signature: 'sha256=4b81f2a94f3c8e21b07d65'
        }
      },
      {
        id: 'WH-903',
        category: 'bot',
        event: 'bot.review.published',
        method: 'POST',
        endpoint: 'https://api.kontur-ops.ru/v1/bot/review-callback',
        status: '201 CREATED',
        latencyMs: 41,
        orderId: 'ORD-4822',
        time: '14:04:19',
        isAlert: false,
        payload: {
          event_id: 'WH-903',
          event: 'bot.review.published',
          order_id: 'ORD-4822',
          telegram_user: '@masha_p',
          rating: 5,
          loyalty_coupon: 'THX-4822-500',
          review_channel: 'site_verified'
        }
      },
      {
        id: 'WH-902',
        category: '3pl',
        event: '3pl.order.delivered',
        method: 'POST',
        endpoint: 'https://api.kontur-ops.ru/v1/inbound/3pl-webhook',
        status: '200 OK',
        latencyMs: 29,
        orderId: 'ORD-4821',
        time: '13:10:02',
        isAlert: false,
        payload: {
          event_id: 'WH-902',
          event: '3pl.order.delivered',
          order_id: 'ORD-4821',
          carrier: 'СДЭК Курьер',
          tracking_code: 'CDEK-88114029',
          trigger_review_bot: true,
          telegram_user: '@s_novikov'
        }
      }
    ],
    logs: [
      { time: '14:21:08', tag: 'WEBHOOK', tone: 'ok', text: '3PL склад подтвердил сборку ORD-4824 (CDEK-90218471, 34 ms)' },
      { time: '14:18:12', tag: 'RULE R-02', tone: 'ok', text: 'Промокод MAX15 -> начислено +722 ₽ креатору Максим Орлов' },
      { time: '14:04:19', tag: 'RULE R-05', tone: 'ok', text: 'ORD-4822 оценил на 5/5 -> выдан купон THX-4822-500' },
      { time: '13:10:02', tag: 'RULE R-03', tone: 'ok', text: 'ORD-4821 доставлен -> отправлен запрос оценки в @KonturCareBot' }
    ],
    botSessions: {}
  };

  /* -------------------- DOM Refs -------------------- */
  const el = {
    kpiRevenue: document.getElementById('kpi-revenue'),
    kpiOrdersCount: document.getElementById('kpi-orders-count'),
    kpi3plActive: document.getElementById('kpi-3pl-active'),
    kpi3plWebhooks: document.getElementById('kpi-3pl-webhooks'),
    kpiCreatorPayout: document.getElementById('kpi-creator-payout'),
    kpiCreatorShare: document.getElementById('kpi-creator-share'),
    kpiCsat: document.getElementById('kpi-csat'),
    kpiEscalations: document.getElementById('kpi-escalations'),
    pipelineLastEvent: document.getElementById('pipeline-last-event'),
    headerLogCount: document.getElementById('header-log-count'),

    productGrid: document.getElementById('product-grid'),
    promoInput: document.getElementById('promo-input'),
    promoChips: document.getElementById('promo-chips'),
    promoFeedback: document.getElementById('promo-feedback'),
    btnApplyPromo: document.getElementById('btn-apply-promo'),
    checkoutSkuBadge: document.getElementById('checkout-sku-badge'),
    checkoutSelectedSummary: document.getElementById('checkout-selected-summary'),
    sumSubtotal: document.getElementById('sum-subtotal'),
    sumDiscountRow: document.getElementById('sum-discount-row'),
    sumDiscountLabel: document.getElementById('sum-discount-label'),
    sumDiscountVal: document.getElementById('sum-discount-val'),
    sumShipping: document.getElementById('sum-shipping'),
    sumTotal: document.getElementById('sum-total'),
    attributionBox: document.getElementById('attribution-box'),
    attrRate: document.getElementById('attr-rate'),
    attrCreatorName: document.getElementById('attr-creator-name'),
    attrPayout: document.getElementById('attr-payout'),
    payMethods: document.getElementById('pay-methods'),
    checkoutError: document.getElementById('checkout-error'),
    btnPayOrder: document.getElementById('btn-pay-order'),
    btnPayLabel: document.getElementById('btn-pay-label'),
    checkoutResult: document.getElementById('checkout-result'),
    checkoutResultTitle: document.getElementById('checkout-result-title'),
    checkoutResultSub: document.getElementById('checkout-result-sub'),
    btnFastDeliver: document.getElementById('btn-fast-deliver'),

    crmTotalBadge: document.getElementById('crm-total-badge'),
    crmFilters: document.getElementById('crm-filters'),
    crmOrdersList: document.getElementById('crm-orders-list'),
    crmOrderDetail: document.getElementById('crm-order-detail'),
    creatorsTotalSettled: document.getElementById('creators-total-settled'),
    creatorsTableBody: document.getElementById('creators-table-body'),

    botOrderSelect: document.getElementById('bot-order-select'),
    tgContextLabel: document.getElementById('tg-context-label'),
    tgOrderPill: document.getElementById('tg-order-pill'),
    tgMessages: document.getElementById('tg-messages'),
    tgChatForm: document.getElementById('tg-chat-form'),
    tgChatInput: document.getElementById('tg-chat-input'),
    btnBotReset: document.getElementById('btn-bot-reset'),
    btnBotJumpCrm: document.getElementById('btn-bot-jump-crm'),

    whCountBadge: document.getElementById('wh-count-badge'),
    whFilters: document.getElementById('wh-filters'),
    webhookList: document.getElementById('webhook-list'),
    jsonEndpoint: document.getElementById('json-endpoint'),
    jsonLatency: document.getElementById('json-latency'),
    jsonPre: document.getElementById('json-pre'),
    btnRetryWebhook: document.getElementById('btn-retry-webhook'),
    btnCopyJson: document.getElementById('btn-copy-json'),
    btnSimInbound3pl: document.getElementById('btn-sim-inbound-3pl'),

    drawer: document.getElementById('rules-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerBody: document.getElementById('drawer-body'),
    drawerTabLog: document.getElementById('drawer-tab-log'),
    btnOpenDrawer: document.getElementById('btn-open-drawer'),
    btnHeroDrawer: document.getElementById('btn-hero-drawer'),
    btnOpenDrawerInline: document.getElementById('btn-open-drawer-inline'),
    btnCloseDrawer: document.getElementById('btn-close-drawer'),

    btnBurger: document.getElementById('btn-burger'),
    menuBackdrop: document.getElementById('menu-backdrop'),
    siteNav: document.getElementById('site-nav'),
    toast: document.getElementById('toast'),
    toastText: document.getElementById('toast-text')
  };

  /* -------------------- Core Utilities -------------------- */
  let toastTimer = null;
  function showToast(msg) {
    el.toastText.textContent = msg;
    el.toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-show');
    }, 3200);
  }

  function pingPipe(nodeKey, label) {
    if (label) {
      el.pipelineLastEvent.textContent = label;
    }
    const nodes = document.querySelectorAll('[data-pipe]');
    nodes.forEach((n) => n.classList.remove('is-ping'));
    const target = document.querySelector(`[data-pipe="${nodeKey}"]`);
    if (target) {
      target.classList.add('is-ping');
      setTimeout(() => target.classList.remove('is-ping'), 1800);
    }
  }

  function getRule(id) {
    return state.rules.find((r) => r.id === id);
  }

  function addLog(tag, text, tone = 'ok') {
    state.logs.unshift({
      time: nowTime(),
      tag,
      text,
      tone
    });
    if (state.logs.length > 60) {
      state.logs.pop();
    }
    renderHeaderAndDrawerCounts();
    if (state.drawerOpen && state.drawerTab === 'log') {
      renderDrawerBody();
    }
  }

  function fireWebhook({ category, event, endpoint, status = '200 OK', orderId, payload, isAlert = false }) {
    state.webhookSeq += 1;
    const id = `WH-${state.webhookSeq}`;
    const latencyMs = 24 + ((state.webhookSeq * 13) % 45);
    const enriched = {
      event_id: id,
      event,
      timestamp: new Date().toISOString(),
      ...payload,
      signature: fakeHash(`${id}:${orderId}:${event}`)
    };
    const item = {
      id,
      category,
      event,
      method: 'POST',
      endpoint,
      status,
      latencyMs,
      orderId,
      time: nowTime(),
      isAlert,
      payload: enriched
    };
    state.webhooks.unshift(item);
    state.selectedWebhookId = id;
    renderWebhooks();
    return item;
  }

  function findCreatorByCode(rawCode) {
    const clean = (rawCode || '').trim().toUpperCase();
    if (!clean) return null;
    return state.creators.find((c) => c.code === clean) || null;
  }

  function getCheckoutCalc() {
    const product = PRODUCTS.find((p) => p.sku === state.selectedSku) || PRODUCTS[0];
    const creator = findCreatorByCode(state.appliedPromo);
    const subtotal = product.price;
    const discount = creator ? Math.round((subtotal * creator.discountPct) / 100) : 0;
    const afterDiscount = subtotal - discount;
    const shipping = afterDiscount >= 5000 ? 0 : 390;
    const total = afterDiscount + shipping;
    const commission = creator ? Math.round((afterDiscount * creator.commissionPct) / 100) : 0;
    return { product, creator, subtotal, discount, afterDiscount, shipping, total, commission };
  }

  /* -------------------- Render KPIs -------------------- */
  function renderKpis() {
    const totalRev = state.orders.reduce((acc, o) => acc + o.total, 0);
    const in3pl = state.orders.filter((o) => o.stageIndex < 3).length;
    const pendingPayout = state.creators.reduce((acc, c) => acc + c.pendingPayout, 0);
    const promoOrders = state.orders.filter((o) => Boolean(o.promoCode)).length;
    const ratedOrders = state.orders.filter((o) => typeof o.rating === 'number');
    const avgRating = ratedOrders.length
      ? (ratedOrders.reduce((acc, o) => acc + o.rating, 0) / ratedOrders.length).toFixed(1)
      : '4.9';
    const escCount = state.orders.filter((o) => o.escalated).length;

    el.kpiRevenue.textContent = formatRub(totalRev);
    el.kpiOrdersCount.textContent = `${state.orders.length} ${pluralRu(state.orders.length, 'заказ', 'заказа', 'заказов')} в контуре`;
    el.kpi3plActive.textContent = String(in3pl);
    el.kpi3plWebhooks.textContent = `${state.webhooks.length} ${pluralRu(state.webhooks.length, 'вебхук доставлен', 'вебхука доставлено', 'вебхуков доставлено')}`;
    el.kpiCreatorPayout.textContent = formatRub(pendingPayout);
    el.kpiCreatorShare.textContent = `${promoOrders} из ${state.orders.length} по промокодам`;
    el.kpiCsat.textContent = `${avgRating} / 5`;
    el.kpiEscalations.textContent = escCount === 0
      ? '0 открытых эскалаций'
      : `${escCount} ${pluralRu(escCount, 'активная эскалация', 'активные эскалации', 'активных эскалаций')} в CRM`;
    el.kpiEscalations.className = escCount > 0 ? 'kpi-meta is-warn' : 'kpi-meta is-up';
  }

  /* -------------------- Module 01: Checkout -------------------- */
  function renderProducts() {
    el.productGrid.innerHTML = PRODUCTS.map((p) => {
      const selected = p.sku === state.selectedSku;
      return `
        <button type="button" class="product-card ${selected ? 'is-selected' : ''}" data-sku="${p.sku}" role="radio" aria-checked="${selected}">
          <div class="product-top">
            <span class="product-icon">${productSvg(p.icon)}</span>
            <span class="mono-tag">${p.sku}</span>
          </div>
          <div class="product-name">${escapeHtml(p.name)}</div>
          <div class="product-specs">${escapeHtml(p.category)} · ${p.weightG} г</div>
          <div class="product-price-row">
            <span class="product-price">${formatRub(p.price)}</span>
            <span class="product-stock">В наличии: ${p.stock}</span>
          </div>
        </button>
      `;
    }).join('');
  }

  function renderPromoChips() {
    const chips = state.creators.map((c) => {
      const active = state.appliedPromo === c.code;
      return `<button type="button" class="promo-chip ${active ? 'is-active' : ''}" data-promo="${c.code}">${c.code} (-${c.discountPct}%)</button>`;
    });
    const noPromoActive = !state.appliedPromo;
    chips.push(`<button type="button" class="promo-chip ${noPromoActive ? 'is-active' : ''}" data-promo="">Без кода</button>`);
    el.promoChips.innerHTML = chips.join('');
  }

  function renderCheckoutSummary() {
    const { product, creator, subtotal, discount, shipping, total, commission } = getCheckoutCalc();
    el.checkoutSkuBadge.textContent = product.sku;
    el.checkoutSelectedSummary.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;">
        <div>
          <div style="font-size:13.5px;font-weight:500;color:#fff;">${escapeHtml(product.name)}</div>
          <div style="font-family:var(--font-mono);font-size:11px;color:var(--fg-45);margin-top:3px;">Вес для 3PL: ${product.weightG} г · 1 шт.</div>
        </div>
        <div style="font-size:15px;font-weight:600;white-space:nowrap;">${formatRub(product.price)}</div>
      </div>
    `;

    el.sumSubtotal.textContent = formatRub(subtotal);
    if (creator) {
      el.sumDiscountRow.style.display = 'flex';
      el.sumDiscountLabel.textContent = `Скидка ${creator.code} (-${creator.discountPct}%)`;
      el.sumDiscountVal.textContent = `-${formatRub(discount)}`;
      el.attributionBox.classList.add('is-attributed');
      el.attrRate.textContent = `${creator.commissionPct}% комиссия`;
      el.attrCreatorName.textContent = `${creator.name} (${creator.handle})`;
      el.attrPayout.textContent = `+${formatRub(commission)}`;
    } else {
      el.sumDiscountRow.style.display = 'none';
      el.attributionBox.classList.remove('is-attributed');
      el.attrRate.textContent = 'Прямой трафик';
      el.attrCreatorName.textContent = 'Промокод не применён';
      el.attrPayout.textContent = '0 ₽';
    }

    el.sumShipping.textContent = shipping === 0 ? '0 ₽ (Бесплатно)' : formatRub(shipping);
    el.sumTotal.textContent = formatRub(total);
    el.btnPayLabel.textContent = `Оплатить ${formatRub(total)}`;

    const rawInput = el.promoInput.value.trim().toUpperCase();
    if (!rawInput) {
      el.promoFeedback.textContent = 'Можно оформить без промокода или выбрать креатора выше.';
      el.promoFeedback.className = 'promo-feedback';
    } else if (creator) {
      el.promoFeedback.textContent = `Код ${creator.code} активен: скидка ${creator.discountPct}% клиенту, комиссия ${creator.commissionPct}% (${formatRub(commission)}) -> ${creator.name}.`;
      el.promoFeedback.className = 'promo-feedback is-valid';
    } else {
      el.promoFeedback.textContent = `Промокод «${rawInput}» не найден. Доступны: KIRA10, MAX15, LERA10, DIMA5.`;
      el.promoFeedback.className = 'promo-feedback is-invalid';
    }
  }

  function handlePayOrder() {
    el.checkoutError.textContent = '';
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const telegram = document.getElementById('cust-tg').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    const delivery = document.getElementById('cust-delivery').value;

    if (!name || !phone || !address) {
      el.checkoutError.textContent = 'Заполните имя, телефон и адрес доставки для создания заказа.';
      return;
    }

    const tgHandle = telegram ? (telegram.startsWith('@') ? telegram : `@${telegram}`) : '@client_tg';
    const { product, creator, subtotal, discount, shipping, total, commission } = getCheckoutCalc();

    state.orderSeq += 1;
    const orderId = `ORD-${state.orderSeq}`;
    const createdAt = shortTime();
    const trackingPrefix = delivery.includes('Яндекс') ? 'YNDX' : 'CDEK';
    const trackingCode = `${trackingPrefix}-${9100000 + state.orderSeq * 17}`;

    const newOrder = {
      id: orderId,
      createdAt,
      customer: name,
      phone,
      telegram: tgHandle,
      address,
      delivery,
      payMethod: state.payMethod,
      sku: product.sku,
      productName: product.name,
      weightG: product.weightG,
      subtotal,
      discount,
      shipping,
      total,
      promoCode: creator ? creator.code : null,
      creatorName: creator ? creator.name : null,
      commission: creator ? commission : 0,
      stageIndex: 0,
      trackingCode,
      timestamps: [createdAt, null, null, null],
      escalated: false,
      escalationTicket: null,
      escalationReason: null,
      rating: null,
      reviewText: null,
      bonusCode: null
    };

    state.orders.unshift(newOrder);
    state.selectedOrderId = orderId;
    state.lastCreatedOrderId = orderId;
    product.stock = Math.max(1, product.stock - 1);

    fireWebhook({
      category: 'payment',
      event: 'payment.succeeded',
      endpoint: 'https://api.kontur-ops.ru/v1/webhooks/payment',
      status: '200 OK',
      orderId,
      payload: {
        order_id: orderId,
        amount_rub: total,
        method: state.payMethod,
        promo_code: newOrder.promoCode,
        customer_tg: tgHandle
      }
    });

    const ruleAttr = getRule('R-02');
    if (creator) {
      if (ruleAttr && ruleAttr.enabled) {
        creator.orders += 1;
        creator.clicks += 12;
        creator.revenue += total;
        creator.pendingPayout += commission;
        ruleAttr.hits += 1;
        addLog('RULE R-02', `Заказ ${orderId} с кодом ${creator.code} -> начислено +${formatRub(commission)} (${creator.name})`, 'ok');
      } else {
        addLog('SKIPPED R-02', `Атрибуция ${creator.code} по ${orderId} пропущена (правило выключено)`, 'skip');
      }
    }

    const rule3pl = getRule('R-01');
    if (rule3pl && rule3pl.enabled) {
      rule3pl.hits += 1;
      fireWebhook({
        category: '3pl',
        event: '3pl.dispatch.created',
        endpoint: 'https://3pl.kontur-ops.ru/v1/dispatch',
        status: '202 ACCEPTED',
        orderId,
        payload: {
          order_id: orderId,
          warehouse: 'MSK-SOUTH-3PL',
          carrier: delivery,
          tracking_reserved: trackingCode,
          items: [{ sku: product.sku, qty: 1, weight_g: product.weightG }],
          recipient: { name, phone, address },
          idempotency_key: `idem_${orderId.toLowerCase()}_dispatch`
        }
      });
      addLog('RULE R-01', `Заказ ${orderId} отправлен на 3PL-склад (${product.sku}, ${product.weightG} г)`, 'ok');
    } else {
      addLog('SKIPPED R-01', `Автоотгрузка ${orderId} в 3PL пропущена (правило выключено)`, 'skip');
    }

    el.checkoutResultTitle.textContent = `Заказ ${orderId} оплачен (${formatRub(total)})`;
    el.checkoutResultSub.textContent = creator
      ? `Создан в CRM · Креатор ${creator.name} получил +${formatRub(commission)} · 3PL Webhook отправлен.`
      : `Создан в CRM · Прямой заказ без промокода · 3PL Webhook отправлен.`;
    el.checkoutResult.classList.add('is-visible');

    renderAll();
    pingPipe('3pl', `Создан ${orderId} -> CRM + 3PL Webhook`);
    showToast(`Заказ ${orderId} создан и передан в 3PL`);
  }

  /* -------------------- Module 02: CRM & Creators -------------------- */
  function renderCrmFilters() {
    const counts = {
      all: state.orders.length,
      paid: state.orders.filter((o) => o.stageIndex === 0).length,
      packing: state.orders.filter((o) => o.stageIndex === 1).length,
      shipping: state.orders.filter((o) => o.stageIndex === 2).length,
      delivered: state.orders.filter((o) => o.stageIndex === 3).length,
      escalation: state.orders.filter((o) => o.escalated).length
    };
    const items = [
      { key: 'all', label: `Все (${counts.all})` },
      { key: 'paid', label: `Оплачен (${counts.paid})` },
      { key: 'packing', label: `Сборка 3PL (${counts.packing})` },
      { key: 'shipping', label: `В пути (${counts.shipping})` },
      { key: 'delivered', label: `Доставлен (${counts.delivered})` },
      { key: 'escalation', label: `Эскалация (${counts.escalation})` }
    ];
    el.crmFilters.innerHTML = items.map((it) => `
      <button type="button" class="filter-pill ${state.crmFilter === it.key ? 'is-active' : ''}" data-crm-filter="${it.key}">${it.label}</button>
    `).join('');
  }

  function getFilteredOrders() {
    if (state.crmFilter === 'all') return state.orders;
    if (state.crmFilter === 'escalation') return state.orders.filter((o) => o.escalated);
    const idx = STAGES.findIndex((s) => s.key === state.crmFilter);
    return idx >= 0 ? state.orders.filter((o) => o.stageIndex === idx) : state.orders;
  }

  function renderCrmOrders() {
    el.crmTotalBadge.textContent = `Заказов: ${state.orders.length}`;
    const list = getFilteredOrders();
    if (list.length === 0) {
      el.crmOrdersList.innerHTML = '<div class="card-subtle" style="text-align:center;color:var(--fg-60);">В этой категории пока нет заказов.</div>';
      return;
    }

    el.crmOrdersList.innerHTML = list.map((o) => {
      const stage = STAGES[o.stageIndex];
      const selected = o.id === state.selectedOrderId;
      return `
        <button type="button" class="order-row ${selected ? 'is-selected' : ''}" data-order-id="${o.id}">
          <div style="min-width:0;display:flex;flex-direction:column;gap:5px;">
            <div class="order-row-top">
              <span class="order-id">${o.id}</span>
              <span class="status-badge ${stage.badgeClass}">${stage.label}</span>
              ${o.escalated ? `<span class="status-badge status-escalation">${escapeHtml(o.escalationTicket || 'ESC')}</span>` : ''}
              ${o.promoCode ? `<span class="mono-tag">${o.promoCode}</span>` : ''}
            </div>
            <div class="order-customer">${escapeHtml(o.customer)} · ${escapeHtml(o.productName)}</div>
            <div class="order-sub">
              <span>${o.createdAt}</span>
              <span>${escapeHtml(o.delivery)}</span>
              ${o.rating ? `<span>Оценка: ${o.rating}/5</span>` : ''}
            </div>
          </div>
          <div class="order-amount">${formatRub(o.total)}</div>
        </button>
      `;
    }).join('');
  }

  function renderCrmDetail() {
    const order = state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0];
    if (!order) {
      el.crmOrderDetail.innerHTML = '<div style="color:var(--fg-60);">Выберите заказ для просмотра.</div>';
      return;
    }

    const stage = STAGES[order.stageIndex];
    const nextStage = STAGES[order.stageIndex + 1];

    const timelineHtml = STAGES.map((st, idx) => {
      const isDone = idx < order.stageIndex || (idx === 3 && order.stageIndex === 3);
      const isCurrent = idx === order.stageIndex && order.stageIndex < 3;
      const cls = isDone ? 'is-done' : isCurrent ? 'is-current' : '';
      const timeText = order.timestamps[idx] || 'ожидает';
      return `
        <div class="tl-step ${cls}">
          <span class="tl-dot">${isDone ? checkSvg() : ''}</span>
          <div class="tl-step-head">
            <span class="tl-step-title">${st.label}</span>
            <span class="tl-step-time">${timeText}</span>
          </div>
          <div class="tl-step-note">${st.note}</div>
        </div>
      `;
    }).join('');

    const escalationHtml = order.escalated ? `
      <div class="escalation-alert">
        <div class="escalation-alert-title">ЭСКАЛАЦИЯ ${escapeHtml(order.escalationTicket)} · ОЦЕНКА ${order.rating}/5</div>
        <div class="escalation-alert-body">Причина из Telegram-бота: «${escapeHtml(order.escalationReason)}». Менеджер получил уведомление, публичные ссылки скрыты.</div>
      </div>
    ` : '';

    const positiveHtml = (!order.escalated && order.rating && order.rating >= 4) ? `
      <div class="card-subtle" style="margin-bottom:16px;border-color:var(--accent-border);background:var(--accent-dim);">
        <div style="font-family:var(--font-mono);font-size:11px;color:var(--accent);margin-bottom:4px;">ОТЗЫВ ПОДТВЕРЖДЁН · ${order.rating}/5 · КУПОН ${escapeHtml(order.bonusCode || 'THX-500')}</div>
        <div style="font-size:12.5px;color:#fff;">«${escapeHtml(order.reviewText || 'Клиент оставил положительную оценку в Telegram-боте.')}»</div>
      </div>
    ` : '';

    el.crmOrderDetail.innerHTML = `
      <div class="card-title-row">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <h3 class="card-title">${order.id}</h3>
          <span class="status-badge ${stage.badgeClass}">${stage.label}</span>
        </div>
        <span class="mono-tag">${escapeHtml(order.trackingCode)}</span>
      </div>

      ${escalationHtml}
      ${positiveHtml}

      <div class="order-detail-meta">
        <div class="meta-item">
          <span class="meta-label">Клиент / Telegram</span>
          <span class="meta-val">${escapeHtml(order.customer)} · ${escapeHtml(order.telegram)}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Товар / SKU</span>
          <span class="meta-val">${escapeHtml(order.productName)} (${order.sku})</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Доставка 3PL</span>
          <span class="meta-val">${escapeHtml(order.delivery)} · ${escapeHtml(order.address)}</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Атрибуция креатора</span>
          <span class="meta-val">${order.promoCode ? `${order.promoCode} -> ${escapeHtml(order.creatorName)} (+${formatRub(order.commission)})` : 'Прямой заказ (0 ₽)'}</span>
        </div>
      </div>

      <div style="font-family:var(--font-mono);font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:var(--fg-45);">ВЕРТИКАЛЬНЫЙ ФУЛФИЛМЕНТ-ТРЕК</div>
      <div class="v-timeline">
        ${timelineHtml}
      </div>

      <div class="detail-actions">
        ${nextStage
          ? `<button type="button" class="btn btn-solid btn-sm" id="btn-advance-stage" data-advance-order="${order.id}">Продвинуть &rarr; ${nextStage.label}</button>`
          : `<button type="button" class="btn btn-accent btn-sm" id="btn-open-order-bot" data-bot-order="${order.id}">Открыть опрос в Telegram-боте</button>`
        }
        ${nextStage
          ? `<button type="button" class="btn btn-ghost btn-sm" id="btn-deliver-now" data-deliver-order="${order.id}">Сразу доставить</button>`
          : ''
        }
      </div>
    `;
  }

  function advanceOrderStage(orderId, jumpToDelivered = false) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order || order.stageIndex >= 3) return;

    const targetIdx = jumpToDelivered ? 3 : order.stageIndex + 1;
    const t = shortTime();
    for (let i = order.stageIndex + 1; i <= targetIdx; i += 1) {
      order.timestamps[i] = t;
    }
    order.stageIndex = targetIdx;

    const stage = STAGES[order.stageIndex];
    const eventMap = {
      1: '3pl.order.packing',
      2: '3pl.carrier.shipped',
      3: '3pl.order.delivered'
    };

    fireWebhook({
      category: '3pl',
      event: eventMap[order.stageIndex],
      endpoint: 'https://api.kontur-ops.ru/v1/inbound/3pl-webhook',
      status: '200 OK',
      orderId: order.id,
      payload: {
        order_id: order.id,
        status: stage.key,
        status_label: stage.label,
        carrier: order.delivery,
        tracking_code: order.trackingCode,
        trigger_review_bot: order.stageIndex === 3
      }
    });

    addLog('3PL SYNC', `${order.id} переведён в статус «${stage.label}» (${order.trackingCode})`, 'ok');

    if (order.stageIndex === 3) {
      const ruleBot = getRule('R-03');
      state.botOrderId = order.id;
      if (ruleBot && ruleBot.enabled) {
        ruleBot.hits += 1;
        initBotSession(order, true);
        fireWebhook({
          category: 'bot',
          event: 'bot.review_invite.sent',
          endpoint: 'https://api.telegram.org/botKONTUR/sendMessage',
          status: '200 OK',
          orderId: order.id,
          payload: {
            chat_handle: order.telegram,
            order_id: order.id,
            template: 'post_delivery_csat_v2',
            inline_buttons: ['1★', '2★', '3★', '4★', '5★']
          }
        });
        addLog('RULE R-03', `${order.id} доставлен -> @KonturCareBot отправил запрос оценки ${order.telegram}`, 'ok');
        pingPipe('bot', `${order.id} доставлен -> Триггер Telegram-бота`);
        showToast(`${order.id} доставлен! Telegram-бот готов к оценке`);
      } else {
        addLog('SKIPPED R-03', `Отправка бота по ${order.id} пропущена (правило R-03 выключено)`, 'skip');
        showToast(`${order.id} доставлен (бот отключён правилом R-03)`);
      }
    } else {
      pingPipe('crm', `${order.id} -> ${stage.label}`);
      showToast(`${order.id}: статус обновлён на «${stage.label}»`);
    }

    renderAll();
  }

  function renderCreatorsTable() {
    const totalSettled = state.creators.reduce((acc, c) => acc + c.settledPayout, 0);
    el.creatorsTotalSettled.textContent = `Выплачено: ${formatRub(totalSettled)}`;

    el.creatorsTableBody.innerHTML = state.creators.map((c) => {
      const cr = ((c.orders / Math.max(1, c.clicks)) * 100).toFixed(1);
      const hasPending = c.pendingPayout > 0;
      return `
        <tr>
          <td>
            <div class="creator-cell">
              <strong style="font-weight:500;color:#fff;">${escapeHtml(c.name)}</strong>
              <span class="creator-handle">${escapeHtml(c.handle)}</span>
            </div>
          </td>
          <td><span class="mono-tag">${c.code}</span></td>
          <td>-${c.discountPct}% / ${c.commissionPct}%</td>
          <td>${c.orders}</td>
          <td>${cr}%</td>
          <td>${formatRub(c.revenue)}</td>
          <td class="${hasPending ? 'payout-val' : 'payout-zero'}">${formatRub(c.pendingPayout)}</td>
          <td>
            <button type="button" class="btn btn-ghost btn-sm" data-payout-code="${c.code}" ${hasPending ? '' : 'disabled'}>
              ${hasPending ? 'Выплатить' : 'Оплачено'}
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  function handleCreatorPayout(code) {
    const creator = findCreatorByCode(code);
    if (!creator || creator.pendingPayout <= 0) return;
    const paidAmount = creator.pendingPayout;
    creator.settledPayout += paidAmount;
    creator.pendingPayout = 0;

    fireWebhook({
      category: 'creator',
      event: 'creator.payout.settled',
      endpoint: 'https://api.kontur-ops.ru/v1/creators/payouts',
      status: '200 OK',
      orderId: `PAY-${creator.code}`,
      payload: {
        creator: creator.name,
        handle: creator.handle,
        promo_code: creator.code,
        amount_rub: paidAmount,
        settled_total_rub: creator.settledPayout,
        method: 'self_employed_bank_transfer'
      }
    });

    addLog('PAYOUT', `Выплата креатору ${creator.name} (${creator.code}): ${formatRub(paidAmount)}`, 'ok');
    pingPipe('crm', `Выплата ${creator.code}: ${formatRub(paidAmount)}`);
    showToast(`Выплата ${formatRub(paidAmount)} отправлена креатору ${creator.name}`);
    renderAll();
  }

  /* -------------------- Module 03: Telegram Review Bot -------------------- */
  function initBotSession(order, forceReset = false) {
    if (!order) return null;
    if (state.botSessions[order.id] && !forceReset) {
      return state.botSessions[order.id];
    }

    const session = {
      step: order.stageIndex < 3 ? 'waiting_delivery' : 'ask_rating',
      rating: null,
      messages: []
    };

    if (order.stageIndex < 3) {
      session.messages.push({
        type: 'system',
        text: `Заказ ${order.id} сейчас в статусе «${STAGES[order.stageIndex].label}». Бот активируется автоматически после доставки.`
      });
    } else {
      session.messages.push({
        type: 'system',
        text: `Триггер 3pl.order.delivered получен для ${order.id}`
      });
      session.messages.push({
        type: 'bot',
        time: shortTime(),
        text: `Здравствуйте, ${order.customer.split(' ')[0]}! Заказ ${order.id} (${order.productName}) доставлен. Подскажите, как вам товар и скорость доставки?`,
        keyboard: 'stars'
      });
    }

    state.botSessions[order.id] = session;
    return session;
  }

  function renderBotOrderSelect() {
    el.botOrderSelect.innerHTML = state.orders.map((o) => {
      const stageLabel = STAGES[o.stageIndex].label;
      return `<option value="${o.id}" ${o.id === state.botOrderId ? 'selected' : ''}>${o.id} · ${escapeHtml(o.customer)} (${stageLabel})</option>`;
    }).join('');
  }

  function renderBotChat() {
    const order = state.orders.find((o) => o.id === state.botOrderId) || state.orders[0];
    if (!order) return;
    const session = initBotSession(order, false);

    el.tgOrderPill.textContent = order.id;
    el.tgContextLabel.textContent = `${order.telegram} · ${order.productName}`;

    el.tgMessages.innerHTML = session.messages.map((m, msgIdx) => {
      if (m.type === 'system') {
        return `<div class="tg-msg tg-msg-system">${escapeHtml(m.text)}</div>`;
      }
      const cls = m.type === 'bot' ? 'tg-msg tg-msg-bot' : 'tg-msg tg-msg-user';
      let kbHtml = '';

      if (m.keyboard === 'stars' && session.step === 'ask_rating') {
        kbHtml = `<div class="tg-keyboard">${[1, 2, 3, 4, 5].map((n) => `
          <button type="button" class="tg-key ${n <= 3 ? 'is-warn' : ''}" data-bot-rate="${n}">
            <span>${n}</span>${starSvg(true)}
          </button>
        `).join('')}</div>`;
      } else if (m.keyboard === 'positive_actions' && session.step === 'positive_wait') {
        kbHtml = `<div class="tg-keyboard">
          <button type="button" class="tg-key" data-bot-action="publish_site">Оставить отзыв на сайте</button>
          <button type="button" class="tg-key" data-bot-action="publish_maps">Поделиться в Яндекс Картах</button>
        </div>`;
      } else if (m.keyboard === 'issue_reasons' && session.step === 'negative_wait') {
        kbHtml = `<div class="tg-keyboard">
          <button type="button" class="tg-key is-warn" data-bot-issue="Повреждена упаковка при доставке">Повреждена упаковка</button>
          <button type="button" class="tg-key is-warn" data-bot-issue="Задержка доставки 3PL-курьером">Задержка 3PL</button>
          <button type="button" class="tg-key is-warn" data-bot-issue="Обнаружен дефект или некомплект">Брак / некомплект</button>
        </div>`;
      }

      if (session.step === 'waiting_delivery' && msgIdx === session.messages.length - 1) {
        kbHtml = '';
      }

      return `
        <div class="${cls}">
          <div>${escapeHtml(m.text)}</div>
          ${kbHtml}
          <span class="tg-time">${m.time || shortTime()}</span>
        </div>
      `;
    }).join('');

    if (session.step === 'waiting_delivery') {
      el.tgMessages.innerHTML += `
        <div class="tg-msg tg-msg-bot">
          <div>Чтобы протестировать бота на заказе ${order.id}, переведите его в статус «Доставлен» одним кликом.</div>
          <div class="tg-keyboard">
            <button type="button" class="tg-key" data-bot-fast-deliver="${order.id}">Отметить доставленным и запустить опрос</button>
          </div>
          <span class="tg-time">${shortTime()}</span>
        </div>
      `;
    }

    el.tgMessages.scrollTop = el.tgMessages.scrollHeight;
  }

  function handleBotRating(rating) {
    const order = state.orders.find((o) => o.id === state.botOrderId);
    if (!order) return;
    const session = initBotSession(order, false);
    session.rating = rating;
    order.rating = rating;

    session.messages.push({
      type: 'user',
      time: shortTime(),
      text: `Оценка заказа: ${rating} из 5`
    });

    if (rating >= 4) {
      const rulePos = getRule('R-05');
      const bonusCode = `THX-${order.id.replace('ORD-', '')}-500`;
      order.bonusCode = bonusCode;
      order.escalated = false;

      if (rulePos && rulePos.enabled) {
        rulePos.hits += 1;
        session.step = 'positive_wait';
        session.messages.push({
          type: 'bot',
          time: shortTime(),
          text: `Спасибо за высокую оценку (${rating}/5)! Дарю персональный промокод ${bonusCode} на 500 ₽ к следующему заказу. Будем признательны за пару строк публичного отзыва:`,
          keyboard: 'positive_actions'
        });
        addLog('RULE R-05', `${order.id}: оценка ${rating}/5 -> выдан купон ${bonusCode}, предложен публичный отзыв`, 'ok');
      } else {
        session.step = 'done';
        session.messages.push({
          type: 'bot',
          time: shortTime(),
          text: `Спасибо за оценку ${rating}/5! (Правило R-05 выключено — автовыдача бонуса пропущена).`
        });
        addLog('SKIPPED R-05', `Бонус и приглашение на отзыв для ${order.id} пропущены (правило выключено)`, 'skip');
      }
      pingPipe('bot', `Оценка ${rating}/5 по ${order.id} -> Бонус ${bonusCode}`);
    } else {
      session.step = 'negative_wait';
      session.messages.push({
        type: 'bot',
        time: shortTime(),
        text: `Очень жаль, что заказ оставил не лучшее впечатление (${rating}/5). Мы не будем просить публичный отзыв — хотим быстро решить вопрос лично. Выберите причину или напишите в чат:`,
        keyboard: 'issue_reasons'
      });
      pingPipe('bot', `Перехват негатива (${rating}/5) по ${order.id}`);
    }

    renderAll();
  }

  function handleBotPositiveAction(action, customText = null) {
    const order = state.orders.find((o) => o.id === state.botOrderId);
    if (!order) return;
    const session = initBotSession(order, false);
    const channelLabel = action === 'publish_maps' ? 'Яндекс Карты' : 'Витрина KONTUR';
    const reviewBody = customText || `Отличный ${order.productName}, быстрая доставка ${order.delivery}!`;

    order.reviewText = reviewBody;
    session.step = 'done';
    session.messages.push({
      type: 'user',
      time: shortTime(),
      text: customText ? reviewBody : `Опубликован отзыв (${channelLabel}): «${reviewBody}»`
    });
    session.messages.push({
      type: 'bot',
      time: shortTime(),
      text: `Отзыв сохранён и привязан к заказу ${order.id} в CRM. Ваш бонус ${order.bonusCode || 'THX-500'} уже активен!`
    });

    fireWebhook({
      category: 'bot',
      event: 'bot.review.published',
      endpoint: 'https://api.kontur-ops.ru/v1/bot/review-callback',
      status: '201 CREATED',
      orderId: order.id,
      payload: {
        order_id: order.id,
        telegram_user: order.telegram,
        rating: order.rating,
        channel: channelLabel,
        loyalty_coupon: order.bonusCode,
        review_text: reviewBody
      }
    });

    addLog('REVIEW OK', `Публичный отзыв ${order.rating}/5 по ${order.id} записан в CRM (${channelLabel})`, 'ok');
    showToast(`Отзыв по ${order.id} сохранён, бонус активирован`);
    renderAll();
  }

  function handleBotEscalation(reasonText) {
    const order = state.orders.find((o) => o.id === state.botOrderId);
    if (!order) return;
    const session = initBotSession(order, false);
    const ruleEsc = getRule('R-04');

    session.messages.push({
      type: 'user',
      time: shortTime(),
      text: reasonText
    });

    if (ruleEsc && ruleEsc.enabled) {
      state.escalationSeq += 1;
      const ticketId = `ESC-${state.escalationSeq}`;
      order.escalated = true;
      order.escalationTicket = ticketId;
      order.escalationReason = reasonText;
      state.selectedOrderId = order.id;
      ruleEsc.hits += 1;

      session.step = 'done';
      session.messages.push({
        type: 'bot',
        time: shortTime(),
        text: `Создан приоритетный тикет ${ticketId} в CRM. Старший менеджер уже получил уведомление по заказу ${order.id} и свяжется с вами в течение 15 минут.`
      });

      fireWebhook({
        category: 'bot',
        event: 'crm.escalation.created',
        endpoint: 'https://api.kontur-ops.ru/v1/crm/escalations',
        status: '201 CREATED',
        orderId: order.id,
        isAlert: true,
        payload: {
          ticket_id: ticketId,
          priority: 'HIGH',
          order_id: order.id,
          rating: order.rating,
          reason: reasonText,
          customer: order.customer,
          telegram_user: order.telegram,
          public_review_suppressed: true,
          notify_manager_chat: '-10019842201'
        }
      });

      addLog('ALERT R-04', `Создана эскалация ${ticketId} по ${order.id} (${order.rating}/5): «${reasonText}»`, 'warn');
      pingPipe('crm', `Эскалация ${ticketId} создана в CRM`);
      showToast(`Тикет эскалации ${ticketId} создан в CRM!`);
    } else {
      session.step = 'done';
      session.messages.push({
        type: 'bot',
        time: shortTime(),
        text: 'Сообщение зафиксировано (правило автоэскалации R-04 отключено в RULES / LOG).'
      });
      addLog('SKIPPED R-04', `Эскалация по ${order.id} пропущена (правило R-04 выключено)`, 'skip');
    }

    renderAll();
  }

  /* -------------------- Module 04: 3PL & Webhooks -------------------- */
  function renderWebhooks() {
    el.whCountBadge.textContent = `${state.webhooks.length} ${pluralRu(state.webhooks.length, 'событие', 'события', 'событий')}`;

    const filters = [
      { key: 'all', label: 'Все' },
      { key: '3pl', label: '3PL Склад' },
      { key: 'payment', label: 'Оплата' },
      { key: 'bot', label: 'Бот / Отзывы' },
      { key: 'creator', label: 'Креаторы' }
    ];
    el.whFilters.innerHTML = filters.map((f) => `
      <button type="button" class="filter-pill ${state.whFilter === f.key ? 'is-active' : ''}" data-wh-filter="${f.key}">${f.label}</button>
    `).join('');

    const list = state.whFilter === 'all'
      ? state.webhooks
      : state.webhooks.filter((w) => w.category === state.whFilter);

    if (list.length === 0) {
      el.webhookList.innerHTML = '<div class="card-subtle" style="text-align:center;color:var(--fg-60);">Событий этого типа пока нет.</div>';
    } else {
      el.webhookList.innerHTML = list.map((w) => {
        const selected = w.id === state.selectedWebhookId;
        return `
          <button type="button" class="webhook-item ${selected ? 'is-selected' : ''}" data-wh-id="${w.id}">
            <div class="wh-top">
              <span class="wh-event">${escapeHtml(w.event)}</span>
              <span class="wh-code ${w.isAlert ? 'is-alert' : ''}">${escapeHtml(w.status)}</span>
            </div>
            <div class="wh-meta">
              <span>${w.id} · ${escapeHtml(w.orderId)}</span>
              <span>${w.latencyMs} ms · ${w.time}</span>
            </div>
          </button>
        `;
      }).join('');
    }

    const current = state.webhooks.find((w) => w.id === state.selectedWebhookId) || state.webhooks[0];
    if (current) {
      el.jsonEndpoint.textContent = `${current.method} ${current.endpoint}`;
      el.jsonLatency.textContent = `${current.latencyMs} ms · ${current.status}`;
      el.jsonPre.innerHTML = highlightJson(current.payload);
    }
  }

  function handleRetryWebhook() {
    const current = state.webhooks.find((w) => w.id === state.selectedWebhookId);
    if (!current) return;
    const retryPayload = {
      ...current.payload,
      retry_attempt: (current.payload.retry_attempt || 1) + 1,
      idempotent_replay: true
    };
    fireWebhook({
      category: current.category,
      event: `${current.event}.retry`,
      endpoint: current.endpoint,
      status: '200 OK',
      orderId: current.orderId,
      isAlert: current.isAlert,
      payload: retryPayload
    });
    addLog('RETRY', `Идемпотентный повтор ${current.id} (${current.event}) выполнен успешно`, 'ok');
    showToast(`Повторная доставка ${current.event} выполнена (200 OK)`);
    renderKpis();
  }

  function handleSimulateInbound3pl() {
    const target = state.orders.find((o) => o.id === state.selectedOrderId && o.stageIndex < 3)
      || state.orders.find((o) => o.stageIndex < 3);
    if (!target) {
      showToast('Все заказы уже доставлены. Создайте новый заказ в модуле 01.');
      return;
    }
    state.selectedOrderId = target.id;
    advanceOrderStage(target.id, false);
  }

  /* -------------------- RULES / LOG Slide-Over Drawer -------------------- */
  function renderHeaderAndDrawerCounts() {
    el.headerLogCount.textContent = String(state.logs.length);
    el.drawerTabLog.textContent = `LIVE LOG (${state.logs.length})`;
  }

  function renderDrawerBody() {
    if (state.drawerTab === 'rules') {
      el.drawerBody.innerHTML = state.rules.map((r) => `
        <div class="rule-card">
          <div class="rule-top">
            <span class="rule-name">${r.id} · ${escapeHtml(r.name)}</span>
            <button type="button" class="switch" role="switch" aria-checked="${r.enabled}" aria-label="Переключить ${escapeHtml(r.name)}" data-toggle-rule="${r.id}"></button>
          </div>
          <div class="rule-flow">${escapeHtml(r.flow)}</div>
          <div class="rule-foot">
            <span>Статус: ${r.enabled ? 'ACTIVE' : 'PAUSED'}</span>
            <span>Срабатываний: ${r.hits}</span>
          </div>
        </div>
      `).join('');
    } else {
      const clearBtn = `<div style="display:flex;justify-content:flex-end;margin-bottom:4px;"><button type="button" class="btn btn-ghost btn-sm" id="btn-clear-logs">Очистить журнал</button></div>`;
      if (state.logs.length === 0) {
        el.drawerBody.innerHTML = `${clearBtn}<div class="card-subtle" style="text-align:center;color:var(--fg-60);">Журнал очищен. Совершите действие в любом модуле.</div>`;
        return;
      }
      el.drawerBody.innerHTML = clearBtn + state.logs.map((l) => {
        const tagCls = l.tone === 'warn' ? 'log-tag is-warn' : l.tone === 'skip' ? 'log-tag is-skip' : 'log-tag';
        return `
          <div class="log-entry">
            <div class="log-entry-head">
              <span class="${tagCls}">[${escapeHtml(l.tag)}]</span>
              <span style="color:var(--fg-45);">${l.time}</span>
            </div>
            <div class="log-text">${escapeHtml(l.text)}</div>
          </div>
        `;
      }).join('');
    }
  }

  function setDrawerOpen(open, tab = null) {
    state.drawerOpen = open;
    if (tab) {
      state.drawerTab = tab;
      document.querySelectorAll('[data-drawer-tab]').forEach((b) => {
        const active = b.dataset.drawerTab === tab;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
    }
    el.drawer.classList.toggle('is-open', open);
    el.drawerBackdrop.classList.toggle('is-open', open);
    el.drawer.setAttribute('aria-hidden', String(!open));
    el.btnOpenDrawer.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('drawer-open', open);
    if (open) {
      renderDrawerBody();
    }
  }

  function setMenuOpen(open) {
    document.body.classList.toggle('menu-open', open);
    el.btnBurger.setAttribute('aria-expanded', String(open));
    el.btnBurger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  }

  function renderAll() {
    renderKpis();
    renderProducts();
    renderPromoChips();
    renderCheckoutSummary();
    renderCrmFilters();
    renderCrmOrders();
    renderCrmDetail();
    renderCreatorsTable();
    renderBotOrderSelect();
    renderBotChat();
    renderWebhooks();
    renderHeaderAndDrawerCounts();
    if (state.drawerOpen) {
      renderDrawerBody();
    }
  }

  /* -------------------- Event Delegation -------------------- */
  function bindEvents() {
    // Product selection
    el.productGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-sku]');
      if (!card) return;
      state.selectedSku = card.dataset.sku;
      renderProducts();
      renderCheckoutSummary();
    });

    // Promo chips & input
    el.promoChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-promo]');
      if (!chip) return;
      const code = chip.dataset.promo;
      el.promoInput.value = code;
      state.appliedPromo = code;
      renderPromoChips();
      renderCheckoutSummary();
    });

    el.btnApplyPromo.addEventListener('click', () => {
      state.appliedPromo = el.promoInput.value.trim().toUpperCase();
      renderPromoChips();
      renderCheckoutSummary();
    });

    el.promoInput.addEventListener('input', () => {
      state.appliedPromo = el.promoInput.value.trim().toUpperCase();
      renderPromoChips();
      renderCheckoutSummary();
    });

    // Payment method selection
    el.payMethods.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pay]');
      if (!btn) return;
      state.payMethod = btn.dataset.pay;
      el.payMethods.querySelectorAll('[data-pay]').forEach((b) => {
        b.classList.toggle('is-active', b === btn);
      });
    });

    // Pay CTA
    el.btnPayOrder.addEventListener('click', handlePayOrder);

    // Fast deliver newly created order and jump to bot
    el.btnFastDeliver.addEventListener('click', () => {
      const id = state.lastCreatedOrderId || state.selectedOrderId;
      advanceOrderStage(id, true);
      state.botOrderId = id;
      renderBotOrderSelect();
      renderBotChat();
      document.getElementById('module-bot').scrollIntoView({ behavior: 'smooth' });
    });

    // CRM filters & order list
    el.crmFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-crm-filter]');
      if (!btn) return;
      state.crmFilter = btn.dataset.crmFilter;
      renderCrmFilters();
      renderCrmOrders();
    });

    el.crmOrdersList.addEventListener('click', (e) => {
      const row = e.target.closest('[data-order-id]');
      if (!row) return;
      state.selectedOrderId = row.dataset.orderId;
      renderCrmOrders();
      renderCrmDetail();
    });

    // CRM detail actions
    el.crmOrderDetail.addEventListener('click', (e) => {
      const adv = e.target.closest('[data-advance-order]');
      if (adv) {
        advanceOrderStage(adv.dataset.advanceOrder, false);
        return;
      }
      const deliv = e.target.closest('[data-deliver-order]');
      if (deliv) {
        advanceOrderStage(deliv.dataset.deliverOrder, true);
        return;
      }
      const openBot = e.target.closest('[data-bot-order]');
      if (openBot) {
        state.botOrderId = openBot.dataset.botOrder;
        renderBotOrderSelect();
        renderBotChat();
        document.getElementById('module-bot').scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Creators payout
    el.creatorsTableBody.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-payout-code]');
      if (!btn || btn.disabled) return;
      handleCreatorPayout(btn.dataset.payoutCode);
    });

    // Bot order select & reset
    el.botOrderSelect.addEventListener('change', () => {
      state.botOrderId = el.botOrderSelect.value;
      renderBotChat();
    });

    el.btnBotReset.addEventListener('click', () => {
      const order = state.orders.find((o) => o.id === state.botOrderId);
      if (!order) return;
      initBotSession(order, true);
      renderBotChat();
      showToast(`Диалог бота для ${order.id} сброшен`);
    });

    el.btnBotJumpCrm.addEventListener('click', () => {
      state.selectedOrderId = state.botOrderId;
      renderCrmOrders();
      renderCrmDetail();
      document.getElementById('module-crm').scrollIntoView({ behavior: 'smooth' });
    });

    // Bot inline keyboard clicks
    el.tgMessages.addEventListener('click', (e) => {
      const rateBtn = e.target.closest('[data-bot-rate]');
      if (rateBtn) {
        handleBotRating(Number(rateBtn.dataset.botRate));
        return;
      }
      const posBtn = e.target.closest('[data-bot-action]');
      if (posBtn) {
        handleBotPositiveAction(posBtn.dataset.botAction);
        return;
      }
      const issueBtn = e.target.closest('[data-bot-issue]');
      if (issueBtn) {
        handleBotEscalation(issueBtn.dataset.botIssue);
        return;
      }
      const fastDeliv = e.target.closest('[data-bot-fast-deliver]');
      if (fastDeliv) {
        advanceOrderStage(fastDeliv.dataset.botFastDeliver, true);
      }
    });

    // Bot free-text chat submit
    el.tgChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = el.tgChatInput.value.trim();
      if (!text) return;
      el.tgChatInput.value = '';

      const order = state.orders.find((o) => o.id === state.botOrderId);
      if (!order) return;
      const session = initBotSession(order, false);

      if (session.step === 'negative_wait') {
        handleBotEscalation(text);
      } else if (session.step === 'positive_wait') {
        handleBotPositiveAction('publish_site', text);
      } else {
        session.messages.push({ type: 'user', time: shortTime(), text });
        session.messages.push({
          type: 'bot',
          time: shortTime(),
          text: session.step === 'ask_rating'
            ? 'Пожалуйста, выберите оценку от 1 до 5 звёзд на клавиатуре выше, чтобы запустить нужный сценарий.'
            : 'Сообщение сохранено в истории клиента. Можно сбросить диалог, чтобы проверить другую ветку.'
        });
        renderBotChat();
      }
    });

    // Webhooks filter & selection
    el.whFilters.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wh-filter]');
      if (!btn) return;
      state.whFilter = btn.dataset.whFilter;
      renderWebhooks();
    });

    el.webhookList.addEventListener('click', (e) => {
      const item = e.target.closest('[data-wh-id]');
      if (!item) return;
      state.selectedWebhookId = item.dataset.whId;
      renderWebhooks();
    });

    el.btnRetryWebhook.addEventListener('click', handleRetryWebhook);
    el.btnSimInbound3pl.addEventListener('click', handleSimulateInbound3pl);

    el.btnCopyJson.addEventListener('click', () => {
      const current = state.webhooks.find((w) => w.id === state.selectedWebhookId);
      if (!current) return;
      const raw = JSON.stringify(current.payload, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(raw).then(() => showToast('JSON скопирован в буфер обмена')).catch(() => showToast('JSON выделен'));
      } else {
        showToast('Копирование JSON недоступно в этом окружении');
      }
    });

    // Drawer controls
    el.btnOpenDrawer.addEventListener('click', () => setDrawerOpen(!state.drawerOpen));
    el.btnHeroDrawer.addEventListener('click', () => setDrawerOpen(true, 'log'));
    el.btnOpenDrawerInline.addEventListener('click', () => setDrawerOpen(true, 'rules'));
    el.btnCloseDrawer.addEventListener('click', () => setDrawerOpen(false));
    el.drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));

    document.querySelectorAll('[data-drawer-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        state.drawerTab = tabBtn.dataset.drawerTab;
        document.querySelectorAll('[data-drawer-tab]').forEach((b) => {
          const active = b === tabBtn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderDrawerBody();
      });
    });

    el.drawerBody.addEventListener('click', (e) => {
      const toggle = e.target.closest('[data-toggle-rule]');
      if (toggle) {
        const rule = getRule(toggle.dataset.toggleRule);
        if (!rule) return;
        rule.enabled = !rule.enabled;
        addLog('CONFIG', `Правило ${rule.id} (${rule.name}) ${rule.enabled ? 'включено' : 'поставлено на паузу'}`, rule.enabled ? 'ok' : 'skip');
        renderDrawerBody();
        showToast(`${rule.id}: ${rule.enabled ? 'включено' : 'на паузе'}`);
        return;
      }
      if (e.target.closest('#btn-clear-logs')) {
        state.logs = [];
        renderHeaderAndDrawerCounts();
        renderDrawerBody();
      }
    });

    // Mobile burger & nav highlighting
    el.btnBurger.addEventListener('click', () => {
      setMenuOpen(!document.body.classList.contains('menu-open'));
    });
    el.menuBackdrop.addEventListener('click', () => setMenuOpen(false));

    el.siteNav.addEventListener('click', (e) => {
      const link = e.target.closest('[data-nav]');
      if (!link) return;
      document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('is-active', a === link));
      setMenuOpen(false);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.drawerOpen) setDrawerOpen(false);
        if (document.body.classList.contains('menu-open')) setMenuOpen(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && document.body.classList.contains('menu-open')) {
        setMenuOpen(false);
      }
    });

    // Entrance fallback (ensure nothing stays hidden)
    const appears = document.querySelectorAll('.appear');
    appears.forEach((node) => {
      node.addEventListener('animationend', () => node.classList.add('is-in'), { once: true });
    });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        appears.forEach((node) => {
          const anims = node.getAnimations ? node.getAnimations() : [];
          if (!anims.some((a) => a.playState === 'running' || a.playState === 'finished')) {
            node.classList.add('is-in');
          }
        });
      });
    });
  }

  /* -------------------- Boot -------------------- */
  bindEvents();
  renderAll();
})();
