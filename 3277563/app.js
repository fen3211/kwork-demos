'use strict';

(function () {
  const SPECIALISTS = [
    { id: 'sokolova', name: 'Др. Елена Соколова', short: 'Е. Соколова', initials: 'ЕС', role: 'Инъекции · Контур' },
    { id: 'morozova', name: 'Др. Анна Морозова', short: 'А. Морозова', initials: 'АМ', role: 'RF · SMAS-лифтинг' },
    { id: 'volkova', name: 'Др. Марина Волкова', short: 'М. Волкова', initials: 'МВ', role: 'Дерматолог · BBL' },
    { id: 'lebedeva', name: 'Ольга Лебедева', short: 'О. Лебедева', initials: 'ОЛ', role: 'Эстетист · Уходы' }
  ];

  const TIME_SLOTS = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00'];

  const SERVICES = [
    {
      id: 'morpheus8',
      name: 'RF-лифтинг Morpheus8 (лицо + шея)',
      shortName: 'RF Morpheus8',
      price: 24000,
      duration: '75 мин',
      defaultSpecialist: 'morozova',
      upsells: [
        { id: 'heleo4', name: 'LED-фототерапия HELEO4 сразу после RF', reason: 'Снимает эритему и ускоряет восстановление на 40%', price: 3400 },
        { id: 'visia', name: '3D-диагностика кожи VISIA', reason: 'Фиксирует состояние дермы до и после курса', price: 1900 }
      ]
    },
    {
      id: 'biorev',
      name: 'Биоревитализация Profhilo 2 мл',
      shortName: 'Profhilo 2 мл',
      price: 18500,
      duration: '45 мин',
      defaultSpecialist: 'sokolova',
      upsells: [
        { id: 'exosome-mask', name: 'Восстанавливающая маска с экзосомами', reason: 'Убирает папулы и усиливает гидратацию', price: 2900 },
        { id: 'cryo-decollete', name: 'Криомассаж зоны шеи и декольте', reason: 'Усиливает микроциркуляцию и лимфодренаж', price: 2400 }
      ]
    },
    {
      id: 'bbl',
      name: 'Фотоомоложение BBL HERO Forever Young',
      shortName: 'BBL HERO',
      price: 16000,
      duration: '45 мин',
      defaultSpecialist: 'volkova',
      upsells: [
        { id: 'visia', name: '3D-диагностика пигментации VISIA', reason: 'Точная карта сосудов и скрытого пигмента', price: 1900 },
        { id: 'antiox-serum', name: 'Антиоксидантная сыворотка-протектор', reason: 'Защита барьера в первые 48 часов после вспышек', price: 2200 }
      ]
    },
    {
      id: 'hydra',
      name: 'Протокол HydraFacial MD + энзимный пилинг',
      shortName: 'HydraFacial MD',
      price: 11500,
      duration: '60 мин',
      defaultSpecialist: 'lebedeva',
      upsells: [
        { id: 'heleo4', name: 'LED-фототерапия HELEO4', reason: 'Закрепляет сияние и снимает микровоспаления', price: 3400 },
        { id: 'micro-eyes', name: 'Микротоковый лифтинг периорбитальной зоны', reason: 'Мгновенно убирает отёчность вокруг глаз', price: 2600 }
      ]
    },
    {
      id: 'botox',
      name: 'Ботулинотерапия верхней трети (Диспорт)',
      shortName: 'Ботулинотерапия',
      price: 14500,
      duration: '30 мин',
      defaultSpecialist: 'sokolova',
      upsells: [
        { id: 'lip-care', name: 'Пептидный бальзам-уход для губ', reason: 'Восстановление барьера в зимний сезон', price: 2100 },
        { id: 'exosome-mask', name: 'Восстанавливающая маска с экзосомами', reason: 'Комфорт кожи и ровный тон сразу после визита', price: 2900 }
      ]
    }
  ];

  const CHANNEL_CONFIG = {
    whatsapp: {
      label: 'WhatsApp ИИ',
      badge: 'WhatsApp Business API',
      patientName: 'Анастасия Ветрова',
      initials: 'АВ',
      phone: '+7 (926) 418-29-10',
      meta: '+7 (926) 418-29-10 · Первичное обращение',
      defaultService: 'morpheus8',
      defaultUpsell: 'heleo4',
      latency: '4.1 сек',
      prompts: [
        'Сколько держится эффект после Morpheus8?',
        'Есть ли окно к Др. Морозовой сегодня вечером?',
        'Нужна ли подготовка перед процедурой?',
        'Давайте добавим HELEO4 и запишемся'
      ],
      initialMessages: [
        {
          sender: 'patient',
          time: '14:12',
          text: 'Добрый день! Хочу записаться на RF-лифтинг Morpheus8 для лица и шеи. Есть свободное время сегодня после 15:00?'
        },
        {
          sender: 'ai',
          time: '14:12',
          latency: '4.1 сек',
          text: 'Здравствуйте, Анастасия! Проверила расписание МИС: сегодня у Др. Анны Морозовой есть окно на 16:00 и 19:00. Стоимость Morpheus8 (лицо + шея) — 24 000 ₽, процедура с анестезией занимает 75 минут.',
          upsellCard: {
            title: 'Рекомендация врача по протоколу',
            copy: 'Советуем добавить LED-фототерапию HELEO4 сразу после RF (+3 400 ₽) — покраснение сойдёт вдвое быстрее, и уже вечером можно планировать дела.',
            upsellId: 'heleo4'
          }
        }
      ]
    },
    telegram: {
      label: 'Telegram ИИ',
      badge: 'Telegram Bot · 24/7',
      patientName: 'Виктория Орлова',
      initials: 'ВО',
      phone: '+7 (916) 704-12-88',
      meta: '@v_orlova · Повторный пациент (3 визита)',
      defaultService: 'biorev',
      defaultUpsell: 'exosome-mask',
      latency: '3.6 сек',
      prompts: [
        'Какой препарат лучше взять на зиму?',
        'Сколько по времени займёт Profhilo?',
        'Можно сегодня к Др. Соколовой?',
        'Добавьте маску с экзосомами, пожалуйста'
      ],
      initialMessages: [
        {
          sender: 'patient',
          time: '14:18',
          text: 'Привет! Была у Др. Соколовой осенью, хочу повторить биоревитализацию Profhilo. Когда можно попасть сегодня?'
        },
        {
          sender: 'ai',
          time: '14:18',
          latency: '3.6 сек',
          text: 'Виктория, рады видеть вас снова! По вашей карте прошло 4 месяца — идеальный момент для поддерживающего сеанса Profhilo 2 мл (18 500 ₽). У Др. Елены Соколовой свободно в 16:00 и 17:30.',
          upsellCard: {
            title: 'Комфортная реабилитация без следов',
            copy: 'Добавить восстанавливающую маску с экзосомами (+2 900 ₽)? Она быстро успокаивает кожу после инъекций и усиливает эффект увлажнения.',
            upsellId: 'exosome-mask'
          }
        }
      ]
    },
    call: {
      label: 'Голосовой ИИ',
      badge: 'IP-телефония · SIP AI',
      patientName: 'Дарья Самойлова',
      initials: 'ДС',
      phone: '+7 (903) 552-64-19',
      meta: '+7 (903) 552-64-19 · Входящий звонок (транскрипт)',
      defaultService: 'bbl',
      defaultUpsell: 'visia',
      latency: '4.8 сек',
      prompts: [
        'А после BBL можно наносить макияж?',
        'Сколько стоит диагностика кожи VISIA?',
        'Запишите меня к Др. Волковой на ближайшее окно',
        'Пришлите памятку в WhatsApp после записи'
      ],
      initialMessages: [
        {
          sender: 'patient',
          time: '14:24',
          text: 'Алло, здравствуйте! Подскажите, можно ли сегодня сделать фотоомоложение BBL от пигментации, чтобы успеть после работы?'
        },
        {
          sender: 'ai',
          time: '14:24',
          latency: '4.8 сек',
          text: 'Здравствуйте, Дарья! Клиника Aurelia. У дерматолога Др. Марины Волковой сегодня свободно на 17:30 и 19:00. Протокол BBL HERO Forever Young стоит 16 000 ₽ и длится 45 минут — без реабилитации.',
          upsellCard: {
            title: 'Усиление первичного визита',
            copy: 'Можем провести 3D-диагностику пигментации VISIA перед вспышками (+1 900 ₽), чтобы точно настроить фильтры и сохранить сравнение до/после.',
            upsellId: 'visia'
          }
        }
      ]
    }
  };

  function createInitialState() {
    return {
      activeChannel: 'whatsapp',
      specialistFilter: 'all',
      isAiTyping: false,
      isAutoFilling: false,
      selectedSegmentId: 'botox-cycle',
      chatHistories: {
        whatsapp: CHANNEL_CONFIG.whatsapp.initialMessages.map(cloneMessage),
        telegram: CHANNEL_CONFIG.telegram.initialMessages.map(cloneMessage),
        call: CHANNEL_CONFIG.call.initialMessages.map(cloneMessage)
      },
      bookingDraft: {
        patientName: CHANNEL_CONFIG.whatsapp.patientName,
        phone: CHANNEL_CONFIG.whatsapp.phone,
        serviceId: CHANNEL_CONFIG.whatsapp.defaultService,
        specialistId: 'morozova',
        slot: '16:00',
        selectedUpsells: ['heleo4']
      },
      appointments: [
        { id: 'a1', specialistId: 'sokolova', time: '10:00', patient: 'Мария Кравцова', phone: '+7 (916) 201-44-10', service: 'Ботулинотерапия (Диспорт)', price: 14500, upsell: null, source: 'WhatsApp ИИ', status: 'completed' },
        { id: 'a2', specialistId: 'sokolova', time: '11:30', patient: 'Оксана Белова', phone: '+7 (925) 890-12-34', service: 'Profhilo 2 мл', price: 18500, upsell: { name: 'Маска с экзосомами', price: 2900 }, source: 'Telegram ИИ', status: 'confirmed' },
        { id: 'a3', specialistId: 'sokolova', time: '13:00', patient: null, phone: null, service: 'Отмена: Контурная пластика', price: 19500, upsell: null, source: 'Отмена визита', status: 'open_window' },
        { id: 'a4', specialistId: 'sokolova', time: '14:30', patient: 'Елена Ковалёва', phone: '+7 (903) 412-90-11', service: 'Биоревитализация Novacutan', price: 16500, upsell: null, source: 'Голосовой ИИ', status: 'confirmed' },
        { id: 'a14', specialistId: 'sokolova', time: '19:00', patient: 'Ольга Савина', phone: '+7 (916) 330-19-40', service: 'Контурная пластика губ', price: 21000, upsell: { name: 'Бальзам-уход', price: 2100 }, source: 'WhatsApp ИИ', status: 'confirmed' },

        { id: 'a5', specialistId: 'morozova', time: '10:00', patient: 'Ирина Громова', phone: '+7 (915) 334-78-90', service: 'SMAS-лифтинг Ultraformer', price: 32000, upsell: { name: 'LED HELEO4', price: 3400 }, source: 'WhatsApp ИИ', status: 'completed' },
        { id: 'a6', specialistId: 'morozova', time: '11:30', patient: 'Светлана Титова', phone: '+7 (926) 519-00-42', service: 'RF Morpheus8', price: 24000, upsell: { name: '3D-диагностика VISIA', price: 1900 }, source: 'Голосовой ИИ', status: 'confirmed' },
        { id: 'a15', specialistId: 'morozova', time: '13:00', patient: 'Лариса Мельник', phone: '+7 (925) 488-71-09', service: 'Ultraformer (нижняя треть)', price: 27000, upsell: null, source: 'Telegram ИИ', status: 'confirmed' },
        { id: 'a7', specialistId: 'morozova', time: '14:30', patient: 'Татьяна Зуева', phone: '+7 (905) 778-11-65', service: 'RF-лифтинг области глаз', price: 15500, upsell: null, source: 'Telegram ИИ', status: 'confirmed' },
        { id: 'a16', specialistId: 'morozova', time: '17:30', patient: 'Вероника Шмидт', phone: '+7 (916) 720-50-33', service: 'RF Morpheus8', price: 24000, upsell: { name: 'LED HELEO4', price: 3400 }, source: 'WhatsApp ИИ', status: 'confirmed' },

        { id: 'a8', specialistId: 'volkova', time: '10:00', patient: 'Наталья Романова', phone: '+7 (916) 665-23-18', service: 'BBL HERO Forever Young', price: 16000, upsell: { name: '3D-диагностика VISIA', price: 1900 }, source: 'WhatsApp ИИ', status: 'completed' },
        { id: 'a17', specialistId: 'volkova', time: '11:30', patient: 'Карина Беляева', phone: '+7 (903) 615-42-81', service: 'Удаление сосудов BBL', price: 14000, upsell: null, source: 'Голосовой ИИ', status: 'completed' },
        { id: 'a9', specialistId: 'volkova', time: '13:00', patient: 'Юлия Чернова', phone: '+7 (929) 401-55-70', service: 'Лазерная шлифовка Halo', price: 26000, upsell: null, source: 'Telegram ИИ', status: 'confirmed' },
        { id: 'a10', specialistId: 'volkova', time: '14:30', patient: null, phone: null, service: 'Отмена: BBL HERO', price: 17000, upsell: null, source: 'Отмена визита', status: 'open_window' },
        { id: 'a18', specialistId: 'volkova', time: '16:00', patient: 'Марина Денисова', phone: '+7 (926) 901-37-14', service: 'Дерматоскопия + BBL', price: 18500, upsell: { name: '3D-диагностика VISIA', price: 1900 }, source: 'WhatsApp ИИ', status: 'confirmed' },

        { id: 'a19', specialistId: 'lebedeva', time: '10:00', patient: 'София Кузнецова', phone: '+7 (915) 209-64-52', service: 'Пилинг PRX-T33 + маска', price: 9500, upsell: null, source: 'Telegram ИИ', status: 'completed' },
        { id: 'a11', specialistId: 'lebedeva', time: '11:30', patient: 'Ксения Панова', phone: '+7 (916) 808-47-21', service: 'HydraFacial MD', price: 11500, upsell: { name: 'LED HELEO4', price: 3400 }, source: 'WhatsApp ИИ', status: 'completed' },
        { id: 'a12', specialistId: 'lebedeva', time: '13:00', patient: 'Алина Давыдова', phone: '+7 (903) 220-18-99', service: 'Микротоки + уход Biologique', price: 9800, upsell: null, source: 'Telegram ИИ', status: 'confirmed' },
        { id: 'a13', specialistId: 'lebedeva', time: '16:00', patient: 'Полина Егорова', phone: '+7 (925) 144-63-80', service: 'HydraFacial MD', price: 11500, upsell: { name: 'Микротоки век', price: 2600 }, source: 'Голосовой ИИ', status: 'confirmed' },
        { id: 'a20', specialistId: 'lebedeva', time: '17:30', patient: 'Инна Фролова', phone: '+7 (916) 504-88-20', service: 'Карбокситерапия + уход', price: 8900, upsell: null, source: 'WhatsApp ИИ', status: 'confirmed' }
      ],
      waitlist: [
        {
          id: 'w1',
          patient: 'Екатерина Власова',
          phone: '+7 (926) 711-08-45',
          preferredSpecialist: 'sokolova',
          service: 'Биоревитализация Profhilo 2 мл',
          price: 18500,
          upsell: { name: 'Маска с экзосомами', price: 2900 },
          windowPref: 'Сегодня 12:30–16:00',
          match: 98
        },
        {
          id: 'w2',
          patient: 'Валерия Никитина',
          phone: '+7 (916) 530-91-22',
          preferredSpecialist: 'volkova',
          service: 'Фотоомоложение BBL HERO',
          price: 16000,
          upsell: { name: '3D-диагностика VISIA', price: 1900 },
          windowPref: 'Сегодня 13:00–17:00',
          match: 96
        },
        {
          id: 'w3',
          patient: 'Маргарита Лапина',
          phone: '+7 (903) 912-30-77',
          preferredSpecialist: 'morozova',
          service: 'RF-лифтинг Morpheus8',
          price: 24000,
          upsell: null,
          windowPref: 'Любое окно сегодня',
          match: 94
        },
        {
          id: 'w4',
          patient: 'Диана Фёдорова',
          phone: '+7 (925) 604-82-15',
          preferredSpecialist: 'lebedeva',
          service: 'HydraFacial MD + пилинг',
          price: 11500,
          upsell: { name: 'LED HELEO4', price: 3400 },
          windowPref: 'Сегодня после 14:00',
          match: 91
        }
      ],
      reactivationSegments: [
        {
          id: 'botox-cycle',
          title: 'Ботулинотерапия > 5 мес. назад',
          count: 34,
          potential: 493000,
          channel: 'WhatsApp · Персональный цикл',
          forecast: 'Прогноз: 7–9 записей (≈ 116 000 ₽)',
          message: 'Здравствуйте, {Имя}! Прошло ровно 5 месяцев с вашего визита к Др. Елене Соколовой. Чтобы сохранить мягкую мимику без заломов, закрепили для вас 2 приоритетных окна на этой неделе и комплимент — уход для губ. Подобрать удобный день?',
          launched: false
        },
        {
          id: 'course-unfinished',
          title: 'Незавершённый курс Profhilo',
          count: 19,
          potential: 351500,
          channel: 'Telegram · Забота врача',
          forecast: 'Прогноз: 5–6 записей (≈ 92 500 ₽)',
          message: '{Имя}, добрый день! По протоколу Profhilo второй этап через 30 дней закрепляет лифтинг на 8–10 месяцев. Сейчас оптимальное окно для второго сеанса — подсказать свободные слоты у вашего врача?',
          launched: false
        },
        {
          id: 'dormant-90',
          title: 'Не были в клинике > 90 дней',
          count: 48,
          potential: 552000,
          channel: 'WhatsApp · Сезонное приглашение',
          forecast: 'Прогноз: 6–8 записей (≈ 84 000 ₽)',
          message: 'Здравствуйте, {Имя}! Мы соскучились в Aurelia Clinic. В декабре открыли зимний протокол восстановления барьера кожи + 3D-диагностика VISIA в подарок для постоянных гостей. Забронировать время?',
          launched: false
        },
        {
          id: 'birthday-vip',
          title: 'Именинники декабря (VIP)',
          count: 14,
          potential: 266000,
          channel: 'WhatsApp + Звонок · VIP-консьерж',
          forecast: 'Прогноз: 4–5 записей (≈ 78 000 ₽)',
          message: '{Имя}, поздравляем с наступающим днём рождения! Дарим сертификат на 5 000 ₽ на любую аппаратную или уходовую процедуру и комплимент LED HELEO4 в день визита. Помочь выбрать удобное время?',
          launched: false
        }
      ],
      reviews: [
        {
          id: 'r1',
          patient: 'Мария Кравцова',
          doctor: 'Др. Елена Соколова',
          service: 'Ботулинотерапия',
          finishedAt: '10:35',
          state: 'pending',
          note: ''
        },
        {
          id: 'r2',
          patient: 'Ирина Громова',
          doctor: 'Др. Анна Морозова',
          service: 'SMAS-лифтинг Ultraformer',
          finishedAt: '11:20',
          state: 'public',
          note: 'Оценка 5/5 · ИИ отправил прямую ссылку на Яндекс.Карты, отзыв опубликован'
        },
        {
          id: 'r3',
          patient: 'Наталья Романова',
          doctor: 'Др. Марина Волкова',
          service: 'BBL HERO Forever Young',
          finishedAt: '10:50',
          state: 'pending',
          note: ''
        }
      ],
      inbox: [
        {
          id: 'm1',
          sender: 'Елена Пахомова · Пациент',
          category: 'Налоговый вычет ФНС',
          subject: 'Запрос справки об оплате медицинских услуг за 2026 год',
          draft: 'ИИ подготовил справку формы КНД 1151156 из МИС, приложил копию лицензии клиники и составил ответ с готовностью выдать оригинал на ресепшн завтра с 10:00.',
          resolved: false
        },
        {
          id: 'm2',
          sender: 'ООО «МедЭстетик Поставка»',
          category: 'Закупки препаратов',
          subject: 'Счёт №482 на поставку Profhilo и насадок Morpheus8',
          draft: 'ИИ сверил остатки склада МИС (осталось 4 шприца Profhilo), подтвердил потребность и переслал счёт на согласование управляющему с пометкой срока годности.',
          resolved: false
        },
        {
          id: 'm3',
          sender: 'HR-отдел «Аврора Групп»',
          category: 'Корпоративный запрос',
          subject: 'Подарочные сертификаты для 5 руководителей на 250 000 ₽',
          draft: 'ИИ рассчитал корпоративное предложение с VIP-сопровождением, приложил реквизиты и предложил созвон с управляющим сегодня в 17:00.',
          resolved: false
        }
      ],
      metrics: {
        aiRevenue: 298500,
        aiBookings: 18,
        upsellRevenue: 36300,
        upsellCount: 7,
        savedWindows: 1,
        savedRevenue: 18500,
        reactivatedCount: 4,
        reactivationRecovered: 94000,
        publicReviews: 3,
        interceptedReviews: 1,
        inboxHandled: 14,
        inboxTotal: 17,
        adminHoursSaved: 5.4,
        avgLatency: 4.2,
        lastEvent: 'Голосовой ИИ подтвердил визит Елены К. на 14:30 за 4.6 сек'
      }
    };
  }

  function cloneMessage(msg) {
    return Object.assign({}, msg, msg.upsellCard ? { upsellCard: Object.assign({}, msg.upsellCard) } : {});
  }

  let state = createInitialState();
  let modalAppointmentId = null;

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Formatters
  function formatRub(amount) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(amount)) + ' ₽';
  }

  function getSpecialist(id) {
    return SPECIALISTS.find((s) => s.id === id) || SPECIALISTS[0];
  }

  function getService(id) {
    return SERVICES.find((s) => s.id === id) || SERVICES[0];
  }

  function getCurrentTimeLabel() {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    return h + ':' + m;
  }

  function randomLatency() {
    const val = (3.4 + Math.random() * 2.7).toFixed(1);
    return Number(val);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(title, body) {
    const stack = document.getElementById('toast-stack');
    if (!stack) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.innerHTML = '<strong>' + escapeHtml(title) + '</strong><span>' + escapeHtml(body) + '</span>';
    stack.appendChild(item);
    window.setTimeout(() => {
      item.style.opacity = '0';
      item.style.transform = 'translateY(8px)';
      item.style.transition = 'opacity 220ms ease, transform 220ms ease';
      window.setTimeout(() => item.remove(), 240);
    }, 4200);
  }

  function updateLastEvent(text) {
    state.metrics.lastEvent = text;
    const el = document.getElementById('telemetry-last-event');
    if (el) el.textContent = text;
  }

  // Available slots for a specialist (no confirmed/completed appointment in that slot)
  function getAvailableSlotsForSpecialist(specialistId) {
    const busy = new Set(
      state.appointments
        .filter((a) => a.specialistId === specialistId && a.status !== 'open_window')
        .map((a) => a.time)
    );
    return TIME_SLOTS.filter((t) => !busy.has(t));
  }

  function renderMetricsAndDigest() {
    const totalSlots = SPECIALISTS.length * TIME_SLOTS.length;
    const filledSlots = state.appointments.filter((a) => a.status !== 'open_window').length;
    const openWindows = state.appointments.filter((a) => a.status === 'open_window');
    const occupancy = Math.round((filledSlots / totalSlots) * 100);
    const upsellRate = Math.min(92, Math.round((state.metrics.upsellCount / Math.max(1, state.metrics.aiBookings)) * 100));

    setText('header-latency', state.metrics.avgLatency.toFixed(1) + ' сек');
    setText('kpi-ai-revenue', formatRub(state.metrics.aiRevenue));
    setText('kpi-ai-bookings', state.metrics.aiBookings + ' записей в МИС');
    setText('kpi-upsell-revenue', '+' + formatRub(state.metrics.upsellRevenue));
    setText('kpi-upsell-rate', 'Конверсия upsell ' + upsellRate + '%');
    setText('kpi-avg-latency', state.metrics.avgLatency.toFixed(1) + ' сек');
    setText('kpi-occupancy', occupancy + '%');
    setText(
      'kpi-open-windows',
      openWindows.length === 0
        ? 'Все отмены закрыты'
        : openWindows.length === 1
          ? 'Открыто 1 окно'
          : 'Открыто ' + openWindows.length + ' окна'
    );
    setText('telemetry-last-event', state.metrics.lastEvent);

    // Digest
    setText('digest-bookings', state.metrics.aiBookings + ' визитов');
    setText('digest-revenue', formatRub(state.metrics.aiRevenue));
    setText('digest-upsell', '+' + formatRub(state.metrics.upsellRevenue));
    setText('digest-saved', state.metrics.savedWindows + ' окна (+' + formatRub(state.metrics.savedRevenue) + ')');
    setText('digest-reactivated', state.metrics.reactivatedCount + ' пациентов');
    setText('digest-reviews', state.metrics.publicReviews + ' на картах · ' + state.metrics.interceptedReviews + ' перехват');
    setText('digest-inbox', state.metrics.inboxHandled + ' из ' + state.metrics.inboxTotal);
    setText('digest-hours', state.metrics.adminHoursSaved.toFixed(1) + ' ч / смена');
    setText('reactivation-recovered-tag', '+' + formatRub(state.metrics.reactivationRecovered) + ' за неделю');
  }

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  // MODULE 1: Chat Simulator & Booking Inspector
  function renderChannelHeader() {
    const cfg = CHANNEL_CONFIG[state.activeChannel];
    document.querySelectorAll('.channel-tab').forEach((btn) => {
      const active = btn.dataset.channel === state.activeChannel;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    setText('chat-peer-avatar', cfg.initials);
    setText('chat-peer-name', cfg.patientName);
    setText('chat-peer-meta', cfg.meta);
    setText('chat-channel-badge', cfg.badge);
    setText('booking-source-tag', cfg.label);

    const voiceBanner = document.getElementById('voice-call-banner');
    if (voiceBanner) {
      voiceBanner.hidden = state.activeChannel !== 'call';
    }

    const promptsEl = document.getElementById('quick-prompts');
    if (promptsEl) {
      promptsEl.innerHTML = cfg.prompts
        .map((p) => '<button type="button" class="prompt-chip" data-prompt="' + escapeHtml(p) + '">' + escapeHtml(p) + '</button>')
        .join('');
    }
  }

  function renderChatMessages() {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    const messages = state.chatHistories[state.activeChannel] || [];

    let html = messages
      .map((msg) => {
        const isAi = msg.sender === 'ai';
        let cardHtml = '';
        if (msg.upsellCard) {
          const isSelected = state.bookingDraft.selectedUpsells.includes(msg.upsellCard.upsellId);
          cardHtml =
            '<div class="msg-inline-card">' +
            '<div class="msg-inline-card-title">' + escapeHtml(msg.upsellCard.title) + '</div>' +
            '<p class="msg-inline-card-copy">' + escapeHtml(msg.upsellCard.copy) + '</p>' +
            '<div class="msg-inline-actions">' +
            '<button type="button" class="inline-chip-btn" data-toggle-upsell="' + escapeHtml(msg.upsellCard.upsellId) + '">' +
            (isSelected ? 'Допродажа добавлена в запись' : '+ Добавить к записи') +
            '</button>' +
            '<button type="button" class="inline-chip-btn" data-quick-book="1">Записать в МИС</button>' +
            '</div>' +
            '</div>';
        }
        return (
          '<div class="msg-row ' + (isAi ? 'msg-row--ai' : 'msg-row--patient') + '">' +
          '<div class="msg-bubble">' + escapeHtml(msg.text) + cardHtml + '</div>' +
          '<div class="msg-meta">' +
          '<span>' + escapeHtml(msg.time) + '</span>' +
          (isAi && msg.latency ? '<span class="msg-latency-chip">ИИ · ' + escapeHtml(msg.latency) + '</span>' : '') +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    if (state.isAiTyping) {
      html +=
        '<div class="msg-row msg-row--ai">' +
        '<div class="typing-bubble"><span>ИИ проверяет МИС и готовит ответ</span><span class="typing-dots"><span></span><span></span><span></span></span></div>' +
        '</div>';
    }

    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
  }

  function populateBookingInspectorControls() {
    const nameInput = document.getElementById('booking-patient-name');
    const phoneInput = document.getElementById('booking-patient-phone');
    const serviceSel = document.getElementById('booking-service-select');
    const specSel = document.getElementById('booking-specialist-select');
    const slotSel = document.getElementById('booking-slot-select');

    if (nameInput) nameInput.value = state.bookingDraft.patientName;
    if (phoneInput) phoneInput.value = state.bookingDraft.phone;

    if (serviceSel) {
      serviceSel.innerHTML = SERVICES.map(
        (s) =>
          '<option value="' + s.id + '"' + (s.id === state.bookingDraft.serviceId ? ' selected' : '') + '>' +
          escapeHtml(s.name + ' · ' + formatRub(s.price)) +
          '</option>'
      ).join('');
    }

    if (specSel) {
      specSel.innerHTML = SPECIALISTS.map(
        (sp) =>
          '<option value="' + sp.id + '"' + (sp.id === state.bookingDraft.specialistId ? ' selected' : '') + '>' +
          escapeHtml(sp.name) +
          '</option>'
      ).join('');
    }

    const availableSlots = getAvailableSlotsForSpecialist(state.bookingDraft.specialistId);
    if (availableSlots.length > 0 && !availableSlots.includes(state.bookingDraft.slot)) {
      state.bookingDraft.slot = availableSlots[availableSlots.length > 1 ? 0 : 0];
    }

    if (slotSel) {
      if (availableSlots.length === 0) {
        slotSel.innerHTML = '<option value="">Все слоты заняты (выберите другого врача)</option>';
      } else {
        slotSel.innerHTML = availableSlots
          .map((t) => {
            const isOpenWin = state.appointments.some(
              (a) => a.specialistId === state.bookingDraft.specialistId && a.time === t && a.status === 'open_window'
            );
            const label = isOpenWin ? t + ' (освободившееся окно)' : t + ' (свободно)';
            return '<option value="' + t + '"' + (t === state.bookingDraft.slot ? ' selected' : '') + '>' + label + '</option>';
          })
          .join('');
      }
    }

    renderUpsellOptions();
    renderBookingTotals();
  }

  function renderUpsellOptions() {
    const container = document.getElementById('upsell-options');
    if (!container) return;
    const service = getService(state.bookingDraft.serviceId);

    container.innerHTML = service.upsells
      .map((u) => {
        const checked = state.bookingDraft.selectedUpsells.includes(u.id);
        return (
          '<label class="upsell-option ' + (checked ? 'is-selected' : '') + '">' +
          '<span class="upsell-option-left">' +
          '<input type="checkbox" data-upsell-id="' + u.id + '"' + (checked ? ' checked' : '') + '>' +
          '<span>' +
          '<span class="upsell-option-name">' + escapeHtml(u.name) + '</span>' +
          '<span class="upsell-option-reason">' + escapeHtml(u.reason) + '</span>' +
          '</span>' +
          '</span>' +
          '<span class="upsell-option-price">+' + formatRub(u.price) + '</span>' +
          '</label>'
        );
      })
      .join('');
  }

  function renderBookingTotals() {
    const service = getService(state.bookingDraft.serviceId);
    const chosenUpsells = service.upsells.filter((u) => state.bookingDraft.selectedUpsells.includes(u.id));
    const upsellSum = chosenUpsells.reduce((acc, u) => acc + u.price, 0);
    const total = service.price + upsellSum;

    setText('summary-base-price', formatRub(service.price));
    setText('summary-upsell-price', upsellSum > 0 ? '+' + formatRub(upsellSum) : '0 ₽');
    setText('summary-total-price', formatRub(total));

    const bookBtn = document.getElementById('book-into-crm-btn');
    const availableSlots = getAvailableSlotsForSpecialist(state.bookingDraft.specialistId);
    if (bookBtn) {
      bookBtn.disabled = availableSlots.length === 0;
    }
  }

  function switchChannel(channelKey) {
    if (!CHANNEL_CONFIG[channelKey]) return;
    state.activeChannel = channelKey;
    const cfg = CHANNEL_CONFIG[channelKey];
    const svc = getService(cfg.defaultService);

    state.bookingDraft.patientName = cfg.patientName;
    state.bookingDraft.phone = cfg.phone;
    state.bookingDraft.serviceId = svc.id;
    state.bookingDraft.specialistId = svc.defaultSpecialist;
    state.bookingDraft.selectedUpsells = cfg.defaultUpsell ? [cfg.defaultUpsell] : [];

    const freeSlots = getAvailableSlotsForSpecialist(svc.defaultSpecialist);
    state.bookingDraft.slot = freeSlots[0] || '';

    setText('chat-latency-text', 'Ответ ИИ: ' + cfg.latency);
    const feedback = document.getElementById('booking-feedback');
    if (feedback) feedback.hidden = true;

    renderChannelHeader();
    renderChatMessages();
    populateBookingInspectorControls();
  }

  function generateAiReply(userText) {
    const lower = userText.toLowerCase();
    let matchedService = null;
    if (lower.includes('morpheus') || lower.includes('rf') || lower.includes('лифтинг')) matchedService = getService('morpheus8');
    else if (lower.includes('profhilo') || lower.includes('биоревитал')) matchedService = getService('biorev');
    else if (lower.includes('bbl') || lower.includes('лазер') || lower.includes('пигмент')) matchedService = getService('bbl');
    else if (lower.includes('hydra') || lower.includes('уход') || lower.includes('пилинг')) matchedService = getService('hydra');
    else if (lower.includes('ботокс') || lower.includes('диспорт') || lower.includes('морщин')) matchedService = getService('botox');

    if (matchedService) {
      state.bookingDraft.serviceId = matchedService.id;
      state.bookingDraft.specialistId = matchedService.defaultSpecialist;
      if (matchedService.upsells[0] && !state.bookingDraft.selectedUpsells.includes(matchedService.upsells[0].id)) {
        state.bookingDraft.selectedUpsells = [matchedService.upsells[0].id];
      }
      populateBookingInspectorControls();
    }

    const currentService = getService(state.bookingDraft.serviceId);
    const spec = getSpecialist(state.bookingDraft.specialistId);
    const freeSlots = getAvailableSlotsForSpecialist(spec.id);
    const nextSlot = freeSlots[0] || 'завтра в 11:00';
    const topUpsell = currentService.upsells[0];

    if (lower.includes('heleo') || lower.includes('экзосом') || lower.includes('добав') || lower.includes('запиш')) {
      if (topUpsell && !state.bookingDraft.selectedUpsells.includes(topUpsell.id)) {
        state.bookingDraft.selectedUpsells.push(topUpsell.id);
        populateBookingInspectorControls();
      }
      return {
        text:
          'Отлично! Добавила «' + topUpsell.name + '» к протоколу ' + currentService.shortName +
          '. Подготовила карточку записи к ' + spec.name + ' на ' + nextSlot +
          ' — нажмите «Записать в МИС за 1 клик» справа, и я сразу отправлю памятку и маршрут.',
        upsellCard: {
          title: 'Слот подготовлен в МИС',
          copy: spec.name + ' · ' + nextSlot + ' · Итого ' + formatRub(currentService.price + topUpsell.price),
          upsellId: topUpsell.id
        }
      };
    }

    if (lower.includes('подготов') || lower.includes('макияж') || lower.includes('противопоказ')) {
      return {
        text:
          'Специальной подготовки к ' + currentService.shortName +
          ' не требуется: достаточно не посещать сауну и активное солнце за 48 часов. Лёгкий макияж можно наносить уже на следующее утро. Свободное окно у ' +
          spec.name + ' — сегодня в ' + nextSlot + '.',
        upsellCard: topUpsell
          ? {
              title: 'Как ускорить восстановление',
              copy: topUpsell.name + ' (+' + formatRub(topUpsell.price) + ') — ' + topUpsell.reason + '.',
              upsellId: topUpsell.id
            }
          : null
      };
    }

    if (lower.includes('цен') || lower.includes('скольк') || lower.includes('стои') || lower.includes('visia')) {
      return {
        text:
          'Стоимость «' + currentService.name + '» — ' + formatRub(currentService.price) +
          ' (длительность ' + currentService.duration + ', анестезия включена). ' +
          (topUpsell ? 'Рекомендованное дополнение «' + topUpsell.name + '» — +' + formatRub(topUpsell.price) + '. ' : '') +
          'Ближайший свободный слот у ' + spec.name + ': ' + nextSlot + '.',
        upsellCard: topUpsell
          ? {
              title: 'Оптимальный комплекс',
              copy: 'При объединении процедур в один визит экономится до 35 минут времени в клинике.',
              upsellId: topUpsell.id
            }
          : null
      };
    }

    if (lower.includes('эффект') || lower.includes('держит') || lower.includes('препарат')) {
      return {
        text:
          'Результат после ' + currentService.shortName +
          ' нарастает в течение 3–4 недель и сохраняется 8–12 месяцев. Мы работаем только на сертифицированных препаратах с проверкой маркировки Честный ЗНАК. У ' +
          spec.name + ' сегодня свободно в ' + nextSlot + '. Закрепить за вами время?',
        upsellCard: topUpsell
          ? {
              title: 'Усиление протокола',
              copy: topUpsell.name + ' (+' + formatRub(topUpsell.price) + ') — ' + topUpsell.reason + '.',
              upsellId: topUpsell.id
            }
          : null
      };
    }

    return {
      text:
        'Проверила живое расписание МИС: у ' + spec.name + ' по направлению «' + currentService.shortName +
        '» свободно сегодня в ' + nextSlot + ' (' + formatRub(currentService.price) +
        '). Могу сразу внести запись в календарь клиники и прислать напоминание за 2 часа до визита.',
      upsellCard: topUpsell
        ? {
            title: 'Персональная допродажа по протоколу',
            copy: topUpsell.name + ' (+' + formatRub(topUpsell.price) + ') — ' + topUpsell.reason + '.',
            upsellId: topUpsell.id
          }
        : null
    };
  }

  function sendPatientMessage(text) {
    const clean = text.trim();
    if (!clean || state.isAiTyping) return;

    const history = state.chatHistories[state.activeChannel];
    history.push({
      sender: 'patient',
      time: getCurrentTimeLabel(),
      text: clean
    });

    state.isAiTyping = true;
    const latencyPill = document.getElementById('chat-latency-pill');
    if (latencyPill) latencyPill.classList.add('is-thinking');
    setText('chat-latency-text', 'ИИ формирует ответ...');
    renderChatMessages();

    const delay = prefersReducedMotion ? 120 : 680;
    window.setTimeout(() => {
      const reply = generateAiReply(clean);
      const sec = randomLatency();
      state.metrics.avgLatency = Number(((state.metrics.avgLatency * 4 + sec) / 5).toFixed(1));

      history.push({
        sender: 'ai',
        time: getCurrentTimeLabel(),
        latency: sec.toFixed(1) + ' сек',
        text: reply.text,
        upsellCard: reply.upsellCard || null
      });

      state.isAiTyping = false;
      if (latencyPill) latencyPill.classList.remove('is-thinking');
      setText('chat-latency-text', 'Ответ ИИ: ' + sec.toFixed(1) + ' сек');

      renderChatMessages();
      renderMetricsAndDigest();
    }, delay);
  }

  function bookCurrentDraftIntoCrm() {
    const nameInput = document.getElementById('booking-patient-name');
    const phoneInput = document.getElementById('booking-patient-phone');
    const patientName = (nameInput ? nameInput.value : state.bookingDraft.patientName).trim() || 'Новый пациент';
    const patientPhone = (phoneInput ? phoneInput.value : state.bookingDraft.phone).trim() || '+7 (900) 000-00-00';

    const service = getService(state.bookingDraft.serviceId);
    const spec = getSpecialist(state.bookingDraft.specialistId);
    const availableSlots = getAvailableSlotsForSpecialist(spec.id);

    if (availableSlots.length === 0) {
      showToast('Нет свободных слотов', 'У выбранного врача на сегодня полная запись. Выберите другого специалиста.');
      return;
    }

    const slot = availableSlots.includes(state.bookingDraft.slot) ? state.bookingDraft.slot : availableSlots[0];
    const chosenUpsells = service.upsells.filter((u) => state.bookingDraft.selectedUpsells.includes(u.id));
    const upsellSum = chosenUpsells.reduce((acc, u) => acc + u.price, 0);
    const upsellObj = chosenUpsells.length > 0
      ? { name: chosenUpsells.map((u) => u.name.split(' ')[0] + ' ' + (u.name.split(' ')[1] || '')).join(' + ').trim(), price: upsellSum }
      : null;

    // Remove open_window placeholder if booking into a cancelled window
    const openIdx = state.appointments.findIndex(
      (a) => a.specialistId === spec.id && a.time === slot && a.status === 'open_window'
    );
    if (openIdx !== -1) {
      state.appointments.splice(openIdx, 1);
    }

    const sourceLabel = CHANNEL_CONFIG[state.activeChannel].label;
    const newAppt = {
      id: 'appt-' + Date.now(),
      specialistId: spec.id,
      time: slot,
      patient: patientName,
      phone: patientPhone,
      service: service.shortName,
      price: service.price,
      upsell: upsellObj,
      source: sourceLabel,
      status: 'confirmed',
      isNew: true
    };

    state.appointments.push(newAppt);
    state.metrics.aiBookings += 1;
    state.metrics.aiRevenue += service.price + upsellSum;
    if (upsellSum > 0) {
      state.metrics.upsellRevenue += upsellSum;
      state.metrics.upsellCount += 1;
    }
    state.metrics.adminHoursSaved = Number((state.metrics.adminHoursSaved + 0.2).toFixed(1));

    const sec = randomLatency();
    state.chatHistories[state.activeChannel].push({
      sender: 'ai',
      time: getCurrentTimeLabel(),
      latency: sec.toFixed(1) + ' сек',
      text:
        'Запись подтверждена и внесена в МИС! Ждём вас сегодня в ' + slot + ' у ' + spec.name +
        ' (' + service.shortName + (upsellObj ? ' + ' + upsellObj.name : '') +
        '). Итоговая стоимость: ' + formatRub(service.price + upsellSum) + '. Напоминание придёт за 2 часа.'
    });

    updateLastEvent(sourceLabel + ' записал ' + patientName + ' к ' + spec.short + ' на ' + slot + ' (' + formatRub(service.price + upsellSum) + ')');

    const feedback = document.getElementById('booking-feedback');
    const feedbackText = document.getElementById('booking-feedback-text');
    if (feedback && feedbackText) {
      feedbackText.textContent =
        patientName + ' записана в МИС к ' + spec.name + ' на ' + slot +
        ' (' + formatRub(service.price + upsellSum) + '). Карточка добавлена в расписание.';
      feedback.hidden = false;
    }

    showToast('Запись внесена в МИС', patientName + ' · ' + spec.short + ' · ' + slot + ' · ' + formatRub(service.price + upsellSum));

    renderChatMessages();
    populateBookingInspectorControls();
    renderSchedule();
    renderWaitlist();
    renderMetricsAndDigest();
  }

  // MODULE 2: Schedule & Waitlist
  function renderSpecialistFilters() {
    const container = document.getElementById('specialist-filters');
    if (!container) return;
    const buttons = [
      '<button type="button" class="filter-pill ' + (state.specialistFilter === 'all' ? 'is-active' : '') + '" data-specialist="all">Все врачи</button>'
    ];
    SPECIALISTS.forEach((sp) => {
      buttons.push(
        '<button type="button" class="filter-pill ' + (state.specialistFilter === sp.id ? 'is-active' : '') + '" data-specialist="' + sp.id + '">' +
        escapeHtml(sp.short) +
        '</button>'
      );
    });
    container.innerHTML = buttons.join('');
  }

  function renderSchedule() {
    const grid = document.getElementById('timeline-grid');
    if (!grid) return;

    const visibleSpecs = state.specialistFilter === 'all'
      ? SPECIALISTS
      : SPECIALISTS.filter((s) => s.id === state.specialistFilter);

    grid.style.gridTemplateColumns = '74px repeat(' + visibleSpecs.length + ', minmax(160px, 1fr))';

    let html = '<div class="timeline-header-cell timeline-header-time">Время</div>';
    visibleSpecs.forEach((sp) => {
      html +=
        '<div class="timeline-header-cell">' +
        '<div class="spec-col-head">' +
        '<div class="spec-avatar" aria-hidden="true">' + escapeHtml(sp.initials) + '</div>' +
        '<div>' +
        '<div class="spec-name">' + escapeHtml(sp.short) + '</div>' +
        '<div class="spec-role">' + escapeHtml(sp.role) + '</div>' +
        '</div>' +
        '</div>' +
        '</div>';
    });

    TIME_SLOTS.forEach((time) => {
      html += '<div class="timeline-time-cell">' + time + '</div>';
      visibleSpecs.forEach((sp) => {
        const appt = state.appointments.find((a) => a.specialistId === sp.id && a.time === time);
        if (!appt) {
          html +=
            '<div class="timeline-slot-cell">' +
            '<div class="free-slot-placeholder">Свободно для ИИ-записи</div>' +
            '</div>';
          return;
        }

        if (appt.status === 'open_window') {
          html +=
            '<div class="timeline-slot-cell">' +
            '<div class="open-window-card">' +
            '<div>' +
            '<div class="open-window-title">Свободное окно</div>' +
            '<div class="open-window-sub">' + escapeHtml(appt.service) + '</div>' +
            '</div>' +
            '<button type="button" class="open-window-btn" data-fill-window="' + escapeHtml(appt.id) + '">Заполнить ИИ-обзвоном</button>' +
            '</div>' +
            '</div>';
          return;
        }

        const classes = ['appt-card'];
        if (appt.isNew) classes.push('appt-card--new');
        else if (appt.status === 'completed') classes.push('appt-card--completed');
        else if (appt.upsell) classes.push('appt-card--upsell');

        const total = appt.price + (appt.upsell ? appt.upsell.price : 0);

        html +=
          '<div class="timeline-slot-cell">' +
          '<button type="button" class="' + classes.join(' ') + '" data-appt-id="' + escapeHtml(appt.id) + '">' +
          '<span class="appt-patient">' + escapeHtml(appt.patient) + '</span>' +
          '<span class="appt-service">' + escapeHtml(appt.service) + '</span>' +
          '<span class="appt-tags">' +
          '<span class="mini-tag">' + escapeHtml(appt.source) + '</span>' +
          (appt.upsell ? '<span class="mini-tag mini-tag--gold">+' + formatRub(appt.upsell.price) + '</span>' : '') +
          (appt.isNew ? '<span class="mini-tag mini-tag--emerald">Новая · ' + formatRub(total) + '</span>' : '') +
          (appt.status === 'completed' ? '<span class="mini-tag">Завершён</span>' : '') +
          '</span>' +
          '</button>' +
          '</div>';
      });
    });

    grid.innerHTML = html;
  }

  function renderWaitlist() {
    const openWindows = state.appointments.filter((a) => a.status === 'open_window');
    const riskSum = openWindows.reduce((acc, w) => acc + (w.price || 16000), 0);

    setText('waitlist-count-tag', state.waitlist.length + ' ' + pluralizePatients(state.waitlist.length));

    const labelEl = document.getElementById('open-windows-label');
    const riskEl = document.getElementById('open-windows-risk');
    const btn = document.getElementById('autofill-window-btn');

    if (openWindows.length === 0) {
      if (labelEl) labelEl.textContent = 'Все отменённые окна закрыты ИИ';
      if (riskEl) riskEl.textContent = 'Простой кабинетов: 0 ₽';
      if (btn) {
        btn.disabled = true;
        btn.querySelector('span').textContent = 'Нет открытых окон';
      }
    } else {
      if (labelEl) {
        labelEl.textContent =
          openWindows.length === 1
            ? 'Найдено 1 свободное окно после отмены'
            : 'Найдено ' + openWindows.length + ' свободных окна после отмен';
      }
      if (riskEl) riskEl.textContent = 'Риск простоя: ' + formatRub(riskSum);
      if (btn) {
        btn.disabled = state.isAutoFilling || state.waitlist.length === 0;
        btn.querySelector('span').textContent = state.isAutoFilling ? 'ИИ-обзвон в процессе...' : 'Заполнить окно ИИ-обзвоном';
      }
    }

    const listEl = document.getElementById('waitlist-list');
    if (!listEl) return;

    if (state.waitlist.length === 0) {
      listEl.innerHTML = '<div class="waitlist-item"><span class="waitlist-service">Лист ожидания полностью распределён по расписанию на сегодня.</span></div>';
      return;
    }

    listEl.innerHTML = state.waitlist
      .map((w) => {
        const sp = getSpecialist(w.preferredSpecialist);
        return (
          '<div class="waitlist-item">' +
          '<div class="waitlist-item-top">' +
          '<span class="waitlist-name">' + escapeHtml(w.patient) + '</span>' +
          '<span class="match-pill">' + w.match + '% совпадение</span>' +
          '</div>' +
          '<div class="waitlist-service">' + escapeHtml(w.service) + ' · ' + escapeHtml(sp.short) + '</div>' +
          '<div class="waitlist-meta">' +
          '<span>' + escapeHtml(w.windowPref) + '</span>' +
          '<strong>' + formatRub(w.price + (w.upsell ? w.upsell.price : 0)) + '</strong>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function pluralizePatients(n) {
    if (n === 1) return 'пациент';
    if (n >= 2 && n <= 4) return 'пациента';
    return 'пациентов';
  }

  function simulateCancellation() {
    const confirmed = state.appointments.filter((a) => a.status === 'confirmed');
    if (confirmed.length === 0) {
      showToast('Нет активных визитов', 'Все слоты уже отменены или завершены.');
      return;
    }
    const target = confirmed[Math.floor(Math.random() * confirmed.length)];
    const prevName = target.patient;
    const prevService = target.service;
    const sp = getSpecialist(target.specialistId);

    target.patient = null;
    target.phone = null;
    target.service = 'Отмена: ' + prevService;
    target.upsell = null;
    target.source = 'Отмена визита';
    target.status = 'open_window';
    target.isNew = false;

    updateLastEvent('Отмена визита ' + prevName + ' (' + sp.short + ', ' + target.time + ') — ИИ готов обзвонить лист ожидания');
    showToast('Появилось свободное окно', sp.short + ' · ' + target.time + ' (' + prevService + '). Нажмите «Заполнить окно ИИ-обзвоном».');

    renderSchedule();
    renderWaitlist();
    populateBookingInspectorControls();
    renderMetricsAndDigest();

    const schedSection = document.getElementById('schedule');
    if (schedSection) {
      schedSection.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function fillOpenWindowWithAi(specificWindowId) {
    if (state.isAutoFilling) return;
    const openWindows = state.appointments.filter((a) => a.status === 'open_window');
    if (openWindows.length === 0) {
      showToast('Окон нет', 'Все отменённые окна уже заполнены.');
      return;
    }
    if (state.waitlist.length === 0) {
      showToast('Лист ожидания пуст', 'Новых кандидатов в листе ожидания нет.');
      return;
    }

    const targetWin = specificWindowId
      ? openWindows.find((w) => w.id === specificWindowId) || openWindows[0]
      : openWindows[0];

    let candidateIdx = state.waitlist.findIndex((w) => w.preferredSpecialist === targetWin.specialistId);
    if (candidateIdx === -1) candidateIdx = 0;
    const candidate = state.waitlist[candidateIdx];
    const sp = getSpecialist(targetWin.specialistId);

    state.isAutoFilling = true;
    renderWaitlist();

    const progressBox = document.getElementById('ai-call-progress');
    const stepsEl = document.getElementById('ai-call-steps');
    const titleEl = document.getElementById('ai-call-title');
    if (progressBox) progressBox.hidden = false;
    if (titleEl) titleEl.textContent = 'ИИ заполняет окно ' + targetWin.time + ' (' + sp.short + ')';

    const stepDelay = prefersReducedMotion ? 80 : 520;
    const callSec = randomLatency();

    if (stepsEl) {
      stepsEl.innerHTML = '<li>Найден кандидат: ' + escapeHtml(candidate.patient) + ' (' + candidate.match + '% совпадение)</li>';
    }

    window.setTimeout(() => {
      if (stepsEl) {
        stepsEl.innerHTML += '<li>Голосовой ИИ дозвонился за ' + callSec.toFixed(1) + ' сек, предложил слот ' + targetWin.time + '</li>';
      }
    }, stepDelay);

    window.setTimeout(() => {
      if (stepsEl) {
        stepsEl.innerHTML += '<li>Пациент подтвердил визит! Карточка внесена в МИС и отправлена SMS-памятка</li>';
      }

      // Apply to appointment
      targetWin.patient = candidate.patient;
      targetWin.phone = candidate.phone;
      targetWin.service = candidate.service;
      targetWin.price = candidate.price;
      targetWin.upsell = candidate.upsell;
      targetWin.source = 'Лист ожидания ИИ';
      targetWin.status = 'confirmed';
      targetWin.isNew = true;

      state.waitlist.splice(candidateIdx, 1);

      const upsellAdd = candidate.upsell ? candidate.upsell.price : 0;
      const total = candidate.price + upsellAdd;
      state.metrics.aiBookings += 1;
      state.metrics.aiRevenue += total;
      if (upsellAdd > 0) {
        state.metrics.upsellRevenue += upsellAdd;
        state.metrics.upsellCount += 1;
      }
      state.metrics.savedWindows += 1;
      state.metrics.savedRevenue += total;
      state.metrics.adminHoursSaved = Number((state.metrics.adminHoursSaved + 0.35).toFixed(1));
      state.isAutoFilling = false;

      updateLastEvent('ИИ-обзвон закрыл окно ' + targetWin.time + ' (' + sp.short + '): ' + candidate.patient + ' +' + formatRub(total));
      showToast('Окно заполнено ИИ-обзвоном', candidate.patient + ' записана на ' + targetWin.time + ' к ' + sp.short + ' (+' + formatRub(total) + ')');

      renderSchedule();
      renderWaitlist();
      populateBookingInspectorControls();
      renderMetricsAndDigest();
    }, stepDelay * 2 + 120);
  }

  // Appointment Modal
  function openAppointmentModal(apptId) {
    const appt = state.appointments.find((a) => a.id === apptId);
    if (!appt || appt.status === 'open_window') return;
    modalAppointmentId = appt.id;
    const sp = getSpecialist(appt.specialistId);
    const total = appt.price + (appt.upsell ? appt.upsell.price : 0);

    setText('modal-channel-kicker', appt.source + ' · ' + appt.time);
    setText('modal-title', appt.patient);

    const body = document.getElementById('modal-body');
    if (body) {
      body.innerHTML =
        '<div class="modal-kv"><span>Телефон</span><strong>' + escapeHtml(appt.phone || '—') + '</strong></div>' +
        '<div class="modal-kv"><span>Специалист</span><strong>' + escapeHtml(sp.name) + '</strong></div>' +
        '<div class="modal-kv"><span>Процедура</span><strong>' + escapeHtml(appt.service) + '</strong></div>' +
        '<div class="modal-kv"><span>Допродажа ИИ</span><strong>' + (appt.upsell ? escapeHtml(appt.upsell.name + ' (+' + formatRub(appt.upsell.price) + ')') : 'Не добавлена') + '</strong></div>' +
        '<div class="modal-kv"><span>Сумма чека</span><strong>' + formatRub(total) + '</strong></div>' +
        '<div class="modal-kv"><span>Статус в МИС</span><strong>' + (appt.status === 'completed' ? 'Визит завершён' : 'Подтверждён ИИ') + '</strong></div>';
    }

    const actions = document.getElementById('modal-actions');
    if (actions) {
      actions.innerHTML =
        (appt.status !== 'completed'
          ? '<button type="button" class="btn btn-secondary btn-sm" id="modal-cancel-visit">Отменить визит (открыть окно)</button>' +
            '<button type="button" class="btn btn-primary btn-sm" id="modal-complete-visit">Завершить -> Запросить отзыв</button>'
          : '<button type="button" class="btn btn-primary btn-sm" data-close-modal>Закрыть</button>');
    }

    const modal = document.getElementById('appointment-modal');
    if (modal) {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
    }
  }

  function closeAppointmentModal() {
    const modal = document.getElementById('appointment-modal');
    if (modal) modal.hidden = true;
    document.body.style.overflow = '';
    modalAppointmentId = null;
  }

  // MODULE 3: Reactivation, Reviews, Inbox
  function renderReactivation() {
    const listEl = document.getElementById('reactivation-segments');
    if (!listEl) return;

    listEl.innerHTML = state.reactivationSegments
      .map((seg) => {
        const selected = seg.id === state.selectedSegmentId;
        return (
          '<button type="button" class="segment-card ' + (selected ? 'is-selected' : '') + '" data-segment-id="' + seg.id + '">' +
          '<span class="segment-card-top">' +
          '<span class="segment-title">' + escapeHtml(seg.title) + '</span>' +
          '<span class="segment-count">' + seg.count + ' чел.</span>' +
          '</span>' +
          '<span class="segment-meta">Потенциал: ' + formatRub(seg.potential) + '</span>' +
          (seg.launched ? '<span class="segment-status">Кампания запущена ИИ</span>' : '') +
          '</button>'
        );
      })
      .join('');

    const activeSeg = state.reactivationSegments.find((s) => s.id === state.selectedSegmentId) || state.reactivationSegments[0];
    setText('campaign-channel-label', activeSeg.channel);
    setText('campaign-preview-text', activeSeg.message);
    setText('campaign-forecast', activeSeg.forecast);

    const launchBtn = document.getElementById('launch-reactivation-btn');
    if (launchBtn) {
      launchBtn.disabled = activeSeg.launched;
      launchBtn.querySelector('span').textContent = activeSeg.launched ? 'Кампания уже отправлена' : 'Запустить ИИ-кампанию';
    }
  }

  function launchReactivationCampaign() {
    const seg = state.reactivationSegments.find((s) => s.id === state.selectedSegmentId);
    if (!seg || seg.launched) return;

    seg.launched = true;
    const gainedPatients = 3;
    const recoveredAmount = 42500;
    state.metrics.reactivatedCount += gainedPatients;
    state.metrics.reactivationRecovered += recoveredAmount;
    state.metrics.adminHoursSaved = Number((state.metrics.adminHoursSaved + 0.6).toFixed(1));

    // Add a fresh reactivated patient into waitlist so modules feel connected
    state.waitlist.unshift({
      id: 'w-react-' + Date.now(),
      patient: 'Александра Зимина (Реактивация)',
      phone: '+7 (916) 940-31-18',
      preferredSpecialist: 'sokolova',
      service: seg.title.includes('Profhilo') ? 'Profhilo 2 мл (этап 2)' : 'Ботулинотерапия (Диспорт)',
      price: 16500,
      upsell: { name: 'Маска с экзосомами', price: 2900 },
      windowPref: 'Отклик из ИИ-рассылки · Сегодня',
      match: 97
    });

    updateLastEvent('ИИ-реактивация «' + seg.title + '»: отправлено ' + seg.count + ' сообщений, +1 горячий отклик в лист ожидания');
    showToast('ИИ-кампания запущена', 'Отправлено ' + seg.count + ' персональных предложений. Первая пациентка уже добавлена в лист ожидания.');

    renderReactivation();
    renderWaitlist();
    renderMetricsAndDigest();
  }

  function renderReviews() {
    const container = document.getElementById('review-queue');
    if (!container) return;

    container.innerHTML = state.reviews
      .map((rev) => {
        let bottomHtml = '';
        if (rev.state === 'pending') {
          bottomHtml =
            '<div class="review-actions">' +
            '<button type="button" class="btn btn-primary btn-sm" data-review-id="' + rev.id + '" data-review-mode="public">Тест 5 из 5 -> На карты</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-review-id="' + rev.id + '" data-review-mode="intercept">Тест 3 из 5 -> Перехват</button>' +
            '</div>';
        } else if (rev.state === 'public') {
          bottomHtml = '<div class="review-result review-result--public">' + escapeHtml(rev.note) + '</div>';
        } else {
          bottomHtml = '<div class="review-result review-result--intercept">' + escapeHtml(rev.note) + '</div>';
        }

        return (
          '<div class="review-item">' +
          '<div class="review-item-top">' +
          '<div>' +
          '<div class="review-patient">' + escapeHtml(rev.patient) + '</div>' +
          '<div class="review-visit-meta">' + escapeHtml(rev.service + ' · ' + rev.doctor + ' · Завершён в ' + rev.finishedAt) + '</div>' +
          '</div>' +
          '<span class="slot-tag ' + (rev.state === 'pending' ? 'slot-tag--gold' : rev.state === 'public' ? 'slot-tag--emerald' : 'slot-tag--navy') + '">' +
          (rev.state === 'pending' ? 'Триггер готов' : rev.state === 'public' ? 'На картах' : 'Перехвачен') +
          '</span>' +
          '</div>' +
          bottomHtml +
          '</div>'
        );
      })
      .join('');
  }

  function handleReviewAction(reviewId, mode) {
    const rev = state.reviews.find((r) => r.id === reviewId);
    if (!rev || rev.state !== 'pending') return;

    if (mode === 'public') {
      rev.state = 'public';
      rev.note = 'Оценка 5/5 · ИИ поблагодарил пациента и отправил прямую ссылку на Яндекс.Карты и 2ГИС';
      state.metrics.publicReviews += 1;
      updateLastEvent('Отзыв 5/5 от ' + rev.patient + ' направлен на Яндекс.Карты и 2ГИС');
      showToast('Отзыв направлен на карты', rev.patient + ' поставила 5/5 — ссылка на Яндекс.Карты отправлена в WhatsApp.');
    } else {
      rev.state = 'intercept';
      rev.note = 'Оценка 3/5 · Негатив перехвачен приватно! ИИ извинился и создал срочный тикет главному врачу.';
      state.metrics.interceptedReviews += 1;
      updateLastEvent('Щит репутации перехватил оценку 3/5 от ' + rev.patient + ' до публикации на картах');
      showToast('Негатив перехвачен ИИ', 'Отзыв ' + rev.patient + ' не попал на карты — уведомление отправлено главврачу.');
    }

    renderReviews();
    renderMetricsAndDigest();
  }

  function renderInbox() {
    const listEl = document.getElementById('inbox-list');
    if (!listEl) return;

    const pendingCount = state.inbox.filter((m) => !m.resolved).length;
    setText(
      'inbox-pending-tag',
      pendingCount === 0 ? 'Входящие разобраны' : pendingCount + ' ждут подтверждения'
    );

    listEl.innerHTML = state.inbox
      .map((item) => {
        return (
          '<div class="inbox-item ' + (item.resolved ? 'is-resolved' : '') + '">' +
          '<div class="inbox-top">' +
          '<span class="inbox-sender">' + escapeHtml(item.sender) + '</span>' +
          '<span class="slot-tag ' + (item.resolved ? 'slot-tag--emerald' : 'slot-tag--gold') + '">' +
          escapeHtml(item.resolved ? 'Обработано ИИ' : item.category) +
          '</span>' +
          '</div>' +
          '<div class="inbox-subject">' + escapeHtml(item.subject) + '</div>' +
          '<p class="inbox-draft">' + escapeHtml(item.draft) + '</p>' +
          '<div class="inbox-footer">' +
          '<span class="inbox-tag">' + (item.resolved ? 'Ответ отправлен и зафиксирован в журнале' : 'Черновик проверен по базе клиники') + '</span>' +
          (!item.resolved
            ? '<button type="button" class="btn btn-primary btn-sm" data-resolve-mail="' + item.id + '">Применить ИИ-ответ</button>'
            : '') +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  function resolveInboxItem(mailId) {
    const item = state.inbox.find((m) => m.id === mailId);
    if (!item || item.resolved) return;
    item.resolved = true;
    state.metrics.inboxHandled += 1;
    state.metrics.adminHoursSaved = Number((state.metrics.adminHoursSaved + 0.25).toFixed(1));

    updateLastEvent('ИИ обработал письмо «' + item.category + '» и отправил ответ');
    showToast('Письмо обработано ИИ', item.sender + ' — ответ отправлен автоматически.');

    renderInbox();
    renderMetricsAndDigest();
  }

  // Event Binding
  function bindEvents() {
    // Scroll header state
    const header = document.getElementById('site-header');
    window.addEventListener(
      'scroll',
      () => {
        if (header) header.classList.toggle('is-scrolled', window.scrollY > 14);
      },
      { passive: true }
    );

    // Mobile nav menu
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    function setMobileMenu(open) {
      if (!mobileNav || !mobileBtn) return;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => setMobileMenu(mobileNav.hidden));
    }
    if (mobileNav) {
      mobileNav.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-menu]')) setMobileMenu(false);
      });
    }
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1120 && mobileNav && !mobileNav.hidden) setMobileMenu(false);
    });

    // Global Escape handler
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (mobileNav && !mobileNav.hidden) setMobileMenu(false);
        const modal = document.getElementById('appointment-modal');
        if (modal && !modal.hidden) closeAppointmentModal();
      }
    });

    // Channel tabs
    document.querySelectorAll('.channel-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchChannel(btn.dataset.channel));
    });

    // Quick prompts & inline chat buttons
    const quickPrompts = document.getElementById('quick-prompts');
    if (quickPrompts) {
      quickPrompts.addEventListener('click', (e) => {
        const chip = e.target.closest('.prompt-chip');
        if (chip && chip.dataset.prompt) {
          sendPatientMessage(chip.dataset.prompt);
        }
      });
    }

    const chatMessages = document.getElementById('chat-messages');
    if (chatMessages) {
      chatMessages.addEventListener('click', (e) => {
        const upsellBtn = e.target.closest('[data-toggle-upsell]');
        if (upsellBtn) {
          const id = upsellBtn.dataset.toggleUpsell;
          const idx = state.bookingDraft.selectedUpsells.indexOf(id);
          if (idx === -1) state.bookingDraft.selectedUpsells.push(id);
          else state.bookingDraft.selectedUpsells.splice(idx, 1);
          renderChatMessages();
          renderUpsellOptions();
          renderBookingTotals();
          return;
        }
        const quickBookBtn = e.target.closest('[data-quick-book]');
        if (quickBookBtn) {
          bookCurrentDraftIntoCrm();
        }
      });
    }

    // Chat form submit
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    if (chatForm && chatInput) {
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = chatInput.value;
        chatInput.value = '';
        sendPatientMessage(val);
      });
    }

    // Booking Inspector inputs
    const serviceSel = document.getElementById('booking-service-select');
    if (serviceSel) {
      serviceSel.addEventListener('change', () => {
        const svc = getService(serviceSel.value);
        state.bookingDraft.serviceId = svc.id;
        state.bookingDraft.specialistId = svc.defaultSpecialist;
        state.bookingDraft.selectedUpsells = svc.upsells[0] ? [svc.upsells[0].id] : [];
        populateBookingInspectorControls();
      });
    }

    const specSel = document.getElementById('booking-specialist-select');
    if (specSel) {
      specSel.addEventListener('change', () => {
        state.bookingDraft.specialistId = specSel.value;
        populateBookingInspectorControls();
      });
    }

    const slotSel = document.getElementById('booking-slot-select');
    if (slotSel) {
      slotSel.addEventListener('change', () => {
        state.bookingDraft.slot = slotSel.value;
      });
    }

    const upsellContainer = document.getElementById('upsell-options');
    if (upsellContainer) {
      upsellContainer.addEventListener('change', (e) => {
        const cb = e.target.closest('input[data-upsell-id]');
        if (!cb) return;
        const id = cb.dataset.upsellId;
        const idx = state.bookingDraft.selectedUpsells.indexOf(id);
        if (cb.checked && idx === -1) state.bookingDraft.selectedUpsells.push(id);
        if (!cb.checked && idx !== -1) state.bookingDraft.selectedUpsells.splice(idx, 1);
        renderUpsellOptions();
        renderBookingTotals();
        renderChatMessages();
      });
    }

    const bookBtn = document.getElementById('book-into-crm-btn');
    if (bookBtn) {
      bookBtn.addEventListener('click', bookCurrentDraftIntoCrm);
    }

    // Schedule filters & actions
    const filtersEl = document.getElementById('specialist-filters');
    if (filtersEl) {
      filtersEl.addEventListener('click', (e) => {
        const pill = e.target.closest('.filter-pill');
        if (!pill) return;
        state.specialistFilter = pill.dataset.specialist;
        renderSpecialistFilters();
        renderSchedule();
      });
    }

    const simCancelBtn = document.getElementById('simulate-cancel-btn');
    if (simCancelBtn) simCancelBtn.addEventListener('click', simulateCancellation);

    const heroCancelBtn = document.getElementById('hero-simulate-cancel');
    if (heroCancelBtn) heroCancelBtn.addEventListener('click', simulateCancellation);

    const autofillBtn = document.getElementById('autofill-window-btn');
    if (autofillBtn) autofillBtn.addEventListener('click', () => fillOpenWindowWithAi(null));

    const timelineGrid = document.getElementById('timeline-grid');
    if (timelineGrid) {
      timelineGrid.addEventListener('click', (e) => {
        const fillBtn = e.target.closest('[data-fill-window]');
        if (fillBtn) {
          fillOpenWindowWithAi(fillBtn.dataset.fillWindow);
          return;
        }
        const apptBtn = e.target.closest('[data-appt-id]');
        if (apptBtn) {
          openAppointmentModal(apptBtn.dataset.apptId);
        }
      });
    }

    // Modal events
    const modal = document.getElementById('appointment-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target.closest('[data-close-modal]')) {
          closeAppointmentModal();
          return;
        }
        if (e.target.closest('#modal-cancel-visit')) {
          const appt = state.appointments.find((a) => a.id === modalAppointmentId);
          if (appt) {
            const sp = getSpecialist(appt.specialistId);
            const prevName = appt.patient;
            const prevService = appt.service;
            appt.patient = null;
            appt.phone = null;
            appt.service = 'Отмена: ' + prevService;
            appt.upsell = null;
            appt.source = 'Отмена визита';
            appt.status = 'open_window';
            appt.isNew = false;
            closeAppointmentModal();
            updateLastEvent('Отменён визит ' + prevName + ' (' + sp.short + ', ' + appt.time + ') — окно открыто для ИИ-обзвона');
            showToast('Визит отменён', 'Окно ' + appt.time + ' у ' + sp.short + ' готово к ИИ-обзвону из листа ожидания.');
            renderSchedule();
            renderWaitlist();
            populateBookingInspectorControls();
            renderMetricsAndDigest();
          }
          return;
        }
        if (e.target.closest('#modal-complete-visit')) {
          const appt = state.appointments.find((a) => a.id === modalAppointmentId);
          if (appt) {
            const sp = getSpecialist(appt.specialistId);
            appt.status = 'completed';
            appt.isNew = false;
            state.reviews.unshift({
              id: 'rev-' + Date.now(),
              patient: appt.patient,
              doctor: sp.name,
              service: appt.service,
              finishedAt: getCurrentTimeLabel(),
              state: 'pending',
              note: ''
            });
            closeAppointmentModal();
            updateLastEvent('Визит ' + appt.patient + ' завершён — триггер сбора отзыва добавлен в очередь');
            showToast('Визит завершён', appt.patient + ' добавлена в очередь сбора отзывов (раздел «Реактивация и отзывы»).');
            renderSchedule();
            renderReviews();
            renderMetricsAndDigest();
          }
        }
      });
    }

    // Reactivation
    const segList = document.getElementById('reactivation-segments');
    if (segList) {
      segList.addEventListener('click', (e) => {
        const card = e.target.closest('[data-segment-id]');
        if (!card) return;
        state.selectedSegmentId = card.dataset.segmentId;
        renderReactivation();
      });
    }

    const launchBtn = document.getElementById('launch-reactivation-btn');
    if (launchBtn) launchBtn.addEventListener('click', launchReactivationCampaign);

    // Reviews
    const revQueue = document.getElementById('review-queue');
    if (revQueue) {
      revQueue.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-review-id]');
        if (!btn) return;
        handleReviewAction(btn.dataset.reviewId, btn.dataset.reviewMode);
      });
    }

    // Inbox
    const inboxList = document.getElementById('inbox-list');
    if (inboxList) {
      inboxList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-resolve-mail]');
        if (!btn) return;
        resolveInboxItem(btn.dataset.resolveMail);
      });
    }

    // Send Executive Digest
    const digestBtn = document.getElementById('send-digest-btn');
    if (digestBtn) {
      digestBtn.addEventListener('click', () => {
        const time = getCurrentTimeLabel();
        setText('digest-status-note', 'Дайджест доставлен в Telegram владельца в ' + time);
        updateLastEvent('Ежедневный дайджест руководителя отправлен в Telegram (' + formatRub(state.metrics.aiRevenue) + ')');
        showToast('Отчёт отправлен в Telegram', 'Сводка за смену (' + state.metrics.aiBookings + ' записей, ' + formatRub(state.metrics.aiRevenue) + ') доставлена руководителю.');
      });
    }

    // Reset demo
    const resetBtn = document.getElementById('reset-demo-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state = createInitialState();
        const progressBox = document.getElementById('ai-call-progress');
        if (progressBox) progressBox.hidden = true;
        const feedback = document.getElementById('booking-feedback');
        if (feedback) feedback.hidden = true;
        renderAll();
        showToast('Демо-данные сброшены', 'Исходное расписание, диалоги и очереди восстановлены.');
      });
    }
  }

  function setupScrollReveal() {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') return;
    document.documentElement.classList.add('js-reveal-ready');
    const items = document.querySelectorAll('.reveal-item');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));

    // Safety guarantee: force everything visible after 1.2s so nothing can ever stay hidden
    window.setTimeout(() => {
      items.forEach((el) => el.classList.add('is-visible'));
    }, 1200);
  }

  function renderAll() {
    renderChannelHeader();
    renderChatMessages();
    populateBookingInspectorControls();
    renderSpecialistFilters();
    renderSchedule();
    renderWaitlist();
    renderReactivation();
    renderReviews();
    renderInbox();
    renderMetricsAndDigest();
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    bindEvents();
    setupScrollReveal();
  });
})();
