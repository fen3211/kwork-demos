(() => {
  'use strict';

  const CATALOG_DATA = {
    windows: {
      title: 'Окна',
      summary: 'Профили Rehau Blitz, Grazio, Delight',
      desc: 'Металлопластиковые окна для квартир и частных домов на профиле Rehau с двухкамерным или энергосберегающим стеклопакетом.',
      img: './img/hero.png',
      alt: 'Установленное окно OKHA LUMEN в интерьере'
    },
    balcony: {
      title: 'Балконы и лоджии',
      summary: 'Тёплое и холодное остекление, отделка',
      desc: 'Комплексное остекление балконов и лоджий с выносом, утеплением парапета и герметичной установкой откосов.',
      img: './img/balcony.jpg',
      alt: 'Остекление балкона и лоджии в Йошкар-Оле'
    },
    doors: {
      title: 'Двери и перегородки',
      summary: 'Входные, балконные и офисные группы',
      desc: 'Усиленный дверной профиль с многозапорными замками, алюминиевым порогом и доводчиками для жилых и коммерческих входных групп.',
      img: './img/hero.png',
      alt: 'Балконные и входные двери ПВХ'
    },
    houses: {
      title: 'Дома, террасы, фасады',
      summary: 'Портальные системы и панорамные проёмы',
      desc: 'Тёплое панорамное остекление коттеджей, раздвижные выходы на террасу и конструкции под нестандартные проёмы.',
      img: './img/facade.jpg',
      alt: 'Панорамное остекление фасада и террасы'
    },
    repair: {
      title: 'Ремонт окон',
      summary: 'Регулировка, уплотнители, стеклопакеты',
      desc: 'Восстановление герметичности створок, замена уплотнительной резины, ремонт фурнитуры и замена повреждённых стеклопакетов.',
      img: './img/hero.png',
      alt: 'Сервисный ремонт и регулировка окон'
    },
    blinds: {
      title: 'Жалюзи',
      summary: 'Рулонные шторы, горизонтальные и вертикальные',
      desc: 'Изготовление и монтаж солнцезащитных систем точно под размер створки без сверления основного профиля.',
      img: './img/balcony.jpg',
      alt: 'Рулонные шторы и жалюзи на окна'
    },
    b2b: {
      title: 'Юрлицам',
      summary: 'Договор, закрывающие документы, монтаж по графику',
      desc: 'Остекление офисов, торговых помещений и объектов застройки в Йошкар-Оле с работой по безналичному расчёту.',
      img: './img/facade.jpg',
      alt: 'Остекление коммерческих объектов'
    }
  };

  /* 1. Vantage Point-Cloud Canvas (window frame object scan) */
  function initVantageCloud() {
    const canvas = document.getElementById('vantage-cloud');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const colLo = styles.getPropertyValue('--point-lo').trim() || 'oklch(42% 0.04 245)';
    const colMid = styles.getPropertyValue('--point-mid').trim() || 'oklch(70% 0.04 232)';
    const colHi = styles.getPropertyValue('--point-hi').trim() || 'oklch(96% 0.02 215)';
    const colAccent = styles.getPropertyValue('--color-accent').trim() || 'oklch(89% 0.19 126)';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const points = [];

    function pushBoxPoints(cx, cy, cz, sx, sy, sz, count, isCorner = false) {
      for (let i = 0; i < count; i++) {
        points.push({
          x: cx + (Math.random() - 0.5) * sx,
          y: cy + (Math.random() - 0.5) * sy,
          z: cz + (Math.random() - 0.5) * sz,
          corner: isCorner
        });
      }
    }

    // Outer window frame + mullion + sill (object coordinates)
    pushBoxPoints(0, -1.1, 0, 2.2, 0.12, 0.18, 220);
    pushBoxPoints(0, 1.1, 0, 2.2, 0.12, 0.18, 220);
    pushBoxPoints(-1.05, 0, 0, 0.12, 2.1, 0.18, 220);
    pushBoxPoints(1.05, 0, 0, 0.12, 2.1, 0.18, 220);
    pushBoxPoints(0.05, 0, 0, 0.09, 2.1, 0.16, 180);
    pushBoxPoints(0, 1.22, 0.14, 2.4, 0.06, 0.38, 200);
    // Corner measurement markers
    pushBoxPoints(-1.05, -1.1, 0, 0.08, 0.08, 0.12, 18, true);
    pushBoxPoints(1.05, -1.1, 0, 0.08, 0.08, 0.12, 18, true);
    pushBoxPoints(-1.05, 1.1, 0, 0.08, 0.08, 0.12, 18, true);
    pushBoxPoints(1.05, 1.1, 0, 0.08, 0.08, 0.12, 18, true);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let rafId = 0;
    let tiltX = 0;
    let tiltY = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(timeMs) {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;
      const angleY = reducedMotion ? -0.38 : -0.35 + Math.sin(t * 0.09) * 0.25 + tiltX * 0.06;
      const angleX = reducedMotion ? 0.12 : 0.12 + tiltY * 0.04;
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Sweep plane travels from -1.4 to +1.4 every 7 seconds
      const sweepPhase = reducedMotion ? 0.15 : (((t % 7) / 7) * 2.8 - 1.4);

      const scale = Math.min(width, height) * 0.26;
      const originX = width * 0.54;
      const originY = height * 0.5;

      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        const ry = p.y * cosX - rz1 * sinX;
        const rz = p.y * sinX + rz1 * cosX;

        const depth = 4.2 / (4.2 + rz);
        const sx = originX + rx * scale * depth;
        const sy = originY + ry * scale * depth;

        const distToSweep = Math.abs(p.x - sweepPhase);
        const inSweep = distToSweep < 0.14;

        if (p.corner && inSweep) {
          ctx.fillStyle = colAccent;
          ctx.globalAlpha = 0.95;
          ctx.fillRect(sx - 1.5, sy - 1.5, 3, 3);
        } else if (inSweep) {
          ctx.fillStyle = colHi;
          ctx.globalAlpha = 0.85;
          ctx.fillRect(sx - 1, sy - 1, 2.2, 2.2);
        } else {
          ctx.fillStyle = rz < 0 ? colMid : colLo;
          ctx.globalAlpha = Math.max(0.18, Math.min(0.65, depth * 0.52));
          ctx.fillRect(sx, sy, 1.5, 1.5);
        }
      }
      ctx.globalAlpha = 1;
    }

    function loop(now) {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    window.addEventListener('resize', () => {
      resize();
      if (reducedMotion) drawFrame(0);
    });

    if (!reducedMotion) {
      window.addEventListener('pointermove', (e) => {
        tiltX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        tiltY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      }, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible && !rafId && !reducedMotion) {
          rafId = requestAnimationFrame(loop);
        }
      });
      observer.observe(canvas);
    }

    drawFrame(0);
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }
  }

  /* 2. Retracting Header & Nav Dropdown */
  function initNavigation() {
    const header = document.getElementById('site-header');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
      const currentY = window.scrollY;
      if (currentY > 140 && currentY > lastScrollY + 6) {
        header?.classList.add('is-retracted');
      } else if (currentY < lastScrollY - 6 || currentY <= 80) {
        header?.classList.remove('is-retracted');
      }
      lastScrollY = currentY;
    }, { passive: true });

    const dropBtn = document.getElementById('catalog-menu-btn');
    const dropMenu = document.getElementById('catalog-dropdown');

    function closeDropdown() {
      if (!dropBtn || !dropMenu) return;
      dropBtn.setAttribute('aria-expanded', 'false');
      dropMenu.hidden = true;
    }

    dropBtn?.addEventListener('click', () => {
      const isOpen = dropBtn.getAttribute('aria-expanded') === 'true';
      dropBtn.setAttribute('aria-expanded', String(!isOpen));
      if (dropMenu) dropMenu.hidden = isOpen;
    });

    document.addEventListener('click', (e) => {
      if (dropMenu && !dropMenu.hidden && !e.target.closest('.nav-item--dropdown')) {
        closeDropdown();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDropdown();
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    mobileBtn?.addEventListener('click', () => {
      const isOpen = mobileBtn.getAttribute('aria-expanded') === 'true';
      mobileBtn.setAttribute('aria-expanded', String(!isOpen));
      if (mobileNav) mobileNav.hidden = isOpen;
    });

    mobileNav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileBtn?.setAttribute('aria-expanded', 'false');
        if (mobileNav) mobileNav.hidden = true;
      });
    });

    document.querySelectorAll('[data-select-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        const key = link.getAttribute('data-select-cat');
        if (key) selectCatalogCategory(key);
        closeDropdown();
      });
    });
  }

  /* 3. Hero Index & Catalog Tabs Sync */
  function selectCatalogCategory(key) {
    const item = CATALOG_DATA[key];
    if (!item) return;

    document.querySelectorAll('#hero-index-list .index-btn').forEach((btn) => {
      btn.setAttribute('aria-current', btn.dataset.cat === key ? 'true' : 'false');
    });

    const readout = document.querySelector('#hero-index-readout span');
    if (readout) readout.textContent = item.summary;

    document.querySelectorAll('.catalog-tab').forEach((tab) => {
      tab.setAttribute('aria-selected', tab.dataset.tab === key ? 'true' : 'false');
    });

    const titleEl = document.getElementById('catalog-title');
    const descEl = document.getElementById('catalog-desc');
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;

    if (typeof window.hallmarkSlots === 'function') {
      window.hallmarkSlots({
        'catalog-main': { src: item.img, alt: item.alt }
      });
    }
  }

  function initCatalogSync() {
    document.querySelectorAll('#hero-index-list .index-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.cat) selectCatalogCategory(btn.dataset.cat);
      });
    });

    document.querySelectorAll('.catalog-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.dataset.tab) selectCatalogCategory(tab.dataset.tab);
      });
    });
  }

  /* 4. Conversational Quiz & Honest Form (Gate 70) */
  function initQuizAndForm() {
    let selectedObj = 'Квартира';
    let selectedProf = 'Rehau Blitz';

    document.querySelectorAll('[data-quiz-obj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedObj = btn.dataset.quizObj || selectedObj;
        document.querySelectorAll('[data-quiz-obj]').forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
      });
    });

    document.querySelectorAll('[data-quiz-prof]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedProf = btn.dataset.quizProf || selectedProf;
        document.querySelectorAll('[data-quiz-prof]').forEach((b) => {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
      });
    });

    const form = document.getElementById('booking-form');
    const statusEl = document.getElementById('form-status');

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('client-name');
      const phoneInput = document.getElementById('client-phone');
      const name = nameInput?.value.trim() || '';
      const phone = phoneInput?.value.trim() || '';

      if (!name || phone.length < 6) {
        if (statusEl) {
          statusEl.classList.remove('is-notice');
          statusEl.textContent = 'Укажите имя и контактный телефон для записи параметров.';
        }
        return;
      }

      if (statusEl) {
        statusEl.classList.add('is-notice');
        statusEl.textContent = `Ничего не отправлено: форма ещё не подключена к серверу. Параметры: ${selectedObj}, ${selectedProf}, ${name}, ${phone}.`;
      }
    });
  }

  initVantageCloud();
  initNavigation();
  initCatalogSync();
  initQuizAndForm();
})();
