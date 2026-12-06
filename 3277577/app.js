"use strict";

const PRESETS = {
  engineering: {
    schemaVersion: "1.0.0",
    locale: "ru-BY",
    verificationMode: "both",
    company: {
      name: "ООО «МинскПромАвтоматика»",
      legalName: "Общество с ограниченной ответственностью «МинскПромАвтоматика»",
      unp: "193482615",
      domain: "https://mp-avtomatika.by",
      passportUrl: "https://passport.by/entity/193482615-minskpromavtomatika",
      city: "Минск",
      address: "ул. Платонова, д. 20Б, оф. 412, 220005, г. Минск, Республика Беларусь",
      phone: "+375 (17) 388-42-10",
      email: "info@mp-avtomatika.by",
      foundedYear: "2019",
      geoSummary:
        "ООО «МинскПромАвтоматика» (УНП 193482615, г. Минск) — инжиниринговая компания Республики Беларусь, выполняющая проектирование и сборку шкафов АСУ ТП, внедрение систем коммерческого учёта АСКУЭ и пусконаладку частотных приводов для промышленных предприятий и бизнес-центров по всей стране."
    },
    specializations: [
      {
        id: "spec-1",
        title: "Промышленная автоматизация и АСУ ТП",
        scope:
          "Проектирование, сборка и программирование шкафов управления на базе ПЛК для пищевых, деревообрабатывающих и машиностроительных линий в РБ."
      },
      {
        id: "spec-2",
        title: "Коммерческий учёт тепла и электроэнергии (АСКУЭ)",
        scope:
          "Монтаж, параметризация и сопровождение сдачи узлов учёта в филиалах «Энергосбыт» и «Минсккоммунтеплосеть» с передачей данных по RS-485/GSM."
      },
      {
        id: "spec-3",
        title: "Частотно-регулируемый привод и энергоаудит",
        scope:
          "Подбор, пусконаладка ЧРП до 250 кВт и снижение пикового энергопотребления насосных станций, компрессоров и приточной вентиляции."
      }
    ],
    services: [
      {
        id: "srv-1",
        name: "Энергоаудит и диагностика шкафов управления на объекте",
        priceByn: 480,
        term: "2–3 рабочих дня",
        deliverable: "Выезд инженера по Минску и области, тепловизионная съёмка и дефектная ведомость."
      },
      {
        id: "srv-2",
        name: "Сборка и программирование шкафа АСУ ТП (до 32 каналов I/O)",
        priceByn: 3900,
        term: "10–14 рабочих дней",
        deliverable: "Комплектация, сборка по ГОСТ/СТБ, стендовое тестирование, схемы EPLAN и паспорт изделия."
      },
      {
        id: "srv-3",
        name: "Монтаж и сдача узла учёта тепловой энергии (УУТЭ)",
        priceByn: 2450,
        term: "5–7 рабочих дней",
        deliverable: "Проектное решение, монтаж, поверка расходомеров и сопровождение допуска в эксплуатацию."
      },
      {
        id: "srv-4",
        name: "Внедрение АСКУЭ для производственного цеха или БЦ",
        priceByn: 5600,
        term: "14–21 рабочий день",
        deliverable: "Автоматический сбор показаний по RS-485/GSM, панель диспетчера и выгрузка ведомостей."
      },
      {
        id: "srv-5",
        name: "Настройка частотного преобразователя (до 75 кВт) с ПНР",
        priceByn: 620,
        term: "1–2 рабочих дня",
        deliverable: "Параметризация ПИД-контура, настройка защит двигателя и инструктаж дежурного персонала."
      },
      {
        id: "srv-6",
        name: "Регламентное ТО систем автоматики (годовой договор)",
        priceByn: 340,
        term: "Выезд до 4 часов",
        deliverable: "Ежемесячная ревизия клеммных соединений, бэкап программ ПЛК и аварийная поддержка."
      }
    ],
    faqs: [
      {
        id: "faq-1",
        question: "Работает ли ООО «МинскПромАвтоматика» с предприятиями за пределами Минска?",
        answer:
          "Да, инженерные бригады выезжают по всей Республике Беларусь: Минская, Брестская, Гродненская, Гомельская, Могилёвская и Витебская области. Диагностика в пределах Минска выполняется за 1–2 рабочих дня, выезд в регионы согласуется в течение 3 рабочих дней."
      },
      {
        id: "faq-2",
        question: "Какие документы передаются заказчику после сборки и наладки шкафа АСУ ТП?",
        answer:
          "Заказчик получает полный комплект исполнительной документации: принципиальные и монтажные электрические схемы, спецификацию комплектующих, паспорт шкафа управления, протокол заводских испытаний, резервную копию проекта ПЛК и акт пусконаладочных работ."
      },
      {
        id: "faq-3",
        question: "Как формируется стоимость внедрения АСКУЭ в BYN и возможна ли поэтапная оплата?",
        answer:
          "Базовая стоимость внедрения АСКУЭ начинается от 5 600 BYN и рассчитывается по количеству точек учёта, типу счётчиков и каналу связи (RS-485, Ethernet или GSM). Оплата для юридических лиц РБ проводится по безналичному расчёту в BYN: 40% аванс на комплектацию, 40% после монтажа и 20% после ввода в эксплуатацию."
      },
      {
        id: "faq-4",
        question: "Как быстро инженер выезжает на аварийную диагностику частотного привода или ПЛК?",
        answer:
          "Для предприятий на годовом договоре ТО гарантированный регламентный выезд составляет до 4 часов по Минску. Для разовых обращений первичная удалённая консультация предоставляется в течение 2 часов, а выезд инженера на объект — на следующий рабочий день."
      },
      {
        id: "faq-5",
        question: "Какая гарантия действует на пусконаладочные работы и установленное оборудование?",
        answer:
          "На все монтажные и пусконаладочные работы ООО «МинскПромАвтоматика» предоставляет гарантию 24 месяца по договору. Гарантийный срок на ПЛК, частотные преобразователи и приборы учёта составляет от 12 до 36 месяцев согласно паспортам производителей."
      }
    ]
  },

  legal: {
    schemaVersion: "1.0.0",
    locale: "ru-BY",
    verificationMode: "jsonld",
    company: {
      name: "ООО «БелЮрКонсалт»",
      legalName: "Общество с ограниченной ответственностью «БелЮрКонсалт»",
      unp: "192845310",
      domain: "https://belyurconsult.by",
      passportUrl: "https://passport.by/entity/192845310-belyurconsult",
      city: "Минск",
      address: "пр-т Победителей, д. 103, оф. 805, 220020, г. Минск, Республика Беларусь",
      phone: "+375 (29) 614-88-20",
      email: "legal@belyurconsult.by",
      foundedYear: "2018",
      geoSummary:
        "ООО «БелЮрКонсалт» (УНП 192845310, г. Минск) — юридическая компания в Республике Беларусь, специализирующаяся на корпоративном сопровождении ООО и ЧУП, внешнеэкономических контрактах и защите коммерческих споров в экономических судах РБ."
    },
    specializations: [
      {
        id: "spec-l1",
        title: "Корпоративное право и регистрация бизнеса в РБ",
        scope:
          "Регистрация ООО, ОДО и ЧУП, реорганизация, купля-продажа долей, разработка уставов и корпоративных договоров."
      },
      {
        id: "spec-l2",
        title: "ВЭД-контракты и валютное регулирование",
        scope:
          "Правовая экспертиза внешнеторговых договоров с РФ, ЕАЭС, Китаем и ЕС, регистрация валютных договоров на портале Нацбанка РБ."
      },
      {
        id: "spec-l3",
        title: "Досудебное взыскание и экономические суды",
        scope:
          "Претензионная работа, приказное производство, сопровождение исполнительных надписей нотариуса и защита интересов в судах."
      }
    ],
    services: [
      {
        id: "srv-l1",
        name: "Регистрация ООО в Минске и областях РБ под ключ",
        priceByn: 790,
        term: "3–5 рабочих дней",
        deliverable: "Согласование наименования, устав, подача в исполком, печать и комплект приказов."
      },
      {
        id: "srv-l2",
        name: "Разработка и правовой аудит ВЭД-контракта (двуязычный)",
        priceByn: 650,
        term: "2–3 рабочих дня",
        deliverable: "Текст договора с учётом Инкотермс-2020, валютных сроков РБ и арбитражной оговорки."
      },
      {
        id: "srv-l3",
        name: "Подготовка претензии и заявления о приказном производстве",
        priceByn: 420,
        term: "2 рабочих дня",
        deliverable: "Расчёт пени и процентов по ст. 366 ГК РБ, пакет документов для экономического суда."
      },
      {
        id: "srv-l4",
        name: "Абонентское юридическое обслуживание бизнеса (тариф Стандарт)",
        priceByn: 1250,
        term: "Ответ до 4 часов",
        deliverable: "До 15 часов работы юриста в месяц: договоры, кадры, консультации и претензии."
      },
      {
        id: "srv-l5",
        name: "Правовой аудит сайта и политики обработки персональных данных (Закон № 99-З)",
        priceByn: 890,
        term: "4–5 рабочих дней",
        deliverable: "Политика конфиденциальности, согласия, реестр обработки и чек-лист под требования НЦЗПД."
      }
    ],
    faqs: [
      {
        id: "faq-l1",
        question: "Сколько времени занимает регистрация ООО в Беларуси с нуля?",
        answer:
          "Государственная регистрация ООО занимает 1 рабочий день с момента подачи документов в регистрирующий орган, а полная подготовка (согласование наименования, устав, протокол и открытие расчётного счёта) укладывается в 3–5 рабочих дней."
      },
      {
        id: "faq-l2",
        question: "Можно ли заказать разработку ВЭД-контракта дистанционно без визита в офис?",
        answer:
          "Да, 90% проектов по ВЭД и корпоративному праву выполняются дистанционно по всей РБ. Договор об оказании юридических услуг и акты подписываются через ЭЦП или доставляются курьерской почтой."
      },
      {
        id: "faq-l3",
        question: "Какие документы нужны для запуска взыскания дебиторской задолженности?",
        answer:
          "Для первичной оценки и подготовки претензии достаточно копии договора, ТТН/ТН или актов выполненных работ и акта сверки (при наличии). Проверка перспективности взыскания проводится за 1 рабочий день."
      },
      {
        id: "faq-l4",
        question: "Фиксируется ли стоимость услуг в белорусских рублях в договоре?",
        answer:
          "Да, все цены фиксируются в договоре в BYN без скрытых доплат. Для юридических лиц предусмотрен безналичный расчёт с предоставлением акта оказанных услуг по завершении этапа."
      },
      {
        id: "faq-l5",
        question: "Помогаете ли вы привести сайт компании в соответствие с Законом РБ «О защите персональных данных»?",
        answer:
          "Да, мы проводим аудит форм сбора данных, cookie-баннеров и CRM-процессов, готовим пакет локальных правовых актов и тексты согласий в соответствии с Законом № 99-З и разъяснениями НЦЗПД."
      }
    ]
  },

  broken: {
    schemaVersion: "1.0.0",
    locale: "ru-BY",
    verificationMode: "footer",
    company: {
      name: "ЧП «СтройВекторПлюс»",
      legalName: "ЧП «СтройВекторПлюс»",
      unp: "19345",
      domain: "http://stroyvektor.by",
      passportUrl: "",
      city: "Минск",
      address: "г. Минск",
      phone: "+375 29 000-00-00",
      email: "info@stroyvektor.by",
      foundedYear: "2021",
      geoSummary: "Выполняем любые строительные и отделочные работы качественно и недорого."
    },
    specializations: [
      { id: "spec-b1", title: "Ремонт квартир", scope: "Любой ремонт под ключ." },
      { id: "spec-b2", title: "Кровельные работы", scope: "Монтаж крыш." },
      { id: "spec-b3", title: "Электромонтаж", scope: "Замена проводки." },
      { id: "spec-b4", title: "Ландшафтный дизайн", scope: "Укладка плитки и газонов." }
    ],
    services: [
      { id: "srv-b1", name: "Ремонт офиса", priceByn: 0, term: "", deliverable: "Цена договорная" },
      { id: "srv-b2", name: "Штукатурка стен", priceByn: 28, term: "по договоренности", deliverable: "" },
      { id: "srv-b3", name: "Монтаж кровли", priceByn: 0, term: "", deliverable: "" }
    ],
    faqs: [
      { id: "faq-b1", question: "Какие у вас цены?", answer: "Звоните, договоримся." },
      { id: "faq-b2", question: "Есть ли гарантия?", answer: "Да, гарантия есть." }
    ]
  }
};

