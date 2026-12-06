(() => {
  'use strict';

  const TRANSLATIONS = {
    ru: {
      pageTitle: 'NEREID Energy — Инвестиционная презентация волновой энергетики',
      skip: 'Перейти к содержанию',
      brandSub: 'Wave Energy Systems',
      navPrototype: 'Прототип',
      navTech: 'Технология',
      navPerformance: 'Экономика',
      navPatents: 'Патенты',
      navInvestors: 'Инвесторам',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Запросить Data Room',
      ctaExploreCurve: 'Кривая мощности',
      heroBadge: 'РАУНД SERIES A · TRL 6 · ИСПЫТАНИЯ В СЕВЕРНОМ МОРЕ',
      heroTitle1: 'Энергия океана,',
      heroTitleAccent: 'предсказуемая',
      heroTitle2: 'как базовая генерация',
      heroSub: 'Модульный волновой преобразователь Nereid WEC-750 превращает кинетику морского волнения в стабильную электроэнергию с LCOE от $48/МВт·ч и защитой штормового погружения.',
      stripCapLabel: 'Номинал модуля',
      stripPatentLabel: 'Патентная защита',
      stripPatentVal: 'PCT / EPO · 4 семьи',
      stripFactorLabel: 'КИУМ (Северное море)',
      stageTitle: 'ЦИФРОВОЙ ПРОТОТИП · WEC-750',
      btnCutaway: 'Разрез PTO',
      btnWireframe: 'Сетка волн',
      btnResetCam: 'Сброс',
      webglFallback: '2D-схема активна (WebGL недоступен)',
      dragHint: 'Вращайте мышью или касанием',
      modeCalm: 'Штилевой режим',
      modeNominal: 'Номинальный режим',
      modeRated: 'Пиковая мощность',
      modeStorm: 'Штормовое погружение',
      presetsLabel: 'Акватория:',
      presetBaltic: 'Балтика',
      presetNorthSea: 'Северное море',
      presetAtlantic: 'Атлантика',
      presetStorm: 'Шторм',
      labelHs: 'Высота волны (Hs)',
      labelTp: 'Период волны (Tp)',
      readoutKw: 'Генерация (1 модуль)',
      readoutLcoe: 'Расчётный LCOE',
      readoutCo2: 'Снижение CO₂ (парк 10 ед.)',
      unitTonsYr: 'т/год',
      unitYrs: 'лет',
      techEyebrow: 'ИНЖЕНЕРНАЯ АРХИТЕКТУРА',
      techTitle1: 'Прямой привод без гидравлики',
      techTitleAccent: 'и штормовая живучесть',
      techLede: 'Исключение масляных контуров и редукторов снижает OPEX на 38% и позволяет развёртывать массивы WEC-750 на глубинах от 35 до 180 метров стандартными судами обеспечения.',
      kpi1Label: 'Номинальная мощность узла',
      kpi1Note: 'Масштабируемые массивы от 7.5 до 120 МВт на один береговой фидер.',
      kpi2Label: 'Среднегодовой КИУМ',
      kpi2Note: 'Прогнозируемость волнового профиля до 72 часов с точностью >92%.',
      kpi3Label: 'Целевой LCOE (100 МВт)',
      kpi3Note: 'Конкурентоспособность с оффшорным ветром без зависимости от штилей.',
      kpi4Label: 'Расчётный ресурс корпуса',
      kpi4Note: 'Композитно-стальная колонна с катодной защитой класса DNV-OS-C101.',
      subPtoTitle: 'Линейно-роторный генератор',
      subPtoBrief: 'КПД преобразования 88.4%, постоянные магниты NdFeB, без редуктора.',
      subSparTitle: 'Тороидальный буй и демпфер',
      subSparBrief: 'Резонансная настройка под спектр волн 5–13 секунд с фазовым контролем.',
      subStormTitle: 'Автономное штормовое погружение',
      subStormBrief: 'При Hs > 5.2 м активный балласт снижает ударную нагрузку на 74%.',
      subGridTitle: 'Подводная шина 33 кВ',
      subGridBrief: 'Встроенный буфер сглаживания пиков и соответствие кодексу ENTSO-E.',
      perfEyebrow: 'ПРОИЗВОДИТЕЛЬНОСТЬ И ЭКОНОМИКА',
      perfTitle1: 'Кривая мощности и',
      perfTitleAccent: 'юнит-экономика',
      perfLede: 'График синхронизирован с 3D-симулятором выше: наведите курсор или выберите период волны Tp, чтобы оценить выходную мощность и зону штормового ограничения.',
      chartTitle: 'Зависимость мощности (кВт) от высоты волны Hs',
      chartSub: 'Одиночный модуль WEC-750 · верифицировано на бассейновых испытаниях 1:15',
      ttHs: 'Высота Hs',
      ttPower: 'Мощность',
      ttEff: 'КПД захвата',
      ttLcoe: 'LCOE',
      legActive: 'Выбранная кривая Tp',
      legSync: 'Текущая точка 3D-симулятора',
      legStorm: 'Зона штормового погружения (>5.2 м)',
      econTag: 'БАЗОВАЯ КОМПЛЕМЕНТАРНОСТЬ',
      econHeading: 'Стабильность генерации против ветра и солнца',
      econDesc: 'Морская зыбь сохраняет инерцию 18–36 часов после затихания ветра, выравнивая профиль суточной выдачи и снижая потребность в накопителях BESS.',
      barWave: 'Nereid Wave (WEC-750)',
      barWind: 'Оффшорный ветер (ЕС)',
      barSolar: 'Промышленная СЭС (Сев. Европа)',
      finCapexLabel: 'CAPEX (серия 100 МВт)',
      finOpexLabel: 'OPEX (прогноз)',
      finIrrLabel: 'Проектный IRR (без субсидий)',
      finPaybackLabel: 'Срок окупаемости',
      finPaybackVal: '6.4 года',
      patEyebrow: 'ИНТЕЛЛЕКТУАЛЬНАЯ СОБСТВЕННОСТЬ',
      patTitle1: 'Патентный барьер в',
      patTitleAccent: 'ключевых морских юрисдикциях',
      patLede: 'Четыре независимых патентных семейства защищают геометрию резонансного поплавка, магнитный прямой привод и алгоритм штормового погружения на рынках Европы, США и Великобритании.',
      tlNode0: 'Приоритет DPMA',
      tlNode1: 'Международная PCT',
      tlNode2: 'Публикация EPO',
      tlNode3: 'Национальные фазы US/UK',
      tlNode4: 'Выдача и сертификация DNV',
      patJurisdictionLabel: 'Юрисдикции',
      patScopeLabel: 'Покрытие формулы',
      ctaPatentDossier: 'Запросить выписку IP',
      pil1Title: 'Бесшестерёнчатый магнитный привод',
      pil1Desc: 'Защищает топологию магнитной муфты и схему рекуперации реактивной мощности при смене фазы волны.',
      pil2Title: 'Адаптивная гидродинамика буя',
      pil2Desc: 'Охватывает профиль тороидального поплавка и пассивную стабилизацию крена при косом фронте волнения.',
      pil3Title: 'Предиктивное штормовое погружение',
      pil3Desc: 'Патент на алгоритм прогнозирования пиковых нагрузок по датчикам давления и автоматический перевод в защищённый горизонт.',
      invEyebrow: 'ИНВЕСТИЦИОННОЕ ПРЕДЛОЖЕНИЕ · SERIES A',
      invTitle1: 'Масштабирование к',
      invTitleAccent: 'коммерческому пилоту 7.5 МВт',
      invLede: 'Мы открываем раунд €18M для изготовления полномасштабного демонстрационного узла WEC-750, получения сертификата типа DNV и заключения PPA с прибрежными энергосетями Северного моря.',
      allocLabel: 'РАСПРЕДЕЛЕНИЕ КАПИТАЛА РАУНДА',
      alloc1: '48% — Производство и морской монтаж пилота',
      alloc2: '27% — Сертификация DNV и береговая интеграция',
      alloc3: '15% — Расширение патентного портфеля (US/EU/NO)',
      alloc4: '10% — Команда и развитие коммерческих PPA',
      roundTargetLabel: 'Целевой объём',
      roundStageLabel: 'Текущая стадия',
      roundAuditLabel: 'Аудит IP и LCOE',
      roundAuditVal: 'Независимый (DNV)',
      drContentsTitle: 'ВНУТРИ DATA ROOM',
      drItem1: 'Технический Whitepaper WEC-750 (64 стр., EN/DE)',
      drItem2: 'Финансовая модель 100 МВт и аудит LCOE (.xlsx)',
      drItem3: 'Реестр патентов PCT/EPO/DPMA и отчёт FTO',
      drItem4: 'Телеметрия бассейновых испытаний (1:15)',
      ctaOpenDataRoom: 'Открыть доступ к Data Room',
      footerNda: 'Запрос NDA',
      footerCopy: '© 2026 Nereid Energy. Конфиденциальные материалы для квалифицированных инвесторов.',
      modalEyebrow: 'ЗАЩИЩЁННЫЙ ДОСТУП · NDA',
      modalTitle: 'Запрос доступа к Investor Data Room',
      formName: 'Имя и фамилия',
      phName: 'Александр Волков',
      formEmail: 'Корпоративный Email',
      phEmail: 'partner@fund.eu',
      formOrg: 'Фонд / Компания',
      phOrg: 'Nordic CleanTech Capital',
      formType: 'Профиль инвестора',
      optVc: 'Венчурный / ClimateTech фонд',
      optFamily: 'Family Office',
      optUtility: 'Энергетическая корпорация',
      optEsg: 'Институциональный / ESG фонд',
      formDocs: 'Пакет документов',
      docWp: 'Технический Whitepaper WEC-750',
      docFin: 'Финансовая модель и LCOE-аудит',
      docPat: 'Патентное досье PCT / EPO / DPMA',
      formNdaAgree: 'Подтверждаю статус квалифицированного инвестора и согласие со стандартным взаимным NDA.',
      formSubmit: 'Отправить запрос на доступ',
      errRequired: 'Заполните имя, корректный корпоративный email, организацию и подтвердите согласие с NDA.',
      successTitle: 'Запрос зарегистрирован',
      successDesc: 'Персональная ссылка на зашифрованный Data Room и копия NDA подготовлены для подтверждения командой IR в течение 4 рабочих часов.',
      successRefLabel: 'Идентификатор досье',
      successClose: 'Вернуться к презентации',
      axisHs: 'Высота волны Hs (м)',
      axisKw: 'Мощность (кВт)',
      stormZoneText: 'ШТОРМ',
      activeModPrefix: 'АКТИВНЫЙ УЗЕЛ: '
    },

    en: {
      pageTitle: 'NEREID Energy — Offshore Wave Energy Investor Presentation',
      skip: 'Skip to content',
      brandSub: 'Wave Energy Systems',
      navPrototype: 'Prototype',
      navTech: 'Technology',
      navPerformance: 'Economics',
      navPatents: 'Patents',
      navInvestors: 'Investors',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Request Data Room',
      ctaExploreCurve: 'Power Curve',
      heroBadge: 'SERIES A ROUND · TRL 6 · NORTH SEA TESTBED',
      heroTitle1: 'Ocean wave power,',
      heroTitleAccent: 'predictable',
      heroTitle2: 'as baseload generation',
      heroSub: 'The modular Nereid WEC-750 point-absorber converts offshore swell kinetics into dispatchable clean electricity targeting $48/MWh LCOE with autonomous storm submersion.',
      stripCapLabel: 'Unit Rating',
      stripPatentLabel: 'IP Protection',
      stripPatentVal: 'PCT / EPO · 4 Families',
      stripFactorLabel: 'North Sea CF',
      stageTitle: 'DIGITAL PROTOTYPE · WEC-750',
      btnCutaway: 'PTO Cutaway',
      btnWireframe: 'Wave Mesh',
      btnResetCam: 'Reset',
      webglFallback: '2D schematic active (WebGL unavailable)',
      dragHint: 'Drag or touch to orbit 3D rig',
      modeCalm: 'Low-Swell Idle',
      modeNominal: 'Nominal Generation',
      modeRated: 'Rated Output',
      modeStorm: 'Storm Submersion',
      presetsLabel: 'Sea Basin:',
      presetBaltic: 'Baltic',
      presetNorthSea: 'North Sea',
      presetAtlantic: 'Atlantic',
      presetStorm: 'Storm',
      labelHs: 'Wave Height (Hs)',
      labelTp: 'Wave Period (Tp)',
      readoutKw: 'Unit Output',
      readoutLcoe: 'Projected LCOE',
      readoutCo2: 'CO₂ Offset (10-Unit Array)',
      unitTonsYr: 't/yr',
      unitYrs: 'yrs',
      techEyebrow: 'ENGINEERING ARCHITECTURE',
      techTitle1: 'Direct-drive marine conversion',
      techTitleAccent: 'built for storm survival',
      techLede: 'Eliminating hydraulic oil circuits and mechanical gearboxes cuts offshore OPEX by 38% while enabling standard anchor-handling deployment across 35–180 m water depths.',
      kpi1Label: 'Rated Unit Capacity',
      kpi1Note: 'Modular arrays scaling from 7.5 MW pilots to 120 MW coastal feeders.',
      kpi2Label: 'Annual Capacity Factor',
      kpi2Note: 'Wave swell forecasts up to 72 hours ahead with >92% dispatch accuracy.',
      kpi3Label: 'Target Commercial LCOE',
      kpi3Note: 'Competitive with offshore wind while bridging low-wind generation troughs.',
      kpi4Label: 'Structural Design Life',
      kpi4Note: 'Composite-steel spar architecture engineered to DNV-OS-C101 fatigue class.',
      subPtoTitle: 'Linear-Rotary Direct Drive',
      subPtoBrief: '88.4% conversion efficiency, NdFeB permanent magnets, zero gearbox.',
      subSparTitle: 'Toroidal Float & Heave Plate',
      subSparBrief: 'Resonant phase tuning across 5–13 s wave periods for broad energy capture.',
      subStormTitle: 'Autonomous Storm Submersion',
      subStormBrief: 'Above Hs 5.2 m, active ballast lowers peak structural slamming loads by 74%.',
      subGridTitle: '33 kV Subsea Collector Bus',
      subGridBrief: 'Integrated power smoothing buffer fully compliant with ENTSO-E grid codes.',
      perfEyebrow: 'PERFORMANCE & UNIT ECONOMICS',
      perfTitle1: 'Verified power curve and',
      perfTitleAccent: 'bankable economics',
      perfLede: 'Synced live with the 3D simulator above: hover across the curve or switch peak period Tp to inspect real-time kW output, capture efficiency, and storm curtailment.',
      chartTitle: 'Unit Power Output (kW) vs Significant Wave Height Hs',
      chartSub: 'Single Nereid WEC-750 unit · validated in 1:15 hydrodynamic wave-basin tests',
      ttHs: 'Wave Height Hs',
      ttPower: 'Power Output',
      ttEff: 'Capture Eff.',
      ttLcoe: 'LCOE',
      legActive: 'Selected Tp Curve',
      legSync: 'Live 3D Simulator Point',
      legStorm: 'Storm Submersion Zone (>5.2 m)',
      econTag: 'BASELOAD COMPLEMENTARITY',
      econHeading: 'Grid stability alongside offshore wind & solar',
      econDesc: 'Ocean swell persists 18–36 hours after wind fronts pass, smoothing renewable generation profiles and lowering utility battery storage CAPEX.',
      barWave: 'Nereid Wave (WEC-750)',
      barWind: 'Offshore Wind (EU Mean)',
      barSolar: 'Utility Solar (Northern EU)',
      finCapexLabel: 'CAPEX (100 MW Series)',
      finOpexLabel: 'Projected OPEX',
      finIrrLabel: 'Unlevered Project IRR',
      finPaybackLabel: 'Payback Period',
      finPaybackVal: '6.4 years',
      patEyebrow: 'INTELLECTUAL PROPERTY',
      patTitle1: 'Defensible patent moat across',
      patTitleAccent: 'tier-1 maritime jurisdictions',
      patLede: 'Four independent patent families protect our resonant float geometry, magnetic direct-drive PTO, and predictive storm-submersion control across Europe, the US, and the UK.',
      tlNode0: 'DPMA Priority',
      tlNode1: 'PCT International',
      tlNode2: 'EPO Publication',
      tlNode3: 'US / UK National Phase',
      tlNode4: 'Grant & DNV Type Cert',
      patJurisdictionLabel: 'Jurisdictions',
      patScopeLabel: 'Claim Coverage',
      ctaPatentDossier: 'Request IP Extract',
      pil1Title: 'Gearless Magnetic Direct-Drive PTO',
      pil1Desc: 'Protects the magnetic coupling topology and reactive power recovery circuit during wave-stroke reversal.',
      pil2Title: 'Adaptive Toroidal Hydrodynamics',
      pil2Desc: 'Covers the dual-contour float profile and passive roll stabilization under oblique multi-directional swell.',
      pil3Title: 'Predictive Storm-Submersion Control',
      pil3Desc: 'Patented pressure-array forecast algorithm triggering automated depth lowering ahead of rogue wave trains.',
      invEyebrow: 'SERIES A OFFERING',
      invTitle1: 'Scaling toward a',
      invTitleAccent: '7.5 MW commercial pilot array',
      invLede: 'We are raising €18M to fabricate the full-scale WEC-750 demonstrator, complete DNV type certification, and execute coastal PPA contracts in the North Sea.',
      allocLabel: 'USE OF PROCEEDS',
      alloc1: '48% — Full-scale pilot fabrication & offshore deployment',
      alloc2: '27% — DNV certification & subsea grid interconnection',
      alloc3: '15% — International patent expansion (US / EU / NO)',
      alloc4: '10% — Engineering team & utility PPA origination',
      roundTargetLabel: 'Target Round',
      roundStageLabel: 'Readiness',
      roundAuditLabel: 'IP & LCOE Audit',
      roundAuditVal: 'Independent (DNV)',
      drContentsTitle: 'INSIDE THE DATA ROOM',
      drItem1: 'WEC-750 Technical Whitepaper (64 pp., EN/DE)',
      drItem2: '100 MW Financial Model & LCOE Audit (.xlsx)',
      drItem3: 'PCT / EPO / DPMA Patent Register & FTO Report',
      drItem4: '1:15 Hydrodynamic Wave-Tank Telemetry Dataset',
      ctaOpenDataRoom: 'Unlock Investor Data Room',
      footerNda: 'Request NDA',
      footerCopy: '© 2026 Nereid Energy. Confidential materials for qualified institutional investors.',
      modalEyebrow: 'ENCRYPTED ACCESS · MUTUAL NDA',
      modalTitle: 'Request Investor Data Room Access',
      formName: 'Full Name',
      phName: 'Alexander Volkov',
      formEmail: 'Corporate Email',
      phEmail: 'partner@fund.eu',
      formOrg: 'Fund / Organization',
      phOrg: 'Nordic CleanTech Capital',
      formType: 'Investor Profile',
      optVc: 'Venture / ClimateTech Fund',
      optFamily: 'Family Office',
      optUtility: 'Strategic Energy Utility',
      optEsg: 'Institutional / ESG Fund',
      formDocs: 'Document Package',
      docWp: 'WEC-750 Technical Whitepaper',
      docFin: 'Financial Model & LCOE Audit',
      docPat: 'PCT / EPO / DPMA Patent Dossier',
      formNdaAgree: 'I confirm qualified investor status and agree to the standard mutual NDA.',
      formSubmit: 'Submit Access Request',
      errRequired: 'Please enter your name, valid corporate email, organization, and accept the NDA.',
      successTitle: 'Access Request Logged',
      successDesc: 'Your encrypted Data Room link and mutual NDA copy have been queued for IR verification within 4 business hours.',
      successRefLabel: 'Dossier Reference',
      successClose: 'Return to Presentation',
      axisHs: 'Significant Wave Height Hs (m)',
      axisKw: 'Output (kW)',
      stormZoneText: 'STORM',
      activeModPrefix: 'ACTIVE MODULE: '
    },

    de: {
      pageTitle: 'NEREID Energy — Investorenpräsentation Wellenenergie',
      skip: 'Zum Inhalt springen',
      brandSub: 'Wellenenergie-Systeme',
      navPrototype: 'Prototyp',
      navTech: 'Technologie',
      navPerformance: 'Wirtschaftlichkeit',
      navPatents: 'Patente',
      navInvestors: 'Investoren',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Data Room anfordern',
      ctaExploreCurve: 'Leistungskurve',
      heroBadge: 'SERIES-A-RUNDE · TRL 6 · NORDSEE-TESTFELD',
      heroTitle1: 'Ozeanenergie,',
      heroTitleAccent: 'planbar',
      heroTitle2: 'wie Grundlaststrom',
      heroSub: 'Der modulare Wellenkraftwandler Nereid WEC-750 wandelt Meeresdünung in netzstabile Energie ab $48/MWh LCOE mit autonomem Sturm-Tauchschutz um.',
      stripCapLabel: 'Nennleistung Modul',
      stripPatentLabel: 'Patentschutz',
      stripPatentVal: 'PCT / EPA · 4 Familien',
      stripFactorLabel: 'Nordsee-Auslastung',
      stageTitle: 'DIGITALER PROTOTYP · WEC-750',
      btnCutaway: 'PTO-Schnitt',
      btnWireframe: 'Wellengitter',
      btnResetCam: 'Reset',
      webglFallback: '2D-Schema aktiv (WebGL nicht verfügbar)',
      dragHint: 'Ziehen oder tippen zum Drehen',
      modeCalm: 'Schwachlast-Betrieb',
      modeNominal: 'Nennbetrieb',
      modeRated: 'Volllastbetrieb',
      modeStorm: 'Sturm-Tauchmodus',
      presetsLabel: 'Seegebiet:',
      presetBaltic: 'Ostsee',
      presetNorthSea: 'Nordsee',
      presetAtlantic: 'Atlantik',
      presetStorm: 'Sturm',
      labelHs: 'Wellenhöhe (Hs)',
      labelTp: 'Wellenperiode (Tp)',
      readoutKw: 'Leistung (1 Modul)',
      readoutLcoe: 'Kalkulierter LCOE',
      readoutCo2: 'CO₂-Einsparung (10er-Park)',
      unitTonsYr: 't/Jahr',
      unitYrs: 'Jahre',
      techEyebrow: 'INGENIEUR-ARCHITEKTUR',
      techTitle1: 'Direktantrieb ohne Hydraulik',
      techTitleAccent: 'und volle Sturmsicherheit',
      techLede: 'Der Verzicht auf Ölkreisläufe und Getriebe senkt die Offshore-OPEX um 38% und ermöglicht eine Standardinstallation in 35 bis 180 Metern Wassertiefe.',
      kpi1Label: 'Nennleistung je Einheit',
      kpi1Note: 'Skalierbare Parks von 7,5 MW Pilot bis 120 MW Küstenanbindung.',
      kpi2Label: 'Jahresauslastung (CF)',
      kpi2Note: 'Wellenprognose bis 72 Stunden im Voraus mit >92% Treffergenauigkeit.',
      kpi3Label: 'Ziel-LCOE (100 MW)',
      kpi3Note: 'Wettbewerbsfähig zu Offshore-Wind ohne Flautenabhängigkeit.',
      kpi4Label: 'Struktur-Lebensdauer',
      kpi4Note: 'Stahl-Verbundsäule mit kathodischem Schutz nach DNV-OS-C101.',
      subPtoTitle: 'Linear-Rotations-Direktantrieb',
      subPtoBrief: '88,4% Wirkungsgrad, NdFeB-Permanentmagnete, komplett getriebelos.',
      subSparTitle: 'Toroid-Schwimmer & Dämpferplatte',
      subSparBrief: 'Resonanzabstimmung für 5–13 s Wellenperioden mit Phasenregelung.',
      subStormTitle: 'Autonomer Sturm-Tauchschutz',
      subStormBrief: 'Ab Hs > 5,2 m reduziert Aktivballast die Stoßbelastung um 74%.',
      subGridTitle: '33-kV-Unterwasser-Sammelschiene',
      subGridBrief: 'Integrierter Leistungsglätter nach europäischem ENTSO-E-Netzcode.',
      perfEyebrow: 'LEISTUNG & WIRTSCHAFTLICHKEIT',
      perfTitle1: 'Verifizierte Leistungskurve und',
      perfTitleAccent: 'Unit Economics',
      perfLede: 'Live mit dem 3D-Simulator synchronisiert: Fahren Sie über die Kurve oder wählen Sie die Wellenperiode Tp für exakte kW-Werte und den Sturmbereich.',
      chartTitle: 'Modulleistung (kW) nach signifikanter Wellenhöhe Hs',
      chartSub: 'Einzelmodul Nereid WEC-750 · validiert in 1:15-Wellentankversuchen',
      ttHs: 'Wellenhöhe Hs',
      ttPower: 'Leistung',
      ttEff: 'Wirkungsgrad',
      ttLcoe: 'LCOE',
      legActive: 'Gewählte Tp-Kurve',
      legSync: 'Aktiver 3D-Simulatorpunkt',
      legStorm: 'Sturm-Tauchzone (>5,2 m)',
      econTag: 'GRUNDLAST-KOMPLEMENTARITÄT',
      econHeading: 'Netzstabilität im Vergleich zu Wind und Solar',
      econDesc: 'Meeresdünung trägt Energie 18–36 Stunden nach Abflauen des Windes weiter, glättet Erzeugungsprofile und reduziert BESS-Speicherkosten.',
      barWave: 'Nereid Wave (WEC-750)',
      barWind: 'Offshore-Wind (EU-Schnitt)',
      barSolar: 'Industrie-PV (Nordeuropa)',
      finCapexLabel: 'CAPEX (100-MW-Serie)',
      finOpexLabel: 'OPEX-Prognose',
      finIrrLabel: 'Projekt-IRR (ohne Förderung)',
      finPaybackLabel: 'Amortisationszeit',
      finPaybackVal: '6,4 Jahre',
      patEyebrow: 'GEISTIGES EIGENTUM',
      patTitle1: 'Patentschutz in allen',
      patTitleAccent: 'maritimen Kernmärkten',
      patLede: 'Vier unabhängige Patentfamilien schützen Schwimmergeometrie, Magnet-Direktantrieb und Sturm-Tauchsteuerung in Europa, den USA und Großbritannien.',
      tlNode0: 'DPMA-Priorität',
      tlNode1: 'Internationale PCT',
      tlNode2: 'EPA-Veröffentlichung',
      tlNode3: 'US/UK-Nationalphase',
      tlNode4: 'Erteilung & DNV-Zertifikat',
      patJurisdictionLabel: 'Jurisdiktionen',
      patScopeLabel: 'Anspruchsumfang',
      ctaPatentDossier: 'IP-Auszug anfordern',
      pil1Title: 'Getriebeloser Magnet-Direktantrieb',
      pil1Desc: 'Schützt die Magnetkupplungstopologie und Blindleistungsrückgewinnung bei Richtungsumkehr der Welle.',
      pil2Title: 'Adaptive Toroid-Hydrodynamik',
      pil2Desc: 'Umfasst das Doppelkontur-Schwimmerprofil und passive Rollstabilisierung bei schrägem Welleneinfall.',
      pil3Title: 'Prädiktive Sturm-Tauchsteuerung',
      pil3Desc: 'Patentierter Drucksensor-Algorithmus zur rechtzeitigen Tiefenabsenkung vor Extremwellen.',
      invEyebrow: 'SERIES-A-FINANZIERUNG',
      invTitle1: 'Skalierung zum',
      invTitleAccent: '7,5-MW-Kommerzpiloten',
      invLede: 'Wir öffnen eine €18M-Runde für Bau und Installation des WEC-750-Demonstrators, die DNV-Typenzertifizierung und erste Nordsee-PPAs.',
      allocLabel: 'MITTELVERWENDUNG',
      alloc1: '48% — Fertigung & Offshore-Installation des Piloten',
      alloc2: '27% — DNV-Zertifizierung & Seekabel-Netzanbindung',
      alloc3: '15% — Internationaler Patentausbau (US / EU / NO)',
      alloc4: '10% — Ingenieurteam & PPA-Vertrieb',
      roundTargetLabel: 'Zielvolumen',
      roundStageLabel: 'Reifegrad',
      roundAuditLabel: 'IP- & LCOE-Prüfung',
      roundAuditVal: 'Unabhängig (DNV)',
      drContentsTitle: 'IM DATA ROOM ENTHALTEN',
      drItem1: 'Technisches Whitepaper WEC-750 (64 S., EN/DE)',
      drItem2: '100-MW-Finanzmodell & LCOE-Audit (.xlsx)',
      drItem3: 'PCT-/EPA-/DPMA-Patentregister & FTO-Gutachten',
      drItem4: 'Telemetriedaten der 1:15-Wellentanktests',
      ctaOpenDataRoom: 'Zugang zum Data Room öffnen',
      footerNda: 'NDA anfordern',
      footerCopy: '© 2026 Nereid Energy. Vertrauliche Unterlagen für qualifizierte Investoren.',
      modalEyebrow: 'VERSCHLÜSSELTER ZUGANG · NDA',
      modalTitle: 'Zugang zum Investor Data Room anfordern',
      formName: 'Vor- und Nachname',
      phName: 'Dr. Lukas Weber',
      formEmail: 'Geschäftliche E-Mail',
      phEmail: 'partner@fund.de',
      formOrg: 'Fonds / Unternehmen',
      phOrg: 'Nordic CleanTech Capital',
      formType: 'Investorenprofil',
      optVc: 'Venture- / ClimateTech-Fonds',
      optFamily: 'Family Office',
      optUtility: 'Energieversorger / Strategisch',
      optEsg: 'Institutioneller / ESG-Fonds',
      formDocs: 'Dokumentenpaket',
      docWp: 'Technisches Whitepaper WEC-750',
      docFin: 'Finanzmodell & LCOE-Audit',
      docPat: 'Patentdossier PCT / EPA / DPMA',
      formNdaAgree: 'Ich bestätige den Status als qualifizierter Investor und akzeptiere die gegenseitige NDA.',
      formSubmit: 'Zugangsanfrage absenden',
      errRequired: 'Bitte geben Sie Namen, gültige geschäftliche E-Mail, Unternehmen an und bestätigen Sie die NDA.',
      successTitle: 'Anfrage registriert',
      successDesc: 'Ihr verschlüsselter Data-Room-Link sowie die NDA-Kopie werden innerhalb von 4 Geschäftsstunden von unserem IR-Team freigeschaltet.',
      successRefLabel: 'Dossier-Referenz',
      successClose: 'Zurück zur Präsentation',
      axisHs: 'Signifikante Wellenhöhe Hs (m)',
      axisKw: 'Leistung (kW)',
      stormZoneText: 'STURM',
      activeModPrefix: 'AKTIVES MODUL: '
    }
  };

  const SUBSYSTEMS = {
    pto: {
      bpId: 'bp-pto',
      bpLabel: { ru: 'DIRECT-DRIVE PTO', en: 'DIRECT-DRIVE PTO', de: 'DIREKTANTRIEB PTO' },
      trl: { ru: 'TRL 6 · Верифицирован', en: 'TRL 6 · Verified', de: 'TRL 6 · Verifiziert' },
      code: 'IEC 62600-100 / DNV-ST-0164',
      title: {
        ru: 'Линейно-роторный генератор прямого привода',
        en: 'Linear-Rotary Direct-Drive Generator',
        de: 'Linear-Rotations-Direktantriebsgenerator'
      },
      desc: {
        ru: 'Магнитно-редукторный преобразователь трансформирует вертикальные колебания буя напрямую во вращение высокомоментного генератора без гидравлических масел и механических шестерён.',
        en: 'A sealed magnetic lead-screw converts vertical buoy heave directly into high-torque rotary motion without hydraulic fluids, high-pressure seals, or wearing gear teeth.',
        de: 'Eine gekapselte Magnet-Gewindespindel wandelt vertikale Hubbewegungen direkt in hohes Drehmoment um — völlig ohne Hydrauliköl oder verschleißende Zahnräder.'
      },
      specs: {
        ru: [['КПД PTO', '88.4%'], ['Межсервисный интервал', '5 лет'], ['Охлаждение', 'Пассивное морское']],
        en: [['PTO Efficiency', '88.4%'], ['Service Interval', '5 years'], ['Thermal Cooling', 'Passive Seawater']],
        de: [['PTO-Wirkungsgrad', '88,4%'], ['Wartungsintervall', '5 Jahre'], ['Kühlung', 'Passiv (Seewasser)']]
      }
    },
    spar: {
      bpId: 'bp-spar',
      bpLabel: { ru: 'HYDRO-SPAR & FLOAT', en: 'HYDRO-SPAR & FLOAT', de: 'HYDRO-SPAR & SCHWIMMER' },
      trl: { ru: 'TRL 6 · Тест 1:15', en: 'TRL 6 · 1:15 Tank Tested', de: 'TRL 6 · 1:15 Getestet' },
      code: 'DNV-OS-C101 / ISO 19901',
      title: {
        ru: 'Резонансный тороидальный буй и демпферная плита',
        en: 'Resonant Toroidal Float & Reaction Plate',
        de: 'Resonanter Toroid-Schwimmer & Dämpferplatte'
      },
      desc: {
        ru: 'Кольцевой композитный поплавок движется вдоль вертикальной стабилизированной колонны. Нижняя гексагональная плита создаёт виртуальную опору в спокойных слоях воды.',
        en: 'An annular composite float heaves around a tension-stabilized steel spar while the submerged hexagonal reaction plate anchors inertia in calm deep water.',
        de: 'Ein ringförmiger Verbundschwimmer gleitet entlang der stabilisierten Stahlsäule, während die tiefliegende Reaktionsplatte Trägheit im ruhigen Tiefenwasser liefert.'
      },
      specs: {
        ru: [['Диаметр буя', '11.8 м'], ['Осадка колонны', '28.5 м'], ['Диапазон глубин', '35–180 м']],
        en: [['Float Diameter', '11.8 m'], ['Spar Draft', '28.5 m'], ['Water Depth', '35–180 m']],
        de: [['Schwimmer-Ø', '11,8 m'], ['Tiefgang', '28,5 m'], ['Wassertiefe', '35–180 m']]
      }
    },
    storm: {
      bpId: 'bp-storm',
      bpLabel: { ru: 'STORM SUBMERSION', en: 'STORM SUBMERSION', de: 'STURM-TAUCHMODUS' },
      trl: { ru: 'TRL 6 · Симуляция 50-yr', en: 'TRL 6 · 50-yr Wave Verified', de: 'TRL 6 · 50-J.-Welle geprüft' },
      code: 'DNV-RP-C205 · EXTREME SEA',
      title: {
        ru: 'Автономное штормовое погружение и балластировка',
        en: 'Autonomous Storm Submersion & Active Ballast',
        de: 'Autonomer Sturm-Tauchschutz & Aktivballast'
      },
      desc: {
        ru: 'При росте Hs выше 5.2 м буй за 6 минут принимает забортный балласт и опускается на 6 метров ниже зоны обрушения гребней, пережидая 100-летний шторм без повреждений.',
        en: 'When Hs exceeds 5.2 m, fail-safe seawater ballast valves submerge the float 6 meters beneath breaking wave crests within 6 minutes to survive 100-year storm states.',
        de: 'Ab Hs > 5,2 m fluten ausfallsichere Ventile innerhalb von 6 Minuten die Ballastkammern und senken den Schwimmer 6 m unter die brechenden Wellenkämme ab.'
      },
      specs: {
        ru: [['Снижение нагрузки', '−74%'], ['Время погружения', '6 мин'], ['Предел живучести', 'Hs 14.5 м']],
        en: [['Peak Load Cut', '−74%'], ['Submersion Time', '6 min'], ['Survival Limit', 'Hs 14.5 m']],
        de: [['Lastreduktion', '−74%'], ['Tauchzeit', '6 Min.'], ['Überlebensgrenze', 'Hs 14,5 m']]
      }
    },
    grid: {
      bpId: 'bp-grid',
      bpLabel: { ru: '33KV SUBSEA GRID', en: '33KV SUBSEA GRID', de: '33-KV-SEEKABELNETZ' },
      trl: { ru: 'TRL 7 · Коммерч. база', en: 'TRL 7 · Grid Ready', de: 'TRL 7 · Netzbereit' },
      code: 'ENTSO-E RfG TYPE C/D',
      title: {
        ru: 'Подводный инвертор и шина сбора мощности 33 кВ',
        en: 'Grid-Forming Subsea Inverter & 33 kV Collector',
        de: 'Netzbildender Unterwasser-Wechselrichter (33 kV)'
      },
      desc: {
        ru: 'Встроенный суперконденсаторный буфер сглаживает пульсации отдельных волн за 8–12 секунд, выдавая в береговую подстанцию чистую синусоиду с коэффициентом мощности 0.98.',
        en: 'An onboard ultracapacitor buffer smooths wave-to-wave power pulses across 8–12 s intervals, delivering grid-forming sine output at 0.98 power factor to coastal substations.',
        de: 'Ein integrierter Superkondensator-Puffer glättet Wellenpulse über 8–12 s und speist netzbildende Sinusleistung mit Leistungsfaktor 0,98 ins Küstennetz ein.'
      },
      specs: {
        ru: [['Напряжение шины', '33 kV AC'], ['Коэфф. мощности', '0.98 cos φ'], ['Потери кабеля', '< 1.8%']],
        en: [['Collector Bus', '33 kV AC'], ['Power Factor', '0.98 cos φ'], ['Export Loss', '< 1.8%']],
        de: [['Sammelschiene', '33 kV AC'], ['Leistungsfaktor', '0,98 cos φ'], ['Kabelverlust', '< 1,8%']]
      }
    }
  };

  const PATENTS = [
    {
      code: 'DE 10 2022 119 402 B4',
      status: { ru: 'Выдан · Granted', en: 'Granted', de: 'Erteilt' },
      title: {
        ru: 'Тороидальный волновой резонатор с переменным демпфированием',
        en: 'Toroidal Wave Resonator with Variable Hydrodynamic Damping',
        de: 'Toroidaler Wellenresonator mit variabler Dämpfung'
      },
      desc: {
        ru: 'Базовый приоритетный патент в Германии (DPMA), фиксирующий геометрию двухконтурного буя и соотношение масс колонны для расширения полосы резонанса.',
        en: 'Foundational German priority patent (DPMA) protecting the dual-contour float geometry and spar mass-ratio tuning that widens resonant capture bandwidth.',
        de: 'Grundlegendes Prioritätspatent beim DPMA für die Doppelkontur-Schwimmergeometrie und Massenabstimmung zur Erweiterung der Resonanzbandbreite.'
      },
      jurisdiction: { ru: 'Германия (DPMA) · Базовый приоритет', en: 'Germany (DPMA) · Priority Anchor', de: 'Deutschland (DPMA) · Basispriorität' },
      scope: { ru: '18 независимых и зависимых пунктов', en: '18 independent & dependent claims', de: '18 Haupt- und Unteransprüche' }
    },
    {
      code: 'PCT/EP2023/084112',
      status: { ru: 'Положительный отчёт ISR', en: 'Positive ISR / WO', de: 'Positiver ISR-Bericht' },
      title: {
        ru: 'Магнитный линейно-роторный преобразователь прямого привода',
        en: 'Magnetic Linear-to-Rotary Direct-Drive Power Take-Off',
        de: 'Magnetischer Linear-Rotations-Direktantrieb (PTO)'
      },
      desc: {
        ru: 'Международная заявка PCT с положительным заключением по новизне и изобретательскому уровню по всем 14 ключевым пунктам формулы магнитной муфты.',
        en: 'International PCT filing with a clean Written Opinion confirming novelty and inventive step across all 14 core claims covering the sealed magnetic lead-screw PTO.',
        de: 'Internationale PCT-Anmeldung mit positivem Prüfungsbescheid zu Neuheit und erfinderischer Tätigkeit für alle 14 Kernansprüche der Magnetkupplung.'
      },
      jurisdiction: { ru: 'WIPO · 157 стран договора PCT', en: 'WIPO · 157 PCT Contracting States', de: 'WIPO · 157 PCT-Vertragsstaaten' },
      scope: { ru: '14 пунктов · PTO + рекуперация фазы', en: '14 claims · PTO + phase recovery', de: '14 Ansprüche · PTO + Phasenrückgewinnung' }
    },
    {
      code: 'EP 4 312 890 A1',
      status: { ru: 'Опубликован · Экспертиза EPO', en: 'Published · EPO Examination', de: 'Veröffentlicht · EPA-Prüfung' },
      title: {
        ru: 'Система предиктивного штормового погружения волновой станции',
        en: 'Predictive Autonomous Storm-Submersion Control System',
        de: 'Prädiktives autonomes Sturm-Tauchsystem'
      },
      desc: {
        ru: 'Европейская патентная заявка на гидроакустический контур раннего распознавания волн-убийц и энергонезависимый клапан быстрого балластирования.',
        en: 'European patent application covering the pressure-sensor wave-train predictor and fail-safe passive seawater ballast valve for rapid depth lowering.',
        de: 'Europäische Patentanmeldung für die vorausschauende Drucksensor-Erkennung von Extremwellen sowie das stromlose Schnellballastventil.'
      },
      jurisdiction: { ru: 'Евросоюз (EPO) · Единый патент UPC', en: 'European Patent Office · Unitary Patent', de: 'Europäisches Patentamt · Einheitspatent' },
      scope: { ru: '21 пункт · безопасность и телеметрия', en: '21 claims · survival & telemetry', de: '21 Ansprüche · Sturmschutz & Telemetrie' }
    },
    {
      code: 'US 18/614,228 · GB 2624910',
      status: { ru: 'Национальная фаза', en: 'National Phase Active', de: 'Nationale Phase aktiv' },
      title: {
        ru: 'Архитектура группового фазового управления массивом WEC',
        en: 'Coordinated Array Phase-Control & Subsea Bus Architecture',
        de: 'Koordinierte Park-Phasensteuerung & Seekabel-Architektur'
      },
      desc: {
        ru: 'Защищает алгоритмы взаимокомпенсации мощности между соседними узлами в парках от 10 до 160 установок для выхода на рынки США, Великобритании и Норвегии.',
        en: 'Protects inter-buoy constructive phase interference and array-level power smoothing across 10–160 units in US, UK, and Norwegian offshore markets.',
        de: 'Schützt Algorithmen zur gegenseitigen Leistungsglättung zwischen benachbarten Einheiten in 10–160er-Parks für die Märkte USA, UK und Norwegen.'
      },
      jurisdiction: { ru: 'США (USPTO), Великобритания (UKIPO), Норвегия', en: 'USA (USPTO), UK (UKIPO), Norway (NIPO)', de: 'USA (USPTO), UK (UKIPO), Norwegen (NIPO)' },
      scope: { ru: '16 пунктов · алгоритмы парка и шины', en: '16 claims · array control & subsea bus', de: '16 Ansprüche · Parksteuerung & Bus' }
    },
    {
      code: 'DNV-SE-0163 · AIP / TYPE CERT',
      status: { ru: 'В процессе · Q4 2026', en: 'In Progress · Q4 2026', de: 'In Arbeit · Q4 2026' },
      title: {
        ru: 'Финальная выдача EPO/US и сертификация типа DNV для банковского финансирования',
        en: 'Final EPO/US Grants & Bankable DNV Type Certification',
        de: 'Finale EPA/US-Erteilung & DNV-Typenzertifizierung'
      },
      desc: {
        ru: 'Завершение экспертизы Freedom-to-Operate (FTO) и получение сертификата типа DNV открывают проектное долговое финансирование (non-recourse) для коммерческих массивов.',
        en: 'Completion of independent Freedom-to-Operate (FTO) clearance and DNV Type Certification unlocks non-recourse project finance for utility-scale deployments.',
        de: 'Der Abschluss des Freedom-to-Operate-Gutachtens und der DNV-Typenzertifizierung erschließt Projektfinanzierungen für kommerzielle Großparks.'
      },
      jurisdiction: { ru: 'ЕС / Северное море / Северная Америка', en: 'EU / North Sea / North America', de: 'EU / Nordsee / Nordamerika' },
      scope: { ru: 'Полный FTO + сертификат страхуемости', en: 'Full FTO + insurability certification', de: 'Vollständige FTO + Versicherbarkeit' }
    }
  ];

  // Global reactive app state
  const state = {
    lang: 'ru',
    hs: 2.8,
    tp: 8.5,
    curveTp: 8.5,
    activeSub: 'pto',
    activePatent: 0,
    cutaway: true,
    wireframe: false
  };

  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reduceMotionQuery.matches;
  reduceMotionQuery.addEventListener('change', (e) => {
    reducedMotion = e.matches;
  });

  // Realistic marine wave physics model for Nereid WEC-750 (resonant point-absorber antenna effect)
  function computeMetrics(hs, tp) {
    const rawFlux = 0.49 * hs * hs * tp; // kW per meter wave crest
    const resonance = Math.exp(-Math.pow((tp - 8.5) / 4.4, 2)); // peak near 8.5s
    const captureWidth = 11.8 * (0.72 + 0.84 * resonance); // resonant effective capture width (m)
    const ptoEff = 0.884;

    let kw = 0;
    let mode = 'nominal';
    if (hs < 0.8) {
      kw = 0;
      mode = 'calm';
    } else if (hs > 5.2) {
      // Autonomous storm submersion curtails output smoothly to protect structure
      const excess = hs - 5.2;
      kw = Math.max(180, 750 * Math.exp(-excess * 0.95));
      mode = 'storm';
    } else {
      const ramp = Math.min(1, (hs - 0.65) / 0.55);
      const rawElectric = rawFlux * captureWidth * ptoEff * ramp;
      kw = Math.min(750, rawElectric);
      if (kw < 110) mode = 'calm';
      else if (kw >= 710) mode = 'rated';
      else mode = 'nominal';
    }

    const effPct = rawFlux > 0 ? Math.min(54, Math.max(14, Math.round((kw / (rawFlux * 22.0)) * 100))) : 0;
    // Projected commercial LCOE ($/MWh) anchored at ~$50/MWh for North Sea mean (2.8m / 8.5s)
    const effectiveCf = Math.min(0.60, Math.max(0.18, 0.16 + (kw / 750) * 0.48));
    const lcoe = Math.round(Math.min(118, Math.max(42, 24.4 / effectiveCf)));
    // 10-unit pilot array annual CO2 offset (t/yr) using 0.42 t CO2/MWh displaced
    const annualMwh10 = kw * 10 * 8.76 * 0.78;
    const co2Tons = Math.round(annualMwh10 * 0.42);

    return {
      kw: Math.round(kw),
      effPct,
      lcoe,
      co2Tons,
      mode
    };
  }

  function formatInt(n) {
    const locale = state.lang === 'de' ? 'de-DE' : state.lang === 'en' ? 'en-US' : 'ru-RU';
    return new Intl.NumberFormat(locale).format(n);
  }

  // Translation helper
  function t(key) {
    const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.ru;
    return dict[key] || TRANSLATIONS.ru[key] || key;
  }

  // Apply language across all DOM elements + dynamic panels + chart
  let redrawChart = () => {};
  function applyLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    state.lang = lang;
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });

    renderSubsystem(state.activeSub);
    renderPatent(state.activePatent);
    updateSimReadouts();
    redrawChart();

    try {
      window.localStorage.setItem('nereid_lang', lang);
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
  }

  // Subsystem explorer renderer
  function renderSubsystem(key) {
    const item = SUBSYSTEMS[key] || SUBSYSTEMS.pto;
    state.activeSub = key;

    document.querySelectorAll('.arch-tab').forEach((tab) => {
      const active = tab.dataset.sub === key;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    document.querySelectorAll('.bp-group').forEach((g) => {
      g.classList.toggle('is-highlighted', g.id === item.bpId);
    });

    const bpTag = document.getElementById('bp-tag');
    if (bpTag) bpTag.textContent = t('activeModPrefix') + item.bpLabel[state.lang];

    const trlEl = document.getElementById('sub-trl');
    const codeEl = document.getElementById('sub-spec-code');
    const titleEl = document.getElementById('sub-title');
    const descEl = document.getElementById('sub-desc');
    const specsEl = document.getElementById('sub-specs');

    if (trlEl) trlEl.textContent = item.trl[state.lang];
    if (codeEl) codeEl.textContent = item.code;
    if (titleEl) titleEl.textContent = item.title[state.lang];
    if (descEl) descEl.textContent = item.desc[state.lang];

    if (specsEl) {
      specsEl.innerHTML = '';
      item.specs[state.lang].forEach(([label, val]) => {
        const wrap = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = val;
        wrap.append(dt, dd);
        specsEl.appendChild(wrap);
      });
    }
  }

  // Patent timeline renderer
  function renderPatent(index) {
    const idx = Math.max(0, Math.min(PATENTS.length - 1, Number(index) || 0));
    state.activePatent = idx;
    const pat = PATENTS[idx];

    document.querySelectorAll('.tl-node').forEach((node) => {
      const active = Number(node.dataset.patent) === idx;
      node.classList.toggle('is-active', active);
      node.setAttribute('aria-selected', String(active));
    });

    const codeEl = document.getElementById('pat-code');
    const statusEl = document.getElementById('pat-status');
    const titleEl = document.getElementById('pat-title');
    const descEl = document.getElementById('pat-desc');
    const jurEl = document.getElementById('pat-jurisdiction');
    const scopeEl = document.getElementById('pat-scope');

    if (codeEl) codeEl.textContent = pat.code;
    if (statusEl) statusEl.textContent = pat.status[state.lang];
    if (titleEl) titleEl.textContent = pat.title[state.lang];
    if (descEl) descEl.textContent = pat.desc[state.lang];
    if (jurEl) jurEl.textContent = pat.jurisdiction[state.lang];
    if (scopeEl) scopeEl.textContent = pat.scope[state.lang];
  }

  // Update simulator readouts and status badge
  let request3DRender = () => {};
  function updateSimReadouts() {
    const m = computeMetrics(state.hs, state.tp);
    const valHs = document.getElementById('val-hs');
    const valTp = document.getElementById('val-tp');
    const outKw = document.getElementById('out-kw');
    const outLcoe = document.getElementById('out-lcoe');
    const outCo2 = document.getElementById('out-co2');
    const badge = document.getElementById('sea-mode-badge');

    if (valHs) valHs.textContent = `${state.hs.toFixed(1)} m`;
    if (valTp) valTp.textContent = `${state.tp.toFixed(1)} s`;
    if (outKw) outKw.innerHTML = `${formatInt(m.kw)} <small>kW</small>`;
    if (outLcoe) outLcoe.innerHTML = `$${m.lcoe} <small>/MWh</small>`;
    if (outCo2) outCo2.innerHTML = `${formatInt(m.co2Tons)} <small>${t('unitTonsYr')}</small>`;

    if (badge) {
      const modeMap = {
        calm: 'modeCalm',
        nominal: 'modeNominal',
        rated: 'modeRated',
        storm: 'modeStorm'
      };
      badge.textContent = t(modeMap[m.mode]);
      badge.classList.toggle('is-storm', m.mode === 'storm');
    }

    redrawChart();
    request3DRender();
  }

  // Interactive Three.js 3D Wave Energy Converter
  function initWave3D() {
    const stage = document.getElementById('wec-stage');
    const canvas = document.getElementById('wec-canvas');
    const fallback = document.getElementById('wec-fallback');
    if (!stage || !canvas) return;

    const showFallback = () => {
      canvas.hidden = true;
      if (fallback) fallback.hidden = false;
    };

    if (typeof window.THREE === 'undefined') {
      showFallback();
      return;
    }

    const THREE = window.THREE;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
    } catch (_) {
      showFallback();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x051522, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      showFallback();
    });

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x051522);
    scene.fog = new THREE.FogExp2(0x051522, 0.046);

    const camera = new THREE.PerspectiveCamera(36, 1.5, 0.1, 100);

    // Lighting tailored for deep navy + warm bronze-gold hardware
    const hemiLight = new THREE.HemisphereLight(0xb9e2f7, 0x051522, 1.05);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf6ce97, 1.85);
    keyLight.position.set(7, 11, 8);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x57b2d8, 1.35);
    rimLight.position.set(-9, 5, -7);
    scene.add(rimLight);

    const ptoLight = new THREE.PointLight(0xd49446, 2.2, 6);
    ptoLight.position.set(0, 0.1, 0);

    // Ocean wave mesh (oversized so horizon dissolves seamlessly into fog)
    const SEG = 72;
    const SIZE = 48;
    const waveGeo = new THREE.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    waveGeo.rotateX(-Math.PI / 2);

    const posAttr = waveGeo.attributes.position;
    const vertCount = posAttr.count;
    const baseXZ = new Float32Array(vertCount * 2);
    const colors = new Float32Array(vertCount * 3);
    for (let i = 0; i < vertCount; i++) {
      baseXZ[i * 2] = posAttr.getX(i);
      baseXZ[i * 2 + 1] = posAttr.getZ(i);
    }
    waveGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const waveMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.34,
      metalness: 0.18,
      flatShading: false,
      transparent: true,
      opacity: 0.92
    });
    const waveMesh = new THREE.Mesh(waveGeo, waveMat);
    scene.add(waveMesh);

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x4fa6cc,
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });
    const wireMesh = new THREE.Mesh(waveGeo, wireMat);
    wireMesh.position.y = 0.015;
    wireMesh.visible = state.wireframe;
    scene.add(wireMesh);

    // Floating Nereid WEC-750 Turbine Buoy Assembly
    const buoyRig = new THREE.Group();
    scene.add(buoyRig);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x26526f,
      metalness: 0.64,
      roughness: 0.28
    });
    const darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x123044,
      metalness: 0.6,
      roughness: 0.38
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xd49446,
      metalness: 0.82,
      roughness: 0.24
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x6ec3e6,
      transparent: true,
      opacity: 0.22,
      roughness: 0.12,
      metalness: 0.1,
      side: THREE.DoubleSide
    });
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xffc677,
      emissive: 0xd49446,
      emissiveIntensity: 1.5,
      roughness: 0.2
    });

    // Central spar column (upper + lower)
    const upperMast = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.35, 24), steelMat);
    upperMast.position.y = 1.65;
    buoyRig.add(upperMast);

    // Top telemetry dome + navigation beacon
    const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 12, 28), bronzeMat);
    capRing.rotation.x = Math.PI / 2;
    capRing.position.y = 2.3;
    buoyRig.add(capRing);

    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), beaconMat);
    beacon.position.y = 2.45;
    buoyRig.add(beacon);

    // Cutaway PTO chamber housing
    const ptoGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 1.85, 28, 1, true), glassMat);
    ptoGlass.position.y = 0.08;
    buoyRig.add(ptoGlass);

    const ptoSolidShell = new THREE.Mesh(new THREE.CylinderGeometry(0.53, 0.53, 1.85, 28), steelMat);
    ptoSolidShell.position.y = 0.08;
    ptoSolidShell.visible = !state.cutaway;
    buoyRig.add(ptoSolidShell);

    // Internal Direct-Drive Rotor + Turbine Blades (spins with kW output)
    const rotorGroup = new THREE.Group();
    rotorGroup.position.y = 0.08;
    const rotorCore = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.65, 20), bronzeMat);
    rotorGroup.add(rotorCore);

    for (let i = 0; i < 5; i++) {
      const ringY = -0.58 + i * 0.29;
      const statorDisk = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.032, 10, 24), bronzeMat);
      statorDisk.rotation.x = Math.PI / 2;
      statorDisk.position.y = ringY;
      rotorGroup.add(statorDisk);

      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.06, 0.08), bronzeMat);
        const angle = (b / 4) * Math.PI * 2 + i * 0.45;
        blade.position.set(Math.cos(angle) * 0.22, ringY, Math.sin(angle) * 0.22);
        blade.rotation.y = -angle;
        blade.rotation.z = 0.35;
        rotorGroup.add(blade);
      }
    }
    rotorGroup.add(ptoLight);
    buoyRig.add(rotorGroup);

    // Outer Hydrodynamic Toroidal Float (heaves relative to spar)
    const floatGroup = new THREE.Group();
    const floatTorus = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.38, 22, 48), steelMat);
    floatTorus.rotation.x = Math.PI / 2;
    floatGroup.add(floatTorus);

    const floatTrim = new THREE.Mesh(new THREE.TorusGeometry(1.53, 0.055, 12, 48), bronzeMat);
    floatTrim.rotation.x = Math.PI / 2;
    floatTrim.position.y = 0.08;
    floatGroup.add(floatTrim);

    // 4 radial strut arms connecting float collar
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.12, 0.14), darkSteelMat);
      strut.position.set(Math.cos(a) * 0.78, 0.22, Math.sin(a) * 0.78);
      strut.rotation.y = -a;
      floatGroup.add(strut);
    }
    buoyRig.add(floatGroup);

    // Lower submerged spar & hexagonal heave-damping plate
    const lowerSpar = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 1.9, 24), darkSteelMat);
    lowerSpar.position.y = -1.78;
    buoyRig.add(lowerSpar);

    const heavePlate = new THREE.Mesh(new THREE.CylinderGeometry(1.68, 1.68, 0.12, 6), darkSteelMat);
    heavePlate.position.y = -2.68;
    buoyRig.add(heavePlate);

    const heaveRim = new THREE.Mesh(new THREE.TorusGeometry(1.66, 0.04, 8, 6), bronzeMat);
    heaveRim.rotation.x = Math.PI / 2;
    heaveRim.position.y = -2.62;
    buoyRig.add(heaveRim);

    // 3 subtle catenary mooring lines
    const lineMat = new THREE.LineBasicMaterial({ color: 0x4fa6cc, transparent: true, opacity: 0.38 });
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(Math.cos(a) * 1.45, -2.68, Math.sin(a) * 1.45),
        new THREE.Vector3(Math.cos(a) * 3.8, -4.3, Math.sin(a) * 3.8),
        new THREE.Vector3(Math.cos(a) * 7.2, -5.8, Math.sin(a) * 7.2)
      );
      const pts = curve.getPoints(18);
      const lGeo = new THREE.BufferGeometry().setFromPoints(pts);
      buoyRig.add(new THREE.Line(lGeo, lineMat));
    }

    // Analytical wave elevation helper
    function sampleWave(x, z, t, amp, k, omega) {
      const w1 = Math.sin(x * k + z * (k * 0.35) - t * omega);
      const w2 = 0.38 * Math.sin(x * (k * 1.45) - z * (k * 0.92) - t * (omega * 1.24) + 1.1);
      const w3 = 0.2 * Math.cos(z * (k * 1.7) - t * (omega * 0.85) + 2.4);
      return amp * (w1 + w2 + w3) * 0.68;
    }

    // Orbit camera state
    const defaultOrbit = { theta: 0.68, phi: 1.14, radius: 9.2 };
    const orbit = { ...defaultOrbit };
    let vTheta = 0;
    let vPhi = 0;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastInputAt = performance.now();

    function updateCamera() {
      const sinPhi = Math.sin(orbit.phi);
      camera.position.set(
        orbit.radius * sinPhi * Math.sin(orbit.theta),
        orbit.radius * Math.cos(orbit.phi) + 0.45,
        orbit.radius * sinPhi * Math.cos(orbit.theta)
      );
      camera.lookAt(0, 0.15, 0);
    }

    function resize() {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      updateCamera();
      renderFrame(simTime);
    }

    // Drag-orbit pointer handlers
    stage.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      vTheta = 0;
      vPhi = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      lastInputAt = performance.now();
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      const dTheta = -dx * 0.0072;
      const dPhi = e.pointerType === 'touch' ? 0 : -dy * 0.0052;
      orbit.theta += dTheta;
      orbit.phi = Math.max(0.45, Math.min(1.48, orbit.phi + dPhi));
      vTheta = vTheta * 0.6 + dTheta * 0.4;
      vPhi = vPhi * 0.6 + dPhi * 0.4;
      lastInputAt = performance.now();
      if (reducedMotion) renderFrame(simTime);
    });

    const endDrag = () => {
      dragging = false;
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    // Keyboard orbit support
    stage.addEventListener('keydown', (e) => {
      const step = 0.16;
      if (e.key === 'ArrowLeft') orbit.theta -= step;
      else if (e.key === 'ArrowRight') orbit.theta += step;
      else if (e.key === 'ArrowUp') orbit.phi = Math.max(0.45, orbit.phi - step * 0.6);
      else if (e.key === 'ArrowDown') orbit.phi = Math.min(1.48, orbit.phi + step * 0.6);
      else return;
      e.preventDefault();
      lastInputAt = performance.now();
      renderFrame(simTime);
    });

    // View buttons
    const btnCutaway = document.getElementById('btn-cutaway');
    const btnWire = document.getElementById('btn-wireframe');
    const btnReset = document.getElementById('btn-reset-cam');

    if (btnCutaway) {
      btnCutaway.addEventListener('click', () => {
        state.cutaway = !state.cutaway;
        btnCutaway.classList.toggle('is-active', state.cutaway);
        btnCutaway.setAttribute('aria-pressed', String(state.cutaway));
        ptoSolidShell.visible = !state.cutaway;
        ptoGlass.visible = state.cutaway;
        if (reducedMotion) renderFrame(simTime);
      });
    }

    if (btnWire) {
      btnWire.addEventListener('click', () => {
        state.wireframe = !state.wireframe;
        btnWire.classList.toggle('is-active', state.wireframe);
        btnWire.setAttribute('aria-pressed', String(state.wireframe));
        wireMesh.visible = state.wireframe;
        if (reducedMotion) renderFrame(simTime);
      });
    }

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        orbit.theta = defaultOrbit.theta;
        orbit.phi = defaultOrbit.phi;
        orbit.radius = defaultOrbit.radius;
        vTheta = 0;
        vPhi = 0;
        renderFrame(simTime);
      });
    }

    let simTime = 1.4;
    let submergeCurrent = 0;
    let visible = true;
    let rafId = 0;
    let prevNow = performance.now();

    function renderFrame(tVal) {
      const amp = 0.24 + (state.hs / 6.0) * 0.92;
      const k = Math.max(0.24, Math.min(0.68, 3.6 / state.tp));
      const omega = (2 * Math.PI) / Math.max(3.6, state.tp * 0.55);

      const pos = waveGeo.attributes.position;
      const col = waveGeo.attributes.color;

      for (let i = 0; i < vertCount; i++) {
        const x = baseXZ[i * 2];
        const z = baseXZ[i * 2 + 1];
        const y = sampleWave(x, z, tVal, amp, k, omega);
        pos.setY(i, y);

        // Ocean navy trough -> pelagic teal-blue slope -> subtle seafoam crest
        const norm = Math.max(0, Math.min(1, (y + amp) / (2 * amp + 0.001)));
        const r = 0.02 + norm * 0.14 + Math.pow(norm, 4) * 0.18;
        const g = 0.10 + norm * 0.28 + Math.pow(norm, 4) * 0.22;
        const b = 0.17 + norm * 0.36 + Math.pow(norm, 4) * 0.20;
        col.setXYZ(i, r, g, b);
      }
      pos.needsUpdate = true;
      col.needsUpdate = true;
      waveGeo.computeVertexNormals();

      // Buoy physical coupling to wave surface at (0,0)
      const hCenter = sampleWave(0, 0, tVal, amp, k, omega);
      const hDx = sampleWave(0.6, 0, tVal, amp, k, omega) - sampleWave(-0.6, 0, tVal, amp, k, omega);
      const hDz = sampleWave(0, 0.6, tVal, amp, k, omega) - sampleWave(0, -0.6, tVal, amp, k, omega);

      const isStorm = state.hs > 5.2;
      const targetSubmerge = isStorm ? -0.95 : 0;
      submergeCurrent += (targetSubmerge - submergeCurrent) * (reducedMotion ? 1 : 0.08);

      buoyRig.position.y = hCenter * 0.58 + submergeCurrent;
      buoyRig.rotation.z = -hDx * 0.22;
      buoyRig.rotation.x = hDz * 0.22;

      // Relative stroke of torus float along the vertical spar
      floatGroup.position.y = hCenter * 0.36;

      // Turbine RPM scales with real-time power output
      const metrics = computeMetrics(state.hs, state.tp);
      if (!reducedMotion) {
        rotorGroup.rotation.y += 0.025 + (metrics.kw / 750) * 0.14;
      }

      ptoLight.intensity = 1.1 + (metrics.kw / 750) * 2.4;
      beaconMat.emissiveIntensity = isStorm ? 2.4 : 1.1 + Math.sin(tVal * 3.2) * 0.5;

      updateCamera();
      renderer.render(scene, camera);
    }

    request3DRender = () => {
      if (reducedMotion || !rafId) renderFrame(simTime);
    };

    function loop(now) {
      rafId = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) / 1000));
      prevNow = now;

      if (!reducedMotion) {
        simTime += dt;
        if (!dragging) {
          if (Math.abs(vTheta) > 0.0002 || Math.abs(vPhi) > 0.0002) {
            orbit.theta += vTheta;
            orbit.phi = Math.max(0.45, Math.min(1.48, orbit.phi + vPhi));
            vTheta *= 0.92;
            vPhi *= 0.92;
          } else if (now - lastInputAt > 2400) {
            orbit.theta += dt * 0.11;
          }
        }
      }

      renderFrame(simTime);
      if (visible && !reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    }

    const ro = new ResizeObserver(resize);
    ro.observe(stage);

    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !rafId && !reducedMotion) {
        prevNow = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    });
    io.observe(stage);

    resize();
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }
  }

  // Interactive High-DPI Canvas Power-Curve Chart
  function initPowerChart() {
    const canvas = document.getElementById('power-chart');
    const tooltip = document.getElementById('chart-tooltip');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let hoverHs = null;
    const pad = { top: 24, right: 24, bottom: 44, left: 56 };
    const minHs = 0.5;
    const maxHs = 6.0;
    const maxKw = 820;

    function xForHs(hs, w) {
      return pad.left + ((hs - minHs) / (maxHs - minHs)) * (w - pad.left - pad.right);
    }

    function yForKw(kw, h) {
      return h - pad.bottom - (kw / maxKw) * (h - pad.top - pad.bottom);
    }

    function draw() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const W = rect.width;
      const H = rect.height;
      ctx.clearRect(0, 0, W, H);

      // Storm curtailment zone (> 5.2 m)
      const stormX = xForHs(5.2, W);
      ctx.fillStyle = 'rgba(224, 122, 95, 0.11)';
      ctx.fillRect(stormX, pad.top, W - pad.right - stormX, H - pad.top - pad.bottom);
      ctx.strokeStyle = 'rgba(224, 122, 95, 0.45)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(stormX, pad.top);
      ctx.lineTo(stormX, H - pad.bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = 'rgba(242, 160, 137, 0.85)';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(t('stormZoneText'), (stormX + W - pad.right) / 2, pad.top + 16);

      // Horizontal grid & Y labels
      ctx.strokeStyle = 'rgba(241, 246, 250, 0.08)';
      ctx.lineWidth = 1;
      ctx.fillStyle = 'rgba(241, 246, 250, 0.5)';
      ctx.font = '400 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      [0, 250, 500, 750].forEach((kwVal) => {
        const y = yForKw(kwVal, H);
        ctx.beginPath();
        ctx.moveTo(pad.left, y);
        ctx.lineTo(W - pad.right, y);
        ctx.stroke();
        ctx.fillText(String(kwVal), pad.left - 10, y + 4);
      });

      // X labels
      ctx.textAlign = 'center';
      [1, 2, 3, 4, 5, 6].forEach((hsVal) => {
        const x = xForHs(hsVal, W);
        ctx.fillStyle = 'rgba(241, 246, 250, 0.5)';
        ctx.fillText(`${hsVal}m`, x, H - pad.bottom + 18);
      });

      // Axis caption
      ctx.fillStyle = 'rgba(241, 246, 250, 0.42)';
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.fillText(t('axisHs'), (pad.left + W - pad.right) / 2, H - 8);

      // Draw reference curves first (6.0s, 8.5s, 11.0s)
      const periods = [6.0, 8.5, 11.0];
      periods.forEach((tp) => {
        if (Math.abs(tp - state.curveTp) < 0.05) return;
        ctx.beginPath();
        for (let hs = minHs; hs <= maxHs + 0.01; hs += 0.08) {
          const m = computeMetrics(hs, tp);
          const x = xForHs(hs, W);
          const y = yForKw(m.kw, H);
          if (hs === minHs) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = 'rgba(79, 166, 204, 0.25)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      // Active bronze-gold curve + area fill
      ctx.beginPath();
      let firstX = xForHs(minHs, W);
      for (let hs = minHs; hs <= maxHs + 0.01; hs += 0.06) {
        const m = computeMetrics(hs, state.curveTp);
        const x = xForHs(hs, W);
        const y = yForKw(m.kw, H);
        if (hs === minHs) {
          firstX = x;
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.strokeStyle = '#D49446';
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Gradient fill under active curve
      ctx.lineTo(xForHs(maxHs, W), H - pad.bottom);
      ctx.lineTo(firstX, H - pad.bottom);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, pad.top, 0, H - pad.bottom);
      grad.addColorStop(0, 'rgba(212, 148, 70, 0.26)');
      grad.addColorStop(1, 'rgba(212, 148, 70, 0.01)');
      ctx.fillStyle = grad;
      ctx.fill();

      // Synced 3D simulator live point
      const simM = computeMetrics(state.hs, state.tp);
      const sx = xForHs(state.hs, W);
      const sy = yForKw(simM.kw, H);
      ctx.beginPath();
      ctx.arc(sx, sy, 9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(212, 148, 70, 0.24)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(sx, sy, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#F1F6FA';
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = '#D49446';
      ctx.stroke();

      // Hover crosshair
      if (hoverHs !== null) {
        const hm = computeMetrics(hoverHs, state.curveTp);
        const hx = xForHs(hoverHs, W);
        const hy = yForKw(hm.kw, H);

        ctx.strokeStyle = 'rgba(241, 246, 250, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(hx, pad.top);
        ctx.lineTo(hx, H - pad.bottom);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#D49446';
        ctx.fill();
        ctx.strokeStyle = '#061826';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    redrawChart = draw;

    const handlePointer = (clientX) => {
      const rect = canvas.getBoundingClientRect();
      const relX = clientX - rect.left;
      const ratio = (relX - pad.left) / (rect.width - pad.left - pad.right);
      const hs = Math.max(minHs, Math.min(maxHs, minHs + ratio * (maxHs - minHs)));
      hoverHs = hs;

      const m = computeMetrics(hs, state.curveTp);
      if (tooltip) {
        tooltip.hidden = false;
        const ttHs = document.getElementById('tt-hs');
        const ttKw = document.getElementById('tt-kw');
        const ttEff = document.getElementById('tt-eff');
        const ttLcoe = document.getElementById('tt-lcoe');
        if (ttHs) ttHs.textContent = `${hs.toFixed(1)} m`;
        if (ttKw) ttKw.textContent = `${formatInt(m.kw)} kW`;
        if (ttEff) ttEff.textContent = `${m.effPct}%`;
        if (ttLcoe) ttLcoe.textContent = `$${m.lcoe}/MWh`;

        const placeRight = relX < rect.width * 0.56;
        tooltip.style.left = placeRight ? `${Math.min(rect.width - 180, Math.max(12, relX + 16))}px` : `${Math.max(12, relX - 182)}px`;
      }
      draw();
    };

    canvas.addEventListener('pointermove', (e) => handlePointer(e.clientX));
    canvas.addEventListener('pointerdown', (e) => handlePointer(e.clientX));
    canvas.addEventListener('pointerleave', () => {
      hoverHs = null;
      if (tooltip) tooltip.hidden = true;
      draw();
    });

    document.querySelectorAll('.period-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.curveTp = parseFloat(btn.dataset.curveTp) || 8.5;
        document.querySelectorAll('.period-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
        draw();
      });
    });

    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    draw();
  }

  // Bind UI controls, header scroll, mobile drawer, modal, scroll reveals
  function initUI() {
    // Sticky header glass transition
    const header = document.getElementById('site-header');
    const onScroll = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Simulator sliders & presets
    const sliderHs = document.getElementById('slider-hs');
    const sliderTp = document.getElementById('slider-tp');
    const presetBtns = document.querySelectorAll('.preset-pill');

    const syncPresetActive = () => {
      presetBtns.forEach((btn) => {
        const match =
          Math.abs(parseFloat(btn.dataset.hs) - state.hs) < 0.05 &&
          Math.abs(parseFloat(btn.dataset.tp) - state.tp) < 0.05;
        btn.classList.toggle('is-active', match);
      });
    };

    if (sliderHs) {
      sliderHs.addEventListener('input', () => {
        state.hs = parseFloat(sliderHs.value);
        syncPresetActive();
        updateSimReadouts();
      });
    }

    if (sliderTp) {
      sliderTp.addEventListener('input', () => {
        state.tp = parseFloat(sliderTp.value);
        syncPresetActive();
        updateSimReadouts();
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.hs = parseFloat(btn.dataset.hs);
        state.tp = parseFloat(btn.dataset.tp);
        if (sliderHs) sliderHs.value = String(state.hs);
        if (sliderTp) sliderTp.value = String(state.tp);
        syncPresetActive();
        updateSimReadouts();
      });
    });

    // Subsystem tabs
    document.querySelectorAll('.arch-tab').forEach((tab) => {
      tab.addEventListener('click', () => renderSubsystem(tab.dataset.sub));
    });

    // Patent timeline nodes
    document.querySelectorAll('.tl-node').forEach((node) => {
      node.addEventListener('click', () => renderPatent(Number(node.dataset.patent)));
    });

    // Mobile drawer
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const closeDrawer = () => {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
      document.body.style.overflow = '';
    };

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const open = menuToggle.getAttribute('aria-expanded') === 'true';
        if (open) closeDrawer();
        else {
          menuToggle.setAttribute('aria-expanded', 'true');
          mobileDrawer.hidden = false;
          document.body.style.overflow = 'hidden';
        }
      });

      mobileDrawer.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', closeDrawer);
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 1120) closeDrawer();
      });
    }

    // Data Room Modal Drawer
    const modal = document.getElementById('dataroom-modal');
    const modalClose = document.getElementById('modal-close');
    const modalDoneBtn = document.getElementById('modal-done-btn');
    const form = document.getElementById('dataroom-form');
    const formErr = document.getElementById('form-error');
    const successBox = document.getElementById('modal-success');
    const refCodeEl = document.getElementById('success-ref-code');
    let lastFocus = null;

    const openModal = (presetDoc) => {
      if (!modal) return;
      lastFocus = document.activeElement;
      if (form) form.hidden = false;
      if (successBox) successBox.hidden = true;
      if (formErr) formErr.hidden = true;
      if (presetDoc === 'patents') {
        const patChk = document.getElementById('doc-patents');
        if (patChk) patChk.checked = true;
      }
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      const firstInput = modal.querySelector('input');
      if (firstInput) firstInput.focus();
    };

    const closeModal = () => {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };

    document.querySelectorAll('[data-open-modal="dataroom"]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.presetDoc));
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
      }
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (form.elements.name?.value || '').trim();
        const email = (form.elements.email?.value || '').trim();
        const org = (form.elements.org?.value || '').trim();
        const nda = document.getElementById('inv-nda')?.checked;
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailOk || !org || !nda) {
          if (formErr) {
            formErr.textContent = t('errRequired');
            formErr.hidden = false;
          }
          return;
        }

        if (formErr) formErr.hidden = true;
        const hash = Math.abs(
          (name.length * 733 + email.length * 197 + org.length * 419 + 4129) % 9000
        ) + 1000;
        if (refCodeEl) refCodeEl.textContent = `NRD-2026-${hash}`;
        form.hidden = true;
        if (successBox) successBox.hidden = false;
      });
    }
  }

  // Boot
  document.addEventListener('DOMContentLoaded', () => {
    let initialLang = 'ru';
    try {
      const saved = window.localStorage.getItem('nereid_lang');
      if (saved && TRANSLATIONS[saved]) initialLang = saved;
    } catch (_) {
      // ignore
    }

    initUI();
    initPowerChart();
    initWave3D();
    applyLanguage(initialLang);
  });
})();
