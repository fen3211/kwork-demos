'use strict';

(function () {
  // ==================== УТИЛИТЫ ====================
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function formatTimestamp(date) {
    const d = date instanceof Date ? date : new Date(date);
    const pad = (v) => String(v).padStart(2, '0');
    return `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function interpolateText(template, contact) {
    return String(template || '')
      .replace(/\{\{name\}\}/g, contact.name || 'Коллега')
      .replace(/\{\{company\}\}/g, contact.company || 'вашей компании');
  }

  // ==================== НАЧАЛЬНЫЕ ДАННЫЕ ====================
  const INITIAL_ACCOUNTS = [
    { id: 'acc-1', email: 'sales01@gmail.com', role: 'Менеджер #1 · B2B', webAppCode: 'AKfycbw91A...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'auto_reply', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-2', email: 'sales02@gmail.com', role: 'Менеджер #2 · B2B', webAppCode: 'AKfycbx42K...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'auto_reply', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-3', email: 'sales03@gmail.com', role: 'Менеджер #3 · Производство', webAppCode: 'AKfycby08M...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'auto_reply', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-4', email: 'sales04@gmail.com', role: 'Менеджер #4 · Опт', webAppCode: 'AKfycbz73P...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'log_only', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-5', email: 'sales05@gmail.com', role: 'Менеджер #5 · Ритейл', webAppCode: 'AKfycba19R...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'auto_reply', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-6', email: 'sales06@gmail.com', role: 'Менеджер #6 · Логистика', webAppCode: 'AKfycbb55T...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: false, inboundMode: 'auto_reply', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-7', email: 'sales07@gmail.com', role: 'Менеджер #7 · IT / SaaS', webAppCode: 'AKfycbc84W...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'log_only', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-8', email: 'sales08@gmail.com', role: 'Менеджер #8 · Стройка', webAppCode: 'AKfycbd30Z...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'auto_reply', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-9', email: 'sales09@gmail.com', role: 'Менеджер #9 · Резерв', webAppCode: 'AKfycbe67C...exec', dailyLimit: 100, sentToday: 0, active: false, attachments: false, inboundMode: 'log_only', inboundCount: 0, autoReplyCount: 0 },
    { id: 'acc-10', email: 'sales10@gmail.com', role: 'Менеджер #10 · Крупные', webAppCode: 'AKfycbf12V...exec', dailyLimit: 100, sentToday: 0, active: true, attachments: true, inboundMode: 'auto_reply', inboundCount: 0, autoReplyCount: 0 }
  ];

  const INITIAL_TEMPLATES = [
    {
      id: 'A',
      name: 'Вариант A',
      subject: 'Коммерческое предложение для {{company}} — условия 2026',
      body: 'Здравствуйте, {{name}}! Направляем актуальные условия поставки и презентацию для {{company}}. Подскажите, удобно ли обсудить детали на этой неделе?',
      sentCount: 0,
      replyCount: 0
    },
    {
      id: 'B',
      name: 'Вариант B',
      subject: '{{name}}, подготовили расчёт и кейсы для {{company}}',
      body: 'Добрый день, {{name}}! Посмотрели направление {{company}} и собрали короткую презентацию с расчётом окупаемости. Если тема актуальна, ответьте на это письмо — пришлю прайс.',
      sentCount: 0,
      replyCount: 0
    },
    {
      id: 'C',
      name: 'Вариант C',
      subject: 'Сотрудничество с {{company}}: презентация и сроки',
      body: 'Приветствую, {{name}}! Помогаем компаниям уровня {{company}} сократить издержки на закупку до 18%. Прикрепил материалы, буду рад обратной связи.',
      sentCount: 0,
      replyCount: 0
    },
    {
      id: 'D',
      name: 'Вариант D',
      subject: 'Короткий вопрос по партнёрству для {{company}}',
      body: 'Здравствуйте, {{name}}! Подскажите, кто в {{company}} отвечает за выбор поставщиков? Готовы отправить тестовый расчёт и прайс-лист под ваши объёмы.',
      sentCount: 0,
      replyCount: 0
    }
  ];

  const INITIAL_DRIVE_FILES = [
    { id: 'drv-1', name: 'Презентация_компании_2026.pdf', kind: 'PDF', size: '2.4 МБ', driveId: '1A9xK8mPq2_Pres2026', enabled: true },
    { id: 'drv-2', name: 'Кейс_внедрения_01.png', kind: 'PNG', size: '640 КБ', driveId: '1B4zL3nRt7_CaseImg1', enabled: true },
    { id: 'drv-3', name: 'Прайс_инфографика.png', kind: 'PNG', size: '480 КБ', driveId: '1C7vM5qWx9_PriceImg', enabled: true }
  ];

  const INITIAL_AUTOREPLIES = [
    {
      id: 'ar-price',
      title: 'Запрос прайса и условий',
      keywords: 'прайс, цен, стоимост, тариф, кп, расчет, расчёт',
      subjectPrefix: 'Re:',
      body: 'Здравствуйте, {{name}}! Спасибо за быстрый ответ. Актуальный прайс-лист с партнёрской скидкой для {{company}} уже прикреплён. Подскажите ориентировочный объём, чтобы закрепить лучшую цену.'
    },
    {
      id: 'ar-call',
      title: 'Согласование созвона / встречи',
      keywords: 'созвон, встреч, завтра, звонок, зум, обсуд, время',
      subjectPrefix: 'Re:',
      body: 'Добрый день, {{name}}! Отлично, давайте созвонимся. Свободные слоты завтра с 11:00 до 16:00 по МСК. Напишите удобное время или номер — сразу пришлю приглашение в календарь.'
    },
    {
      id: 'ar-pres',
      title: 'Дополнительные кейсы и презентация',
      keywords: 'презентац, кейс, пример, подробн, материал, файл',
      subjectPrefix: 'Re:',
      body: '{{name}}, спасибо за интерес! Направляю расширенную версию презентации с кейсами для компаний уровня {{company}}. Если возникнут вопросы по срокам запуска — ответьте в эту ветку.'
    },
    {
      id: 'ar-default',
      title: 'Базовый автоответ (по умолчанию)',
      keywords: '*',
      subjectPrefix: 'Re:',
      body: 'Здравствуйте, {{name}}! Благодарю за ответ. Передал ваше сообщение профильному менеджеру по {{company}}, вернёмся с деталями в течение 30 минут.'
    }
  ];

  const SEED_CONTACTS_POOL = [
    ['a.morozov@stroyprof.ru', 'Алексей Морозов', 'СтройПроф'],
    ['e.volkova@nordlog.ru', 'Елена Волкова', 'НордЛогистик'],
    ['d.sokolov@technoprom.ru', 'Дмитрий Соколов', 'ТехноПром'],
    ['o.kuznetsova@megamart.ru', 'Ольга Кузнецова', 'МегаМарт'],
    ['i.petrov@altayopt.ru', 'Игорь Петров', 'АлтайОпт'],
    ['m.lebedeva@biofarm.ru', 'Мария Лебедева', 'БиоФарм'],
    ['s.orlov@vektor-it.ru', 'Сергей Орлов', 'Вектор ИТ'],
    ['t.novikova@uralpack.ru', 'Татьяна Новикова', 'УралПак'],
    ['v.fedorov@kamsnab.ru', 'Виктор Фёдоров', 'КамСнаб'],
    ['n.pavlov@agrotrade.ru', 'Николай Павлов', 'АгроТрейд'],
    ['k.smirnova@decorline.ru', 'Ксения Смирнова', 'ДекорЛайн'],
    ['p.zakharov@metallsib.ru', 'Павел Захаров', 'МеталлСиб'],
    ['y.belova@medtech.ru', 'Юлия Белова', 'МедТехника'],
    ['r.gusev@energoset.ru', 'Роман Гусев', 'ЭнергоСеть'],
    ['a.vinogradov@polimerpro.ru', 'Андрей Виноградов', 'ПолимерПро'],
    ['s.kozlova@ecomarket.ru', 'Светлана Козлова', 'ЭкоМаркет'],
    ['m.ivanov@gruzavto.ru', 'Максим Иванов', 'ГрузАвто'],
    ['l.romanova@textilegroup.ru', 'Лариса Романова', 'ТекстильГрупп'],
    ['e.nikitin@avtosfera.ru', 'Евгений Никитин', 'АвтоСфера'],
    ['d.popova@lightdesign.ru', 'Дарья Попова', 'ЛайтДизайн'],
    ['k.stepanov@holodmash.ru', 'Константин Степанов', 'ХолодМаш'],
    ['v.tarasova@finexpert.ru', 'Валерия Тарасова', 'ФинЭксперт'],
    ['o.melnikov@sibstroy.ru', 'Олег Мельников', 'СибСтрой'],
    ['i.karpova@printmaster.ru', 'Ирина Карпова', 'ПринтМастер'],
    ['a.egorov@optika-lab.ru', 'Артём Егоров', 'ОптикаЛаб'],
    ['n.sorokina@greenfood.ru', 'Наталья Сорокина', 'ГринФуд'],
    ['g.titov@promvent.ru', 'Григорий Титов', 'ПромВент'],
    ['e.frolova@homeplus.ru', 'Екатерина Фролова', 'ХоумПлюс'],
    ['v.kiselev@betonbase.ru', 'Владимир Киселёв', 'БетонБаза'],
    ['a.vorobyeva@smartretail.ru', 'Анна Воробьёва', 'СмартРитейл'],
    ['d.krylov@cablepro.ru', 'Денис Крылов', 'КабельПро'],
    ['m.savelyeva@packservice.ru', 'Марина Савельева', 'ПакСервис'],
    ['i.belyaev@rosteh.ru', 'Илья Беляев', 'РосТехСнаб'],
    ['o.danilova@artglass.ru', 'Оксана Данилова', 'АртГласс'],
    ['s.kovalev@transcargo.ru', 'Станислав Ковалёв', 'ТрансКарго'],
    ['t.makarova@cleanpro.ru', 'Тамара Макарова', 'КлинПро'],
    ['a.komarov@metallopt.ru', 'Антон Комаров', 'МеталлОпт'],
    ['e.gromova@designburo.ru', 'Евгения Громова', 'ДизайнБюро'],
    ['r.filippov@servicedesk.ru', 'Руслан Филиппов', 'СервисДеск'],
    ['v.antonova@pharmalog.ru', 'Вера Антонова', 'ФармаЛог']
  ];

  const INBOUND_SAMPLE_MESSAGES = [
    'Здравствуйте! Тема интересная, пришлите, пожалуйста, актуальный прайс-лист и условия отсрочки.',
    'Добрый день! Посмотрели презентацию, готовы обсудить детали. Давайте запланируем созвон завтра после 14:00?',
    'Приветствую! Есть ли у вас подробные кейсы по внедрению для оптовых компаний? Пришлите материалы.',
    'Спасибо за письмо. Подскажите ориентировочную стоимость партии от 500 единиц и сроки доставки.',
    'Здравствуйте, переслала ваше предложение руководителю отдела закупок. Можно созвониться в четверг?',
    'Добрый день! Интересует сотрудничество, но файл презентации хотим посмотреть в расширенной версии.'
  ];

  // ==================== КОД APPS SCRIPT (ДЛЯ МОДАЛКИ) ====================
  const CODE_MASTER_GS = `/**
 * Master.gs — Главный скрипт Google Таблицы (управление 10+ аккаунтами Gmail)
 * Листы: "Аккаунты", "База контактов", "Шаблоны", "Автоответы", "Логи"
 */
const SHARED_SECRET = 'REPLACE_WITH_YOUR_SECRET_TOKEN';
const BATCH_SIZE = 15; // писем за один запуск триггера

function runCampaignBatch() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cfg = getConfig_(ss); // шаг ротации (5/10/15/20), глобальный флаг вложений, ID файлов Drive
  const accounts = getActiveAccounts_(ss); // активные аккаунты с остатком лимита < 100
  if (!accounts.length) return;

  const templates = getTemplates_(ss); // Варианты A, B, C, D
  const contactsSheet = ss.getSheetByName('База контактов');
  const rows = contactsSheet.getDataRange().getValues();
  let sentNow = 0;
  let totalSentSeq = Number(PropertiesService.getScriptProperties().getProperty('TOTAL_SENT') || 0);

  for (let r = 1; r < rows.length && sentNow < BATCH_SIZE; r++) {
    const [email, name, company, rowAtt, rowAuto, status] = rows[r];
    if (!email || status !== 'В очереди') continue;

    // 1. Выбор аккаунта с минимальной загрузкой за сегодня
    const acc = pickLeastLoadedAccount_(accounts);
    if (!acc) break;

    // 2. Ротация текста каждые 5 / 10 / 15 / 20 писем
    const tplIdx = Math.floor(totalSentSeq / cfg.rotationStep) % templates.length;
    const tpl = templates[tplIdx];

    // 3. Проверка флага вложений (глобально + аккаунт + строка)
    const attachIds = (cfg.attachmentsEnabled && acc.attachments && rowAtt === true)
      ? cfg.driveFileIds
      : [];

    // 4. Отправка через Web App Agent конкретного Gmail-ящика
    const res = callAgent_(acc.webAppUrl, {
      action: 'send',
      secret: SHARED_SECRET,
      to: email,
      subject: fillVars_(tpl.subject, { name, company }),
      body: fillVars_(tpl.body, { name, company }),
      attachmentIds: attachIds
    });

    if (res.ok) {
      acc.sentToday++;
      totalSentSeq++;
      sentNow++;
      contactsSheet.getRange(r + 1, 6, 1, 3).setValues([['Отправлено', tpl.name, acc.email]]);
      appendLog_(ss, 'Исходящее', acc.email, email, tpl.name + (attachIds.length ? ' + файлы' : ''), tpl.subject);
    }
  }

  PropertiesService.getScriptProperties().setProperty('TOTAL_SENT', String(totalSentSeq));
  saveAccountCounters_(ss, accounts);
}

/**
 * Триггер каждые 5 минут: собирает входящие со всех 10 аккаунтов,
 * пишет текст входящего письма в лист "Логи" и при включённом режиме шлёт автоответ.
 */
function syncInboundAndAutoReply() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const cfg = getConfig_(ss);
  const accounts = getAllAccounts_(ss);
  const autoReplies = getAutoReplies_(ss);

  accounts.forEach((acc) => {
    const res = callAgent_(acc.webAppUrl, { action: 'fetch_inbox', secret: SHARED_SECRET });
    if (!res.ok || !res.messages.length) return;

    res.messages.forEach((msg) => {
      // Всегда записываем входящее письмо и его текст в лист "Логи"
      appendLog_(ss, 'Входящее', acc.email, msg.fromEmail, 'Входящий ответ', msg.body);

      const contact = findContactByEmail_(ss, msg.fromEmail);
      const shouldAutoReply = cfg.globalInboundMode === 'auto_reply'
        && acc.inboundMode === 'auto_reply'
        && (!contact || contact.autoReply === true);

      if (!shouldAutoReply) return; // Режим 1: Только лог

      // Режим 2: Подбор заготовленного ответа из базы автоответов и отправка
      const replyTpl = matchAutoReply_(autoReplies, msg.body);
      const replyText = fillVars_(replyTpl.body, contact || { name: msg.fromName, company: '' });

      const replyRes = callAgent_(acc.webAppUrl, {
        action: 'reply',
        secret: SHARED_SECRET,
        threadId: msg.threadId,
        body: replyText
      });

      if (replyRes.ok) {
        appendLog_(ss, 'Автоответ', acc.email, msg.fromEmail, replyTpl.title, replyText);
      }
    });
  });
}

function callAgent_(url, payload) {
  const response = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });
  return JSON.parse(response.getContentText());
}`;

  const CODE_AGENT_GS = `/**
 * Agent.gs — Копируемый мини-скрипт для каждого из 10 Gmail-аккаунтов.
 * Развернуть как Web App:
 *   Выполнять от имени: "Меня" (владелец ящика)
 *   Доступ: "Все" (защита через SHARED_SECRET)
 */
