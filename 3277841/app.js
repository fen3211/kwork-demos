(() => {
  'use strict';

  const STORAGE_KEY = 'pereplet_granola_studio_v2';

  const PHOTO_LIBRARY_DEFAULT = [
    { id: 'p1', src: './img/spread1.jpg', label: 'Утро у горной реки' },
    { id: 'p2', src: './img/spread2.jpg', label: 'Семья на закате' },
    { id: 'p3', src: './img/spread3.jpg', label: 'Лодка на озере' }
  ];

  const EDITION_META = {
    olive: { name: 'Оливковый холст', binding: 'Оливковый тканевый переплёт' },
    terracotta: { name: 'Терракотовый лён', binding: 'Терракотовый лён, ручной' },
    charcoal: { name: 'Угольный переплёт', binding: 'Плотный угольный переплёт' },
    pine: { name: 'Хвойный лён', binding: 'Натуральный хвойный лён' },
    sand: { name: 'Тёплый песок', binding: 'Светлый хлопковый переплёт' }
  };

  const MATERIAL_META = {
    linen: 'Натуральный лён',
    canvas: 'Тканевый холст',
    velvet: 'Коллекционный бархат'
  };

  const PAPER_META = {
    warm: 'Тёплая бумага Munken 170 г/м²',
    white: 'Архивный белый 170 г/м²',
    ivory: 'Слоновая кость 170 г/м²'
  };

  const FOIL_META = {
    gold: 'Тиснение золотом',
    silver: 'Тиснение серебром',
    blind: 'Слепое тиснение',
    ink: 'Угольная печать'
  };

  const STUDIO_HEADINGS = {
    spreads: 'Студия книжного разворота',
    questionnaire: 'Анкета для сбора истории',
    ai: 'AI-редактор текста главы',
    cover: 'Обложка, переплёт и PDF 300 DPI',
    projects: 'Кабинет проектов и заказы типографии'
  };

  const DEFAULT_STATE = {
    activeTab: 'spreads',
    activeProjectId: 'proj-water',
    activeSpreadIndex: 0,
    activePhotoSlot: 0,
    spreadViewMode: 'single',
    quizStepIndex: 0,
    quizShowAll: false,
    aiSelectedSpreadIdx: 0,
    aiOperation: 'improve',
    aiTone: 'diary',
    aiDiffMode: 'inline',
    cabinetSubView: 'books',
    ordersFilter: 'all',
    calcQty: 1,
    calcGiftBox: true,
    calcExpress: false,
    photos: [...PHOTO_LIBRARY_DEFAULT],
    projects: [
      {
        id: 'proj-water',
        title: 'Лето у большой воды',
        subtitle: 'Три берега, тихие утра и письма на память',
        author: 'Анна и Дмитрий Соколовы',
        dedication: 'Семейный архив · 2026',
        theme: 'Семейный архив',
        status: 'В работе',
        preflightStatus: '300 DPI OK',
        updatedAt: 'Сегодня, 14:18',
        coverEdition: 'olive',
        coverMaterial: 'linen',
        coverPaper: 'warm',
        coverFoil: 'gold',
        coverPhoto: './img/spread1.jpg',
        format: '21 × 26 см',
        formatMm: '210 × 260 MM',
        basePrice: 4900,
        isbn: 'PR-2026-841-A',
        spreads: [
          {
            id: 'sp-1',
            chapterLeft: 'Глава «Утро в долине»',
            chapterRight: 'Память в оттенках',
            template: 'collage',
            heading: 'Свет, который держится до заката',
            body: 'Мы вышли к реке раньше шести, пока над гранитными стенами ещё стояла розовая дымка. Вода была настолько спокойной, что отражала хвойный берег как матовое стекло — именно в такие минуты понимаешь, ради чего стоило собрать всю семью в дорогу.',
            quote: '«Самые тёплые дни не требуют спешки: достаточно тихого озера и голосов близких рядом.»',
            photos: ['./img/spread1.jpg', './img/spread2.jpg', './img/spread3.jpg'],
            palette: ['#8FA6BA', '#E6B39A', '#5B6F00', '#B2C248', '#292929']
          },
          {
            id: 'sp-2',
            chapterLeft: 'Глава «Каменный берег»',
            chapterRight: 'Тишина шести утра',
            template: 'editorial',
            heading: 'Утро, когда горы проснулись первыми',
            body: 'Тонкий запах мокрой хвои, прохладные камни под ботинками и термос с чаем на двоих. Пока долина спала, персиковый свет медленно спускался по скалам прямо в течение реки. Мы почти не разговаривали — просто запоминали этот воздух.',
            quote: '«Некоторые рассветы становятся точкой опоры на всю зиму вперёд.»',
            photos: ['./img/spread1.jpg', './img/spread3.jpg', './img/spread2.jpg'],
            palette: ['#7E99B0', '#F0BFA4', '#4B6358', '#909AA6', '#292929']
          },
          {
            id: 'sp-3',
            chapterLeft: 'Глава «Общий берег»',
            chapterRight: 'Закат над океаном',
            template: 'gallery',
            heading: 'Все три поколения в одной линии',
            body: 'К вечеру ветер стих, и мы взялись за руки прямо у кромки прибоя. Дети бегали по мокрому песку, родители смеялись, а золотое солнце соединило воду и облака в одну длинную ленту. На этом снимке нет ни одной случайной улыбки.',
            quote: '«Дом — это не адрес на карте, а люди, с которыми смотришь на один горизонт.»',
            photos: ['./img/spread2.jpg', './img/spread1.jpg', './img/spread3.jpg'],
            palette: ['#E89B4C', '#C45B33', '#3E4651', '#7FA9B8', '#292929']
          },
          {
            id: 'sp-4',
            chapterLeft: 'Глава «Деревянная лодка»',
            chapterRight: 'Письмо в будущее',
            template: 'editorial',
            heading: 'По изумрудной глади без маршрута',
            body: 'Когда вёсла коснулись зелёной воды, шум берега остался далеко позади. Перед нами стояли светлые известняковые вершины, а нос старой деревянной лодки пах смолой и солнцем. Пусть эта книга всегда напоминает нам о том, как легко быть счастливыми.',
            quote: '«Открывайте эти страницы каждый раз, когда захочется услышать плеск вёсел.»',
            photos: ['./img/spread3.jpg', './img/spread2.jpg', './img/spread1.jpg'],
            palette: ['#2F6B64', '#9E6A36', '#A7B1B7', '#5B6F00', '#D8D4CC']
          }
        ]
      },
      {
        id: 'proj-mama',
        title: 'Письма для мамы',
        subtitle: 'Рецепты, детские истории и слова благодарности',
        author: 'Екатерина и Алексей',
        dedication: 'К юбилею · 2026',
        theme: 'Книга о маме',
        status: 'Готово к печати',
        preflightStatus: '300 DPI OK',
        updatedAt: 'Вчера, 19:40',
        coverEdition: 'pine',
        coverMaterial: 'linen',
        coverPaper: 'ivory',
        coverFoil: 'gold',
        coverPhoto: './img/spread2.jpg',
        format: '21 × 26 см',
        formatMm: '210 × 260 MM',
        basePrice: 4900,
        isbn: 'PR-2026-792-M',
        spreads: [
          {
            id: 'sp-m1',
            chapterLeft: 'Глава «Тёплый дом»',
            chapterRight: 'Семейный вечер',
            template: 'collage',
            heading: 'Вечера, которые пахнут яблочным пирогом',
            body: 'Мы собрали в эту книгу всё, что редко успеваем сказать в будни: любимые семейные поездки, твои фразы, которые мы теперь повторяем своим детям, и фотографии тех вечеров, когда весь дом собирался за одним столом.',
            quote: '«Спасибо за свет в окне, который встречал нас в любом возрасте.»',
            photos: ['./img/spread2.jpg', './img/spread1.jpg', './img/spread3.jpg'],
            palette: ['#28453B', '#E3B07E', '#8F6A4A', '#D6C7B2', '#292929']
          },
          {
            id: 'sp-m2',
            chapterLeft: 'Глава «Наши дороги»',
            chapterRight: 'Летние маршруты',
            template: 'editorial',
            heading: 'Первое совместное путешествие к горам',
            body: 'Помнишь, как мы свернули не на ту тропу и случайно вышли к самой тихой реке долины? Тогда ты сказала, что лучшие места никогда не отмечены в путеводителях.',
            quote: '«С тобой любая дорога превращается в праздник.»',
            photos: ['./img/spread1.jpg', './img/spread3.jpg', './img/spread2.jpg'],
            palette: ['#7E99B0', '#E6B39A', '#3C5D55', '#292929', '#D8D4CC']
          }
        ]
      },
      {
        id: 'proj-anniv',
        title: 'Десять лет на двоих',
        subtitle: 'Хроника городов, билетов и утреннего кофе',
        author: 'Мария и Игорь',
        dedication: 'Годовщина · 2016–2026',
        theme: 'Годовщина',
        status: 'В типографии',
        preflightStatus: 'FOGRA39 OK',
        updatedAt: '3 дня назад',
        coverEdition: 'charcoal',
        coverMaterial: 'canvas',
        coverPaper: 'white',
        coverFoil: 'silver',
        coverPhoto: './img/spread3.jpg',
        format: '24 × 30 см',
        formatMm: '240 × 300 MM',
        basePrice: 6400,
        isbn: 'PR-2026-615-G',
        spreads: [
          {
            id: 'sp-a1',
            chapterLeft: 'Глава «Озеро и лодка»',
            chapterRight: 'Наш десятый август',
            template: 'collage',
            heading: 'Десять лет, пролетевших как один август',
            body: 'От первого билета на поезд до деревянной лодки посреди альпийского озера — каждый год добавлял в нашу историю новый берег. Эта книга — наш способ остановить время хотя бы на шестнадцати страницах.',
            quote: '«Вдвоём даже тишина звучит как музыка.»',
            photos: ['./img/spread3.jpg', './img/spread1.jpg', './img/spread2.jpg'],
            palette: ['#292929', '#2F6B64', '#B2C248', '#A7B1B7', '#F7F7F2']
          }
        ]
      }
    ],
    questions: [
      {
        id: 'q-dedication',
        prompt: 'Кому посвящена эта книга и какой повод вы отмечаете?',
        helper: 'Появится на обложке и в шапке титульного разворота.',
        targetLabel: 'Обложка · посвящение',
        targetField: 'dedication',
        active: true,
        answer: 'Семейный архив · Лето 2026'
      },
      {
        id: 'q-headline',
        prompt: 'Как бы вы назвали главное воспоминание этой истории одной фразой?',
        helper: 'Станет заголовком первого разворота книги.',
        targetLabel: 'Разворот 1 · заголовок',
        targetField: 'heading',
        active: true,
        answer: 'Свет, который держится до заката'
      },
      {
        id: 'q-morning',
        prompt: 'Опишите самый запоминающийся момент поездки: запахи, свет, детали вокруг',
        helper: 'Автоматически формирует основной текст первого разворота.',
        targetLabel: 'Разворот 1 · текст главы',
        targetField: 'body',
        active: true,
        answer: 'Мы вышли к реке раньше шести, пока над гранитными стенами ещё стояла розовая дымка. Вода была настолько спокойной, что отражала хвойный берег как матовое стекло — именно в такие минуты понимаешь, ради чего стоило собрать всю семью в дорогу.'
      },
      {
        id: 'q-quote',
        prompt: 'Какую короткую фразу хочется вынести курсивом на правую страницу?',
        helper: 'Отображается как выносная цитата над палитрой главы.',
        targetLabel: 'Разворот 1 · цитата',
        targetField: 'quote',
        active: true,
        answer: '«Самые тёплые дни не требуют спешки: достаточно тихого озера и голосов близких рядом.»'
      },
      {
        id: 'q-sunset',
        prompt: 'Что больше всего тронуло вас в семейном вечере на берегу?',
        helper: 'Подставляется в главу о закате (Разворот 3).',
        targetLabel: 'Разворот 3 · текст главы',
        targetField: 'spread3Body',
        active: true,
        answer: 'К вечеру ветер стих, и мы взялись за руки прямо у кромки прибоя. Дети бегали по мокрому песку, родители смеялись, а золотое солнце соединило воду и облака в одну длинную ленту. На этом снимке нет ни одной случайной улыбки.'
      }
    ],
    templatesConfig: [
      {
        id: 'collage',
        name: 'Коллаж-дневник',
        description: 'Три фотографии на развороте, заметка главы, выносная цитата и палитра оттенков.',
        uses: 148,
        active: true
      },
      {
        id: 'editorial',
        name: 'История и полоса',
        description: 'Выразительная текстовая полоса слева и крупный полноформатный кадр справа.',
        uses: 112,
        active: true
      },
      {
        id: 'gallery',
        name: 'Галерея-триптих',
        description: 'Сбалансированный фототриптих с лаконичной подписью для видовых глав.',
        uses: 89,
        active: true
      }
    ],
    orders: [
      {
        id: 'ORD-4821',
        bookTitle: 'Десять лет на двоих',
        customer: 'Мария Волкова',
        city: 'Санкт-Петербург',
        spec: '24 × 30 см · Угольный переплёт · 2 экз.',
        preflight: '300 DPI · OK',
        amount: 12270,
        status: 'В типографии'
      },
      {
        id: 'ORD-4819',
        bookTitle: 'Письма для мамы',
        customer: 'Екатерина Орлова',
        city: 'Москва',
        spec: '21 × 26 см · Хвойный лён · 1 экз.',
        preflight: '300 DPI · OK',
        amount: 5650,
        status: 'Ручной переплёт'
      },
      {
        id: 'ORD-4814',
        bookTitle: 'Северное лето в Карелии',
        customer: 'Дмитрий Лебедев',
        city: 'Казань',
        spec: '20 × 20 см · Тёплый песок · 1 экз.',
        preflight: 'FOGRA39 · OK',
        amount: 4200,
        status: 'Доставлен'
      }
    ]
  };

  let state = loadState();
  let saveTimer = null;
  let aiOriginalSnapshot = '';
  let aiProposedText = '';
  let modalOrderQty = 1;

  function cloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.projects) || parsed.projects.length === 0) {
        return cloneSafe(DEFAULT_STATE);
      }
      return Object.assign(cloneSafe(DEFAULT_STATE), parsed);
    } catch {
      return cloneSafe(DEFAULT_STATE);
    }
  }

  function persistState(noteText) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const globalSave = document.getElementById('globalSaveText');
    const qSave = document.getElementById('questionnaireSaveText');
    if (globalSave) globalSave.textContent = `Сохранено ${hh}:${mm}`;
    if (qSave) qSave.textContent = `${noteText || 'Сохранено в localStorage'} · ${hh}:${mm}`;
  }

  function scheduleAutosave(noteText) {
    const globalSave = document.getElementById('globalSaveText');
    const qSave = document.getElementById('questionnaireSaveText');
    if (globalSave) globalSave.textContent = 'Сохранение...';
    if (qSave) qSave.textContent = 'Сохраняем изменения...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => persistState(noteText), 220);
  }

  function getActiveProject() {
    return state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
  }

  function getActiveSpread() {
    const project = getActiveProject();
    if (state.activeSpreadIndex >= project.spreads.length) state.activeSpreadIndex = 0;
    return project.spreads[state.activeSpreadIndex];
  }

  function formatRub(amount) {
    return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
  }

  function countWordsNumber(text) {
    return (text || '').trim().split(/\s+/).filter(Boolean).length;
  }

  function formatWordCount(text) {
    const n = countWordsNumber(text);
    if (n % 10 === 1 && n % 100 !== 11) return `${n} слово`;
    if ([2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100)) return `${n} слова`;
    return `${n} слов`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    const region = document.getElementById('toastRegion');
    if (!region) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    region.appendChild(item);
    setTimeout(() => {
      item.style.opacity = '0';
      setTimeout(() => item.remove(), 220);
    }, 2600);
  }

  function scrollToStudio() {
    document.getElementById('studioWorkspace')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ==========================================================================
     HEADER & HERO LIVE PREVIEW SYNC
     ========================================================================== */
  function updateHeaderAndHeroPreview() {
    const project = getActiveProject();
    const spread = getActiveSpread();
    const totalPages = project.spreads.length * 4;

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText('headerProjectTitle', project.title);
    setText('headerProjectPages', `${totalPages} стр.`);
    setText('heroWindowProjectName', `${project.title} · стр. ${state.activeSpreadIndex * 2 + 2}–${state.activeSpreadIndex * 2 + 3}`);
    setText('heroPreviewKicker', spread.chapterLeft);
    setText('heroPreviewHeading', spread.heading);
    setText('heroPreviewBody', spread.body);
    setText('heroPreviewQuote', spread.quote);
    setText('heroFloatingStatusText', `${project.spreads.length} разворота · ${totalPages} стр. · 300 DPI готов`);

    const imgL = document.getElementById('heroPreviewPhotoLeft');
    const imgR = document.getElementById('heroPreviewPhotoRight');
    if (imgL) imgL.src = spread.photos[0] || './img/spread1.jpg';
    if (imgR) imgR.src = spread.photos[1] || './img/spread2.jpg';
  }

  /* ==========================================================================
     TAB NAVIGATION (5 MODES)
     ========================================================================== */
  function switchTab(tabName, shouldScroll) {
    state.activeTab = tabName;

    document.querySelectorAll('.nav-tab, .mode-pill').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', active);
      if (btn.getAttribute('role') === 'tab') {
        btn.setAttribute('aria-selected', String(active));
      }
    });

    document.querySelectorAll('.workspace-panel').forEach((panel) => {
      const active = panel.id === `panel-${tabName}`;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    const heading = document.getElementById('studioActiveHeading');
    if (heading) heading.textContent = STUDIO_HEADINGS[tabName] || STUDIO_HEADINGS.spreads;

    if (tabName === 'spreads') renderSpreadStudio();
    if (tabName === 'questionnaire') renderQuestionnaire();
    if (tabName === 'ai') renderAiEditor();
    if (tabName === 'cover') renderCoverStudio();
    if (tabName === 'projects') renderCabinetAndOrders();

    updateHeaderAndHeroPreview();
    persistState('Сохранено');

    if (shouldScroll) scrollToStudio();
  }

  /* ==========================================================================
     MODE 1: SPREADS STUDIO
     ========================================================================== */
  function renderSpreadStudio() {
    const project = getActiveProject();
    const spread = getActiveSpread();
    const idx = state.activeSpreadIndex;
    const totalSpreads = project.spreads.length;
    const totalPages = totalSpreads * 4;
    const leftPage = idx * 2 + 2;
    const rightPage = idx * 2 + 3;

    updateHeaderAndHeroPreview();

    const counter = document.getElementById('stagePageCounter');
    const tag = document.getElementById('inspectorSpreadTag');
    if (counter) counter.textContent = `Разворот ${idx + 1} из ${totalSpreads} · ${totalPages} стр.`;
    if (tag) tag.textContent = `Стр. ${leftPage}–${rightPage}`;

    const fanAssembly = document.getElementById('bookFanAssembly');
    const gridOverview = document.getElementById('spreadsGridOverview');
    const btnSingle = document.getElementById('viewSingleSpreadBtn');
    const btnAll = document.getElementById('viewAllSpreadsBtn');

    if (state.spreadViewMode === 'grid') {
      if (fanAssembly) fanAssembly.hidden = true;
      if (gridOverview) gridOverview.hidden = false;
      btnSingle?.classList.remove('is-active');
      btnAll?.classList.add('is-active');
      renderGridOverview(project);
    } else {
      if (fanAssembly) fanAssembly.hidden = false;
      if (gridOverview) gridOverview.hidden = true;
      btnSingle?.classList.add('is-active');
      btnAll?.classList.remove('is-active');
      renderActiveSpreadMarkup(spread, leftPage, rightPage);
    }

    const pager = document.getElementById('spreadPagerDots');
    if (pager) {
      pager.innerHTML = project.spreads
        .map(
          (_, i) =>
            `<button type="button" class="pager-pill ${i === idx ? 'is-active' : ''}" data-goto-spread="${i}" aria-label="Разворот ${i + 1}"></button>`
        )
        .join('');
    }

    const hIn = document.getElementById('inspectorHeadingInput');
    const bIn = document.getElementById('inspectorBodyInput');
    const qIn = document.getElementById('inspectorQuoteInput');
    const wc = document.getElementById('wordCountLabel');

    if (hIn && document.activeElement !== hIn) hIn.value = spread.heading;
    if (bIn && document.activeElement !== bIn) bIn.value = spread.body;
    if (qIn && document.activeElement !== qIn) qIn.value = spread.quote;
    if (wc) wc.textContent = formatWordCount(spread.body);

    renderTemplatePicker(spread.template);
    renderPhotoLibrary(spread);
  }

  function renderPaletteMarkup(palette) {
    const dots = (palette || ['#8FA6BA', '#E6B39A', '#5B6F00', '#B2C248', '#292929'])
      .map((hex) => `<span style="background:${escapeHtml(hex)}"></span>`)
      .join('');
    return `
      <div class="chapter-palette-row">
        <span class="palette-swatches" aria-label="Палитра разворота">${dots}</span>
        <span class="palette-caption">Палитра главы</span>
      </div>
    `;
  }

  function photoSlotHtml(src, slotIndex, extraClass) {
    const selectedClass = state.activePhotoSlot === slotIndex ? 'is-selected-slot' : '';
    const altMap = ['Фотография слота A', 'Фотография слота B', 'Фотография слота C'];
    return `
      <figure class="photo-slot ${extraClass || ''} ${selectedClass}" data-slot="${slotIndex}">
        <img src="${escapeHtml(src)}" alt="${altMap[slotIndex] || 'Фотография разворота'}">
        <button type="button" class="photo-swap-overlay" data-swap-slot="${slotIndex}">Заменить фото</button>
      </figure>
    `;
  }

  function renderActiveSpreadMarkup(spread, leftPageNum, rightPageNum) {
    const root = document.getElementById('spreadContentRoot');
    if (!root) return;

    const p0 = spread.photos[0] || './img/spread1.jpg';
    const p1 = spread.photos[1] || './img/spread2.jpg';
    const p2 = spread.photos[2] || './img/spread3.jpg';

    if (spread.template === 'editorial') {
      root.innerHTML = `
        <div class="spread-layout layout-editorial">
          <div class="spread-page spread-page-left">
            <div class="page-header-meta">
              <span class="page-chapter-label">${escapeHtml(spread.chapterLeft)}</span>
              <span class="page-number">${leftPageNum}</span>
            </div>
            <div class="editorial-left-body">
              <div>
                <h3 class="spread-editable-heading" contenteditable="true" data-field="heading">${escapeHtml(spread.heading)}</h3>
                <p class="spread-editable-body" contenteditable="true" data-field="body">${escapeHtml(spread.body)}</p>
              </div>
              <div class="editorial-secondary-strip">
                ${photoSlotHtml(p1, 1, '')}
                <p class="spread-editable-quote" contenteditable="true" data-field="quote">${escapeHtml(spread.quote)}</p>
              </div>
            </div>
          </div>
          <div class="spread-page spread-page-right">
            <div class="page-header-meta">
              <span class="page-chapter-label">${escapeHtml(spread.chapterRight)}</span>
              <span class="page-number">${rightPageNum}</span>
            </div>
            <div class="editorial-right-hero">
              ${photoSlotHtml(p0, 0, '')}
              ${renderPaletteMarkup(spread.palette)}
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (spread.template === 'gallery') {
      root.innerHTML = `
        <div class="spread-layout layout-gallery">
          <div class="spread-page spread-page-left">
            <div class="page-header-meta">
              <span class="page-chapter-label">${escapeHtml(spread.chapterLeft)}</span>
              <span class="page-number">${leftPageNum}</span>
            </div>
            <div class="gallery-left-stack">
              ${photoSlotHtml(p0, 0, '')}
              <div>
                <h3 class="spread-editable-heading" contenteditable="true" data-field="heading">${escapeHtml(spread.heading)}</h3>
                <p class="spread-editable-body" contenteditable="true" data-field="body">${escapeHtml(spread.body)}</p>
              </div>
            </div>
          </div>
          <div class="spread-page spread-page-right">
            <div class="page-header-meta">
              <span class="page-chapter-label">${escapeHtml(spread.chapterRight)}</span>
              <span class="page-number">${rightPageNum}</span>
            </div>
            <div class="gallery-right-pair">
              ${photoSlotHtml(p1, 1, '')}
              ${photoSlotHtml(p2, 2, '')}
              <div class="page-caption-card">
                <p class="spread-editable-quote" contenteditable="true" data-field="quote">${escapeHtml(spread.quote)}</p>
              </div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    root.innerHTML = `
      <div class="spread-layout layout-collage">
        <div class="spread-page spread-page-left">
          <div class="page-header-meta">
            <span class="page-chapter-label">${escapeHtml(spread.chapterLeft)}</span>
            <span class="page-number">${leftPageNum}</span>
          </div>
          <div class="collage-left-grid">
            ${photoSlotHtml(p0, 0, '')}
            <div>
              <h3 class="spread-editable-heading" contenteditable="true" data-field="heading">${escapeHtml(spread.heading)}</h3>
              <p class="spread-editable-body" contenteditable="true" data-field="body">${escapeHtml(spread.body)}</p>
            </div>
            ${photoSlotHtml(p1, 1, 'photo-slot-wide')}
          </div>
        </div>
        <div class="spread-page spread-page-right">
          <div class="page-header-meta">
            <span class="page-chapter-label">${escapeHtml(spread.chapterRight)}</span>
            <span class="page-number">${rightPageNum}</span>
          </div>
          <div class="collage-right-grid">
            ${photoSlotHtml(p2, 2, 'photo-slot-tall')}
            <div class="page-caption-card">
              <p class="spread-editable-quote" contenteditable="true" data-field="quote">${escapeHtml(spread.quote)}</p>
              ${renderPaletteMarkup(spread.palette)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderGridOverview(project) {
    const grid = document.getElementById('spreadsGridOverview');
    if (!grid) return;
    grid.innerHTML = project.spreads
      .map((sp, i) => `
        <button type="button" class="overview-spread-card ${i === state.activeSpreadIndex ? 'is-current' : ''}" data-select-spread-grid="${i}">
          <div class="overview-thumbs">
            <img src="${escapeHtml(sp.photos[0] || './img/spread1.jpg')}" alt="">
            <img src="${escapeHtml(sp.photos[2] || sp.photos[1] || './img/spread3.jpg')}" alt="">
          </div>
          <div class="overview-meta">
            <strong>${escapeHtml(sp.heading)}</strong>
            <span>Стр. ${i * 2 + 2}–${i * 2 + 3}</span>
          </div>
        </button>
      `)
      .join('');
  }

  function renderTemplatePicker(activeTemplateId) {
    const container = document.getElementById('templatePicker');
    if (!container) return;
    const activeList = state.templatesConfig.filter((t) => t.active);
    const list = activeList.length ? activeList : [state.templatesConfig[0]];

    const wireClass = { collage: 'tpl-wire-collage', editorial: 'tpl-wire-editorial', gallery: 'tpl-wire-gallery' };
    const labels = { collage: 'Коллаж', editorial: 'История', gallery: 'Галерея' };

    container.innerHTML = list
      .map((tpl) => {
        const spans = tpl.id === 'collage' ? '<span></span><span></span><span></span><span></span>' : tpl.id === 'editorial' ? '<span></span><span></span>' : '<span></span><span></span><span></span>';
        return `
          <button type="button" class="template-card ${tpl.id === activeTemplateId ? 'is-active' : ''}" data-template="${tpl.id}">
            <span class="tpl-wireframe ${wireClass[tpl.id] || 'tpl-wire-collage'}" aria-hidden="true">${spans}</span>
            <span class="tpl-name">${labels[tpl.id] || escapeHtml(tpl.name)}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderPhotoLibrary(spread) {
    const slotRow = document.getElementById('slotSelectorRow');
    const grid = document.getElementById('photoLibraryGrid');
    if (slotRow) {
      slotRow.querySelectorAll('.slot-pill').forEach((pill) => {
        pill.classList.toggle('is-active', Number(pill.dataset.activeSlot) === state.activePhotoSlot);
      });
    }
    if (!grid) return;

    const currentSrc = spread.photos[state.activePhotoSlot];
    grid.innerHTML = state.photos
      .map(
        (photo) => `
          <button type="button" class="photo-thumb-btn ${photo.src === currentSrc ? 'is-current-photo' : ''}" data-pick-photo="${escapeHtml(photo.src)}" title="${escapeHtml(photo.label)}">
            <img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.label)}">
          </button>
        `
      )
      .join('');
  }

  function flipSpread(deltaOrIndex, isAbsolute) {
    const project = getActiveProject();
    const len = project.spreads.length;
    const nextIdx = isAbsolute
      ? Math.max(0, Math.min(len - 1, deltaOrIndex))
      : (state.activeSpreadIndex + deltaOrIndex + len) % len;

    if (nextIdx === state.activeSpreadIndex && state.spreadViewMode === 'single') return;

    const spreadEl = document.getElementById('activeSpread');
    if (spreadEl && state.spreadViewMode === 'single') {
      spreadEl.classList.add('is-flipping');
      setTimeout(() => {
        state.activeSpreadIndex = nextIdx;
        state.spreadViewMode = 'single';
        renderSpreadStudio();
        spreadEl.classList.remove('is-flipping');
      }, 130);
    } else {
      state.activeSpreadIndex = nextIdx;
      state.spreadViewMode = 'single';
      renderSpreadStudio();
    }
  }

  /* ==========================================================================
     MODE 2: STEP-BY-STEP QUESTIONNAIRE + AUTOSAVE
     ========================================================================== */
  function renderQuestionnaire() {
    const activeQuestions = state.questions.filter((q) => q.active);
    if (state.quizStepIndex >= activeQuestions.length) state.quizStepIndex = 0;

    const pillsEl = document.getElementById('quizStepPills');
    const listEl = document.getElementById('questionsList');
    const toggleBtn = document.getElementById('quizToggleAllBtn');
    const footerEl = document.getElementById('quizStepFooter');
    const stepCounter = document.getElementById('quizStepCounter');
    const prevBtn = document.getElementById('quizPrevStepBtn');
    const nextBtn = document.getElementById('quizNextStepBtn');

    if (pillsEl) {
      pillsEl.innerHTML = activeQuestions
        .map((q, idx) => {
          const filled = (q.answer || '').trim().length > 2;
          const active = !state.quizShowAll && idx === state.quizStepIndex;
          return `<button type="button" class="quiz-step-pill ${filled ? 'is-filled' : ''} ${active ? 'is-active' : ''}" data-quiz-step="${idx}">Шаг ${idx + 1}</button>`;
        })
        .join('');
    }

    if (toggleBtn) {
      toggleBtn.textContent = state.quizShowAll ? 'Пошаговый режим' : 'Показать все вопросы';
    }

    const toRender = state.quizShowAll
      ? activeQuestions
      : activeQuestions[state.quizStepIndex]
      ? [activeQuestions[state.quizStepIndex]]
      : [];

    if (listEl) {
      listEl.innerHTML = toRender
        .map((q) => {
          const qNum = activeQuestions.indexOf(q) + 1;
          return `
            <article class="question-card" data-question-id="${escapeHtml(q.id)}">
              <div class="question-card-top">
                <h3 class="question-prompt">${qNum}. ${escapeHtml(q.prompt)}</h3>
                <span class="mono-tag">${escapeHtml(q.targetLabel)}</span>
              </div>
              <p class="question-helper">${escapeHtml(q.helper)}</p>
              <textarea class="paper-textarea questionnaire-input" data-qid="${escapeHtml(q.id)}" rows="4">${escapeHtml(q.answer)}</textarea>
            </article>
          `;
        })
        .join('');
    }

    if (footerEl) footerEl.hidden = state.quizShowAll || activeQuestions.length <= 1;
    if (stepCounter) stepCounter.textContent = `Шаг ${state.quizStepIndex + 1} из ${activeQuestions.length}`;
    if (prevBtn) prevBtn.disabled = state.quizStepIndex === 0;
    if (nextBtn) nextBtn.disabled = state.quizStepIndex >= activeQuestions.length - 1;

    updateQuestionnaireProgressAndPreview();
  }

  function updateQuestionnaireProgressAndPreview() {
    const activeQuestions = state.questions.filter((q) => q.active);
    const filled = activeQuestions.filter((q) => (q.answer || '').trim().length > 2).length;
    const pct = Math.round((filled / Math.max(1, activeQuestions.length)) * 100);

    const countEl = document.getElementById('questionnaireProgressCount');
    const barEl = document.getElementById('questionnaireProgressBar');
    if (countEl) countEl.textContent = `${filled} из ${activeQuestions.length}`;
    if (barEl) barEl.style.width = `${pct}%`;

    const project = getActiveProject();
    const firstSpread = project.spreads[0];
    const previewEl = document.getElementById('questionnaireLivePreview');
    if (previewEl && firstSpread) {
      previewEl.innerHTML = `
        <div class="mini-spread-kicker">${escapeHtml(project.dedication)}</div>
        <h4 class="mini-spread-title">${escapeHtml(firstSpread.heading)}</h4>
        <img class="mini-spread-photo" src="${escapeHtml(firstSpread.photos[0] || './img/spread1.jpg')}" alt="Превью главы">
        <p class="mini-spread-text">${escapeHtml(firstSpread.body)}</p>
        <p class="mini-spread-quote">${escapeHtml(firstSpread.quote)}</p>
      `;
    }
  }

  function syncAnswerToBook(question) {
    const project = getActiveProject();
    const firstSpread = project.spreads[0];
    const thirdSpread = project.spreads[2];
    const value = (question.answer || '').trim();
    if (!value) return;

    if (question.targetField === 'dedication') project.dedication = value;
    else if (question.targetField === 'heading' && firstSpread) firstSpread.heading = value;
    else if (question.targetField === 'body' && firstSpread) firstSpread.body = value;
    else if (question.targetField === 'quote' && firstSpread) firstSpread.quote = value;
    else if (question.targetField === 'spread3Body' && thirdSpread) thirdSpread.body = value;

    updateHeaderAndHeroPreview();
  }

  /* ==========================================================================
     MODE 3: AI TEXT EDITOR (Real Transformation + Word Diff + Apply)
     ========================================================================== */
  function transformChapterText(sourceText, spreadId, op, tone) {
    const clean = (sourceText || '').trim();
    const curated = {
      'sp-1': {
        improve: 'Мы вышли к реке на рассвете, когда над гранитными склонами ещё держалась розовая дымка. Неподвижная вода отражала хвойный берег с зеркальной чёткостью — в такие тихие часы особенно ясно чувствуешь ценность общего семейного маршрута.',
        warmer: 'Мы пришли к реке раньше шести, кутаясь в тёплые свитера под мягкой розовой дымкой. Вода бережно отражала сосны и наш негромкий смех — именно из таких светлых утр складывается семейное тепло, которое греет годами.',
        shorter: 'Ранним утром над рекой лежала розовая дымка, а вода отражала хвойный берег как стекло. В такие тихие минуты особенно ясно, ради чего мы собрались в дорогу всей семьёй.',
        expand: 'Мы вышли к реке раньше шести, пока над гранитными стенами ещё держалась тонкая розовая дымка и в траве блестела прохладная роса. Вода была настолько спокойной, что отражала хвойный берег как матовое стекло — в воздухе пахло смолой и свежезаваренным чаем. Именно в такие неторопливые минуты понимаешь, ради чего стоило собрать всю семью в общую дорогу.',
        rhythm: 'Мы вышли к реке раньше шести. Над гранитными стенами ещё стояла розовая дымка, а спокойная вода отражала хвойный берег — точно матовое стекло. В такие минуты без лишних слов понимаешь, ради чего мы собрались в дорогу.'
      },
      'sp-2': {
        improve: 'Свежий аромат влажной хвои, прохладные камни под ногами и горячий чай из термоса. Пока долина оставалась в тишине, мягкий персиковый свет спускался по скалам к самой воде, оставляя редкое ощущение покоя.',
        warmer: 'Пахло влажной хвоей и чаем из нашего старого термоса. Персиковый свет тихо касался скал и воды, а мы стояли плечом к плечу и молча радовались тому, что это утро принадлежит только нам.',
        shorter: 'Влажная хвоя, термос с чаем и персиковый рассвет на скалах. Долина ещё спала, а мы просто слушали реку и запоминали этот воздух.',
        expand: 'Тонкий запах мокрой хвои, прохладные речные камни под ботинками и горячий чай из термоса на двоих. Пока вся долина ещё спала, мягкий персиковый свет медленно спускался по гранитным уступам к самой воде, окрашивая туман в золотые оттенки. Мы почти не разговаривали — просто запоминали этот чистый горный воздух.',
        rhythm: 'Запах мокрой хвои. Прохладные камни под ботинками и термос с чаем на двоих. Пока долина спала, персиковый свет медленно спускался по скалам прямо в реку — и мы молча запоминали этот воздух.'
      },
      'sp-3': {
        improve: 'К закату ветер окончательно стих, и вся семья выстроилась вдоль кромки прибоя. Золотой горизонт соединил океан с облаками, сохранив в одном кадре лёгкость детства и спокойную уверенность старших.',
        warmer: 'Когда вечерний ветер стих, мы обнялись и взялись за руки прямо на тёплом песке. Дети смеялись у кромки прибоя, солнце разлилось золотом по воде, и казалось, что весь мир бережно хранит нашу семью в этот миг.',
        shorter: 'Вечером мы взялись за руки у самой воды. Золотое солнце соединило океан и небо, а в этом кадре осталась вся наша большая семья.',
        expand: 'К вечеру прибрежный ветер окончательно стих, и мы взялись за руки прямо у тёплой кромки прибоя. Дети бегали по мокрому песку, оставляя цепочки следов, родители тихо смеялись, а низкое золотое солнце соединило океан и облака в одну длинную светящуюся ленту. На этом снимке нет ни одной случайной улыбки.',
        rhythm: 'К вечеру ветер стих. Мы взялись за руки прямо у кромки прибоя: дети бегали по мокрому песку, родители смеялись, а золотое солнце соединило воду и облака в единую ленту. Ни одной случайной улыбки.'
      },
      'sp-4': {
        improve: 'Стоило вёслам коснуться изумрудной глади, как береговой шум растворился в тишине. Впереди возвышались светлые вершины, а прогретое дерево лодки хранило запах смолы и долгого летнего дня.',
        warmer: 'Лишь только лодка отошла от причала, озеро укрыло нас удивительной тишиной. Тёплое дерево пахло солнцем и смолой, горы отражались в изумрудной воде, и хотелось, чтобы это спокойное счастье не заканчивалось никогда.',
        shorter: 'Вёсла тихо коснулись изумрудной воды, и берег остался позади. Впереди — светлые горные пики, под рукой — тёплое дерево лодки и чувство свободы.',
        expand: 'Когда деревянные вёсла мягко коснулись изумрудной глади, весь береговой шум остался далеко позади. Перед нами возвышались светлые известняковые вершины, вода переливалась оттенками малахита, а нос старой лодки пах сосновой смолой и полуденным солнцем. Пусть эта книга всегда напоминает нам, как легко быть счастливыми.',
        rhythm: 'Вёсла коснулись изумрудной воды — и шум берега остался позади. Впереди стояли светлые вершины, а старая деревянная лодка пахла смолой и солнцем. Пусть эта книга хранит память о том, как легко быть счастливыми.'
      }
    };

    let result = curated[spreadId]?.[op];

    if (!result) {
      const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);
      if (op === 'shorter') {
        result = sentences.length > 1
          ? sentences.slice(0, Math.max(1, sentences.length - 1)).join(' ')
          : clean.length > 110
          ? `${clean.slice(0, 108).replace(/\s+\S*$/, '')}.`
          : clean;
      } else if (op === 'warmer') {
        result = `${clean.replace(/\.?$/, '.')} В такие минуты особенно бережно хранишь рядом тепло близких и тишину общего вечера.`;
      } else if (op === 'expand') {
        result = `${clean.replace(/\.?$/, '.')} Мягкий дневной свет задерживался на деталях, превращая обычный эпизод в главу, к которой захочется вернуться спустя годы.`;
      } else if (op === 'rhythm') {
        result = clean.replace(/, и /g, ' — и ').replace(/, а /g, ' — а ').replace(/\s+/g, ' ');
      } else {
        result = clean.replace(/\s+/g, ' ').replace(/, но /g, ' — но ');
      }
    }

    // Apply subtle tone flavor
    if (tone === 'letter' && !result.includes('Хочется, чтобы')) {
      result = `${result} Хочется, чтобы эти строки всегда возвращали нас в тот день.`;
    } else if (tone === 'editorial') {
      result = result.replace(/ — именно /g, ': ').replace(/просто /gi, '');
    }

    const summaryMap = {
      improve: 'Выровнен литературный ритм, убраны канцеляризмы и повторы под печатную полосу.',
      warmer: 'Усилена личная семейная интонация и добавлены чувственные детали.',
      shorter: 'Объём сокращён под компактную книжную колонку без потери ключевого смысла.',
      expand: 'Сцена раскрыта дополнительными деталями света, воздуха и завершающей мыслью.',
      rhythm: 'Перестроены паузы, тире и длина фраз для выразительного чтения вслух.'
    };

    return { text: result.trim(), summary: summaryMap[op] || summaryMap.improve };
  }

  // LCS word-level diff for accurate visual comparison
  function computeWordDiffHtml(beforeText, afterText) {
    const a = (beforeText || '').trim().split(/\s+/).filter(Boolean);
    const b = (afterText || '').trim().split(/\s+/).filter(Boolean);
    const m = a.length;
    const n = b.length;

    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--) {
      for (let j = n - 1; j >= 0; j--) {
        if (a[i] === b[j]) dp[i][j] = dp[i + 1][j + 1] + 1;
        else dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const tokens = [];
    let i = 0;
    let j = 0;
    while (i < m && j < n) {
      if (a[i] === b[j]) {
        tokens.push({ type: 'eq', word: a[i] });
        i++;
        j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        tokens.push({ type: 'del', word: a[i] });
        i++;
      } else {
        tokens.push({ type: 'ins', word: b[j] });
        j++;
      }
    }
    while (i < m) tokens.push({ type: 'del', word: a[i++] });
    while (j < n) tokens.push({ type: 'ins', word: b[j++] });

    return tokens
      .map((t) => {
        if (t.type === 'del') return `<del class="diff-del">${escapeHtml(t.word)}</del>`;
        if (t.type === 'ins') return `<ins class="diff-ins">${escapeHtml(t.word)}</ins>`;
        return escapeHtml(t.word);
      })
      .join(' ');
  }

  function renderAiEditor() {
    const project = getActiveProject();
    if (state.aiSelectedSpreadIdx >= project.spreads.length) state.aiSelectedSpreadIdx = 0;
    const spread = project.spreads[state.aiSelectedSpreadIdx];

    const listEl = document.getElementById('aiChapterList');
    if (listEl) {
      listEl.innerHTML = project.spreads
        .map(
          (sp, idx) => `
            <button type="button" class="ai-chapter-btn ${idx === state.aiSelectedSpreadIdx ? 'is-active' : ''}" data-ai-chapter="${idx}">
              <strong>${escapeHtml(sp.heading)}</strong>
              <span>Разворот ${idx + 1} · стр. ${idx * 2 + 2}–${idx * 2 + 3} · ${formatWordCount(sp.body)}</span>
            </button>
          `
        )
        .join('');
    }

    document.querySelectorAll('#aiOpsGrid [data-ai-op]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.aiOp === state.aiOperation);
    });
    document.querySelectorAll('#aiToneGroup [data-ai-tone]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.aiTone === state.aiTone);
    });

    const pageBadge = document.getElementById('aiChapterPageBadge');
    const titleEl = document.getElementById('aiWorkspaceTitle');
    if (pageBadge) pageBadge.textContent = `Стр. ${state.aiSelectedSpreadIdx * 2 + 2}–${state.aiSelectedSpreadIdx * 2 + 3}`;
    if (titleEl) titleEl.textContent = `Сравнение версий · ${spread.chapterLeft}`;

    const srcArea = document.getElementById('aiSourceTextarea');
    if (srcArea && document.activeElement !== srcArea) {
      srcArea.value = spread.body;
    }
    aiOriginalSnapshot = spread.body;

    runAiPreviewDiff();
  }

  function runAiPreviewDiff() {
    const project = getActiveProject();
    const spread = project.spreads[state.aiSelectedSpreadIdx] || project.spreads[0];
    const srcArea = document.getElementById('aiSourceTextarea');
    const sourceText = srcArea ? srcArea.value : spread.body;

    const { text, summary } = transformChapterText(sourceText, spread.id, state.aiOperation, state.aiTone);
    aiProposedText = text;

    const beforeCount = countWordsNumber(sourceText);
    const afterCount = countWordsNumber(text);
    const diffPct = beforeCount ? Math.round(((afterCount - beforeCount) / beforeCount) * 100) : 0;
    const deltaLabel = diffPct === 0 ? 'объём сохранён' : diffPct > 0 ? `+${diffPct}% объёма` : `${diffPct}% объёма`;

    const beforeStats = document.getElementById('aiBeforeStats');
    const afterStats = document.getElementById('aiAfterStats');
    const summaryEl = document.getElementById('aiChangeSummary');
    const inlineBox = document.getElementById('aiInlineDiffBox');
    const splitBox = document.getElementById('aiSplitDiffBox');
    const splitBefore = document.getElementById('aiSplitBefore');
    const splitAfter = document.getElementById('aiSplitAfter');

    if (beforeStats) beforeStats.textContent = formatWordCount(sourceText);
    if (afterStats) afterStats.textContent = `${formatWordCount(text)} · ${deltaLabel}`;
    if (summaryEl) summaryEl.textContent = summary;

    if (inlineBox) inlineBox.innerHTML = computeWordDiffHtml(sourceText, text);
    if (splitBefore) splitBefore.textContent = sourceText;
    if (splitAfter) splitAfter.textContent = text;

    const isInline = state.aiDiffMode === 'inline';
    if (inlineBox) inlineBox.hidden = !isInline;
    if (splitBox) splitBox.hidden = isInline;
    document.getElementById('diffModeInlineBtn')?.classList.toggle('is-active', isInline);
    document.getElementById('diffModeSplitBtn')?.classList.toggle('is-active', !isInline);
  }

  /* ==========================================================================
     MODE 4: COVER CONSTRUCTOR, SPINE, 300 DPI PROOF & CALCULATOR
     ========================================================================== */
  function calculatePrintTotal(project, qty, withGiftBox, withExpress) {
    const subtotal = project.basePrice * qty;
    const discountRate = qty >= 5 ? 0.85 : qty >= 2 ? 0.9 : 1;
    const giftCost = withGiftBox ? 750 * qty : 0;
    const expressCost = withExpress ? 1200 : 0;
    return Math.round(subtotal * discountRate + giftCost + expressCost);
  }

  function renderCoverStudio() {
    const project = getActiveProject();
    const firstSpread = project.spreads[0];
    const editionInfo = EDITION_META[project.coverEdition] || EDITION_META.olive;
    const materialName = MATERIAL_META[project.coverMaterial || 'linen'] || MATERIAL_META.linen;
    const paperName = PAPER_META[project.coverPaper || 'warm'] || PAPER_META.warm;
    const foilInfo = FOIL_META[project.coverFoil || 'gold'] || FOIL_META.gold;
    const totalPages = project.spreads.length * 4;
    const spineMm = Math.max(12, Math.round(totalPages * 0.65 + 4));

    const bookEl = document.getElementById('hardcoverBook');
    const spineEl = document.getElementById('bookSpinePreview');
    if (bookEl) {
      bookEl.dataset.edition = project.coverEdition || 'olive';
      bookEl.dataset.foil = project.coverFoil || 'gold';
      bookEl.dataset.paper = project.coverPaper || 'warm';
    }
    if (spineEl) {
      spineEl.dataset.edition = project.coverEdition || 'olive';
      spineEl.dataset.foil = project.coverFoil || 'gold';
    }

    const setText = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };

    setText('coverStageCaption', `${editionInfo.name} · ${materialName} · ${foilInfo}`);
    setText('coverSpineWidthBadge', `Корешок ${spineMm} мм`);
    setText('spinePreviewTitle', project.title);
    setText('coverPreviewDedication', project.dedication);
    setText('coverPreviewTitle', project.title);
    setText('coverPreviewSubtitle', project.subtitle);
    setText('coverPreviewAuthor', project.author);
    setText('specIsbn', project.isbn);
    setText('specPages', `${totalPages} страниц`);

    const coverImg = document.getElementById('coverPreviewImg');
    if (coverImg) coverImg.src = project.coverPhoto || firstSpread?.photos[0] || './img/spread1.jpg';

    // 300 DPI Proof sync
    const dpiImgL = document.getElementById('dpiProofImgLeft');
    const dpiImgR = document.getElementById('dpiProofImgRight');
    if (dpiImgL && firstSpread) dpiImgL.src = firstSpread.photos[0] || './img/spread1.jpg';
    if (dpiImgR && firstSpread) dpiImgR.src = firstSpread.photos[2] || firstSpread.photos[1] || './img/spread3.jpg';
    if (firstSpread) setText('dpiProofHeading', firstSpread.heading);
    setText('dpiFormatStamp', `TRIM ${project.formatMm || '210 × 260 MM'} · ${paperName.toUpperCase()}`);

    // Sync inputs
    const tIn = document.getElementById('coverTitleInput');
    const aIn = document.getElementById('coverAuthorInput');
    const sIn = document.getElementById('coverSubtitleInput');
    const fmtSel = document.getElementById('specFormatSelect');
    if (tIn && document.activeElement !== tIn) tIn.value = project.title;
    if (aIn && document.activeElement !== aIn) aIn.value = project.author;
    if (sIn && document.activeElement !== sIn) sIn.value = project.subtitle;
    if (fmtSel) fmtSel.value = project.format;

    // Active states
    document.querySelectorAll('#coverColorSwatches .cloth-swatch').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.edition === project.coverEdition);
    });
    document.querySelectorAll('#materialSelector [data-material]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.material === (project.coverMaterial || 'linen'));
    });
    document.querySelectorAll('#paperShadeSelector [data-paper]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.paper === (project.coverPaper || 'warm'));
    });
    document.querySelectorAll('#foilSelector [data-foil]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.foil === (project.coverFoil || 'gold'));
    });
    document.querySelectorAll('#coverPhotoPicker [data-cover-photo]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.coverPhoto === (project.coverPhoto || './img/spread1.jpg'));
    });

    // Calculator
    const total = calculatePrintTotal(project, state.calcQty, state.calcGiftBox, state.calcExpress);
    setText('calcQtyVal', String(state.calcQty));
    setText('calcSpecLine', `${materialName} · ${project.format} · ${state.calcQty} экз.`);
    setText('calcTotalPrice', formatRub(total));
    const discountHint = document.getElementById('calcDiscountHint');
    if (discountHint) {
      discountHint.textContent =
        state.calcQty >= 5
          ? 'Применена скидка 15% за тираж от 5 экз.'
          : state.calcQty >= 2
          ? 'Применена скидка 10% за тираж от 2 экз.'
          : 'От 2 экз. скидка 10%, от 5 экз. — 15%';
    }

    const giftCheck = document.getElementById('calcGiftBoxCheck');
    const expCheck = document.getElementById('calcExpressCheck');
    if (giftCheck) giftCheck.checked = state.calcGiftBox;
    if (expCheck) expCheck.checked = state.calcExpress;
  }

  /* ==========================================================================
     MODE 5: PROJECTS CABINET & ORDERS ADMIN
     ========================================================================== */
  function renderCabinetAndOrders() {
    // Subview toggles
    document.querySelectorAll('[data-cabinet-view]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.cabinetView === state.cabinetSubView);
    });
    document.querySelectorAll('.cabinet-subview').forEach((panel) => {
      const match = panel.id === `cabinetView-${state.cabinetSubView}`;
      panel.hidden = !match;
      panel.classList.toggle('is-active', match);
    });

    // 4 Granola Stat Tiles
    const kpiStrip = document.getElementById('adminKpiStrip');
    const ordersSum = state.orders.reduce((acc, o) => acc + o.amount, 0);
    const activeTpls = state.templatesConfig.filter((t) => t.active).length;
    const readyCount = state.projects.length;

    if (kpiStrip) {
      kpiStrip.innerHTML = `
        <div class="stat-tile">
          <span class="stat-label">Книжных проектов</span>
          <span class="stat-numeral">${state.projects.length}</span>
          <span class="stat-note">${readyCount} из ${state.projects.length} · 300 DPI OK</span>
        </div>
        <div class="stat-tile">
          <span class="stat-label">Заказов в очереди</span>
          <span class="stat-numeral">${state.orders.length}</span>
          <span class="stat-note">Синхронизация с типографией</span>
        </div>
        <div class="stat-tile">
          <span class="stat-label">Оборот тиражей</span>
          <span class="stat-numeral">${formatRub(ordersSum)}</span>
          <span class="stat-note">Ручной переплёт и футляры</span>
        </div>
        <div class="stat-tile">
          <span class="stat-label">Шаблонов активно</span>
          <span class="stat-numeral">${activeTpls} / ${state.templatesConfig.length}</span>
          <span class="stat-note">${state.questions.filter((q) => q.active).length} вопросов в анкете</span>
        </div>
      `;
    }

    // Books grid
    const grid = document.getElementById('projectsGrid');
    if (grid) {
      grid.innerHTML = state.projects
        .map((proj) => {
          const isActive = proj.id === state.activeProjectId;
          const pages = proj.spreads.length * 4;
          const editionName = (EDITION_META[proj.coverEdition] || EDITION_META.olive).name;
          const coverImg = proj.coverPhoto || proj.spreads[0]?.photos[0] || './img/spread1.jpg';
          return `
            <article class="project-card ${isActive ? 'is-active-project' : ''}">
              <div class="project-card-visual">
                <span class="project-status-badge">${escapeHtml(proj.status)}</span>
                <span class="project-preflight-badge">${escapeHtml(proj.preflightStatus || '300 DPI OK')}</span>
                <div class="project-mini-book" data-edition="${escapeHtml(proj.coverEdition || 'olive')}">
                  <span class="project-mini-title">${escapeHtml(proj.title)}</span>
                  <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(proj.title)}">
                </div>
              </div>
              <div class="project-card-body">
                <h3 class="project-card-title">${escapeHtml(proj.title)}</h3>
                <div class="project-card-meta">${escapeHtml(proj.theme)} · ${pages} стр. · ${escapeHtml(editionName)}</div>
                <div class="project-card-meta">Формат ${escapeHtml(proj.format)} · Обновлено: ${escapeHtml(proj.updatedAt)}</div>
                <div class="project-card-actions">
                  <button type="button" class="${isActive ? 'btn-primary-olive' : 'btn-charcoal'} btn-sm-pill" data-open-project="${escapeHtml(proj.id)}">
                    ${isActive ? 'Открыто сейчас' : 'Открыть в студии'}
                  </button>
                  <button type="button" class="btn-outline btn-sm-pill" data-duplicate-project="${escapeHtml(proj.id)}">Копия</button>
                </div>
              </div>
            </article>
          `;
        })
        .join('');
    }

    // Orders pipeline & table
    const statuses = ['Проверка макета', 'В типографии', 'Ручной переплёт', 'Доставлен'];
    const pipelineEl = document.getElementById('ordersPipelineStrip');
    if (pipelineEl) {
      pipelineEl.innerHTML = statuses
        .map((st) => {
          const cnt = state.orders.filter((o) => o.status === st).length;
          return `<div class="pipeline-pill"><span>${st}</span><strong>${cnt}</strong></div>`;
        })
        .join('');
    }

    document.querySelectorAll('#ordersStatusFilter [data-order-filter]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.orderFilter === state.ordersFilter);
    });

    const filteredOrders =
      state.ordersFilter === 'all'
        ? state.orders
        : state.orders.filter((o) => o.status === state.ordersFilter);

    const tbody = document.getElementById('adminOrdersTbody');
    if (tbody) {
      tbody.innerHTML = filteredOrders.length
        ? filteredOrders
            .map(
              (ord) => `
                <tr>
                  <td class="order-id-cell">${escapeHtml(ord.id)}</td>
                  <td>
                    <strong>${escapeHtml(ord.bookTitle)}</strong>
                    <span class="order-subline">${escapeHtml(ord.customer)} · ${escapeHtml(ord.city)}</span>
                  </td>
                  <td>${escapeHtml(ord.spec)}</td>
                  <td><span class="mono-tag">${escapeHtml(ord.preflight || '300 DPI · OK')}</span></td>
                  <td><strong>${formatRub(ord.amount)}</strong></td>
                  <td>
                    <select class="status-select" data-order-status="${escapeHtml(ord.id)}" aria-label="Статус заказа ${escapeHtml(ord.id)}">
                      ${statuses
                        .map((st) => `<option value="${st}" ${st === ord.status ? 'selected' : ''}>${st}</option>`)
                        .join('')}
                    </select>
                  </td>
                </tr>
              `
            )
            .join('')
        : `<tr><td colspan="6" class="helper-caption">В этом статусе пока нет заказов.</td></tr>`;
    }

    // Templates & Questions settings
    const tplList = document.getElementById('adminTemplatesList');
    if (tplList) {
      tplList.innerHTML = state.templatesConfig
        .map(
          (tpl) => `
            <div class="admin-row-item">
              <div>
                <h4 class="admin-row-title">${escapeHtml(tpl.name)}</h4>
                <p class="admin-row-desc">${escapeHtml(tpl.description)} · Использований: ${tpl.uses}</p>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" data-toggle-template="${escapeHtml(tpl.id)}" ${tpl.active ? 'checked' : ''}>
                <span>${tpl.active ? 'Активен' : 'Скрыт'}</span>
              </label>
            </div>
          `
        )
        .join('');
    }

    const qList = document.getElementById('adminQuestionsList');
    if (qList) {
      qList.innerHTML = state.questions
        .map(
          (q) => `
            <div class="admin-row-item">
              <div>
                <h4 class="admin-row-title">${escapeHtml(q.prompt)}</h4>
                <p class="admin-row-desc">Поле: ${escapeHtml(q.targetLabel)}</p>
              </div>
              <label class="toggle-switch">
                <input type="checkbox" data-toggle-question="${escapeHtml(q.id)}" ${q.active ? 'checked' : ''}>
                <span>${q.active ? 'В анкете' : 'Отключён'}</span>
              </label>
            </div>
          `
        )
        .join('');
    }
  }

  /* ==========================================================================
     MODALS: PDF 300 DPI EXPORT, ORDER CHECKOUT, NEW PROJECT
     ========================================================================== */
  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.hidden = false;

    if (modalId === 'pdfModal') {
      const project = getActiveProject();
      const summary = document.getElementById('pdfSummaryLine');
      const progress = document.getElementById('pdfExportProgress');
      const editionName = (EDITION_META[project.coverEdition] || EDITION_META.olive).name;
      if (summary) summary.textContent = `Обложка (${editionName}) и ${project.spreads.length} разворота готовы к передаче в типографию`;
      if (progress) progress.hidden = true;
    }

    if (modalId === 'orderModal') {
      modalOrderQty = state.calcQty || 1;
      const giftCheck = document.getElementById('orderGiftBoxCheck');
      if (giftCheck) giftCheck.checked = state.calcGiftBox;
      updateModalOrderTotals();
    }
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.hidden = true;
  }

  function updateModalOrderTotals() {
    const project = getActiveProject();
    const editionName = (EDITION_META[project.coverEdition] || EDITION_META.olive).name;
    const giftCheck = document.getElementById('orderGiftBoxCheck');
    const total = calculatePrintTotal(project, modalOrderQty, Boolean(giftCheck?.checked), state.calcExpress);

    const summaryEl = document.getElementById('orderBookSummary');
    const qtyEl = document.getElementById('orderQtyValue');
    const totalEl = document.getElementById('orderTotalAmount');
    if (summaryEl) summaryEl.textContent = `«${project.title}» · ${project.format} · ${editionName}`;
    if (qtyEl) qtyEl.textContent = String(modalOrderQty);
    if (totalEl) totalEl.textContent = formatRub(total);
    return total;
  }

  function runPdfExport() {
    const project = getActiveProject();
    const progressWrap = document.getElementById('pdfExportProgress');
    const statusEl = document.getElementById('pdfProgressStatus');
    const pctEl = document.getElementById('pdfProgressPct');
    const fillEl = document.getElementById('pdfProgressBarFill');
    const startBtn = document.getElementById('startPdfExportBtn');

    if (progressWrap) progressWrap.hidden = false;
    if (startBtn) startBtn.disabled = true;

    const steps = [
      { pct: 32, text: 'Проверка вылетов под обрез (3 мм) и кривых шрифтов...' },
      { pct: 68, text: 'Конвертация фотографий в CMYK FOGRA39 (300 DPI)...' },
      { pct: 100, text: 'Печатный пакет PDF 300 DPI сформирован и готов к печати' }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        if (statusEl) statusEl.textContent = step.text;
        if (pctEl) pctEl.textContent = `${step.pct}%`;
        if (fillEl) fillEl.style.width = `${step.pct}%`;

        if (idx === steps.length - 1) {
          if (startBtn) startBtn.disabled = false;
          downloadPrintSpecification(project);
          showToast(`Спецификация PDF 300 DPI для «${project.title}» готова`);
        }
      }, (idx + 1) * 340);
    });
  }

  function downloadPrintSpecification(project) {
    const editionName = (EDITION_META[project.coverEdition] || EDITION_META.olive).name;
    const foilName = FOIL_META[project.coverFoil || 'gold'] || FOIL_META.gold;
    const lines = [
      `ПЕРЕПЛЁТ — ДОПЕЧАТНАЯ СПЕЦИФИКАЦИЯ (300 DPI / CMYK FOGRA39)`,
      `===========================================================`,
      `Название: ${project.title}`,
      `Авторы: ${project.author}`,
      `Посвящение: ${project.dedication}`,
      `Формат: ${project.format} (${project.formatMm || '210 × 260 MM'}) · Вылеты: 3 мм`,
      `Переплёт: ${editionName} · ${foilName}`,
      `Разворотов: ${project.spreads.length} (${project.spreads.length * 4} стр.)`,
      `Артикул: ${project.isbn}`,
      ``,
      `ГЛАВЫ ИЗДАНИЯ:`,
      ...project.spreads.map(
        (sp, i) => `\nРазворот ${i + 1} (стр. ${i * 2 + 2}–${i * 2 + 3}) — ${sp.heading}\n${sp.body}\nЦитата: ${sp.quote}`
      )
    ];

    try {
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.isbn}-300dpi-spec.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      // Ignore if download is blocked
    }
  }

  /* ==========================================================================
     EVENT BINDINGS
     ========================================================================== */
  function bindEvents() {
    // Scroll state for floating nav capsule
    window.addEventListener(
      'scroll',
      () => {
        document.getElementById('floatingNav')?.classList.toggle('is-scrolled', window.scrollY > 24);
      },
      { passive: true }
    );

    // Top nav + studio mode pills
    document.querySelectorAll('.nav-tab, .mode-pill').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab, btn.classList.contains('nav-tab')));
    });

    // Quick jump buttons in hero & footer
    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab, true));
    });

    document.getElementById('brandHomeLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('headerProjectTrigger')?.addEventListener('click', () => {
      state.cabinetSubView = 'books';
      switchTab('projects', true);
    });
    document.getElementById('quickPrintBtn')?.addEventListener('click', () => switchTab('cover', true));
    document.getElementById('heroStartStudioBtn')?.addEventListener('click', () => switchTab('spreads', true));
    document.getElementById('heroOpenQuizBtn')?.addEventListener('click', () => switchTab('questionnaire', true));
    document.getElementById('heroAnnouncementBtn')?.addEventListener('click', () => switchTab('cover', true));
    document.getElementById('heroFloatingStatusBtn')?.addEventListener('click', () => switchTab('spreads', true));
    document.getElementById('closingStartBtn')?.addEventListener('click', () => switchTab('spreads', true));
    document.getElementById('closingNewBookBtn')?.addEventListener('click', () => openModal('newProjectModal'));
    document.getElementById('footerOpenPdfBtn')?.addEventListener('click', () => openModal('pdfModal'));
    document.getElementById('footerOpenOrdersBtn')?.addEventListener('click', () => {
      state.cabinetSubView = 'orders';
      switchTab('projects', true);
    });
    document.getElementById('footerResetDemoBtn')?.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = cloneSafe(DEFAULT_STATE);
      switchTab('spreads', true);
      showToast('Демо-данные студии восстановлены');
    });

    // MODE 1: Spread Studio controls
    document.getElementById('viewSingleSpreadBtn')?.addEventListener('click', () => {
      state.spreadViewMode = 'single';
      renderSpreadStudio();
    });
    document.getElementById('viewAllSpreadsBtn')?.addEventListener('click', () => {
      state.spreadViewMode = 'grid';
      renderSpreadStudio();
    });
    document.getElementById('stageExportPdfBtn')?.addEventListener('click', () => openModal('pdfModal'));
    document.getElementById('fanStackLeft')?.addEventListener('click', () => flipSpread(-1, false));
    document.getElementById('fanStackRight')?.addEventListener('click', () => flipSpread(1, false));
    document.getElementById('dockPrevBtn')?.addEventListener('click', () => flipSpread(-1, false));
    document.getElementById('dockNextBtn')?.addEventListener('click', () => flipSpread(1, false));

    document.getElementById('dockLayoutBtn')?.addEventListener('click', () => {
      const spread = getActiveSpread();
      const activeIds = state.templatesConfig.filter((t) => t.active).map((t) => t.id);
      const list = activeIds.length ? activeIds : ['collage'];
      spread.template = list[(list.indexOf(spread.template) + 1) % list.length];
      renderSpreadStudio();
      scheduleAutosave('Шаблон обновлён');
      showToast('Сетка разворота переключена');
    });

    document.getElementById('dockSwapPhotoBtn')?.addEventListener('click', () => {
      const spread = getActiveSpread();
      const current = spread.photos[state.activePhotoSlot];
      const idx = state.photos.findIndex((p) => p.src === current);
      const next = state.photos[(idx + 1) % state.photos.length];
      spread.photos[state.activePhotoSlot] = next.src;
      renderSpreadStudio();
      scheduleAutosave('Фото заменено');
      showToast(`Фото в слоте обновлено: ${next.label}`);
    });

    document.getElementById('dockAiBtn')?.addEventListener('click', () => {
      state.aiSelectedSpreadIdx = state.activeSpreadIndex;
      switchTab('ai', false);
    });

    document.getElementById('dockAddSpreadBtn')?.addEventListener('click', () => {
      const project = getActiveProject();
      const num = project.spreads.length + 1;
      project.spreads.push({
        id: `sp-custom-${Date.now()}`,
        chapterLeft: `Глава ${num}`,
        chapterRight: 'Новая заметка',
        template: 'collage',
        heading: `Разворот ${num}: продолжение истории`,
        body: 'Запишите здесь личное воспоминание или откройте главу в AI-редакторе для выравнивания стиля и ритма.',
        quote: '«Каждая глава делает книгу по-настоящему вашей.»',
        photos: ['./img/spread2.jpg', './img/spread3.jpg', './img/spread1.jpg'],
        palette: ['#8FA6BA', '#E6B39A', '#5B6F00', '#B2C248', '#292929']
      });
      state.activeSpreadIndex = project.spreads.length - 1;
      state.spreadViewMode = 'single';
      renderSpreadStudio();
      scheduleAutosave('Добавлен разворот');
      showToast('Добавлен новый двухстраничный разворот');
    });

    document.getElementById('spreadPagerDots')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-goto-spread]');
      if (!btn) return;
      flipSpread(Number(btn.dataset.gotoSpread), true);
    });

    document.getElementById('spreadsGridOverview')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-select-spread-grid]');
      if (!card) return;
      flipSpread(Number(card.dataset.selectSpreadGrid), true);
    });

    // Direct contenteditable & photo swap inside active spread
    const spreadRoot = document.getElementById('spreadContentRoot');
    spreadRoot?.addEventListener('input', (e) => {
      const fieldEl = e.target.closest('[data-field]');
      if (!fieldEl) return;
      const field = fieldEl.dataset.field;
      const spread = getActiveSpread();
      const val = fieldEl.textContent.trim();
      spread[field] = val;

      if (field === 'heading') {
        const el = document.getElementById('inspectorHeadingInput');
        if (el) el.value = val;
      } else if (field === 'body') {
        const el = document.getElementById('inspectorBodyInput');
        if (el) el.value = val;
        const wc = document.getElementById('wordCountLabel');
        if (wc) wc.textContent = formatWordCount(val);
      } else if (field === 'quote') {
        const el = document.getElementById('inspectorQuoteInput');
        if (el) el.value = val;
      }
      updateHeaderAndHeroPreview();
      scheduleAutosave('Текст сохранён');
    });

    spreadRoot?.addEventListener('click', (e) => {
      const swapBtn = e.target.closest('[data-swap-slot]');
      if (!swapBtn) return;
      const slotIdx = Number(swapBtn.dataset.swapSlot);
      state.activePhotoSlot = slotIdx;
      const spread = getActiveSpread();
      const cur = spread.photos[slotIdx];
      const idx = state.photos.findIndex((p) => p.src === cur);
      spread.photos[slotIdx] = state.photos[(idx + 1) % state.photos.length].src;
      renderSpreadStudio();
      scheduleAutosave('Фото обновлено');
    });

    // Inspector template, inputs, quick AI, photos
    document.getElementById('templatePicker')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-template]');
      if (!card) return;
      getActiveSpread().template = card.dataset.template;
      renderSpreadStudio();
      scheduleAutosave('Макет сохранён');
    });

    document.getElementById('inspectorHeadingInput')?.addEventListener('input', (e) => {
      const spread = getActiveSpread();
      spread.heading = e.target.value;
      const target = document.querySelector('#spreadContentRoot [data-field="heading"]');
      if (target) target.textContent = spread.heading;
      if (state.activeSpreadIndex === 0) {
        const q = state.questions.find((item) => item.targetField === 'heading');
        if (q) q.answer = spread.heading;
      }
      updateHeaderAndHeroPreview();
      scheduleAutosave('Заголовок сохранён');
    });

    document.getElementById('inspectorBodyInput')?.addEventListener('input', (e) => {
      const spread = getActiveSpread();
      spread.body = e.target.value;
      const target = document.querySelector('#spreadContentRoot [data-field="body"]');
      if (target) target.textContent = spread.body;
      const wc = document.getElementById('wordCountLabel');
      if (wc) wc.textContent = formatWordCount(spread.body);
      if (state.activeSpreadIndex === 0) {
        const q = state.questions.find((item) => item.targetField === 'body');
        if (q) q.answer = spread.body;
      }
      updateHeaderAndHeroPreview();
      scheduleAutosave('Текст сохранён');
    });

    document.getElementById('inspectorQuoteInput')?.addEventListener('input', (e) => {
      const spread = getActiveSpread();
      spread.quote = e.target.value;
      const target = document.querySelector('#spreadContentRoot [data-field="quote"]');
      if (target) target.textContent = spread.quote;
      if (state.activeSpreadIndex === 0) {
        const q = state.questions.find((item) => item.targetField === 'quote');
        if (q) q.answer = spread.quote;
      }
      updateHeaderAndHeroPreview();
      scheduleAutosave('Цитата сохранена');
    });

    document.querySelectorAll('[data-quick-ai]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spread = getActiveSpread();
        const op = btn.dataset.quickAi;
        const { text } = transformChapterText(spread.body, spread.id, op, state.aiTone);
        spread.body = text;
        if (state.activeSpreadIndex === 0) {
          const q = state.questions.find((item) => item.targetField === 'body');
          if (q) q.answer = text;
        }
        renderSpreadStudio();
        scheduleAutosave('AI-правка применена');
        showToast('Текст разворота обновлён AI-редактором');
      });
    });

    document.getElementById('slotSelectorRow')?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-active-slot]');
      if (!pill) return;
      state.activePhotoSlot = Number(pill.dataset.activeSlot);
      renderSpreadStudio();
    });

    document.getElementById('photoLibraryGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-photo]');
      if (!btn) return;
      getActiveSpread().photos[state.activePhotoSlot] = btn.dataset.pickPhoto;
      renderSpreadStudio();
      scheduleAutosave('Фото сохранено');
    });

    document.getElementById('photoUploadInput')?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        if (!dataUrl) return;
        state.photos.push({ id: `up-${Date.now()}`, src: dataUrl, label: file.name });
        getActiveSpread().photos[state.activePhotoSlot] = dataUrl;
        renderSpreadStudio();
        scheduleAutosave('Фото загружено');
        showToast('Собственная фотография добавлена в разворот');
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    // MODE 2: Questionnaire events
    document.getElementById('quizStepPills')?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-quiz-step]');
      if (!pill) return;
      state.quizStepIndex = Number(pill.dataset.quizStep);
      state.quizShowAll = false;
      renderQuestionnaire();
    });

    document.getElementById('quizToggleAllBtn')?.addEventListener('click', () => {
      state.quizShowAll = !state.quizShowAll;
      renderQuestionnaire();
    });

    document.getElementById('quizPrevStepBtn')?.addEventListener('click', () => {
      state.quizStepIndex = Math.max(0, state.quizStepIndex - 1);
      renderQuestionnaire();
    });

    document.getElementById('quizNextStepBtn')?.addEventListener('click', () => {
      const activeCount = state.questions.filter((q) => q.active).length;
      state.quizStepIndex = Math.min(activeCount - 1, state.quizStepIndex + 1);
      renderQuestionnaire();
    });

    document.getElementById('questionsList')?.addEventListener('input', (e) => {
      const area = e.target.closest('.questionnaire-input');
      if (!area) return;
      const q = state.questions.find((item) => item.id === area.dataset.qid);
      if (!q) return;
      q.answer = area.value;
      syncAnswerToBook(q);
      updateQuestionnaireProgressAndPreview();
      scheduleAutosave('Ответы сохранены в localStorage');
    });

    document.getElementById('compileAnswersToBookBtn')?.addEventListener('click', () => {
      state.questions.filter((q) => q.active).forEach(syncAnswerToBook);
      state.activeSpreadIndex = 0;
      state.spreadViewMode = 'single';
      switchTab('spreads', false);
      showToast('Ответы анкеты перенесены в развороты и обложку');
    });

    // MODE 3: AI Text Editor events
    document.getElementById('aiChapterList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ai-chapter]');
      if (!btn) return;
      state.aiSelectedSpreadIdx = Number(btn.dataset.aiChapter);
      renderAiEditor();
    });

    document.getElementById('aiOpsGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ai-op]');
      if (!btn) return;
      state.aiOperation = btn.dataset.aiOp;
      document.querySelectorAll('#aiOpsGrid [data-ai-op]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.aiOp === state.aiOperation);
      });
      runAiPreviewDiff();
    });

    document.getElementById('aiToneGroup')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-ai-tone]');
      if (!btn) return;
      state.aiTone = btn.dataset.aiTone;
      document.querySelectorAll('#aiToneGroup [data-ai-tone]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.aiTone === state.aiTone);
      });
      runAiPreviewDiff();
    });

    document.getElementById('aiSourceTextarea')?.addEventListener('input', () => {
      runAiPreviewDiff();
    });

    document.getElementById('aiRunTransformBtn')?.addEventListener('click', () => {
      runAiPreviewDiff();
      showToast('Редакция и сравнение правок обновлены');
    });

    document.getElementById('diffModeInlineBtn')?.addEventListener('click', () => {
      state.aiDiffMode = 'inline';
      runAiPreviewDiff();
    });

    document.getElementById('diffModeSplitBtn')?.addEventListener('click', () => {
      state.aiDiffMode = 'split';
      runAiPreviewDiff();
    });

    document.getElementById('aiApplyToSpreadBtn')?.addEventListener('click', () => {
      const project = getActiveProject();
      const spread = project.spreads[state.aiSelectedSpreadIdx];
      if (!spread || !aiProposedText) return;
      spread.body = aiProposedText;
      if (state.aiSelectedSpreadIdx === 0) {
        const q = state.questions.find((item) => item.targetField === 'body');
        if (q) q.answer = aiProposedText;
      }
      const srcArea = document.getElementById('aiSourceTextarea');
      if (srcArea) srcArea.value = aiProposedText;
      updateHeaderAndHeroPreview();
      runAiPreviewDiff();
      scheduleAutosave('AI-редакция применена');
      showToast(`Текст применён в «${spread.chapterLeft}»`);
    });

    document.getElementById('aiRevertSourceBtn')?.addEventListener('click', () => {
      const project = getActiveProject();
      const spread = project.spreads[state.aiSelectedSpreadIdx];
      if (!spread || !aiOriginalSnapshot) return;
      spread.body = aiOriginalSnapshot;
      const srcArea = document.getElementById('aiSourceTextarea');
      if (srcArea) srcArea.value = aiOriginalSnapshot;
      runAiPreviewDiff();
      updateHeaderAndHeroPreview();
      scheduleAutosave('Откат к исходнику');
      showToast('Восстановлена исходная версия главы');
    });

    document.getElementById('aiOpenSpreadAfterBtn')?.addEventListener('click', () => {
      state.activeSpreadIndex = state.aiSelectedSpreadIdx;
      state.spreadViewMode = 'single';
      switchTab('spreads', false);
    });

    // MODE 4: Cover, 300 DPI Proof & Calculator events
    document.getElementById('toggleCropMarksCheck')?.addEventListener('change', (e) => {
      document.getElementById('dpiProofStage')?.classList.toggle('is-showing-marks', e.target.checked);
    });

    document.getElementById('coverTitleInput')?.addEventListener('input', (e) => {
      getActiveProject().title = e.target.value || 'Без названия';
      renderCoverStudio();
      updateHeaderAndHeroPreview();
      scheduleAutosave('Обложка сохранена');
    });

    document.getElementById('coverAuthorInput')?.addEventListener('input', (e) => {
      getActiveProject().author = e.target.value;
      renderCoverStudio();
      scheduleAutosave('Обложка сохранена');
    });

    document.getElementById('coverSubtitleInput')?.addEventListener('input', (e) => {
      getActiveProject().subtitle = e.target.value;
      renderCoverStudio();
      scheduleAutosave('Обложка сохранена');
    });

    document.getElementById('coverColorSwatches')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-edition]');
      if (!btn) return;
      getActiveProject().coverEdition = btn.dataset.edition;
      renderCoverStudio();
      scheduleAutosave('Цвет переплёта обновлён');
    });

    document.getElementById('materialSelector')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-material]');
      if (!btn) return;
      getActiveProject().coverMaterial = btn.dataset.material;
      renderCoverStudio();
      scheduleAutosave('Материал обновлён');
    });

    document.getElementById('paperShadeSelector')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-paper]');
      if (!btn) return;
      getActiveProject().coverPaper = btn.dataset.paper;
      renderCoverStudio();
      scheduleAutosave('Бумага обновлена');
    });

    document.getElementById('foilSelector')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-foil]');
      if (!btn) return;
      getActiveProject().coverFoil = btn.dataset.foil;
      renderCoverStudio();
      scheduleAutosave('Тиснение обновлено');
    });

    document.getElementById('coverPhotoPicker')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cover-photo]');
      if (!btn) return;
      getActiveProject().coverPhoto = btn.dataset.coverPhoto;
      renderCoverStudio();
      scheduleAutosave('Фото обложки обновлено');
    });

    document.getElementById('specFormatSelect')?.addEventListener('change', (e) => {
      const sel = e.target;
      const opt = sel.options[sel.selectedIndex];
      const project = getActiveProject();
      project.format = sel.value;
      project.basePrice = Number(opt.dataset.price || 4900);
      project.formatMm = opt.dataset.mm || '210 × 260 MM';
      renderCoverStudio();
      scheduleAutosave('Формат обновлён');
    });

    document.getElementById('calcQtyMinusBtn')?.addEventListener('click', () => {
      state.calcQty = Math.max(1, state.calcQty - 1);
      renderCoverStudio();
    });

    document.getElementById('calcQtyPlusBtn')?.addEventListener('click', () => {
      state.calcQty = Math.min(50, state.calcQty + 1);
      renderCoverStudio();
    });

    document.getElementById('calcGiftBoxCheck')?.addEventListener('change', (e) => {
      state.calcGiftBox = e.target.checked;
      renderCoverStudio();
    });

    document.getElementById('calcExpressCheck')?.addEventListener('change', (e) => {
      state.calcExpress = e.target.checked;
      renderCoverStudio();
    });

    document.getElementById('openOrderModalBtn')?.addEventListener('click', () => openModal('orderModal'));
    document.getElementById('openPdfModalBtn')?.addEventListener('click', () => openModal('pdfModal'));

    // MODE 5: Projects Cabinet & Orders Admin events
    document.querySelectorAll('[data-cabinet-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cabinetSubView = btn.dataset.cabinetView;
        renderCabinetAndOrders();
      });
    });

    document.getElementById('createProjectBtn')?.addEventListener('click', () => openModal('newProjectModal'));

    document.getElementById('projectsGrid')?.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-project]');
      if (openBtn) {
        state.activeProjectId = openBtn.dataset.openProject;
        state.activeSpreadIndex = 0;
        state.aiSelectedSpreadIdx = 0;
        switchTab('spreads', false);
        showToast(`Открыт проект «${getActiveProject().title}»`);
        return;
      }
      const dupBtn = e.target.closest('[data-duplicate-project]');
      if (dupBtn) {
        const src = state.projects.find((p) => p.id === dupBtn.dataset.duplicateProject);
        if (!src) return;
        const copy = cloneSafe(src);
        copy.id = `proj-${Date.now()}`;
        copy.title = `${src.title} (копия)`;
        copy.status = 'В работе';
        copy.updatedAt = 'Только что';
        state.projects.unshift(copy);
        renderCabinetAndOrders();
        scheduleAutosave('Создана копия');
        showToast(`Создана копия «${copy.title}»`);
      }
    });

    document.getElementById('ordersStatusFilter')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-order-filter]');
      if (!btn) return;
      state.ordersFilter = btn.dataset.orderFilter;
      renderCabinetAndOrders();
    });

    document.getElementById('adminOrdersTbody')?.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-order-status]');
      if (!sel) return;
      const ord = state.orders.find((o) => o.id === sel.dataset.orderStatus);
      if (!ord) return;
      ord.status = sel.value;
      renderCabinetAndOrders();
      scheduleAutosave('Статус заказа обновлён');
      showToast(`Заказ ${ord.id}: ${ord.status}`);
    });

    document.getElementById('adminTemplatesList')?.addEventListener('change', (e) => {
      const input = e.target.closest('[data-toggle-template]');
      if (!input) return;
      const tpl = state.templatesConfig.find((t) => t.id === input.dataset.toggleTemplate);
      if (!tpl) return;
      const activeCount = state.templatesConfig.filter((t) => t.active).length;
      if (!input.checked && activeCount <= 1) {
        input.checked = true;
        showToast('Должен остаться минимум один активный шаблон');
        return;
      }
      tpl.active = input.checked;
      renderCabinetAndOrders();
      scheduleAutosave('Шаблоны обновлены');
    });

    document.getElementById('adminQuestionsList')?.addEventListener('change', (e) => {
      const input = e.target.closest('[data-toggle-question]');
      if (!input) return;
      const q = state.questions.find((item) => item.id === input.dataset.toggleQuestion);
      if (!q) return;
      q.active = input.checked;
      renderCabinetAndOrders();
      scheduleAutosave('Анкета обновлена');
    });

    document.getElementById('adminAddQuestionForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('adminNewQuestionInput');
      const prompt = (input?.value || '').trim();
      if (!prompt) return;
      state.questions.push({
        id: `q-custom-${Date.now()}`,
        prompt,
        helper: 'Дополнительный вопрос издательства — сохраняется в истории книги.',
        targetLabel: 'Доп. заметка',
        targetField: 'custom',
        active: true,
        answer: ''
      });
      if (input) input.value = '';
      renderCabinetAndOrders();
      scheduleAutosave('Вопрос добавлен');
      showToast('Новый вопрос добавлен в анкету автора');
    });

    // MODALS
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => {
          m.hidden = true;
        });
      }
    });

    document.getElementById('startPdfExportBtn')?.addEventListener('click', runPdfExport);

    document.getElementById('qtyMinusBtn')?.addEventListener('click', () => {
      modalOrderQty = Math.max(1, modalOrderQty - 1);
      updateModalOrderTotals();
    });

    document.getElementById('qtyPlusBtn')?.addEventListener('click', () => {
      modalOrderQty = Math.min(50, modalOrderQty + 1);
      updateModalOrderTotals();
    });

    document.getElementById('orderGiftBoxCheck')?.addEventListener('change', updateModalOrderTotals);

    document.getElementById('orderCheckoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const project = getActiveProject();
      const customer = (document.getElementById('orderCustomerName')?.value || '').trim() || 'Покупатель';
      const city = (document.getElementById('orderCity')?.value || '').trim() || 'Москва';
      const total = updateModalOrderTotals();
      const editionName = (EDITION_META[project.coverEdition] || EDITION_META.olive).name;
      const newId = `ORD-${Math.floor(4830 + Math.random() * 160)}`;

      state.orders.unshift({
        id: newId,
        bookTitle: project.title,
        customer,
        city,
        spec: `${project.format} · ${editionName} · ${modalOrderQty} экз.`,
        preflight: '300 DPI · OK',
        amount: total,
        status: 'Проверка макета'
      });
      project.status = 'В типографии';
      project.updatedAt = 'Только что';

      closeModal('orderModal');
      state.cabinetSubView = 'orders';
      state.ordersFilter = 'all';
      switchTab('projects', false);
      scheduleAutosave('Заказ создан');
      showToast(`Заказ ${newId} принят в производственную очередь`);
    });

    document.getElementById('newProjectForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const titleInput = document.getElementById('newProjectTitleInput');
      const authorInput = document.getElementById('newProjectAuthorInput');
      const themeSelect = document.getElementById('newProjectThemeSelect');

      const title = (titleInput?.value || '').trim() || 'Новая персональная книга';
      const author = (authorInput?.value || '').trim() || 'Семейный архив';
      const theme = themeSelect?.value || 'Семейный архив';

      const newProj = {
        id: `proj-${Date.now()}`,
        title,
        subtitle: `${theme} · персональное издание`,
        author,
        dedication: `${theme} · 2026`,
        theme,
        status: 'В работе',
        preflightStatus: '300 DPI OK',
        updatedAt: 'Только что',
        coverEdition: 'olive',
        coverMaterial: 'linen',
        coverPaper: 'warm',
        coverFoil: 'gold',
        coverPhoto: './img/spread1.jpg',
        format: '21 × 26 см',
        formatMm: '210 × 260 MM',
        basePrice: 4900,
        isbn: `PR-2026-${Math.floor(100 + Math.random() * 899)}-N`,
        spreads: [
          {
            id: `sp-new-${Date.now()}`,
            chapterLeft: 'Глава «Начало»',
            chapterRight: 'Первые воспоминания',
            template: 'collage',
            heading: title,
            body: 'Напишите первую историю здесь или заполните анкету — тексты автоматически распределятся по разворотам и обложке книги.',
            quote: '«Самые важные истории заслуживают твёрдого переплёта.»',
            photos: ['./img/spread1.jpg', './img/spread2.jpg', './img/spread3.jpg'],
            palette: ['#8FA6BA', '#E6B39A', '#5B6F00', '#B2C248', '#292929']
          }
        ]
      };

      state.projects.unshift(newProj);
      state.activeProjectId = newProj.id;
      state.activeSpreadIndex = 0;
      state.aiSelectedSpreadIdx = 0;
      if (titleInput) titleInput.value = '';
      if (authorInput) authorInput.value = '';

      closeModal('newProjectModal');
      switchTab('spreads', true);
      scheduleAutosave('Создан проект');
      showToast(`Создана книга «${title}»`);
    });
  }

  /* ==========================================================================
     BOOTSTRAP
     ========================================================================== */
  function init() {
    bindEvents();
    const validTabs = ['spreads', 'questionnaire', 'ai', 'cover', 'projects'];
    const initialTab = validTabs.includes(state.activeTab) ? state.activeTab : 'spreads';
    switchTab(initialTab, false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