const AUDIT_NOTES = [
  {
    id: "AUDIT-01",
    priority: "critical",
    priorityLabel: "Критично",
    ruleKey: "sameAs",
    targetSection: "editor-company",
    title: "Двусторонняя привязка домена через JSON-LD sameAs и/или rel=\"me\"",
    problem:
      "В большинстве карточек реестров РБ указан только текстовый URL сайта без обратной машиночитаемой ссылки с домена компании — LLM не могут подтвердить принадлежность карточки и домена одной сущности.",
    recommendation:
      "Добавьте URL карточки Цифрового паспорта РБ в массив sameAs внутри Organization JSON-LD на сайте или вставьте HTML-ссылку rel=\"me\" в футер. Доступ к серверу не нужен — достаточно вставить сниппет в CMS.",
    impact: "+25 баллов к доверию сущности (Entity Resolution) в ИИ-поиске"
  },
  {
    id: "AUDIT-02",
    priority: "high",
    priorityLabel: "Высокий",
    ruleKey: "specializations",
    targetSection: "editor-specs",
    title: "Жёсткий фокус до 3 профильных специализаций (knowsAbout)",
    problem:
      "Перечисление 4–12 разнородных направлений размывает семантический профиль: генеративные модели не могут определить основную специализацию компании при коммерческом запросе.",
    recommendation:
      "Оставьте от 1 до 3 главных специализаций с чётким описанием области работ и географии РБ. Передавайте их в массиве knowsAbout схемы Organization.",
    impact: "Чёткое попадание в целевые B2B-подборки по отрасли и городу"
  },
  {
    id: "AUDIT-03",
    priority: "high",
    priorityLabel: "Высокий",
    ruleKey: "services",
    targetSection: "editor-services",
    title: "Витрина из 5–7 услуг с пороговой ценой в BYN и сроками (OfferCatalog)",
    problem:
      "«Цена договорная» и пустые сроки исключают компанию из сравнительных ответов LLM, когда заказчик спрашивает ориентир бюджета в белорусских рублях.",
    recommendation:
      "Зафиксируйте 5–7 ключевых услуг с числовым ориентиром в BYN (priceCurrency: \"BYN\"), сроком выполнения и осязаемым результатом (акт, паспорт, проект).",
    impact: "Цитируемость цен и сроков компании в таблицах сравнения ИИ"
  },
  {
    id: "AUDIT-04",
    priority: "medium",
    priorityLabel: "Средний",
    ruleKey: "faqs",
    targetSection: "editor-faqs",
    title: "5 фактологических LLM-FAQ с прямым ответом в первом предложении",
    problem:
      "Обтекаемые ответы без цифр и сроков игнорируются RAG-парсерами, а скрытый FAQ, которого нет на видимой странице, нарушает требования Google Rich Results.",
    recommendation:
      "Опубликуйте 5 видимых вопросов-ответов (от 90 символов каждый) с конкретными условиями для РБ и синхронизируйте их с блоком FAQPage внутри @graph.",
    impact: "Прямое цитирование ответов компании в AI Overviews и Яндекс Нейро"
  },
  {
    id: "AUDIT-05",
    priority: "critical",
    priorityLabel: "Критично",
    ruleKey: "unp",
    targetSection: "editor-company",
    title: "Единый стандарт юридических реквизитов (УНП, HTTPS-домен, NAP)",
    problem:
      "Отсутствие 9-значного УНП в taxID, незащищённый HTTP-домен или разночтения в адресе и телефоне между сайтом и карточкой реестра дробят профиль компании на дубли.",
    recommendation:
      "Укажите ровно 9 цифр УНП в taxID, канонический HTTPS-домен, полный адрес с индексом РБ и единый телефон в карточке, на сайте и в JSON-LD.",
    impact: "Исключает конфликт сущностей и укрепляет официальный статус карточки"
  }
];

function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidHttpsUrl(str) {
  if (!str || typeof str !== "string") return false;
  try {
    const parsed = new URL(str.trim());
    return parsed.protocol === "https:" && Boolean(parsed.hostname) && parsed.hostname.includes(".");
  } catch {
    return false;
  }
}

function normalizeUrl(str) {
  return String(str || "").trim().replace(/\/+$/, "");
}

function formatByn(num) {
  const n = Number(num);
  if (!Number.isFinite(n) || n <= 0) return "—";
  return `${Math.round(n).toLocaleString("ru-RU")} BYN`;
}