const SHARED_SECRET = 'REPLACE_WITH_YOUR_SECRET_TOKEN';
const PROCESSED_LABEL = 'Mailer_Logged';

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    if (req.secret !== SHARED_SECRET) {
      return jsonOut_({ ok: false, error: 'Unauthorized' });
    }

    if (req.action === 'send') {
      const options = {};
      if (Array.isArray(req.attachmentIds) && req.attachmentIds.length > 0) {
        options.attachments = req.attachmentIds.map((id) => DriveApp.getFileById(id).getBlob());
      }
      GmailApp.sendEmail(req.to, req.subject, req.body, options);
      return jsonOut_({ ok: true });
    }

    if (req.action === 'fetch_inbox') {
      const label = GmailApp.getUserLabelByName(PROCESSED_LABEL) || GmailApp.createLabel(PROCESSED_LABEL);
      const threads = GmailApp.search('in:inbox is:unread -label:' + PROCESSED_LABEL, 0, 20);
      const messages = [];

      threads.forEach((thread) => {
        const lastMsg = thread.getMessages().pop();
        if (!lastMsg || lastMsg.getFrom().indexOf(Session.getActiveUser().getEmail()) !== -1) return;

        messages.push({
          threadId: thread.getId(),
          fromEmail: extractEmail_(lastMsg.getFrom()),
          fromName: lastMsg.getFrom().split('<')[0].trim(),
          subject: lastMsg.getSubject(),
          body: lastMsg.getPlainBody().slice(0, 1500),
          date: lastMsg.getDate().toISOString()
        });
        thread.addLabel(label);
      });

      return jsonOut_({ ok: true, messages: messages });
    }

    if (req.action === 'reply') {
      const thread = GmailApp.getThreadById(req.threadId);
      if (thread) thread.reply(req.body);
      return jsonOut_({ ok: true });
    }

    return jsonOut_({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  }
}

