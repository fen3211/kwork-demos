(() => {
  const RESTAURANTS = {
    pech: {
      name: 'Печь и Тесто',
      cuisineLabel: 'Пицца',
      baseTime: 30,
      minOrder: 900,
      dishes: [
        { id: 'pech-1', name: 'Маргарита с базиликом', weight: '420 г', price: 690 },
        { id: 'pech-2', name: 'Четыре сыра на тонком тесте', weight: '450 г', price: 820 },
        { id: 'pech-3', name: 'Пепперони из печи', weight: '440 г', price: 790 },
        { id: 'pech-4', name: 'Фокачча с розмарином', weight: '220 г', price: 340 }
      ]
    },
    oliva: {
      name: 'Траттория Олива',
      cuisineLabel: 'Паста',
      baseTime: 35,
      minOrder: 1100,
      dishes: [
        { id: 'oliva-1', name: 'Спагетти аль помодоро', weight: '320 г', price: 640 },
        { id: 'oliva-2', name: 'Тальятелле с белыми грибами', weight: '340 г', price: 860 },
        { id: 'oliva-3', name: 'Равиоли с рикоттой и шпинатом', weight: '290 г', price: 780 },
        { id: 'oliva-4', name: 'Брускетта с томатами', weight: '180 г', price: 420 }
      ]
    },
    lotos: {
      name: 'Лотос и Вок',
      cuisineLabel: 'Азия',
      baseTime: 40,
      minOrder: 850,
      dishes: [
        { id: 'lotos-1', name: 'Лапша вок с курицей и кунжутом', weight: '360 г', price: 620 },
        { id: 'lotos-2', name: 'Пад Тай с креветками', weight: '350 г', price: 790 },
        { id: 'lotos-3', name: 'Том Ям с кокосовым молоком', weight: '400 г', price: 710 },
        { id: 'lotos-4', name: 'Битые огурцы с кешью', weight: '200 г', price: 390 }
      ]
    },
    sad: {
      name: 'Утренний Сад',
      cuisineLabel: 'Завтраки',
      baseTime: 25,
      minOrder: 700,
      dishes: [
        { id: 'sad-1', name: 'Бриошь с яйцом пашот и лососем', weight: '260 г', price: 680 },
        { id: 'sad-2', name: 'Сырники с фермерской сметаной', weight: '240 г', price: 520 },
        { id: 'sad-3', name: 'Овсяная каша с печёным яблоком', weight: '300 г', price: 410 },
        { id: 'sad-4', name: 'Шакшука с травами и питой', weight: '340 г', price: 590 }
      ]
    },
    okean: {
      name: 'Океан Боул',
      cuisineLabel: 'Боулы',
      baseTime: 30,
      minOrder: 950,
      dishes: [
        { id: 'okean-1', name: 'Поке с лососем и авокадо', weight: '380 г', price: 840 },
        { id: 'okean-2', name: 'Боул с тунцом и манго', weight: '370 г', price: 880 },
        { id: 'okean-3', name: 'Тёплый боул с киноа и цыплёнком', weight: '390 г', price: 690 },
        { id: 'okean-4', name: 'Эдамаме с морской солью', weight: '160 г', price: 350 }
      ]
    },
    gril: {
      name: 'Гриль на Углях',
      cuisineLabel: 'Бургеры',
      baseTime: 45,
      minOrder: 1000,
      dishes: [
        { id: 'gril-1', name: 'Классический чизбургер на бриоши', weight: '330 г', price: 760 },
        { id: 'gril-2', name: 'Бургер с карамелизированным луком', weight: '350 г', price: 820 },
        { id: 'gril-3', name: 'Картофель по-деревенски', weight: '200 г', price: 320 },
        { id: 'gril-4', name: 'Коул-слоу с яблоком', weight: '180 г', price: 290 }
      ]
    }
  };

  const state = {
    districtLabel: 'Центр, Покровка',
    districtExtraMin: 0,
    street: '',
    cuisine: 'all',
    maxTime: 'all',
    activeRestaurantId: null,
    cart: [] // { id, restaurantId, restaurantName, name, price, qty }
  };

  const formatPrice = (value) => `${value.toLocaleString('ru-RU')} ₽`;

  const districtSelect = document.getElementById('districtSelect');
  const streetInput = document.getElementById('streetInput');
  const addressForm = document.getElementById('addressForm');
  const activeDistrictLabel = document.getElementById('activeDistrictLabel');
  const restaurantGrid = document.getElementById('restaurantGrid');
  const emptyState = document.getElementById('emptyState');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');

  const menuModalBackdrop = document.getElementById('menuModalBackdrop');
  const menuModalTitle = document.getElementById('menuModalTitle');
  const menuModalMeta = document.getElementById('menuModalMeta');
  const menuList = document.getElementById('menuList');
  const closeMenuModalBtn = document.getElementById('closeMenuModal');

  const cartTrigger = document.getElementById('cartTrigger');
  const cartCount = document.getElementById('cartCount');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const closeCartDrawerBtn = document.getElementById('closeCartDrawer');
  const cartView = document.getElementById('cartView');
  const checkoutView = document.getElementById('checkoutView');
  const orderSuccessView = document.getElementById('orderSuccessView');
  const cartItemsEl = document.getElementById('cartItems');
  const cartEmptyEl = document.getElementById('cartEmpty');
  const cartFooterEl = document.getElementById('cartFooter');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartDeliveryFeeEl = document.getElementById('cartDeliveryFee');
  const cartTotalEl = document.getElementById('cartTotal');
  const goToCheckoutBtn = document.getElementById('goToCheckoutBtn');
  const backToCartBtn = document.getElementById('backToCartBtn');
  const checkoutForm = document.getElementById('checkoutForm');
  const checkoutAddressInput = document.getElementById('checkoutAddress');
  const orderSuccessText = document.getElementById('orderSuccessText');
  const newOrderBtn = document.getElementById('newOrderBtn');

  function getDeliveryTime(baseTime) {
    return baseTime + state.districtExtraMin;
  }

  function updateDistrictFromSelect() {
    const selected = districtSelect.options[districtSelect.selectedIndex];
    state.districtLabel = selected.textContent.trim();
    state.districtExtraMin = Number(selected.dataset.extra || 0);
    const fullAddress = state.street
      ? `${state.districtLabel}, ${state.street}`
      : state.districtLabel;
    activeDistrictLabel.textContent = `Район: ${fullAddress}`;
    checkoutAddressInput.value = fullAddress;
    renderRestaurantGrid();
  }

  function renderRestaurantGrid() {
    const cards = restaurantGrid.querySelectorAll('.restaurant-card');
    let visibleCount = 0;

    cards.forEach((card) => {
      const cuisine = card.dataset.cuisine;
      const baseTime = Number(card.dataset.baseTime);
      const actualTime = getDeliveryTime(baseTime);

      const timeLabel = card.querySelector('[data-time-label]');
      if (timeLabel) {
        timeLabel.textContent = `${actualTime} мин`;
      }

      const matchesCuisine = state.cuisine === 'all' || cuisine === state.cuisine;
      const matchesTime = state.maxTime === 'all' || actualTime <= Number(state.maxTime);
      const visible = matchesCuisine && matchesTime;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
  }

  function setFilterButtons(groupAttr, activeValue) {
    document.querySelectorAll(`[${groupAttr}]`).forEach((btn) => {
      const isMatch = btn.getAttribute(groupAttr) === activeValue;
      btn.setAttribute('aria-pressed', String(isMatch));
    });
  }

  function openMenuModal(restaurantId) {
    const restaurant = RESTAURANTS[restaurantId];
    if (!restaurant) return;
    state.activeRestaurantId = restaurantId;

    const eta = getDeliveryTime(restaurant.baseTime);
    menuModalTitle.textContent = restaurant.name;
    menuModalMeta.textContent = `${restaurant.cuisineLabel}, доставка около ${eta} мин, заказ от ${formatPrice(restaurant.minOrder)}`;

    renderMenuItems(restaurantId);
    menuModalBackdrop.hidden = false;
    closeMenuModalBtn.focus();
  }

  function closeMenuModal() {
    menuModalBackdrop.hidden = true;
    state.activeRestaurantId = null;
  }

  function renderMenuItems(restaurantId) {
    const restaurant = RESTAURANTS[restaurantId];
    menuList.innerHTML = '';

    restaurant.dishes.forEach((dish) => {
      const inCart = state.cart.find((item) => item.id === dish.id);
      const row = document.createElement('div');
      row.className = 'menu-item';

      const info = document.createElement('div');
      info.className = 'menu-item-info';

      const name = document.createElement('div');
      name.className = 'menu-item-name';
      name.textContent = dish.name;

      const desc = document.createElement('div');
      desc.className = 'menu-item-desc';
      desc.textContent = dish.weight;

      info.append(name, desc);

      const controls = document.createElement('div');
      controls.className = 'menu-item-controls';

      const price = document.createElement('span');
      price.className = 'menu-item-price num';
      price.textContent = formatPrice(dish.price);
      controls.appendChild(price);

      if (inCart) {
        const qtyWrap = createQtyControls(dish.id, inCart.qty, () => renderMenuItems(restaurantId));
        controls.appendChild(qtyWrap);
      } else {
        const addBtn = document.createElement('button');
        addBtn.type = 'button';
        addBtn.className = 'btn btn--primary';
        addBtn.textContent = 'В корзину';
        addBtn.addEventListener('click', () => {
          addToCart(restaurantId, dish);
          renderMenuItems(restaurantId);
        });
        controls.appendChild(addBtn);
      }

      row.append(info, controls);
      menuList.appendChild(row);
    });
  }

  function createQtyControls(dishId, qty, onAfterChange) {
    const wrap = document.createElement('div');
    wrap.className = 'qty-controls';

    const decBtn = document.createElement('button');
    decBtn.type = 'button';
    decBtn.className = 'qty-btn';
    decBtn.setAttribute('aria-label', 'Уменьшить количество');
    decBtn.textContent = '−';
    decBtn.addEventListener('click', () => {
      updateCartQty(dishId, -1);
      if (onAfterChange) onAfterChange();
    });

    const qtyText = document.createElement('span');
    qtyText.className = 'num';
    qtyText.textContent = String(qty);

    const incBtn = document.createElement('button');
    incBtn.type = 'button';
    incBtn.className = 'qty-btn';
    incBtn.setAttribute('aria-label', 'Увеличить количество');
    incBtn.textContent = '+';
    incBtn.addEventListener('click', () => {
      updateCartQty(dishId, 1);
      if (onAfterChange) onAfterChange();
    });

    wrap.append(decBtn, qtyText, incBtn);
    return wrap;
  }

  function addToCart(restaurantId, dish) {
    const restaurant = RESTAURANTS[restaurantId];
    const existing = state.cart.find((item) => item.id === dish.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: dish.id,
        restaurantId,
        restaurantName: restaurant.name,
        name: dish.name,
        price: dish.price,
        qty: 1
      });
    }
    renderCart();
  }

  function updateCartQty(dishId, delta) {
    const idx = state.cart.findIndex((item) => item.id === dishId);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    renderCart();
  }

  function renderCart() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = String(totalCount);

    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = subtotal === 0 || subtotal >= 1500 ? 0 : 190;
    const total = subtotal + deliveryFee;

    cartSubtotalEl.textContent = formatPrice(subtotal);
    cartDeliveryFeeEl.textContent = deliveryFee === 0 ? 'Бесплатно' : formatPrice(deliveryFee);
    cartTotalEl.textContent = formatPrice(total);

    cartItemsEl.innerHTML = '';
    if (state.cart.length === 0) {
      cartEmptyEl.hidden = false;
      cartFooterEl.hidden = true;
      return;
    }

    cartEmptyEl.hidden = true;
    cartFooterEl.hidden = false;

    state.cart.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'cart-item';

      const meta = document.createElement('div');
      meta.className = 'cart-item-meta';

      const title = document.createElement('div');
      title.className = 'cart-item-title';
      title.textContent = item.name;

      const rest = document.createElement('div');
      rest.className = 'cart-item-rest';
      rest.textContent = `${item.restaurantName}, ${formatPrice(item.price * item.qty)}`;

      meta.append(title, rest);
      const qtyControls = createQtyControls(item.id, item.qty, () => {
        if (state.activeRestaurantId) {
          renderMenuItems(state.activeRestaurantId);
        }
      });

      row.append(meta, qtyControls);
      cartItemsEl.appendChild(row);
    });
  }

  function openCartDrawer() {
    cartView.hidden = false;
    checkoutView.hidden = true;
    orderSuccessView.hidden = true;
    renderCart();
    cartBackdrop.hidden = false;
    closeCartDrawerBtn.focus();
  }

  function closeCartDrawer() {
    cartBackdrop.hidden = true;
  }

  districtSelect.addEventListener('change', updateDistrictFromSelect);

  addressForm.addEventListener('submit', (event) => {
    event.preventDefault();
    state.street = streetInput.value.trim();
    updateDistrictFromSelect();
    document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelectorAll('[data-cuisine]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.cuisine = btn.getAttribute('data-cuisine');
      setFilterButtons('data-cuisine', state.cuisine);
      renderRestaurantGrid();
    });
  });

  document.querySelectorAll('[data-time]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.maxTime = btn.getAttribute('data-time');
      setFilterButtons('data-time', state.maxTime);
      renderRestaurantGrid();
    });
  });

  resetFiltersBtn.addEventListener('click', () => {
    state.cuisine = 'all';
    state.maxTime = 'all';
    setFilterButtons('data-cuisine', 'all');
    setFilterButtons('data-time', 'all');
    renderRestaurantGrid();
  });

  document.querySelectorAll('[data-open-menu]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openMenuModal(btn.getAttribute('data-open-menu'));
    });
  });

  closeMenuModalBtn.addEventListener('click', closeMenuModal);
  menuModalBackdrop.addEventListener('click', (event) => {
    if (event.target === menuModalBackdrop) closeMenuModal();
  });

  cartTrigger.addEventListener('click', openCartDrawer);
  closeCartDrawerBtn.addEventListener('click', closeCartDrawer);
  cartBackdrop.addEventListener('click', (event) => {
    if (event.target === cartBackdrop) closeCartDrawer();
  });

  goToCheckoutBtn.addEventListener('click', () => {
    cartView.hidden = true;
    checkoutView.hidden = false;
    cartFooterEl.hidden = true;
    document.getElementById('customerName').focus();
  });

  backToCartBtn.addEventListener('click', () => {
    checkoutView.hidden = true;
    cartView.hidden = false;
    cartFooterEl.hidden = state.cart.length === 0;
  });

  checkoutForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const customerName = document.getElementById('customerName').value.trim();
    const address = checkoutAddressInput.value.trim();
    const orderNum = Math.floor(1000 + Math.random() * 9000);

    orderSuccessText.textContent = `Заказ №${orderNum} для ${customerName} передан на кухню. Доставим по адресу: ${address}.`;
    state.cart = [];
    renderCart();
    checkoutForm.reset();
    checkoutAddressInput.value = state.street
      ? `${state.districtLabel}, ${state.street}`
      : state.districtLabel;

    checkoutView.hidden = true;
    orderSuccessView.hidden = false;
    cartFooterEl.hidden = true;
  });

  newOrderBtn.addEventListener('click', () => {
    closeCartDrawer();
    document.getElementById('restaurants').scrollIntoView({ behavior: 'smooth' });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (!menuModalBackdrop.hidden) closeMenuModal();
      if (!cartBackdrop.hidden) closeCartDrawer();
    }
  });

  updateDistrictFromSelect();
})();