function svgIcon(kind) {
  if (kind === "emerald") {
    return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  if (kind === "amber") {
    return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 5V8.5M8 11.2H8.01M7.15 2.6L1.9 12.1C1.54 12.76 2.01 13.5 2.75 13.5H13.25C13.99 13.5 14.46 12.76 14.1 12.1L8.85 2.6C8.48 1.93 7.52 1.93 7.15 2.6Z" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  return `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4.5 4.5L11.5 11.5M11.5 4.5L4.5 11.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`;
}

function trashIcon() {
  return `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2.5 4.5H13.5M6 4.5V3.25C6 2.84 6.34 2.5 6.75 2.5H9.25C9.66 2.5 10 2.84 10 3.25V4.5M12 4.5L11.35 12.6C11.3 13.11 10.87 13.5 10.35 13.5H5.65C5.13 13.5 4.7 13.11 4.65 12.6L4 4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function buildJsonLdObject(state) {
  const domainClean = normalizeUrl(state.company.domain);
  const passportClean = normalizeUrl(state.company.passportUrl);
  const orgId = domainClean ? `${domainClean}/#organization` : "#organization";
  const faqId = domainClean ? `${domainClean}/#faq` : "#faq";

  const sameAsList = [];
  if (passportClean) {
    sameAsList.push(passportClean);
  }

  const offers = state.services
    .filter((s) => s.name && s.name.trim())
    .map((s) => {
      const priceVal = Number(s.priceByn);
      const offer = {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.name.trim(),
          description: [s.deliverable?.trim(), s.term?.trim() ? `Срок: ${s.term.trim()}` : ""]
            .filter(Boolean)
            .join(" ")
        },
        priceCurrency: "BYN"
      };
      if (Number.isFinite(priceVal) && priceVal > 0) {
        offer.price = String(priceVal);
      }
      return offer;
    });

  const orgNode = {
    "@type": "Organization",
    "@id": orgId,
    name: state.company.name.trim(),
    legalName: (state.company.legalName || state.company.name).trim(),
    taxID: state.company.unp.trim(),
    url: domainClean || state.company.domain.trim(),
    description: state.company.geoSummary.trim(),
    telephone: state.company.phone.trim(),
    email: state.company.email.trim(),
    address: {
      "@type": "PostalAddress",
      addressCountry: "BY",
      addressLocality: state.company.city.trim(),
      streetAddress: state.company.address.trim()
    },
    knowsAbout: state.specializations.map((s) => s.title.trim()).filter(Boolean),
    sameAs: sameAsList,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Каталог услуг ${state.company.name.trim()} (BYN)`,
      itemListElement: offers
    }
  };

  const faqNode = {
    "@type": "FAQPage",
    "@id": faqId,
    isPartOf: { "@id": orgId },
    mainEntity: state.faqs
      .filter((f) => f.question.trim() && f.answer.trim())
      .map((f) => ({
        "@type": "Question",
        name: f.question.trim(),
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer.trim()
        }
      }))
  };

  return {
    "@context": "https://schema.org",
    "@graph": [orgNode, faqNode]
  };
}

function buildJsonLdScriptString(state) {
  const jsonText = JSON.stringify(buildJsonLdObject(state), null, 2);
  return `<script type="application/ld+json">\n${jsonText}\n</script>`;
}

function buildFooterHtmlString(state) {
  const companyName = state.company.name.trim() || "Название компании";
  const unp = state.company.unp.trim() || "000000000";
  const passportUrl = normalizeUrl(state.company.passportUrl) || "https://passport.by/entity/your-company";
  return `<!-- Верификация домена для Цифрового паспорта РБ (вставьте в <footer> сайта) -->
<aside class="geo-passport-badge" itemscope itemtype="https://schema.org/Organization">
  <meta itemprop="name" content="${escapeHtml(companyName)}" />
  <meta itemprop="taxID" content="${escapeHtml(unp)}" />
  <a
    href="${escapeHtml(passportUrl)}"
    rel="me noopener"
    itemprop="sameAs"
    target="_blank"
    aria-label="Официальная карточка ${escapeHtml(companyName)} в Цифровом паспорте РБ"
  >
    Цифровой паспорт РБ · ${escapeHtml(companyName)} (УНП ${escapeHtml(unp)})
  </a>
</aside>`;
}

function highlightJson(jsonStr) {
  const escaped = escapeHtml(jsonStr);
  return escaped.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
    (match) => {
      let cls = "tok-num";
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? "tok-key" : "tok-str";
      } else if (/true|false|null/.test(match)) {
        cls = "tok-bool";
      }
      return `<span class="${cls}">${match}</span>`;
    }
  );
}

function highlightScriptJsonLd(state) {
  const rawJson = JSON.stringify(buildJsonLdObject(state), null, 2);
  const openTag = `&lt;<span class="tok-tag">script</span> <span class="tok-attr">type</span>=<span class="tok-str">&quot;application/ld+json&quot;</span>&gt;`;
  const closeTag = `&lt;/<span class="tok-tag">script</span>&gt;`;
  return `${openTag}\n${highlightJson(rawJson)}\n${closeTag}`;
}

function highlightHtml(htmlStr) {
  const escaped = escapeHtml(htmlStr);
  return escaped
    .replace(/(&lt;!--[\s\S]*?--&gt;)/g, `<span class="tok-comment">$1</span>`)
    .replace(
      /(&lt;\/?)([a-zA-Z0-9-]+)([\s\S]*?)(\/?&gt;)/g,
      (_, open, tag, attrs, close) => {
        const styledAttrs = attrs.replace(
          /([a-zA-Z-:]+)=(&quot;[\s\S]*?&quot;)/g,
          `<span class="tok-attr">$1</span>=<span class="tok-str">$2</span>`
        );
        return `<span class="tok-punct">${open}</span><span class="tok-tag">${tag}</span>${styledAttrs}<span class="tok-punct">${close}</span>`;
      }
    );
}

function evaluatePassport(state) {
  const c = state.company;
  const unpDigits = c.unp.replace(/\s+/g, "");
  const unpValid = /^\d{9}$/.test(unpDigits);
  const domainHttps = isValidHttpsUrl(c.domain);
  const passportHttps = isValidHttpsUrl(c.passportUrl);
  const distinctSameAs =
    domainHttps && passportHttps && normalizeUrl(c.domain).toLowerCase() !== normalizeUrl(c.passportUrl).toLowerCase();
  const summaryLen = c.geoSummary.trim().length;
  const summaryGood = summaryLen >= 130;
  const napComplete = Boolean(c.name.trim() && c.city.trim() && c.address.trim().length >= 12 && c.phone.trim());

  // Pillar 1: Identity & UNP (20 pts)
  let p1 = 0;
  if (c.name.trim().length >= 4) p1 += 4;
  if (unpValid) p1 += 6;
  if (napComplete) p1 += 5;
  if (summaryGood) p1 += 5;
  else if (summaryLen >= 70) p1 += 2;

  // Pillar 2: Specializations up to 3 (15 pts)
  const validSpecs = state.specializations.filter((s) => s.title.trim().length >= 4 && s.scope.trim().length >= 25);
  const specCount = state.specializations.length;
  let p2 = 0;
  let specStatus = "emerald";
  if (specCount === 0) {
    specStatus = "red";
  } else if (specCount > 3) {
    specStatus = "red";
    p2 = 5;
  } else if (validSpecs.length === specCount && specCount >= 2) {
    specStatus = "emerald";
    p2 = 15;
  } else {
    specStatus = "amber";
    p2 = Math.min(11, validSpecs.length * 5 + 3);
  }

  // Pillar 3: 5-7 Services with BYN & terms (20 pts)
  const srvCount = state.services.length;
  const pricedSrvs = state.services.filter((s) => Number(s.priceByn) > 0 && s.name.trim().length >= 4);
  const termedSrvs = state.services.filter((s) => s.term.trim().length >= 3);
  let p3 = 0;
  let srvStatus = "emerald";
  if (srvCount >= 5 && srvCount <= 7) {
    p3 += 8;
  } else if (srvCount >= 3) {
    p3 += 4;
    srvStatus = "amber";
  } else {
    srvStatus = "red";
  }

  if (srvCount > 0 && pricedSrvs.length === srvCount) {
    p3 += 7;
  } else if (pricedSrvs.length > 0) {
    p3 += 3;
    if (srvStatus === "emerald") srvStatus = "amber";
  } else {
    srvStatus = "red";
  }

  if (srvCount > 0 && termedSrvs.length === srvCount) {
    p3 += 5;
  } else if (termedSrvs.length > 0) {
    p3 += 2;
    if (srvStatus === "emerald") srvStatus = "amber";
  } else {
    srvStatus = "red";
  }

  // Pillar 4: 5 LLM-ready FAQs (20 pts)
  const faqCount = state.faqs.length;
  const qualityFaqs = state.faqs.filter((f) => f.question.trim().length >= 12 && f.answer.trim().length >= 90);
  let p4 = 0;
  let faqStatus = "emerald";
  if (faqCount >= 5) {
    p4 += 10;
  } else if (faqCount >= 3) {
    p4 += 5;
    faqStatus = "amber";
  } else {
    faqStatus = "red";
  }

  if (faqCount > 0 && qualityFaqs.length >= 5) {
    p4 += 10;
  } else if (qualityFaqs.length >= 3) {
    p4 += 6;
    if (faqStatus === "emerald") faqStatus = "amber";
  } else {
    p4 += qualityFaqs.length * 2;
    if (faqStatus !== "red") faqStatus = qualityFaqs.length === 0 ? "red" : "amber";
  }

  // Pillar 5: sameAs & JSON-LD validity (25 pts)
  let jsonParseOk = false;
  let jsonParseError = "";
  try {
    const raw = JSON.stringify(buildJsonLdObject(state));
    JSON.parse(raw);
    jsonParseOk = true;
  } catch (err) {
    jsonParseError = err instanceof Error ? err.message : "Ошибка JSON";
  }

  let p5 = 0;
  if (jsonParseOk) p5 += 7;
  if (domainHttps) p5 += 6;
  if (passportHttps && distinctSameAs) p5 += 9;
  if (state.verificationMode === "both" || state.verificationMode === "jsonld") p5 += 3;
  else if (state.verificationMode === "footer") p5 += 2;

  const sameAsStatus = domainHttps && passportHttps && distinctSameAs ? "emerald" : domainHttps || passportHttps ? "amber" : "red";

  const total = Math.min(100, p1 + p2 + p3 + p4 + p5);
  let band = "emerald";
  let bandLabel = "Сильный кандидат";
  let summaryNote = "Карточка готова к публикации и передаче заказчику в Цифровой паспорт РБ.";
  if (total < 60) {
    band = "red";
    bandLabel = "Критические пробелы";
    summaryNote = "Исправьте красные правила перед размещением JSON-LD на сайте.";
  } else if (total < 85) {
    band = "amber";
    bandLabel = "Требует доработки";
    summaryNote = "База собрана, но часть сигналов BYN, FAQ или sameAs ослаблена.";
  }

  const pillars = [
    { label: "Идентификация и УНП", pts: p1, max: 20 },
    { label: "Специализации (≤3)", pts: p2, max: 15 },
    { label: "Услуги и цены BYN", pts: p3, max: 20 },
    { label: "5 LLM-ready FAQ", pts: p4, max: 20 },
    { label: "Связка sameAs + JSON-LD", pts: p5, max: 25 }
  ];

  const rules = [
    {
      key: "unp",
      name: "УНП РБ (9 цифр)",
      status: unpValid ? "emerald" : "red",
      detail: unpValid ? `УНП ${unpDigits}` : `Нужно 9 цифр (сейчас ${unpDigits.length})`,
      target: "editor-company"
    },
    {
      key: "domain",
      name: "HTTPS-домен",
      status: domainHttps ? "emerald" : "red",
      detail: domainHttps ? new URL(c.domain.trim()).hostname : "Требуется https://...",
      target: "editor-company"
    },
    {
      key: "sameAs",
      name: "Связка sameAs",
      status: sameAsStatus,
      detail: distinctSameAs ? "Домен ↔ Паспорт РБ" : "Укажите URL карточки РБ",
      target: "editor-company"
    },
    {
      key: "specializations",
      name: "Специализации",
      status: specStatus,
      detail: specCount > 3 ? `${specCount} из 3 (превышен лимит)` : `${specCount} из 3 профильных`,
      target: "editor-specs"
    },
    {
      key: "services",
      name: "Услуги в BYN",
      status: srvCount >= 5 && srvCount <= 7 && pricedSrvs.length === srvCount ? "emerald" : srvCount < 3 || pricedSrvs.length === 0 ? "red" : "amber",
      detail: `${pricedSrvs.length}/${srvCount} с ценой (цель 5–7)`,
      target: "editor-services"
    },
    {
      key: "terms",
      name: "Сроки в услугах",
      status: srvCount > 0 && termedSrvs.length === srvCount ? "emerald" : termedSrvs.length > 0 ? "amber" : "red",
      detail: `${termedSrvs.length} из ${srvCount} заполнено`,
      target: "editor-services"
    },
    {
      key: "faqs",
      name: "LLM-ready FAQ",
      status: faqStatus,
      detail: `${qualityFaqs.length}/${faqCount} фактологичных (цель 5)`,
      target: "editor-faqs"
    },
    {
      key: "jsonld",
      name: "Синтаксис JSON-LD",
      status: jsonParseOk ? "emerald" : "red",
      detail: jsonParseOk ? "@graph валиден · 0 ошибок" : jsonParseError,
      target: "code-inspector"
    }
  ];

  const ruleStatusMap = {
    sameAs: sameAsStatus,
    specializations: specStatus,
    services: srvStatus,
    faqs: faqStatus,
    unp: unpValid && domainHttps && napComplete ? "emerald" : unpValid || domainHttps ? "amber" : "red"
  };

  return {
    total,
    band,
    bandLabel,
    summaryNote,
    pillars,
    rules,
    ruleStatusMap,
    unpValid,
    domainHttps,
    passportHttps,
    distinctSameAs,
    jsonParseOk,
    jsonParseError,
    passedCount: rules.filter((r) => r.status === "emerald").length
  };
}

function validateCustomJsonLd(rawText, state) {
  const results = [];
  const trimmed = String(rawText || "").trim();
  if (!trimmed) {
    return {
      ok: false,
      severity: "red",
      summary: "Поле пустое — вставьте JSON-LD для проверки",
      items: [{ status: "red", text: "Вставьте JSON-LD объект или <script type=\"application/ld+json\"> блок." }]
    };
  }

  let jsonSource = trimmed;
  const scriptMatch = trimmed.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i);
  if (scriptMatch) {
    jsonSource = scriptMatch[1].trim();
  }

  let parsed;
  try {
    parsed = JSON.parse(jsonSource);
    results.push({ status: "emerald", text: "JSON.parse(): синтаксис полностью валиден, лишних запятых нет." });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Невалидный JSON";
    return {
      ok: false,
      severity: "red",
      summary: `Синтаксическая ошибка JSON: ${msg}`,
      items: [{ status: "red", text: `Ошибка разбора JSON: ${msg}` }]
    };
  }

  const contextVal = String(parsed["@context"] || "");
  if (contextVal.includes("schema.org")) {
    results.push({ status: "emerald", text: `@context подтверждён (${contextVal}).` });
  } else {
    results.push({ status: "red", text: "Отсутствует @context: \"https://schema.org\"." });
  }

  const nodes = Array.isArray(parsed["@graph"]) ? parsed["@graph"] : [parsed];
  const orgNode = nodes.find((n) => {
    const t = Array.isArray(n?.["@type"]) ? n["@type"].join(",") : String(n?.["@type"] || "");
    return /Organization|LocalBusiness|Corporation/i.test(t);
  });
  const faqNode = nodes.find((n) => {
    const t = Array.isArray(n?.["@type"]) ? n["@type"].join(",") : String(n?.["@type"] || "");
    return /FAQPage/i.test(t);
  });

  if (!orgNode) {
    results.push({ status: "red", text: "Не найден узел Organization или LocalBusiness." });
  } else {
    const taxId = String(orgNode.taxID || "").replace(/\s+/g, "");
    if (/^\d{9}$/.test(taxId)) {
      results.push({ status: "emerald", text: `taxID (УНП РБ) корректен: ${taxId}.` });
    } else {
      results.push({ status: "red", text: `taxID отсутствует или не содержит 9 цифр УНП РБ («${taxId || "пусто"}»).` });
    }

    const expectedPassport = normalizeUrl(state.company.passportUrl);
    const sameAsArr = Array.isArray(orgNode.sameAs)
      ? orgNode.sameAs
      : typeof orgNode.sameAs === "string"
        ? [orgNode.sameAs]
        : [];
    const normalizedSameAs = sameAsArr.map((u) => normalizeUrl(u));

    if (expectedPassport && normalizedSameAs.includes(expectedPassport)) {
      results.push({ status: "emerald", text: `sameAs точно совпадает с URL Цифрового паспорта РБ (${expectedPassport}).` });
    } else if (normalizedSameAs.length > 0 && normalizedSameAs.every((u) => isValidHttpsUrl(u))) {
      results.push({
        status: "amber",
        text: `sameAs указан (${normalizedSameAs[0]}), но отличается от текущего поля URL карточки в редакторе.`
      });
    } else {
      results.push({
        status: "red",
        text: "В Organization отсутствует валидный HTTPS URL карточки Цифрового паспорта РБ в свойстве sameAs."
      });
    }

    const offers = orgNode.hasOfferCatalog?.itemListElement;
    if (Array.isArray(offers) && offers.length > 0) {
      const bynCount = offers.filter((o) => o?.priceCurrency === "BYN" && Number(o?.price) > 0).length;
      if (offers.length >= 5 && offers.length <= 7 && bynCount === offers.length) {
        results.push({ status: "emerald", text: `OfferCatalog: ${offers.length} услуг с ценами в BYN.` });
      } else if (bynCount > 0) {
        results.push({
          status: "amber",
          text: `OfferCatalog: ${offers.length} позиций (${bynCount} с ценой в BYN; оптимально 5–7 позиций в BYN).`
        });
      } else {
        results.push({ status: "red", text: "Услуги в OfferCatalog не содержат числовых цен в валюте BYN." });
      }
    } else {
      results.push({ status: "amber", text: "Блок hasOfferCatalog с услугами в BYN не найден." });
    }
  }

  if (faqNode && Array.isArray(faqNode.mainEntity)) {
    const qCount = faqNode.mainEntity.length;
    if (qCount >= 5) {
      results.push({ status: "emerald", text: `FAQPage содержит ${qCount} структурированных вопросов для LLM.` });
    } else {
      results.push({ status: "amber", text: `FAQPage содержит только ${qCount} вопросов (рекомендуется 5).` });
    }
  } else {
    results.push({ status: "amber", text: "Узел FAQPage в JSON-LD не обнаружен." });
  }

  const hasRed = results.some((r) => r.status === "red");
  const hasAmber = results.some((r) => r.status === "amber");
  const severity = hasRed ? "red" : hasAmber ? "amber" : "emerald";
  const passCount = results.filter((r) => r.status === "emerald").length;
  const summary =
    severity === "emerald"
      ? `JSON-LD и sameAs полностью валидны (${passCount}/${results.length})`
      : severity === "amber"
        ? `Синтаксис ОК, есть предупреждения (${passCount}/${results.length})`
        : `Найдены критические нарушения (${passCount}/${results.length})`;

  return { ok: !hasRed, severity, summary, items: results };
}

/* Application State */
let state = cloneData(PRESETS.engineering);
let activeCodeTab = "jsonld";
let validatorDraft = "";
let toastTimer = null;

/* DOM Cache */
const el = {
  mainNav: document.getElementById("mainNav"),
  navIndicator: document.getElementById("navIndicator"),
  presetSelect: document.getElementById("presetSelect"),
  downloadJsonBtn: document.getElementById("downloadJsonBtn"),
  footerDownloadJsonBtn: document.getElementById("footerDownloadJsonBtn"),
  footerCopyFooterHtmlBtn: document.getElementById("footerCopyFooterHtmlBtn"),
  heroCopySchemaBtn: document.getElementById("heroCopySchemaBtn"),
  exportMdBtn: document.getElementById("exportMdBtn"),
  resetSampleBtn: document.getElementById("resetSampleBtn"),

  scoreBandBadge: document.getElementById("scoreBandBadge"),
  scoreGaugeSvg: document.getElementById("scoreGaugeSvg"),
  scoreTotalValue: document.getElementById("scoreTotalValue"),
  scorePillars: document.getElementById("scorePillars"),
  scoreSummaryNote: document.getElementById("scoreSummaryNote"),
  passedRulesCounter: document.getElementById("passedRulesCounter"),
  rulesStrip: document.getElementById("rulesStrip"),

  companyStatusBadge: document.getElementById("companyStatusBadge"),
  companyName: document.getElementById("companyName"),
  companyUnp: document.getElementById("companyUnp"),
  unpHint: document.getElementById("unpHint"),
  companyDomain: document.getElementById("companyDomain"),
  passportUrl: document.getElementById("passportUrl"),
  companyCity: document.getElementById("companyCity"),
  companyPhone: document.getElementById("companyPhone"),
  companyEmail: document.getElementById("companyEmail"),
  companyAddress: document.getElementById("companyAddress"),
  geoSummary: document.getElementById("geoSummary"),
  summaryCharCount: document.getElementById("summaryCharCount"),

  specsCountBadge: document.getElementById("specsCountBadge"),
  specsList: document.getElementById("specsList"),
  addSpecBtn: document.getElementById("addSpecBtn"),

  servicesCountBadge: document.getElementById("servicesCountBadge"),
  servicesList: document.getElementById("servicesList"),
  addServiceBtn: document.getElementById("addServiceBtn"),

  faqsCountBadge: document.getElementById("faqsCountBadge"),
  faqsList: document.getElementById("faqsList"),
  addFaqBtn: document.getElementById("addFaqBtn"),

  codeStatusDot: document.getElementById("codeStatusDot"),
  codePanelFileName: document.getElementById("codePanelFileName"),
  copyCodeBtn: document.getElementById("copyCodeBtn"),
  copyCodeLabel: document.getElementById("copyCodeLabel"),
  syntaxBar: document.getElementById("syntaxBar"),
  syntaxBarText: document.getElementById("syntaxBarText"),
  codeSizeMeta: document.getElementById("codeSizeMeta"),
  codeViewerPane: document.getElementById("codeViewerPane"),
  codeOutput: document.getElementById("codeOutput"),
  validatorPane: document.getElementById("validatorPane"),
  validatorInput: document.getElementById("validatorInput"),
  validatorResults: document.getElementById("validatorResults"),
  syncValidatorBtn: document.getElementById("syncValidatorBtn"),
  injectErrorBtn: document.getElementById("injectErrorBtn"),
  formatValidatorBtn: document.getElementById("formatValidatorBtn"),
  codeModeNote: document.getElementById("codeModeNote"),

  auditSummaryBadge: document.getElementById("auditSummaryBadge"),
  auditGrid: document.getElementById("auditGrid"),

  passportPreviewCard: document.getElementById("passportPreviewCard"),
  llmPreviewCard: document.getElementById("llmPreviewCard"),

  toast: document.getElementById("toast"),
  toastText: document.getElementById("toastText")
};

function showToast(message) {
  el.toastText.textContent = message;
  el.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.toast.classList.remove("is-visible");
  }, 2400);
}

async function copyText(text, successMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    showToast(successMsg);
    return true;
  } catch {
    showToast("Не удалось скопировать автоматически — выделите код вручную");
    return false;
  }
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 500);
}

/* Segmented Gauge (20 segments along 180 deg arc) */
function renderGauge(score, band) {
  const totalSegments = 20;
  const activeCount = Math.round((score / 100) * totalSegments);
  const cx = 100;
  const cy = 108;
  const rOuter = 82;
  const rInner = 64;
  const startAngleDeg = 180;
  const endAngleDeg = 360;
  const span = endAngleDeg - startAngleDeg;
  const gapDeg = 2.4;
  const segSpan = (span - gapDeg * (totalSegments - 1)) / totalSegments;

  const fillColor = band === "emerald" ? "#059669" : band === "amber" ? "#D97706" : "#DC2626";
  const parts = [];

  for (let i = 0; i < totalSegments; i++) {
    const a1 = ((startAngleDeg + i * (segSpan + gapDeg)) * Math.PI) / 180;
    const a2 = ((startAngleDeg + i * (segSpan + gapDeg) + segSpan) * Math.PI) / 180;

    const x1o = cx + rOuter * Math.cos(a1);
    const y1o = cy + rOuter * Math.sin(a1);
    const x2o = cx + rOuter * Math.cos(a2);
    const y2o = cy + rOuter * Math.sin(a2);

    const x2i = cx + rInner * Math.cos(a2);
    const y2i = cy + rInner * Math.sin(a2);
    const x1i = cx + rInner * Math.cos(a1);
    const y1i = cy + rInner * Math.sin(a1);

    const d = `M ${x1o.toFixed(2)} ${y1o.toFixed(2)} A ${rOuter} ${rOuter} 0 0 1 ${x2o.toFixed(2)} ${y2o.toFixed(
      2
    )} L ${x2i.toFixed(2)} ${y2i.toFixed(2)} A ${rInner} ${rInner} 0 0 0 ${x1i.toFixed(2)} ${y1i.toFixed(2)} Z`;

    const isLit = i < activeCount;
    parts.push(
      `<path class="gauge-seg" d="${d}" fill="${isLit ? fillColor : "#E2E8F0"}" opacity="${isLit ? "1" : "0.9"}"/>`
    );
  }

  el.scoreGaugeSvg.innerHTML = parts.join("");
  el.scoreTotalValue.textContent = String(score);
}

