'use strict';

(function initMarketplaceApp() {
  const CATEGORY_LABELS = {
    all: 'Все',
    dev: 'Разработка',
    design: 'Дизайн',
    marketing: 'Маркетинг',
    ai: 'AI и автоматизация',
  };

  const CATEGORY_ORDER = ['all', 'dev', 'design', 'marketing', 'ai'];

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
      perks: ['Сниженная комиссия 5%', '2 буста гига в месяц', 'Приоритет в арбитраже до 4 ч'],
    },
    {
      id: 'studio',
      name: 'Студия',
      price: 4990,
      feeRate: 0.03,
      perks: ['Минимальная комиссия 3%', 'Командные роли и доступы', 'Выделение откликов в топе'],
    },
  ];

  const CMS_REQUIREMENTS = [
    { id: 'dual', label: 'Гиги + конкурсные проекты', active: true },
    { id: 'roles', label: '1 профиль = 2 роли', active: true },
    { id: 'escrow_ru', label: 'Единый баланс + Эскроу РФ (СБП / ЮKassa)', active: true },
    { id: 'disputes', label: 'Этапы, автоприёмка и диспуты', active: true },
    { id: 'billing', label: 'Подписки PRO, апсейлы и буст', active: true },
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
      payments: 'Только Stripe Connect (нет РФ и СБП)',
      scores: { dual: 50, roles: 68, escrow_ru: 15, disputes: 45, billing: 58, referral: 38 },
      pros: [
        'Быстрый запуск витрины услуг без собственного бэкенда',
        'Готовые базовые транзакции и чат для западных рынков',
      ],
      cons: [
        'Нет нативной поддержки ЮKassa, Т-Банка, СБП и номинальных счетов',
        'Сложно объединить каталог гигов, тендеры и общий кошелёк',
      ],
    },
    {
      id: 'microjob',
      name: 'MicrojobEngine',
      subtitle: 'WordPress-тема под микроуслуги',
      recommended: false,
      timeline: '4–6 недель',
      budget: 'Лицензия от $89 + доработки PHP',
      payments: 'Сторонние шлюзы без полноценного эскроу',
      scores: { dual: 60, roles: 58, escrow_ru: 48, disputes: 52, billing: 64, referral: 72 },
      pros: [
        'Готовый каркас витрины гигов и простая публикация пакетов',
        'Богатая экосистема плагинов WordPress для SEO и контента',
      ],
      cons: [
        'Конфликты плагинов при добавлении конкурсов со ставками',
        'Слабая транзакционная целостность кошелька при нагрузке',
      ],
    },
    {
      id: 'taskhive',
      name: 'TaskHive',
      subtitle: 'WordPress + экосистема HivePress',
      recommended: false,
      timeline: '3–5 недель',
      budget: 'От $89 + платные расширения HivePress',
      payments: 'WooCommerce / ручные выплаты, нет РФ-эскроу',
      scores: { dual: 76, roles: 72, escrow_ru: 55, disputes: 62, billing: 74, referral: 65 },
      pros: [
        'Есть модули услуг и заявок с предложениями в одной экосистеме',
        'Чище архитектура расширений, чем у старых WP-тем',
      ],
      cons: [
        'Зависимость от WooCommerce: нет двойной записи баланса и РФ-эскроу',
        'Упирается в производительность WP при росте чатов и сделок',
      ],
    },
    {
      id: 'laravel',
      name: 'Laravel Marketplace',
      subtitle: 'Кастомное ядро (Laravel 11 + PostgreSQL + Redis)',
      recommended: true,
      timeline: '6–10 недель (MVP + Эскроу)',
      budget: 'Разовая разработка, 0% SaaS-роялти',
      payments: 'Нативные ЮKassa, Т-Банк, СБП, номинальный счёт',
      scores: { dual: 100, roles: 100, escrow_ru: 100, disputes: 100, billing: 98, referral: 96 },
      pros: [
        '100% покрытие ТЗ: гиги + конкурсы + единый баланс + 2 роли',
        'Атомарный ledger-кошелёк, WebSockets для ЛС и таймеры автоприёмки',
      ],
      cons: [
        'Требует первоначального этапа проектирования и разработки',
      ],
    },
  ];

  const CMS_TABLE_ROWS = [
    ['Гиги + конкурсные проекты', 'Частично (нужен второй сервис)', 'Через конфликтные плагины', 'Базово через расширения Requests', 'Единое ядро заказов и ставок'],
    ['1 пользователь = 2 роли', 'Раздельные сценарии', 'Переключение через хуки WP', 'Ограничено ролями WP', 'Мгновенное переключение без релогина'],
    ['Единый баланс и эскроу РФ', 'Нет (только Stripe Connect)', 'Самописные шлюзы, риск гонок', 'Через WooCommerce, без холда РФ', 'Ledger-баланс + ЮKassa / СБП'],
    ['Этапы, дедлайны и автоприёмка', 'Фиксированный поток', 'Один статус «Завершён»', 'Базовое подтверждение заказа', 'Гибкие milestones + очереди Redis'],
    ['Диспуты и кабинет арбитра', 'Ручная переписка в саппорте', 'Тикеты без заморозки таймера', 'Базовая жалоба по заказу', 'Заморозка таймера, 50/50, аудит-лог'],
    ['Подписки PRO, апсейлы, буст', 'Внешний биллинг', 'Плагины WooCommerce', 'Платные аддоны Memberships', 'Встроенный биллинг и тарифные комиссии'],
    ['Личные сообщения и уведомления', 'Без привязки к этапам', 'Поллинг (нагрузка на БД)', 'Простые сообщения без WebSockets', 'WebSockets + контекст этапов сделки'],
    ['Реферальная программа', 'Внешние трекеры', 'Отдельный плагин', 'Через сторонний affiliate-плагин', 'Начисление % сразу на единый баланс'],
    ['Владение кодом и масштаб', 'Vendor lock-in', 'Тяжело выше 30–50k юзеров', 'Ограничения ядра WordPress', 'Полный контроль и горизонтальный рост'],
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
      search: '',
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
        visualType: 'design-ui',
        title: 'Дизайн-система и личный кабинет SaaS в Figma',
        desc: 'Соберу UI-кит на автолейаутах, состояния всех форм, адаптив под мобильные экраны и передам токены разработке.',
        sellerName: 'Мария Соколова',
        initials: 'МС',
        sellerRole: 'Product Designer · PRO',
        rating: 4.98,
        orders: 142,
        days: 4,
        basePrice: 18500,
        promoted: true,
        tiers: [
          { name: 'Базовый', desc: 'До 4 экранов + UI-кит', price: 18500, days: 4 },
          { name: 'Стандарт', desc: 'До 10 экранов + адаптив', price: 34000, days: 7 },
          { name: 'Бизнес', desc: 'Полный продукт + прототип', price: 58000, days: 12 },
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
        visualType: 'dev-escrow',
        title: 'Интеграция платежей ЮKassa, СБП и эскроу-логики',
        desc: 'Подключу приём платежей, вебхуки, идемпотентный биллинг и резервирование средств на Laravel или Node.js.',
        sellerName: 'Артём Волков',
        initials: 'АВ',
        sellerRole: 'Backend Lead · 7 лет',
        rating: 4.95,
        orders: 89,
        days: 3,
        basePrice: 24000,
        promoted: true,
        tiers: [
          { name: 'Базовый', desc: 'Оплата картой + вебхуки', price: 24000, days: 3 },
          { name: 'Стандарт', desc: 'Эскроу-этапы + выплаты СБП', price: 42000, days: 6 },
          { name: 'Бизнес', desc: 'Биллинг + подписки + 54-ФЗ', price: 74000, days: 10 },
        ],
        upsells: [
          { id: 'u1', label: 'Автоматические чеки 54-ФЗ', price: 4500 },
          { id: 'u2', label: 'Нагрузочное тестирование и автотесты', price: 6000 },
        ],
      },
      {
        id: 'gig-3',
        category: 'ai',
        visualType: 'ai-flow',
        title: 'AI-ассистент в Telegram и CRM для квалификации заявок',
        desc: 'Разверну умного бота с базой знаний, расчётом сметы и передачей горячих лидов в amoCRM или Битрикс24.',
        sellerName: 'Дмитрий Орлов',
        initials: 'ДО',
        sellerRole: 'AI Automation Engineer',
        rating: 4.92,
        orders: 64,
        days: 3,
        basePrice: 16000,
        promoted: false,
        tiers: [
          { name: 'Базовый', desc: 'Бот + база знаний (RAG)', price: 16000, days: 3 },
          { name: 'Стандарт', desc: 'Бот + интеграция с CRM', price: 29000, days: 5 },
          { name: 'Бизнес', desc: 'Омниканальность + аналитика', price: 49000, days: 9 },
        ],
        upsells: [
          { id: 'u1', label: 'Распознавание голосовых сообщений', price: 3200 },
          { id: 'u2', label: 'Деплой на ваш VPS с мониторингом', price: 4000 },
        ],
      },
      {
        id: 'gig-4',
        category: 'dev',
        visualType: 'dev-speed',
        title: 'Высокоскоростной лендинг с анимациями и SEO-базой',
        desc: 'Адаптивная вёрстка без тяжёлых конструкторов, оценка 95+ в Lighthouse, чистый код и подключение аналитики.',
        sellerName: 'Илья Громов',
        initials: 'ИГ',
        sellerRole: 'Frontend Developer',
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
        visualType: 'marketing-bars',
        title: 'Запуск Яндекс.Директ и сквозная аналитика для B2B',
        desc: 'Соберу семантику, настрою поиск и РСЯ, подключу коллтрекинг и соберу дашборд окупаемости по сделкам.',
        sellerName: 'Елена Морозова',
        initials: 'ЕМ',
        sellerRole: 'Performance Marketer',
        rating: 4.91,
        orders: 77,
        days: 3,
        basePrice: 19000,
        promoted: false,
        tiers: [
          { name: 'Базовый', desc: 'Аудит и настройка 2 кампаний', price: 19000, days: 3 },
          { name: 'Стандарт', desc: 'Полный запуск + ведение 14 дн.', price: 35000, days: 5 },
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
        visualType: 'design-brand',
        title: 'Упаковка бренда и презентация для маркетплейса',
        desc: 'Фирменный стиль, логотип, гайдлайн, шаблоны карточек и инвесторский pitch deck с чистой типографикой.',
        sellerName: 'Ксения Белова',
        initials: 'КБ',
        sellerRole: 'Brand Designer',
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
          { id: 'u1', label: 'Набор иконок и шаблонов соцсетей', price: 4500 },
          { id: 'u2', label: 'Адаптация под тёмный фон', price: 2800 },
        ],
      },
    ],
    projects: [
      {
        id: 'prj-101',
        category: 'dev',
        title: 'Разработка MVP биржи фриланса: гиги + конкурсы + эскроу',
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
            initials: 'АВ',
            rating: 4.95,
            price: 265000,
            days: 32,
            highlighted: true,
            text: 'Реализовывал 2 маркетплейса на Laravel 11 с двойной записью баланса (ledger) и арбитражем. Готов разбить работу на 3 прозрачных этапа в эскроу.',
          },
          {
            id: 'bid-2',
            author: 'Илья Громов',
            initials: 'ИГ',
            rating: 4.97,
            price: 290000,
            days: 30,
            highlighted: false,
            text: 'Предлагаю архитектуру Laravel API + Vue 3 SPA с мгновенным переключением ролей, WebSockets-чатом и панелью арбитра.',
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
            initials: 'МС',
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
            initials: 'ДО',
            rating: 4.92,
            price: 138000,
            days: 16,
            highlighted: false,
            text: 'Построю гибридный классификатор (правила + лёгкая модель) с задержкой менее 180 мс и панелью разбора инцидентов.',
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
            initials: 'АВ',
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
        type: 'Гиг · Стандарт + 1 апсейл',
        counterpartyFreelancer: 'Мария Соколова',
        initials: 'МС',
        deadlineText: 'Автоприёмка через 18ч 42м',
        status: 'review', // 'active' | 'review' | 'dispute' | 'completed'
        disputeReason: '',
        milestones: [
          { id: 'm1', title: 'Аудит UX и прототип ключевых экранов', amount: 18000, due: 'Сдан 02.12', status: 'released' },
          { id: 'm2', title: 'UI-кит, адаптив и экран эскроу', amount: 28000, due: 'На проверке · до 07.12', status: 'review' },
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
        type: 'Проект · Конкурс',
        counterpartyFreelancer: 'Артём Волков',
        initials: 'АВ',
        deadlineText: 'До сдачи 2д 06ч',
        status: 'active',
        disputeReason: '',
        milestones: [
          { id: 'm1', title: 'Схема транзакций и тестовый шлюз', amount: 20000, due: 'Сдан 04.12', status: 'released' },
          { id: 'm2', title: 'Боевой приём СБП и заморозка этапов', amount: 36000, due: 'В работе · до 09.12', status: 'funded' },
        ],
        logs: [
          { time: '04.12, 16:12', text: 'Этап 1 оплачен из эскроу — 20 000 ₽' },
          { time: '01.12, 09:30', text: 'Сделка открыта по итогам конкурсной ставки' },
        ],
      },
      {
        id: 'cnt-4752',
        code: '#4752',
        title: 'AI-бот квалификации заявок с интеграцией CRM',
        type: 'Гиг · Базовый',
        counterpartyFreelancer: 'Дмитрий Орлов',
        initials: 'ДО',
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
        initials: 'МС',
        dealLabel: 'Сделка #4821 · Остаток эскроу 46 000 ₽',
        unread: 1,
        messages: [
          { from: 'peer', text: 'Добрый день! Выгрузила финальный UI-кит и мобильный экран эскроу в Figma. Проверьте, пожалуйста, этап 2.', time: '14:20' },
          { from: 'me', text: 'Спасибо, смотрю прямо сейчас. Кнопка открытия диспута и таймер читаются отлично.', time: '14:26' },
          { from: 'peer', text: 'Если всё ок, можно нажать «Принять и выплатить» — сразу перейду к токенам 3-го этапа.', time: '14:29' },
        ],
      },
      'cnt-4796': {
        peerName: 'Артём Волков',
        initials: 'АВ',
        dealLabel: 'Сделка #4796 · Эскроу 36 000 ₽',
        unread: 1,
        messages: [
          { from: 'peer', text: 'Вебхуки ЮKassa на стейджинге проходят идемпотентно. Завтра покажу тест автоприёмки.', time: 'Вчера, 19:05' },
        ],
      },
      'cnt-4752': {
        peerName: 'Дмитрий Орлов + Арбитр',
        initials: 'ДО',
        dealLabel: 'Сделка #4752 · Арбитраж · 16 000 ₽',
        unread: 0,
        messages: [
          { from: 'system', text: 'Арбитр подключился к сделке. Автоприёмка остановлена до вынесения решения.' },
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
        title: 'Новая ставка на проект «MVP биржи фриланса»',
        desc: 'Артём Волков предложил 265 000 ₽ и срок 32 дня (выделенная ставка).',
        time: '1 час назад',
      },
      {
        id: 'n-3',
        unread: true,
        tab: 'escrow',
        contractId: 'cnt-4752',
        title: 'Арбитр запросил подтверждение по #4752',
        desc: 'Выберите компромисс 50/50 или снятие спора в кабинете эскроу.',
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
      el.style.transition = 'opacity 180ms ease, transform 180ms ease';
      window.setTimeout(() => el.remove(), 200);
    }, 3200);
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

  function renderGigVisual(visualType) {
    switch (visualType) {
      case 'design-ui':
        return `
          <div class="gig-schematic-card">
            <svg viewBox="0 0 220 72" width="100%" height="66" fill="none" aria-hidden="true">
              <rect x="2" y="4" width="60" height="64" rx="5" fill="#F3F1EC" stroke="#E2DFD7"/>
              <rect x="10" y="14" width="32" height="5" rx="2.5" fill="#141413"/>
              <rect x="10" y="25" width="42" height="4" rx="2" fill="#CFCBC2"/>
              <rect x="10" y="34" width="36" height="4" rx="2" fill="#CFCBC2"/>
              <rect x="10" y="52" width="44" height="8" rx="4" fill="#1D7A4C" fill-opacity="0.16"/>
              <rect x="70" y="4" width="148" height="28" rx="5" fill="#FAF9F6" stroke="#E2DFD7"/>
              <rect x="80" y="14" width="68" height="5" rx="2.5" fill="#141413"/>
              <rect x="174" y="12" width="34" height="10" rx="5" fill="#141413"/>
              <rect x="70" y="38" width="70" height="30" rx="5" fill="#FAF9F6" stroke="#E2DFD7"/>
              <rect x="148" y="38" width="70" height="30" rx="5" fill="#FAF9F6" stroke="#E2DFD7"/>
              <rect x="80" y="48" width="38" height="4" rx="2" fill="#96938A"/>
              <rect x="80" y="56" width="26" height="5" rx="2" fill="#141413"/>
              <rect x="158" y="48" width="38" height="4" rx="2" fill="#96938A"/>
              <rect x="158" y="56" width="28" height="5" rx="2" fill="#1D7A4C"/>
            </svg>
          </div>`;
      case 'dev-escrow':
        return `
          <div class="gig-schematic-card">
            <svg viewBox="0 0 220 72" width="100%" height="66" fill="none" aria-hidden="true">
              <rect x="4" y="18" width="56" height="36" rx="6" fill="#FAF9F6" stroke="#D6D2C9"/>
              <text x="32" y="39" text-anchor="middle" fill="#141413" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="600">СБП</text>
              <path d="M62 36H84" stroke="#96938A" stroke-width="1.5" stroke-dasharray="3 3"/>
              <rect x="86" y="12" width="60" height="48" rx="7" fill="#141413"/>
              <text x="116" y="34" text-anchor="middle" fill="#FAF9F6" font-size="9" font-family="JetBrains Mono, monospace" font-weight="600">ESCROW</text>
              <text x="116" y="47" text-anchor="middle" fill="#5EC792" font-size="8" font-family="JetBrains Mono, monospace">LOCKED</text>
              <path d="M148 36H168" stroke="#1D7A4C" stroke-width="1.5"/>
              <rect x="170" y="18" width="46" height="36" rx="6" fill="#ECF6F0" stroke="#C4E2D0"/>
              <path d="M187 36L191 40L199 31" stroke="#1D7A4C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>`;
      case 'ai-flow':
        return `
          <div class="gig-schematic-card">
            <svg viewBox="0 0 220 72" width="100%" height="66" fill="none" aria-hidden="true">
              <rect x="6" y="10" width="114" height="20" rx="6" fill="#F3F1EC" stroke="#E2DFD7"/>
              <rect x="14" y="18" width="76" height="4" rx="2" fill="#6F6D66"/>
              <rect x="94" y="38" width="120" height="24" rx="6" fill="#141413"/>
              <rect x="104" y="46" width="66" height="4" rx="2" fill="#FAF9F6"/>
              <rect x="104" y="53" width="42" height="3.5" rx="1.75" fill="#5EC792"/>
              <circle cx="198" cy="50" r="6" fill="#1D7A4C"/>
              <path d="M195.5 50L197.3 51.8L200.8 48.2" stroke="#FAF9F6" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </div>`;
      case 'dev-speed':
        return `
          <div class="gig-schematic-card">
            <svg viewBox="0 0 220 72" width="100%" height="66" fill="none" aria-hidden="true">
              <circle cx="46" cy="36" r="24" stroke="#E7E5E0" stroke-width="5"/>
              <circle cx="46" cy="36" r="24" stroke="#1D7A4C" stroke-width="5" stroke-dasharray="142 160" stroke-linecap="round" transform="rotate(-90 46 36)"/>
              <text x="46" y="40" text-anchor="middle" fill="#141413" font-size="12" font-family="JetBrains Mono, monospace" font-weight="700">98</text>
              <rect x="92" y="15" width="116" height="7" rx="3.5" fill="#141413"/>
              <rect x="92" y="30" width="90" height="5" rx="2.5" fill="#CFCBC2"/>
              <rect x="92" y="42" width="74" height="5" rx="2.5" fill="#CFCBC2"/>
              <rect x="92" y="54" width="52" height="6" rx="3" fill="#ECF6F0"/>
            </svg>
          </div>`;
      case 'marketing-bars':
        return `
          <div class="gig-schematic-card">
            <svg viewBox="0 0 220 72" width="100%" height="66" fill="none" aria-hidden="true">
              <line x1="12" y1="60" x2="208" y2="60" stroke="#E2DFD7"/>
              <rect x="20" y="42" width="22" height="18" rx="3" fill="#E7E5E0"/>
              <rect x="52" y="34" width="22" height="26" rx="3" fill="#D6D2C9"/>
              <rect x="84" y="28" width="22" height="32" rx="3" fill="#B5B0A5"/>
              <rect x="116" y="20" width="22" height="40" rx="3" fill="#6F6D66"/>
              <rect x="148" y="14" width="22" height="46" rx="3" fill="#141413"/>
              <rect x="180" y="8" width="22" height="52" rx="3" fill="#1D7A4C"/>
            </svg>
          </div>`;
      default:
        return `
          <div class="gig-schematic-card">
            <svg viewBox="0 0 220 72" width="100%" height="66" fill="none" aria-hidden="true">
              <rect x="8" y="8" width="60" height="56" rx="6" fill="#141413"/>
              <text x="38" y="42" text-anchor="middle" fill="#FAF9F6" font-size="19" font-family="Manrope, sans-serif" font-weight="700">Aa</text>
              <rect x="80" y="10" width="130" height="14" rx="4" fill="#F3F1EC"/>
              <rect x="80" y="30" width="60" height="34" rx="5" fill="#FAF9F6" stroke="#E2DFD7"/>
              <rect x="148" y="30" width="62" height="34" rx="5" fill="#ECF6F0" stroke="#C4E2D0"/>
              <circle cx="110" cy="47" r="7" fill="#141413"/>
              <circle cx="179" cy="47" r="7" fill="#1D7A4C"/>
            </svg>
          </div>`;
    }
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-tab[data-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('is-active', panel.id === `panel-${tabName}`);
    });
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
        ? 'Режим Заказчика: заказ гигов, выбор ставок и выплата этапов'
        : 'Режим Исполнителя: ставки на конкурсы, буст гигов и сдача работ',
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
    document.getElementById('heroPlanChip').textContent = `Тариф ${plan.name} · Комиссия ${Math.round(plan.feeRate * 100)}%`;

    document.getElementById('navGigsCount').textContent = String(state.gigs.length);
    document.getElementById('navProjectsCount').textContent = String(state.projects.length);
    document.getElementById('navEscrowCount').textContent = String(state.contracts.length);

    const activeDeal = state.contracts.find((c) => c.id === state.selectedContractId) || state.contracts[0];
    if (activeDeal) {
      const statusMap = {
        review: 'На проверке',
        active: 'В работе',
        dispute: 'Арбитраж',
        completed: 'Завершена',
      };
      document.getElementById('heroActiveDealLabel').textContent = `Сделка ${activeDeal.code} · ${statusMap[activeDeal.status] || 'Активна'}`;
    }

    const notifCount = getUnreadNotifCount();
    const notifBadge = document.getElementById('notifBadge');
    notifBadge.textContent = String(notifCount);
    notifBadge.classList.toggle('is-zero', notifCount === 0);

    const dmCount = getUnreadDmCount();
    const dmBadge = document.getElementById('dmBadge');
    dmBadge.textContent = String(dmCount);
    dmBadge.classList.toggle('is-zero', dmCount === 0);

    const claimVal = document.getElementById('claimReferralVal');
    if (claimVal) claimVal.textContent = formatRub(state.balance.referralPending);
    const claimBtn = document.getElementById('claimReferralBtn');
    if (claimBtn) claimBtn.disabled = state.balance.referralPending <= 0;
  }

  function renderHero() {
    const isBuyer = state.role === 'buyer';
    document.getElementById('heroRoleLabel').textContent = isBuyer
      ? 'Единый аккаунт · Режим заказчика'
      : 'Единый аккаунт · Режим исполнителя';

    document.getElementById('heroTitle').innerHTML = isBuyer
      ? 'Гиги по фикс-цене и конкурсы<br><span class="editorial-title-muted">с единым балансом и защитой эскроу</span>'
      : 'Продавайте пакеты услуг и<br><span class="editorial-title-muted">выигрывайте конкурсные проекты</span>';

    document.getElementById('heroSub').textContent = isBuyer
      ? 'Покупайте готовые услуги с доп-опциями или собирайте ставки на проект. Два режима в одном профиле, поэтапная оплата, арбитраж и мгновенный чат по сделке.'
      : 'Размещайте гиги с апсейлами, выделяйте ставки на конкурсах, получайте гарантированные выплаты из эскроу и выводите средства с единого баланса.';

    document.getElementById('heroPrimaryCtaText').textContent = isBuyer ? 'Опубликовать проект' : 'Создать гиг';
    document.getElementById('railRoleText').textContent = isBuyer ? 'Заказчик · Единый профиль' : 'Исполнитель · Единый профиль';

    renderHeaderMetrics();
  }

  function renderCategoryBar(containerId, items, activeCat, dataAttr) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = CATEGORY_ORDER.map((cat) => {
      const count = cat === 'all' ? items.length : items.filter((i) => i.category === cat).length;
      const isActive = activeCat === cat;
      return `
        <button type="button" class="cat-tab ${isActive ? 'is-active' : ''}" ${dataAttr}="${escapeHtml(cat)}" role="tab" aria-selected="${isActive ? 'true' : 'false'}">
          <span>${escapeHtml(CATEGORY_LABELS[cat])}</span>
          <sup class="cat-sup tabular">${count}</sup>
        </button>
      `;
    }).join('');
  }

  function renderGigs() {
    renderCategoryBar('gigCategoryFilters', state.gigs, state.gigFilter.category, 'data-cat');

    const grid = document.getElementById('gigsGrid');
    const q = state.gigFilter.search.trim().toLowerCase();
    let list = state.gigs.filter((g) => {
      if (state.gigFilter.category !== 'all' && g.category !== state.gigFilter.category) return false;
      if (q && !(`${g.title} ${g.desc} ${g.sellerName} ${CATEGORY_LABELS[g.category] || ''}`.toLowerCase().includes(q))) return false;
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
      grid.innerHTML = `<div class="empty-state">
        <strong>Гиги по запросу не найдены</strong>
        <span>Сбросьте категорию или измените поисковый запрос.</span>
      </div>`;
      return;
    }

    const isBuyer = state.role === 'buyer';
    grid.innerHTML = list
      .map((gig) => {
        const actionBtn = isBuyer
          ? `<button type="button" class="btn btn-ink btn-sm" data-open-cart="${escapeHtml(gig.id)}">Заказать</button>`
          : gig.promoted
          ? `<span class="status-tag is-escrow"><span class="status-dot"></span>В топе</span>`
          : `<button type="button" class="btn btn-outline btn-sm" data-boost-gig="${escapeHtml(gig.id)}">Буст · 1 200 ₽</button>`;

        return `
          <article class="gig-card">
            <div>
              <div class="gig-preview">
                <div class="gig-preview-top">
                  <span class="gig-cat-label">${escapeHtml(CATEGORY_LABELS[gig.category] || 'Услуга')}</span>
                  ${
                    gig.promoted
                      ? `<span class="gig-meta-badge is-top">Топ · Эскроу</span>`
                      : `<span class="gig-meta-badge tabular">${gig.days} дн.</span>`
                  }
                </div>
                <div class="gig-schematic">${renderGigVisual(gig.visualType)}</div>
              </div>

              <div class="gig-body" style="margin-top: 12px;">
                <h3 class="gig-title">${escapeHtml(gig.title)}</h3>
                <p class="gig-desc">${escapeHtml(gig.desc)}</p>
                <div class="gig-specs-line">
                  <span>3 тарифа</span>
                  <span class="spec-dot" aria-hidden="true">·</span>
                  <span>+${gig.upsells.length} опции</span>
                  <span class="spec-dot" aria-hidden="true">·</span>
                  <span>Защита эскроу</span>
                </div>
              </div>
            </div>

            <div>
              <div class="gig-seller-row">
                <div class="seller-info">
                  <span class="monogram" aria-hidden="true">${escapeHtml(gig.initials)}</span>
                  <div>
                    <div class="seller-name">${escapeHtml(gig.sellerName)}</div>
                    <div class="seller-sub">${escapeHtml(gig.sellerRole)} · ${gig.orders} сделок</div>
                  </div>
                </div>
                <span class="rating-inline tabular">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ${gig.rating.toFixed(2)}
                </span>
              </div>

              <div class="gig-footer" style="margin-top: 10px;">
                <div class="price-block">
                  <span class="price-label">Фикс-цена от</span>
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
    renderCategoryBar('projectCategoryFilters', state.projects, state.projectFilter.category, 'data-pcat');

    const container = document.getElementById('projectsList');
    const q = state.projectFilter.search.trim().toLowerCase();
    const list = state.projects.filter((p) => {
      if (state.projectFilter.category !== 'all' && p.category !== state.projectFilter.category) return false;
      if (state.projectFilter.urgentOnly && !p.urgent) return false;
      if (q && !(`${p.title} ${p.desc} ${p.skills.join(' ')}`.toLowerCase().includes(q))) return false;
      return true;
    });

    if (list.length === 0) {
      container.innerHTML = `<div class="empty-state">
        <strong>Подходящих конкурсных проектов нет</strong>
        <span>Снимите фильтр срочности или опубликуйте новую задачу.</span>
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
                        <span class="monogram ${b.highlighted ? 'is-dark' : ''}" aria-hidden="true">${escapeHtml(b.initials)}</span>
                        <div>
                          <div class="seller-name">
                            ${escapeHtml(b.author)}
                            ${b.highlighted ? ' · <span style="color: var(--escrow); font-size: 11.5px;">Выделена</span>' : ''}
                          </div>
                          <div class="seller-sub tabular">Рейтинг ${b.rating.toFixed(2)} · Срок ${b.days} дн.</div>
                        </div>
                      </div>
                      <div class="bid-price-col">
                        <span class="bid-price tabular">${formatRub(b.price)}</span>
                        ${
                          isBuyer
                            ? `<button type="button" class="btn btn-ink btn-sm" data-hire-bid="${escapeHtml(prj.id)}:${escapeHtml(b.id)}">Нанять в эскроу</button>`
                            : ''
                        }
                      </div>
                    </div>
                    <p class="bid-text">${escapeHtml(b.text)}</p>
                  </div>
                `
              )
              .join('')
          : `<div class="bid-item"><p class="bid-text">Ставок пока нет — отправьте первое предложение по проекту.</p></div>`;

        const bidFormHtml = `
          <form class="bid-form" data-bid-form="${escapeHtml(prj.id)}">
            <h4>Подать ставку на конкурс</h4>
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
              <span class="field-label">Предложение и разбивка этапов</span>
              <textarea name="text" class="textarea-field" rows="3" required placeholder="Опишите стек, релевантный опыт и план этапов в эскроу..."></textarea>
            </label>
            <label class="checkbox-row">
              <input type="checkbox" name="highlight">
              <span>Выделить ставку вверху списка (+350 ₽ с баланса)</span>
            </label>
            <button type="submit" class="btn btn-ink btn-sm">Отправить ставку</button>
          </form>
        `;

        return `
          <article class="project-card">
            <div class="project-head">
              <div>
                <div class="project-meta-row">
                  <span class="status-tag">${escapeHtml(CATEGORY_LABELS[prj.category] || 'Проект')}</span>
                  ${prj.urgent ? '<span class="status-tag is-amber"><span class="status-dot"></span>Срочный запуск</span>' : ''}
                  ${prj.verifiedPayment ? '<span class="status-tag is-escrow"><span class="status-dot"></span>Платёж верифицирован</span>' : ''}
                </div>
                <h3 class="project-title">${escapeHtml(prj.title)}</h3>
                <p class="project-desc">${escapeHtml(prj.desc)}</p>
              </div>
              <div class="project-budget-box">
                <div class="project-budget tabular">до ${formatRub(prj.budget)}</div>
                <div class="project-deadline tabular">Дедлайн: ${prj.deadlineDays} дн.</div>
              </div>
            </div>

            <div class="project-skills">
              ${prj.skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join('')}
            </div>

            <div class="project-footer">
              <div class="project-stats">
                <span>Заказчик: <strong>${escapeHtml(prj.clientName)}</strong></span>
                <span class="tabular">Ставок: <strong>${prj.bids.length}</strong></span>
                <span>${escapeHtml(prj.postedAgo)}</span>
              </div>
              <button type="button" class="btn ${isOpen ? 'btn-outline' : 'btn-ink'} btn-sm" data-toggle-project="${escapeHtml(prj.id)}">
                ${isOpen ? 'Скрыть ставки' : isBuyer ? `Смотреть ставки (${prj.bids.length})` : `Подать ставку (${prj.bids.length})`}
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
    const railStatusEl = document.getElementById('railStatusCard');

    const selected = state.contracts.find((c) => c.id === state.selectedContractId) || state.contracts[0];
    if (!selected) return;
    state.selectedContractId = selected.id;

    // Dark left rail contracts list
    listEl.innerHTML = state.contracts
      .map((c) => {
        const total = c.milestones.reduce((s, m) => s + m.amount, 0);
        let statusClass = 'is-escrow';
        let statusLabel = 'В работе';
        if (c.status === 'review') {
          statusClass = 'is-amber';
          statusLabel = 'На проверке';
        } else if (c.status === 'dispute') {
          statusClass = 'is-danger';
          statusLabel = 'Арбитраж';
        } else if (c.status === 'completed') {
          statusClass = 'is-escrow';
          statusLabel = 'Завершён';
        }

        return `
          <button type="button" class="rail-contract-btn ${c.id === selected.id ? 'is-selected' : ''}" data-select-contract="${escapeHtml(c.id)}">
            <div class="rail-contract-top">
              <span class="rail-deal-code tabular">${escapeHtml(c.code)}</span>
              <span class="rail-status-pill ${statusClass}">
                <span class="status-dot"></span>
                <span>${statusLabel}</span>
              </span>
            </div>
            <div class="rail-deal-title">${escapeHtml(c.title)}</div>
            <div class="rail-deal-foot">
              <span>${escapeHtml(c.counterpartyFreelancer)}</span>
              <strong class="tabular">${formatRub(total)}</strong>
            </div>
          </button>
        `;
      })
      .join('');

    // Dark rail bottom progress widget
    const allMilestones = state.contracts.flatMap((c) => c.milestones);
    const closedCount = allMilestones.filter((m) => m.status === 'released' || m.status === 'refunded').length;
    const completionPct = allMilestones.length ? Math.round((closedCount / allMilestones.length) * 100) : 0;
    railStatusEl.innerHTML = `
      <div class="rail-contract-top">
        <span class="rail-pct tabular">${completionPct}%</span>
        <span class="rail-status-pill is-escrow"><span class="status-dot"></span>Эскроу активен</span>
      </div>
      <div class="rail-progress-track">
        <div class="rail-progress-fill" style="width: ${completionPct}%;"></div>
      </div>
      <div class="rail-status-sub">
        Закрыто ${closedCount} из ${allMilestones.length} этапов. В защите сейчас <strong class="tabular" style="color: var(--rail-ink);">${formatRub(getTotalEscrowLocked())}</strong>.
      </div>
    `;

    // Pure white right bento workspace
    const totalSum = selected.milestones.reduce((s, m) => s + m.amount, 0);
    const releasedSum = selected.milestones.filter((m) => m.status === 'released').reduce((s, m) => s + m.amount, 0);
    const lockedSum = selected.milestones
      .filter((m) => m.status !== 'released' && m.status !== 'refunded')
      .reduce((s, m) => s + m.amount, 0);
    const isBuyer = state.role === 'buyer';

    const milestonesHtml = selected.milestones
      .map((m) => {
        let tagHtml = '<span class="status-tag">В эскроу</span>';
        let actionHtml = '';
        if (m.status === 'released') {
          tagHtml = '<span class="status-tag is-escrow"><span class="status-dot"></span>Выплачен</span>';
        } else if (m.status === 'refunded') {
          tagHtml = '<span class="status-tag">Компромисс 50/50</span>';
        } else if (m.status === 'dispute') {
          tagHtml = '<span class="status-tag is-danger"><span class="status-dot"></span>Заморожен</span>';
        } else if (m.status === 'review') {
          tagHtml = '<span class="status-tag is-amber"><span class="status-dot"></span>На проверке</span>';
          if (isBuyer) {
            actionHtml = `<button type="button" class="btn btn-escrow btn-sm" data-release-ms="${escapeHtml(selected.id)}:${escapeHtml(m.id)}">Принять и выплатить</button>`;
          }
        } else if (m.status === 'funded') {
          if (!isBuyer) {
            actionHtml = `<button type="button" class="btn btn-ink btn-sm" data-submit-ms="${escapeHtml(selected.id)}:${escapeHtml(m.id)}">Сдать на проверку</button>`;
          } else {
            actionHtml = `<button type="button" class="btn btn-outline btn-sm" data-release-ms="${escapeHtml(selected.id)}:${escapeHtml(m.id)}">Выплатить досрочно</button>`;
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
              ${tagHtml}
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
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
            <span>Активный арбитраж — таймер автоприёмки заморожен</span>
          </h4>
          <p class="dispute-reason-text">Причина: ${escapeHtml(selected.disputeReason)}</p>
          <div class="ws-actions">
            <button type="button" class="btn btn-ink btn-sm" data-resolve-dispute="split">Компромисс 50/50 (вернуть половину)</button>
            <button type="button" class="btn btn-outline btn-sm" data-resolve-dispute="release">Снять спор и выплатить этап</button>
          </div>
        </div>
      `;
    } else if (state.disputeComposerOpen && selected.status !== 'completed') {
      disputeSectionHtml = `
        <form class="dispute-box" id="disputeForm">
          <h4>Открытие диспута с заморозкой эскроу</h4>
          <label class="field-group">
            <span class="field-label">Причина обращения к арбитру</span>
            <select name="reasonType" class="select-field" style="width: 100%;">
              <option value="Нарушение согласованного дедлайна этапа">Нарушение согласованного дедлайна этапа</option>
              <option value="Результат не соответствует пунктам ТЗ">Результат не соответствует пунктам ТЗ</option>
              <option value="Исполнитель не выходит на связь более 24 часов">Исполнитель не выходит на связь более 24 часов</option>
            </select>
          </label>
          <label class="field-group">
            <span class="field-label">Комментарий и факты из переписки</span>
            <textarea name="reasonText" class="textarea-field" rows="2" required placeholder="Укажите расхождения по этапу..."></textarea>
          </label>
          <div class="ws-actions">
            <button type="submit" class="btn btn-danger-soft btn-sm">Заморозить эскроу и вызвать арбитра</button>
            <button type="button" class="btn btn-ghost btn-sm" id="cancelDisputeBtn">Отмена</button>
          </div>
        </form>
      `;
    }

    detailEl.innerHTML = `
      <div class="ws-header">
        <div>
          <div class="ws-deal-code">
            <span class="tabular">${escapeHtml(selected.code)}</span>
            <span>·</span>
            <span>${escapeHtml(selected.type)}</span>
          </div>
          <h2 class="ws-title">${escapeHtml(selected.title)}</h2>
          <div class="ws-subtitle">${escapeHtml(selected.deadlineText)} · Исполнитель: ${escapeHtml(selected.counterpartyFreelancer)}</div>
        </div>
        <div class="ws-actions">
          <button type="button" class="btn btn-outline btn-sm" data-open-dm-thread="${escapeHtml(selected.id)}">Чат сделки</button>
          ${
            selected.status !== 'dispute' && selected.status !== 'completed'
              ? `<button type="button" class="btn btn-danger-soft btn-sm" id="openDisputeComposerBtn">Открыть диспут</button>`
              : ''
          }
        </div>
      </div>

      <div class="ws-kpi-grid">
        <div class="ws-kpi-card">
          <span class="ws-kpi-label">Бюджет контракта</span>
          <strong class="ws-kpi-val tabular">${formatRub(totalSum)}</strong>
        </div>
        <div class="ws-kpi-card">
          <span class="ws-kpi-label">Выплачено по этапам</span>
          <strong class="ws-kpi-val tabular">${formatRub(releasedSum)}</strong>
        </div>
        <div class="ws-kpi-card">
          <span class="ws-kpi-label">Заморожено в эскроу</span>
          <strong class="ws-kpi-val is-escrow tabular">${formatRub(lockedSum)}</strong>
        </div>
      </div>

      <div class="milestones-list">${milestonesHtml}</div>

      ${disputeSectionHtml}

      <div class="timeline-box">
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
            <ul class="plan-perks">
              ${p.perks.map((perk) => `<li>${escapeHtml(perk)}</li>`).join('')}
            </ul>
          </div>
          <button type="button" class="btn ${active ? 'btn-ink' : 'btn-outline'} btn-sm" data-select-plan="${escapeHtml(p.id)}" ${active ? 'disabled' : ''}>
            ${active ? 'Активный' : 'Выбрать'}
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

    document.querySelectorAll('#refTierPills .cat-tab').forEach((btn) => {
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
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true">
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
        <article class="cms-card ${stack.recommended ? 'is-recommended' : ''}">
          <div>
            <div class="cms-score-row">
              <div>
                <span class="status-tag ${stack.recommended ? 'is-escrow' : ''}" style="margin-bottom: 8px;">
                  ${stack.recommended ? 'Рекомендуемый стек' : 'Готовая CMS'}
                </span>
                <h3 class="gig-title">${escapeHtml(stack.name)}</h3>
                <div class="seller-sub" style="margin-top: 2px;">${escapeHtml(stack.subtitle)}</div>
              </div>
              <div class="cms-score-val tabular">${avg}%</div>
            </div>

            <div class="score-bar-track">
              <div class="score-bar-fill" style="width: ${avg}%;"></div>
            </div>

            <div class="cms-meta-list">
              <div class="cms-meta-item"><span>Срок запуска</span><strong>${escapeHtml(stack.timeline)}</strong></div>
              <div class="cms-meta-item"><span>Экономика</span><strong>${escapeHtml(stack.budget)}</strong></div>
              <div class="cms-meta-item"><span>Платежи и РФ</span><strong>${escapeHtml(stack.payments)}</strong></div>
            </div>
          </div>

          <div class="cms-pros-cons">
            ${stack.pros
              .map(
                (p) => `<div class="cms-point is-pro">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
                  <span>${escapeHtml(p)}</span>
                </div>`
              )
              .join('')}
            ${stack.cons
              .map(
                (c) => `<div class="cms-point is-con">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" aria-hidden="true"><path d="M12 9v4m0 4h.01M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>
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
          <td>${escapeHtml(row[0])}</td>
          <td>${escapeHtml(row[1])}</td>
          <td>${escapeHtml(row[2])}</td>
          <td>${escapeHtml(row[3])}</td>
          <td class="is-highlight"><strong>${escapeHtml(row[4])}</strong></td>
        </tr>
      `
    ).join('');
  }

  function renderNotifications() {
    const list = document.getElementById('notifList');
    if (!state.notifications.length) {
      list.innerHTML = '<div style="padding: 18px; color: var(--muted); font-size: 13px;">Новых уведомлений нет.</div>';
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
    if (thread) thread.unread = 0;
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
    if (!state.dms[state.activeDmThreadId]) state.activeDmThreadId = keys[0];
    const activeThread = state.dms[state.activeDmThreadId];

    threadsEl.innerHTML = keys
      .map((id) => {
        const t = state.dms[id];
        return `
          <button type="button" class="dm-thread-pill ${id === state.activeDmThreadId ? 'is-active' : ''}" data-dm-thread="${escapeHtml(id)}">
            <span>${escapeHtml(t.peerName)}</span>
            ${t.unread ? `<span class="tabular" style="font-weight: 700;">(${t.unread})</span>` : ''}
          </button>
        `;
      })
      .join('');

    bannerEl.innerHTML = `
      <span>${escapeHtml(activeThread.dealLabel)}</span>
      <button type="button" class="text-link" data-dm-jump="${escapeHtml(state.activeDmThreadId)}">К этапам</button>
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

  // Cart Drawer (Gig + Up-sales into Escrow)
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
      <div>
        <span class="status-tag">${escapeHtml(CATEGORY_LABELS[gig.category] || 'Услуга')}</span>
        <h4 class="gig-title" style="margin-top: 8px;">${escapeHtml(gig.title)}</h4>
        <div class="seller-sub" style="margin-top: 4px;">Исполнитель: ${escapeHtml(gig.sellerName)} · Рейтинг ${gig.rating.toFixed(2)}</div>
      </div>

      <div class="field-group">
        <span class="field-label">Пакет услуги</span>
        <div class="tier-grid">
          ${gig.tiers
            .map(
              (t, idx) => `
                <button type="button" class="tier-btn ${idx === state.cart.tierIndex ? 'is-active' : ''}" data-cart-tier="${idx}">
                  <strong style="font-size: 13px;">${escapeHtml(t.name)}</strong>
                  <span class="tabular" style="font-weight: 700; color: var(--ink);">${formatRub(t.price)}</span>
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
      <button type="button" class="btn btn-ink" id="confirmCartOrderBtn" style="width: 100%;" ${canAfford ? '' : 'disabled'}>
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
    document.getElementById('balanceModalBody').innerHTML = `
      <div class="ws-kpi-grid">
        <div class="ws-kpi-card">
          <span class="ws-kpi-label">Доступно</span>
          <strong class="ws-kpi-val tabular">${formatRub(state.balance.available)}</strong>
        </div>
        <div class="ws-kpi-card">
          <span class="ws-kpi-label">В эскроу</span>
          <strong class="ws-kpi-val is-escrow tabular">${formatRub(getTotalEscrowLocked())}</strong>
        </div>
        <div class="ws-kpi-card">
          <span class="ws-kpi-label">Рефералы</span>
          <strong class="ws-kpi-val tabular">${formatRub(state.balance.referralPending)}</strong>
        </div>
      </div>

      <div class="bento-card" style="padding: 14px;">
        <div class="field-label">
          ${isBuyer ? 'Быстрое пополнение единого счёта (СБП / Карта РФ)' : 'Вывод средств на карту / СБП с единого счёта'}
        </div>
        <div class="ws-actions">
          ${
            isBuyer
              ? `
                <button type="button" class="btn btn-ink btn-sm" data-wallet-op="deposit:25000">+25 000 ₽</button>
                <button type="button" class="btn btn-outline btn-sm" data-wallet-op="deposit:50000">+50 000 ₽</button>
                <button type="button" class="btn btn-outline btn-sm" data-wallet-op="deposit:100000">+100 000 ₽</button>
              `
              : `
                <button type="button" class="btn btn-ink btn-sm" data-wallet-op="withdraw:15000">Вывести 15 000 ₽</button>
                <button type="button" class="btn btn-outline btn-sm" data-wallet-op="withdraw:40000">Вывести 40 000 ₽</button>
              `
          }
        </div>
      </div>

      <div class="timeline-box">
        <div class="field-label">История операций по кошельку</div>
        ${state.transactions
          .map(
            (tx) => `
              <div class="timeline-item">
                <span>${escapeHtml(tx.label)}</span>
                <strong class="tabular" style="color: ${tx.kind === 'in' ? 'var(--escrow)' : 'var(--ink)'};">${escapeHtml(tx.amount)}</strong>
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
      titleEl.textContent = 'Опубликовать конкурсный проект';
      bodyEl.innerHTML = `
        <form id="newProjectForm" style="display: flex; flex-direction: column; gap: 12px;">
          <label class="field-group">
            <span class="field-label">Название задачи</span>
            <input type="text" name="title" class="input-field" required placeholder="Например: Личный кабинет B2B на Laravel + эскроу">
          </label>
          <div class="form-grid-2">
            <label class="field-group">
              <span class="field-label">Категория</span>
              <select name="category" class="select-field" style="width: 100%;">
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
            <textarea name="desc" class="textarea-field" rows="3" required placeholder="Опишите ожидаемый результат, этапы и желаемый стек..."></textarea>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" name="urgent">
            <span>Пометить как срочный проект</span>
          </label>
          <button type="submit" class="btn btn-ink">Опубликовать на бирже</button>
        </form>
      `;
    } else {
      titleEl.textContent = 'Создать новый гиг';
      bodyEl.innerHTML = `
        <form id="newGigForm" style="display: flex; flex-direction: column; gap: 12px;">
          <label class="field-group">
            <span class="field-label">Заголовок гига</span>
            <input type="text" name="title" class="input-field" required placeholder="Например: Аудит UX и прототип маркетплейса в Figma">
          </label>
          <div class="form-grid-2">
            <label class="field-group">
              <span class="field-label">Категория</span>
              <select name="category" class="select-field" style="width: 100%;">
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
            <textarea name="desc" class="textarea-field" rows="3" required placeholder="Опишите состав базового пакета и формат передачи..."></textarea>
          </label>
          <button type="submit" class="btn btn-ink">Разместить гиг в каталоге</button>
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
      text: `Этап «${ms.title}» принят — ${formatRub(ms.amount)} переведены из эскроу`,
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
    ms.due = 'На проверке · автоприёмка 48ч';
    contract.status = 'review';
    contract.deadlineText = 'Автоприёмка через 47ч 59м';
    contract.logs.unshift({
      time: 'Только что',
      text: `Исполнитель отправил этап «${ms.title}» на проверку заказчику`,
    });

    pushNotification(`Этап на проверке (${contract.code})`, `Доступно подтверждение выплаты ${formatRub(ms.amount)}.`, 'escrow', contract.id);
    renderEscrow();
    showToast(`Этап отправлен на проверку по сделке ${contract.code}`);
  }

  function createContractFromOrder({ title, type, freelancer, initials, amount, days }) {
    const num = Math.floor(4830 + Math.random() * 140);
    const id = `cnt-${num}`;
    const half = Math.round(amount / 2);
    const rest = amount - half;

    const newContract = {
      id,
      code: `#${num}`,
      title,
      type,
      counterpartyFreelancer: freelancer,
      initials: initials || 'ИП',
      deadlineText: `Срок сдачи: ${days} дн.`,
      status: 'active',
      disputeReason: '',
      milestones: [
        { id: 'm1', title: 'Этап 1: Стартовая версия и согласование', amount: half, due: `В работе · ${Math.max(1, Math.floor(days / 2))} дн.`, status: 'funded' },
        { id: 'm2', title: 'Этап 2: Финальная сдача и исходники', amount: rest, due: `Дедлайн через ${days} дн.`, status: 'funded' },
      ],
      logs: [{ time: 'Только что', text: `Создана сделка — ${formatRub(amount)} заблокированы в эскроу` }],
    };

    state.contracts.unshift(newContract);
    state.selectedContractId = id;
    state.dms[id] = {
      peerName: freelancer,
      initials: initials || 'ИП',
      dealLabel: `Сделка #${num} · Эскроу ${formatRub(amount)}`,
      unread: 1,
      messages: [
        { from: 'system', text: `Сделка #${num} открыта. В эскроу зарезервировано ${formatRub(amount)}.` },
        { from: 'peer', text: 'Спасибо за заказ! Приступаю к первому этапу, пришлю статус сегодня вечером.', time: 'Только что' },
      ],
    };
    return newContract;
  }

  function bindEvents() {
    window.addEventListener(
      'scroll',
      () => {
        document.getElementById('topbar').classList.toggle('is-scrolled', window.scrollY > 10);
      },
      { passive: true }
    );

    // Primary navigation tabs
    document.querySelectorAll('.nav-tab[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Role switch
    document.querySelectorAll('.role-btn[data-role]').forEach((btn) => {
      btn.addEventListener('click', () => setRole(btn.dataset.role));
    });

    // Global command search
    document.getElementById('globalSearchInput').addEventListener('input', (e) => {
      const value = e.target.value;
      state.gigFilter.search = value;
      state.projectFilter.search = value;
      if (state.activeTab !== 'gigs' && state.activeTab !== 'projects') {
        switchTab('gigs');
      }
      renderGigs();
      renderProjects();
    });

    // Hero CTA & ledger actions
    document.getElementById('heroPrimaryCta').addEventListener('click', () => {
      openActionModal(state.role === 'buyer' ? 'project' : 'gig');
    });

    document.getElementById('openBalanceBtn').addEventListener('click', openBalanceModal);
    document.getElementById('metricBalanceAction').addEventListener('click', openBalanceModal);
    document.getElementById('railOpenWalletBtn').addEventListener('click', openBalanceModal);

    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.jumpTab);
        document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    document.getElementById('heroActiveDealBtn').addEventListener('click', () => {
      switchTab('escrow');
      document.querySelector('.workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('jumpReferralBtn').addEventListener('click', () => {
      switchTab('escrow');
      window.setTimeout(() => {
        document.getElementById('referralSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });

    document.getElementById('railOpenDmBtn').addEventListener('click', () => openDmDrawer(state.selectedContractId));
    document.getElementById('railScrollBillingBtn').addEventListener('click', () => {
      document.getElementById('referralSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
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

    // Open DMs & overlays close
    document.getElementById('openDmBtn').addEventListener('click', () => openDmDrawer());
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

    // Gigs filters & actions
    document.getElementById('gigCategoryFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.gigFilter.category = btn.dataset.cat;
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
          type: `Гиг · ${tier.name}${state.cart.selectedUpsells.length ? ` + ${state.cart.selectedUpsells.length} опц.` : ''}`,
          freelancer: gig.sellerName,
          initials: gig.initials,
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

    // Projects interactions
    document.getElementById('projectCategoryFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pcat]');
      if (!btn) return;
      state.projectFilter.category = btn.dataset.pcat;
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
          label: `Найм по конкурсу: ${bid.author}`,
          amount: `-${formatRub(bid.price)}`,
          kind: 'out',
        });

        const contract = createContractFromOrder({
          title: prj.title,
          type: 'Проект · Конкурс',
          freelancer: bid.author,
          initials: bid.initials,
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
          showToast('Недостаточно средств для выделения ставки (350 ₽)', 'rose');
          return;
        }
        state.balance.available -= 350;
        state.transactions.unshift({ time: 'Только что', label: 'Выделение ставки на конкурсе', amount: '-350 ₽', kind: 'out' });
      }

      prj.bids.unshift({
        id: `bid-${Date.now()}`,
        author: 'Вы (Единый профиль)',
        initials: 'АК',
        rating: 5.0,
        price,
        days,
        highlighted: highlight,
        text,
      });

      renderProjects();
      renderHeaderMetrics();
      pushNotification('Ваша ставка опубликована', `Проект «${prj.title.slice(0, 34)}…» · ${formatRub(price)}`, 'projects');
      showToast(highlight ? 'Выделенная ставка отправлена (-350 ₽)' : 'Ставка отправлена на конкурс');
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

    // Subscriptions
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

    // Referral calculator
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
      showToast('Реферальная ссылка скопирована');
    });

    // CMS requirements toggle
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
      }, 750);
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
        showToast(`Вывод ${formatRub(amount)} выполнен`);
      }
      renderBalanceModal();
      renderHeaderMetrics();
    });

    // Action Modal Forms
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
        showToast('Проект опубликован и открыт для ставок');
      } else if (e.target.id === 'newGigForm') {
        e.preventDefault();
        const fd = new FormData(e.target);
        const price = Math.max(1500, Number(fd.get('price')) || 15000);
        const days = Math.max(1, Number(fd.get('days')) || 3);
        const cat = String(fd.get('category') || 'dev');
        const visualMap = { dev: 'dev-escrow', design: 'design-ui', marketing: 'marketing-bars', ai: 'ai-flow' };
        const newGig = {
          id: `gig-${Date.now()}`,
          category: cat,
          visualType: visualMap[cat] || 'design-ui',
          title: String(fd.get('title') || '').trim(),
          desc: String(fd.get('desc') || '').trim(),
          sellerName: 'Вы (Единый профиль)',
          initials: 'АК',
          sellerRole: 'Специалист PRO',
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

  function init() {
    bindEvents();
    renderHero();
    renderGigs();
    renderProjects();
    renderEscrow();
    renderCmsComparison();
    renderNotifications();
    renderHeaderMetrics();
  }

  init();
})();
