(() => {
  'use strict';

  const RESTAURANTS = [
    {
      id: 'osteria-marta',
      name: 'Osteria Marta',
      cuisine: 'italian',
      cuisineLabel: 'Итальянская кухня',
      rating: 4.9,
      reviews: 412,
      baseEta: 28,
      deliveryFee: 0,
      freeThreshold: 1400,
      minOrder: 700,
      promo: 'Бесплатная доставка',
      tint: '#F5E8DC',
      accentColor: '#C84B2B',
      desc: 'Римская пицца на 48-часовом тесте, домашняя паста тальолини и антипасти.',
      dishes: [
        {
          id: 'marta-1',
          cat: 'Паста',
          name: 'Тальолини с чёрным трюфелем',
          weight: '310 г · 620 ккал',
          ingredients: 'Свежая яичная паста, сливочное масло, пармезан 24 мес., трюфельная паста.',
          price: 890,
          options: [
            {
              title: 'Порция и добавки',
              type: 'radio',
              items: [
                { label: 'Классическая порция (310 г)', delta: 0 },
                { label: 'Большая порция (430 г)', delta: 240 }
              ]
            },
            {
              title: 'Дополнительно',
              type: 'checkbox',
              items: [
                { label: 'Дополнительный пармезан', delta: 90 },
                { label: 'Трюфельное масло', delta: 120 }
              ]
            }
          ]
        },
        {
          id: 'marta-2',
          cat: 'Пицца',
          name: 'Римская Маргарита ди буфала',
          weight: '420 г · 780 ккал',
          ingredients: 'Томаты Сан-Марцано, моцарелла ди буфала, свежий базилик, оливковое масло.',
          price: 760
        },
        {
          id: 'marta-3',
          cat: 'Пицца',
          name: 'Дьявола с острой салями',
          weight: '450 г · 890 ккал',
          ingredients: 'Пикантная салями вентричина, моцарелла, красный лук, томатный соус.',
          price: 840,
          options: [
            {
              title: 'Острота',
              type: 'radio',
              items: [
                { label: 'Умеренная острота', delta: 0 },
                { label: 'С перцем чили калабрийским', delta: 60 }
              ]
            }
          ]
        },
        {
          id: 'marta-4',
          cat: 'Закуски',
          name: 'Буррата с печёными томатами',
          weight: '240 г · 410 ккал',
          ingredients: 'Сливочная буррата, томаты черри конфи, песто из базилика, фокачча.',
          price: 790
        },
        {
          id: 'marta-5',
          cat: 'Десерты',
          name: 'Тирамису классический',
          weight: '170 г · 430 ккал',
          ingredients: 'Савоярди, эспрессо, крем маскарпоне, какао.',
          price: 490
        }
      ]
    },
    {
      id: 'suliko-bistro',
      name: 'Сулико Бистро',
      cuisine: 'georgian',
      cuisineLabel: 'Грузинская кухня',
      rating: 4.8,
      reviews: 628,
      baseEta: 32,
      deliveryFee: 149,
      freeThreshold: 1800,
      minOrder: 600,
      promo: '-20% по промокоду REST20',
      tint: '#F3EAD8',
      accentColor: '#9F3521',
      desc: 'Тонкое тесто хачапури прямо из дровяной печи, хинкали ручной лепки и пряные соусы.',
      dishes: [
        {
          id: 'suliko-1',
          cat: 'Выпечка',
          name: 'Хачапури по-аджарски',
          weight: '380 г · 840 ккал',
          ingredients: 'Сулугуни и имеретинский сыр, сливочное масло, фермерский желток.',
          price: 620,
          options: [
            {
              title: 'Размер лодочки',
              type: 'radio',
              items: [
                { label: 'Стандарт (380 г)', delta: 0 },
                { label: 'Большой на двоих (540 г)', delta: 210 }
              ]
            }
          ]
        },
        {
          id: 'suliko-2',
          cat: 'Хинкали',
          name: 'Хинкали с говядиной и кинзой (4 шт.)',
          weight: '360 г · 690 ккал',
          ingredients: 'Рубленая говядина, кинза, зира, чёрный перец, насыщенный бульон.',
          price: 540,
          options: [
            {
              title: 'Соус к хинкали',
              type: 'radio',
              items: [
                { label: 'Без соуса', delta: 0 },
                { label: 'Мацони с чесноком и зеленью', delta: 95 },
                { label: 'Домашняя острая аджика', delta: 85 }
              ]
            }
          ]
        },
        {
          id: 'suliko-3',
          cat: 'Хинкали',
          name: 'Хинкали с сулугуни и тархуном (4 шт.)',
          weight: '340 г · 640 ккал',
          ingredients: 'Сливочный сулугуни, свежий тархун, тонкое заварное тесто.',
          price: 510
        },
        {
          id: 'suliko-4',
          cat: 'Горячее',
          name: 'Чкмерули с цыплёнком',
          weight: '390 г · 720 ккал',
          ingredients: 'Запечённый цыплёнок в сливочно-чесночном соусе с паприкой.',
          price: 780
        },
        {
          id: 'suliko-5',
          cat: 'Закуски',
          name: 'Баклажаны с ореховой пастой',
          weight: '210 г · 350 ккал',
          ingredients: 'Обжаренные баклажаны, грецкий орех, хмели-сунели, зёрна граната.',
          price: 490
        }
      ]
    },
    {
      id: 'kuro-ramen',
      name: 'Kuro Ramen & Izakaya',
      cuisine: 'asian',
      cuisineLabel: 'Азия и рамен',
      rating: 4.9,
      reviews: 519,
      baseEta: 25,
      deliveryFee: 0,
      freeThreshold: 1200,
      minOrder: 650,
      promo: 'Быстрая подача',
      tint: '#EFE6DC',
      accentColor: '#B8332A',
      desc: 'Наваристые 16-часовые бульоны, упругая лапша собственного производства и гедза.',
      dishes: [
        {
          id: 'kuro-1',
          cat: 'Рамен',
          name: 'Тонкоцу Сёю Рамен',
          weight: '520 г · 680 ккал',
          ingredients: 'Свиной бульон, свинина чашу, маринованное яйцо адзитама, нори, ростки.',
          price: 690,
          options: [
            {
              title: 'Острота бульона',
              type: 'radio',
              items: [
                { label: 'Мягкий классический', delta: 0 },
                { label: 'Средняя острота (масло чили)', delta: 0 },
                { label: 'Острый спайси мисо', delta: 50 }
              ]
            },
            {
              title: 'Топпинги',
              type: 'checkbox',
              items: [
                { label: 'Дополнительное яйцо адзитама', delta: 90 },
                { label: 'Двойная порция свинины чашу', delta: 190 }
              ]
            }
          ]
        },
        {
          id: 'kuro-2',
          cat: 'Рамен',
          name: 'Тантанмен с кунжутной пастой',
          weight: '510 г · 740 ккал',
          ingredients: 'Острый кунжутный бульон, пряный фарш, пак-чой, зелёный лук.',
          price: 720
        },
        {
          id: 'kuro-3',
          cat: 'Закуски',
          name: 'Гёдза с креветкой и имбирём (6 шт.)',
          weight: '210 г · 340 ккал',
          ingredients: 'Хрустящие пельмени гёдза с тигровой креветкой и соусом понзу.',
          price: 530
        },
        {
          id: 'kuro-4',
          cat: 'Вок и рис',
          name: 'Кацу Карри с хрустящей курицей',
          weight: '410 г · 790 ккал',
          ingredients: 'Рис сёгунат, куриное филе в сухарях панко, японский соус карри.',
          price: 670
        }
      ]
    },
    {
      id: 'nordic-bake',
      name: 'Бриошь и Масло',
      cuisine: 'bakery',
      cuisineLabel: 'Завтраки и выпечка',
      rating: 4.8,
      reviews: 294,
      baseEta: 22,
      deliveryFee: 0,
      freeThreshold: 1000,
      minOrder: 500,
      promo: 'Свежая выпечка',
      tint: '#F6EEE0',
      accentColor: '#B86B11',
      desc: 'Слоёные круассаны на фермерском масле, бенедикты на бриоши и спешелти-кофе.',
      dishes: [
        {
          id: 'nordic-1',
          cat: 'Завтраки',
          name: 'Бриошь с лососем и яйцом пашот',
          weight: '290 г · 540 ккал',
          ingredients: 'Тёплая бриошь, слабосолёный лосось, соус голландез, шпинат.',
          price: 740
        },
        {
          id: 'nordic-2',
          cat: 'Завтраки',
          name: 'Сырники из топлёного творога',
          weight: '240 г · 460 ккал',
          ingredients: 'Фермерский творог, сметана 25%, конфитюр из вишни и мяты.',
          price: 520
        },
        {
          id: 'nordic-3',
          cat: 'Выпечка',
          name: 'Миндальный круассан двойной выпечки',
          weight: '145 г · 480 ккал',
          ingredients: 'Слоёное тесто, крем франжипан, миндальные лепестки.',
          price: 360
        },
        {
          id: 'nordic-4',
          cat: 'Напитки',
          name: 'Фильтр-кофе Колумбия Уила (300 мл)',
          weight: '300 мл · 5 ккал',
          ingredients: 'Зерно светлой обжарки с нотами персика и красной смородины.',
          price: 290
        }
      ]
    },
    {
      id: 'levant-grill',
      name: 'Zatar & Fire',
      cuisine: 'grill',
      cuisineLabel: 'Гриль и левант',
      rating: 4.7,
      reviews: 341,
      baseEta: 36,
      deliveryFee: 190,
      freeThreshold: 2000,
      minOrder: 800,
      promo: 'Мангал на углях',
      tint: '#F4E5D8',
      accentColor: '#C9421E',
      desc: 'Мезе, хумус с печёным перцем, люля-кебаб на углях и тёплая пита из тандыра.',
      dishes: [
        {
          id: 'levant-1',
          cat: 'Мезе',
          name: 'Сет мезе на двоих с питой',
          weight: '420 г · 680 ккал',
          ingredients: 'Классический хумус, бабагануш, мухаммара, маринованные оливки, 2 питы.',
          price: 890
        },
        {
          id: 'levant-2',
          cat: 'Гриль',
          name: 'Люля-кебаб из ягнёнка на углях',
          weight: '330 г · 710 ккал',
          ingredients: 'Мраморная баранина, сумах, красный лук, лаваш, соус ткемали.',
          price: 940
        },
        {
          id: 'levant-3',
          cat: 'Гриль',
          name: 'Шакшука с печёным перцем и фетой',
          weight: '360 г · 520 ккал',
          ingredients: 'Томатный соус с кумином, 2 яйца, сыр фета, тёплая пита.',
          price: 640
        }
      ]
    },
    {
      id: 'verde-bowls',
      name: 'Verde Kitchen',
      cuisine: 'healthy',
      cuisineLabel: 'Боулы и поке',
      rating: 4.8,
      reviews: 276,
      baseEta: 24,
      deliveryFee: 0,
      freeThreshold: 1100,
      minOrder: 550,
      promo: 'До 30 мин',
      tint: '#E7EFE5',
      accentColor: '#236B42',
      desc: 'Сбалансированные боулы, поке со свежей рыбой, зелёные салаты и домашние лимонады.',
      dishes: [
        {
          id: 'verde-1',
          cat: 'Поке',
          name: 'Поке с лососем, авокадо и манго',
          weight: '390 г · 560 ккал',
          ingredients: 'Дикий лосось, рис для суши, манго, эдамаме, чука, ореховый соус.',
          price: 790,
          options: [
            {
              title: 'Основа боула',
              type: 'radio',
              items: [
                { label: 'Японский рис', delta: 0 },
                { label: 'Киноа триколор', delta: 70 },
                { label: 'Микс салатных листьев', delta: 0 }
              ]
            }
          ]
        },
        {
          id: 'verde-2',
          cat: 'Боулы',
          name: 'Боул с цыплёнком гриль и бататом',
          weight: '410 г · 610 ккал',
          ingredients: 'Филе цыплёнка, печёный батат, киноа, брокколи, соус тахини-лимон.',
          price: 680
        },
        {
          id: 'verde-3',
          cat: 'Напитки',
          name: 'Лимонад юдзу-мята без сахара',
          weight: '350 мл · 45 ккал',
          ingredients: 'Пюре юдзу, свежая мята, газированная вода.',
          price: 310
        }
      ]
    },
    {
      id: 'smoked-bun',
      name: 'Бургерная Цех №4',
      cuisine: 'burgers',
      cuisineLabel: 'Бургеры и гриль',
      rating: 4.7,
      reviews: 488,
      baseEta: 30,
      deliveryFee: 99,
      freeThreshold: 1500,
      minOrder: 600,
      promo: 'Мраморная говядина',
      tint: '#EFE4D9',
      accentColor: '#8C321E',
      desc: 'Смэш-бургеры из мраморной говядины Black Angus, картофель с розмарином и крафтовые соусы.',
      dishes: [
        {
          id: 'bun-1',
          cat: 'Бургеры',
          name: 'Двойной Чизбургер Блэк Ангус',
          weight: '320 г · 820 ккал',
          ingredients: 'Две котлеты из мраморной говядины, выдержанный чеддер, маринованный огурец, картофельная булочка.',
          price: 690,
          options: [
            {
              title: 'Степень прожарки',
              type: 'radio',
              items: [
                { label: 'Medium (рекомендуем)', delta: 0 },
                { label: 'Well Done', delta: 0 }
              ]
            },
            {
              title: 'Дополнительно',
              type: 'checkbox',
              items: [
                { label: 'Хрустящий бекон', delta: 110 },
                { label: 'Халапеньо', delta: 60 }
              ]
            }
          ]
        },
        {
          id: 'bun-2',
          cat: 'Бургеры',
          name: 'Трюфельный бургер с карамельным луком',
          weight: '310 г · 770 ккал',
          ingredients: 'Говядина Black Angus, сыр грюйер, луковый мармелад, трюфельный айоли.',
          price: 750
        },
        {
          id: 'bun-3',
          cat: 'Гарниры',
          name: 'Батат фри с соусом блю-чиз',
          weight: '180 г · 390 ккал',
          ingredients: 'Хрустящий батат, морская соль, дип из сыра с голубой плесенью.',
          price: 380
        }
      ]
    },
    {
      id: 'vesuvio-pasta',
      name: 'Casa Vesuvio',
      cuisine: 'italian',
      cuisineLabel: 'Итальянская кухня',
      rating: 4.9,
      reviews: 310,
      baseEta: 38,
      deliveryFee: 0,
      freeThreshold: 1500,
      minOrder: 750,
      promo: 'Шеф-меню',
      tint: '#F5E9DF',
      accentColor: '#D9381E',
      desc: 'Неаполитанская классика, лазанья болоньезе и морепродукты в белом вине.',
      dishes: [
        {
          id: 'ves-1',
          cat: 'Паста',
          name: 'Лазанья Болоньезе из печи',
          weight: '380 г · 790 ккал',
          ingredients: 'Томлёное рагу из говядины, соус бешамель, листы свежей пасты, пармезан.',
          price: 820
        },
        {
          id: 'ves-2',
          cat: 'Горячее',
          name: 'Вонголе в белом вине с тартином',
          weight: '350 г · 480 ккал',
          ingredients: 'Моллюски вонголе, чеснок, петрушка, оливковое масло, хрустящий хлеб.',
          price: 1090
        },
        {
          id: 'ves-3',
          cat: 'Десерты',
          name: 'Канноли с рикоттой и фисташкой',
          weight: '140 г · 390 ккал',
          ingredients: 'Хрустящая трубочка, крем из овечьей рикотты, дроблёная фисташка.',
          price: 440
        }
      ]
    }
  ];

  // Application State
  const state = {
    geo: {
      city: 'Москва',
      district: 'Патриаршие пруды',
      address: 'Москва, Малая Бронная, 18',
      etaOffset: 0
    },
    filters: {
      search: '',
      cuisine: 'all',
      fastOnly: false,
      freeOnly: false,
      sort: 'recommended'
    },
    activeRestaurantId: null,
    activeMenuCategory: 'all',
    cart: {
      restaurantId: null,
      items: [], // { uid, dishId, name, price, qty, optionsLabel }
      promoCode: ''
    },
    activeOrder: null,
    orderTimerId: null
  };

  // DOM References
  const els = {
    headerAddress: document.getElementById('header-address'),
    mobileAddressLabel: document.getElementById('mobile-address-label'),
    heroAddressInput: document.getElementById('hero-address-input'),
    heroAddressForm: document.getElementById('hero-address-form'),
    heroZoneStat: document.getElementById('hero-zone-stat'),
    detectGeoBtn: document.getElementById('detect-geo-btn'),
    districtChips: document.querySelectorAll('.district-chip'),
    searchInput: document.getElementById('search-input'),
    searchClear: document.getElementById('search-clear'),
    cuisineTabs: document.getElementById('cuisine-tabs'),
    fastToggle: document.getElementById('fast-delivery-toggle'),
    freeToggle: document.getElementById('free-delivery-toggle'),
    sortSelect: document.getElementById('sort-select'),
    catalogSection: document.getElementById('catalog-section'),
    restaurantGrid: document.getElementById('restaurant-grid'),
    catalogHeading: document.getElementById('catalog-heading'),
    catalogCountLabel: document.getElementById('catalog-count-label'),
    catalogEmpty: document.getElementById('catalog-empty'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    restaurantView: document.getElementById('restaurant-view'),
    backToCatalogBtn: document.getElementById('back-to-catalog-btn'),
    menuBreadcrumbName: document.getElementById('menu-breadcrumb-name'),
    restaurantHeroCard: document.getElementById('restaurant-hero-card'),
    menuCategoryNav: document.getElementById('menu-category-nav'),
    menuSections: document.getElementById('menu-sections'),
    inlineCartBox: document.getElementById('inline-cart-box'),
    headerCartCount: document.getElementById('header-cart-count'),
    headerCartTotal: document.getElementById('header-cart-total'),
    openCartBtn: document.getElementById('open-cart-btn'),
    closeCartBtn: document.getElementById('close-cart-btn'),
    cartBackdrop: document.getElementById('cart-backdrop'),
    cartDrawer: document.getElementById('cart-drawer'),
    cartRestSubtitle: document.getElementById('cart-rest-subtitle'),
    cartDrawerBody: document.getElementById('cart-drawer-body'),
    cartDrawerFoot: document.getElementById('cart-drawer-foot'),
    openGeoModalBtn: document.getElementById('open-geo-modal'),
    geoModal: document.getElementById('geo-modal'),
    geoModalForm: document.getElementById('geo-modal-form'),
    geoCitySelect: document.getElementById('geo-city-select'),
    geoStreetInput: document.getElementById('geo-street-input'),
    dishModal: document.getElementById('dish-modal'),
    dishModalRest: document.getElementById('dish-modal-rest'),
    dishModalTitle: document.getElementById('dish-modal-title'),
    dishModalBody: document.getElementById('dish-modal-body'),
    checkoutModal: document.getElementById('checkout-modal'),
    checkoutModalTitle: document.getElementById('checkout-modal-title'),
    checkoutModalBody: document.getElementById('checkout-modal-body'),
    openOrdersBtn: document.getElementById('open-orders-btn'),
    footerOrdersBtn: document.getElementById('footer-orders-btn'),
    activeOrderDot: document.getElementById('active-order-dot'),
    openMobileMenu: document.getElementById('open-mobile-menu'),
    closeMobileMenu: document.getElementById('close-mobile-menu'),
    mobileNavBackdrop: document.getElementById('mobile-nav-backdrop'),
    mobileNavDrawer: document.getElementById('mobile-nav-drawer'),
    mobileGeoTrigger: document.getElementById('mobile-geo-trigger'),
    mobileOrdersTrigger: document.getElementById('mobile-orders-trigger'),
    mobileCatalogLink: document.getElementById('mobile-catalog-link'),
    brandHome: document.getElementById('brand-home'),
    toastRegion: document.getElementById('toast-region')
  };

  // Helpers
  function formatRub(amount) {
    return `${amount.toLocaleString('ru-RU')} ₽`;
  }

  function getEta(rest) {
    return Math.max(18, rest.baseEta + state.geo.etaOffset);
  }

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    els.toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  function plateSvg(color) {
    return `
      <svg class="card-plate-art" viewBox="0 0 140 140" fill="none" aria-hidden="true">
        <circle cx="70" cy="70" r="62" fill="#FFFDF9" stroke="${color}" stroke-width="2" stroke-opacity="0.28"/>
        <circle cx="70" cy="70" r="46" fill="#F7F1E8" stroke="${color}" stroke-width="1.5" stroke-opacity="0.45"/>
        <circle cx="58" cy="62" r="14" fill="${color}" fill-opacity="0.2"/>
        <circle cx="82" cy="76" r="18" fill="${color}" fill-opacity="0.32"/>
        <path d="M48 86C58 92 78 92 92 80" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }

  function dishSvg(color) {
    return `
      <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="16" stroke="${color}" stroke-width="1.5" stroke-opacity="0.5"/>
        <circle cx="20" cy="20" r="10" fill="${color}" fill-opacity="0.18"/>
        <circle cx="17" cy="18" r="3" fill="${color}" fill-opacity="0.55"/>
        <circle cx="24" cy="22" r="2.5" fill="${color}" fill-opacity="0.4"/>
      </svg>
    `;
  }

  // Geolocation Update
  function updateGeoDisplay() {
    const shortLabel = `${state.geo.city}, ${state.geo.district}`;
    els.headerAddress.textContent = shortLabel;
    els.mobileAddressLabel.textContent = shortLabel;
    els.heroAddressInput.value = state.geo.address;
    const minEta = Math.min(...RESTAURANTS.map(getEta));
    els.heroZoneStat.textContent = `${RESTAURANTS.length} ресторанов в зоне · от ${minEta} мин`;

    els.districtChips.forEach((chip) => {
      const match = chip.dataset.district === state.geo.district;
      chip.classList.toggle('is-active', match);
    });
  }

  function setGeo(city, district, address, etaOffset = 0) {
    state.geo = { city, district, address, etaOffset };
    updateGeoDisplay();
    renderCatalog();
    if (state.activeRestaurantId) {
      renderRestaurantMenu(state.activeRestaurantId);
    }
    showToast(`Адрес обновлён: ${address}`);
  }

  // Filtering & Catalog Rendering
  function getFilteredRestaurants() {
    const q = state.filters.search.trim().toLowerCase();
    let list = RESTAURANTS.filter((r) => {
      if (state.filters.cuisine !== 'all' && r.cuisine !== state.filters.cuisine) return false;
      if (state.filters.fastOnly && getEta(r) > 35) return false;
      if (state.filters.freeOnly && r.deliveryFee > 0) return false;
      if (q) {
        const inRest =
          r.name.toLowerCase().includes(q) ||
          r.cuisineLabel.toLowerCase().includes(q) ||
          r.desc.toLowerCase().includes(q);
        const inDish = r.dishes.some(
          (d) => d.name.toLowerCase().includes(q) || d.ingredients.toLowerCase().includes(q)
        );
        if (!inRest && !inDish) return false;
      }
      return true;
    });

    if (state.filters.sort === 'fast') {
      list = [...list].sort((a, b) => getEta(a) - getEta(b));
    } else if (state.filters.sort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (state.filters.sort === 'min_order') {
      list = [...list].sort((a, b) => a.minOrder - b.minOrder);
    }

    return list;
  }

  function renderCatalog() {
    const list = getFilteredRestaurants();
    const hasActiveFilters =
      state.filters.cuisine !== 'all' ||
      state.filters.fastOnly ||
      state.filters.freeOnly ||
      state.filters.search.trim() !== '';

    els.resetFiltersBtn.hidden = !hasActiveFilters;
    els.catalogHeading.textContent = `Рестораны · ${state.geo.district}`;
    els.catalogCountLabel.textContent = `Показано ${list.length} из ${RESTAURANTS.length} заведений в зоне доставки`;

    if (list.length === 0) {
      els.restaurantGrid.innerHTML = '';
      els.catalogEmpty.hidden = false;
      return;
    }

    els.catalogEmpty.hidden = true;
    els.restaurantGrid.innerHTML = list
      .map((r) => {
        const eta = getEta(r);
        const deliveryText =
          r.deliveryFee === 0
            ? '<span class="delivery-free">Бесплатно</span>'
            : `Доставка ${formatRub(r.deliveryFee)}`;
        return `
          <article class="restaurant-card" tabindex="0" data-rest-id="${r.id}" aria-label="${r.name}, рейтинг ${r.rating}, доставка ${eta} мин">
            <div class="restaurant-card-visual" style="background-color: ${r.tint}">
              <div class="card-badges-top">
                <span class="eta-badge">${eta}–${eta + 10} мин</span>
                ${r.promo ? `<span class="promo-badge">${r.promo}</span>` : ''}
              </div>
              <span class="card-cuisine-kicker">${r.cuisineLabel}</span>
              ${plateSvg(r.accentColor)}
            </div>
            <div class="restaurant-card-body">
              <div class="card-title-row">
                <h3 class="card-title">${r.name}</h3>
                <span class="rating-pill">
                  <span class="rating-star" aria-hidden="true">★</span>
                  <span>${r.rating.toFixed(1)}</span>
                </span>
              </div>
              <p class="card-desc">${r.desc}</p>
              <div class="card-meta-foot">
                <span>От ${formatRub(r.minOrder)}</span>
                ${deliveryText}
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Restaurant Menu View
  function openRestaurant(restId) {
    const rest = RESTAURANTS.find((r) => r.id === restId);
    if (!rest) return;
    state.activeRestaurantId = restId;
    state.activeMenuCategory = 'all';

    els.catalogSection.hidden = true;
    els.restaurantView.hidden = false;
    renderRestaurantMenu(restId);
    renderInlineCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeRestaurantView() {
    state.activeRestaurantId = null;
    els.restaurantView.hidden = true;
    els.catalogSection.hidden = false;
  }

  function renderRestaurantMenu(restId) {
    const rest = RESTAURANTS.find((r) => r.id === restId);
    if (!rest) return;

    const eta = getEta(rest);
    els.menuBreadcrumbName.textContent = rest.name;

    els.restaurantHeroCard.innerHTML = `
      <div class="rest-hero-info">
        <span class="editorial-tag">${rest.cuisineLabel}</span>
        <h1>${rest.name}</h1>
        <p class="rest-hero-desc">${rest.desc}</p>
        <div class="rest-hero-stats">
          <span class="stat-chip">★ ${rest.rating.toFixed(1)} (${rest.reviews} отзывов)</span>
          <span class="stat-chip">Доставка ${eta}–${eta + 10} мин</span>
          <span class="stat-chip">Мин. заказ ${formatRub(rest.minOrder)}</span>
          <span class="stat-chip">${rest.deliveryFee === 0 ? 'Бесплатная доставка' : `Доставка ${formatRub(rest.deliveryFee)} (бесплатно от ${formatRub(rest.freeThreshold)})`}</span>
        </div>
      </div>
    `;

    const categories = ['all', ...new Set(rest.dishes.map((d) => d.cat))];
    els.menuCategoryNav.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="menu-cat-tab ${state.activeMenuCategory === cat ? 'is-active' : ''}" data-menu-cat="${cat}">
          ${cat === 'all' ? 'Всё меню' : cat}
        </button>
      `
      )
      .join('');

    const visibleCats =
      state.activeMenuCategory === 'all'
        ? categories.filter((c) => c !== 'all')
        : [state.activeMenuCategory];

    els.menuSections.innerHTML = visibleCats
      .map((cat) => {
        const dishes = rest.dishes.filter((d) => d.cat === cat);
        return `
          <div class="menu-category-block">
            <h2 class="menu-category-title">${cat}</h2>
            <div class="dishes-grid">
              ${dishes.map((dish) => renderDishCard(rest, dish)).join('')}
            </div>
          </div>
        `;
      })
      .join('');
  }

  function getDishCartQty(dishId) {
    return state.cart.items
      .filter((item) => item.dishId === dishId)
      .reduce((sum, item) => sum + item.qty, 0);
  }

  function renderDishCard(rest, dish) {
    const qty = getDishCartQty(dish.id);
    const hasOptions = Array.isArray(dish.options) && dish.options.length > 0;

    return `
      <article class="dish-card">
        <div class="dish-card-top">
          <div class="dish-thumb">${dishSvg(rest.accentColor)}</div>
          <div>
            <h3 class="dish-title">${dish.name}</h3>
            <div class="dish-weight">${dish.weight}</div>
            <p class="dish-ingredients">${dish.ingredients}</p>
          </div>
        </div>
        <div class="dish-card-foot">
          <span class="dish-price">${formatRub(dish.price)}</span>
          ${
            qty > 0 && !hasOptions
              ? `
                <div class="qty-control" aria-label="Количество ${dish.name}">
                  <button type="button" class="qty-btn" data-dish-dec="${dish.id}" aria-label="Уменьшить">−</button>
                  <span class="qty-val">${qty}</span>
                  <button type="button" class="qty-btn" data-dish-inc="${dish.id}" aria-label="Увеличить">+</button>
                </div>
              `
              : `
                <button type="button" class="dish-add-btn" data-dish-add="${dish.id}">
                  ${hasOptions ? 'Выбрать опции' : '+ Добавить'}${qty > 0 ? ` (${qty})` : ''}
                </button>
              `
          }
        </div>
      </article>
    `;
  }

  // Dish Options Modal
  function openDishOptionsModal(rest, dish) {
    els.dishModalRest.textContent = rest.name;
    els.dishModalTitle.textContent = dish.name;

    const groupsHtml = dish.options
      .map((group, gIdx) => {
        const itemsHtml = group.items
          .map((opt, oIdx) => {
            const checked = group.type === 'radio' && oIdx === 0 ? 'checked' : '';
            const deltaText = opt.delta > 0 ? `+${formatRub(opt.delta)}` : 'включено';
            return `
              <label class="option-row">
                <span>
                  <input type="${group.type}" name="opt-group-${gIdx}" value="${oIdx}" data-delta="${opt.delta}" data-label="${opt.label}" ${checked} />
                  ${opt.label}
                </span>
                <span>${deltaText}</span>
              </label>
            `;
          })
          .join('');
        return `
          <div class="option-group">
            <h3 class="option-group-title">${group.title}</h3>
            <div class="option-list">${itemsHtml}</div>
          </div>
        `;
      })
      .join('');

    els.dishModalBody.innerHTML = `
      <p class="modal-hint">${dish.ingredients} (${dish.weight})</p>
      <form id="dish-options-form">
        ${groupsHtml}
        <div class="modal-footer-actions">
          <button type="button" class="btn-outline" data-close-modal="dish-modal">Отмена</button>
          <button type="submit" class="btn-primary" id="dish-modal-submit">Добавить за ${formatRub(dish.price)}</button>
        </div>
      </form>
    `;

    const form = document.getElementById('dish-options-form');
    const submitBtn = document.getElementById('dish-modal-submit');

    function calcModalPrice() {
      let extra = 0;
      const chosen = [];
      form.querySelectorAll('input:checked').forEach((inp) => {
        extra += Number(inp.dataset.delta || 0);
        chosen.push(inp.dataset.label);
      });
      return { total: dish.price + extra, labels: chosen };
    }

    form.addEventListener('change', () => {
      const { total } = calcModalPrice();
      submitBtn.textContent = `Добавить за ${formatRub(total)}`;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const { total, labels } = calcModalPrice();
      addToCart(rest, dish, total, labels.join(', '));
      closeModal('dish-modal');
    });

    openModal('dish-modal');
  }

  // Cart Logic
  function addToCart(rest, dish, unitPrice, optionsLabel = '') {
    if (state.cart.restaurantId && state.cart.restaurantId !== rest.id && state.cart.items.length > 0) {
      const prevRest = RESTAURANTS.find((r) => r.id === state.cart.restaurantId);
      const ok = window.confirm(
        `В корзине уже есть блюда из «${prevRest ? prevRest.name : 'другого ресторана'}». Очистить корзину и добавить блюдо из «${rest.name}»?`
      );
      if (!ok) return;
      state.cart.items = [];
      state.cart.promoCode = '';
    }

    state.cart.restaurantId = rest.id;
    const uid = `${dish.id}::${optionsLabel}`;
    const existing = state.cart.items.find((i) => i.uid === uid);

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.items.push({
        uid,
        dishId: dish.id,
        name: dish.name,
        price: unitPrice,
        qty: 1,
        optionsLabel
      });
    }

    syncCartUI();
    showToast(`Добавлено: ${dish.name}`);
  }

  function updateCartItemQty(uid, delta) {
    const idx = state.cart.items.findIndex((i) => i.uid === uid);
    if (idx === -1) return;
    state.cart.items[idx].qty += delta;
    if (state.cart.items[idx].qty <= 0) {
      state.cart.items.splice(idx, 1);
    }
    if (state.cart.items.length === 0) {
      state.cart.restaurantId = null;
      state.cart.promoCode = '';
    }
    syncCartUI();
  }

  function getCartTotals() {
    const rest = RESTAURANTS.find((r) => r.id === state.cart.restaurantId);
    const subtotal = state.cart.items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const count = state.cart.items.reduce((sum, i) => sum + i.qty, 0);

    let discount = 0;
    if (state.cart.promoCode === 'REST20') {
      discount = Math.round(subtotal * 0.2);
    }

    let delivery = 0;
    if (rest && count > 0) {
      if (state.cart.promoCode === 'FREE' || subtotal >= rest.freeThreshold) {
        delivery = 0;
      } else {
        delivery = rest.deliveryFee;
      }
    }

    const total = Math.max(0, subtotal - discount + delivery);
    return { rest, subtotal, discount, delivery, total, count };
  }

  function syncCartUI() {
    const { count, total } = getCartTotals();
    els.headerCartCount.textContent = String(count);
    els.headerCartTotal.textContent = count > 0 ? formatRub(total) : 'Корзина';

    renderCartDrawer();
    renderInlineCart();
    if (state.activeRestaurantId) {
      renderRestaurantMenu(state.activeRestaurantId);
    }
  }

  function renderInlineCart() {
    if (!els.inlineCartBox) return;
    const { rest, subtotal, delivery, total, count } = getCartTotals();

    if (count === 0) {
      els.inlineCartBox.innerHTML = `
        <h3 class="inline-cart-title">Ваш заказ</h3>
        <span class="inline-cart-sub">Выберите блюда из меню слева</span>
        <p class="modal-hint" style="margin-bottom:0">Минимальная сумма заказа зависит от выбранного ресторана.</p>
      `;
      return;
    }

    els.inlineCartBox.innerHTML = `
      <h3 class="inline-cart-title">Ваш заказ</h3>
      <span class="inline-cart-sub">${rest.name} · ${count} поз.</span>
      <div class="summary-lines">
        <div class="summary-line"><span>Блюда</span><span>${formatRub(subtotal)}</span></div>
        <div class="summary-line"><span>Доставка</span><span>${delivery === 0 ? 'Бесплатно' : formatRub(delivery)}</span></div>
        <div class="summary-line total"><span>Итого</span><span>${formatRub(total)}</span></div>
      </div>
      <button type="button" class="btn-primary full-width" id="inline-open-cart-btn">Перейти к оформлению</button>
    `;
  }

  function renderCartDrawer() {
    const { rest, subtotal, discount, delivery, total, count } = getCartTotals();

    if (count === 0 || !rest) {
      els.cartRestSubtitle.textContent = 'Пока пусто';
      els.cartDrawerBody.innerHTML = `
        <div class="empty-state" style="margin-top: 20px;">
          <h3>Корзина пуста</h3>
          <p>Выберите ресторан и добавьте блюда — мы рассчитаем точное время доставки.</p>
        </div>
      `;
      els.cartDrawerFoot.hidden = true;
      return;
    }

    els.cartRestSubtitle.textContent = `Ресторан: ${rest.name}`;
    const remainingForFree = Math.max(0, rest.freeThreshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / rest.freeThreshold) * 100));

    const freeBarHtml =
      rest.deliveryFee === 0 || delivery === 0
        ? `<div class="free-delivery-bar"><strong>Доставка бесплатная</strong><div class="progress-track"><div class="progress-fill" style="width:100%"></div></div></div>`
        : `<div class="free-delivery-bar">Добавьте ещё на <strong>${formatRub(remainingForFree)}</strong> для бесплатной доставки<div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div></div>`;

    const itemsHtml = state.cart.items
      .map(
        (item) => `
        <div class="cart-item-row">
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            ${item.optionsLabel ? `<div class="cart-item-meta">${item.optionsLabel}</div>` : ''}
          </div>
          <div class="cart-item-right">
            <span class="cart-item-price">${formatRub(item.price * item.qty)}</span>
            <div class="qty-control">
              <button type="button" class="qty-btn" data-cart-dec="${item.uid}" aria-label="Уменьшить">−</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-cart-inc="${item.uid}" aria-label="Увеличить">+</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    els.cartDrawerBody.innerHTML = `
      ${freeBarHtml}
      <div class="cart-items-list">${itemsHtml}</div>
      <form class="promo-row" id="promo-form">
        <input type="text" id="promo-input" placeholder="Промокод (REST20 или FREE)" value="${state.cart.promoCode}" />
        <button type="submit" class="btn-outline" style="height:38px;padding:0 14px;font-size:13px;">Применить</button>
      </form>
      <p class="promo-hint">Доступны промокоды: <strong>REST20</strong> (-20%) и <strong>FREE</strong> (0 ₽ доставка).</p>
    `;

    const belowMin = subtotal < rest.minOrder;
    els.cartDrawerFoot.hidden = false;
    els.cartDrawerFoot.innerHTML = `
      <div class="summary-lines">
        <div class="summary-line"><span>Стоимость блюд</span><span>${formatRub(subtotal)}</span></div>
        ${discount > 0 ? `<div class="summary-line"><span>Скидка (${state.cart.promoCode})</span><span>−${formatRub(discount)}</span></div>` : ''}
        <div class="summary-line"><span>Доставка (${getEta(rest)} мин)</span><span>${delivery === 0 ? 'Бесплатно' : formatRub(delivery)}</span></div>
        <div class="summary-line total"><span>Итого к оплате</span><span>${formatRub(total)}</span></div>
      </div>
      ${
        belowMin
          ? `<p class="field-error" style="margin:0 0 10px;">Минимальный заказ — ${formatRub(rest.minOrder)} (не хватает ${formatRub(rest.minOrder - subtotal)})</p>`
          : ''
      }
      <button type="button" class="btn-primary full-width" id="proceed-checkout-btn" ${belowMin ? 'disabled' : ''}>
        Оформить заказ · ${formatRub(total)}
      </button>
    `;
  }

  // Checkout & Live Order Tracking
  function openCheckoutModal() {
    closeCartDrawer();
    const { rest, total } = getCartTotals();
    if (!rest) return;

    els.checkoutModalTitle.textContent = 'Оформление заказа';
    els.checkoutModalBody.innerHTML = `
      <form id="checkout-form" novalidate>
        <div class="form-field">
          <label for="co-address">Адрес доставки</label>
          <input type="text" id="co-address" required value="${state.geo.address}" />
        </div>
        <div class="checkout-grid">
          <div class="form-field">
            <label for="co-entrance">Подъезд и этаж</label>
            <input type="text" id="co-entrance" placeholder="Подъезд 2, этаж 4" />
          </div>
          <div class="form-field">
            <label for="co-flat">Квартира / офис</label>
            <input type="text" id="co-flat" required placeholder="Кв. 42" />
          </div>
        </div>
        <div class="checkout-grid">
          <div class="form-field">
            <label for="co-name">Имя получателя</label>
            <input type="text" id="co-name" required placeholder="Алексей" />
          </div>
          <div class="form-field">
            <label for="co-phone">Телефон для курьера</label>
            <input type="tel" id="co-phone" required placeholder="+7 (999) 123-45-67" />
          </div>
        </div>
        <div class="form-field">
          <label>Способ оплаты</label>
          <div class="payment-methods" id="payment-methods">
            <button type="button" class="pay-option is-selected" data-pay="Картой онлайн">Картой онлайн</button>
            <button type="button" class="pay-option" data-pay="СБП">СБП</button>
            <button type="button" class="pay-option" data-pay="Картой курьеру">Курьеру</button>
          </div>
        </div>
        <div class="form-field">
          <label for="co-comment">Комментарий кухне или курьеру</label>
          <textarea id="co-comment" rows="2" placeholder="Домофон 42К, приборы на 2 персоны"></textarea>
        </div>
        <div id="checkout-error" class="field-error" hidden></div>
        <div class="modal-footer-actions">
          <button type="button" class="btn-outline" data-close-modal="checkout-modal">Назад</button>
          <button type="submit" class="btn-primary">Подтвердить заказ · ${formatRub(total)}</button>
        </div>
      </form>
    `;

    let selectedPay = 'Картой онлайн';
    const payWrap = document.getElementById('payment-methods');
    payWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('.pay-option');
      if (!btn) return;
      payWrap.querySelectorAll('.pay-option').forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedPay = btn.dataset.pay;
    });

    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const addr = document.getElementById('co-address').value.trim();
      const flat = document.getElementById('co-flat').value.trim();
      const name = document.getElementById('co-name').value.trim();
      const phone = document.getElementById('co-phone').value.trim();
      const errBox = document.getElementById('checkout-error');

      if (!addr || !flat || !name || phone.replace(/\D/g, '').length < 10) {
        errBox.textContent = 'Пожалуйста, заполните адрес, квартиру, имя и корректный номер телефона.';
        errBox.hidden = false;
        return;
      }

      errBox.hidden = true;
      createOrder({
        id: `RS-${Math.floor(1000 + Math.random() * 9000)}`,
        restName: rest.name,
        eta: getEta(rest),
        address: `${addr}, ${flat}`,
        payment: selectedPay,
        total,
        step: 1
      });
    });

    openModal('checkout-modal');
  }

  function createOrder(order) {
    if (state.orderTimerId) clearInterval(state.orderTimerId);
    state.activeOrder = order;
    state.cart = { restaurantId: null, items: [], promoCode: '' };
    syncCartUI();
    els.activeOrderDot.hidden = false;
    renderOrderTracker();
    showToast(`Заказ ${order.id} передан на кухню`);

    state.orderTimerId = setInterval(() => {
      if (!state.activeOrder) return;
      if (state.activeOrder.step < 4) {
        state.activeOrder.step += 1;
        if (!els.checkoutModal.hidden) {
          renderOrderTracker();
        }
      } else {
        clearInterval(state.orderTimerId);
      }
    }, 5000);
  }

  function renderOrderTracker() {
    const order = state.activeOrder;
    if (!order) {
      els.checkoutModalTitle.textContent = 'Мои заказы';
      els.checkoutModalBody.innerHTML = `
        <div class="empty-state">
          <h3>Активных заказов пока нет</h3>
          <p>Оформите заказ из любого ресторана, чтобы отслеживать его статус здесь.</p>
        </div>
      `;
      return;
    }

    const steps = [
      'Принят рестораном',
      'Готовится на кухне',
      'Курьер в пути',
      'Доставлен'
    ];

    els.checkoutModalTitle.textContent = `Заказ ${order.id}`;
    els.checkoutModalBody.innerHTML = `
      <div class="tracker-box">
        <div class="card-title-row">
          <div>
            <strong>${order.restName}</strong>
            <div class="cart-item-meta">${order.address} · ${order.payment}</div>
          </div>
          <span class="eta-badge">~${order.eta} мин</span>
        </div>
        <div class="tracker-steps">
          ${steps
            .map(
              (label, idx) => `
              <div class="tracker-step ${order.step >= idx + 1 ? 'is-done' : ''}">
                ${idx + 1}. ${label}
              </div>
            `
            )
            .join('')}
        </div>
        <div class="summary-line total" style="border-top:1px solid var(--border);padding-top:10px;">
          <span>Оплачено</span>
          <span>${formatRub(order.total)}</span>
        </div>
      </div>
      <div class="modal-footer-actions">
        <button type="button" class="btn-primary" data-close-modal="checkout-modal">Вернуться к ресторанам</button>
      </div>
    `;
  }

  // Modal & Drawer Helpers
  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  }

  function openCartDrawer() {
    els.cartBackdrop.hidden = false;
    els.cartDrawer.hidden = false;
  }

  function closeCartDrawer() {
    els.cartBackdrop.hidden = true;
    els.cartDrawer.hidden = true;
  }

  function toggleMobileMenu(open) {
    els.mobileNavBackdrop.hidden = !open;
    els.mobileNavDrawer.hidden = !open;
    els.openMobileMenu.setAttribute('aria-expanded', String(open));
  }

  // Event Listeners
  function bindEvents() {
    els.brandHome.addEventListener('click', (e) => {
      e.preventDefault();
      closeRestaurantView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    els.backToCatalogBtn.addEventListener('click', closeRestaurantView);

    // Hero Address Form & Districts
    els.heroAddressForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = els.heroAddressInput.value.trim();
      if (!val) {
        showToast('Введите улицу и номер дома');
        return;
      }
      setGeo(state.geo.city, 'Выбранный адрес', val, 1);
      els.catalogSection.scrollIntoView({ behavior: 'smooth' });
    });

    els.detectGeoBtn.addEventListener('click', () => {
      setGeo('Москва', 'Патриаршие пруды', 'Москва, Малая Бронная, 18', 0);
    });

    els.districtChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        setGeo(
          chip.dataset.city,
          chip.dataset.district,
          chip.dataset.address,
          Number(chip.dataset.etaOffset || 0)
        );
      });
    });

    // Geo Modal
    els.openGeoModalBtn.addEventListener('click', () => {
      els.geoCitySelect.value = state.geo.city;
      els.geoStreetInput.value = state.geo.address.replace(/^[^,]+,\s*/, '');
      openModal('geo-modal');
    });

    els.geoModalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const city = els.geoCitySelect.value;
      const street = els.geoStreetInput.value.trim();
      if (!street) return;
      setGeo(city, street.split(',')[0], `${city}, ${street}`, 2);
      closeModal('geo-modal');
    });

    els.geoModal.addEventListener('click', (e) => {
      const btn = e.target.closest('.saved-addr-btn');
      if (!btn) return;
      setGeo(
        btn.dataset.city,
        btn.dataset.district,
        `${btn.dataset.city}, ${btn.dataset.street}`,
        Number(btn.dataset.offset || 0)
      );
      closeModal('geo-modal');
    });

    // Search & Filters
    els.searchInput.addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      els.searchClear.hidden = state.filters.search.length === 0;
      if (state.activeRestaurantId) closeRestaurantView();
      renderCatalog();
    });

    els.searchClear.addEventListener('click', () => {
      state.filters.search = '';
      els.searchInput.value = '';
      els.searchClear.hidden = true;
      renderCatalog();
    });

    els.cuisineTabs.addEventListener('click', (e) => {
      const tab = e.target.closest('.cuisine-chip');
      if (!tab) return;
      state.filters.cuisine = tab.dataset.cuisine;
      els.cuisineTabs.querySelectorAll('.cuisine-chip').forEach((c) => {
        const active = c === tab;
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      if (state.activeRestaurantId) closeRestaurantView();
      renderCatalog();
    });

    els.fastToggle.addEventListener('click', () => {
      state.filters.fastOnly = !state.filters.fastOnly;
      els.fastToggle.setAttribute('aria-pressed', String(state.filters.fastOnly));
      renderCatalog();
    });

    els.freeToggle.addEventListener('click', () => {
      state.filters.freeOnly = !state.filters.freeOnly;
      els.freeToggle.setAttribute('aria-pressed', String(state.filters.freeOnly));
      renderCatalog();
    });

    els.sortSelect.addEventListener('change', (e) => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });

    function resetAllFilters() {
      state.filters = { search: '', cuisine: 'all', fastOnly: false, freeOnly: false, sort: 'recommended' };
      els.searchInput.value = '';
      els.searchClear.hidden = true;
      els.sortSelect.value = 'recommended';
      els.fastToggle.setAttribute('aria-pressed', 'false');
      els.freeToggle.setAttribute('aria-pressed', 'false');
      els.cuisineTabs.querySelectorAll('.cuisine-chip').forEach((c) => {
        const active = c.dataset.cuisine === 'all';
        c.classList.toggle('is-active', active);
        c.setAttribute('aria-selected', String(active));
      });
      renderCatalog();
    }

    els.resetFiltersBtn.addEventListener('click', resetAllFilters);
    els.emptyResetBtn.addEventListener('click', resetAllFilters);

    // Restaurant Card Click / Keyboard
    els.restaurantGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.restaurant-card');
      if (card) openRestaurant(card.dataset.restId);
    });

    els.restaurantGrid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.restaurant-card');
        if (card) {
          e.preventDefault();
          openRestaurant(card.dataset.restId);
        }
      }
    });

    // Menu Category & Dish Actions
    els.menuCategoryNav.addEventListener('click', (e) => {
      const tab = e.target.closest('.menu-cat-tab');
      if (!tab) return;
      state.activeMenuCategory = tab.dataset.menuCat;
      renderRestaurantMenu(state.activeRestaurantId);
    });

    els.menuSections.addEventListener('click', (e) => {
      const rest = RESTAURANTS.find((r) => r.id === state.activeRestaurantId);
      if (!rest) return;

      const addBtn = e.target.closest('[data-dish-add]');
      if (addBtn) {
        const dish = rest.dishes.find((d) => d.id === addBtn.dataset.dishAdd);
        if (!dish) return;
        if (dish.options && dish.options.length > 0) {
          openDishOptionsModal(rest, dish);
        } else {
          addToCart(rest, dish, dish.price);
        }
        return;
      }

      const incBtn = e.target.closest('[data-dish-inc]');
      if (incBtn) {
        updateCartItemQty(`${incBtn.dataset.dishInc}::`, 1);
        return;
      }

      const decBtn = e.target.closest('[data-dish-dec]');
      if (decBtn) {
        updateCartItemQty(`${decBtn.dataset.dishDec}::`, -1);
      }
    });

    // Cart Drawer & Inline Cart
    els.openCartBtn.addEventListener('click', openCartDrawer);
    els.closeCartBtn.addEventListener('click', closeCartDrawer);
    els.cartBackdrop.addEventListener('click', closeCartDrawer);

    els.inlineCartBox.addEventListener('click', (e) => {
      if (e.target.id === 'inline-open-cart-btn') {
        openCartDrawer();
      }
    });

    els.cartDrawerBody.addEventListener('click', (e) => {
      const inc = e.target.closest('[data-cart-inc]');
      if (inc) updateCartItemQty(inc.dataset.cartInc, 1);
      const dec = e.target.closest('[data-cart-dec]');
      if (dec) updateCartItemQty(dec.dataset.cartDec, -1);
    });

    els.cartDrawerBody.addEventListener('submit', (e) => {
      if (e.target.id !== 'promo-form') return;
      e.preventDefault();
      const code = document.getElementById('promo-input').value.trim().toUpperCase();
      if (code === 'REST20' || code === 'FREE' || code === '') {
        state.cart.promoCode = code;
        syncCartUI();
        showToast(code ? `Промокод ${code} применён` : 'Промокод снят');
      } else {
        showToast('Промокод не найден. Попробуйте REST20 или FREE');
      }
    });

    els.cartDrawerFoot.addEventListener('click', (e) => {
      if (e.target.id === 'proceed-checkout-btn') {
        openCheckoutModal();
      }
    });

    // Orders & Tracker
    function openOrdersModal() {
      renderOrderTracker();
      openModal('checkout-modal');
    }

    els.openOrdersBtn.addEventListener('click', openOrdersModal);
    els.footerOrdersBtn.addEventListener('click', openOrdersModal);

    // Mobile Menu
    els.openMobileMenu.addEventListener('click', () => toggleMobileMenu(true));
    els.closeMobileMenu.addEventListener('click', () => toggleMobileMenu(false));
    els.mobileNavBackdrop.addEventListener('click', () => toggleMobileMenu(false));
    els.mobileGeoTrigger.addEventListener('click', () => {
      toggleMobileMenu(false);
      openModal('geo-modal');
    });
    els.mobileOrdersTrigger.addEventListener('click', () => {
      toggleMobileMenu(false);
      openOrdersModal();
    });
    els.mobileCatalogLink.addEventListener('click', () => {
      toggleMobileMenu(false);
      closeRestaurantView();
    });

    // Global Modal Close & Escape
    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList.contains('modal-backdrop')) {
        e.target.hidden = true;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('geo-modal');
        closeModal('dish-modal');
        closeModal('checkout-modal');
        closeCartDrawer();
        toggleMobileMenu(false);
      }
    });
  }

  // Init
  updateGeoDisplay();
  renderCatalog();
  syncCartUI();
  bindEvents();
})();
