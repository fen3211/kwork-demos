/* =========================================================
   ТЕАТР «ДРАМА НА ЛИТЕЙНОМ» — Interactive Portal Prototype
   Playbill filters + bileter.ru Seat-Check + Linked Plays <-> Actors
   ========================================================= */

(() => {
  'use strict';

  const ACTORS = [
    {
      id: 'a1',
      name: 'Виктор Разумовский',
      initials: 'ВР',
      rank: 'Заслуженный артист РФ',
      sinceYear: 2008,
      bio: 'Ведущий мастер сцены. Окончил РГИСИ (курс В. Фильштинского). Лауреат премии «Золотой софит» за главные роли в классическом репертуаре.'
    },
    {
      id: 'a2',
      name: 'Анна Вересова',
      initials: 'АВ',
      rank: 'Ведущая актриса',
      sinceYear: 2014,
      bio: 'Актриса драматического и пластического театра. Исполнительница ключевых ролей в постановках Глеба Орлова и Марины Скворцовой.'
    },
    {
      id: 'a3',
      name: 'Дмитрий Корнилов',
      initials: 'ДК',
      rank: 'Народный артист РФ',
      sinceYear: 1996,
      bio: 'В труппе театра более 30 лет. Создал свыше 40 сценических образов от Чехова и Достоевского до современной европейской драматургии.'
    },
    {
      id: 'a4',
      name: 'Елена Соболева',
      initials: 'ЕС',
      rank: 'Заслуженная артистка РФ',
      sinceYear: 2004,
      bio: 'Ведущая актриса Основной и Малой сцен. Особое внимание уделяет камерным моноспектаклям и чеховскому репертуару.'
    },
    {
      id: 'a5',
      name: 'Никита Громов',
      initials: 'НГ',
      rank: 'Артист драмы',
      sinceYear: 2019,
      bio: 'Выпускник Мастерской С. Черкасского. Участник экспериментальных постановок Новой сцены и международных театральных фестивалей.'
    },
    {
      id: 'a6',
      name: 'Ольга Чернова',
      initials: 'ОЧ',
      rank: 'Артистка драмы',
      sinceYear: 2016,
      bio: 'Актриса широкого диапазона — от острохарактерной комедии до психологической драмы. Куратор читок современной пьесы.'
    },
    {
      id: 'a7',
      name: 'Сергей Белов',
      initials: 'СБ',
      rank: 'Ведущий мастер сцены',
      sinceYear: 2011,
      bio: 'Работает в театре с 2011 года. Известен ролями в постановках по произведениям Булгакова, Островского и Вампилова.'
    },
    {
      id: 'a8',
      name: 'Мария Кравцова',
      initials: 'МК',
      rank: 'Артистка драмы',
      sinceYear: 2021,
      bio: 'Молодая актриса труппы, выпускница СПбГАТИ. Занята в премьерных спектаклях сезона 2026/27.'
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
      duration: '2 ч 50 мин · 1 антракт',
      isPremiere: true,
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
      duration: '2 ч 30 мин · 1 антракт',
      isPremiere: false,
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
      age: '16+',
      duration: '2 ч 10 мин · без антракта',
      isPremiere: false,
      synopsis: 'Камерная история о случайном обмане, который оборачивается единственным честным разговором о семье и одиночестве.',
      cast: [
        { actorId: 'a3', role: 'Андрей Сарафанов' },
        { actorId: 'a5', role: 'Владимир Бусыгин' },
        { actorId: 'a7', role: 'Сильва' },
        { actorId: 'a6', role: 'Нина Сарафанова' }
      ]
    },
    {
      id: 'p4',
      title: 'Двенадцатая ночь',
      author: 'Уильям Шекспир',
      director: 'Павел Зубов',
      stage: 'Основная сцена',
      genre: 'Комедия',
      age: '16+',
      duration: '2 ч 40 мин · 1 антракт',
      isPremiere: false,
      synopsis: 'Лёгкая, музыкальная и ироничная комедия положений о двойниках, масках и внезапной любви при дворе Иллирии.',
      cast: [
        { actorId: 'a2', role: 'Виола / Цезарио' },
        { actorId: 'a7', role: 'Мальволио' },
        { actorId: 'a6', role: 'Оливия' },
        { actorId: 'a5', role: 'Герцог Орсино' }
      ]
    },
    {
      id: 'p5',
      title: 'Холодное сердце Невы',
      author: 'По мотивам прозы А. Белого',
      director: 'Глеб Орлов',
      stage: 'Новая сцена',
      genre: 'Эксперимент',
      age: '18+',
      duration: '1 ч 35 мин · без антракта',
      isPremiere: true,
      synopsis: 'Пластический и документальный спектакль о петербургском тумане, архитектуре начала XX века и голосах города.',
      cast: [
        { actorId: 'a5', role: 'Аполлон Аблеухов' },
        { actorId: 'a8', role: 'Софья Петровна' },
        { actorId: 'a1', role: 'Голос хроникёра' }
      ]
    },
    {
      id: 'p6',
      title: 'Волки и овцы',
      author: 'А. Н. Островский',
      director: 'Марина Скворцова',
      stage: 'Основная сцена',
      genre: 'Комедия',
      age: '12+',
      duration: '2 ч 45 мин · 1 антракт',
      isPremiere: false,
      synopsis: 'Остроумная классическая сатира о том, как тонкая интрига и поддельные векселя меняют расстановку сил в уездном обществе.',
      cast: [
        { actorId: 'a4', role: 'Меропия Мурзавецкая' },
        { actorId: 'a7', role: 'Василий Беркутов' },
        { actorId: 'a2', role: 'Глафира Алексеевна' },
        { actorId: 'a6', role: 'Евлампия Купавина' }
      ]
    },
    {
      id: 'p7',
      title: 'Кроткая',
      author: 'Ф. М. Достоевский',
      director: 'Игорь Тарасов',
      stage: 'Малая сцена',
      genre: 'Драма',
      age: '16+',
      duration: '1 ч 40 мин · без антракта',
      isPremiere: false,
      synopsis: 'Монолог-исповедь на расстоянии вытянутой руки от зрителя. Напряжённый дуэт двух артистов в замкнутом пространстве.',
      cast: [
        { actorId: 'a1', role: 'Закладчик' },
        { actorId: 'a8', role: 'Кроткая' }
      ]
    },
    {
      id: 'p8',
      title: 'Чайка. Репетиция',
      author: 'По пьесе А. П. Чехова',
      director: 'Павел Зубов',
      stage: 'Новая сцена',
      genre: 'Эксперимент',
      age: '16+',
      duration: '2 ч 05 мин · без антракта',
      isPremiere: true,
      synopsis: 'Взгляд на чеховскую пьесу через призму театрального закулисья: зритель присутствует на открытом разборе четвёртого акта.',
      cast: [
        { actorId: 'a4', role: 'Ирина Аркадина' },
        { actorId: 'a5', role: 'Константин Треплев' },
        { actorId: 'a2', role: 'Нина Заречная' },
        { actorId: 'a3', role: 'Евгений Дорн' }
      ]
    }
  ];

  const SHOWINGS = [
    { id: 's1', playId: 'p1', date: '12 декабря', weekday: 'СБ', time: '19:00', bucket: 'weekend', priceFrom: 1200, seatsLeft: 18, bileterId: 'BLT-90412' },
    { id: 's2', playId: 'p3', date: '13 декабря', weekday: 'ВС', time: '18:00', bucket: 'weekend', priceFrom: 900, seatsLeft: 6, bileterId: 'BLT-90415' },
    { id: 's3', playId: 'p5', date: '15 декабря', weekday: 'ВТ', time: '19:30', bucket: 'week', priceFrom: 1100, seatsLeft: 24, bileterId: 'BLT-90419' },
    { id: 's4', playId: 'p2', date: '16 декабря', weekday: 'СР', time: '19:00', bucket: 'week', priceFrom: 800, seatsLeft: 41, bileterId: 'BLT-90422' },
    { id: 's5', playId: 'p4', date: '18 декабря', weekday: 'ПТ', time: '19:00', bucket: 'week', priceFrom: 950, seatsLeft: 14, bileterId: 'BLT-90428' },
    { id: 's6', playId: 'p1', date: '19 декабря', weekday: 'СБ', time: '19:00', bucket: 'weekend', priceFrom: 1400, seatsLeft: 9, bileterId: 'BLT-90431' },
    { id: 's7', playId: 'p6', date: '20 декабря', weekday: 'ВС', time: '18:00', bucket: 'weekend', priceFrom: 850, seatsLeft: 32, bileterId: 'BLT-90435' },
    { id: 's8', playId: 'p7', date: '22 декабря', weekday: 'ВТ', time: '19:30', bucket: 'week', priceFrom: 1000, seatsLeft: 5, bileterId: 'BLT-90440' },
    { id: 's9', playId: 'p8', date: '25 декабря', weekday: 'ПТ', time: '19:30', bucket: 'week', priceFrom: 1200, seatsLeft: 16, bileterId: 'BLT-90444' },
    { id: 's10', playId: 'p1', date: '26 декабря', weekday: 'СБ', time: '19:00', bucket: 'weekend', priceFrom: 1500, seatsLeft: 11, bileterId: 'BLT-90449' }
  ];

  const NEWS = [
    {
      id: 'n1',
      date: '4 декабря 2026',
      title: 'Премьера «Маскарада» открывает зимнюю часть 94-го сезона',
      excerpt: 'Режиссёр Глеб Орлов представил обновлённую сценографию Основной сцены с живым камерным оркестром.',
      body: '12 декабря на Основной сцене состоится первый показ новой постановки лермонтовского «Маскарада». В спектакле заняты 18 артистов труппы, включая Виктора Разумовского и Анну Вересову. Билеты на декабрьскую серию уже доступны с мгновенной проверкой мест через bileter.ru.'
    },
    {
      id: 'n2',
      date: '28 ноября 2026',
      title: 'Полный архив из 52 спектаклей и 94 артистов перенесён на новый портал',
      excerpt: 'Запущена обновлённая цифровая база репертуара на Next.js с перекрёстными ссылками между ролями и показами.',
      body: 'Зрители теперь могут перейти от любой фамилии в программке к полной фильмографии и сценической биографии артиста, а также увидеть все ближайшие даты его выхода на сцену с актуальными ценами билетов.'
    },
    {
      id: 'n3',
      date: '19 ноября 2026',
      title: 'Гастроли Малой сцены в Москве и Екатеринбурге в феврале 2027 года',
      excerpt: 'В гастрольную афишу вошли спектакли «Старший сын» и «Кроткая» с участием Дмитрия Корнилова.',
      body: 'В начале февраля труппа Малой сцены отправится на десятидневные гастроли. В Петербурге показы этих спектаклей возобновятся с 18 февраля — предварительная продажа откроется в январе.'
    }
  ];

  const SECTORS = [
    { id: 'parter', name: 'Партер', price: 2400, rows: 5, cols: 8, busyPattern: [2, 3, 11, 12, 19, 20, 27, 28] },
    { id: 'amphi', name: 'Амфитеатр', price: 1800, rows: 4, cols: 8, busyPattern: [1, 5, 10, 14, 21, 22] },
    { id: 'bel', name: 'Бельэтаж', price: 1400, rows: 4, cols: 8, busyPattern: [4, 7, 12, 18, 25] },
    { id: 'loggia', name: 'Ложа Бенуар', price: 3200, rows: 2, cols: 6, busyPattern: [3, 4, 9] }
  ];

  /* ---------- State ---------- */
  const state = {
    dateFilter: 'all',
    stageFilter: 'all',
    genreFilter: 'all',
    catalogTab: 'plays',
    searchQuery: '',
    showAllPlays: false,
    showAllActors: false,
    activeShowingId: 's1',
    activeSectorId: 'parter',
    selectedSeats: [], // { key, label, price }
    entityHistory: []  // stack of { type: 'play'|'actor'|'news', id }
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const getPlay = (id) => PLAYS.find((p) => p.id === id);
  const getActor = (id) => ACTORS.find((a) => a.id === id);
  const getShowing = (id) => SHOWINGS.find((s) => s.id === id);

  function getActorPlays(actorId) {
    const result = [];
    PLAYS.forEach((play) => {
      play.cast.forEach((c) => {
        if (c.actorId === actorId) {
          result.push({ play, role: c.role });
        }
      });
    });
    return result;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    toast.setAttribute('aria-hidden', 'false');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
      toast.setAttribute('aria-hidden', 'true');
    }, 4200);
  }

  /* ---------- Render Hero Upcoming Strip ---------- */
  function renderHeroUpcoming() {
    const container = $('#heroUpcomingList');
    if (!container) return;
    const premiereShowings = SHOWINGS.filter((s) => s.playId === 'p1');
    container.innerHTML = premiereShowings
      .map((s) => `
        <div class="upcoming-item">
          <div class="upcoming-item__date">${s.date}, ${s.weekday} · ${s.time}</div>
          <div class="upcoming-item__seats">${s.seatsLeft} мест · от ${s.priceFrom} ₽</div>
          <button type="button" class="btn btn--outline btn--sm" data-open-seat="${s.id}">Выбрать места</button>
        </div>
      `)
      .join('');
  }

  /* ---------- Render Playbill ---------- */
  function renderPlaybill() {
    const list = $('#playbillList');
    const counter = $('#playbillCounter');
    if (!list) return;

    const filtered = SHOWINGS.filter((s) => {
      const play = getPlay(s.playId);
      if (!play) return false;
      if (state.dateFilter === 'week' && s.bucket !== 'week') return false;
      if (state.dateFilter === 'weekend' && s.bucket !== 'weekend') return false;
      if (state.dateFilter === 'premiere' && !play.isPremiere) return false;
      if (state.stageFilter !== 'all' && play.stage !== state.stageFilter) return false;
      if (state.genreFilter !== 'all' && play.genre !== state.genreFilter) return false;
      return true;
    });

    if (counter) {
      counter.textContent = `Показано ${filtered.length} из ${SHOWINGS.length} ближайших показов · В базе 52 спектакля`;
    }

    if (filtered.length === 0) {
      list.innerHTML = `
        <div class="playbill-empty">
          По выбранным фильтрам показов не найдено. Сбросьте фильтры, чтобы увидеть всю афишу декабря.
        </div>
      `;
      return;
    }

    list.innerHTML = filtered
      .map((s) => {
        const play = getPlay(s.playId);
        const lowClass = s.seatsLeft <= 10 ? 'playbill-avail--low' : '';
        const lowLabel = s.seatsLeft <= 10 ? `Осталось ${s.seatsLeft} мест` : `Свободно ${s.seatsLeft} мест`;
        return `
          <article class="playbill-row">
            <div class="playbill-date">
              <span class="playbill-date__day">${s.date}</span>
              <span class="playbill-date__time">${s.weekday} · ${s.time}</span>
            </div>

            <div class="playbill-info">
              <div class="playbill-info__title-row">
                <button type="button" class="playbill-title-btn" data-open-play="${play.id}">${play.title}</button>
                ${play.isPremiere ? '<span class="tag tag--accent">Премьера</span>' : ''}
              </div>
              <div class="playbill-info__meta">
                ${play.author} · Реж. ${play.director} · ${play.genre} · ${play.age}
              </div>
            </div>

            <div class="playbill-stage">${play.stage}</div>

            <div class="playbill-tickets">
              <span class="playbill-price">от ${s.priceFrom} ₽</span>
              <span class="playbill-avail ${lowClass}">${lowLabel}</span>
            </div>

            <div>
              <button type="button" class="btn btn--primary btn--sm" data-open-seat="${s.id}">
                Проверить места
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ---------- Render Linked Catalog (Plays & Actors) ---------- */
  function renderCatalog() {
    const q = state.searchQuery.trim().toLowerCase();

    // Plays
    const playsGrid = $('#playsGrid');
    if (playsGrid) {
      const matchedPlays = PLAYS.filter((p) => {
        if (!q) return true;
        const castNames = p.cast
          .map((c) => {
            const act = getActor(c.actorId);
            return `${act ? act.name : ''} ${c.role}`;
          })
          .join(' ')
          .toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.author.toLowerCase().includes(q) ||
          p.director.toLowerCase().includes(q) ||
          castNames.includes(q)
        );
      });

      const visiblePlays = state.showAllPlays || q ? matchedPlays : matchedPlays.slice(0, 6);

      if (visiblePlays.length === 0) {
        playsGrid.innerHTML = '<div class="playbill-empty">Спектакли по вашему запросу не найдены.</div>';
      } else {
        playsGrid.innerHTML = visiblePlays
          .map((p) => {
            const topCast = p.cast
              .slice(0, 3)
              .map((c) => {
                const act = getActor(c.actorId);
                return act
                  ? `<button type="button" class="inline-entity-link" data-open-actor="${act.id}">${act.name}</button>`
                  : '';
              })
              .filter(Boolean)
              .join(', ');
            const nextShowing = SHOWINGS.find((s) => s.playId === p.id);

            return `
              <article class="play-card">
                <div>
                  <div class="play-card__meta">
                    <span>${p.stage}</span>
                    <span>${p.genre} · ${p.age}</span>
                  </div>
                  <h3 class="play-card__title">${p.title}</h3>
                  <p class="play-card__author">${p.author} · Реж. ${p.director}</p>
                  <div class="play-card__cast">В ролях: ${topCast}</div>
                </div>
                <div class="play-card__actions">
                  <button type="button" class="btn btn--outline btn--sm" data-open-play="${p.id}">
                    Состав и роли
                  </button>
                  ${
                    nextShowing
                      ? `<button type="button" class="btn btn--primary btn--sm" data-open-seat="${nextShowing.id}">Билеты</button>`
                      : ''
                  }
                </div>
              </article>
            `;
          })
          .join('');
      }
    }

    // Actors
    const actorsGrid = $('#actorsGrid');
    if (actorsGrid) {
      const matchedActors = ACTORS.filter((a) => {
        if (!q) return true;
        const rolesText = getActorPlays(a.id)
          .map((item) => `${item.play.title} ${item.role}`)
          .join(' ')
          .toLowerCase();
        return (
          a.name.toLowerCase().includes(q) ||
          a.rank.toLowerCase().includes(q) ||
          rolesText.includes(q)
        );
      });

      const visibleActors = state.showAllActors || q ? matchedActors : matchedActors.slice(0, 8);

      if (visibleActors.length === 0) {
        actorsGrid.innerHTML = '<div class="playbill-empty">Артисты по вашему запросу не найдены.</div>';
      } else {
        actorsGrid.innerHTML = visibleActors
          .map((a) => {
            const roles = getActorPlays(a.id);
            const rolesPreview = roles
              .slice(0, 2)
              .map((r) => `«${r.play.title}» (${r.role})`)
              .join(' · ');

            return `
              <button type="button" class="actor-card" data-open-actor="${a.id}">
                <div class="actor-card__top">
                  <div class="actor-monogram" aria-hidden="true">${a.initials}</div>
                  <div>
                    <div class="actor-card__rank">${a.rank}</div>
                    <h3 class="actor-card__name">${a.name}</h3>
                  </div>
                </div>
                <div class="actor-card__roles">
                  Спектаклей в репертуаре: ${roles.length}<br>
                  <span>${rolesPreview || 'Занят в архивных постановках'}</span>
                </div>
              </button>
            `;
          })
          .join('');
      }
    }
  }

  function switchCatalogTab(tab) {
    state.catalogTab = tab;
    const tabPlays = $('#tabPlays');
    const tabActors = $('#tabActors');
    const panelPlays = $('#panelPlays');
    const panelActors = $('#panelActors');

    const isPlays = tab === 'plays';
    tabPlays.classList.toggle('is-active', isPlays);
    tabPlays.setAttribute('aria-selected', String(isPlays));
    tabActors.classList.toggle('is-active', !isPlays);
    tabActors.setAttribute('aria-selected', String(!isPlays));

    panelPlays.classList.toggle('is-hidden', !isPlays);
    panelActors.classList.toggle('is-hidden', isPlays);
  }

  /* ---------- Render News ---------- */
  function renderNews() {
    const grid = $('#newsGrid');
    if (!grid) return;
    grid.innerHTML = NEWS.map(
      (n) => `
      <article class="news-card">
        <div>
          <span class="news-card__date">${n.date}</span>
          <h3 class="news-card__title">${n.title}</h3>
          <p class="news-card__excerpt">${n.excerpt}</p>
        </div>
        <div>
          <button type="button" class="btn btn--outline btn--sm" data-open-news="${n.id}">Читать полностью</button>
        </div>
      </article>
    `
    ).join('');
  }

  /* ---------- Modal Helpers ---------- */
  function openModal(modalId) {
    const modal = $(`#${modalId}`);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalId) {
    const modal = $(`#${modalId}`);
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!$$('.modal.is-open').length) {
      document.body.style.overflow = '';
    }
  }

  /* ---------- bileter.ru Seat-Check Modal ---------- */
  function openSeatModal(showingId) {
    const showing = getShowing(showingId) || SHOWINGS[0];
    const play = getPlay(showing.playId);
    state.activeShowingId = showing.id;
    state.activeSectorId = SECTORS[0].id;
    state.selectedSeats = [];

    $('#seatModalTitle').textContent = play.title;
    $('#seatModalMeta').textContent = `${showing.date}, ${showing.weekday}, ${showing.time} · ${play.stage} · ID ${showing.bileterId}`;

    renderSectorTabs();
    renderSeatGrid();
    renderSeatSummary();
    openModal('seatModal');
  }

  function renderSectorTabs() {
    const container = $('#sectorTabs');
    container.innerHTML = SECTORS.map(
      (sec) => `
      <button
        type="button"
        class="sector-tab ${sec.id === state.activeSectorId ? 'is-active' : ''}"
        data-sector-id="${sec.id}"
      >
        ${sec.name} · ${sec.price} ₽
      </button>
    `
    ).join('');
  }

  function renderSeatGrid() {
    const sector = SECTORS.find((s) => s.id === state.activeSectorId) || SECTORS[0];
    const grid = $('#seatGrid');
    let html = '';

    for (let r = 1; r <= sector.rows; r++) {
      html += `<div class="seat-row"><span class="seat-row__label">Ряд ${r}</span>`;
      for (let c = 1; c <= sector.cols; c++) {
        const index = (r - 1) * sector.cols + c;
        const isBusy = sector.busyPattern.includes(index);
        const seatKey = `${sector.id}-${r}-${c}`;
        const isSelected = state.selectedSeats.some((s) => s.key === seatKey);

        html += `
          <button
            type="button"
            class="seat-btn ${isSelected ? 'is-selected' : ''}"
            data-seat-key="${seatKey}"
            data-row="${r}"
            data-col="${c}"
            ${isBusy ? 'disabled' : ''}
            aria-label="${sector.name}, ряд ${r}, место ${c}, ${sector.price} рублей"
          >${c}</button>
        `;
      }
      html += '</div>';
    }
    grid.innerHTML = html;
  }

  function renderSeatSummary() {
    const list = $('#selectedSeatsList');
    const countEl = $('#selectedCount');
    const totalEl = $('#selectedTotal');
    const proceedBtn = $('#proceedBileterBtn');

    if (state.selectedSeats.length === 0) {
      list.innerHTML = '<p class="seat-summary__empty">Нажмите на свободное место на схеме зала, чтобы добавить билет.</p>';
      countEl.textContent = '0';
      totalEl.textContent = '0 ₽';
      proceedBtn.disabled = true;
      return;
    }

    list.innerHTML = state.selectedSeats
      .map(
        (seat) => `
      <div class="selected-seat-item">
        <span>${seat.label}</span>
        <strong>${seat.price} ₽</strong>
      </div>
    `
      )
      .join('');

    const total = state.selectedSeats.reduce((acc, s) => acc + s.price, 0);
    countEl.textContent = String(state.selectedSeats.length);
    totalEl.textContent = `${total.toLocaleString('ru-RU')} ₽`;
    proceedBtn.disabled = false;
  }

  /* ---------- Linked Entity Modal (Play <-> Actor <-> News) ---------- */
  function openEntity(type, id, pushHistory = true) {
    if (pushHistory) {
      state.entityHistory.push({ type, id });
    }
    renderEntityModal(type, id);
    openModal('entityModal');
  }

  function renderEntityModal(type, id) {
    const kicker = $('#entityModalKicker');
    const title = $('#entityModalTitle');
    const body = $('#entityModalBody');
    const backBtn = $('#entityBackBtn');

    backBtn.classList.toggle('is-hidden', state.entityHistory.length <= 1);

    if (type === 'play') {
      const play = getPlay(id);
      if (!play) return;
      kicker.textContent = `${play.stage} · ${play.genre} · ${play.age}`;
      title.textContent = play.title;

      const showings = SHOWINGS.filter((s) => s.playId === play.id);
      const castHtml = play.cast
        .map((c) => {
          const actor = getActor(c.actorId);
          if (!actor) return '';
          return `
            <div class="entity-row">
              <span>${c.role}</span>
              <button type="button" class="inline-entity-link" data-open-actor="${actor.id}">
                ${actor.name} (профиль)
              </button>
            </div>
          `;
        })
        .join('');

      const showingsHtml = showings.length
        ? showings
            .map(
              (s) => `
            <div class="entity-row">
              <span>${s.date}, ${s.weekday} · ${s.time} (${s.seatsLeft} мест, от ${s.priceFrom} ₽)</span>
              <button type="button" class="btn btn--primary btn--sm" data-open-seat="${s.id}">Выбрать места</button>
            </div>
          `
            )
            .join('')
        : '<p class="seat-summary__empty">Ближайшие показы в следующем месяце.</p>';

      body.innerHTML = `
        <div class="entity-section">
          <p>${play.author} · Режиссёр: <strong>${play.director}</strong> · ${play.duration}</p>
          <p style="color: var(--text-muted);">${play.synopsis}</p>
        </div>
        <div class="entity-section">
          <h4>Действующие лица и исполнители (нажмите на артиста)</h4>
          <div class="entity-list">${castHtml}</div>
        </div>
        <div class="entity-section">
          <h4>Ближайшие показы · bileter.ru</h4>
          <div class="entity-list">${showingsHtml}</div>
        </div>
      `;
    } else if (type === 'actor') {
      const actor = getActor(id);
      if (!actor) return;
      kicker.textContent = `${actor.rank} · В труппе с ${actor.sinceYear} года`;
      title.textContent = actor.name;

      const roles = getActorPlays(actor.id);
      const rolesHtml = roles
        .map((r) => {
          const nextShowing = SHOWINGS.find((s) => s.playId === r.play.id);
          return `
            <div class="entity-row">
              <div>
                <button type="button" class="inline-entity-link" data-open-play="${r.play.id}">
                  <strong>${r.play.title}</strong>
                </button>
                <div style="font-size: 12px; color: var(--text-muted);">Роль: ${r.role} · ${r.play.stage}</div>
              </div>
              ${
                nextShowing
                  ? `<button type="button" class="btn btn--outline btn--sm" data-open-seat="${nextShowing.id}">Билеты (${nextShowing.date})</button>`
                  : ''
              }
            </div>
          `;
        })
        .join('');

      body.innerHTML = `
        <div class="entity-section">
          <p style="color: var(--text-muted);">${actor.bio}</p>
        </div>
        <div class="entity-section">
          <h4>Спектакли и роли в текущем репертуаре (${roles.length})</h4>
          <div class="entity-list">${rolesHtml}</div>
        </div>
      `;
    } else if (type === 'news') {
      const item = NEWS.find((n) => n.id === id);
      if (!item) return;
      kicker.textContent = `Пресс-служба · ${item.date}`;
      title.textContent = item.title;
      body.innerHTML = `
        <div class="entity-section">
          <p style="font-size: 16px; line-height: 1.7; color: var(--text-muted);">${item.body}</p>
        </div>
      `;
    }
  }

  /* ---------- Event Delegation & Init ---------- */
  function bindEvents() {
    // Date filter pills
    $('#dateFilterPills')?.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-date]');
      if (!pill) return;
      state.dateFilter = pill.dataset.date;
      $$('#dateFilterPills .pill').forEach((p) => p.classList.toggle('is-active', p === pill));
      renderPlaybill();
    });

    // Stage & Genre selects
    $('#stageFilter')?.addEventListener('change', (e) => {
      state.stageFilter = e.target.value;
      renderPlaybill();
    });

    $('#genreFilter')?.addEventListener('change', (e) => {
      state.genreFilter = e.target.value;
      renderPlaybill();
    });

    // Catalog tabs
    $$('[data-catalog-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchCatalogTab(btn.dataset.catalogTab));
    });

    // Nav jump links that also switch catalog tab
    $$('[data-tab-jump]').forEach((link) => {
      link.addEventListener('click', () => {
        switchCatalogTab(link.dataset.tabJump);
      });
    });

    // Catalog search
    $('#catalogSearch')?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderCatalog();
    });

    // Expand buttons
    $('#toggleAllPlaysBtn')?.addEventListener('click', (e) => {
      state.showAllPlays = !state.showAllPlays;
      e.target.textContent = state.showAllPlays ? 'Свернуть список' : 'Показать расширенный список';
      renderCatalog();
    });

    $('#toggleAllActorsBtn')?.addEventListener('click', (e) => {
      state.showAllActors = !state.showAllActors;
      e.target.textContent = state.showAllActors ? 'Свернуть состав' : 'Показать расширенный состав';
      renderCatalog();
    });

    // Header / Hero / Mobile Seat-Check buttons
    $('#heroBuyBtn')?.addEventListener('click', () => openSeatModal('s1'));
    $('#headerSeatCheckBtn')?.addEventListener('click', () => openSeatModal('s1'));
    $('#mobileSeatCheckBtn')?.addEventListener('click', () => {
      toggleMobileDrawer(false);
      openSeatModal('s1');
    });

    // Global delegated clicks for open-seat, open-play, open-actor, open-news, close-modal
    document.addEventListener('click', (e) => {
      const seatTrigger = e.target.closest('[data-open-seat]');
      if (seatTrigger) {
        closeModal('entityModal');
        openSeatModal(seatTrigger.dataset.openSeat);
        return;
      }

      const playTrigger = e.target.closest('[data-open-play]');
      if (playTrigger) {
        const isInsideEntity = Boolean(playTrigger.closest('#entityModal'));
        if (!isInsideEntity) state.entityHistory = [];
        openEntity('play', playTrigger.dataset.openPlay, true);
        return;
      }

      const actorTrigger = e.target.closest('[data-open-actor]');
      if (actorTrigger) {
        const isInsideEntity = Boolean(actorTrigger.closest('#entityModal'));
        if (!isInsideEntity) state.entityHistory = [];
        openEntity('actor', actorTrigger.dataset.openActor, true);
        return;
      }

      const newsTrigger = e.target.closest('[data-open-news]');
      if (newsTrigger) {
        state.entityHistory = [];
        openEntity('news', newsTrigger.dataset.openNews, true);
        return;
      }

      const closeTrigger = e.target.closest('[data-close-modal]');
      if (closeTrigger) {
        closeModal(closeTrigger.dataset.closeModal);
        return;
      }

      const sectorTab = e.target.closest('[data-sector-id]');
      if (sectorTab) {
        state.activeSectorId = sectorTab.dataset.sectorId;
        renderSectorTabs();
        renderSeatGrid();
        return;
      }

      const seatBtn = e.target.closest('[data-seat-key]');
      if (seatBtn && !seatBtn.disabled) {
        const key = seatBtn.dataset.seatKey;
        const sector = SECTORS.find((s) => s.id === state.activeSectorId);
        const existingIdx = state.selectedSeats.findIndex((s) => s.key === key);
        if (existingIdx >= 0) {
          state.selectedSeats.splice(existingIdx, 1);
        } else {
          if (state.selectedSeats.length >= 6) {
            showToast('В одном заказе bileter.ru можно выбрать не более 6 билетов.');
            return;
          }
          state.selectedSeats.push({
            key,
            label: `${sector.name}, ряд ${seatBtn.dataset.row}, место ${seatBtn.dataset.col}`,
            price: sector.price
          });
        }
        renderSeatGrid();
        renderSeatSummary();
      }
    });

    // Entity modal back button
    $('#entityBackBtn')?.addEventListener('click', () => {
      if (state.entityHistory.length <= 1) return;
      state.entityHistory.pop();
      const prev = state.entityHistory[state.entityHistory.length - 1];
      renderEntityModal(prev.type, prev.id);
    });

    // Proceed to bileter.ru checkout
    $('#proceedBileterBtn')?.addEventListener('click', () => {
      const showing = getShowing(state.activeShowingId);
      const total = state.selectedSeats.reduce((acc, s) => acc + s.price, 0);
      closeModal('seatModal');
      showToast(
        `Бронь ${showing.bileterId}: ${state.selectedSeats.length} бил. на ${total.toLocaleString('ru-RU')} ₽ передана в кассу bileter.ru`
      );
    });

    // Mobile drawer
    const burgerBtn = $('#burgerBtn');
    const drawer = $('#mobileDrawer');
    const drawerClose = $('#mobileDrawerClose');
    const drawerBackdrop = $('#mobileDrawerBackdrop');

    function toggleMobileDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      burgerBtn?.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    burgerBtn?.addEventListener('click', () => toggleMobileDrawer(true));
    drawerClose?.addEventListener('click', () => toggleMobileDrawer(false));
    drawerBackdrop?.addEventListener('click', () => toggleMobileDrawer(false));
    $$('.mobile-nav__link').forEach((link) => {
      link.addEventListener('click', () => toggleMobileDrawer(false));
    });

    // Escape key closes modals & drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('seatModal');
        closeModal('entityModal');
        toggleMobileDrawer(false);
      }
    });
  }

  function init() {
    renderHeroUpcoming();
    renderPlaybill();
    renderCatalog();
    renderNews();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
