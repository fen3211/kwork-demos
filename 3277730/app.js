(() => {
  "use strict";

  const CURRENCIES = {
    RUB: { code: "RUB", symbol: "₽", rateFromRub: 1, decimals: 0, label: "1 RUB = 1 ₽" },
    EUR: { code: "EUR", symbol: "€", rateFromRub: 1 / 102, decimals: 0, label: "1 EUR ≈ 102 ₽" },
    USD: { code: "USD", symbol: "$", rateFromRub: 1 / 94, decimals: 0, label: "1 USD ≈ 94 ₽" },
    TRY: { code: "TRY", symbol: "₺", rateFromRub: 1 / 2.85, decimals: 0, label: "1 TRY ≈ 2.85 ₽" },
    JPY: { code: "JPY", symbol: "¥", rateFromRub: 1 / 0.62, decimals: 0, label: "1 JPY ≈ 0.62 ₽" }
  };

  const CATEGORY_META = {
    flight: { label: "Перелёт", iconClass: "cat-flight", group: "transport" },
    transit: { label: "Транспорт", iconClass: "cat-transit", group: "transport" },
    stay: { label: "Жильё", iconClass: "cat-stay", group: "stay" },
    food: { label: "Еда и кафе", iconClass: "cat-food", group: "food" },
    sight: { label: "Локация", iconClass: "cat-sight", group: "sight" }
  };

  const ICONS = {
    flight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/></svg>',
    stay: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9h.01"/><path d="M9 13h.01"/><path d="M9 17h.01"/></svg>',
    food: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>',
    sight: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    transit: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="14" rx="3"/><path d="M4 11h16"/><path d="M8 21l2-4"/><path d="M16 21l-2-4"/><circle cx="8.5" cy="14" r="1"/><circle cx="15.5" cy="14" r="1"/></svg>',
    clock: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    close: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    planeMini: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20"/><path d="m14 6 6 6-6 6"/></svg>'
  };

  function createInitialTrips() {
    return {
      istanbul: {
        id: "istanbul",
        city: "Стамбул",
        country: "Турция",
        tagline: "Гастрономия и история",
        image: "./img/dest1.jpg",
        saved: true,
        localCurrency: "TRY",
        quickSuggestions: [
          { title: "Паром в Кадыкёй на закате", time: "17:30", category: "transit", costRub: 320, note: "Линия Эминёню — Кадыкёй, вид на Босфор с верхней палубы" },
          { title: "Цистерна Базилика", time: "14:00", category: "sight", costRub: 2600, note: "Подземное водохранилище VI века, лучше идти после обеда" },
          { title: "Кофе по-турецки в Каракёе", time: "15:45", category: "food", costRub: 950, note: "Спешелти и свежая пахлава рядом с набережной" }
        ],
        budgetDinnerSwap: {
          title: "Локанта Balkan в Каракёе",
          note: "Домашняя турецкая кухня на выбор: чечевичный суп, кебаб и айран без туристической наценки",
          costRub: 1450
        },
        viewpointSpot: {
          title: "Смотровая башни Галата",
          time: "18:15",
          category: "sight",
          costRub: 2900,
          note: "Панорама 360° на Золотой Рог и пролив Босфор за час до заката"
        },
        altViewpointSpot: {
          title: "Терраса мечети Сулеймание",
          time: "18:45",
          category: "sight",
          costRub: 0,
          note: "Бесплатная видовая площадка на Золотой Рог и Галатский мост"
        },
        transportGuide: {
          cardName: "Проездной Istanbulkart + трансфер",
          cardCostRub: 1850,
          dailyTransitRub: 480,
          airportTransferRub: 1900,
          summary: "Для Стамбула выгоднее взять карту Istanbulkart (метро, трамвай T1, паромы) и шаттл Havaist из аэропорта IST."
        },
        days: [
          {
            wd: "Пн",
            dateNum: "12",
            dateFull: "Пн, 12 мая",
            title: "Исторический полуостров",
            temp: "22°",
            distanceKm: 8.6,
            durationH: 7.5,
            items: [
              {
                id: "ist-1-1",
                time: "08:20",
                title: "Turkish Airlines · Прилёт",
                category: "flight",
                costRub: 28400,
                note: "Прямой рейс в новый аэропорт IST, багаж 20 кг включён",
                flight: { from: "SVO", to: "IST", terminal: "Терминал C", seat: "Место 12A", code: "TK 414" }
              },
              {
                id: "ist-1-2",
                time: "12:15",
                title: "Заселение в бутик-отель Галата",
                category: "stay",
                costRub: 14200,
                note: "4 ночи с завтраком в пешей доступности от набережной (стоимость за 1-е сутки + депозит)"
              },
              {
                id: "ist-1-3",
                time: "14:30",
                title: "Айя-София и площадь Султанахмет",
                category: "sight",
                costRub: 2550,
                note: "Маршрут по главному историческому кварталу и парку Гюльхане"
              },
              {
                id: "ist-1-4",
                time: "19:30",
                title: "Ужин на крыше Mikla Rooftop",
                category: "food",
                costRub: 6800,
                note: "Авторская анатолийская кухня с панорамным видом на город"
              }
            ]
          },
          {
            wd: "Вт",
            dateNum: "13",
            dateFull: "Вт, 13 мая",
            title: "Босфор, Галата и Бейоглу",
            temp: "23°",
            distanceKm: 10.2,
            durationH: 8.0,
            items: [
              {
                id: "ist-2-1",
                time: "09:30",
                title: "Турецкий завтрак в Джихангире",
                category: "food",
                costRub: 1900,
                note: "Сыры, оливки, менемен и свежий симит на двоих"
              },
              {
                id: "ist-2-2",
                time: "11:45",
                title: "Дворец Долмабахче",
                category: "sight",
                costRub: 3100,
                note: "Парадные залы и сад прямо на берегу Босфора"
              },
              {
                id: "ist-2-3",
                time: "15:15",
                title: "Прогулка по Истикляль и Чукурджуме",
                category: "sight",
                costRub: 1200,
                note: "Антикварные лавки, пассажи и исторический красный трамвай"
              },
              {
                id: "ist-2-4",
                time: "20:00",
                title: "Ужин с мезе в рыбном ресторане Каракёй",
                category: "food",
                costRub: 5400,
                note: "Свежий сибас на гриле и холодные закуски у воды"
              }
            ]
          },
          {
            wd: "Ср",
            dateNum: "14",
            dateFull: "Ср, 14 мая",
            title: "Азиатская сторона: Кадыкёй и Мода",
            temp: "24°",
            distanceKm: 9.8,
            durationH: 7.0,
            items: [
              {
                id: "ist-3-1",
                time: "10:00",
                title: "Паром Эминёню — Кадыкёй",
                category: "transit",
                costRub: 260,
                note: "20 минут по Босфору с чаем на открытой палубе"
              },
              {
                id: "ist-3-2",
                time: "12:00",
                title: "Гастрорынок Кадыкёй и Çiya Sofrası",
                category: "food",
                costRub: 2400,
                note: "Региональные блюда Анатолии и лавки со специями"
              },
              {
                id: "ist-3-3",
                time: "16:00",
                title: "Набережная Мода и винтажные кофейни",
                category: "sight",
                costRub: 1300,
                note: "Спокойная прогулка вдоль Мраморного моря до заката"
              }
            ]
          },
          {
            wd: "Чт",
            dateNum: "15",
            dateFull: "Чт, 15 мая",
            title: "Балат, базары и вылет",
            temp: "21°",
            distanceKm: 7.4,
            durationH: 6.5,
            items: [
              {
                id: "ist-4-1",
                time: "09:45",
                title: "Разноцветные улицы Балата и Фенера",
                category: "sight",
                costRub: 900,
                note: "Утренние фото без толп и кофе в квартале мастеров"
              },
              {
                id: "ist-4-2",
                time: "13:00",
                title: "Египетский базар и покупка сувениров",
                category: "food",
                costRub: 3200,
                note: "Чай, лукум, фисташки и специи в вакуумной упаковке"
              },
              {
                id: "ist-4-3",
                time: "17:00",
                title: "Трансфер в аэропорт IST",
                category: "transit",
                costRub: 1850,
                note: "Выезд за 3.5 часа до вечернего обратного рейса"
              }
            ]
          }
        ]
      },

      tokyo: {
        id: "tokyo",
        city: "Токио",
        country: "Япония",
        tagline: "Неон, храмы и гастрономия",
        image: "./img/dest2.jpg",
        saved: true,
        localCurrency: "JPY",
        quickSuggestions: [
          { title: "Музей цифрового искусства teamLab", time: "15:00", category: "sight", costRub: 2950, note: "Бронировать слот заранее, заложить 2 часа" },
          { title: "Идзакая в переулке Omoide Yokocho", time: "19:30", category: "food", costRub: 2300, note: "Якитори на углях и атмосфера старого Синдзюку" },
          { title: "Экспресс до Камакуры", time: "09:00", category: "transit", costRub: 1350, note: "Однодневный выезд к океану и Большому Будде" }
        ],
        budgetDinnerSwap: {
          title: "Раменная Ichiran в Сибуе",
          note: "Классический тонкоцу-рамен в индивидуальных кабинках — быстро, вкусно и без чаевых",
          costRub: 1150
        },
        viewpointSpot: {
          title: "Смотровая Shibuya Sky 360°",
          time: "17:45",
          category: "sight",
          costRub: 1950,
          note: "Открытая крыша на высоте 229 м с видом на перекрёсток Сибуя и Фудзи на закате"
        },
        altViewpointSpot: {
          title: "Обсерватория Мэрии Токио (Синдзюку)",
          time: "18:30",
          category: "sight",
          costRub: 0,
          note: "Бесплатная смотровая на 45-м этаже с панорамой небоскрёбов"
        },
        transportGuide: {
          cardName: "Карта Welcome Suica + 72h Metro Pass",
          cardCostRub: 2600,
          dailyTransitRub: 680,
          airportTransferRub: 2450,
          summary: "Для Токио оптимально оформить Welcome Suica (Apple Wallet или касса) + проездной Tokyo Subway 72h."
        },
        days: [
          {
            wd: "Пн",
            dateNum: "19",
            dateFull: "Пн, 19 мая",
            title: "Прилёт, Синдзюку и вечерние огни",
            temp: "20°",
            distanceKm: 7.8,
            durationH: 7.0,
            items: [
              {
                id: "tok-1-1",
                time: "09:10",
                title: "ANA · Прилёт в Ханеда",
                category: "flight",
                costRub: 54000,
                note: "Удобный прилёт в HND — 30 минут до центра на монорельсе",
                flight: { from: "DXB", to: "HND", terminal: "Терминал 3", seat: "Место 18C", code: "NH 812" }
              },
              {
                id: "tok-1-2",
                time: "13:00",
                title: "Заселение в отель в районе Сибуя",
                category: "stay",
                costRub: 21500,
                note: "Минималистичный номер у станции JR Yamanote"
              },
              {
                id: "tok-1-3",
                time: "16:30",
                title: "Парк Ёёги и храм Мэйдзи Дзингу",
                category: "sight",
                costRub: 0,
                note: "Тихий кедровый лес в самом центре мегаполиса"
              },
              {
                id: "tok-1-4",
                time: "20:00",
                title: "Ужин кайсэки в Синдзюку",
                category: "food",
                costRub: 7900,
                note: "Сезонный сет из 7 перемен с саке и видом на ночной район"
              }
            ]
          },
          {
            wd: "Вт",
            dateNum: "20",
            dateFull: "Вт, 20 мая",
            title: "Асакуса, Гиндза и Сибуя",
            temp: "21°",
            distanceKm: 11.4,
            durationH: 8.5,
            items: [
              {
                id: "tok-2-1",
                time: "08:30",
                title: "Храм Сэнсо-дзи и улица Накамисэ",
                category: "sight",
                costRub: 800,
                note: "Ранний визит до туристических автобусов и дегустация моти"
              },
              {
                id: "tok-2-2",
                time: "12:30",
                title: "Рынок Цукидзи: суши и матча",
                category: "food",
                costRub: 2800,
                note: "Свежий тунец, гребешки на гриле и японский омлет тамагояки"
              },
              {
                id: "tok-2-3",
                time: "15:30",
                title: "Архитектура Гиндзы и книжный Tsutaya",
                category: "sight",
                costRub: 1400,
                note: "Дизайн-пространства, галереи и кофейня на верхнем этаже"
              },
              {
                id: "tok-2-4",
                time: "20:15",
                title: "Ужин вагю якинику в Сибуе",
                category: "food",
                costRub: 6400,
                note: "Мраморная говядина на настольном гриле"
              }
            ]
          },
          {
            wd: "Ср",
            dateNum: "21",
            dateFull: "Ср, 21 мая",
            title: "Харадзюку, Симокитадзава и неон",
            temp: "19°",
            distanceKm: 9.2,
            durationH: 7.5,
            items: [
              {
                id: "tok-3-1",
                time: "10:30",
                title: "Квартал Омотэсандо и Cat Street",
                category: "sight",
                costRub: 1500,
                note: "Японский уличный дизайн и кофейни третьей волны"
              },
              {
                id: "tok-3-2",
                time: "14:00",
                title: "Обед карри и винил в Симокитадзаве",
                category: "food",
                costRub: 1800,
                note: "Богемный район с винтажными магазинами и маленькими кафе"
              },
              {
                id: "tok-3-3",
                time: "19:00",
                title: "Перекрёсток Сибуя и переулок Nonbei",
                category: "sight",
                costRub: 1600,
                note: "Вечерняя съёмка и прогулка по камерным барам"
              }
            ]
          },
          {
            wd: "Чт",
            dateNum: "22",
            dateFull: "Чт, 22 мая",
            title: "Акихабара, Янака и парк Уэно",
            temp: "22°",
            distanceKm: 8.9,
            durationH: 7.0,
            items: [
              {
                id: "tok-4-1",
                time: "10:00",
                title: "Старый Токио: квартал Янака Гинза",
                category: "sight",
                costRub: 900,
                note: "Деревянные домики, ремесленные лавки и неспешный ритм"
              },
              {
                id: "tok-4-2",
                time: "13:30",
                title: "Токийский национальный музей в Уэно",
                category: "sight",
                costRub: 1100,
                note: "Самурайские доспехи, гравюры укиё-э и сад музея"
              },
              {
                id: "tok-4-3",
                time: "18:00",
                title: "Ужин с темпурой в Акихабаре",
                category: "food",
                costRub: 2900,
                note: "Свежие морепродукты в хрустящем кляре у стойки повара"
              }
            ]
          },
          {
            wd: "Пт",
            dateNum: "23",
            dateFull: "Пт, 23 мая",
            title: "Одайба, сувениры и вылет",
            temp: "21°",
            distanceKm: 6.5,
            durationH: 6.0,
            items: [
              {
                id: "tok-5-1",
                time: "10:00",
                title: "Беспилотный поезд Юрикамомэ на Одайбу",
                category: "transit",
                costRub: 650,
                note: "Панорамная поездка по Радужному мосту через Токийский залив"
              },
              {
                id: "tok-5-2",
                time: "13:30",
                title: "Сувениры в универмаге Loft и на станции Токио",
                category: "food",
                costRub: 3500,
                note: "Японский чай, сладости и канцелярия"
              },
              {
                id: "tok-5-3",
                time: "17:30",
                title: "Монорельс в аэропорт Ханеда",
                category: "transit",
                costRub: 700,
                note: "Быстрая дорога без пробок прямо к терминалу вылета"
              }
            ]
          }
        ]
      },

      lisbon: {
        id: "lisbon",
        city: "Лиссабон",
        country: "Португалия",
        tagline: "Океан, трамваи и архитектура",
        image: "./img/dest3.jpg",
        saved: true,
        localCurrency: "EUR",
        quickSuggestions: [
          { title: "Трамвай 28E через Алфаму", time: "10:15", category: "transit", costRub: 340, note: "Классический маршрут по узким холмам, садиться на Martim Moniz" },
          { title: "Паштейш-де-Белен с корицей", time: "15:00", category: "food", costRub: 1100, note: "Тёплые пирожные из исторической пекарни 1837 года" },
          { title: "Электричка в Синтру", time: "09:15", category: "transit", costRub: 950, note: "40 минут от вокзала Россиу до дворцов среди эвкалиптов" }
        ],
        budgetDinnerSwap: {
          title: "Таска O Trevo в Байше",
          note: "Традиционная бифана, суп калду верде и бокал винью верде в культовой местной закусочной",
          costRub: 1550
        },
        viewpointSpot: {
          title: "Мирадоуру-де-Санта-Лузия",
          time: "18:30",
          category: "sight",
          costRub: 0,
          note: "Терраса с плиткой азулежу, видом на красные крыши Алфамы и реку Тежу на закате"
        },
        altViewpointSpot: {
          title: "Смотровая Сеньора-ду-Монти",
          time: "19:00",
          category: "sight",
          costRub: 0,
          note: "Самая высокая панорамная точка старого Лиссабона с видом на мост 25 апреля"
        },
        transportGuide: {
          cardName: "Карта Navegante 24h (метро + трамваи + фуникулёры)",
          cardCostRub: 750,
          dailyTransitRub: 720,
          airportTransferRub: 1450,
          summary: "Карта Navegante окупается за 3 поездки: покрывает метро, жёлтые трамваи, подъёмник Санта-Жушта и паром в Алмаду."
        },
        days: [
          {
            wd: "Чт",
            dateNum: "22",
            dateFull: "Чт, 22 мая",
            title: "Байша, Шиаду и закат над Тежу",
            temp: "23°",
            distanceKm: 8.2,
            durationH: 7.0,
            items: [
              {
                id: "lis-1-1",
                time: "09:40",
                title: "TAP Air Portugal · Прилёт",
                category: "flight",
                costRub: 34500,
                note: "Аэропорт Портела всего в 20 минутах метро от центра города",
                flight: { from: "IST", to: "LIS", terminal: "Терминал 1", seat: "Место 09F", code: "TP 104" }
              },
              {
                id: "lis-1-2",
                time: "13:00",
                title: "Заселение в апартаменты в Шиаду",
                category: "stay",
                costRub: 16400,
                note: "Светлая студия с балконом и плиткой азулежу"
              },
              {
                id: "lis-1-3",
                time: "15:30",
                title: "Площадь Коммерции и набережная Тежу",
                category: "sight",
                costRub: 0,
                note: "Арка Руа-Аугушта и прогулка вдоль реки к Кайш-ду-Содре"
              },
              {
                id: "lis-1-4",
                time: "20:00",
                title: "Ужин с морепродуктами в Cervejaria Ramiro",
                category: "food",
                costRub: 7200,
                note: "Тигровые креветки на чесночном масле и свежие моллюски"
              }
            ]
          },
          {
            wd: "Пт",
            dateNum: "23",
            dateFull: "Пт, 23 мая",
            title: "Алфама, замок и фаду",
            temp: "24°",
            distanceKm: 9.5,
            durationH: 8.0,
            items: [
              {
                id: "lis-2-1",
                time: "09:30",
                title: "Кофе и паштел-де-ната в Manteigaria",
                category: "food",
                costRub: 850,
                note: "Утренний эспрессо у стойки и свежая выпечка"
              },
              {
                id: "lis-2-2",
                time: "11:00",
                title: "Замок Святого Георгия и лабиринт Алфамы",
                category: "sight",
                costRub: 1650,
                note: "Крепостные стены, павлины в саду и спуск по старым лестницам"
              },
              {
                id: "lis-2-3",
                time: "14:30",
                title: "Обед в Time Out Market",
                category: "food",
                costRub: 2900,
                note: "Корнеры португальских шефов: осьминог, бакаляу и сыры"
              },
              {
                id: "lis-2-4",
                time: "20:30",
                title: "Ужин с живым фаду в Алфаме",
                category: "food",
                costRub: 5600,
                note: "Камерный вечерний сет в историческом зале"
              }
            ]
          },
          {
            wd: "Сб",
            dateNum: "24",
            dateFull: "Сб, 24 мая",
            title: "Белен, LX Factory и океан",
            temp: "25°",
            distanceKm: 10.6,
            durationH: 8.5,
            items: [
              {
                id: "lis-3-1",
                time: "10:00",
                title: "Монастырь Жеронимуш и башня Белен",
                category: "sight",
                costRub: 1850,
                note: "Архитектура мануэлино и прогулка у устья Тежу"
              },
              {
                id: "lis-3-2",
                time: "14:00",
                title: "Креативный кластер LX Factory",
                category: "sight",
                costRub: 1900,
                note: "Книжный Ler Devagar, локальные бренды и обед под мостом 25 апреля"
              },
              {
                id: "lis-3-3",
                time: "17:30",
                title: "Электричка на закат в Кашкайш",
                category: "transit",
                costRub: 650,
                note: "Атлантический океан и утёсы Бока-ду-Инферну"
              }
            ]
          },
          {
            wd: "Вс",
            dateNum: "25",
            dateFull: "Вс, 25 мая",
            title: "Принсипи-Реал, сувениры и вылет",
            temp: "22°",
            distanceKm: 6.4,
            durationH: 6.0,
            items: [
              {
                id: "lis-4-1",
                time: "10:00",
                title: "Ботанический сад и концепт-сторы Принсипи-Реал",
                category: "sight",
                costRub: 1200,
                note: "Керамика, пробка и кофе в тени старого кедра"
              },
              {
                id: "lis-4-2",
                time: "13:30",
                title: "Паром в Касильяш на обед с видом на Лиссабон",
                category: "food",
                costRub: 2600,
                note: "Ресторан на причале и обратная переправа на закате"
              },
              {
                id: "lis-4-3",
                time: "17:30",
                title: "Поездка в аэропорт LIS",
                category: "transit",
                costRub: 1100,
                note: "Красная ветка метро или такси за 20 минут"
              }
            ]
          }
        ]
      }
    };
  }

  const QUIZ_STEPS = [
    {
      key: "destination",
      question: "Какое направление и настроение ближе?",
      singleCol: true,
      options: [
        { value: "istanbul", title: "Стамбул · Гастрономия и история", sub: "Босфор, базары, крыши и уютные кофейни" },
        { value: "tokyo", title: "Токио · Мегаполис и традиции", sub: "Неон, храмы, раменные и смотровые площадки" },
        { value: "lisbon", title: "Лиссабон · Океан и архитектура", sub: "Трамваи, азулежу, морепродукты и закаты" }
      ]
    },
    {
      key: "company",
      question: "Кто едет в поездку?",
      singleCol: false,
      options: [
        { value: "solo", title: "Соло", sub: "Гибкий ритм и больше прогулок" },
        { value: "couple", title: "Вдвоём", sub: "Видовые ужины и баланс отдыха" },
        { value: "family", title: "Семья", sub: "Спокойный темп и удобная логистика" },
        { value: "friends", title: "Друзья", sub: "Насыщенные дни и вечерние локации" }
      ]
    },
    {
      key: "daysCount",
      question: "На сколько дней планируем маршрут?",
      singleCol: false,
      options: [
        { value: 3, title: "3 дня", sub: "Уикенд с главными хитами" },
        { value: 4, title: "4 дня", sub: "Оптимальный городской ритм" },
        { value: 5, title: "5 дней", sub: "Глубокое знакомство и выезды" }
      ]
    },
    {
      key: "budgetTier",
      question: "Какой уровень бюджета закладываем?",
      singleCol: true,
      options: [
        { value: "economy", title: "Эконом · Локальные бистро и транспорт", sub: "Оптимизация расходов на 25% без потери впечатлений" },
        { value: "comfort", title: "Комфорт · Бутик-отели и лучшие кафе", sub: "Сбалансированный план с видовыми точками" },
        { value: "premium", title: "Премиум · Авторская кухня и трансферы", sub: "Максимум комфорта и приватных маршрутов" }
      ]
    }
  ];

  const state = {
    trips: createInitialTrips(),
    activeTripId: "istanbul",
    activeDayIdx: 0,
    activeView: "itinerary",
    currency: "RUB",
    calcPreset: "trip",
    calcAmountRub: 0,
    highlightedItemId: null,
    quizStep: 0,
    quizAnswers: {
      destination: "istanbul",
      company: "couple",
      daysCount: 4,
      budgetTier: "comfort"
    },
    messages: [],
    mobilePane: "planner"
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActiveTrip() {
    return state.trips[state.activeTripId];
  }

  function getActiveDay() {
    const trip = getActiveTrip();
    if (state.activeDayIdx >= trip.days.length) {
      state.activeDayIdx = 0;
    }
    return trip.days[state.activeDayIdx];
  }

  function convertFromRub(amountRub, currencyCode = state.currency) {
    const meta = CURRENCIES[currencyCode] || CURRENCIES.RUB;
    return amountRub * meta.rateFromRub;
  }

  function convertToRub(amount, currencyCode = state.currency) {
    const meta = CURRENCIES[currencyCode] || CURRENCIES.RUB;
    return amount / meta.rateFromRub;
  }

  function formatMoney(amountRub, currencyCode = state.currency) {
    const meta = CURRENCIES[currencyCode] || CURRENCIES.RUB;
    const raw = convertFromRub(amountRub, currencyCode);
    const rounded = Math.round(raw);
    const formatted = rounded.toLocaleString("ru-RU");
    if (currencyCode === "EUR" || currencyCode === "USD" || currencyCode === "JPY") {
      return `${meta.symbol}${formatted}`;
    }
    return `${formatted} ${meta.symbol}`;
  }

  function getDayTotalRub(day) {
    return day.items.reduce((sum, item) => sum + (Number(item.costRub) || 0), 0);
  }

  function getTripTotalRub(trip) {
    return trip.days.reduce((sum, day) => sum + getDayTotalRub(day), 0);
  }

  function nowTimeLabel() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }

  let toastTimer = null;
  function showToast(text) {
    const el = $("toast");
    el.textContent = text;
    el.classList.add("is-visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  function flashItem(itemId) {
    state.highlightedItemId = itemId;
    renderItinerary();
    setTimeout(() => {
      if (state.highlightedItemId === itemId) {
        state.highlightedItemId = null;
        const el = document.querySelector(`[data-item-id="${itemId}"]`);
        if (el) el.classList.remove("is-highlighted");
      }
    }, 2400);
  }

  // RENDERING
  function renderAll() {
    renderHeaderAndContext();
    renderItinerary();
    renderQuiz();
    renderBudget();
    renderSaved();
  }

  function renderHeaderAndContext() {
    const trip = getActiveTrip();
    const day = getActiveDay();
    const totalRub = getTripTotalRub(trip);
    const totalStr = formatMoney(totalRub);

    $("planner-title").textContent = trip.city;
    $("planner-subtitle").textContent = `${trip.days.length} дн · ${trip.tagline}`;

    const saveBtn = $("btn-save-trip");
    saveBtn.classList.toggle("is-saved", Boolean(trip.saved));
    saveBtn.setAttribute("aria-label", trip.saved ? "Убрать из сохранённых" : "Сохранить поездку");
    saveBtn.title = trip.saved ? "Поездка сохранена" : "Сохранить поездку";

    const savedCount = Object.values(state.trips).filter((t) => t.saved).length;
    $("header-saved-count").textContent = String(savedCount);

    // Sync right phone live context
    $("chat-context-status").textContent = `Контекст: ${trip.city} · День ${state.activeDayIdx + 1} · ${totalStr}`;
    $("ctx-chip-trip").textContent = trip.city;
    $("ctx-chip-day").textContent = `День ${state.activeDayIdx + 1}`;
    $("ctx-chip-budget").textContent = totalStr;

    // Update destination strip active state
    document.querySelectorAll(".dest-card").forEach((btn) => {
      const id = btn.getAttribute("data-trip");
      const t = state.trips[id];
      btn.classList.toggle("is-active", id === state.activeTripId);
      const metaEl = btn.querySelector(".dest-card-meta");
      if (metaEl && t) {
        metaEl.textContent = `${t.days.length} дн`;
      }
    });

    // Update currency pills
    document.querySelectorAll(".curr-pill").forEach((pill) => {
      pill.classList.toggle("is-active", pill.getAttribute("data-currency") === state.currency);
    });
    $("input-act-curr-label").textContent = state.currency;
  }

  function renderItinerary() {
    const trip = getActiveTrip();
    const day = getActiveDay();
    const dayCostRub = getDayTotalRub(day);
    const tripCostRub = getTripTotalRub(trip);

    // Day pills
    const pillsEl = $("day-pills");
    pillsEl.innerHTML = trip.days
      .map((d, idx) => {
        const activeClass = idx === state.activeDayIdx ? "is-active" : "";
        return `
          <button type="button" class="day-pill ${activeClass}" data-day-idx="${idx}" role="tab" aria-selected="${idx === state.activeDayIdx}">
            <span class="day-pill-wd">${escapeHtml(d.wd)}</span>
            <span class="day-pill-num">${escapeHtml(d.dateNum)}</span>
            <span class="day-pill-count">Дн ${idx + 1}</span>
          </button>
        `;
      })
      .join("");

    // Summary card
    $("summary-title").textContent = `День ${state.activeDayIdx + 1}: ${day.title}`;
    $("summary-meta").textContent = `${day.dateFull} · ${day.items.length} ${pluralActivities(day.items.length)}`;
    $("summary-temp").textContent = day.temp;
    $("summary-distance").textContent = `${day.distanceKm.toFixed(1)} км`;
    $("summary-duration").textContent = `${day.durationH.toFixed(1)} ч`;
    $("summary-day-cost").textContent = formatMoney(dayCostRub);
    $("inline-trip-total").textContent = formatMoney(tripCostRub);

    // Timeline list
    const timelineEl = $("timeline-list");
    if (!day.items.length) {
      timelineEl.innerHTML = '<div class="empty-day">На этот день пока нет активностей. Добавьте точку ниже или попросите ИИ-помощника.</div>';
    } else {
      const sorted = [...day.items].sort((a, b) => a.time.localeCompare(b.time));
      timelineEl.innerHTML = sorted
        .map((item) => {
          const cat = CATEGORY_META[item.category] || CATEGORY_META.sight;
          const iconSvg = ICONS[item.category] || ICONS.sight;
          const highlightClass = item.id === state.highlightedItemId ? "is-highlighted" : "";
          const costLabel = item.costRub > 0 ? formatMoney(item.costRub) : "Бесплатно";
          const aiBadge = item.updatedByAi ? '<span class="act-tag act-tag-ai">Обновлено ИИ</span>' : `<span class="act-tag">${cat.label}</span>`;

          const flightDetails = item.flight
            ? `
              <div class="flight-box">
                <div>
                  <div class="flight-code">${escapeHtml(item.flight.from)}</div>
                  <div class="flight-sub">${escapeHtml(item.flight.terminal)}</div>
                </div>
                <div class="flight-mid">
                  <span class="flight-dash"></span>
                  ${ICONS.planeMini}
                  <span class="flight-dash"></span>
                </div>
                <div class="flight-col-right">
                  <div class="flight-code">${escapeHtml(item.flight.to)}</div>
                  <div class="flight-sub">${escapeHtml(item.flight.seat)} · ${escapeHtml(item.flight.code)}</div>
                </div>
              </div>
            `
            : "";

          return `
            <div class="timeline-row">
              <div class="timeline-rail">
                <span class="timeline-icon ${cat.iconClass}" aria-hidden="true">${iconSvg}</span>
                <span class="timeline-line" aria-hidden="true"></span>
              </div>
              <article class="activity-card ${highlightClass}" data-item-id="${escapeHtml(item.id)}">
                <div class="act-head">
                  <h4 class="act-title">${escapeHtml(item.title)}</h4>
                  <div class="act-right">
                    <span class="act-time">${ICONS.clock} ${escapeHtml(item.time)}</span>
                    <button type="button" class="btn-remove-act" data-remove-id="${escapeHtml(item.id)}" aria-label="Удалить активность ${escapeHtml(item.title)}" title="Удалить из дня">
                      ${ICONS.close}
                    </button>
                  </div>
                </div>
                ${flightDetails}
                <p class="act-note">${escapeHtml(item.note)}</p>
                <div class="act-foot">
                  ${aiBadge}
                  <span class="act-cost">${escapeHtml(costLabel)}</span>
                </div>
              </article>
            </div>
          `;
        })
        .join("");
    }

    // Quick add suggestions for active city
    const quickEl = $("quick-suggestions");
    quickEl.innerHTML = trip.quickSuggestions
      .map((s, idx) => `<button type="button" class="quick-add-chip" data-quick-idx="${idx}">+ ${escapeHtml(s.title)}</button>`)
      .join("");
  }

  function pluralActivities(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return "активность";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "активности";
    return "активностей";
  }

  // QUIZ RENDERING
  function renderQuiz() {
    const step = QUIZ_STEPS[state.quizStep];
    const total = QUIZ_STEPS.length;
    $("quiz-progress-text").textContent = `Шаг ${state.quizStep + 1} из ${total}`;
    $("quiz-progress-fill").style.width = `${((state.quizStep + 1) / total) * 100}%`;

    const selectedValue = state.quizAnswers[step.key];
    const gridClass = step.singleCol ? "quiz-options quiz-options-single" : "quiz-options";

    $("quiz-step-body").innerHTML = `
      <h4 class="quiz-question">${escapeHtml(step.question)}</h4>
      <div class="${gridClass}">
        ${step.options
          .map((opt) => {
            const isSel = String(opt.value) === String(selectedValue);
            return `
              <button type="button" class="quiz-option ${isSel ? "is-selected" : ""}" data-quiz-key="${step.key}" data-quiz-val="${opt.value}">
                <span class="quiz-option-title">${escapeHtml(opt.title)}</span>
                <span class="quiz-option-sub">${escapeHtml(opt.sub)}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;

    $("quiz-prev").disabled = state.quizStep === 0;
    $("quiz-next").textContent = state.quizStep === total - 1 ? "Собрать маршрут с ИИ" : "Далее";

    const destName = state.trips[state.quizAnswers.destination]?.city || "Стамбул";
    const companyLabels = { solo: "Соло", couple: "Вдвоём", family: "Семья", friends: "Друзья" };
    const tierLabels = { economy: "Эконом", comfort: "Комфорт", premium: "Премиум" };
    $("quiz-live-summary").textContent = `Выбор: ${destName} · ${companyLabels[state.quizAnswers.company]} · ${state.quizAnswers.daysCount} дн · ${tierLabels[state.quizAnswers.budgetTier]}`;
  }

  function applyQuizPlan() {
    const { destination, company, daysCount, budgetTier } = state.quizAnswers;
    const freshTrips = createInitialTrips();
    const baseTrip = freshTrips[destination];
    const targetDays = Number(daysCount);

    // Adjust day count (3, 4, or 5)
    while (baseTrip.days.length > targetDays) {
      baseTrip.days.pop();
    }
    while (baseTrip.days.length < targetDays) {
      const nextNum = baseTrip.days.length + 1;
      baseTrip.days.push({
        wd: "Вс",
        dateNum: String(12 + nextNum),
        dateFull: `День ${nextNum}`,
        title: "Свободный день и локальные открытия",
        temp: "22°",
        distanceKm: 7.2,
        durationH: 6.0,
        items: [
          {
            id: `${destination}-extra-${nextNum}-1`,
            time: "10:30",
            title: "Неспешный завтрак и прогулка по кварталу",
            category: "food",
            costRub: 1800,
            note: "Подобран ИИ под выбранный формат поездки",
            updatedByAi: true
          },
          {
            id: `${destination}-extra-${nextNum}-2`,
            time: "15:00",
            title: "Музей дизайна и покупка подарков",
            category: "sight",
            costRub: 2100,
            note: "Спокойное завершение маршрута без спешки",
            updatedByAi: true
          }
        ]
      });
    }

    // Adjust costs according to budget tier
    const tierMultiplier = budgetTier === "economy" ? 0.78 : budgetTier === "premium" ? 1.28 : 1.0;
    baseTrip.days.forEach((day) => {
      day.items.forEach((item) => {
        if (item.costRub > 0 && item.category !== "flight") {
          item.costRub = Math.round((item.costRub * tierMultiplier) / 50) * 50;
        }
      });
    });

    if (budgetTier === "economy") {
      // Swap first day expensive dinner automatically
      const dinner = baseTrip.days[0].items.find((i) => i.category === "food");
      if (dinner) {
        dinner.title = baseTrip.budgetDinnerSwap.title;
        dinner.note = baseTrip.budgetDinnerSwap.note;
        dinner.costRub = baseTrip.budgetDinnerSwap.costRub;
        dinner.updatedByAi = true;
      }
    }

    baseTrip.saved = true;
    state.trips[destination] = baseTrip;
    state.activeTripId = destination;
    state.activeDayIdx = 0;
    state.calcPreset = "trip";
    switchMiniView("itinerary");
    renderAll();

    const tierRu = { economy: "Эконом", comfort: "Комфорт", premium: "Премиум" }[budgetTier];
    const companyRu = { solo: "соло", couple: "для пары", family: "для семьи", friends: "для друзей" }[company];
    const totalStr = formatMoney(getTripTotalRub(baseTrip));

    addChatMessage("bot", {
      paragraphs: [
        `Собрал персональный маршрут по анкете: ${baseTrip.city} на ${targetDays} дн (${companyRu}, уровень «${tierRu}»).`,
        `Итоговая смета с учётом перелёта и активностей: ${totalStr}. Вы можете удалять точки вручную или писать правки прямо в этот чат.`
      ],
      deltaTag: `Анкета применена · ${baseTrip.city} · ${targetDays} дн`
    });
    showToast(`Маршрут «${baseTrip.city}» собран и сохранён`);
  }

  // BUDGET & LIVE CURRENCY CALCULATOR
  function renderBudget() {
    const trip = getActiveTrip();
    const day = getActiveDay();
    const tripTotalRub = getTripTotalRub(trip);
    const dayTotalRub = getDayTotalRub(day);
    const avgDayRub = Math.round(tripTotalRub / Math.max(trip.days.length, 1));

    $("budget-trip-name").textContent = `${trip.city} · ${trip.days.length} дн`;
    $("budget-total-display").textContent = formatMoney(tripTotalRub);
    $("budget-per-day").textContent = `В среднем ${formatMoney(avgDayRub)} в день`;

    // Sync calculator input when preset is active
    if (state.calcPreset === "trip") {
      state.calcAmountRub = tripTotalRub;
    } else if (state.calcPreset === "day") {
      state.calcAmountRub = dayTotalRub;
    }

    const baseSelect = $("calc-base-currency");
    const calcInput = $("calc-amount");
    const baseCode = baseSelect.value;

    if (state.calcPreset !== "custom") {
      const convertedInput = Math.round(convertFromRub(state.calcAmountRub, baseCode));
      calcInput.value = String(convertedInput);
    }

    document.querySelectorAll("[data-calc-preset]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-calc-preset") === state.calcPreset);
    });

    // FX Tiles
    const fxGrid = $("fx-grid");
    fxGrid.innerHTML = Object.values(CURRENCIES)
      .map((curr) => {
        const isActive = curr.code === state.currency;
        return `
          <button type="button" class="fx-tile ${isActive ? "is-active" : ""}" data-select-currency="${curr.code}" title="Показать весь маршрут в ${curr.code}">
            <span class="fx-tile-code">${curr.code}</span>
            <span class="fx-tile-val">${escapeHtml(formatMoney(state.calcAmountRub, curr.code))}</span>
            <span class="fx-tile-rate">${escapeHtml(curr.label)}</span>
          </button>
        `;
      })
      .join("");

    // Breakdown by category
    const buckets = {
      transport: { label: "Перелёт и транспорт", rub: 0 },
      stay: { label: "Проживание", rub: 0 },
      food: { label: "Еда и кафе", rub: 0 },
      sight: { label: "Музеи и локации", rub: 0 }
    };

    trip.days.forEach((d) => {
      d.items.forEach((item) => {
        const grp = (CATEGORY_META[item.category] || CATEGORY_META.sight).group;
        buckets[grp].rub += Number(item.costRub) || 0;
      });
    });

    const maxRub = Math.max(tripTotalRub, 1);
    $("breakdown-list").innerHTML = Object.values(buckets)
      .map((b) => {
        const pct = Math.round((b.rub / maxRub) * 100);
        return `
          <div class="breakdown-row">
            <div class="breakdown-meta">
              <span>${escapeHtml(b.label)}</span>
              <span>${escapeHtml(formatMoney(b.rub))} (${pct}%)</span>
            </div>
            <div class="breakdown-bar">
              <div class="breakdown-fill" style="width: ${Math.max(pct, b.rub > 0 ? 4 : 0)}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  // SAVED TRIPS VIEW
  function renderSaved() {
    const listEl = $("saved-list");
    const trips = Object.values(state.trips);
    listEl.innerHTML = trips
      .map((trip) => {
        const isCurrent = trip.id === state.activeTripId;
        const totalActivities = trip.days.reduce((s, d) => s + d.items.length, 0);
        const totalStr = formatMoney(getTripTotalRub(trip));
        return `
          <article class="saved-card ${isCurrent ? "is-current" : ""}">
            <img src="${escapeHtml(trip.image)}" alt="${escapeHtml(trip.city)}" width="160" height="120">
            <div class="saved-card-body">
              <div class="saved-card-top">
                <div>
                  <h4 class="saved-card-title">${escapeHtml(trip.city)}</h4>
                  <div class="saved-card-sub">${trip.days.length} дн · ${totalActivities} точек · ${trip.saved ? "В избранном" : "Черновик"}</div>
                </div>
              </div>
              <div class="saved-card-actions">
                <span class="saved-card-price">${escapeHtml(totalStr)}</span>
                <button type="button" class="btn-secondary-sm" data-open-trip="${trip.id}">
                  ${isCurrent ? "Открыт" : "Открыть"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // CHAT RENDERING & CONTEXTUAL AI LOGIC
  function renderChatFeed() {
    const feed = $("chat-feed");
    feed.innerHTML = state.messages
      .map((msg) => {
        const rowClass = msg.role === "user" ? "is-user" : "is-bot";
        const paragraphsHtml = (msg.paragraphs || [])
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join("");

        let destCardsHtml = "";
        if (msg.showDestinations) {
          destCardsHtml = `
            <div class="chat-dest-grid">
              ${Object.values(state.trips)
                .map(
                  (t) => `
                <button type="button" class="chat-dest-item" data-chat-trip="${t.id}">
                  <img src="${escapeHtml(t.image)}" alt="${escapeHtml(t.city)}" width="140" height="80">
                  <div class="chat-dest-info">
                    <span class="chat-dest-title">${escapeHtml(t.city)}</span>
                    <span class="chat-dest-price">${escapeHtml(formatMoney(getTripTotalRub(t)))}</span>
                  </div>
                </button>
              `
                )
                .join("")}
            </div>
          `;
        }

        const deltaHtml = msg.deltaTag
          ? `<div class="msg-delta-tag">${escapeHtml(msg.deltaTag)}</div>`
          : "";

        const actionsHtml =
          msg.actions && msg.actions.length
            ? `<div class="msg-actions">${msg.actions
                .map(
                  (a) =>
                    `<button type="button" class="msg-action-btn" data-chat-action="${escapeHtml(a.type)}" data-action-payload="${escapeHtml(a.payload || "")}">${escapeHtml(a.label)}</button>`
                )
                .join("")}</div>`
            : "";

        return `
          <div class="msg-row ${rowClass}">
            <div class="msg-bubble">
              ${paragraphsHtml}
              ${destCardsHtml}
              ${deltaHtml}
              ${actionsHtml}
            </div>
            <span class="msg-time">${escapeHtml(msg.time)}</span>
          </div>
        `;
      })
      .join("");

    feed.scrollTop = feed.scrollHeight;
  }

  function addChatMessage(role, payload) {
    state.messages.push({
      role,
      paragraphs: payload.paragraphs || [],
      showDestinations: Boolean(payload.showDestinations),
      deltaTag: payload.deltaTag || "",
      actions: payload.actions || [],
      time: nowTimeLabel()
    });
    renderChatFeed();
  }

  function initWelcomeChat() {
    state.messages = [];
    const trip = getActiveTrip();
    addChatMessage("bot", {
      paragraphs: [
        `Привет! Я вижу ваш активный план по городу ${trip.city} (День ${state.activeDayIdx + 1}) и смету ${formatMoney(getTripTotalRub(trip))}.`,
        "Выберите направление ниже или нажмите быструю команду — я обновлю маршрут и бюджет в реальном времени."
      ],
      showDestinations: true,
      actions: [
        { type: "open_quiz", label: "Пройти анкету подбора" },
        { type: "open_budget", label: "Валютный калькулятор" }
      ]
    });
  }

  // AI MUTATION TOOLS
  function runBudgetDinnerTool() {
    const trip = getActiveTrip();
    // Look on current day first, else search all days for the priciest food item
    let targetDayIdx = state.activeDayIdx;
    let candidates = trip.days[targetDayIdx].items.filter((i) => i.category === "food");

    if (!candidates.length) {
      for (let idx = 0; idx < trip.days.length; idx += 1) {
        const found = trip.days[idx].items.filter((i) => i.category === "food");
        if (found.length) {
          targetDayIdx = idx;
          candidates = found;
          break;
        }
      }
    }

    if (!candidates.length) {
      const swap = trip.budgetDinnerSwap;
      const newItem = {
        id: `ai-dinner-${Date.now()}`,
        time: "19:30",
        title: swap.title,
        category: "food",
        costRub: swap.costRub,
        note: swap.note,
        updatedByAi: true
      };
      trip.days[state.activeDayIdx].items.push(newItem);
      switchMiniView("itinerary");
      renderAll();
      flashItem(newItem.id);
      addChatMessage("bot", {
        paragraphs: [
          `В День ${state.activeDayIdx + 1} не было ужина, поэтому добавил проверенный бюджетный вариант: ${swap.title} (${formatMoney(swap.costRub)}).`
        ],
        deltaTag: `Добавлен ужин · ${formatMoney(swap.costRub)}`
      });
      return;
    }

    // Pick most expensive food item
    candidates.sort((a, b) => b.costRub - a.costRub);
    const targetItem = candidates[0];
    const swap = trip.budgetDinnerSwap;

    if (targetItem.title === swap.title) {
      addChatMessage("bot", {
        paragraphs: [
          `Ужин в День ${targetDayIdx + 1} уже оптимизирован под бюджет (${swap.title}, ${formatMoney(swap.costRub)}).`,
          `Если хотите сэкономить ещё, могу пересчитать транспорт или перевести смету в ${trip.localCurrency}.`
        ],
        actions: [{ type: "open_budget", label: "Открыть калькулятор бюджета" }]
      });
      return;
    }

    const oldTitle = targetItem.title;
    const oldCost = targetItem.costRub;
    targetItem.title = swap.title;
    targetItem.note = swap.note;
    targetItem.costRub = swap.costRub;
    targetItem.updatedByAi = true;

    const savedRub = Math.max(oldCost - swap.costRub, 0);
    state.activeDayIdx = targetDayIdx;
    switchMiniView("itinerary");
    renderAll();
    flashItem(targetItem.id);

    addChatMessage("bot", {
      paragraphs: [
        `Заменил «${oldTitle}» в День ${targetDayIdx + 1} на «${swap.title}».`,
        `Новая стоимость ужина — ${formatMoney(swap.costRub)}. Итоговая смета поездки «${trip.city}» снизилась до ${formatMoney(getTripTotalRub(trip))}.`
      ],
      deltaTag: savedRub > 0 ? `Маршрут обновлён · −${formatMoney(savedRub)}` : "Ужин обновлён",
      actions: [
        { type: "jump_day", payload: String(targetDayIdx), label: `Показать День ${targetDayIdx + 1}` }
      ]
    });
    showToast(`Ужин заменён, экономия ${formatMoney(savedRub)}`);
  }

  function runAddViewpointDay2Tool() {
    const trip = getActiveTrip();
    const day2Idx = trip.days.length > 1 ? 1 : 0;
    const day2 = trip.days[day2Idx];
    const primarySpot = trip.viewpointSpot;
    const altSpot = trip.altViewpointSpot;

    const alreadyPrimary = day2.items.some((i) => i.title === primarySpot.title);
    const alreadyAlt = day2.items.some((i) => i.title === altSpot.title);

    if (alreadyPrimary && alreadyAlt) {
      addChatMessage("bot", {
        paragraphs: [
          `В День ${day2Idx + 1} уже добавлены обе лучшие смотровые площадки (${primarySpot.title} и ${altSpot.title}).`
        ],
        actions: [{ type: "jump_day", payload: String(day2Idx), label: `Открыть День ${day2Idx + 1}` }]
      });
      return;
    }

    const spot = alreadyPrimary ? altSpot : primarySpot;
    const newItem = {
      id: `ai-view-${Date.now()}`,
      time: spot.time,
      title: spot.title,
      category: spot.category,
      costRub: spot.costRub,
      note: spot.note,
      updatedByAi: true
    };

    day2.items.push(newItem);
    day2.distanceKm = Number((day2.distanceKm + 1.1).toFixed(1));
    day2.durationH = Number((day2.durationH + 1.0).toFixed(1));

    state.activeDayIdx = day2Idx;
    switchMiniView("itinerary");
    renderAll();
    flashItem(newItem.id);

    addChatMessage("bot", {
      paragraphs: [
        `Добавил на День ${day2Idx + 1} (${spot.time}) точку «${spot.title}». ${spot.note}.`,
        `Дистанция дня теперь ${day2.distanceKm.toFixed(1)} км, бюджет дня — ${formatMoney(getDayTotalRub(day2))}.`
      ],
      deltaTag: `День ${day2Idx + 1} · +1 смотровая`,
      actions: [{ type: "jump_day", payload: String(day2Idx), label: `Перейти к Дню ${day2Idx + 1}` }]
    });
    showToast(`Смотровая добавлена на День ${day2Idx + 1}`);
  }

  function runTransportEstimateTool() {
    const trip = getActiveTrip();
    const g = trip.transportGuide;
    const daysCount = trip.days.length;
    const cityTotalRub = g.dailyTransitRub * daysCount;
    const totalTransportRub = g.airportTransferRub * 2 + cityTotalRub;

    addChatMessage("bot", {
      paragraphs: [
        `Расчёт транспорта для «${trip.city}» на ${daysCount} дн: ориентировочно ${formatMoney(totalTransportRub)} (включая дорогу из/в аэропорт ${formatMoney(g.airportTransferRub * 2)} и городской транспорт ~${formatMoney(g.dailyTransitRub)}/день).`,
        g.summary
      ],
      deltaTag: `Транспорт: ~${formatMoney(totalTransportRub)}`,
      actions: [
        { type: "add_transit_card", label: `Добавить проездной (${formatMoney(g.cardCostRub)}) в День 1` },
        { type: "open_budget", label: "Открыть валютный калькулятор" }
      ]
    });
  }

  function handleQuickPrompt(promptKey) {
    const labels = {
      budget_dinner: "Замени ужин на бюджетный",
      add_viewpoint: "Добавь смотровую на День 2",
      transport_estimate: "Сколько заложить на транспорт?"
    };
    addChatMessage("user", { paragraphs: [labels[promptKey] || promptKey] });

    if (promptKey === "budget_dinner") {
      runBudgetDinnerTool();
    } else if (promptKey === "add_viewpoint") {
      runAddViewpointDay2Tool();
    } else if (promptKey === "transport_estimate") {
      runTransportEstimateTool();
    }
  }

  function handleFreeTextPrompt(rawText) {
    const text = rawText.trim();
    if (!text) return;
    addChatMessage("user", { paragraphs: [text] });

    const q = text.toLowerCase();

    // City switch detection
    if (q.includes("токио") || q.includes("япон")) {
      switchTrip("tokyo", false);
      addChatMessage("bot", {
        paragraphs: [
          `Переключил активный маршрут на Токио (${state.trips.tokyo.days.length} дн, смета ${formatMoney(getTripTotalRub(state.trips.tokyo))}).`,
          "Можете попросить заменить ужин, добавить Shibuya Sky или пересчитать бюджет в JPY."
        ],
        deltaTag: "Активный трип: Токио"
      });
      return;
    }
    if (q.includes("лиссабон") || q.includes("португал")) {
      switchTrip("lisbon", false);
      addChatMessage("bot", {
        paragraphs: [
          `Открыл маршрут по Лиссабону (${state.trips.lisbon.days.length} дн, смета ${formatMoney(getTripTotalRub(state.trips.lisbon))}).`,
          "Готов скорректировать ужин, добавить мирадоуру или рассчитать карту Navegante."
        ],
        deltaTag: "Активный трип: Лиссабон"
      });
      return;
    }
    if (q.includes("стамбул") || q.includes("турц")) {
      switchTrip("istanbul", false);
      addChatMessage("bot", {
        paragraphs: [
          `Открыл маршрут по Стамбулу (${state.trips.istanbul.days.length} дн, смета ${formatMoney(getTripTotalRub(state.trips.istanbul))}).`,
          "Подскажу по Босфору, смотровым или оптимизации бюджета."
        ],
        deltaTag: "Активный трип: Стамбул"
      });
      return;
    }

    // Currency detection
    const currencyMap = [
      { code: "EUR", keys: ["евро", "eur", "€"] },
      { code: "USD", keys: ["доллар", "usd", "$"] },
      { code: "TRY", keys: ["лир", "try", "₺"] },
      { code: "JPY", keys: ["иен", "йен", "jpy", "¥"] },
      { code: "RUB", keys: ["рубл", "rub", "₽"] }
    ];
    for (const c of currencyMap) {
      if (c.keys.some((k) => q.includes(k))) {
        setCurrency(c.code);
        const trip = getActiveTrip();
        addChatMessage("bot", {
          paragraphs: [
            `Перевёл все расчёты и цены в маршруте «${trip.city}» в ${c.code}.`,
            `Текущая смета всей поездки: ${formatMoney(getTripTotalRub(trip))}, День ${state.activeDayIdx + 1}: ${formatMoney(getDayTotalRub(getActiveDay()))}.`
          ],
          deltaTag: `Валюта: ${c.code}`,
          actions: [{ type: "open_budget", label: "Открыть калькулятор" }]
        });
        return;
      }
    }

    if (q.includes("ужин") || q.includes("дешев") || q.includes("бюджетн") || q.includes("ед")) {
      runBudgetDinnerTool();
      return;
    }
    if (q.includes("смотров") || q.includes("закат") || q.includes("панорам") || q.includes("вид")) {
      runAddViewpointDay2Tool();
      return;
    }
    if (q.includes("транспорт") || q.includes("метро") || q.includes("такси") || q.includes("проезд")) {
      runTransportEstimateTool();
      return;
    }
    if (q.includes("бюджет") || q.includes("сколько") || q.includes("смет") || q.includes("стоит")) {
      const trip = getActiveTrip();
      const day = getActiveDay();
      addChatMessage("bot", {
        paragraphs: [
          `По маршруту «${trip.city}» (${trip.days.length} дн) сейчас заложено ${formatMoney(getTripTotalRub(trip))}.`,
          `На День ${state.activeDayIdx + 1} («${day.title}») приходится ${formatMoney(getDayTotalRub(day))} за ${day.items.length} ${pluralActivities(day.items.length)}.`
        ],
        actions: [{ type: "open_budget", label: "Смотреть разбивку бюджета" }]
      });
      return;
    }

    // Contextual fallback answer
    const trip = getActiveTrip();
    const day = getActiveDay();
    const nextSpot = trip.quickSuggestions[0];
    addChatMessage("bot", {
      paragraphs: [
        `Понял запрос в контексте «${trip.city} · День ${state.activeDayIdx + 1}» (${day.title}).`,
        `Могу сразу добавить в этот день «${nextSpot.title}» (${formatMoney(nextSpot.costRub)}), заменить ужин на более бюджетный или перевести смету в ${trip.localCurrency}.`
      ],
      actions: [
        { type: "add_quick_first", label: `Добавить «${nextSpot.title}»` },
        { type: "jump_day", payload: String(state.activeDayIdx), label: "Показать маршрут" }
      ]
    });
  }

  // STATE TRANSITIONS
  function switchMiniView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".mini-tab").forEach((tab) => {
      const active = tab.getAttribute("data-view") === viewName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".mini-view").forEach((view) => {
      view.classList.toggle("is-active", view.id === `view-${viewName}`);
    });
    if (viewName === "budget") {
      renderBudget();
    } else if (viewName === "saved") {
      renderSaved();
    } else if (viewName === "quiz") {
      renderQuiz();
    }
  }

  function switchMobilePane(paneName) {
    state.mobilePane = paneName;
    document.querySelectorAll(".mobile-tab").forEach((btn) => {
      const active = btn.getAttribute("data-mobile-pane") === paneName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".phone-column").forEach((col) => {
      col.classList.toggle("is-mobile-active", col.getAttribute("data-pane") === paneName);
    });
  }

  function switchTrip(tripId, announce = false) {
    if (!state.trips[tripId]) return;
    state.activeTripId = tripId;
    state.activeDayIdx = 0;
    state.calcPreset = "trip";
    renderAll();
    if (announce) {
      const trip = getActiveTrip();
      showToast(`Открыт маршрут: ${trip.city}`);
    }
  }

  function setCurrency(code) {
    if (!CURRENCIES[code]) return;
    state.currency = code;
    $("calc-base-currency").value = code;
    renderAll();
    renderChatFeed();
  }

  function toggleArchDrawer(forceState) {
    const drawer = $("arch-drawer");
    const backdrop = $("drawer-backdrop");
    const btn = $("btn-toggle-arch");
    const willOpen = typeof forceState === "boolean" ? forceState : drawer.classList.contains("is-hidden");

    drawer.classList.toggle("is-hidden", !willOpen);
    backdrop.classList.toggle("is-hidden", !willOpen);
    btn.setAttribute("aria-expanded", String(willOpen));
  }

  // EVENT BINDINGS
  function bindEvents() {
    // Mini App Tabs
    document.querySelectorAll(".mini-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchMiniView(tab.getAttribute("data-view")));
    });

    // Mobile Screen Switch
    document.querySelectorAll(".mobile-tab").forEach((tab) => {
      tab.addEventListener("click", () => switchMobilePane(tab.getAttribute("data-mobile-pane")));
    });

    // Top bar Saved & Python Stack buttons
    $("btn-open-saved").addEventListener("click", () => {
      switchMobilePane("planner");
      switchMiniView("saved");
    });
    $("btn-toggle-arch").addEventListener("click", () => toggleArchDrawer());
    $("btn-close-arch").addEventListener("click", () => toggleArchDrawer(false));
    $("drawer-backdrop").addEventListener("click", () => toggleArchDrawer(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleArchDrawer(false);
    });

    // Prev trip cycle button & Save bookmark button
    $("btn-prev-trip").addEventListener("click", () => {
      const ids = Object.keys(state.trips);
      const nextIdx = (ids.indexOf(state.activeTripId) + 1) % ids.length;
      switchTrip(ids[nextIdx], true);
    });

    $("btn-save-trip").addEventListener("click", () => {
      const trip = getActiveTrip();
      trip.saved = !trip.saved;
      renderHeaderAndContext();
      renderSaved();
      showToast(trip.saved ? `Поездка «${trip.city}» сохранена` : `«${trip.city}» убрана из избранного`);
    });

    // Destination strip cards
    $("dest-strip").addEventListener("click", (e) => {
      const card = e.target.closest("[data-trip]");
      if (!card) return;
      switchTrip(card.getAttribute("data-trip"), true);
    });

    // Day pills click
    $("day-pills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-day-idx]");
      if (!pill) return;
      state.activeDayIdx = Number(pill.getAttribute("data-day-idx"));
      if (state.calcPreset === "day") renderBudget();
      renderHeaderAndContext();
      renderItinerary();
    });

    // Inline currency pills
    $("inline-currency-pills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-currency]");
      if (!pill) return;
      setCurrency(pill.getAttribute("data-currency"));
    });

    // Timeline remove activity
    $("timeline-list").addEventListener("click", (e) => {
      const rmBtn = e.target.closest("[data-remove-id]");
      if (!rmBtn) return;
      const id = rmBtn.getAttribute("data-remove-id");
      const day = getActiveDay();
      const idx = day.items.findIndex((item) => item.id === id);
      if (idx !== -1) {
        const removed = day.items.splice(idx, 1)[0];
        renderAll();
        showToast(`Удалено: ${removed.title}`);
      }
    });

    // Add Activity toggle & form
    const addForm = $("add-activity-form");
    $("btn-toggle-add-form").addEventListener("click", () => {
      addForm.classList.toggle("is-hidden");
      if (!addForm.classList.contains("is-hidden")) {
        $("input-act-title").focus();
      }
    });
    $("btn-cancel-add").addEventListener("click", () => {
      addForm.classList.add("is-hidden");
    });

    $("quick-suggestions").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-quick-idx]");
      if (!chip) return;
      const trip = getActiveTrip();
      const s = trip.quickSuggestions[Number(chip.getAttribute("data-quick-idx"))];
      if (!s) return;
      const newItem = {
        id: `usr-q-${Date.now()}`,
        time: s.time,
        title: s.title,
        category: s.category,
        costRub: s.costRub,
        note: s.note
      };
      const day = getActiveDay();
      day.items.push(newItem);
      day.distanceKm = Number((day.distanceKm + 0.8).toFixed(1));
      addForm.classList.add("is-hidden");
      renderAll();
      flashItem(newItem.id);
      showToast(`Добавлено в День ${state.activeDayIdx + 1}: ${s.title}`);
    });

    addForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("input-act-title").value.trim();
      const time = $("input-act-time").value || "16:30";
      const category = $("input-act-category").value;
      const rawCost = Number($("input-act-cost").value) || 0;
      const note = $("input-act-note").value.trim() || "Добавлено вручную в маршрут";

      if (!title) {
        $("input-act-title").focus();
        return;
      }

      const costRub = Math.max(0, Math.round(convertToRub(rawCost, state.currency)));
      const newItem = {
        id: `usr-${Date.now()}`,
        time,
        title,
        category,
        costRub,
        note
      };

      const day = getActiveDay();
      day.items.push(newItem);
      day.distanceKm = Number((day.distanceKm + 0.7).toFixed(1));
      addForm.reset();
      $("input-act-time").value = "16:30";
      $("input-act-cost").value = "2500";
      addForm.classList.add("is-hidden");
      renderAll();
      flashItem(newItem.id);
      showToast(`Точка «${title}» добавлена`);
    });

    // Quiz events
    $("quiz-step-body").addEventListener("click", (e) => {
      const opt = e.target.closest("[data-quiz-key]");
      if (!opt) return;
      const key = opt.getAttribute("data-quiz-key");
      const val = opt.getAttribute("data-quiz-val");
      state.quizAnswers[key] = key === "daysCount" ? Number(val) : val;
      renderQuiz();
    });

    $("quiz-prev").addEventListener("click", () => {
      if (state.quizStep > 0) {
        state.quizStep -= 1;
        renderQuiz();
      }
    });

    $("quiz-next").addEventListener("click", () => {
      if (state.quizStep < QUIZ_STEPS.length - 1) {
        state.quizStep += 1;
        renderQuiz();
      } else {
        applyQuizPlan();
        state.quizStep = 0;
      }
    });

    // Budget & Currency calculator events
    document.querySelectorAll("[data-calc-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.calcPreset = btn.getAttribute("data-calc-preset");
        renderBudget();
      });
    });

    $("calc-amount").addEventListener("input", () => {
      state.calcPreset = "custom";
      const val = Math.max(0, Number($("calc-amount").value) || 0);
      const baseCode = $("calc-base-currency").value;
      state.calcAmountRub = convertToRub(val, baseCode);
      renderBudget();
    });

    $("calc-base-currency").addEventListener("change", () => {
      const baseCode = $("calc-base-currency").value;
      if (state.calcPreset === "custom") {
        const val = Math.max(0, Number($("calc-amount").value) || 0);
        state.calcAmountRub = convertToRub(val, baseCode);
      }
      renderBudget();
    });

    $("fx-grid").addEventListener("click", (e) => {
      const tile = e.target.closest("[data-select-currency]");
      if (!tile) return;
      setCurrency(tile.getAttribute("data-select-currency"));
      showToast(`Валюта отображения: ${state.currency}`);
    });

    // Saved trips events
    $("saved-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-trip]");
      if (!btn) return;
      switchTrip(btn.getAttribute("data-open-trip"), true);
      switchMiniView("itinerary");
    });

    $("btn-new-from-saved").addEventListener("click", () => {
      state.quizStep = 0;
      switchMiniView("quiz");
    });

    // Right phone chat events
    $("prompt-chips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-prompt]");
      if (!chip) return;
      handleQuickPrompt(chip.getAttribute("data-prompt"));
    });

    $("chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("chat-input");
      const val = input.value.trim();
      if (!val) return;
      input.value = "";
      handleFreeTextPrompt(val);
    });

    $("btn-reset-chat").addEventListener("click", () => {
      initWelcomeChat();
      showToast("Диалог с ИИ обновлён");
    });

    // Clickable destination cards & inline action buttons inside chat messages
    $("chat-feed").addEventListener("click", (e) => {
      const destBtn = e.target.closest("[data-chat-trip]");
      if (destBtn) {
        const tripId = destBtn.getAttribute("data-chat-trip");
        switchTrip(tripId, false);
        const trip = getActiveTrip();
        addChatMessage("bot", {
          paragraphs: [
            `Переключил Mini App на «${trip.city}» (${trip.days.length} дн, бюджет ${formatMoney(getTripTotalRub(trip))}).`,
            "Что скорректировать первым — ужин, смотровую на День 2 или расчёт транспорта?"
          ],
          deltaTag: `Выбран маршрут: ${trip.city}`
        });
        return;
      }

      const actBtn = e.target.closest("[data-chat-action]");
      if (!actBtn) return;
      const type = actBtn.getAttribute("data-chat-action");
      const payload = actBtn.getAttribute("data-action-payload");

      if (type === "jump_day") {
        state.activeDayIdx = Math.max(0, Math.min(Number(payload) || 0, getActiveTrip().days.length - 1));
        switchMobilePane("planner");
        switchMiniView("itinerary");
        renderAll();
      } else if (type === "open_budget") {
        switchMobilePane("planner");
        switchMiniView("budget");
      } else if (type === "open_quiz") {
        switchMobilePane("planner");
        switchMiniView("quiz");
      } else if (type === "add_transit_card") {
        const trip = getActiveTrip();
        const day1 = trip.days[0];
        const cardTitle = trip.transportGuide.cardName;
        if (!day1.items.some((i) => i.title === cardTitle)) {
          const item = {
            id: `ai-transit-${Date.now()}`,
            time: "11:00",
            title: cardTitle,
            category: "transit",
            costRub: trip.transportGuide.cardCostRub,
            note: "Добавлено ИИ-помощником по расчёту транспорта",
            updatedByAi: true
          };
          day1.items.push(item);
          state.activeDayIdx = 0;
          renderAll();
          flashItem(item.id);
          showToast(`Проездной добавлен в День 1`);
        } else {
          showToast("Проездной уже добавлен в День 1");
        }
      } else if (type === "add_quick_first") {
        const trip = getActiveTrip();
        const s = trip.quickSuggestions[0];
        const day = getActiveDay();
        const item = {
          id: `ai-q-${Date.now()}`,
          time: s.time,
          title: s.title,
          category: s.category,
          costRub: s.costRub,
          note: s.note,
          updatedByAi: true
        };
        day.items.push(item);
        renderAll();
        flashItem(item.id);
        showToast(`Добавлено: ${s.title}`);
      }
    });
  }

  // BOOT
  bindEvents();
  renderAll();
  initWelcomeChat();
})();
