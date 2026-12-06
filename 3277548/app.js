"use strict";

(() => {
  /* =========================================================
     UTILITIES
     ========================================================= */
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatNum = (num) => {
    const n = Number(num);
    if (!Number.isFinite(n)) return "0";
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
  };

  const formatRub = (num) => `${formatNum(num)}\u00A0₽`;

  const hashString = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h >>> 0);
  };

  const parseRuPlate = (plateStr) => {
    const clean = String(plateStr || "").toUpperCase().replace(/\s+/g, "");
    const m = clean.match(/^([АВЕКМНОРСТУХABEKMHOPCTYX])(\d{3})([АВЕКМНОРСТУХABEKMHOPCTYX]{2})(\d{2,3})$/);
    if (m) {
      return { main: `${m[1]} ${m[2]} ${m[3]}`, region: m[4], raw: clean };
    }
    return { main: clean.slice(0, 6) || "А 001 АА", region: clean.slice(6, 9) || "77", raw: clean || "А001АА77" };
  };

  const formatDateRu = (isoDate) => {
    const months = [
      "января", "февраля", "марта", "апреля", "мая", "июня",
      "июля", "августа", "сентября", "октября", "ноября", "декабря"
    ];
    const parts = String(isoDate || "").split("-");
    if (parts.length !== 3) return "«06» декабря 2026 г.";
    const y = parts[0];
    const mIdx = Math.max(0, Math.min(11, parseInt(parts[1], 10) - 1));
    const d = parts[2].padStart(2, "0");
    return `«${d}» ${months[mIdx]} ${y} г.`;
  };

  /* Russian Number to Words (Rubles) for legal ДКП */
  const numberToRussianRubles = (amount) => {
    const num = Math.max(0, Math.floor(Number(amount) || 0));
    const rubWord = (n) => {
      const mod100 = n % 100;
      const mod10 = n % 10;
      if (mod100 >= 11 && mod100 <= 19) return "рублей";
      if (mod10 === 1) return "рубль";
      if (mod10 >= 2 && mod10 <= 4) return "рубля";
      return "рублей";
    };
    if (num === 0) return "Ноль рублей 00 копеек";

    const onesM = ["", "один", "два", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять"];
    const onesF = ["", "одна", "две", "три", "четыре", "пять", "шесть", "семь", "восемь", "девять"];
    const teens = [
      "десять", "одиннадцать", "двенадцать", "тринадцать", "четырнадцать",
      "пятнадцать", "шестнадцать", "семнадцать", "восемнадцать", "девятнадцать"
    ];
    const tens = [
      "", "", "двадцать", "тридцать", "сорок", "пятьдесят",
      "шестьдесят", "семьдесят", "восемьдесят", "девяносто"
    ];
    const hundreds = [
      "", "сто", "двести", "триста", "четыреста", "пятьсот",
      "шестьсот", "семьсот", "восемьсот", "девятьсот"
    ];

    const tripletToWords = (n, feminine) => {
      const h = Math.floor(n / 100);
      const rem = n % 100;
      const t = Math.floor(rem / 10);
      const u = rem % 10;
      const res = [];
      if (h > 0) res.push(hundreds[h]);
      if (rem >= 10 && rem <= 19) {
        res.push(teens[rem - 10]);
      } else {
        if (t > 0) res.push(tens[t]);
        if (u > 0) res.push(feminine ? onesF[u] : onesM[u]);
      }
      return res.join(" ");
    };

    const formOf = (n, f1, f2, f5) => {
      const m100 = n % 100;
      const m10 = n % 10;
      if (m100 >= 11 && m100 <= 19) return f5;
      if (m10 === 1) return f1;
      if (m10 >= 2 && m10 <= 4) return f2;
      return f5;
    };

    const millions = Math.floor(num / 1000000);
    const thousands = Math.floor((num % 1000000) / 1000);
    const rest = num % 1000;
    const parts = [];

    if (millions > 0) {
      parts.push(tripletToWords(millions, false));
      parts.push(formOf(millions, "миллион", "миллиона", "миллионов"));
    }
    if (thousands > 0) {
      parts.push(tripletToWords(thousands, true));
      parts.push(formOf(thousands, "тысяча", "тысячи", "тысяч"));
    }
    if (rest > 0) {
      parts.push(tripletToWords(rest, false));
    }

    const joined = `${parts.join(" ")} ${rubWord(num)} 00 копеек`;
    return joined.charAt(0).toUpperCase() + joined.slice(1);
  };

  /* =========================================================
     REALISTIC RUSSIAN VEHICLE DATASET (3 PRESETS)
     ========================================================= */
  const CAR_PRESETS = {
    "bmw-g30": {
      id: "bmw-g30",
      photo: "./img/hero.jpg",
      reportId: "AK-2026-88412",
      updatedAt: "06.12.2026, 19:40 МСК",
      title: "BMW 520d xDrive (G30), 2019",
      modelShort: "BMW 520d xDrive (G30)",
      year: "2019",
      color: "Чёрный сапфир металлик",
      plate: "А777МР97",
      vin: "WBAJB91040B124891",
      pts: "77 УХ 492811",
      sts: "99 14 782310",
      engine: "2.0 л / 190 л.с. / Дизель",
      transmission: "АКПП-8 · Полный xDrive",
      ownersCount: "2 физ. лица",
      region: "Москва и МО",
      latestMileage: 108400,
      marketPrice: 2850000,
      riskLevel: "low",
      riskLabel: "Риск: Низкий",
      riskScore: "94 / 100",
      riskSummary:
        "Автомобиль без зафиксированных ДТП, юридических ограничений, залогов ФНП и работы в такси. Пробег подтверждён регулярным обслуживанием и записями ЕАИСТО.",
      mileageVerdict: "Линейный рост пробега (~15 500 км/год), откаты не обнаружены",
      mileageHistory: [
        { date: "08.2020", source: "Дилерский сервис (ТО-1)", km: 14800 },
        { date: "07.2021", source: "Дилерский сервис (ТО-2)", km: 31200 },
        { date: "09.2022", source: "Полис ОСАГО / СТО", km: 52600 },
        { date: "11.2023", source: "ЕАИСТО техосмотр", km: 71900 },
        { date: "10.2024", source: "Сервис (замена колодок)", km: 89300 },
        { date: "11.2026", source: "Осмотр АвтоКонтур", km: 108400 }
      ],
      audits: [
        {
          title: "ДТП и расчёты страховых",
          status: "ok",
          badge: "ДТП не найдены",
          desc: "По базе ГИБДД и страховым расчётам Аудатекс происшествий и кузовных ремонтов не зафиксировано.",
          chips: ["ГИБДД: 0 ДТП", "Расчёты СТО: 0", "Геометрия кузова: норма"]
        },
        {
          title: "Залоги (ФНП), Розыск и ФССП",
          status: "ok",
          badge: "Юридически чист",
          desc: "Ограничения на регистрационные действия, розыск и записи в реестре залогов Федеральной нотариальной палаты отсутствуют.",
          chips: ["ФНП залоги: нет", "ФССП запреты: нет", "Розыск ГИБДД: нет"]
        },
        {
          title: "Такси, каршеринг и лизинг",
          status: "ok",
          badge: "Не использовался",
          desc: "Разрешения на перевозку пассажиров в реестрах Минтранса и договоры лизинга не обнаружены.",
          chips: ["Реестр такси: чисто", "Каршеринг: нет", "Цвет: без перекраса"]
        },
        {
          title: "Владельцы и полис ОСАГО",
          status: "ok",
          badge: "ОСАГО действует",
          desc: "Два физических лица по оригинальному ПТС. Действующий полис ОСАГО без ограничений по регионам.",
          chips: ["1-й: 2019–2023", "2-й: 2023–н.в.", "Штрафы: 0 ₽"]
        }
      ],
      accidentsDetail: [],
      eaisto: {
        status: "ok",
        statusLabel: "Действует",
        number: "104829104728194",
        validUntil: "18.11.2027",
        issueDate: "18.11.2025",
        ptoName: "ООО «ТехКонтроль Столица»",
        rsaNumber: "РСА № 09412",
        address: "г. Москва, ул. Вавилова, д. 13А, стр. 2",
        expert: "Громов И.В.",
        photoFix: "GPS-фото въезда и выезда подтверждены",
        category: "M1"
      }
    },

    "vw-tiguan": {
      id: "vw-tiguan",
      photo: "./img/tiguan.jpg?v=2",
      reportId: "AK-2026-88419",
      updatedAt: "06.12.2026, 19:41 МСК",
      title: "Volkswagen Tiguan 2.0 TSI 4Motion, 2020",
      modelShort: "Volkswagen Tiguan 2.0 TSI",
      year: "2020",
      color: "Серебристый Reflex",
      plate: "Е412КХ199",
      vin: "XW8ZZZ5NZKG218403",
      pts: "77 УТ 839120",
      sts: "99 21 510488",
      engine: "2.0 л / 180 л.с. / Бензин",
      transmission: "DSG-7 · Полный 4Motion",
      ownersCount: "1 физ. лицо",
      region: "Москва",
      latestMileage: 84200,
      marketPrice: 2490000,
      riskLevel: "mid",
      riskLabel: "Риск: Средний — Внимание",
      riskScore: "74 / 100",
      riskSummary:
        "Один владелец и подтверждённый пробег, но зафиксирован 1 страховой расчёт ремонта (передний бампер и правая фара на 142 000 ₽) и неоплаченный штраф ГИБДД.",
      mileageVerdict: "Пробег ровный, подтверждён 5 записями без аномалий",
      mileageHistory: [
        { date: "05.2021", source: "Дилерское ТО-1", km: 14200 },
        { date: "06.2022", source: "Дилерское ТО-2", km: 29800 },
        { date: "08.2023", source: "Страховой осмотр КАСКО", km: 47100 },
        { date: "09.2024", source: "ЕАИСТО техосмотр", km: 64900 },
        { date: "11.2026", source: "Сервис VAG-Профи", km: 84200 }
      ],
      audits: [
        {
          title: "ДТП и расчёты страховых",
          status: "warn",
          badge: "1 расчёт ремонта",
          desc: "Зафиксировано 1 незначительное ДТП (наезд на препятствие на парковке). Замена переднего бампера и правой LED-фары по КАСКО.",
          chips: ["ДТП: 1 (08.2023)", "Сумма расчёта: 142 000 ₽", "Подушки: не срабатывали"]
        },
        {
          title: "Залоги (ФНП), Розыск и ФССП",
          status: "warn",
          badge: "Штраф 1 500 ₽",
          desc: "Залогов и запретов ФССП нет. Имеется 1 неоплаченный штраф ГИБДД за превышение скорости (постановление от 24.11.2026).",
          chips: ["ФНП залоги: нет", "ФССП запреты: нет", "Штраф ГИБДД: 1 500 ₽"]
        },
        {
          title: "Такси, каршеринг и лизинг",
          status: "ok",
          badge: "Не использовался",
          desc: "Эксплуатация исключительно в личных целях. В базах такси, каршеринга и лизинга не числится.",
          chips: ["Реестр такси: чисто", "Лизинг: нет", "Оклейка: нет"]
        },
        {
          title: "Владельцы и полис ОСАГО",
          status: "ok",
          badge: "1 владелец",
          desc: "Один собственник с момента покупки у официального дилера. Срок диагностической карты истекает через 14 дней.",
          chips: ["1-й: 2020–н.в.", "ПТС: оригинал", "ДК ТО: истекает 20.12.2026"]
        }
      ],
      accidentsDetail: [
        {
          date: "14.08.2023",
          severity: "warn",
          title: "Столкновение на малой скорости (правая передняя часть)",
          details: "Замена переднего бампера, покраска правого крыла, замена правой LED-фары у официального дилера.",
          cost: "142 000 ₽"
        }
      ],
      eaisto: {
        status: "warn",
        statusLabel: "Истекает через 14 дн.",
        number: "102948175639201",
        validUntil: "20.12.2026",
        issueDate: "20.12.2024",
        ptoName: "АО «АвтоЭксперт-МСК»",
        rsaNumber: "РСА № 04815",
        address: "г. Москва, Варшавское ш., д. 132А",
        expert: "Савин П.А.",
        photoFix: "GPS-фото подтверждены",
        category: "M1"
      }
    },

    "kia-rio": {
      id: "kia-rio",
      photo: "./img/rio.jpg",
      reportId: "AK-2026-88425",
      updatedAt: "06.12.2026, 19:42 МСК",
      title: "Kia Rio 1.6 AT Luxe, 2021",
      modelShort: "Kia Rio 1.6 AT Luxe",
      year: "2021",
      color: "Белый (была жёлтая оклейка)",
      plate: "О905ТВ777",
      vin: "Z94K241BBMR314782",
      pts: "ЭПТС 164301094827162",
      sts: "99 34 218944",
      engine: "1.6 л / 123 л.с. / Бензин",
      transmission: "АКПП-6 · Передний",
      ownersCount: "3 (вкл. юр. лицо)",
      region: "Москва",
      latestMileage: 119000,
      marketPrice: 1180000,
      riskLevel: "high",
      riskLabel: "Риск: Высокий — Опасная история",
      riskScore: "31 / 100",
      riskSummary:
        "Обнаружена скрутка пробега на 95 600 км, действующее в прошлом разрешение такси г. Москвы (2021–2024), 2 ДТП и ограничение ФССП на регистрационные действия.",
      mileageVerdict: "Критическая аномалия: откат пробега с 214 600 км до 119 000 км",
      mileageHistory: [
        { date: "02.2022", source: "ТО таксопарка (ЕАИСТО)", km: 58400 },
        { date: "11.2022", source: "ЕАИСТО (такси, 6 мес.)", km: 118900 },
        { date: "10.2023", source: "ЕАИСТО (такси, 6 мес.)", km: 171300 },
        { date: "08.2024", source: "Последний осмотр перед продажей", km: 214600 },
        { date: "11.2025", source: "Объявление о продаже", km: 109500, rollback: true },
        { date: "11.2026", source: "Текущая заявка", km: 119000 }
      ],
      audits: [
        {
          title: "ДТП и расчёты страховых",
          status: "danger",
          badge: "2 ДТП · 318 000 ₽",
          desc: "Зафиксировано 2 столкновения в период коммерческой эксплуатации. Заднее левое крыло, крышка багажника, передний бампер и радиатор.",
          chips: ["ДТП: 2 инцидента", "Расчёты: 318 000 ₽", "Ремонт задней панели"]
        },
        {
          title: "Залоги (ФНП), Розыск и ФССП",
          status: "danger",
          badge: "Запрет ФССП",
          desc: "Наложен запрет на регистрационные действия судебным приставом (ИП № 48291/26/77019-ИП, долг 64 500 ₽). Переоформление в ГИБДД невозможно до снятия.",
          chips: ["ФССП: ЗАПРЕТ регдействий", "Долг: 64 500 ₽", "ФНП залоги: нет"]
        },
        {
          title: "Такси, каршеринг и лизинг",
          status: "danger",
          badge: "Работа в такси 3 года",
          desc: "Выдавалось разрешение Дептранса Москвы № МСК-0482911 (с 07.2021 по 09.2024). Использовалась жёлтая плёнка и лизинг юр. лица.",
          chips: ["Такси: 2021–2024", "Лизинг: закрыт в 2024", "Скрутка: −95 600 км"]
        },
        {
          title: "Владельцы и диагностическая карта",
          status: "warn",
          badge: "ДК истекла",
          desc: "Первый владелец — лизинговая компания, далее 2 физ. лица. Срок действия диагностической карты ЕАИСТО истёк.",
          chips: ["Юр. лицо: 2021–2024", "Физ. лица: 2", "ЕАИСТО: просрочена"]
        }
      ],
      accidentsDetail: [
        {
          date: "19.04.2023",
          severity: "danger",
          title: "Попутное столкновение (задняя часть и крыло)",
          details: "Замена крышки багажника, вытяжка задней панели, покраска заднего левого крыла и бампера.",
          cost: "189 000 ₽"
        },
        {
          date: "07.02.2024",
          severity: "warn",
          title: "Касательное столкновение (передняя часть)",
          details: "Замена переднего бампера, решётки радиатора и кассеты радиаторов охлаждения.",
          cost: "129 000 ₽"
        }
      ],
      eaisto: {
        status: "danger",
        statusLabel: "Истекла — требуется ТО",
        number: "101847291048552",
        validUntil: "15.08.2025",
        issueDate: "15.08.2024",
        ptoName: "ООО «ТрансДиагностика Юг»",
        rsaNumber: "РСА № 07290",
        address: "г. Москва, Каширское ш., д. 61, корп. 3А",
        expert: "Климов Д.О.",
        photoFix: "Последняя фиксация 15.08.2024 (архив)",
        category: "M1"
      }
    }
  };

  /* Deterministic custom VIN / Plate report generator */
  const generateCustomReport = (rawQuery) => {
    const clean = rawQuery.trim().toUpperCase();
    const h = hashString(clean);
    const models = [
      { title: "Toyota Camry 2.5 AT (XV70)", short: "Toyota Camry 2.5 AT", year: 2020, engine: "2.5 л / 181 л.с. / Бензин", trans: "АКПП-6 · Передний", color: "Перламутр белый", price: 2740000 },
      { title: "Skoda Octavia 1.4 TSI (A8)", short: "Skoda Octavia 1.4 TSI", year: 2021, engine: "1.4 л / 150 л.с. / Бензин", trans: "АКПП-8 · Передний", color: "Серый Graphite", price: 2150000 },
      { title: "Geely Monjaro 2.0T 4WD Flagship", short: "Geely Monjaro 2.0T 4WD", year: 2023, engine: "2.0 л / 238 л.с. / Бензин", trans: "АКПП-8 · Полный", color: "Изумрудный металлик", price: 3690000 },
      { title: "Hyundai Tucson 2.0 4WD Lifestyle", short: "Hyundai Tucson 2.0 4WD", year: 2020, engine: "2.0 л / 150 л.с. / Бензин", trans: "АКПП-6 · Полный", color: "Синий Deep Sea", price: 2380000 }
    ];
    const picked = models[h % models.length];
    const isVin = /^[A-HJ-NPR-Z0-9]{11,17}$/.test(clean);
    const vin = isVin ? clean.padEnd(17, "0").slice(0, 17) : `XTA${String(h).slice(0, 8).padEnd(8, "4")}M${String(h % 99999).padStart(5, "1")}`;
    const plate = isVin ? `М${String(100 + (h % 899))}КХ${h % 2 === 0 ? "797" : "198"}` : clean;
    const isWarn = h % 3 === 1;
    const baseKm = 36000 + (h % 68000);
    const km1 = Math.round(baseKm * 0.28);
    const km2 = Math.round(baseKm * 0.56);
    const km3 = Math.round(baseKm * 0.81);

    return {
      id: "custom",
      reportId: `AK-2026-${String(10000 + (h % 89999))}`,
      updatedAt: "06.12.2026, только что",
      title: `${picked.title}, ${picked.year}`,
      modelShort: picked.short,
      year: String(picked.year),
      color: picked.color,
      plate,
      vin,
      pts: `ЭПТС 16430${String(h).slice(0, 10).padEnd(10, "5")}`,
      sts: `99 ${String(10 + (h % 80))} ${String(100000 + (h % 899999))}`,
      engine: picked.engine,
      transmission: picked.trans,
      ownersCount: h % 2 === 0 ? "1 физ. лицо" : "2 физ. лица",
      region: h % 2 === 0 ? "Москва и МО" : "Санкт-Петербург",
      latestMileage: baseKm,
      marketPrice: picked.price,
      riskLevel: isWarn ? "mid" : "low",
      riskLabel: isWarn ? "Риск: Средний — Требует проверки" : "Риск: Низкий",
      riskScore: isWarn ? "79 / 100" : "92 / 100",
      riskSummary: isWarn
        ? "Залогов, запретов ФССП и работы в такси нет. Зафиксирован один косметический расчёт по покраске заднего бампера."
        : "По данным ГИБДД, ФНП и ФССП ограничений и ДТП не выявлено. Пробег соответствует возрасту автомобиля.",
      mileageVerdict: "Ровная динамика пробега по данным ОСАГО и ЕАИСТО",
      mileageHistory: [
        { date: `06.${picked.year + 1}`, source: "Дилерское ТО-1", km: km1 },
        { date: `07.${picked.year + 2}`, source: "Полис ОСАГО", km: km2 },
        { date: `09.${picked.year + 3}`, source: "ЕАИСТО техосмотр", km: km3 },
        { date: "11.2026", source: "Сверка АвтоКонтур", km: baseKm }
      ],
      audits: [
        {
          title: "ДТП и расчёты страховых",
          status: isWarn ? "warn" : "ok",
          badge: isWarn ? "1 косметический расчёт" : "ДТП не найдены",
          desc: isWarn
            ? "Косметическая окраска заднего бампера без повреждения силовых элементов кузова."
            : "Происшествий с оформлением в ГИБДД и страховых расчётов не зафиксировано.",
          chips: isWarn ? ["Расчёт: 48 500 ₽", "Силовой каркас: цел"] : ["ГИБДД: 0 ДТП", "Расчёты: 0"]
        },
        {
          title: "Залоги (ФНП), Розыск и ФССП",
          status: "ok",
          badge: "Юридически чист",
          desc: "Залоги в реестре ФНП, розыск ГИБДД и запреты судебных приставов отсутствуют.",
          chips: ["ФНП: нет", "ФССП: чисто", "Розыск: нет"]
        },
        {
          title: "Такси, каршеринг и лизинг",
          status: "ok",
          badge: "Личное использование",
          desc: "В реестрах разрешений такси и парках каршеринга автомобиль не зарегистрирован.",
          chips: ["Такси: нет", "Каршеринг: нет"]
        },
        {
          title: "Владельцы и ОСАГО",
          status: "ok",
          badge: "Полис активен",
          desc: "Подтверждённая регистрационная история, действующий полис ОСАГО и отсутствие неоплаченных штрафов.",
          chips: ["ЭПТС: действующий", "Штрафы: 0 ₽"]
        }
      ],
      accidentsDetail: isWarn
        ? [
            {
              date: "22.05.2024",
              severity: "warn",
              title: "Притёртость заднего бампера на парковке",
              details: "Снятие/установка и локальная окраска заднего бампера без замены деталей.",
              cost: "48 500 ₽"
            }
          ]
        : [],
      eaisto: {
        status: "ok",
        statusLabel: "Действует",
        number: `105${String(h).padEnd(12, "7").slice(0, 12)}`,
        validUntil: "12.09.2027",
        issueDate: "12.09.2025",
        ptoName: "ООО «АвтоДиагностика Центр»",
        rsaNumber: `РСА № 0${String(1000 + (h % 8999))}`,
        address: h % 2 === 0 ? "г. Москва, Дмитровское ш., д. 98" : "г. Санкт-Петербург, пр. Маршала Блюхера, д. 54",
        expert: "Орлов В.С.",
        photoFix: "GPS-фото въезда и выезда подтверждены",
        category: "M1"
      }
    };
  };

  /* =========================================================
     CAR PARTS CATALOG & CITY LOGISTICS
     ========================================================= */
  const CITY_LOGISTICS = {
    Москва: { hubCount: 6, priceMult: 1.0, extraDays: 0, hubs: ["ПартКом МСК", "АвтоТрейд Склад", "Росско-Центр", "МСК-Запчасть"] },
    СПб: { hubCount: 4, priceMult: 1.03, extraDays: 1, hubs: ["ЕвроАвто Логистика", "НеваПартс Опт", "БалтАвтоСклад", "СЗ-Запчасть"] },
    Казань: { hubCount: 3, priceMult: 1.05, extraDays: 1, hubs: ["КазаньПартс Хаб", "ВолгаАвтоСнаб", "ТатЗапчасть Опт"] },
    Екатеринбург: { hubCount: 3, priceMult: 1.07, extraDays: 2, hubs: ["УралАвтоСнаб", "ЕкбПартс Центр", "СвердлАвтоЛогистик"] }
  };

  const BASE_PARTS = [
    { id: "p1", car: "bmw-g30", carName: "BMW 520d (G30)", name: "Колодки тормозные передние", article: "34 11 6 888 457", brand: "BMW OEM", type: "oem", basePrice: 14800, baseDays: 2, stock: 6, rating: 4.9, oemRef: 14800 },
    { id: "p2", car: "bmw-g30", carName: "BMW 520d (G30)", name: "Колодки тормозные передние Ceramic", article: "13.0470-7325.2", brand: "ATE", type: "analog", basePrice: 8290, baseDays: 1, stock: 14, rating: 4.9, oemRef: 14800 },
    { id: "p3", car: "bmw-g30", carName: "BMW 520d (G30)", name: "Колодки тормозные передние Prime", article: "P 06 096", brand: "Brembo", type: "analog", basePrice: 7450, baseDays: 1, stock: 19, rating: 4.8, oemRef: 14800 },
    { id: "p4", car: "bmw-g30", carName: "BMW 520d (G30)", name: "Фильтр масляный B47 2.0d", article: "11 42 8 575 211", brand: "BMW OEM", type: "oem", basePrice: 2650, baseDays: 1, stock: 22, rating: 4.9, oemRef: 2650 },
    { id: "p5", car: "bmw-g30", carName: "BMW 520d (G30)", name: "Фильтр масляный B47 2.0d", article: "HU 6014/1 z", brand: "Mann-Filter", type: "analog", basePrice: 1490, baseDays: 0, stock: 41, rating: 5.0, oemRef: 2650 },
    { id: "p6", car: "bmw-g30", carName: "BMW 520d (G30)", name: "Рычаг передний поперечный левый", article: "39621 01", brand: "Lemförder", type: "analog", basePrice: 9850, baseDays: 2, stock: 7, rating: 4.8, oemRef: 18400 },

    { id: "p7", car: "vw-tiguan", carName: "VW Tiguan 2.0 TSI", name: "Комплект передних колодок с датчиком", article: "5Q0 698 151 AH", brand: "VAG OEM", type: "oem", basePrice: 11200, baseDays: 2, stock: 9, rating: 4.9, oemRef: 11200 },
    { id: "p8", car: "vw-tiguan", carName: "VW Tiguan 2.0 TSI", name: "Колодки тормозные передние COTEC", article: "GDB 1956", brand: "TRW", type: "analog", basePrice: 5390, baseDays: 0, stock: 28, rating: 4.9, oemRef: 11200 },
    { id: "p9", car: "vw-tiguan", carName: "VW Tiguan 2.0 TSI", name: "Свеча зажигания иридиевая (1 шт.)", article: "06K 905 601 B", brand: "VAG OEM", type: "oem", basePrice: 2150, baseDays: 1, stock: 34, rating: 4.8, oemRef: 2150 },
    { id: "p10", car: "vw-tiguan", carName: "VW Tiguan 2.0 TSI", name: "Свеча зажигания Laser Platinum", article: "PLFER7A8EG", brand: "NGK", type: "analog", basePrice: 1420, baseDays: 0, stock: 52, rating: 4.9, oemRef: 2150 },
    { id: "p11", car: "vw-tiguan", carName: "VW Tiguan 2.0 TSI", name: "Амортизатор передний газомасляный", article: "3358000", brand: "KYB Excel-G", type: "analog", basePrice: 6890, baseDays: 2, stock: 11, rating: 4.7, oemRef: 13600 },
    { id: "p12", car: "vw-tiguan", carName: "VW Tiguan 2.0 TSI", name: "Фильтр салонный угольный FP", article: "FP 26 009", brand: "Mann-Filter", type: "analog", basePrice: 1680, baseDays: 1, stock: 31, rating: 5.0, oemRef: 3100 },

    { id: "p13", car: "kia-rio", carName: "Kia Rio 1.6 AT", name: "Фильтр масляный G4FG 1.6", article: "26300-35505", brand: "Hyundai/Kia Mobis", type: "oem", basePrice: 960, baseDays: 0, stock: 64, rating: 4.9, oemRef: 960 },
    { id: "p14", car: "kia-rio", carName: "Kia Rio 1.6 AT", name: "Фильтр масляный G4FG 1.6", article: "W 811/80", brand: "Mann-Filter", type: "analog", basePrice: 790, baseDays: 0, stock: 85, rating: 5.0, oemRef: 960 },
    { id: "p15", car: "kia-rio", carName: "Kia Rio 1.6 AT", name: "Колодки тормозные передние Hi-Q", article: "SP 1849", brand: "Sangsin", type: "analog", basePrice: 2390, baseDays: 0, stock: 37, rating: 4.8, oemRef: 5400 },
    { id: "p16", car: "kia-rio", carName: "Kia Rio 1.6 AT", name: "Колодки тормозные передние", article: "58101-H0A00", brand: "Hyundai/Kia Mobis", type: "oem", basePrice: 5400, baseDays: 1, stock: 12, rating: 4.9, oemRef: 5400 },
    { id: "p17", car: "kia-rio", carName: "Kia Rio 1.6 AT", name: "Диск тормозной передний (1 шт.)", article: "0 986 479 E02", brand: "Bosch", type: "analog", basePrice: 3450, baseDays: 1, stock: 18, rating: 4.8, oemRef: 6800 },
    { id: "p18", car: "kia-rio", carName: "Kia Rio 1.6 AT", name: "Стойка стабилизатора передняя", article: "CLKK-33", brand: "CTR", type: "analog", basePrice: 1120, baseDays: 0, stock: 44, rating: 4.7, oemRef: 2350 }
  ];

  /* =========================================================
     ACCREDITED PTO STATIONS (РСА)
     ========================================================= */
  const PTO_STATIONS = {
    Москва: [
      { id: "pto-msk-1", name: "ООО «ТехКонтроль Столица»", rsa: "РСА № 09412", address: "ул. Вавилова, д. 13А, стр. 2", baseFee: 1182, rating: "4.9" },
      { id: "pto-msk-2", name: "АО «АвтоЭксперт-МСК»", rsa: "РСА № 04815", address: "Варшавское ш., д. 132А", baseFee: 1182, rating: "4.8" },
      { id: "pto-msk-3", name: "ПТО «Север-Диагностика»", rsa: "РСА № 11204", address: "Дмитровское ш., д. 98, бокс 4", baseFee: 1182, rating: "4.9" }
    ],
    СПб: [
      { id: "pto-spb-1", name: "ООО «НеваТехОсмотр»", rsa: "РСА № 06144", address: "пр. Маршала Блюхера, д. 54", baseFee: 1855, rating: "4.9" },
      { id: "pto-spb-2", name: "ПТО «БалтКонтроль»", rsa: "РСА № 08321", address: "Витебский пр., д. 17, корп. 6", baseFee: 1855, rating: "4.8" }
    ],
    Казань: [
      { id: "pto-kzn-1", name: "ООО «ВолгаТест-ТО»", rsa: "РСА № 05190", address: "ул. Аделя Кутуя, д. 86Д", baseFee: 1098, rating: "4.9" },
      { id: "pto-kzn-2", name: "ПТО «КазаньЭксперт»", rsa: "РСА № 09711", address: "Сибирский тракт, д. 34", baseFee: 1098, rating: "4.7" }
    ],
    Екатеринбург: [
      { id: "pto-ekb-1", name: "ООО «УралДиагностика»", rsa: "РСА № 03940", address: "ул. Бакинских Комиссаров, д. 107", baseFee: 1140, rating: "4.8" },
      { id: "pto-ekb-2", name: "ПТО «АвтоСфера Урал»", rsa: "РСА № 10288", address: "ул. Щербакова, д. 77", baseFee: 1140, rating: "4.9" }
    ]
  };

  const CATEGORY_MULT = { M1: 1.0, N1: 1.18, L: 0.36 };

  /* =========================================================
     APPLICATION STATE
     ========================================================= */
  const state = {
    activeModule: "report",
    activeCar: CAR_PRESETS["bmw-g30"],
    parts: {
      query: "",
      car: "all",
      city: "Москва",
      type: "all",
      maxDays: 99,
      sort: "price-asc",
      cartIds: []
    },
    to: {
      currentCard: CAR_PRESETS["bmw-g30"].eaisto,
      currentQuery: CAR_PRESETS["bmw-g30"].vin,
      currentTitle: CAR_PRESETS["bmw-g30"].title,
      city: "Москва",
      category: "M1",
      selectedStationId: "pto-msk-1",
      lastBooking: null,
      apiView: "eaisto"
    }
  };

  /* =========================================================
     DOM HELPERS & TOAST
     ========================================================= */
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  const showToast = (msg) => {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  };

  const copyTextSafe = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {
      /* fallback below */
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  };

  /* =========================================================
     MODULE SWITCHING & NAVIGATION
     ========================================================= */
  const closeMobileMenu = () => {
    document.body.classList.remove("menu-open");
    const burger = $("#burger-btn");
    if (burger) {
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Открыть меню");
    }
  };

  const switchModule = (moduleName, scrollToWorkspace = false) => {
    const valid = ["report", "parts", "dkp", "to"];
    if (!valid.includes(moduleName)) return;
    state.activeModule = moduleName;

    $$(".module-panel").forEach((panel) => {
      const match = panel.id === `panel-${moduleName}`;
      panel.hidden = !match;
      panel.classList.toggle("is-active", match);
    });

    $$("[data-module-target]").forEach((btn) => {
      const match = btn.getAttribute("data-module-target") === moduleName;
      btn.classList.toggle("is-active", match);
      if (btn.getAttribute("role") === "tab") {
        btn.setAttribute("aria-selected", String(match));
      }
    });

    closeMobileMenu();
    if (scrollToWorkspace) {
      const ws = $("#workspace");
      if (ws) ws.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /* =========================================================
     MODULE 1: RENDER VIN REPORT & INTERACTIVE SVG CHART
     ========================================================= */
  const renderMileageChart = (history) => {
    const container = $("#mileage-chart-container");
    if (!container || !history || history.length === 0) return;

    const W = 780;
    const H = 220;
    const padL = 62;
    const padR = 34;
    const padT = 28;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const maxKm = Math.max(...history.map((p) => p.km), 20000);
    const niceMax = Math.ceil(maxKm / 50000) * 50000 || 50000;

    const pts = history.map((item, idx) => {
      const x = history.length === 1 ? padL + plotW / 2 : padL + (idx / (history.length - 1)) * plotW;
      const y = padT + plotH - (item.km / niceMax) * plotH;
      return { ...item, x, y };
    });

    const gridSteps = 4;
    let gridLines = "";
    for (let i = 0; i <= gridSteps; i += 1) {
      const val = Math.round((niceMax / gridSteps) * i);
      const y = padT + plotH - (i / gridSteps) * plotH;
      gridLines += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#DDE0E4" stroke-width="1" />
        <text x="${padL - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="#767D89" font-size="11" font-family="JetBrains Mono, monospace">${Math.round(val / 1000)}k</text>
      `;
    }

    let segments = "";
    for (let i = 1; i < pts.length; i += 1) {
      const a = pts[i - 1];
      const b = pts[i];
      const isDrop = b.km < a.km || b.rollback;
      segments += `
        <line
          x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}"
          x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}"
          stroke="${isDrop ? "#B91C1C" : "#111214"}"
          stroke-width="${isDrop ? "2.6" : "2.2"}"
          ${isDrop ? 'stroke-dasharray="6 4"' : ""}
          stroke-linecap="square"
        />
      `;
    }

    const areaPath =
      `M ${pts[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} ` +
      pts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") +
      ` L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

    const nodes = pts
      .map((p, idx) => {
        const isDrop = p.rollback || (idx > 0 && p.km < pts[idx - 1].km);
        const dotColor = isDrop ? "#B91C1C" : "#E04F16";
        const labelY = p.y < padT + 22 ? p.y + 18 : p.y - 11;
        return `
          <g>
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.6" fill="#FFFFFF" stroke="${dotColor}" stroke-width="2.4">
              <title>${esc(p.date)} — ${esc(p.source)}: ${formatNum(p.km)} км</title>
            </circle>
            <text x="${p.x.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" fill="${isDrop ? "#A91B1B" : "#111214"}" font-size="11" font-weight="600" font-family="JetBrains Mono, monospace">${Math.round(p.km / 1000)}k</text>
            <text x="${p.x.toFixed(1)}" y="${(H - 12).toFixed(1)}" text-anchor="middle" fill="#4D535E" font-size="11" font-family="Inter, sans-serif">${esc(p.date)}</text>
          </g>
        `;
      })
      .join("");

    container.innerHTML = `
      <svg class="mileage-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="График истории пробега автомобиля">
        <defs>
          <linearGradient id="mileageAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#111214" stop-opacity="0.09"/>
            <stop offset="100%" stop-color="#111214" stop-opacity="0.00"/>
          </linearGradient>
        </defs>
        ${gridLines}
        <path d="${areaPath}" fill="url(#mileageAreaGrad)" />
        ${segments}
        ${nodes}
      </svg>
    `;
  };

  const renderReport = (car) => {
    state.activeCar = car;
    const plate = parseRuPlate(car.plate);

    $("#toolbar-car-name").textContent = car.title;
    $("#toolbar-car-vin").textContent = car.vin;
    $("#tab-badge-plate").textContent = plate.raw;

    const heroName = $("#hero-car-name");
    const heroVin = $("#hero-car-vin");
    const heroMileage = $("#hero-car-mileage");
    const heroRisk = $("#hero-car-risk");
    const heroPhoto = $("#hero-car-photo");
    if (heroPhoto) {
      const nextSrc = car.photo || "./img/hero.jpg";
      if (heroPhoto.getAttribute("src") !== nextSrc) {
        heroPhoto.style.opacity = "0.25";
        heroPhoto.src = nextSrc;
        heroPhoto.alt = `${car.title} — профиль автомобиля`;
        requestAnimationFrame(() => { heroPhoto.style.opacity = "1"; });
      }
    }
    if (heroName) heroName.textContent = car.title;
    if (heroVin) heroVin.textContent = car.vin;
    if (heroMileage) heroMileage.textContent = `${formatNum(car.latestMileage)} км`;
    if (heroRisk) {
      heroRisk.textContent = car.riskLabel;
      heroRisk.className = `stage-risk-tag stage-risk-tag--${car.riskLevel}`;
    }

    $("#report-id").textContent = `ОТЧЁТ № ${car.reportId}`;
    $("#report-updated").textContent = `Обновлено: ${car.updatedAt}`;
    $("#report-car-title").textContent = car.title;
    $("#report-plate-main").textContent = plate.main;
    $("#report-plate-region").textContent = plate.region;
    $("#report-vin").textContent = car.vin;

    const riskCard = $("#report-risk-card");
    riskCard.className = `risk-card risk-card--${car.riskLevel}`;
    $("#report-risk-pill").textContent = car.riskLabel;
    $("#report-risk-score").textContent = car.riskScore;
    $("#report-risk-summary").textContent = car.riskSummary;

    const specs = [
      { label: "Двигатель", val: car.engine },
      { label: "КПП / Привод", val: car.transmission },
      { label: "Владельцы", val: car.ownersCount },
      { label: "Пробег", val: `${formatNum(car.latestMileage)} км` },
      { label: "ПТС / СТС", val: `${car.pts} · ${car.sts}` },
      { label: "Регион", val: car.region }
    ];

    $("#report-spec-grid").innerHTML = specs
      .map(
        (s) => `
          <div class="spec-cell">
            <span class="spec-label">${esc(s.label)}</span>
            <span class="spec-val">${esc(s.val)}</span>
          </div>
        `
      )
      .join("");

    $("#report-audit-grid").innerHTML = car.audits
      .map(
        (a) => `
          <div class="audit-card audit-card--${esc(a.status)}">
            <div class="audit-card-head">
              <h3 class="audit-card-title">${esc(a.title)}</h3>
              <span class="status-tag status-tag--${esc(a.status)}">${esc(a.badge)}</span>
            </div>
            <p class="audit-card-desc">${esc(a.desc)}</p>
            <div class="audit-kv-list">
              ${a.chips.map((c) => `<span class="audit-kv-chip">${esc(c)}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");

    $("#mileage-verdict").textContent = car.mileageVerdict;
    $("#mileage-latest").textContent = `${formatNum(car.latestMileage)} км`;
    renderMileageChart(car.mileageHistory);

    $("#mileage-table-body").innerHTML = car.mileageHistory
      .map((row, idx) => {
        let deltaHtml = '<span class="mono-code">—</span>';
        if (idx > 0) {
          const diff = row.km - car.mileageHistory[idx - 1].km;
          if (diff < 0) {
            deltaHtml = `<span class="mono-code delta-rollback">${formatNum(diff)} км (скрутка)</span>`;
          } else {
            deltaHtml = `<span class="mono-code delta-positive">+${formatNum(diff)} км</span>`;
          }
        }
        return `
          <tr>
            <td class="mono-code">${esc(row.date)}</td>
            <td>${esc(row.source)}</td>
            <td class="mono-code"><strong>${formatNum(row.km)} км</strong></td>
            <td>${deltaHtml}</td>
          </tr>
        `;
      })
      .join("");

    const accBlock = $("#report-accidents-detail");
    if (car.accidentsDetail && car.accidentsDetail.length > 0) {
      accBlock.innerHTML = `
        <h3 class="sheet-subheading">Детализация ДТП и страховых расчётов</h3>
        <div class="incident-list">
          ${car.accidentsDetail
            .map(
              (inc) => `
                <div class="incident-row incident-row--${esc(inc.severity)}">
                  <div>
                    <div class="incident-title">${esc(inc.date)} · ${esc(inc.title)}</div>
                    <div class="incident-meta">${esc(inc.details)}</div>
                  </div>
                  <div class="incident-cost">${esc(inc.cost)}</div>
                </div>
              `
            )
            .join("")}
        </div>
      `;
    } else {
      accBlock.innerHTML = `
        <h3 class="sheet-subheading">Детализация ДТП и страховых расчётов</h3>
        <div class="incident-list">
          <div class="incident-row">
            <div>
              <div class="incident-title">Происшествий и расчётов ремонта не выявлено</div>
              <div class="incident-meta">Проверено по базе ГИБДД РФ, страховым расчётам и аукционам битых авто.</div>
            </div>
            <span class="status-tag status-tag--ok">Чисто</span>
          </div>
        </div>
      `;
    }

    /* Update preset swatches highlight */
    $$(".preset-swatch").forEach((chip) => {
      chip.classList.toggle("is-selected", chip.getAttribute("data-car-preset") === car.id);
    });
  };

  /* =========================================================
     MODULE 2: CHEAP CAR PARTS FINDER
     ========================================================= */
  const computePartsOffers = () => {
    const cityInfo = CITY_LOGISTICS[state.parts.city] || CITY_LOGISTICS["Москва"];
    const q = state.parts.query.trim().toLowerCase();

    const offers = BASE_PARTS.map((item, idx) => {
      const price = Math.round((item.basePrice * cityInfo.priceMult) / 10) * 10;
      const days = item.baseDays + cityInfo.extraDays;
      const supplier = cityInfo.hubs[idx % cityInfo.hubs.length];
      const oemPrice = Math.round((item.oemRef * cityInfo.priceMult) / 10) * 10;
      const savingsPct = item.type === "analog" && oemPrice > price ? Math.round(((oemPrice - price) / oemPrice) * 100) : 0;
      return { ...item, price, days, supplier, savingsPct };
    }).filter((item) => {
      if (state.parts.car !== "all" && item.car !== state.parts.car) return false;
      if (state.parts.type !== "all" && item.type !== state.parts.type) return false;
      if (item.days > state.parts.maxDays) return false;
      if (q) {
        const hay = `${item.name} ${item.article} ${item.brand} ${item.carName} ${item.supplier}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.parts.sort === "price-asc") {
      offers.sort((a, b) => a.price - b.price || a.days - b.days);
    } else if (state.parts.sort === "delivery-asc") {
      offers.sort((a, b) => a.days - b.days || a.price - b.price);
    } else if (state.parts.sort === "rating-desc") {
      offers.sort((a, b) => b.rating - a.rating || a.price - b.price);
    }

    return offers;
  };

  const renderPartsCompare = (offers) => {
    const gridEl = $("#parts-compare-grid");
    const sectionEl = $("#parts-compare-section");
    const cityTag = $("#compare-city-tag");
    if (!gridEl || !sectionEl) return;

    if (cityTag) cityTag.textContent = state.parts.city;

    if (!offers.length) {
      sectionEl.hidden = true;
      return;
    }

    sectionEl.hidden = false;

    const byPrice = [...offers].sort((a, b) => a.price - b.price || a.days - b.days);
    const bySpeed = [...offers].sort((a, b) => a.days - b.days || a.price - b.price);
    const oems = offers.filter((o) => o.type === "oem").sort((a, b) => a.price - b.price);

    const picks = [];
    const used = new Set();

    const addPick = (item, role, accent) => {
      if (!item || used.has(item.id)) return;
      used.add(item.id);
      picks.push({ item, role, accent });
    };

    addPick(byPrice[0], "Минимальная цена", true);
    addPick(bySpeed.find((o) => !used.has(o.id)) || byPrice[1], "Быстрая доставка", false);
    addPick(oems.find((o) => !used.has(o.id)) || byPrice.find((o) => !used.has(o.id)), oems.length ? "Оригинал OEM" : "Оптимальный выбор", false);

    gridEl.innerHTML = picks
      .map(({ item, role, accent }) => {
        const inCart = state.parts.cartIds.includes(item.id);
        const daysLabel = item.days === 0 ? "Сегодня, 4 ч" : item.days === 1 ? "Завтра (1 день)" : `${item.days} дн.`;
        return `
          <article class="compare-col ${accent ? "compare-col--accent" : ""}">
            <div class="compare-col-banner">
              <div class="compare-col-role">
                ${accent ? '<span class="accent-square" aria-hidden="true"></span>' : ""}
                <span>${esc(role)}</span>
              </div>
              <h4 class="compare-col-brand">${esc(item.brand)}</h4>
              <p class="compare-col-name">${esc(item.name)}</p>
              <div class="compare-col-price mono-code">${formatRub(item.price)}</div>
            </div>
            <div class="compare-col-specs">
              <div class="compare-spec-row">
                <span class="compare-spec-k">Поставщик · Склад</span>
                <span class="compare-spec-v">${esc(item.supplier)} (${item.rating.toFixed(1)})</span>
              </div>
              <div class="compare-spec-row">
                <span class="compare-spec-k">Артикул OEM / Исполнение</span>
                <span class="compare-spec-v mono-code">${esc(item.article)} · ${item.type === "oem" ? "OEM" : "Аналог"}</span>
              </div>
              <div class="compare-spec-row">
                <span class="compare-spec-k">Срок доставки</span>
                <span class="compare-spec-v">${esc(daysLabel)} · ${item.stock} шт.</span>
              </div>
              <div class="compare-spec-row">
                <span class="compare-spec-k">Экономия к OEM</span>
                <span class="compare-spec-v">${item.savingsPct > 0 ? `−${item.savingsPct}% к оригиналу` : "Заводской оригинал"}</span>
              </div>
            </div>
            <div class="compare-col-foot">
              <button type="button" class="btn ${inCart ? "btn-selected" : "btn-outline"} btn-sm btn-full" data-toggle-cart="${esc(item.id)}">
                ${inCart ? "В смете" : "Добавить в смету"}
              </button>
            </div>
          </article>
        `;
      })
      .join("");
  };

  const renderParts = () => {
    const offers = computePartsOffers();
    const cityInfo = CITY_LOGISTICS[state.parts.city] || CITY_LOGISTICS["Москва"];
    const listEl = $("#parts-results-list");

    $("#parts-count-val").textContent = String(offers.length);
    const minPrice = offers.length ? Math.min(...offers.map((o) => o.price)) : 0;
    const maxSavings = offers.length ? Math.max(...offers.map((o) => o.savingsPct)) : 0;
    $("#parts-min-price-val").textContent = offers.length ? formatRub(minPrice) : "—";
    $("#tab-badge-parts").textContent = offers.length ? `от ${formatRub(minPrice)}` : "0 шт";
    $("#parts-savings-val").textContent = maxSavings > 0 ? `до ${maxSavings}%` : "OEM";
    $("#parts-hub-val").textContent = `${state.parts.city} · ${cityInfo.hubCount} складов`;

    renderPartsCompare(offers);

    if (offers.length === 0) {
      listEl.innerHTML = `
        <div class="parts-empty">
          По заданным фильтрам в городе ${esc(state.parts.city)} предложений нет. Попробуйте увеличить срок доставки или сбросить фильтр типа детали.
        </div>
      `;
    } else {
      const cheapestPrice = Math.min(...offers.map((o) => o.price));
      listEl.innerHTML = offers
        .map((item) => {
          const isCheapest = item.price === cheapestPrice;
          const inCart = state.parts.cartIds.includes(item.id);
          const daysLabel = item.days === 0 ? "Сегодня, 4 ч" : item.days === 1 ? "Завтра (1 день)" : `${item.days} дн.`;
          return `
            <article class="part-card ${isCheapest ? "part-card--best" : ""}">
              <div class="part-main">
                <div class="part-tags">
                  <span class="part-type-badge part-type-badge--${item.type}">${item.type === "oem" ? "Оригинал OEM" : "Аналог"}</span>
                  <span class="mono-tag">${esc(item.article)}</span>
                  ${isCheapest ? '<span class="best-price-badge">Минимальная цена</span>' : ""}
                </div>
                <h3 class="part-title">${esc(item.brand)} — ${esc(item.name)}</h3>
                <p class="part-meta">Применимость: ${esc(item.carName)}</p>
              </div>

              <div class="part-supplier">
                <strong>${esc(item.supplier)}</strong>
                <span>${esc(state.parts.city)} · Рейтинг ${item.rating.toFixed(1)} · ${item.stock} шт.</span>
              </div>

              <div class="part-delivery">
                <strong>${esc(daysLabel)}</strong>
                <span>Самовывоз или курьер</span>
              </div>

              <div class="part-price-col">
                <div>
                  <div class="part-price-val mono-code">${formatRub(item.price)}</div>
                  ${item.savingsPct > 0 ? `<div class="part-save-note">Дешевле OEM на ${item.savingsPct}%</div>` : ""}
                </div>
                <button type="button" class="btn ${inCart ? "btn-selected" : "btn-outline"} btn-sm" data-toggle-cart="${esc(item.id)}">
                  ${inCart ? "В смете" : "В подборку"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    renderPartsCartBar();
  };

  const renderPartsCartBar = () => {
    const bar = $("#parts-cart-bar");
    if (!bar) return;
    const cityInfo = CITY_LOGISTICS[state.parts.city] || CITY_LOGISTICS["Москва"];
    const selected = BASE_PARTS.filter((p) => state.parts.cartIds.includes(p.id)).map((p) => ({
      ...p,
      price: Math.round((p.basePrice * cityInfo.priceMult) / 10) * 10
    }));

    if (selected.length === 0) {
      bar.hidden = true;
      return;
    }

    const total = selected.reduce((sum, p) => sum + p.price, 0);
    bar.hidden = false;
    $("#cart-items-count").textContent = `В подборке: ${selected.length} поз. (${state.parts.city})`;
    $("#cart-items-meta").textContent = `Итого: ${formatRub(total)}`;
  };

  /* =========================================================
     MODULE 3: RUSSIAN ДКП LIVE BUILDER
     ========================================================= */
  const getDkpData = () => ({
    city: $("#dkp-city").value.trim() || "г. Москва",
    date: $("#dkp-date").value || "2026-12-06",
    price: Math.max(0, parseInt($("#dkp-price").value, 10) || 0),
    sellerName: $("#dkp-seller-name").value.trim() || "____________________________",
    sellerDob: $("#dkp-seller-dob").value.trim() || "__.__.____",
    sellerPassport: $("#dkp-seller-passport").value.trim() || "____ ______",
    sellerIssued: $("#dkp-seller-issued").value.trim() || "____________________________",
    sellerAddress: $("#dkp-seller-address").value.trim() || "____________________________",
    buyerName: $("#dkp-buyer-name").value.trim() || "____________________________",
    buyerDob: $("#dkp-buyer-dob").value.trim() || "__.__.____",
    buyerPassport: $("#dkp-buyer-passport").value.trim() || "____ ______",
    buyerIssued: $("#dkp-buyer-issued").value.trim() || "____________________________",
    buyerAddress: $("#dkp-buyer-address").value.trim() || "____________________________",
    carModel: $("#dkp-car-model").value.trim() || "________________",
    carYear: $("#dkp-car-year").value.trim() || "____",
    carVin: $("#dkp-car-vin").value.trim() || "_________________",
    carPlate: $("#dkp-car-plate").value.trim() || "________",
    carColor: $("#dkp-car-color").value.trim() || "____________",
    carPts: $("#dkp-car-pts").value.trim() || "____________",
    carSts: $("#dkp-car-sts").value.trim() || "____________",
    carMileage: $("#dkp-car-mileage").value.trim() || "______",
    carKeys: $("#dkp-car-keys").value.trim() || "2"
  });

  const renderDkpPreview = () => {
    const d = getDkpData();
    const dateText = formatDateRu(d.date);
    const words = numberToRussianRubles(d.price);
    $("#dkp-price-words-hint").textContent = words;

    $("#printable-dkp-sheet").innerHTML = `
      <div class="sheet-top-bar">
        <div class="sheet-brand">
          <span class="accent-square" aria-hidden="true"></span>
          <span>БЛАНК ДЛЯ РЕГИСТРАЦИИ В ГИБДД РФ</span>
        </div>
        <span class="mono-code">ст. 454 ГК РФ</span>
      </div>

      <h2 class="dkp-doc-title">Договор купли-продажи транспортного средства</h2>

      <div class="dkp-doc-meta">
        <span>${esc(d.city)}</span>
        <span>${esc(dateText)}</span>
      </div>

      <p class="dkp-doc-p">
        <strong>${esc(d.sellerName)}</strong>, дата рождения ${esc(d.sellerDob)}, паспорт гражданина РФ серия и номер <span class="mono-code">${esc(d.sellerPassport)}</span>, выдан ${esc(d.sellerIssued)}, зарегистрированный(ая) по адресу: ${esc(d.sellerAddress)}, именуемый(ая) в дальнейшем <strong>«Продавец»</strong>, с одной стороны, и
      </p>

      <p class="dkp-doc-p">
        <strong>${esc(d.buyerName)}</strong>, дата рождения ${esc(d.buyerDob)}, паспорт гражданина РФ серия и номер <span class="mono-code">${esc(d.buyerPassport)}</span>, выдан ${esc(d.buyerIssued)}, зарегистрированный(ая) по адресу: ${esc(d.buyerAddress)}, именуемый(ая) в дальнейшем <strong>«Покупатель»</strong>, с другой стороны, заключили настоящий договор о нижеследующем:
      </p>

      <h3 class="dkp-doc-h">1. Предмет договора</h3>
      <p class="dkp-doc-p">
        Продавец обязуется передать в собственность Покупателя, а Покупатель обязуется принять и оплатить следующее транспортное средство (далее — «ТС»):
      </p>

      <table class="dkp-car-table">
        <tbody>
          <tr><td>Марка и модель ТС</td><td>${esc(d.carModel)}</td></tr>
          <tr><td>Идентификационный номер (VIN)</td><td class="mono-code">${esc(d.carVin)}</td></tr>
          <tr><td>Государственный регистрационный знак</td><td class="mono-code">${esc(d.carPlate)}</td></tr>
          <tr><td>Год выпуска / Цвет кузова</td><td>${esc(d.carYear)} г. / ${esc(d.carColor)}</td></tr>
          <tr><td>Паспорт ТС (ПТС / ЭПТС)</td><td class="mono-code">${esc(d.carPts)}</td></tr>
          <tr><td>Свидетельство о регистрации (СТС)</td><td class="mono-code">${esc(d.carSts)}</td></tr>
          <tr><td>Показания одометра при передаче</td><td class="mono-code">${esc(d.carMileage)} км</td></tr>
        </tbody>
      </table>

      <h3 class="dkp-doc-h">2. Стоимость ТС и порядок расчётов</h3>
      <p class="dkp-doc-p">
        Стоимость отчуждаемого ТС составляет <strong>${formatRub(d.price)}</strong> (${esc(words)}). Оплата производится Покупателем в полном объёме в момент подписания настоящего договора.
      </p>

      <h3 class="dkp-doc-h">3. Гарантии юридической чистоты</h3>
      <p class="dkp-doc-p">
        Продавец гарантирует, что на момент подписания договора указанное ТС принадлежит ему на праве собственности, не заложено, в споре и под арестом (запретом ФССП) не состоит, правами третьих лиц не обременено.
      </p>

      <h3 class="dkp-doc-h">4. Передача ТС и документов (Акт приёма-передачи)</h3>
      <p class="dkp-doc-p">
        Настоящий договор одновременно имеет силу Акта приёма-передачи. Продавец передал, а Покупатель принял указанное ТС, ПТС/выписку ЭПТС, СТС и комплектов ключей: <strong>${esc(d.carKeys)} шт.</strong> Претензий по комплектности и расчётам стороны не имеют. Договор составлен в трёх экземплярах (для Продавца, Покупателя и ГИБДД).
      </p>

      <div class="dkp-signatures">
        <div class="sig-block">
          <strong>Продавец</strong>
          <div>${esc(d.sellerName)}</div>
          <div class="sig-line">Подпись / Деньги получил в полном объёме</div>
        </div>
        <div class="sig-block">
          <strong>Покупатель</strong>
          <div>${esc(d.buyerName)}</div>
          <div class="sig-line">Подпись / ТС и документы принял</div>
        </div>
      </div>
    `;
  };

  const buildDkpPlainText = () => {
    const d = getDkpData();
    const words = numberToRussianRubles(d.price);
    return [
      "ДОГОВОР КУПЛИ-ПРОДАЖИ ТРАНСПОРТНОГО СРЕДСТВА",
      `${d.city}                                        ${formatDateRu(d.date)}`,
      "",
      `Продавец: ${d.sellerName}, д.р. ${d.sellerDob}, паспорт ${d.sellerPassport}, выдан ${d.sellerIssued}, адрес: ${d.sellerAddress}.`,
      `Покупатель: ${d.buyerName}, д.р. ${d.buyerDob}, паспорт ${d.buyerPassport}, выдан ${d.buyerIssued}, адрес: ${d.buyerAddress}.`,
      "",
      "1. ПРЕДМЕТ ДОГОВОРА",
      `Марка и модель: ${d.carModel}`,
      `VIN: ${d.carVin}`,
      `Госномер: ${d.carPlate}`,
      `Год выпуска: ${d.carYear} | Цвет: ${d.carColor}`,
      `ПТС / ЭПТС: ${d.carPts} | СТС: ${d.carSts}`,
      `Пробег при передаче: ${d.carMileage} км`,
      "",
      "2. СТОИМОСТЬ",
      `Стоимость ТС: ${formatNum(d.price)} руб. (${words}). Оплата произведена полностью при подписании.`,
      "",
      "3. ГАРАНТИИ И ПЕРЕДАЧА",
      `Продавец гарантирует отсутствие залогов, арестов и ограничений ФССП. Передано ТС, документы и ${d.carKeys} компл. ключей. Претензий стороны не имеют.`,
      "",
      `Продавец: ________________ / ${d.sellerName}`,
      `Покупатель: ______________ / ${d.buyerName}`
    ].join("\n");
  };

  const syncActiveCarToDkp = () => {
    const c = state.activeCar;
    $("#dkp-car-model").value = c.modelShort;
    $("#dkp-car-year").value = c.year;
    $("#dkp-car-vin").value = c.vin;
    $("#dkp-car-plate").value = c.plate;
    $("#dkp-car-color").value = c.color;
    $("#dkp-car-pts").value = c.pts;
    $("#dkp-car-sts").value = c.sts;
    $("#dkp-car-mileage").value = formatNum(c.latestMileage);
    $("#dkp-price").value = String(c.marketPrice || 2500000);
    renderDkpPreview();
  };

  /* =========================================================
     MODULE 4: DIAGNOSTIC CARD (ТО) & OPERATOR API INSPECTOR
     ========================================================= */
  const renderToResult = () => {
    const card = state.to.currentCard;
    const tagClass = card.status === "ok" ? "status-tag--ok" : card.status === "warn" ? "status-tag--warn" : "status-tag--danger";

    $("#to-result-sheet").innerHTML = `
      <div class="to-card-top">
        <div>
          <div style="font-size:12px;color:#475569;">Номер ЕАИСТО (15 знаков)</div>
          <strong class="mono-code" style="font-size:17px;color:#0F172A;">${esc(card.number)}</strong>
        </div>
        <span class="status-tag ${tagClass}">${esc(card.statusLabel)}</span>
      </div>
      <div class="to-grid">
        <div class="spec-cell">
          <span class="spec-label">Автомобиль</span>
          <span class="spec-val">${esc(state.to.currentTitle)}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Срок действия до</span>
          <span class="spec-val mono-code">${esc(card.validUntil)}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Оператор ТО (РСА)</span>
          <span class="spec-val">${esc(card.ptoName)} (${esc(card.rsaNumber)})</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Адрес пункта ТО</span>
          <span class="spec-val">${esc(card.address)}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Технический эксперт</span>
          <span class="spec-val">${esc(card.expert)} · Кат. ${esc(card.category)}</span>
        </div>
        <div class="spec-cell">
          <span class="spec-label">Фотофиксация ЕАИСТО</span>
          <span class="spec-val">${esc(card.photoFix)}</span>
        </div>
      </div>
    `;
  };

  const renderPtoStations = () => {
    const stations = PTO_STATIONS[state.to.city] || PTO_STATIONS["Москва"];
    if (!stations.some((s) => s.id === state.to.selectedStationId)) {
      state.to.selectedStationId = stations[0].id;
    }
    const mult = CATEGORY_MULT[state.to.category] || 1;

    $("#pto-station-list").innerHTML = stations
      .map((st) => {
        const fee = Math.round(st.baseFee * mult);
        const isSelected = st.id === state.to.selectedStationId;
        return `
          <button type="button" class="pto-card ${isSelected ? "is-selected" : ""}" data-pto-id="${esc(st.id)}">
            <div>
              <div class="pto-name">${esc(st.name)}</div>
              <div class="pto-meta">${esc(st.rsa)} · ${esc(st.address)} · Рейтинг ${esc(st.rating)}</div>
            </div>
            <div class="pto-price">${formatRub(fee)}</div>
          </button>
        `;
      })
      .join("");
  };

  const renderApiInspector = () => {
    const view = state.to.apiView;
    const card = state.to.currentCard;
    const stations = PTO_STATIONS[state.to.city] || PTO_STATIONS["Москва"];
    const station = stations.find((s) => s.id === state.to.selectedStationId) || stations[0];
    const fee = Math.round(station.baseFee * (CATEGORY_MULT[state.to.category] || 1));

    let endpoint = "POST /api/v1/eaisto/verify";
    let latency = "138 ms";
    let payload = {};

    if (view === "eaisto") {
      endpoint = "POST /api/v1/eaisto/verify";
      latency = "138 ms";
      payload = {
        status: "ok",
        source: "EAISTO-MVD-GATEWAY",
        query: state.to.currentQuery,
        diagnostic_card: {
          number: card.number,
          state: card.status === "ok" ? "ACTIVE" : card.status === "warn" ? "EXPIRING_SOON" : "EXPIRED",
          valid_until: card.validUntil,
          rsa_accreditation: card.rsaNumber,
          operator: card.ptoName,
          gps_photofix_verified: true
        }
      };
    } else if (view === "booking") {
      endpoint = "POST /api/v1/pto/slots/reserve";
      latency = "164 ms";
      payload = state.to.lastBooking || {
        mode: "preview_request",
        city: state.to.city,
        category: state.to.category,
        pto_station: station.name,
        rsa_number: station.rsa,
        official_tariff_rub: fee,
        slot: $("#pto-slot-select") ? $("#pto-slot-select").value : "Завтра, 10:30",
        signature: "hmac-sha256:8f4e2a...d91c"
      };
    } else {
      endpoint = "POST /telegram/webapp/event";
      latency = "42 ms";
      payload = {
        bot: "@AutoKonturBot",
        mini_app_version: "1.4",
        user_action: state.to.lastBooking ? "pto_booking_confirmed" : "eaisto_card_checked",
        vin: state.activeCar.vin,
        plate: state.activeCar.plate,
        notify_chat: true,
        attachments: ["report_a4.pdf", "dkp_gibdd.pdf"]
      };
    }

    $("#api-endpoint-label").textContent = endpoint;
    $("#api-latency-label").textContent = latency;
    $("#api-json-output").textContent = JSON.stringify(payload, null, 2);

    $$(".api-tab").forEach((t) => {
      t.classList.toggle("is-active", t.getAttribute("data-api-view") === view);
    });
  };

  /* =========================================================
     PDF PREVIEW MODAL & PRINT ROUTER
     ========================================================= */
  const openPdfModal = () => {
    const modal = $("#pdf-modal");
    const body = $("#pdf-modal-body");
    const sheet = $("#printable-report-sheet");
    if (!modal || !body || !sheet) return;
    body.innerHTML = "";
    const clone = sheet.cloneNode(true);
    clone.removeAttribute("id");
    body.appendChild(clone);
    modal.hidden = false;
    document.body.classList.add("modal-open");
  };

  const closePdfModal = () => {
    const modal = $("#pdf-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  const triggerPrint = (target) => {
    document.body.classList.remove("print-report", "print-dkp");
    document.body.classList.add(target === "dkp" ? "print-dkp" : "print-report");
    window.print();
  };

  /* =========================================================
     EVENT WIRING
     ========================================================= */
  const bindEvents = () => {
    /* Module nav & tabs */
    $$("[data-module-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-module-target");
        const isHeaderNav = btn.classList.contains("nav-link");
        switchModule(target, isHeaderNav);
      });
    });

    /* Header CTA -> focus VIN input */
    $("#header-check-cta")?.addEventListener("click", () => {
      switchModule("report", false);
      const input = $("#vin-input");
      if (input) {
        input.scrollIntoView({ behavior: "smooth", block: "center" });
        input.focus();
      }
    });

    /* Telegram Mini App live preview toggle */
    $("#tg-mode-toggle")?.addEventListener("click", (e) => {
      const active = document.body.classList.toggle("tg-miniapp-mode");
      e.currentTarget.classList.toggle("is-on", active);
      $("#tg-mode-label").textContent = active ? "Web Portal" : "Mini App";
      showToast(active ? "Включён предпросмотр формата Telegram Mini App" : "Включён полноэкранный режим Web Portal");
    });

    /* Mobile burger drawer */
    const burger = $("#burger-btn");
    const backdrop = $("#menu-backdrop");
    burger?.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
    });
    backdrop?.addEventListener("click", closeMobileMenu);

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 901) closeMobileMenu();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileMenu();
        closePdfModal();
      }
    });

    /* VIN / Plate search form */
    $("#vin-search-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = $("#vin-input").value.trim();
      if (!raw) {
        showToast("Введите VIN (17 знаков) или госномер РФ, например А777МР97");
        $("#vin-input").focus();
        return;
      }
      const norm = raw.toUpperCase().replace(/\s+/g, "");
      const presetMatch = Object.values(CAR_PRESETS).find(
        (c) => c.vin === norm || c.plate.toUpperCase() === norm
      );
      const report = presetMatch || generateCustomReport(raw);
      renderReport(report);
      state.to.currentCard = report.eaisto;
      state.to.currentQuery = report.vin;
      state.to.currentTitle = report.title;
      $("#to-query-input").value = report.vin;
      renderToResult();
      renderApiInspector();
      switchModule("report", true);
      showToast(`Отчёт сформирован: ${report.modelShort}`);
    });

    /* 3 Russian Car Preset buttons */
    $$("[data-car-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-car-preset");
        const car = CAR_PRESETS[key];
        if (!car) return;
        $("#vin-input").value = car.plate;
        renderReport(car);
        state.to.currentCard = car.eaisto;
        state.to.currentQuery = car.vin;
        state.to.currentTitle = car.title;
        $("#to-query-input").value = car.vin;
        renderToResult();
        renderApiInspector();
        switchModule("report", false);
      });
    });

    /* Report quick handoffs */
    $("#btn-to-parts")?.addEventListener("click", () => {
      const knownCar = ["bmw-g30", "vw-tiguan", "kia-rio"].includes(state.activeCar.id) ? state.activeCar.id : "all";
      state.parts.car = knownCar;
      $("#parts-car-select").value = knownCar;
      renderParts();
      switchModule("parts", true);
      showToast(`Показаны минимальные цены запчастей (${state.parts.city})`);
    });

    $("#btn-fill-dkp")?.addEventListener("click", () => {
      syncActiveCarToDkp();
      switchModule("dkp", true);
      showToast("Данные автомобиля перенесены в ДКП");
    });

    $("#btn-open-pdf-preview")?.addEventListener("click", openPdfModal);
    $("#modal-close-btn")?.addEventListener("click", closePdfModal);
    $("#pdf-modal")?.addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closePdfModal();
    });
    $("#modal-print-btn")?.addEventListener("click", () => {
      closePdfModal();
      triggerPrint("report");
    });

    /* Module 2: Parts filters */
    $("#parts-search-input")?.addEventListener("input", (e) => {
      state.parts.query = e.target.value;
      renderParts();
    });

    $("#parts-car-select")?.addEventListener("change", (e) => {
      state.parts.car = e.target.value;
      renderParts();
    });

    $("#parts-sort-select")?.addEventListener("change", (e) => {
      state.parts.sort = e.target.value;
      renderParts();
    });

    $("#parts-city-group")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-city]");
      if (!btn) return;
      state.parts.city = btn.getAttribute("data-city");
      $$("#parts-city-group .facet-option").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderParts();
    });

    $("#parts-reset-btn")?.addEventListener("click", () => {
      state.parts.query = "";
      state.parts.car = "all";
      state.parts.city = "Москва";
      state.parts.type = "all";
      state.parts.maxDays = 99;
      state.parts.sort = "price-asc";
      if ($("#parts-search-input")) $("#parts-search-input").value = "";
      if ($("#parts-car-select")) $("#parts-car-select").value = "all";
      if ($("#parts-sort-select")) $("#parts-sort-select").value = "price-asc";
      $$("#parts-city-group .facet-option").forEach((b) =>
        b.classList.toggle("is-active", b.getAttribute("data-city") === "Москва")
      );
      $$("#parts-type-group .seg-btn").forEach((b) =>
        b.classList.toggle("is-active", b.getAttribute("data-part-type") === "all")
      );
      $$("#parts-delivery-group .seg-btn").forEach((b) =>
        b.classList.toggle("is-active", b.getAttribute("data-max-days") === "99")
      );
      renderParts();
      showToast("Фильтры каталога сброшены");
    });

    $("#parts-type-group")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-part-type]");
      if (!btn) return;
      state.parts.type = btn.getAttribute("data-part-type");
      $$("#parts-type-group .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderParts();
    });

    $("#parts-delivery-group")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-max-days]");
      if (!btn) return;
      state.parts.maxDays = parseInt(btn.getAttribute("data-max-days"), 10) || 99;
      $$("#parts-delivery-group .seg-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderParts();
    });

    const toggleCartHandler = (e) => {
      const btn = e.target.closest("[data-toggle-cart]");
      if (!btn) return;
      const id = btn.getAttribute("data-toggle-cart");
      const idx = state.parts.cartIds.indexOf(id);
      if (idx >= 0) {
        state.parts.cartIds.splice(idx, 1);
      } else {
        state.parts.cartIds.push(id);
      }
      renderParts();
    };

    $("#parts-results-list")?.addEventListener("click", toggleCartHandler);
    $("#parts-compare-grid")?.addEventListener("click", toggleCartHandler);

    $("#btn-clear-cart")?.addEventListener("click", () => {
      state.parts.cartIds = [];
      renderParts();
      showToast("Подборка запчастей очищена");
    });

    $("#btn-copy-cart")?.addEventListener("click", async () => {
      const cityInfo = CITY_LOGISTICS[state.parts.city] || CITY_LOGISTICS["Москва"];
      const items = BASE_PARTS.filter((p) => state.parts.cartIds.includes(p.id)).map((p) => {
        const price = Math.round((p.basePrice * cityInfo.priceMult) / 10) * 10;
        return `- ${p.brand} ${p.name} (${p.article}) — ${formatNum(price)} руб.`;
      });
      const total = BASE_PARTS.filter((p) => state.parts.cartIds.includes(p.id)).reduce(
        (sum, p) => sum + Math.round((p.basePrice * cityInfo.priceMult) / 10) * 10,
        0
      );
      const summary = `Смета запчастей АвтоКонтур (${state.parts.city}):\n${items.join("\n")}\nИтого: ${formatNum(total)} руб.`;
      const ok = await copyTextSafe(summary);
      showToast(ok ? "Смета скопирована в буфер обмена" : "Не удалось скопировать текст");
    });

    /* Module 3: ДКП live editor */
    $("#dkp-form")?.addEventListener("input", renderDkpPreview);
    $("#dkp-sync-car-btn")?.addEventListener("click", () => {
      syncActiveCarToDkp();
      showToast("Характеристики авто подставлены из отчёта");
    });
    $("#dkp-copy-btn")?.addEventListener("click", async () => {
      const ok = await copyTextSafe(buildDkpPlainText());
      showToast(ok ? "Текст ДКП скопирован в буфер обмена" : "Не удалось скопировать ДКП");
    });
    $("#dkp-print-btn")?.addEventListener("click", () => triggerPrint("dkp"));

    /* Module 4: ЕАИСТО & PTO Booking */
    $("#to-check-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = $("#to-query-input").value.trim();
      if (!q) {
        showToast("Введите VIN, госномер или 15-значный номер ЕАИСТО");
        return;
      }
      const norm = q.toUpperCase().replace(/\s+/g, "");
      const match = Object.values(CAR_PRESETS).find(
        (c) => c.vin === norm || c.plate === norm || c.eaisto.number === norm
      );
      const car = match || generateCustomReport(q);
      state.to.currentCard = car.eaisto;
      state.to.currentQuery = q;
      state.to.currentTitle = car.title;
      state.to.apiView = "eaisto";
      renderToResult();
      renderApiInspector();
      showToast(`ЕАИСТО проверен: ${car.eaisto.statusLabel}`);
    });

    $$("[data-to-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const car = CAR_PRESETS[btn.getAttribute("data-to-preset")];
        if (!car) return;
        $("#to-query-input").value = car.vin;
        state.to.currentCard = car.eaisto;
        state.to.currentQuery = car.vin;
        state.to.currentTitle = car.title;
        state.to.apiView = "eaisto";
        renderToResult();
        renderApiInspector();
      });
    });

    $("#to-city-select")?.addEventListener("change", (e) => {
      state.to.city = e.target.value;
      renderPtoStations();
      renderApiInspector();
    });

    $("#to-category-select")?.addEventListener("change", (e) => {
      state.to.category = e.target.value;
      renderPtoStations();
      renderApiInspector();
    });

    $("#pto-station-list")?.addEventListener("click", (e) => {
      const card = e.target.closest("[data-pto-id]");
      if (!card) return;
      state.to.selectedStationId = card.getAttribute("data-pto-id");
      renderPtoStations();
      renderApiInspector();
    });

    $("#pto-booking-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const stations = PTO_STATIONS[state.to.city] || PTO_STATIONS["Москва"];
      const st = stations.find((s) => s.id === state.to.selectedStationId) || stations[0];
      const slot = $("#pto-slot-select").value;
      const contact = $("#pto-contact-input").value.trim() || "@client";
      const fee = Math.round(st.baseFee * (CATEGORY_MULT[state.to.category] || 1));
      const orderCode = `TO-2026-${String(1000 + (hashString(st.id + slot + contact) % 8999))}`;

      state.to.lastBooking = {
        status: "reserved",
        booking_id: orderCode,
        city: state.to.city,
        pto_station: st.name,
        rsa_accreditation: st.rsa,
        category: state.to.category,
        slot,
        tariff_rub: fee,
        contact,
        eaisto_auto_sync: true
      };
      state.to.apiView = "booking";

      const box = $("#booking-confirmation");
      box.hidden = false;
      box.innerHTML = `
        <strong>Заявка ${esc(orderCode)} подтверждена оператором</strong>
        Пункт: ${esc(st.name)} (${esc(st.rsa)}), ${esc(st.address)}.<br>
        Время: <b>${esc(slot)}</b> · Госпошлина/тариф: <b class="mono-code">${formatRub(fee)}</b>.<br>
        Уведомление и маршрут отправлены в Telegram на ${esc(contact)}.
      `;

      renderApiInspector();
      showToast(`Слот на ТО зарезервирован (${orderCode})`);
    });

    $$(".api-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.to.apiView = tab.getAttribute("data-api-view");
        renderApiInspector();
      });
    });
  };

  /* =========================================================
     ENTRANCE ANIMATION RELEASE & TELEGRAM WEBAPP SAFE HOOK
     ========================================================= */
  const initAppearAnimations = () => {
    const items = $$(".appear");
    items.forEach((el) => {
      el.addEventListener(
        "animationend",
        () => {
          el.classList.add("is-in");
        },
        { once: true }
      );
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        items.forEach((el) => {
          const anims = typeof el.getAnimations === "function" ? el.getAnimations() : [];
          const active = anims.some((a) => a.playState === "running" || a.playState === "finished");
          if (!active) el.classList.add("is-in");
        });
      });
    });
  };

  const initTelegramBridge = () => {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (!tg) return;
    try {
      tg.ready();
      tg.expand();
      if (typeof tg.setHeaderColor === "function") tg.setHeaderColor("#F2F3F5");
      if (typeof tg.setBackgroundColor === "function") tg.setBackgroundColor("#F2F3F5");
    } catch (_) {
      /* standalone browser fallback */
    }
  };

  /* =========================================================
     BOOT
     ========================================================= */
  const boot = () => {
    initTelegramBridge();
    initAppearAnimations();
    renderReport(CAR_PRESETS["bmw-g30"]);
    renderParts();
    renderDkpPreview();
    renderToResult();
    renderPtoStations();
    renderApiInspector();
    bindEvents();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
