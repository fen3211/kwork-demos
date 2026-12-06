(() => {
  'use strict';

  const DISTRICTS = [
    { code: 'ЦФО', name: 'Центральный ФО', hub: 'Москва, Воронеж, Тула' },
    { code: 'СЗФО', name: 'Северо-Западный ФО', hub: 'Санкт-Петербург, Череповец' },
    { code: 'ЮФО', name: 'Южный ФО', hub: 'Краснодар, Ростов-на-Дону' },
    { code: 'СКФО', name: 'Северо-Кавказский ФО', hub: 'Ставрополь, Пятигорск' },
    { code: 'ПФО', name: 'Приволжский ФО', hub: 'Казань, Самара, Н. Новгород' },
    { code: 'УФО', name: 'Уральский ФО', hub: 'Екатеринбург, Челябинск' },
    { code: 'СФО', name: 'Сибирский ФО', hub: 'Новосибирск, Красноярск' },
    { code: 'ДФО', name: 'Дальневосточный ФО', hub: 'Владивосток, Хабаровск' }
  ];

  const INITIAL_LEADS = [
    {
      id: 'LD-4821',
      fo: 'ЦФО',
      from: 'Москва',
      fromCode: 'MOW',
      to: 'Казань',
      toCode: 'KZN',
      distanceKm: 820,
      cargo: 'Напитки на паллетах',
      weight: '20 т / 86 м³',
      truck: 'Тент · задняя',
      rate: 76000,
      payment: 'б/нал без НДС, 5 б.д.',
      date: 'Сегодня, 14:00',
      contactMasked: '+7 926 ***-**-41 · @a_smirnov_log',
      contactFull: '+7 (926) 418-29-41',
      contactTg: '@a_smirnov_log',
      contactName: 'Алексей Смирнов',
      sourceChat: '@gruz_moscow_24 (скрыто от подписчиков)',
      dedupHash: '8a4f2c91e0b3',
      raw: 'Срочно!! Москва (Подольск) - Казань, 20т 86 куб тент задняя, напитки на паллетах. Погрузка сегодня 14:00. 76000 б/нал без ндс 5 бд. +79264182941 Алексей'
    },
    {
      id: 'LD-4820',
      fo: 'СЗФО',
      from: 'Санкт-Петербург',
      fromCode: 'LED',
      to: 'Москва',
      toCode: 'MOW',
      distanceKm: 705,
      cargo: 'Охлаждённая рыба (+2°C)',
      weight: '18 т / 82 м³',
      truck: 'Рефрижератор',
      rate: 68500,
      payment: 'б/нал с НДС',
      date: 'Завтра, 08:00',
      contactMasked: '+7 911 ***-**-88 · @neva_trans',
      contactFull: '+7 (911) 703-55-88',
      contactTg: '@neva_trans',
      contactName: 'Ольга Кравцова',
      sourceChat: '@spb_ref_birzha (скрыто от подписчиков)',
      dedupHash: '3d91c074a51f',
      raw: 'СПб (Шушары) -> МСК реф +2 градуса, охлаждёнка 18т, завтра на 8 утра. Ставка 68500 с НДС, на выгрузке без задержек. 8-911-703-55-88 Ольга'
    },
    {
      id: 'LD-4819',
      fo: 'ЮФО',
      from: 'Краснодар',
      fromCode: 'KRR',
      to: 'Москва',
      toCode: 'MOW',
      distanceKm: 1345,
      cargo: 'Тепличные томаты (+8°C)',
      weight: '20 т / 86 м³',
      truck: 'Рефрижератор',
      rate: 118000,
      payment: 'нал на выгрузке',
      date: 'Сегодня, 18:00',
      contactMasked: '+7 918 ***-**-12 · @ug_agro_disp',
      contactFull: '+7 (918) 244-90-12',
      contactTg: '@ug_agro_disp',
      contactName: 'Сергей Волков',
      sourceChat: '@yug_fura_chat (скрыто от подписчиков)',
      dedupHash: 'c710f42d8e9a',
      raw: 'Краснодар - Москва реф +8, томаты 20т, грузимся сегодня с 18:00. 118 тр нал на выгрузке! Писать @ug_agro_disp или 89182449012'
    },
    {
      id: 'LD-4818',
      fo: 'СКФО',
      from: 'Ставрополь',
      fromCode: 'STW',
      to: 'Ростов-на-Дону',
      toCode: 'ROV',
      distanceKm: 345,
      cargo: 'Минеральная вода, 32 паллеты',
      weight: '20 т / 86 м³',
      truck: 'Тент · боковая',
      rate: 39000,
      payment: 'карта / нал',
      date: 'Завтра, 09:00',
      contactMasked: '+7 962 ***-**-63 · @kavkaz_gruz',
      contactFull: '+7 (962) 405-17-63',
      contactTg: '@kavkaz_gruz',
      contactName: 'Мурад Алиев',
      sourceChat: '@skfo_logistika (скрыто от подписчиков)',
      dedupHash: '91bc2e60f812',
      raw: 'Ставрополь -> Ростов-на-Дону. Вода на паллетах 20т, тент бок, завтра утром. 39000 на карту по ттн. 89624051763 Мурад'
    },
    {
      id: 'LD-4817',
      fo: 'ПФО',
      from: 'Набережные Челны',
      fromCode: 'NBC',
      to: 'Екатеринбург',
      toCode: 'SVX',
      distanceKm: 710,
      cargo: 'Автозапчасти в ящиках',
      weight: '10 т / 45 м³',
      truck: 'Тент · верхняя',
      rate: 54000,
      payment: 'б/нал с НДС',
      date: 'Сегодня, 16:00',
      contactMasked: '+7 917 ***-**-09 · @kama_disp',
      contactFull: '+7 (917) 852-33-09',
      contactTg: '@kama_disp',
      contactName: 'Ильдар Хакимов',
      sourceChat: '@pfo_gruzy_rf (скрыто от подписчиков)',
      dedupHash: '6e28a119b4d0',
      raw: 'Челны - Екб, 10т тент верхняя погрузка, запчасти в таре. 54 000 с НДС. Звонить 89178523309 Ильдар'
    },
    {
      id: 'LD-4816',
      fo: 'УФО',
      from: 'Челябинск',
      fromCode: 'CEK',
      to: 'Тюмень',
      toCode: 'TJM',
      distanceKm: 415,
      cargo: 'Металлопрокат 6м',
      weight: '20 т / открытая',
      truck: 'Бортовой · верх',
      rate: 47000,
      payment: 'б/нал без НДС',
      date: 'Завтра, 10:00',
      contactMasked: '+7 904 ***-**-74 · @ural_stal_log',
      contactFull: '+7 (904) 931-62-74',
      contactTg: '@ural_stal_log',
      contactName: 'Дмитрий Ерёмин',
      sourceChat: '@ural_trally_bort (скрыто от подписчиков)',
      dedupHash: '5b03e9441c77',
      raw: 'Челябинск - Тюмень борт открытый 20т металлопрокат 6м, ремни обязательно. 47000 б/н без ндс. +7 904 931 62 74 Дмитрий'
    },
    {
      id: 'LD-4815',
      fo: 'СФО',
      from: 'Новосибирск',
      fromCode: 'OVB',
      to: 'Красноярск',
      toCode: 'KJA',
      distanceKm: 795,
      cargo: 'Сборный стройматериал',
      weight: '20 т / 90 м³',
      truck: 'Штора · бок/зад',
      rate: 84000,
      payment: 'б/нал с НДС',
      date: 'Сегодня, 15:30',
      contactMasked: '+7 913 ***-**-25 · @sib_route',
      contactFull: '+7 (913) 488-71-25',
      contactTg: '@sib_route',
      contactName: 'Елена Соколова',
      sourceChat: '@sibir_fura_24 (скрыто от подписчиков)',
      dedupHash: '2a7e5c30d9f1',
      raw: 'НСК -> Красноярск 20т 90 куб штора, стройматериалы сухие на паллетах. 84000 с ндс, оплата 7 бд. 89134887125 Елена'
    },
    {
      id: 'LD-4814',
      fo: 'ДФО',
      from: 'Владивосток',
      fromCode: 'VVO',
      to: 'Хабаровск',
      toCode: 'KHV',
      distanceKm: 760,
      cargo: 'Контейнерный груз, ТНП',
      weight: '20 т / 86 м³',
      truck: 'Термос / Фургон',
      rate: 96000,
      payment: 'б/нал с НДС',
      date: 'Завтра, 07:30',
      contactMasked: '+7 914 ***-**-50 · @dv_port_trans',
      contactFull: '+7 (914) 709-14-50',
      contactTg: '@dv_port_trans',
      contactName: 'Павел Морозов',
      sourceChat: '@dv_gruz_chat (скрыто от подписчиков)',
      dedupHash: 'f192d08b3a6e',
      raw: 'Владивосток (порт) - Хабаровск, фургон 20т ТНП в коробках, завтра в 7:30. 96000 с НДС. +79147091450 Павел'
    },
    {
      id: 'LD-4813',
      fo: 'ЦФО',
      from: 'Воронеж',
      fromCode: 'VOZ',
      to: 'Нижний Новгород',
      toCode: 'GOJ',
      distanceKm: 615,
      cargo: 'Подсолнечное масло в таре',
      weight: '20 т / 82 м³',
      truck: 'Тент · задняя',
      rate: 62000,
      payment: 'б/нал без НДС',
      date: 'Сегодня, 17:00',
      contactMasked: '+7 920 ***-**-19 · @vrn_disp',
      contactFull: '+7 (920) 215-44-19',
      contactTg: '@vrn_disp',
      contactName: 'Максим Орлов',
      sourceChat: '@cfo_gruzy_live (скрыто от подписчиков)',
      dedupHash: '7c44b810e2d5',
      raw: 'Воронеж -> Н.Новгород, масло фасованное 20т, тент задняя. 62к б/н без ндс. 8-920-215-44-19 Максим'
    },
    {
      id: 'LD-4812',
      fo: 'ПФО',
      from: 'Самара',
      fromCode: 'KUF',
      to: 'Уфа',
      toCode: 'UFA',
      distanceKm: 465,
      cargo: 'Полимерная гранула в биг-бэгах',
      weight: '20 т / 86 м³',
      truck: 'Штора · верхняя',
      rate: 49500,
      payment: 'б/нал с НДС',
      date: 'Завтра, 11:00',
      contactMasked: '+7 927 ***-**-36 · @volga_him_log',
      contactFull: '+7 (927) 612-88-36',
      contactTg: '@volga_him_log',
      contactName: 'Наталья Титова',
      sourceChat: '@pfo_gruzy_rf (скрыто от подписчиков)',
      dedupHash: '10df6b9e7a33',
      raw: 'Самара - Уфа 20т биг-бэги полимеры, штора верх. 49500 с НДС. Писать @volga_him_log / 89276128836'
    },
    {
      id: 'LD-4811',
      fo: 'ЮФО',
      from: 'Ростов-на-Дону',
      fromCode: 'ROV',
      to: 'Волгоград',
      toCode: 'VOG',
      distanceKm: 475,
      cargo: 'Комбикорм в мешках',
      weight: '20 т / 86 м³',
      truck: 'Тент · боковая',
      rate: 44000,
      payment: 'нал / перевод',
      date: 'Сегодня, 16:30',
      contactMasked: '+7 903 ***-**-94 · @don_cargo',
      contactFull: '+7 (903) 402-77-94',
      contactTg: '@don_cargo',
      contactName: 'Виктор Громов',
      sourceChat: '@yug_fura_chat (скрыто от подписчиков)',
      dedupHash: 'e6a19c04b728',
      raw: 'Ростов - Волгоград, 20т комбикорм мешки, тент бок. 44 000 на выгрузке. +79034027794 Виктор'
    },
    {
      id: 'LD-4810',
      fo: 'УФО',
      from: 'Екатеринбург',
      fromCode: 'SVX',
      to: 'Пермь',
      toCode: 'PEE',
      distanceKm: 365,
      cargo: 'Станочное оборудование',
      weight: '12 т / 40 м³',
      truck: 'Тент · верхняя',
      rate: 41000,
      payment: 'б/нал с НДС',
      date: 'Завтра, 09:30',
      contactMasked: '+7 912 ***-**-07 · @ekb_prom_log',
      contactFull: '+7 (912) 264-19-07',
      contactTg: '@ekb_prom_log',
      contactName: 'Андрей Белов',
      sourceChat: '@ural_trally_bort (скрыто от подписчиков)',
      dedupHash: '4f88d12a6c19',
      raw: 'Екб -> Пермь 12т станок в обрешётке, верхняя погрузка. 41000 с НДС. 89122641907 Андрей'
    }
  ];

  // Raw simulation batches: mix of valid leads, spam/noise, and cross-chat duplicates
  const SIM_POOL = [
    {
      kind: 'lead',
      chat: '@cfo_gruzy_live',
      author: 'Иван · Диспетчер',
      raw: 'ГОРИТ! Тула -> Санкт-Петербург, 20т 86м3 тент задняя, металлочерепица на паллетах. Погрузка сегодня до 19:00. Ставка 79 000 б/н без НДС, оплата 3 б.д. +79105543218 Иван',
      tokens: 342,
      latency: '410 мс',
      cost: '0.014 ₽',
      reason: 'Валидная заявка: определены маршрут, ЦФО, кузов, ставка и телефон. Добавлена в очередь сводки.',
      lead: {
        id: 'LD-4822',
        fo: 'ЦФО',
        from: 'Тула',
        fromCode: 'TUL',
        to: 'Санкт-Петербург',
        toCode: 'LED',
        distanceKm: 890,
        cargo: 'Металлочерепица на паллетах',
        weight: '20 т / 86 м³',
        truck: 'Тент · задняя',
        rate: 79000,
        payment: 'б/нал без НДС, 3 б.д.',
        date: 'Сегодня, до 19:00',
        contactMasked: '+7 910 ***-**-18 · @ivan_tula_log',
        contactFull: '+7 (910) 554-32-18',
        contactTg: '@ivan_tula_log',
        contactName: 'Иван Соловьёв',
        sourceChat: '@cfo_gruzy_live (скрыто от подписчиков)',
        dedupHash: 'a901e4f281bc'
      },
      json: {
        is_valid_order: true,
        reject_reason: null,
        federal_district: 'ЦФО',
        route: { origin: 'Тула', destination: 'Санкт-Петербург' },
        cargo: { name: 'Металлочерепица на паллетах', weight_t: 20, volume_m3: 86 },
        truck_type: 'Тент (задняя)',
        rate_rub: 79000,
        payment_terms: 'б/нал без НДС, 3 б.д.',
        contact_masked: '+7 910 ***-**-18',
        dedup_hash: 'a901e4f281bc'
      }
    },
    {
      kind: 'spam',
      chat: '@gruz_moscow_24',
      author: 'Топливо-Сервис',
      raw: 'Дешёвая солярка Евро-5 на М-4 и М-11! Карты Роснефть/Лукойл со скидкой 12%, также делаем ОСАГО и пропуска МКАД за 1 час. Пишите в ЛС!',
      tokens: 218,
      latency: '290 мс',
      cost: '0.009 ₽',
      reason: 'Отсеяно как реклама сопутствующих услуг (топливо, ОСАГО, пропуска). Нет маршрута и груза.',
      json: {
        is_valid_order: false,
        reject_reason: 'spam_advertisement',
        category: 'fuel_insurance_promo',
        confidence: 0.99,
        saved_to_db: false
      }
    },
    {
      kind: 'dup',
      chat: '@birzha_rf_2026',
      author: 'Алексей (кросспост)',
      raw: 'Срочно Москва Подольск - Казань, напитки паллеты 20 тонн, тент зад. 76к без ндс. Тел 89264182941',
      tokens: 264,
      latency: '340 мс',
      cost: '0.011 ₽',
      reason: 'Кросс-чат дубль заявки LD-4821: совпал нормализованный хэш маршрута Москва->Казань + номер +79264182941 за последние 6 часов.',
      json: {
        is_valid_order: false,
        reject_reason: 'cross_chat_duplicate',
        duplicate_of: 'LD-4821',
        dedup_hash: '8a4f2c91e0b3',
        window_hours: 6,
        saved_to_db: false
      }
    },
    {
      kind: 'lead',
      chat: '@sibir_fura_24',
      author: 'Марина СибТранс',
      raw: 'Омск - Новосибирск, 20т реф -18°C, заморозка полуфабрикаты, погрузка завтра 09:00. Ставка 64 000 б/нал с НДС. 8-913-609-44-12 Марина',
      tokens: 336,
      latency: '395 мс',
      cost: '0.013 ₽',
      reason: 'Валидная заявка в СФО с температурным режимом -18°C. Сохранена и привязана к сводке СФО.',
      lead: {
        id: 'LD-4823',
        fo: 'СФО',
        from: 'Омск',
        fromCode: 'OMS',
        to: 'Новосибирск',
        toCode: 'OVB',
        distanceKm: 655,
        cargo: 'Замороженные полуфабрикаты (-18°C)',
        weight: '20 т / 82 м³',
        truck: 'Рефрижератор',
        rate: 64000,
        payment: 'б/нал с НДС',
        date: 'Завтра, 09:00',
        contactMasked: '+7 913 ***-**-12 · @marina_sibtrans',
        contactFull: '+7 (913) 609-44-12',
        contactTg: '@marina_sibtrans',
        contactName: 'Марина Захарова',
        sourceChat: '@sibir_fura_24 (скрыто от подписчиков)',
        dedupHash: 'b442d18e90c7'
      },
      json: {
        is_valid_order: true,
        reject_reason: null,
        federal_district: 'СФО',
        route: { origin: 'Омск', destination: 'Новосибирск' },
        cargo: { name: 'Замороженные полуфабрикаты (-18°C)', weight_t: 20, volume_m3: 82 },
        truck_type: 'Рефрижератор',
        rate_rub: 64000,
        payment_terms: 'б/нал с НДС',
        contact_masked: '+7 913 ***-**-12',
        dedup_hash: 'b442d18e90c7'
      }
    },
    {
      kind: 'spam',
      chat: '@yug_fura_chat',
      author: 'Водитель КАМАЗ',
      raw: 'Свободная 20-ка тент стоит в Краснодаре, ищу обратку в сторону Москвы или Воронежа, не диспетчер! Звоните предлагайте груз.',
      tokens: 241,
      latency: '310 мс',
      cost: '0.010 ₽',
      reason: 'Отсеяно: это предложение свободного транспорта (ищут груз), а не заявка на перевозку.',
      json: {
        is_valid_order: false,
        reject_reason: 'free_truck_offer',
        direction_intent: 'carrier_looking_for_cargo',
        confidence: 0.97,
        saved_to_db: false
      }
    },
    {
      kind: 'lead',
      chat: '@dv_gruz_chat',
      author: 'Артём ВостокЛог',
      raw: 'Хабаровск -> Благовещенск, 15т 60м3 фургон/термос, бытовая химия. 78 000 руб с НДС, погрузка завтра 10:00. +79241187603 Артём',
      tokens: 329,
      latency: '380 мс',
      cost: '0.013 ₽',
      reason: 'Валидная заявка в ДФО. Извлечён маршрут, масса 15 т, ставка 78 000 ₽.',
      lead: {
        id: 'LD-4824',
        fo: 'ДФО',
        from: 'Хабаровск',
        fromCode: 'KHV',
        to: 'Благовещенск',
        toCode: 'BQS',
        distanceKm: 685,
        cargo: 'Бытовая химия в коробах',
        weight: '15 т / 60 м³',
        truck: 'Термос / Фургон',
        rate: 78000,
        payment: 'б/нал с НДС',
        date: 'Завтра, 10:00',
        contactMasked: '+7 924 ***-**-03 · @vostok_artem',
        contactFull: '+7 (924) 118-76-03',
        contactTg: '@vostok_artem',
        contactName: 'Артём Ли',
        sourceChat: '@dv_gruz_chat (скрыто от подписчиков)',
        dedupHash: '99c3f01b4e22'
      },
      json: {
        is_valid_order: true,
        reject_reason: null,
        federal_district: 'ДФО',
        route: { origin: 'Хабаровск', destination: 'Благовещенск' },
        cargo: { name: 'Бытовая химия в коробах', weight_t: 15, volume_m3: 60 },
        truck_type: 'Термос / Фургон',
        rate_rub: 78000,
        payment_terms: 'б/нал с НДС',
        contact_masked: '+7 924 ***-**-03',
        dedup_hash: '99c3f01b4e22'
      }
    },
    {
      kind: 'lead',
      chat: '@ural_trally_bort',
      author: 'УралСпецТранс',
      raw: 'Сургут - Екатеринбург, трал до 25т, экскаватор-погрузчик, негабарит по ширине 2.6м. Разрешение есть. 142 000 б/н с НДС. 89224109822',
      tokens: 358,
      latency: '425 мс',
      cost: '0.015 ₽',
      reason: 'Валидная заявка в УФО (спецтехника/трал). Проверена схема JSON и добавлена в базу.',
      lead: {
        id: 'LD-4825',
        fo: 'УФО',
        from: 'Сургут',
        fromCode: 'SGC',
        to: 'Екатеринбург',
        toCode: 'SVX',
        distanceKm: 1120,
        cargo: 'Экскаватор-погрузчик (негабарит)',
        weight: '25 т / трал',
        truck: 'Трал · низкорамный',
        rate: 142000,
        payment: 'б/нал с НДС',
        date: 'Завтра, 12:00',
        contactMasked: '+7 922 ***-**-22 · @ural_spectrans',
        contactFull: '+7 (922) 410-98-22',
        contactTg: '@ural_spectrans',
        contactName: 'Роман Кузнецов',
        sourceChat: '@ural_trally_bort (скрыто от подписчиков)',
        dedupHash: '4d22e8c1a704'
      },
      json: {
        is_valid_order: true,
        reject_reason: null,
        federal_district: 'УФО',
        route: { origin: 'Сургут', destination: 'Екатеринбург' },
        cargo: { name: 'Экскаватор-погрузчик (негабарит)', weight_t: 25, volume_m3: null },
        truck_type: 'Трал низкорамный',
        rate_rub: 142000,
        payment_terms: 'б/нал с НДС',
        contact_masked: '+7 922 ***-**-22',
        dedup_hash: '4d22e8c1a704'
      }
    },
    {
      kind: 'dup',
      chat: '@gruz_moscow_24',
      author: 'Диспетчер Юг',
      raw: 'Реф +8 Краснодар - МСК томаты 20т на сегодня вечер, 118000 нал на месте. Пишите @ug_agro_disp',
      tokens: 248,
      latency: '320 мс',
      cost: '0.010 ₽',
      reason: 'Кросс-чат дубль заявки LD-4819: совпали маршрут Краснодар->Москва и контакт @ug_agro_disp.',
      json: {
        is_valid_order: false,
        reject_reason: 'cross_chat_duplicate',
        duplicate_of: 'LD-4819',
        dedup_hash: 'c710f42d8e9a',
        window_hours: 6,
        saved_to_db: false
      }
    }
  ];

  const CHATS = [
    { id: 'c1', handle: '@gruz_moscow_24', title: 'Грузы Москва и ЦФО 24/7', fo: 'ЦФО', members: '14 820', msgPerDay: 940, leadsPerDay: 248, enabled: true },
    { id: 'c2', handle: '@cfo_gruzy_live', title: 'Биржа ЦФО · Тент/Реф', fo: 'ЦФО', members: '8 410', msgPerDay: 610, leadsPerDay: 174, enabled: true },
    { id: 'c3', handle: '@spb_ref_birzha', title: 'Северо-Запад · Рефы и Фуры', fo: 'СЗФО', members: '9 130', msgPerDay: 520, leadsPerDay: 142, enabled: true },
    { id: 'c4', handle: '@yug_fura_chat', title: 'Юг Агро и Фуры (Краснодар/Ростов)', fo: 'ЮФО', members: '12 300', msgPerDay: 830, leadsPerDay: 215, enabled: true },
    { id: 'c5', handle: '@skfo_logistika', title: 'СКФО Грузоперевозки', fo: 'СКФО', members: '4 780', msgPerDay: 290, leadsPerDay: 78, enabled: true },
    { id: 'c6', handle: '@pfo_gruzy_rf', title: 'Поволжье · Казань / Самара / НН', fo: 'ПФО', members: '11 040', msgPerDay: 690, leadsPerDay: 186, enabled: true },
    { id: 'c7', handle: '@ural_trally_bort', title: 'Урал · Тралы, Борт, Тент', fo: 'УФО', members: '7 650', msgPerDay: 470, leadsPerDay: 121, enabled: true },
    { id: 'c8', handle: '@sibir_fura_24', title: 'Сибирь 24 · НСК / Омск / Красноярск', fo: 'СФО', members: '6 920', msgPerDay: 440, leadsPerDay: 112, enabled: true },
    { id: 'c9', handle: '@dv_gruz_chat', title: 'Дальний Восток · Порт / Хабаровск', fo: 'ДФО', members: '5 190', msgPerDay: 320, leadsPerDay: 84, enabled: true },
    { id: 'c10', handle: '@birzha_rf_2026', title: 'Общая флудилка дальнобой (много спама)', fo: 'РФ', members: '19 400', msgPerDay: 1120, leadsPerDay: 64, enabled: false }
  ];

  const CODE_SNIPPETS = [
    {
      id: 'flood',
      label: 'flood_guard.py',
      code: `import asyncio
import logging
from telethon import TelegramClient, events
from telethon.errors import FloodWaitError

log = logging.getLogger("userbot")

class FloodGuard:
    """Перехватывает FloodWaitError, переводит сессию в cooldown и ротирует пул."""
    def __init__(self, sessions: list[TelegramClient]):
        self.sessions = sessions
        self.cooldown_until: dict[str, float] = {}

    async def safe_call(self, name: str, coro_factory):
        for attempt in range(3):
            try:
                return await coro_factory()
            except FloodWaitError as exc:
                wait = exc.seconds + 3
                log.warning("FloodWait %ss on session %s -> cooldown", wait, name)
                self.cooldown_until[name] = asyncio.get_running_loop().time() + wait
                await asyncio.sleep(min(wait, 60))
        raise RuntimeError(f"Session {name} exhausted retries")`
    },
    {
      id: 'llm',
      label: 'llm_filter.py',
      code: `import hashlib
from pydantic import BaseModel
from openai import AsyncOpenAI

class ParsedLead(BaseModel):
    is_valid_order: bool
    reject_reason: str | None = None
    federal_district: str | None = None  # ЦФО..ДФО
    origin: str | None = None
    destination: str | None = None
    cargo: str | None = None
    truck_type: str | None = None
    rate_rub: int | None = None
    contact_phone: str | None = None

def make_dedup_hash(origin: str, dest: str, phone: str) -> str:
    key = f"{origin.lower().strip()}|{dest.lower().strip()}|{phone[-10:]}"
    return hashlib.sha256(key.encode()).hexdigest()[:12]

async def extract_lead(client: AsyncOpenAI, raw_text: str, model: str) -> ParsedLead:
    resp = await client.beta.chat.completions.parse(
        model=model,  # gpt-4o-mini или deepseek-chat
        temperature=0,
        response_format=ParsedLead,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT_RU_FREIGHT},
            {"role": "user", "content": raw_text[:1500]},
        ],
    )
    return resp.choices[0].message.parsed`
    },
    {
      id: 'bot',
      label: 'contacts.py',
      code: `from aiogram import Router, F
from aiogram.types import CallbackQuery, InlineKeyboardMarkup, InlineKeyboardButton

router = Router()

@router.callback_query(F.data.startswith("contacts:"))
async def give_contacts(cb: CallbackQuery, db, channel_id: int):
    digest_id = cb.data.split(":", 1)[1]
    member = await cb.bot.get_chat_member(channel_id, cb.from_user.id)

    if member.status in ("left", "kicked"):
        kb = InlineKeyboardMarkup(inline_keyboard=[[
            InlineKeyboardButton(text="Подписаться на канал", url="https://t.me/gruzy_rf_digest"),
            InlineKeyboardButton(text="Проверить подписку", callback_data=cb.data),
        ]])
        await cb.answer("Нужна подписка на канал", show_alert=True)
        await cb.message.answer("Подпишитесь на канал, чтобы открыть прямые телефоны.", reply_markup=kb)
        return

    leads = await db.get_digest_leads(digest_id)
    # Выдаём прямые контакты заказчиков БЕЗ ссылок и упоминаний исходных чатов
    lines = [f"{l.origin} -> {l.destination} ({l.rate_rub:,} ₽): {l.contact_phone}" for l in leads]
    await cb.bot.send_message(cb.from_user.id, "\\n".join(lines))
    await cb.answer("Контакты отправлены в личку")`
    },
    {
      id: 'compose',
      label: 'docker-compose.yml',
      code: `services:
  postgres:
    image: postgres:16-alpine
    restart: unless-stopped
    env_file: .env
    volumes: [pg_data:/var/lib/postgresql/data]

  redis:
    image: redis:7-alpine
    restart: unless-stopped
    command: ["redis-server", "--appendonly", "yes"]

  userbot:
    build: ./userbot
    restart: unless-stopped
    env_file: .env
    depends_on: [redis]
    volumes: [./userbot/sessions:/app/sessions]

  llm-worker:
    build: ./worker
    restart: unless-stopped
    env_file: .env
    depends_on: [redis, postgres]

  bot:
    build: ./bot
    restart: unless-stopped
    env_file: .env
    depends_on: [postgres, redis]

volumes:
  pg_data:`
    }
  ];

  // Application State
  const state = {
    tab: 'flow',
    search: '',
    feedFilter: 'all',
    selectedFeedId: null,
    selectedDistrict: 'ALL',
    isSubscribed: true,
    autoPost: true,
    postInterval: 30,
    countdownSec: 14 * 60 + 32,
    llmModel: 'gpt-4o-mini',
    floodSec: 0,
    simulating: false,
    simCursor: 0,
    activeCode: 'flood',
    stats: {
      leads: 1284,
      total: 5196,
      spam: 2740,
      dup: 1172,
      avgRate: 74600,
      hourly: [38, 42, 31, 29, 44, 58, 72, 85, 79, 91, 88, 96]
    },
    leads: INITIAL_LEADS.slice(),
    feed: [],
    chats: CHATS.map((c) => ({ ...c })),
    logs: [
      { time: '00:58', text: 'Опубликована сводка ЦФО (4 заявки, контакты скрыты за кнопкой)' },
      { time: '00:46', text: 'LLM-worker: отсеян кросс-чат дубль LD-4819 (@yug_fura_chat)' },
      { time: '00:30', text: 'Опубликованы сводки по 8 округам РФ (интервал 30 мин)' },
      { time: '00:14', text: 'Userbot: активны 3 Telethon-сессии, ошибок FloodWait нет' }
    ]
  };

  // Seed initial feed with 4 messages so first view immediately shows realistic pipeline output
  function seedInitialFeed() {
    const initial = [
      {
        uid: 'f-init-1',
        time: '00:59',
        kind: 'lead',
        chat: '@gruz_moscow_24',
        author: 'Алексей Смирнов',
        raw: INITIAL_LEADS[0].raw,
        tokens: 348,
        latency: '405 мс',
        cost: '0.014 ₽',
        reason: 'Валидная заявка: извлечён маршрут Москва -> Казань, ЦФО, тент 20 т, ставка 76 000 ₽.',
        leadId: 'LD-4821',
        routeLabel: 'Москва -> Казань',
        fo: 'ЦФО',
        rate: 76000,
        json: {
          is_valid_order: true,
          reject_reason: null,
          federal_district: 'ЦФО',
          route: { origin: 'Москва', destination: 'Казань' },
          cargo: { name: 'Напитки на паллетах', weight_t: 20, volume_m3: 86 },
          truck_type: 'Тент (задняя)',
          rate_rub: 76000,
          payment_terms: 'б/нал без НДС, 5 б.д.',
          contact_masked: '+7 926 ***-**-41',
          dedup_hash: '8a4f2c91e0b3'
        }
      },
      {
        uid: 'f-init-2',
        time: '00:57',
        kind: 'spam',
        chat: '@birzha_rf_2026',
        author: 'ПропускМКАД24',
        raw: 'Оформление годовых пропусков МКАД / ТТК / СК за 2 дня без предоплаты! Диагностические карты и тахографы. Писать в ЛС.',
        tokens: 210,
        latency: '285 мс',
        cost: '0.008 ₽',
        reason: 'Отсеяно как рекламный спам (пропуска/тахографы). Не попадает в базу и сводки.',
        json: {
          is_valid_order: false,
          reject_reason: 'spam_advertisement',
          category: 'passes_and_docs',
          confidence: 0.99,
          saved_to_db: false
        }
      },
      {
        uid: 'f-init-3',
        time: '00:55',
        kind: 'dup',
        chat: '@cfo_gruzy_live',
        author: 'Дубль · диспетчер',
        raw: 'Подольск - Казань 20т напитки тент зад 76тр б/н без ндс. 89264182941',
        tokens: 256,
        latency: '330 мс',
        cost: '0.010 ₽',
        reason: 'Кросс-чат дубль заявки LD-4821: совпал хэш 8a4f2c91e0b3 (маршрут + номер).',
        json: {
          is_valid_order: false,
          reject_reason: 'cross_chat_duplicate',
          duplicate_of: 'LD-4821',
          dedup_hash: '8a4f2c91e0b3',
          window_hours: 6,
          saved_to_db: false
        }
      },
      {
        uid: 'f-init-4',
        time: '00:52',
        kind: 'lead',
        chat: '@yug_fura_chat',
        author: 'Сергей Волков',
        raw: INITIAL_LEADS[2].raw,
        tokens: 332,
        latency: '390 мс',
        cost: '0.013 ₽',
        reason: 'Валидная заявка: Краснодар -> Москва, ЮФО, рефрижератор +8°C, 118 000 ₽.',
        leadId: 'LD-4819',
        routeLabel: 'Краснодар -> Москва',
        fo: 'ЮФО',
        rate: 118000,
        json: {
          is_valid_order: true,
          reject_reason: null,
          federal_district: 'ЮФО',
          route: { origin: 'Краснодар', destination: 'Москва' },
          cargo: { name: 'Тепличные томаты (+8°C)', weight_t: 20, volume_m3: 86 },
          truck_type: 'Рефрижератор',
          rate_rub: 118000,
          payment_terms: 'нал на выгрузке',
          contact_masked: '+7 918 ***-**-12',
          dedup_hash: 'c710f42d8e9a'
        }
      }
    ];
    state.feed = initial;
    state.selectedFeedId = initial[0].uid;
  }

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function fmtNum(n) {
    return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function nowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function addLog(text) {
    state.logs.unshift({ time: nowTime(), text });
    if (state.logs.length > 14) state.logs.pop();
    renderLog();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
  }

  function highlightJson(obj) {
    const raw = JSON.stringify(obj, null, 2);
    return esc(raw).replace(
      /(&quot;[\w_]+&quot;)(\s*:)|(&quot;[^&]*?&quot;)|\b(true|false|null)\b|\b(-?\d+(?:\.\d+)?)\b/g,
      (m, key, colon, str, bool, num) => {
        if (key) return `<span class="k">${key}</span>${colon}`;
        if (str) return `<span class="s">${str}</span>`;
        if (bool) return `<span class="b">${bool}</span>`;
        if (num) return `<span class="n">${num}</span>`;
        return m;
      }
    );
  }

  function getDistrictLeads(fo) {
    const q = state.search.trim().toLowerCase();
    return state.leads.filter((l) => {
      const okFo = fo === 'ALL' || l.fo === fo;
      if (!okFo) return false;
      if (!q) return true;
      return `${l.id} ${l.from} ${l.to} ${l.cargo} ${l.truck} ${l.fo}`.toLowerCase().includes(q);
    });
  }

  // Rendering: KPIs & Header
  function renderKpis() {
    const rejected = state.stats.spam + state.stats.dup;
    $('#kLeads').textContent = fmtNum(state.stats.leads);
    $('#kTotal').textContent = fmtNum(state.stats.total);
    $('#kRejected').textContent = fmtNum(rejected);
    $('#kSpam').textContent = fmtNum(state.stats.spam);
    $('#kDup').textContent = fmtNum(state.stats.dup);
    $('#kRate').textContent = fmtNum(state.stats.avgRate);

    const bars = $('#kBars');
    const maxVal = Math.max(...state.stats.hourly, 1);
    bars.innerHTML = state.stats.hourly
      .map((v) => `<span style="height:${Math.max(18, Math.round((v / maxVal) * 100))}%"></span>`)
      .join('');

    const postTile = $('#kPostTile');
    const postState = $('#kPostState');
    const postFoot = $('#kPostFoot');
    if (state.autoPost) {
      postTile.classList.remove('is-paused');
      postState.textContent = 'Активен';
      const mm = String(Math.floor(state.countdownSec / 60)).padStart(2, '0');
      const ss = String(state.countdownSec % 60).padStart(2, '0');
      postFoot.innerHTML = `следующая сводка через <b id="kCountdown">${mm}:${ss}</b>`;
    } else {
      postTile.classList.add('is-paused');
      postState.textContent = 'На паузе';
      postFoot.textContent = 'парсер копит заявки в базе';
    }

    const activeChats = state.chats.filter((c) => c.enabled).length;
    const statusEl = $('#sysStatus');
    if (state.floodSec > 0) {
      statusEl.classList.add('is-warn');
      statusEl.innerHTML = `<span class="sig" aria-hidden="true"><i></i><i></i><i></i></span><span><b>FloodWait</b> пауза ${state.floodSec} с · резерв #2</span>`;
    } else {
      statusEl.classList.remove('is-warn');
      statusEl.innerHTML = `<span class="sig" aria-hidden="true"><i></i><i></i><i></i></span><span><b>Telethon</b> ${activeChats} чатов · 3 сессии</span>`;
    }

    $('#pipeModel').textContent = `${state.llmModel} · JSON schema`;
  }

  // Rendering: Flow Tab
  function renderFeed() {
    const q = state.search.trim().toLowerCase();
    const list = $('#feed');
    const empty = $('#feedEmpty');

    const counts = { all: 0, lead: 0, spam: 0, dup: 0 };
    state.feed.forEach((item) => {
      counts.all += 1;
      counts[item.kind] += 1;
    });
    $('#cAll').textContent = counts.all;
    $('#cLead').textContent = counts.lead;
    $('#cSpam').textContent = counts.spam;
    $('#cDup').textContent = counts.dup;

    const visible = state.feed.filter((item) => {
      if (state.feedFilter !== 'all' && item.kind !== state.feedFilter) return false;
      if (!q) return true;
      return `${item.raw} ${item.chat} ${item.routeLabel || ''} ${item.fo || ''}`.toLowerCase().includes(q);
    });

    if (visible.length === 0) {
      list.innerHTML = '';
      empty.classList.add('is-visible');
      renderJsonInspector(null);
      return;
    }

    empty.classList.remove('is-visible');
    if (!visible.some((i) => i.uid === state.selectedFeedId)) {
      state.selectedFeedId = visible[0].uid;
    }

    list.innerHTML = visible
      .map((item) => {
        const badgeMap = {
          lead: '<span class="badge badge--lead">Заявка -> JSON</span>',
          spam: '<span class="badge badge--spam">Спам отсеян</span>',
          dup: '<span class="badge badge--dup">Дубль отсеян</span>'
        };
        const selected = item.uid === state.selectedFeedId ? ' is-selected' : '';
        const fresh = item.isNew ? ' is-new' : '';
        const foot =
          item.kind === 'lead'
            ? `<div class="feed-item__foot">
                 <span class="feed-item__route"><span class="badge badge--fo">${esc(item.fo)}</span>${esc(item.routeLabel)}</span>
                 <span class="feed-item__rate">${fmtNum(item.rate)} ₽</span>
               </div>`
            : `<div class="feed-item__foot">
                 <span class="muted">${esc(item.reason)}</span>
               </div>`;

        return `<li>
          <button type="button" class="feed-item${selected}${fresh}" data-uid="${esc(item.uid)}">
            <div class="feed-item__top">
              <span class="feed-item__src"><b>${esc(item.chat)}</b> · ${esc(item.author)} · ${esc(item.time)}</span>
              ${badgeMap[item.kind]}
            </div>
            <div class="feed-item__raw">${esc(item.raw)}</div>
            ${foot}
          </button>
        </li>`;
      })
      .join('');

    const current = state.feed.find((i) => i.uid === state.selectedFeedId) || visible[0];
    renderJsonInspector(current);
  }

  function renderJsonInspector(item) {
    const verdict = $('#verdict');
    const out = $('#jsonOut');
    if (!item) {
      verdict.className = 'verdict';
      verdict.innerHTML = '<p class="muted">Выберите сообщение в ленте или запустите имитацию входящего потока.</p>';
      out.innerHTML = '<span class="c">// ответ модели появится здесь</span>';
      $('#mTok').textContent = '—';
      $('#mLat').textContent = '—';
      $('#mCost').textContent = '—';
      return;
    }

    const titles = {
      lead: 'Принято в очередь сводки',
      spam: 'Отклонено фильтром спама',
      dup: 'Отклонено дедупликатором'
    };
    verdict.className = `verdict verdict--${item.kind}`;
    verdict.innerHTML = `
      <div class="verdict__head">
        <span>${titles[item.kind]}</span>
        <span>${esc(state.llmModel)}</span>
      </div>
      <div>${esc(item.reason)}</div>
    `;
    out.innerHTML = highlightJson(item.json);
    $('#mTok').textContent = `${item.tokens} tok`;
    $('#mLat').textContent = item.latency;
    $('#mCost').textContent = item.cost;
  }

  // Pipeline Animation + Incoming Batch Simulation
  async function simulateIncoming() {
    if (state.simulating) return;
    if (state.floodSec > 0) {
      showToast(`Активен FloodWait (${state.floodSec} с) — переключено на резервную сессию #2`);
    }
    state.simulating = true;
    const btn = $('#btnSimulate');
    btn.disabled = true;

    const stages = $$('#pipeline li');
    const batchSize = 3;
    const batch = [];
    for (let i = 0; i < batchSize; i++) {
      batch.push(SIM_POOL[(state.simCursor + i) % SIM_POOL.length]);
    }
    state.simCursor = (state.simCursor + batchSize) % SIM_POOL.length;

    for (const sample of batch) {
      for (let s = 0; s < stages.length; s++) {
        stages.forEach((el, idx) => {
          el.classList.toggle('is-running', idx === s);
          el.classList.toggle('is-done', idx < s);
        });
        await new Promise((r) => setTimeout(r, 115));
      }

      const uid = `f-${Date.now()}-${Math.random().toString(16).slice(2, 6)}`;
      const entry = {
        uid,
        time: nowTime(),
        kind: sample.kind,
        chat: sample.chat,
        author: sample.author,
        raw: sample.raw,
        tokens: sample.tokens,
        latency: sample.latency,
        cost: sample.cost,
        reason: sample.reason,
        json: sample.json,
        isNew: true
      };

      state.stats.total += 1;
      if (sample.kind === 'lead') {
        state.stats.leads += 1;
        state.stats.hourly[state.stats.hourly.length - 1] += 3;
        const nextId = `LD-${4822 + state.leads.length}`;
        const leadCopy = { ...sample.lead, id: nextId, raw: sample.raw };
        entry.leadId = nextId;
        entry.routeLabel = `${leadCopy.from} -> ${leadCopy.to}`;
        entry.fo = leadCopy.fo;
        entry.rate = leadCopy.rate;
        state.leads.unshift(leadCopy);
        const avg = state.leads.reduce((acc, l) => acc + l.rate, 0) / state.leads.length;
        state.stats.avgRate = Math.round(avg / 100) * 100;
        addLog(`LLM извлёк ${nextId}: ${leadCopy.from} -> ${leadCopy.to} (${leadCopy.fo}, ${fmtNum(leadCopy.rate)} ₽)`);
      } else if (sample.kind === 'spam') {
        state.stats.spam += 1;
        addLog(`Отсеян спам из ${sample.chat} (${sample.json.reject_reason})`);
      } else {
        state.stats.dup += 1;
        addLog(`Отсеян кросс-чат дубль из ${sample.chat} (хэш ${sample.json.dedup_hash})`);
      }

      state.feed.forEach((f) => { f.isNew = false; });
      state.feed.unshift(entry);
      state.selectedFeedId = uid;

      renderKpis();
      renderFeed();
      renderDistricts();
    }

    stages.forEach((el) => {
      el.classList.remove('is-running');
      el.classList.add('is-done');
    });
    setTimeout(() => stages.forEach((el) => el.classList.remove('is-done')), 900);

    state.simulating = false;
    btn.disabled = false;
    showToast('Обработано 3 входящих сообщения: заявки добавлены в сводки по округам');
  }

  // Rendering: Districts Tab & Telegram Preview
  function renderDistricts() {
    const counts = {};
    DISTRICTS.forEach((d) => { counts[d.code] = 0; });
    state.leads.forEach((l) => {
      if (counts[l.fo] !== undefined) counts[l.fo] += 1;
    });

    const filterEl = $('#districtFilter');
    const chips = [
      `<button type="button" class="dist-chip${state.selectedDistrict === 'ALL' ? ' is-on' : ''}" data-fo="ALL">Все 8 ФО <span>${state.leads.length}</span></button>`
    ];
    DISTRICTS.forEach((d) => {
      const on = state.selectedDistrict === d.code ? ' is-on' : '';
      chips.push(
        `<button type="button" class="dist-chip${on}" data-fo="${d.code}">${d.code} <span>${counts[d.code]}</span></button>`
      );
    });
    filterEl.innerHTML = chips.join('');

    const maxCount = Math.max(...Object.values(counts), 1);
    const cartogram = $('#cartogram');
    cartogram.innerHTML = DISTRICTS.map((d) => {
      const n = counts[d.code];
      const pct = Math.max(18, Math.round((n / maxCount) * 100));
      const isOn = state.selectedDistrict === d.code;
      const isHot = !isOn && n >= maxCount && n > 0;
      return `<button type="button" class="fo-tile${isOn ? ' is-on' : ''}${isHot ? ' is-hot' : ''}" data-fo="${d.code}">
        <div class="fo-tile__top">
          <span class="fo-tile__code">${d.code}</span>
          <span class="fo-tile__count">${n}</span>
        </div>
        <span class="fo-tile__name">${d.name}</span>
        <span class="fo-tile__bar"><i style="width:${pct}%"></i></span>
      </button>`;
    }).join('');

    const list = getDistrictLeads(state.selectedDistrict);
    const activeObj = DISTRICTS.find((d) => d.code === state.selectedDistrict);
    $('#routesTitle').textContent = activeObj ? `Маршруты: ${activeObj.code} · ${activeObj.name}` : 'Маршруты: все 8 округов';
    $('#routesCount').textContent = `${list.length} шт. · нажмите на строку для карточки`;

    const routesEl = $('#routes');
    if (list.length === 0) {
      routesEl.innerHTML = '<li class="empty is-visible"><p>По текущему фильтру заявок нет.</p></li>';
    } else {
      routesEl.innerHTML = list
        .map((l) => `<li>
          <button type="button" class="route-row" data-lead-id="${esc(l.id)}">
            <div class="route-row__main">
              <div class="route-row__cities">
                <span>${esc(l.from)}</span>
                <svg width="14" height="14" aria-hidden="true"><use href="#i-arrow"/></svg>
                <span>${esc(l.to)}</span>
              </div>
              <div class="route-row__sub">
                <span class="badge badge--fo">${esc(l.fo)}</span>
                <span>${esc(l.date)}</span>
                <span>${l.distanceKm} км</span>
              </div>
            </div>
            <div class="route-row__cargo">
              <b>${esc(l.cargo)}</b>
              <span>${esc(l.truck)} · ${esc(l.weight)}</span>
            </div>
            <div class="route-row__right">
              <span class="route-row__price">${fmtNum(l.rate)} ₽</span>
              <span class="route-row__id">${esc(l.id)}</span>
            </div>
          </button>
        </li>`)
        .join('');
    }

    renderTelegramPost(list);
  }

  function renderTelegramPost(list) {
    const post = $('#tgPost');
    const targetFo = state.selectedDistrict === 'ALL' ? 'ЦФО' : state.selectedDistrict;
    const foObj = DISTRICTS.find((d) => d.code === targetFo) || DISTRICTS[0];
    const items = (state.selectedDistrict === 'ALL'
      ? state.leads.filter((l) => l.fo === 'ЦФО')
      : list
    ).slice(0, 4);

    if (items.length === 0) {
      post.innerHTML = `<div class="tg__post-head"><span>Сводка · ${foObj.code}</span><span>${nowTime()}</span></div>
        <p class="muted">Нет активных заявок в округе ${foObj.code}.</p>`;
      return;
    }

    post.innerHTML = `
      <div class="tg__post-head">
        <span>Сводка грузов · ${esc(foObj.code)} (${esc(foObj.name)})</span>
        <span class="badge badge--fo">${items.length} заявки</span>
      </div>
      <div class="tg__post-list">
        ${items
          .map(
            (l) => `<div class="tg__post-row">
              <strong>${esc(l.from)} -> ${esc(l.to)} · ${fmtNum(l.rate)} ₽</strong>
              <span>${esc(l.cargo)} · ${esc(l.truck)}, ${esc(l.weight)}</span>
              <span class="muted small">${esc(l.payment)} · погрузка: ${esc(l.date)}</span>
            </div>`
          )
          .join('')}
      </div>
      <div class="tg__post-meta">
        <span>ID сводки: #DG-${foObj.code}-24</span>
        <span>${nowTime()} · 1 420 просмотров</span>
      </div>
    `;
  }

  function handleGetContacts() {
    const targetFo = state.selectedDistrict === 'ALL' ? 'ЦФО' : state.selectedDistrict;
    const items = state.leads.filter((l) => l.fo === targetFo).slice(0, 4);
    const box = $('#botChat');

    if (!state.isSubscribed) {
      box.innerHTML = `
        <div class="bot-msg bot-msg--gate">
          <div class="bot-msg__title">
            <svg width="16" height="16" aria-hidden="true"><use href="#i-lock"/></svg>
            <span>Доступ ограничен · getChatMember = left</span>
          </div>
          <p>Чтобы получить прямые телефоны заказчиков по сводке <b>${esc(targetFo)}</b>, подпишитесь на канал <b>@gruzy_rf_digest</b> и нажмите проверку.</p>
          <button type="button" class="btn btn--ink" id="btnSimSubscribe">Подписаться и проверить снова</button>
        </div>
      `;
      $('#btnSimSubscribe').addEventListener('click', () => {
        setSubscribed(true);
        handleGetContacts();
      });
      addLog(`Aiogram: отказ в выдаче контактов (${targetFo}) — пользователь не подписан`);
      return;
    }

    box.innerHTML = `
      <div class="bot-msg bot-msg--ok">
        <div class="bot-msg__title">
          <svg width="16" height="16" aria-hidden="true"><use href="#i-unlock"/></svg>
          <span>Подписка подтверждена · прямые контакты (${esc(targetFo)})</span>
        </div>
        <div class="contact-list">
          ${items
            .map(
              (l) => `<div class="contact-card">
                <div>
                  <div class="contact-card__route">${esc(l.from)} -> ${esc(l.to)} · ${fmtNum(l.rate)} ₽</div>
                  <div class="contact-card__meta">${esc(l.contactName)} · ${esc(l.truck)}</div>
                </div>
                <div class="contact-card__phone">
                  <span>${esc(l.contactFull)}</span>
                  <span class="contact-card__tg">${esc(l.contactTg)}</span>
                </div>
              </div>`
            )
            .join('')}
        </div>
        <div class="small muted">Ссылки на исходные чаты-доноры полностью исключены из ответа бота.</div>
      </div>
    `;
    addLog(`Aiogram: выданы контакты по сводке ${targetFo} (${items.length} шт., без ссылок на чаты)`);
  }

  function setSubscribed(val) {
    state.isSubscribed = val;
    $$('.seg--sub button').forEach((b) => {
      b.classList.toggle('is-on', (b.dataset.sub === '1') === val);
    });
  }

  // Slide-out Detail Drawer
  function openDrawer(leadId) {
    const lead = state.leads.find((l) => l.id === leadId);
    if (!lead) return;

    $('#drawerId').textContent = `${lead.id} · ${lead.fo} · хэш ${lead.dedupHash}`;
    $('#drawerTitle').textContent = `${lead.from} -> ${lead.to}`;

    const contactBlock = state.isSubscribed
      ? `<div class="drawer__box drawer__box--open">
           <strong>Прямой контакт открыт (подписка активна)</strong>
           <div>${esc(lead.contactName)} · <code>${esc(lead.contactFull)}</code> · ${esc(lead.contactTg)}</div>
           <span class="small muted">Источник скрыт от подписчиков: ${esc(lead.sourceChat)}</span>
         </div>`
      : `<div class="drawer__box drawer__box--masked">
           <strong>Контакт замаскирован (пользователь не подписан)</strong>
           <div><code>${esc(lead.contactMasked)}</code></div>
           <button type="button" class="btn btn--ink" id="drawerUnlock">Переключить на «Подписан» и открыть</button>
         </div>`;

    $('#drawerBody').innerHTML = `
      <div class="route-hero">
        <div>
          <div class="route-hero__code">${esc(lead.fromCode)}</div>
          <div class="route-hero__city">${esc(lead.from)}</div>
        </div>
        <div class="route-hero__mid">
          <svg width="18" height="18" aria-hidden="true"><use href="#i-arrow"/></svg>
          <span>${lead.distanceKm} км</span>
        </div>
        <div style="text-align:right">
          <div class="route-hero__code">${esc(lead.toCode)}</div>
          <div class="route-hero__city">${esc(lead.to)}</div>
        </div>
      </div>

      <dl class="kv-grid">
        <div class="kv"><dt>Ставка</dt><dd>${fmtNum(lead.rate)} ₽</dd></div>
        <div class="kv"><dt>Оплата</dt><dd>${esc(lead.payment)}</dd></div>
        <div class="kv"><dt>Груз</dt><dd>${esc(lead.cargo)}</dd></div>
        <div class="kv"><dt>Транспорт</dt><dd>${esc(lead.truck)}</dd></div>
        <div class="kv"><dt>Масса / объём</dt><dd>${esc(lead.weight)}</dd></div>
        <div class="kv"><dt>Погрузка</dt><dd>${esc(lead.date)}</dd></div>
      </dl>

      ${contactBlock}

      <div class="drawer__box">
        <strong>Исходное сообщение из чата (только для админа)</strong>
        <p class="muted">${esc(lead.raw)}</p>
      </div>
    `;

    const unlockBtn = $('#drawerUnlock');
    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        setSubscribed(true);
        openDrawer(leadId);
        showToast('Подписка подтверждена — прямой контакт открыт');
      });
    }

    const scrim = $('#scrim');
    const drawer = $('#drawer');
    scrim.hidden = false;
    requestAnimationFrame(() => {
      scrim.classList.add('is-open');
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    });
  }

  function closeDrawer() {
    const scrim = $('#scrim');
    const drawer = $('#drawer');
    scrim.classList.remove('is-open');
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      scrim.hidden = true;
    }, 220);
  }

  // Rendering: Admin Panel
  function renderAdmin() {
    const active = state.chats.filter((c) => c.enabled).length;
    $('#chatsCount').textContent = `активно ${active} из ${state.chats.length}`;

    $('#chats').innerHTML = state.chats
      .map(
        (c) => `<li class="chat-row${c.enabled ? '' : ' is-off'}">
          <div class="chat-row__info">
            <div class="chat-row__title">${esc(c.title)}</div>
            <div class="chat-row__sub">
              <code>${esc(c.handle)}</code>
              <span class="badge badge--fo">${esc(c.fo)}</span>
              <span>${c.members} уч.</span>
            </div>
          </div>
          <div class="chat-row__stats">
            <b>${c.leadsPerDay} заявок/д</b>
            <span class="muted">из ${c.msgPerDay} сообщ.</span>
          </div>
          <label class="switch" aria-label="Включить чат ${esc(c.handle)}">
            <input type="checkbox" data-chat-id="${esc(c.id)}" ${c.enabled ? 'checked' : ''}>
            <span class="switch__track" aria-hidden="true"></span>
          </label>
        </li>`
      )
      .join('');

    renderFloodCard();
    renderLog();
  }

  function renderFloodCard() {
    const card = $('#fwCard');
    const st = $('#fwState');
    const fill = $('#fwFill');
    const rpm = $('#fwRpm');
    const timer = $('#fwTimer');
    const sessions = $('#fwSessions');

    const isFlood = state.floodSec > 0;
    card.classList.toggle('is-flood', isFlood);
    st.className = isFlood ? 'state state--warn' : 'state state--ok';
    st.textContent = isFlood ? `Cooldown ${state.floodSec} с` : 'Норма';
    fill.style.width = isFlood ? '94%' : '56%';
    rpm.textContent = isFlood ? '29' : '17';
    timer.textContent = isFlood ? `сессия #1 на паузе ${state.floodSec} с` : 'пауз нет';

    sessions.innerHTML = `
      <li><code>session_01.session</code><span class="${isFlood ? 'badge badge--dup' : 'badge badge--lead'}">${isFlood ? `FloodWait ${state.floodSec}с` : 'Активна · 6 чатов'}</span></li>
      <li><code>session_02.session</code><span class="badge badge--lead">${isFlood ? 'Перехват · 10 чатов' : 'Активна · 4 чата'}</span></li>
      <li><code>session_03.session</code><span class="badge badge--fo">Резерв готов</span></li>
    `;
  }

  function renderLog() {
    $('#log').innerHTML = state.logs
      .map((item) => `<li><time>${esc(item.time)}</time><span>${esc(item.text)}</span></li>`)
      .join('');
  }

  // Rendering: Architecture Tab
  function renderArchCode() {
    const tabs = $('#codeTabs');
    tabs.innerHTML = CODE_SNIPPETS.map(
      (s) => `<button type="button" role="tab" aria-selected="${s.id === state.activeCode}" class="${s.id === state.activeCode ? 'is-on' : ''}" data-code="${s.id}">${esc(s.label)}</button>`
    ).join('');
    const cur = CODE_SNIPPETS.find((s) => s.id === state.activeCode) || CODE_SNIPPETS[0];
    $('#codeView').textContent = cur.code;
  }

  // Tab Navigation
  const CRUMB_LABELS = {
    flow: 'Поток парсера и LLM-очистка',
    districts: 'Сводки по 8 округам РФ',
    admin: 'Админ-панель бота',
    arch: 'Архитектура Python'
  };

  function setTab(tab) {
    state.tab = tab;
    $('#crumb').textContent = CRUMB_LABELS[tab] || '';
    $$('.rail__btn').forEach((btn) => {
      const on = btn.dataset.tab === tab;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', String(on));
    });
    $$('.panel').forEach((p) => {
      const on = p.id === `tab-${tab}`;
      p.hidden = !on;
      p.classList.toggle('is-active', on);
    });
  }

  // Event Wiring
  function bindEvents() {
    $$('.rail__btn').forEach((btn) => {
      btn.addEventListener('click', () => setTab(btn.dataset.tab));
    });

    $('#search').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderFeed();
      renderDistricts();
    });

    $('#btnSimulate').addEventListener('click', simulateIncoming);

    $('#btnClear').addEventListener('click', () => {
      state.feed = [];
      state.selectedFeedId = null;
      renderFeed();
      showToast('Лента очищена');
    });

    $('#feedFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-f]');
      if (!btn) return;
      state.feedFilter = btn.dataset.f;
      $$('#feedFilter button').forEach((b) => b.classList.toggle('is-on', b === btn));
      renderFeed();
    });

    $('#feed').addEventListener('click', (e) => {
      const row = e.target.closest('.feed-item[data-uid]');
      if (!row) return;
      state.selectedFeedId = row.dataset.uid;
      renderFeed();
    });

    $('#btnCopy').addEventListener('click', async () => {
      const item = state.feed.find((i) => i.uid === state.selectedFeedId);
      if (!item) return;
      const text = JSON.stringify(item.json, null, 2);
      try {
        await navigator.clipboard.writeText(text);
        showToast('JSON скопирован в буфер');
      } catch {
        showToast('Не удалось скопировать в буфер');
      }
    });

    $('#districtFilter').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-fo]');
      if (!btn) return;
      state.selectedDistrict = btn.dataset.fo;
      renderDistricts();
    });

    $('#cartogram').addEventListener('click', (e) => {
      const tile = e.target.closest('button[data-fo]');
      if (!tile) return;
      state.selectedDistrict = state.selectedDistrict === tile.dataset.fo ? 'ALL' : tile.dataset.fo;
      renderDistricts();
    });

    $('#routes').addEventListener('click', (e) => {
      const row = e.target.closest('.route-row[data-lead-id]');
      if (!row) return;
      openDrawer(row.dataset.leadId);
    });

    $('#btnContacts').addEventListener('click', handleGetContacts);

    $$('.seg--sub button').forEach((btn) => {
      btn.addEventListener('click', () => {
        setSubscribed(btn.dataset.sub === '1');
        handleGetContacts();
      });
    });

    $('#drawerClose').addEventListener('click', closeDrawer);
    $('#scrim').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && $('#drawer').classList.contains('is-open')) {
        closeDrawer();
      }
    });

    $('#chats').addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-chat-id]');
      if (!cb) return;
      const chat = state.chats.find((c) => c.id === cb.dataset.chatId);
      if (!chat) return;
      chat.enabled = cb.checked;
      renderAdmin();
      renderKpis();
      addLog(`Админ: чат ${chat.handle} ${chat.enabled ? 'включён в парсинг' : 'снят с парсинга'}`);
      showToast(`${chat.handle}: ${chat.enabled ? 'парсинг включён' : 'парсинг отключён'}`);
    });

    $('#btnFlood').addEventListener('click', () => {
      state.floodSec = 45;
      renderFloodCard();
      renderKpis();
      addLog('Telethon FloodWaitError (45 с) на session_01 -> нагрузка передана на session_02');
      showToast('FloodWait 45 с перехвачен: активна резервная сессия #2');
    });

    $('#swPost').addEventListener('change', (e) => {
      state.autoPost = e.target.checked;
      $('#swPostLabel').textContent = state.autoPost ? 'Включён' : 'На паузе';
      renderKpis();
      addLog(`Админ: автопостинг в канал ${state.autoPost ? 'возобновлён' : 'поставлен на паузу'}`);
      showToast(state.autoPost ? 'Автопостинг возобновлён' : 'Автопостинг на паузе');
    });

    $('#intervalSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-int]');
      if (!btn) return;
      state.postInterval = Number(btn.dataset.int);
      state.countdownSec = state.postInterval * 60;
      $$('#intervalSeg button').forEach((b) => b.classList.toggle('is-on', b === btn));
      renderKpis();
      addLog(`Админ: интервал сводок изменён на ${state.postInterval} мин`);
    });

    $('#llmSeg').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-llm]');
      if (!btn) return;
      state.llmModel = btn.dataset.llm;
      $$('#llmSeg button').forEach((b) => b.classList.toggle('is-on', b === btn));
      renderKpis();
      const current = state.feed.find((i) => i.uid === state.selectedFeedId);
      renderJsonInspector(current || null);
      addLog(`Админ: LLM-фильтр переключён на ${state.llmModel}`);
    });

    $('#btnPostNow').addEventListener('click', () => {
      state.countdownSec = state.postInterval * 60;
      renderKpis();
      addLog('Опубликованы внеочередные сводки по 8 федеральным округам');
      showToast('Сводки по 8 округам опубликованы в канал');
    });

    $('#codeTabs').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-code]');
      if (!btn) return;
      state.activeCode = btn.dataset.code;
      renderArchCode();
    });
  }

  // Live 1-second tick for countdown & FloodWait cooldown
  function startTimers() {
    setInterval(() => {
      let dirty = false;
      if (state.autoPost) {
        state.countdownSec = state.countdownSec > 1 ? state.countdownSec - 1 : state.postInterval * 60;
        dirty = true;
      }
      if (state.floodSec > 0) {
        state.floodSec -= 1;
        renderFloodCard();
        dirty = true;
        if (state.floodSec === 0) {
          addLog('Telethon: session_01 вышла из cooldown и вернулась в пул');
        }
      }
      if (dirty) renderKpis();
    }, 1000);
  }

  // Boot
  seedInitialFeed();
  renderKpis();
  renderFeed();
  renderDistricts();
  renderAdmin();
  renderArchCode();
  bindEvents();
  startTimers();
})();
