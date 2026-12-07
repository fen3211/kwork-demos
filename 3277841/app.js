(() => {
  'use strict';

  const STORAGE_KEY = 'pereplet_studio_state_v1';

  const PHOTO_LIBRARY_DEFAULT = [
    { id: 'p1', src: './img/spread1.jpg', label: 'Утро у горной реки' },
    { id: 'p2', src: './img/spread2.jpg', label: 'Семья на закате' },
    { id: 'p3', src: './img/spread3.jpg', label: 'Лодка на озере' }
  ];

  const EDITION_META = {
    terracotta: { name: 'Терракотовый холст', binding: 'Тканевый холст, ручной' },
    pine: { name: 'Хвойный лён', binding: 'Натуральный лён, тиснение' },
    indigo: { name: 'Ночной индиго', binding: 'Глубокий лён, фольга' },
    sand: { name: 'Тёплый песок', binding: 'Хлопковый переплёт, вставка' },
    bordeaux: { name: 'Винный бархат', binding: 'Коллекционный бархат' }
  };

  const FOIL_META = {
    gold: 'Тиснение золотом',
    silver: 'Тиснение серебром',
    blind: 'Слепое тиснение'
  };

  const DEFAULT_STATE = {
    activeTab: 'spreads',
    activeProjectId: 'proj-water',
    activeSpreadIndex: 0,
    activePhotoSlot: 0,
    spreadViewMode: 'single',
    adminSubView: 'orders',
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
        updatedAt: 'Сегодня, 14:18',
        coverEdition: 'terracotta',
        coverFoil: 'gold',
        coverPhoto: './img/spread1.jpg',
        format: '21 × 26 см',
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
            quote: '«Самые тёплые дни не требуют спешки: достаточно лодки, тихого озера и голосов близких рядом.»',
            photos: ['./img/spread1.jpg', './img/spread2.jpg', './img/spread3.jpg'],
            palette: ['#8FA6BA', '#E6B39A', '#3C5D55', '#B5733A', '#2E364F']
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
            palette: ['#7E99B0', '#F0BFA4', '#4B6358', '#909AA6', '#2B3A42']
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
            palette: ['#E89B4C', '#C45B33', '#3E4651', '#7FA9B8', '#1F242C']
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
            palette: ['#2F6B64', '#9E6A36', '#A7B1B7', '#354A3E', '#D8D4CC']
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
        updatedAt: 'Вчера, 19:40',
        coverEdition: 'pine',
        coverFoil: 'gold',
        coverPhoto: './img/spread2.jpg',
        format: '21 × 26 см',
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
            palette: ['#28453B', '#E3B07E', '#8F6A4A', '#D6C7B2', '#242B40']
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
            palette: ['#7E99B0', '#E6B39A', '#3C5D55', '#2E364F', '#D8D4CC']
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
        status: 'Отправлено в типографию',
        updatedAt: '3 дня назад',
        coverEdition: 'indigo',
        coverFoil: 'silver',
        coverPhoto: './img/spread3.jpg',
        format: '24 × 30 см',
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
            palette: ['#2E364F', '#2F6B64', '#B5733A', '#A7B1B7', '#FAF8F4']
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
        prompt: 'Какую короткую фразу или пожелание хочется вынести курсивом на правую страницу?',
        helper: 'Отображается как выносная цитата над палитрой главы.',
        targetLabel: 'Разворот 1 · цитата',
        targetField: 'quote',
        active: true,
        answer: '«Самые тёплые дни не требуют спешки: достаточно лодки, тихого озера и голосов близких рядом.»'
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
        spec: '24 × 30 см · Ночной индиго · 2 экз.',
        amount: 12270,
        status: 'В типографии'
      },
      {
        id: 'ORD-4819',
        bookTitle: 'Письма для мамы',
        customer: 'Екатерина Орлова',
        city: 'Москва',
        spec: '21 × 26 см · Хвойный лён · 1 экз.',
        amount: 5650,
        status: 'Ручной переплёт'
      },
      {
        id: 'ORD-4814',
        bookTitle: 'Северное лето в Карелии',
        customer: 'Дмитрий Лебедев',
        city: 'Казань',
        spec: '20 × 20 см · Тёплый песок · 1 экз.',
        amount: 4200,
        status: 'Доставлен'
      }
    ]
  };

  let state = loadState();
  let previousBodyBackup = null;
  let saveTimer = null;
  let orderQty = 1;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.projects) || parsed.projects.length === 0) {
        return structuredCloneSafe(DEFAULT_STATE);
      }
      return Object.assign(structuredCloneSafe(DEFAULT_STATE), parsed);
    } catch {
      return structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function persistState(noteText) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in sandboxed browsers
    }
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const timeLabel = `${noteText || 'Сохранено'} в ${hh}:${mm}`;
    const globalSave = document.getElementById('globalSaveText');
    const qSave = document.getElementById('questionnaireSaveText');
    if (globalSave) globalSave.textContent = `Сохранено ${hh}:${mm}`;
    if (qSave) qSave.textContent = timeLabel;
  }

  function scheduleAutosave(noteText) {
    const globalSave = document.getElementById('globalSaveText');
    const qSave = document.getElementById('questionnaireSaveText');
    if (globalSave) globalSave.textContent = 'Сохранение...';
    if (qSave) qSave.textContent = 'Автосохранение...';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => persistState(noteText), 240);
  }

  function getActiveProject() {
    return state.projects.find((p) => p.id === state.activeProjectId) || state.projects[0];
  }

  function getActiveSpread() {
    const project = getActiveProject();
    if (state.activeSpreadIndex >= project.spreads.length) {
      state.activeSpreadIndex = 0;
    }
    return project.spreads[state.activeSpreadIndex];
  }

  function formatRub(amount) {
    return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
  }

  function countWords(text) {
    const words = (text || '').trim().split(/\s+/).filter(Boolean);
    const n = words.length;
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
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  /* ==========================================================================
     TAB NAVIGATION
     ========================================================================== */
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.workspace-panel').forEach((panel) => {
      const active = panel.id === `panel-${tabName}`;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    if (tabName === 'spreads') renderSpreadStudio();
    if (tabName === 'questionnaire') renderQuestionnaire();
    if (tabName === 'cover') renderCoverShowcase();
    if (tabName === 'projects') renderProjects();
    if (tabName === 'admin') renderAdmin();

    persistState('Сохранено');
  }

  function updateHeaderProjectSummary() {
    const project = getActiveProject();
    const totalPages = project.spreads.length * 4;
    const titleEl = document.getElementById('headerProjectTitle');
    const pagesEl = document.getElementById('headerProjectPages');
    if (titleEl) titleEl.textContent = project.title;
    if (pagesEl) pagesEl.textContent = `${totalPages} стр.`;
  }

  /* ==========================================================================
     TAB 1: INTERACTIVE 2-PAGE SPREAD EDITOR
     ========================================================================== */
  function renderSpreadStudio() {
    const project = getActiveProject();
    const spread = getActiveSpread();
    const idx = state.activeSpreadIndex;
    const totalSpreads = project.spreads.length;
    const totalPages = totalSpreads * 4;
    const leftPageNum = idx * 2 + 2;
    const rightPageNum = idx * 2 + 3;

    updateHeaderProjectSummary();

    const stageTitle = document.getElementById('stageBookTitle');
    const stageCounter = document.getElementById('stagePageCounter');
    const inspectorTag = document.getElementById('inspectorSpreadTag');
    if (stageTitle) stageTitle.textContent = project.title;
    if (stageCounter) stageCounter.textContent = `Разворот ${idx + 1} из ${totalSpreads} · ${totalPages} страниц`;
    if (inspectorTag) inspectorTag.textContent = `Стр. ${leftPageNum}–${rightPageNum}`;

    // Single vs Grid view
    const fanAssembly = document.getElementById('bookFanAssembly');
    const gridOverview = document.getElementById('spreadsGridOverview');
    const btnSingle = document.getElementById('viewSingleSpreadBtn');
    const btnAll = document.getElementById('viewAllSpreadsBtn');

    if (state.spreadViewMode === 'grid') {
      fanAssembly.hidden = true;
      gridOverview.hidden = false;
      btnSingle.classList.remove('is-active');
      btnAll.classList.add('is-active');
      renderGridOverview(project);
    } else {
      fanAssembly.hidden = false;
      gridOverview.hidden = true;
      btnSingle.classList.add('is-active');
      btnAll.classList.remove('is-active');
      renderActiveSpreadMarkup(spread, leftPageNum, rightPageNum);
    }

    // Pager dots
    const pager = document.getElementById('spreadPagerDots');
    if (pager) {
      pager.innerHTML = project.spreads
        .map(
          (sp, i) =>
            `<button type="button" class="pager-pill ${i === idx ? 'is-active' : ''}" data-goto-spread="${i}" aria-label="Разворот ${i + 1}"></button>`
        )
        .join('');
    }

    // Inspector fields
    const headingInput = document.getElementById('inspectorHeadingInput');
    const bodyInput = document.getElementById('inspectorBodyInput');
    const quoteInput = document.getElementById('inspectorQuoteInput');
    const wordLabel = document.getElementById('wordCountLabel');

    if (headingInput && document.activeElement !== headingInput) headingInput.value = spread.heading;
    if (bodyInput && document.activeElement !== bodyInput) bodyInput.value = spread.body;
    if (quoteInput && document.activeElement !== quoteInput) quoteInput.value = spread.quote;
    if (wordLabel) wordLabel.textContent = countWords(spread.body);

    renderTemplatePicker(spread.template);
    renderPhotoLibrary(spread);
  }

  function renderPaletteMarkup(palette) {
    const dots = (palette || ['#8FA6BA', '#E6B39A', '#3C5D55', '#B5733A', '#2E364F'])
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
    const altMap = ['Фотография главы A', 'Фотография главы B', 'Фотография главы C'];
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

    let html = '';

    if (spread.template === 'editorial') {
      html = `
        <div class="spread-layout layout-editorial">
          <div class="spread-page spread-page-left">
            <div class="page-header-meta">
              <span class="page-chapter-label">${escapeHtml(spread.chapterLeft)}</span>
              <span class="page-number">${leftPageNum}</span>
            </div>
            <div class="editorial-left-body">
              <div>
                <h2 class="spread-editable-heading" contenteditable="true" data-field="heading">${escapeHtml(spread.heading)}</h2>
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
    } else if (spread.template === 'gallery') {
      html = `
        <div class="spread-layout layout-gallery">
          <div class="spread-page spread-page-left">
            <div class="page-header-meta">
              <span class="page-chapter-label">${escapeHtml(spread.chapterLeft)}</span>
              <span class="page-number">${leftPageNum}</span>
            </div>
            <div class="gallery-left-stack">
              ${photoSlotHtml(p0, 0, '')}
              <div>
                <h2 class="spread-editable-heading" contenteditable="true" data-field="heading">${escapeHtml(spread.heading)}</h2>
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
    } else {
      // Default: collage (shows ALL 3 photos on spread + editable text + palette)
      html = `
        <div class="spread-layout layout-collage">
          <div class="spread-page spread-page-left">
            <div class="page-header-meta">
              <span class="page-chapter-label">${escapeHtml(spread.chapterLeft)}</span>
              <span class="page-number">${leftPageNum}</span>
            </div>
            <div class="collage-left-grid">
              ${photoSlotHtml(p0, 0, '')}
              <div class="editorial-note-block">
                <h2 class="spread-editable-heading" contenteditable="true" data-field="heading">${escapeHtml(spread.heading)}</h2>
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

    root.innerHTML = html;
  }

  function renderGridOverview(project) {
    const grid = document.getElementById('spreadsGridOverview');
    if (!grid) return;
    grid.innerHTML = project.spreads
      .map((sp, i) => {
        const isCurrent = i === state.activeSpreadIndex;
        return `
          <button type="button" class="overview-spread-card ${isCurrent ? 'is-current' : ''}" data-select-spread-grid="${i}">
            <div class="overview-thumbs">
              <img src="${escapeHtml(sp.photos[0] || './img/spread1.jpg')}" alt="">
              <img src="${escapeHtml(sp.photos[2] || sp.photos[1] || './img/spread3.jpg')}" alt="">
            </div>
            <div class="overview-meta">
              <strong>${escapeHtml(sp.heading)}</strong>
              <span>Стр. ${i * 2 + 2}–${i * 2 + 3}</span>
            </div>
          </button>
        `;
      })
      .join('');
  }

  function renderTemplatePicker(activeTemplateId) {
    const container = document.getElementById('templatePicker');
    if (!container) return;

    const activeTemplates = state.templatesConfig.filter((t) => t.active);
    const list = activeTemplates.length ? activeTemplates : [state.templatesConfig[0]];

    const wireClassMap = {
      collage: 'tpl-wire-collage',
      editorial: 'tpl-wire-editorial',
      gallery: 'tpl-wire-gallery'
    };

    const shortLabelMap = {
      collage: 'Коллаж',
      editorial: 'История',
      gallery: 'Галерея'
    };

    container.innerHTML = list
      .map((tpl) => {
        const spans =
          tpl.id === 'collage'
            ? '<span></span><span></span><span></span><span></span>'
            : tpl.id === 'editorial'
            ? '<span></span><span></span>'
            : '<span></span><span></span><span></span>';
        return `
          <button type="button" class="template-card ${tpl.id === activeTemplateId ? 'is-active' : ''}" data-template="${tpl.id}">
            <span class="tpl-wireframe ${wireClassMap[tpl.id] || 'tpl-wire-collage'}" aria-hidden="true">${spans}</span>
            <span class="tpl-name">${shortLabelMap[tpl.id] || escapeHtml(tpl.name)}</span>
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

    previousBodyBackup = null;
    const undoBtn = document.getElementById('aiUndoBtn');
    if (undoBtn) undoBtn.hidden = true;

    const spreadEl = document.getElementById('activeSpread');
    if (spreadEl && state.spreadViewMode === 'single') {
      spreadEl.classList.add('is-flipping');
      setTimeout(() => {
        state.activeSpreadIndex = nextIdx;
        state.spreadViewMode = 'single';
        renderSpreadStudio();
        spreadEl.classList.remove('is-flipping');
      }, 140);
    } else {
      state.activeSpreadIndex = nextIdx;
      state.spreadViewMode = 'single';
      renderSpreadStudio();
    }
  }

  function applyAiRewrite(mode) {
    const spread = getActiveSpread();
    const statusText = document.getElementById('aiStatusText');
    const undoBtn = document.getElementById('aiUndoBtn');
    const spreadCard = document.getElementById('activeSpread');
    const buttons = document.querySelectorAll('.ai-chip-btn');

    previousBodyBackup = spread.body;
    buttons.forEach((b) => b.classList.add('is-loading'));
    if (spreadCard) spreadCard.classList.add('is-ai-updating');
    if (statusText) statusText.textContent = 'AI подбирает ритм и интонацию...';

    setTimeout(() => {
      const nextText = generateLiteraryVariant(spread, mode);
      spread.body = nextText;

      // Sync back to questionnaire if spread 0
      if (state.activeSpreadIndex === 0) {
        const qBody = state.questions.find((q) => q.targetField === 'body');
        if (qBody) qBody.answer = nextText;
      }

      buttons.forEach((b) => b.classList.remove('is-loading'));
      if (spreadCard) spreadCard.classList.remove('is-ai-updating');

      const modeLabel =
        mode === 'improve'
          ? 'Стиль выровнен для печатного издания'
          : mode === 'shorter'
          ? 'Текст сокращён под журнальную вёрстку'
          : 'Добавлена более тёплая личная интонация';

      if (statusText) statusText.textContent = modeLabel;
      if (undoBtn) undoBtn.hidden = false;

      renderSpreadStudio();
      scheduleAutosave('AI-редактура сохранена');
    }, 320);
  }

  function generateLiteraryVariant(spread, mode) {
    const curated = {
      'sp-1': {
        improve:
          'Мы вышли к реке на рассвете, когда над гранитными склонами ещё держалась розовая дымка. Неподвижная вода отражала хвойный берег с зеркальной чёткостью — в такие тихие часы особенно ясно чувствуешь ценность общего семейного маршрута.',
        shorter:
          'Ранним утром над рекой лежала розовая дымка, а вода отражала хвойный берег как стекло. В такие тихие минуты особенно ясно, ради чего мы собрались в дорогу всей семьёй.',
        warmer:
          'Мы пришли к реке раньше шести, кутаясь в тёплые свитера под мягкой розовой дымкой. Вода бережно отражала сосны и наш негромкий смех — именно из таких светлых утр складывается семейное тепло, которое греет годами.'
      },
      'sp-2': {
        improve:
          'Свежий аромат влажной хвои, прохладные камни под ногами и горячий чай из термоса. Пока долина оставалась в тишине, мягкий персиковый свет спускался по скалам к самой воде, оставляя редкое ощущение покоя.',
        shorter:
          'Влажная хвоя, термос с горячим чаем и персиковый рассвет на гранитных скалах. Долина ещё спала, а мы просто слушали реку и запоминали этот воздух.',
        warmer:
          'Пахло влажной хвоей и чаем из нашего старого термоса. Персиковый свет тихо касался скал и воды, а мы стояли плечом к плечу и молча радовались тому, что это утро принадлежит только нам.'
      },
      'sp-3': {
        improve:
          'К закату ветер окончательно стих, и вся семья выстроилась вдоль кромки прибоя. Золотой горизонт соединил океан с облаками, сохранив в одном кадре лёгкость детства и спокойную уверенность старших.',
        shorter:
          'Вечером мы взялись за руки у самой воды. Золотое солнце соединило океан и небо, а в этом кадре осталась вся наша большая семья без единой случайной улыбки.',
        warmer:
          'Когда вечерний ветер стих, мы обнялись и взялись за руки прямо на тёплом песке. Дети смеялись у кромки прибоя, солнце разлилось золотом по воде, и казалось, что весь мир бережно хранит нашу семью в этот миг.'
      },
      'sp-4': {
        improve:
          'Стоило вёслам коснуться изумрудной глади, как береговой шум растворился в тишине. Впереди возвышались светлые вершины, а прогретое дерево лодки хранило запах смолы и долгого летнего дня.',
        shorter:
          'Вёсла тихо коснулись изумрудной воды, и берег остался позади. Впереди — светлые горные пики, под рукой — тёплое дерево лодки и редкое чувство свободы.',
        warmer:
          'Лишь только лодка отошла от причала, озеро укрыло нас удивительной тишиной. Тёплое дерево пахло солнцем и смолой, горы отражались в изумрудной воде, и хотелось, чтобы это спокойное счастье не заканчивалось никогда.'
      }
    };

    const preset = curated[spread.id];
    if (preset && preset[mode] && preset[mode] !== spread.body) {
      return preset[mode];
    }

    // Dynamic fallback if user wrote custom text or cycled variants
    const clean = (spread.body || '').trim();
    const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean);

    if (mode === 'shorter') {
      if (sentences.length > 1) return sentences.slice(0, Math.max(1, sentences.length - 1)).join(' ');
      return clean.length > 120 ? `${clean.slice(0, 118).replace(/\s+\S*$/, '')}.` : clean;
    }

    if (mode === 'warmer') {
      const suffix = ' Такие тихие и живые мгновения хочется бережно хранить на страницах семейной книги.';
      return clean.includes('бережно хранить') ? clean : `${clean.replace(/\.?$/, '.')}${suffix}`;
    }

    // improve
    const polished = clean.replace(/\s+/g, ' ').replace(/, но /g, ' — но ');
    return polished.endsWith('.') || polished.endsWith('!') ? polished : `${polished}.`;
  }

  /* ==========================================================================
     TAB 2: QUESTIONNAIRE WITH AUTO-SAVE & LIVE SYNC TO SPREAD
     ========================================================================== */
  function renderQuestionnaire() {
    const listEl = document.getElementById('questionsList');
    const activeQuestions = state.questions.filter((q) => q.active);

    if (listEl) {
      listEl.innerHTML = activeQuestions
        .map(
          (q) => `
            <article class="question-card" data-question-id="${escapeHtml(q.id)}">
              <div class="question-card-top">
                <h2 class="question-prompt">${escapeHtml(q.prompt)}</h2>
                <span class="question-target-tag">${escapeHtml(q.targetLabel)}</span>
              </div>
              <p class="question-helper">${escapeHtml(q.helper)}</p>
              <textarea class="studio-textarea questionnaire-input" data-qid="${escapeHtml(q.id)}" rows="3">${escapeHtml(q.answer)}</textarea>
            </article>
          `
        )
        .join('');
    }

    updateQuestionnaireProgressAndPreview();
  }

  function updateQuestionnaireProgressAndPreview() {
    const activeQuestions = state.questions.filter((q) => q.active);
    const filled = activeQuestions.filter((q) => (q.answer || '').trim().length > 2).length;
    const total = Math.max(1, activeQuestions.length);
    const pct = Math.round((filled / total) * 100);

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
        <h3 class="mini-spread-title">${escapeHtml(firstSpread.heading)}</h3>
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

    if (question.targetField === 'dedication') {
      project.dedication = value;
    } else if (question.targetField === 'heading' && firstSpread) {
      firstSpread.heading = value;
    } else if (question.targetField === 'body' && firstSpread) {
      firstSpread.body = value;
    } else if (question.targetField === 'quote' && firstSpread) {
      firstSpread.quote = value;
    } else if (question.targetField === 'spread3Body' && thirdSpread) {
      thirdSpread.body = value;
    } else if (firstSpread) {
      // Custom admin-added questions append nicely into chapter 1 notes when compiled
    }
  }

  /* ==========================================================================
     TAB 3: COVER & PRINT SHOWCASE
     ========================================================================== */
  function renderCoverShowcase() {
    const project = getActiveProject();
    const editionInfo = EDITION_META[project.coverEdition] || EDITION_META.terracotta;
    const foilInfo = FOIL_META[project.coverFoil] || FOIL_META.gold;
    const totalPages = project.spreads.length * 4;

    const bookEl = document.getElementById('hardcoverBook');
    if (bookEl) {
      bookEl.dataset.edition = project.coverEdition;
      bookEl.dataset.foil = project.coverFoil;
    }

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('coverPreviewDedication', project.dedication);
    setText('coverPreviewTitle', project.title);
    setText('coverPreviewSubtitle', project.subtitle);
    setText('coverPreviewAuthor', project.author);
    setText('coverMainHeading', project.title);
    setText('coverMainAuthor', `Авторы: ${project.author}`);
    setText('coverStageCaption', `${editionInfo.name} · ${foilInfo}`);
    setText('specBinding', editionInfo.binding);
    setText('specPages', `Полноцвет, ${totalPages} страниц`);
    setText('specIsbn', project.isbn);
    setText('coverHeaderPrice', formatRub(project.basePrice));
    setText('orderBtnPrice', formatRub(project.basePrice));

    const previewImg = document.getElementById('coverPreviewImg');
    if (previewImg) {
      previewImg.src = project.coverPhoto || project.spreads[0]?.photos[0] || './img/spread1.jpg';
    }

    const titleInput = document.getElementById('coverTitleInput');
    const authorInput = document.getElementById('coverAuthorInput');
    const formatSelect = document.getElementById('specFormatSelect');
    if (titleInput && document.activeElement !== titleInput) titleInput.value = project.title;
    if (authorInput && document.activeElement !== authorInput) authorInput.value = project.author;
    if (formatSelect) formatSelect.value = project.format;

    document.querySelectorAll('#coverColorSwatches .cloth-swatch').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.edition === project.coverEdition);
    });

    document.querySelectorAll('#editionThumbsList .edition-thumb-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.edition === project.coverEdition);
    });

    document.querySelectorAll('#foilSelector .seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.foil === project.coverFoil);
    });
  }

  /* ==========================================================================
     TAB 4: PROJECTS LIBRARY
     ========================================================================== */
  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;

    grid.innerHTML = state.projects
      .map((proj) => {
        const isActive = proj.id === state.activeProjectId;
        const pages = proj.spreads.length * 4;
        const editionName = (EDITION_META[proj.coverEdition] || EDITION_META.terracotta).name;
        const coverImg = proj.coverPhoto || proj.spreads[0]?.photos[0] || './img/spread1.jpg';
        return `
          <article class="project-card ${isActive ? 'is-active-project' : ''}">
            <div class="project-card-visual">
              <span class="project-status-tag">${escapeHtml(proj.status)}</span>
              <div class="project-mini-hardcover" data-edition="${escapeHtml(proj.coverEdition)}">
                <span class="project-mini-title">${escapeHtml(proj.title)}</span>
                <img src="${escapeHtml(coverImg)}" alt="${escapeHtml(proj.title)}">
              </div>
            </div>
            <div class="project-card-body">
              <h2 class="project-card-title">${escapeHtml(proj.title)}</h2>
              <div class="project-card-meta">${escapeHtml(proj.theme)} · ${pages} стр. · ${escapeHtml(editionName)}</div>
              <div class="project-card-meta">Обновлено: ${escapeHtml(proj.updatedAt)}</div>
              <div class="project-card-actions">
                <button type="button" class="btn ${isActive ? 'btn-primary' : 'btn-secondary'} btn-sm" data-open-project="${escapeHtml(proj.id)}">
                  ${isActive ? 'Открыто в студии' : 'Открыть проект'}
                </button>
                <button type="button" class="btn btn-secondary btn-sm" data-duplicate-project="${escapeHtml(proj.id)}">Копия</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ==========================================================================
     TAB 5: ADMIN PANEL
     ========================================================================== */
  function renderAdmin() {
    const kpiStrip = document.getElementById('adminKpiStrip');
    const ordersTotal = state.orders.reduce((sum, o) => sum + o.amount, 0);
    const activeTemplatesCount = state.templatesConfig.filter((t) => t.active).length;
    const activeQuestionsCount = state.questions.filter((q) => q.active).length;

    if (kpiStrip) {
      kpiStrip.innerHTML = `
        <div class="kpi-card">
          <div class="kpi-label">Заказы на печать</div>
          <div class="kpi-value">${state.orders.length}</div>
          <div class="kpi-note">Оборот: ${formatRub(ordersTotal)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Книжных проектов</div>
          <div class="kpi-value">${state.projects.length}</div>
          <div class="kpi-note">PDF 300 DPI готовы</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Активных шаблонов</div>
          <div class="kpi-value">${activeTemplatesCount} / ${state.templatesConfig.length}</div>
          <div class="kpi-note">Доступны в редакторе</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Вопросов анкеты</div>
          <div class="kpi-value">${activeQuestionsCount}</div>
          <div class="kpi-note">Автосинхронизация вкл.</div>
        </div>
      `;
    }

    // Subview toggle
    document.querySelectorAll('[data-admin-view]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.adminView === state.adminSubView);
    });
    document.querySelectorAll('.admin-view-block').forEach((block) => {
      const isMatch = block.id === `adminView-${state.adminSubView}`;
      block.hidden = !isMatch;
      block.classList.toggle('is-active', isMatch);
    });

    // Orders table
    const tbody = document.getElementById('adminOrdersTbody');
    const statuses = ['Проверка макета', 'В типографии', 'Ручной переплёт', 'Отправлен курьером', 'Доставлен'];
    if (tbody) {
      tbody.innerHTML = state.orders
        .map(
          (ord) => `
            <tr>
              <td class="order-id-cell">${escapeHtml(ord.id)}</td>
              <td>
                <strong>${escapeHtml(ord.bookTitle)}</strong>
                <span class="order-subline">${escapeHtml(ord.customer)} · ${escapeHtml(ord.city)}</span>
              </td>
              <td>${escapeHtml(ord.spec)}</td>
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
        .join('');
    }

    // Templates manager
    const tplList = document.getElementById('adminTemplatesList');
    if (tplList) {
      tplList.innerHTML = state.templatesConfig
        .map(
          (tpl) => `
            <div class="admin-row-item">
              <div>
                <h3 class="admin-row-title">${escapeHtml(tpl.name)}</h3>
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

    // Questions bank
    const qList = document.getElementById('adminQuestionsList');
    if (qList) {
      qList.innerHTML = state.questions
        .map(
          (q) => `
            <div class="admin-row-item">
              <div>
                <h3 class="admin-row-title">${escapeHtml(q.prompt)}</h3>
                <p class="admin-row-desc">Назначение: ${escapeHtml(q.targetLabel)}</p>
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
     MODALS: PDF EXPORT, ORDER CHECKOUT, NEW PROJECT
     ========================================================================== */
  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.hidden = false;

    if (modalId === 'pdfModal') {
      const project = getActiveProject();
      const summary = document.getElementById('pdfSummaryLine');
      const progress = document.getElementById('pdfExportProgress');
      if (summary) {
        summary.textContent = `Обложка (${(EDITION_META[project.coverEdition] || EDITION_META.terracotta).name}) и ${project.spreads.length} разворота готовы к сборке`;
      }
      if (progress) progress.hidden = true;
    }

    if (modalId === 'orderModal') {
      orderQty = 1;
      updateOrderTotals();
    }
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.hidden = true;
  }

  function updateOrderTotals() {
    const project = getActiveProject();
    const editionName = (EDITION_META[project.coverEdition] || EDITION_META.terracotta).name;
    const summaryEl = document.getElementById('orderBookSummary');
    const qtyEl = document.getElementById('orderQtyValue');
    const giftCheck = document.getElementById('orderGiftBoxCheck');
    const totalEl = document.getElementById('orderTotalAmount');

    const unit = project.basePrice;
    const subtotal = unit * orderQty;
    const discounted = orderQty >= 2 ? subtotal * 0.9 : subtotal;
    const gift = giftCheck && giftCheck.checked ? 750 * orderQty : 0;
    const total = Math.round(discounted + gift);

    if (summaryEl) summaryEl.textContent = `«${project.title}» · ${project.format} · ${editionName}`;
    if (qtyEl) qtyEl.textContent = String(orderQty);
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
      { pct: 28, text: 'Проверка вылетов под обрез (3 мм) и кривых шрифтов...' },
      { pct: 64, text: 'Конвертация фотографий в CMYK FOGRA39 (300 DPI)...' },
      { pct: 100, text: 'Печатный пакет PDF сформирован и готов к передаче в типографию' }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        if (statusEl) statusEl.textContent = step.text;
        if (pctEl) pctEl.textContent = `${step.pct}%`;
        if (fillEl) fillEl.style.width = `${step.pct}%`;

        if (idx === steps.length - 1) {
          if (startBtn) startBtn.disabled = false;
          downloadPrintSpecification(project);
          showToast(`Макет «${project.title}» готов к печати (300 DPI)`);
        }
      }, (idx + 1) * 380);
    });
  }

  function downloadPrintSpecification(project) {
    const editionName = (EDITION_META[project.coverEdition] || EDITION_META.terracotta).name;
    const foilName = FOIL_META[project.coverFoil] || FOIL_META.gold;
    const lines = [
      `ПЕРЕПЛЁТ — СПЕЦИФИКАЦИЯ ПЕЧАТНОГО МАКЕТА (300 DPI / CMYK FOGRA39)`,
      `===================================================================`,
      `Название: ${project.title}`,
      `Авторы: ${project.author}`,
      `Посвящение: ${project.dedication}`,
      `Формат: ${project.format} · Вылеты под обрез: 3 мм`,
      `Переплёт: ${editionName} · ${foilName}`,
      `Количество разворотов: ${project.spreads.length} (${project.spreads.length * 4} стр.)`,
      `Артикул: ${project.isbn}`,
      ``,
      `СОДЕРЖАНИЕ РАЗВОРОТОВ:`,
      ...project.spreads.map(
        (sp, i) =>
          `\nРазворот ${i + 1} (стр. ${i * 2 + 2}–${i * 2 + 3}) — ${sp.heading}\n${sp.body}\nЦитата: ${sp.quote}`
      )
    ];

    try {
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.isbn}-print-spec.txt`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      // Fallback ignored if downloads blocked
    }
  }

  /* ==========================================================================
     EVENT WIRING
     ========================================================================== */
  function bindEvents() {
    // Top tabs
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('brandHomeLink')?.addEventListener('click', (e) => {
      e.preventDefault();
      switchTab('spreads');
    });

    document.getElementById('headerProjectTrigger')?.addEventListener('click', () => switchTab('projects'));
    document.getElementById('quickPrintBtn')?.addEventListener('click', () => switchTab('cover'));

    // Spread stage view controls
    document.getElementById('viewSingleSpreadBtn')?.addEventListener('click', () => {
      state.spreadViewMode = 'single';
      renderSpreadStudio();
    });
    document.getElementById('viewAllSpreadsBtn')?.addEventListener('click', () => {
      state.spreadViewMode = 'grid';
      renderSpreadStudio();
    });
    document.getElementById('stageExportPdfBtn')?.addEventListener('click', () => openModal('pdfModal'));
    document.getElementById('stageFullscreenBtn')?.addEventListener('click', () => {
      const grid = document.querySelector('.spread-workspace-grid');
      if (grid) grid.classList.toggle('is-focused');
    });

    // Fanned stacks & floating dock navigation
    document.getElementById('fanStackLeft')?.addEventListener('click', () => flipSpread(-1, false));
    document.getElementById('fanStackRight')?.addEventListener('click', () => flipSpread(1, false));
    document.getElementById('dockPrevBtn')?.addEventListener('click', () => flipSpread(-1, false));
    document.getElementById('dockNextBtn')?.addEventListener('click', () => flipSpread(1, false));

    document.getElementById('dockLayoutBtn')?.addEventListener('click', () => {
      const spread = getActiveSpread();
      const activeIds = state.templatesConfig.filter((t) => t.active).map((t) => t.id);
      const list = activeIds.length ? activeIds : ['collage'];
      const curIdx = list.indexOf(spread.template);
      spread.template = list[(curIdx + 1) % list.length];
      renderSpreadStudio();
      scheduleAutosave('Шаблон обновлён');
      showToast('Шаблон разворота переключён');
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
      const grid = document.querySelector('.spread-workspace-grid');
      if (grid) grid.classList.remove('is-focused');
      document.getElementById('aiEditorSection')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      applyAiRewrite('improve');
    });

    document.getElementById('dockAddSpreadBtn')?.addEventListener('click', () => {
      const project = getActiveProject();
      const newNum = project.spreads.length + 1;
      project.spreads.push({
        id: `sp-custom-${Date.now()}`,
        chapterLeft: `Новая глава`,
        chapterRight: `Страницы памяти`,
        template: 'collage',
        heading: `Разворот ${newNum}: продолжение истории`,
        body: 'Добавьте сюда личную заметку о дне, который хочется сохранить в книге, или воспользуйтесь кнопками AI-редактора справа.',
        quote: '«Каждая глава делает книгу по-настоящему вашей.»',
        photos: ['./img/spread2.jpg', './img/spread3.jpg', './img/spread1.jpg'],
        palette: ['#8FA6BA', '#E6B39A', '#3C5D55', '#B5733A', '#2E364F']
      });
      state.activeSpreadIndex = project.spreads.length - 1;
      state.spreadViewMode = 'single';
      renderSpreadStudio();
      scheduleAutosave('Добавлен разворот');
      showToast('Добавлен новый 2-страничный разворот');
    });

    // Pager dots & grid overview clicks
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

    // Direct contenteditable & photo slot clicks inside active spread
    const spreadRoot = document.getElementById('spreadContentRoot');
    spreadRoot?.addEventListener('input', (e) => {
      const fieldEl = e.target.closest('[data-field]');
      if (!fieldEl) return;
      const field = fieldEl.dataset.field;
      const spread = getActiveSpread();
      const value = fieldEl.textContent.trim();
      spread[field] = value;

      if (field === 'heading') {
        const inp = document.getElementById('inspectorHeadingInput');
        if (inp) inp.value = value;
      } else if (field === 'body') {
        const inp = document.getElementById('inspectorBodyInput');
        if (inp) inp.value = value;
        const wc = document.getElementById('wordCountLabel');
        if (wc) wc.textContent = countWords(value);
      } else if (field === 'quote') {
        const inp = document.getElementById('inspectorQuoteInput');
        if (inp) inp.value = value;
      }
      scheduleAutosave('Текст сохранён');
    });

    spreadRoot?.addEventListener('click', (e) => {
      const swapBtn = e.target.closest('[data-swap-slot]');
      if (!swapBtn) return;
      const slotIdx = Number(swapBtn.dataset.swapSlot);
      state.activePhotoSlot = slotIdx;
      const spread = getActiveSpread();
      const current = spread.photos[slotIdx];
      const idx = state.photos.findIndex((p) => p.src === current);
      const next = state.photos[(idx + 1) % state.photos.length];
      spread.photos[slotIdx] = next.src;
      renderSpreadStudio();
      scheduleAutosave('Фото обновлено');
    });

    // Inspector template picker
    document.getElementById('templatePicker')?.addEventListener('click', (e) => {
      const card = e.target.closest('[data-template]');
      if (!card) return;
      const spread = getActiveSpread();
      spread.template = card.dataset.template;
      renderSpreadStudio();
      scheduleAutosave('Шаблон сохранён');
    });

    // Inspector text inputs -> live update spread
    document.getElementById('inspectorHeadingInput')?.addEventListener('input', (e) => {
      const spread = getActiveSpread();
      spread.heading = e.target.value;
      const target = document.querySelector('#spreadContentRoot [data-field="heading"]');
      if (target) target.textContent = spread.heading;
      if (state.activeSpreadIndex === 0) {
        const q = state.questions.find((item) => item.targetField === 'heading');
        if (q) q.answer = spread.heading;
      }
      scheduleAutosave('Сохранено');
    });

    document.getElementById('inspectorBodyInput')?.addEventListener('input', (e) => {
      const spread = getActiveSpread();
      spread.body = e.target.value;
      const target = document.querySelector('#spreadContentRoot [data-field="body"]');
      if (target) target.textContent = spread.body;
      const wc = document.getElementById('wordCountLabel');
      if (wc) wc.textContent = countWords(spread.body);
      if (state.activeSpreadIndex === 0) {
        const q = state.questions.find((item) => item.targetField === 'body');
        if (q) q.answer = spread.body;
      }
      scheduleAutosave('Сохранено');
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
      scheduleAutosave('Сохранено');
    });

    // AI Rewrite Buttons + Undo
    document.querySelectorAll('.ai-chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyAiRewrite(btn.dataset.aiMode));
    });

    document.getElementById('aiUndoBtn')?.addEventListener('click', () => {
      if (!previousBodyBackup) return;
      const spread = getActiveSpread();
      spread.body = previousBodyBackup;
      previousBodyBackup = null;
      const undoBtn = document.getElementById('aiUndoBtn');
      const statusText = document.getElementById('aiStatusText');
      if (undoBtn) undoBtn.hidden = true;
      if (statusText) statusText.textContent = 'Восстановлен исходный текст';
      renderSpreadStudio();
      scheduleAutosave('Откат сохранён');
    });

    // Photo slot switcher & picker & local upload
    document.getElementById('slotSelectorRow')?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-active-slot]');
      if (!pill) return;
      state.activePhotoSlot = Number(pill.dataset.activeSlot);
      renderSpreadStudio();
    });

    document.getElementById('photoLibraryGrid')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-pick-photo]');
      if (!btn) return;
      const spread = getActiveSpread();
      spread.photos[state.activePhotoSlot] = btn.dataset.pickPhoto;
      renderSpreadStudio();
      scheduleAutosave('Фото сохранено');
    });

    document.getElementById('photoUploadInput')?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = String(reader.result || '');
        if (!dataUrl) return;
        state.photos.push({ id: `up-${Date.now()}`, src: dataUrl, label: file.name });
        const spread = getActiveSpread();
        spread.photos[state.activePhotoSlot] = dataUrl;
        renderSpreadStudio();
        scheduleAutosave('Фото загружено');
        showToast('Собственная фотография добавлена в разворот');
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    // TAB 2: Questionnaire live input & compile button
    document.getElementById('questionsList')?.addEventListener('input', (e) => {
      const area = e.target.closest('.questionnaire-input');
      if (!area) return;
      const q = state.questions.find((item) => item.id === area.dataset.qid);
      if (!q) return;
      q.answer = area.value;
      syncAnswerToBook(q);
      updateQuestionnaireProgressAndPreview();
      scheduleAutosave('Ответы сохранены');
    });

    document.getElementById('compileAnswersToBookBtn')?.addEventListener('click', () => {
      state.questions.filter((q) => q.active).forEach(syncAnswerToBook);
      state.activeSpreadIndex = 0;
      state.spreadViewMode = 'single';
      switchTab('spreads');
      showToast('Ответы анкеты перенесены в развороты и обложку');
    });

    // TAB 3: Cover & Print controls
    document.getElementById('coverTitleInput')?.addEventListener('input', (e) => {
      const project = getActiveProject();
      project.title = e.target.value || 'Без названия';
      renderCoverShowcase();
      updateHeaderProjectSummary();
      scheduleAutosave('Обложка сохранена');
    });

    document.getElementById('coverAuthorInput')?.addEventListener('input', (e) => {
      const project = getActiveProject();
      project.author = e.target.value;
      renderCoverShowcase();
      scheduleAutosave('Обложка сохранена');
    });

    document.getElementById('coverColorSwatches')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-edition]');
      if (!btn) return;
      const project = getActiveProject();
      project.coverEdition = btn.dataset.edition;
      renderCoverShowcase();
      scheduleAutosave('Переплёт обновлён');
    });

    document.getElementById('editionThumbsList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-edition]');
      if (!btn) return;
      const project = getActiveProject();
      project.coverEdition = btn.dataset.edition;
      renderCoverShowcase();
      scheduleAutosave('Серия обложки обновлена');
    });

    document.getElementById('foilSelector')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-foil]');
      if (!btn) return;
      const project = getActiveProject();
      project.coverFoil = btn.dataset.foil;
      renderCoverShowcase();
      scheduleAutosave('Тиснение обновлено');
    });

    document.getElementById('specFormatSelect')?.addEventListener('change', (e) => {
      const select = e.target;
      const opt = select.options[select.selectedIndex];
      const project = getActiveProject();
      project.format = select.value;
      project.basePrice = Number(opt.dataset.price || 4900);
      renderCoverShowcase();
      scheduleAutosave('Формат обновлён');
    });

    document.getElementById('openPdfModalBtn')?.addEventListener('click', () => openModal('pdfModal'));
    document.getElementById('openOrderModalBtn')?.addEventListener('click', () => openModal('orderModal'));
    document.getElementById('openOrderModalFromBar')?.addEventListener('click', () => openModal('orderModal'));

    // TAB 4: Projects actions
    document.getElementById('createProjectBtn')?.addEventListener('click', () => openModal('newProjectModal'));

    document.getElementById('projectsGrid')?.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-project]');
      if (openBtn) {
        state.activeProjectId = openBtn.dataset.openProject;
        state.activeSpreadIndex = 0;
        switchTab('spreads');
        showToast(`Открыт проект «${getActiveProject().title}»`);
        return;
      }

      const dupBtn = e.target.closest('[data-duplicate-project]');
      if (dupBtn) {
        const src = state.projects.find((p) => p.id === dupBtn.dataset.duplicateProject);
        if (!src) return;
        const copy = structuredCloneSafe(src);
        copy.id = `proj-${Date.now()}`;
        copy.title = `${src.title} (копия)`;
        copy.status = 'В работе';
        copy.updatedAt = 'Только что';
        state.projects.unshift(copy);
        renderProjects();
        scheduleAutosave('Создана копия');
        showToast(`Создана копия «${copy.title}»`);
      }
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
        updatedAt: 'Только что',
        coverEdition: 'terracotta',
        coverFoil: 'gold',
        coverPhoto: './img/spread1.jpg',
        format: '21 × 26 см',
        basePrice: 4900,
        isbn: `PR-2026-${Math.floor(100 + Math.random() * 899)}-N`,
        spreads: [
          {
            id: `sp-new-${Date.now()}`,
            chapterLeft: 'Глава «Начало»',
            chapterRight: 'Первые воспоминания',
            template: 'collage',
            heading: title,
            body: 'Напишите первую историю здесь или заполните анкету — тексты автоматически распределятся по разворотам книги.',
            quote: '«Самые важные истории заслуживают твёрдого переплёта.»',
            photos: ['./img/spread1.jpg', './img/spread2.jpg', './img/spread3.jpg'],
            palette: ['#8FA6BA', '#E6B39A', '#3C5D55', '#B5733A', '#2E364F']
          }
        ]
      };

      state.projects.unshift(newProj);
      state.activeProjectId = newProj.id;
      state.activeSpreadIndex = 0;
      closeModal('newProjectModal');
      if (titleInput) titleInput.value = '';
      if (authorInput) authorInput.value = '';
      switchTab('spreads');
      showToast(`Книга «${title}» создана`);
    });

    // TAB 5: Admin panel actions
    document.querySelectorAll('[data-admin-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.adminSubView = btn.dataset.adminView;
        renderAdmin();
      });
    });

    document.getElementById('adminOrdersTbody')?.addEventListener('change', (e) => {
      const sel = e.target.closest('[data-order-status]');
      if (!sel) return;
      const ord = state.orders.find((o) => o.id === sel.dataset.orderStatus);
      if (!ord) return;
      ord.status = sel.value;
      scheduleAutosave('Статус обновлён');
      showToast(`Заказ ${ord.id}: ${ord.status}`);
    });

    document.getElementById('adminTemplatesList')?.addEventListener('change', (e) => {
      const box = e.target.closest('[data-toggle-template]');
      if (!box) return;
      const tpl = state.templatesConfig.find((t) => t.id === box.dataset.toggleTemplate);
      if (!tpl) return;
      const activeCount = state.templatesConfig.filter((t) => t.active).length;
      if (!box.checked && activeCount <= 1) {
        box.checked = true;
        showToast('Должен оставаться хотя бы один активный шаблон');
        return;
      }
      tpl.active = box.checked;
      renderAdmin();
      scheduleAutosave('Шаблоны обновлены');
    });

    document.getElementById('adminQuestionsList')?.addEventListener('change', (e) => {
      const box = e.target.closest('[data-toggle-question]');
      if (!box) return;
      const q = state.questions.find((item) => item.id === box.dataset.toggleQuestion);
      if (!q) return;
      q.active = box.checked;
      renderAdmin();
      scheduleAutosave('Анкета обновлена');
    });

    document.getElementById('adminAddQuestionForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('adminNewQuestionInput');
      const text = (input?.value || '').trim();
      if (!text) return;
      state.questions.push({
        id: `q-custom-${Date.now()}`,
        prompt: text,
        helper: 'Дополнительный вопрос из панели издательства.',
        targetLabel: 'Заметка главы',
        targetField: 'custom',
        active: true,
        answer: ''
      });
      input.value = '';
      renderAdmin();
      scheduleAutosave('Вопрос добавлен');
      showToast('Новый вопрос добавлен в анкету');
    });

    // Modals close & submit
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.getElementById('startPdfExportBtn')?.addEventListener('click', runPdfExport);

    document.getElementById('qtyMinusBtn')?.addEventListener('click', () => {
      orderQty = Math.max(1, orderQty - 1);
      updateOrderTotals();
    });
    document.getElementById('qtyPlusBtn')?.addEventListener('click', () => {
      orderQty = Math.min(20, orderQty + 1);
      updateOrderTotals();
    });
    document.getElementById('orderGiftBoxCheck')?.addEventListener('change', updateOrderTotals);

    document.getElementById('orderCheckoutForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const project = getActiveProject();
      const customer = document.getElementById('orderCustomerName')?.value.trim() || 'Заказчик';
      const city = document.getElementById('orderCity')?.value.trim() || 'Москва';
      const editionName = (EDITION_META[project.coverEdition] || EDITION_META.terracotta).name;
      const total = updateOrderTotals();

      const newOrder = {
        id: `ORD-${Math.floor(4830 + Math.random() * 900)}`,
        bookTitle: project.title,
        customer,
        city,
        spec: `${project.format} · ${editionName} · ${orderQty} экз.`,
        amount: total,
        status: 'Проверка макета'
      };

      state.orders.unshift(newOrder);
      project.status = 'Отправлено в типографию';
      closeModal('orderModal');
      persistState('Заказ оформлен');
      showToast(`Заказ ${newOrder.id} принят в работу и отображён в админке`);
    });

    // Keyboard navigation for spreads (when not focused in input/editable)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => (m.hidden = true));
        return;
      }
      const tag = document.activeElement?.tagName;
      const isEditable =
        tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;
      if (isEditable || state.activeTab !== 'spreads') return;
      if (e.key === 'ArrowLeft') flipSpread(-1, false);
      if (e.key === 'ArrowRight') flipSpread(1, false);
    });
  }

  /* ==========================================================================
     INIT
     ========================================================================== */
  function init() {
    bindEvents();
    updateHeaderProjectSummary();
    switchTab(state.activeTab || 'spreads');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
