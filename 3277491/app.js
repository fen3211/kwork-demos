(() => {
  'use strict';

  /* ==========================================================================
     1. MULTILINGUAL DICTIONARY (RU / EN / DE)
     ========================================================================== */
  const I18N = {
    ru: {
      pageTitle: 'NEREID Energy — Инвестиционная презентация волновой энергетики WEC-750',
      skip: 'Перейти к содержанию',
      navOverview: 'Обзор',
      navSimulator: 'Симулятор',
      navArchitecture: 'Инженерия',
      navPatents: 'Патенты',
      navInvestors: 'Инвесторам',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Запросить Data Room',
      ctaOpenDataRoom: 'Запросить доступ к Data Room',
      heroTitle1: 'Волновая энергия',
      heroTitle2: 'промышленного',
      heroTitle3: 'масштаба',
      backingLabel: 'При поддержке европейских морских институтов',
      heroBlurbPre: 'Модульный преобразователь WEC-750 даёт',
      heroBlurbAccent1: 'базовую генерацию без выбросов',
      heroBlurbMid: ', снижает LCOE до',
      heroBlurbAccent2: '$48/МВт·ч',
      heroBlurbPost: 'и автоматически уходит под волну в шторм.',
      heroScroll: 'Изучить технологию',
      metricsHeading: 'Автономные морские модули, превращающие волнение океана в предсказуемую генерацию для энергосети.',
      metricsLocation: 'Полигон Северного моря · TRL 6',
      metricsStage: 'Раунд Series A',
      metricsCopy: 'Прямой электромагнитный линейный привод исключает редукторы и гидравлику, снижает число изнашиваемых узлов на 68% и обеспечивает стабильный профиль выработки там, где солнечная и ветровая генерация прерывисты.',
      m1Unit: '(кВт)',
      m1Label: 'Номинальная мощность модуля',
      m2Unit: '(/МВт·ч)',
      m2Label: 'Проектный LCOE на парке 100 МВт',
      m3Unit: '(КИУМ)',
      m3Label: 'Коэффициент использования · Северное море',
      m4Unit: '(PCT / EPO)',
      m4Label: 'Выданных и поданных патентов',
      simTitle: 'Симулятор выработки и LCOE',
      simLede: 'Выберите акваторию или задайте значимую высоту (Hs) и период волны (Tp) для расчёта мгновенной генерации, экономики парка 100 МВт и порога штормового погружения.',
      tabCurve: 'Кривая мощности',
      tabSchematic: 'Инженерная схема',
      presetLabel: 'Акватория / режим волнения',
      presetBaltic: 'Балтика',
      presetNorthSea: 'Северное море',
      presetAtlantic: 'Атлантика',
      presetStorm: 'Шторм',
      hsLabel: 'Значимая высота волны (Hs)',
      tpLabel: 'Пиковый период волны (Tp)',
      stormThreshold: '5.2 m · Порог шторма',
      stormNotice: 'Активен режим штормового погружения: при Hs > 5.2 m буй опускается на −14 м ниже зоны обрушения гребней.',
      curveTitle: 'Кривая мощности WEC-750 · кВт / Hs (m)',
      schematicTitle: 'Гидродинамический разрез WEC-750 · живой цикл',
      schematicHint: 'Линейный генератор прямого привода синхронизирован с ползунками Hs и Tp.',
      schematicStormHint: 'Балластный контур удерживает модуль на глубине −14 м: нагрузка на корпус снижена на 92%.',
      legendActive: 'Активная кривая',
      legendPoint: 'Рабочая точка',
      legendStorm: 'Штормовое погружение (>5.2 m)',
      kpiPowerLabel: 'Мгновенная мощность',
      kpiLcoeLabel: 'Расчётный LCOE (100 МВт)',
      kpiCo2Label: 'Снижение CO₂ / год',
      kpiStateLabel: 'Режим работы',
      modeNominal: 'Генерация',
      modeRated: 'Номинал',
      modeStorm: 'Погружение',
      chartStormTag: 'ШТОРМ > 5.2m',
      chartXAxis: 'Высота волны Hs (m)',
      chartYAxis: 'Мощность (kW)',
      schematicSeaLevel: 'УРОВЕНЬ МОРЯ 0.0m',
      schematicSubmerged: 'ПОГРУЖЕНИЕ −14.0m',
      schematicSeabed: 'МОРСКОЕ ДНО · 35–140m',
      schematicPtoTag: 'PTO · NdFeB',
      schematicMooringTag: '3-ТОЧ. ЯКОРЬ',
      schematicHvdcTag: '33 kV HVDC',
      engTitle: 'Без редукторов. Без гидравлики. Прямое преобразование.',
      engLede: 'Отказ от механических передач и маслонаполненных контуров сокращает количество изнашиваемых узлов на 68% и выводит межсервисный интервал на 5 лет.',
      subPtoTitle: 'Линейный генератор прямого привода',
      subPtoDesc: 'Магнитный транслятор NdFeB внутри герметичной титановой капсулы. КПД преобразования 86.4%.',
      subPtoCaption: 'Прямое электромагнитное демпфирование подстраивает резонансную частоту поплавка под период набегающей волны без механической коробки передач.',
      subStormTitle: 'Автономное штормовое погружение',
      subStormDesc: 'При Hs > 5.2 м балластный контур опускает буй на −14 м за 110 секунд, снимая 92% ударной нагрузки.',
      subStormCaption: 'На глубине −14 м орбитальная скорость частиц воды падает более чем на порядок, гарантируя сохранность узлов в 50-летний шторм Hs 14.5 м.',
      subMooringTitle: 'Трёхточечное упругое заякоривание',
      subMooringDesc: 'Глубины установки 35–140 м, монтаж стандартным судном AHTS без специализированных крановых барж.',
      subMooringCaption: 'Эластомерные демпферы швартовных линий исключают рывковые нагрузки и снижают капитальные затраты на морской монтаж на 38%.',
      subGridTitle: 'Сетевой инвертор Grid-Forming HVDC',
      subGridDesc: 'Буфер суперконденсаторов сглаживает межволновую пульсацию и выдаёт стабильную синусоиду 33 кВ AC / HVDC.',
      subGridCaption: 'Быстроразъёмная подводная муфта 33 кВ позволяет подключать модули WEC-750 в кластеры по 10–100 МВт с единой береговой подстанцией.',
      specColCode: 'Код',
      specColParam: 'Инженерный параметр',
      specColVal: 'Значение WEC-750',
      specColStd: 'Стандарт / Проверка',
      specRow1Name: 'Номинальная / пиковая мощность модуля',
      specRow1Std: 'IEC TS 62600-100',
      specRow2Name: 'Диаметр поплавка и полная осадка',
      specRow2Std: 'DNV-OS-C101',
      specRow3Name: 'Рабочий диапазон волнения (Hs / Tp)',
      specRow3Std: 'Испытания · Северное море',
      specRow4Name: 'Порог штормового погружения / расчётный шторм',
      specRow4Std: 'DNV-OS-E301',
      specRow5Name: 'Проектный ресурс / межсервисный интервал',
      specRow5Std: 'ISO 19901-7',
      specRow6Name: 'Капитальные затраты (CapEx на парке 100 МВт)',
      specRow6Std: 'Независимый аудит LCOE',
      patTitle: 'Патентный портфель PCT / EPO',
      patLede: 'Ключевые узлы прямого линейного генератора, предиктивного погружения и морского подключения защищены международными патентами и верифицированы DNV.',
      filterAll: 'Все (5)',
      filterGranted: 'Выданы',
      filterPhase: 'Нац. фаза / Аудит',
      patColId: 'Номер заявки',
      patColJuris: 'Юрисдикция',
      patColYear: 'Год',
      patColScope: 'Объект защиты',
      patColStatus: 'Статус',
      pat1Scope: 'Герметичный линейный электромагнитный генератор с адаптивным демпфированием',
      pat2Scope: 'Алгоритм предиктивного штормового погружения поплавкового преобразователя',
      pat3Scope: 'Композитный узел упругого трёхточечного заякоривания и подводный разъём 33 кВ',
      pat4Scope: 'Национальные фазы США и Великобритании: модуль сглаживания HVDC для массивов 10–100 МВт',
      pat5Scope: 'Независимая верификация усталостной прочности корпуса и протоколов морских испытаний',
      statusGranted: 'Выдан',
      statusPublished: 'Позитивный ISR',
      statusPhase: 'Нац. фаза',
      statusVerified: 'Верифицирован',
      invTitle: '€14.5M для развёртывания пилотного парка 10 МВт',
      invLede: 'Подтверждённое софинансирование от европейских климатических грантов покрывает 34% бюджета пилота. Доступ к финансовой модели, отчётам DNV и полному патентному досье открывается по NDA.',
      allocLabel: 'Распределение капитала раунда',
      alloc1: 'Производство и морской монтаж 10 МВт',
      alloc2: 'Сертификация DNV и сетевое подключение',
      alloc3: 'R&D и телеметрия линейного генератора',
      alloc4: 'Патентная защита и коммерциализация',
      irRoundLabel: 'Целевой объём раунда',
      irRoundNote: '(34% EU-гранты)',
      irMinLabel: 'Минимальный чек',
      irHorizonLabel: 'Коммерческий массив 100 МВт',
      irContactLabel: 'Отдел по работе с инвесторами',
      irNdaNote: 'Финансовая модель LCOE, отчёты испытаний DNV и реестр PCT/EPO предоставляются после подтверждения NDA.',
      footerAddr: 'Kiel Offshore Hub · Germany · 54°19\'N 10°08\'E',
      footerDisclaimer: 'Информация предназначена исключительно для квалифицированных инвесторов и не является публичной офертой.',
      drawerKicker: 'Investor Relations · NDA',
      drawerTitle: 'Доступ к Investor Data Room',
      formNameLabel: 'Имя и фамилия',
      formNamePlaceholder: 'Александр Волков',
      formEmailLabel: 'Корпоративный email',
      formEmailPlaceholder: 'a.volkov@fund.eu',
      formOrgLabel: 'Фонд / организация',
      formOrgPlaceholder: 'Nordic Infrastructure Partners',
      formProfileLabel: 'Профиль инвестора',
      profVc: 'Climate / Deep-Tech VC',
      profInfra: 'Инфраструктурный фонд / PE',
      profUtility: 'Энергетический стратег / Utility',
      profFo: 'Family Office',
      formDocsLabel: 'Запрашиваемый пакет документов',
      docModel: 'Финансовая модель и аудит LCOE (10–100 МВт)',
      docDnv: 'Отчёты морских испытаний и сертификация DNV',
      docIp: 'Полный реестр патентов PCT / EPO и FTO-отчёт',
      formNda: 'Подтверждаю статус квалифицированного инвестора и принимаю условия стандартного NDA Nereid Energy GmbH.',
      formSubmit: 'Отправить запрос на доступ',
      errRequired: 'Заполните имя, корректный корпоративный email и название организации.',
      errNda: 'Для открытия Investor Data Room необходимо подтвердить условия NDA.',
      successTitle: 'Запрос зарегистрирован',
      successText: 'Персональная ссылка на защищённый Data Room и экземпляр NDA направлены на ваш корпоративный адрес.',
      dossierLabel: 'Номер досье',
      successClose: 'Закрыть окно'
    },
    en: {
      pageTitle: 'NEREID Energy — WEC-750 Offshore Wave Energy Investor Presentation',
      skip: 'Skip to content',
      navOverview: 'Overview',
      navSimulator: 'Simulator',
      navArchitecture: 'Engineering',
      navPatents: 'Patents',
      navInvestors: 'Investors',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Request Data Room',
      ctaOpenDataRoom: 'Request Data Room Access',
      heroTitle1: 'Zero-Emission',
      heroTitle2: 'Baseload Wave',
      heroTitle3: 'Generation',
      backingLabel: 'Supported by European maritime & energy institutions',
      heroBlurbPre: 'Modular WEC-750 units deliver',
      heroBlurbAccent1: 'zero-emission baseload power',
      heroBlurbMid: ', drive LCOE down to',
      heroBlurbAccent2: '$48/MWh',
      heroBlurbPost: 'and autonomously submerge during extreme storms.',
      heroScroll: 'Explore technology',
      metricsHeading: 'Autonomous offshore converters turning ocean swell into predictable grid-scale power.',
      metricsLocation: 'North Sea Testbed · TRL 6',
      metricsStage: 'Series A Round',
      metricsCopy: 'Our sealed direct-drive linear electromagnetic generator eliminates gearboxes and hydraulic circuits, cutting wear parts by 68% and balancing intermittent wind and solar portfolios.',
      m1Unit: '(kW)',
      m1Label: 'Nominal module capacity',
      m2Unit: '(/MWh)',
      m2Label: 'Target LCOE at 100 MW array scale',
      m3Unit: '(CF)',
      m3Label: 'Capacity factor · North Sea',
      m4Unit: '(PCT / EPO)',
      m4Label: 'Granted & pending patent filings',
      simTitle: 'Wave Output & LCOE Simulator',
      simLede: 'Select a maritime basin or adjust significant wave height (Hs) and peak period (Tp) to model live unit output, 100 MW array economics, and storm submersion.',
      tabCurve: 'Power Curve',
      tabSchematic: 'Engineering Schematic',
      presetLabel: 'Maritime basin / sea state',
      presetBaltic: 'Baltic Sea',
      presetNorthSea: 'North Sea',
      presetAtlantic: 'North Atlantic',
      presetStorm: 'Storm Survival',
      hsLabel: 'Significant Wave Height (Hs)',
      tpLabel: 'Peak Wave Period (Tp)',
      stormThreshold: '5.2 m · Storm threshold',
      stormNotice: 'Storm submersion active: above Hs 5.2 m the buoy descends to −14 m below breaking crests.',
      curveTitle: 'WEC-750 Power Curve · kW vs Hs (m)',
      schematicTitle: 'WEC-750 Hydrodynamic Cross-Section · Live Cycle',
      schematicHint: 'Direct-drive linear translator synced live with Hs and Tp controls.',
      schematicStormHint: 'Ballast system holds unit at −14 m depth, shedding 92% of storm impact loads.',
      legendActive: 'Active period curve',
      legendPoint: 'Operating point',
      legendStorm: 'Storm submersion (>5.2 m)',
      kpiPowerLabel: 'Instantaneous Output',
      kpiLcoeLabel: 'Projected LCOE (100 MW)',
      kpiCo2Label: 'CO₂ Avoided / Year',
      kpiStateLabel: 'Operating State',
      modeNominal: 'Generating',
      modeRated: 'Rated Output',
      modeStorm: 'Submerged',
      chartStormTag: 'STORM > 5.2m',
      chartXAxis: 'Significant Wave Height Hs (m)',
      chartYAxis: 'Output (kW)',
      schematicSeaLevel: 'MEAN SEA LEVEL 0.0m',
      schematicSubmerged: 'SUBMERGED −14.0m',
      schematicSeabed: 'SEABED · 35–140m DEPTH',
      schematicPtoTag: 'PTO · NdFeB',
      schematicMooringTag: '3-PT MOORING',
      schematicHvdcTag: '33 kV HVDC',
      engTitle: 'No gearboxes. No hydraulics. Direct conversion.',
      engLede: 'Removing mechanical transmissions and oil-filled hydraulic loops cuts wear components by 68% and extends offshore maintenance intervals to 5 years.',
      subPtoTitle: 'Direct-Drive Linear Generator',
      subPtoDesc: 'NdFeB permanent-magnet translator inside a hermetically sealed titanium capsule. 86.4% conversion efficiency.',
      subPtoCaption: 'Adaptive electromagnetic damping tunes buoy resonance to incoming wave periods in real time without a mechanical gearbox.',
      subStormTitle: 'Autonomous Storm Submersion',
      subStormDesc: 'Above Hs 5.2 m the ballast winch lowers the buoy to −14 m in 110 seconds, cutting peak wave loads by 92%.',
      subStormCaption: 'At −14 m depth orbital water velocities drop by over an order of magnitude, preserving structural margins in a 50-year Hs 14.5 m storm.',
      subMooringTitle: '3-Point Elastic Mooring',
      subMooringDesc: 'Deployed in 35–140 m water depths using standard AHTS vessels without heavy-lift crane barges.',
      subMooringCaption: 'Elastomeric mooring dampers eliminate snap loads and lower offshore marine installation CapEx by 38%.',
      subGridTitle: 'Grid-Forming HVDC Inverter',
      subGridDesc: 'Onboard ultracapacitor buffer smooths wave-to-wave oscillation into utility-grade 33 kV AC / HVDC power.',
      subGridCaption: 'Wet-mate 33 kV subsea connectors link WEC-750 units into 10–100 MW clusters feeding a single onshore substation.',
      specColCode: 'Code',
      specColParam: 'Engineering Parameter',
      specColVal: 'WEC-750 Specification',
      specColStd: 'Standard / Verification',
      specRow1Name: 'Nominal / peak module output',
      specRow1Std: 'IEC TS 62600-100',
      specRow2Name: 'Float diameter and total draft',
      specRow2Std: 'DNV-OS-C101',
      specRow3Name: 'Operating wave envelope (Hs / Tp)',
      specRow3Std: 'North Sea Trials',
      specRow4Name: 'Storm submersion threshold / design storm',
      specRow4Std: 'DNV-OS-E301',
      specRow5Name: 'Design life / service interval',
      specRow5Std: 'ISO 19901-7',
      specRow6Name: 'Capital expenditure (100 MW array CapEx)',
      specRow6Std: 'Independent LCOE Audit',
      patTitle: 'PCT / EPO Patent Portfolio',
      patLede: 'Core architectures across the linear PTO, predictive storm submersion, and subsea interconnection are protected internationally and verified by DNV.',
      filterAll: 'All (5)',
      filterGranted: 'Granted',
      filterPhase: 'Nat. Phase / Audit',
      patColId: 'Filing ID',
      patColJuris: 'Jurisdiction',
      patColYear: 'Year',
      patColScope: 'Protected Scope',
      patColStatus: 'Status',
      pat1Scope: 'Hermetically sealed direct-drive linear electromagnetic generator with adaptive damping',
      pat2Scope: 'Predictive autonomous storm submersion control algorithm for point-absorber WEC',
      pat3Scope: 'Composite three-point elastic mooring assembly and 33 kV wet-mate subsea connector',
      pat4Scope: 'US & UK national phases: HVDC power smoothing module for 10–100 MW offshore arrays',
      pat5Scope: 'Independent hull fatigue life verification and North Sea trial validation protocols',
      statusGranted: 'Granted',
      statusPublished: 'Positive ISR',
      statusPhase: 'Nat. Phase',
      statusVerified: 'Verified',
      invTitle: '€14.5M to deploy the 10 MW pilot array',
      invLede: 'Committed European climate grants co-finance 34% of pilot CapEx. Full financial model, DNV sea-trial reports, and PCT/EPO dossier open under standard NDA.',
      allocLabel: 'Series A capital allocation',
      alloc1: '10 MW pilot manufacturing & offshore install',
      alloc2: 'DNV certification & grid interconnection',
      alloc3: 'Linear PTO R&D & offshore telemetry',
      alloc4: 'IP expansion & utility commercialization',
      irRoundLabel: 'Target round size',
      irRoundNote: '(34% EU grants)',
      irMinLabel: 'Minimum ticket',
      irHorizonLabel: '100 MW commercial array',
      irContactLabel: 'Investor relations desk',
      irNdaNote: 'LCOE financial model, DNV verification reports, and PCT/EPO patent registry unlock upon NDA confirmation.',
      footerAddr: 'Kiel Offshore Hub · Germany · 54°19\'N 10°08\'E',
      footerDisclaimer: 'For qualified institutional investors only. This presentation does not constitute a public securities offering.',
      drawerKicker: 'Investor Relations · NDA',
      drawerTitle: 'Investor Data Room Access',
      formNameLabel: 'Full name',
      formNamePlaceholder: 'Henrik Lindholm',
      formEmailLabel: 'Corporate email',
      formEmailPlaceholder: 'h.lindholm@fund.eu',
      formOrgLabel: 'Fund / institution',
      formOrgPlaceholder: 'Nordic Infrastructure Partners',
      formProfileLabel: 'Investor profile',
      profVc: 'Climate / Deep-Tech VC',
      profInfra: 'Infrastructure Fund / PE',
      profUtility: 'Strategic Utility / Energy',
      profFo: 'Family Office',
      formDocsLabel: 'Requested documentation',
      docModel: 'Financial model & LCOE audit (10–100 MW)',
      docDnv: 'Offshore trial telemetry & DNV certification',
      docIp: 'Complete PCT / EPO patent registry & FTO report',
      formNda: 'I confirm qualified investor status and accept the standard Nereid Energy GmbH NDA terms.',
      formSubmit: 'Submit access request',
      errRequired: 'Please enter your name, a valid corporate email, and organization.',
      errNda: 'NDA confirmation is required to unlock the Investor Data Room.',
      successTitle: 'Request registered',
      successText: 'A dedicated Data Room access link and countersigned NDA copy have been dispatched to your corporate email.',
      dossierLabel: 'Dossier ID',
      successClose: 'Close drawer'
    },
    de: {
      pageTitle: 'NEREID Energy — WEC-750 Wellenenergie Investorenpräsentation',
      skip: 'Zum Inhalt springen',
      navOverview: 'Überblick',
      navSimulator: 'Simulator',
      navArchitecture: 'Technik',
      navPatents: 'Patente',
      navInvestors: 'Investoren',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Data Room anfragen',
      ctaOpenDataRoom: 'Data-Room-Zugang anfragen',
      heroTitle1: 'Wellenenergie',
      heroTitle2: 'für das europäische',
      heroTitle3: 'Grundlastnetz',
      backingLabel: 'Unterstützt von europäischen Maritimen- & Energieinstitutionen',
      heroBlurbPre: 'Der modulare Konverter WEC-750 liefert',
      heroBlurbAccent1: 'emissionsfreie Grundlast',
      heroBlurbMid: ', senkt die LCOE auf',
      heroBlurbAccent2: '$48/MWh',
      heroBlurbPost: 'und taucht bei Sturm autonom ab.',
      heroScroll: 'Technologie entdecken',
      metricsHeading: 'Autonome Offshore-Module, die Meeresdünung in planbare Netzleistung verwandeln.',
      metricsLocation: 'Testfeld Nordsee · TRL 6',
      metricsStage: 'Series-A-Runde',
      metricsCopy: 'Unser gekapselter Direktantriebs-Lineargenerator verzichtet vollständig auf Getriebe und Hydraulik, reduziert Verschleißteile um 68% und stabilisiert Wind- und Solarportfolios.',
      m1Unit: '(kW)',
      m1Label: 'Nennleistung pro Modul',
      m2Unit: '(/MWh)',
      m2Label: 'Ziel-LCOE im 100-MW-Park',
      m3Unit: '(Nutzung)',
      m3Label: 'Kapazitätsfaktor · Nordsee',
      m4Unit: '(PCT / EPA)',
      m4Label: 'Erteilte & angemeldete Patente',
      simTitle: 'Ertrags- & LCOE-Simulator',
      simLede: 'Wählen Sie ein Seegebiet oder variieren Sie signifikante Wellenhöhe (Hs) und Periode (Tp) für Leistung, 100-MW-Ökonomie und Sturm-Abtauchmodus.',
      tabCurve: 'Leistungskurve',
      tabSchematic: 'Technik-Schnitt',
      presetLabel: 'Seegebiet / Seegang',
      presetBaltic: 'Ostsee',
      presetNorthSea: 'Nordsee',
      presetAtlantic: 'Nordatlantik',
      presetStorm: 'Sturmmodus',
      hsLabel: 'Signifikante Wellenhöhe (Hs)',
      tpLabel: 'Peak-Wellenperiode (Tp)',
      stormThreshold: '5.2 m · Sturmschwelle',
      stormNotice: 'Sturm-Abtauchmodus aktiv: Über Hs 5.2 m sinkt die Boje auf −14 m unter die brechenden Kämme.',
      curveTitle: 'WEC-750 Leistungskurve · kW / Hs (m)',
      schematicTitle: 'Hydrodynamischer Schnitt WEC-750 · Live-Zyklus',
      schematicHint: 'Direktantriebs-Lineargenerator live mit Hs- und Tp-Reglern gekoppelt.',
      schematicStormHint: 'Ballastsystem hält das Modul auf −14 m Tiefe: 92% geringere Spitzenlast.',
      legendActive: 'Aktive Kurve',
      legendPoint: 'Arbeitspunkt',
      legendStorm: 'Sturm-Abtauchen (>5.2 m)',
      kpiPowerLabel: 'Momentanleistung',
      kpiLcoeLabel: 'Ziel-LCOE (100 MW)',
      kpiCo2Label: 'CO₂-Einsparung / Jahr',
      kpiStateLabel: 'Betriebsmodus',
      modeNominal: 'Einspeisung',
      modeRated: 'Nennlast',
      modeStorm: 'Abgetaucht',
      chartStormTag: 'STURM > 5.2m',
      chartXAxis: 'Signifikante Wellenhöhe Hs (m)',
      chartYAxis: 'Leistung (kW)',
      schematicSeaLevel: 'MEERESSPIEGEL 0.0m',
      schematicSubmerged: 'ABGETAUCHT −14.0m',
      schematicSeabed: 'MEERESBODEN · 35–140m',
      schematicPtoTag: 'PTO · NdFeB',
      schematicMooringTag: '3-PKT. ANKER',
      schematicHvdcTag: '33 kV HVDC',
      engTitle: 'Ohne Getriebe. Ohne Hydraulik. Direkte Wandlung.',
      engLede: 'Der Verzicht auf mechanische Getriebe und ölgefüllte Hydraulik reduziert Verschleißteile um 68% und verlängert Wartungsintervalle auf 5 Jahre.',
      subPtoTitle: 'Direktantriebs-Lineargenerator',
      subPtoDesc: 'NdFeB-Permanentmagnet-Translator in hermetischer Titankapsel. Wirkungsgrad 86,4%.',
      subPtoCaption: 'Adaptive elektromagnetische Dämpfung stimmt die Eigenfrequenz ohne mechanisches Getriebe auf jede Wellenperiode ab.',
      subStormTitle: 'Autonomes Sturm-Abtauchen',
      subStormDesc: 'Ab Hs > 5,2 m senkt das Ballastsystem die Boje in 110 Sekunden auf −14 m ab und reduziert Stoßlasten um 92%.',
      subStormCaption: 'In −14 m Tiefe sinkt die Orbitalgeschwindigkeit um mehr als eine Größenordnung — sicher im 50-Jahres-Sturm Hs 14,5 m.',
      subMooringTitle: 'Elastische 3-Punkt-Verankerung',
      subMooringDesc: 'Wassertiefen 35–140 m, Installation per Standard-AHTS-Schiff ohne teure Schwimmkräne.',
      subMooringCaption: 'Elastomerdämpfer in den Ankerleinen verhindern Rucklasten und senken Installations-CapEx um 38%.',
      subGridTitle: 'Netzbildender HVDC-Umrichter',
      subGridDesc: 'Integrierter Superkondensator glättet Wellenpulse zu netzkonformen 33 kV AC / HVDC.',
      subGridCaption: 'Steckbare 33-kV-Unterwasserkupplungen verbinden WEC-750-Module zu Clustern von 10–100 MW.',
      specColCode: 'Code',
      specColParam: 'Technischer Parameter',
      specColVal: 'WEC-750 Spezifikation',
      specColStd: 'Norm / Prüfung',
      specRow1Name: 'Nenn- / Spitzenleistung pro Modul',
      specRow1Std: 'IEC TS 62600-100',
      specRow2Name: 'Schwimmerdurchmesser & Gesamttiefgang',
      specRow2Std: 'DNV-OS-C101',
      specRow3Name: 'Arbeitsbereich Seegang (Hs / Tp)',
      specRow3Std: 'Nordsee-Seeversuche',
      specRow4Name: 'Sturm-Schwelle / Bemessungssturm',
      specRow4Std: 'DNV-OS-E301',
      specRow5Name: 'Lebensdauer / Wartungsintervall',
      specRow5Std: 'ISO 19901-7',
      specRow6Name: 'Investitionskosten (100-MW-Park CapEx)',
      specRow6Std: 'Unabhängiges LCOE-Audit',
      patTitle: 'PCT / EPA Patentportfolio',
      patLede: 'Schlüsselkomponenten für Direktantrieb, Sturm-Abtauchen und 33-kV-Anbindung sind international patentiert und durch DNV verifiziert.',
      filterAll: 'Alle (5)',
      filterGranted: 'Erteilt',
      filterPhase: 'Nat. Phase / Audit',
      patColId: 'Aktenzeichen',
      patColJuris: 'Jurisdiktion',
      patColYear: 'Jahr',
      patColScope: 'Schutzgegenstand',
      patColStatus: 'Status',
      pat1Scope: 'Hermetischer Direktantriebs-Lineargenerator mit adaptiver Dämpfung',
      pat2Scope: 'Prädiktiver Algorithmus zum autonomen Sturm-Abtauchen von Punktabsorbern',
      pat3Scope: 'Elastische 3-Punkt-Verbundverankerung und 33-kV-Unterwassersteckverbinder',
      pat4Scope: 'US- & UK-Nationalphasen: HVDC-Glättungsmodul für 10–100-MW-Offshore-Parks',
      pat5Scope: 'Unabhängige Ermüdungsfestigkeits- und Seeversuchsverifikation durch DNV',
      statusGranted: 'Erteilt',
      statusPublished: 'Positiver ISR',
      statusPhase: 'Nat. Phase',
      statusVerified: 'Verifiziert',
      invTitle: '€14,5 Mio. für den 10-MW-Pilotpark',
      invLede: 'Zugesagte europäische Klimafördermittel decken 34% des Pilotbudgets. Finanzmodell, DNV-Berichte und Patentdossier öffnen sich nach NDA.',
      allocLabel: 'Mittelverwendung Series A',
      alloc1: 'Fertigung & Offshore-Installation 10 MW',
      alloc2: 'DNV-Zertifizierung & Netzanschluss',
      alloc3: 'PTO-Forschung & Offshore-Telemetrie',
      alloc4: 'Patentschutz & Vermarktung',
      irRoundLabel: 'Zielvolumen der Runde',
      irRoundNote: '(34% EU-Förderung)',
      irMinLabel: 'Mindestticket',
      irHorizonLabel: 'Kommerzieller 100-MW-Park',
      irContactLabel: 'Investor Relations',
      irNdaNote: 'LCOE-Finanzmodell, DNV-Prüfberichte und PCT/EPA-Register werden nach NDA-Bestätigung freigeschaltet.',
      footerAddr: 'Kiel Offshore Hub · Deutschland · 54°19\'N 10°08\'E',
      footerDisclaimer: 'Ausschließlich für qualifizierte institutionelle Investoren. Kein öffentliches Wertpapierangebot.',
      drawerKicker: 'Investor Relations · NDA',
      drawerTitle: 'Zugang zum Investor Data Room',
      formNameLabel: 'Vor- und Nachname',
      formNamePlaceholder: 'Dr. Lukas Weber',
      formEmailLabel: 'Geschäftliche E-Mail',
      formEmailPlaceholder: 'l.weber@fonds.de',
      formOrgLabel: 'Fonds / Institution',
      formOrgPlaceholder: 'Nordic Infrastructure Partners',
      formProfileLabel: 'Investorenprofil',
      profVc: 'Climate / Deep-Tech VC',
      profInfra: 'Infrastrukturfonds / PE',
      profUtility: 'Energieversorger / Utility',
      profFo: 'Family Office',
      formDocsLabel: 'Angeforderte Unterlagen',
      docModel: 'Finanzmodell & LCOE-Audit (10–100 MW)',
      docDnv: 'Offshore-Testberichte & DNV-Zertifizierung',
      docIp: 'Vollständiges PCT/EPA-Patentregister & FTO-Bericht',
      formNda: 'Ich bestätige den Status als qualifizierter Investor und akzeptiere die NDA-Bedingungen der Nereid Energy GmbH.',
      formSubmit: 'Zugang anfragen',
      errRequired: 'Bitte geben Sie Namen, gültige geschäftliche E-Mail und Organisation ein.',
      errNda: 'Zur Freischaltung des Data Rooms ist die Bestätigung des NDA erforderlich.',
      successTitle: 'Anfrage registriert',
      successText: 'Ihr persönlicher Data-Room-Link sowie ein gegengezeichnetes NDA wurden an Ihre geschäftliche E-Mail gesendet.',
      dossierLabel: 'Dossier-Nummer',
      successClose: 'Fenster schließen'
    }
  };

  /* ==========================================================================
     2. APPLICATION STATE & PHYSICS MODEL
     ========================================================================== */
  const PRESETS = {
    baltic: { hs: 1.6, tp: 6.5 },
    northsea: { hs: 2.6, tp: 8.5 },
    atlantic: { hs: 3.7, tp: 10.5 },
    storm: { hs: 6.0, tp: 12.0 }
  };

  const SUBSYSTEMS = {
    pto: { code: 'SYS-01', captionKey: 'subPtoCaption' },
    storm: { code: 'SYS-02', captionKey: 'subStormCaption' },
    mooring: { code: 'SYS-03', captionKey: 'subMooringCaption' },
    grid: { code: 'SYS-04', captionKey: 'subGridCaption' }
  };

  const state = {
    lang: 'ru',
    hs: 2.6,
    tp: 8.5,
    curveTp: 8.5,
    activeTab: 'curve',
    activeSubsystem: 'pto',
    hoverHs: null,
    submergeFactor: 0
  };

  const STORM_HS = 5.2;
  const RATED_KW = 750;
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function computePowerKw(hs, tp) {
    if (hs > STORM_HS) return 0;
    const resonance = Math.exp(-Math.pow((tp - 9.0) / 3.9, 2));
    const periodFactor = 0.64 + 0.36 * resonance;
    const raw = 66 * Math.pow(hs, 1.92) * periodFactor;
    return Math.min(RATED_KW, Math.max(0, Math.round(raw)));
  }

  function computeTelemetry(hs, tp) {
    const isStorm = hs > STORM_HS;
    const powerKw = computePowerKw(hs, tp);
    const cf = isStorm ? 0.43 : Math.min(0.56, Math.max(0.26, 0.24 + (powerKw / RATED_KW) * 0.40));
    const lcoe = Math.round(22.05 / cf);
    const co2Tons = isStorm ? 1420 : Math.round(powerKw * 2.88);
    let modeKey = 'modeNominal';
    if (isStorm) {
      modeKey = 'modeStorm';
    } else if (powerKw >= 715) {
      modeKey = 'modeRated';
    }
    return { isStorm, powerKw, lcoe, co2Tons, modeKey };
  }

  /* ==========================================================================
     3. DOM REFERENCES
     ========================================================================== */
  const header = document.getElementById('site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const hsSlider = document.getElementById('hs-slider');
  const tpSlider = document.getElementById('tp-slider');
  const hsOutput = document.getElementById('hs-output');
  const tpOutput = document.getElementById('tp-output');
  const stormBanner = document.getElementById('storm-banner');
  const kpiPower = document.getElementById('kpi-power');
  const kpiLcoe = document.getElementById('kpi-lcoe');
  const kpiCo2 = document.getElementById('kpi-co2');
  const kpiState = document.getElementById('kpi-state');
  const curveCanvas = document.getElementById('power-curve-canvas');
  const schematicCanvas = document.getElementById('schematic-canvas');
  const schematicDepthEl = document.getElementById('schematic-depth-readout');
  const calloutCodeEl = document.getElementById('callout-code');
  const calloutTextEl = document.getElementById('callout-text');
  const subDetailCode = document.getElementById('sub-detail-code');
  const subDetailText = document.getElementById('sub-detail-text');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawer = document.getElementById('dataroom-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerForm = document.getElementById('dataroom-form');
  const drawerSuccess = document.getElementById('drawer-success');
  const drawerReset = document.getElementById('drawer-reset');
  const formError = document.getElementById('form-error');
  const dossierIdEl = document.getElementById('dossier-id');

  /* ==========================================================================
     4. I18N ENGINE
     ========================================================================== */
  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    document.documentElement.lang = lang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && I18N[lang][key] !== undefined) {
        el.textContent = I18N[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && I18N[lang][key] !== undefined) {
        el.setAttribute('placeholder', I18N[lang][key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    updateSubsystemDetail();
    updateSimulatorUI();
  }

  /* ==========================================================================
     5. SIMULATOR UI & CANVAS POWER CURVE
     ========================================================================== */
  function formatNumber(n) {
    return n.toLocaleString(state.lang === 'de' ? 'de-DE' : state.lang === 'ru' ? 'ru-RU' : 'en-US');
  }

  function updateSimulatorUI() {
    const { isStorm, powerKw, lcoe, co2Tons, modeKey } = computeTelemetry(state.hs, state.tp);

    hsOutput.textContent = `${state.hs.toFixed(1)} m`;
    tpOutput.textContent = `${state.tp.toFixed(1)} s`;
    stormBanner.hidden = !isStorm;

    kpiPower.textContent = `${powerKw} kW`;
    kpiLcoe.textContent = `$${lcoe} / MWh`;
    kpiCo2.textContent = `${formatNumber(co2Tons)} t`;
    kpiState.textContent = t(modeKey);
    kpiState.classList.toggle('is-storm', isStorm);

    if (schematicDepthEl) {
      schematicDepthEl.textContent = isStorm ? '−14.0 m' : '0.0 m';
    }
    if (calloutCodeEl && calloutTextEl) {
      calloutCodeEl.textContent = isStorm ? 'STM-02' : 'PTO-01';
      calloutTextEl.textContent = isStorm ? t('schematicStormHint') : t('schematicHint');
    }

    drawPowerCurve();
    if (state.activeTab === 'schematic' && prefersReducedMotion) {
      drawSchematic(0);
    }
  }

  function resizeCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width: rect.width, height: rect.height };
  }

  function drawPowerCurve() {
    const info = resizeCanvas(curveCanvas);
    if (!info) return;
    const { ctx, width, height } = info;

    const pad = { top: 24, right: 24, bottom: 42, left: 52 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const minHs = 0.5;
    const maxHs = 7.0;
    const maxKw = 850;

    const xOf = (hs) => pad.left + ((hs - minHs) / (maxHs - minHs)) * plotW;
    const yOf = (kw) => pad.top + plotH - (kw / maxKw) * plotH;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Storm exclusion zone (>5.2m)
    const stormX = xOf(STORM_HS);
    ctx.fillStyle = 'rgba(234, 88, 12, 0.08)';
    ctx.fillRect(stormX, pad.top, pad.left + plotW - stormX, plotH);

    // Horizontal hairline grid
    ctx.strokeStyle = 'rgba(5, 27, 39, 0.09)';
    ctx.lineWidth = 1;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = '#667B87';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';

    [0, 250, 500, 750].forEach((kw) => {
      const y = Math.round(yOf(kw)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + plotW, y);
      ctx.stroke();
      ctx.fillText(String(kw), pad.left - 8, y);
    });

    // Vertical hairline grid
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    [1, 2, 3, 4, 5, 6, 7].forEach((hs) => {
      const x = Math.round(xOf(hs)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();
      ctx.fillText(`${hs}m`, x, pad.top + plotH + 8);
    });

    // Storm threshold vertical line
    ctx.save();
    ctx.strokeStyle = '#EA580C';
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(stormX, pad.top);
    ctx.lineTo(stormX, pad.top + plotH);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#C2410C';
    ctx.font = '500 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    if (pad.left + plotW - stormX > 76) {
      ctx.fillText(t('chartStormTag'), stormX + 8, pad.top + 8);
    }

    // Secondary period curves
    [6.0, 8.5, 11.0].forEach((refTp) => {
      const isSelected = Math.abs(refTp - state.curveTp) < 0.1;
      ctx.beginPath();
      for (let hs = minHs; hs <= STORM_HS; hs += 0.05) {
        const x = xOf(hs);
        const y = yOf(computePowerKw(hs, refTp));
        if (hs === minHs) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.lineTo(stormX, yOf(0));
      ctx.strokeStyle = isSelected ? '#051B27' : 'rgba(5, 27, 39, 0.22)';
      ctx.lineWidth = isSelected ? 2.2 : 1.1;
      ctx.stroke();
    });

    // Hover crosshair inspection
    if (state.hoverHs !== null && state.hoverHs >= minHs && state.hoverHs <= maxHs) {
      const hx = xOf(state.hoverHs);
      const hKw = computePowerKw(state.hoverHs, state.curveTp);
      const hy = yOf(hKw);

      ctx.strokeStyle = 'rgba(5, 27, 39, 0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, pad.top);
      ctx.lineTo(hx, pad.top + plotH);
      ctx.stroke();

      ctx.fillStyle = '#051B27';
      ctx.beginPath();
      ctx.arc(hx, hy, 3.5, 0, Math.PI * 2);
      ctx.fill();

      const label = `Hs ${state.hoverHs.toFixed(1)}m · ${hKw} kW`;
      ctx.font = '500 11px "JetBrains Mono", monospace';
      const tw = ctx.measureText(label).width + 14;
      const bx = Math.min(Math.max(hx - tw / 2, pad.left + 4), pad.left + plotW - tw - 4);
      const by = Math.max(pad.top + 4, hy - 32);
      ctx.fillStyle = '#051B27';
      ctx.fillRect(bx, by, tw, 22);
      ctx.fillStyle = '#F5F7F8';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, bx + 7, by + 11);
    }

    // Active operating point from sliders
    const opKw = computePowerKw(state.hs, state.tp);
    const ox = xOf(state.hs);
    const oy = yOf(opKw);

    ctx.strokeStyle = 'rgba(234, 88, 12, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ox, oy);
    ctx.lineTo(ox, pad.top + plotH);
    ctx.stroke();

    ctx.fillStyle = '#EA580C';
    ctx.beginPath();
    ctx.arc(ox, oy, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Axis title
    ctx.fillStyle = '#667B87';
    ctx.font = '10.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(t('chartXAxis'), pad.left + plotW, height - 6);
  }

  /* ==========================================================================
     6. ARCHITECTURAL HYDRODYNAMIC SCHEMATIC CANVAS
     ========================================================================== */
  let animTime = 0;

  function drawSchematic(dt) {
    const info = resizeCanvas(schematicCanvas);
    if (!info) return;
    const { ctx, width, height } = info;

    const isStorm = state.hs > STORM_HS;
    const targetSub = isStorm ? 1 : 0;
    state.submergeFactor += (targetSub - state.submergeFactor) * Math.min(1, dt * 4.5 + (dt === 0 ? 1 : 0));

    const seaY = height * 0.34;
    const bedY = height * 0.86;
    const cx = width * 0.5;

    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);

    // Subtle engineering grid
    ctx.strokeStyle = 'rgba(5, 27, 39, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 24; x < width; x += 36) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 24; y < height; y += 36) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Wave elevation profile driven by Hs and Tp
    const waveAmp = Math.min(26, 4 + state.hs * 3.4);
    const waveLen = 70 + state.tp * 14;
    const speed = (2 * Math.PI) / Math.max(4, state.tp);
    const phase = animTime * speed * 1.4;

    const waveAt = (x) => seaY + Math.sin(((x - cx) / waveLen) * Math.PI * 2 - phase) * waveAmp;

    // Water body fill
    ctx.beginPath();
    ctx.moveTo(0, bedY);
    for (let x = 0; x <= width; x += 6) {
      ctx.lineTo(x, waveAt(x));
    }
    ctx.lineTo(width, bedY);
    ctx.closePath();
    ctx.fillStyle = 'rgba(5, 27, 39, 0.07)';
    ctx.fill();

    // Water surface stroke
    ctx.beginPath();
    for (let x = 0; x <= width; x += 4) {
      const y = waveAt(x);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = '#051B27';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Mean sea level dashed reference
    ctx.save();
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = 'rgba(5, 27, 39, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(16, seaY);
    ctx.lineTo(width - 16, seaY);
    ctx.stroke();
    ctx.restore();

    // Seabed baseline
    ctx.strokeStyle = '#051B27';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(16, bedY);
    ctx.lineTo(width - 16, bedY);
    ctx.stroke();

    // Buoy vertical position: rides wave surface or submerges −14m
    const surfaceHeave = (waveAt(cx) - seaY) * (1 - state.submergeFactor * 0.85);
    const submergeOffset = state.submergeFactor * (height * 0.22);
    const buoyY = seaY + surfaceHeave + submergeOffset;

    // 3-point elastic mooring lines
    const anchorLeftX = cx - Math.min(160, width * 0.28);
    const anchorRightX = cx + Math.min(160, width * 0.28);
    const sparBottomY = buoyY + 62;

    ctx.strokeStyle = 'rgba(5, 27, 39, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 10, sparBottomY);
    ctx.quadraticCurveTo(cx - 65, (sparBottomY + bedY) * 0.5 + 12, anchorLeftX, bedY);
    ctx.moveTo(cx + 10, sparBottomY);
    ctx.quadraticCurveTo(cx + 65, (sparBottomY + bedY) * 0.5 + 12, anchorRightX, bedY);
    ctx.stroke();

    // HVDC export cable to right
    ctx.strokeStyle = '#EA580C';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + 6, sparBottomY + 4);
    ctx.bezierCurveTo(cx + 36, bedY - 12, cx + 110, bedY - 2, width - 20, bedY - 2);
    ctx.stroke();

    // Anchor pads
    [anchorLeftX, anchorRightX].forEach((ax) => {
      ctx.fillStyle = '#051B27';
      ctx.fillRect(ax - 7, bedY - 4, 14, 4);
    });

    // Submerged reaction spar / titanium PTO tube
    ctx.fillStyle = '#F4F5F3';
    ctx.strokeStyle = '#051B27';
    ctx.lineWidth = 1.6;
    ctx.fillRect(cx - 14, buoyY - 6, 28, 70);
    ctx.strokeRect(cx - 14, buoyY - 6, 28, 70);

    // Reciprocating NdFeB translator core inside PTO
    const strokeTravel = isStorm ? 0 : Math.sin(phase - 0.5) * Math.min(14, state.hs * 3.2);
    ctx.fillStyle = '#EA580C';
    ctx.fillRect(cx - 7, buoyY + 20 + strokeTravel, 14, 18);

    // Outer toroidal buoy float hull
    ctx.fillStyle = '#051B27';
    ctx.beginPath();
    ctx.roundRect(cx - 44, buoyY - 13, 88, 22, 5);
    ctx.fill();

    // Signal orange top cap matching hero buoy photography
    ctx.fillStyle = '#EA580C';
    ctx.fillRect(cx - 34, buoyY - 17, 68, 5);

    // Architectural callout labels
    ctx.font = '500 10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = '#425763';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(t('schematicSeaLevel'), 18, seaY - 6);
    ctx.fillText(t('schematicSeabed'), 18, bedY + 18);

    if (state.submergeFactor > 0.25) {
      ctx.fillStyle = '#EA580C';
      ctx.textAlign = 'right';
      ctx.fillText(t('schematicSubmerged'), width - 18, buoyY - 22);
    }

    // Callout leaders
    ctx.strokeStyle = 'rgba(5, 27, 39, 0.34)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx + 16, buoyY + 28);
    ctx.lineTo(cx + 68, buoyY + 28);
    ctx.stroke();

    ctx.fillStyle = '#051B27';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(t('schematicPtoTag'), cx + 74, buoyY + 28);

    ctx.textAlign = 'right';
    ctx.fillText(t('schematicMooringTag'), anchorLeftX + 36, bedY - 14);

    ctx.fillStyle = '#C2410C';
    ctx.textAlign = 'right';
    ctx.fillText(t('schematicHvdcTag'), width - 20, bedY - 12);
  }

  let lastFrame = performance.now();
  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (state.activeTab === 'schematic') {
      animTime += dt;
      drawSchematic(dt);
    }
    requestAnimationFrame(tick);
  }

  /* ==========================================================================
     7. SUBSYSTEMS, PATENTS, NAVIGATION & DATA ROOM DRAWER
     ========================================================================== */
  function updateSubsystemDetail() {
    const info = SUBSYSTEMS[state.activeSubsystem];
    if (!info || !subDetailCode || !subDetailText) return;
    subDetailCode.textContent = info.code;
    subDetailText.textContent = t(info.captionKey);
  }

  function setDrawerOpen(open) {
    if (!drawer || !drawerBackdrop) return;
    drawer.hidden = !open;
    drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      drawerForm.hidden = false;
      drawerSuccess.hidden = true;
      formError.hidden = true;
      const firstInput = drawer.querySelector('input');
      if (firstInput) firstInput.focus();
    }
  }

  function setMobileNavOpen(open) {
    if (!mobileNav || !menuToggle) return;
    mobileNav.hidden = !open;
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  /* ==========================================================================
     8. EVENT BINDINGS
     ========================================================================== */
  function initEvents() {
    // Sticky header state
    const onScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Language switch
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });

    // Mobile nav toggle
    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        setMobileNavOpen(!expanded);
      });
    }

    if (mobileNav) {
      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setMobileNavOpen(false));
      });
    }

    // Simulator tabs
    document.querySelectorAll('[data-sim-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.getAttribute('data-sim-tab');
        state.activeTab = target;
        document.querySelectorAll('[data-sim-tab]').forEach((b) => {
          const active = b === tab;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        const curvePanel = document.getElementById('panel-curve');
        const schPanel = document.getElementById('panel-schematic');
        if (curvePanel) curvePanel.hidden = target !== 'curve';
        if (schPanel) schPanel.hidden = target !== 'schematic';
        if (target === 'curve') drawPowerCurve();
        else drawSchematic(0);
      });
    });

    // Sea state presets
    document.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-preset');
        const preset = PRESETS[key];
        if (!preset) return;
        state.hs = preset.hs;
        state.tp = preset.tp;
        hsSlider.value = String(preset.hs);
        tpSlider.value = String(preset.tp);
        document.querySelectorAll('[data-preset]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        updateSimulatorUI();
      });
    });

    // Sliders
    const clearPresetActive = () => {
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('is-active'));
    };

    if (hsSlider) {
      hsSlider.addEventListener('input', () => {
        state.hs = parseFloat(hsSlider.value);
        clearPresetActive();
        updateSimulatorUI();
      });
    }

    if (tpSlider) {
      tpSlider.addEventListener('input', () => {
        state.tp = parseFloat(tpSlider.value);
        clearPresetActive();
        updateSimulatorUI();
      });
    }

    // Curve reference period buttons
    document.querySelectorAll('[data-curve-tp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.curveTp = parseFloat(btn.getAttribute('data-curve-tp'));
        document.querySelectorAll('[data-curve-tp]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        drawPowerCurve();
      });
    });

    // Power curve hover crosshair
    if (curveCanvas) {
      curveCanvas.addEventListener('pointermove', (e) => {
        const rect = curveCanvas.getBoundingClientRect();
        const padLeft = 52;
        const padRight = 24;
        const relX = (e.clientX - rect.left - padLeft) / (rect.width - padLeft - padRight);
        if (relX >= 0 && relX <= 1) {
          state.hoverHs = 0.5 + relX * 6.5;
          drawPowerCurve();
        }
      });
      curveCanvas.addEventListener('pointerleave', () => {
        state.hoverHs = null;
        drawPowerCurve();
      });
    }

    // Engineering subsystems
    document.querySelectorAll('[data-subsystem]').forEach((cell) => {
      cell.addEventListener('click', () => {
        state.activeSubsystem = cell.getAttribute('data-subsystem');
        document.querySelectorAll('[data-subsystem]').forEach((c) => {
          const active = c === cell;
          c.classList.toggle('is-active', active);
          c.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        updateSubsystemDetail();
      });
    });

    // Patent filters
    document.querySelectorAll('[data-pat-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-pat-filter');
        document.querySelectorAll('[data-pat-filter]').forEach((b) => {
          b.classList.toggle('is-active', b === btn);
        });
        document.querySelectorAll('#patent-table tbody tr').forEach((row) => {
          const status = row.getAttribute('data-pat-status');
          row.hidden = filter !== 'all' && status !== filter;
        });
      });
    });

    // Drawer open/close
    document.querySelectorAll('[data-open-drawer="dataroom"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setMobileNavOpen(false);
        setDrawerOpen(true);
      });
    });

    if (drawerClose) drawerClose.addEventListener('click', () => setDrawerOpen(false));
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
    if (drawerReset) drawerReset.addEventListener('click', () => setDrawerOpen(false));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (drawer && !drawer.hidden) setDrawerOpen(false);
        if (mobileNav && !mobileNav.hidden) setMobileNavOpen(false);
      }
    });

    // Data Room form validation
    if (drawerForm) {
      drawerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = drawerForm.name.value.trim();
        const email = drawerForm.email.value.trim();
        const org = drawerForm.org.value.trim();
        const nda = drawerForm.nda.checked;
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !emailOk || !org) {
          formError.textContent = t('errRequired');
          formError.hidden = false;
          return;
        }
        if (!nda) {
          formError.textContent = t('errNda');
          formError.hidden = false;
          return;
        }

        formError.hidden = true;
        const code = String(1000 + Math.floor(Math.random() * 8999));
        if (dossierIdEl) dossierIdEl.textContent = `NRD-2026-${code}`;
        drawerForm.hidden = true;
        drawerSuccess.hidden = false;
      });
    }

    // Resize redraw
    window.addEventListener('resize', () => {
      drawPowerCurve();
      if (state.activeTab === 'schematic') drawSchematic(0);
    });
  }

  /* ==========================================================================
     9. BOOTSTRAP
     ========================================================================== */
  initEvents();
  applyLanguage('ru');
  if (!prefersReducedMotion) {
    requestAnimationFrame(tick);
  }
})();
