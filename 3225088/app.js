(() => {
  'use strict';

  const FREE_DELIVERY_THRESHOLD = 1800;
  const DELIVERY_FEE = 190;
  const PROMO_CODE = 'FIRST15';
  const PROMO_DISCOUNT_RATE = 0.15;
  const STORAGE_KEY = 'skatert_delivery_v6';

  const DISTRICTS = {
    center: {
      id: 'center',
      name: 'Центр, Покровка',
      shortName: 'Центр',
      extraMinutes: 0,
      sampleStreet: 'Покровка, 18'
    },
    patriki: {
      id: 'patriki',
      name: 'Патриаршие пруды',
      shortName: 'Патриаршие',
      extraMinutes: 5,
      sampleStreet: 'Малая Бронная, 24'
    },
    zamoskvorechye: {
      id: 'zamoskvorechye',
      name: 'Замоскворечье',
      shortName: 'Замоскворечье',
      extraMinutes: 5,
      sampleStreet: 'Пятницкая, 31'
    },
    basmanny: {
      id: 'basmanny',
      name: 'Басманный',
      shortName: 'Басманный',
      extraMinutes: 5,
      sampleStreet: 'Старая Басманная, 15'
    },
    khamovniki: {
      id: 'khamovniki',
      name: 'Хамовники',
      shortName: 'Хамовники',
      extraMinutes: 10,
      sampleStreet: 'Усачёва, 29'
    }
  };

  const RESTAURANTS = [
    {
      id: 'pech',
      name: 'Печь и Тесто',
      cuisine: 'pizza',
      cuisineLabel: 'Пицца',
      image: './img/pizza.jpg',
      imagePosClass: '',
      imageAlt: 'Неаполитанская пицца Маргарита с базиликом из дровяной печи',
      description: 'Неаполитанская пицца на 48-часовом тесте из дровяной печи, фокачча и сицилийские лимонады.',
      kitchenNote: 'Дровяная печь · Покровка',
      baseEta: 25,
      minOrder: 900,
      dishes: [
        {
          id: 'pech-margherita',
          category: 'Пицца',
          name: 'Маргарита из дровяной печи',
          weight: '410 г',
          price: 690,
          description: 'Томаты Сан-Марцано, моцарелла фьор ди латте, листья базилика и оливковое масло первого отжима.',
          tags: [{ label: 'Хит', tone: 'hit' }, { label: 'Вегетарианское', tone: 'veg' }],
          sizes: [
            { id: '28cm', label: '28 см · 410 г', delta: 0 },
            { id: '33cm', label: '33 см · 560 г', delta: 240 }
          ],
          addons: [
            { id: 'stracciatella', label: 'Сыр страчателла', price: 190 },
            { id: 'truffle-oil', label: 'Трюфельное масло', price: 140 },
            { id: 'hot-honey', label: 'Острый мёд чили', price: 90 }
          ]
        },
        {
          id: 'pech-mortadella',
          category: 'Пицца',
          name: 'Мортаделла и фисташка',
          weight: '440 г',
          price: 890,
          description: 'Сливочный соус, тонкие слайсы болонской мортаделлы, страчателла и дроблёная сицилийская фисташка.',
          tags: [{ label: 'Хит', tone: 'hit' }],
          sizes: [
            { id: '28cm', label: '28 см · 440 г', delta: 0 },
            { id: '33cm', label: '33 см · 590 г', delta: 260 }
          ],
          addons: [
            { id: 'extra-pistachio', label: 'Двойная фисташка', price: 130 },
            { id: 'parmesan', label: 'Пармезан 24 мес.', price: 120 }
          ]
        },
        {
          id: 'pech-diavola',
          category: 'Пицца',
          name: 'Дьявола с колбасой вентричина',
          weight: '420 г',
          price: 840,
          description: 'Пряная вентричина, моцарелла, запечённый сладкий перец и свежий перец чили.',
          tags: [{ label: 'Острое', tone: 'spicy' }],
          sizes: [
            { id: '28cm', label: '28 см · 420 г', delta: 0 },
            { id: '33cm', label: '33 см · 570 г', delta: 250 }
          ],
          addons: [
            { id: 'jalapeno', label: 'Халапеньо', price: 80 },
            { id: 'gorgonzola', label: 'Сыр горгонзола', price: 160 }
          ]
        },
        {
          id: 'pech-pear',
          category: 'Пицца',
          name: 'Груша и горгонзола дольче',
          weight: '390 г',
          price: 820,
          description: 'Сладкая груша конференц, сливочная горгонзола, грецкий орех и свежий тимьян.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [
            { id: '28cm', label: '28 см · 390 г', delta: 0 },
            { id: '33cm', label: '33 см · 530 г', delta: 240 }
          ],
          addons: [
            { id: 'walnut', label: 'Грецкий орех', price: 95 },
            { id: 'truffle-oil', label: 'Трюфельное масло', price: 140 }
          ]
        },
        {
          id: 'pech-focaccia',
          category: 'Закуски',
          name: 'Фокачча с розмарином и морской солью',
          weight: '210 г',
          price: 310,
          description: 'Пышная тёплая лепёшка с оливковым маслом, веточкой розмарина и чесночным конфи.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: [
            { id: 'pesto-dip', label: 'Соус песто', price: 110 },
            { id: 'olives', label: 'Оливки ночеллара', price: 150 }
          ]
        },
        {
          id: 'pech-lemonade',
          category: 'Напитки',
          name: 'Домашний лимонад красный апельсин',
          weight: '400 мл',
          price: 290,
          description: 'Сицилийский красный апельсин, свежий розмарин и газированная вода со льдом.',
          tags: [],
          sizes: [],
          addons: []
        }
      ]
    },
    {
      id: 'oliva',
      name: 'Траттория Олива',
      cuisine: 'pasta',
      cuisineLabel: 'Паста',
      image: './img/pasta.jpg',
      imagePosClass: 'img-pos-pasta',
      imageAlt: 'Паста фарфалле с домашним базиликовым песто и томатами черри',
      description: 'Свежая паста ручной работы, генуэзский песто, трюфельные соусы и классический тирамису.',
      kitchenNote: 'Свежая паста · Маросейка',
      baseEta: 30,
      minOrder: 1000,
      dishes: [
        {
          id: 'oliva-farfalle',
          category: 'Паста',
          name: 'Фарфалле с домашним песто и черри',
          weight: '320 г',
          price: 760,
          description: 'Паста-бантики, насыщенный песто из свежего базилика, сладкие томаты черри и выдержанный пармезан.',
          tags: [{ label: 'Хит', tone: 'hit' }, { label: 'Вегетарианское', tone: 'veg' }],
          sizes: [
            { id: 'std', label: 'Стандарт · 320 г', delta: 0 },
            { id: 'big', label: 'Большая · 450 г', delta: 230 }
          ],
          addons: [
            { id: 'burrata', label: 'Сыр буррата 80 г', price: 260 },
            { id: 'pine-nuts', label: 'Кедровые орешки', price: 120 },
            { id: 'parmesan', label: 'Экстра пармезан', price: 110 }
          ]
        },
        {
          id: 'oliva-truffle',
          category: 'Паста',
          name: 'Тальятелле с трюфелем и белыми грибами',
          weight: '330 г',
          price: 940,
          description: 'Яичная паста ручной раскатки в сливочном соусе с обжаренными белыми грибами и чёрным трюфелем.',
          tags: [{ label: 'Хит', tone: 'hit' }, { label: 'Вегетарианское', tone: 'veg' }],
          sizes: [
            { id: 'std', label: 'Стандарт · 330 г', delta: 0 },
            { id: 'big', label: 'Большая · 460 г', delta: 260 }
          ],
          addons: [
            { id: 'parmesan', label: 'Экстра пармезан', price: 110 },
            { id: 'truffle-paste', label: 'Доп. трюфельная паста', price: 180 }
          ]
        },
        {
          id: 'oliva-rigatoni',
          category: 'Паста',
          name: 'Ригатони алла водка с креветками',
          weight: '340 г',
          price: 920,
          description: 'Сливочно-томатный соус с лёгкой остротой чили, обжаренные тигровые креветки и листья базилика.',
          tags: [],
          sizes: [
            { id: 'std', label: 'Стандарт · 340 г', delta: 0 },
            { id: 'big', label: 'Большая · 470 г', delta: 260 }
          ],
          addons: [
            { id: 'extra-shrimp', label: 'Доп. креветки', price: 250 },
            { id: 'stracciatella', label: 'Сыр страчателла', price: 190 }
          ]
        },
        {
          id: 'oliva-bruschetta',
          category: 'Закуски',
          name: 'Брускетта со страчателлой и печёным перцем',
          weight: '190 г',
          price: 540,
          description: 'Хрустящий ремесленный хлеб на закваске, сливочная страчателла и маринованный сладкий перец.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: [
            { id: 'anchovies', label: 'Филе анчоусов', price: 160 }
          ]
        },
        {
          id: 'oliva-tiramisu',
          category: 'Десерты',
          name: 'Тирамису классический',
          weight: '160 г',
          price: 480,
          description: 'Печенье савоярди, пропитанное свежесваренным эспрессо, воздушный крем маскарпоне и какао.',
          tags: [{ label: 'Хит', tone: 'hit' }],
          sizes: [],
          addons: []
        }
      ]
    },
    {
      id: 'kuro',
      name: 'Куро Рамен',
      cuisine: 'asian',
      cuisineLabel: 'Азия и рамен',
      image: './img/asian.jpg',
      imagePosClass: '',
      imageAlt: 'Рамен с тигровыми креветками, стручковым горохом и яйцом',
      description: 'Наваристые японские бульоны 14-часовой варки, пшеничная лапша собственного производства и гёдза.',
      kitchenNote: 'Свой бульон · Чистые пруды',
      baseEta: 30,
      minOrder: 850,
      dishes: [
        {
          id: 'kuro-ebi',
          category: 'Рамен',
          name: 'Эби-рамен с тигровыми креветками',
          weight: '480 г',
          price: 820,
          description: 'Ароматный бульон даси, упругая лапша, тигровые креветки, яйцо адзитама, стручковый горох и чёрный кунжут.',
          tags: [{ label: 'Хит', tone: 'hit' }],
          sizes: [
            { id: 'std', label: 'Стандарт · 480 г', delta: 0 },
            { id: 'xl', label: 'XL · 650 г', delta: 220 }
          ],
          addons: [
            { id: 'egg', label: 'Доп. яйцо адзитама', price: 95 },
            { id: 'chili-oil', label: 'Острое масло чили', price: 70 },
            { id: 'shrimp', label: 'Доп. креветки (3 шт.)', price: 260 }
          ]
        },
        {
          id: 'kuro-tonkotsu',
          category: 'Рамен',
          name: 'Тонкоцу-рамен с томлёной свининой',
          weight: '510 г',
          price: 860,
          description: 'Насыщенный 14-часовой бульон, мягкая свинина тясю, грибы шиитаке, сладкая кукуруза и зелёный лук.',
          tags: [{ label: 'Хит', tone: 'hit' }],
          sizes: [
            { id: 'std', label: 'Стандарт · 510 г', delta: 0 },
            { id: 'xl', label: 'XL · 680 г', delta: 230 }
          ],
          addons: [
            { id: 'chashu', label: 'Доп. свинина тясю', price: 210 },
            { id: 'nori', label: 'Хрустящие листы нори', price: 75 }
          ]
        },
        {
          id: 'kuro-gyoza',
          category: 'Закуски',
          name: 'Гёдза со свининой и креветкой',
          weight: '220 г',
          price: 540,
          description: 'Шесть жареных японских пельменей с хрустящей корочкой и соусом понзу.',
          tags: [],
          sizes: [],
          addons: [
            { id: 'spicy-mayo', label: 'Спайси-соус', price: 80 }
          ]
        },
        {
          id: 'kuro-cucumbers',
          category: 'Закуски',
          name: 'Битые огурцы с арахисом и кинзой',
          weight: '180 г',
          price: 360,
          description: 'Хрустящие огурцы в кунжутно-чесночной заправке с жареным арахисом и лёгкой остринкой.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }, { label: 'Острое', tone: 'spicy' }],
          sizes: [],
          addons: []
        },
        {
          id: 'kuro-matcha',
          category: 'Напитки',
          name: 'Холодный чай матча-юдзу',
          weight: '350 мл',
          price: 320,
          description: 'Церемониальная японская матча, цитрусовое пюре юдзу и колотый лёд.',
          tags: [],
          sizes: [],
          addons: []
        }
      ]
    },
    {
      id: 'utro',
      name: 'Утро на Покровке',
      cuisine: 'breakfast',
      cuisineLabel: 'Завтраки',
      image: './img/breakfast.jpg',
      imagePosClass: '',
      imageAlt: 'Бриошь-тост с запечённым яйцом, печёными томатами и свежим салатом',
      description: 'Тёплые завтраки весь день, ремесленная бриошь, фермерские сырники и спешелти-кофе.',
      kitchenNote: 'Завтраки весь день · Покровка',
      baseEta: 20,
      minOrder: 750,
      dishes: [
        {
          id: 'utro-brioche',
          category: 'Завтраки',
          name: 'Бриошь-тост с запечённым яйцом и томатами',
          weight: '290 г',
          price: 640,
          description: 'Тёплый масляный бриошь, яйцо с нежным жидким желтком, карамелизированные томаты и свежий лист салата.',
          tags: [{ label: 'Хит', tone: 'hit' }, { label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: [
            { id: 'salmon', label: 'Слабосолёный лосось', price: 290 },
            { id: 'avocado', label: 'Спелый авокадо', price: 180 },
            { id: 'cheddar', label: 'Сыр чеддер', price: 120 }
          ]
        },
        {
          id: 'utro-shakshuka',
          category: 'Завтраки',
          name: 'Шакшука с фетой и тёплой питой',
          weight: '360 г',
          price: 690,
          description: 'Томлёные томаты с зирой и печёным перцем, два яйца, сыр фета, кинза и свежеиспечённая пита.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: [
            { id: 'extra-pita', label: 'Доп. пита из печи', price: 110 },
            { id: 'chorizo', label: 'Колбаски чоризо', price: 190 }
          ]
        },
        {
          id: 'utro-syrniki',
          category: 'Завтраки',
          name: 'Сырники из фермерского творога',
          weight: '240 г',
          price: 560,
          description: 'Нежные румяные сырники с ванильным соусом англез, густой сметаной и свежей малиной.',
          tags: [{ label: 'Хит', tone: 'hit' }, { label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: [
            { id: 'berries', label: 'Доп. свежие ягоды', price: 160 }
          ]
        },
        {
          id: 'utro-croissant',
          category: 'Выпечка',
          name: 'Круассан с миндальным кремом',
          weight: '120 г',
          price: 340,
          description: 'Слоёный круассан на сливочном масле с кремом франжипан и поджаренными лепестками миндаля.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: []
        },
        {
          id: 'utro-flatwhite',
          category: 'Кофе',
          name: 'Флэт уайт на спешелти-зерне',
          weight: '250 мл',
          price: 310,
          description: 'Эфиопия натуральной обработки с нотами бергамота и бархатной молочной пеной.',
          tags: [],
          sizes: [
            { id: 'cow', label: 'Классическое молоко', delta: 0 },
            { id: 'oat', label: 'Овсяное молоко', delta: 60 }
          ],
          addons: []
        }
      ]
    },
    {
      id: 'poke',
      name: 'Зелёный Боул',
      cuisine: 'poke',
      cuisineLabel: 'Боулы',
      image: './img/poke.jpg',
      imagePosClass: '',
      imageAlt: 'Свежий поке-боул с румяным тофу, бобами эдамаме, овощами и кукурузой',
      description: 'Свежие поке-боулы с охлаждённой рыбой и пряным тофу, хрустящие овощи и крем-супы.',
      kitchenNote: 'Свежие боулы · Солянка',
      baseEta: 25,
      minOrder: 800,
      dishes: [
        {
          id: 'poke-tofu',
          category: 'Боулы',
          name: 'Боул с пряным тофу, эдамаме и яйцами',
          weight: '370 г',
          price: 720,
          description: 'Румяный тофу в специях, бобы эдамаме, сладкая кукуруза, огурец, красная капуста, черри, перепелиные яйца и кунжутный соус.',
          tags: [{ label: 'Хит', tone: 'hit' }, { label: 'Вегетарианское', tone: 'veg' }],
          sizes: [
            { id: 'std', label: 'Стандарт · 370 г', delta: 0 },
            { id: 'big', label: 'Большой · 500 г', delta: 210 }
          ],
          addons: [
            { id: 'salmon-fresh', label: 'Охлаждённый лосось', price: 290 },
            { id: 'avocado', label: 'Авокадо хасс', price: 170 },
            { id: 'peanut-sauce', label: 'Ореховый соус', price: 80 }
          ]
        },
        {
          id: 'poke-salmon',
          category: 'Боулы',
          name: 'Поке с лососем, манго и авокадо',
          weight: '380 г',
          price: 890,
          description: 'Тёплый рис, охлаждённый лосось, спелый манго, авокадо, бобы эдамаме, чука и соус юдзу-понзу.',
          tags: [{ label: 'Хит', tone: 'hit' }],
          sizes: [
            { id: 'std', label: 'Стандарт · 380 г', delta: 0 },
            { id: 'big', label: 'Большой · 510 г', delta: 240 }
          ],
          addons: [
            { id: 'mango', label: 'Доп. манго', price: 140 },
            { id: 'spicy-sauce', label: 'Соус спайси-майонез', price: 80 }
          ]
        },
        {
          id: 'poke-tuna',
          category: 'Боулы',
          name: 'Боул с тунцом татаки и киноа',
          weight: '360 г',
          price: 870,
          description: 'Киноа, обжаренный тунец в кунжуте, редис, огурец, водоросли чука и имбирная заправка.',
          tags: [],
          sizes: [
            { id: 'std', label: 'Стандарт · 360 г', delta: 0 },
            { id: 'big', label: 'Большой · 490 г', delta: 230 }
          ],
          addons: [
            { id: 'avocado', label: 'Авокадо хасс', price: 170 }
          ]
        },
        {
          id: 'poke-pumpkin',
          category: 'Супы',
          name: 'Крем-суп из тыквы на кокосовом молоке',
          weight: '320 г',
          price: 490,
          description: 'Нежный суп из запечённой тыквы с имбирём, тыквенными семечками и хрустящими гренками.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: [
            { id: 'shrimp-soup', label: 'Тигровые креветки', price: 220 }
          ]
        },
        {
          id: 'poke-smoothie',
          category: 'Напитки',
          name: 'Смузи шпинат-манго-имбирь',
          weight: '330 мл',
          price: 360,
          description: 'Без добавленного сахара, холодный отжим из свежего манго, молодого шпината и корня имбиря.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: []
        }
      ]
    },
    {
      id: 'grill',
      name: 'Смэш и Булка',
      cuisine: 'burger',
      cuisineLabel: 'Бургеры',
      image: './img/burger.jpg',
      imagePosClass: '',
      imageAlt: 'Двойной смэш-чизбургер на булочке бриошь с расплавленным чеддером',
      description: 'Мраморные смэш-бургеры с хрустящей корочкой, мягкая бриошь, картофель и батат фри.',
      kitchenNote: 'Гриль-бар · Китай-город',
      baseEta: 25,
      minOrder: 850,
      dishes: [
        {
          id: 'grill-double-smash',
          category: 'Бургеры',
          name: 'Двойной смэш-чизбургер',
          weight: '340 г',
          price: 790,
          description: 'Две тонкие мраморные котлеты с хрустящей корочкой, двойной чеддер, фирменный соус, маринованные огурцы, томат и красный лук в тёплой бриоши.',
          tags: [{ label: 'Хит', tone: 'hit' }],
          sizes: [
            { id: 'double', label: 'Двойная котлета · 340 г', delta: 0 },
            { id: 'triple', label: 'Тройная котлета · 440 г', delta: 240 }
          ],
          addons: [
            { id: 'bacon', label: 'Хрустящий бекон', price: 150 },
            { id: 'jalapeno', label: 'Перец халапеньо', price: 70 },
            { id: 'truffle-aioli', label: 'Трюфельный айоли', price: 110 }
          ]
        },
        {
          id: 'grill-truffle-brie',
          category: 'Бургеры',
          name: 'Трюфельный бургер с сыром бри',
          weight: '330 г',
          price: 860,
          description: 'Сочная мраморная говядина, тающий бри, карамелизированный лук, рукола и трюфельный соус.',
          tags: [{ label: 'Хит', tone: 'hit' }],
          sizes: [
            { id: 'std', label: 'Классика · 330 г', delta: 0 },
            { id: 'double', label: 'Двойная котлета · 430 г', delta: 250 }
          ],
          addons: [
            { id: 'bacon', label: 'Хрустящий бекон', price: 150 },
            { id: 'egg-fried', label: 'Жареное яйцо', price: 95 }
          ]
        },
        {
          id: 'grill-crispy-chicken',
          category: 'Бургеры',
          name: 'Криспи чикен с салатом коулслоу',
          weight: '320 г',
          price: 690,
          description: 'Филе бедра цыплёнка в хрустящей панировке, свежий коулслоу, маринованные огурцы и медово-горчичный соус.',
          tags: [],
          sizes: [],
          addons: [
            { id: 'cheddar', label: 'Сыр чеддер', price: 90 },
            { id: 'jalapeno', label: 'Перец халапеньо', price: 70 }
          ]
        },
        {
          id: 'grill-fries',
          category: 'Гарниры',
          name: 'Картофель фри с пармезаном и розмарином',
          weight: '180 г',
          price: 340,
          description: 'Хрустящие ломтики картофеля, тёртый пармезан, свежий розмарин и соус тартар.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: [
            { id: 'cheese-dip', label: 'Сырный соус', price: 85 }
          ]
        },
        {
          id: 'grill-batat',
          category: 'Гарниры',
          name: 'Батат фри с копчёным айоли',
          weight: '180 г',
          price: 410,
          description: 'Сладкий батат с хлопьями морской соли, паприкой и домашним копчёным айоли.',
          tags: [{ label: 'Вегетарианское', tone: 'veg' }],
          sizes: [],
          addons: []
        }
      ]
    }
  ];

  const UPSELL_ITEMS = [
    { restaurantId: 'pech', dishId: 'pech-focaccia' },
    { restaurantId: 'pech', dishId: 'pech-lemonade' },
    { restaurantId: 'grill', dishId: 'grill-batat' }
  ];

  const state = {
    districtId: 'center',
    street: 'Покровка, 18',
    apt: '',
    entrance: '',
    floor: '',
    cuisine: 'all',
    maxTime: 'all',
    favoritesOnly: false,
    searchQuery: '',
    sortBy: 'featured',
    favorites: [],
    cart: [],
    promoApplied: false,
    deliveryMode: 'asap',
    paymentMethod: 'card',
    activeRestaurantId: null,
    activeMenuCategory: 'all',
    configuring: null,
    drawerStep: 'cart',
    trackerTimer: null
  };

  const els = {};

  function qs(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRub(amount) {
    return `${Math.round(amount).toLocaleString('ru-RU')} ₽`;
  }

  function pluralize(count, one, few, many) {
    const mod10 = count % 10;
    const mod100 = count % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function getDistrict() {
    return DISTRICTS[state.districtId] || DISTRICTS.center;
  }

  function getRestaurantEta(restaurant) {
    const min = restaurant.baseEta + getDistrict().extraMinutes;
    return { min, max: min + 5, label: `${min}–${min + 5} мин` };
  }

  function getRestaurantById(id) {
    return RESTAURANTS.find((r) => r.id === id) || null;
  }

  function getDishById(restaurant, dishId) {
    if (!restaurant) return null;
    return restaurant.dishes.find((d) => d.id === dishId) || null;
  }

  function loadPersistedState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        if (parsed.districtId && DISTRICTS[parsed.districtId]) state.districtId = parsed.districtId;
        if (typeof parsed.street === 'string' && parsed.street.trim()) state.street = parsed.street.trim();
        if (typeof parsed.apt === 'string') state.apt = parsed.apt;
        if (typeof parsed.entrance === 'string') state.entrance = parsed.entrance;
        if (typeof parsed.floor === 'string') state.floor = parsed.floor;
        if (Array.isArray(parsed.favorites)) state.favorites = parsed.favorites.filter((id) => typeof id === 'string');
        if (Array.isArray(parsed.cart)) state.cart = parsed.cart.filter((item) => item && item.key && item.qty > 0);
        if (typeof parsed.promoApplied === 'boolean') state.promoApplied = parsed.promoApplied;
      }
    } catch (_) {
      // Storage disabled or unavailable
    }
  }

  function persistState() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          districtId: state.districtId,
          street: state.street,
          apt: state.apt,
          entrance: state.entrance,
          floor: state.floor,
          favorites: state.favorites,
          cart: state.cart,
          promoApplied: state.promoApplied
        })
      );
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function showToast(message, tone = 'default') {
    const region = els.toastRegion;
    if (!region) return;
    region.innerHTML = '';
    const toast = document.createElement('div');
    toast.className = `toast${tone === 'green' ? ' toast--green' : ''}`;
    toast.textContent = message;
    region.appendChild(toast);
    window.setTimeout(() => {
      if (!toast.isConnected) return;
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      window.setTimeout(() => toast.remove(), 220);
    }, 2400);
  }

  function syncBodyOverlayState() {
    const anyOpen =
      !els.addressModal.hidden ||
      !els.menuModal.hidden ||
      !els.dishModal.hidden ||
      !els.cartDrawer.hidden;
    document.body.classList.toggle('has-overlay', anyOpen);
  }

  function syncAddressUI() {
    const district = getDistrict();
    const street = state.street.trim() || district.sampleStreet;
    const compactLabel = `${district.shortName} · ${street}`;

    els.headerAddressText.textContent = compactLabel;
    els.activeZoneSubtitle.textContent = `Доставка по адресу: ${compactLabel}`;
    els.checkoutAddressSummary.textContent = compactLabel;

    const minEta = Math.min(...RESTAURANTS.map((r) => getRestaurantEta(r).min));
    const maxEta = Math.max(...RESTAURANTS.map((r) => getRestaurantEta(r).max));
    els.heroEtaSummary.textContent = `6 кухонь открыты · доставим за ${minEta}–${maxEta} мин`;
    els.checkoutEtaFast.textContent = `${minEta + 5}–${maxEta} мин`;

    if (els.heroDistrictSelect.value !== state.districtId) {
      els.heroDistrictSelect.value = state.districtId;
    }
    if (document.activeElement !== els.heroStreetInput) {
      els.heroStreetInput.value = street;
    }
    if (document.activeElement !== els.modalStreetInput) {
      els.modalStreetInput.value = street;
    }
    els.modalAptInput.value = state.apt;
    els.modalEntranceInput.value = state.entrance;
    els.modalFloorInput.value = state.floor;
    if (document.activeElement !== els.checkoutApt) {
      els.checkoutApt.value = state.apt;
    }

    els.modalDistrictChips.querySelectorAll('.district-chip').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.district === state.districtId);
    });

    els.zoneCards.querySelectorAll('.zone-card').forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.zone === state.districtId);
    });
  }

  function setAddress(districtId, street, extra = {}) {
    if (districtId && DISTRICTS[districtId]) {
      state.districtId = districtId;
    }
    const district = getDistrict();
    state.street = (street && street.trim()) ? street.trim() : district.sampleStreet;
    if (typeof extra.apt === 'string') state.apt = extra.apt.trim();
    if (typeof extra.entrance === 'string') state.entrance = extra.entrance.trim();
    if (typeof extra.floor === 'string') state.floor = extra.floor.trim();

    persistState();
    syncAddressUI();
    renderRestaurants();
    if (!els.menuModal.hidden && state.activeRestaurantId) {
      renderMenuModalHeader();
    }
  }

  function detectGeolocation(triggerBtn, statusEl) {
    if (triggerBtn) triggerBtn.classList.add('is-loading');
    if (statusEl) statusEl.textContent = 'Определяем координаты района...';

    const applyDetected = (districtId, street, msg) => {
      if (triggerBtn) triggerBtn.classList.remove('is-loading');
      setAddress(districtId, street);
      if (statusEl) statusEl.textContent = msg;
      showToast(`Адрес обновлён: ${DISTRICTS[districtId].shortName} · ${street}`, 'green');
    };

    const pickSimulatedLocation = () => {
      const options = [
        { id: 'center', street: 'Покровка, 18' },
        { id: 'patriki', street: 'Малая Бронная, 24' },
        { id: 'zamoskvorechye', street: 'Пятницкая, 31' }
      ];
      const currentIdx = options.findIndex((o) => o.id === state.districtId);
      const next = options[(currentIdx + 1) % options.length];
      applyDetected(next.id, next.street, `Определён район: ${DISTRICTS[next.id].name}`);
    };

    if ('geolocation' in navigator) {
      let settled = false;
      const fallbackTimer = window.setTimeout(() => {
        if (!settled) {
          settled = true;
          pickSimulatedLocation();
        }
      }, 900);

      navigator.geolocation.getCurrentPosition(
        () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(fallbackTimer);
          applyDetected('center', 'Покровка, 18', 'Геолокация подтверждена: Центр, Покровка');
        },
        () => {
          if (settled) return;
          settled = true;
          window.clearTimeout(fallbackTimer);
          pickSimulatedLocation();
        },
        { timeout: 800, maximumAge: 60000 }
      );
    } else {
      window.setTimeout(pickSimulatedLocation, 450);
    }
  }

  function getRestaurantCartQty(restaurantId) {
    return state.cart
      .filter((item) => item.restaurantId === restaurantId)
      .reduce((sum, item) => sum + item.qty, 0);
  }

  function getFilteredRestaurants() {
    const query = state.searchQuery.trim().toLowerCase();

    const list = RESTAURANTS.map((rest) => {
      const eta = getRestaurantEta(rest);
      const matchedDishes = query
        ? rest.dishes.filter(
            (d) =>
              d.name.toLowerCase().includes(query) ||
              d.description.toLowerCase().includes(query) ||
              d.category.toLowerCase().includes(query)
          )
        : [];
      const matchesRest =
        !query ||
        rest.name.toLowerCase().includes(query) ||
        rest.cuisineLabel.toLowerCase().includes(query) ||
        rest.description.toLowerCase().includes(query) ||
        matchedDishes.length > 0;

      return { rest, eta, matchedDishes, matchesRest };
    }).filter(({ rest, eta, matchesRest }) => {
      if (!matchesRest) return false;
      if (state.cuisine !== 'all' && rest.cuisine !== state.cuisine) return false;
      if (state.maxTime !== 'all' && eta.max > Number(state.maxTime)) return false;
      if (state.favoritesOnly && !state.favorites.includes(rest.id)) return false;
      return true;
    });

    if (state.sortBy === 'fastest') {
      list.sort((a, b) => a.eta.min - b.eta.min || a.rest.minOrder - b.rest.minOrder);
    } else if (state.sortBy === 'minOrder') {
      list.sort((a, b) => a.rest.minOrder - b.rest.minOrder || a.eta.min - b.eta.min);
    }

    return list;
  }

  function renderRestaurants() {
    const items = getFilteredRestaurants();
    const count = items.length;
    els.resultsCounter.textContent = `Показано ${count} ${pluralize(count, 'ресторан', 'ресторана', 'ресторанов')}`;

    if (count === 0) {
      els.restaurantGrid.innerHTML = '';
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.restaurantGrid.innerHTML = items
      .map(({ rest, eta, matchedDishes }) => {
        const isFav = state.favorites.includes(rest.id);
        const inCartQty = getRestaurantCartQty(rest.id);
        const matchedHtml =
          matchedDishes.length > 0
            ? `<div class="card-matched-dishes">${matchedDishes
                .slice(0, 2)
                .map((d) => `<span class="matched-dish-chip">${escapeHtml(d.name)} · ${formatRub(d.price)}</span>`)
                .join('')}</div>`
            : '';

        return `
          <article class="restaurant-card" data-id="${rest.id}">
            <div class="card-media" data-open-menu="${rest.id}">
              <img
                class="${rest.imagePosClass}"
                src="${rest.image}"
                alt="${escapeHtml(rest.imageAlt)}"
                width="900"
                height="600"
                loading="lazy"
              >
              <span class="eta-badge num">${eta.label}</span>
              <button
                type="button"
                class="fav-btn"
                data-toggle-fav="${rest.id}"
                aria-pressed="${isFav ? 'true' : 'false'}"
                aria-label="${isFav ? 'Убрать из избранного' : 'Добавить в избранное'} ${escapeHtml(rest.name)}"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
              </button>
              ${
                inCartQty > 0
                  ? `<span class="card-in-cart-pill num">В корзине: ${inCartQty}</span>`
                  : ''
              }
            </div>
            <div class="card-body">
              <div class="card-header-row">
                <button type="button" class="card-title-btn" data-open-menu="${rest.id}">${escapeHtml(rest.name)}</button>
                <span class="card-cuisine-tag">${escapeHtml(rest.cuisineLabel)}</span>
              </div>
              <p class="card-desc">${escapeHtml(rest.description)}</p>
              ${matchedHtml}
              <div class="card-meta-row">
                <span class="num">Заказ от ${formatRub(rest.minOrder)}</span>
                <span class="meta-pill-free">0 ₽ от 1 800 ₽</span>
              </div>
              <div class="card-footer-action">
                <button type="button" class="btn card-open-btn" data-open-menu="${rest.id}">
                  Открыть меню (${rest.dishes.length})
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderMenuModalHeader() {
    const rest = getRestaurantById(state.activeRestaurantId);
    if (!rest) return;
    const eta = getRestaurantEta(rest);

    els.menuHeroImg.src = rest.image;
    els.menuHeroImg.alt = rest.imageAlt;
    els.menuHeroImg.className = rest.imagePosClass;
    els.menuModalTitle.textContent = rest.name;
    els.menuHeroDesc.textContent = rest.description;
    els.menuHeroMeta.innerHTML = `
      <span class="meta-chip num">Доставка ${eta.label}</span>
      <span class="meta-chip num">Мин. заказ ${formatRub(rest.minOrder)}</span>
      <span class="meta-chip meta-chip--green">0 ₽ от 1 800 ₽</span>
      <span class="meta-chip">${escapeHtml(rest.kitchenNote)}</span>
    `;
  }

  function renderMenuDishes() {
    const rest = getRestaurantById(state.activeRestaurantId);
    if (!rest) return;

    const categories = ['Все блюда', ...new Set(rest.dishes.map((d) => d.category))];
    if (!categories.includes(state.activeMenuCategory)) {
      state.activeMenuCategory = 'Все блюда';
    }

    els.menuCategoryTabs.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            class="menu-tab${cat === state.activeMenuCategory ? ' is-active' : ''}"
            role="tab"
            aria-selected="${cat === state.activeMenuCategory ? 'true' : 'false'}"
            data-menu-cat="${escapeHtml(cat)}"
          >${escapeHtml(cat)}</button>
        `
      )
      .join('');

    const visibleDishes =
      state.activeMenuCategory === 'Все блюда'
        ? rest.dishes
        : rest.dishes.filter((d) => d.category === state.activeMenuCategory);

    els.menuDishList.innerHTML = visibleDishes
      .map((dish) => {
        const hasOptions = (dish.sizes && dish.sizes.length > 0) || (dish.addons && dish.addons.length > 0);
        const qtyInCart = state.cart
          .filter((item) => item.restaurantId === rest.id && item.dishId === dish.id)
          .reduce((sum, item) => sum + item.qty, 0);

        const tagsHtml = dish.tags.length
          ? `<div class="dish-tags">${dish.tags
              .map((t) => `<span class="dish-tag dish-tag--${t.tone}">${escapeHtml(t.label)}</span>`)
              .join('')}</div>`
          : '';

        return `
          <article class="dish-card">
            <div>
              <div class="dish-card__top">
                <h3 class="dish-card__name">${escapeHtml(dish.name)}</h3>
                <span class="dish-card__weight num">${escapeHtml(dish.weight)}</span>
              </div>
              <p class="dish-card__desc">${escapeHtml(dish.description)}</p>
              ${tagsHtml}
            </div>
            <div class="dish-card__bottom">
              <span class="dish-card__price num">${formatRub(dish.price)}</span>
              <div class="dish-card__actions">
                ${
                  hasOptions
                    ? `<button type="button" class="dish-config-btn" data-config-dish="${dish.id}">Порция и добавки</button>`
                    : ''
                }
                <button
                  type="button"
                  class="dish-quick-add${qtyInCart > 0 ? ' is-added' : ''}"
                  data-quick-add="${dish.id}"
                >${qtyInCart > 0 ? `В корзине (${qtyInCart})` : '+ Добавить'}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    updateMenuModalFooter();
  }

  function updateMenuModalFooter() {
    const totals = calculateTotals();
    if (totals.itemCount === 0) {
      els.menuModalFooter.hidden = true;
      return;
    }
    els.menuModalFooter.hidden = false;
    els.menuFooterItems.textContent = `${totals.itemCount} ${pluralize(totals.itemCount, 'блюдо', 'блюда', 'блюд')} в корзине`;
    els.menuFooterTotal.textContent = formatRub(totals.subtotal);
  }

  function openRestaurantMenu(restaurantId) {
    const rest = getRestaurantById(restaurantId);
    if (!rest) return;
    state.activeRestaurantId = restaurantId;
    state.activeMenuCategory = 'Все блюда';
    renderMenuModalHeader();
    renderMenuDishes();
    els.menuModal.hidden = false;
    syncBodyOverlayState();
  }

  function closeModal(modalId) {
    const modal = qs(modalId);
    if (modal) modal.hidden = true;
    syncBodyOverlayState();
  }

  function openDishConfigurator(restaurantId, dishId) {
    const rest = getRestaurantById(restaurantId);
    const dish = getDishById(rest, dishId);
    if (!rest || !dish) return;

    state.configuring = {
      restaurantId: rest.id,
      dishId: dish.id,
      sizeId: dish.sizes && dish.sizes.length ? dish.sizes[0].id : null,
      addonIds: [],
      qty: 1,
      note: ''
    };

    els.dishModalRestaurant.textContent = rest.name;
    els.dishModalTitle.textContent = dish.name;
    els.dishModalDesc.textContent = `${dish.description} (${dish.weight})`;
    els.dishNoteInput.value = '';

    if (dish.sizes && dish.sizes.length) {
      els.dishSizeSection.hidden = false;
      els.dishSizeOptions.innerHTML = dish.sizes
        .map(
          (size, idx) => `
            <button
              type="button"
              class="size-option-btn${idx === 0 ? ' is-selected' : ''}"
              role="radio"
              aria-checked="${idx === 0 ? 'true' : 'false'}"
              data-size-id="${size.id}"
            >
              <strong>${escapeHtml(size.label)}</strong>
              <span class="num">${size.delta > 0 ? `+${formatRub(size.delta)}` : 'Базовая цена'}</span>
            </button>
          `
        )
        .join('');
    } else {
      els.dishSizeSection.hidden = true;
      els.dishSizeOptions.innerHTML = '';
    }

    if (dish.addons && dish.addons.length) {
      els.dishAddonSection.hidden = false;
      els.dishAddonOptions.innerHTML = dish.addons
        .map(
          (addon) => `
            <label class="addon-row">
              <span class="addon-row__left">
                <input type="checkbox" value="${addon.id}" data-addon-check>
                <span>${escapeHtml(addon.label)}</span>
              </span>
              <span class="addon-row__price num">+${formatRub(addon.price)}</span>
            </label>
          `
        )
        .join('');
    } else {
      els.dishAddonSection.hidden = true;
      els.dishAddonOptions.innerHTML = '';
    }

    updateDishConfiguratorPrice();
    els.dishModal.hidden = false;
    syncBodyOverlayState();
  }

  function updateDishConfiguratorPrice() {
    if (!state.configuring) return;
    const rest = getRestaurantById(state.configuring.restaurantId);
    const dish = getDishById(rest, state.configuring.dishId);
    if (!dish) return;

    let unitPrice = dish.price;
    if (state.configuring.sizeId && dish.sizes) {
      const size = dish.sizes.find((s) => s.id === state.configuring.sizeId);
      if (size) unitPrice += size.delta;
    }
    if (dish.addons) {
      state.configuring.addonIds.forEach((aid) => {
        const addon = dish.addons.find((a) => a.id === aid);
        if (addon) unitPrice += addon.price;
      });
    }

    els.dishQtyValue.textContent = String(state.configuring.qty);
    els.dishConfirmPrice.textContent = formatRub(unitPrice * state.configuring.qty);
  }

  function addToCart({ restaurantId, dishId, sizeId = null, addonIds = [], note = '', qty = 1 }) {
    const rest = getRestaurantById(restaurantId);
    const dish = getDishById(rest, dishId);
    if (!rest || !dish) return;

    const chosenSize =
      sizeId && dish.sizes ? dish.sizes.find((s) => s.id === sizeId) : dish.sizes && dish.sizes[0] ? dish.sizes[0] : null;
    const sortedAddons = [...addonIds].sort();
    const chosenAddons = (dish.addons || []).filter((a) => sortedAddons.includes(a.id));

    const unitPrice =
      dish.price +
      (chosenSize ? chosenSize.delta : 0) +
      chosenAddons.reduce((sum, a) => sum + a.price, 0);

    const cleanNote = note.trim();
    const key = [
      restaurantId,
      dishId,
      chosenSize ? chosenSize.id : 'base',
      sortedAddons.join(','),
      cleanNote.toLowerCase()
    ].join('|');

    const existing = state.cart.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
      const optionsParts = [];
      if (chosenSize) optionsParts.push(chosenSize.label);
      if (chosenAddons.length) {
        optionsParts.push(`+ ${chosenAddons.map((a) => a.label).join(', ')}`);
      }
      if (cleanNote) optionsParts.push(`«${cleanNote}»`);

      state.cart.push({
        key,
        restaurantId: rest.id,
        restaurantName: rest.name,
        dishId: dish.id,
        name: dish.name,
        optionsSummary: optionsParts.join(' · '),
        unitPrice,
        qty
      });
    }

    persistState();
    renderCartUI();
    renderRestaurants();
    if (!els.menuModal.hidden && state.activeRestaurantId) {
      renderMenuDishes();
    }

    els.cartTrigger.classList.remove('is-pulsing');
    void els.cartTrigger.offsetWidth;
    els.cartTrigger.classList.add('is-pulsing');
    showToast(`Добавлено: ${dish.name}`, 'green');
  }

  function updateCartItemQty(key, delta) {
    const idx = state.cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    persistState();
    renderCartUI();
    renderRestaurants();
    if (!els.menuModal.hidden && state.activeRestaurantId) {
      renderMenuDishes();
    }
  }

  function clearCart() {
    state.cart = [];
    persistState();
    renderCartUI();
    renderRestaurants();
    if (!els.menuModal.hidden && state.activeRestaurantId) {
      renderMenuDishes();
    }
  }

  function calculateTotals() {
    const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const discount = state.promoApplied ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD || itemCount === 0;
    const deliveryFee = itemCount === 0 ? 0 : isFreeDelivery ? 0 : DELIVERY_FEE;
    const grandTotal = afterDiscount + deliveryFee;
    const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

    return {
      itemCount,
      subtotal,
      discount,
      deliveryFee,
      grandTotal,
      isFreeDelivery,
      remainingForFree
    };
  }

  function applyPromoCode(rawCode, silent = false) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) {
      els.promoFeedback.className = 'promo-feedback is-err';
      els.promoFeedback.textContent = 'Введите промокод, например FIRST15.';
      return false;
    }

    if (code === PROMO_CODE) {
      state.promoApplied = true;
      persistState();
      renderCartUI();
      if (!silent) {
        showToast('Промокод FIRST15 активирован — скидка 15%', 'green');
      }
      return true;
    }

    els.promoFeedback.className = 'promo-feedback is-err';
    els.promoFeedback.textContent = `Промокод «${code}» не найден. Попробуйте FIRST15.`;
    return false;
  }

  function removePromoCode() {
    state.promoApplied = false;
    persistState();
    renderCartUI();
  }

  function renderCartUI() {
    const totals = calculateTotals();

    els.cartCount.textContent = String(totals.itemCount);
    els.headerCartSum.hidden = totals.itemCount === 0;
    els.headerCartSum.textContent = formatRub(totals.grandTotal);

    els.mobileCartBar.hidden = totals.itemCount === 0;
    document.body.classList.toggle('has-mobile-cart', totals.itemCount > 0);
    els.mobileCartCount.textContent = String(totals.itemCount);
    els.mobileCartTotal.textContent = formatRub(totals.grandTotal);

    // Free delivery progress bar
    const progressPct = Math.min(100, Math.round((totals.subtotal / FREE_DELIVERY_THRESHOLD) * 100));
    els.freeDeliveryFill.style.width = `${progressPct}%`;
    els.freeDeliveryProgress.setAttribute('aria-valuenow', String(Math.min(totals.subtotal, FREE_DELIVERY_THRESHOLD)));

    if (totals.itemCount === 0) {
      els.freeDeliveryBox.classList.remove('is-free');
      els.freeDeliveryText.textContent = 'Бесплатная доставка от 1 800 ₽';
      els.freeDeliveryRemaining.textContent = '1 800 ₽';
    } else if (totals.remainingForFree > 0) {
      els.freeDeliveryBox.classList.remove('is-free');
      els.freeDeliveryText.textContent = 'До бесплатной доставки осталось';
      els.freeDeliveryRemaining.textContent = formatRub(totals.remainingForFree);
    } else {
      els.freeDeliveryBox.classList.add('is-free');
      els.freeDeliveryText.textContent = 'Бесплатная доставка активирована';
      els.freeDeliveryRemaining.textContent = '0 ₽';
    }

    const isEmpty = totals.itemCount === 0;
    els.clearCartBtn.hidden = isEmpty || state.drawerStep !== 'cart';
    els.cartEmptyState.hidden = !isEmpty;
    els.cartItemsList.hidden = isEmpty;
    els.cartUpsell.hidden = isEmpty;
    els.promoBox.hidden = isEmpty;
    els.cartStepFooter.hidden = isEmpty;

    if (!isEmpty) {
      const uniqueRestaurants = new Set(state.cart.map((item) => item.restaurantId));
      const multiNote =
        uniqueRestaurants.size > 1
          ? `<div class="cart-multi-note">Объединённая доставка из ${uniqueRestaurants.size} ресторанов одним курьером.</div>`
          : '';

      els.cartItemsList.innerHTML =
        multiNote +
        state.cart
          .map(
            (item) => `
              <div class="cart-item" data-cart-key="${escapeHtml(item.key)}">
                <div class="cart-item__top">
                  <div>
                    <span class="cart-item__rest">${escapeHtml(item.restaurantName)}</span>
                    <div class="cart-item__name">${escapeHtml(item.name)}</div>
                    ${
                      item.optionsSummary
                        ? `<div class="cart-item__options">${escapeHtml(item.optionsSummary)}</div>`
                        : ''
                    }
                  </div>
                  <button
                    type="button"
                    class="cart-item__remove"
                    data-remove-item="${escapeHtml(item.key)}"
                    aria-label="Удалить ${escapeHtml(item.name)}"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                  </button>
                </div>
                <div class="cart-item__bottom">
                  <span class="cart-item__price num">${formatRub(item.unitPrice * item.qty)}</span>
                  <div class="cart-stepper">
                    <button type="button" data-qty-dec="${escapeHtml(item.key)}" aria-label="Уменьшить количество">−</button>
                    <span class="num">${item.qty}</span>
                    <button type="button" data-qty-inc="${escapeHtml(item.key)}" aria-label="Увеличить количество">+</button>
                  </div>
                </div>
              </div>
            `
          )
          .join('');

      // Upsell cards (filter out items already in cart)
      const availableUpsells = UPSELL_ITEMS.map(({ restaurantId, dishId }) => {
        const rest = getRestaurantById(restaurantId);
        const dish = getDishById(rest, dishId);
        return rest && dish ? { rest, dish } : null;
      }).filter((entry) => entry && !state.cart.some((ci) => ci.dishId === entry.dish.id));

      if (availableUpsells.length > 0) {
        els.cartUpsell.hidden = false;
        els.upsellGrid.innerHTML = availableUpsells
          .map(
            ({ rest, dish }) => `
              <div class="upsell-card">
                <div class="upsell-card__info">
                  <strong>${escapeHtml(dish.name)}</strong>
                  <span>${escapeHtml(rest.name)} · ${escapeHtml(dish.weight)}</span>
                </div>
                <button
                  type="button"
                  class="upsell-add-btn num"
                  data-upsell-rest="${rest.id}"
                  data-upsell-dish="${dish.id}"
                >+ ${formatRub(dish.price)}</button>
              </div>
            `
          )
          .join('');
      } else {
        els.cartUpsell.hidden = true;
      }

      // Promo feedback state
      if (state.promoApplied) {
        els.promoInput.value = PROMO_CODE;
        els.promoHint.hidden = true;
        els.promoFeedback.className = 'promo-feedback is-ok';
        els.promoFeedback.innerHTML = `
          <span class="promo-active-pill">
            Промокод FIRST15 (−15%) применён
            <button type="button" class="promo-remove-btn" id="removePromoBtn" aria-label="Отменить промокод">×</button>
          </span>
        `;
      } else {
        els.promoHint.hidden = false;
        if (els.promoFeedback.querySelector('#removePromoBtn')) {
          els.promoFeedback.textContent = '';
        }
      }

      // Totals
      els.subtotalAmount.textContent = formatRub(totals.subtotal);
      els.discountRow.hidden = !state.promoApplied;
      els.discountAmount.textContent = `−${formatRub(totals.discount)}`;
      els.deliveryFeeAmount.textContent = totals.deliveryFee === 0 ? 'Бесплатно' : formatRub(totals.deliveryFee);
      els.grandTotalAmount.textContent = formatRub(totals.grandTotal);
      els.checkoutGrandTotal.textContent = formatRub(totals.grandTotal);
    }

    updateMenuModalFooter();
  }

  function setDrawerStep(step) {
    state.drawerStep = step;
    els.cartStepView.hidden = step !== 'cart';
    els.checkoutStepView.hidden = step !== 'checkout';
    els.orderSuccessView.hidden = step !== 'success';
    els.drawerBackBtn.hidden = step !== 'checkout';
    els.clearCartBtn.hidden = step !== 'cart' || state.cart.length === 0;

    if (step === 'cart') {
      els.cartDrawerTitle.textContent = 'Корзина';
    } else if (step === 'checkout') {
      els.cartDrawerTitle.textContent = 'Оформление заказа';
      els.checkoutError.hidden = true;
      syncAddressUI();
      renderCartUI();
    } else if (step === 'success') {
      els.cartDrawerTitle.textContent = 'Статус заказа';
    }
  }

  function openCartDrawer(step = 'cart') {
    setDrawerStep(step);
    renderCartUI();
    els.cartDrawer.hidden = false;
    syncBodyOverlayState();
  }

  function closeCartDrawer() {
    els.cartDrawer.hidden = true;
    if (state.drawerStep === 'success') {
      setDrawerStep('cart');
    }
    syncBodyOverlayState();
  }

  function startOrderTrackerSimulation() {
    if (state.trackerTimer) {
      window.clearInterval(state.trackerTimer);
      state.trackerTimer = null;
    }

    const steps = Array.from(els.orderTracker.querySelectorAll('.tracker-step'));
    let currentIdx = 1;

    const paint = () => {
      steps.forEach((stepEl, idx) => {
        stepEl.classList.toggle('is-done', idx < currentIdx);
        stepEl.classList.toggle('is-current', idx === currentIdx);
      });
    };

    paint();
    state.trackerTimer = window.setInterval(() => {
      if (currentIdx < steps.length - 1) {
        currentIdx += 1;
        paint();
      } else {
        window.clearInterval(state.trackerTimer);
        state.trackerTimer = null;
      }
    }, 5500);
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    const name = els.customerName.value.trim();
    const phone = els.customerPhone.value.trim();
    const digits = phone.replace(/\D/g, '');

    if (!name) {
      els.checkoutError.textContent = 'Укажите имя получателя.';
      els.checkoutError.hidden = false;
      els.customerName.focus();
      return;
    }
    if (digits.length < 10) {
      els.checkoutError.textContent = 'Введите корректный номер телефона (минимум 10 цифр).';
      els.checkoutError.hidden = false;
      els.customerPhone.focus();
      return;
    }

    els.checkoutError.hidden = true;

    const totals = calculateTotals();
    const orderNum = `СК-${Math.floor(4100 + Math.random() * 5800)}`;
    const district = getDistrict();
    const street = state.street.trim() || district.sampleStreet;
    const apt = els.checkoutApt.value.trim();
    const fullAddress = `${district.shortName} · ${street}${apt ? `, кв. ${apt}` : ''}`;
    const timingText =
      state.deliveryMode === 'asap'
        ? els.checkoutEtaFast.textContent
        : els.deliverySlotSelect.value;

    const paymentLabels = {
      card: 'Картой онлайн',
      sbp: 'СБП',
      courier: 'Картой курьеру'
    };

    const itemsSnapshot = state.cart.map((i) => `${i.name} × ${i.qty}`).join(', ');

    els.successOrderNumber.textContent = `Заказ №${orderNum} принят`;
    els.successEtaNote.textContent = `Привезём по адресу ${fullAddress} (${timingText}).`;
    els.orderReceiptCard.innerHTML = `
      <div><strong>Получатель:</strong> ${escapeHtml(name)}, ${escapeHtml(phone)}</div>
      <div><strong>Состав:</strong> ${escapeHtml(itemsSnapshot)}</div>
      <div><strong>Оплата:</strong> ${escapeHtml(paymentLabels[state.paymentMethod] || 'Картой онлайн')}</div>
      <div><strong>Итого:</strong> <span class="num">${formatRub(totals.grandTotal)}</span></div>
    `;

    state.apt = apt;
    state.cart = [];
    persistState();
    renderCartUI();
    renderRestaurants();
    setDrawerStep('success');
    startOrderTrackerSimulation();
    showToast(`Заказ №${orderNum} отправлен на кухню`, 'green');
  }

  function cacheElements() {
    const ids = [
      'headerAddressBtn',
      'headerAddressText',
      'headerPromoBtn',
      'cartTrigger',
      'headerCartSum',
      'cartCount',
      'heroEtaSummary',
      'heroAddressForm',
      'heroDistrictSelect',
      'heroStreetInput',
      'heroGeoBtn',
      'heroQuickOrderBtn',
      'activeZoneSubtitle',
      'catalogSearch',
      'searchClearBtn',
      'categoryRail',
      'favoritesFilterBtn',
      'resultsCounter',
      'sortSelect',
      'restaurantGrid',
      'emptyState',
      'resetFiltersBtn',
      'zoneCards',
      'footerAddressBtn',
      'footerCartBtn',
      'mobileCartBar',
      'mobileCartBtn',
      'mobileCartCount',
      'mobileCartTotal',
      'addressModal',
      'modalAddressForm',
      'modalGeoBtn',
      'geoStatusText',
      'modalDistrictChips',
      'modalStreetInput',
      'modalAptInput',
      'modalEntranceInput',
      'modalFloorInput',
      'menuModal',
      'menuHeroImg',
      'menuModalTitle',
      'menuHeroDesc',
      'menuHeroMeta',
      'menuCategoryTabs',
      'menuDishList',
      'menuModalFooter',
      'menuFooterItems',
      'menuFooterTotal',
      'menuGoToCartBtn',
      'dishModal',
      'dishModalRestaurant',
      'dishModalTitle',
      'dishModalDesc',
      'dishSizeSection',
      'dishSizeOptions',
      'dishAddonSection',
      'dishAddonOptions',
      'dishNoteInput',
      'dishQtyMinus',
      'dishQtyValue',
      'dishQtyPlus',
      'dishConfirmAddBtn',
      'dishConfirmPrice',
      'cartDrawer',
      'drawerBackBtn',
      'cartDrawerTitle',
      'clearCartBtn',
      'cartStepView',
      'freeDeliveryBox',
      'freeDeliveryText',
      'freeDeliveryRemaining',
      'freeDeliveryProgress',
      'freeDeliveryFill',
      'cartEmptyState',
      'emptyGoCatalogBtn',
      'cartItemsList',
      'cartUpsell',
      'upsellGrid',
      'promoBox',
      'promoForm',
      'promoInput',
      'promoHint',
      'promoFeedback',
      'cartStepFooter',
      'subtotalAmount',
      'discountRow',
      'discountAmount',
      'deliveryFeeAmount',
      'grandTotalAmount',
      'goToCheckoutBtn',
      'checkoutStepView',
      'checkoutForm',
      'checkoutEditAddressBtn',
      'checkoutAddressSummary',
      'checkoutApt',
      'checkoutIntercom',
      'checkoutCourierNote',
      'checkoutEtaFast',
      'timeSlotPicker',
      'deliverySlotSelect',
      'customerName',
      'customerPhone',
      'checkoutError',
      'checkoutGrandTotal',
      'orderSuccessView',
      'successOrderNumber',
      'successEtaNote',
      'orderTracker',
      'orderReceiptCard',
      'newOrderBtn',
      'toastRegion'
    ];
    ids.forEach((id) => {
      els[id] = qs(id);
    });
  }

  function bindEvents() {
    // Open Address Modal
    const openAddressModal = () => {
      syncAddressUI();
      els.geoStatusText.textContent = 'Уточним район и обновим время доставки';
      els.addressModal.hidden = false;
      syncBodyOverlayState();
      els.modalStreetInput.focus();
    };

    els.headerAddressBtn.addEventListener('click', openAddressModal);
    els.footerAddressBtn.addEventListener('click', openAddressModal);
    els.checkoutEditAddressBtn.addEventListener('click', openAddressModal);

    // Header promo shortcut
    els.headerPromoBtn.addEventListener('click', () => {
      applyPromoCode(PROMO_CODE);
      openCartDrawer('cart');
    });

    // Global inline promo chips
    document.addEventListener('click', (event) => {
      const promoBtn = event.target.closest('[data-apply-promo]');
      if (promoBtn) {
        applyPromoCode(promoBtn.dataset.applyPromo);
        return;
      }

      if (event.target.closest('#removePromoBtn')) {
        removePromoCode();
      }
    });

    // Hero Address Form
    els.heroDistrictSelect.addEventListener('change', () => {
      const district = DISTRICTS[els.heroDistrictSelect.value] || DISTRICTS.center;
      els.heroStreetInput.value = district.sampleStreet;
      setAddress(district.id, district.sampleStreet);
    });

    els.heroGeoBtn.addEventListener('click', () => {
      detectGeolocation(els.heroGeoBtn, null);
    });

    els.heroAddressForm.addEventListener('submit', (event) => {
      event.preventDefault();
      setAddress(els.heroDistrictSelect.value, els.heroStreetInput.value);
      showToast(`Меню обновлено для района «${getDistrict().shortName}»`);
      qs('restaurants').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.heroQuickOrderBtn.addEventListener('click', () => {
      openRestaurantMenu('pech');
    });

    // Address Modal controls
    els.modalGeoBtn.addEventListener('click', () => {
      detectGeolocation(els.modalGeoBtn, els.geoStatusText);
    });

    els.modalDistrictChips.addEventListener('click', (event) => {
      const chip = event.target.closest('.district-chip');
      if (!chip) return;
      const districtId = chip.dataset.district;
      const district = DISTRICTS[districtId];
      if (!district) return;
      els.modalDistrictChips.querySelectorAll('.district-chip').forEach((b) => {
        b.classList.toggle('is-selected', b === chip);
      });
      els.modalStreetInput.value = district.sampleStreet;
    });

    els.modalAddressForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const selectedChip = els.modalDistrictChips.querySelector('.district-chip.is-selected');
      const districtId = selectedChip ? selectedChip.dataset.district : state.districtId;
      setAddress(districtId, els.modalStreetInput.value, {
        apt: els.modalAptInput.value,
        entrance: els.modalEntranceInput.value,
        floor: els.modalFloorInput.value
      });
      closeModal('addressModal');
      showToast(`Адрес сохранён: ${getDistrict().shortName} · ${state.street}`, 'green');
    });

    // Delivery Zone Cards
    els.zoneCards.addEventListener('click', (event) => {
      const card = event.target.closest('.zone-card');
      if (!card) return;
      const district = DISTRICTS[card.dataset.zone];
      if (!district) return;
      setAddress(district.id, district.sampleStreet);
      showToast(`Выбрана зона: ${district.name}`, 'green');
    });

    // Category Rail
    els.categoryRail.addEventListener('click', (event) => {
      const pill = event.target.closest('.cat-pill');
      if (!pill) return;
      state.cuisine = pill.dataset.cuisine || 'all';
      els.categoryRail.querySelectorAll('.cat-pill').forEach((btn) => {
        const active = btn === pill;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderRestaurants();
    });

    // Time Filters & Favorites
    document.querySelectorAll('[data-time]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.maxTime = btn.dataset.time;
        document.querySelectorAll('[data-time]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        renderRestaurants();
      });
    });

    els.favoritesFilterBtn.addEventListener('click', () => {
      state.favoritesOnly = !state.favoritesOnly;
      els.favoritesFilterBtn.classList.toggle('is-active', state.favoritesOnly);
      els.favoritesFilterBtn.setAttribute('aria-pressed', state.favoritesOnly ? 'true' : 'false');
      renderRestaurants();
    });

    // Live Search
    els.catalogSearch.addEventListener('input', () => {
      state.searchQuery = els.catalogSearch.value;
      els.searchClearBtn.hidden = !state.searchQuery.trim();
      renderRestaurants();
    });

    els.searchClearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      els.catalogSearch.value = '';
      els.searchClearBtn.hidden = true;
      els.catalogSearch.focus();
      renderRestaurants();
    });

    // Sort
    els.sortSelect.addEventListener('change', () => {
      state.sortBy = els.sortSelect.value;
      renderRestaurants();
    });

    // Reset Filters
    els.resetFiltersBtn.addEventListener('click', () => {
      state.cuisine = 'all';
      state.maxTime = 'all';
      state.favoritesOnly = false;
      state.searchQuery = '';
      state.sortBy = 'featured';
      els.catalogSearch.value = '';
      els.searchClearBtn.hidden = true;
      els.sortSelect.value = 'featured';
      els.favoritesFilterBtn.classList.remove('is-active');
      els.favoritesFilterBtn.setAttribute('aria-pressed', 'false');

      els.categoryRail.querySelectorAll('.cat-pill').forEach((btn) => {
        const active = btn.dataset.cuisine === 'all';
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      document.querySelectorAll('[data-time]').forEach((btn) => {
        const active = btn.dataset.time === 'all';
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      renderRestaurants();
    });

    // Restaurant Grid clicks (open menu or toggle favorite)
    els.restaurantGrid.addEventListener('click', (event) => {
      const favBtn = event.target.closest('[data-toggle-fav]');
      if (favBtn) {
        event.stopPropagation();
        const id = favBtn.dataset.toggleFav;
        const idx = state.favorites.indexOf(id);
        if (idx === -1) {
          state.favorites.push(id);
          showToast('Добавлено в избранное');
        } else {
          state.favorites.splice(idx, 1);
        }
        persistState();
        renderRestaurants();
        return;
      }

      const openTrigger = event.target.closest('[data-open-menu]');
      if (openTrigger) {
        openRestaurantMenu(openTrigger.dataset.openMenu);
      }
    });

    // Menu Modal Tabs & Dish Actions
    els.menuCategoryTabs.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-menu-cat]');
      if (!tab) return;
      state.activeMenuCategory = tab.dataset.menuCat;
      renderMenuDishes();
    });

    els.menuDishList.addEventListener('click', (event) => {
      const configBtn = event.target.closest('[data-config-dish]');
      if (configBtn && state.activeRestaurantId) {
        openDishConfigurator(state.activeRestaurantId, configBtn.dataset.configDish);
        return;
      }

      const quickBtn = event.target.closest('[data-quick-add]');
      if (quickBtn && state.activeRestaurantId) {
        addToCart({
          restaurantId: state.activeRestaurantId,
          dishId: quickBtn.dataset.quickAdd
        });
      }
    });

    els.menuGoToCartBtn.addEventListener('click', () => {
      closeModal('menuModal');
      openCartDrawer('cart');
    });

    // Dish Configurator Modal
    els.dishSizeOptions.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-size-id]');
      if (!btn || !state.configuring) return;
      state.configuring.sizeId = btn.dataset.sizeId;
      els.dishSizeOptions.querySelectorAll('.size-option-btn').forEach((b) => {
        const selected = b === btn;
        b.classList.toggle('is-selected', selected);
        b.setAttribute('aria-checked', selected ? 'true' : 'false');
      });
      updateDishConfiguratorPrice();
    });

    els.dishAddonOptions.addEventListener('change', () => {
      if (!state.configuring) return;
      state.configuring.addonIds = Array.from(
        els.dishAddonOptions.querySelectorAll('input[data-addon-check]:checked')
      ).map((input) => input.value);
      updateDishConfiguratorPrice();
    });

    els.dishQtyMinus.addEventListener('click', () => {
      if (!state.configuring || state.configuring.qty <= 1) return;
      state.configuring.qty -= 1;
      updateDishConfiguratorPrice();
    });

    els.dishQtyPlus.addEventListener('click', () => {
      if (!state.configuring || state.configuring.qty >= 20) return;
      state.configuring.qty += 1;
      updateDishConfiguratorPrice();
    });

    els.dishConfirmAddBtn.addEventListener('click', () => {
      if (!state.configuring) return;
      addToCart({
        restaurantId: state.configuring.restaurantId,
        dishId: state.configuring.dishId,
        sizeId: state.configuring.sizeId,
        addonIds: state.configuring.addonIds,
        note: els.dishNoteInput.value,
        qty: state.configuring.qty
      });
      state.configuring = null;
      closeModal('dishModal');
    });

    // Cart Drawer triggers
    els.cartTrigger.addEventListener('click', () => openCartDrawer('cart'));
    els.mobileCartBtn.addEventListener('click', () => openCartDrawer('cart'));
    els.footerCartBtn.addEventListener('click', () => openCartDrawer('cart'));

    els.clearCartBtn.addEventListener('click', () => {
      clearCart();
      showToast('Корзина очищена');
    });

    els.emptyGoCatalogBtn.addEventListener('click', () => {
      closeCartDrawer();
      qs('restaurants').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.cartItemsList.addEventListener('click', (event) => {
      const decBtn = event.target.closest('[data-qty-dec]');
      if (decBtn) {
        updateCartItemQty(decBtn.dataset.qtyDec, -1);
        return;
      }
      const incBtn = event.target.closest('[data-qty-inc]');
      if (incBtn) {
        updateCartItemQty(incBtn.dataset.qtyInc, 1);
        return;
      }
      const remBtn = event.target.closest('[data-remove-item]');
      if (remBtn) {
        updateCartItemQty(remBtn.dataset.removeItem, -999);
      }
    });

    els.upsellGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('.upsell-add-btn');
      if (!btn) return;
      addToCart({
        restaurantId: btn.dataset.upsellRest,
        dishId: btn.dataset.upsellDish
      });
    });

    els.promoForm.addEventListener('submit', (event) => {
      event.preventDefault();
      applyPromoCode(els.promoInput.value);
    });

    els.goToCheckoutBtn.addEventListener('click', () => {
      if (state.cart.length === 0) return;
      setDrawerStep('checkout');
    });

    els.drawerBackBtn.addEventListener('click', () => {
      setDrawerStep('cart');
    });

    // Checkout Delivery Mode & Payment
    document.querySelectorAll('[data-delivery-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.deliveryMode = btn.dataset.deliveryMode;
        document.querySelectorAll('[data-delivery-mode]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });
        els.timeSlotPicker.hidden = state.deliveryMode !== 'slot';
      });
    });

    document.querySelectorAll('[data-payment]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.paymentMethod = btn.dataset.payment;
        document.querySelectorAll('[data-payment]').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-checked', active ? 'true' : 'false');
        });
      });
    });

    els.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

    els.newOrderBtn.addEventListener('click', () => {
      if (state.trackerTimer) {
        window.clearInterval(state.trackerTimer);
        state.trackerTimer = null;
      }
      closeCartDrawer();
      qs('restaurants').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Close modals & drawer via buttons and backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
      btn.addEventListener('click', closeCartDrawer);
    });

    [els.addressModal, els.menuModal, els.dishModal].forEach((backdrop) => {
      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) {
          closeModal(backdrop.id);
        }
      });
    });

    els.cartDrawer.addEventListener('click', (event) => {
      if (event.target === els.cartDrawer) {
        closeCartDrawer();
      }
    });

    // Escape key closes topmost overlay
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!els.dishModal.hidden) {
        closeModal('dishModal');
      } else if (!els.addressModal.hidden) {
        closeModal('addressModal');
      } else if (!els.cartDrawer.hidden) {
        closeCartDrawer();
      } else if (!els.menuModal.hidden) {
        closeModal('menuModal');
      }
    });
  }

  function init() {
    cacheElements();
    loadPersistedState();
    syncAddressUI();
    renderRestaurants();
    renderCartUI();
    bindEvents();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