function extractEmail_(raw) {
  const m = String(raw).match(/<([^>]+)>/);
  return m ? m[1].trim() : String(raw).trim();
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}`;

  const GUIDE_STEPS = [
    {
      title: '1. Создайте главную Google Таблицу и скопируйте Master.gs',
      text: 'Откройте Google Таблицу с листами «Аккаунты», «База контактов», «Шаблоны», «Автоответы» и «Логи». Перейдите в Расширения → Apps Script и вставьте код из вкладки Master.gs.'
    },
    {
      title: '2. Подключите 10 аккаунтов Gmail через мини-скрипт Agent.gs',
      text: 'На каждом из 10 Gmail-ящиков откройте script.google.com, создайте проект, вставьте Agent.gs и задайте единый SHARED_SECRET. Нажмите «Начать развёртывание» → «Веб-приложение» (Запуск от имени: Меня, Доступ: Все).'
    },
    {
      title: '3. Вставьте полученные URL Web App в лист «Аккаунты»',
      text: 'Скопируйте 10 ссылок вида https://script.google.com/macros/s/.../exec в лист «Аккаунты». Здесь же управляйте флагами «Активен», «Вложения» и режимом входящих («Автоответ» / «Только лог»).'
    },
    {
      title: '4. Настройте вложения в Google Drive (отключаемая функция)',
      text: 'Загрузите презентацию (.pdf) и изображения (.png) в общую папку Google Drive, выдайте 10 ящикам права «Читатель» и вставьте ID файлов в лист «Шаблоны». Отключить вложения можно глобально, по аккаунту или по строке контакта.'
    },
    {
      title: '5. Выберите шаг ротации текстов (5 / 10 / 15 / 20 писем)',
      text: 'Заполните варианты A / B / C / D в листе «Шаблоны» и укажите шаг ротации. Master.gs автоматически переключит текст после каждого N-го отправленного письма.'
    },
    {
      title: '6. Включите два триггера по времени и проверьте лимиты',
      text: 'В Apps Script мастер-таблицы добавьте триггеры: runCampaignBatch (каждые 15–30 минут) и syncInboundAndAutoReply (каждые 5 минут). Бесплатный Gmail даёт 100 писем/сутки на ящик (1 000 писем на 10 аккаунтов), Google Workspace — до 1 500 на ящик.'
    }
  ];

  // ==================== СОСТОЯНИЕ ПРИЛОЖЕНИЯ ====================
  const state = {
    activeSheet: 'accounts',
    activeCodeTab: 'master',
    rotationStep: 10,
    totalSentSequence: 0,
    attachmentsEnabled: true,
    globalInboundMode: 'auto_reply', // 'auto_reply' | 'log_only'
    contactFilter: 'all',
    contactSearch: '',
    logTypeFilter: 'all',
    logAccountFilter: 'all',
    logSearch: '',
    accounts: INITIAL_ACCOUNTS.map((a) => ({ ...a })),
    templates: INITIAL_TEMPLATES.map((t) => ({ ...t })),
    driveFiles: INITIAL_DRIVE_FILES.map((f) => ({ ...f })),
    autoReplies: INITIAL_AUTOREPLIES.map((r) => ({ ...r })),
    contacts: [],
    logs: [],
    inboundMessages: [],
    nextContactId: 1,
    nextLogId: 1,
    sampleInboundCursor: 0,
    seedCursor: 0
  };

  // ==================== ИНИЦИАЛИЗАЦИЯ ДЕМО-ИСТОРИИ ====================
  function initDemoData() {
    const baseTime = Date.now() - 1000 * 60 * 145; // 2.5 часа назад

    // Создаём 40 контактов из пула
    SEED_CONTACTS_POOL.forEach((item, idx) => {
      state.contacts.push({
        id: state.nextContactId++,
        email: item[0],
        name: item[1],
        company: item[2],
        attachments: idx % 7 !== 0, // у части строк вложения выключены для демонстрации
        autoReply: idx % 5 !== 0,   // у части строк стоит "Только лог"
        status: 'queued',
        templateId: null,
        senderEmail: null,
        attachedFiles: [],
        sentAt: null
      });
    });
    state.seedCursor = SEED_CONTACTS_POOL.length;

    // Прогоняем 20 стартовых писем, чтобы все 6 листов сразу были наполнены реальными согласованными данными
    let cursorTime = baseTime;
    const activeAccounts = state.accounts.filter((a) => a.active);
    for (let i = 0; i < 20; i++) {
      cursorTime += 1000 * 60 * 4 + 13000;
      const contact = state.contacts[i];
      const account = activeAccounts[i % activeAccounts.length];
      sendSingleEmail(contact, account, new Date(cursorTime));
    }

    // Симулируем 4 входящих ответа с разной логикой (2 автоответа из базы + 2 "Только лог")
    const inboundDemoSetup = [
      { contactIdx: 2, text: INBOUND_SAMPLE_MESSAGES[0], offsetMin: 18 }, // acc-3 (auto_reply) -> Автоответ (прайс)
      { contactIdx: 3, text: INBOUND_SAMPLE_MESSAGES[1], offsetMin: 31 }, // acc-4 (log_only) -> Только лог
      { contactIdx: 1, text: INBOUND_SAMPLE_MESSAGES[2], offsetMin: 44 }, // acc-2 (auto_reply) -> Автоответ (кейсы)
      { contactIdx: 6, text: INBOUND_SAMPLE_MESSAGES[3], offsetMin: 56 }  // acc-7 (log_only) -> Только лог
    ];

    inboundDemoSetup.forEach((entry) => {
      const contact = state.contacts[entry.contactIdx];
      const msgTime = new Date(cursorTime + entry.offsetMin * 60 * 1000);
      processInboundMessage(contact, entry.text, msgTime);
    });
  }

  // ==================== БИЗНЕС-ЛОГИКА ====================
  function getActiveDriveFiles() {
    if (!state.attachmentsEnabled) return [];
    return state.driveFiles.filter((f) => f.enabled);
  }

  function getTemplateForSequence(seqIndex) {
    const idx = Math.floor(seqIndex / state.rotationStep) % state.templates.length;
    return state.templates[idx];
  }

  function pickAccountForSend() {
    const eligible = state.accounts.filter((a) => a.active && a.sentToday < a.dailyLimit);
    if (!eligible.length) return null;
    eligible.sort((a, b) => a.sentToday - b.sentToday);
    return eligible[0];
  }

  function sendSingleEmail(contact, account, timestamp) {
    const tpl = getTemplateForSequence(state.totalSentSequence);
    const activeFiles = getActiveDriveFiles();
    const shouldAttach = state.attachmentsEnabled && account.attachments && contact.attachments && activeFiles.length > 0;
    const attachedNames = shouldAttach ? activeFiles.map((f) => f.name) : [];

    const subject = interpolateText(tpl.subject, contact);

    contact.status = 'sent';
    contact.templateId = tpl.id;
    contact.senderEmail = account.email;
    contact.attachedFiles = attachedNames;
    contact.sentAt = formatTimestamp(timestamp);

    account.sentToday += 1;
    tpl.sentCount += 1;
    state.totalSentSequence += 1;

    let attachLabel = 'Без вложений';
    if (attachedNames.length > 0) {
      const pdfCount = activeFiles.filter((f) => f.kind === 'PDF').length;
      const imgCount = activeFiles.filter((f) => f.kind !== 'PDF').length;
      const parts = [];
      if (pdfCount) parts.push(`${pdfCount} PDF`);
      if (imgCount) parts.push(`${imgCount} IMG`);
      attachLabel = `${tpl.name} · ${parts.join(' + ')}`;
    } else {
      const reason = !state.attachmentsEnabled
        ? 'выкл. глобально'
        : (!account.attachments ? 'выкл. у ящика' : (!contact.attachments ? 'выкл. у строки' : 'нет файлов'));
      attachLabel = `${tpl.name} · без файлов (${reason})`;
    }

    addLog({
      time: formatTimestamp(timestamp),
      type: 'outbound',
      accountEmail: account.email,
      clientEmail: contact.email,
      clientName: `${contact.name} (${contact.company})`,
      meta: attachLabel,
      details: `Тема: ${subject}`,
      quote: null
    });

    return { template: tpl, attachedCount: attachedNames.length };
  }

  function matchAutoReply(incomingText) {
    const lower = String(incomingText || '').toLowerCase();
    for (let i = 0; i < state.autoReplies.length; i++) {
      const item = state.autoReplies[i];
      if (item.keywords.trim() === '*') continue;
      const words = item.keywords.split(',').map((w) => w.trim().toLowerCase()).filter(Boolean);
      if (words.some((w) => lower.includes(w))) {
        return item;
      }
    }
    return state.autoReplies[state.autoReplies.length - 1];
  }

  function processInboundMessage(contact, messageText, timestamp) {
    const account = state.accounts.find((a) => a.email === contact.senderEmail) || state.accounts[0];
    const tpl = state.templates.find((t) => t.id === contact.templateId);
    const timeStr = formatTimestamp(timestamp);

    account.inboundCount += 1;
    if (tpl) tpl.replyCount += 1;

    // 1. Всегда фиксируем входящее письмо и текст клиента в Логах
    addLog({
      time: timeStr,
      type: 'inbound',
      accountEmail: account.email,
      clientEmail: contact.email,
      clientName: `${contact.name} (${contact.company})`,
      meta: tpl ? `Ответ на ${tpl.name}` : 'Входящее письмо',
      details: 'Получен ответ клиента:',
      quote: messageText
    });

    // 2. Определяем режим обработки (Режим 1: Только лог / Режим 2: Автоответ из базы)
    let autoReplySent = false;
    let autoReplyBlockReason = '';
    let autoReplyTitle = '';
    let autoReplyBody = '';

    if (state.globalInboundMode === 'log_only') {
      autoReplyBlockReason = 'Глобальный режим «Только лог»';
    } else if (account.inboundMode === 'log_only') {
      autoReplyBlockReason = `У ящика ${account.email} включён режим «Только лог»`;
    } else if (!contact.autoReply) {
      autoReplyBlockReason = 'У строки контакта отключён автоответ';
    } else {
      const matched = matchAutoReply(messageText);
      autoReplyTitle = matched.title;
      autoReplyBody = interpolateText(matched.body, contact);
      autoReplySent = true;
      account.autoReplyCount += 1;
      contact.status = 'autoreplied';

      addLog({
        time: formatTimestamp(new Date(timestamp.getTime() + 4000)),
        type: 'autoreply',
        accountEmail: account.email,
        clientEmail: contact.email,
        clientName: `${contact.name} (${contact.company})`,
        meta: `Автоответ · ${autoReplyTitle}`,
        details: 'Отправлен заготовленный автоответ:',
        quote: autoReplyBody
      });
    }

    if (!autoReplySent) {
      contact.status = 'replied';
    }

    state.inboundMessages.unshift({
      id: `inb-${state.nextLogId}`,
      time: timeStr,
      accountEmail: account.email,
      clientEmail: contact.email,
      clientName: contact.name,
      company: contact.company,
      body: messageText,
      autoReplySent,
      autoReplyTitle,
      autoReplyBody,
      autoReplyBlockReason
    });

    return {
      accountEmail: account.email,
      clientEmail: contact.email,
      autoReplySent,
      autoReplyTitle,
      autoReplyBlockReason
    };
  }

  function addLog(entry) {
    state.logs.unshift({
      id: state.nextLogId++,
      ...entry
    });
  }

  // ==================== ДЕЙСТВИЯ ПОЛЬЗОВАТЕЛЯ ====================
  function runCampaign15() {
    const queued = state.contacts.filter((c) => c.status === 'queued');
    if (!queued.length) {
      showToast(
        'Очередь контактов пуста',
        'Нажмите «+ Добавить 15 контактов в очередь» на листе «База контактов» или добавьте email вручную.',
        'warn'
      );
      return;
    }

    const availableAccounts = state.accounts.filter((a) => a.active && a.sentToday < a.dailyLimit);
    if (!availableAccounts.length) {
      showToast(
        'Нет доступных аккаунтов',
        'Все 10 аккаунтов либо отключены, либо достигли дневного лимита 100 писем.',
        'warn'
      );
      return;
    }

    const batchLimit = Math.min(15, queued.length);
    let sentCount = 0;
    let withAttachments = 0;
    const usedTemplates = new Set();
    const usedAccounts = new Set();
    const now = Date.now();

    for (let i = 0; i < batchLimit; i++) {
      const account = pickAccountForSend();
      if (!account) break;
      const contact = queued[i];
      const result = sendSingleEmail(contact, account, new Date(now + i * 1000));
      sentCount += 1;
      if (result.attachedCount > 0) withAttachments += 1;
      usedTemplates.add(result.template.name);
      usedAccounts.add(account.email);
    }

    renderAll();
    showToast(
      `Отправлено ${sentCount} писем (шаг ротации: ${state.rotationStep})`,
      `Аккаунтов: ${usedAccounts.size} · Шаблоны: ${Array.from(usedTemplates).join(', ')} · С вложениями: ${withAttachments}`,
      'success'
    );
  }

  function simulateInboundReply() {
    const sentCandidates = state.contacts.filter((c) => c.status === 'sent');
    const fallbackCandidates = state.contacts.filter((c) => c.status === 'replied' || c.status === 'autoreplied');
    const pool = sentCandidates.length ? sentCandidates : fallbackCandidates;

    if (!pool.length) {
      showToast(
        'Нет отправленных писем',
        'Сначала запустите рассылку, чтобы клиенты могли ответить на письма.',
        'warn'
      );
      return;
    }

    const contact = pool[Math.floor(Math.random() * pool.length)];
    const sampleText = INBOUND_SAMPLE_MESSAGES[state.sampleInboundCursor % INBOUND_SAMPLE_MESSAGES.length];
    state.sampleInboundCursor += 1;

    const result = processInboundMessage(contact, sampleText, new Date());
    renderAll();

    if (result.autoReplySent) {
      showToast(
        `Входящее → Автоответ отправлен`,
        `${result.clientEmail} → ${result.accountEmail}. Записано в Логи + отправлен «${result.autoReplyTitle}».`,
        'info'
      );
    } else {
      showToast(
        `Входящее записано (Только лог)`,
        `${result.clientEmail} → ${result.accountEmail}. Причина: ${result.autoReplyBlockReason}.`,
        'info'
      );
    }
  }

  function addSeedContactsBatch() {
    const domains = ['group.ru', 'trade.ru', 'snab.ru', 'tech.ru', 'stroy.ru'];
    const names = ['Андрей', 'Ольга', 'Денис', 'Марина', 'Сергей', 'Наталья', 'Игорь', 'Елена', 'Максим', 'Юлия', 'Роман', 'Ксения', 'Павел', 'Анна', 'Виктор'];
    const companies = ['АльфаПром', 'ГрандЛог', 'СибВектор', 'ПрофСнаб', 'МегаСтрой', 'БалтОпт', 'ТехСервис', 'ВостокПак', 'НордТрейд', 'РусМеталл', 'ЭкоСфера', 'ПромКомплект', 'ЛидерАвто', 'АгроГрупп', 'СмартСбыт'];

    for (let i = 0; i < 15; i++) {
      const n = state.seedCursor + 1;
      state.seedCursor += 1;
      const firstName = names[i % names.length];
      const company = companies[i % companies.length];
      const domain = domains[i % domains.length];
      state.contacts.push({
        id: state.nextContactId++,
        email: `lead${n}@${domain}`,
        name: `${firstName} #${n}`,
        company: `ООО ${company}`,
        attachments: i % 4 !== 0,
        autoReply: i % 3 !== 0,
        status: 'queued',
        templateId: null,
        senderEmail: null,
        attachedFiles: [],
        sentAt: null
      });
    }

    renderAll();
    showToast('База пополнена (+15 контактов)', 'Новые адреса добавлены в очередь со статусом «В очереди».', 'success');
  }

  function exportLogsCsv() {
    const headers = ['ID', 'Дата и время', 'Тип', 'Аккаунт Gmail', 'Клиент Email', 'Клиент', 'Шаблон / Вложение', 'Детали / Текст письма'];
    const esc = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const typeMap = { outbound: 'Исходящее', inbound: 'Входящее', autoreply: 'Автоответ' };

    const lines = [headers.map(esc).join(';')];
    state.logs.forEach((log) => {
      const fullText = log.quote ? `${log.details} ${log.quote}` : log.details;
      lines.push([
        log.id,
        log.time,
        typeMap[log.type] || log.type,
        log.accountEmail,
        log.clientEmail,
        log.clientName,
        log.meta,
        fullText
      ].map(esc).join(';'));
    });

    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'gmail-mailer-logs.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Экспорт завершён', `Выгружено ${state.logs.length} записей в gmail-mailer-logs.csv.`, 'success');
  }

  // ==================== РЕНДЕР ИНТЕРФЕЙСА ====================
  function renderTopMetrics() {
    const totalSent = state.accounts.reduce((s, a) => s + a.sentToday, 0);
    const totalLimit = state.accounts.reduce((s, a) => s + a.dailyLimit, 0);
    const totalInbound = state.accounts.reduce((s, a) => s + a.inboundCount, 0);
    const totalAuto = state.accounts.reduce((s, a) => s + a.autoReplyCount, 0);
    const activeAccCount = state.accounts.filter((a) => a.active).length;
    const autoAccCount = state.accounts.filter((a) => a.inboundMode === 'auto_reply').length;
    const queuedCount = state.contacts.filter((c) => c.status === 'queued').length;

    document.getElementById('metric-sent').textContent = formatNumber(totalSent);
    document.getElementById('metric-limit').textContent = `${formatNumber(totalSent)} / ${formatNumber(totalLimit)}`;
    document.getElementById('metric-inbound').textContent = formatNumber(totalInbound);
    document.getElementById('metric-autoreplies').textContent = formatNumber(totalAuto);

    document.getElementById('badge-accounts').textContent = `${activeAccCount}/10`;
    document.getElementById('badge-contacts').textContent = `${queuedCount} оч.`;
    document.getElementById('badge-rotation').textContent = `шаг ${state.rotationStep}`;
    document.getElementById('badge-inbound').textContent = String(totalInbound);
    document.getElementById('badge-logs').textContent = String(state.logs.length);

    // Строка формул Google Sheets
    const sheetRefs = {
      accounts: 'Аккаунты!A1:G11',
      contacts: `База_контактов!A1:H${state.contacts.length + 1}`,
      templates: 'Шаблоны!A1:E12',
      inbound: 'Автоответы!A1:D15',
      logs: `Логи!A1:F${state.logs.length + 1}`,
      stats: 'Статистика!A1:F20'
    };
    const nextTpl = getTemplateForSequence(state.totalSentSequence);
    const attText = state.attachmentsEnabled ? `ON(${getActiveDriveFiles().length})` : 'OFF';
    const modeText = state.globalInboundMode === 'auto_reply' ? `AUTO(${autoAccCount}/10)` : 'LOG_ONLY';

    document.getElementById('cell-ref').textContent = sheetRefs[state.activeSheet] || 'Master!A1';
    document.getElementById('formula-summary').textContent =
      `=MAILER_ENGINE(accounts:${activeAccCount}/10; rotation_step:${state.rotationStep}; next:"${nextTpl.name}"; attachments:${attText}; inbound:${modeText})`;
  }

  function renderAccountsSheet() {
    const tbody = document.getElementById('accounts-tbody');
    tbody.innerHTML = state.accounts.map((acc, index) => {
      const pct = Math.min(100, Math.round((acc.sentToday / acc.dailyLimit) * 100));
      let barClass = '';
      if (pct >= 100) barClass = 'progress-fill--red';
      else if (pct >= 80) barClass = 'progress-fill--amber';

      let statusBadge = '<span class="badge badge-green">Подключён</span>';
      if (!acc.active) statusBadge = '<span class="badge badge-slate">Пауза</span>';
      else if (acc.sentToday >= acc.dailyLimit) statusBadge = '<span class="badge badge-red">Лимит 100/100</span>';

      const attHint = !state.attachmentsEnabled
        ? '<span class="cell-sub">Выкл. глобально</span>'
        : (acc.attachments ? '<span class="switch-caption">Вкл.</span>' : '<span class="switch-caption">Выкл.</span>');

      return `
        <tr class="${acc.active ? '' : 'row-disabled'}" data-account-id="${escapeHtml(acc.id)}">
          <td class="col-rownum">${index + 1}</td>
          <td>
            <div class="cell-primary mono">${escapeHtml(acc.email)}</div>
            <span class="cell-sub">${escapeHtml(acc.role)}</span>
          </td>
          <td>
            ${statusBadge}
            <span class="cell-sub mono">${escapeHtml(acc.webAppCode)}</span>
          </td>
          <td class="limit-cell">
            <div class="limit-top mono">
              <span>${acc.sentToday} / ${acc.dailyLimit}</span>
              <span>${pct}%</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${barClass}" style="width: ${pct}%"></div>
            </div>
          </td>
          <td>
            <div class="switch-cell">
              <label class="switch" aria-label="Активность ${escapeHtml(acc.email)}">
                <input type="checkbox" data-acc-toggle="active" data-acc-id="${escapeHtml(acc.id)}" ${acc.active ? 'checked' : ''}>
                <span class="switch-slider"></span>
              </label>
              <span class="switch-caption">${acc.active ? 'Да' : 'Пауза'}</span>
            </div>
          </td>
          <td>
            <div class="switch-cell">
              <label class="switch" aria-label="Вложения для ${escapeHtml(acc.email)}">
                <input type="checkbox" data-acc-toggle="attachments" data-acc-id="${escapeHtml(acc.id)}" ${acc.attachments ? 'checked' : ''}>
                <span class="switch-slider"></span>
              </label>
              ${attHint}
            </div>
          </td>
          <td>
            <div class="mini-seg" role="group" aria-label="Режим входящих ${escapeHtml(acc.email)}">
              <button type="button" class="mini-seg-btn ${acc.inboundMode === 'auto_reply' ? 'is-active' : ''}" data-acc-mode="auto_reply" data-acc-id="${escapeHtml(acc.id)}">Автоответ</button>
              <button type="button" class="mini-seg-btn ${acc.inboundMode === 'log_only' ? 'is-active' : ''}" data-acc-mode="log_only" data-mode="log_only" data-acc-id="${escapeHtml(acc.id)}">Только лог</button>
            </div>
          </td>
          <td class="mono">
            <span>${acc.inboundCount} вход.</span>
            <span class="cell-sub">${acc.autoReplyCount} авто</span>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderContactsSheet() {
    const tbody = document.getElementById('contacts-tbody');
    const q = state.contactSearch.trim().toLowerCase();

    const filtered = state.contacts.filter((c) => {
      if (state.contactFilter !== 'all' && c.status !== state.contactFilter) return false;
      if (q) {
        const hay = `${c.email} ${c.name} ${c.company} ${c.senderEmail || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="9" class="empty-cell">По выбранному фильтру контактов не найдено.</td></tr>';
      return;
    }

    const statusBadgeMap = {
      queued: '<span class="badge badge-slate">В очереди</span>',
      sent: '<span class="badge badge-green">Отправлено</span>',
      replied: '<span class="badge badge-blue">Входящий ответ</span>',
      autoreplied: '<span class="badge badge-amber">Автоответ отправлен</span>'
    };

    tbody.innerHTML = filtered.map((c, idx) => {
      const tplBadge = c.templateId
        ? `<span class="badge badge-slate mono">Вариант ${escapeHtml(c.templateId)}</span>`
        : '<span class="cell-sub">—</span>';

      const filesText = c.sentAt
        ? (c.attachedFiles.length ? `📎 ${c.attachedFiles.length} файла` : 'Без файлов')
        : (c.attachments && state.attachmentsEnabled ? 'Прикрепятся' : 'Отключены');

      return `
        <tr>
          <td class="col-rownum">${idx + 1}</td>
          <td class="mono">${escapeHtml(c.email)}</td>
          <td>
            <div class="cell-primary">${escapeHtml(c.name)}</div>
            <span class="cell-sub">${escapeHtml(c.company)}</span>
          </td>
          <td>
            <div class="switch-cell">
              <label class="switch" aria-label="Вложения для ${escapeHtml(c.email)}">
                <input type="checkbox" data-contact-toggle="attachments" data-contact-id="${c.id}" ${c.attachments ? 'checked' : ''}>
                <span class="switch-slider"></span>
              </label>
              <span class="switch-caption">${c.attachments ? 'Да' : 'Нет'}</span>
            </div>
          </td>
          <td>
            <div class="switch-cell">
              <label class="switch" aria-label="Автоответ для ${escapeHtml(c.email)}">
                <input type="checkbox" data-contact-toggle="autoReply" data-contact-id="${c.id}" ${c.autoReply ? 'checked' : ''}>
                <span class="switch-slider"></span>
              </label>
              <span class="switch-caption">${c.autoReply ? 'Автоответ' : 'Только лог'}</span>
            </div>
          </td>
          <td>${statusBadgeMap[c.status] || escapeHtml(c.status)}</td>
          <td>${tplBadge}</td>
          <td class="mono">${c.senderEmail ? escapeHtml(c.senderEmail) : '<span class="cell-sub">—</span>'}</td>
          <td>
            <div class="cell-primary">${escapeHtml(filesText)}</div>
            <span class="cell-sub mono">${c.sentAt ? escapeHtml(c.sentAt) : 'Ожидает'}</span>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderTemplatesSheet() {
    // Кнопки шага ротации
    document.querySelectorAll('#rotation-step-selector .step-btn').forEach((btn) => {
      const step = Number(btn.getAttribute('data-step'));
      btn.classList.toggle('is-active', step === state.rotationStep);
    });

    document.getElementById('rotation-step-badge').textContent = `Каждые ${state.rotationStep} писем`;

    const nextSeq = state.totalSentSequence;
    const nextTpl = getTemplateForSequence(nextSeq);
    const positionInStep = nextSeq % state.rotationStep;
    const remaining = state.rotationStep - positionInStep;
    const pct = Math.round((positionInStep / state.rotationStep) * 100);

    document.getElementById('next-template-badge').textContent = nextTpl.name;
    document.getElementById('next-mail-index').textContent = `#${nextSeq + 1}`;
    document.getElementById('next-switch-left').textContent = `${remaining} пис.`;
    document.getElementById('rotation-progress-bar').style.width = `${pct}%`;

    // Лента прогноза ближайших 15 отправок
    const queuePreview = document.getElementById('rotation-queue-preview');
    const chips = [];
    for (let i = 0; i < 15; i++) {
      const seq = nextSeq + i;
      const tpl = getTemplateForSequence(seq);
      chips.push(`
        <div class="rot-chip rot-chip--${escapeHtml(tpl.id)}" title="Письмо #${seq + 1}: ${escapeHtml(tpl.name)}">
          <strong>${escapeHtml(tpl.id)}</strong>
          <span>#${seq + 1}</span>
        </div>
      `);
    }
    queuePreview.innerHTML = chips.join('');

    // Вложения Google Drive
    const globalAttToggle = document.getElementById('global-attachments-toggle');
    globalAttToggle.checked = state.attachmentsEnabled;
    document.getElementById('attachments-status-hint').textContent = state.attachmentsEnabled
      ? 'Глобально включено. Файлы прикрепляются, если вложения активны у аккаунта и у строки контакта.'
      : 'Глобально ОТКЛЮЧЕНО. Все письма уходят без презентации и изображений независимо от настроек аккаунтов.';

    const filesList = document.getElementById('drive-files-list');
    filesList.innerHTML = state.driveFiles.map((file) => `
      <label class="drive-file-item ${state.attachmentsEnabled && file.enabled ? '' : 'is-muted'}">
        <span class="drive-file-left">
          <input type="checkbox" data-drive-file="${escapeHtml(file.id)}" ${file.enabled ? 'checked' : ''} ${state.attachmentsEnabled ? '' : 'disabled'}>
          <span class="drive-file-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span>
        </span>
        <span class="drive-file-meta mono">${escapeHtml(file.kind)} · ${escapeHtml(file.size)}</span>
      </label>
    `).join('');

    // Карточки редактирования 4 вариантов писем
    const cardsWrap = document.getElementById('template-cards');
    cardsWrap.innerHTML = state.templates.map((tpl) => {
      const isNext = tpl.id === nextTpl.id;
      return `
        <div class="template-card ${isNext ? 'is-next' : ''}">
          <div class="template-card-head">
            <div style="display:flex;align-items:center;gap:6px;">
              <strong>${escapeHtml(tpl.name)}</strong>
              ${isNext ? '<span class="badge badge-green">Следующий</span>' : ''}
            </div>
            <span class="badge badge-slate mono">Отправлено: ${tpl.sentCount}</span>
          </div>
          <div>
            <label class="template-field-label" for="tpl-subj-${escapeHtml(tpl.id)}">Заголовок письма</label>
            <input type="text" class="template-input" id="tpl-subj-${escapeHtml(tpl.id)}" data-tpl-field="subject" data-tpl-id="${escapeHtml(tpl.id)}" value="${escapeHtml(tpl.subject)}">
          </div>
          <div>
            <label class="template-field-label" for="tpl-body-${escapeHtml(tpl.id)}">Тело письма</label>
            <textarea class="template-textarea" id="tpl-body-${escapeHtml(tpl.id)}" data-tpl-field="body" data-tpl-id="${escapeHtml(tpl.id)}">${escapeHtml(tpl.body)}</textarea>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderInboundSheet() {
    document.querySelectorAll('#global-inbound-mode .seg-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-inbound-mode') === state.globalInboundMode);
    });

    document.getElementById('global-inbound-desc').textContent = state.globalInboundMode === 'log_only'
      ? 'Режим 1 активен: скрипт ничего не отправляет в ответ, только сохраняет входящие письма и их тексты в лист «Логи».'
      : 'Режим 2 активен: скрипт пишет входящее в Логи и отправляет автоответ из базы, если он включён у аккаунта и у контакта.';

    // База автоответов (редактируемая)
    const arList = document.getElementById('autoreply-list');
    arList.innerHTML = state.autoReplies.map((ar) => `
      <div class="autoreply-item">
        <div class="autoreply-item-head">
          <strong>${escapeHtml(ar.title)}</strong>
          <span class="badge badge-slate mono">${ar.keywords === '*' ? 'По умолчанию' : 'Ключи: ' + escapeHtml(ar.keywords)}</span>
        </div>
        <textarea class="template-textarea" data-ar-id="${escapeHtml(ar.id)}" aria-label="Текст автоответа: ${escapeHtml(ar.title)}">${escapeHtml(ar.body)}</textarea>
      </div>
    `).join('');

    // Лента последних входящих
    document.getElementById('inbound-feed-count').textContent = `${state.inboundMessages.length} писем`;
    const feed = document.getElementById('inbound-feed');
    if (!state.inboundMessages.length) {
      feed.innerHTML = '<div class="empty-cell">Входящих писем пока нет. Нажмите «Симулировать входящий ответ».</div>';
      return;
    }

    feed.innerHTML = state.inboundMessages.map((msg) => `
      <article class="inbound-msg-card">
        <div class="inbound-msg-head">
          <span class="mono">${escapeHtml(msg.time)}</span>
          ${msg.autoReplySent
            ? '<span class="badge badge-green">Автоответ отправлен</span>'
            : '<span class="badge badge-blue">Только лог</span>'}
        </div>
        <div class="inbound-msg-route">
          <strong>${escapeHtml(msg.clientName)}</strong> (${escapeHtml(msg.company)})
          <span class="mono" style="color:var(--text-secondary)">${escapeHtml(msg.clientEmail)} → ${escapeHtml(msg.accountEmail)}</span>
        </div>
        <div class="inbound-msg-body">${escapeHtml(msg.body)}</div>
        ${msg.autoReplySent
          ? `<div class="inbound-autoreply-box">
               <strong>Отправленный автоответ (${escapeHtml(msg.autoReplyTitle)}):</strong>
               ${escapeHtml(msg.autoReplyBody)}
             </div>`
          : `<div class="cell-sub">Действие: письмо сохранено в Логи · ${escapeHtml(msg.autoReplyBlockReason)}</div>`}
      </article>
    `).join('');
  }

  function renderLogsSheet() {
    // Синхронизируем выпадающий список аккаунтов (один раз при инициализации или обновлении)
    const select = document.getElementById('logs-account-filter');
    if (select.options.length <= 1) {
      state.accounts.forEach((a) => {
        const opt = document.createElement('option');
        opt.value = a.email;
        opt.textContent = a.email;
        select.appendChild(opt);
      });
    }
    select.value = state.logAccountFilter;

    const q = state.logSearch.trim().toLowerCase();
    const filtered = state.logs.filter((log) => {
      if (state.logTypeFilter !== 'all' && log.type !== state.logTypeFilter) return false;
      if (state.logAccountFilter !== 'all' && log.accountEmail !== state.logAccountFilter) return false;
      if (q) {
        const hay = `${log.accountEmail} ${log.clientEmail} ${log.clientName} ${log.meta} ${log.details} ${log.quote || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const tbody = document.getElementById('logs-tbody');
    if (!filtered.length) {
      tbody.innerHTML = '<tr><td colspan="7" class="empty-cell">Записей в журнале по этому фильтру не найдено.</td></tr>';
      return;
    }

    const typeBadges = {
      outbound: '<span class="badge badge-green">Исходящее</span>',
      inbound: '<span class="badge badge-blue">Входящее</span>',
      autoreply: '<span class="badge badge-amber">Автоответ</span>'
    };

    tbody.innerHTML = filtered.map((log, idx) => `
      <tr>
        <td class="col-rownum">${idx + 1}</td>
        <td class="mono" style="white-space:nowrap;">${escapeHtml(log.time)}</td>
        <td>${typeBadges[log.type] || escapeHtml(log.type)}</td>
        <td class="mono">${escapeHtml(log.accountEmail)}</td>
        <td>
          <div class="cell-primary mono">${escapeHtml(log.clientEmail)}</div>
          <span class="cell-sub">${escapeHtml(log.clientName)}</span>
        </td>
        <td>${escapeHtml(log.meta)}</td>
        <td class="log-detail-text">
          <div>${escapeHtml(log.details)}</div>
          ${log.quote ? `<span class="log-quote ${log.type === 'autoreply' ? 'log-quote--auto' : ''}">${escapeHtml(log.quote)}</span>` : ''}
        </td>
      </tr>
    `).join('');
  }

  function renderStatsSheet() {
    const totalSent = state.accounts.reduce((s, a) => s + a.sentToday, 0);
    const totalLimit = state.accounts.reduce((s, a) => s + a.dailyLimit, 0);
    const totalInbound = state.accounts.reduce((s, a) => s + a.inboundCount, 0);
    const totalAuto = state.accounts.reduce((s, a) => s + a.autoReplyCount, 0);
    const replyRate = totalSent > 0 ? ((totalInbound / totalSent) * 100).toFixed(1) : '0.0';
    const autoCoverage = totalInbound > 0 ? Math.round((totalAuto / totalInbound) * 100) : 0;

    const sentContacts = state.contacts.filter((c) => c.sentAt);
    const withAttCount = sentContacts.filter((c) => c.attachedFiles.length > 0).length;
    const withoutAttCount = sentContacts.length - withAttCount;

    document.getElementById('stats-kpi-grid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-card-label">Всего отправлено сегодня</div>
        <div class="kpi-card-value mono">${formatNumber(totalSent)}</div>
        <div class="kpi-card-sub">Использовано ${Math.round((totalSent / totalLimit) * 100)}% из пула ${formatNumber(totalLimit)} писем</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-label">Входящие ответы клиентов</div>
        <div class="kpi-card-value mono" style="color:var(--blue);">${formatNumber(totalInbound)}</div>
        <div class="kpi-card-sub">Конверсия в ответ: <strong class="mono">${replyRate}%</strong></div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-label">Автоответы из базы</div>
        <div class="kpi-card-value mono" style="color:var(--green);">${formatNumber(totalAuto)}</div>
        <div class="kpi-card-sub">Покрытие входящих: <strong class="mono">${autoCoverage}%</strong> (${totalInbound - totalAuto} только в лог)</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-card-label">Отправки с вложениями</div>
        <div class="kpi-card-value mono">${withAttCount} / ${withoutAttCount}</div>
        <div class="kpi-card-sub">С PDF/IMG vs без вложений</div>
      </div>
    `;

    document.getElementById('stats-pool-usage').textContent = `${formatNumber(totalSent)} / ${formatNumber(totalLimit)}`;
    document.getElementById('stats-step-label').textContent = `Шаг ${state.rotationStep}`;
    document.getElementById('stats-total-contacts').textContent = `${state.contacts.length} строк`;

    // 10 баров загрузки аккаунтов
    document.getElementById('stats-accounts-bars').innerHTML = state.accounts.map((acc) => {
      const pct = Math.min(100, Math.round((acc.sentToday / acc.dailyLimit) * 100));
      let fillClass = '';
      if (!acc.active) fillClass = 'progress-fill--amber';
      else if (pct >= 100) fillClass = 'progress-fill--red';
      else if (pct >= 80) fillClass = 'progress-fill--amber';

      return `
        <div class="bar-row">
          <div class="bar-row-head">
            <span class="mono" style="font-weight:500;">${escapeHtml(acc.email)} ${acc.active ? '' : '<span class="badge badge-slate">Пауза</span>'}</span>
            <span class="bar-row-meta mono">${acc.sentToday}/${acc.dailyLimit} · ${acc.inboundCount} вх / ${acc.autoReplyCount} авто</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${fillClass}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');

    // Распределение по вариантам ротации
    const maxTplSent = Math.max(1, ...state.templates.map((t) => t.sentCount));
    document.getElementById('stats-templates-bars').innerHTML = state.templates.map((tpl) => {
      const pctBar = Math.round((tpl.sentCount / maxTplSent) * 100);
      const share = totalSent > 0 ? Math.round((tpl.sentCount / totalSent) * 100) : 0;
      const conv = tpl.sentCount > 0 ? ((tpl.replyCount / tpl.sentCount) * 100).toFixed(1) : '0.0';
      return `
        <div class="bar-row">
          <div class="bar-row-head">
            <span><strong>${escapeHtml(tpl.name)}</strong></span>
            <span class="bar-row-meta mono">${tpl.sentCount} пис. (${share}%) · ${tpl.replyCount} отв. (${conv}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill progress-fill--blue" style="width: ${pctBar}%"></div>
          </div>
        </div>
      `;
    }).join('');

    // Статусы базы контактов
    const totalContacts = Math.max(1, state.contacts.length);
    const statusItems = [
      { label: 'В очереди на отправку', count: state.contacts.filter((c) => c.status === 'queued').length, cls: 'progress-fill--amber' },
      { label: 'Отправлено (ожидают ответа)', count: state.contacts.filter((c) => c.status === 'sent').length, cls: '' },
      { label: 'Входящий ответ (Только лог)', count: state.contacts.filter((c) => c.status === 'replied').length, cls: 'progress-fill--blue' },
      { label: 'Входящий + Автоответ отправлен', count: state.contacts.filter((c) => c.status === 'autoreplied').length, cls: '' }
    ];

    document.getElementById('stats-status-bars').innerHTML = statusItems.map((item) => {
      const pct = Math.round((item.count / totalContacts) * 100);
      return `
        <div class="bar-row">
          <div class="bar-row-head">
            <span>${escapeHtml(item.label)}</span>
            <span class="bar-row-meta mono">${item.count} (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${item.cls}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderModalContent() {
    const codeViewer = document.getElementById('code-viewer');
    const guideViewer = document.getElementById('guide-viewer');
    const copyBtn = document.getElementById('btn-copy-code');

    document.querySelectorAll('.modal-tab').forEach((tab) => {
      const isActive = tab.getAttribute('data-code-tab') === state.activeCodeTab;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    if (state.activeCodeTab === 'guide') {
      codeViewer.hidden = true;
      guideViewer.hidden = false;
      copyBtn.textContent = 'Скопировать инструкцию';
      guideViewer.innerHTML = GUIDE_STEPS.map((step) => `
        <div class="guide-step">
          <h4>${escapeHtml(step.title)}</h4>
          <p>${escapeHtml(step.text)}</p>
        </div>
      `).join('');
    } else {
      guideViewer.hidden = true;
      codeViewer.hidden = false;
      copyBtn.textContent = 'Скопировать код';
      codeViewer.textContent = state.activeCodeTab === 'master' ? CODE_MASTER_GS : CODE_AGENT_GS;
    }
  }

  function renderAll() {
    renderTopMetrics();
    renderAccountsSheet();
    renderContactsSheet();
    renderTemplatesSheet();
    renderInboundSheet();
    renderLogsSheet();
    renderStatsSheet();
  }

  // ==================== TOASTS ====================
  function showToast(title, body, variant) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${variant === 'info' ? 'toast--info' : variant === 'warn' ? 'toast--warn' : ''}`;
    toast.innerHTML = `
      <div class="toast-title">${escapeHtml(title)}</div>
      <div class="toast-body">${escapeHtml(body)}</div>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 4200);
  }

  // ==================== ОБРАБОТЧИКИ СОБЫТИЙ ====================
  function switchSheet(sheetName) {
    state.activeSheet = sheetName;
    document.querySelectorAll('.sheet-tab').forEach((tab) => {
      const active = tab.getAttribute('data-sheet') === sheetName;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.sheet-panel').forEach((panel) => {
      const active = panel.id === `panel-${sheetName}`;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
    renderTopMetrics();
  }

  function bindEvents() {
    // Переключение 6 листов
    document.querySelector('.sheet-tabs-list').addEventListener('click', (e) => {
      const tab = e.target.closest('.sheet-tab');
      if (!tab) return;
      switchSheet(tab.getAttribute('data-sheet'));
    });

    // Главные кнопки верхней панели
    document.getElementById('btn-run-campaign').addEventListener('click', runCampaign15);
    document.getElementById('btn-sim-inbound').addEventListener('click', simulateInboundReply);
    document.getElementById('btn-sim-inbound-inline').addEventListener('click', simulateInboundReply);

    // Модалка Apps Script
    const modal = document.getElementById('script-modal');
    document.getElementById('btn-open-script').addEventListener('click', () => {
      modal.hidden = false;
      renderModalContent();
    });
    document.getElementById('btn-close-modal').addEventListener('click', () => {
      modal.hidden = true;
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
    });
    document.querySelector('.modal-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.modal-tab');
      if (!btn) return;
      state.activeCodeTab = btn.getAttribute('data-code-tab');
      renderModalContent();
    });
    document.getElementById('btn-copy-code').addEventListener('click', () => {
      const textToCopy = state.activeCodeTab === 'master'
        ? CODE_MASTER_GS
        : state.activeCodeTab === 'agent'
          ? CODE_AGENT_GS
          : GUIDE_STEPS.map((s) => `${s.title}\n${s.text}`).join('\n\n');

      const done = () => {
        showToast('Скопировано в буфер', 'Содержимое вкладки готово к вставке в Google Apps Script.', 'success');
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textToCopy).then(done).catch(() => fallbackCopy(textToCopy, done));
      } else {
        fallbackCopy(textToCopy, done);
      }
    });

    // Лист 1: Аккаунты (массовые кнопки + делегирование таблицы)
    document.getElementById('btn-acc-enable-all').addEventListener('click', () => {
      state.accounts.forEach((a) => { a.active = true; });
      renderAll();
      showToast('Все 10 аккаунтов активны', 'Рассылка будет распределяться по всем 10 Gmail-ящикам.', 'success');
    });

    document.getElementById('btn-acc-toggle-att').addEventListener('click', () => {
      const allOn = state.accounts.every((a) => a.attachments);
      state.accounts.forEach((a) => { a.attachments = !allOn; });
      renderAll();
      showToast(
        !allOn ? 'Вложения включены для всех 10 аккаунтов' : 'Вложения отключены для всех 10 аккаунтов',
        'Изменение применится к следующей отправке писем.',
        'info'
      );
    });

    document.getElementById('btn-acc-toggle-auto').addEventListener('click', () => {
      const allAuto = state.accounts.every((a) => a.inboundMode === 'auto_reply');
      const nextMode = allAuto ? 'log_only' : 'auto_reply';
      state.accounts.forEach((a) => { a.inboundMode = nextMode; });
      renderAll();
      showToast(
        nextMode === 'auto_reply' ? 'Всем аккаунтам включён «Автоответ»' : 'Все аккаунты переведены в «Только лог»',
        'Настройка влияет на обработку новых входящих писем.',
        'info'
      );
    });

    document.getElementById('accounts-tbody').addEventListener('change', (e) => {
      const input = e.target.closest('input[data-acc-toggle]');
      if (!input) return;
      const acc = state.accounts.find((a) => a.id === input.getAttribute('data-acc-id'));
      if (!acc) return;
      const field = input.getAttribute('data-acc-toggle');
      acc[field] = input.checked;
      renderAll();
    });

    document.getElementById('accounts-tbody').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-acc-mode]');
      if (!btn) return;
      const acc = state.accounts.find((a) => a.id === btn.getAttribute('data-acc-id'));
      if (!acc) return;
      acc.inboundMode = btn.getAttribute('data-acc-mode');
      renderAll();
    });

    // Лист 2: База контактов
    document.getElementById('btn-seed-contacts').addEventListener('click', addSeedContactsBatch);

    document.getElementById('add-contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('input-email');
      const nameInput = document.getElementById('input-name');
      const companyInput = document.getElementById('input-company');
      const attInput = document.getElementById('input-attachments');
      const autoInput = document.getElementById('input-autoreply');

      const email = emailInput.value.trim();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('Проверьте email', 'Введите корректный адрес электронной почты, например client@company.ru.', 'warn');
        emailInput.focus();
        return;
      }

      state.contacts.unshift({
        id: state.nextContactId++,
        email,
        name: nameInput.value.trim() || 'Контакт',
        company: companyInput.value.trim() || 'Новая компания',
        attachments: attInput.checked,
        autoReply: autoInput.checked,
        status: 'queued',
        templateId: null,
        senderEmail: null,
        attachedFiles: [],
        sentAt: null
      });

      emailInput.value = '';
      nameInput.value = '';
      companyInput.value = '';
      renderAll();
      showToast('Контакт добавлен в базу', `${email} поставлен первым в очередь рассылки.`, 'success');
    });

    document.getElementById('contacts-status-filters').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip[data-contact-filter]');
      if (!chip) return;
      state.contactFilter = chip.getAttribute('data-contact-filter');
      document.querySelectorAll('#contacts-status-filters .chip').forEach((c) => {
        c.classList.toggle('is-active', c === chip);
      });
      renderContactsSheet();
    });

    document.getElementById('contacts-search').addEventListener('input', (e) => {
      state.contactSearch = e.target.value;
      renderContactsSheet();
    });

    document.getElementById('contacts-tbody').addEventListener('change', (e) => {
      const input = e.target.closest('input[data-contact-toggle]');
      if (!input) return;
      const id = Number(input.getAttribute('data-contact-id'));
      const contact = state.contacts.find((c) => c.id === id);
      if (!contact) return;
      contact[input.getAttribute('data-contact-toggle')] = input.checked;
      renderContactsSheet();
    });

    // Лист 3: Шаблоны и ротация
    document.getElementById('rotation-step-selector').addEventListener('click', (e) => {
      const btn = e.target.closest('.step-btn[data-step]');
      if (!btn) return;
      state.rotationStep = Number(btn.getAttribute('data-step'));
      renderAll();
      showToast(
        `Шаг ротации: каждые ${state.rotationStep} писем`,
        `Предпросмотр очереди и следующая рассылка пересчитаны в реальном времени.`,
        'info'
      );
    });

    document.getElementById('global-attachments-toggle').addEventListener('change', (e) => {
      state.attachmentsEnabled = e.target.checked;
      renderAll();
      showToast(
        state.attachmentsEnabled ? 'Вложения Google Drive включены' : 'Вложения Google Drive отключены',
        state.attachmentsEnabled ? 'Презентация и изображения будут прикрепляться к письмам.' : 'Письма будут уходить чистым текстом без файлов.',
        'info'
      );
    });

    document.getElementById('drive-files-list').addEventListener('change', (e) => {
      const input = e.target.closest('input[data-drive-file]');
      if (!input) return;
      const file = state.driveFiles.find((f) => f.id === input.getAttribute('data-drive-file'));
      if (!file) return;
      file.enabled = input.checked;
      renderAll();
    });

    document.getElementById('template-cards').addEventListener('input', (e) => {
      const fieldEl = e.target.closest('[data-tpl-field]');
      if (!fieldEl) return;
      const tpl = state.templates.find((t) => t.id === fieldEl.getAttribute('data-tpl-id'));
      if (!tpl) return;
      tpl[fieldEl.getAttribute('data-tpl-field')] = fieldEl.value;
    });

    // Лист 4: Входящие и автоответы
    document.getElementById('global-inbound-mode').addEventListener('click', (e) => {
      const btn = e.target.closest('.seg-btn[data-inbound-mode]');
      if (!btn) return;
      state.globalInboundMode = btn.getAttribute('data-inbound-mode');
      renderAll();
      showToast(
        state.globalInboundMode === 'log_only' ? 'Режим 1: Только лог' : 'Режим 2: Автоответ из базы',
        state.globalInboundMode === 'log_only'
          ? 'Скрипт только фиксирует входящие письма в Логах и не отправляет ответы.'
          : 'Скрипт отвечает клиентам из базы автоответов по настройкам аккаунтов и строк.',
        'info'
      );
    });

    document.getElementById('autoreply-list').addEventListener('input', (e) => {
      const ta = e.target.closest('textarea[data-ar-id]');
      if (!ta) return;
      const ar = state.autoReplies.find((r) => r.id === ta.getAttribute('data-ar-id'));
      if (!ar) return;
      ar.body = ta.value;
    });

    // Лист 5: Логи
    document.getElementById('logs-type-filters').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip[data-log-filter]');
      if (!chip) return;
      state.logTypeFilter = chip.getAttribute('data-log-filter');
      document.querySelectorAll('#logs-type-filters .chip').forEach((c) => {
        c.classList.toggle('is-active', c === chip);
      });
      renderLogsSheet();
    });

    document.getElementById('logs-account-filter').addEventListener('change', (e) => {
      state.logAccountFilter = e.target.value;
      renderLogsSheet();
    });

    document.getElementById('logs-search').addEventListener('input', (e) => {
      state.logSearch = e.target.value;
      renderLogsSheet();
    });

    document.getElementById('btn-export-csv').addEventListener('click', exportLogsCsv);
  }

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (_) {
      showToast('Не удалось скопировать автоматически', 'Выделите код в окне и нажмите Ctrl+C.', 'warn');
    }
    ta.remove();
  }

  // ==================== ЗАПУСК ====================
  initDemoData();
  bindEvents();
  renderAll();
})();
