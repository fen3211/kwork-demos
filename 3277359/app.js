(() => {
  'use strict';

  const DEFAULT_KEYWORDS = {
    book: ['книга', 'книгу', 'фрагмент', 'глава'],
    list: ['чек-лист', 'чеклист', 'кухня', 'гайд']
  };

  const AUTO_REPLIES = {
    book: [
      'Елена, отправили ссылку на фрагмент книги вам в директ. Проверьте раздел «Запросы», если сообщения не видно сразу.',
      'Елена, ловите книгу в личных сообщениях — внутри PDF-фрагмент и ссылка на бота в Telegram.',
      'Елена, готово! Уже написали в директ, чтобы вы могли открыть первые главы книги в Telegram.',
      'Елена, ссылка на PDF-отрывок уже ждёт вас в директе. Приятного чтения.',
      'Елена, отправили приглашение в Telegram-бот в личку — там сразу откроется фрагмент книги.',
      'Елена, проверили — сообщение ушло в директ. Нажмите кнопку внутри, чтобы забрать PDF.'
    ],
    list: [
      'Елена, отправили доступ к чек-листу по кухням в директ — там кнопка перехода в Telegram-бот.',
      'Елена, готово! Первая часть чек-листа уже ждёт вас по ссылке в личных сообщениях.',
      'Елена, написали вам в директ. Если не пришло сразу, загляните во вкладку «Запросы на переписку».',
      'Елена, ловите ссылку в личке — бот сразу пришлёт PDF по планировке и электрике кухни.',
      'Елена, отправили чек-лист в директ. Внутри Telegram можно будет забрать и вторую часть.',
      'Елена, сообщение уже в директе — переходите в бот, чтобы сохранить обе части чек-листа.'
    ]
  };

  const EDGES = [
    ['comment', 'router', 'trunk'],
    ['router', 'book-reply', 'book'],
    ['book-reply', 'book-dm', 'book'],
    ['book-dm', 'book-pdf', 'book'],
    ['book-pdf', 'book-buy', 'book'],
    ['book-buy', 'book-follow', 'book'],
    ['router', 'list-reply', 'list'],
    ['list-reply', 'list-dm', 'list'],
    ['list-dm', 'list-pdf1', 'list'],
    ['list-pdf1', 'list-pdf2', 'list'],
    ['list-pdf2', 'list-follow', 'list'],
    ['list-follow', 'list-owner', 'list']
  ];

  const BRANCH_NODES = {
    book: ['comment', 'router', 'book-reply', 'book-dm', 'book-pdf', 'book-buy', 'book-follow'],
    list: ['comment', 'router', 'list-reply', 'list-dm', 'list-pdf1', 'list-pdf2', 'list-follow', 'list-owner']
  };

  const SVG_DOC = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M7 3h7l5 5v13H7V3Zm7 0v5h5M10 13h6M10 17h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SVG_SEND = '<svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M21 3 10 14M21 3l-6 18-4-7-7-4 17-7Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const SVG_BELL = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 20.5a2 2 0 0 0 4 0" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
  const SVG_CLOSE = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>';

  const state = {
    keywords: {
      book: [...DEFAULT_KEYWORDS.book],
      list: [...DEFAULT_KEYWORDS.list]
    },
    replyBranch: 'book',
    replyIndex: { book: 0, list: 0 },
    kwTargetBranch: 'book',
    simBranch: 'book',
    simStep: 0,
    simComment: '',
    simBusy: false,
    simRunId: 0,
    ownerLogs: [],
    toastCount: 0
  };

  const els = {
    flowCanvas: document.getElementById('flowCanvas'),
    flowEdges: document.getElementById('flowEdges'),
    nodes: Array.from(document.querySelectorAll('[data-node]')),
    testerInput: document.getElementById('testerInput'),
    sampleBtns: Array.from(document.querySelectorAll('[data-sample]')),
    verdict: document.getElementById('verdict'),
    testerRun: document.getElementById('testerRun'),
    replyBranchBtns: Array.from(document.querySelectorAll('[data-reply-branch]')),
    replyThread: document.getElementById('replyThread'),
    replyCount: document.getElementById('replyCount'),
    replyShuffle: document.getElementById('replyShuffle'),
    kwGroups: document.getElementById('kwGroups'),
    kwForm: document.getElementById('kwForm'),
    kwInput: document.getElementById('kwInput'),
    kwBranchBtns: Array.from(document.querySelectorAll('[data-kw-branch]')),
    kwMsg: document.getElementById('kwMsg'),
    kwReset: document.getElementById('kwReset'),
    ownerList: document.getElementById('ownerList'),
    ownerEmpty: document.getElementById('ownerEmpty'),
    simBranchBtns: Array.from(document.querySelectorAll('[data-sim-branch]')),
    phoneClock: document.getElementById('phoneClock'),
    screenSocial: document.getElementById('screenSocial'),
    screenTg: document.getElementById('screenTg'),
    socImg: document.getElementById('socImg'),
    socCaption: document.getElementById('socCaption'),
    socComments: document.getElementById('socComments'),
    tgStatus: document.getElementById('tgStatus'),
    tgChat: document.getElementById('tgChat'),
    ff: document.getElementById('ff'),
    ffTime: document.getElementById('ffTime'),
    ffBar: document.getElementById('ffBar'),
    simNext: document.getElementById('simNext'),
    simFF: document.getElementById('simFF'),
    simReset: document.getElementById('simReset'),
    simHint: document.getElementById('simHint'),
    toasts: document.getElementById('toasts')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function nowTime(offsetMinutes = 0) {
    const baseHour = 12;
    const baseMin = 40 + offsetMinutes;
    const h = (baseHour + Math.floor(baseMin / 60)) % 24;
    const m = baseMin % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }

  /* ---------- Normalization & Typo-Tolerant Matching ---------- */

  function cleanToken(str) {
    return String(str)
      .toLowerCase()
      .replace(/ё/g, 'е')
      .replace(/[^a-zа-я0-9]/g, '');
  }

  function collapseRepeats(str) {
    return str.replace(/(.)\1+/g, '$1');
  }

  function damerauLevenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (a === b) return 0;
    if (!m) return n;
    if (!n) return m;

    const d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) d[i][0] = i;
    for (let j = 0; j <= n; j++) d[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let val = Math.min(
          d[i - 1][j] + 1,
          d[i][j - 1] + 1,
          d[i - 1][j - 1] + cost
        );
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          val = Math.min(val, d[i - 2][j - 2] + cost);
        }
        d[i][j] = val;
      }
    }
    return d[m][n];
  }

  function matchComment(rawText) {
    const text = String(rawText || '').trim();
    if (!text) {
      return { matched: false, normalized: '—', reason: 'Пустой комментарий' };
    }

    const words = text.split(/[\s,.;:!?()«»"']+/).filter(Boolean);
    const candidates = [];
    for (let i = 0; i < words.length; i++) {
      candidates.push({ raw: words[i], clean: cleanToken(words[i]) });
      if (i + 1 < words.length) {
        const joinedRaw = `${words[i]} ${words[i + 1]}`;
        candidates.push({ raw: joinedRaw, clean: cleanToken(joinedRaw) });
      }
    }
    const fullClean = cleanToken(text);
    if (fullClean) {
      candidates.push({ raw: text, clean: fullClean });
    }

    let best = null;

    for (const branch of ['book', 'list']) {
      for (const kw of state.keywords[branch]) {
        const kwClean = cleanToken(kw);
        const kwCollapsed = collapseRepeats(kwClean);
        if (!kwClean) continue;

        const maxDist = kwClean.length <= 4 ? 1 : 2;

        for (const cand of candidates) {
          if (!cand.clean || cand.clean.length < 2) continue;
          const candCollapsed = collapseRepeats(cand.clean);

          const distRaw = damerauLevenshtein(cand.clean, kwClean);
          const distCollapsed = damerauLevenshtein(candCollapsed, kwCollapsed);
          const dist = Math.min(distRaw, distCollapsed);
          const usedRepeatFix = distCollapsed < distRaw;

          if (dist <= maxDist) {
            const penalty = dist * 10 + (usedRepeatFix ? 2 : 0) + Math.abs(cand.clean.length - kwClean.length);
            if (!best || penalty < best.penalty) {
              best = {
                matched: true,
                branch,
                keyword: kw,
                token: cand.raw,
                normalized: candCollapsed,
                distance: dist,
                usedRepeatFix,
                penalty
              };
            }
          }
        }
      }
    }

    if (best) return best;

    return {
      matched: false,
      normalized: collapseRepeats(fullClean) || '—',
      reason: 'Ни одно кодовое слово не найдено — бот молчит, чтобы не спамить под обычными отзывами.'
    };
  }

  /* ---------- Flow Diagram & Curved Bezier Edges ---------- */

  function drawEdges() {
    const svg = els.flowEdges;
    const canvas = els.flowCanvas;
    if (!svg || !canvas) return;

    const cRect = canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(cRect.width));
    const h = Math.max(1, Math.round(cRect.height));
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

    const nodeMap = {};
    for (const el of els.nodes) {
      const r = el.getBoundingClientRect();
      nodeMap[el.dataset.node] = {
        cx: r.left - cRect.left + r.width / 2,
        top: r.top - cRect.top,
        bottom: r.bottom - cRect.top,
        left: r.left - cRect.left,
        right: r.right - cRect.left,
        cy: r.top - cRect.top + r.height / 2
      };
    }

    const activeSet = getActiveFlowState();
    const paths = [];

    for (const [fromId, toId, branch] of EDGES) {
      const a = nodeMap[fromId];
      const b = nodeMap[toId];
      if (!a || !b) continue;

      let d;
      if (fromId === 'router') {
        const startX = a.cx;
        const startY = a.bottom;
        const endX = b.cx;
        const endY = b.top;
        const midY = startY + (endY - startY) * 0.55;
        d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${startX.toFixed(1)} ${midY.toFixed(1)}, ${endX.toFixed(1)} ${midY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      } else {
        const startX = a.cx;
        const startY = a.bottom;
        const endX = b.cx;
        const endY = b.top;
        const cpY = (startY + endY) / 2;
        d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${startX.toFixed(1)} ${cpY.toFixed(1)}, ${endX.toFixed(1)} ${cpY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      }

      let cls = 'edge';
      const inCurrentBranch = branch === 'trunk' || branch === state.simBranch;
      if (inCurrentBranch) {
        if (activeSet.activeNode === toId) {
          cls += ' is-live';
        } else if (activeSet.doneNodes.has(fromId) && (activeSet.doneNodes.has(toId) || activeSet.activeNode === toId)) {
          cls += ' is-done';
        }
      }

      paths.push(`<path class="${cls}" d="${d}" />`);
    }

    svg.innerHTML = paths.join('');
  }

  function getActiveFlowState() {
    const seq = BRANCH_NODES[state.simBranch];
    let activeIdx = 0;

    if (state.simBranch === 'book') {
      const map = { 0: 0, 1: 3, 2: 4, 3: 5, 4: 6 };
      activeIdx = map[state.simStep] ?? 0;
    } else {
      const map = { 0: 0, 1: 3, 2: 4, 3: 5, 4: 6, 5: 7 };
      activeIdx = map[state.simStep] ?? 0;
    }

    const doneNodes = new Set(seq.slice(0, activeIdx));
    const activeNode = seq[activeIdx];
    return { doneNodes, activeNode };
  }

  function syncFlowHighlight() {
    const { doneNodes, activeNode } = getActiveFlowState();
    for (const node of els.nodes) {
      const id = node.dataset.node;
      node.classList.toggle('is-active', id === activeNode);
      node.classList.toggle('is-done', doneNodes.has(id));
    }
    drawEdges();
  }

  /* ---------- Keyword Tester UI ---------- */

  function renderVerdict() {
    const text = els.testerInput.value;
    const res = matchComment(text);

    if (res.matched) {
      const branchLabel = res.branch === 'book' ? 'Ветка КНИГА' : 'Ветка ЧЕК-ЛИСТ';
      let quality = 'Точное совпадение';
      if (res.distance > 0) {
        quality = `Опечатка · дистанция ${res.distance}`;
      } else if (res.usedRepeatFix) {
        quality = 'Сжатие повторов букв';
      } else if (cleanToken(res.token) !== res.token.toLowerCase()) {
        quality = 'Без пробелов и дефисов';
      }

      els.verdict.className = 'verdict verdict--hit';
      els.verdict.innerHTML = `
        <div class="verdict__top">
          <span class="verdict__branch">${branchLabel}</span>
          <span class="verdict__tag">${quality}</span>
        </div>
        <dl>
          <dt>Найдено слово</dt>
          <dd><mark>${escapeHtml(res.token)}</mark> → ${escapeHtml(res.keyword)}</dd>
          <dt>Нормализация</dt>
          <dd>${escapeHtml(res.normalized)}</dd>
          <dt>Действие</dt>
          <dd>Автоответ в комментариях + директ → Telegram</dd>
        </dl>
      `;
      els.testerRun.textContent = `Запустить «${branchLabel}» в телефоне`;
    } else {
      els.verdict.className = 'verdict verdict--miss';
      els.verdict.innerHTML = `
        <div class="verdict__top">
          <span class="verdict__branch">Бот не сработает</span>
          <span class="verdict__tag">Обычный комментарий</span>
        </div>
        <dl>
          <dt>Нормализация</dt>
          <dd>${escapeHtml(res.normalized)}</dd>
          <dt>Результат</dt>
          <dd>${escapeHtml(res.reason)}</dd>
        </dl>
      `;
      els.testerRun.textContent = 'Проверить этот комментарий в телефоне';
    }
  }

  /* ---------- Random Auto-Reply Preview ---------- */

  function renderReplyPreview(animate = false) {
    const branch = state.replyBranch;
    const list = AUTO_REPLIES[branch];
    const idx = state.replyIndex[branch] % list.length;
    const userComment = branch === 'book' ? 'КНИГА' : 'ЧЕК-ЛИСТ';
    const replyText = list[idx];

    els.replyThread.innerHTML = `
      <div class="cmt">
        <span class="cmt__ava" aria-hidden="true">ЕК</span>
        <div>
          <b>elena.krasnova</b>${userComment}
          <span class="cmt__meta">только что</span>
        </div>
      </div>
      <div class="cmt cmt--reply ${animate ? 'flash' : ''}">
        <span class="cmt__ava" aria-hidden="true">СИ</span>
        <div>
          <b>studio.interiors</b>${escapeHtml(replyText)}
          <span class="cmt__dm">${SVG_SEND} Параллельно отправлено в директ</span>
        </div>
      </div>
    `;
    els.replyCount.textContent = `Вариант ${idx + 1} из ${list.length}`;
  }

  function shuffleReply() {
    const branch = state.replyBranch;
    const list = AUTO_REPLIES[branch];
    let next = state.replyIndex[branch];
    while (next === state.replyIndex[branch] && list.length > 1) {
      next = Math.floor(Math.random() * list.length);
    }
    state.replyIndex[branch] = next;
    renderReplyPreview(true);
  }

  /* ---------- Keyword Editor ---------- */

  function renderKeywords(newlyAdded = '') {
    const groups = [
      { key: 'book', label: 'Ветка КНИГА', dot: 'sq--terra' },
      { key: 'list', label: 'Ветка ЧЕК-ЛИСТ', dot: 'sq--ivory' }
    ];

    els.kwGroups.innerHTML = groups.map(g => {
      const items = state.keywords[g.key].map(word => {
        const isNew = newlyAdded && word === newlyAdded;
        const canRemove = state.keywords[g.key].length > 1;
        return `
          <span class="kw ${isNew ? 'is-new' : ''}">
            <span>${escapeHtml(word)}</span>
            ${canRemove ? `<button type="button" data-kw-del="${g.key}" data-kw-val="${escapeHtml(word)}" aria-label="Удалить слово ${escapeHtml(word)}">${SVG_CLOSE}</button>` : ''}
          </span>
        `;
      }).join('');
      return `
        <div>
          <p class="kw-group__title"><span class="sq ${g.dot}" aria-hidden="true"></span>${g.label}</p>
          <div class="kw-list">${items}</div>
        </div>
      `;
    }).join('');
  }

  function handleAddKeyword(ev) {
    ev.preventDefault();
    const raw = els.kwInput.value.trim().toLowerCase();
    const cleaned = cleanToken(raw);
    els.kwInput.removeAttribute('aria-invalid');
    els.kwMsg.classList.remove('is-error');

    if (!raw || cleaned.length < 3) {
      els.kwInput.setAttribute('aria-invalid', 'true');
      els.kwMsg.classList.add('is-error');
      els.kwMsg.textContent = 'Введите минимум 3 буквы — короткие слова дают ложные срабатывания.';
      return;
    }

    const existsInBook = state.keywords.book.some(w => cleanToken(w) === cleaned);
    const existsInList = state.keywords.list.some(w => cleanToken(w) === cleaned);
    if (existsInBook || existsInList) {
      els.kwInput.setAttribute('aria-invalid', 'true');
      els.kwMsg.classList.add('is-error');
      els.kwMsg.textContent = `Слово «${raw}» уже есть в списке.`;
      return;
    }

    const target = state.kwTargetBranch;
    state.keywords[target].push(raw);
    els.kwInput.value = '';
    els.kwMsg.textContent = `Добавлено в «${target === 'book' ? 'КНИГА' : 'ЧЕК-ЛИСТ'}». Можете сразу проверить его в тестере.`;
    renderKeywords(raw);
    renderVerdict();
  }

  /* ---------- Owner Notifications & Toasts ---------- */

  function notifyOwner(title, body, hot = false) {
    const stamp = nowTime(state.ownerLogs.length * 2);
    state.ownerLogs.unshift({ title, body, hot, stamp });

    if (els.ownerEmpty) {
      els.ownerEmpty.hidden = true;
    }

    const li = document.createElement('li');
    li.className = `owner__item ${hot ? 'owner__item--hot' : ''}`;
    li.innerHTML = `
      <div>
        <b>${escapeHtml(title)}</b>
        <p>${escapeHtml(body)}</p>
        <time>Telegram · ${stamp}</time>
      </div>
    `;
    els.ownerList.prepend(li);

    showToast(title, body);
  }

  function showToast(title, body) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <span class="toast__ico" aria-hidden="true">${SVG_BELL}</span>
      <div>
        <span class="toast__app">Telegram · Владельцу студии</span>
        <b>${escapeHtml(title)}</b>
        <p>${escapeHtml(body)}</p>
      </div>
    `;
    els.toasts.appendChild(toast);

    while (els.toasts.children.length > 3) {
      els.toasts.firstElementChild.remove();
    }

    setTimeout(() => {
      toast.classList.add('is-out');
      setTimeout(() => toast.remove(), 360);
    }, 4400);
  }

  /* ---------- Telegram Phone Simulator ---------- */

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function setScreen(which) {
    els.screenSocial.classList.toggle('is-on', which === 'social');
    els.screenTg.classList.toggle('is-on', which === 'tg');
  }

  function scrollChat() {
    els.tgChat.scrollTop = els.tgChat.scrollHeight;
  }

  function appendChatHtml(html) {
    const wrap = document.createElement('div');
    wrap.innerHTML = html.trim();
    const el = wrap.firstElementChild;
    els.tgChat.appendChild(el);
    scrollChat();
    return el;
  }

  async function botType(runId, ms = 420) {
    els.tgStatus.textContent = 'печатает...';
    const typing = appendChatHtml('<div class="msg msg--bot msg--typing"><span class="typing"><i></i><i></i><i></i></span></div>');
    await delay(ms);
    typing.remove();
    if (runId !== state.simRunId) return false;
    els.tgStatus.textContent = 'бот';
    return true;
  }

  function addBotMsg(paragraphs, timeStr, extraHtml = '') {
    const body = paragraphs.map(p => `<p>${p}</p>`).join('');
    return appendChatHtml(`
      <div class="msg msg--bot">
        ${body}
        ${extraHtml}
        <span class="msg__time">${timeStr}</span>
      </div>
    `);
  }

  function addUserMsg(text, timeStr) {
    return appendChatHtml(`
      <div class="msg msg--user">
        <p>${escapeHtml(text)}</p>
        <span class="msg__time">${timeStr}</span>
      </div>
    `);
  }

  function addPdfCard({ img, alt, badge, sheet, name, size, altCrop = false }) {
    return appendChatHtml(`
      <div class="pdf">
        <div class="pdf__cover ${altCrop ? 'pdf__cover--alt' : ''}">
          <img src="${img}" alt="${escapeHtml(alt)}" width="1200" height="800">
          <span class="pdf__badge">${escapeHtml(badge)}</span>
          <span class="pdf__sheet">${escapeHtml(sheet)}</span>
        </div>
        <div class="pdf__body">
          <span class="pdf__icon" aria-hidden="true">${SVG_DOC}</span>
          <div>
            <div class="pdf__name">${escapeHtml(name)}</div>
            <div class="pdf__size">${escapeHtml(size)}</div>
          </div>
        </div>
      </div>
    `);
  }

  function addInlineButtons(buttons) {
    const container = document.createElement('div');
    container.className = 'kb';
    for (const btnCfg of buttons) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `kb__btn ${btnCfg.terra ? 'kb__btn--terra' : ''} ${btnCfg.pulse ? 'is-pulse' : ''}`;
      btn.textContent = btnCfg.label;
      btn.addEventListener('click', () => {
        if (state.simBusy) return;
        for (const sibling of container.querySelectorAll('button')) {
          sibling.classList.remove('is-pulse');
          if (btnCfg.disableAll !== false) sibling.disabled = true;
        }
        btnCfg.onClick();
      });
      container.appendChild(btn);
    }
    els.tgChat.appendChild(container);
    scrollChat();
    return container;
  }

  function updateSimControls() {
    const branch = state.simBranch;
    const step = state.simStep;

    for (const b of els.simBranchBtns) {
      const on = b.dataset.simBranch === branch;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    }

    let nextLabel = 'Начать сценарий';
    let hint = 'Кнопки внутри экрана телефона тоже нажимаются.';
    let canFF = false;

    if (branch === 'book') {
      if (step === 0) {
        nextLabel = 'Оставить комментарий «КНИГА»';
        hint = 'Шаг 1: подписчик пишет кодовое слово под постом.';
      } else if (step === 1) {
        nextLabel = 'Открыть Telegram-бота';
        hint = 'Шаг 2: автоответ под постом и кнопка в директе.';
      } else if (step === 2) {
        nextLabel = 'Нажать «Купить полную книгу»';
        hint = 'PDF-отрывок уже в чате. Можно нажать кнопку покупки или перемотать 24 ч.';
        canFF = true;
      } else if (step === 3) {
        nextLabel = 'Перемотать 24 часа';
        hint = 'Если клиент не оплатил сразу, через сутки придёт дожим со скидкой 10%.';
        canFF = true;
      } else {
        nextLabel = 'Переключить на ветку ЧЕК-ЛИСТ';
        hint = 'Ветка КНИГА пройдена целиком. Попробуйте вторую ветку.';
      }
    } else {
      if (step === 0) {
        nextLabel = 'Оставить комментарий «ЧЕК-ЛИСТ»';
        hint = 'Шаг 1: подписчик пишет «ЧЕК-ЛИСТ» под постом о кухне.';
      } else if (step === 1) {
        nextLabel = 'Открыть Telegram-бота';
        hint = 'Шаг 2: бот отвечает в комментариях и зовёт в Telegram.';
      } else if (step === 2) {
        nextLabel = 'Нажать «Забрать 2-ю часть»';
        hint = 'Часть 1 в чате. Кнопка ниже выдаст вторую часть чек-листа.';
      } else if (step === 3) {
        nextLabel = 'Перемотать 24 часа';
        hint = 'Обе части выданы. Через 24 ч бот мягко предложит книгу со скидкой 10%.';
        canFF = true;
      } else if (step === 4) {
        nextLabel = 'Нажать «Задать вопрос по проекту»';
        hint = 'Проверьте, как уходит живое уведомление владельцу студии в Telegram.';
      } else {
        nextLabel = 'Переключить на ветку КНИГА';
        hint = 'Ветка ЧЕК-ЛИСТ пройдена целиком, заявка уже у владельца.';
      }
    }

    els.simNext.textContent = nextLabel;
    els.simNext.disabled = state.simBusy;
    els.simFF.disabled = state.simBusy || !canFF;
    els.simFF.classList.toggle('is-ready', canFF && !state.simBusy);
    els.simHint.textContent = hint;

    syncFlowHighlight();
  }

  function resetSim(branch = state.simBranch, customComment = '') {
    state.simRunId += 1;
    state.simBusy = false;
    state.simBranch = branch;
    state.simStep = 0;
    state.simComment = customComment;

    els.ff.hidden = true;
    els.phoneClock.textContent = '12:40';
    els.tgChat.innerHTML = '';
    els.socComments.innerHTML = '';
    setScreen('social');

    if (branch === 'book') {
      els.socImg.src = './img/book.jpg';
      els.socImg.alt = 'Светлая гостиная с тёплым деревом — обложка книги студии интерьеров';
      els.socCaption.innerHTML = '<b>studio.interiors</b> Выпустили книгу о тихой роскоши, свете и мебели на заказ. Напишите «КНИГА» в комментариях — пришлём PDF-фрагмент в Telegram.';
    } else {
      els.socImg.src = './img/kitchen.jpg';
      els.socImg.alt = 'Светлая авторская кухня с мраморным островом — чек-лист студии';
      els.socCaption.innerHTML = '<b>studio.interiors</b> 14 ошибок при заказе кухни, которые стоят до 400 тыс. ₽. Напишите «ЧЕК-ЛИСТ» — бот пришлёт обе части PDF в Telegram.';
    }

    updateSimControls();
  }

  async function runSocialComment(customText) {
    const runId = state.simRunId;
    state.simBusy = true;
    updateSimControls();

    const branch = state.simBranch;
    const commentText = customText || state.simComment || (branch === 'book' ? 'КНИГА' : 'ЧЕК-ЛИСТ');
    const replies = AUTO_REPLIES[branch];
    const reply = replies[Math.floor(Math.random() * replies.length)];

    els.socComments.innerHTML = `
      <div class="cmt flash">
        <span class="cmt__ava" aria-hidden="true">ЕК</span>
        <div>
          <b>elena.krasnova</b>${escapeHtml(commentText)}
          <span class="cmt__meta">только что</span>
        </div>
      </div>
    `;

    await delay(420);
    if (runId !== state.simRunId) return;

    const replyEl = document.createElement('div');
    replyEl.className = 'cmt cmt--reply flash';
    replyEl.innerHTML = `
      <span class="cmt__ava" aria-hidden="true">СИ</span>
      <div>
        <b>studio.interiors</b>${escapeHtml(reply)}
        <span class="cmt__dm">${SVG_SEND} Автоответ выбран случайно</span>
      </div>
    `;
    els.socComments.appendChild(replyEl);

    await delay(460);
    if (runId !== state.simRunId) return;

    const dmCard = document.createElement('div');
    dmCard.className = 'dm-card';
    dmCard.innerHTML = `
      <div class="dm-card__head">${SVG_SEND} Новое сообщение в директ</div>
      <p>${branch === 'book'
        ? 'Нажмите кнопку ниже — Telegram-бот сразу выдаст PDF-фрагмент книги и сохранит его у вас.'
        : 'Нажмите кнопку ниже — Telegram-бот сразу пришлёт 1-ю часть чек-листа по кухням.'}</p>
      <button type="button" class="btn btn--terra" data-dm-go>Получить в Telegram</button>
    `;
    dmCard.querySelector('[data-dm-go]').addEventListener('click', () => {
      if (!state.simBusy && state.simStep === 1) stepForward();
    });
    els.socComments.appendChild(dmCard);
    els.socComments.scrollTop = els.socComments.scrollHeight;

    state.simStep = 1;
    state.simBusy = false;
    updateSimControls();
  }

  async function runSocialIgnored(commentText) {
    const runId = state.simRunId;
    state.simBusy = true;
    updateSimControls();

    els.socComments.innerHTML = `
      <div class="cmt flash">
        <span class="cmt__ava" aria-hidden="true">ЕК</span>
        <div>
          <b>elena.krasnova</b>${escapeHtml(commentText)}
          <span class="cmt__meta">только что</span>
        </div>
      </div>
    `;

    await delay(360);
    if (runId !== state.simRunId) return;

    const note = document.createElement('div');
    note.className = 'dm-card';
    note.innerHTML = `
      <div class="dm-card__head">Фильтр триггера</div>
      <p>Кодового слова в комментарии нет — бот не отвечает и не отправляет лид-магнит. Обычное общение под постом остаётся живым.</p>
    `;
    els.socComments.appendChild(note);

    state.simBusy = false;
    updateSimControls();
  }

  async function runOpenTelegram() {
    const runId = state.simRunId;
    state.simBusy = true;
    updateSimControls();

    setScreen('tg');
    els.tgChat.innerHTML = '';
    const branch = state.simBranch;
    const startCmd = branch === 'book' ? '/start kniga' : '/start checklist';

    addUserMsg(startCmd, nowTime(1));

    if (!(await botType(runId, 460))) return;

    if (branch === 'book') {
      addBotMsg([
        'Здравствуйте, Елена! Рады видеть вас в боте нашей студии интерьеров и мебели.',
        'Ниже — ознакомительный PDF-фрагмент книги: 28 страниц о планировке, натуральных фактурах и свете без визуального шума.'
      ], nowTime(1));

      await delay(260);
      if (runId !== state.simRunId) return;

      addPdfCard({
        img: './img/book.jpg',
        alt: 'Обложка PDF-фрагмента книги об интерьерах',
        badge: 'PDF · ФРАГМЕНТ',
        sheet: '28 стр. · Глава 1–2',
        name: 'Архитектура тишины — фрагмент.pdf',
        size: '4,8 МБ · Открыть в Telegram'
      });

      await delay(240);
      if (runId !== state.simRunId) return;

      addInlineButtons([
        {
          label: 'Купить полную книгу · 3 900 ₽',
          terra: true,
          pulse: true,
          onClick: () => runBookBuy()
        }
      ]);

      notifyOwner(
        'Новый лид · Ветка КНИГА',
        'Елена (@elena_krasnova) перешла из комментариев и скачала PDF-фрагмент книги.'
      );
    } else {
      addBotMsg([
        'Здравствуйте, Елена! Держите 1-ю часть чек-листа по заказу авторской кухни.',
        'Внутри — размеры проходов, вывод электрики под встроенную технику и точки контроля до замера.'
      ], nowTime(1));

      await delay(260);
      if (runId !== state.simRunId) return;

      addPdfCard({
        img: './img/kitchen.jpg',
        alt: 'Чек-лист по кухням — часть 1',
        badge: 'PDF · ЧАСТЬ 1',
        sheet: 'Планировка и электрика',
        name: 'Чек-лист кухни · Часть 1.pdf',
        size: '3,2 МБ · 14 пунктов проверки'
      });

      await delay(240);
      if (runId !== state.simRunId) return;

      addInlineButtons([
        {
          label: 'Забрать 2-ю часть',
          terra: true,
          pulse: true,
          onClick: () => runChecklistPart2()
        }
      ]);

      notifyOwner(
        'Новый лид · Ветка ЧЕК-ЛИСТ',
        'Елена (@elena_krasnova) забрала 1-ю часть чек-листа по кухням.'
      );
    }

    state.simStep = 2;
    state.simBusy = false;
    updateSimControls();
  }

  async function runBookBuy() {
    const runId = state.simRunId;
    state.simBusy = true;
    updateSimControls();

    addUserMsg('Купить полную книгу', nowTime(3));
    if (!(await botType(runId, 440))) return;

    addBotMsg([
      'Полная книга «Архитектура тишины» — 240 страниц, 18 реализованных квартир и домов в Москве, чертежи узлов и смета отделки.',
      'Доступны печатное издание в твёрдом переплёте и электронная версия. После оплаты ссылка и трек-номер придут прямо сюда.'
    ], nowTime(3));

    addInlineButtons([
      {
        label: 'Перейти к оплате (демо)',
        terra: false,
        onClick: () => {
          notifyOwner(
            'Переход к оплате книги',
            'Елена (@elena_krasnova) открыла страницу оплаты полной книги (3 900 ₽).',
            true
          );
          addBotMsg(['Ссылка на оплату открыта. Если появятся вопросы по доставке — напишите прямо в этот чат.'], nowTime(4));
        }
      }
    ]);

    notifyOwner(
      'Интерес к книге · Клик по кнопке',
      'Елена (@elena_krasnova) нажала «Купить полную книгу» сразу после PDF.'
    );

    state.simStep = 3;
    state.simBusy = false;
    updateSimControls();
  }

  async function runChecklistPart2() {
    const runId = state.simRunId;
    state.simBusy = true;
    updateSimControls();

    addUserMsg('Забрать 2-ю часть', nowTime(3));
    if (!(await botType(runId, 440))) return;

    addBotMsg([
      'Отлично! Вот 2-я часть чек-листа — про фасады, каменные столешницы, сценарии подсветки и как не переплатить за фурнитуру.'
    ], nowTime(3));

    await delay(220);
    if (runId !== state.simRunId) return;

    addPdfCard({
      img: './img/kitchen.jpg',
      alt: 'Чек-лист по кухням — часть 2, материалы и свет',
      badge: 'PDF · ЧАСТЬ 2',
      sheet: 'Материалы, свет и смета',
      name: 'Чек-лист кухни · Часть 2.pdf',
      size: '3,9 МБ · 18 пунктов + таблица сметы',
      altCrop: true
    });

    notifyOwner(
      'Вовлечённый лид · ЧЕК-ЛИСТ ч. 2',
      'Елена (@elena_krasnova) забрала 2-ю часть чек-листа. Поставлен таймер дожима 24 ч.'
    );

    state.simStep = 3;
    state.simBusy = false;
    updateSimControls();
  }

  async function runFastForward24h() {
    const runId = state.simRunId;
    state.simBusy = true;
    updateSimControls();

    els.ff.hidden = false;
    els.ffBar.style.transition = 'none';
    els.ffBar.style.width = '0%';
    void els.ffBar.offsetWidth;
    els.ffBar.style.transition = 'width 1.15s cubic-bezier(.2, .7, .2, 1)';
    els.ffBar.style.width = '100%';

    const totalFrames = 24;
    for (let i = 1; i <= totalFrames; i++) {
      if (runId !== state.simRunId) return;
      els.ffTime.textContent = `${String(i).padStart(2, '0')}:00:00`;
      await delay(46);
    }

    await delay(140);
    if (runId !== state.simRunId) return;
    els.ff.hidden = true;
    els.phoneClock.textContent = '12:42';

    appendChatHtml('<div class="sysline">Прошло 24 часа · автоматический дожим</div>');
    if (!(await botType(runId, 460))) return;

    const promoHtml = '<div class="promo"><code>INTERIOR10</code><span>−10% · 48 часов</span></div>';

    if (state.simBranch === 'book') {
      addBotMsg([
        'Елена, успели заглянуть в фрагмент книги?',
        'Для читателей из Telegram оставили закрытый промокод на скидку 10% на полное издание — действует 48 часов.'
      ], '12:42', promoHtml);

      addInlineButtons([
        {
          label: 'Купить книгу со скидкой 10% · 3 510 ₽',
          terra: true,
          pulse: true,
          onClick: () => {
            addUserMsg('Купить книгу со скидкой 10%', '12:43');
            addBotMsg(['Промокод INTERIOR10 применён автоматически. Итого к оплате — 3 510 ₽.'], '12:43');
            notifyOwner(
              'Дожим сработал · Промокод 10%',
              'Елена (@elena_krasnova) перешла на покупку книги по промокоду INTERIOR10.',
              true
            );
          }
        },
        {
          label: 'Задать вопрос по проекту',
          terra: false,
          onClick: () => runAskProjectQuestion()
        }
      ]);
    } else {
      addBotMsg([
        'Елена, надеемся, обе части чек-листа по кухням пригодились.',
        'Если планируете ремонт целиком — в нашей книге разобраны все комнаты, мебельные узлы и освещение. Дарим скидку 10% или можем обсудить ваш проект напрямую.'
      ], '12:42', promoHtml);

      await delay(200);
      if (runId !== state.simRunId) return;

      addPdfCard({
        img: './img/book.jpg',
        alt: 'Полная книга студии интерьеров со скидкой 10%',
        badge: 'КНИГА · −10%',
        sheet: '240 стр. · Промокод INTERIOR10',
        name: 'Архитектура тишины — полное издание',
        size: '3 510 ₽ вместо 3 900 ₽'
      });

      addInlineButtons([
        {
          label: 'Задать вопрос по проекту',
          terra: true,
          pulse: true,
          onClick: () => runAskProjectQuestion()
        },
        {
          label: 'Купить книгу со скидкой 10%',
          terra: false,
          onClick: () => {
            addUserMsg('Купить книгу со скидкой 10%', '12:43');
            addBotMsg(['Промокод INTERIOR10 активирован — цена 3 510 ₽.'], '12:43');
            notifyOwner(
              'Кросс-продажа из чек-листа',
              'Елена (@elena_krasnova) кликнула покупку книги со скидкой 10% после ветки ЧЕК-ЛИСТ.',
              true
            );
          }
        }
      ]);
    }

    state.simStep = 4;
    state.simBusy = false;
    updateSimControls();
  }

  async function runAskProjectQuestion() {
    const runId = state.simRunId;
    state.simBusy = true;
    updateSimControls();

    const question = 'Здравствуйте! Планируем кухню-гостиную 48 м² в Москве, хотим обсудить дизайн-проект и корпусную мебель.';
    addUserMsg('Задать вопрос по проекту', '12:44');

    if (!(await botType(runId, 380))) return;
    addBotMsg(['Напишите коротко о квартире или задаче — передам сообщение руководителю студии.'], '12:44');

    await delay(460);
    if (runId !== state.simRunId) return;

    addUserMsg(question, '12:45');

    if (!(await botType(runId, 420))) return;
    addBotMsg([
      'Спасибо, Елена! Передали ваш запрос напрямую дизайнеру в Telegram — ответим лично в течение 15 минут.'
    ], '12:45');

    notifyOwner(
      'Горячий запрос по проекту!',
      `Елена (@elena_krasnova, ветка ${state.simBranch === 'book' ? 'КНИГА' : 'ЧЕК-ЛИСТ'}): «${question}»`,
      true
    );

    if (state.simBranch === 'list') {
      state.simStep = 5;
    }
    state.simBusy = false;
    updateSimControls();
  }

  async function stepForward() {
    if (state.simBusy) return;
    const branch = state.simBranch;
    const step = state.simStep;

    if (branch === 'book') {
      if (step === 0) return runSocialComment();
      if (step === 1) return runOpenTelegram();
      if (step === 2) return runBookBuy();
      if (step === 3) return runFastForward24h();
      return resetSim('list');
    } else {
      if (step === 0) return runSocialComment();
      if (step === 1) return runOpenTelegram();
      if (step === 2) return runChecklistPart2();
      if (step === 3) return runFastForward24h();
      if (step === 4) return runAskProjectQuestion();
      return resetSim('book');
    }
  }

  async function jumpToNode(nodeId) {
    if (state.simBusy) return;
    const isBook = nodeId.startsWith('book-');
    const isList = nodeId.startsWith('list-');
    const targetBranch = isBook ? 'book' : isList ? 'list' : state.simBranch;

    resetSim(targetBranch);

    if (nodeId === 'comment' || nodeId === 'router') return;
    await runSocialComment();
    if (nodeId === 'book-reply' || nodeId === 'book-dm' || nodeId === 'list-reply' || nodeId === 'list-dm') return;

    await runOpenTelegram();
    if (nodeId === 'book-pdf' || nodeId === 'list-pdf1') return;

    if (targetBranch === 'book') {
      await runBookBuy();
      if (nodeId === 'book-buy') return;
      await runFastForward24h();
    } else {
      await runChecklistPart2();
      if (nodeId === 'list-pdf2') return;
      await runFastForward24h();
      if (nodeId === 'list-follow') return;
      await runAskProjectQuestion();
    }
  }

  /* ---------- Event Wiring ---------- */

  function bindEvents() {
    els.testerInput.addEventListener('input', renderVerdict);

    for (const chip of els.sampleBtns) {
      chip.addEventListener('click', () => {
        els.testerInput.value = chip.dataset.sample;
        renderVerdict();
      });
    }

    els.testerRun.addEventListener('click', () => {
      const text = els.testerInput.value.trim();
      const res = matchComment(text);
      if (res.matched) {
        resetSim(res.branch, text);
        runSocialComment(text);
      } else {
        resetSim(state.simBranch);
        runSocialIgnored(text || 'красиво!');
      }
      if (window.innerWidth <= 1180) {
        els.screenSocial.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    for (const btn of els.replyBranchBtns) {
      btn.addEventListener('click', () => {
        state.replyBranch = btn.dataset.replyBranch;
        for (const b of els.replyBranchBtns) {
          const on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-checked', on ? 'true' : 'false');
        }
        renderReplyPreview(true);
      });
    }

    els.replyShuffle.addEventListener('click', shuffleReply);

    for (const btn of els.kwBranchBtns) {
      btn.addEventListener('click', () => {
        state.kwTargetBranch = btn.dataset.kwBranch;
        for (const b of els.kwBranchBtns) {
          const on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-checked', on ? 'true' : 'false');
        }
      });
    }

    els.kwForm.addEventListener('submit', handleAddKeyword);

    els.kwGroups.addEventListener('click', (ev) => {
      const btn = ev.target.closest('[data-kw-del]');
      if (!btn) return;
      const branch = btn.dataset.kwDel;
      const val = btn.dataset.kwVal;
      if (state.keywords[branch].length <= 1) return;
      state.keywords[branch] = state.keywords[branch].filter(w => w !== val);
      els.kwMsg.classList.remove('is-error');
      els.kwMsg.textContent = `Слово «${val}» удалено.`;
      renderKeywords();
      renderVerdict();
    });

    els.kwReset.addEventListener('click', () => {
      state.keywords = {
        book: [...DEFAULT_KEYWORDS.book],
        list: [...DEFAULT_KEYWORDS.list]
      };
      els.kwMsg.classList.remove('is-error');
      els.kwMsg.textContent = 'Возвращён стандартный набор кодовых слов.';
      renderKeywords();
      renderVerdict();
    });

    for (const btn of els.simBranchBtns) {
      btn.addEventListener('click', () => {
        if (btn.dataset.simBranch === state.simBranch && state.simStep === 0) return;
        resetSim(btn.dataset.simBranch);
      });
    }

    els.simNext.addEventListener('click', stepForward);
    els.simFF.addEventListener('click', () => {
      if (!state.simBusy && !els.simFF.disabled) runFastForward24h();
    });
    els.simReset.addEventListener('click', () => resetSim(state.simBranch));

    for (const node of els.nodes) {
      node.addEventListener('click', () => jumpToNode(node.dataset.node));
    }

    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(() => drawEdges());
      ro.observe(els.flowCanvas);
    }
    window.addEventListener('resize', drawEdges);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(drawEdges);
    }
  }

  /* ---------- Init ---------- */

  renderKeywords();
  renderVerdict();
  renderReplyPreview(false);
  bindEvents();
  resetSim('book');
  requestAnimationFrame(drawEdges);
})();
