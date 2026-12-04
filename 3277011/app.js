/* =========================================================
   ДРАМА НА ЛИТЕЙНОМ — Interactive Theater Portal
   Playbill + Linked Plays <-> Actors & Roles + bileter.ru
   ========================================================= */

(() => {
  'use strict';

  const ACTORS = [
    {
      id: 'a1',
      name: 'Виктор Разумовский',
      initials: 'ВР',
      rank: 'Заслуженный артист РФ',
      rankCategory: 'master',
      sinceYear: 2008,
      bio: 'Ведущий мастер сцены. Окончил РГИСИ (курс В. Фильштинского). Лауреат премии «Золотой софит» за главные роли в классическом репертуаре.'
    },
    {
      id: 'a2',
      name: 'Анна Вересова',
      initials: 'АВ',
      rank: 'Ведущая актриса',
      rankCategory: 'lead',
      sinceYear: 2014,
      bio: 'Актриса драматического и пластического театра. Исполнительница ключевых ролей в постановках Глеба Орлова и Марины Скворцовой.'
    },
    {
      id: 'a3',
      name: 'Дмитрий Корнилов',
      initials: 'ДК',
      rank: 'Народный артист РФ',
      rankCategory: 'master',
      sinceYear: 1996,
      bio: 'В труппе театра более 30 лет. Создал свыше 40 сценических образов от Чехова и Лермонтова до современной европейской драматургии.'
    },
    {
      id: 'a4',
      name: 'Елена Соболева',
      initials: 'ЕС',
      rank: 'Заслуженная артистка РФ',
      rankCategory: 'master',
      sinceYear: 2004,
      bio: 'Ведущая актриса Основной и Малой сцен. Особое внимание уделяет камерным моноспектаклям и чеховскому репертуару.'
    },
    {
      id: 'a5',
      name: 'Никита Громов',
      initials: 'НГ',
      rank: 'Артист драмы',
      rankCategory: 'drama',
      sinceYear: 2019,
      bio: 'Выпускник Мастерской С. Черкасского. Участник экспериментальных постановок Новой сцены и международных театральных фестивалей.'
    },
    {
      id: 'a6',
      name: 'Ольга Чернова',
      initials: 'ОЧ',
      rank: 'Ведущая актриса',
      rankCategory: 'lead',
      sinceYear: 2016,
      bio: 'Актриса широкого диапазона — от острохарактерной комедии до психологической драмы. Куратор читок современной пьесы.'
    },
    {
      id: 'a7',
      name: 'Сергей Белов',
      initials: 'СБ',
      rank: 'Ведущий мастер сцены',
      rankCategory: 'lead',
      sinceYear: 2011,
      bio: 'Работает в театре с 2011 года. Известен ролями в постановках по произведениям Булгакова, Островского и Вампилова.'
    },
    {
      id: 'a8',
      name: 'Мария Кравцова',
      initials: 'МК',
      rank: 'Артистка драмы',
      rankCategory: 'drama',
      sinceYear: 2021,
      bio: 'Молодая актриса труппы, выпускница РГИСИ. Занята в премьерных спектаклях сезона 2026/27.'
    }
  ];

  const PLAYS = [
    {
      id: 'p1',
      title: 'Маскарад',
      author: 'М. Ю. Лермонтов',
      director: 'Глеб Орлов',
      stage: 'Основная сцена',
      genre: 'Классика',
      age: '16+',
      duration: '2 ч 50 мин, 1 антракт',
      isPremiere: true,
      image: './img/hero.png',
      synopsis: 'Новая сценическая редакция петербургской трагедии о гордыне, ревности и цене ложного слова. Живой камерный оркестр и строгая световая партитура.',
      cast: [
        { actorId: 'a1', role: 'Евгений Арбенин' },
        { actorId: 'a2', role: 'Нина' },
        { actorId: 'a5', role: 'Князь Звездич' },
        { actorId: 'a4', role: 'Баронесса Штраль' },
        { actorId: 'a3', role: 'Неизвестный' }
      ]
    },
    {
      id: 'p2',
      title: 'Вишнёвый сад',
      author: 'А. П. Чехов',
      director: 'Марина Скворцова',
      stage: 'Основная сцена',
      genre: 'Драма',
      age: '12+',
      duration: '2 ч 30 мин, 1 антракт',
      isPremiere: false,
      image: './img/stage-3.jpg',
      synopsis: 'История прощания с уходящей эпохой без пафоса и ностальгической дымки — точный психологический разбор людей, не слышащих друг друга.',
      cast: [
        { actorId: 'a4', role: 'Любовь Раневская' },
        { actorId: 'a1', role: 'Ермолай Лопахин' },
        { actorId: 'a3', role: 'Леонид Гаев' },
        { actorId: 'a8', role: 'Аня' }
      ]
    },
    {
      id: 'p3',
      title: 'Старший сын',
      author: 'А. В. Вампилов',
      director: 'Игорь Тарасов',
      stage: 'Малая сцена',
      genre: 'Драма',
      age: '12+',
      duration: '2 ч 15 мин, 1 антракт',
      isPremiere: false,
      image: './img/hero.png',
      synopsis: 'Камерная история о случайном обмане, который становится единственным способом обрести дом и родство душ.',
      cast: [
        { actorId: 'a3', role: 'Андрей Сарафанов' },
        { actorId: 'a5', role: 'Владимир Бусыгин' },
        { actorId: 'a6', role: 'Нина' },
        { actorId: 'a7', role: 'Сильва' }
      ]
    },
    {
      id: 'p4',
      title: 'Ревизор. Протокол',
      author: 'Н. В. Гоголь',
      director: 'Глеб Орлов',
      stage: 'Основная сцена',
      genre: 'Комедия',
      age: '16+',
      duration: '2 ч 40 мин, 1 антракт',
      isPremiere: true,
      image: './img/stage-3.jpg',
      synopsis: 'Острая сатира в эстетике чёрного кабинета и судебного заседания. Страх перед проверкой превращает уездный город в театр абсурда.',
      cast: [
        { actorId: 'a7', role: 'Антон Сквозник-Дмухановский' },
        { actorId: 'a5', role: 'Иван Хлестаков' },
        { actorId: 'a6', role: 'Анна Андреевна' },
        { actorId: 'a8', role: 'Марья Антоновна' }
      ]
    },
    {
      id: 'p5',
      title: 'Голоса города N',
      author: 'Документальная пьеса',
      director: 'Кира Лебедева',
      stage: 'Новая сцена',
      genre: 'Эксперимент',
      age: '18+',
      duration: '1 ч 35 мин, без антракта',
      isPremiere: true,
      image: './img/stage-2.jpg',
      synopsis: 'Вербатим и живой саунд-дизайн по дневникам, письмам и уличным монологам жителей Литейной части.',
      cast: [
        { actorId: 'a2', role: 'Голос Первый' },
        { actorId: 'a8', role: 'Архивариус' },
        { actorId: 'a5', role: 'Хроникёр' }
      ]
    },
    {
      id: 'p6',
      title: 'Бешеные деньги',
      author: 'А. Н. Островский',
      director: 'Марина Скворцова',
      stage: 'Малая сцена',
      genre: 'Комедия',
      age: '16+',
      duration: '2 ч 20 мин, 1 антракт',
      isPremiere: false,
      image: './img/hero.png',
      synopsis: 'Ироничная хроника светских иллюзий, кредитов и расчётливых браков в декорациях современного делового Петербурга.',
      cast: [
        { actorId: 'a2', role: 'Лидия Чебоксарова' },
        { actorId: 'a7', role: 'Савва Васильков' },
        { actorId: 'a1', role: 'Иван Телятев' },
        { actorId: 'a4', role: 'Надежда Чебоксарова' }
      ]
    }
  ];

  const SHOWS = [
    { id: 's1', playId: 'p1', dateLabel: '04 ДЕК', dayName: 'ПТ', dayGroup: 'today', time: '19:00', seatsLeft: 14, minPrice: 1800 },
    { id: 's2', playId: 'p5', dateLabel: '04 ДЕК', dayName: 'ПТ', dayGroup: 'today', time: '20:00', seatsLeft: 6, minPrice: 1500 },
    { id: 's3', playId: 'p4', dateLabel: '05 ДЕК', dayName: 'СБ', dayGroup: 'tomorrow', time: '18:00', seatsLeft: 28, minPrice: 1800 },
    { id: 's4', playId: 'p3', dateLabel: '05 ДЕК', dayName: 'СБ', dayGroup: 'tomorrow', time: '19:30', seatsLeft: 9, minPrice: 1600 },
    { id: 's5', playId: 'p2', dateLabel: '06 ДЕК', dayName: 'ВС', dayGroup: 'weekend', time: '18:00', seatsLeft: 32, minPrice: 1800 },
    { id: 's6', playId: 'p6', dateLabel: '06 ДЕК', dayName: 'ВС', dayGroup: 'weekend', time: '19:00', seatsLeft: 0, minPrice: 1600 },
    { id: 's7', playId: 'p1', dateLabel: '11 ДЕК', dayName: 'ПТ', dayGroup: 'december', time: '19:00', seatsLeft: 41, minPrice: 1800 },
    { id: 's8', playId: 'p4', dateLabel: '12 ДЕК', dayName: 'СБ', dayGroup: 'weekend', time: '19:00', seatsLeft: 19, minPrice: 1800 },
    { id: 's9', playId: 'p5', dateLabel: '15 ДЕК', dayName: 'ВТ', dayGroup: 'december', time: '20:00', seatsLeft: 12, minPrice: 1500 },
    { id: 's10', playId: 'p2', dateLabel: '18 ДЕК', dayName: 'ПТ', dayGroup: 'december', time: '19:00', seatsLeft: 24, minPrice: 1800 }
  ];

  const NEWS = [
    {
      id: 'n1',
      date: '02 ДЕКАБРЯ 2026',
      category: 'ПРЕМЬЕРА',
      title: '«Маскарад» Глеба Орлова открывает зимний цикл на Основной сцене',
      lead: 'Живой камерный оркестр, световая партитура и новый перевод ритма лермонтовского стиха в декабрьских показах.',
      body: 'Премьера спектакля «Маскарад» собрала полный зал и получила высокую оценку театральной критики. В декабре постановку можно увидеть 4 и 11 числа. В заглавной роли Евгения Арбенина — заслуженный артист РФ Виктор Разумовский, в роли Нины — Анна Вересова.'
    },
    {
      id: 'n2',
      date: '29 НОЯБРЯ 2026',
      category: 'BILETER.RU',
      title: 'Прямая проверка мест и безкомиссионная покупка билетов через bileter.ru',
      lead: 'Синхронизация схемы зала в реальном времени теперь доступна прямо из карточки каждого показа в афише.',
      body: 'Театр завершил обновление билетного шлюза с оператором bileter.ru. Зрители могут мгновенно проверить актуальное количество свободных кресел в партере, амфитеатре и бельэтаже, выбрать конкретные места на интерактивной схеме и получить электронный билет на почту без сервисной наценки.'
    },
    {
      id: 'n3',
      date: '24 НОЯБРЯ 2026',
      category: 'НОВАЯ СЦЕНА',
      title: 'Открытая читка и документальный цикл «Голоса города N»',
      lead: 'Молодая студия театра представляет серию экспериментальных вечеров с участием зрителей и композиторов.',
      body: 'Каждую первую пятницу месяца на Новой сцене проходят открытые обсуждения после показа «Голосов города N». Режиссёр Кира Лебедева и актёры труппы разбирают архивные материалы, собранные в кварталах вокруг Литейного проспекта.'
    }
  ];

  /* =========================================================
     STATE
     ========================================================= */
  const state = {
    heroTab: 'today',
    playbillDay: 'all',
    playbillStage: 'all',
    playbillGenre: 'all',
    playbillSearch: '',
    repStage: 'all',
    troupeRank: 'all',
    troupeSearch: '',
    activeTicketShowId: null,
    selectedSeats: []
  };

  /* =========================================================
     HELPERS
     ========================================================= */
  const getPlay = (id) => PLAYS.find((p) => p.id === id);
  const getActor = (id) => ACTORS.find((a) => a.id === id);
  const getShow = (id) => SHOWS.find((s) => s.id === id);
  const formatPrice = (n) => `${n.toLocaleString('ru-RU')} ₽`;

  const seatStatusBadge = (seatsLeft) => {
    if (seatsLeft === 0) return '<span class="seats-badge seats-soldout">Аншлаг, 0 мест</span>';
    if (seatsLeft <= 10) return `<span class="seats-badge seats-low">Осталось ${seatsLeft} мест</span>`;
    return `<span class="seats-badge seats-ok">В наличии: ${seatsLeft} мест</span>`;
  };

  /* =========================================================
     RENDER: HERO SCHEDULE
     ========================================================= */
  function renderHeroSchedule() {
    const container = document.getElementById('hero-schedule-list');
    if (!container) return;

    const filtered = SHOWS.filter((show) => {
      if (state.heroTab === 'today') return show.dayGroup === 'today';
      if (state.heroTab === 'tomorrow') return show.dayGroup === 'tomorrow';
      return show.dayGroup === 'weekend';
    }).slice(0, 3);

    container.innerHTML = filtered.map((show) => {
      const play = getPlay(show.playId);
      const disabledAttr = show.seatsLeft === 0 ? 'disabled' : '';
      return `
        <div class="sched-item">
          <div class="sched-time">${show.time}</div>
          <div class="sched-info">
            <h3 class="sched-title">${play.title}</h3>
            <div class="sched-meta">${show.dateLabel}, ${play.stage}, ${play.age}</div>
          </div>
          <div class="sched-actions">
            <button type="button" class="btn-outline-light btn-sm" data-open-play="${play.id}">О спектакле</button>
            <button type="button" class="btn-carmine btn-sm" data-open-tickets="${show.id}" ${disabledAttr}>
              ${show.seatsLeft === 0 ? 'Аншлаг' : `от ${formatPrice(show.minPrice)}`}
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  /* =========================================================
     RENDER: PLAYBILL
     ========================================================= */
  function renderPlaybill() {
    const container = document.getElementById('playbill-list');
    const countEl = document.getElementById('playbill-count');
    if (!container) return;

    const q = state.playbillSearch.trim().toLowerCase();

    const filtered = SHOWS.filter((show) => {
      const play = getPlay(show.playId);
      if (!play) return false;
      if (state.playbillDay === 'today' && show.dayGroup !== 'today') return false;
      if (state.playbillDay === 'tomorrow' && show.dayGroup !== 'tomorrow') return false;
      if (state.playbillDay === 'weekend' && show.dayGroup !== 'weekend') return false;
      if (state.playbillDay === 'premiere' && !play.isPremiere) return false;
      if (state.playbillStage !== 'all' && play.stage !== state.playbillStage) return false;
      if (state.playbillGenre !== 'all' && play.genre !== state.playbillGenre) return false;
      if (q) {
        const hay = `${play.title} ${play.author} ${play.director} ${play.stage}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `Показано: ${filtered.length} из ${SHOWS.length} показов`;
    }

    if (filtered.length === 0) {
      container.innerHTML = '<div class="empty-state">По выбранным фильтрам показы не найдены. Попробуйте сбросить фильтры.</div>';
      return;
    }

    container.innerHTML = filtered.map((show) => {
      const play = getPlay(show.playId);
      const premiereTag = play.isPremiere ? '<span class="tag-carmine">ПРЕМЬЕРА</span>' : '';
      const soldOut = show.seatsLeft === 0;
      return `
        <article class="playbill-row">
          <div class="pb-cell pb-date-cell">
            <span class="pb-date">${show.dateLabel}</span>
            <span class="pb-time">${show.dayName}, ${show.time}</span>
          </div>
          <div class="pb-cell pb-main-cell">
            <div class="pb-tags">
              ${premiereTag}
              <span>${play.stage}</span>
              <span>${play.genre}</span>
              <span>${play.age}</span>
            </div>
            <button type="button" class="pb-title-btn" data-open-play="${play.id}">${play.title}</button>
            <p class="pb-sub">${play.author}, реж. ${play.director}, ${play.duration}</p>
          </div>
          <div class="pb-cell pb-seats-cell">
            ${seatStatusBadge(show.seatsLeft)}
            <button type="button" class="btn-outline-light btn-sm" data-check-seats="${show.id}">
              Проверить места
            </button>
          </div>
          <div class="pb-cell pb-cta-cell">
            <button type="button" class="btn-carmine" data-open-tickets="${show.id}" ${soldOut ? 'disabled' : ''}>
              ${soldOut ? 'Билетов нет' : `Билет от ${formatPrice(show.minPrice)}`}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  /* =========================================================
     RENDER: REPERTOIRE INDEX (LINKED PLAYS -> ACTORS)
     ========================================================= */
  function renderRepertoire() {
    const container = document.getElementById('repertoire-index');
    if (!container) return;

    const filtered = PLAYS.filter((p) => state.repStage === 'all' || p.stage === state.repStage);

    container.innerHTML = filtered.map((play) => {
      const nextShow = SHOWS.find((s) => s.playId === play.id && s.seatsLeft > 0) || SHOWS.find((s) => s.playId === play.id);
      const castLinks = play.cast.slice(0, 4).map((c) => {
        const actor = getActor(c.actorId);
        if (!actor) return '';
        return `<button type="button" class="cast-link" data-open-actor="${actor.id}" title="${c.role}">${actor.name}</button>`;
      }).join('');

      return `
        <article class="rep-row" id="play-card-${play.id}">
          <div class="rep-row-top">
            <span>${play.stage}, ${play.genre}</span>
            <span>${play.age}, ${play.duration}</span>
          </div>
          <h3 class="rep-title">${play.title}</h3>
          <p class="showcase-desc">${play.author}, реж. ${play.director}</p>
          <div class="rep-cast-preview">
            <span>В ролях:</span>
            ${castLinks}
          </div>
          <div class="rep-row-foot">
            <button type="button" class="btn-outline-dark btn-sm" data-open-play="${play.id}">
              Паспорт и все роли (${play.cast.length})
            </button>
            ${nextShow ? `<button type="button" class="btn-carmine btn-sm" data-open-tickets="${nextShow.id}">Ближайший показ: ${nextShow.dateLabel}</button>` : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  /* =========================================================
     RENDER: TROUPE (LINKED ACTORS -> PLAYS)
     ========================================================= */
  function renderTroupe() {
    const container = document.getElementById('troupe-grid');
    const countEl = document.getElementById('troupe-count');
    if (!container) return;

    const q = state.troupeSearch.trim().toLowerCase();

    const filtered = ACTORS.filter((actor) => {
      if (state.troupeRank !== 'all' && actor.rankCategory !== state.troupeRank) return false;
      if (q) {
        const actorRoles = PLAYS.flatMap((p) =>
          p.cast.filter((c) => c.actorId === actor.id).map((c) => `${c.role} ${p.title}`)
        ).join(' ');
        const hay = `${actor.name} ${actor.rank} ${actorRoles}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `94 артиста в труппе, показано: ${filtered.length}`;
    }

    if (filtered.length === 0) {
      container.innerHTML = '<div class="empty-state">Артисты по запросу не найдены.</div>';
      return;
    }

    const headerRow = `
      <div class="roster-head" aria-hidden="true">
        <span>Артист</span>
        <span>Статус и стаж</span>
        <span>Роли в репертуаре</span>
        <span class="roster-head-action">Досье</span>
      </div>
    `;

    const rowsHtml = filtered.map((actor) => {
      const roles = PLAYS.flatMap((p) =>
        p.cast
          .filter((c) => c.actorId === actor.id)
          .map((c) => ({ playId: p.id, playTitle: p.title, role: c.role }))
      );

      const rolesHtml = roles.map((r) => `
        <button type="button" class="role-link" data-open-play="${r.playId}">
          <strong>${r.role}</strong> — «${r.playTitle}»
        </button>
      `).join('');

      return `
        <article class="roster-row" id="actor-card-${actor.id}">
          <div class="roster-ident">
            <span class="actor-monogram" aria-hidden="true">${actor.initials}</span>
            <div>
              <h3 class="actor-name">${actor.name}</h3>
            </div>
          </div>
          <div class="roster-rank-col">
            <span class="actor-rank">${actor.rank}</span>
            <span class="actor-since">В труппе с ${actor.sinceYear} года</span>
          </div>
          <div class="roster-roles-col">
            ${rolesHtml}
          </div>
          <div class="roster-action-col">
            <button type="button" class="btn-outline-light btn-sm actor-dossier-btn" data-open-actor="${actor.id}">
              Досье артиста
            </button>
          </div>
        </article>
      `;
    }).join('');

    container.innerHTML = headerRow + rowsHtml;
  }

  /* =========================================================
     RENDER: NEWS (ASYMMETRIC EDITORIAL FEATURE)
     ========================================================= */
  function renderNews() {
    const container = document.getElementById('news-broadsheet');
    if (!container || NEWS.length === 0) return;

    const [leadStory, ...restStories] = NEWS;

    const leadHtml = `
      <article class="news-lead-feature">
        <div class="news-lead-meta">
          <span class="news-kicker">${leadStory.category}</span>
          <span class="news-date">${leadStory.date}</span>
        </div>
        <h3 class="news-lead-title">${leadStory.title}</h3>
        <p class="news-lead-dek">${leadStory.lead}</p>
        <p class="news-lead-excerpt">${leadStory.body}</p>
        <button type="button" class="btn-dark news-read-btn" data-open-news="${leadStory.id}">
          Открыть материал
        </button>
      </article>
    `;

    const listHtml = restStories.map((item) => `
      <article class="news-compact-item">
        <div class="news-compact-meta">
          <span class="news-kicker">${item.category}</span>
          <span class="news-date">${item.date}</span>
        </div>
        <h3 class="news-compact-title">
          <button type="button" class="news-title-link" data-open-news="${item.id}">${item.title}</button>
        </h3>
        <p class="news-compact-lead">${item.lead}</p>
      </article>
    `).join('');

    container.innerHTML = `
      ${leadHtml}
      <div class="news-compact-list">${listHtml}</div>
    `;
  }

  /* =========================================================
     BILETER.RU SEAT-CHECK & TICKET MODAL
     ========================================================= */
  const HALL_ROWS = [
    { row: 1, label: 'Партер, ряд 1', tier: 'vip', price: 4500, seats: 10 },
    { row: 2, label: 'Партер, ряд 2', tier: 'vip', price: 4500, seats: 10 },
    { row: 3, label: 'Партер, ряд 3', tier: 'std', price: 3200, seats: 10 },
    { row: 4, label: 'Амфитеатр, ряд 4', tier: 'amp', price: 2400, seats: 10 },
    { row: 5, label: 'Бельэтаж, ряд 5', tier: 'bal', price: 1800, seats: 10 }
  ];

  function getOccupiedSet(showId) {
    const seed = showId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const occupied = new Set();
    const show = getShow(showId);
    if (show && show.seatsLeft === 0) {
      for (let r = 1; r <= 5; r++) {
        for (let s = 1; s <= 10; s++) occupied.add(`${r}-${s}`);
      }
      return occupied;
    }
    for (let r = 1; r <= 5; r++) {
      for (let s = 1; s <= 10; s++) {
        if ((r * 7 + s * 5 + seed) % 4 === 0) {
          occupied.add(`${r}-${s}`);
        }
      }
    }
    return occupied;
  }

  function renderHallMap() {
    const mapEl = document.getElementById('hall-map');
    const syncTextEl = document.getElementById('bileter-sync-text');
    if (!mapEl || !state.activeTicketShowId) return;

    const occupied = getOccupiedSet(state.activeTicketShowId);
    let freeCount = 0;

    mapEl.innerHTML = HALL_ROWS.map((rowCfg) => {
      const seatsHtml = Array.from({ length: rowCfg.seats }, (_, idx) => {
        const seatNum = idx + 1;
        const key = `${rowCfg.row}-${seatNum}`;
        const isBusy = occupied.has(key);
        if (!isBusy) freeCount++;
        const isSelected = state.selectedSeats.some((s) => s.key === key);
        const cls = [
          'seat-btn',
          rowCfg.tier === 'vip' ? 'is-vip' : '',
          isSelected ? 'is-selected' : ''
        ].filter(Boolean).join(' ');

        return `
          <button type="button"
            class="${cls}"
            data-seat-key="${key}"
            data-seat-row="${rowCfg.label}"
            data-seat-num="${seatNum}"
            data-seat-price="${rowCfg.price}"
            ${isBusy ? 'disabled aria-label="Место занято"' : `aria-label="${rowCfg.label}, место ${seatNum}, ${formatPrice(rowCfg.price)}"`}>
            ${seatNum}
          </button>
        `;
      }).join('');

      return `
        <div class="hall-row">
          <span class="hall-row-label">${rowCfg.label}</span>
          ${seatsHtml}
        </div>
      `;
    }).join('');

    if (syncTextEl) {
      syncTextEl.textContent = `Синхронизировано с bileter.ru, свободно в схеме: ${freeCount} мест`;
    }
    updateCheckoutSummary();
  }

  function updateCheckoutSummary() {
    const seatsLabel = document.getElementById('selected-seats-label');
    const totalEl = document.getElementById('selected-total-price');
    const submitBtn = document.getElementById('confirm-ticket-btn');

    if (!seatsLabel || !totalEl || !submitBtn) return;

    if (state.selectedSeats.length === 0) {
      seatsLabel.textContent = 'Не выбраны';
      totalEl.textContent = '0 ₽';
      submitBtn.disabled = true;
      return;
    }

    const total = state.selectedSeats.reduce((sum, s) => sum + s.price, 0);
    seatsLabel.textContent = state.selectedSeats.map((s) => `${s.row} (м. ${s.num})`).join(', ');
    totalEl.textContent = formatPrice(total);
    submitBtn.disabled = false;
  }

  function openTicketModal(showIdOrNext) {
    let show = null;
    if (showIdOrNext === 'next') {
      show = SHOWS.find((s) => s.seatsLeft > 0) || SHOWS[0];
    } else {
      show = getShow(showIdOrNext) || SHOWS[0];
    }

    const play = getPlay(show.playId);
    state.activeTicketShowId = show.id;
    state.selectedSeats = [];

    document.getElementById('ticket-modal-title').textContent = play.title;
    document.getElementById('ticket-modal-sub').textContent = `${show.dateLabel} (${show.dayName}), ${show.time}, ${play.stage}`;
    document.getElementById('checkout-form').hidden = false;
    document.getElementById('checkout-success').hidden = true;

    renderHallMap();

    const modal = document.getElementById('ticket-modal');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  /* =========================================================
     UNIFIED DETAIL MODAL (PLAY / ACTOR / NEWS)
     ========================================================= */
  function openPlayModal(playId) {
    const play = getPlay(playId);
    if (!play) return;

    document.getElementById('detail-modal-kicker').textContent = `Спектакль, ${play.stage}`;
    document.getElementById('detail-modal-title').textContent = play.title;
    document.getElementById('detail-modal-sub').textContent = `${play.author}, реж. ${play.director}, ${play.duration}, ${play.age}`;

    const castRows = play.cast.map((c) => {
      const actor = getActor(c.actorId);
      return `
        <div class="detail-list-row">
          <span>${c.role}</span>
          <button type="button" class="detail-link-btn" data-open-actor="${actor.id}">${actor.name}</button>
        </div>
      `;
    }).join('');

    const upcomingRows = SHOWS.filter((s) => s.playId === play.id).map((s) => `
      <div class="detail-list-row">
        <span><strong>${s.dateLabel}</strong> (${s.dayName}), ${s.time}, ${s.seatsLeft > 0 ? `от ${formatPrice(s.minPrice)}` : 'Аншлаг'}</span>
        <button type="button" class="btn-carmine btn-sm" data-open-tickets="${s.id}" ${s.seatsLeft === 0 ? 'disabled' : ''}>
          ${s.seatsLeft === 0 ? 'Билетов нет' : 'Выбрать места'}
        </button>
      </div>
    `).join('');

    document.getElementById('detail-modal-body').innerHTML = `
      <div class="detail-section">
        <p style="margin-top:0; line-height:1.6;">${play.synopsis}</p>
      </div>
      <div class="detail-section">
        <h3>Действующие лица и исполнители</h3>
        <div class="detail-list">${castRows}</div>
      </div>
      <div class="detail-section">
        <h3>Ближайшие показы (bileter.ru)</h3>
        <div class="detail-list">${upcomingRows}</div>
      </div>
    `;

    document.getElementById('detail-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openActorModal(actorId) {
    const actor = getActor(actorId);
    if (!actor) return;

    document.getElementById('detail-modal-kicker').textContent = `Труппа театра, в штате с ${actor.sinceYear} года`;
    document.getElementById('detail-modal-title').textContent = actor.name;
    document.getElementById('detail-modal-sub').textContent = actor.rank;

    const roles = PLAYS.flatMap((p) =>
      p.cast
        .filter((c) => c.actorId === actor.id)
        .map((c) => ({ play: p, role: c.role }))
    );

    const rolesRows = roles.map((r) => `
      <div class="detail-list-row">
        <span><strong>${r.role}</strong>, ${r.play.stage}</span>
        <button type="button" class="detail-link-btn" data-open-play="${r.play.id}">«${r.play.title}»</button>
      </div>
    `).join('');

    document.getElementById('detail-modal-body').innerHTML = `
      <div class="detail-section">
        <p style="margin-top:0; line-height:1.6;">${actor.bio}</p>
      </div>
      <div class="detail-section">
        <h3>Роли в текущем репертуаре</h3>
        <div class="detail-list">${rolesRows}</div>
      </div>
    `;

    document.getElementById('detail-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openNewsModal(newsId) {
    const item = NEWS.find((n) => n.id === newsId);
    if (!item) return;

    document.getElementById('detail-modal-kicker').textContent = `${item.category}, ${item.date}`;
    document.getElementById('detail-modal-title').textContent = item.title;
    document.getElementById('detail-modal-sub').textContent = item.lead;
    document.getElementById('detail-modal-body').innerHTML = `
      <p style="margin-top:0; font-size:15px; line-height:1.7;">${item.body}</p>
    `;

    document.getElementById('detail-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.getElementById('ticket-modal').hidden = true;
    document.getElementById('detail-modal').hidden = true;
    document.body.style.overflow = '';
  }

  /* =========================================================
     EVENT LISTENERS
     ========================================================= */
  function bindEvents() {
    // Hero schedule tabs
    document.querySelectorAll('.sched-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.sched-tab').forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');
        state.heroTab = tab.dataset.sched;
        renderHeroSchedule();
      });
    });

    // Playbill day filters
    document.querySelectorAll('#playbill-day-filters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#playbill-day-filters .filter-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.playbillDay = btn.dataset.day;
        renderPlaybill();
      });
    });

    document.getElementById('filter-stage').addEventListener('change', (e) => {
      state.playbillStage = e.target.value;
      renderPlaybill();
    });

    document.getElementById('filter-genre').addEventListener('change', (e) => {
      state.playbillGenre = e.target.value;
      renderPlaybill();
    });

    document.getElementById('filter-search').addEventListener('input', (e) => {
      state.playbillSearch = e.target.value;
      renderPlaybill();
    });

    // Sync all bileter.ru button
    document.getElementById('sync-all-bileter').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      btn.textContent = '↻ Синхронизация...';
      setTimeout(() => {
        btn.textContent = '✓ Синхронизировано с bileter.ru';
        renderPlaybill();
      }, 350);
    });

    // Repertoire stage filter
    document.querySelectorAll('#repertoire-stage-filters .rep-filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#repertoire-stage-filters .rep-filter-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.repStage = btn.dataset.repStage;
        renderRepertoire();
      });
    });

    // Troupe filters
    document.querySelectorAll('#troupe-rank-filters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('#troupe-rank-filters .filter-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.troupeRank = btn.dataset.rank;
        renderTroupe();
      });
    });

    document.getElementById('troupe-search').addEventListener('input', (e) => {
      state.troupeSearch = e.target.value;
      renderTroupe();
    });

    // Mobile drawer
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      });
      mobileDrawer.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => {
          mobileDrawer.hidden = true;
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Refresh seats in ticket modal
    document.getElementById('refresh-seats-btn').addEventListener('click', () => {
      const syncEl = document.getElementById('bileter-sync-text');
      syncEl.textContent = 'Запрос актуальной схемы к bileter.ru...';
      setTimeout(() => {
        renderHallMap();
      }, 300);
    });

    // Checkout form submit
    document.getElementById('checkout-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (state.selectedSeats.length === 0) return;
      const name = document.getElementById('buyer-name').value.trim();
      const email = document.getElementById('buyer-email').value.trim();
      const total = state.selectedSeats.reduce((sum, s) => sum + s.price, 0);
      const show = getShow(state.activeTicketShowId);
      const play = getPlay(show.playId);
      const code = `BLT-${show.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

      document.getElementById('checkout-form').hidden = true;
      const successEl = document.getElementById('checkout-success');
      successEl.hidden = false;
      successEl.innerHTML = `
        <h3 style="margin:0 0 8px; color:#52B788; font-size:16px;">Заказ оформлен через bileter.ru</h3>
        <p style="margin:0 0 6px; font-size:14px;">Код брони: <strong>${code}</strong></p>
        <p style="margin:0 0 6px; font-size:13px; color:rgba(246,245,242,0.72);">
          Спектакль «${play.title}», ${show.dateLabel}, ${show.time}, мест: ${state.selectedSeats.length}, сумма: ${formatPrice(total)}
        </p>
        <p style="margin:0; font-size:13px; color:rgba(246,245,242,0.72);">
          Электронные билеты отправлены на <strong>${email}</strong> (${name}).
        </p>
      `;
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      const target = e.target;

      const closeBtn = target.closest('[data-close-modal]');
      if (closeBtn) {
        closeAllModals();
        return;
      }

      if (target.classList.contains('modal-backdrop')) {
        closeAllModals();
        return;
      }

      const seatBtn = target.closest('[data-seat-key]');
      if (seatBtn && !seatBtn.disabled) {
        const key = seatBtn.dataset.seatKey;
        const idx = state.selectedSeats.findIndex((s) => s.key === key);
        if (idx >= 0) {
          state.selectedSeats.splice(idx, 1);
        } else {
          state.selectedSeats.push({
            key,
            row: seatBtn.dataset.seatRow,
            num: seatBtn.dataset.seatNum,
            price: Number(seatBtn.dataset.seatPrice)
          });
        }
        renderHallMap();
        return;
      }

      const ticketTrigger = target.closest('[data-open-tickets], [data-check-seats]');
      if (ticketTrigger) {
        const id = ticketTrigger.dataset.openTickets || ticketTrigger.dataset.checkSeats;
        document.getElementById('detail-modal').hidden = true;
        openTicketModal(id);
        return;
      }

      const playTrigger = target.closest('[data-open-play]');
      if (playTrigger) {
        openPlayModal(playTrigger.dataset.openPlay);
        return;
      }

      const actorTrigger = target.closest('[data-open-actor]');
      if (actorTrigger) {
        openActorModal(actorTrigger.dataset.openActor);
        return;
      }

      const newsTrigger = target.closest('[data-open-news]');
      if (newsTrigger) {
        openNewsModal(newsTrigger.dataset.openNews);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    });
  }

  /* =========================================================
     INIT
     ========================================================= */
  function init() {
    renderHeroSchedule();
    renderPlaybill();
    renderRepertoire();
    renderTroupe();
    renderNews();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
