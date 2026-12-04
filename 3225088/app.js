(() => {
  'use strict';

  const FREE_DELIVERY_THRESHOLD = 2500;
  const BASE_DELIVERY_FEE = 190;
  const PROMO_CODES = { FIRST15: 0.15 };

  const ADDRESS_SUGGESTIONS = [
    { address: 'ул. Малая Бронная, 24', district: 'Патрики', etaOffset: 0 },
    { address: 'ул. Большая Никитская, 22', district: 'Тверской', etaOffset: 2 },
    { address: 'ул. Новый Арбат, 15', district: 'Арбат', etaOffset: 3 },
    { address: 'ул. Пятницкая, 31', district: 'Замоскворечье', etaOffset: 4 },
    { address: 'ул. Покровка, 18', district: 'Китай-город', etaOffset: 1 },
  ];

  const RESTAURANTS = [
    {
      id: 'forno-brera',
      name: 'Forno Brera',
      cuisine: 'pizza',
      cuisineLabel: 'Неаполитанская печь',
      etaMin: 22,
      minOrder: 900,
      image: './img/pizza.jpg',
      featured: true,
      description: 'Дровяная печь, тесто долгой ферментации и сыры собственной сыроварни.',
      menu: [
        {
          category: 'Пицца из печи',
          items: [
            { id: 'fb-1', name: 'Маргарита с фьор ди латте', weight: '410 г', price: 790, desc: 'Томаты Сан-Марцано, моцарелла, свежий базилик.' },
            { id: 'fb-2', name: 'Дьявола с острой салями', weight: '430 г', price: 940, desc: 'Калабрийская салями, красный лук, томатный соус.' },
            { id: 'fb-3', name: 'Трюфельная с белыми грибами', weight: '420 г', price: 1180, desc: 'Сливочный крем, белые грибы, трюфельная паста.' },
          ],
        },
        {
          category: 'Закуски и напитки',
          items: [
            { id: 'fb-4', name: 'Страчателла с печёным перцем', weight: '220 г', price: 690, desc: 'Страчателла, сладкий перец, тёплая фокачча.' },
            { id: 'fb-5', name: 'Лимонад Юдзу-Базилик', weight: '330 мл', price: 340, desc: 'Свежий юдзу, лимон и зелёный базилик.' },
          ],
        },
      ],
    },
    {
      id: 'osteria-brera',
      name: 'Osteria Brera',
      cuisine: 'pasta',
      cuisineLabel: 'Паста и бистро',
      etaMin: 25,
      minOrder: 1000,
      image: './img/pasta.jpg',
      featured: false,
      description: 'Яичная паста ручной раскатки, томлёные соусы и домашние десерты.',
      menu: [
        {
          category: 'Свежая паста',
          items: [
            { id: 'bb-1', name: 'Тальолини Качо э Пепе', weight: '290 г', price: 860, desc: 'Пекорино романо и свежемолотый чёрный перец.' },
            { id: 'bb-2', name: 'Ригатони с рагу из утки', weight: '320 г', price: 1090, desc: 'Томлёная утка, розмарин и выдержанный пармезан.' },
            { id: 'bb-3', name: 'Равиоли с рикоттой и шалфеем', weight: '270 г', price: 890, desc: 'Сливочное масло, хрустящий шалфей, кедровый орех.' },
          ],
        },
        {
          category: 'Десерты',
          items: [
            { id: 'bb-4', name: 'Баскский чизкейк', weight: '160 г', price: 540, desc: 'Карамелизированная корочка и кремовая сердцевина.' },
          ],
        },
      ],
    },
    {
      id: 'kuro-izakaya',
      name: 'Kuro Izakaya',
      cuisine: 'asian',
      cuisineLabel: 'Азия и рамен',
      etaMin: 24,
      minOrder: 900,
      image: './img/asian.jpg',
      featured: false,
      description: 'Наваристый рамен на долгом бульоне, хрустящие гёдза и закуски к столу.',
      menu: [
        {
          category: 'Рамен и вок',
          items: [
            { id: 'ki-1', name: 'Сёю Рамен с уткой тясю', weight: '520 г', price: 880, desc: 'Бульон, маринованное яйцо адзитама, нори.' },
            { id: 'ki-2', name: 'Острый Тантанмен', weight: '510 г', price: 920, desc: 'Кунжутная паста, чили-масло, говядина, бок-чой.' },
          ],
        },
        {
          category: 'Закуски',
          items: [
            { id: 'ki-3', name: 'Гёдза с креветкой', weight: '190 г', price: 590, desc: 'Шесть штук с соусом понзу.' },
            { id: 'ki-4', name: 'Эдамаме с морской солью', weight: '150 г', price: 390, desc: 'Тёплые стручки соевых бобов.' },
          ],
        },
      ],
    },
    {
      id: 'mornings-patriks',
      name: 'Утро на Патриках',
      cuisine: 'breakfast',
      cuisineLabel: 'Завтраки и кофе',
      etaMin: 19,
      minOrder: 700,
      image: './img/breakfast.jpg',
      featured: false,
      description: 'Завтраки весь день: бриошь с лососем, сырники и фильтр-кофе.',
      menu: [
        {
          category: 'Завтраки',
          items: [
            { id: 'mp-1', name: 'Бенедикт с лососем гравлакс', weight: '280 г', price: 780, desc: 'Тёплая бриошь, яйца пашот, голландский соус.' },
            { id: 'mp-2', name: 'Сырники из топлёного творога', weight: '240 г', price: 560, desc: 'С вишнёвым компоте и домашней сметаной.' },
            { id: 'mp-3', name: 'Зелёный боул с авокадо', weight: '310 г', price: 690, desc: 'Авокадо, киноа, эдамаме и лимонная заправка.' },
          ],
        },
        {
          category: 'Кофе',
          items: [
            { id: 'mp-4', name: 'Флэт Уайт Эфиопия', weight: '220 мл', price: 320, desc: 'Двойной эспрессо на зерне мытой обработки.' },
          ],
        },
      ],
    },
    {
      id: 'osteria-rosso',
      name: 'Osteria Rosso',
      cuisine: 'pizza',
      cuisineLabel: 'Римская кухня и гриль',
      etaMin: 31,
      minOrder: 1100,
      image: './img/burger.jpg',
      featured: false,
      description: 'Хрустящая римская пинса, бриошь-бургеры с мраморной говядиной и лазанья.',
      menu: [
        {
          category: 'Пинса и горячее',
          items: [
            { id: 'or-1', name: 'Пинса с прошутто и руколой', weight: '390 г', price: 980, desc: 'Пармская ветчина, свежая рукола, моцарелла.' },
            { id: 'or-2', name: 'Бургер на бриоши с трюфелем', weight: '340 г', price: 960, desc: 'Котлета прайм-биф, чеддер, трюфельный айоли.' },
            { id: 'or-3', name: 'Лазанья Болоньезе', weight: '350 г', price: 890, desc: 'Рагу из говядины и соус бешамель.' },
          ],
        },
      ],
    },
    {
      id: 'shiso-bar',
      name: 'Shiso & Bowl',
      cuisine: 'asian',
      cuisineLabel: 'Азия и поке',
      etaMin: 28,
      minOrder: 850,
      image: './img/poke.jpg',
      featured: false,
      description: 'Свежие боулы с лососем и манго, хрустящие баклажаны и лёгкие соусы.',
      menu: [
        {
          category: 'Поке и горячее',
          items: [
            { id: 'sb-1', name: 'Поке с лососем и манго', weight: '340 г', price: 820, desc: 'Рис для суши, лосось, спелое манго, чука.' },
            { id: 'sb-2', name: 'Хрустящие баклажаны с томатами', weight: '260 г', price: 640, desc: 'Кинза, сладкий чили-соус и кунжут.' },
          ],
        },
      ],
    },
  ];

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
      items: [],
      cutlery: true,
      promoCode: null,
    },
    pendingAdd: null,
    drawerStep: 'cart',
  };

  const el = {
    siteHeader: document.getElementById('siteHeader'),
    headerAddressBtn: document.getElementById('headerAddressBtn'),
    headerAddressLabel: document.getElementById('headerAddressLabel'),
    headerEtaBadge: document.getElementById('headerEtaBadge'),
    headerCartCount: document.getElementById('headerCartCount'),
    headerCartTotal: document.getElementById('headerCartTotal'),
    openCartBtn: document.getElementById('openCartBtn'),
    heroFeaturedBtn: document.getElementById('heroFeaturedBtn'),
    addressForm: document.getElementById('addressForm'),
    addressInput: document.getElementById('addressInput'),
    geoDetectBtn: document.getElementById('geoDetectBtn'),
    addressSuggestions: document.getElementById('addressSuggestions'),
    districtChips: document.querySelectorAll('.district-chip'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    timeBtns: document.querySelectorAll('.time-btn'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    catalogSub: document.getElementById('catalogSub'),
    restaurantList: document.getElementById('restaurantList'),
    emptyState: document.getElementById('emptyState'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    footerCartBtn: document.getElementById('footerCartBtn'),
    mobileCartBar: document.getElementById('mobileCartBar'),
    mobileCartBtn: document.getElementById('mobileCartBtn'),
    mobileCartCount: document.getElementById('mobileCartCount'),
    mobileCartTotal: document.getElementById('mobileCartTotal'),
    menuModalBackdrop: document.getElementById('menuModalBackdrop'),
    closeMenuBtn: document.getElementById('closeMenuBtn'),
    menuCartShortcut: document.getElementById('menuCartShortcut'),
    menuShortcutTotal: document.getElementById('menuShortcutTotal'),
    menuHero: document.getElementById('menuHero'),
    menuCategoriesBar: document.getElementById('menuCategoriesBar'),
    menuItemsWrap: document.getElementById('menuItemsWrap'),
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
    promoStatus: document.getElementById('promoStatus'),
    subtotalVal: document.getElementById('subtotalVal'),
    discountRow: document.getElementById('discountRow'),
    discountVal: document.getElementById('discountVal'),
    deliveryVal: document.getElementById('deliveryVal'),
    totalVal: document.getElementById('totalVal'),
    minOrderWarn: document.getElementById('minOrderWarn'),
    goToCheckoutBtn: document.getElementById('goToCheckoutBtn'),
    backToCartBtn: document.getElementById('backToCartBtn'),
    checkoutAddress: document.getElementById('checkoutAddress'),
    checkoutApt: document.getElementById('checkoutApt'),
    checkoutPhone: document.getElementById('checkoutPhone'),
    checkoutPayTotal: document.getElementById('checkoutPayTotal'),
    successOrderCode: document.getElementById('successOrderCode'),
    successMeta: document.getElementById('successMeta'),
    newOrderBtn: document.getElementById('newOrderBtn'),
    confirmReplaceBackdrop: document.getElementById('confirmReplaceBackdrop'),
    confirmReplaceText: document.getElementById('confirmReplaceText'),
    cancelReplaceBtn: document.getElementById('cancelReplaceBtn'),
    confirmReplaceBtn: document.getElementById('confirmReplaceBtn'),
    toast: document.getElementById('toast'),
  };

  let toastTimer = null;
  let lastScrollY = window.scrollY;

  function formatPrice(val) {
    return `${val.toLocaleString('ru-RU')} ₽`;
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.hidden = true;
    }, 2600);
  }

  function getRestaurantEta(rest) {
    return rest.etaMin + state.etaOffset;
  }

  function getCartMetrics() {
    const subtotal = state.cart.items.reduce((sum, it) => sum + it.price * it.qty, 0);
    const count = state.cart.items.reduce((sum, it) => sum + it.qty, 0);
    const rate = state.cart.promoCode ? (PROMO_CODES[state.cart.promoCode] || 0) : 0;
    const discount = Math.round(subtotal * rate);
    const afterDiscount = Math.max(0, subtotal - discount);
    const delivery = subtotal === 0 ? 0 : (afterDiscount >= FREE_DELIVERY_THRESHOLD ? 0 : BASE_DELIVERY_FEE);
    const total = afterDiscount + delivery;
    const restaurant = RESTAURANTS.find((r) => r.id === state.cart.restaurantId) || null;
    return { subtotal, count, discount, afterDiscount, delivery, total, restaurant };
  }

  function setAddress(address, district, etaOffset) {
    state.address = address;
    state.district = district;
    state.etaOffset = etaOffset;
    el.addressInput.value = address;
    el.headerAddressLabel.textContent = address;
    el.headerEtaBadge.textContent = `${22 + etaOffset} мин`;
    el.checkoutAddress.value = address;
    el.districtChips.forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.district === district);
    });
    renderRestaurants();
    renderCart();
  }

  function renderRestaurants() {
    const query = state.search.trim().toLowerCase();
    let list = RESTAURANTS.filter((rest) => {
      if (state.cuisine !== 'all' && rest.cuisine !== state.cuisine) return false;
      const eta = getRestaurantEta(rest);
      if (state.maxTime !== 'all' && eta > Number(state.maxTime)) return false;
      if (query) {
        const inRest = rest.name.toLowerCase().includes(query) || rest.cuisineLabel.toLowerCase().includes(query);
        const inMenu = rest.menu.some((cat) => cat.items.some((it) => it.name.toLowerCase().includes(query)));
        if (!inRest && !inMenu) return false;
      }
      return true;
    });

    if (state.sort === 'eta') {
      list = [...list].sort((a, b) => getRestaurantEta(a) - getRestaurantEta(b));
    } else if (state.sort === 'minOrder') {
      list = [...list].sort((a, b) => a.minOrder - b.minOrder);
    }

    el.catalogSub.textContent = `Район ${state.district}, найдено ресторанов: ${list.length}`;
    el.emptyState.hidden = list.length > 0;
    el.restaurantList.innerHTML = '';

    list.forEach((rest) => {
      const card = document.createElement('article');
      card.className = 'restaurant-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Открыть меню ${rest.name}`);

      const eta = getRestaurantEta(rest);
      card.innerHTML = `
        <div class="restaurant-media grained" data-slot="rest-${rest.id}" data-alt="${rest.name}">
          <img src="${rest.image}" alt="${rest.name}" loading="lazy" />
        </div>
        <div class="restaurant-meta">
          <span>${rest.cuisineLabel}</span>
          <span class="num">${eta} мин</span>
        </div>
        <h3 class="restaurant-name">${rest.name}</h3>
        <p class="restaurant-desc">${rest.description}</p>
        <div class="restaurant-foot">
          <span class="restaurant-min num">от ${formatPrice(rest.minOrder)}</span>
          <span class="btn btn--secondary">Меню</span>
        </div>
      `;

      const openHandler = () => openMenu(rest.id);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
      el.restaurantList.appendChild(card);
    });
  }

  function openMenu(restaurantId) {
    const rest = RESTAURANTS.find((r) => r.id === restaurantId);
    if (!rest) return;
    state.activeRestaurantId = restaurantId;
    state.activeMenuCategory = 'all';

    el.menuHero.innerHTML = `
      <div class="menu-hero-grid">
        <div class="menu-hero-img grained" data-slot="modal-${rest.id}" data-alt="${rest.name}">
          <img src="${rest.image}" alt="${rest.name}" />
        </div>
        <div>
          <p class="drawer-kicker">${rest.cuisineLabel}</p>
          <h2 id="menuModalTitle">${rest.name}</h2>
          <p>${rest.description}</p>
          <p class="dish-meta num">Доставка ${getRestaurantEta(rest)} мин, заказ от ${formatPrice(rest.minOrder)}</p>
        </div>
      </div>
    `;

    renderMenuCategories(rest);
    renderMenuItems(rest);
    el.menuModalBackdrop.hidden = false;
  }

  function renderMenuCategories(rest) {
    const cats = ['all', ...rest.menu.map((m) => m.category)];
    el.menuCategoriesBar.innerHTML = '';
    cats.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `menu-cat-btn${state.activeMenuCategory === cat ? ' is-active' : ''}`;
      btn.textContent = cat === 'all' ? 'Всё меню' : cat;
      btn.addEventListener('click', () => {
        state.activeMenuCategory = cat;
        renderMenuCategories(rest);
        renderMenuItems(rest);
      });
      el.menuCategoriesBar.appendChild(btn);
    });
  }

  function getItemQtyInCart(itemId) {
    const found = state.cart.items.find((it) => it.id === itemId);
    return found ? found.qty : 0;
  }

  function renderMenuItems(rest) {
    el.menuItemsWrap.innerHTML = '';
    const groups = state.activeMenuCategory === 'all'
      ? rest.menu
      : rest.menu.filter((g) => g.category === state.activeMenuCategory);

    groups.forEach((group) => {
      const heading = document.createElement('h3');
      heading.className = 'menu-group-title';
      heading.textContent = group.category;
      el.menuItemsWrap.appendChild(heading);

      group.items.forEach((item) => {
        const qty = getItemQtyInCart(item.id);
        const row = document.createElement('div');
        row.className = 'menu-dish-row';
        row.innerHTML = `
          <div>
            <strong>${item.name}</strong>
            <p>${item.desc}</p>
            <div class="dish-meta num">
              <span>${item.weight}</span>
              <span>${formatPrice(item.price)}</span>
            </div>
          </div>
          <div class="dish-qty-box"></div>
        `;

        const box = row.querySelector('.dish-qty-box');
        if (qty === 0) {
          const addBtn = document.createElement('button');
          addBtn.type = 'button';
          addBtn.className = 'btn btn--primary';
          addBtn.textContent = 'Добавить';
          addBtn.addEventListener('click', () => requestAddItem(rest.id, item));
          box.appendChild(addBtn);
        } else {
          const decBtn = document.createElement('button');
          decBtn.type = 'button';
          decBtn.className = 'qty-btn';
          decBtn.textContent = '−';
          decBtn.setAttribute('aria-label', `Уменьшить ${item.name}`);
          decBtn.addEventListener('click', () => updateItemQty(item.id, -1));

          const countEl = document.createElement('span');
          countEl.className = 'num';
          countEl.textContent = String(qty);

          const incBtn = document.createElement('button');
          incBtn.type = 'button';
          incBtn.className = 'qty-btn';
          incBtn.textContent = '+';
          incBtn.setAttribute('aria-label', `Увеличить ${item.name}`);
          incBtn.addEventListener('click', () => requestAddItem(rest.id, item));

          box.append(decBtn, countEl, incBtn);
        }
        el.menuItemsWrap.appendChild(row);
      });
    });
  }

  function requestAddItem(restaurantId, item) {
    if (state.cart.restaurantId && state.cart.restaurantId !== restaurantId && state.cart.items.length > 0) {
      const currentRest = RESTAURANTS.find((r) => r.id === state.cart.restaurantId);
      state.pendingAdd = { restaurantId, item };
      el.confirmReplaceText.textContent = `В корзине уже есть блюда из «${currentRest ? currentRest.name : 'другого ресторана'}». Очистить её?`;
      el.confirmReplaceBackdrop.hidden = false;
      return;
    }
    addItemToCart(restaurantId, item);
  }

  function addItemToCart(restaurantId, item) {
    state.cart.restaurantId = restaurantId;
    const existing = state.cart.items.find((it) => it.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.items.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
    }
    showToast(`Добавлено: ${item.name}`);
    renderCart();
    if (state.activeRestaurantId === restaurantId) {
      const rest = RESTAURANTS.find((r) => r.id === restaurantId);
      if (rest) renderMenuItems(rest);
    }
  }

  function updateItemQty(itemId, delta) {
    const idx = state.cart.items.findIndex((it) => it.id === itemId);
    if (idx === -1) return;
    state.cart.items[idx].qty += delta;
    if (state.cart.items[idx].qty <= 0) {
      state.cart.items.splice(idx, 1);
    }
    if (state.cart.items.length === 0) {
      state.cart.restaurantId = null;
      state.cart.promoCode = null;
      el.promoStatus.hidden = true;
    }
    renderCart();
    if (state.activeRestaurantId) {
      const rest = RESTAURANTS.find((r) => r.id === state.activeRestaurantId);
      if (rest) renderMenuItems(rest);
    }
  }

  function renderCart() {
    const { subtotal, count, discount, afterDiscount, delivery, total, restaurant } = getCartMetrics();

    el.headerCartCount.textContent = String(count);
    el.headerCartTotal.textContent = formatPrice(total);
    el.mobileCartCount.textContent = String(count);
    el.mobileCartTotal.textContent = formatPrice(total);
    el.mobileCartBar.hidden = count === 0;
    el.menuCartShortcut.hidden = count === 0;
    el.menuShortcutTotal.textContent = formatPrice(total);

    if (count === 0) {
      el.cartRestaurantKicker.textContent = 'Корзина пуста';
      el.cartEmptyState.hidden = false;
      el.cartFilledState.hidden = true;
      return;
    }

    el.cartRestaurantKicker.textContent = restaurant ? `${restaurant.name}, ${getRestaurantEta(restaurant)} мин` : 'Ваш заказ';
    el.cartEmptyState.hidden = true;
    el.cartFilledState.hidden = false;

    const progress = Math.min(1, afterDiscount / FREE_DELIVERY_THRESHOLD);
    el.meterFill.style.transform = `scaleX(${progress.toFixed(3)})`;
    el.meterText.textContent = afterDiscount >= FREE_DELIVERY_THRESHOLD
      ? 'Доставка бесплатная'
      : `До бесплатной доставки осталось ${formatPrice(FREE_DELIVERY_THRESHOLD - afterDiscount)}`;

    el.cartItemsList.innerHTML = '';
    state.cart.items.forEach((it) => {
      const li = document.createElement('li');
      li.className = 'cart-item-row';
      li.innerHTML = `
        <div>
          <strong>${it.name}</strong>
          <div class="dish-meta num">${formatPrice(it.price * it.qty)}</div>
        </div>
        <div class="dish-qty-box">
          <button type="button" class="qty-btn" aria-label="Уменьшить">−</button>
          <span class="num">${it.qty}</span>
          <button type="button" class="qty-btn" aria-label="Увеличить">+</button>
        </div>
      `;
      const [decBtn, incBtn] = li.querySelectorAll('.qty-btn');
      decBtn.addEventListener('click', () => updateItemQty(it.id, -1));
      incBtn.addEventListener('click', () => updateItemQty(it.id, 1));
      el.cartItemsList.appendChild(li);
    });

    el.subtotalVal.textContent = formatPrice(subtotal);
    el.discountRow.hidden = discount === 0;
    el.discountVal.textContent = `−${formatPrice(discount)}`;
    el.deliveryVal.textContent = delivery === 0 ? 'Бесплатно' : formatPrice(delivery);
    el.totalVal.textContent = formatPrice(total);
    el.checkoutPayTotal.textContent = formatPrice(total);

    const belowMin = restaurant && subtotal < restaurant.minOrder;
    el.minOrderWarn.hidden = !belowMin;
    if (belowMin) {
      el.minOrderWarn.textContent = `Минимальный заказ в ${restaurant.name}: ${formatPrice(restaurant.minOrder)}.`;
    }
    el.goToCheckoutBtn.disabled = Boolean(belowMin);
  }

  function openDrawer(step = 'cart') {
    state.drawerStep = step;
    el.cartView.hidden = step !== 'cart';
    el.checkoutView.hidden = step !== 'checkout';
    el.orderSuccessView.hidden = step !== 'success';
    el.cartDrawerTitle.textContent = step === 'checkout' ? 'Оформление' : step === 'success' ? 'Заказ принят' : 'Ваш заказ';
    el.cartBackdrop.hidden = false;
  }

  function closeAllOverlays() {
    el.menuModalBackdrop.hidden = true;
    el.cartBackdrop.hidden = true;
    el.confirmReplaceBackdrop.hidden = true;
  }

  // Event bindings
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 140 && y > lastScrollY + 6) {
      el.siteHeader.classList.add('is-retracted');
    } else if (y < lastScrollY - 6 || y <= 80) {
      el.siteHeader.classList.remove('is-retracted');
    }
    lastScrollY = y;
  }, { passive: true });

  el.headerAddressBtn.addEventListener('click', () => {
    el.addressInput.focus();
    el.addressInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  el.heroFeaturedBtn.addEventListener('click', () => openMenu('forno-brera'));
  el.openCartBtn.addEventListener('click', () => openDrawer('cart'));
  el.footerCartBtn.addEventListener('click', () => openDrawer('cart'));
  el.mobileCartBtn.addEventListener('click', () => openDrawer('cart'));
  el.menuCartShortcut.addEventListener('click', () => {
    el.menuModalBackdrop.hidden = true;
    openDrawer('cart');
  });

  el.closeMenuBtn.addEventListener('click', () => { el.menuModalBackdrop.hidden = true; });
  el.menuModalBackdrop.addEventListener('click', (e) => {
    if (e.target === el.menuModalBackdrop) el.menuModalBackdrop.hidden = true;
  });

  el.closeCartBtn.addEventListener('click', () => { el.cartBackdrop.hidden = true; });
  el.cartBackdrop.addEventListener('click', (e) => {
    if (e.target === el.cartBackdrop) el.cartBackdrop.hidden = true;
  });

  el.browseRestaurantsBtn.addEventListener('click', () => {
    el.cartBackdrop.hidden = true;
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  el.addressInput.addEventListener('input', () => {
    const q = el.addressInput.value.trim().toLowerCase();
    const matches = q
      ? ADDRESS_SUGGESTIONS.filter((s) => s.address.toLowerCase().includes(q) || s.district.toLowerCase().includes(q))
      : ADDRESS_SUGGESTIONS;
    if (!matches.length) {
      el.addressSuggestions.hidden = true;
      return;
    }
    el.addressSuggestions.innerHTML = '';
    matches.forEach((s) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'suggestion-item';
      btn.innerHTML = `<span>${s.address}</span><span class="num">${s.district}</span>`;
      btn.addEventListener('click', () => {
        setAddress(s.address, s.district, s.etaOffset);
        el.addressSuggestions.hidden = true;
      });
      el.addressSuggestions.appendChild(btn);
    });
    el.addressSuggestions.hidden = false;
  });

  el.addressForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = el.addressInput.value.trim();
    if (!val) return;
    const match = ADDRESS_SUGGESTIONS.find((s) => s.address.toLowerCase() === val.toLowerCase());
    setAddress(val, match ? match.district : 'Центр', match ? match.etaOffset : 2);
    el.addressSuggestions.hidden = true;
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  el.geoDetectBtn.addEventListener('click', () => {
    setAddress('ул. Большая Никитская, 22', 'Тверской', 2);
    el.addressSuggestions.hidden = true;
    showToast('Адрес обновлён по геолокации');
  });

  el.districtChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const match = ADDRESS_SUGGESTIONS.find((s) => s.district === chip.dataset.district);
      setAddress(chip.dataset.address, chip.dataset.district, match ? match.etaOffset : 1);
    });
  });

  el.filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cuisine = btn.dataset.cuisine;
      el.filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderRestaurants();
    });
  });

  el.timeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.maxTime = btn.dataset.time;
      el.timeBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderRestaurants();
    });
  });

  el.searchInput.addEventListener('input', () => {
    state.search = el.searchInput.value;
    renderRestaurants();
  });

  el.sortSelect.addEventListener('change', () => {
    state.sort = el.sortSelect.value;
    renderRestaurants();
  });

  el.resetFiltersBtn.addEventListener('click', () => {
    state.cuisine = 'all';
    state.maxTime = 'all';
    state.search = '';
    el.searchInput.value = '';
    el.filterBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.cuisine === 'all'));
    el.timeBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.time === 'all'));
    renderRestaurants();
  });

  el.promoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const code = el.promoInput.value.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      state.cart.promoCode = code;
      el.promoStatus.textContent = `Промокод ${code.toLowerCase()} применён (скидка 15%)`;
      el.promoStatus.hidden = false;
      renderCart();
    } else {
      el.promoStatus.textContent = 'Промокод не найден';
      el.promoStatus.hidden = false;
    }
  });

  el.goToCheckoutBtn.addEventListener('click', () => openDrawer('checkout'));
  el.backToCartBtn.addEventListener('click', () => openDrawer('cart'));

  el.checkoutView.addEventListener('submit', (e) => {
    e.preventDefault();
    const { restaurant } = getCartMetrics();
    const code = `Заказ #R-${Math.floor(1000 + Math.random() * 9000)}`;
    el.successOrderCode.textContent = code;
    const eta = restaurant ? getRestaurantEta(restaurant) : 25;
    el.successMeta.textContent = `Доставим на ${el.checkoutAddress.value} примерно через ${eta} мин.`;
    state.cart.items = [];
    state.cart.restaurantId = null;
    state.cart.promoCode = null;
    renderCart();
    openDrawer('success');
  });

  el.newOrderBtn.addEventListener('click', () => {
    el.cartBackdrop.hidden = true;
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  });

  el.cancelReplaceBtn.addEventListener('click', () => {
    state.pendingAdd = null;
    el.confirmReplaceBackdrop.hidden = true;
  });

  el.confirmReplaceBtn.addEventListener('click', () => {
    if (state.pendingAdd) {
      const { restaurantId, item } = state.pendingAdd;
      state.cart.items = [];
      state.cart.restaurantId = null;
      state.cart.promoCode = null;
      addItemToCart(restaurantId, item);
      state.pendingAdd = null;
    }
    el.confirmReplaceBackdrop.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  setAddress(state.address, state.district, state.etaOffset);
})();
