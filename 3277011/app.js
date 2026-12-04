(() => {
  'use strict';

  const ACTORS = [
    {
      id: 'a1',
      name: 'Виктор Разумовский',
      rank: 'Заслуженный артист РФ',
      sinceYear: 2008,
      bio: 'Окончил РГИСИ, курс В. Фильштинского. Лауреат премии «Золотой софит».'
    },
    {
      id: 'a2',
      name: 'Анна Вересова',
      rank: 'Ведущая актриса',
      sinceYear: 2014,
      bio: 'Актриса драматического и пластического театра, занята на Основной сцене.'
    },
    {
      id: 'a3',
      name: 'Дмитрий Корнилов',
      rank: 'Народный артист РФ',
      sinceYear: 1996,
      bio: 'В труппе театра с 1996 года. Классический и современный репертуар.'
    },
    {
      id: 'a4',
      name: 'Елена Соболева',
      rank: 'Заслуженная артистка РФ',
      sinceYear: 2004,
      bio: 'Ведущая актриса Основной и Малой сцен, автор камерных моноспектаклей.'
    },
    {
      id: 'a5',
      name: 'Никита Громов',
      rank: 'Артист драмы',
      sinceYear: 2019,
      bio: 'Выпускник Мастерской С. Черкасского, участник постановок Новой сцены.'
    },
    {
      id: 'a6',
      name: 'Ольга Чернова',
      rank: 'Ведущая актриса',
      sinceYear: 2016,
      bio: 'Актриса психологической драмы и комедии, куратор читок современной пьесы.'
    },
    {
      id: 'a7',
      name: 'Сергей Белов',
      rank: 'Ведущий мастер сцены',
      sinceYear: 2011,
      bio: 'Работает в театре с 2011 года. Главные роли в постановках по Островскому и Вампилову.'
    },
    {
      id: 'a8',
      name: 'Мария Кравцова',
      rank: 'Артистка драмы',
      sinceYear: 2021,
      bio: 'Выпускница РГИСИ, участница премьерных постановок текущего сезона.'
    }
  ];

  const PLAYS = [
    {
      id: 'p1',
      title: 'Маскарад',
      author: 'М. Ю. Лермонтов',
      director: 'Глеб Орлов',
      stage: 'Основная сцена',
      age: '16+',
      duration: '2 ч 50 мин',
      isPremiere: true,
      image: './img/hero.png',
      synopsis: 'Петербургская трагедия о гордыне и цене ложного слова с живым камерным оркестром.',
      cast: [
        { actorId: 'a1', role: 'Евгений Арбенин' },
        { actorId: 'a2', role: 'Нина' },
        { actorId: 'a5', role: 'Князь Звездич' },
        { actorId: 'a3', role: 'Неизвестный' }
      ]
    },
    {
      id: 'p2',
      title: 'Вишнёвый сад',
      author: 'А. П. Чехов',
      director: 'Марина Скворцова',
      stage: 'Основная сцена',
      age: '12+',
      duration: '2 ч 30 мин',
      isPremiere: false,
      image: './img/stage-3.jpg',
      synopsis: 'Психологический разбор прощания с уходящей эпохой без пафоса и ностальгии.',
      cast: [
        { actorId: 'a4', role: 'Любовь Раневская' },
        { actorId: 'a1', role: 'Ермолай Лопахин' },
        { actorId: 'a3', role: 'Леонид Гаев' },
        { actorId: 'a8', role: 'Аня' }
      ]
    },
    {
      id: 'p3',
      title: 'Голоса города N',
      author: 'Документальная пьеса',
      director: 'Кира Лебедева',
      stage: 'Новая сцена',
      age: '18+',
      duration: '1 ч 35 мин',
      isPremiere: true,
      image: './img/stage-2.jpg',
      synopsis: 'Вербатим и живой саунд по дневникам и письмам жителей Литейной части.',
      cast: [
        { actorId: 'a2', role: 'Голос Первый' },
        { actorId: 'a8', role: 'Архивариус' },
        { actorId: 'a5', role: 'Хроникёр' }
      ]
    },
    {
      id: 'p4',
      title: 'Старший сын',
      author: 'А. В. Вампилов',
      director: 'Игорь Тарасов',
      stage: 'Малая сцена',
      age: '12+',
      duration: '2 ч 15 мин',
      isPremiere: false,
      image: './img/hero.png',
      synopsis: 'Камерная история о случайном обмане, который становится способом обрести дом.',
      cast: [
        { actorId: 'a3', role: 'Андрей Сарафанов' },
        { actorId: 'a5', role: 'Владимир Бусыгин' },
        { actorId: 'a6', role: 'Нина' },
        { actorId: 'a7', role: 'Сильва' }
      ]
    },
    {
      id: 'p5',
      title: 'Ревизор. Протокол',
      author: 'Н. В. Гоголь',
      director: 'Глеб Орлов',
      stage: 'Основная сцена',
      age: '16+',
      duration: '2 ч 40 мин',
      isPremiere: true,
      image: './img/stage-3.jpg',
      synopsis: 'Сатира в эстетике чёрного кабинета и судебного заседания.',
      cast: [
        { actorId: 'a7', role: 'Городничий' },
        { actorId: 'a5', role: 'Хлестаков' },
        { actorId: 'a6', role: 'Анна Андреевна' }
      ]
    },
    {
      id: 'p6',
      title: 'Бешеные деньги',
      author: 'А. Н. Островский',
      director: 'Марина Скворцова',
      stage: 'Малая сцена',
      age: '16+',
      duration: '2 ч 20 мин',
      isPremiere: false,
      image: './img/stage-2.jpg',
      synopsis: 'Хроника светских иллюзий, кредитов и расчётливых браков в современном Петербурге.',
      cast: [
        { actorId: 'a2', role: 'Лидия Чебоксарова' },
        { actorId: 'a7', role: 'Савва Васильков' },
        { actorId: 'a4', role: 'Надежда Чебоксарова' }
      ]
    }
  ];

  const SHOWS = [
    { id: 's1', playId: 'p1', dateLabel: '04 дек', dayName: 'Пт', dayGroup: 'today', time: '19:00', seatsLeft: 14, minPrice: 1800 },
    { id: 's2', playId: 'p3', dateLabel: '04 дек', dayName: 'Пт', dayGroup: 'today', time: '20:00', seatsLeft: 6, minPrice: 1500 },
    { id: 's3', playId: 'p5', dateLabel: '05 дек', dayName: 'Сб', dayGroup: 'tomorrow', time: '18:00', seatsLeft: 28, minPrice: 1800 },
    { id: 's4', playId: 'p4', dateLabel: '05 дек', dayName: 'Сб', dayGroup: 'tomorrow', time: '19:30', seatsLeft: 9, minPrice: 1600 },
    { id: 's5', playId: 'p2', dateLabel: '06 дек', dayName: 'Вс', dayGroup: 'weekend', time: '18:00', seatsLeft: 32, minPrice: 1800 },
    { id: 's6', playId: 'p6', dateLabel: '06 дек', dayName: 'Вс', dayGroup: 'weekend', time: '19:00', seatsLeft: 0, minPrice: 1600 }
  ];

  const state = {
    heroDay: 'today',
    playbillDay: 'all',
    playbillStage: 'all',
    searchQuery: '',
    activeShowId: null,
    selectedSeats: []
  };

  const getPlay = (id) => PLAYS.find((p) => p.id === id);
  const getActor = (id) => ACTORS.find((a) => a.id === id);
  const getShow = (id) => SHOWS.find((s) => s.id === id);
  const formatPrice = (n) => `${n.toLocaleString('ru-RU')} ₽`;

  function heatClass(seatsLeft) {
    if (seatsLeft === 0) return 'heat-fill--zero';
    if (seatsLeft <= 10) return 'heat-fill--low';
    if (seatsLeft <= 20) return 'heat-fill--mid';
    return 'heat-fill--high';
  }

  function heatPercent(seatsLeft) {
    return Math.min(100, Math.round((seatsLeft / 36) * 100));
  }

  function renderHeroShows() {
    const container = document.getElementById('hero-shows');
    if (!container) return;

    const shows = SHOWS.filter((s) => s.dayGroup === state.heroDay).slice(0, 2);
    container.innerHTML = shows.map((show) => {
      const play = getPlay(show.playId);
      const disabled = show.seatsLeft === 0 ? 'disabled' : '';
      const btnText = show.seatsLeft === 0 ? 'Мест нет' : `от ${formatPrice(show.minPrice)}`;
      return `
        <div class="hero-show-row">
          <span class="hero-show-time figure">${show.time}</span>
          <div>
            <button type="button" class="hero-show-title" data-open-play="${play.id}">${play.title}</button>
            <div class="hero-show-meta">${play.stage}, ${play.age}</div>
          </div>
          <button type="button" class="btn btn--ghost btn--sm" data-open-tickets="${show.id}" ${disabled}>${btnText}</button>
        </div>
      `;
    }).join('');
  }

  function renderPlaybill() {
    const container = document.getElementById('playbill-rows');
    const countEl = document.getElementById('playbill-count');
    if (!container) return;

    const q = state.searchQuery.trim().toLowerCase();
    const filtered = SHOWS.filter((show) => {
      const play = getPlay(show.playId);
      if (!play) return false;
      if (state.playbillDay === 'premiere' && !play.isPremiere) return false;
      if (state.playbillDay !== 'all' && state.playbillDay !== 'premiere' && show.dayGroup !== state.playbillDay) return false;
      if (state.playbillStage !== 'all' && play.stage !== state.playbillStage) return false;
      if (q) {
        const castNames = play.cast.map((c) => getActor(c.actorId)?.name || '').join(' ');
        const hay = `${play.title} ${play.author} ${play.director} ${play.stage} ${castNames}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (countEl) {
      countEl.textContent = `Показано ${filtered.length} из ${SHOWS.length} показов, касса bileter.ru`;
    }

    if (!filtered.length) {
      container.innerHTML = '<p class="empty-state">По выбранным фильтрам показы не найдены.</p>';
      return;
    }

    container.innerHTML = filtered.map((show) => {
      const play = getPlay(show.playId);
      const soldOut = show.seatsLeft === 0;
      const seatLabel = soldOut ? 'Аншлаг, 0 мест' : `Свободно мест: ${show.seatsLeft}`;
      const btnText = soldOut ? 'Мест нет' : `Билеты от ${formatPrice(show.minPrice)}`;
      return `
        <article class="playbill-row">
          <div>
            <span class="pb-date figure">${show.dateLabel}</span>
            <span class="pb-time">${show.dayName}, ${show.time}</span>
          </div>
          <div>
            <button type="button" class="pb-title-btn" data-open-play="${play.id}">${play.title}</button>
            <p class="pb-meta">${play.author}, ${play.stage}, ${play.age}${play.isPremiere ? ', Премьера' : ''}</p>
          </div>
          <div class="pb-seats">
            <span class="pb-seats-label">${seatLabel}</span>
            <div class="heat-bar" aria-hidden="true">
              <div class="heat-fill ${heatClass(show.seatsLeft)}" style="width: ${heatPercent(show.seatsLeft)}%"></div>
            </div>
          </div>
          <div>
            <button type="button" class="btn btn--primary btn--sm" data-open-tickets="${show.id}" ${soldOut ? 'disabled' : ''}>${btnText}</button>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderRepertoire() {
    const container = document.getElementById('repertoire-grid');
    if (!container) return;

    const featured = PLAYS.slice(0, 3);
    container.innerHTML = featured.map((play) => {
      const chips = play.cast.slice(0, 3).map((c) => {
        const actor = getActor(c.actorId);
        if (!actor) return '';
        return `<button type="button" class="actor-chip" data-open-actor="${actor.id}">${actor.name}</button>`;
      }).join('');
      return `
        <article class="rep-item">
          <div class="rep-photo" data-slot="play-${play.id}" data-alt="${play.title}">
            <img src="${play.image}" alt="${play.title}, ${play.stage}">
          </div>
          <div>
            <button type="button" class="rep-title-btn" data-open-play="${play.id}">${play.title}</button>
            <p class="rep-meta">${play.author}, ${play.stage}, ${play.duration}</p>
          </div>
          <div class="rep-cast">${chips}</div>
        </article>
      `;
    }).join('');
  }

  function renderTroupe() {
    const container = document.getElementById('troupe-rows');
    if (!container) return;

    container.innerHTML = ACTORS.map((actor) => `
      <div class="troupe-row">
        <button type="button" class="troupe-name-btn" data-open-actor="${actor.id}">${actor.name}</button>
        <span class="troupe-rank">${actor.rank}, с ${actor.sinceYear}</span>
      </div>
    `).join('');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal').forEach((m) => {
      m.hidden = true;
    });
  }

  function openModal(id) {
    closeAllModals();
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
  }

  function openPlayModal(playId) {
    const play = getPlay(playId);
    if (!play) return;

    document.getElementById('play-modal-title').textContent = play.title;
    const shows = SHOWS.filter((s) => s.playId === play.id);
    const castHtml = play.cast.map((c) => {
      const actor = getActor(c.actorId);
      if (!actor) return '';
      return `
        <div class="modal-list-row">
          <button type="button" class="link-btn" data-open-actor="${actor.id}">${actor.name}</button>
          <span class="section-note">${c.role}</span>
        </div>
      `;
    }).join('');

    const showsHtml = shows.map((s) => `
      <div class="modal-list-row">
        <span>${s.dateLabel}, ${s.time}</span>
        <button type="button" class="btn btn--primary btn--sm" data-open-tickets="${s.id}" ${s.seatsLeft === 0 ? 'disabled' : ''}>
          ${s.seatsLeft === 0 ? 'Мест нет' : `Места от ${formatPrice(s.minPrice)}`}
        </button>
      </div>
    `).join('');

    document.getElementById('play-modal-body').innerHTML = `
      <p class="section-note">${play.author}, реж. ${play.director}, ${play.stage}, ${play.duration}</p>
      <p>${play.synopsis}</p>
      <div class="modal-list">${castHtml}</div>
      <div class="modal-list">${showsHtml}</div>
    `;
    openModal('play-modal');
  }

  function openActorModal(actorId) {
    const actor = getActor(actorId);
    if (!actor) return;

    document.getElementById('actor-modal-title').textContent = actor.name;
    const roles = PLAYS.flatMap((play) =>
      play.cast
        .filter((c) => c.actorId === actor.id)
        .map((c) => ({ play, role: c.role }))
    );

    const rolesHtml = roles.map((item) => `
      <div class="modal-list-row">
        <button type="button" class="link-btn" data-open-play="${item.play.id}">${item.play.title}</button>
        <span class="section-note">${item.role}</span>
      </div>
    `).join('');

    document.getElementById('actor-modal-body').innerHTML = `
      <p class="section-note">${actor.rank}, в труппе с ${actor.sinceYear} года</p>
      <p>${actor.bio}</p>
      <div class="modal-list">${rolesHtml}</div>
    `;
    openModal('actor-modal');
  }

  function renderTicketBody() {
    const show = getShow(state.activeShowId);
    if (!show) return;
    const play = getPlay(show.playId);

    document.getElementById('ticket-modal-sub').textContent = `${play.title}, ${show.dateLabel} в ${show.time}, ${play.stage}`;

    const seats = Array.from({ length: 16 }, (_, idx) => {
      const seatNum = idx + 1;
      const occupied = (idx + show.seatsLeft) % 5 === 0 || show.seatsLeft === 0;
      const selected = state.selectedSeats.includes(seatNum);
      const price = seatNum <= 8 ? show.minPrice + 600 : show.minPrice;
      return `
        <button
          type="button"
          class="seat-btn ${selected ? 'is-selected' : ''}"
          data-seat="${seatNum}"
          data-price="${price}"
          ${occupied ? 'disabled' : ''}
        >Р${seatNum <= 8 ? 1 : 2} М${seatNum}</button>
      `;
    }).join('');

    const total = state.selectedSeats.reduce((sum, seatNum) => {
      return sum + (seatNum <= 8 ? show.minPrice + 600 : show.minPrice);
    }, 0);

    const bileterUrl = `https://www.bileter.ru/afisha?q=${encodeURIComponent(play.title)}`;

    document.getElementById('ticket-modal-body').innerHTML = `
      <p class="section-note">Выберите места на схеме партера для перехода к оплате на bileter.ru.</p>
      <div class="seat-grid">${seats}</div>
      <div class="seat-summary">
        <div>
          <span class="section-note">Выбрано мест: ${state.selectedSeats.length}</span>
          <div class="figure" style="font-size: var(--text-xl)">${total ? formatPrice(total) : 'Выберите место'}</div>
        </div>
        <a href="${bileterUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
          Перейти на bileter.ru
        </a>
      </div>
    `;
  }

  function openTicketModal(showId) {
    state.activeShowId = showId;
    state.selectedSeats = [];
    renderTicketBody();
    openModal('ticket-modal');
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const heroDayBtn = target.closest('[data-hero-day]');
    if (heroDayBtn) {
      state.heroDay = heroDayBtn.getAttribute('data-hero-day');
      document.querySelectorAll('[data-hero-day]').forEach((b) => {
        const active = b === heroDayBtn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderHeroShows();
      return;
    }

    const dayBtn = target.closest('[data-day]');
    if (dayBtn) {
      state.playbillDay = dayBtn.getAttribute('data-day');
      document.querySelectorAll('[data-day]').forEach((b) => b.classList.toggle('is-active', b === dayBtn));
      renderPlaybill();
      return;
    }

    const stageBtn = target.closest('[data-stage]');
    if (stageBtn) {
      state.playbillStage = stageBtn.getAttribute('data-stage');
      document.querySelectorAll('[data-stage]').forEach((b) => b.classList.toggle('is-active', b === stageBtn));
      renderPlaybill();
      return;
    }

    const playBtn = target.closest('[data-open-play]');
    if (playBtn) {
      openPlayModal(playBtn.getAttribute('data-open-play'));
      return;
    }

    const actorBtn = target.closest('[data-open-actor]');
    if (actorBtn) {
      openActorModal(actorBtn.getAttribute('data-open-actor'));
      return;
    }

    const ticketBtn = target.closest('[data-open-tickets]');
    if (ticketBtn) {
      openTicketModal(ticketBtn.getAttribute('data-open-tickets'));
      return;
    }

    const seatBtn = target.closest('[data-seat]');
    if (seatBtn) {
      const seatNum = Number(seatBtn.getAttribute('data-seat'));
      if (state.selectedSeats.includes(seatNum)) {
        state.selectedSeats = state.selectedSeats.filter((s) => s !== seatNum);
      } else {
        state.selectedSeats.push(seatNum);
      }
      renderTicketBody();
      return;
    }

    if (target.closest('[data-close-modal]')) {
      closeAllModals();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  const searchForm = document.getElementById('nav-search-form');
  const searchInput = document.getElementById('nav-search-input');
  if (searchForm && searchInput) {
    searchInput.addEventListener('input', () => {
      state.searchQuery = searchInput.value;
      renderPlaybill();
    });
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.searchQuery = searchInput.value;
      renderPlaybill();
      document.getElementById('playbill')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  renderHeroShows();
  renderPlaybill();
  renderRepertoire();
  renderTroupe();
})();
