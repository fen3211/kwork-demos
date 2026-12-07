(function () {
  'use strict';

  const STORAGE_KEY = 'dom08_cms_state_v1';

  const SEASON_META = {
    low: { label: 'Низкий сезон', short: 'Низкий', period: 'ноябрь — март' },
    base: { label: 'Базовый сезон', short: 'Базовый', period: 'апрель, сентябрь — октябрь' },
    high: { label: 'Высокий сезон', short: 'Высокий', period: 'май — август (белые ночи)' }
  };

  const DEFAULT_APARTMENTS = [
    {
      id: 'apt-01',
      num: '01',
      name: 'Галерейная гостиная',
      district: 'Петроградская сторона',
      address: 'Большой пр. П.С., 44',
      area: 72,
      maxGuests: 4,
      rooms: '2 комнаты',
      floor: '4 из 6, лифт',
      ceiling: '3,4 м',
      beds: 'Кровать 180×200 + диван-кровать',
      bathroom: 'Душевая в пол, тёплый пол',
      kitchen: 'Индукция, посудомоечная машина, кофеварка',
      workspace: 'Оптика 300 Мбит/с, письменный стол у окна',
      view: 'Южная сторона, панорама крыш Петроградской',
      metro: 'Петроградская — 5 мин пешком',
      coords: '59.9612° N, 30.3065° E',
      mapX: 356,
      mapY: 162,
      photo: './img/apt1.jpg',
      gallery: [
        { src: './img/apt1.jpg', label: '01 · Гостиная' },
        { src: './img/apt4.jpg', label: '02 · Столовая зона' },
        { src: './img/apt8.jpg', label: '03 · Кухня' }
      ],
      prices: { low: 9200, base: 11500, high: 14800 },
      promoPercent: 10,
      promoLabel: 'Скидка от 3 ночей',
      description: 'Светлая двухкомнатная квартира с высокими окнами на юг, галерейной стеной чёрно-белой графики и живой зеленью. Просторная гостиная объединяет зону отдыха с кожаным диваном и спокойную спальню с плотными шторами blackout.',
      rules: {
        checkIn: 'С 15:00, бесконтактный вход по коду',
        checkOut: 'До 12:00',
        deposit: '10 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы с 22:00 до 09:00',
        smoking: 'Курение и вейпы запрещены',
        pets: 'Без животных и мероприятий'
      }
    },
    {
      id: 'apt-02',
      num: '02',
      name: 'Павильон у парка',
      district: 'Каменный остров',
      address: '2-я Берёзовая аллея, 12',
      area: 118,
      maxGuests: 6,
      rooms: '3 комнаты и терраса',
      floor: '1–2 уровень, отдельный вход',
      ceiling: '3,6 м',
      beds: '2 кровати 180×200 + раскладной диван',
      bathroom: 'Два санузла, ванна и душевая',
      kitchen: 'Полная кухня, винный шкаф, гриль на террасе',
      workspace: 'Оптика 500 Мбит/с, отдельный кабинет',
      view: 'Закрытый зелёный сад и вековые деревья',
      metro: 'Крестовский остров — 11 мин пешком',
      coords: '59.9781° N, 30.2894° E',
      mapX: 302,
      mapY: 96,
      photo: './img/apt2.jpg',
      gallery: [
        { src: './img/apt2.jpg', label: '01 · Фасад и терраса' },
        { src: './img/apt4.jpg', label: '02 · Гостиная' },
        { src: './img/apt3.jpg', label: '03 · Двор' }
      ],
      prices: { low: 15500, base: 18900, high: 24500 },
      promoPercent: 0,
      promoLabel: '',
      description: 'Двухуровневые апартаменты с собственным выходом на крытую террасу и газон. Панорамное остекление, отделка из тёмного металла и лиственницы, тишина паркового острова в десяти минутах от центра.',
      rules: {
        checkIn: 'С 15:00, код на калитку и входную дверь',
        checkOut: 'До 12:00',
        deposit: '15 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы на террасе с 22:00',
        smoking: 'Курение внутри дома запрещено',
        pets: 'С небольшими собаками по согласованию'
      }
    },
    {
      id: 'apt-03',
      num: '03',
      name: 'Дуплекс с террасой',
      district: 'Крестовский остров',
      address: 'Крестовский пр., 28',
      area: 104,
      maxGuests: 4,
      rooms: '2 спальни и гостиная',
      floor: '2–3 уровень, закрытый двор',
      ceiling: '3,5 м',
      beds: '2 кровати 180×200',
      bathroom: 'Два санузла с тропическим душем',
      kitchen: 'Островная кухня, духовой шкаф, посудомойка',
      workspace: 'Оптика 500 Мбит/с, стол в верхней галерее',
      view: 'Приватный двор и верхушки Приморского парка',
      metro: 'Крестовский остров — 6 мин пешком',
      coords: '59.9724° N, 30.2542° E',
      mapX: 214,
      mapY: 118,
      photo: './img/apt3.jpg',
      gallery: [
        { src: './img/apt3.jpg', label: '01 · Архитектура' },
        { src: './img/apt4.jpg', label: '02 · Интерьер' },
        { src: './img/apt8.jpg', label: '03 · Кухонная зона' }
      ],
      prices: { low: 13200, base: 16400, high: 21800 },
      promoPercent: 0,
      promoLabel: '',
      description: 'Современный дуплекс с фасадом из вертикальных деревянных ламелей, просторным двусветным холлом и верхней стеклянной террасой. Выделенное парковочное место во дворе включено в стоимость.',
      rules: {
        checkIn: 'С 15:00, бесконтактный доступ',
        checkOut: 'До 12:00',
        deposit: '15 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы с 22:00 до 09:00',
        smoking: 'Курение в помещениях запрещено',
        pets: 'Без животных и шумных компаний'
      }
    },
    {
      id: 'apt-04',
      num: '04',
      name: 'Резиденция с камином',
      district: 'Крестовский остров',
      address: 'ул. Константиновская, 19',
      area: 96,
      maxGuests: 5,
      rooms: 'Гостиная-кухня и 2 спальни',
      floor: '2 из 4, лифт',
      ceiling: '3,2 м',
      beds: '2 кровати 160×200 + односпальный модуль',
      bathroom: 'Ванна, душевая, стирально-сушильная машина',
      kitchen: 'Белый остров на 4 места, техника Bosch',
      workspace: 'Оптика 300 Мбит/с, тихая рабочая зона',
      view: 'Выход на деревянную лоджию в тихий сад',
      metro: 'Крестовский остров — 8 мин пешком',
      coords: '59.9698° N, 30.2688° E',
      mapX: 248,
      mapY: 146,
      photo: './img/apt4.jpg',
      gallery: [
        { src: './img/apt4.jpg', label: '01 · Гостиная и камин' },
        { src: './img/apt8.jpg', label: '02 · Кухня' },
        { src: './img/apt2.jpg', label: '03 · Выход на террасу' }
      ],
      prices: { low: 12400, base: 15200, high: 19600 },
      promoPercent: 15,
      promoLabel: 'Раннее бронирование',
      description: 'Открытое пространство с каменным биокамином, стеной из натурального дуба и раздвижными витражами на террасу. Сдержанная палитра, акустическая тишина и продуманное зонирование для семьи или деловой поездки.',
      rules: {
        checkIn: 'С 15:00, кодовый замок',
        checkOut: 'До 12:00',
        deposit: '12 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы с 22:00 до 09:00',
        smoking: 'Курение запрещено',
        pets: 'Без животных'
      }
    },
    {
      id: 'apt-05',
      num: '05',
      name: 'Квартира на Литейном',
      district: 'Центральный район',
      address: 'Литейный пр., 31',
      area: 54,
      maxGuests: 3,
      rooms: 'Кухня-гостиная и спальня',
      floor: '3 из 5, исторический дом',
      ceiling: '3,45 м',
      beds: 'Кровать 160×200 + кресло-кровать',
      bathroom: 'Душевая кабина, полотенцесушитель',
      kitchen: 'Встроенная кухня, духовой шкаф, обеденный стол',
      workspace: 'Оптика 300 Мбит/с, обеденный/рабочий стол',
      view: 'Высокие окна в графитовых рамах на исторический фасад',
      metro: 'Чернышевская — 7 мин пешком',
      coords: '59.9412° N, 30.3484° E',
      mapX: 468,
      mapY: 256,
      photo: './img/apt5.jpg',
      gallery: [
        { src: './img/apt5.jpg', label: '01 · Гостиная и кухня' },
        { src: './img/apt1.jpg', label: '02 · Зона отдыха' },
        { src: './img/apt6.jpg', label: '03 · Рабочий уголок' }
      ],
      prices: { low: 7200, base: 8900, high: 11900 },
      promoPercent: 0,
      promoLabel: '',
      description: 'Лаконичная петербургская квартира с высокими тёмными оконными рамами и видом на охристый доходный дом. Светлый паркет, лаконичный кухонный блок и изолированная тихая спальня.',
      rules: {
        checkIn: 'С 15:00, бесконтактное заселение',
        checkOut: 'До 12:00',
        deposit: '8 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы с 22:00 до 09:00',
        smoking: 'Курение запрещено',
        pets: 'Без животных'
      }
    },
    {
      id: 'apt-06',
      num: '06',
      name: 'Студия с библиотекой',
      district: 'Васильевский остров',
      address: '7-я линия В.О., 52',
      area: 42,
      maxGuests: 2,
      rooms: 'Студия',
      floor: '2 из 4, тихий двор',
      ceiling: '3,1 м',
      beds: 'Кровать 160×200 + диван',
      bathroom: 'Душевая, стиральная машина',
      kitchen: 'Компактная кухня, варочная панель, фильтр воды',
      workspace: 'Эргономичное кресло, стол у окна, 300 Мбит/с',
      view: 'Тихий зелёный двор на пешеходной линии',
      metro: 'Василеостровская — 4 мин пешком',
      coords: '59.9428° N, 30.2781° E',
      mapX: 258,
      mapY: 266,
      photo: './img/apt6.jpg',
      gallery: [
        { src: './img/apt6.jpg', label: '01 · Основное пространство' },
        { src: './img/apt5.jpg', label: '02 · Обеденная зона' },
        { src: './img/apt8.jpg', label: '03 · Кухня' }
      ],
      prices: { low: 5400, base: 6800, high: 9100 },
      promoPercent: 10,
      promoLabel: 'Будний тариф',
      description: 'Камерная студия со встроенными белыми стеллажами, подборкой архитектурных книг и полноценным рабочим местом. Рассчитана на одного или двух гостей, ценящих тишину Васильевского острова.',
      rules: {
        checkIn: 'С 15:00, код приходит в день заезда',
        checkOut: 'До 12:00',
        deposit: '5 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы с 22:00 до 09:00',
        smoking: 'Курение запрещено',
        pets: 'Без животных'
      }
    },
    {
      id: 'apt-07',
      num: '07',
      name: 'Угловой салон с балконом',
      district: 'Адмиралтейский район',
      address: 'Английская наб., 64',
      area: 84,
      maxGuests: 4,
      rooms: 'Салон-столовая и спальня',
      floor: '5 из 6, лифт',
      ceiling: '3,3 м',
      beds: 'Кровать 180×200 + раскладной диван',
      bathroom: 'Просторная ванная, тёплый пол',
      kitchen: 'Закрытая кухня, посудомойка, кофемашина',
      workspace: 'Оптика 300 Мбит/с, обеденный салон',
      view: 'Угловые окна на две стороны, балкон и перспектива Невы',
      metro: 'Адмиралтейская — 12 мин пешком',
      coords: '59.9331° N, 30.2896° E',
      mapX: 304,
      mapY: 312,
      photo: './img/apt7.jpg',
      gallery: [
        { src: './img/apt7.jpg', label: '01 · Угловой салон' },
        { src: './img/apt1.jpg', label: '02 · Зона чтения' },
        { src: './img/apt5.jpg', label: '03 · Столовая' }
      ],
      prices: { low: 10800, base: 13400, high: 17500 },
      promoPercent: 0,
      promoLabel: '',
      description: 'Угловые апартаменты с двумя широкими окнами, каминной группой и выходом на открытый балкон. Утренний свет наполняет гостиную, а до Новой Голландии и Исаакиевской площади пять минут пешком.',
      rules: {
        checkIn: 'С 15:00, электронный замок',
        checkOut: 'До 12:00',
        deposit: '10 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы с 22:00 до 09:00',
        smoking: 'Курение запрещено',
        pets: 'Без животных'
      }
    },
    {
      id: 'apt-08',
      num: '08',
      name: 'Монохромный лофт',
      district: 'Центральный район',
      address: 'ул. Рубинштейна, 18',
      area: 58,
      maxGuests: 2,
      rooms: 'Кухня-остров и спальня',
      floor: '4 из 5, тихий второй двор',
      ceiling: '3,25 м',
      beds: 'Кровать 180×200',
      bathroom: 'Душевая в микроцементе, стиральная машина',
      kitchen: 'Профессиональная техника из стали, остров, капельная кофеварка',
      workspace: 'Оптика 500 Мбит/с, барный остров и стол',
      view: 'Тихий закрытый двор без уличного шума',
      metro: 'Достоевская — 4 мин пешком',
      coords: '59.9296° N, 30.3446° E',
      mapX: 454,
      mapY: 318,
      photo: './img/apt8.jpg',
      gallery: [
        { src: './img/apt8.jpg', label: '01 · Кухня-остров' },
        { src: './img/apt4.jpg', label: '02 · Гостиная' },
        { src: './img/apt1.jpg', label: '03 · Зона отдыха' }
      ],
      prices: { low: 7600, base: 9400, high: 12600 },
      promoPercent: 0,
      promoLabel: '',
      description: 'Графичная квартира во втором тихом дворе улицы Рубинштейна. Белые фасады, стальная техника, сланцевый фартук и идеальная звукоизоляция в двух шагах от Невского проспекта.',
      rules: {
        checkIn: 'С 15:00, код на ворота и дверь',
        checkOut: 'До 12:00',
        deposit: '8 000 ₽ (возвращается в день выезда)',
        quiet: 'Тихие часы с 22:00 до 09:00',
        smoking: 'Курение запрещено',
        pets: 'Без животных'
      }
    }
  ];

  // Utility dates (default: +2 days to +5 days)
  function formatISO(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(baseDate, days) {
    const d = new Date(baseDate.getTime());
    d.setDate(d.getDate() + days);
    return d;
  }

  const today = new Date();
  const defaultCheckIn = formatISO(addDays(today, 2));
  const defaultCheckOut = formatISO(addDays(today, 5));

  // State
  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_APARTMENTS));
  }

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.apartments) || parsed.apartments.length !== 8) {
        return null;
      }
      return parsed;
    } catch (_) {
      return null;
    }
  }

  const saved = loadPersistedState();

  const state = {
    apartments: saved ? saved.apartments : cloneDefaults(),
    season: saved && SEASON_META[saved.season] ? saved.season : 'base',
    minGuests: 0,
    checkIn: defaultCheckIn,
    checkOut: defaultCheckOut,
    activeAptId: null,
    activeGalleryIdx: 0,
    highlightedAptId: null,
    cmsOpen: false,
    cmsSelectedId: 'apt-01',
    lastSubmittedReqId: null
  };

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          season: state.season,
          apartments: state.apartments
        })
      );
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
  }

  // Formatting helpers
  const numFmt = new Intl.NumberFormat('ru-RU');

  function formatRub(val) {
    return `${numFmt.format(Math.round(val))} ₽`;
  }

  function formatDateRu(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return '—';
    const [y, m, d] = iso.split('-');
    return `${d}.${m}.${y}`;
  }

  function pluralNights(n) {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} ночь`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} ночи`;
    return `${n} ночей`;
  }

  function pluralGuests(n) {
    return n === 1 ? '1 гость' : (n >= 2 && n <= 4 ? `${n} гостя` : `${n} гостей`);
  }

  function calcNights(inStr, outStr) {
    if (!inStr || !outStr) return 0;
    const a = new Date(inStr + 'T00:00:00');
    const b = new Date(outStr + 'T00:00:00');
    const diff = Math.round((b - a) / 86400000);
    return Number.isFinite(diff) ? diff : 0;
  }

  function getAptById(id) {
    return state.apartments.find((a) => a.id === id) || state.apartments[0];
  }

  function getEffectiveRate(apt, seasonKey) {
    const key = seasonKey || state.season;
    const baseRate = Number(apt.prices[key]) || 0;
    const promo = Math.max(0, Math.min(50, Number(apt.promoPercent) || 0));
    const finalRate = promo > 0 ? Math.round(baseRate * (1 - promo / 100)) : baseRate;
    return { baseRate, finalRate, promo };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // DOM References
  const el = {
    brandHomeLink: document.getElementById('brandHomeLink'),
    catalogView: document.getElementById('catalogView'),
    detailView: document.getElementById('detailView'),
    heroFilterForm: document.getElementById('heroFilterForm'),
    filterCheckIn: document.getElementById('filterCheckIn'),
    filterCheckOut: document.getElementById('filterCheckOut'),
    filterGuests: document.getElementById('filterGuests'),
    catalogSeasonSelect: document.getElementById('catalogSeasonSelect'),
    resetFilterBtn: document.getElementById('resetFilterBtn'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    catalogGrid: document.getElementById('catalogGrid'),
    catalogEmpty: document.getElementById('catalogEmpty'),
    overviewMapContainer: document.getElementById('overviewMapContainer'),
    overviewDirectory: document.getElementById('overviewDirectory'),

    backToCatalogBtn: document.getElementById('backToCatalogBtn'),
    prevAptBtn: document.getElementById('prevAptBtn'),
    nextAptBtn: document.getElementById('nextAptBtn'),
    detailCounter: document.getElementById('detailCounter'),
    detailKicker: document.getElementById('detailKicker'),
    detailTitle: document.getElementById('detailTitle'),
    detailAddress: document.getElementById('detailAddress'),
    detailPriceMain: document.getElementById('detailPriceMain'),
    detailPriceSub: document.getElementById('detailPriceSub'),
    detailMainPhoto: document.getElementById('detailMainPhoto'),
    detailThumbs: document.getElementById('detailThumbs'),
    detailDescription: document.getElementById('detailDescription'),
    detailSpecsBody: document.getElementById('detailSpecsBody'),
    detailSeasonTable: document.getElementById('detailSeasonTable'),
    detailRulesList: document.getElementById('detailRulesList'),
    detailMapContainer: document.getElementById('detailMapContainer'),
    detailMapCaption: document.getElementById('detailMapCaption'),
    detailMapCoords: document.getElementById('detailMapCoords'),

    bookingForm: document.getElementById('bookingForm'),
    bookCheckIn: document.getElementById('bookCheckIn'),
    bookCheckOut: document.getElementById('bookCheckOut'),
    bookGuests: document.getElementById('bookGuests'),
    bookName: document.getElementById('bookName'),
    bookContact: document.getElementById('bookContact'),
    bookComment: document.getElementById('bookComment'),
    bookingError: document.getElementById('bookingError'),
    bookingCalc: document.getElementById('bookingCalc'),
    bookingConfirmed: document.getElementById('bookingConfirmed'),
    tgStatusText: document.getElementById('tgStatusText'),
    tgPayload: document.getElementById('tgPayload'),
    copyTgBtn: document.getElementById('copyTgBtn'),
    relatedGrid: document.getElementById('relatedGrid'),
    relatedAllBtn: document.getElementById('relatedAllBtn'),

    cmsToggleBtn: document.getElementById('cmsToggleBtn'),
    cmsBackdrop: document.getElementById('cmsBackdrop'),
    cmsDrawer: document.getElementById('cmsDrawer'),
    cmsCloseBtn: document.getElementById('cmsCloseBtn'),
    cmsAptSelect: document.getElementById('cmsAptSelect'),
    cmsSeasonTabs: document.getElementById('cmsSeasonTabs'),
    cmsPriceLow: document.getElementById('cmsPriceLow'),
    cmsPriceBase: document.getElementById('cmsPriceBase'),
    cmsPriceHigh: document.getElementById('cmsPriceHigh'),
    cmsPromoPercent: document.getElementById('cmsPromoPercent'),
    cmsPromoLabel: document.getElementById('cmsPromoLabel'),
    cmsDescription: document.getElementById('cmsDescription'),
    cmsSavedNote: document.getElementById('cmsSavedNote'),
    cmsResetBtn: document.getElementById('cmsResetBtn')
  };

  // Architectural SVG City Map of Saint Petersburg (Monochrome Swiss Style + #21382C active pin)
  function buildCityMapSvg(options) {
    const focusId = options.focusId || null;
    const highlightId = options.highlightId || null;
    const interactive = Boolean(options.interactive);

    const pinsMarkup = state.apartments
      .map((apt) => {
        const isFocus = focusId === apt.id;
        const isHighlight = highlightId === apt.id;
        const isActive = isFocus || isHighlight;
        const r = isFocus ? 14 : (isHighlight ? 13 : 10);
        const fill = isActive ? '#21382C' : '#121312';
        const stroke = isActive ? '#F8F8F7' : '#F8F8F7';
        const opacity = focusId && !isFocus ? 0.35 : 1;

        return `
          <g class="map-pin" data-map-apt="${apt.id}" opacity="${opacity}" style="cursor:${interactive ? 'pointer' : 'default'}">
            ${isFocus ? `<circle cx="${apt.mapX}" cy="${apt.mapY}" r="22" fill="none" stroke="#21382C" stroke-width="1" stroke-dasharray="3 3" />` : ''}
            <circle cx="${apt.mapX}" cy="${apt.mapY}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" />
            <text x="${apt.mapX}" y="${apt.mapY + 3.5}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="500" fill="#F8F8F7">${apt.num}</text>
          </g>
        `;
      })
      .join('');

    return `
      <svg class="city-map-svg" viewBox="0 0 640 420" role="img" aria-label="Схема расположения квартир в Санкт-Петербурге" xmlns="http://www.w3.org/2000/svg">
        <rect x="0" y="0" width="640" height="420" fill="#F3F3EF" />

        <!-- Subtle Swiss coordinate grid -->
        <g stroke="#E5E5DF" stroke-width="1">
          <line x1="80" y1="0" x2="80" y2="420" />
          <line x1="160" y1="0" x2="160" y2="420" />
          <line x1="240" y1="0" x2="240" y2="420" />
          <line x1="320" y1="0" x2="320" y2="420" />
          <line x1="400" y1="0" x2="400" y2="420" />
          <line x1="480" y1="0" x2="480" y2="420" />
          <line x1="560" y1="0" x2="560" y2="420" />
          <line x1="0" y1="70" x2="640" y2="70" />
          <line x1="0" y1="140" x2="640" y2="140" />
          <line x1="0" y1="210" x2="640" y2="210" />
          <line x1="0" y1="280" x2="640" y2="280" />
          <line x1="0" y1="350" x2="640" y2="350" />
        </g>

        <!-- Neva Delta Water Channels -->
        <g fill="#E2E5E2" stroke="#D1D5D1" stroke-width="1">
          <!-- Gulf approach west -->
          <path d="M0 0 L118 0 L124 128 L108 214 L132 318 L110 420 L0 420 Z" />
          <!-- Bolshaya Nevka (north of Kamenny/Petrogradsky) -->
          <path d="M112 72 C190 66, 265 58, 354 74 C412 86, 444 134, 462 192 L438 198 C422 146, 396 106, 344 96 C265 82, 192 88, 114 96 Z" />
          <!-- Malaya Nevka (between Krestovsky and Petrogradsky) -->
          <path d="M116 146 C188 158, 252 162, 308 134 L318 154 C258 184, 186 180, 114 168 Z" />
          <!-- Malaya Neva (between Petrogradsky and Vasilyevsky) -->
          <path d="M112 204 C186 208, 254 206, 326 232 L320 254 C252 228, 184 230, 110 226 Z" />
          <!-- Bolshaya Neva (main river channel) -->
          <path d="M120 330 C208 310, 276 284, 340 242 C404 200, 466 190, 560 198 L640 204 L640 232 L556 226 C474 220, 416 228, 358 266 C294 308, 224 334, 126 358 Z" />
          <!-- Fontanka & Moika subtle canals -->
          <path d="M328 278 C382 288, 424 316, 434 374 L424 376 C414 324, 376 298, 324 288 Z" />
          <path d="M402 238 C448 256, 492 296, 514 378 L502 380 C482 304, 440 266, 396 248 Z" />
        </g>

        <!-- Major Architectural Avenues -->
        <g stroke="#C8C9C3" stroke-width="1.2" fill="none">
          <!-- Nevsky Prospekt -->
          <line x1="354" y1="290" x2="578" y2="338" />
          <!-- Liteyny Prospekt -->
          <line x1="454" y1="224" x2="478" y2="352" />
          <!-- Bolshoy Prospekt PS -->
          <line x1="292" y1="202" x2="404" y2="132" />
          <!-- Bolshoy Prospekt VO -->
          <line x1="158" y1="294" x2="318" y2="254" />
          <!-- Krestovsky Prospekt -->
          <line x1="158" y1="128" x2="278" y2="112" />
        </g>

        <!-- District Labels -->
        <g font-family="Inter, sans-serif" font-size="10" letter-spacing="0.08em" fill="#767874">
          <text x="150" y="106">КРЕСТОВСКИЙ</text>
          <text x="314" y="64">КАМЕННЫЙ О-В</text>
          <text x="348" y="128">ПЕТРОГРАДСКАЯ</text>
          <text x="148" y="256">ВАСИЛЬЕВСКИЙ О-В</text>
          <text x="488" y="280">ЦЕНТР</text>
          <text x="272" y="366">АДМИРАЛТЕЙСКИЙ</text>
        </g>

        <!-- Scale indicator -->
        <g transform="translate(526, 390)">
          <line x1="0" y1="0" x2="80" y2="0" stroke="#121312" stroke-width="1" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#121312" stroke-width="1" />
          <line x1="80" y1="-4" x2="80" y2="4" stroke="#121312" stroke-width="1" />
          <text x="40" y="-6" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#5A5C59">2 КМ</text>
        </g>

        <!-- Apartment Pins -->
        ${pinsMarkup}
      </svg>
    `;
  }

  // Render Catalog Cards
  function renderCatalogCardHtml(apt) {
    const { baseRate, finalRate, promo } = getEffectiveRate(apt);
    const promoHtml =
      promo > 0
        ? `<span class="price-old tabular">${formatRub(baseRate)}</span>
           <span class="price-promo-note">${escapeHtml(apt.promoLabel || 'Акция')} −${promo}%</span>`
        : '';

    return `
      <article class="apt-card" data-open-apt="${apt.id}" tabindex="0" role="button" aria-label="Открыть квартиру ${escapeHtml(apt.name)}">
        <div class="apt-photo-wrap">
          <img class="apt-photo" src="${apt.photo}" alt="${escapeHtml(apt.name)} — ${escapeHtml(apt.address)}">
        </div>
        <div class="apt-meta-row">
          <span class="mono">${apt.num} · ${escapeHtml(apt.district)}</span>
          <span class="mono">${apt.area} м² · до ${apt.maxGuests} гостей</span>
        </div>
        <h3 class="apt-card-title">${escapeHtml(apt.name)}</h3>
        <p class="apt-card-address">${escapeHtml(apt.address)}</p>
        <p class="apt-card-desc">${escapeHtml(apt.description)}</p>
        <div class="apt-card-footer">
          <div class="price-block">
            <span class="price-current tabular">${formatRub(finalRate)}</span>
            <span class="price-unit">/ ночь</span>
            ${promoHtml}
          </div>
          <span class="card-link-label">
            <span>Открыть</span>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </span>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    el.catalogSeasonSelect.value = state.season;

    const filtered = state.apartments.filter((apt) => apt.maxGuests >= state.minGuests);
    el.resetFilterBtn.classList.toggle('view-hidden', state.minGuests === 0);

    if (filtered.length === 0) {
      el.catalogGrid.innerHTML = '';
      el.catalogEmpty.classList.remove('view-hidden');
    } else {
      el.catalogEmpty.classList.add('view-hidden');
      el.catalogGrid.innerHTML = filtered.map(renderCatalogCardHtml).join('');
    }

    renderOverviewMap();
    renderOverviewDirectory();
  }

  function renderOverviewMap() {
    el.overviewMapContainer.innerHTML = buildCityMapSvg({
      focusId: null,
      highlightId: state.highlightedAptId,
      interactive: true
    });
  }

  function renderOverviewDirectory() {
    el.overviewDirectory.innerHTML = state.apartments
      .map((apt) => {
        const { finalRate } = getEffectiveRate(apt);
        const cls = state.highlightedAptId === apt.id ? 'directory-btn is-highlighted' : 'directory-btn';
        return `
          <li class="directory-item">
            <button type="button" class="${cls}" data-dir-apt="${apt.id}">
              <span class="dir-num mono">${apt.num}</span>
              <span>
                <span class="dir-name">${escapeHtml(apt.name)}</span>
                <span class="dir-addr">${escapeHtml(apt.address)} · ${apt.area} м²</span>
              </span>
              <span class="dir-price tabular">${formatRub(finalRate)}</span>
            </button>
          </li>
        `;
      })
      .join('');
  }

  // Detail View
  function openApartment(aptId, pushHash) {
    const apt = getAptById(aptId);
    state.activeAptId = apt.id;
    state.activeGalleryIdx = 0;
    state.lastSubmittedReqId = null;

    // Sync CMS selector to active apartment for effortless live preview
    state.cmsSelectedId = apt.id;
    syncCmsForm();

    el.catalogView.classList.add('view-hidden');
    el.detailView.classList.remove('view-hidden');
    el.bookingConfirmed.classList.add('view-hidden');
    el.bookingError.textContent = '';

    // Pre-fill booking form dates and guest select
    el.bookCheckIn.value = state.checkIn;
    el.bookCheckOut.value = state.checkOut;
    el.bookGuests.innerHTML = Array.from({ length: apt.maxGuests }, (_, idx) => {
      const count = idx + 1;
      const defaultSelected = count === Math.min(2, apt.maxGuests) ? ' selected' : '';
      return `<option value="${count}"${defaultSelected}>${pluralGuests(count)}</option>`;
    }).join('');

    renderDetailContent();

    if (pushHash !== false) {
      if (window.location.hash !== '#' + apt.id) {
        window.history.pushState(null, '', '#' + apt.id);
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function closeApartment(pushHash) {
    state.activeAptId = null;
    el.detailView.classList.add('view-hidden');
    el.catalogView.classList.remove('view-hidden');
    if (pushHash !== false && window.location.hash.startsWith('#apt-')) {
      window.history.pushState(null, '', '#catalog');
    }
    renderCatalog();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function renderDetailContent() {
    if (!state.activeAptId) return;
    const apt = getAptById(state.activeAptId);
    const { baseRate, finalRate, promo } = getEffectiveRate(apt);

    el.detailCounter.textContent = `${apt.num} / 08`;
    el.detailKicker.textContent = `Объект ${apt.num} · ${apt.district} · ${apt.area} м² · до ${apt.maxGuests} гостей`;
    el.detailTitle.textContent = apt.name;
    el.detailAddress.textContent = `${apt.address} — ${apt.metro}`;

    el.detailPriceMain.textContent = `${formatRub(finalRate)} / ночь`;
    if (promo > 0) {
      el.detailPriceSub.textContent = `${SEASON_META[state.season].label}: базовая ${formatRub(baseRate)}, акция −${promo}%${apt.promoLabel ? ' (' + apt.promoLabel + ')' : ''}`;
    } else {
      el.detailPriceSub.textContent = `${SEASON_META[state.season].label} (${SEASON_META[state.season].period})`;
    }

    // Gallery
    const activeFrame = apt.gallery[state.activeGalleryIdx] || apt.gallery[0];
    el.detailMainPhoto.src = activeFrame.src;
    el.detailMainPhoto.alt = `${apt.name} — ${activeFrame.label}`;

    el.detailThumbs.innerHTML = apt.gallery
      .map((frame, idx) => {
        const activeClass = idx === state.activeGalleryIdx ? 'thumb-btn is-active' : 'thumb-btn';
        return `
          <button type="button" class="${activeClass}" data-gallery-idx="${idx}">
            <div class="thumb-img-wrap">
              <img src="${frame.src}" alt="${escapeHtml(apt.name)} — ${escapeHtml(frame.label)}">
            </div>
            <div class="thumb-caption">
              <span class="mono">${escapeHtml(frame.label)}</span>
            </div>
          </button>
        `;
      })
      .join('');

    // Description
    el.detailDescription.textContent = apt.description;

    // Specs
    const specs = [
      ['Площадь', `${apt.area} м²`],
      ['Вместимость', `до ${apt.maxGuests} гостей`],
      ['Планировка', apt.rooms],
      ['Спальные места', apt.beds],
      ['Этаж', apt.floor],
      ['Высота потолков', apt.ceiling],
      ['Санузел', apt.bathroom],
      ['Кухня', apt.kitchen],
      ['Связь и работа', apt.workspace],
      ['Вид из окон', apt.view]
    ];

    el.detailSpecsBody.innerHTML = specs
      .map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`)
      .join('');

    // Season table
    el.detailSeasonTable.innerHTML = ['low', 'base', 'high']
      .map((key) => {
        const meta = SEASON_META[key];
        const isCurrent = state.season === key;
        const rate = getEffectiveRate(apt, key);
        const promoText = rate.promo > 0 ? ` · с акцией ${formatRub(rate.finalRate)}` : '';
        return `
          <div class="season-cell${isCurrent ? ' is-current' : ''}">
            <span class="season-cell-label mono">${meta.short}${isCurrent ? ' · активен' : ''}</span>
            <span class="season-cell-price tabular">${formatRub(rate.baseRate)}</span>
            <span class="season-cell-period">${meta.period}${promoText}</span>
          </div>
        `;
      })
      .join('');

    // House rules
    const rulesEntries = [
      ['Заезд', apt.rules.checkIn],
      ['Выезд', apt.rules.checkOut],
      ['Страховой депозит', apt.rules.deposit],
      ['Режим тишины', apt.rules.quiet],
      ['Курение', apt.rules.smoking],
      ['Животные и мероприятия', apt.rules.pets]
    ];

    el.detailRulesList.innerHTML = rulesEntries
      .map(([label, text]) => `<li><strong>${escapeHtml(label)}</strong><span>${escapeHtml(text)}</span></li>`)
      .join('');

    // Map
    el.detailMapContainer.innerHTML = buildCityMapSvg({
      focusId: apt.id,
      highlightId: null,
      interactive: true
    });
    el.detailMapCaption.textContent = `${apt.address} · ${apt.metro}`;
    el.detailMapCoords.textContent = apt.coords;

    // Booking calculation & Telegram preview
    updateBookingSummaryAndTelegram();

    // Related apartments (3 next in circular order)
    const idx = state.apartments.findIndex((a) => a.id === apt.id);
    const related = [1, 2, 3].map((offset) => state.apartments[(idx + offset) % state.apartments.length]);
    el.relatedGrid.innerHTML = related.map(renderCatalogCardHtml).join('');
  }

  function updateBookingSummaryAndTelegram() {
    if (!state.activeAptId) return;
    const apt = getAptById(state.activeAptId);
    const { baseRate, finalRate, promo } = getEffectiveRate(apt);

    const checkInVal = el.bookCheckIn.value || state.checkIn;
    const checkOutVal = el.bookCheckOut.value || state.checkOut;
    const guestsVal = Number(el.bookGuests.value) || 2;
    const nights = calcNights(checkInVal, checkOutVal);
    const validNights = nights > 0 ? nights : 0;

    const baseSum = baseRate * validNights;
    const finalSum = finalRate * validNights;
    const discountSum = baseSum - finalSum;

    if (validNights === 0) {
      el.bookingCalc.innerHTML = `
        <div class="calc-row"><span>Укажите дату выезда позже даты заезда</span><span>—</span></div>
      `;
    } else {
      el.bookingCalc.innerHTML = `
        <div class="calc-row">
          <span>${formatRub(baseRate)} × ${pluralNights(validNights)}</span>
          <span>${formatRub(baseSum)}</span>
        </div>
        ${
          promo > 0
            ? `<div class="calc-row is-promo">
                 <span>Акция «${escapeHtml(apt.promoLabel || 'Сезонное предложение')}» (−${promo}%)</span>
                 <span>−${formatRub(discountSum)}</span>
               </div>`
            : ''
        }
        <div class="calc-row">
          <span>Финальная уборка и бельё</span>
          <span>Включено</span>
        </div>
        <div class="calc-row is-total">
          <span>К оплате при заселении</span>
          <span>${formatRub(finalSum)}</span>
        </div>
      `;
    }

    const guestName = el.bookName.value.trim() || 'Не указано';
    const guestContact = el.bookContact.value.trim() || 'Не указан';
    const comment = el.bookComment.value.trim();

    const headerLine = state.lastSubmittedReqId
      ? `ЗАЯВКА #${state.lastSubmittedReqId} · ДОМ 08`
      : 'НОВАЯ ЗАЯВКА · ДОМ 08';

    const lines = [
      headerLine,
      '--------------------------------',
      `Объект:   ${apt.num} · ${apt.name}`,
      `Адрес:    ${apt.address}`,
      `Даты:     ${formatDateRu(checkInVal)} — ${formatDateRu(checkOutVal)} (${validNights > 0 ? pluralNights(validNights) : 'не выбраны'})`,
      `Гости:    ${pluralGuests(guestsVal)}`,
      `Тариф:    ${SEASON_META[state.season].short} (${formatRub(finalRate)} / ночь)${promo > 0 ? ` [−${promo}%]` : ''}`,
      `Итого:    ${validNights > 0 ? formatRub(finalSum) : '—'} (без онлайн-оплаты)`,
      '--------------------------------',
      `Гость:    ${guestName}`,
      `Контакт:  ${guestContact}`
    ];

    if (comment) {
      lines.push(`Коммент.: ${comment}`);
    }

    el.tgPayload.textContent = lines.join('\n');
    el.tgStatusText.textContent = state.lastSubmittedReqId ? `Отправлено #${state.lastSubmittedReqId}` : 'Черновик';
  }

  // CMS Drawer logic
  function initCmsSelector() {
    el.cmsAptSelect.innerHTML = state.apartments
      .map((apt) => `<option value="${apt.id}">${apt.num} · ${escapeHtml(apt.name)} (${escapeHtml(apt.district)})</option>`)
      .join('');
  }

  function syncCmsForm() {
    const apt = getAptById(state.cmsSelectedId);
    el.cmsAptSelect.value = apt.id;
    el.cmsPriceLow.value = apt.prices.low;
    el.cmsPriceBase.value = apt.prices.base;
    el.cmsPriceHigh.value = apt.prices.high;
    el.cmsPromoPercent.value = apt.promoPercent;
    el.cmsPromoLabel.value = apt.promoLabel;
    el.cmsDescription.value = apt.description;

    el.cmsSeasonTabs.querySelectorAll('.cms-season-tab').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-season') === state.season;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    });
  }

  function setCmsOpen(open) {
    state.cmsOpen = open;
    el.cmsDrawer.classList.toggle('is-open', open);
    el.cmsBackdrop.classList.toggle('is-open', open);
    el.cmsDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    el.cmsBackdrop.setAttribute('aria-hidden', open ? 'false' : 'true');
    el.cmsToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');

    if (open) {
      if (state.activeAptId) {
        state.cmsSelectedId = state.activeAptId;
      }
      syncCmsForm();
    }
  }

  function applyCmsUpdate() {
    const apt = getAptById(state.cmsSelectedId);

    const lowVal = Math.max(1000, Number(el.cmsPriceLow.value) || apt.prices.low);
    const baseVal = Math.max(1000, Number(el.cmsPriceBase.value) || apt.prices.base);
    const highVal = Math.max(1000, Number(el.cmsPriceHigh.value) || apt.prices.high);
    const promoVal = Math.max(0, Math.min(50, Number(el.cmsPromoPercent.value) || 0));

    apt.prices.low = lowVal;
    apt.prices.base = baseVal;
    apt.prices.high = highVal;
    apt.promoPercent = promoVal;
    apt.promoLabel = el.cmsPromoLabel.value.trim();
    apt.description = el.cmsDescription.value.trim() || apt.description;

    persistState();
    el.cmsSavedNote.textContent = `Обновлено: объект ${apt.num}`;

    renderCatalog();
    if (state.activeAptId) {
      renderDetailContent();
    }
  }

  // Event Bindings
  function bindEvents() {
    // Brand home link
    el.brandHomeLink.addEventListener('click', (e) => {
      if (state.activeAptId) {
        e.preventDefault();
        closeApartment(true);
      }
    });

    // Top nav links work from detail view too
    document.querySelectorAll('.main-nav a').forEach((link) => {
      link.addEventListener('click', (e) => {
        const targetHash = link.getAttribute('href');
        if (state.activeAptId) {
          e.preventDefault();
          closeApartment(false);
          const section = document.querySelector(targetHash);
          if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });

    // Hero Filter Form
    el.filterCheckIn.value = state.checkIn;
    el.filterCheckOut.value = state.checkOut;

    el.heroFilterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (el.filterCheckIn.value) state.checkIn = el.filterCheckIn.value;
      if (el.filterCheckOut.value) state.checkOut = el.filterCheckOut.value;
      state.minGuests = Number(el.filterGuests.value) || 0;
      renderCatalog();
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    });

    el.filterGuests.addEventListener('change', () => {
      state.minGuests = Number(el.filterGuests.value) || 0;
      renderCatalog();
    });

    el.catalogSeasonSelect.addEventListener('change', () => {
      state.season = el.catalogSeasonSelect.value;
      persistState();
      syncCmsForm();
      renderCatalog();
      if (state.activeAptId) renderDetailContent();
    });

    const resetFilter = () => {
      state.minGuests = 0;
      el.filterGuests.value = '0';
      renderCatalog();
    };
    el.resetFilterBtn.addEventListener('click', resetFilter);
    el.emptyResetBtn.addEventListener('click', resetFilter);

    // Open apartment from Catalog or Related grid
    const handleCardClick = (e) => {
      const card = e.target.closest('[data-open-apt]');
      if (!card) return;
      openApartment(card.getAttribute('data-open-apt'), true);
    };

    const handleCardKeydown = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const card = e.target.closest('[data-open-apt]');
      if (!card) return;
      e.preventDefault();
      openApartment(card.getAttribute('data-open-apt'), true);
    };

    el.catalogGrid.addEventListener('click', handleCardClick);
    el.catalogGrid.addEventListener('keydown', handleCardKeydown);
    el.relatedGrid.addEventListener('click', handleCardClick);
    el.relatedGrid.addEventListener('keydown', handleCardKeydown);

    // Overview directory & map interactivity
    el.overviewDirectory.addEventListener('mouseover', (e) => {
      const btn = e.target.closest('[data-dir-apt]');
      if (!btn) return;
      const id = btn.getAttribute('data-dir-apt');
      if (state.highlightedAptId !== id) {
        state.highlightedAptId = id;
        renderOverviewMap();
      }
    });

    el.overviewDirectory.addEventListener('mouseleave', () => {
      if (state.highlightedAptId !== null) {
        state.highlightedAptId = null;
        renderOverviewMap();
      }
    });

    el.overviewDirectory.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dir-apt]');
      if (!btn) return;
      openApartment(btn.getAttribute('data-dir-apt'), true);
    });

    const handleMapClick = (e) => {
      const pin = e.target.closest('[data-map-apt]');
      if (!pin) return;
      openApartment(pin.getAttribute('data-map-apt'), true);
    };

    el.overviewMapContainer.addEventListener('click', handleMapClick);
    el.detailMapContainer.addEventListener('click', handleMapClick);

    // Detail view navigation
    el.backToCatalogBtn.addEventListener('click', () => closeApartment(true));
    el.relatedAllBtn.addEventListener('click', () => closeApartment(true));

    el.prevAptBtn.addEventListener('click', () => {
      const idx = state.apartments.findIndex((a) => a.id === state.activeAptId);
      const prevIdx = (idx - 1 + state.apartments.length) % state.apartments.length;
      openApartment(state.apartments[prevIdx].id, true);
    });

    el.nextAptBtn.addEventListener('click', () => {
      const idx = state.apartments.findIndex((a) => a.id === state.activeAptId);
      const nextIdx = (idx + 1) % state.apartments.length;
      openApartment(state.apartments[nextIdx].id, true);
    });

    // Gallery thumbnail switching
    el.detailThumbs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gallery-idx]');
      if (!btn) return;
      state.activeGalleryIdx = Number(btn.getAttribute('data-gallery-idx')) || 0;
      renderDetailContent();
    });

    // Booking form live updates
    [el.bookCheckIn, el.bookCheckOut, el.bookGuests, el.bookName, el.bookContact, el.bookComment].forEach((input) => {
      input.addEventListener('input', () => {
        if (input === el.bookCheckIn && input.value) {
          state.checkIn = input.value;
          el.filterCheckIn.value = input.value;
        }
        if (input === el.bookCheckOut && input.value) {
          state.checkOut = input.value;
          el.filterCheckOut.value = input.value;
        }
        state.lastSubmittedReqId = null;
        el.bookingError.textContent = '';
        updateBookingSummaryAndTelegram();
      });
    });

    // Booking form submit
    el.bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      el.bookingError.textContent = '';

      const nights = calcNights(el.bookCheckIn.value, el.bookCheckOut.value);
      const name = el.bookName.value.trim();
      const contact = el.bookContact.value.trim();

      if (nights <= 0) {
        el.bookingError.textContent = 'Дата выезда должна быть позже даты заезда минимум на одну ночь.';
        el.bookCheckOut.focus();
        return;
      }

      if (name.length < 2) {
        el.bookingError.textContent = 'Укажите ваше имя для подтверждения бронирования.';
        el.bookName.focus();
        return;
      }

      if (contact.length < 4) {
        el.bookingError.textContent = 'Укажите телефон или Telegram (@username) для связи.';
        el.bookContact.focus();
        return;
      }

      const reqId = String(Math.floor(1000 + Math.random() * 9000));
      state.lastSubmittedReqId = reqId;
      updateBookingSummaryAndTelegram();

      const apt = getAptById(state.activeAptId);
      el.bookingConfirmed.innerHTML =
        `<strong>Заявка #${reqId} сформирована и передана в Telegram-бот владельца.</strong><br>` +
        `Объект ${apt.num} (${escapeHtml(apt.name)}), ${formatDateRu(el.bookCheckIn.value)} — ${formatDateRu(el.bookCheckOut.value)}. ` +
        `Подтверждение без предоплаты придёт на ${escapeHtml(contact)} в течение 15 минут.`;
      el.bookingConfirmed.classList.remove('view-hidden');
    });

    // Copy Telegram payload
    el.copyTgBtn.addEventListener('click', () => {
      const text = el.tgPayload.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          el.copyTgBtn.textContent = 'Скопировано';
          setTimeout(() => {
            el.copyTgBtn.textContent = 'Скопировать текст';
          }, 1800);
        });
      }
    });

    // CMS Drawer Events
    el.cmsToggleBtn.addEventListener('click', () => setCmsOpen(!state.cmsOpen));
    el.cmsCloseBtn.addEventListener('click', () => setCmsOpen(false));
    el.cmsBackdrop.addEventListener('click', () => setCmsOpen(false));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.cmsOpen) {
        setCmsOpen(false);
      }
    });

    el.cmsAptSelect.addEventListener('change', () => {
      state.cmsSelectedId = el.cmsAptSelect.value;
      syncCmsForm();
    });

    el.cmsSeasonTabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-season]');
      if (!btn) return;
      state.season = btn.getAttribute('data-season');
      persistState();
      syncCmsForm();
      renderCatalog();
      if (state.activeAptId) renderDetailContent();
      el.cmsSavedNote.textContent = `Активный сезон: ${SEASON_META[state.season].short}`;
    });

    [el.cmsPriceLow, el.cmsPriceBase, el.cmsPriceHigh, el.cmsPromoPercent, el.cmsPromoLabel, el.cmsDescription].forEach(
      (input) => {
        input.addEventListener('input', applyCmsUpdate);
      }
    );

    el.cmsResetBtn.addEventListener('click', () => {
      state.apartments = cloneDefaults();
      state.season = 'base';
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {
        // Ignore
      }
      initCmsSelector();
      syncCmsForm();
      renderCatalog();
      if (state.activeAptId) renderDetailContent();
      el.cmsSavedNote.textContent = 'Восстановлены исходные тарифы';
    });

    // Hash routing
    window.addEventListener('hashchange', handleHashRoute);
  }

  function handleHashRoute() {
    const hash = window.location.hash.replace('#', '');
    if (hash && state.apartments.some((a) => a.id === hash)) {
      if (state.activeAptId !== hash) {
        openApartment(hash, false);
      }
    } else if (state.activeAptId) {
      closeApartment(false);
    }
  }

  // Init
  initCmsSelector();
  syncCmsForm();
  bindEvents();
  renderCatalog();
  handleHashRoute();
})();