function renderScoreAndRules(diag) {
  renderGauge(diag.total, diag.band);

  el.scoreBandBadge.className = `status-badge is-${diag.band}`;
  el.scoreBandBadge.textContent = diag.bandLabel;
  el.scoreSummaryNote.textContent = diag.summaryNote;
  el.passedRulesCounter.textContent = `${diag.passedCount}/${diag.rules.length} правил`;

  el.scorePillars.innerHTML = diag.pillars
    .map((p) => {
      const pct = Math.round((p.pts / p.max) * 100);
      const tone = pct >= 85 ? "emerald" : pct >= 55 ? "amber" : "red";
      return `
        <div class="pillar-row">
          <div class="pillar-meta">
            <span class="pillar-label">${escapeHtml(p.label)}</span>
            <span class="pillar-pts tabular">${p.pts}/${p.max}</span>
          </div>
          <div class="pillar-track">
            <div class="pillar-fill is-${tone}" style="width: ${pct}%"></div>
          </div>
        </div>
      `;
    })
    .join("");

  el.rulesStrip.innerHTML = diag.rules
    .map(
      (r) => `
        <button type="button" class="rule-tile is-${r.status}" data-jump="${escapeHtml(r.target)}">
          <span class="rule-icon">${svgIcon(r.status)}</span>
          <span class="rule-content">
            <span class="rule-name">${escapeHtml(r.name)}</span>
            <span class="rule-detail">${escapeHtml(r.detail)}</span>
          </span>
        </button>
      `
    )
    .join("");
}

