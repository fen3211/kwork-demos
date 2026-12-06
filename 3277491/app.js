(() => {
  'use strict';

  /* ==========================================================================
     1. I18N DICTIONARY (RU / EN / DE)
     ========================================================================== */
  const I18N = {
    ru: {
      pageTitle: 'NEREID Energy — Инвестиционная презентация волновой энергетики WEC-750',
      skip: 'Перейти к содержанию',
      brandDivision: 'WEC-750',
      navSimulator: 'Симулятор',
      navEngineering: 'Инженерия',
      navPatents: 'Патенты',
      navInvestors: 'Инвесторам',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Запросить Data Room',
      ctaOpenSimulator: 'Открыть симулятор',
      ctaOpenDataRoom: 'Открыть запрос Data Room',
      heroIndex: '01 — SERIES A · TRL 6 · ПОЛИГОН СЕВЕРНОГО МОРЯ',
      heroTitle1: 'Энергия океана,',
      heroTitle2: 'предсказуемая',
      heroTitle3: 'как базовая сеть',
      heroSub: 'Модульный волновой преобразователь Nereid WEC-750 с прямым линейным генератором конвертирует кинетику волнения в стабильную мощность от $48/МВт·ч и автоматически погружается при шторме.',
      heroOrbitHint: 'ВРАЩЕНИЕ МЫШЬЮ',
      stripCapLabel: 'Номинал модуля',
      stripLcoeLabel: 'Проектный LCOE (100 МВт)',
      stripCfLabel: 'КИУМ · Северное море',
      stripIpLabel: 'Патентная защита',
      simIndex: '02 — ГИДРОДИНАМИЧЕСКИЙ СИМУЛЯТОР',
      simTitle: 'Выработка и экономика при любом волнении',
      simLede: 'Параметры волнения в реальном времени управляют 3D-поверхностью океана, глубиной посадки поплавка и рабочей точкой на кривой мощности WEC-750.',
      presetLabel: 'Акватория / режим',
      presetBaltic: 'Балтика',
      presetNorthSea: 'Северное море',
      presetAtlantic: 'Атлантика',
      presetStorm: 'Шторм',
      hsLabel: 'Значимая высота волны (Hs)',
      tpLabel: 'Пиковый период волны (Tp)',
      stormThreshold: '5.2 m · Шторм',
      sceneControlsLabel: 'Визуализация 3D-прототипа',
      toggleCutaway: 'Разрез PTO-генератора',
      toggleWireframe: 'Сетка волн',
      stormNotice: 'АКТИВЕН РЕЖИМ ШТОРМОВОГО ПОГРУЖЕНИЯ: Hs > 5.2 m — буй опускается на −14 м под зону обрушения гребней.',
      kpiPowerLabel: 'Мгновенная мощность',
      kpiLcoeLabel: 'Расчётный LCOE',
      kpiCo2Label: 'Снижение CO₂ / год',
      kpiStateLabel: 'Режим работы',
      modeNominal: 'ГЕНЕРАЦИЯ',
      modeRated: 'НОМИНАЛ',
      modeStorm: 'ПОГРУЖЕНИЕ',
      curveTitle: 'КРИВАЯ МОЩНОСТИ WEC-750 · КВТ / HS (M)',
      curveStormLabel: 'ПОРОГ ШТОРМА 5.2m',
      engIndex: '03 — ИНЖЕНЕРНАЯ АРХИТЕКТУРА',
      engTitle: 'Без редукторов. Без гидравлики. Прямое преобразование.',
      engLede: 'Отказ от механических передач и маслонаполненных контуров сокращает число изнашиваемых узлов на 68% и выводит межсервисный интервал на 5 лет.',
      subPtoTitle: 'Линейный генератор прямого привода',
      subPtoDesc: 'Магнитный транслятор на постоянных магнитах NdFeB внутри герметичной титановой капсулы. КПД преобразования 86.4%.',
      subPtoCaption: 'Прямое электромагнитное демпфирование подстраивает резонансную частоту поплавка под период набегающей волны без механической коробки передач.',
      subStormTitle: 'Автономное штормовое погружение',
      subStormDesc: 'При Hs > 5.2 м система балластировки и лебёдки опускает буй на 14 м ниже поверхности за 110 секунд, снимая 92% ударной нагрузки.',
      subStormCaption: 'На глубине −14 м орбитальная скорость частиц воды падает более чем на порядок, гарантируя сохранность узлов в 50-летний шторм Hs 14.5 м.',
      subMooringTitle: 'Трёхточечное упругое заякоривание',
      subMooringDesc: 'Глубины установки 35–140 м, монтаж стандартным судном AHTS без специализированных крановых барж.',
      subMooringCaption: 'Эластомерные демпферы швартовных линий исключают рывковые нагрузки и снижают капитальные затраты на морской монтаж на 38%.',
      subGridTitle: 'Сетевой инвертор Grid-Forming HVDC',
      subGridDesc: 'Встроенный буфер суперконденсаторов сглаживает межволновую пульсацию и выдаёт синусоиду 33 кВ AC / HVDC.',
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
      specRow5Name: 'Проектный ресурс конструкции / межсервисный интервал',
      specRow5Std: 'ISO 19901-7',
      specRow6Name: 'Капитальные затраты (CapEx на парке 100 МВт)',
      specRow6Std: 'Независимый аудит LCOE',
      patIndex: '04 — ПАТЕНТНЫЙ ПОРТФЕЛЬ И СЕРТИФИКАЦИЯ',
      patTitle: 'Защита интеллектуальной собственности PCT / EPO',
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
      statusGranted: 'ВЫДАН',
      statusPublished: 'ОПУБЛИКОВАН · ПОЗИТИВНЫЙ ISR',
      statusPhase: 'НАЦ. ФАЗА · ЭКСПЕРТИЗА',
      statusVerified: 'ЗАЯВЛЕНИЕ О СООТВЕТСТВИИ',
      invIndex: '05 — РАУНД SERIES A',
      invTitle: '€14.5M для развёртывания пилотного парка 10 МВт',
      invLede: 'Подтверждённое софинансирование от европейских климатических грантов покрывает 34% бюджета пилота. Доступ к финансовой модели, отчётам DNV и полному патентному досье открывается по NDA.',
      allocLabel: 'Распределение капитала раунда',
      alloc1: 'Производство и монтаж 10 МВт',
      alloc2: 'Сертификация DNV и сеть',
      alloc3: 'R&D и телеметрия PTO',
      alloc4: 'Патенты и коммерция',
      irRoundLabel: 'Целевой объём',
      irMinLabel: 'Минимальный чек',
      irHorizonLabel: 'Выход на коммерческий массив',
      irContactLabel: 'Отдел по работе с инвесторами',
      footerAddr: 'Kiel Offshore Hub · Germany · 54°19\'N 10°08\'E',
      footerDisclaimer: 'Информация предназначена исключительно для квалифицированных инвесторов и не является публичной офертой.',
      drawerCode: 'IR-ACCESS // ТРЕБУЕТСЯ NDA',
      drawerTitle: 'Доступ к Investor Data Room',
      formNameLabel: 'Имя и фамилия',
      formNamePh: 'Александр Волков',
      formOrgLabel: 'Фонд / Организация',
      formOrgPh: 'Nordic Climate Ventures',
      formEmailLabel: 'Корпоративный email',
      formEmailPh: 'partner@fund.com',
      formProfileLabel: 'Профиль инвестора',
      profVc: 'Венчурный / Climate-Tech фонд',
      profInfra: 'Инфраструктурный фонд / Utility',
      profFamily: 'Family Office',
      profCorp: 'Стратегический промышленный партнёр',
      formDocsLabel: 'Запрашиваемый пакет документов',
      docFin: 'Финансовая модель LCOE и CapEx (10 / 100 МВт)',
      docDnv: 'Отчёт морских испытаний и верификация DNV',
      docPat: 'Патентное досье PCT / EPO / DPMA',
      formNda: 'Подтверждаю статус квалифицированного инвестора и согласие со стандартным взаимным NDA.',
      formSubmit: 'Запросить зашифрованный доступ',
      errRequired: 'Заполните имя, организацию и корректный корпоративный email.',
      errNda: 'Необходимо подтвердить согласие со стандартным взаимным NDA.',
      successTag: 'STATUS // ЗАРЕГИСТРИРОВАНО',
      successTitle: 'Запрос зарегистрирован',
      successDesc: 'Персональная ссылка на зашифрованный Data Room и копия NDA подготовлены. Команда IR свяжется с вами в течение 4 рабочих часов.',
      successRefLabel: 'НОМЕР ДОСЬЕ',
      successClose: 'Вернуться к презентации'
    },
    en: {
      pageTitle: 'NEREID Energy — Wave Energy Investor Presentation WEC-750',
      skip: 'Skip to main content',
      brandDivision: 'WEC-750',
      navSimulator: 'Simulator',
      navEngineering: 'Engineering',
      navPatents: 'Patents',
      navInvestors: 'Investors',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Request Data Room',
      ctaOpenSimulator: 'Open Simulator',
      ctaOpenDataRoom: 'Open Data Room Request',
      heroIndex: '01 — SERIES A · TRL 6 · NORTH SEA TESTBED',
      heroTitle1: 'Ocean energy,',
      heroTitle2: 'engineered for',
      heroTitle3: 'baseload scale',
      heroSub: 'Modular Nereid WEC-750 wave energy converter pairs a sealed direct-drive linear generator with autonomous storm submersion to deliver predictable offshore power from $48/MWh.',
      heroOrbitHint: 'DRAG TO ORBIT',
      stripCapLabel: 'Rated Module Output',
      stripLcoeLabel: 'Projected LCOE (100 MW)',
      stripCfLabel: 'Capacity Factor · North Sea',
      stripIpLabel: 'Patent Protection',
      simIndex: '02 — HYDRODYNAMIC SIMULATOR',
      simTitle: 'Output and unit economics across sea states',
      simLede: 'Real-time wave parameters drive the 3D ocean surface, buoy immersion depth, and the active operating point on the WEC-750 power curve.',
      presetLabel: 'Sea Basin / Regime',
      presetBaltic: 'Baltic Sea',
      presetNorthSea: 'North Sea',
      presetAtlantic: 'N. Atlantic',
      presetStorm: 'Storm Survival',
      hsLabel: 'Significant Wave Height (Hs)',
      tpLabel: 'Peak Wave Period (Tp)',
      stormThreshold: '5.2 m · Storm',
      sceneControlsLabel: '3D Prototype Inspection',
      toggleCutaway: 'PTO Generator Cutaway',
      toggleWireframe: 'Wave Mesh Overlay',
      stormNotice: 'STORM SUBMERSION ACTIVE: Hs > 5.2 m — buoy winches down to −14 m beneath breaking wave crests.',
      kpiPowerLabel: 'Instant Output',
      kpiLcoeLabel: 'Projected LCOE',
      kpiCo2Label: 'CO₂ Avoided / yr',
      kpiStateLabel: 'Operating Mode',
      modeNominal: 'GENERATING',
      modeRated: 'RATED',
      modeStorm: 'SUBMERGED',
      curveTitle: 'WEC-750 POWER CURVE · KW VS HS (M)',
      curveStormLabel: 'STORM LIMIT 5.2m',
      engIndex: '03 — ENGINEERING ARCHITECTURE',
      engTitle: 'Zero gearboxes. Zero hydraulics. Direct conversion.',
      engLede: 'Eliminating mechanical transmissions and pressurized oil loops cuts wear components by 68% and extends offshore maintenance intervals to 5 years.',
      subPtoTitle: 'Direct-Drive Linear PM Generator',
      subPtoDesc: 'Sealed titanium hull housing a NdFeB magnetic translator with 86.4% mechanical-to-electrical conversion efficiency.',
      subPtoCaption: 'Active electromagnetic damping tunes buoy resonance to incoming wave periods in real time without mechanical gearboxes.',
      subStormTitle: 'Autonomous Storm Submersion',
      subStormDesc: 'Above Hs 5.2 m, active ballast and tension winch submerge the buoy 14 m below surface in 110 seconds, shedding 92% of peak slam loads.',
      subStormCaption: 'At −14 m depth, wave orbital velocity drops by an order of magnitude, ensuring structural survival through 50-year Hs 14.5 m storms.',
      subMooringTitle: 'Three-Point Compliant Mooring',
      subMooringDesc: 'Operates in 35–140 m water depth and deploys via standard AHTS vessels without heavy-lift crane barges.',
      subMooringCaption: 'Elastomeric mooring dampers eliminate snap loads and lower offshore installation CapEx by 38%.',
      subGridTitle: 'Grid-Forming HVDC Power Conditioning',
      subGridDesc: 'Integrated ultracapacitor smoothing eliminates wave-to-wave flicker, exporting clean 33 kV AC / HVDC power.',
      subGridCaption: 'Wet-mateable 33 kV subsea connectors enable rapid modular clustering into 10–100 MW offshore arrays.',
      specColCode: 'Code',
      specColParam: 'Engineering Parameter',
      specColVal: 'WEC-750 Specification',
      specColStd: 'Standard / Verification',
      specRow1Name: 'Rated / peak module output',
      specRow1Std: 'IEC TS 62600-100',
      specRow2Name: 'Float diameter and total draft',
      specRow2Std: 'DNV-OS-C101',
      specRow3Name: 'Operating wave envelope (Hs / Tp)',
      specRow3Std: 'North Sea Sea-Trial',
      specRow4Name: 'Storm submersion trigger / design storm',
      specRow4Std: 'DNV-OS-E301',
      specRow5Name: 'Design service life / maintenance interval',
      specRow5Std: 'ISO 19901-7',
      specRow6Name: 'Capital expenditure (100 MW commercial array)',
      specRow6Std: 'Independent LCOE Audit',
      patIndex: '04 — PATENT PORTFOLIO & CERTIFICATION',
      patTitle: 'PCT / EPO Intellectual Property Protection',
      filterAll: 'All (5)',
      filterGranted: 'Granted',
      filterPhase: 'Nat. Phase / Audit',
      patColId: 'Filing ID',
      patColJuris: 'Jurisdiction',
      patColYear: 'Year',
      patColScope: 'Protected Scope',
      patColStatus: 'Status',
      pat1Scope: 'Hermetic direct-drive linear electromagnetic generator with adaptive damping',
      pat2Scope: 'Predictive autonomous storm submersion algorithm for point-absorber converters',
      pat3Scope: 'Composite three-point compliant mooring hub and 33 kV wet-mate subsea connector',
      pat4Scope: 'US & UK national phases: HVDC power smoothing topology for 10–100 MW wave arrays',
      pat5Scope: 'Independent hull fatigue life verification and offshore sea-trial validation protocol',
      statusGranted: 'GRANTED',
      statusPublished: 'PUBLISHED · POSITIVE ISR',
      statusPhase: 'NAT. PHASE · EXAMINATION',
      statusVerified: 'STATEMENT OF FEASIBILITY',
      invIndex: '05 — SERIES A ROUND',
      invTitle: '€14.5M to deploy the 10 MW North Sea pilot array',
      invLede: 'Confirmed European climate grant co-financing covers 34% of pilot CapEx. Full financial model, DNV sea-trial reports, and PCT/EPO patent dossier are available under NDA.',
      allocLabel: 'Series A Capital Allocation',
      alloc1: '10 MW Fabrication & Offshore Install',
      alloc2: 'DNV Certification & Grid Tie',
      alloc3: 'PTO R&D & Telemetry',
      alloc4: 'IP Expansion & Commercial',
      irRoundLabel: 'Target Round Size',
      irMinLabel: 'Minimum Ticket',
      irHorizonLabel: 'Commercial Array Target',
      irContactLabel: 'Investor Relations',
      footerAddr: 'Kiel Offshore Hub · Germany · 54°19\'N 10°08\'E',
      footerDisclaimer: 'Intended solely for qualified institutional investors. Does not constitute a public offering.',
      drawerCode: 'IR-ACCESS // NDA REQUIRED',
      drawerTitle: 'Investor Data Room Access',
      formNameLabel: 'Full Name',
      formNamePh: 'Alexander Volkov',
      formOrgLabel: 'Fund / Organization',
      formOrgPh: 'Nordic Climate Ventures',
      formEmailLabel: 'Corporate Email',
      formEmailPh: 'partner@fund.com',
      formProfileLabel: 'Investor Profile',
      profVc: 'Venture / Climate-Tech Fund',
      profInfra: 'Infrastructure Fund / Utility',
      profFamily: 'Family Office',
      profCorp: 'Strategic Industrial Partner',
      formDocsLabel: 'Requested Document Package',
      docFin: 'LCOE & CapEx Financial Model (10 / 100 MW)',
      docDnv: 'Sea-Trial Report & DNV Verification',
      docPat: 'PCT / EPO / DPMA Patent Dossier',
      formNda: 'I confirm qualified investor status and agree to the standard mutual NDA.',
      formSubmit: 'Request Encrypted Access',
      errRequired: 'Please enter your name, organization, and a valid corporate email.',
      errNda: 'Please confirm agreement to the standard mutual NDA.',
      successTag: 'STATUS // REGISTERED',
      successTitle: 'Request Registered',
      successDesc: 'Your encrypted Data Room link and mutual NDA copy have been queued. Our IR team responds within 4 business hours.',
      successRefLabel: 'DOSSIER REFERENCE',
      successClose: 'Return to Presentation'
    },
    de: {
      pageTitle: 'NEREID Energy — Investorenpräsentation Wellenenergie WEC-750',
      skip: 'Zum Hauptinhalt springen',
      brandDivision: 'WEC-750',
      navSimulator: 'Simulator',
      navEngineering: 'Technik',
      navPatents: 'Patente',
      navInvestors: 'Investoren',
      ctaDataRoom: 'Data Room',
      ctaRequestDeck: 'Data Room anfordern',
      ctaOpenSimulator: 'Simulator öffnen',
      ctaOpenDataRoom: 'Data Room anfragen',
      heroIndex: '01 — SERIES A · TRL 6 · TESTFELD NORDSEE',
      heroTitle1: 'Wellenenergie,',
      heroTitle2: 'konstruiert für',
      heroTitle3: 'Grundlast-Skala',
      heroSub: 'Der modulare Wellenenergiewandler Nereid WEC-750 mit direktem Lineargenerator liefert planbaren Offshore-Strom ab $48/MWh und taucht bei Sturm autonom ab.',
      heroOrbitHint: 'ZIEHEN ZUM DREHEN',
      stripCapLabel: 'Nennleistung Modul',
      stripLcoeLabel: 'Ziel-LCOE (100 MW)',
      stripCfLabel: 'Kapazitätsfaktor · Nordsee',
      stripIpLabel: 'Patentschutz',
      simIndex: '02 — HYDRODYNAMISCHER SIMULATOR',
      simTitle: 'Ertrag und Wirtschaftlichkeit bei jedem Seegang',
      simLede: 'Wellenparameter steuern in Echtzeit die 3D-Meeresoberfläche, die Eintauchtiefe der Boje und den Betriebspunkt auf der WEC-750-Leistungskurve.',
      presetLabel: 'Seegebiet / Modus',
      presetBaltic: 'Ostsee',
      presetNorthSea: 'Nordsee',
      presetAtlantic: 'Nordatlantik',
      presetStorm: 'Sturmmodus',
      hsLabel: 'Signifikante Wellenhöhe (Hs)',
      tpLabel: 'Peak-Wellenperiode (Tp)',
      stormThreshold: '5.2 m · Sturm',
      sceneControlsLabel: '3D-Prototyp-Ansicht',
      toggleCutaway: 'PTO-Schnittansicht',
      toggleWireframe: 'Wellengitter',
      stormNotice: 'STURMTAUCHMODUS AKTIV: Hs > 5.2 m — Boje taucht auf −14 m unter die brechenden Wellenkämme ab.',
      kpiPowerLabel: 'Momentanleistung',
      kpiLcoeLabel: 'Projizierter LCOE',
      kpiCo2Label: 'CO₂-Einsparung / Jahr',
      kpiStateLabel: 'Betriebszustand',
      modeNominal: 'ERZEUGUNG',
      modeRated: 'NENNLAST',
      modeStorm: 'ABGETAUCHT',
      curveTitle: 'LEISTUNGSKURVE WEC-750 · KW / HS (M)',
      curveStormLabel: 'STURMGRENZE 5.2m',
      engIndex: '03 — INGENIEURARCHITEKTUR',
      engTitle: 'Ohne Getriebe. Ohne Hydraulik. Direkte Wandlung.',
      engLede: 'Der Verzicht auf mechanische Getriebe und Ölkreisläufe reduziert Verschleißteile um 68% und verlängert das Offshore-Wartungsintervall auf 5 Jahre.',
      subPtoTitle: 'Direktangetriebener Lineargenerator',
      subPtoDesc: 'Hermetische Titankapsel mit NdFeB-Magnettranslator und 86.4% Wirkungsgrad bei direkter Energiewandlung.',
      subPtoCaption: 'Aktive elektromagnetische Dämpfung passt die Eigenfrequenz der Boje ohne Getriebe an die jeweilige Wellenperiode an.',
      subStormTitle: 'Autonomes Sturmabtauchen',
      subStormDesc: 'Ab Hs > 5.2 m senkt die Ballast- und Windeneinheit die Boje in 110 Sekunden auf −14 m ab und reduziert Spitzenlasten um 92%.',
      subStormCaption: 'In −14 m Tiefe sinkt die Orbitalgeschwindigkeit drastisch und sichert die Struktur gegen 50-Jahres-Stürme (Hs 14.5 m).',
      subMooringTitle: 'Elastische Dreipunkt-Verankerung',
      subMooringDesc: 'Einsatz in 35–140 m Wassertiefe, Installation per Standard-AHTS-Schiff ohne teure Schwimmkräne.',
      subMooringCaption: 'Elastomerdämpfer in den Trossen verhindern Rucklasten und senken die Offshore-Installationskosten um 38%.',
      subGridTitle: 'Netzbildender HVDC-Umrichter',
      subGridDesc: 'Integrierte Superkondensatoren glätten Wellenpulsationen und speisen saubere 33 kV AC / HVDC ein.',
      subGridCaption: 'Nasssteckbare 33-kV-Unterwasserkupplungen ermöglichen modulare Cluster von 10 bis 100 MW.',
      specColCode: 'Code',
      specColParam: 'Technischer Parameter',
      specColVal: 'Spezifikation WEC-750',
      specColStd: 'Norm / Nachweis',
      specRow1Name: 'Nenn- / Spitzenleistung pro Modul',
      specRow1Std: 'IEC TS 62600-100',
      specRow2Name: 'Schwimmerdurchmesser und Gesamttiefgang',
      specRow2Std: 'DNV-OS-C101',
      specRow3Name: 'Betriebsbereich Seegang (Hs / Tp)',
      specRow3Std: 'Nordsee-Seetest',
      specRow4Name: 'Sturmtauchschwelle / Bemessungssturm',
      specRow4Std: 'DNV-OS-E301',
      specRow5Name: 'Auslegungslebensdauer / Wartungsintervall',
      specRow5Std: 'ISO 19901-7',
      specRow6Name: 'Investitionskosten (CapEx 100-MW-Park)',
      specRow6Std: 'Unabhängiges LCOE-Audit',
      patIndex: '04 — PATENTPORTFOLIO & ZERTIFIZIERUNG',
      patTitle: 'Schutzrechte nach PCT / EPO',
      filterAll: 'Alle (5)',
      filterGranted: 'Erteilt',
      filterPhase: 'Nat. Phase / Audit',
      patColId: 'Aktenzeichen',
      patColJuris: 'Jurisdiktion',
      patColYear: 'Jahr',
      patColScope: 'Schutzgegenstand',
      patColStatus: 'Status',
      pat1Scope: 'Hermetischer direktangetriebener Lineargenerator mit adaptiver Dämpfung',
      pat2Scope: 'Prädiktiver Algorithmus zum autonomen Sturmabtauchen von Punktabsorbern',
      pat3Scope: 'Elastische Dreipunkt-Verankerungseinheit und nasssteckbare 33-kV-Kupplung',
      pat4Scope: 'Nationale Phasen US & UK: HVDC-Glättungstopologie für 10–100-MW-Parks',
      pat5Scope: 'Unabhängige Betriebsfestigkeitsprüfung des Rumpfes und Seetest-Verifizierung',
      statusGranted: 'ERTEILT',
      statusPublished: 'VERÖFFENTLICHT · POS. ISR',
      statusPhase: 'NAT. PHASE · PRÜFUNG',
      statusVerified: 'KONFORMITÄTSNACHWEIS',
      invIndex: '05 — SERIES-A-RUNDE',
      invTitle: '€14.5M für den 10-MW-Pilotpark in der Nordsee',
      invLede: 'Bestätigte europäische Klimafördermittel decken 34% des Pilotbudgets. Finanzmodell, DNV-Berichte und Patentdossier sind unter NDA verfügbar.',
      allocLabel: 'Mittelverwendung Series A',
      alloc1: 'Fertigung & Offshore-Montage 10 MW',
      alloc2: 'DNV-Zertifizierung & Netzanschluss',
      alloc3: 'F&E und PTO-Telemetrie',
      alloc4: 'IP-Ausbau & Vertrieb',
      irRoundLabel: 'Zielvolumen',
      irMinLabel: 'Mindestticket',
      irHorizonLabel: 'Kommerzieller Parkstart',
      irContactLabel: 'Investor Relations',
      footerAddr: 'Kiel Offshore Hub · Deutschland · 54°19\'N 10°08\'E',
      footerDisclaimer: 'Ausschließlich für qualifizierte institutionelle Investoren bestimmt. Kein öffentliches Angebot.',
      drawerCode: 'IR-ZUGANG // NDA ERFORDERLICH',
      drawerTitle: 'Zugang zum Investor Data Room',
      formNameLabel: 'Vor- und Nachname',
      formNamePh: 'Alexander Volkov',
      formOrgLabel: 'Fonds / Organisation',
      formOrgPh: 'Nordic Climate Ventures',
      formEmailLabel: 'Geschäftliche E-Mail',
      formEmailPh: 'partner@fund.com',
      formProfileLabel: 'Investorenprofil',
      profVc: 'Venture- / Climate-Tech-Fonds',
      profInfra: 'Infrastrukturfonds / Versorger',
      profFamily: 'Family Office',
      profCorp: 'Strategischer Industriepartner',
      formDocsLabel: 'Angefordertes Dokumentenpaket',
      docFin: 'LCOE- & CapEx-Finanzmodell (10 / 100 MW)',
      docDnv: 'Seetest-Bericht & DNV-Verifizierung',
      docPat: 'Patentdossier PCT / EPO / DPMA',
      formNda: 'Ich bestätige meinen Status als qualifizierter Investor und akzeptiere das Standard-NDA.',
      formSubmit: 'Verschlüsselten Zugang anfragen',
      errRequired: 'Bitte geben Sie Namen, Organisation und eine gültige geschäftliche E-Mail ein.',
      errNda: 'Bitte bestätigen Sie die Zustimmung zum Standard-NDA.',
      successTag: 'STATUS // REGISTRIERT',
      successTitle: 'Anfrage registriert',
      successDesc: 'Ihr persönlicher Data-Room-Link und die NDA-Kopie sind vorbereitet. Unser IR-Team meldet sich innerhalb von 4 Geschäftsstunden.',
      successRefLabel: 'DOSSIER-NUMMER',
      successClose: 'Zurück zur Präsentation'
    }
  };

  /* ==========================================================================
     2. SHARED APPLICATION STATE
     ========================================================================== */
  const PRESETS = {
    baltic: { hs: 1.4, tp: 6.5 },
    northsea: { hs: 2.4, tp: 8.5 },
    atlantic: { hs: 3.8, tp: 11.0 },
    storm: { hs: 6.1, tp: 12.5 }
  };

  const SUBSYSTEMS = {
    pto: { code: 'SYS-01 // DIRECT-DRIVE PTO', metric: 'η = 86.4% · IP68', captionKey: 'subPtoCaption', focusId: 'sch-pto' },
    storm: { code: 'SYS-02 // STORM SUBMERSION', metric: '−14.0m · 110s', captionKey: 'subStormCaption', focusId: 'sch-storm' },
    mooring: { code: 'SYS-03 // 3-PT MOORING', metric: '35–140m DEPTH', captionKey: 'subMooringCaption', focusId: 'sch-mooring' },
    grid: { code: 'SYS-04 // HVDC GRID TIE', metric: '33 kV · THD < 1.8%', captionKey: 'subGridCaption', focusId: 'sch-grid' }
  };

  const state = {
    lang: 'ru',
    hs: 2.4,
    tp: 8.5,
    highlightPeriod: 8.5,
    cutaway: false,
    wireframe: false,
    activeSubsystem: 'pto',
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  /* ==========================================================================
     3. WEC-750 HYDRODYNAMIC MODEL
     ========================================================================== */
  function computeOutputKw(hs, tp) {
    if (hs > 5.2) return 0; // Autonomous storm submersion
    const periodMatch = Math.exp(-Math.pow((tp - 9.0) / 4.2, 2));
    const rawPower = 68.5 * Math.pow(hs, 1.88) * (0.58 + 0.48 * periodMatch);
    return Math.round(Math.min(750, Math.max(0, rawPower)));
  }

  function computeMetrics(hs, tp) {
    const isStorm = hs > 5.2;
    const kw = computeOutputKw(hs, tp);
    // Annualized projection for 100 MW array based on sea-state regime
    const cfEstimate = isStorm ? 0.41 : Math.min(0.56, Math.max(0.24, 0.22 + (kw / 750) * 0.36));
    const lcoe = Math.round(24.5 / cfEstimate); // ~$44–$98/MWh
    const co2Tonnes = Math.round((isStorm ? 360 : Math.max(120, kw)) * 8.76 * 0.41);
    let mode = 'nominal';
    if (isStorm) mode = 'storm';
    else if (kw >= 720) mode = 'rated';
    return { kw, lcoe, co2Tonnes, isStorm, mode };
  }

  function formatNumber(n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  /* ==========================================================================
     4. LANGUAGE ENGINE (RU / EN / DE)
     ========================================================================== */
  function applyLanguage(lang) {
    if (!I18N[lang]) return;
    state.lang = lang;
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    updateSimulatorUI();
    updateSubsystemVisual(state.activeSubsystem);
    drawPowerCurve();
  }

  /* ==========================================================================
     5. FULL-BLEED THREE.JS OCEAN + WEC-750 BUOY/TURBINE
     ========================================================================== */
  let oceanController = null;

  function initOceanScene() {
    const canvas = document.getElementById('ocean-canvas');
    const container = document.getElementById('hero-canvas-layer');
    if (!canvas || !container) return;

    if (typeof window.THREE === 'undefined') {
      initCanvas2DFallback(canvas);
      return;
    }

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      initCanvas2DFallback(canvas);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x04111d, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x04111d);
    scene.fog = new THREE.FogExp2(0x04111d, 0.025);

    const camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.2, 160);

    // Calm atmospheric lighting — tuned for crisp ocean wave speculars & architectural buoy form
    const hemiLight = new THREE.HemisphereLight(0x9ed0f2, 0x082036, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xd9ecfa, 2.2);
    keyLight.position.set(16, 18, 14);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5299c7, 1.65);
    rimLight.position.set(-18, 11, -16);
    scene.add(rimLight);

    const horizonGlow = new THREE.DirectionalLight(0x8ec5e8, 1.15);
    horizonGlow.position.set(2, 6, -24);
    scene.add(horizonGlow);

    const ptoGlowLight = new THREE.PointLight(0xd98a3c, 2.6, 18, 1.5);
    ptoGlowLight.position.set(0, 1.1, 0);

    // High-resolution ocean mesh with crisp wave-crest speculars + subtle architectural wave grid
    const oceanGeo = new THREE.PlaneGeometry(96, 96, 112, 112);
    oceanGeo.rotateX(-Math.PI / 2);

    const oceanMat = new THREE.MeshPhongMaterial({
      color: 0x0a2b46,
      emissive: 0x03111f,
      specular: 0x6cb4de,
      shininess: 48,
      flatShading: false
    });
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    scene.add(oceanMesh);

    const oceanWireMat = new THREE.MeshBasicMaterial({
      color: 0x6eb3db,
      wireframe: true,
      transparent: true,
      opacity: 0.085
    });
    const oceanWire = new THREE.Mesh(oceanGeo, oceanWireMat);
    oceanWire.position.y = 0.025;
    oceanWire.visible = true;
    scene.add(oceanWire);

    // WEC-750 Buoy / Turbine Assembly
    const buoyGroup = new THREE.Group();
    scene.add(buoyGroup);
    buoyGroup.add(ptoGlowLight);

    const hullMat = new THREE.MeshStandardMaterial({
      color: 0x244661,
      roughness: 0.36,
      metalness: 0.28,
      transparent: true,
      opacity: 1.0
    });

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xb8cddc,
      roughness: 0.26,
      metalness: 0.42
    });

    const amberMat = new THREE.MeshStandardMaterial({
      color: 0xd98a3c,
      emissive: 0xd98a3c,
      emissiveIntensity: 1.2,
      roughness: 0.22,
      metalness: 0.2
    });

    // Main conical float hull
    const floatHull = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 1.68, 1.48, 36), hullMat);
    floatHull.position.y = 0.25;
    buoyGroup.add(floatHull);

    // Structural vertical stiffening ribs around the float
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.38, 0.22), steelMat);
      rib.position.set(Math.cos(ang) * 2.18, 0.32, Math.sin(ang) * 2.18);
      rib.rotation.y = -ang;
      buoyGroup.add(rib);
    }

    // Upper deck collar
    const deckRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.09, 12, 48), steelMat);
    deckRing.rotation.x = Math.PI / 2;
    deckRing.position.y = 0.98;
    buoyGroup.add(deckRing);

    // Subtle waterline amber telemetry band
    const collarGlow = new THREE.Mesh(new THREE.TorusGeometry(2.42, 0.04, 10, 48), amberMat);
    collarGlow.rotation.x = Math.PI / 2;
    collarGlow.position.y = 0.62;
    buoyGroup.add(collarGlow);

    // Upper equipment turret
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.22, 1.25, 24), hullMat);
    turret.position.y = 1.55;
    buoyGroup.add(turret);

    // Turret steel top cap ring
    const turretRing = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.055, 10, 32), steelMat);
    turretRing.rotation.x = Math.PI / 2;
    turretRing.position.y = 2.16;
    buoyGroup.add(turretRing);

    // Vertical navigation mast + amber beacon
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1.65, 12), steelMat);
    mast.position.y = 2.95;
    buoyGroup.add(mast);

    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 16), amberMat);
    beacon.position.y = 3.82;
    buoyGroup.add(beacon);

    // Linear PTO column descending below float
    const ptoOuter = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.72, 4.6, 24),
      hullMat
    );
    ptoOuter.position.y = -2.6;
    buoyGroup.add(ptoOuter);

    // Inner glowing NdFeB magnetic translator coils (revealed in cutaway)
    const ptoCoreGroup = new THREE.Group();
    const coreShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 4.4, 16),
      steelMat
    );
    coreShaft.position.y = -2.5;
    ptoCoreGroup.add(coreShaft);

    const coilRings = [];
    for (let i = 0; i < 6; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 10, 28), amberMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = -1.0 - i * 0.58;
      ptoCoreGroup.add(ring);
      coilRings.push(ring);
    }
    buoyGroup.add(ptoCoreGroup);

    // 3-Point mooring cables
    const cableMat = new THREE.LineBasicMaterial({
      color: 0x5c89a8,
      transparent: true,
      opacity: 0.42
    });
    const cableAngles = [0.3, 2.39, 4.48];
    const cables = cableAngles.map((ang) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(ang) * 0.72, -4.4, Math.sin(ang) * 0.72),
        new THREE.Vector3(Math.cos(ang) * 14, -14, Math.sin(ang) * 14)
      ]);
      const line = new THREE.Line(geo, cableMat);
      scene.add(line);
      return { line, ang };
    });

    // Subtle expanding wave ring around buoy
    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0xd98a3c,
      transparent: true,
      opacity: 0.24,
      side: THREE.DoubleSide
    });
    const rippleRing = new THREE.Mesh(new THREE.RingGeometry(2.6, 2.74, 64), rippleMat);
    rippleRing.rotation.x = -Math.PI / 2;
    scene.add(rippleRing);

    // Orbital camera state (drag-orbit with inertia)
    const orbit = {
      theta: 0.48,
      phi: 1.24,
      targetTheta: 0.48,
      targetPhi: 1.24,
      radius: 17.5,
      dragging: false,
      lastX: 0,
      lastY: 0
    };

    const onPointerDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      orbit.dragging = true;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      container.classList.add('is-dragging');
    };

    const onPointerMove = (e) => {
      if (!orbit.dragging) return;
      const dx = e.clientX - orbit.lastX;
      const dy = e.clientY - orbit.lastY;
      orbit.lastX = e.clientX;
      orbit.lastY = e.clientY;
      orbit.targetTheta -= dx * 0.0055;
      orbit.targetPhi = Math.min(1.42, Math.max(0.72, orbit.targetPhi - dy * 0.004));
    };

    const onPointerUp = () => {
      orbit.dragging = false;
      container.classList.remove('is-dragging');
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    // Resize handler
    function resize() {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    resize();
    window.addEventListener('resize', resize);

    // Wave elevation helper (Gerstner-inspired superposition)
    const posAttr = oceanGeo.attributes.position;
    const baseXZ = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      baseXZ[i * 2] = posAttr.getX(i);
      baseXZ[i * 2 + 1] = posAttr.getZ(i);
    }

    function waveHeightAt(x, z, t, amp, freq) {
      const w1 = Math.sin(x * 0.17 + t * freq) * amp * 0.62;
      const w2 = Math.cos(z * 0.14 - t * freq * 0.78 + x * 0.06) * amp * 0.34;
      const w3 = Math.sin((x * 0.28 - z * 0.24) + t * freq * 1.35) * amp * 0.16;
      return w1 + w2 + w3;
    }

    let currentSubmerge = 0;
    let clockTime = 0;
    let lastFrame = performance.now();

    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;

      if (!state.reducedMotion) {
        clockTime += dt;
        if (!orbit.dragging) {
          orbit.targetTheta += dt * 0.045;
        }
      }

      // Smooth camera orbit
      orbit.theta += (orbit.targetTheta - orbit.theta) * 0.08;
      orbit.phi += (orbit.targetPhi - orbit.phi) * 0.08;

      const isMobile = (container.clientWidth || window.innerWidth) <= 820;
      const focusX = isMobile ? -1.4 : -3.9; // Shifts buoy cleanly into right third on desktop
      const focusY = isMobile ? -2.2 : 0.35;
      const radius = isMobile ? 22.5 : orbit.radius;

      camera.position.x = focusX + radius * Math.sin(orbit.phi) * Math.sin(orbit.theta);
      camera.position.y = focusY + radius * Math.cos(orbit.phi);
      camera.position.z = radius * Math.sin(orbit.phi) * Math.cos(orbit.theta);
      camera.lookAt(focusX, focusY, 0);

      // Update ocean vertices from Hs / Tp
      const amp = 0.28 + state.hs * 0.36;
      const freq = 9.2 / Math.max(4.5, state.tp);

      for (let i = 0; i < posAttr.count; i++) {
        const x = baseXZ[i * 2];
        const z = baseXZ[i * 2 + 1];
        const y = waveHeightAt(x, z, clockTime, amp, freq);
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;
      oceanGeo.computeVertexNormals();

      // Buoy hydrodynamic heave & pitch + autonomous storm submersion
      const isStorm = state.hs > 5.2;
      const targetSubmerge = isStorm ? -3.1 : 0;
      currentSubmerge += (targetSubmerge - currentSubmerge) * 0.05;

      const centerY = waveHeightAt(0, 0, clockTime, amp, freq);
      const slopeX = (waveHeightAt(1.2, 0, clockTime, amp, freq) - waveHeightAt(-1.2, 0, clockTime, amp, freq)) / 2.4;
      const slopeZ = (waveHeightAt(0, 1.2, clockTime, amp, freq) - waveHeightAt(0, -1.2, clockTime, amp, freq)) / 2.4;

      const dampFactor = isStorm ? 0.25 : 0.72;
      buoyGroup.position.y = centerY * dampFactor + currentSubmerge;
      buoyGroup.rotation.z = -slopeX * dampFactor * 0.55;
      buoyGroup.rotation.x = slopeZ * dampFactor * 0.55;

      // PTO cutaway transparency & wave mesh intensity
      hullMat.opacity = state.cutaway ? 0.26 : 1.0;
      oceanWireMat.opacity = state.wireframe ? 0.28 : 0.085;

      const pulse = 0.85 + Math.sin(clockTime * (isStorm ? 4.8 : 2.2)) * 0.35;
      amberMat.emissiveIntensity = isStorm ? 1.65 : pulse;
      ptoGlowLight.intensity = state.cutaway ? 3.2 : 1.9;

      coilRings.forEach((ring, idx) => {
        ring.position.y = -1.0 - idx * 0.58 + Math.sin(clockTime * 2.4 + idx * 0.6) * 0.08;
      });

      // Ripple ring on surface
      const ripplePhase = (clockTime * 0.35) % 1;
      const rippleScale = 1 + ripplePhase * 1.9;
      rippleRing.position.y = centerY + 0.08;
      rippleRing.scale.set(rippleScale, rippleScale, 1);
      rippleMat.opacity = (1 - ripplePhase) * (isStorm ? 0.1 : 0.26);

      // Update mooring cable upper endpoints
      cables.forEach(({ line, ang }) => {
        const arr = line.geometry.attributes.position.array;
        arr[0] = Math.cos(ang) * 0.72;
        arr[1] = buoyGroup.position.y - 4.4;
        arr[2] = Math.sin(ang) * 0.72;
        line.geometry.attributes.position.needsUpdate = true;
      });

      renderer.render(scene, camera);
    }

    requestAnimationFrame(animate);
    oceanController = { resize };
  }

  // Fallback 2D Ocean Wave Renderer (if WebGL disabled)
  function initCanvas2DFallback(canvas) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function draw(now) {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const t = (now || 0) * 0.001;
      ctx.fillStyle = '#04111D';
      ctx.fillRect(0, 0, w, h);

      const amp = 10 + state.hs * 7;
      for (let row = 0; row < 18; row++) {
        const yBase = h * 0.36 + row * (h * 0.038);
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) {
          const y = yBase + Math.sin(x * 0.007 + t * 1.2 + row * 0.5) * amp * (0.4 + row * 0.04);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = row === 8 ? 'rgba(217, 138, 60, 0.35)' : `rgba(120, 175, 214, ${0.06 + row * 0.012})`;
        ctx.lineWidth = row === 8 ? 1.4 : 1;
        ctx.stroke();
      }
      if (!state.reducedMotion) requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ==========================================================================
     6. HIGH-DPI CANVAS POWER CURVE CHART
     ========================================================================== */
  const curveCanvas = document.getElementById('power-curve-canvas');
  const curveTooltip = document.getElementById('curve-tooltip');
  let curveHoverHs = null;

  function drawPowerCurve() {
    if (!curveCanvas) return;
    const ctx = curveCanvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = curveCanvas.clientWidth || 640;
    const height = curveCanvas.clientHeight || 300;

    if (curveCanvas.width !== Math.round(width * dpr) || curveCanvas.height !== Math.round(height * dpr)) {
      curveCanvas.width = Math.round(width * dpr);
      curveCanvas.height = Math.round(height * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const pad = { top: 22, right: 24, bottom: 38, left: 54 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;

    const hsMin = 0.5;
    const hsMax = 7.0;
    const kwMax = 800;

    const xOf = (hs) => pad.left + ((hs - hsMin) / (hsMax - hsMin)) * plotW;
    const yOf = (kw) => pad.top + plotH - (kw / kwMax) * plotH;

    // Grid lines
    ctx.strokeStyle = 'rgba(244, 247, 250, 0.1)';
    ctx.lineWidth = 1;
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(244, 247, 250, 0.52)';

    [0, 200, 400, 600, 750].forEach((kw) => {
      const y = yOf(kw);
      ctx.beginPath();
      ctx.moveTo(pad.left, y);
      ctx.lineTo(width - pad.right, y);
      ctx.stroke();
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${kw}`, pad.left - 10, y);
    });

    [1, 2, 3, 4, 5, 6, 7].forEach((hs) => {
      const x = xOf(hs);
      ctx.beginPath();
      ctx.moveTo(x, pad.top);
      ctx.lineTo(x, pad.top + plotH);
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(`${hs}m`, x, pad.top + plotH + 10);
    });

    // Storm submersion zone (> 5.2 m)
    const stormX = xOf(5.2);
    ctx.fillStyle = 'rgba(217, 138, 60, 0.08)';
    ctx.fillRect(stormX, pad.top, width - pad.right - stormX, plotH);

    ctx.save();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(217, 138, 60, 0.65)';
    ctx.beginPath();
    ctx.moveTo(stormX, pad.top);
    ctx.lineTo(stormX, pad.top + plotH);
    ctx.stroke();
    ctx.restore();

    const stormLabel = I18N[state.lang].curveStormLabel || 'STORM 5.2m';
    ctx.fillStyle = 'rgba(217, 138, 60, 0.85)';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'top';
    ctx.fillText(stormLabel, width - pad.right - 8, pad.top + 8);

    // Draw curves for Tp = 6.0, 8.5, 11.0
    const periods = [6.0, 8.5, 11.0];
    periods.forEach((p) => {
      const isHighlight = Math.abs(p - state.highlightPeriod) < 0.1;
      ctx.beginPath();
      for (let hs = hsMin; hs <= 5.2; hs += 0.1) {
        const x = xOf(hs);
        const y = yOf(computeOutputKw(hs, p));
        if (hs === hsMin) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = isHighlight ? '#F4F7FA' : 'rgba(244, 247, 250, 0.28)';
      ctx.lineWidth = isHighlight ? 2.2 : 1.1;
      ctx.stroke();
    });

    // Active operating point from simulator sliders
    const activeKw = computeOutputKw(state.hs, state.tp);
    const activeX = xOf(state.hs);
    const activeY = yOf(activeKw);

    ctx.save();
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = 'rgba(217, 138, 60, 0.55)';
    ctx.beginPath();
    ctx.moveTo(activeX, pad.top);
    ctx.lineTo(activeX, pad.top + plotH);
    ctx.moveTo(pad.left, activeY);
    ctx.lineTo(width - pad.right, activeY);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = '#D98A3C';
    ctx.beginPath();
    ctx.arc(activeX, activeY, 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#F4F7FA';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(activeX, activeY, 9.5, 0, Math.PI * 2);
    ctx.stroke();

    // Hover indicator
    if (curveHoverHs !== null) {
      const hx = xOf(curveHoverHs);
      const hkw = computeOutputKw(curveHoverHs, state.highlightPeriod);
      const hy = yOf(hkw);
      ctx.strokeStyle = 'rgba(244, 247, 250, 0.35)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(hx, pad.top);
      ctx.lineTo(hx, pad.top + plotH);
      ctx.stroke();

      ctx.fillStyle = '#F4F7FA';
      ctx.beginPath();
      ctx.arc(hx, hy, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function setupPowerCurveInteraction() {
    if (!curveCanvas || !curveTooltip) return;

    curveCanvas.addEventListener('pointermove', (e) => {
      const rect = curveCanvas.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const padLeft = 54;
      const padRight = 24;
      const plotW = rect.width - padLeft - padRight;
      if (relX < padLeft || relX > rect.width - padRight) {
        curveHoverHs = null;
        curveTooltip.hidden = true;
        drawPowerCurve();
        return;
      }

      const ratio = (relX - padLeft) / plotW;
      const hs = Math.round((0.5 + ratio * 6.5) * 10) / 10;
      curveHoverHs = hs;
      const kw = computeOutputKw(hs, state.highlightPeriod);

      curveTooltip.hidden = false;
      curveTooltip.textContent = `Hs ${hs.toFixed(1)}m · Tp ${state.highlightPeriod.toFixed(1)}s → ${kw} kW`;
      const leftPos = Math.min(rect.width - 210, Math.max(12, relX + 12));
      curveTooltip.style.left = `${leftPos}px`;
      curveTooltip.style.top = '18px';
      drawPowerCurve();
    });

    curveCanvas.addEventListener('pointerleave', () => {
      curveHoverHs = null;
      curveTooltip.hidden = true;
      drawPowerCurve();
    });

    window.addEventListener('resize', drawPowerCurve);
  }

  /* ==========================================================================
     7. SIMULATOR CONTROLS & UI SYNC
     ========================================================================== */
  function updateSimulatorUI() {
    const metrics = computeMetrics(state.hs, state.tp);
    const dict = I18N[state.lang];

    const hsOut = document.getElementById('hs-value');
    const tpOut = document.getElementById('tp-value');
    if (hsOut) hsOut.textContent = `${state.hs.toFixed(1)} m`;
    if (tpOut) tpOut.textContent = `${state.tp.toFixed(1)} s`;

    const kwEl = document.getElementById('sim-kw');
    const lcoeEl = document.getElementById('sim-lcoe');
    const co2El = document.getElementById('sim-co2');
    const modeEl = document.getElementById('sim-mode');
    const stormNotice = document.getElementById('storm-notice');

    if (kwEl) kwEl.textContent = `${metrics.kw} kW`;
    if (lcoeEl) lcoeEl.textContent = `$${metrics.lcoe} / MWh`;
    if (co2El) co2El.textContent = `${formatNumber(metrics.co2Tonnes)} t`;

    if (modeEl) {
      const modeKey = metrics.mode === 'storm' ? 'modeStorm' : metrics.mode === 'rated' ? 'modeRated' : 'modeNominal';
      modeEl.textContent = dict[modeKey];
      modeEl.classList.toggle('is-storm', metrics.isStorm);
    }

    if (stormNotice) {
      stormNotice.hidden = !metrics.isStorm;
    }

    // Hero live telemetry sync
    const heroWave = document.getElementById('hero-telemetry-wave');
    const heroKw = document.getElementById('hero-telemetry-kw');
    if (heroWave) heroWave.textContent = `Hs ${state.hs.toFixed(1)}m · Tp ${state.tp.toFixed(1)}s`;
    if (heroKw) heroKw.textContent = metrics.isStorm ? dict.modeStorm : `${metrics.kw} kW`;

    drawPowerCurve();
  }

  function setupSimulatorControls() {
    const hsSlider = document.getElementById('hs-slider');
    const tpSlider = document.getElementById('tp-slider');

    if (hsSlider) {
      hsSlider.addEventListener('input', () => {
        state.hs = parseFloat(hsSlider.value);
        document.querySelectorAll('.preset-tab').forEach((b) => b.classList.remove('is-active'));
        updateSimulatorUI();
      });
    }

    if (tpSlider) {
      tpSlider.addEventListener('input', () => {
        state.tp = parseFloat(tpSlider.value);
        document.querySelectorAll('.preset-tab').forEach((b) => b.classList.remove('is-active'));
        updateSimulatorUI();
      });
    }

    document.querySelectorAll('.preset-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-preset');
        const preset = PRESETS[key];
        if (!preset) return;
        state.hs = preset.hs;
        state.tp = preset.tp;
        if (hsSlider) hsSlider.value = String(preset.hs);
        if (tpSlider) tpSlider.value = String(preset.tp);
        document.querySelectorAll('.preset-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
        updateSimulatorUI();
      });
    });

    document.querySelectorAll('.curve-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.highlightPeriod = parseFloat(btn.getAttribute('data-period') || '8.5');
        document.querySelectorAll('.curve-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
        drawPowerCurve();
      });
    });

    const cutawayBtn = document.getElementById('toggle-cutaway');
    if (cutawayBtn) {
      cutawayBtn.addEventListener('click', () => {
        state.cutaway = !state.cutaway;
        cutawayBtn.setAttribute('aria-pressed', state.cutaway ? 'true' : 'false');
      });
    }

    const wireBtn = document.getElementById('toggle-wireframe');
    if (wireBtn) {
      wireBtn.addEventListener('click', () => {
        state.wireframe = !state.wireframe;
        wireBtn.setAttribute('aria-pressed', state.wireframe ? 'true' : 'false');
      });
    }
  }

  /* ==========================================================================
     8. SUBSYSTEM SCHEMATIC & PATENT FILTERS
     ========================================================================== */
  function updateSubsystemVisual(key) {
    const cfg = SUBSYSTEMS[key];
    if (!cfg) return;
    state.activeSubsystem = key;

    const codeEl = document.getElementById('schematic-code');
    const metricEl = document.getElementById('schematic-metric');
    const capEl = document.getElementById('schematic-caption');

    if (codeEl) codeEl.textContent = cfg.code;
    if (metricEl) metricEl.textContent = cfg.metric;
    if (capEl) capEl.textContent = I18N[state.lang][cfg.captionKey];

    document.querySelectorAll('.sch-group').forEach((g) => {
      g.classList.toggle('is-focus', g.id === cfg.focusId);
    });
  }

  function setupSubsystemsAndPatents() {
    document.querySelectorAll('.sub-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-sub');
        document.querySelectorAll('.sub-item').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        updateSubsystemVisual(key);
      });
    });

    document.querySelectorAll('.filter-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('.filter-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
        document.querySelectorAll('#patent-tbody tr').forEach((row) => {
          const status = row.getAttribute('data-status');
          row.hidden = filter !== 'all' && status !== filter;
        });
      });
    });
  }

  /* ==========================================================================
     9. HEADER SCROLL, MOBILE MENU & DATA ROOM DRAWER
     ========================================================================== */
  function setupNavigationAndDrawer() {
    const header = document.getElementById('site-header');
    const onScroll = () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Language switchers (header + footer)
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang'));
      });
    });

    // Mobile menu
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');

    const closeMobileMenu = () => {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
      document.body.classList.remove('scroll-locked');
    };

    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const open = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', open ? 'false' : 'true');
        mobileDrawer.hidden = open;
        document.body.classList.toggle('scroll-locked', !open);
      });

      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });
    }

    // Slide-over Data Room Drawer
    const drawer = document.getElementById('dataroom-drawer');
    const form = document.getElementById('dataroom-form');
    const successBox = document.getElementById('drawer-success');
    const errorBox = document.getElementById('form-error');
    const refCode = document.getElementById('success-ref-code');

    const openDrawer = () => {
      closeMobileMenu();
      if (!drawer) return;
      drawer.hidden = false;
      document.body.classList.add('scroll-locked');
      const firstInput = drawer.querySelector('input');
      if (firstInput) firstInput.focus();
    };

    const closeDrawer = () => {
      if (!drawer) return;
      drawer.hidden = true;
      document.body.classList.remove('scroll-locked');
    };

    document.querySelectorAll('[data-open-drawer="dataroom"]').forEach((btn) => {
      btn.addEventListener('click', openDrawer);
    });

    document.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });

    const doneBtn = document.getElementById('drawer-done-btn');
    if (doneBtn) {
      doneBtn.addEventListener('click', () => {
        closeDrawer();
        if (form && successBox) {
          form.hidden = false;
          successBox.hidden = true;
          form.reset();
        }
      });
    }

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDrawer();
        closeMobileMenu();
      }
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const dict = I18N[state.lang];
        const nameVal = (document.getElementById('inv-name')?.value || '').trim();
        const orgVal = (document.getElementById('inv-org')?.value || '').trim();
        const emailVal = (document.getElementById('inv-email')?.value || '').trim();
        const ndaChecked = Boolean(document.getElementById('inv-nda')?.checked);

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
        if (!nameVal || !orgVal || !emailOk) {
          if (errorBox) {
            errorBox.textContent = dict.errRequired;
            errorBox.hidden = false;
          }
          return;
        }
        if (!ndaChecked) {
          if (errorBox) {
            errorBox.textContent = dict.errNda;
            errorBox.hidden = false;
          }
          return;
        }

        if (errorBox) errorBox.hidden = true;
        const code = `NRD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        if (refCode) refCode.textContent = code;
        form.hidden = true;
        if (successBox) successBox.hidden = false;
      });
    }
  }

  /* ==========================================================================
     10. BOOTSTRAP
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    setupNavigationAndDrawer();
    setupSimulatorControls();
    setupPowerCurveInteraction();
    setupSubsystemsAndPatents();
    applyLanguage('ru');
    initOceanScene();
  });
})();
