(() => {
  const CATALOG_DATA = {
    windows: {
      title: 'Окна',
      desc: 'Металлопластиковые окна для квартир и частных домов на профиле Rehau с двухкамерным или энергосберегающим стеклопакетом.',
      img: './img/hero.png',
      alt: 'Светлая комната с пластиковыми окнами Rehau'
    },
    balcony: {
      title: 'Балконы и лоджии',
      desc: 'Тёплое и холодное остекление балконов, выносное остекление, утепление и внутренняя отделка откосов.',
      img: './img/balcony.jpg',
      alt: 'Остекление лоджии и выход на балкон'
    },
    doors: {
      title: 'Двери и перегородки',
      desc: 'Балконные, входные и офисные двери из ПВХ и алюминиевого профиля со штульповым открыванием и усиленными петлями.',
      img: './img/hero.png',
      alt: 'Стеклянные двери и светопрозрачные перегородки'
    },
    houses: {
      title: 'Дома, террасы, фасады',
      desc: 'Панорамное остекление коттеджей, веранд и террас, портальные раздвижные системы с низким порогом.',
      img: './img/facade.jpg',
      alt: 'Панорамное остекление фасада частного дома'
    },
    repair: {
      title: 'Ремонт окон',
      desc: 'Регулировка фурнитуры, замена уплотнителя, устранение продувания, замена стеклопакетов и установка детских замков.',
      img: './img/hero.png',
      alt: 'Сервис и регулировка оконных створок'
    },
    blinds: {
      title: 'Жалюзи',
      desc: 'Горизонтальные, вертикальные и рулонные шторы под точный размер створки с креплением без сверления рамы.',
      img: './img/balcony.jpg',
      alt: 'Оформление оконных проёмов рулонными шторами'
    },
    b2b: {
      title: 'Юрлицам',
      desc: 'Остекление коммерческих помещений, магазинов и офисов в Йошкар-Оле по договору с закрывающими документами.',
      img: './img/facade.jpg',
      alt: 'Остекление коммерческого фасада и входной группы'
    }
  };

  /* 2-level catalog dropdown & mobile menu */
  const menuBtn = document.getElementById('catalog-menu-btn');
  const dropdown = document.getElementById('catalog-dropdown');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  function setDropdown(open) {
    if (!menuBtn || !dropdown) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    dropdown.hidden = !open;
  }

  if (menuBtn && dropdown) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDropdown(dropdown.hidden);
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.hidden && !dropdown.contains(e.target) && e.target !== menuBtn) {
        setDropdown(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDropdown(false);
      }
    });
  }

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute('aria-expanded', String(open));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 7-section interactive catalog switcher */
  const catalogTabs = Array.from(document.querySelectorAll('.catalog-tab'));
  const catalogTitle = document.getElementById('catalog-title');
  const catalogDesc = document.getElementById('catalog-desc');
  const catalogSlot = document.querySelector('[data-slot="catalog-main"]');

  function selectCategory(key) {
    const item = CATALOG_DATA[key];
    if (!item) return;

    catalogTabs.forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.tab === key));
    });

    if (catalogTitle) catalogTitle.textContent = item.title;
    if (catalogDesc) catalogDesc.textContent = item.desc;

    if (catalogSlot) {
      let img = catalogSlot.querySelector('img');
      if (!img) {
        img = document.createElement('img');
        catalogSlot.prepend(img);
      }
      img.src = item.img;
      img.alt = item.alt;
    }
  }

  catalogTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectCategory(tab.dataset.tab));
  });

  document.querySelectorAll('[data-select-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      selectCategory(link.dataset.selectCat);
      setDropdown(false);
    });
  });

  /* Step-by-step interactive quiz & measurer booking */
  const stepNames = {
    1: 'Объект остекления',
    2: 'Выбор профиля Rehau',
    3: 'Контакты для замера'
  };
  const stepPanels = Array.from(document.querySelectorAll('[data-quiz-step]'));
  const stepLabel = document.getElementById('quiz-step-label');
  const stepName = document.getElementById('quiz-step-name');
  const summaryEl = document.getElementById('quiz-summary');
  const form = document.getElementById('booking-form');
  const statusEl = document.getElementById('form-status');

  const quizState = {
    step: 1,
    object: 'Квартира',
    profile: 'Rehau Blitz'
  };

  function renderQuizStep(nextStep) {
    quizState.step = nextStep;
    stepPanels.forEach((panel) => {
      panel.hidden = Number(panel.dataset.quizStep) !== nextStep;
    });
    if (stepLabel) stepLabel.textContent = `Шаг ${nextStep} из 3`;
    if (stepName) stepName.textContent = stepNames[nextStep] || '';
    if (summaryEl) {
      summaryEl.textContent = `Выбрано: ${quizState.object}, профиль ${quizState.profile}`;
    }
  }

  document.querySelectorAll('[data-quiz-obj]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizState.object = btn.dataset.quizObj;
      document.querySelectorAll('[data-quiz-obj]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  });

  document.querySelectorAll('[data-quiz-prof]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizState.profile = btn.dataset.quizProf;
      document.querySelectorAll('[data-quiz-prof]').forEach((b) => {
        b.setAttribute('aria-pressed', String(b === btn));
      });
    });
  });

  document.getElementById('quiz-next-1')?.addEventListener('click', () => renderQuizStep(2));
  document.getElementById('quiz-prev-2')?.addEventListener('click', () => renderQuizStep(1));
  document.getElementById('quiz-next-2')?.addEventListener('click', () => renderQuizStep(3));
  document.getElementById('quiz-prev-3')?.addEventListener('click', () => renderQuizStep(2));

  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('client-name');
      const phoneInput = document.getElementById('client-phone');
      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';

      if (!name || phone.replace(/\D/g, '').length < 6) {
        statusEl.className = 'form-status form-status--error';
        statusEl.textContent = 'Укажите имя и корректный номер телефона для связи.';
        return;
      }

      statusEl.className = 'form-status';
      statusEl.textContent = `Заявка подготовлена: ${quizState.object}, ${quizState.profile}. Свяжемся по номеру ${phone}.`;
      form.reset();
    });
  }

  /* Subtle Refract glass prism light on Hero canvas */
  const canvas = document.getElementById('refract-light');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let visible = true;

    function drawLight(timeMs) {
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const t = reduced ? 0 : (timeMs * 0.00008);
      const drift = Math.sin(t) * w * 0.04;

      const bands = [
        { x: w * 0.56 + drift, width: w * 0.22, color: 'rgba(130, 210, 235, 0.16)' },
        { x: w * 0.72 + drift * 0.7, width: w * 0.18, color: 'rgba(255, 226, 178, 0.14)' },
        { x: w * 0.84 + drift * 0.5, width: w * 0.16, color: 'rgba(170, 195, 250, 0.14)' }
      ];

      bands.forEach((b) => {
        ctx.save();
        ctx.translate(b.x, h * 0.5);
        ctx.rotate(-0.26);
        const grad = ctx.createLinearGradient(-b.width * 0.5, 0, b.width * 0.5, 0);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        grad.addColorStop(0.5, b.color);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(-b.width * 0.5, -h, b.width, h * 2);
        ctx.restore();
      });
    }

    function loop(now) {
      if (!visible) return;
      drawLight(now);
      if (!reduced) {
        rafId = requestAnimationFrame(loop);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
      if (visible && !reduced) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(rafId);
      }
    });

    observer.observe(canvas);
    window.addEventListener('resize', () => drawLight(performance.now()), { passive: true });
    drawLight(0);
  }
})();