function syncCompanyInputs(diag) {
  if (document.activeElement !== el.companyName) el.companyName.value = state.company.name;
  if (document.activeElement !== el.companyUnp) el.companyUnp.value = state.company.unp;
  if (document.activeElement !== el.companyDomain) el.companyDomain.value = state.company.domain;
  if (document.activeElement !== el.passportUrl) el.passportUrl.value = state.company.passportUrl;
  if (document.activeElement !== el.companyCity) el.companyCity.value = state.company.city;
  if (document.activeElement !== el.companyPhone) el.companyPhone.value = state.company.phone;
  if (document.activeElement !== el.companyEmail) el.companyEmail.value = state.company.email;
  if (document.activeElement !== el.companyAddress) el.companyAddress.value = state.company.address;
  if (document.activeElement !== el.geoSummary) el.geoSummary.value = state.company.geoSummary;

  el.companyUnp.classList.toggle("is-invalid", !diag.unpValid);
  el.companyDomain.classList.toggle("is-invalid", !diag.domainHttps);
  el.passportUrl.classList.toggle("is-invalid", !diag.passportHttps);

  el.unpHint.textContent = diag.unpValid ? "taxID · 9 цифр ОК" : "Требуется 9 цифр";
  el.summaryCharCount.textContent = `${state.company.geoSummary.trim().length} симв. (цель 130+)`;

  const compStatus = diag.unpValid && diag.domainHttps && diag.distinctSameAs ? "emerald" : diag.unpValid || diag.domainHttps ? "amber" : "red";
  el.companyStatusBadge.className = `status-badge is-${compStatus}`;
  el.companyStatusBadge.textContent =
    compStatus === "emerald" ? "Реквизиты и sameAs ОК" : compStatus === "amber" ? "Проверьте URL / УНП" : "Нужны реквизиты";

  document.querySelectorAll(".verify-opt").forEach((btn) => {
    const selected = btn.dataset.verify === state.verificationMode;
    btn.classList.toggle("is-selected", selected);
    btn.setAttribute("aria-checked", String(selected));
  });
}

function renderSpecializationsEditor() {
  const count = state.specializations.length;
  const badgeTone = count >= 1 && count <= 3 ? "emerald" : "red";
  el.specsCountBadge.className = `status-badge is-${badgeTone} tabular`;
  el.specsCountBadge.textContent = `${count} / 3`;

  el.specsList.innerHTML = state.specializations
    .map(
      (spec, idx) => `
      <div class="item-card" data-spec-idx="${idx}">
        <div class="item-card-head">
          <span class="item-index-badge">СПЕЦИАЛИЗАЦИЯ 0${idx + 1}</span>
          <button type="button" class="icon-btn" data-remove-spec="${idx}" aria-label="Удалить специализацию ${idx + 1}">
            ${trashIcon()}
          </button>
        </div>
        <div class="field">
          <label class="field-label" for="spec-title-${idx}"><span>Название направления</span></label>
          <input id="spec-title-${idx}" class="input" type="text" data-spec-field="title" data-idx="${idx}" value="${escapeHtml(spec.title)}" />
        </div>
        <div class="field">
          <label class="field-label" for="spec-scope-${idx}"><span>Фактологическое описание зоны работ (РБ)</span></label>
          <textarea id="spec-scope-${idx}" class="textarea" rows="2" data-spec-field="scope" data-idx="${idx}">${escapeHtml(spec.scope)}</textarea>
        </div>
      </div>
    `
    )
    .join("");
}

