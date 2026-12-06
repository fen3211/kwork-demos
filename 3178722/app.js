'use strict';

(function initMarketplaceApp() {
  const AVATARS = {
    maria: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/300f41b1-3de5-4153-afde-06e15e753ad0.webp',
    artem: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/bfff4cdf-4fda-4491-ada6-62f3b6236492.webp',
    elena: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/943b121e-fe72-479f-93ae-aa8cd1650f69.webp',
    dmitry: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c673306f-2b81-4c3d-a7d2-3df61d481abb.webp',
    sergey: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/2e4fcf11-d0fc-4f31-8f7a-dfe517771141.webp',
    olga: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/300f41b1-3de5-4153-afde-06e15e753ad0.webp',
    ilya: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/c1fcd833-5ac9-41e9-9352-fead7e64fa24.webp',
    ksenia: 'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/943b121e-fe72-479f-93ae-aa8cd1650f69.webp',
  };

  const CATEGORY_LABELS = {
    dev: 'Разработка',
    design: 'Дизайн',
    marketing: 'Маркетинг',
    ai: 'AI и автоматизация',
  };

  const PLANS = [
    {
      id: 'base',
      name: 'Базовый',
      price: 0,
      feeRate: 0.1,
      perks: ['Комиссия площадки 10%', 'До 5 активных гигов', 'Базовый эскроу и арбитраж'],
    },
    {
      id: 'pro',
      name: 'PRO',
      price: 1990,
      feeRate: 0.05,
      perks: ['Сниженная комиссия 5%', '2 бесплатных буста гига/мес', 'Приоритет в арбитраже до 4 ч'],
    },
    {
      id: 'studio',
      name: 'Студия',
      price: 4990,
      feeRate: 0.03,
      perks: ['Минимальная комиссия 3%', 'Командные роли и субаккаунты', 'Выделение всех откликов в топе'],
    },
  ];

  const CMS_REQUIREMENTS = [
    { id: 'dual', label: 'Двойная модель: гиги + биржа проектов', active: true },
    { id: 'roles', label: '1 аккаунт = 2 роли (Заказчик / Исполнитель)', active: true },
    { id: 'escrow_ru', label: 'Единый баланс + Эскроу (ЮKassa / СБП)', active: true },
    { id: 'disputes', label: 'Дедлайны, автоприёмка и арбитраж', active: true },
    { id: 'billing', label: 'Подписки PRO, апсейлы и буст гигов', active: true },
    { id: 'referral', label: 'Реферальная программа с процентом', active: true },
  ];

  const CMS_STACKS = [
    {
      id: 'sharetribe',
      name: 'Sharetribe',
      subtitle: 'Облачный SaaS-движок маркетплейсов',
      recommended: false,
      timeline: '2–4 недели (MVP)',
      budget: 'От $299/мес + кастом UI',
      payments: 'Только Stripe Connect (нет РФ-карт и СБП)',
      scores: { dual: 55, roles: 70, escrow_ru: 15, disputes: 45, billing: 60, referral: 40 },
      pros: [
        'Быстрый старт каталога услуг и бронирований без бэкенда',
        'Готовый механизм транзакций и чатов для зарубежных рынков',
      ],
      cons: [
        'Нет нативной поддержки ЮKassa, Т-Банка, СБП и номинальных счетов РФ',
        'Тяжело объединить гиги, конкурсные тендеры и единый баланс',
      ],
    },
    {
      id: 'wp',
      name: 'WordPress + MicrojobEngine',
      subtitle: 'Коробочная тема и плагины на PHP',
      recommended: false,
      timeline: '4–6 недель',
      budget: 'Лицензия от $89 + доработки',
      payments: 'Через сторонние шлюзы, без полноценного эскроу',
      scores: { dual: 65, roles: 60, escrow_ru: 50, disputes: 55, billing: 65, referral: 75 },
      pros: [
        'Низкий порог входа и готовый UI для витрины микроуслуг',
        'Огромная экосистема плагинов под SEO, блог и рефералку',
      ],
      cons: [
        'Конфликты плагинов при совмещении гигов и биржи проектов',
        'Узкое горлышко БД, сложный биллинг и слабая безопасность кошелька',
      ],
    },
    {
      id: 'laravel',
      name: 'Laravel Marketplace',
      subtitle: 'Кастомный фундамент (Laravel 11 + Livewire/Vue + Redis)',
      recommended: true,
      timeline: '6–10 недель (MVP + Эскроу)',
      budget: 'Разовая разработка, 0% роялти SaaS',
      payments: 'Нативные ЮKassa, Т-Банк, СБП, номинальный счёт',
      scores: { dual: 100, roles: 100, escrow_ru: 100, disputes: 100, billing: 98, referral: 96 },
      pros: [
        '100% покрытие ТЗ: гиги + тендеры + единый кошелёк + 2 роли без костылей',
        'Атомарные транзакции БД (ledger), WebSockets для ЛС и таймеры автоприёмки',
      ],
      cons: [
        'Требует первоначального проектирования архитектуры и этапа разработки',
      ],
    },
  ];

  const CMS_TABLE_ROWS = [
    ['Двойная модель (гиги + тендеры)', 'Частично (нужен отдельный сервис)', 'Через 2 конфликтующих плагина', 'Единое ядро заказов и сделок'],
    ['1 пользователь = 2 роли', 'Базово, общий профиль ограничен', 'Переключение через хуки WP', 'Мгновенное переключение без релогина'],
    ['Единый баланс и эскроу РФ', 'Нет (только Stripe Connect)', 'Самописная обвязка, риски гонок', 'Двойная запись (Ledger) + ЮKassa / СБП'],
    ['Этапы, дедлайны и автоприёмка', 'Фиксированный сценарий сделки', 'Базовый статус «Завершён»', 'Гибкие milestones + очереди Redis'],
    ['Диспуты и кабинет арбитра', 'Ручная переписка в поддержке', 'Простые тикеты без заморозки', 'Заморозка таймера, вердикт 50/50, логи'],
    ['Подписки PRO и апсейлы', 'Внешние плагины биллинга', 'WooCommerce Subscriptions', 'Встроенный биллинг, комиссия по тарифу'],
    ['Личные сообщения и уведомления', 'Встроенные (без привязки к этапам)', 'Поллинг (нагрузка на сервер)', 'WebSockets (Reverb/Pusher) + контекст сделки'],
    ['Реферальная программа', 'Внешние трекеры', 'Отдельный плагин', 'Начисление % прямо на единый баланс'],
    ['Владение кодом и масштабирование', 'Vendor lock-in, тарифы SaaS', 'Тяжело масштабировать >50k юзеров', 'Полный контроль кода, горизонтальный рост'],
  ];

  const state = {
    role: 'buyer', // 'buyer' | 'freelancer'
    activeTab: 'gigs',
    planId: 'pro',
    balance: {
      available: 148500,
      referralPending: 18450,
    },
    gigFilter: {
      category: 'all',
      search: '',
      sort: 'featured',
    },
    projectFilter: {
      category: 'all',
      urgentOnly: false,
    },
    expandedProjectId: 'prj-101',
    selectedContractId: 'cnt-4821',
    activeDmThreadId: 'cnt-4821',
    disputeComposerOpen: false,
    cart: {
      gigId: null,
      tierIndex: 0,
      selectedUpsells: [],
    },
    referralCalc: {
      users: 28,
      turnover: 65000,
      rate: 0.045,
    },
    gigs: [
      {
        id: 'gig-1',
        category: 'design',
        title: 'Дизайн-система и личный кабинет SaaS в Figma',
        desc: 'Соберу UI-кит на автолейаутах, состояния всех форм, адаптив под мобильные экраны и передам токены разработке.',
        sellerName: 'Мария Соколова',
        sellerRole: 'Product Designer • PRO',
        avatar: AVATARS.maria,
        rating: 4.98,
        orders: 142,
        days: 4,
        basePrice: 18500,
        promoted: true,
        tiers: [
          { name: 'Базовый', desc: 'До 4 экранов + UI-кит', price: 18500, days: 4 },
          { name: 'Стандарт', desc: 'До 10 экранов + адаптив', price: 34000, days: 7 },
          { name: 'Бизнес', desc: 'Полный продукт + кликабельный прототип', price: 58000, days: 12 },
        ],
        upsells: [
          { id: 'u1', label: 'Экспресс-выполнение за 48 часов', price: 5500 },
          { id: 'u2', label: 'Тёмная тема и дизайн-токены JSON', price: 4200 },
          { id: 'u3', label: 'Интерактивный прототип для инвесторов', price: 3800 },
        ],
      },
      {
        id: 'gig-2',
        category: 'dev',
        title: 'Интеграция платежей ЮKassa, СБП и эскроу-логики',
        desc: 'Подключу приём платежей, вебхуки, идемпотентный биллинг и резервирование средств на Laravel или Node.js.',
        sellerName: 'Артём Волков',
        sellerRole: 'Backend Lead • 7 лет опыта',
        avatar: AVATARS.artem,
        rating: 4.95,
        orders: 89,
        days: 3,
        basePrice: 24000,
        promoted: true,
        tiers: [
          { name: 'Базовый', desc: 'Оплата картой + вебхуки', price: 24000, days: 3 },
          { name: 'Стандарт', desc: 'Эскроу-этапы + выплаты по СБП', price: 42000, days: 6 },
          { name: 'Бизнес', desc: 'Полный биллинг + подписки + чеки 54-ФЗ', price: 74000, days: 10 },
        ],
        upsells: [
          { id: 'u1', label: 'Автоматические чеки 54-ФЗ', price: 4500 },
          { id: 'u2', label: 'Нагрузочное тестирование и тесты', price: 6000 },
        ],
      },
      {
        id: 'gig-3',
        category: 'ai',
        title: 'AI-ассистент в Telegram и CRM для квалификации заявок',
        desc: 'Разверну умного бота с базой знаний, расчётом сметы и передачей горячих лидов в amoCRM или Битрикс24.',
        sellerName: 'Дмитрий Орлов',
        sellerRole: 'AI Automation Engineer',
        avatar: AVATARS.dmitry,
        rating: 4.92,
        orders: 64,
        days: 3,
        basePrice: 16000,
        promoted: false,
        tiers: [
          { name: 'Базовый', desc: 'Бот + база знаний (RAG)', price: 16000, days: 3 },
          { name: 'Стандарт', desc: 'Бот + интеграция с CRM', price: 29000, days: 5 },
          { name: 'Бизнес', desc: 'Омниканальность + аналитика диалогов', price: 49000, days: 9 },
        ],
        upsells: [
          { id: 'u1', label: 'Распознавание голосовых сообщений', price: 3200 },
          { id: 'u2', label: 'Деплой на ваш VPS с мониторингом', price: 4000 },
        ],
      },
      {
        id: 'gig-4',
        category: 'dev',
        title: 'Высокоскоростной лендинг с анимациями и SEO-базой',
        desc: 'Адаптивная вёрстка без тяжёлых конструкторов, оценка 95+ в Lighthouse, чистый код и подключение аналитики.',
        sellerName: 'Илья Громов',
        sellerRole: 'Frontend Developer',
        avatar: AVATARS.ilya,
        rating: 4.97,
        orders: 118,
        days: 2,
        basePrice: 14500,
        promoted: false,
        tiers: [
          { name: 'Базовый', desc: '1 страница до 6 экранов', price: 14500, days: 2 },
          { name: 'Стандарт', desc: 'До 10 экранов + калькулятор', price: 26000, days: 4 },
          { name: 'Бизнес', desc: 'Многостраничник + CMS админка', price: 46000, days: 8 },
        ],
        upsells: [
          { id: 'u1', label: 'Сдача за 24 часа (приоритет)', price: 4800 },
          { id: 'u2', label: 'Настройка целей Яндекс.Метрики', price: 2200 },
        ],
      },
      {
        id: 'gig-5',
        category: 'marketing',
        title: 'Запуск Яндекс.Директ и сквозная аналитика для B2B',
        desc: 'Соберу семантику, настрою поиск + РСЯ, подключу коллтрекинг и соберу дашборд окупаемости по сделкам.',
        sellerName: 'Елена Морозова',
        sellerRole: 'Performance Marketer',
        avatar: AVATARS.elena,
        rating: 4.91,
        orders: 77,
        days: 3,
        basePrice: 19000,
        promoted: false,
        tiers: [
          { name: 'Базовый', desc: 'Аудит и настройка 2 кампаний', price: 19000, days: 3 },
          { name: 'Стандарт', desc: 'Полный запуск + ведение 14 дней', price: 35000, days: 5 },
          { name: 'Бизнес', desc: 'Трафик + сквозная аналитика', price: 54000, days: 10 },
        ],
        upsells: [
          { id: 'u1', label: 'Пакет из 12 рекламных креативов', price: 3900 },
          { id: 'u2', label: 'Аудит конверсии посадочной', price: 2900 },
        ],
      },
      {
        id: 'gig-6',
        category: 'design',
        title: 'Упаковка бренда и презентация для маркетплейса',
        desc: 'Фирменный стиль, логотип, гайдлайн, шаблоны карточек и инвесторский pitch deck с чистой типографикой.',
        sellerName: 'Ксения Белова',
        sellerRole: 'Brand Designer',
        avatar: AVATARS.ksenia,
        rating: 4.96,
        orders: 93,
        days: 5,
        basePrice: 21500,
        promoted: false,
        tiers: [
          { name: 'Базовый', desc: 'Логотип + мини-гайд', price: 21500, days: 5 },
          { name: 'Стандарт', desc: 'Айдентика + 10 слайдов питча', price: 39000, days: 8 },
          { name: 'Бизнес', desc: 'Полный брендбук + носители', price: 68000, days: 14 },
        ],
        upsells: [
          { id: 'u1', label: 'Набор иконок и соцсетей', price: 4500 },
          { id: 'u2', label: 'Адаптация под тёмный фон', price: 2800 },
        ],
      },
    ],
    projects: [
      {
        id: 'prj-101',
        category: 'dev',
        title: 'Разработка MVP биржи фриланса: гиги + проекты + эскроу',
        desc: 'Нужен рабочий маркетплейс с двойной моделью (каталог микроуслуг и конкурсные заказы), переключением роли Заказчик/Исполнитель в одном аккаунте, единым балансом, диспутами и уведомлениями.',
        budget: 280000,
        deadlineDays: 35,
        urgent: true,
        verifiedPayment: true,
        clientName: 'Вячеслав К.',
        postedAgo: '2 часа назад',
        skills: ['Laravel', 'PostgreSQL', 'ЮKassa Эскроу', 'WebSockets'],
        bids: [
          {
            id: 'bid-1',
            author: 'Артём Волков',
            avatar: AVATARS.artem,
            rating: 4.95,
            price: 265000,
            days: 32,
            highlighted: true,
            text: 'Реализовывал 2 маркетплейса на Laravel 11 + Livewire с двойной записью баланса (ledger) и арбитражем. Готов разбить работу на 3 прозрачных этапа в эскроу.',
          },
          {
            id: 'bid-2',
            author: 'Илья Громов',
            avatar: AVATARS.ilya,
            rating: 4.97,
            price: 290000,
            days: 30,
            highlighted: false,
            text: 'Предлагаю архитектуру Laravel API + Vue 3 SPA с мгновенным переключением ролей, WebSockets-чатом и админкой арбитра.',
          },
        ],
      },
      {
        id: 'prj-102',
        category: 'design',
        title: 'Редизайн мобильного кабинета и воронки оплаты эскроу',
        desc: 'Требуется переработать экран оформления сделки, карточку этапа с таймером дедлайна и сценарий открытия диспута, чтобы снизить отказы на мобильных устройствах.',
        budget: 85000,
        deadlineDays: 12,
        urgent: true,
        verifiedPayment: true,
        clientName: 'Ольга Т.',
        postedAgo: '5 часов назад',
        skills: ['Figma', 'UX-исследование', 'Design System', 'Mobile'],
        bids: [
          {
            id: 'bid-3',
            author: 'Мария Соколова',
            avatar: AVATARS.maria,
            rating: 4.98,
            price: 78000,
            days: 10,
            highlighted: true,
            text: 'Сделаю аудит текущей воронки, соберу кликабельный прототип для iOS/Android и передам компоненты с состояниями ошибок и споров.',
          },
        ],
      },
      {
        id: 'prj-103',
        category: 'ai',
        title: 'Автоматический скоринг откликов и антифрод чата на LLM',
        desc: 'Нужен сервис, который помечает подозрительные попытки увести оплату за пределы биржи, а заказчику подсвечивает 3 наиболее релевантных отклика.',
        budget: 145000,
        deadlineDays: 18,
        urgent: false,
        verifiedPayment: true,
        clientName: 'Сергей Д.',
        postedAgo: 'Вчера',
        skills: ['Python', 'FastAPI', 'LLM', 'Anti-fraud'],
        bids: [
          {
            id: 'bid-4',
            author: 'Дмитрий Орлов',
            avatar: AVATARS.dmitry,
            rating: 4.92,
            price: 138000,
            days: 16,
            highlighted: false,
            text: 'Построю гибридный классификатор (правила + лёгкая модель) с задержкой <180 мс и панелью разбора инцидентов для модераторов.',
          },
        ],
      },
      {
        id: 'prj-104',
        category: 'marketing',
        title: 'Привлечение первых 500 исполнителей и запуск рефералки',
        desc: 'Нужна стратегия посевов в профильных Telegram-каналах, настройка реферальных лендингов и воронка активации первого гига.',
        budget: 95000,
        deadlineDays: 20,
        urgent: false,
        verifiedPayment: true,
        clientName: 'Анна Р.',
        postedAgo: 'Вчера',
        skills: ['Telegram Ads', 'Реферальный маркетинг', 'Аналитика'],
        bids: [],
      },
      {
        id: 'prj-105',
        category: 'dev',
        title: 'Аудит производительности и переход с WordPress на Laravel',
        desc: 'Текущая биржа на MicrojobEngine тормозит при 4 000 пользователей. Нужен план бесшовной миграции базы сделок и балансов без простоя.',
        budget: 190000,
        deadlineDays: 25,
        urgent: false,
        verifiedPayment: true,
        clientName: 'Павел Н.',
        postedAgo: '2 дня назад',
        skills: ['Migration', 'Laravel', 'MySQL', 'Zero-downtime'],
        bids: [
          {
            id: 'bid-5',
            author: 'Артём Волков',
            avatar: AVATARS.artem,
            rating: 4.95,
            price: 185000,
            days: 22,
            highlighted: false,
            text: 'Напишу идемпотентные миграторы пользователей, балансов и истории заказов с полной сверкой сумм до переключения DNS.',
          },
        ],
      },
    ],
    contracts: [
      {
        id: 'cnt-4821',
        code: '#4821',
        title: 'Редизайн личного кабинета SaaS + дизайн-система',
        type: 'Гиг • Стандарт + 1 апсейл',
        counterpartyBuyer: 'Вы (Заказчик)',
        counterpartyFreelancer: 'Мария Соколова',
        avatar: AVATARS.maria,
        deadlineText: 'Автоприёмка через 18ч 42м',
        status: 'review', // 'active' | 'review' | 'dispute' | 'completed'
        disputeReason: '',
        milestones: [
          { id: 'm1', title: 'Аудит UX и прототип ключевых экранов', amount: 18000, due: 'Сдан 02.12', status: 'released' },
          { id: 'm2', title: 'UI-кит, адаптив и экран эскроу', amount: 28000, due: 'На проверке • до 07.12', status: 'review' },
          { id: 'm3', title: 'Передача токенов и ревью вёрстки', amount: 18000, due: 'Дедлайн 11.12', status: 'funded' },
        ],
        logs: [
          { time: 'Сегодня, 14:20', text: 'Мария Соколова загрузила макеты этапа 2 на проверку (Figma + PDF)' },
          { time: '02.12, 18:05', text: 'Этап 1 принят заказчиком — выплачено 18 000 ₽ из эскроу' },
          { time: '29.11, 11:40', text: 'Заказчик зарезервировал 64 000 ₽ на эскроу-счёте сделки' },
        ],
      },
      {
        id: 'cnt-4796',
        code: '#4796',
        title: 'Интеграция ЮKassa, СБП и вебхуков биллинга',
        type: 'Проект • Тендер',
        counterpartyBuyer: 'Вы (Заказчик)',
        counterpartyFreelancer: 'Артём Волков',
        avatar: AVATARS.artem,
        deadlineText: 'До сдачи 2д 06ч',
        status: 'active',
        disputeReason: '',
        milestones: [
          { id: 'm1', title: 'Схема транзакций и тестовый шлюз', amount: 20000, due: 'Сдан 04.12', status: 'released' },
          { id: 'm2', title: 'Боевой приём СБП и заморозка этапов', amount: 36000, due: 'В работе • до 09.12', status: 'funded' },
        ],
        logs: [
          { time: '04.12, 16:12', text: 'Этап 1 оплачен из эскроу — 20 000 ₽' },
          { time: '01.12, 09:30', text: 'Сделка открыта по итогам отклика на бирже проектов' },
        ],
      },
      {
        id: 'cnt-4752',
        code: '#4752',
        title: 'AI-бот квалификации заявок с интеграцией CRM',
        type: 'Гиг • Базовый',
        counterpartyBuyer: 'Вы (Заказчик)',
        counterpartyFreelancer: 'Дмитрий Орлов',
        avatar: AVATARS.dmitry,
        deadlineText: 'Таймер заморожен (Арбитраж)',
        status: 'dispute',
        disputeReason: 'Задержка интеграции с вебхуком amoCRM на 2 дня относительно ТЗ.',
        milestones: [
          { id: 'm1', title: 'Разработка сценария и базы знаний', amount: 16000, due: 'Спор открыт 05.12', status: 'dispute' },
        ],
        logs: [
          { time: '05.12, 19:10', text: 'Открыт диспут — арбитр подключился к чату сделки' },
          { time: '01.12, 13:15', text: 'Средства 16 000 ₽ заблокированы в эскроу' },
        ],
      },
    ],
    dms: {
      'cnt-4821': {
        peerName: 'Мария Соколова',
        avatar: AVATARS.maria,
        dealLabel: 'Сделка #4821 • Эскроу 46 000 ₽ (остаток)',
        unread: 1,
        messages: [
          { from: 'peer', text: 'Добрый день! Выгрузила финальный UI-кит и мобильный экран эскроу в Figma. Проверьте, пожалуйста, этап 2.', time: '14:20' },
          { from: 'me', text: 'Спасибо, смотрю прямо сейчас. Кнопка открытия диспута и таймер читаются отлично.', time: '14:26' },
          { from: 'peer', text: 'Отлично! Если всё ок, можно нажать «Принять и выплатить» — сразу перейду к токенам 3-го этапа.', time: '14:29' },
        ],
      },
      'cnt-4796': {
        peerName: 'Артём Волков',
        avatar: AVATARS.artem,
        dealLabel: 'Сделка #4796 • Эскроу 36 000 ₽',
        unread: 1,
        messages: [
          { from: 'peer', text: 'Вебхуки ЮKassa на стейджинге проходят идемпотентно. Завтра покажу тест автоприёмки.', time: 'Вчера, 19:05' },
        ],
      },
      'cnt-4752': {
        peerName: 'Дмитрий Орлов + Арбитр',
        avatar: AVATARS.dmitry,
        dealLabel: 'Сделка #4752 • Арбитраж • 16 000 ₽',
        unread: 0,
        messages: [
          { from: 'system', text: 'Арбитр #14 подключился. Автоприёмка остановлена до вынесения решения.' },
          { from: 'peer', text: 'Фикс вебхука готов на 90%, предлагаю либо 24 часа на доработку, либо компромисс 50/50.', time: 'Вчера, 20:14' },
        ],
      },
    },
    notifications: [
      {
        id: 'n-1',
        unread: true,
        tab: 'escrow',
        contractId: 'cnt-4821',
        title: 'Сдан этап 2 по сделке #4821',
        desc: 'Мария Соколова отправила результат на проверку. До автоприёмки 18ч 42м.',
        time: '12 мин назад',
      },
      {
        id: 'n-2',
        unread: true,
        tab: 'projects',
        title: 'Новый отклик на проект «MVP биржи фриланса»',
        desc: 'Артём Волков предложил 265 000 ₽ и срок 32 дня (выделенный отклик).',
        time: '1 час назад',
      },
      {
        id: 'n-3',
        unread: true,
        tab: 'escrow',
        contractId: 'cnt-4752',
        title: 'Арбитр запросил подтверждение по #4752',
        desc: 'Выберите компромисс 50/50 или продление срока в трекере диспута.',
        time: '3 часа назад',
      },
    ],
    transactions: [
      { time: 'Сегодня, 11:05', label: 'Реферальное начисление (4.5%)', amount: '+4 250 ₽', kind: 'in' },
      { time: '04.12, 16:12', label: 'Выплата этапа 1 по сделке #4796', amount: '-20 000 ₽', kind: 'out' },
      { time: '02.12, 18:05', label: 'Выплата этапа 1 по сделке #4821', amount: '-18 000 ₽', kind: 'out' },
      { time: '29.11, 10:15', label: 'Пополнение единого счёта (СБП)', amount: '+150 000 ₽', kind: 'in' },
    ],
  };

  // Utility helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRub(num) {
    return `${Math.round(num).toLocaleString('ru-RU')} ₽`;
  }

  function getActivePlan() {
    return PLANS.find((p) => p.id === state.planId) || PLANS[1];
  }

  function getTotalEscrowLocked() {
    let total = 0;
    for (const c of state.contracts) {
      for (const m of c.milestones) {
        if (m.status !== 'released' && m.status !== 'refunded') {
          total += m.amount;
        }
      }
    }
    return total;
  }

  function getUnreadNotifCount() {
    return state.notifications.filter((n) => n.unread).length;
  }

  function getUnreadDmCount() {
    return Object.values(state.dms).reduce((sum, t) => sum + (t.unread || 0), 0);
  }

  function showToast(message, tone = 'emerald') {
    const stack = document.getElementById('toastStack');
    const el = document.createElement('div');
    el.className = `toast ${tone === 'amber' ? 'is-amber' : tone === 'rose' ? 'is-rose' : ''}`;
    el.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
    stack.appendChild(el);
    window.setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(6px)';
      el.style.transition = 'opacity 200ms ease, transform 200ms ease';
      window.setTimeout(() => el.remove(), 220);
    }, 3400);
  }

  function pushNotification(title, desc, tab = 'escrow', contractId = null) {
    state.notifications.unshift({
      id: `n-${Date.now()}`,
      unread: true,
      tab,
      contractId,
      title,
      desc,
      time: 'Только что',
    });
    renderHeaderMetrics();
    renderNotifications();
  }

  function updateNavIndicator() {
    const nav = document.getElementById('desktopNav');
    const indicator = document.getElementById('navIndicator');
    if (!nav || !indicator) return;
    const activeBtn = nav.querySelector('.nav-tab.is-active');
    if (!activeBtn) return;
    const navRect = nav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (btnRect.width === 0) return;
    indicator.style.width = `${btnRect.width}px`;
    indicator.style.transform = `translateX(${btnRect.left - navRect.left - 4}px)`;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-tab[data-tab]').forEach((btn) => {
      const isActive = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', isActive);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `panel-${tabName}`);
    });
    window.requestAnimationFrame(updateNavIndicator);
  }

  function setRole(role) {
    state.role = role;
    document.querySelectorAll('.role-btn[data-role]').forEach((btn) => {
      const active = btn.dataset.role === role;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    renderHero();
    renderGigs();
    renderProjects();
    renderEscrow();
    showToast(
      role === 'buyer'
        ? 'Активен режим Заказчика: доступны заказы гигов, найм и выплата этапов'
        : 'Активен режим Исполнителя: доступны подача откликов, буст гигов и сдача работ',
      'emerald'
    );
  }

  // Renderers
  function renderHeaderMetrics() {
    const plan = getActivePlan();
    const escrowLocked = getTotalEscrowLocked();
    document.getElementById('headerBalance').textContent = formatRub(state.balance.available);
    document.getElementById('metricAvailable').textContent = formatRub(state.balance.available);
    document.getElementById('metricEscrow').textContent = formatRub(escrowLocked);
    document.getElementById('metricReferral').textContent = formatRub(state.balance.referralPending);
    document.getElementById('heroPlanChip').textContent = `Тариф ${plan.name} • Комиссия ${Math.round(plan.feeRate * 100)}%`;

    document.getElementById('navGigsCount').textContent = String(state.gigs.length);
    document.getElementById('navProjectsCount').textContent = String(state.projects.length);
    document.getElementById('navEscrowCount').textContent = String(state.contracts.length);

    const notifCount = getUnreadNotifCount();
    const notifBadge = document.getElementById('notifBadge');
    notifBadge.textContent = String(notifCount);
    notifBadge.classList.toggle('is-zero', notifCount === 0);

    const dmCount = getUnreadDmCount();
    const dmBadge = document.getElementById('dmBadge');
    dmBadge.textContent = String(dmCount);
    dmBadge.classList.toggle('is-zero', dmCount === 0);

    const claimVal = document.getElementById('claimReferralVal');
    if (claimVal) {
      claimVal.textContent = formatRub(state.balance.referralPending);
    }
    const claimBtn = document.getElementById('claimReferralBtn');
    if (claimBtn) {
      claimBtn.disabled = state.balance.referralPending <= 0;
      claimBtn.style.opacity = state.balance.referralPending <= 0 ? '0.55' : '1';
    }
  }

  function renderHero() {
    const isBuyer = state.role === 'buyer';
    document.getElementById('heroRoleLabel').textContent = isBuyer
      ? 'Единый аккаунт • Режим заказчика'
      : 'Единый аккаунт • Режим исполнителя';

    document.getElementById('heroTitle').innerHTML = isBuyer
      ? 'Гиги по фикс-цене и проекты<br><span class="hero-title-muted">с безопасным эскроу</span>'
      : 'Продавайте пакеты услуг и<br><span class="hero-title-muted">побеждайте в тендерах</span>';

    document.getElementById('heroSub').textContent = isBuyer
      ? 'Покупайте готовые микроуслуги с доп-опциями или собирайте отклики на тендер. Один аккаунт, общий кошелёк, поэтапные дедлайны и встроенный арбитраж.'
      : 'Размещайте гиги с апсейлами, выделяйте отклики на проектах, получайте гарантированные выплаты по этапам и выводите средства с единого баланса.';

    document.getElementById('heroPrimaryCtaText').textContent = isBuyer ? 'Опубликовать проект' : 'Создать новый гиг';
    document.getElementById('heroSecondaryCtaText').textContent = isBuyer ? 'Выбрать гиг в каталоге' : 'Найти заказы на бирже';
    document.getElementById('metricBalanceAction').textContent = isBuyer ? 'Пополнить счёт' : 'Вывести на карту / СБП';

    renderActiveContractCard();
    renderHeaderMetrics();
  }

  function renderActiveContractCard() {
    const card = document.getElementById('activeContractCard');
    const contract = state.contracts.find((c) => c.id === state.selectedContractId) || state.contracts[0];
    if (!contract) return;

    const locked = contract.milestones
      .filter((m) => m.status !== 'released' && m.status !== 'refunded')
      .reduce((acc, m) => acc + m.amount, 0);

    const reviewMilestone = contract.milestones.find((m) => m.status === 'review');
    const fundedMilestone = contract.milestones.find((m) => m.status === 'funded');

    let statusPillClass = 'is-emerald';
    let statusText = 'В работе';
    if (contract.status === 'review') {
      statusPillClass = '';
      statusText = 'Этап на проверке';
    } else if (contract.status === 'dispute') {
      statusPillClass = 'is-rose';
      statusText = 'Открыт диспут';
    } else if (contract.status === 'completed') {
      statusPillClass = 'is-emerald';
      statusText = 'Сделка завершена';
    }

    const barsHtml = contract.milestones
      .map((m) => {
        const cls =
          m.status === 'released'
            ? 'is-done'
            : m.status === 'review'
            ? 'is-review'
            : m.status === 'dispute'
            ? 'is-dispute'
            : 'is-active';
        return `<span class="milestone-bar ${cls}" title="${escapeHtml(m.title)}"></span>`;
      })
      .join('');

    const isBuyer = state.role === 'buyer';
    let primaryBtnHtml = '';
    if (contract.status === 'dispute') {
      primaryBtnHtml = `<button type="button" class="btn btn-white btn-sm" data-hero-action="open-escrow">Перейти к арбитражу</button>`;
    } else if (isBuyer && reviewMilestone) {
      primaryBtnHtml = `<button type="button" class="btn btn-white btn-sm" data-hero-action="release-review">Принять этап • ${formatRub(reviewMilestone.amount)}</button>`;
    } else if (!isBuyer && fundedMilestone) {
      primaryBtnHtml = `<button type="button" class="btn btn-white btn-sm" data-hero-action="submit-stage">Сдать этап на проверку</button>`;
    } else {
      primaryBtnHtml = `<button type="button" class="btn btn-white btn-sm" data-hero-action="open-escrow">Открыть трекер этапов</button>`;
    }

    const doneCount = contract.milestones.filter((m) => m.status === 'released').length;

    card.innerHTML = `
      <div>
        <div class="contract-top">
          <span class="contract-id-pill">АКТИВНЫЙ КОНТРАКТ ${escapeHtml(contract.code)}</span>
          <span class="deadline-pill ${statusPillClass}">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
            <span>${escapeHtml(contract.deadlineText)}</span>
          </span>
        </div>
        <h2 class="contract-title" style="margin-top: 14px;">${escapeHtml(contract.title)}</h2>
      </div>

      <div class="contract-counterparty">
        <div class="person-row">
          <img class="person-avatar" src="${escapeHtml(contract.avatar)}" alt="${escapeHtml(contract.counterpartyFreelancer)}" width="36" height="36">
          <div class="person-meta">
            <div class="person-name">${escapeHtml(isBuyer ? contract.counterpartyFreelancer : 'Заказчик: Вячеслав К.')}</div>
            <div class="person-role">${escapeHtml(contract.type)} • ${escapeHtml(statusText)}</div>
          </div>
        </div>
        <div class="contract-sum">
          <div class="contract-sum-val tabular">${formatRub(locked)}</div>
          <div class="contract-sum-label">В защите эскроу</div>
        </div>
      </div>

      <div class="milestone-mini">
        <div class="milestone-mini-head">
          <span>Прогресс этапов</span>
          <strong class="tabular">${doneCount} из ${contract.milestones.length} выплачено</strong>
        </div>
        <div class="milestone-bars" style="grid-template-columns: repeat(${Math.max(1, contract.milestones.length)}, 1fr);">${barsHtml}</div>
      </div>

      <div class="contract-actions">
        ${primaryBtnHtml}
        <button type="button" class="btn btn-dark-ghost btn-sm" data-hero-action="open-dm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          <span>Чат сделки</span>
        </button>
      </div>
    `;
  }

  function renderGigs() {
    const grid = document.getElementById('gigsGrid');
    const q = state.gigFilter.search.trim().toLowerCase();
    let list = state.gigs.filter((g) => {
      if (state.gigFilter.category !== 'all' && g.category !== state.gigFilter.category) return false;
      if (q && !(`${g.title} ${g.desc} ${g.sellerName}`.toLowerCase().includes(q))) return false;
      return true;
    });

    if (state.gigFilter.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.basePrice - b.basePrice);
    } else if (state.gigFilter.sort === 'days-asc') {
      list = [...list].sort((a, b) => a.days - b.days);
    } else {
      list = [...list].sort((a, b) => Number(b.promoted) - Number(a.promoted) || b.rating - a.rating);
    }

    if (list.length === 0) {
      grid.innerHTML = `<div class="card" style="grid-column: 1 / -1; text-align: center; padding: 36px;">
        <strong>По вашему запросу гиги не найдены.</strong>
        <p style="color: var(--ink-secondary); margin: 6px 0 0;">Сбросьте фильтр категории или измените поисковый запрос.</p>
      </div>`;
      return;
    }

    const isBuyer = state.role === 'buyer';
    grid.innerHTML = list
      .map((gig) => {
        const actionBtn = isBuyer
          ? `<button type="button" class="btn btn-primary btn-sm" data-open-cart="${escapeHtml(gig.id)}">Заказать с опциями</button>`
          : gig.promoted
          ? `<span class="status-chip is-emerald">Продвинут в топе</span>`
          : `<button type="button" class="btn btn-secondary btn-sm" data-boost-gig="${escapeHtml(gig.id)}">Буст в топ • 1 200 ₽</button>`;

        return `
          <article class="card gig-card ${gig.promoted ? 'is-promoted' : ''}">
            <div>
              <div class="gig-top-meta">
                <span class="category-tag">${escapeHtml(CATEGORY_LABELS[gig.category] || 'Услуга')}</span>
                ${
                  gig.promoted
                    ? `<span class="promo-tag">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z"/></svg>
                        Топ выдачи
                      </span>`
                    : `<span class="mini-pill tabular">Срок от ${gig.days} дн.</span>`
                }
              </div>
              <h3 class="gig-title" style="margin-top: 12px;">${escapeHtml(gig.title)}</h3>
              <p class="gig-desc">${escapeHtml(gig.desc)}</p>
            </div>

            <div>
              <div class="gig-upsell-preview" style="margin-bottom: 12px;">
                <span class="mini-pill">3 тарифа</span>
                <span class="mini-pill">+${gig.upsells.length} доп-опции</span>
                <span class="mini-pill">Эскроу 100%</span>
              </div>

              <div class="gig-seller">
                <div class="seller-info">
                  <img class="seller-avatar" src="${escapeHtml(gig.avatar)}" alt="${escapeHtml(gig.sellerName)}" width="32" height="32">
                  <div>
                    <div class="seller-name">${escapeHtml(gig.sellerName)}</div>
                    <div class="seller-sub">${escapeHtml(gig.sellerRole)} • ${gig.orders} сделок</div>
                  </div>
                </div>
                <span class="rating-pill tabular">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ${gig.rating.toFixed(2)}
                </span>
              </div>

              <div class="gig-footer" style="margin-top: 12px;">
                <div class="price-block">
                  <span class="price-label">Базовый пакет</span>
                  <span class="price-value tabular">${formatRub(gig.basePrice)}</span>
                </div>
                ${actionBtn}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderProjects() {
    const container = document.getElementById('projectsList');
    const list = state.projects.filter((p) => {
      if (state.projectFilter.category !== 'all' && p.category !== state.projectFilter.category) return false;
      if (state.projectFilter.urgentOnly && !p.urgent) return false;
      return true;
    });

    if (list.length === 0) {
      container.innerHTML = `<div class="card" style="text-align: center; padding: 36px;">
        <strong>Подходящих проектов пока нет.</strong>
        <p style="color: var(--ink-secondary); margin: 6px 0 0;">Снимите фильтр срочности или опубликуйте новую задачу.</p>
      </div>`;
      return;
    }

    const isBuyer = state.role === 'buyer';
    container.innerHTML = list
      .map((prj) => {
        const isOpen = state.expandedProjectId === prj.id;
        const bidsHtml = prj.bids.length
          ? prj.bids
              .map(
                (b) => `
                  <div class="bid-item ${b.highlighted ? 'is-highlighted' : ''}">
                    <div class="bid-head">
                      <div class="seller-info">
                        <img class="seller-avatar" src="${escapeHtml(b.avatar)}" alt="${escapeHtml(b.author)}" width="30" height="30">
                        <div>
                          <div class="seller-name">
                            ${escapeHtml(b.author)}
                            ${b.highlighted ? '<span class="promo-tag">Выделен</span>' : ''}
                          </div>
                          <div class="seller-sub tabular">Рейтинг ${b.rating.toFixed(2)} • Срок ${b.days} дн.</div>
                        </div>
                      </div>
                      <div style="display: flex; align-items: center; gap: 10px;">
                        <span class="bid-price tabular">${formatRub(b.price)}</span>
                        ${
                          isBuyer
                            ? `<button type="button" class="btn btn-primary btn-sm" data-hire-bid="${escapeHtml(prj.id)}:${escapeHtml(b.id)}">Нанять в эскроу</button>`
                            : ''
                        }
                      </div>
                    </div>
                    <p class="bid-text">${escapeHtml(b.text)}</p>
                  </div>
                `
              )
              .join('')
          : `<div class="bid-item"><p class="bid-text">Откликов пока нет — станьте первым кандидатом.</p></div>`;

        const bidFormHtml = `
          <form class="bid-form" data-bid-form="${escapeHtml(prj.id)}">
            <h4>Отправить отклик на проект</h4>
            <div class="form-grid-2">
              <label class="field-group">
                <span class="field-label">Ваша цена (₽)</span>
                <input type="number" name="price" class="input-field tabular" min="5000" step="1000" value="${Math.round(prj.budget * 0.92)}" required>
              </label>
              <label class="field-group">
                <span class="field-label">Срок (дней)</span>
                <input type="number" name="days" class="input-field tabular" min="1" max="120" value="${Math.max(2, prj.deadlineDays - 2)}" required>
              </label>
            </div>
            <label class="field-group">
              <span class="field-label">Сопроводительное письмо и план этапов</span>
              <textarea name="text" class="textarea-field" rows="3" required placeholder="Опишите релевантный опыт, стек и разбивку на этапы эскроу..."></textarea>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" name="highlight">
              <span>Выделить отклик в топе списка (+350 ₽ с единого баланса)</span>
            </label>
            <button type="submit" class="btn btn-dark btn-sm">Отправить отклик</button>
          </form>
        `;

        return `
          <article class="card project-card">
            <div class="project-head">
              <div>
                <div class="pill-group">
                  <span class="category-tag">${escapeHtml(CATEGORY_LABELS[prj.category] || 'Проект')}</span>
                  ${prj.urgent ? '<span class="status-chip is-amber"><span class="status-dot"></span>Срочный запуск</span>' : ''}
                  ${prj.verifiedPayment ? '<span class="status-chip is-emerald"><span class="status-dot"></span>Платёж верифицирован</span>' : ''}
                </div>
                <h3 class="project-title">${escapeHtml(prj.title)}</h3>
                <p class="project-desc">${escapeHtml(prj.desc)}</p>
              </div>
              <div class="project-budget-box">
                <div class="project-budget tabular">до ${formatRub(prj.budget)}</div>
                <div class="project-deadline tabular">Дедлайн: ${prj.deadlineDays} дн.</div>
              </div>
            </div>

            <div class="project-tags">
              ${prj.skills.map((s) => `<span class="mini-pill">${escapeHtml(s)}</span>`).join('')}
            </div>

            <div class="project-footer">
              <div class="project-stats">
                <span class="project-stat-item">Заказчик: <strong>${escapeHtml(prj.clientName)}</strong></span>
                <span class="project-stat-item tabular">Откликов: <strong>${prj.bids.length}</strong></span>
                <span class="project-stat-item">${escapeHtml(prj.postedAgo)}</span>
              </div>
              <button type="button" class="btn ${isOpen ? 'btn-secondary' : 'btn-primary'} btn-sm" data-toggle-project="${escapeHtml(prj.id)}">
                ${isOpen ? 'Скрыть отклики' : isBuyer ? `Смотреть отклики (${prj.bids.length})` : `Откликнуться (${prj.bids.length})`}
              </button>
            </div>

            ${
              isOpen
                ? `<div class="project-drawer">
                    <div class="bids-list">
                      <div class="field-label">Предложения исполнителей (${prj.bids.length})</div>
                      ${bidsHtml}
                    </div>
                    ${bidFormHtml}
                  </div>`
                : ''
            }
          </article>
        `;
      })
      .join('');
  }

  function renderEscrow() {
    const listEl = document.getElementById('escrowContractsList');
    const detailEl = document.getElementById('escrowDetailPanel');

    const selected = state.contracts.find((c) => c.id === state.selectedContractId) || state.contracts[0];
    if (!selected) return;
    state.selectedContractId = selected.id;

    listEl.innerHTML = state.contracts
      .map((c) => {
        const total = c.milestones.reduce((s, m) => s + m.amount, 0);
        let badgeClass = 'is-accent';
        let badgeLabel = 'В работе';
        if (c.status === 'review') {
          badgeClass = 'is-amber';
          badgeLabel = 'На проверке';
        } else if (c.status === 'dispute') {
          badgeClass = 'is-rose';
          badgeLabel = 'Арбитраж';
        } else if (c.status === 'completed') {
          badgeClass = 'is-emerald';
          badgeLabel = 'Завершён';
        }
        return `
          <button type="button" class="contract-list-item ${c.id === selected.id ? 'is-selected' : ''}" data-select-contract="${escapeHtml(c.id)}">
            <div class="contract-list-top">
              <span class="mini-pill tabular">${escapeHtml(c.code)}</span>
              <span class="status-chip ${badgeClass}"><span class="status-dot"></span>${badgeLabel}</span>
            </div>
            <div class="contract-list-title">${escapeHtml(c.title)}</div>
            <div class="contract-list-meta">
              <span>${escapeHtml(c.counterpartyFreelancer)}</span>
              <strong class="tabular">${formatRub(total)}</strong>
            </div>
          </button>
        `;
      })
      .join('');

    const totalSum = selected.milestones.reduce((s, m) => s + m.amount, 0);
    const releasedSum = selected.milestones.filter((m) => m.status === 'released').reduce((s, m) => s + m.amount, 0);
    const lockedSum = selected.milestones
      .filter((m) => m.status !== 'released' && m.status !== 'refunded')
      .reduce((s, m) => s + m.amount, 0);
    const isBuyer = state.role === 'buyer';

    const milestonesHtml = selected.milestones
      .map((m) => {
        let chipHtml = '<span class="status-chip is-accent">В эскроу</span>';
        let actionHtml = '';
        if (m.status === 'released') {
          chipHtml = '<span class="status-chip is-emerald"><span class="status-dot"></span>Выплачен</span>';
        } else if (m.status === 'refunded') {
          chipHtml = '<span class="status-chip">Возврат 50/50</span>';
        } else if (m.status === 'dispute') {
          chipHtml = '<span class="status-chip is-rose"><span class="status-dot"></span>Спор заморожен</span>';
        } else if (m.status === 'review') {
          chipHtml = '<span class="status-chip is-amber"><span class="status-dot"></span>На проверке</span>';
          if (isBuyer) {
            actionHtml = `<button type="button" class="btn btn-primary btn-sm" data-release-ms="${escapeHtml(selected.id)}:${escapeHtml(m.id)}">Принять и выплатить</button>`;
          }
        } else if (m.status === 'funded') {
          if (!isBuyer) {
            actionHtml = `<button type="button" class="btn btn-dark btn-sm" data-submit-ms="${escapeHtml(selected.id)}:${escapeHtml(m.id)}">Сдать на проверку</button>`;
          } else {
            actionHtml = `<button type="button" class="btn btn-secondary btn-sm" data-release-ms="${escapeHtml(selected.id)}:${escapeHtml(m.id)}">Выплатить досрочно</button>`;
          }
        }

        return `
          <div class="milestone-row ${m.status === 'dispute' ? 'is-disputed' : m.status === 'released' ? 'is-released' : ''}">
            <div class="milestone-info">
              <span class="milestone-title">${escapeHtml(m.title)}</span>
              <span class="milestone-sub">${escapeHtml(m.due)}</span>
            </div>
            <div class="milestone-right">
              <span class="milestone-amount tabular">${formatRub(m.amount)}</span>
              ${chipHtml}
              ${actionHtml}
            </div>
          </div>
        `;
      })
      .join('');

    let disputeSectionHtml = '';
    if (selected.status === 'dispute') {
      disputeSectionHtml = `
        <div class="dispute-box">
          <h4>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
            <span>Активный арбитраж — таймер автоприёмки остановлен</span>
          </h4>
          <p style="margin: 0; font-size: 13.5px; color: var(--ink-primary);">Причина: ${escapeHtml(selected.disputeReason)}</p>
          <div class="pill-group">
            <button type="button" class="btn btn-dark btn-sm" data-resolve-dispute="split">Компромисс 50/50 (вернуть половину)</button>
            <button type="button" class="btn btn-secondary btn-sm" data-resolve-dispute="release">Снять спор и выплатить этап</button>
          </div>
        </div>
      `;
    } else if (state.disputeComposerOpen && selected.status !== 'completed') {
      disputeSectionHtml = `
        <form class="dispute-box" id="disputeForm">
          <h4>Открытие диспута с заморозкой эскроу</h4>
          <label class="field-group">
            <span class="field-label">Причина обращения к арбитру</span>
            <select name="reasonType" class="select-field" style="border-radius: 10px;">
              <option value="Нарушение согласованного дедлайна этапа">Нарушение согласованного дедлайна этапа</option>
              <option value="Результат не соответствует пунктам ТЗ">Результат не соответствует пунктам ТЗ</option>
              <option value="Исполнитель не выходит на связь более 24 часов">Исполнитель не выходит на связь более 24 часов</option>
            </select>
          </label>
          <label class="field-group">
            <span class="field-label">Комментарий и ссылки на факты в чате</span>
            <textarea name="reasonText" class="textarea-field" rows="2" required placeholder="Укажите детали расхождения по этапу..."></textarea>
          </label>
          <div class="pill-group">
            <button type="submit" class="btn btn-danger-soft btn-sm">Заморозить эскроу и вызвать арбитра</button>
            <button type="button" class="btn btn-ghost btn-sm" id="cancelDisputeBtn">Отмена</button>
          </div>
        </form>
      `;
    }

    detailEl.innerHTML = `
      <div class="contract-list-top" style="flex-wrap: wrap;">
        <div>
          <span class="category-tag">${escapeHtml(selected.code)} • ${escapeHtml(selected.type)}</span>
          <h3 class="project-title" style="margin: 8px 0 2px;">${escapeHtml(selected.title)}</h3>
          <span class="seller-sub">${escapeHtml(selected.deadlineText)} • Исполнитель: ${escapeHtml(selected.counterpartyFreelancer)}</span>
        </div>
        <div class="pill-group">
          <button type="button" class="btn btn-secondary btn-sm" data-open-dm-thread="${escapeHtml(selected.id)}">Чат сделки</button>
          ${
            selected.status !== 'dispute' && selected.status !== 'completed'
              ? `<button type="button" class="btn btn-danger-soft btn-sm" id="openDisputeComposerBtn">Открыть диспут</button>`
              : ''
          }
        </div>
      </div>

      <div class="escrow-summary-bar">
        <div>
          <div class="price-label">Бюджет контракта</div>
          <div class="metric-value tabular">${formatRub(totalSum)}</div>
        </div>
        <div>
          <div class="price-label">Выплачено</div>
          <div class="metric-value tabular" style="color: var(--emerald-ink);">${formatRub(releasedSum)}</div>
        </div>
        <div>
          <div class="price-label">Заморожено в эскроу</div>
          <div class="metric-value tabular" style="color: var(--accent);">${formatRub(lockedSum)}</div>
        </div>
      </div>

      <div class="milestones-list">${milestonesHtml}</div>

      ${disputeSectionHtml}

      <div class="timeline-log">
        <div class="field-label">Журнал событий и аудита сделки</div>
        ${selected.logs
          .map(
            (l) => `
              <div class="timeline-item">
                <span>${escapeHtml(l.text)}</span>
                <span class="timeline-time">${escapeHtml(l.time)}</span>
              </div>
            `
          )
          .join('')}
      </div>
    `;

    renderPlans();
    renderReferralCalculator();
    renderActiveContractCard();
    renderHeaderMetrics();
  }

  function renderPlans() {
    const grid = document.getElementById('plansGrid');
    grid.innerHTML = PLANS.map((p) => {
      const active = p.id === state.planId;
      return `
        <div class="plan-card ${active ? 'is-active' : ''}">
          <div>
            <div class="plan-name">${escapeHtml(p.name)}</div>
            <div class="plan-price tabular">${p.price === 0 ? '0 ₽' : `${formatRub(p.price)}/мес`}</div>
            <div class="plan-fee">Комиссия ${Math.round(p.feeRate * 100)}%</div>
            <ul class="plan-perks" style="margin-top: 8px;">
              ${p.perks.map((perk) => `<li>${escapeHtml(perk)}</li>`).join('')}
            </ul>
          </div>
          <button type="button" class="btn ${active ? 'btn-dark' : 'btn-secondary'} btn-sm" data-select-plan="${escapeHtml(p.id)}" ${active ? 'disabled' : ''}>
            ${active ? 'Активный тариф' : 'Активировать'}
          </button>
        </div>
      `;
    }).join('');
  }

  function renderReferralCalculator() {
    const { users, turnover, rate } = state.referralCalc;
    const monthly = Math.round(users * turnover * rate);
    const yearly = monthly * 12;

    document.getElementById('refUsersVal').textContent = `${users} чел.`;
    document.getElementById('refTurnoverVal').textContent = formatRub(turnover);
    document.getElementById('refMonthlyIncome').textContent = formatRub(monthly);
    document.getElementById('refYearlyIncome').textContent = `${formatRub(yearly)} в год`;

    document.querySelectorAll('#refTierPills .filter-pill').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.rate) === rate);
    });
  }

  function renderCmsComparison() {
    const chipsEl = document.getElementById('cmsReqChips');
    const cardsEl = document.getElementById('cmsCardsGrid');
    const tableBody = document.getElementById('cmsTableBody');

    chipsEl.innerHTML = CMS_REQUIREMENTS.map(
      (req) => `
        <button type="button" class="req-toggle ${req.active ? 'is-checked' : ''}" data-toggle-req="${escapeHtml(req.id)}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            ${req.active ? '<path d="M20 6 9 17l-5-5"/>' : '<circle cx="12" cy="12" r="8"/>'}
          </svg>
          <span>${escapeHtml(req.label)}</span>
        </button>
      `
    ).join('');

    const activeReqs = CMS_REQUIREMENTS.filter((r) => r.active);
    const activeIds = activeReqs.length ? activeReqs.map((r) => r.id) : CMS_REQUIREMENTS.map((r) => r.id);

    cardsEl.innerHTML = CMS_STACKS.map((stack) => {
      const avg = Math.round(activeIds.reduce((sum, id) => sum + (stack.scores[id] || 0), 0) / activeIds.length);
      return `
        <article class="card cms-card ${stack.recommended ? 'is-recommended' : ''}">
          <div>
            <div class="cms-score-row">
              <div>
                ${stack.recommended ? '<span class="promo-tag" style="margin-bottom: 6px;">Оптимальный выбор под ТЗ</span>' : '<span class="category-tag" style="margin-bottom: 6px; display: inline-block;">Альтернатива</span>'}
                <h3 class="gig-title">${escapeHtml(stack.name)}</h3>
                <div class="seller-sub">${escapeHtml(stack.subtitle)}</div>
              </div>
              <div class="cms-score-val tabular">${avg}%</div>
            </div>

            <div class="score-bar-track" style="margin-top: 12px;">
              <div class="score-bar-fill" style="width: ${avg}%;"></div>
            </div>

            <div class="cms-meta-list" style="margin-top: 14px;">
              <div class="cms-meta-item"><span>Срок запуска</span><strong>${escapeHtml(stack.timeline)}</strong></div>
              <div class="cms-meta-item"><span>Экономика</span><strong>${escapeHtml(stack.budget)}</strong></div>
              <div class="cms-meta-item"><span>Платежи и РФ</span><strong>${escapeHtml(stack.payments)}</strong></div>
            </div>
          </div>

          <div class="cms-pros-cons">
            ${stack.pros
              .map(
                (p) => `<div class="cms-point is-pro">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
                  <span>${escapeHtml(p)}</span>
                </div>`
              )
              .join('')}
            ${stack.cons
              .map(
                (c) => `<div class="cms-point is-con">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
                  <span>${escapeHtml(c)}</span>
                </div>`
              )
              .join('')}
          </div>
        </article>
      `;
    }).join('');

    tableBody.innerHTML = CMS_TABLE_ROWS.map(
      (row) => `
        <tr>
          <td><strong>${escapeHtml(row[0])}</strong></td>
          <td>${escapeHtml(row[1])}</td>
          <td>${escapeHtml(row[2])}</td>
          <td class="is-highlight"><strong>${escapeHtml(row[3])}</strong></td>
        </tr>
      `
    ).join('');
  }

  function renderNotifications() {
    const list = document.getElementById('notifList');
    if (!state.notifications.length) {
      list.innerHTML = '<div style="padding: 18px; color: var(--ink-muted); font-size: 13px;">Новых уведомлений нет.</div>';
      return;
    }
    list.innerHTML = state.notifications
      .map(
        (n) => `
          <button type="button" class="notif-item ${n.unread ? 'is-unread' : ''}" data-notif-id="${escapeHtml(n.id)}">
            <span class="notif-title">${escapeHtml(n.title)}</span>
            <span class="notif-desc">${escapeHtml(n.desc)}</span>
            <span class="notif-time">${escapeHtml(n.time)}</span>
          </button>
        `
      )
      .join('');
  }

  // Overlays management
  function closeAllOverlays() {
    document.getElementById('overlayBackdrop').classList.remove('is-open');
    document.querySelectorAll('.drawer, .modal').forEach((el) => {
      el.classList.remove('is-open');
      el.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  }

  function openOverlay(elId) {
    closeAllOverlays();
    document.getElementById('overlayBackdrop').classList.add('is-open');
    const el = document.getElementById(elId);
    if (el) {
      el.classList.add('is-open');
      el.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
  }

  // DMs Drawer
  function openDmDrawer(threadId) {
    if (threadId && state.dms[threadId]) {
      state.activeDmThreadId = threadId;
    }
    const thread = state.dms[state.activeDmThreadId];
    if (thread) {
      thread.unread = 0;
    }
    renderDmDrawer();
    renderHeaderMetrics();
    openOverlay('dmDrawer');
  }

  function renderDmDrawer() {
    const threadsEl = document.getElementById('dmThreads');
    const bannerEl = document.getElementById('dmContextBanner');
    const msgsEl = document.getElementById('dmMessages');
    const quickEl = document.getElementById('dmQuickReplies');

    const keys = Object.keys(state.dms);
    if (!state.dms[state.activeDmThreadId]) {
      state.activeDmThreadId = keys[0];
    }
    const activeThread = state.dms[state.activeDmThreadId];

    threadsEl.innerHTML = keys
      .map((id) => {
        const t = state.dms[id];
        return `
          <button type="button" class="dm-thread-pill ${id === state.activeDmThreadId ? 'is-active' : ''}" data-dm-thread="${escapeHtml(id)}">
            <img src="${escapeHtml(t.avatar)}" alt="" width="22" height="22">
            <span>${escapeHtml(t.peerName)}</span>
            ${t.unread ? `<span class="nav-tab-badge tabular">${t.unread}</span>` : ''}
          </button>
        `;
      })
      .join('');

    bannerEl.innerHTML = `
      <span>${escapeHtml(activeThread.dealLabel)}</span>
      <button type="button" class="metric-action" data-dm-jump="${escapeHtml(state.activeDmThreadId)}">К этапам</button>
    `;

    msgsEl.innerHTML = activeThread.messages
      .map((m) => {
        if (m.from === 'system') {
          return `<div class="dm-bubble is-system">${escapeHtml(m.text)}</div>`;
        }
        return `
          <div class="dm-bubble ${m.from === 'me' ? 'is-me' : 'is-peer'}">
            <div>${escapeHtml(m.text)}</div>
            <div class="dm-meta">${escapeHtml(m.time)}</div>
          </div>
        `;
      })
      .join('');

    const quickReplies =
      state.role === 'buyer'
        ? ['Принимаю этап, перевожу из эскроу', 'Уточните срок сдачи финала', 'Нужна небольшая правка по ТЗ']
        : ['Загрузил материалы на проверку', 'Готов созвониться на 10 минут', 'Этап выполнен в срок'];

    quickEl.innerHTML = quickReplies
      .map((text) => `<button type="button" class="quick-chip" data-quick-reply="${escapeHtml(text)}">${escapeHtml(text)}</button>`)
      .join('');

    const body = document.querySelector('#dmDrawer .drawer-body');
    if (body) body.scrollTop = body.scrollHeight;
  }

  // Cart / Gig Up-sales Drawer
  function openCartDrawer(gigId) {
    state.cart.gigId = gigId;
    state.cart.tierIndex = 0;
    state.cart.selectedUpsells = [];
    renderCartDrawer();
    openOverlay('cartDrawer');
  }

  function renderCartDrawer() {
    const gig = state.gigs.find((g) => g.id === state.cart.gigId);
    if (!gig) return;
    const tier = gig.tiers[state.cart.tierIndex] || gig.tiers[0];
    const plan = getActivePlan();

    const upsellsSum = gig.upsells
      .filter((u) => state.cart.selectedUpsells.includes(u.id))
      .reduce((s, u) => s + u.price, 0);
    const subtotal = tier.price + upsellsSum;
    const fee = Math.round(subtotal * plan.feeRate);
    const total = subtotal + fee;

    document.getElementById('cartBody').innerHTML = `
      <div style="margin-bottom: 16px;">
        <span class="category-tag">${escapeHtml(CATEGORY_LABELS[gig.category] || 'Услуга')}</span>
        <h4 class="gig-title" style="margin-top: 8px;">${escapeHtml(gig.title)}</h4>
        <div class="seller-sub" style="margin-top: 4px;">Исполнитель: ${escapeHtml(gig.sellerName)} • Рейтинг ${gig.rating.toFixed(2)}</div>
      </div>

      <div class="field-group" style="margin-bottom: 16px;">
        <span class="field-label">Выберите пакет услуги</span>
        <div class="tier-grid">
          ${gig.tiers
            .map(
              (t, idx) => `
                <button type="button" class="tier-btn ${idx === state.cart.tierIndex ? 'is-active' : ''}" data-cart-tier="${idx}">
                  <strong>${escapeHtml(t.name)}</strong>
                  <span class="tabular" style="font-weight: 700; color: var(--accent);">${formatRub(t.price)}</span>
                  <span class="seller-sub">${escapeHtml(t.desc)}</span>
                </button>
              `
            )
            .join('')}
        </div>
      </div>

      <div class="field-group">
        <span class="field-label">Дополнительные опции (апсейлы)</span>
        <div class="upsell-list">
          ${gig.upsells
            .map((u) => {
              const checked = state.cart.selectedUpsells.includes(u.id);
              return `
                <label class="upsell-item ${checked ? 'is-selected' : ''}">
                  <span class="checkbox-row">
                    <input type="checkbox" data-cart-upsell="${escapeHtml(u.id)}" ${checked ? 'checked' : ''}>
                    <span>${escapeHtml(u.label)}</span>
                  </span>
                  <strong class="tabular">+${formatRub(u.price)}</strong>
                </label>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    const canAfford = state.balance.available >= total;
    document.getElementById('cartFooter').innerHTML = `
      <div class="summary-lines">
        <div class="summary-line"><span>Пакет «${escapeHtml(tier.name)}» (${tier.days} дн.)</span><span class="tabular">${formatRub(tier.price)}</span></div>
        <div class="summary-line"><span>Доп-опции</span><span class="tabular">${formatRub(upsellsSum)}</span></div>
        <div class="summary-line"><span>Комиссия площадки (${plan.name} ${Math.round(plan.feeRate * 100)}%)</span><span class="tabular">${formatRub(fee)}</span></div>
        <div class="summary-line is-total"><span>Итого в эскроу</span><span class="tabular">${formatRub(total)}</span></div>
      </div>
      <button type="button" class="btn btn-primary" id="confirmCartOrderBtn" style="width: 100%;" ${canAfford ? '' : 'disabled'}>
        ${canAfford ? `Зарезервировать ${formatRub(total)} в эскроу` : 'Недостаточно средств — пополните баланс'}
      </button>
    `;
  }

  // Balance Modal
  function openBalanceModal() {
    renderBalanceModal();
    openOverlay('balanceModal');
  }

  function renderBalanceModal() {
    const isBuyer = state.role === 'buyer';
    const body = document.getElementById('balanceModalBody');
    body.innerHTML = `
      <div class="escrow-summary-bar">
        <div>
          <div class="price-label">Доступно</div>
          <div class="metric-value tabular">${formatRub(state.balance.available)}</div>
        </div>
        <div>
          <div class="price-label">В эскроу</div>
          <div class="metric-value tabular" style="color: var(--accent);">${formatRub(getTotalEscrowLocked())}</div>
        </div>
        <div>
          <div class="price-label">Рефералы</div>
          <div class="metric-value tabular" style="color: var(--emerald-ink);">${formatRub(state.balance.referralPending)}</div>
        </div>
      </div>

      <div class="card" style="padding: 14px; background: var(--bg-canvas);">
        <div class="field-label" style="margin-bottom: 10px;">
          ${isBuyer ? 'Быстрое пополнение единого счёта (СБП / Карта РФ)' : 'Мгновенный вывод средств на карту / СБП (без переключения аккаунта)'}
        </div>
        <div class="pill-group">
          ${
            isBuyer
              ? `
                <button type="button" class="btn btn-primary btn-sm" data-wallet-op="deposit:25000">+25 000 ₽</button>
                <button type="button" class="btn btn-secondary btn-sm" data-wallet-op="deposit:50000">+50 000 ₽</button>
                <button type="button" class="btn btn-secondary btn-sm" data-wallet-op="deposit:100000">+100 000 ₽</button>
              `
              : `
                <button type="button" class="btn btn-dark btn-sm" data-wallet-op="withdraw:15000">Вывести 15 000 ₽</button>
                <button type="button" class="btn btn-secondary btn-sm" data-wallet-op="withdraw:40000">Вывести 40 000 ₽</button>
              `
          }
        </div>
      </div>

      <div class="timeline-log" style="border-top: none; padding-top: 0;">
        <div class="field-label">Последние операции по кошельку</div>
        ${state.transactions
          .map(
            (tx) => `
              <div class="timeline-item">
                <span>${escapeHtml(tx.label)}</span>
                <strong class="tabular" style="color: ${tx.kind === 'in' ? 'var(--emerald-ink)' : 'var(--ink-primary)'};">${escapeHtml(tx.amount)}</strong>
              </div>
            `
          )
          .join('')}
      </div>
    `;
  }

  // Publish Project / Create Gig Modal
  function openActionModal(mode) {
    const titleEl = document.getElementById('actionModalTitle');
    const bodyEl = document.getElementById('actionModalBody');

    if (mode === 'project') {
      titleEl.textContent = 'Опубликовать проект на бирже';
      bodyEl.innerHTML = `
        <form id="newProjectForm" style="display: flex; flex-direction: column; gap: 12px;">
          <label class="field-group">
            <span class="field-label">Название задачи</span>
            <input type="text" name="title" class="input-field" required placeholder="Например: Личный кабинет B2B на Laravel + эскроу">
          </label>
          <div class="form-grid-2">
            <label class="field-group">
              <span class="field-label">Категория</span>
              <select name="category" class="select-field" style="border-radius: 10px;">
                <option value="dev">Разработка</option>
                <option value="design">Дизайн</option>
                <option value="marketing">Маркетинг</option>
                <option value="ai">AI и автоматизация</option>
              </select>
            </label>
            <label class="field-group">
              <span class="field-label">Бюджет (₽)</span>
              <input type="number" name="budget" class="input-field tabular" min="5000" step="5000" value="120000" required>
            </label>
          </div>
          <label class="field-group">
            <span class="field-label">Срок выполнения (дней)</span>
            <input type="number" name="days" class="input-field tabular" min="1" max="120" value="14" required>
          </label>
          <label class="field-group">
            <span class="field-label">Описание и требования</span>
            <textarea name="desc" class="textarea-field" rows="3" required placeholder="Кратко опишите результат, этапы и желаемый стек..."></textarea>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" name="urgent">
            <span>Пометить как срочный проект</span>
          </label>
          <button type="submit" class="btn btn-primary">Опубликовать на бирже</button>
        </form>
      `;
    } else {
      titleEl.textContent = 'Создать новый гиг (микроуслугу)';
      bodyEl.innerHTML = `
        <form id="newGigForm" style="display: flex; flex-direction: column; gap: 12px;">
          <label class="field-group">
            <span class="field-label">Заголовок гига</span>
            <input type="text" name="title" class="input-field" required placeholder="Например: Аудит UX и прототип маркетплейса в Figma">
          </label>
          <div class="form-grid-2">
            <label class="field-group">
              <span class="field-label">Категория</span>
              <select name="category" class="select-field" style="border-radius: 10px;">
                <option value="dev">Разработка</option>
                <option value="design">Дизайн</option>
                <option value="marketing">Маркетинг</option>
                <option value="ai">AI и автоматизация</option>
              </select>
            </label>
            <label class="field-group">
              <span class="field-label">Цена базового пакета (₽)</span>
              <input type="number" name="price" class="input-field tabular" min="1500" step="500" value="15000" required>
            </label>
          </div>
          <label class="field-group">
            <span class="field-label">Срок сдачи (дней)</span>
            <input type="number" name="days" class="input-field tabular" min="1" max="60" value="3" required>
          </label>
          <label class="field-group">
            <span class="field-label">Что входит в услугу</span>
            <textarea name="desc" class="textarea-field" rows="3" required placeholder="Опишите состав базового пакета и формат результата..."></textarea>
          </label>
          <button type="submit" class="btn btn-dark">Разместить гиг в каталоге</button>
        </form>
      `;
    }
    openOverlay('actionModal');
  }

  // Domain actions
  function releaseMilestone(contractId, milestoneId) {
    const contract = state.contracts.find((c) => c.id === contractId);
    if (!contract) return;
    const ms = contract.milestones.find((m) => m.id === milestoneId);
    if (!ms || ms.status === 'released') return;

    ms.status = 'released';
    ms.due = 'Выплачен сегодня';
    contract.logs.unshift({
      time: 'Только что',
      text: `Этап «${ms.title}» принят — ${formatRub(ms.amount)} переведены из эскроу исполнителю`,
    });

    const hasRemaining = contract.milestones.some((m) => m.status !== 'released' && m.status !== 'refunded');
    const hasReview = contract.milestones.some((m) => m.status === 'review');
    if (!hasRemaining) {
      contract.status = 'completed';
      contract.deadlineText = 'Все этапы успешно закрыты';
    } else if (hasReview) {
      contract.status = 'review';
    } else {
      contract.status = 'active';
      contract.deadlineText = 'Следующий этап в работе';
    }

    state.transactions.unshift({
      time: 'Только что',
      label: `Выплата из эскроу (${contract.code})`,
      amount: `-${formatRub(ms.amount)}`,
      kind: 'out',
    });

    pushNotification(`Этап по ${contract.code} выплачен`, `Средства ${formatRub(ms.amount)} переведены исполнителю.`, 'escrow', contract.id);
    renderEscrow();
    showToast(`Выплачено ${formatRub(ms.amount)} из эскроу по сделке ${contract.code}`);
  }

  function submitMilestone(contractId, milestoneId) {
    const contract = state.contracts.find((c) => c.id === contractId);
    if (!contract) return;
    const ms = contract.milestones.find((m) => m.id === milestoneId);
    if (!ms) return;

    ms.status = 'review';
    ms.due = 'На проверке • автоприёмка 48ч';
    contract.status = 'review';
    contract.deadlineText = 'Автоприёмка через 47ч 59м';
    contract.logs.unshift({
      time: 'Только что',
      text: `Исполнитель отправил этап «${ms.title}» на проверку заказчику`,
    });

    pushNotification(`Этап отправлен на проверку (${contract.code})`, `Заказчику доступно подтверждение выплаты ${formatRub(ms.amount)}.`, 'escrow', contract.id);
    renderEscrow();
    showToast(`Этап отправлен на проверку по сделке ${contract.code}`);
  }

  function createContractFromOrder({ title, type, freelancer, avatar, amount, days }) {
    const num = Math.floor(4830 + Math.random() * 140);
    const id = `cnt-${num}`;
    const half = Math.round(amount / 2);
    const rest = amount - half;

    const newContract = {
      id,
      code: `#${num}`,
      title,
      type,
      counterpartyBuyer: 'Вы (Заказчик)',
      counterpartyFreelancer: freelancer,
      avatar,
      deadlineText: `Срок сдачи: ${days} дн.`,
      status: 'active',
      disputeReason: '',
      milestones: [
        { id: 'm1', title: 'Этап 1: Стартовая версия и согласование', amount: half, due: `В работе • ${Math.max(1, Math.floor(days / 2))} дн.`, status: 'funded' },
        { id: 'm2', title: 'Этап 2: Финальная сдача и исходники', amount: rest, due: `Дедлайн через ${days} дн.`, status: 'funded' },
      ],
      logs: [{ time: 'Только что', text: `Создана новая сделка — ${formatRub(amount)} заблокированы в эскроу` }],
    };

    state.contracts.unshift(newContract);
    state.selectedContractId = id;
    state.dms[id] = {
      peerName: freelancer,
      avatar,
      dealLabel: `Сделка #${num} • Эскроу ${formatRub(amount)}`,
      unread: 1,
      messages: [
        { from: 'system', text: `Сделка #${num} открыта. В эскроу зарезервировано ${formatRub(amount)}.` },
        { from: 'peer', text: 'Спасибо за заказ! Приступаю к первому этапу, пришлю статус сегодня вечером.', time: 'Только что' },
      ],
    };
    return newContract;
  }

  // Event delegation & listeners
  function bindEvents() {
    window.addEventListener('scroll', () => {
      document.getElementById('topbar').classList.toggle('is-scrolled', window.scrollY > 12);
    }, { passive: true });

    window.addEventListener('resize', () => {
      updateNavIndicator();
    });

    // Tab navigation
    document.querySelectorAll('.nav-tab[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Role switcher
    document.querySelectorAll('.role-btn[data-role]').forEach((btn) => {
      btn.addEventListener('click', () => setRole(btn.dataset.role));
    });

    // Hero buttons
    document.getElementById('heroPrimaryCta').addEventListener('click', () => {
      openActionModal(state.role === 'buyer' ? 'project' : 'gig');
    });

    document.getElementById('heroSecondaryCta').addEventListener('click', () => {
      switchTab(state.role === 'buyer' ? 'gigs' : 'projects');
      document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('openBalanceBtn').addEventListener('click', openBalanceModal);
    document.getElementById('metricBalanceAction').addEventListener('click', openBalanceModal);

    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.jumpTab);
        document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.getElementById('jumpReferralBtn').addEventListener('click', () => {
      switchTab('escrow');
      window.setTimeout(() => {
        document.getElementById('referralSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });

    // Notifications popover
    const notifBtn = document.getElementById('notifToggleBtn');
    const notifPop = document.getElementById('notifPopover');
    notifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !notifPop.classList.contains('is-open');
      notifPop.classList.toggle('is-open', willOpen);
      notifBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (!notifPop.contains(e.target) && !notifBtn.contains(e.target)) {
        notifPop.classList.remove('is-open');
        notifBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.getElementById('markAllReadBtn').addEventListener('click', () => {
      state.notifications.forEach((n) => {
        n.unread = false;
      });
      renderNotifications();
      renderHeaderMetrics();
    });

    document.getElementById('notifList').addEventListener('click', (e) => {
      const item = e.target.closest('[data-notif-id]');
      if (!item) return;
      const notif = state.notifications.find((n) => n.id === item.dataset.notifId);
      if (!notif) return;
      notif.unread = false;
      notifPop.classList.remove('is-open');
      notifBtn.setAttribute('aria-expanded', 'false');
      if (notif.contractId) state.selectedContractId = notif.contractId;
      switchTab(notif.tab || 'escrow');
      renderEscrow();
      renderNotifications();
      renderHeaderMetrics();
    });

    // Open DMs
    document.getElementById('openDmBtn').addEventListener('click', () => openDmDrawer());

    // Close overlays
    document.getElementById('overlayBackdrop').addEventListener('click', closeAllOverlays);
    document.querySelectorAll('[data-close-overlay]').forEach((btn) => {
      btn.addEventListener('click', closeAllOverlays);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
        notifPop.classList.remove('is-open');
      }
    });

    // Active contract card quick actions
    document.getElementById('activeContractCard').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-hero-action]');
      if (!btn) return;
      const action = btn.dataset.heroAction;
      const contract = state.contracts.find((c) => c.id === state.selectedContractId) || state.contracts[0];
      if (!contract) return;

      if (action === 'open-dm') {
        openDmDrawer(contract.id);
      } else if (action === 'open-escrow') {
        switchTab('escrow');
        document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (action === 'release-review') {
        const ms = contract.milestones.find((m) => m.status === 'review');
        if (ms) releaseMilestone(contract.id, ms.id);
      } else if (action === 'submit-stage') {
        const ms = contract.milestones.find((m) => m.status === 'funded');
        if (ms) submitMilestone(contract.id, ms.id);
      }
    });

    // Gigs filters & actions
    document.getElementById('gigCategoryFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.gigFilter.category = btn.dataset.cat;
      document.querySelectorAll('#gigCategoryFilters .filter-pill').forEach((p) => p.classList.toggle('is-active', p === btn));
      renderGigs();
    });

    document.getElementById('gigSearchInput').addEventListener('input', (e) => {
      state.gigFilter.search = e.target.value;
      renderGigs();
    });

    document.getElementById('gigSortSelect').addEventListener('change', (e) => {
      state.gigFilter.sort = e.target.value;
      renderGigs();
    });

    document.getElementById('createGigBtn').addEventListener('click', () => openActionModal('gig'));

    document.getElementById('gigsGrid').addEventListener('click', (e) => {
      const orderBtn = e.target.closest('[data-open-cart]');
      if (orderBtn) {
        openCartDrawer(orderBtn.dataset.openCart);
        return;
      }
      const boostBtn = e.target.closest('[data-boost-gig]');
      if (boostBtn) {
        const gig = state.gigs.find((g) => g.id === boostBtn.dataset.boostGig);
        if (!gig) return;
        if (state.balance.available < 1200) {
          showToast('Недостаточно средств на балансе для продвижения', 'rose');
          return;
        }
        state.balance.available -= 1200;
        gig.promoted = true;
        state.transactions.unshift({ time: 'Только что', label: `Буст гига «${gig.title.slice(0, 26)}…»`, amount: '-1 200 ₽', kind: 'out' });
        renderGigs();
        renderHeaderMetrics();
        showToast('Гиг поднят в топ выдачи на 7 дней (-1 200 ₽)');
      }
    });

    // Cart Drawer interactions
    document.getElementById('cartDrawer').addEventListener('click', (e) => {
      const tierBtn = e.target.closest('[data-cart-tier]');
      if (tierBtn) {
        state.cart.tierIndex = Number(tierBtn.dataset.cartTier);
        renderCartDrawer();
        return;
      }
      if (e.target.id === 'confirmCartOrderBtn') {
        const gig = state.gigs.find((g) => g.id === state.cart.gigId);
        if (!gig) return;
        const tier = gig.tiers[state.cart.tierIndex] || gig.tiers[0];
        const plan = getActivePlan();
        const upsellsSum = gig.upsells
          .filter((u) => state.cart.selectedUpsells.includes(u.id))
          .reduce((s, u) => s + u.price, 0);
        const subtotal = tier.price + upsellsSum;
        const total = subtotal + Math.round(subtotal * plan.feeRate);

        if (state.balance.available < total) return;
        state.balance.available -= total;
        state.transactions.unshift({
          time: 'Только что',
          label: `Резерв в эскроу: ${gig.title.slice(0, 28)}…`,
          amount: `-${formatRub(total)}`,
          kind: 'out',
        });

        const contract = createContractFromOrder({
          title: gig.title,
          type: `Гиг • ${tier.name}${state.cart.selectedUpsells.length ? ` + ${state.cart.selectedUpsells.length} опц.` : ''}`,
          freelancer: gig.sellerName,
          avatar: gig.avatar,
          amount: subtotal,
          days: tier.days,
        });

        closeAllOverlays();
        switchTab('escrow');
        renderEscrow();
        pushNotification(`Открыта сделка ${contract.code}`, `В эскроу зарезервировано ${formatRub(subtotal)}.`, 'escrow', contract.id);
        showToast(`Заказ оформлен! Сделка ${contract.code} открыта в эскроу`);
      }
    });

    document.getElementById('cartDrawer').addEventListener('change', (e) => {
      const cb = e.target.closest('[data-cart-upsell]');
      if (!cb) return;
      const uid = cb.dataset.cartUpsell;
      if (cb.checked) {
        if (!state.cart.selectedUpsells.includes(uid)) state.cart.selectedUpsells.push(uid);
      } else {
        state.cart.selectedUpsells = state.cart.selectedUpsells.filter((id) => id !== uid);
      }
      renderCartDrawer();
    });

    // Projects Exchange interactions
    document.getElementById('projectCategoryFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pcat]');
      if (!btn) return;
      state.projectFilter.category = btn.dataset.pcat;
      document.querySelectorAll('#projectCategoryFilters .filter-pill').forEach((p) => p.classList.toggle('is-active', p === btn));
      renderProjects();
    });

    document.getElementById('urgentOnlyCheck').addEventListener('change', (e) => {
      state.projectFilter.urgentOnly = e.target.checked;
      renderProjects();
    });

    document.getElementById('publishProjectBtn').addEventListener('click', () => openActionModal('project'));

    document.getElementById('projectsList').addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('[data-toggle-project]');
      if (toggleBtn) {
        const pid = toggleBtn.dataset.toggleProject;
        state.expandedProjectId = state.expandedProjectId === pid ? null : pid;
        renderProjects();
        return;
      }

      const hireBtn = e.target.closest('[data-hire-bid]');
      if (hireBtn) {
        const [pid, bidId] = hireBtn.dataset.hireBid.split(':');
        const prj = state.projects.find((p) => p.id === pid);
        const bid = prj && prj.bids.find((b) => b.id === bidId);
        if (!prj || !bid) return;

        if (state.balance.available < bid.price) {
          showToast(`Для найма нужно ${formatRub(bid.price)} на балансе — пополните кошелёк`, 'amber');
          openBalanceModal();
          return;
        }
        state.balance.available -= bid.price;
        state.transactions.unshift({
          time: 'Только что',
          label: `Найм по проекту: ${bid.author}`,
          amount: `-${formatRub(bid.price)}`,
          kind: 'out',
        });

        const contract = createContractFromOrder({
          title: prj.title,
          type: 'Проект • Тендер',
          freelancer: bid.author,
          avatar: bid.avatar,
          amount: bid.price,
          days: bid.days,
        });

        switchTab('escrow');
        renderEscrow();
        pushNotification(`Исполнитель выбран (${contract.code})`, `${bid.author} приступил к проекту, средства в эскроу.`, 'escrow', contract.id);
        showToast(`Исполнитель ${bid.author} нанят в эскроу (${contract.code})`);
      }
    });

    document.getElementById('projectsList').addEventListener('submit', (e) => {
      const form = e.target.closest('[data-bid-form]');
      if (!form) return;
      e.preventDefault();
      const pid = form.dataset.bidForm;
      const prj = state.projects.find((p) => p.id === pid);
      if (!prj) return;

      const fd = new FormData(form);
      const price = Math.max(1000, Number(fd.get('price')) || prj.budget);
      const days = Math.max(1, Number(fd.get('days')) || prj.deadlineDays);
      const text = String(fd.get('text') || '').trim();
      const highlight = fd.get('highlight') === 'on';
      if (!text) return;

      if (highlight) {
        if (state.balance.available < 350) {
          showToast('Недостаточно средств для выделения отклика (350 ₽)', 'rose');
          return;
        }
        state.balance.available -= 350;
        state.transactions.unshift({ time: 'Только что', label: 'Выделение отклика на бирже', amount: '-350 ₽', kind: 'out' });
      }

      prj.bids.unshift({
        id: `bid-${Date.now()}`,
        author: 'Вы (Единый профиль)',
        avatar: AVATARS.sergey,
        rating: 5.0,
        price,
        days,
        highlighted: highlight,
        text,
      });

      renderProjects();
      renderHeaderMetrics();
      pushNotification('Ваш отклик опубликован', `Проект «${prj.title.slice(0, 34)}…» • ${formatRub(price)}`, 'projects');
      showToast(highlight ? 'Выделенный отклик отправлен (-350 ₽)' : 'Отклик успешно отправлен на проект');
    });

    // Escrow & Disputes interactions
    document.getElementById('escrowContractsList').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-contract]');
      if (!btn) return;
      state.selectedContractId = btn.dataset.selectContract;
      state.disputeComposerOpen = false;
      renderEscrow();
    });

    document.getElementById('escrowDetailPanel').addEventListener('click', (e) => {
      const releaseBtn = e.target.closest('[data-release-ms]');
      if (releaseBtn) {
        const [cid, mid] = releaseBtn.dataset.releaseMs.split(':');
        releaseMilestone(cid, mid);
        return;
      }

      const submitBtn = e.target.closest('[data-submit-ms]');
      if (submitBtn) {
        const [cid, mid] = submitBtn.dataset.submitMs.split(':');
        submitMilestone(cid, mid);
        return;
      }

      const dmBtn = e.target.closest('[data-open-dm-thread]');
      if (dmBtn) {
        openDmDrawer(dmBtn.dataset.openDmThread);
        return;
      }

      if (e.target.id === 'openDisputeComposerBtn') {
        state.disputeComposerOpen = true;
        renderEscrow();
        return;
      }

      if (e.target.id === 'cancelDisputeBtn') {
        state.disputeComposerOpen = false;
        renderEscrow();
        return;
      }

      const resolveBtn = e.target.closest('[data-resolve-dispute]');
      if (resolveBtn) {
        const mode = resolveBtn.dataset.resolveDispute;
        const contract = state.contracts.find((c) => c.id === state.selectedContractId);
        if (!contract) return;
        const disputedMs = contract.milestones.find((m) => m.status === 'dispute');
        if (disputedMs) {
          if (mode === 'split') {
            const half = Math.round(disputedMs.amount / 2);
            disputedMs.status = 'refunded';
            disputedMs.due = 'Арбитраж: компромисс 50/50';
            state.balance.available += half;
            state.transactions.unshift({
              time: 'Только что',
              label: `Возврат 50% по арбитражу ${contract.code}`,
              amount: `+${formatRub(half)}`,
              kind: 'in',
            });
            contract.logs.unshift({
              time: 'Только что',
              text: `Арбитраж завершён 50/50 — ${formatRub(half)} возвращены на единый баланс`,
            });
            showToast(`Спор закрыт 50/50: +${formatRub(half)} вернулись на баланс`);
          } else {
            disputedMs.status = 'released';
            disputedMs.due = 'Спор снят, выплачен';
            contract.logs.unshift({
              time: 'Только что',
              text: `Спор закрыт по соглашению сторон — этап ${formatRub(disputedMs.amount)} выплачен`,
            });
            showToast(`Спор снят, выплачено ${formatRub(disputedMs.amount)}`);
          }
        }
        contract.status = contract.milestones.some((m) => m.status === 'funded' || m.status === 'review') ? 'active' : 'completed';
        contract.deadlineText = contract.status === 'completed' ? 'Сделка закрыта арбитром' : 'Сделка возобновлена';
        renderEscrow();
      }
    });

    document.getElementById('escrowDetailPanel').addEventListener('submit', (e) => {
      if (e.target.id !== 'disputeForm') return;
      e.preventDefault();
      const contract = state.contracts.find((c) => c.id === state.selectedContractId);
      if (!contract) return;

      const fd = new FormData(e.target);
      const fullReason = `${fd.get('reasonType')}. ${String(fd.get('reasonText') || '').trim()}`;
      const targetMs = contract.milestones.find((m) => m.status === 'review' || m.status === 'funded');
      if (targetMs) {
        targetMs.status = 'dispute';
        targetMs.due = 'Заморожен в арбитраже';
      }
      contract.status = 'dispute';
      contract.disputeReason = fullReason;
      contract.deadlineText = 'Таймер заморожен (Арбитраж)';
      contract.logs.unshift({ time: 'Только что', text: `Открыт диспут: ${fullReason}` });
      state.disputeComposerOpen = false;

      if (state.dms[contract.id]) {
        state.dms[contract.id].messages.push({
          from: 'system',
          text: `Открыт диспут по сделке ${contract.code}. Таймер автоприёмки остановлен.`,
        });
      }

      pushNotification(`Открыт арбитраж по ${contract.code}`, 'Средства заморожены до решения арбитра.', 'escrow', contract.id);
      renderEscrow();
      showToast(`Диспут по сделке ${contract.code} открыт, эскроу заморожен`, 'rose');
    });

    // Subscriptions switcher
    document.getElementById('plansGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-select-plan]');
      if (!btn) return;
      const plan = PLANS.find((p) => p.id === btn.dataset.selectPlan);
      if (!plan || plan.id === state.planId) return;
      state.planId = plan.id;
      if (plan.price > 0 && state.balance.available >= plan.price) {
        state.balance.available -= plan.price;
        state.transactions.unshift({
          time: 'Только что',
          label: `Подписка ${plan.name} (30 дней)`,
          amount: `-${formatRub(plan.price)}`,
          kind: 'out',
        });
      }
      renderPlans();
      renderHeaderMetrics();
      showToast(`Тариф переключён на «${plan.name}» — комиссия площадки ${Math.round(plan.feeRate * 100)}%`);
    });

    // Referral calculator controls
    document.getElementById('refUsersRange').addEventListener('input', (e) => {
      state.referralCalc.users = Number(e.target.value);
      renderReferralCalculator();
    });

    document.getElementById('refTurnoverRange').addEventListener('input', (e) => {
      state.referralCalc.turnover = Number(e.target.value);
      renderReferralCalculator();
    });

    document.getElementById('refTierPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rate]');
      if (!btn) return;
      state.referralCalc.rate = Number(btn.dataset.rate);
      renderReferralCalculator();
    });

    document.getElementById('claimReferralBtn').addEventListener('click', () => {
      if (state.balance.referralPending <= 0) return;
      const bonus = state.balance.referralPending;
      state.balance.available += bonus;
      state.balance.referralPending = 0;
      state.transactions.unshift({
        time: 'Только что',
        label: 'Перевод реферального дохода на баланс',
        amount: `+${formatRub(bonus)}`,
        kind: 'in',
      });
      renderHeaderMetrics();
      showToast(`Реферальный доход ${formatRub(bonus)} зачислен на единый баланс`);
    });

    document.getElementById('copyRefLinkBtn').addEventListener('click', () => {
      const text = document.getElementById('refLinkText').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast('Реферальная ссылка скопирована в буфер обмена');
    });

    // CMS Requirements toggle
    document.getElementById('cmsReqChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-toggle-req]');
      if (!btn) return;
      const req = CMS_REQUIREMENTS.find((r) => r.id === btn.dataset.toggleReq);
      if (!req) return;
      req.active = !req.active;
      renderCmsComparison();
    });

    // DMs Drawer interactions
    document.getElementById('dmDrawer').addEventListener('click', (e) => {
      const pill = e.target.closest('[data-dm-thread]');
      if (pill) {
        state.activeDmThreadId = pill.dataset.dmThread;
        state.dms[state.activeDmThreadId].unread = 0;
        renderDmDrawer();
        renderHeaderMetrics();
        return;
      }
      const quick = e.target.closest('[data-quick-reply]');
      if (quick) {
        document.getElementById('dmInput').value = quick.dataset.quickReply;
        document.getElementById('dmInput').focus();
        return;
      }
      const jump = e.target.closest('[data-dm-jump]');
      if (jump) {
        state.selectedContractId = jump.dataset.dmJump;
        closeAllOverlays();
        switchTab('escrow');
        renderEscrow();
      }
    });

    document.getElementById('dmForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('dmInput');
      const text = input.value.trim();
      if (!text) return;
      const threadId = state.activeDmThreadId;
      const thread = state.dms[threadId];
      if (!thread) return;

      thread.messages.push({ from: 'me', text, time: 'Только что' });
      input.value = '';
      renderDmDrawer();

      window.setTimeout(() => {
        if (!state.dms[threadId]) return;
        state.dms[threadId].messages.push({
          from: 'peer',
          text: 'Принято! Зафиксировал в контексте сделки и обновил статус этапа.',
          time: 'Только что',
        });
        renderDmDrawer();
      }, 800);
    });

    // Balance modal operations
    document.getElementById('balanceModalBody').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wallet-op]');
      if (!btn) return;
      const [op, rawAmount] = btn.dataset.walletOp.split(':');
      const amount = Number(rawAmount);
      if (op === 'deposit') {
        state.balance.available += amount;
        state.transactions.unshift({ time: 'Только что', label: 'Пополнение счёта через СБП', amount: `+${formatRub(amount)}`, kind: 'in' });
        showToast(`Баланс пополнен на ${formatRub(amount)}`);
      } else if (op === 'withdraw') {
        if (state.balance.available < amount) {
          showToast('Недостаточно доступных средств для вывода', 'rose');
          return;
        }
        state.balance.available -= amount;
        state.transactions.unshift({ time: 'Только что', label: 'Вывод средств на карту / СБП', amount: `-${formatRub(amount)}`, kind: 'out' });
        showToast(`Заявка на вывод ${formatRub(amount)} выполнена`);
      }
      renderBalanceModal();
      renderHeaderMetrics();
    });

    // Action Modal Forms (Publish Project / Create Gig)
    document.getElementById('actionModalBody').addEventListener('submit', (e) => {
      if (e.target.id === 'newProjectForm') {
        e.preventDefault();
        const fd = new FormData(e.target);
        const newPrj = {
          id: `prj-${Date.now()}`,
          category: String(fd.get('category') || 'dev'),
          title: String(fd.get('title') || '').trim(),
          desc: String(fd.get('desc') || '').trim(),
          budget: Math.max(5000, Number(fd.get('budget')) || 50000),
          deadlineDays: Math.max(1, Number(fd.get('days')) || 14),
          urgent: fd.get('urgent') === 'on',
          verifiedPayment: true,
          clientName: 'Вы (Заказчик)',
          postedAgo: 'Только что',
          skills: [CATEGORY_LABELS[fd.get('category')] || 'Задача', 'Эскроу'],
          bids: [],
        };
        state.projects.unshift(newPrj);
        state.expandedProjectId = newPrj.id;
        closeAllOverlays();
        switchTab('projects');
        renderProjects();
        renderHeaderMetrics();
        showToast('Проект опубликован на бирже и открыт для откликов');
      } else if (e.target.id === 'newGigForm') {
        e.preventDefault();
        const fd = new FormData(e.target);
        const price = Math.max(1500, Number(fd.get('price')) || 15000);
        const days = Math.max(1, Number(fd.get('days')) || 3);
        const newGig = {
          id: `gig-${Date.now()}`,
          category: String(fd.get('category') || 'dev'),
          title: String(fd.get('title') || '').trim(),
          desc: String(fd.get('desc') || '').trim(),
          sellerName: 'Вы (Единый профиль)',
          sellerRole: 'Специалист PRO',
          avatar: AVATARS.sergey,
          rating: 5.0,
          orders: 1,
          days,
          basePrice: price,
          promoted: false,
          tiers: [
            { name: 'Базовый', desc: 'Основной объём по описанию', price, days },
            { name: 'Стандарт', desc: 'Расширенный пакет + доработки', price: Math.round(price * 1.75), days: days + 2 },
            { name: 'Бизнес', desc: 'Под ключ с приоритетом', price: Math.round(price * 2.8), days: days + 5 },
          ],
          upsells: [
            { id: 'u1', label: 'Экспресс-выполнение', price: Math.round(price * 0.3) },
            { id: 'u2', label: 'Передача исходников', price: 2500 },
          ],
        };
        state.gigs.unshift(newGig);
        closeAllOverlays();
        switchTab('gigs');
        renderGigs();
        renderHeaderMetrics();
        showToast('Новый гиг опубликован в каталоге');
      }
    });
  }

  // Initial render
  bindEvents();
  renderHero();
  renderGigs();
  renderProjects();
  renderEscrow();
  renderCmsComparison();
  renderNotifications();
  window.requestAnimationFrame(updateNavIndicator);
  window.setTimeout(updateNavIndicator, 180);
})();
