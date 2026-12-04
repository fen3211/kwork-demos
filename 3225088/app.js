(() => {
  'use strict';

  const FREE_DELIVERY_THRESHOLD = 2500;
  const BASE_DELIVERY_FEE = 190;
  const PROMO_CODES = {
    SOHO15: 0.15,
    LA15: 0.15,
  };

  const ADDRESS_SUGGESTIONS = [
    { address: 'ул. Малая Бронная, 24', district: 'Патрики', etaOffset: 0 },
    { address: 'ул. Большая Никитская, 22', district: 'Тверской', etaOffset: 2 },
    { address: 'ул. Новый Арбат, 15', district: 'Арбат', etaOffset: 3 },
    { address: 'ул. Пятницкая, 31', district: 'Замоскворечье', etaOffset: 4 },
    { address: 'Комсомольский пр-т, 28', district: 'Хамовники', etaOffset: 5 },
    { address: 'ул. Покровка, 18', district: 'Китай-город', etaOffset: 1 },
  ];

  const RESTAURANTS = [
    {
      id: 'forno-brera',
      name: 'Forno Brera',
      cuisine: 'pizza',
      cuisineLabel: 'Неаполитанская печь',
      rating: 4.9,
      reviews: 412,
      etaMin: 22,
      minOrder: 900,
      image: './img/pizza.jpg',
      featured: true,
      description:
        'Дровяная печь на 450 °C, тесто 48-часовой ферментации на муке Tipo 00 и буратта из собственной сыроварни.',
      menu: [
        {
          category: 'Пицца из печи',
          items: [
            { id: 'fb-1', name: 'Маргарита с фьор ди латте', weight: '410 г', price: 790, desc: 'Томаты Сан-Марцано, моцарелла фьор ди латте, базилик, оливковое масло.' },
            { id: 'fb-2', name: 'Дьявола с острой салями', weight: '430 г', price: 940, desc: 'Пикантная калабрийская салями, красный лук, томатный соус, орегано.' },
            { id: 'fb-3', name: 'Трюфельная с белыми грибами', weight: '420 г', price: 1180, desc: 'Сливочный крем, белые грибы, трюфельная паста, пармезан 24 мес.' },
          ],
        },
        {
          category: 'Антипасти и напитки',
          items: [
            { id: 'fb-4', name: 'Страчателла с печёным перцем', weight: '220 г', price: 690, desc: 'Нежная страчателла, маринованный сладкий перец, фокачча.' },
            { id: 'fb-5', name: 'Домашний лимонад Юдзу-Базилик', weight: '330 мл', price: 340, desc: 'Свежевыжатый юдзу, лимон, зелёный базилик.' },
          ],
        },
      ],
    },
    {
      id: 'blanchette-bistro',
      name: 'Blanchette Bistro',
      cuisine: 'pasta',
      cuisineLabel: 'Паста и бистро',
      rating: 4.8,
      reviews: 328,
      etaMin: 25,
      minOrder: 1000,
      image: './img/pasta.jpg',
      featured: false,
      description:
        'Камерное бистро в духе Сохо: свежая яичная паста ручной раскатки, томлёные щёчки и тёплый бриошь.',
      menu: [
        {
          category: 'Свежая паста',
          items: [
            { id: 'bb-1', name: 'Тальолини Качо э Пепе', weight: '290 г', price: 860, desc: 'Выдержанный пекорино романо, свежемолотый чёрный перец телличерри.' },
            { id: 'bb-2', name: 'Ригатони с рагу из утки', weight: '320 г', price: 1090, desc: 'Томлёная в красном вине утка, розмарин, выдержанный пармезан.' },
            { id: 'bb-3', name: 'Равиоли с рикоттой и шалфеем', weight: '270 г', price: 890, desc: 'Коричневое сливочное масло, хрустящий шалфей, кедровый орех.' },
          ],
        },
        {
          category: 'Десерты',
          items: [
            { id: 'bb-4', name: 'Баскский чизкейк', weight: '160 г', price: 540, desc: 'Карамелизированная корочка и кремовая сердцевина с мадагаскарской ванилью.' },
          ],
        },
      ],
    },
    {
      id: 'kuro-izakaya',
      name: 'Kuro Izakaya',
      cuisine: 'asian',
      cuisineLabel: 'Азия и рамен',
      rating: 4.9,
      reviews: 504,
      etaMin: 24,
      minOrder: 900,
      image: './img/asian.jpg',
      featured: false,
      description:
        'Токийский рамен на 14-часовом бульоне тонкоцу, хрустящие гёдза и роллы с охлаждённым лососем.',
      menu: [
        {
          category: 'Рамен и вок',
          items: [
            { id: 'ki-1', name: 'Сёю Рамен с уткой тясю', weight: '520 г', price: 880, desc: 'Насыщенный бульон, маринованное яйцо адзитама, нори, зелёный лук.' },
            { id: 'ki-2', name: 'Острый Тантанмен', weight: '510 г', price: 920, desc: 'Кунжутная паста, острый чили-масло, рубленая говядина, бок-чой.' },
          ],
        },
        {
          category: 'Закуски',
          items: [
            { id: 'ki-3', name: 'Гёдза с креветкой и имбирём', weight: '190 г', price: 590, desc: '6 штук, обжаренных до хрустящего донышка, соус понзу.' },
            { id: 'ki-4', name: 'Эдамаме с морской солью', weight: '150 г', price: 390, desc: 'Тёплые стручки соевых бобов с хлопьями мальдонской соли.' },
          ],
        },
      ],
    },
    {
      id: 'mornings-patriks',
      name: 'Утро на Патриках',
      cuisine: 'breakfast',
      cuisineLabel: 'Завтраки и спешелти',
      rating: 4.7,
      reviews: 276,
      etaMin: 19,
      minOrder: 700,
      image: './img/breakfast.jpg',
      featured: false,
      description:
        'Завтраки весь день: яйца Бенедикт на бриоши, сырники из топлёного творога и фильтр-кофе свежей обжарки.',
      menu: [
        {
          category: 'Завтраки',
          items: [
            { id: 'mp-1', name: 'Бенедикт с лососем гравлакс', weight: '280 г', price: 780, desc: 'Тёплая бриошь, два яйца пашот, голландский соус, шпинат.' },
            { id: 'mp-2', name: 'Сырники из топлёного творога', weight: '240 г', price: 560, desc: 'С вишнёвым компоте и домашней сметаной.' },
            { id: 'mp-3', name: 'Зелёный боул с авокадо и киноа', weight: '310 г', price: 690, desc: 'Авокадо, яйцо всмятку, эдамаме, лимонная заправка.' },
          ],
        },
        {
          category: 'Кофе',
          items: [
            { id: 'mp-4', name: 'Флэт Уайт Эфиопия', weight: '220 мл', price: 320, desc: 'Двойной эспрессо на зерне мытой обработки, бархатная микропена.' },
          ],
        },
      ],
    },
    {
      id: 'osteria-rosso',
      name: 'Osteria Rosso',
      cuisine: 'pizza',
      cuisineLabel: 'Пицца и римская кухня',
      rating: 4.8,
      reviews: 195,
      etaMin: 31,
      minOrder: 1100,
      image: './img/hero.png',
      featured: false,
      description:
        'Хрустящая римская пинса, запечённые артишоки и винная гастрономия северной Италии.',
      menu: [
        {
          category: 'Римская пинса',
          items: [
            { id: 'or-1', name: 'Пинса с прошутто и руколой', weight: '390 г', price: 980, desc: 'Пармская ветчина 18 месяцев, свежая рукола, моцарелла.' },
            { id: 'or-2', name: 'Четыре сыра с грушей', weight: '380 г', price: 910, desc: 'Горгонзола, таледжо, моцарелла, пармезан и карамелизованная груша.' },
          ],
        },
        {
          category: 'Горячее',
          items: [
            { id: 'or-3', name: 'Лазанья Болоньезе', weight: '350 г', price: 890, desc: 'Классическое рагу из говядины, соус бешамель, хрустящая корочка.' },
          ],
        },
      ],
    },
    {
      id: 'shiso-bar',
      name: 'Shiso & Bowl',
      cuisine: 'asian',
      cuisineLabel: 'Азия и поке',
      rating: 4.7,
      reviews: 214,
      etaMin: 28,
      minOrder: 850,
      image: './img/asian.jpg',
      featured: false,
      description:
        'Сбалансированные поке с тунцом блюфин, хрустящие баклажаны в сладком чили и матча-десерты.',
      menu: [
        {
          category: 'Поке и горячее',
          items: [
            { id: 'sb-1', name: 'Поке с лососем и манго', weight: '340 г', price: 820, desc: 'Рис для суши, охлаждённый лосось, спелое манго, чука, соус спайси.' },
            { id: 'sb-2', name: 'Хрустящие баклажаны с томатами', weight: '260 г', price: 640, desc: 'Кинза, сладкий чили-соус, кунжут.' },
          ],
        },
      ],
    },
  ];

  // APPLICATION STATE
  const state = {
    address: 'ул. Малая Бронная, 24',
    district: 'Патрики',
    etaOffset: 0,
    cuisine: 'all',
    maxTime: 'all',
    search: '',
    sort: 'recommended',
    activeRestaurantId: null,
    activeMenuCategory: 'all',
    cart: {
      restaurantId: null,
      items: [], // { id, name, price, qty }
      cutlery: true,
      promoCode: null,
    },
    pendingAdd: null,
    drawerStep: 'cart', // 'cart' | 'checkout' | 'success'
  };

  // DOM REFERENCES
  const el = {
    headerAddressBtn: document.getElementById('headerAddressBtn'),
    headerAddressLabel: document.getElementById('headerAddressLabel'),
    headerEtaBadge: document.getElementById('headerEtaBadge'),
    headerCartCount: document.getElementById('headerCartCount'),
    headerCartTotal: document.getElementById('headerCartTotal'),
    openCartBtn: document.getElementById('openCartBtn'),
    addressForm: document.getElementById('addressForm'),
    addressInput: document.getElementById('addressInput'),
    geoDetectBtn: document.getElementById('geoDetectBtn'),
    addressSuggestions: document.getElementById('addressSuggestions'),
    districtChips: document.querySelectorAll('.district-chip'),
    cuisineTabs: document.querySelectorAll('.cuisine-tab'),
    timeBtns: document.querySelectorAll('.time-btn'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    catalogKicker: document.getElementById('catalogKicker'),
    catalogCount: document.getElementById('catalogCount'),
    restaurantList: document.getElementById('restaurantList'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    mobileCartBar: document.getElementById('mobileCartBar'),
    mobileCartCount: document.getElementById('mobileCartCount'),
    mobileCartTotal: document.getElementById('mobileCartTotal'),
    // Menu modal
    menuModalBackdrop: document.getElementById('menuModalBackdrop'),
    closeMenuBtn: document.getElementById('closeMenuBtn'),
    menuCartShortcut: document.getElementById('menuCartShortcut'),
    menuShortcutTotal: document.getElementById('menuShortcutTotal'),
    menuHero: document.getElementById('menuHero'),
    menuCategoriesBar: document.getElementById('menuCategoriesBar'),
    menuItemsWrap: document.getElementById('menuItemsWrap'),
    // Cart drawer
    cartBackdrop: document.getElementById('cartBackdrop'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartRestaurantKicker: document.getElementById('cartRestaurantKicker'),
    cartDrawerTitle: document.getElementById('cartDrawerTitle'),
    cartView: document.getElementById('cartView'),
    checkoutView: document.getElementById('checkoutView'),
    orderSuccessView: document.getElementById('orderSuccessView'),
    cartEmptyState: document.getElementById('cartEmptyState'),
    cartFilledState: document.getElementById('cartFilledState'),
    browseRestaurantsBtn: document.getElementById('browseRestaurantsBtn'),
    meterText: document.getElementById('meterText'),
    meterFill: document.getElementById('meterFill'),
    cartItemsList: document.getElementById('cartItemsList'),
    cutleryCheckbox: document.getElementById('cutleryCheckbox'),
    promoForm: document.getElementById('promoForm'),
    promoInput: document.getElementById('promoInput'),
    promoFeedback: document.getElementById('promoFeedback'),
    cartSummary: document.getElementById('cartSummary'),
    cartDrawerFooter: document.getElementById('cartDrawerFooter'),
    proceedCheckoutBtn: document.getElementById('proceedCheckoutBtn'),
    proceedCheckoutSum: document.getElementById('proceedCheckoutSum'),
    // Checkout
    backToCartBtn: document.getElementById('backToCartBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    checkoutAddress: document.getElementById('checkoutAddress'),
    checkoutName: document.getElementById('checkoutName'),
    checkoutPhone: document.getElementById('checkoutPhone'),
    checkoutApt: document.getElementById('checkoutApt'),
    checkoutEntrance: document.getElementById('checkoutEntrance'),
    checkoutFloor: document.getElementById('checkoutFloor'),
    checkoutComment: document.getElementById('checkoutComment'),
    checkoutError: document.getElementById('checkoutError'),
    checkoutTotalValue: document.getElementById('checkoutTotalValue'),
    // Order Success
    orderNumberHeading: document.getElementById('orderNumberHeading'),
    orderSuccessSub: document.getElementById('orderSuccessSub'),
    orderReceipt: document.getElementById('orderReceipt'),
    newOrderBtn: document.getElementById('newOrderBtn'),
    // Confirm switch
    switchConfirmBackdrop: document.getElementById('switchConfirmBackdrop'),
    switchConfirmText: document.getElementById('switchConfirmText'),
    cancelSwitchBtn: document.getElementById('cancelSwitchBtn'),
    confirmSwitchBtn: document.getElementById('confirmSwitchBtn'),
    // Toast
    toast: document.getElementById('toast'),
  };

  let toastTimer = null;

  function formatRub(amount) {
    return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  function getRestaurantById(id) {
    return RESTAURANTS.find((r) => r.id === id) || null;
  }

  function getFilteredRestaurants() {
    const query = state.search.trim().toLowerCase();

    const list = RESTAURANTS.filter((r) => {
      if (state.cuisine !== 'all' && r.cuisine !== state.cuisine) return false;
      const effectiveEta = r.etaMin + state.etaOffset;
      if (state.maxTime !== 'all' && effectiveEta > Number(state.maxTime)) return false;
      if (query) {
        const inName = r.name.toLowerCase().includes(query);
        const inDesc = r.description.toLowerCase().includes(query);
        const inMenu = r.menu.some((cat) =>
          cat.items.some((item) => item.name.toLowerCase().includes(query))
        );
        if (!inName && !inDesc && !inMenu) return false;
      }
      return true;
    });

    const sorted = [...list];
    if (state.sort === 'fastest') {
      sorted.sort((a, b) => a.etaMin - b.etaMin);
    } else if (state.sort === 'rating') {
      sorted.sort((a, b) => b.rating - a.rating);
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating);
    }
    return sorted;
  }

  function renderRestaurants() {
    const items = getFilteredRestaurants();
    el.catalogKicker.textContent = `${state.district.toUpperCase()} · ДОСТАВКА К ДВЕРИ`;
    el.catalogCount.textContent = `Показано ${items.length} из ${RESTAURANTS.length} ресторанов`;

    if (items.length === 0) {
      el.restaurantList.innerHTML = '';
      el.emptyState.hidden = false;
      return;
    }

    el.emptyState.hidden = true;
    el.restaurantList.innerHTML = items
      .map((r, index) => {
        const eta = r.etaMin + state.etaOffset;
        const idxStr = String(index + 1).padStart(2, '0');
        const featuredClass = r.featured && index === 0 ? ' is-featured' : '';
        return `
          <article class="restaurant-entry${featuredClass}" data-restaurant-id="${r.id}">
            <div class="entry-media">
              <img src="${r.image}" alt="${r.name}" loading="lazy" />
              <span class="entry-index">${idxStr}</span>
              <span class="entry-eta-tag">${eta}–${eta + 8} мин</span>
            </div>
            <div class="entry-body">
              <div>
                <div class="entry-top-row">
                  <span class="entry-cuisine">${r.cuisineLabel}</span>
                  <span class="entry-rating">★ ${r.rating.toFixed(1)} (${r.reviews})</span>
                </div>
                <h3 class="entry-title">${r.name}</h3>
                <p class="entry-desc">${r.description}</p>
              </div>
              <div class="entry-meta-footer">
                <span class="entry-delivery-info">От ${formatRub(r.minOrder)} · Доставка ${BASE_DELIVERY_FEE} ₽</span>
                <button type="button" class="entry-open-btn" data-open-menu="${r.id}">Открыть меню →</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function setAddress(address, district, etaOffset = 0) {
    state.address = address.trim() || 'ул. Малая Бронная, 24';
    state.district = district || 'Центр';
    state.etaOffset = etaOffset;

    el.addressInput.value = state.address;
    el.headerAddressLabel.textContent = state.address;
    const minEta = 20 + etaOffset;
    el.headerEtaBadge.textContent = `${minEta}–${minEta + 10} мин`;

    el.districtChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.district === state.district);
    });

    el.addressSuggestions.hidden = true;
    renderRestaurants();
  }

  // CART CALCULATIONS
  function getCartTotals() {
    const subtotal = state.cart.items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const totalCount = state.cart.items.reduce((sum, item) => sum + item.qty, 0);
    const discountRate = state.cart.promoCode ? PROMO_CODES[state.cart.promoCode] || 0 : 0;
    const discount = Math.round(subtotal * discountRate);
    const afterDiscount = Math.max(0, subtotal - discount);
    const deliveryFee =
      subtotal === 0 || afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : BASE_DELIVERY_FEE;
    const total = afterDiscount + deliveryFee;

    return { subtotal, totalCount, discount, deliveryFee, total, afterDiscount };
  }

  function getItemQty(dishId) {
    const found = state.cart.items.find((i) => i.id === dishId);
    return found ? found.qty : 0;
  }

  function addItemToCart(restaurantId, dish) {
    if (state.cart.restaurantId && state.cart.restaurantId !== restaurantId && state.cart.items.length > 0) {
      const currentRest = getRestaurantById(state.cart.restaurantId);
      state.pendingAdd = { restaurantId, dish };
      el.switchConfirmText.textContent = `В корзине уже есть блюда из «${currentRest ? currentRest.name : 'другого ресторана'}». Очистить её и добавить «${dish.name}»?`;
      el.switchConfirmBackdrop.hidden = false;
      return;
    }

    state.cart.restaurantId = restaurantId;
    const existing = state.cart.items.find((i) => i.id === dish.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.items.push({ id: dish.id, name: dish.name, price: dish.price, qty: 1 });
    }
    updateCartUI();
    if (state.activeRestaurantId) renderMenuItems();
    showToast(`Добавлено: ${dish.name}`);
  }

  function changeItemQty(dishId, delta) {
    const idx = state.cart.items.findIndex((i) => i.id === dishId);
    if (idx === -1) return;
    state.cart.items[idx].qty += delta;
    if (state.cart.items[idx].qty <= 0) {
      state.cart.items.splice(idx, 1);
    }
    if (state.cart.items.length === 0) {
      state.cart.restaurantId = null;
      state.cart.promoCode = null;
    }
    updateCartUI();
    if (state.activeRestaurantId) renderMenuItems();
  }

  function updateCartUI() {
    const { subtotal, totalCount, discount, deliveryFee, total, afterDiscount } = getCartTotals();

    el.headerCartCount.textContent = String(totalCount);
    el.headerCartTotal.textContent = formatRub(total);
    el.menuShortcutTotal.textContent = formatRub(total);
    el.mobileCartCount.textContent = String(totalCount);
    el.mobileCartTotal.textContent = formatRub(total);
    el.mobileCartBar.hidden = totalCount === 0;

    const rest = state.cart.restaurantId ? getRestaurantById(state.cart.restaurantId) : null;
    el.cartRestaurantKicker.textContent = rest ? rest.name : 'Корзина пуста';

    if (totalCount === 0) {
      el.cartEmptyState.hidden = false;
      el.cartFilledState.hidden = true;
      el.cartDrawerFooter.hidden = true;
      return;
    }

    el.cartEmptyState.hidden = true;
    el.cartFilledState.hidden = false;
    el.cartDrawerFooter.hidden = state.drawerStep !== 'cart';

    // Free delivery meter
    const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - afterDiscount);
    const pct = Math.min(100, Math.round((afterDiscount / FREE_DELIVERY_THRESHOLD) * 100));
    el.meterFill.style.width = `${pct}%`;
    el.meterText.textContent =
      remaining === 0
        ? 'Доставка бесплатная!'
        : `До бесплатной доставки ещё ${formatRub(remaining)}`;

    // Items list
    el.cartItemsList.innerHTML = state.cart.items
      .map(
        (item) => `
      <li class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatRub(item.price)} × ${item.qty} = <strong>${formatRub(item.price * item.qty)}</strong></div>
        </div>
        <div class="qty-stepper">
          <button type="button" data-cart-dec="${item.id}" aria-label="Уменьшить количество">−</button>
          <span>${item.qty}</span>
          <button type="button" data-cart-inc="${item.id}" aria-label="Увеличить количество">+</button>
        </div>
      </li>
    `
      )
      .join('');

    // Summary
    el.cartSummary.innerHTML = `
      <div class="summary-row"><span>Блюда</span><span>${formatRub(subtotal)}</span></div>
      ${discount > 0 ? `<div class="summary-row"><span>Скидка (${state.cart.promoCode})</span><span>−${formatRub(discount)}</span></div>` : ''}
      <div class="summary-row"><span>Доставка</span><span>${deliveryFee === 0 ? 'Бесплатно' : formatRub(deliveryFee)}</span></div>
      <div class="summary-row is-total"><span>Итого</span><span>${formatRub(total)}</span></div>
    `;

    el.proceedCheckoutSum.textContent = formatRub(total);
    el.checkoutTotalValue.textContent = formatRub(total);
  }

  // MENU MODAL
  function openRestaurantMenu(restaurantId) {
    const rest = getRestaurantById(restaurantId);
    if (!rest) return;
    state.activeRestaurantId = restaurantId;
    state.activeMenuCategory = 'all';

    const eta = rest.etaMin + state.etaOffset;
    el.menuHero.innerHTML = `
      <img src="${rest.image}" alt="${rest.name}" class="menu-hero-img" />
      <div class="menu-hero-info">
        <span class="entry-cuisine">${rest.cuisineLabel}</span>
        <h2 id="menuRestaurantTitle">${rest.name}</h2>
        <p class="entry-desc">${rest.description}</p>
        <div class="menu-hero-meta">
          <span>★ ${rest.rating.toFixed(1)} (${rest.reviews} отзывов)</span>
          <span>Доставка ${eta}–${eta + 8} мин</span>
          <span>Мин. заказ ${formatRub(rest.minOrder)}</span>
        </div>
      </div>
    `;

    const categories = ['all', ...rest.menu.map((m) => m.category)];
    el.menuCategoriesBar.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="menu-cat-btn${cat === 'all' ? ' is-active' : ''}" data-menu-cat="${cat}">
        ${cat === 'all' ? 'Всё меню' : cat}
      </button>
    `
      )
      .join('');

    renderMenuItems();
    el.menuModalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderMenuItems() {
    const rest = getRestaurantById(state.activeRestaurantId);
    if (!rest) return;

    const sections =
      state.activeMenuCategory === 'all'
        ? rest.menu
        : rest.menu.filter((s) => s.category === state.activeMenuCategory);

    el.menuItemsWrap.innerHTML = sections
      .map(
        (section) => `
      <section>
        <h3 class="menu-section-title">${section.category}</h3>
        <div class="menu-dish-grid">
          ${section.items
            .map((dish) => {
              const qty = getItemQty(dish.id);
              const actionHtml =
                qty === 0
                  ? `<button type="button" class="dish-add-btn" data-add-dish="${dish.id}">+ Добавить</button>`
                  : `<div class="qty-stepper">
                      <button type="button" data-menu-dec="${dish.id}" aria-label="Уменьшить">−</button>
                      <span>${qty}</span>
                      <button type="button" data-menu-inc="${dish.id}" aria-label="Увеличить">+</button>
                    </div>`;
              return `
                <article class="dish-card">
                  <div>
                    <div class="dish-top">
                      <h4 class="dish-name">${dish.name}</h4>
                      <span class="dish-weight">${dish.weight}</span>
                    </div>
                    <p class="dish-desc">${dish.desc}</p>
                  </div>
                  <div class="dish-bottom">
                    <span class="dish-price">${formatRub(dish.price)}</span>
                    ${actionHtml}
                  </div>
                </article>
              `;
            })
            .join('')}
        </div>
      </section>
    `
      )
      .join('');
  }

  function closeRestaurantMenu() {
    el.menuModalBackdrop.hidden = true;
    state.activeRestaurantId = null;
    if (el.cartBackdrop.hidden) {
      document.body.style.overflow = '';
    }
  }

  // CART DRAWER NAVIGATION
  function setDrawerStep(step) {
    state.drawerStep = step;
    el.cartView.hidden = step !== 'cart';
    el.checkoutView.hidden = step !== 'checkout';
    el.orderSuccessView.hidden = step !== 'success';

    if (step === 'cart') {
      el.cartDrawerTitle.textContent = 'Ваш заказ';
    } else if (step === 'checkout') {
      el.cartDrawerTitle.textContent = 'Оформление заказа';
      el.checkoutAddress.value = state.address;
      el.checkoutError.hidden = true;
    } else {
      el.cartDrawerTitle.textContent = 'Статус заказа';
    }

    const { totalCount } = getCartTotals();
    el.cartDrawerFooter.hidden = step !== 'cart' || totalCount === 0;
  }

  function openCartDrawer(step = 'cart') {
    setDrawerStep(step);
    updateCartUI();
    el.cartBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    el.cartBackdrop.hidden = true;
    if (el.menuModalBackdrop.hidden) {
      document.body.style.overflow = '';
    }
  }

  // EVENT LISTENERS
  el.addressForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = el.addressInput.value.trim();
    if (!val) {
      showToast('Введите улицу и дом');
      return;
    }
    const matched = ADDRESS_SUGGESTIONS.find((s) =>
      s.address.toLowerCase().includes(val.toLowerCase())
    );
    setAddress(val, matched ? matched.district : 'Центр', matched ? matched.etaOffset : 2);
    showToast(`Адрес обновлён: ${state.address}`);
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  el.addressInput.addEventListener('input', () => {
    const q = el.addressInput.value.trim().toLowerCase();
    if (q.length < 2) {
      el.addressSuggestions.hidden = true;
      return;
    }
    const matches = ADDRESS_SUGGESTIONS.filter(
      (s) => s.address.toLowerCase().includes(q) || s.district.toLowerCase().includes(q)
    );
    if (matches.length === 0) {
      el.addressSuggestions.hidden = true;
      return;
    }
    el.addressSuggestions.innerHTML = matches
      .map(
        (m) => `
      <button type="button" class="suggestion-item" data-suggest-addr="${m.address}" data-suggest-dist="${m.district}" data-suggest-eta="${m.etaOffset}">
        <span>${m.address}</span>
        <span class="suggestion-district">${m.district}</span>
      </button>
    `
      )
      .join('');
    el.addressSuggestions.hidden = false;
  });

  el.addressSuggestions.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-suggest-addr]');
    if (!btn) return;
    setAddress(btn.dataset.suggestAddr, btn.dataset.suggestDist, Number(btn.dataset.suggestEta));
  });

  el.geoDetectBtn.addEventListener('click', () => {
    const sample = ADDRESS_SUGGESTIONS[Math.floor(Math.random() * ADDRESS_SUGGESTIONS.length)];
    setAddress(sample.address, sample.district, sample.etaOffset);
    showToast(`Геолокация: ${sample.address} (${sample.district})`);
  });

  el.districtChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      setAddress(chip.dataset.address, chip.dataset.district, 1);
      showToast(`Район: ${chip.dataset.district}`);
    });
  });

  el.headerAddressBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => el.addressInput.focus(), 300);
  });

  // Filters
  el.cuisineTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      state.cuisine = tab.dataset.cuisine;
      el.cuisineTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderRestaurants();
    });
  });

  el.timeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.maxTime = btn.dataset.maxTime;
      el.timeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderRestaurants();
    });
  });

  el.searchInput.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderRestaurants();
  });

  el.sortSelect.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderRestaurants();
  });

  el.resetFiltersBtn.addEventListener('click', () => {
    state.cuisine = 'all';
    state.maxTime = 'all';
    state.search = '';
    state.sort = 'recommended';
    el.searchInput.value = '';
    el.sortSelect.value = 'recommended';
    el.cuisineTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.cuisine === 'all'));
    el.timeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.maxTime === 'all'));
    renderRestaurants();
  });

  // Open restaurant menu
  el.restaurantList.addEventListener('click', (e) => {
    const card = e.target.closest('[data-restaurant-id]');
    if (!card) return;
    openRestaurantMenu(card.dataset.restaurantId);
  });

  // Menu interactions
  el.closeMenuBtn.addEventListener('click', closeRestaurantMenu);
  el.menuModalBackdrop.addEventListener('click', (e) => {
    if (e.target === el.menuModalBackdrop) closeRestaurantMenu();
  });

  el.menuCategoriesBar.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-menu-cat]');
    if (!btn) return;
    state.activeMenuCategory = btn.dataset.menuCat;
    el.menuCategoriesBar.querySelectorAll('.menu-cat-btn').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    renderMenuItems();
  });

  el.menuItemsWrap.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-dish]');
    const incBtn = e.target.closest('[data-menu-inc]');
    const decBtn = e.target.closest('[data-menu-dec]');
    if (addBtn) {
      const rest = getRestaurantById(state.activeRestaurantId);
      if (!rest) return;
      const dish = rest.menu.flatMap((c) => c.items).find((i) => i.id === addBtn.dataset.addDish);
      if (dish) addItemToCart(rest.id, dish);
    } else if (incBtn) {
      changeItemQty(incBtn.dataset.menuInc, 1);
    } else if (decBtn) {
      changeItemQty(decBtn.dataset.menuDec, -1);
    }
  });

  el.menuCartShortcut.addEventListener('click', () => {
    closeRestaurantMenu();
    openCartDrawer('cart');
  });

  // Cart drawer interactions
  el.openCartBtn.addEventListener('click', () => openCartDrawer('cart'));
  el.mobileCartBar.addEventListener('click', () => openCartDrawer('cart'));
  el.closeCartBtn.addEventListener('click', closeCartDrawer);
  el.cartBackdrop.addEventListener('click', (e) => {
    if (e.target === el.cartBackdrop) closeCartDrawer();
  });

  el.browseRestaurantsBtn.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  el.cartItemsList.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    const dec = e.target.closest('[data-cart-dec]');
    if (inc) changeItemQty(inc.dataset.cartInc, 1);
    if (dec) changeItemQty(dec.dataset.cartDec, -1);
  });

  el.cutleryCheckbox.addEventListener('change', (e) => {
    state.cart.cutlery = e.target.checked;
  });

  el.promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = el.promoInput.value.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      state.cart.promoCode = code;
      el.promoFeedback.textContent = `Промокод ${code} применён: скидка ${PROMO_CODES[code] * 100}%`;
      el.promoFeedback.hidden = false;
      updateCartUI();
    } else {
      el.promoFeedback.textContent = 'Промокод не найден. Попробуйте SOHO15';
      el.promoFeedback.hidden = false;
    }
  });

  el.proceedCheckoutBtn.addEventListener('click', () => setDrawerStep('checkout'));
  el.backToCartBtn.addEventListener('click', () => setDrawerStep('cart'));

  // Checkout submit
  el.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const addr = el.checkoutAddress.value.trim();
    const name = el.checkoutName.value.trim();
    const phone = el.checkoutPhone.value.trim();

    if (!addr || !name || phone.length < 7) {
      el.checkoutError.textContent = 'Пожалуйста, укажите адрес, имя и корректный телефон.';
      el.checkoutError.hidden = false;
      return;
    }

    el.checkoutError.hidden = true;
    const rest = getRestaurantById(state.cart.restaurantId);
    const { total } = getCartTotals();
    const orderNum = Math.floor(1000 + Math.random() * 8999);
    const eta = (rest ? rest.etaMin : 25) + state.etaOffset;

    el.orderNumberHeading.textContent = `Заказ #R-${orderNum}`;
    el.orderSuccessSub.textContent = `Доставим на ${addr} примерно за ${eta} минут.`;
    el.orderReceipt.innerHTML = `
      <div><strong>Ресторан:</strong> ${rest ? rest.name : 'Restorandia'}</div>
      <div><strong>Позиций:</strong> ${state.cart.items.reduce((s, i) => s + i.qty, 0)} · <strong>Оплачено:</strong> ${formatRub(total)}</div>
    `;

    // Clear cart after order placed
    state.cart.restaurantId = null;
    state.cart.items = [];
    state.cart.promoCode = null;
    el.promoInput.value = '';
    el.promoFeedback.hidden = true;

    setDrawerStep('success');
    updateCartUI();
    showToast(`Заказ #R-${orderNum} отправлен на кухню`);
  });

  el.newOrderBtn.addEventListener('click', () => {
    closeCartDrawer();
    setDrawerStep('cart');
  });

  // Switch restaurant confirm
  el.cancelSwitchBtn.addEventListener('click', () => {
    state.pendingAdd = null;
    el.switchConfirmBackdrop.hidden = true;
  });

  el.confirmSwitchBtn.addEventListener('click', () => {
    if (state.pendingAdd) {
      const { restaurantId, dish } = state.pendingAdd;
      state.cart.restaurantId = restaurantId;
      state.cart.items = [{ id: dish.id, name: dish.name, price: dish.price, qty: 1 }];
      state.cart.promoCode = null;
      state.pendingAdd = null;
      updateCartUI();
      if (state.activeRestaurantId) renderMenuItems();
      showToast(`Новая корзина: ${dish.name}`);
    }
    el.switchConfirmBackdrop.hidden = true;
  });

  // Close overlays on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!el.switchConfirmBackdrop.hidden) {
        el.switchConfirmBackdrop.hidden = true;
      } else if (!el.cartBackdrop.hidden) {
        closeCartDrawer();
      } else if (!el.menuModalBackdrop.hidden) {
        closeRestaurantMenu();
      }
      el.addressSuggestions.hidden = true;
    }
  });

  // Initial render
  renderRestaurants();
  updateCartUI();
})();
