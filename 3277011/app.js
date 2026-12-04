(() => {
  'use strict';

  const ACTORS = [
    {
      id: 'a1',
      name: 'Виктор Разумовский',
      monogram: 'ВР',
      rank: 'Заслуженный артист РФ',
      isHonored: true,
      primaryStage: 'Основная сцена',
      sinceYear: 2008,
      awards: 'Лауреат высшей театральной премии Санкт-Петербурга «Золотой софит»',
      bio: 'Окончил РГИСИ (мастерская В. Фильштинского). Один из ключевых драматических артистов труппы, одинаково точно работающий в трагедии классического канона и острой современной пьесе.'
    },
    {
      id: 'a2',
      name: 'Анна Вересова',
      monogram: 'АВ',
      rank: 'Ведущая актриса',
      isHonored: false,
      primaryStage: 'Основная сцена',
      sinceYear: 2014,
      awards: 'Номинант премии «Золотая маска» (2024)',
      bio: 'Актриса драматического и пластического театра. Исполнительница главных женских партий на Основной сцене и автор документальных лабораторий Новой сцены.'
    },
    {
      id: 'a3',
      name: 'Дмитрий Корнилов',
      monogram: 'ДК',
      rank: 'Народный артист РФ',
      isHonored: true,
      primaryStage: 'Основная сцена',
      sinceYear: 1996,
      awards: 'Лауреат Государственной премии и премии им. В. Стржельчика',
      bio: 'Служит в театре на Литейном тридцать сезонов. Создал более сорока ролей в постановках по Лермонтову, Чехову, Островскому и современной петербургской прозе.'
    },
    {
      id: 'a4',
      name: 'Елена Соболева',
      monogram: 'ЕС',
      rank: 'Заслуженная артистка РФ',
      isHonored: true,
      primaryStage: 'Основная сцена',
      sinceYear: 2004,
      awards: 'Двукратный лауреат премии «Золотой софит»',
      bio: 'Ведущая актриса Основной и Малой сцен. Известна тонким психологическим рисунком роли и камерными моноспектаклями.'
    },
    {
      id: 'a5',
      name: 'Никита Громов',
      monogram: 'НГ',
      rank: 'Артист драмы',
      isHonored: false,
      primaryStage: 'Новая сцена',
      sinceYear: 2019,
      awards: 'Премия «Прорыв» за лучшую мужскую роль второго плана',
      bio: 'Выпускник мастерской С. Черкасского. Участник ключевых экспериментальных премьер Новой сцены и классических спектаклей большой формы.'
    },
    {
      id: 'a6',
      name: 'Ольга Чернова',
      monogram: 'ОЧ',
      rank: 'Ведущая актриса',
      isHonored: false,
      primaryStage: 'Малая сцена',
      sinceYear: 2016,
      awards: 'Лауреат фестиваля «Пять вечеров» им. А. Володина',
      bio: 'Актриса острой характерности и камерной комедии. Курирует открытые читки современной драматургии в репетиционном зале театра.'
    },
    {
      id: 'a7',
      name: 'Сергей Белов',
      monogram: 'СБ',
      rank: 'Ведущий мастер сцены',
      isHonored: false,
      primaryStage: 'Основная сцена',
      sinceYear: 2011,
      awards: 'Диплом критиков фестиваля «Балтийский дом»',
      bio: 'Работает на Литейном с 2011 года. Главные роли в постановках по Островскому, Вампилову и Ибсену.'
    },
    {
      id: 'a8',
      name: 'Мария Кравцова',
      monogram: 'МК',
      rank: 'Артистка драмы',
      isHonored: false,
      primaryStage: 'Новая сцена',
      sinceYear: 2021,
      awards: 'Стипендиат Союза театральных деятелей РФ',
      bio: 'Выпускница РГИСИ. Участница премьерных спектаклей последних трёх сезонов, работает на стыке вербатима и музыкального театра.'
    },
    {
      id: 'a9',
      name: 'Павел Стрельцов',
      monogram: 'ПС',
      rank: 'Заслуженный артист РФ',
      isHonored: true,
      primaryStage: 'Малая сцена',
      sinceYear: 2002,
      awards: 'Лауреат премии «Золотой софит» за лучший актёрский дуэт',
      bio: 'Мастер лаконичной интонации и ироничной драмы. Постоянный участник спектаклей Малой сцены и гастрольных туров театра.'
    },
    {
      id: 'a10',
      name: 'Дарья Морозова',
      monogram: 'ДМ',
      rank: 'Артистка драмы',
      isHonored: false,
      primaryStage: 'Новая сцена',
      sinceYear: 2022,
      awards: 'Лауреат конкурса чтецов им. Я. Смоленского',
      bio: 'Молодая актриса труппы, дебютировавшая в документальной лаборатории «Литейная часть» и вошедшая в основной состав премьер сезона.'
    }
  ];

  const PLAYS = [
    {
      id: 'p1',
      title: 'Маскарад',
      author: 'М. Ю. Лермонтов',
      director: 'Глеб Орлов',
      designer: 'Светлана Волкова',
      composer: 'Игорь Демидов',
      stage: 'Основная сцена',
      genre: 'Трагедия',
      age: '16+',
      duration: '2 ч 50 мин · 1 антракт',
      isPremiere: true,
      pushkinCard: true,
      image: './img/hero.png',
      imagePos: '56% 42%',
      synopsis: 'Петербургская трагедия о гордыне, ревности и цене случайно брошенного слова. Сценография строится вокруг пустого дощатого помоста, одного луча контрового света и живого камерного ансамбля.',
      cast: [
        { actorId: 'a1', role: 'Евгений Арбенин' },
        { actorId: 'a2', role: 'Нина' },
        { actorId: 'a5', role: 'Князь Звездич' },
        { actorId: 'a3', role: 'Неизвестный' },
        { actorId: 'a6', role: 'Баронесса Штраль' }
      ]
    },
    {
      id: 'p2',
      title: 'Вишнёвый сад',
      author: 'А. П. Чехов',
      director: 'Марина Скворцова',
      designer: 'Антон Климов',
      composer: 'Полина Русакова',
      stage: 'Основная сцена',
      genre: 'Комедия',
      age: '12+',
      duration: '2 ч 35 мин · 1 антракт',
      isPremiere: false,
      pushkinCard: true,
      image: './img/stage-3.jpg',
      imagePos: '50% 35%',
      synopsis: 'Точный и несентиментальный разбор прощания с прошлым. Герои говорят быстро, спорят, смеются и до последней минуты не верят в звук топора за красным занавесом.',
      cast: [
        { actorId: 'a4', role: 'Любовь Раневская' },
        { actorId: 'a1', role: 'Ермолай Лопахин' },
        { actorId: 'a3', role: 'Леонид Гаев' },
        { actorId: 'a8', role: 'Аня' },
        { actorId: 'a7', role: 'Пётр Трофимов' }
      ]
    },
    {
      id: 'p3',
      title: 'Голоса города N',
      author: 'Документальная пьеса',
      director: 'Кира Лебедева',
      designer: 'Егор Сафронов',
      composer: 'Кирилл Лапин',
      stage: 'Новая сцена',
      genre: 'Документальный театр',
      age: '18+',
      duration: '1 ч 35 мин · без антракта',
      isPremiere: true,
      pushkinCard: false,
      image: './img/stage-2.jpg',
      imagePos: '50% 44%',
      synopsis: 'Вербатим и живой электроакустический саунд по дневникам, домовым книгам и письмам жителей Литейной части разных десятилетий. Один микрофон, три актёра и сто лет городской памяти.',
      cast: [
        { actorId: 'a2', role: 'Голос Первый' },
        { actorId: 'a8', role: 'Архивариус' },
        { actorId: 'a5', role: 'Хроникёр' },
        { actorId: 'a10', role: 'Свидетельница' }
      ]
    },
    {
      id: 'p4',
      title: 'Старший сын',
      author: 'А. В. Вампилов',
      director: 'Алексей Руднев',
      designer: 'Надежда Орлова',
      composer: 'Михаил Ткач',
      stage: 'Основная сцена',
      genre: 'Драма',
      age: '12+',
      duration: '2 ч 20 мин · 1 антракт',
      isPremiere: false,
      pushkinCard: true,
      image: './img/stage-3.jpg',
      imagePos: '28% 45%',
      synopsis: 'Случайный розыгрыш двух студентов, опоздавших на электричку, превращается в тёплую и пронзительную историю о праве называться родным человеком.',
      cast: [
        { actorId: 'a3', role: 'Андрей Сарафанов' },
        { actorId: 'a7', role: 'Владимир Бусыгин' },
        { actorId: 'a5', role: 'Сильва' },
        { actorId: 'a6', role: 'Нина' },
        { actorId: 'a9', role: 'Сосед Кудимов' }
      ]
    },
    {
      id: 'p5',
      title: 'Три зимы',
      author: 'Тена Штивичич',
      director: 'Иван Захаров',
      designer: 'Светлана Волкова',
      composer: 'Полина Русакова',
      stage: 'Малая сцена',
      genre: 'Камерная пьеса',
      age: '16+',
      duration: '2 ч 10 мин · 1 антракт',
      isPremiere: true,
      pushkinCard: true,
      image: './img/hero.png',
      imagePos: '32% 54%',
      synopsis: 'История одного дома и четырёх поколений женщин, переживающих смену эпох за одним обеденным столом. Зритель сидит в двух шагах от артистов.',
      cast: [
        { actorId: 'a4', role: 'Маша Кос' },
        { actorId: 'a6', role: 'Алена' },
        { actorId: 'a10', role: 'Люция' },
        { actorId: 'a9', role: 'Владо' }
      ]
    },
    {
      id: 'p6',
      title: 'Ночной радиоспектакль',
      author: 'П. Ветров',
      director: 'Кира Лебедева',
      designer: 'Егор Сафронов',
      composer: 'Кирилл Лапин',
      stage: 'Новая сцена',
      genre: 'Камерная пьеса',
      age: '16+',
      duration: '1 ч 25 мин · без антракта',
      isPremiere: false,
      pushkinCard: true,
      image: './img/stage-2.jpg',
      imagePos: '62% 38%',
      synopsis: 'Двое ведущих ночного эфира и звонки незнакомцев из спящего Петербурга. Спектакль-атмосфера с живым фоли-озвучиванием прямо на глазах у зала.',
      cast: [
        { actorId: 'a7', role: 'Ведущий эфира' },
        { actorId: 'a10', role: 'Звукорежиссёр Лера' },
        { actorId: 'a9', role: 'Ночной абонент' }
      ]
    },
    {
      id: 'p7',
      title: 'Бесприданница',
      author: 'А. Н. Островский',
      director: 'Глеб Орлов',
      designer: 'Антон Климов',
      composer: 'Игорь Демидов',
      stage: 'Основная сцена',
      genre: 'Драма',
      age: '16+',
      duration: '2 ч 45 мин · 1 антракт',
      isPremiere: false,
      pushkinCard: true,
      image: './img/stage-3.jpg',
      imagePos: '72% 40%',
      synopsis: 'Волжская история о человеческой стоимости в мире сделок и расчёта. Жесткий ритм, минимум бытового реквизита и предельная актёрская концентрация.',
      cast: [
        { actorId: 'a2', role: 'Лариса Огудалова' },
        { actorId: 'a1', role: 'Сергей Паратов' },
        { actorId: 'a7', role: 'Юлий Карандышев' },
        { actorId: 'a4', role: 'Харита Огудалова' },
        { actorId: 'a9', role: 'Мокий Кнуров' }
      ]
    },
    {
      id: 'p8',
      title: 'Обыкновенное чудо. Черновики',
      author: 'По мотивам Е. Шварца',
      director: 'Марина Скворцова',
      designer: 'Надежда Орлова',
      composer: 'Михаил Ткач',
      stage: 'Малая сцена',
      genre: 'Комедия',
      age: '12+',
      duration: '1 ч 55 мин · без антракта',
      isPremiere: true,
      pushkinCard: true,
      image: './img/hero.png',
      imagePos: '78% 36%',
      synopsis: 'Ироничная театральная фантазия о том, как Волшебник переписывает судьбы героев прямо в ходе репетиции — пока сказка не выходит из-под контроля.',
      cast: [
        { actorId: 'a3', role: 'Волшебник' },
        { actorId: 'a6', role: 'Хозяйка' },
        { actorId: 'a5', role: 'Медведь' },
        { actorId: 'a8', role: 'Принцесса' }
      ]
    }
  ];

  const SHOWS = [
    {
      id: 's1',
      playId: 'p1',
      dayGroup: 'today',
      dateLabel: '5 декабря',
      weekday: 'Пятница',
      time: '19:00',
      bileterCode: 'BLT-5101',
      priceBase: 1400,
      seed: 11
    },
    {
      id: 's2',
      playId: 'p3',
      dayGroup: 'today',
      dateLabel: '5 декабря',
      weekday: 'Пятница',
      time: '20:00',
      bileterCode: 'BLT-5102',
      priceBase: 1100,
      seed: 23
    },
    {
      id: 's3',
      playId: 'p5',
      dayGroup: 'today',
      dateLabel: '5 декабря',
      weekday: 'Пятница',
      time: '19:30',
      bileterCode: 'BLT-5103',
      priceBase: 1200,
      seed: 37
    },
    {
      id: 's4',
      playId: 'p2',
      dayGroup: 'tomorrow',
      dateLabel: '6 декабря',
      weekday: 'Суббота',
      time: '19:00',
      bileterCode: 'BLT-5104',
      priceBase: 1200,
      seed: 19
    },
    {
      id: 's5',
      playId: 'p6',
      dayGroup: 'tomorrow',
      dateLabel: '6 декабря',
      weekday: 'Суббота',
      time: '20:30',
      bileterCode: 'BLT-5105',
      priceBase: 1000,
      seed: 41
    },
    {
      id: 's6',
      playId: 'p8',
      dayGroup: 'tomorrow',
      dateLabel: '6 декабря',
      weekday: 'Суббота',
      time: '18:00',
      bileterCode: 'BLT-5106',
      priceBase: 1150,
      seed: 53
    },
    {
      id: 's7',
      playId: 'p4',
      dayGroup: 'weekend',
      dateLabel: '7 декабря',
      weekday: 'Воскресенье',
      time: '18:00',
      bileterCode: 'BLT-5107',
      priceBase: 1100,
      seed: 17
    },
    {
      id: 's8',
      playId: 'p1',
      dayGroup: 'weekend',
      dateLabel: '7 декабря',
      weekday: 'Воскресенье',
      time: '19:00',
      bileterCode: 'BLT-5108',
      priceBase: 1500,
      seed: 29
    },
    {
      id: 's9',
      playId: 'p7',
      dayGroup: 'weekend',
      dateLabel: '8 декабря',
      weekday: 'Воскресенье',
      time: '19:00',
      bileterCode: 'BLT-5109',
      priceBase: 1300,
      seed: 61
    },
    {
      id: 's10',
      playId: 'p5',
      dayGroup: 'other',
      dateLabel: '12 декабря',
      weekday: 'Пятница',
      time: '19:30',
      bileterCode: 'BLT-5110',
      priceBase: 1200,
      seed: 71
    },
    {
      id: 's11',
      playId: 'p3',
      dayGroup: 'other',
      dateLabel: '14 декабря',
      weekday: 'Воскресенье',
      time: '20:00',
      bileterCode: 'BLT-5111',
      priceBase: 1100,
      seed: 83
    },
    {
      id: 's12',
      playId: 'p2',
      dayGroup: 'other',
      dateLabel: '19 декабря',
      weekday: 'Пятница',
      time: '19:00',
      bileterCode: 'BLT-5112',
      priceBase: 1250,
      seed: 97
    }
  ];

  const JOURNAL = [
    {
      id: 'j1',
      featured: true,
      rubric: 'Премьера сезона',
      date: '3 декабря 2026',
      title: '«Маскарад» Глеба Орлова выходит на Основную сцену с живым струнным квартетом',
      summary: 'Художник Светлана Волкова полностью освободила зеркало сцены, оставив один занавес и точечный софит. Билеты на декабрьские показы уже открыты в системе bileter.ru.',
      image: './img/stage-3.jpg',
      playId: 'p1',
      showId: 's1',
      body: [
        'После четырёх месяцев репетиций на Основной сцене «Драмы на Литейном» состоялась премьера «Маскарада» по пьесе М. Ю. Лермонтова. Режиссёр Глеб Орлов отказался от исторической стилизации в пользу аскетичного драматического пространства, где главным действующим лицом становится свет и живой звук.',
        'Специально для постановки композитор Игорь Демидов написал партитуру для струнного квартета и ударных. Музыканты находятся в оркестровой ложе, реагируя на темп актёрских монологов в реальном времени.',
        'В декабре спектакль пройдёт дважды — 5 и 7 декабря. Наличие мест в партере, амфитеатре и ложах бенуара проверяется в реальном времени через шлюз ДТЗК / bileter.ru.'
      ]
    },
    {
      id: 'j2',
      featured: false,
      rubric: 'Новая сцена',
      date: '29 ноября 2026',
      title: 'Открытая читка архивных дневников перед показом «Голосов города N»',
      summary: 'За сорок минут до начала спектакля драматургическая лаборатория представит неопубликованные письма жителей Литейного проспекта 1930–1980-х годов.',
      playId: 'p3',
      showId: 's2',
      body: [
        'Команда Новой сцены продолжает цикл встреч вокруг документального спектакля «Голоса города N». Перед декабрьскими показами зрители с билетами смогут посетить короткую экспозицию в фойе второго этажа.',
        'Режиссёр Кира Лебедева и актрисы Анна Вересова и Мария Кравцова расскажут, как собирался вербатим и почему некоторые записи пришлось восстанавливать с магнитофонных катушек.'
      ]
    },
    {
      id: 'j3',
      featured: false,
      rubric: 'Касса и сервис',
      date: '24 ноября 2026',
      title: 'Прямая синхронизация схем всех трёх залов с платформой bileter.ru',
      summary: 'Проверка свободных мест и оформление электронных билетов без сервисного сбора теперь доступны прямо со страницы афиши и из карточек артистов.',
      playId: 'p2',
      showId: 's4',
      body: [
        'Театр обновил билетную интеграцию с Дирекцией театрально-зрелищных касс (bileter.ru). Теперь статус доступных мест в партере, амфитеатре, бельэтаже и ложах обновляется по каждому конкретному сеансу без перехода на сторонние витрины.',
        'Также подключена моментальная проверка доступности оплаты по Пушкинской карте для всех спектаклей с возрастной маркировкой 12+ и 16+.'
      ]
    },
    {
      id: 'j4',
      featured: false,
      rubric: 'Юбилей в труппе',
      date: '18 ноября 2026',
      title: 'Тридцать сезонов на Литейном: творческий вечер народного артиста РФ Дмитрия Корнилова',
      summary: 'В декабрьской афише артист выйдет в «Маскараде», «Вишнёвом саде», «Старшем сыне» и премьерных «Черновиках» на Малой сцене.',
      playId: 'p4',
      showId: 's7',
      body: [
        'Народный артист РФ Дмитрий Корнилов отмечает тридцатый сезон службы в труппе «Драмы на Литейном». К юбилейной дате приурочен специальный блок показов его знаковых спектаклей.',
        'После показа «Старшего сына» 7 декабря состоится открытый разговор со зрителями в фойе Основной сцены.'
      ]
    },
    {
      id: 'j5',
      featured: false,
      rubric: 'Гастроли',
      date: '11 ноября 2026',
      title: '«Три зимы» приглашены в основную программу весеннего фестиваля камерных театров',
      summary: 'Постановка Ивана Захарова на Малой сцене вошла в шорт-лист экспертного совета. В Петербурге спектакль покажут 5 и 12 декабря.',
      playId: 'p5',
      showId: 's3',
      body: [
        'Камерная драма «Три зимы» в постановке Ивана Захарова получила приглашение на весенний фестиваль в Нижнем Новгороде. Эксперты отметили ансамблевую работу Елены Соболевой, Ольги Черновой, Павла Стрельцова и Дарьи Морозовой.',
        'На Малой сцене всего 140 мест, поэтому театр рекомендует проверять наличие билетов заранее.'
      ]
    }
  ];

  // Zone configuration for the bileter.ru interactive hall map
  const ZONES = [
    { id: 'parterre', label: 'Партер', mult: 2.0, color: '#d13631' },
    { id: 'amphitheater', label: 'Амфитеатр', mult: 1.45, color: '#d6a863' },
    { id: 'beletage', label: 'Бельэтаж', mult: 1.0, color: '#6ba8cc' },
    { id: 'box', label: 'Ложа', mult: 2.4, color: '#b87ec2' }
  ];

  // Runtime state
  const state = {
    heroDay: 'today',
    playbill: {
      day: 'all',
      stage: 'all',
      genre: 'all',
      premieresOnly: false,
      query: ''
    },
    repertoireStage: 'all',
    troupeFilter: 'all',
    troupeQuery: '',
    selectedActorId: ACTORS[0].id,
    activeModalId: null,
    lastFocusedEl: null,
    ticket: {
      showId: SHOWS[0].id,
      zoneFilter: 'all',
      selectedSeatIds: []
    }
  };

  // Build deterministic seat inventories per show (so each show has unique free/taken seats and persists user bookings)
  const seatInventories = new Map();

  function roundTo50(num) {
    return Math.round(num / 50) * 50;
  }

  function createSeatInventoryForShow(show) {
    const seats = [];
    const zonePrices = {};
    ZONES.forEach((z) => {
      zonePrices[z.id] = roundTo50(show.priceBase * z.mult);
    });

    function isTaken(indexHash) {
      const val = (indexHash * 37 + show.seed * 13) % 100;
      return val < 44; // realistic ~44% booked seats on bileter.ru
    }

    // Left Box (4 seats)
    for (let s = 1; s <= 4; s += 1) {
      seats.push({
        id: `BL-${s}`,
        zone: 'box',
        zoneLabel: 'Левая ложа',
        rowLabel: 'Ложа А',
        number: s,
        price: zonePrices.box,
        taken: isTaken(100 + s * 7)
      });
    }

    // Right Box (4 seats)
    for (let s = 1; s <= 4; s += 1) {
      seats.push({
        id: `BR-${s}`,
        zone: 'box',
        zoneLabel: 'Правая ложа',
        rowLabel: 'Ложа Б',
        number: s,
        price: zonePrices.box,
        taken: isTaken(200 + s * 11)
      });
    }

    // Parterre Rows 1-4, 10 seats each
    for (let r = 1; r <= 4; r += 1) {
      for (let s = 1; s <= 10; s += 1) {
        seats.push({
          id: `P-${r}-${s}`,
          zone: 'parterre',
          zoneLabel: 'Партер',
          row: r,
          rowLabel: `Ряд ${r}`,
          number: s,
          price: zonePrices.parterre,
          taken: isTaken(r * 23 + s * 5)
        });
      }
    }

    // Amphitheater Rows 5-6, 10 seats each
    for (let r = 5; r <= 6; r += 1) {
      for (let s = 1; s <= 10; s += 1) {
        seats.push({
          id: `A-${r}-${s}`,
          zone: 'amphitheater',
          zoneLabel: 'Амфитеатр',
          row: r,
          rowLabel: `Ряд ${r}`,
          number: s,
          price: zonePrices.amphitheater,
          taken: isTaken(r * 31 + s * 9)
        });
      }
    }

    // Beletage Row 1, 10 seats
    for (let s = 1; s <= 10; s += 1) {
      seats.push({
        id: `B-1-${s}`,
        zone: 'beletage',
        zoneLabel: 'Бельэтаж',
        row: 1,
        rowLabel: 'Ряд 1',
        number: s,
        price: zonePrices.beletage,
        taken: isTaken(400 + s * 17)
      });
    }

    return { seats, zonePrices };
  }

  SHOWS.forEach((show) => {
    seatInventories.set(show.id, createSeatInventoryForShow(show));
  });

  // Helpers
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRub(amount) {
    return `${new Intl.NumberFormat('ru-RU').format(amount)} ₽`;
  }

  function pluralize(count, one, few, many) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return `${count} ${one}`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} ${few}`;
    return `${count} ${many}`;
  }

  function getPlayById(id) {
    return PLAYS.find((p) => p.id === id) || PLAYS[0];
  }

  function getActorById(id) {
    return ACTORS.find((a) => a.id === id) || ACTORS[0];
  }

  function getShowById(id) {
    return SHOWS.find((s) => s.id === id) || SHOWS[0];
  }

  function getShowsForPlay(playId) {
    return SHOWS.filter((s) => s.playId === playId);
  }

  function getPlaysForActor(actorId) {
    const results = [];
    PLAYS.forEach((play) => {
      const castEntry = play.cast.find((c) => c.actorId === actorId);
      if (castEntry) {
        results.push({ play, role: castEntry.role });
      }
    });
    return results;
  }

  function getShowAvailability(showId) {
    const inv = seatInventories.get(showId);
    const total = inv.seats.length;
    const freeSeats = inv.seats.filter((s) => !s.taken);
    const minPrice = freeSeats.length
      ? Math.min(...freeSeats.map((s) => s.price))
      : inv.zonePrices.beletage;
    return {
      total,
      free: freeSeats.length,
      ratio: Math.round((freeSeats.length / total) * 100),
      minPrice,
      isLow: freeSeats.length <= 28
    };
  }

  // ========================================================================
  // RENDER: HERO LIVE SCHEDULE
  // ========================================================================

  function renderHeroShows() {
    const container = document.getElementById('hero-shows-list');
    const caption = document.getElementById('hero-schedule-caption');
    if (!container) return;

    const captionMap = {
      today: 'Пятница, 5 декабря · Прямая проверка мест',
      tomorrow: 'Суббота, 6 декабря · Прямая проверка мест',
      weekend: 'Воскресенье, 7–8 декабря · Прямая проверка мест'
    };
    if (caption) {
      caption.textContent = captionMap[state.heroDay] || '';
    }

    const dayShows = SHOWS.filter((s) => s.dayGroup === state.heroDay);
    container.innerHTML = dayShows
      .map((show) => {
        const play = getPlayById(show.playId);
        const avail = getShowAvailability(show.id);
        return `
          <article class="hero-show-item">
            <div class="hero-show-time">
              <span class="hero-show-clock">${escapeHtml(show.time)}</span>
              <span class="hero-show-date">${escapeHtml(show.dateLabel)}</span>
            </div>
            <div class="hero-show-meta">
              <button type="button" class="hero-show-title-btn" data-open-play="${play.id}">
                ${escapeHtml(play.title)}
              </button>
              <div class="hero-show-details">
                <span>${escapeHtml(play.stage)}</span>
                <span>${escapeHtml(play.age)}</span>
                <span class="hero-show-seats ${avail.isLow ? 'is-low' : ''}">
                  ${escapeHtml(pluralize(avail.free, 'место', 'места', 'мест'))}
                </span>
              </div>
            </div>
            <div class="hero-show-cta">
              <span class="hero-show-price">от ${formatRub(avail.minPrice)}</span>
              <button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${show.id}">
                Выбрать места
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ========================================================================
  // RENDER: FILTERABLE PLAYBILL
  // ========================================================================

  function matchesPlaybillSearch(play, query) {
    if (!query) return true;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const castNames = play.cast
      .map((c) => {
        const actor = getActorById(c.actorId);
        return `${actor.name} ${c.role}`;
      })
      .join(' ');
    const haystack = [
      play.title,
      play.author,
      play.director,
      play.stage,
      play.genre,
      castNames
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }

  function renderPlaybill() {
    const listEl = document.getElementById('playbill-list');
    const counterEl = document.getElementById('playbill-counter');
    const resetBtn = document.getElementById('playbill-reset');
    const clearSearchBtn = document.getElementById('playbill-search-clear');
    if (!listEl) return;

    const { day, stage, genre, premieresOnly, query } = state.playbill;
    const hasFilters =
      day !== 'all' || stage !== 'all' || genre !== 'all' || premieresOnly || query.trim() !== '';

    if (resetBtn) resetBtn.hidden = !hasFilters;
    if (clearSearchBtn) clearSearchBtn.hidden = query.trim() === '';

    const filtered = SHOWS.filter((show) => {
      const play = getPlayById(show.playId);
      if (day !== 'all' && show.dayGroup !== day) return false;
      if (stage !== 'all' && play.stage !== stage) return false;
      if (genre !== 'all' && play.genre !== genre) return false;
      if (premieresOnly && !play.isPremiere) return false;
      if (!matchesPlaybillSearch(play, query)) return false;
      return true;
    });

    if (counterEl) {
      counterEl.textContent = `Найдено: ${pluralize(filtered.length, 'показ', 'показа', 'показов')}`;
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state">
          <p class="empty-state-title">По выбранным параметрам показов нет</p>
          <p class="empty-state-desc">
            Попробуйте снять часть фильтров, выбрать другую сцену или изменить поисковый запрос.
          </p>
          <button type="button" class="btn btn-outline" id="empty-reset-btn">Сбросить все фильтры</button>
        </div>
      `;
      const emptyReset = document.getElementById('empty-reset-btn');
      if (emptyReset) {
        emptyReset.addEventListener('click', resetPlaybillFilters);
      }
      return;
    }

    listEl.innerHTML = filtered
      .map((show) => {
        const play = getPlayById(show.playId);
        const avail = getShowAvailability(show.id);
        const leadActors = play.cast.slice(0, 3);

        return `
          <article class="playbill-row">
            <div class="pb-date-col">
              <span class="pb-day">${escapeHtml(show.dateLabel)}</span>
              <span class="pb-weekday">${escapeHtml(show.weekday)}</span>
              <span class="pb-time">${escapeHtml(show.time)}</span>
            </div>

            <div class="pb-main-col">
              <div class="pb-badges">
                ${play.isPremiere ? '<span class="badge badge-premiere">Премьера</span>' : ''}
                ${play.pushkinCard ? '<span class="badge badge-pushkin">Пушкинская карта</span>' : ''}
                <span class="badge">${escapeHtml(play.age)}</span>
              </div>
              <button type="button" class="pb-title-btn" data-open-play="${play.id}">
                ${escapeHtml(play.title)}
              </button>
              <p class="pb-credits">${escapeHtml(play.author)} · Режиссёр: ${escapeHtml(play.director)}</p>
              <div class="pb-cast-inline" aria-label="Артисты в спектакле">
                ${leadActors
                  .map((c) => {
                    const actor = getActorById(c.actorId);
                    return `<button type="button" class="inline-actor-btn" data-open-actor="${actor.id}">${escapeHtml(actor.name)}</button>`;
                  })
                  .join('')}
              </div>
            </div>

            <div class="pb-stage-col">
              <span class="pb-stage-name">${escapeHtml(play.stage)}</span>
              <span class="pb-genre-meta">${escapeHtml(play.genre)}</span>
              <span class="pb-genre-meta">${escapeHtml(play.duration)}</span>
            </div>

            <div class="pb-avail-col">
              <span class="avail-text ${avail.isLow ? 'is-low' : ''}">
                ${escapeHtml(pluralize(avail.free, 'свободное место', 'свободных места', 'свободных мест'))}
              </span>
              <div class="avail-meter" aria-hidden="true">
                <div class="avail-meter-fill ${avail.isLow ? 'is-low' : ''}" style="width: ${avail.ratio}%"></div>
              </div>
              <span class="pb-price-hint">от ${formatRub(avail.minPrice)} · ${escapeHtml(show.bileterCode)}</span>
            </div>

            <div class="pb-actions-col">
              <button type="button" class="btn btn-ghost btn-compact" data-open-play="${play.id}">
                Состав
              </button>
              <button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${show.id}">
                Билеты
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function resetPlaybillFilters() {
    state.playbill = {
      day: 'all',
      stage: 'all',
      genre: 'all',
      premieresOnly: false,
      query: ''
    };
    const searchInput = document.getElementById('playbill-search');
    const headerInput = document.getElementById('header-search-input');
    const genreSelect = document.getElementById('genre-select');
    const premBtn = document.getElementById('premiere-toggle');

    if (searchInput) searchInput.value = '';
    if (headerInput) headerInput.value = '';
    if (genreSelect) genreSelect.value = 'all';
    if (premBtn) premBtn.setAttribute('aria-pressed', 'false');

    document.querySelectorAll('[data-filter-day]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.filterDay === 'all');
    });
    document.querySelectorAll('[data-filter-stage]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.filterStage === 'all');
    });

    renderPlaybill();
  }

  // ========================================================================
  // RENDER: REPERTOIRE (LINKED PLAYS <-> ACTORS)
  // ========================================================================

  function renderRepertoire() {
    const layout = document.getElementById('repertoire-layout');
    const counter = document.getElementById('repertoire-counter');
    if (!layout) return;

    const plays = PLAYS.filter((p) => {
      if (state.repertoireStage === 'all') return true;
      return p.stage === state.repertoireStage;
    });

    if (counter) {
      counter.textContent = `${pluralize(plays.length, 'постановка', 'постановки', 'постановок')} в текущем блоке (из 52 в базе театра)`;
    }

    layout.innerHTML = plays
      .map((play, idx) => {
        const shows = getShowsForPlay(play.id);
        const nearest = shows[0];
        const isFeatured = idx === 0 && state.repertoireStage === 'all';
        const nextDateText = nearest
          ? `Ближайший показ: ${nearest.dateLabel}, ${nearest.time}`
          : 'Даты уточняются в кассе';

        return `
          <article class="play-card ${isFeatured ? 'is-featured' : ''}">
            <div class="play-card-media">
              <img
                src="${escapeHtml(play.image)}"
                alt="Сцена из спектакля «${escapeHtml(play.title)}»"
                style="object-position: ${escapeHtml(play.imagePos)}"
              >
              <div class="play-card-media-meta">
                <span class="play-stage-tag">${escapeHtml(play.stage)}</span>
                <span class="play-age-tag">${escapeHtml(play.age)}</span>
              </div>
            </div>

            <div class="play-card-body">
              <div class="play-card-top">
                <div class="pb-badges">
                  ${play.isPremiere ? '<span class="badge badge-premiere">Премьера</span>' : ''}
                  <span class="badge">${escapeHtml(play.genre)}</span>
                  <span class="badge">${escapeHtml(play.duration)}</span>
                </div>
                <p class="play-card-author">${escapeHtml(play.author)}</p>
                <h3 class="play-card-title">${escapeHtml(play.title)}</h3>
                <p class="play-card-director">Режиссёр: ${escapeHtml(play.director)}</p>
              </div>

              <p class="play-card-synopsis">${escapeHtml(play.synopsis)}</p>

              <div class="play-cast-block">
                <span class="play-cast-label">Действующие лица и исполнители (нажмите на артиста)</span>
                <div class="play-cast-pills">
                  ${play.cast
                    .map((entry) => {
                      const actor = getActorById(entry.actorId);
                      return `
                        <button type="button" class="actor-pill" data-open-actor="${actor.id}">
                          ${escapeHtml(actor.name)}
                          <span class="actor-pill-role">· ${escapeHtml(entry.role)}</span>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </div>

              <div class="play-card-footer">
                <span class="play-next-date">${escapeHtml(nextDateText)}</span>
                <div class="play-card-actions">
                  <button type="button" class="btn btn-outline btn-compact" data-open-play="${play.id}">
                    Состав и даты
                  </button>
                  ${
                    nearest
                      ? `<button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${nearest.id}">Билеты</button>`
                      : ''
                  }
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ========================================================================
  // RENDER: TROUPE & ROLES EXPLORER
  // ========================================================================

  function renderTroupe() {
    const indexEl = document.getElementById('troupe-index');
    const counterEl = document.getElementById('troupe-counter');
    if (!indexEl) return;

    const q = state.troupeQuery.trim().toLowerCase();
    const filtered = ACTORS.filter((actor) => {
      if (state.troupeFilter === 'honored' && !actor.isHonored) return false;
      if (
        (state.troupeFilter === 'Основная сцена' || state.troupeFilter === 'Новая сцена') &&
        actor.primaryStage !== state.troupeFilter
      ) {
        return false;
      }
      if (q) {
        const roles = getPlaysForActor(actor.id)
          .map((item) => `${item.play.title} ${item.role}`)
          .join(' ');
        const haystack = `${actor.name} ${actor.rank} ${actor.primaryStage} ${roles}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (counterEl) {
      counterEl.textContent = `${pluralize(filtered.length, 'артист', 'артиста', 'артистов')} в выборке (из 94 в труппе)`;
    }

    if (filtered.length === 0) {
      indexEl.innerHTML = `
        <div class="empty-state">
          <p class="empty-state-title">Артисты не найдены</p>
          <p class="empty-state-desc">Попробуйте изменить имя артиста, роль или снять фильтр сцены.</p>
        </div>
      `;
      return;
    }

    if (!filtered.some((a) => a.id === state.selectedActorId)) {
      state.selectedActorId = filtered[0].id;
    }

    indexEl.innerHTML = filtered
      .map((actor) => {
        const roles = getPlaysForActor(actor.id);
        const isSelected = actor.id === state.selectedActorId;
        return `
          <button
            type="button"
            class="troupe-row ${isSelected ? 'is-selected' : ''}"
            role="listitem"
            data-select-actor="${actor.id}"
            aria-pressed="${isSelected ? 'true' : 'false'}"
          >
            <span class="actor-monogram" aria-hidden="true">${escapeHtml(actor.monogram)}</span>
            <span class="troupe-row-info">
              <span class="troupe-row-name">${escapeHtml(actor.name)}</span>
              <span class="troupe-row-rank">${escapeHtml(actor.rank)} · ${escapeHtml(actor.primaryStage)}</span>
            </span>
            <span class="troupe-row-count">${escapeHtml(pluralize(roles.length, 'роль', 'роли', 'ролей'))}</span>
          </button>
        `;
      })
      .join('');

    renderTroupeSpotlight();
  }

  function renderTroupeSpotlight() {
    const spotEl = document.getElementById('troupe-spotlight');
    if (!spotEl) return;

    const actor = getActorById(state.selectedActorId);
    const roles = getPlaysForActor(actor.id);
    const actorShows = SHOWS.filter((show) => roles.some((r) => r.play.id === show.playId)).slice(0, 2);

    spotEl.innerHTML = `
      <div class="spotlight-head">
        <div>
          <p class="spotlight-rank">${escapeHtml(actor.rank)}</p>
          <h3 class="spotlight-name">${escapeHtml(actor.name)}</h3>
        </div>
        <span class="spotlight-since">В труппе с ${actor.sinceYear} г.</span>
      </div>

      <p class="spotlight-bio">${escapeHtml(actor.bio)}</p>

      <div>
        <p class="spotlight-subhead">Роли в текущем репертуаре</p>
        <div class="spotlight-roles">
          ${roles
            .map(
              (entry) => `
              <button type="button" class="role-link-card" data-open-play="${entry.play.id}">
                <span>
                  <span class="role-link-play">${escapeHtml(entry.play.title)}</span>
                  <span class="role-link-char">${escapeHtml(entry.role)}</span>
                </span>
                <span class="role-link-stage">${escapeHtml(entry.play.stage)}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="spotlight-actions">
        <button type="button" class="btn btn-outline btn-compact" data-open-actor="${actor.id}">
          Полное досье артиста
        </button>
        ${
          actorShows[0]
            ? `<button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${actorShows[0].id}">
                Билеты на ближайший выход (${escapeHtml(actorShows[0].dateLabel)})
              </button>`
            : ''
        }
      </div>
    `;
  }

  // ========================================================================
  // RENDER: EDITORIAL JOURNAL / CHRONICLE
  // ========================================================================

  function renderJournal() {
    const spread = document.getElementById('journal-spread');
    if (!spread) return;

    const lead = JOURNAL.find((item) => item.featured) || JOURNAL[0];
    const dispatches = JOURNAL.filter((item) => item.id !== lead.id);

    spread.innerHTML = `
      <article class="journal-lead">
        <div class="journal-lead-media">
          <img
            src="${escapeHtml(lead.image)}"
            alt="${escapeHtml(lead.title)}"
          >
        </div>
        <div class="journal-lead-body">
          <div class="journal-meta">
            <span>${escapeHtml(lead.rubric)}</span>
            <span class="journal-date">${escapeHtml(lead.date)}</span>
          </div>
          <h3 class="journal-lead-title">${escapeHtml(lead.title)}</h3>
          <p class="journal-lead-excerpt">${escapeHtml(lead.summary)}</p>
          <div class="journal-lead-foot">
            <button type="button" class="btn btn-outline btn-compact" data-open-article="${lead.id}">
              Читать материал
            </button>
            <button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${lead.showId}">
              Проверить места на премьеру
            </button>
          </div>
        </div>
      </article>

      <div class="journal-rail">
        ${dispatches
          .map(
            (item) => `
            <article class="journal-dispatch">
              <div class="journal-meta">
                <span>${escapeHtml(item.rubric)}</span>
                <span class="journal-date">${escapeHtml(item.date)}</span>
              </div>
              <button type="button" class="journal-dispatch-btn" data-open-article="${item.id}">
                ${escapeHtml(item.title)}
              </button>
              <p class="journal-dispatch-summary">${escapeHtml(item.summary)}</p>
            </article>
          `
          )
          .join('')}
      </div>
    `;
  }

  // ========================================================================
  // MODAL ENGINE
  // ========================================================================

  function openModal(modalId) {
    if (state.activeModalId && state.activeModalId !== modalId) {
      const prev = document.getElementById(state.activeModalId);
      if (prev) prev.hidden = true;
    } else if (!state.activeModalId) {
      state.lastFocusedEl = document.activeElement;
    }

    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    state.activeModalId = modalId;
    document.body.classList.add('modal-open');

    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeActiveModal() {
    if (!state.activeModalId) return;
    const modal = document.getElementById(state.activeModalId);
    if (modal) modal.hidden = true;
    state.activeModalId = null;
    document.body.classList.remove('modal-open');

    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
    state.lastFocusedEl = null;
  }

  // PLAY DOSSIER MODAL
  function openPlayModal(playId) {
    const play = getPlayById(playId);
    const shows = getShowsForPlay(play.id);

    document.getElementById('play-modal-kicker').textContent = `${play.stage} · ${play.genre} · ${play.age}`;
    document.getElementById('play-modal-title').textContent = play.title;

    const body = document.getElementById('play-modal-body');
    body.innerHTML = `
      <div class="dossier-hero">
        <div class="dossier-poster">
          <img
            src="${escapeHtml(play.image)}"
            alt="Кадр из спектакля «${escapeHtml(play.title)}»"
            style="object-position: ${escapeHtml(play.imagePos)}"
          >
        </div>
        <div>
          <p class="spotlight-bio">${escapeHtml(play.synopsis)}</p>
          <dl class="dossier-facts">
            <div><dt>Автор</dt><dd>${escapeHtml(play.author)}</dd></div>
            <div><dt>Режиссёр</dt><dd>${escapeHtml(play.director)}</dd></div>
            <div><dt>Художник</dt><dd>${escapeHtml(play.designer)}</dd></div>
            <div><dt>Композитор</dt><dd>${escapeHtml(play.composer)}</dd></div>
            <div><dt>Продолжительность</dt><dd>${escapeHtml(play.duration)}</dd></div>
            <div><dt>Пушкинская карта</dt><dd>${play.pushkinCard ? 'Действует' : 'Не участвует (18+)'}</dd></div>
          </dl>
        </div>
      </div>

      <div>
        <p class="dossier-section-title">Состав исполнителей (нажмите на артиста, чтобы открыть досье)</p>
        <div class="dossier-cast-grid">
          ${play.cast
            .map((entry) => {
              const actor = getActorById(entry.actorId);
              return `
                <button type="button" class="role-link-card" data-open-actor="${actor.id}">
                  <span>
                    <span class="role-link-play">${escapeHtml(actor.name)}</span>
                    <span class="role-link-char">${escapeHtml(entry.role)}</span>
                  </span>
                  <span class="role-link-stage">${escapeHtml(actor.rank)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>

      <div>
        <p class="dossier-section-title">Ближайшие показы и наличие мест bileter.ru</p>
        <div class="dossier-shows-list">
          ${shows
            .map((show) => {
              const avail = getShowAvailability(show.id);
              return `
                <div class="dossier-show-row">
                  <div>
                    <strong>${escapeHtml(show.dateLabel)} (${escapeHtml(show.weekday)}), ${escapeHtml(show.time)}</strong>
                    <div class="pb-price-hint">
                      ${escapeHtml(pluralize(avail.free, 'место свободно', 'места свободно', 'мест свободно'))} · от ${formatRub(avail.minPrice)}
                    </div>
                  </div>
                  <button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${show.id}">
                    Выбрать места на bileter.ru
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    openModal('play-modal');
  }

  // ACTOR DOSSIER MODAL
  function openActorModal(actorId) {
    const actor = getActorById(actorId);
    const roles = getPlaysForActor(actor.id);
    const actorShows = SHOWS.filter((show) => roles.some((r) => r.play.id === show.playId));

    state.selectedActorId = actor.id;
    renderTroupe();

    document.getElementById('actor-modal-kicker').textContent = `${actor.rank} · В труппе с ${actor.sinceYear} г.`;
    document.getElementById('actor-modal-title').textContent = actor.name;

    const body = document.getElementById('actor-modal-body');
    body.innerHTML = `
      <div>
        <p class="spotlight-bio">${escapeHtml(actor.bio)}</p>
        <dl class="dossier-facts">
          <div><dt>Основная площадка</dt><dd>${escapeHtml(actor.primaryStage)}</dd></div>
          <div><dt>Награды и премии</dt><dd>${escapeHtml(actor.awards)}</dd></div>
        </dl>
      </div>

      <div>
        <p class="dossier-section-title">Занят в спектаклях (нажмите на спектакль)</p>
        <div class="spotlight-roles">
          ${roles
            .map(
              (entry) => `
              <button type="button" class="role-link-card" data-open-play="${entry.play.id}">
                <span>
                  <span class="role-link-play">${escapeHtml(entry.play.title)}</span>
                  <span class="role-link-char">Роль: ${escapeHtml(entry.role)}</span>
                </span>
                <span class="role-link-stage">${escapeHtml(entry.play.stage)}</span>
              </button>
            `
            )
            .join('')}
        </div>
      </div>

      <div>
        <p class="dossier-section-title">Ближайшие выходы на сцену в декабре</p>
        <div class="dossier-shows-list">
          ${actorShows
            .map((show) => {
              const play = getPlayById(show.playId);
              const roleEntry = play.cast.find((c) => c.actorId === actor.id);
              const avail = getShowAvailability(show.id);
              return `
                <div class="dossier-show-row">
                  <div>
                    <strong>${escapeHtml(show.dateLabel)}, ${escapeHtml(show.time)} — «${escapeHtml(play.title)}»</strong>
                    <div class="pb-price-hint">
                      ${escapeHtml(roleEntry ? roleEntry.role : '')} · ${escapeHtml(pluralize(avail.free, 'место', 'места', 'мест'))}
                    </div>
                  </div>
                  <button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${show.id}">
                    Билеты
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    `;

    openModal('actor-modal');
  }

  // ARTICLE MODAL
  function openArticleModal(articleId) {
    const article = JOURNAL.find((item) => item.id === articleId) || JOURNAL[0];
    document.getElementById('article-modal-kicker').textContent = `${article.rubric} · ${article.date}`;
    document.getElementById('article-modal-title').textContent = article.title;

    const body = document.getElementById('article-modal-body');
    body.innerHTML = `
      ${article.body.map((paragraph) => `<p class="spotlight-bio">${escapeHtml(paragraph)}</p>`).join('')}
      <div class="spotlight-actions">
        <button type="button" class="btn btn-outline btn-compact" data-open-play="${article.playId}">
          Открыть спектакль
        </button>
        <button type="button" class="btn btn-crimson btn-compact" data-open-tickets="${article.showId}">
          Выбрать места на bileter.ru
        </button>
      </div>
    `;

    openModal('article-modal');
  }

  // ========================================================================
  // INTERACTIVE BILETER.RU SEAT-CHECK & TICKET MODAL
  // ========================================================================

  function openTicketModal(showId) {
    const show = getShowById(showId);
    state.ticket.showId = show.id;
    state.ticket.zoneFilter = 'all';
    state.ticket.selectedSeatIds = [];

    const conf = document.getElementById('checkout-confirmation');
    const form = document.getElementById('checkout-form');
    const err = document.getElementById('checkout-error');
    if (conf) conf.hidden = true;
    if (form) form.hidden = false;
    if (err) err.hidden = true;

    renderTicketModal();
    openModal('ticket-modal');
  }

  function renderTicketModal() {
    const show = getShowById(state.ticket.showId);
    const play = getPlayById(show.playId);
    const inv = seatInventories.get(show.id);
    const avail = getShowAvailability(show.id);
    const siblingShows = getShowsForPlay(play.id);

    document.getElementById('ticket-modal-kicker').textContent =
      `bileter.ru · Сеанс ${show.bileterCode} · ${play.stage}`;
    document.getElementById('ticket-modal-title').textContent = play.title;

    // Session switcher bar
    const sessionBar = document.getElementById('ticket-session-bar');
    sessionBar.innerHTML = siblingShows
      .map((s) => {
        const sAvail = getShowAvailability(s.id);
        const active = s.id === show.id;
        return `
          <button
            type="button"
            class="session-pill ${active ? 'is-active' : ''}"
            data-switch-session="${s.id}"
            aria-pressed="${active ? 'true' : 'false'}"
          >
            ${escapeHtml(s.dateLabel)}, ${escapeHtml(s.time)} · ${sAvail.free} мест
          </button>
        `;
      })
      .join('');

    // Zone legend / filter
    const zoneLegend = document.getElementById('zone-legend');
    zoneLegend.innerHTML = ZONES.map((z) => {
      const zoneFree = inv.seats.filter((s) => s.zone === z.id && !s.taken).length;
      const active = state.ticket.zoneFilter === z.id;
      return `
        <button
          type="button"
          class="zone-btn ${active ? 'is-active' : ''}"
          data-zone-filter="${z.id}"
          aria-pressed="${active ? 'true' : 'false'}"
        >
          <span class="zone-btn-top">
            <span class="zone-dot" style="background-color: ${z.color}" aria-hidden="true"></span>
            <span>${escapeHtml(z.label)}</span>
          </span>
          <span class="zone-btn-price">${formatRub(inv.zonePrices[z.id])} · ${zoneFree} св.</span>
        </button>
      `;
    }).join('');

    // Build clickable hall map
    const hallMap = document.getElementById('hall-map');
    const leftBoxSeats = inv.seats.filter((s) => s.id.startsWith('BL-'));
    const rightBoxSeats = inv.seats.filter((s) => s.id.startsWith('BR-'));
    const parterreRows = [1, 2, 3, 4];
    const amphiRows = [5, 6];
    const beletageSeats = inv.seats.filter((s) => s.zone === 'beletage');

    function renderSeatButton(seat) {
      const isSelected = state.ticket.selectedSeatIds.includes(seat.id);
      const isDimmed =
        state.ticket.zoneFilter !== 'all' &&
        seat.zone !== state.ticket.zoneFilter &&
        !isSelected;
      const statusLabel = seat.taken
        ? 'Занято'
        : isSelected
          ? 'Выбрано'
          : 'Свободно';
      const aria = `${seat.zoneLabel}, ${seat.rowLabel}, место ${seat.number}, ${formatRub(seat.price)}, ${statusLabel}`;

      return `
        <button
          type="button"
          class="seat-btn ${seat.taken ? 'is-taken' : ''} ${isSelected ? 'is-selected' : ''} ${isDimmed ? 'is-dimmed' : ''}"
          data-seat-id="${seat.id}"
          data-zone="${seat.zone}"
          ${seat.taken ? 'disabled' : ''}
          aria-pressed="${isSelected ? 'true' : 'false'}"
          aria-label="${escapeHtml(aria)}"
          title="${escapeHtml(aria)}"
        >${seat.number}</button>
      `;
    }

    function renderRowHtml(rowNumber, seatsInRow) {
      const leftHalf = seatsInRow.slice(0, 5).map(renderSeatButton).join('');
      const rightHalf = seatsInRow.slice(5).map(renderSeatButton).join('');
      return `
        <div class="hall-row">
          <span class="row-num" aria-hidden="true">${rowNumber}</span>
          <div class="row-seats">
            ${leftHalf}
            <span class="seat-aisle" aria-hidden="true"></span>
            ${rightHalf}
          </div>
        </div>
      `;
    }

    hallMap.innerHTML = `
      <div class="hall-box-col" aria-label="Левая ложа бенуара">
        <span class="hall-zone-caption">Ложа А</span>
        <div class="hall-box-seats">
          ${leftBoxSeats.map(renderSeatButton).join('')}
        </div>
      </div>

      <div class="hall-center-sections">
        <div class="hall-section-block" aria-label="Партер">
          <div class="hall-section-title">
            <span>Партер · ряды 1–4</span>
            <span>${formatRub(inv.zonePrices.parterre)}</span>
          </div>
          ${parterreRows
            .map((r) => renderRowHtml(r, inv.seats.filter((s) => s.zone === 'parterre' && s.row === r)))
            .join('')}
        </div>

        <div class="hall-section-block" aria-label="Амфитеатр">
          <div class="hall-section-title">
            <span>Амфитеатр · ряды 5–6</span>
            <span>${formatRub(inv.zonePrices.amphitheater)}</span>
          </div>
          ${amphiRows
            .map((r) => renderRowHtml(r, inv.seats.filter((s) => s.zone === 'amphitheater' && s.row === r)))
            .join('')}
        </div>

        <div class="hall-section-block" aria-label="Бельэтаж">
          <div class="hall-section-title">
            <span>Бельэтаж · 1 ряд</span>
            <span>${formatRub(inv.zonePrices.beletage)}</span>
          </div>
          ${renderRowHtml(1, beletageSeats)}
        </div>
      </div>

      <div class="hall-box-col" aria-label="Правая ложа бенуара">
        <span class="hall-zone-caption">Ложа Б</span>
        <div class="hall-box-seats">
          ${rightBoxSeats.map(renderSeatButton).join('')}
        </div>
      </div>
    `;

    // Summary Pane
    document.getElementById('summary-availability').textContent =
      `Свободно ${avail.free} из ${avail.total}`;

    document.getElementById('summary-show-info').innerHTML = `
      <span class="summary-show-name">${escapeHtml(play.title)}</span>
      <span class="summary-show-meta">${escapeHtml(show.dateLabel)} (${escapeHtml(show.weekday)}) · ${escapeHtml(show.time)}</span>
      <span class="summary-show-meta">${escapeHtml(play.stage)} · ${escapeHtml(play.age)}</span>
    `;

    const selectedSeats = state.ticket.selectedSeatIds
      .map((id) => inv.seats.find((s) => s.id === id))
      .filter(Boolean);

    const listEl = document.getElementById('selected-seats-list');
    const clearBtn = document.getElementById('clear-seats-btn');
    clearBtn.hidden = selectedSeats.length === 0;

    if (selectedSeats.length === 0) {
      listEl.innerHTML = `<li class="selected-seat-empty">Нажмите на свободные места на схеме зала (до 6 билетов в заказе)</li>`;
    } else {
      listEl.innerHTML = selectedSeats
        .map(
          (seat) => `
          <li class="selected-seat-item">
            <span>${escapeHtml(seat.zoneLabel)} · ${escapeHtml(seat.rowLabel)}, м. ${seat.number}</span>
            <strong class="selected-seat-price">${formatRub(seat.price)}</strong>
            <button type="button" class="remove-seat-btn" data-remove-seat="${seat.id}" aria-label="Удалить место ${seat.number}">×</button>
          </li>
        `
        )
        .join('');
    }

    const totalAmount = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);
    document.getElementById('summary-count').textContent = String(selectedSeats.length);
    document.getElementById('summary-total').textContent = formatRub(totalAmount);

    const submitBtn = document.getElementById('checkout-submit');
    submitBtn.disabled = selectedSeats.length === 0;

    const pushkinCheck = document.getElementById('pushkin-card-toggle');
    if (pushkinCheck) {
      pushkinCheck.disabled = !play.pushkinCard;
      if (!play.pushkinCard) pushkinCheck.checked = false;
    }
  }

  function toggleSeatSelection(seatId) {
    const inv = seatInventories.get(state.ticket.showId);
    const seat = inv.seats.find((s) => s.id === seatId);
    if (!seat || seat.taken) return;

    const idx = state.ticket.selectedSeatIds.indexOf(seatId);
    const readout = document.getElementById('seat-hover-readout');

    if (idx !== -1) {
      state.ticket.selectedSeatIds.splice(idx, 1);
    } else {
      if (state.ticket.selectedSeatIds.length >= 6) {
        if (readout) {
          readout.textContent = 'В одном заказе bileter.ru можно выбрать не более 6 мест';
        }
        return;
      }
      state.ticket.selectedSeatIds.push(seatId);
    }

    renderTicketModal();
  }

  // ========================================================================
  // EVENT WIRING
  // ========================================================================

  function bindEvents() {
    // Global click delegation
    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const openTicketsBtn = target.closest('[data-open-tickets]');
      if (openTicketsBtn) {
        openTicketModal(openTicketsBtn.dataset.openTickets);
        closeMobileDrawer();
        return;
      }

      const openPlayBtn = target.closest('[data-open-play]');
      if (openPlayBtn) {
        openPlayModal(openPlayBtn.dataset.openPlay);
        return;
      }

      const openActorBtn = target.closest('[data-open-actor]');
      if (openActorBtn) {
        openActorModal(openActorBtn.dataset.openActor);
        return;
      }

      const openArticleBtn = target.closest('[data-open-article]');
      if (openArticleBtn) {
        openArticleModal(openArticleBtn.dataset.openArticle);
        return;
      }

      const selectActorBtn = target.closest('[data-select-actor]');
      if (selectActorBtn) {
        state.selectedActorId = selectActorBtn.dataset.selectActor;
        renderTroupe();
        return;
      }

      const closeModalEl = target.closest('[data-close-modal]');
      if (closeModalEl) {
        closeActiveModal();
        return;
      }

      const heroDayBtn = target.closest('[data-hero-day]');
      if (heroDayBtn) {
        state.heroDay = heroDayBtn.dataset.heroDay;
        document.querySelectorAll('[data-hero-day]').forEach((btn) => {
          const active = btn.dataset.heroDay === state.heroDay;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        renderHeroShows();
        return;
      }

      const filterDayBtn = target.closest('[data-filter-day]');
      if (filterDayBtn) {
        state.playbill.day = filterDayBtn.dataset.filterDay;
        document.querySelectorAll('[data-filter-day]').forEach((btn) => {
          btn.classList.toggle('is-active', btn.dataset.filterDay === state.playbill.day);
        });
        renderPlaybill();
        return;
      }

      const filterStageBtn = target.closest('[data-filter-stage]');
      if (filterStageBtn) {
        state.playbill.stage = filterStageBtn.dataset.filterStage;
        document.querySelectorAll('[data-filter-stage]').forEach((btn) => {
          btn.classList.toggle('is-active', btn.dataset.filterStage === state.playbill.stage);
        });
        renderPlaybill();
        return;
      }

      const repStageBtn = target.closest('[data-rep-stage]');
      if (repStageBtn) {
        state.repertoireStage = repStageBtn.dataset.repStage;
        document.querySelectorAll('[data-rep-stage]').forEach((btn) => {
          btn.classList.toggle('is-active', btn.dataset.repStage === state.repertoireStage);
        });
        renderRepertoire();
        return;
      }

      const troupeFilterBtn = target.closest('[data-troupe-filter]');
      if (troupeFilterBtn) {
        state.troupeFilter = troupeFilterBtn.dataset.troupeFilter;
        document.querySelectorAll('[data-troupe-filter]').forEach((btn) => {
          btn.classList.toggle('is-active', btn.dataset.troupeFilter === state.troupeFilter);
        });
        renderTroupe();
        return;
      }

      const sessionSwitchBtn = target.closest('[data-switch-session]');
      if (sessionSwitchBtn) {
        state.ticket.showId = sessionSwitchBtn.dataset.switchSession;
        state.ticket.selectedSeatIds = [];
        document.getElementById('checkout-confirmation').hidden = true;
        document.getElementById('checkout-form').hidden = false;
        renderTicketModal();
        return;
      }

      const zoneFilterBtn = target.closest('[data-zone-filter]');
      if (zoneFilterBtn) {
        const z = zoneFilterBtn.dataset.zoneFilter;
        state.ticket.zoneFilter = state.ticket.zoneFilter === z ? 'all' : z;
        renderTicketModal();
        return;
      }

      const seatBtn = target.closest('[data-seat-id]');
      if (seatBtn) {
        toggleSeatSelection(seatBtn.dataset.seatId);
        return;
      }

      const removeSeatBtn = target.closest('[data-remove-seat]');
      if (removeSeatBtn) {
        toggleSeatSelection(removeSeatBtn.dataset.removeSeat);
        return;
      }
    });

    // Hover readout on hall seats
    const hallMap = document.getElementById('hall-map');
    const readout = document.getElementById('seat-hover-readout');
    if (hallMap && readout) {
      hallMap.addEventListener('mouseover', (event) => {
        const seatBtn = event.target instanceof Element ? event.target.closest('[data-seat-id]') : null;
        if (!seatBtn) return;
        const inv = seatInventories.get(state.ticket.showId);
        const seat = inv.seats.find((s) => s.id === seatBtn.dataset.seatId);
        if (!seat) return;
        const status = seat.taken
          ? 'Занято в системе bileter.ru'
          : state.ticket.selectedSeatIds.includes(seat.id)
            ? 'Выбрано вами (нажмите, чтобы снять)'
            : 'Свободно — нажмите, чтобы выбрать';
        readout.textContent = `${seat.zoneLabel} · ${seat.rowLabel}, место ${seat.number} · ${formatRub(seat.price)} — ${status}`;
      });
    }

    // Playbill search & controls
    const playbillSearch = document.getElementById('playbill-search');
    const headerSearchForm = document.getElementById('header-search-form');
    const headerSearchInput = document.getElementById('header-search-input');
    const genreSelect = document.getElementById('genre-select');
    const premiereToggle = document.getElementById('premiere-toggle');
    const resetBtn = document.getElementById('playbill-reset');
    const clearSearchBtn = document.getElementById('playbill-search-clear');

    if (playbillSearch) {
      playbillSearch.addEventListener('input', (e) => {
        state.playbill.query = e.target.value;
        if (headerSearchInput) headerSearchInput.value = e.target.value;
        renderPlaybill();
      });
    }

    if (headerSearchForm && headerSearchInput) {
      headerSearchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.playbill.query = headerSearchInput.value;
        if (playbillSearch) playbillSearch.value = headerSearchInput.value;
        renderPlaybill();
        const section = document.getElementById('playbill');
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      });
    }

    if (clearSearchBtn && playbillSearch) {
      clearSearchBtn.addEventListener('click', () => {
        state.playbill.query = '';
        playbillSearch.value = '';
        if (headerSearchInput) headerSearchInput.value = '';
        renderPlaybill();
        playbillSearch.focus();
      });
    }

    if (genreSelect) {
      genreSelect.addEventListener('change', (e) => {
        state.playbill.genre = e.target.value;
        renderPlaybill();
      });
    }

    if (premiereToggle) {
      premiereToggle.addEventListener('click', () => {
        state.playbill.premieresOnly = !state.playbill.premieresOnly;
        premiereToggle.setAttribute('aria-pressed', state.playbill.premieresOnly ? 'true' : 'false');
        renderPlaybill();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', resetPlaybillFilters);
    }

    // Troupe search
    const troupeSearch = document.getElementById('troupe-search');
    if (troupeSearch) {
      troupeSearch.addEventListener('input', (e) => {
        state.troupeQuery = e.target.value;
        renderTroupe();
      });
    }

    // Ticket modal clear seats & checkout submit
    const clearSeatsBtn = document.getElementById('clear-seats-btn');
    if (clearSeatsBtn) {
      clearSeatsBtn.addEventListener('click', () => {
        state.ticket.selectedSeatIds = [];
        renderTicketModal();
      });
    }

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('buyer-email');
        const pushkinToggle = document.getElementById('pushkin-card-toggle');
        const errEl = document.getElementById('checkout-error');
        const confEl = document.getElementById('checkout-confirmation');

        errEl.hidden = true;

        if (state.ticket.selectedSeatIds.length === 0) {
          errEl.textContent = 'Выберите хотя бы одно место на схеме зала.';
          errEl.hidden = false;
          return;
        }

        const email = emailInput.value.trim();
        if (!email || !email.includes('@') || !email.includes('.')) {
          errEl.textContent = 'Укажите корректный e-mail для получения электронных билетов.';
          errEl.hidden = false;
          emailInput.focus();
          return;
        }

        if (pushkinToggle.checked && state.ticket.selectedSeatIds.length > 1) {
          errEl.textContent = 'По правилам Пушкинской карты можно оплатить только 1 билет в одном заказе.';
          errEl.hidden = false;
          return;
        }

        const show = getShowById(state.ticket.showId);
        const play = getPlayById(show.playId);
        const inv = seatInventories.get(show.id);
        const bookedSeats = state.ticket.selectedSeatIds
          .map((id) => inv.seats.find((s) => s.id === id))
          .filter(Boolean);
        const total = bookedSeats.reduce((sum, s) => sum + s.price, 0);

        // Lock seats in runtime inventory so Hero + Playbill + Hall Map update immediately
        bookedSeats.forEach((seat) => {
          seat.taken = true;
        });
        state.ticket.selectedSeatIds = [];

        const bookingRef = `${show.bileterCode}-${String(Math.floor(1000 + Math.random() * 8999))}`;
        checkoutForm.hidden = true;
        confEl.hidden = false;
        confEl.innerHTML = `
          <strong>Бронь подтверждена в шлюзе bileter.ru</strong>
          <span class="confirmation-code">Заказ ${escapeHtml(bookingRef)}</span>
          <p class="pb-credits">
            Спектакль «${escapeHtml(play.title)}» (${escapeHtml(show.dateLabel)}, ${escapeHtml(show.time)}).
            Места закреплены на 15 минут. Сумма: <strong>${formatRub(total)}</strong>${pushkinToggle.checked ? ' (Пушкинская карта)' : ''}.
          </p>
          <p class="pb-credits">Электронный бланк отправлен на ${escapeHtml(email)}.</p>
          <button type="button" class="btn btn-outline btn-compact" id="book-more-btn">Выбрать ещё места</button>
        `;

        renderTicketModal();
        renderHeroShows();
        renderPlaybill();

        const bookMoreBtn = document.getElementById('book-more-btn');
        if (bookMoreBtn) {
          bookMoreBtn.addEventListener('click', () => {
            confEl.hidden = true;
            checkoutForm.hidden = false;
          });
        }
      });
    }

    // Mobile drawer toggle
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        menuToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileDrawer);
      });
    }

    // Keyboard Escape closes modal or mobile drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.activeModalId) {
          closeActiveModal();
        } else {
          closeMobileDrawer();
        }
      }
    });
  }

  function closeMobileDrawer() {
    const mobileDrawer = document.getElementById('mobile-drawer');
    const menuToggle = document.getElementById('menu-toggle');
    if (mobileDrawer && !mobileDrawer.hidden) {
      mobileDrawer.hidden = true;
      if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    }
  }

  // Initial boot
  function init() {
    renderHeroShows();
    renderPlaybill();
    renderRepertoire();
    renderTroupe();
    renderJournal();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