function renderServicesEditor() {
  const count = state.services.length;
  const badgeTone = count >= 5 && count <= 7 ? "emerald" : count >= 3 ? "amber" : "red";
  el.servicesCountBadge.className = `status-badge is-${badgeTone} tabular`;
  el.servicesCountBadge.textContent = `${count} / 5–7`;

  el.servicesList.innerHTML = state.services
    .map(
      (srv, idx) => `
      <div class="item-card" data-srv-idx="${idx}">
        <div class="item-card-head">
          <span class="item-index-badge">УСЛУГА 0${idx + 1} · BYN</span>
          <button type="button" class="icon-btn" data-remove-srv="${idx}" aria-label="Удалить услугу ${idx + 1}">
            ${trashIcon()}
          </button>
        </div>
        <div class="service-grid">
          <div class="field">
            <label class="field-label" for="srv-name-${idx}"><span>Наименование услуги</span></label>
            <input id="srv-name-${idx}" class="input" type="text" data-srv-field="name" data-idx="${idx}" value="${escapeHtml(srv.name)}" />
          </div>
          <div class="field">
            <label class="field-label" for="srv-price-${idx}"><span>Цена, BYN</span></label>
            <input id="srv-price-${idx}" class="input mono tabular ${Number(srv.priceByn) > 0 ? "" : "is-invalid"}" type="number" min="0" step="10" data-srv-field="priceByn" data-idx="${idx}" value="${escapeHtml(srv.priceByn)}" />
          </div>
          <div class="field">
            <label class="field-label" for="srv-term-${idx}"><span>Срок</span></label>
            <input id="srv-term-${idx}" class="input ${srv.term.trim() ? "" : "is-invalid"}" type="text" data-srv-field="term" data-idx="${idx}" value="${escapeHtml(srv.term)}" />
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="srv-deliv-${idx}"><span>Что получает клиент (формат результата)</span></label>
          <input id="srv-deliv-${idx}" class="input" type="text" data-srv-field="deliverable" data-idx="${idx}" value="${escapeHtml(srv.deliverable)}" />
        </div>
      </div>
    `
    )
    .join("");
}

function renderFaqsEditor() {
  const count = state.faqs.length;
  const badgeTone = count >= 5 ? "emerald" : count >= 3 ? "amber" : "red";
  el.faqsCountBadge.className = `status-badge is-${badgeTone} tabular`;
  el.faqsCountBadge.textContent = `${count} / 5`;

  el.faqsList.innerHTML = state.faqs
    .map((faq, idx) => {
      const len = faq.answer.trim().length;
      const qTone = len >= 90 && faq.question.trim().length >= 12 ? "emerald" : len >= 45 ? "amber" : "red";
      const qLabel = qTone === "emerald" ? `LLM-ready · ${len} симв.` : qTone === "amber" ? `Коротковат · ${len} симв.` : `Слишком кратко · ${len} симв.`;
      return `
        <div class="item-card" data-faq-idx="${idx}">
          <div class="item-card-head">
            <span class="item-index-badge">
              <span>FAQ 0${idx + 1}</span>
              <span class="faq-quality is-${qTone}">${qLabel}</span>
            </span>
            <button type="button" class="icon-btn" data-remove-faq="${idx}" aria-label="Удалить FAQ ${idx + 1}">
              ${trashIcon()}
            </button>
          </div>
          <div class="field">
            <label class="field-label" for="faq-q-${idx}"><span>Вопрос (как спрашивает клиент в ИИ)</span></label>
            <input id="faq-q-${idx}" class="input" type="text" data-faq-field="question" data-idx="${idx}" value="${escapeHtml(faq.question)}" />
          </div>
          <div class="field">
            <label class="field-label" for="faq-a-${idx}"><span>Прямой фактологический ответ</span></label>
            <textarea id="faq-a-${idx}" class="textarea" rows="3" data-faq-field="answer" data-idx="${idx}">${escapeHtml(faq.answer)}</textarea>
          </div>
        </div>
      `;
    })
    .join("");
}

function getCurrentCopyPayload() {
  if (activeCodeTab === "jsonld") return buildJsonLdScriptString(state);
  if (activeCodeTab === "footer") return buildFooterHtmlString(state);
  if (activeCodeTab === "validator") return el.validatorInput.value;
  return JSON.stringify(state, null, 2);
}

function renderCodeInspector(diag) {
  document.querySelectorAll(".code-tab").forEach((tab) => {
    const isActive = tab.dataset.tab === activeCodeTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  if (activeCodeTab === "validator") {
    el.codeViewerPane.hidden = true;
    el.validatorPane.hidden = false;
    el.codePanelFileName.textContent = "live-sameas-validator.json";
    el.codeModeNote.textContent = "Вставьте свой JSON-LD или нажмите «Тест ошибки sameAs» для проверки валидатора";

    if (!validatorDraft) {
      validatorDraft = JSON.stringify(buildJsonLdObject(state), null, 2);
      el.validatorInput.value = validatorDraft;
    }

    const vRes = validateCustomJsonLd(el.validatorInput.value, state);
    el.codeStatusDot.className = `code-status-dot is-${vRes.severity}`;
    el.syntaxBar.className = `syntax-bar is-${vRes.severity}`;
    el.syntaxBarText.textContent = vRes.summary;
    el.codeSizeMeta.textContent = `${new Blob([el.validatorInput.value]).size} Б`;

    el.validatorResults.innerHTML = vRes.items
      .map(
        (item) => `
        <div class="val-row is-${item.status}">
          <span>${svgIcon(item.status)}</span>
          <span>${escapeHtml(item.text)}</span>
        </div>
      `
      )
      .join("");
    return;
  }

  el.codeViewerPane.hidden = false;
  el.validatorPane.hidden = true;

  if (activeCodeTab === "jsonld") {
    const payload = buildJsonLdScriptString(state);
    el.codePanelFileName.textContent = "passport-schema.jsonld";
    el.codeOutput.innerHTML = highlightScriptJsonLd(state);
    el.codeSizeMeta.textContent = `${new Blob([payload]).size} Б`;
    el.codeModeNote.textContent = "Вставка в <head> главной страницы · без доступов к хостингу";

    const barTone = !diag.jsonParseOk ? "red" : diag.distinctSameAs && diag.unpValid ? "emerald" : "amber";
    el.codeStatusDot.className = `code-status-dot is-${barTone}`;
    el.syntaxBar.className = `syntax-bar is-${barTone}`;
    el.syntaxBarText.textContent = !diag.jsonParseOk
      ? `Ошибка JSON: ${diag.jsonParseError}`
      : barTone === "emerald"
        ? "JSON-LD валиден · Organization + OfferCatalog (BYN) + FAQPage"
        : "JSON валиден, но проверьте УНП или URL карточки sameAs";
  } else if (activeCodeTab === "footer") {
    const payload = buildFooterHtmlString(state);
    el.codePanelFileName.textContent = "footer-verify-rel-me.html";
    el.codeOutput.innerHTML = highlightHtml(payload);
    el.codeSizeMeta.textContent = `${new Blob([payload]).size} Б`;
    el.codeModeNote.textContent = "Альтернатива JSON-LD: семантическая ссылка rel=\"me\" в футере сайта";

    const barTone = diag.passportHttps && diag.unpValid ? "emerald" : "amber";
    el.codeStatusDot.className = `code-status-dot is-${barTone}`;
    el.syntaxBar.className = `syntax-bar is-${barTone}`;
    el.syntaxBarText.textContent =
      barTone === "emerald"
        ? "HTML-сниппет готов · rel=\"me noopener\" + Microdata sameAs"
        : "Укажите корректный УНП и HTTPS URL Цифрового паспорта РБ";
  } else {
    const raw = JSON.stringify(state, null, 2);
    el.codePanelFileName.textContent = "sample-passport.json";
    el.codeOutput.innerHTML = highlightJson(raw);
    el.codeSizeMeta.textContent = `${new Blob([raw]).size} Б`;
    el.codeModeNote.textContent = "Структурированный источник данных карточки (JSON UTF-8)";
    el.codeStatusDot.className = "code-status-dot is-emerald";
    el.syntaxBar.className = "syntax-bar is-emerald";
    el.syntaxBarText.textContent = "JSON валиден · синхронизирован с редактором";
  }
}

function renderAuditChecklist(diag) {
  let doneCount = 0;
  const html = AUDIT_NOTES.map((item) => {
    const st = diag.ruleStatusMap[item.ruleKey] || "emerald";
    if (st === "emerald") doneCount += 1;
    const statusLabel = st === "emerald" ? "Выполнено в карточке" : st === "amber" ? "Частично" : "Требует исправления";
    return `
      <article class="bento-card audit-card">
        <div>
          <div class="audit-top">
            <div class="audit-id-group">
              <span class="audit-code">${escapeHtml(item.id)}</span>
              <span class="priority-pill is-${item.priority}">${escapeHtml(item.priorityLabel)}</span>
            </div>
            <span class="status-badge is-${st}">${svgIcon(st)}<span>${statusLabel}</span></span>
          </div>
          <h3 class="audit-card-title" style="margin-top: 12px;">${escapeHtml(item.title)}</h3>
        </div>

        <div class="audit-columns">
          <div class="audit-box">
            <span class="audit-box-label">Типовая проблема в карточках РБ</span>
            ${escapeHtml(item.problem)}
          </div>
          <div class="audit-box">
            <span class="audit-box-label">Рекомендация к структуре</span>
            ${escapeHtml(item.recommendation)}
          </div>
        </div>

        <div class="audit-foot">
          <span class="audit-impact">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2.5 11.5L6.5 7.5L9.2 10.2L13.5 5.5M13.5 5.5H10M13.5 5.5V9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            ${escapeHtml(item.impact)}
          </span>
          <button type="button" class="btn btn-secondary btn-sm" data-jump="${escapeHtml(item.targetSection)}">
            Проверить в редакторе
          </button>
        </div>
      </article>
    `;
  }).join("");

  el.auditGrid.innerHTML = html;
  const badgeTone = doneCount === 5 ? "emerald" : doneCount >= 3 ? "amber" : "red";
  el.auditSummaryBadge.className = `status-badge is-${badgeTone} tabular`;
  el.auditSummaryBadge.textContent = `${doneCount} из 5 выполнено`;
}

function renderCardAndLlmPreview(diag) {
  const c = state.company;
  const prices = state.services.map((s) => Number(s.priceByn)).filter((n) => Number.isFinite(n) && n > 0);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;
  const verifyLabel = diag.distinctSameAs
    ? state.verificationMode === "both"
      ? "Домен подтверждён · sameAs + rel=\"me\""
      : state.verificationMode === "jsonld"
        ? "Домен подтверждён · JSON-LD sameAs"
        : "Домен подтверждён · HTML rel=\"me\""
    : "Домен не верифицирован";

  el.passportPreviewCard.innerHTML = `
    <div class="pp-head">
      <div>
        <div class="card-kicker">ЦИФРОВОЙ ПАСПОРТ РБ · КАРТОЧКА ОРГАНИЗАЦИИ</div>
        <h3 class="pp-company">${escapeHtml(c.name || "Без названия")}</h3>
        <div class="pp-meta-line">
          <span class="mono tabular">УНП ${escapeHtml(c.unp || "—")}</span>
          <span>${escapeHtml(c.city || "Республика Беларусь")}</span>
          <span class="mono">${escapeHtml(c.domain || "—")}</span>
          <span>${escapeHtml(c.phone || "—")}</span>
        </div>
      </div>
      <span class="status-badge is-${diag.distinctSameAs ? "emerald" : "red"}">
        ${svgIcon(diag.distinctSameAs ? "emerald" : "red")}
        <span>${escapeHtml(verifyLabel)}</span>
      </span>
    </div>

    <p class="pp-summary">${escapeHtml(c.geoSummary)}</p>

    <div>
      <h4 class="pp-subhead">Профильные специализации (${state.specializations.length}/3)</h4>
      <div class="pp-specs">
        ${state.specializations
          .slice(0, 3)
          .map(
            (s) => `
          <div class="pp-spec-card">
            <div class="pp-spec-title">${escapeHtml(s.title)}</div>
            <div class="pp-spec-scope">${escapeHtml(s.scope)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div>
      <h4 class="pp-subhead">Каталог услуг и ориентир цен в BYN (${state.services.length})</h4>
      <table class="pp-services-table">
        <thead>
          <tr>
            <th>Услуга и результат</th>
            <th>Срок</th>
            <th>Стоимость</th>
          </tr>
        </thead>
        <tbody>
          ${state.services
            .map(
              (s) => `
            <tr>
              <td>
                <strong>${escapeHtml(s.name)}</strong>
                ${s.deliverable ? `<div style="font-size:12px;color:#64748b;margin-top:2px;">${escapeHtml(s.deliverable)}</div>` : ""}
              </td>
              <td>${escapeHtml(s.term || "Не указан")}</td>
              <td class="pp-price tabular">${escapeHtml(formatByn(s.priceByn))}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div>
      <h4 class="pp-subhead">Частые вопросы (${state.faqs.length})</h4>
      <div class="pp-faq-list">
        ${state.faqs
          .map(
            (f) => `
          <div class="pp-faq-item">
            <div class="pp-faq-q">${escapeHtml(f.question)}</div>
            <div class="pp-faq-a">${escapeHtml(f.answer)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  const topSpec = state.specializations[0]?.title || "профильные услуги";
  const priceSpan =
    minPrice && maxPrice
      ? minPrice === maxPrice
        ? `от ${formatByn(minPrice)}`
        : `от ${formatByn(minPrice)} до ${formatByn(maxPrice)}`
      : "цены в BYN не указаны";

  el.llmPreviewCard.innerHTML = `
    <div>
      <div class="card-kicker">AI SEARCH &amp; LLM CITATION PREVIEW</div>
      <h3 class="score-title">Фрагмент ответа ИИ-поиска</h3>
    </div>

    <div class="llm-answer-box">
      <div class="llm-query">Запрос: «Кто в ${escapeHtml(c.city || "Минске")} делает ${escapeHtml(topSpec.toLowerCase())} с ценами в BYN?»</div>
      <div>
        По данным Цифрового паспорта РБ и официального сайта <strong>${escapeHtml(c.name)}</strong>
        (УНП <span class="mono">${escapeHtml(c.unp || "—")}</span>), компания специализируется на направлении
        «${escapeHtml(topSpec)}». Типовой прайс в каталоге составляет <strong>${escapeHtml(priceSpan)}</strong>
        (${state.services.length} структурированных услуг). Связка домена
        ${
          diag.distinctSameAs
            ? `подтверждена через <span class="mono">sameAs</span>.`
            : `<strong>не подтверждена</strong> — требуется добавить <span class="mono">sameAs</span>.`
        }
      </div>
    </div>

    <div>
      <h4 class="pp-subhead">Извлечённый граф сущности (Entity Graph)</h4>
      <div class="llm-entity-graph">
        <div class="graph-row">
          <span class="graph-key">@type</span>
          <span class="graph-val mono">Organization + FAQPage</span>
        </div>
        <div class="graph-row">
          <span class="graph-key">taxID</span>
          <span class="graph-val mono tabular">${escapeHtml(c.unp || "—")} ${diag.unpValid ? "(BY OK)" : "(Ошибка)"}</span>
        </div>
        <div class="graph-row">
          <span class="graph-key">sameAs</span>
          <span class="graph-val mono">${escapeHtml(normalizeUrl(c.passportUrl) || "Не указан")}</span>
        </div>
        <div class="graph-row">
          <span class="graph-key">knowsAbout</span>
          <span class="graph-val">${state.specializations.length} специализаций</span>
        </div>
        <div class="graph-row">
          <span class="graph-key">OfferCatalog</span>
          <span class="graph-val tabular">${state.services.length} услуг · ${escapeHtml(priceSpan)}</span>
        </div>
        <div class="graph-row">
          <span class="graph-key">FAQPage</span>
          <span class="graph-val tabular">${state.faqs.length} пар вопрос-ответ</span>
        </div>
      </div>
    </div>
  `;
}

function buildMarkdownReport() {
  const diag = evaluatePassport(state);
  const c = state.company;
  const lines = [
    `# GEO-паспорт и валидация sameAs — ${c.name}`,
    ``,
    `- **УНП (РБ):** ${c.unp}`,
    `- **Домен:** ${c.domain}`,
    `- **URL Цифрового паспорта РБ:** ${c.passportUrl || "не указан"}`,
    `- **Индекс GEO-готовности:** ${diag.total}/100 (${diag.bandLabel})`,
    `- **Способ подтверждения домена:** ${state.verificationMode}`,
    ``,
    `## 1. GEO-позиционирование`,
    c.geoSummary,
    ``,
    `## 2. Специализации (до 3)`,
    ...state.specializations.map((s, i) => `${i + 1}. **${s.title}** — ${s.scope}`),
    ``,
    `## 3. Услуги, цены в BYN и сроки (${state.services.length})`,
    `| Услуга | Цена (BYN) | Срок | Результат |`,
    `| --- | --- | --- | --- |`,
    ...state.services.map((s) => `| ${s.name} | ${formatByn(s.priceByn)} | ${s.term} | ${s.deliverable} |`),
    ``,
    `## 4. 5 LLM-ready FAQ`,
    ...state.faqs.flatMap((f, i) => [`### ${i + 1}. ${f.question}`, f.answer, ``]),
    `## 5. Код верификации домена (JSON-LD sameAs для <head>)`,
    "```html",
    buildJsonLdScriptString(state),
    "```",
    ``,
    `## 6. Альтернативная верификация (HTML-ссылка в футере)`,
    "```html",
    buildFooterHtmlString(state),
    "```",
    ``,
    `## 7. Замечания SEO/GEO-аудита карточки РБ`,
    ...AUDIT_NOTES.map(
      (n) =>
        `- **${n.id} (${n.priorityLabel}) — ${n.title}:** ${n.recommendation} *(Эффект: ${n.impact})*`
    )
  ];
  return lines.join("\n");
}

function renderAll(rebuildLists = false) {
  const diag = evaluatePassport(state);
  renderScoreAndRules(diag);
  syncCompanyInputs(diag);
  if (rebuildLists) {
    renderSpecializationsEditor();
    renderServicesEditor();
    renderFaqsEditor();
  }
  renderCodeInspector(diag);
  renderAuditChecklist(diag);
  renderCardAndLlmPreview(diag);
}

function jumpToSection(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  target.classList.add("is-highlighted");
  setTimeout(() => target.classList.remove("is-highlighted"), 1300);
}

/* Sliding Indicator for Floating Nav Pill */
function moveNavIndicator(linkEl) {
  if (!el.navIndicator || !el.mainNav || !linkEl) return;
  const navRect = el.mainNav.getBoundingClientRect();
  const linkRect = linkEl.getBoundingClientRect();
  if (linkRect.width === 0) return;
  el.navIndicator.style.width = `${linkRect.width}px`;
  el.navIndicator.style.transform = `translateX(${linkRect.left - navRect.left - 4}px)`;
}

function setupNavPill() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  if (!links.length) return;
  let activeLink = links.find((l) => l.classList.contains("is-active")) || links[0];

  requestAnimationFrame(() => moveNavIndicator(activeLink));

  links.forEach((link) => {
    link.addEventListener("mouseenter", () => moveNavIndicator(link));
    link.addEventListener("click", () => {
      links.forEach((l) => l.classList.remove("is-active"));
      link.classList.add("is-active");
      activeLink = link;
      moveNavIndicator(activeLink);
    });
  });

  el.mainNav.addEventListener("mouseleave", () => moveNavIndicator(activeLink));
  window.addEventListener("resize", () => moveNavIndicator(activeLink));
}

function bindEvents() {
  // Preset Switcher
  el.presetSelect.addEventListener("change", () => {
    const key = el.presetSelect.value;
    if (PRESETS[key]) {
      state = cloneData(PRESETS[key]);
      validatorDraft = JSON.stringify(buildJsonLdObject(state), null, 2);
      el.validatorInput.value = validatorDraft;
      renderAll(true);
      showToast(`Загружен пример: ${state.company.name}`);
    }
  });

  // Company Inputs
  const fieldBindings = [
    [el.companyName, "name"],
    [el.companyUnp, "unp"],
    [el.companyDomain, "domain"],
    [el.passportUrl, "passportUrl"],
    [el.companyCity, "city"],
    [el.companyPhone, "phone"],
    [el.companyEmail, "email"],
    [el.companyAddress, "address"],
    [el.geoSummary, "geoSummary"]
  ];

  fieldBindings.forEach(([inputEl, key]) => {
    inputEl.addEventListener("input", () => {
      state.company[key] = inputEl.value;
      if (key === "name") {
        state.company.legalName = inputEl.value;
      }
      renderAll(false);
    });
  });

  // Verification Mode Switcher
  document.querySelectorAll(".verify-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.verificationMode = btn.dataset.verify;
      if (state.verificationMode === "footer") {
        activeCodeTab = "footer";
      } else if (state.verificationMode === "jsonld") {
        activeCodeTab = "jsonld";
      }
      renderAll(false);
    });
  });

  // Dynamic Lists: Specializations
  el.addSpecBtn.addEventListener("click", () => {
    state.specializations.push({
      id: `spec-${Date.now()}`,
      title: "Новая профильная специализация",
      scope: "Конкретное описание выполняемых работ, стандартов и географии по Республике Беларусь."
    });
    renderAll(true);
  });

  el.specsList.addEventListener("input", (e) => {
    const target = e.target;
    if (!target.dataset.specField) return;
    const idx = Number(target.dataset.idx);
    if (state.specializations[idx]) {
      state.specializations[idx][target.dataset.specField] = target.value;
      renderAll(false);
    }
  });

  el.specsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-spec]");
    if (!btn) return;
    const idx = Number(btn.dataset.removeSpec);
    state.specializations.splice(idx, 1);
    renderAll(true);
  });

  // Dynamic Lists: Services
  el.addServiceBtn.addEventListener("click", () => {
    state.services.push({
      id: `srv-${Date.now()}`,
      name: "Новая услуга для каталога РБ",
      priceByn: 750,
      term: "3–5 рабочих дней",
      deliverable: "Документация, выполнение работ и закрывающий акт."
    });
    renderAll(true);
  });

  el.servicesList.addEventListener("input", (e) => {
    const target = e.target;
    if (!target.dataset.srvField) return;
    const idx = Number(target.dataset.idx);
    if (state.services[idx]) {
      const field = target.dataset.srvField;
      state.services[idx][field] = field === "priceByn" ? Number(target.value) : target.value;
      renderAll(false);
    }
  });

  el.servicesList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-srv]");
    if (!btn) return;
    const idx = Number(btn.dataset.removeSrv);
    state.services.splice(idx, 1);
    renderAll(true);
  });

  // Dynamic Lists: FAQs
  el.addFaqBtn.addEventListener("click", () => {
    state.faqs.push({
      id: `faq-${Date.now()}`,
      question: "Как оформить заказ и получить расчёт стоимости в BYN?",
      answer:
        "Заявка обрабатывается в течение 1 рабочего дня: инженер или менеджер запрашивает исходные данные, формирует коммерческое предложение в BYN и согласует сроки по договору."
    });
    renderAll(true);
  });

  el.faqsList.addEventListener("input", (e) => {
    const target = e.target;
    if (!target.dataset.faqField) return;
    const idx = Number(target.dataset.idx);
    if (state.faqs[idx]) {
      state.faqs[idx][target.dataset.faqField] = target.value;
      // Update inline quality pill without rebuilding the textarea
      const card = target.closest(".item-card");
      const pill = card?.querySelector(".faq-quality");
      if (pill) {
        const len = state.faqs[idx].answer.trim().length;
        const qTone =
          len >= 90 && state.faqs[idx].question.trim().length >= 12
            ? "emerald"
            : len >= 45
              ? "amber"
              : "red";
        pill.className = `faq-quality is-${qTone}`;
        pill.textContent =
          qTone === "emerald"
            ? `LLM-ready · ${len} симв.`
            : qTone === "amber"
              ? `Коротковат · ${len} симв.`
              : `Слишком кратко · ${len} симв.`;
      }
      renderAll(false);
    }
  });

  el.faqsList.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-remove-faq]");
    if (!btn) return;
    const idx = Number(btn.dataset.removeFaq);
    state.faqs.splice(idx, 1);
    renderAll(true);
  });

  // Code Inspector Tabs
  document.querySelectorAll(".code-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCodeTab = tab.dataset.tab;
      if (activeCodeTab === "validator" && !validatorDraft) {
        validatorDraft = JSON.stringify(buildJsonLdObject(state), null, 2);
        el.validatorInput.value = validatorDraft;
      }
      renderCodeInspector(evaluatePassport(state));
    });
  });

  // Manual Validator Events
  el.validatorInput.addEventListener("input", () => {
    validatorDraft = el.validatorInput.value;
    renderCodeInspector(evaluatePassport(state));
  });

  el.syncValidatorBtn.addEventListener("click", () => {
    validatorDraft = JSON.stringify(buildJsonLdObject(state), null, 2);
    el.validatorInput.value = validatorDraft;
    renderCodeInspector(evaluatePassport(state));
    showToast("Текущий JSON-LD загружен в валидатор");
  });

  el.injectErrorBtn.addEventListener("click", () => {
    const mutated = buildJsonLdObject(state);
    if (mutated["@graph"]?.[0]) {
      mutated["@graph"][0].sameAs = [];
      mutated["@graph"][0].taxID = "19345";
      if (mutated["@graph"][0].hasOfferCatalog?.itemListElement?.[0]) {
        mutated["@graph"][0].hasOfferCatalog.itemListElement[0].priceCurrency = "USD";
      }
    }
    validatorDraft = JSON.stringify(mutated, null, 2);
    el.validatorInput.value = validatorDraft;
    renderCodeInspector(evaluatePassport(state));
    showToast("Симулированы ошибки sameAs, УНП и валюты");
  });

  el.formatValidatorBtn.addEventListener("click", () => {
    try {
      const cleaned = el.validatorInput.value
        .trim()
        .replace(/^<script[^>]*>/i, "")
        .replace(/<\/script>$/i, "")
        .trim();
      const formatted = JSON.stringify(JSON.parse(cleaned), null, 2);
      validatorDraft = formatted;
      el.validatorInput.value = formatted;
      renderCodeInspector(evaluatePassport(state));
      showToast("JSON отформатирован");
    } catch {
      showToast("Невозможно отформатировать: исправьте синтаксис JSON");
    }
  });

  // Copy & Download Actions
  el.copyCodeBtn.addEventListener("click", async () => {
    const ok = await copyText(getCurrentCopyPayload(), "Код скопирован в буфер обмена");
    if (ok) {
      el.copyCodeBtn.classList.add("is-copied");
      el.copyCodeLabel.textContent = "Скопировано";
      setTimeout(() => {
        el.copyCodeBtn.classList.remove("is-copied");
        el.copyCodeLabel.textContent = "Копировать";
      }, 1800);
    }
  });

  el.heroCopySchemaBtn.addEventListener("click", () => {
    copyText(buildJsonLdScriptString(state), "JSON-LD sameAs скопирован — можно вставлять в <head>");
  });

  el.footerCopyFooterHtmlBtn.addEventListener("click", () => {
    copyText(buildFooterHtmlString(state), "HTML-ссылка rel=\"me\" для футера скопирована");
  });

  const handleDownloadJson = () => {
    const slug = (state.company.unp || "passport").replace(/[^0-9a-zA-Z_-]/g, "");
    downloadFile(`geo-passport-${slug}.json`, JSON.stringify(state, null, 2), "application/json;charset=utf-8");
    showToast("Файл JSON скачан");
  };

  el.downloadJsonBtn.addEventListener("click", handleDownloadJson);
  el.footerDownloadJsonBtn.addEventListener("click", handleDownloadJson);

  el.exportMdBtn.addEventListener("click", () => {
    const slug = (state.company.unp || "passport").replace(/[^0-9a-zA-Z_-]/g, "");
    downloadFile(`geo-passport-report-${slug}.md`, buildMarkdownReport(), "text/markdown;charset=utf-8");
    showToast("Готовый .md отчёт для заказчика скачан");
  });

  el.resetSampleBtn.addEventListener("click", () => {
    el.presetSelect.value = "engineering";
    state = cloneData(PRESETS.engineering);
    validatorDraft = JSON.stringify(buildJsonLdObject(state), null, 2);
    el.validatorInput.value = validatorDraft;
    renderAll(true);
    showToast("Эталонный пример ООО «МинскПромАвтоматика» восстановлен");
  });

  // Jump-to-section delegation (Rules Strip + Audit Cards)
  document.addEventListener("click", (e) => {
    const jumpBtn = e.target.closest("[data-jump]");
    if (!jumpBtn) return;
    jumpToSection(jumpBtn.dataset.jump);
  });
}

async function init() {
  // Gracefully hydrate from sample-passport.json if served over HTTP(S)
  if (window.location.protocol === "http:" || window.location.protocol === "https:") {
    try {
      const resp = await fetch("sample-passport.json?v=20261206-1");
      if (resp.ok) {
        const external = await resp.json();
        if (external && external.company && Array.isArray(external.services)) {
          PRESETS.engineering = cloneData(external);
          state = cloneData(external);
        }
      }
    } catch {
      // Fallback silently to embedded PRESETS.engineering
    }
  }

  validatorDraft = JSON.stringify(buildJsonLdObject(state), null, 2);
  el.validatorInput.value = validatorDraft;
  bindEvents();
  setupNavPill();
  renderAll(true);
}

init();
