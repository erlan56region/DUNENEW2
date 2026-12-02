/* Japanese anime presentation layer for the Dune II remaster.
 * The original game and artwork remain available as the "Dune" theme.
 * No gameplay values are changed: only names, presentation, art and voices.
 */
(function () {
  'use strict';

  const $ = id => document.getElementById(id);
  const clone = value => JSON.parse(JSON.stringify(value));
  const THEME_KEY = 'dune-remake-world-theme';
  const original = {
    unit: clone(UNIT), build: clone(BUILD), campaign: clone(CAMPAIGN),
    missions: clone(MISSIONS), replies: clone(CAMPAIGN_REPLIES),
    extra: clone(CAMPAIGN_EXTRA), story: clone(STORY), tutorial: clone(TUTORIAL),
    themes: clone(THEMES), upgrades: clone(UPGRADES),
    portraits: Object.assign({}, DIALOGUE_PORTRAITS),
    voices: Object.assign({}, RECORDED_VOICES),
    title: document.title,
    backdropStyle: document.querySelector('.intro-backdrop')?.getAttribute('style') || ''
  };

  const UNIT_ART = {
    soldier: { name: 'Асигару', en: 'Ashigaru Scout', house: 'Клан Аои', role: 'Лёгкая пехота', desc: 'Быстрый разведчик клана Аои с импульсной катаной и лёгким карабином.' },
    infantry: { name: 'Отряд самураев', en: 'Samurai Squad', house: 'Клан Аои', role: 'Линейная пехота', desc: 'Три бойца в керамической броне. Сильны против пехоты и способны удержать садовый рубеж.' },
    trooper: { name: 'Синоби с ракетой', en: 'Shinobi Rocketeer', house: 'Клан Аои', role: 'Противотанковая пехота', desc: 'Скрытный охотник за меха с переносной ракетной установкой.' },
    troopers: { name: 'Отряд синоби', en: 'Shinobi Team', house: 'Клан Аои', role: 'Тяжёлая пехота', desc: 'Согласованный залп ракет делает отряд опасным для брони и укреплений.' },
    fremen: { name: 'Хранители Сакуры', en: 'Sakura Guardians', house: 'Клан Аои', role: 'Элитные воины', desc: 'Древний орден хранителей цветущих островов, владеющий клинком и камуфляжем.' },
    sardaukar: { name: 'Гвардия Кагэ', en: 'Kage Guard', house: 'Сёгунат Кагэ', role: 'Императорская гвардия', desc: 'Личная гвардия сёгуна в тяжёлой чёрной броне.' },
    trike: { name: 'Байк «Касуми»', en: 'Kasumi Trike', house: 'Кланы Аои и Карасу', role: 'Быстрая разведка', desc: 'Трёхколёсный боевой байк. Мгновенно перехватывает пехоту и уходит от тяжёлых меха.' },
    raider: { name: 'Рейдер «Кицунэ»', en: 'Kitsune Raider', house: 'Клан Кицунэ', role: 'Скоростной рейдер', desc: 'Лёгкая машина клана Кицунэ с лисьей маской на лобовой броне.' },
    quad: { name: 'Меcha «Ётай»', en: 'Yotai Quad', house: 'Все кланы', role: 'Лёгкая боевая машина', desc: 'Четырёхколёсный меха с парными импульсными орудиями.' },
    tank: { name: 'Меcha «Рю»', en: 'Ryu Combat Mecha', house: 'Все кланы', role: 'Основная бронетехника', desc: 'Надёжный боевой меха клана Аои. Баланс брони, скорости и огневой мощи.' },
    siege: { name: 'Осадный меха «Они»', en: 'Oni Siege Mecha', house: 'Все кланы', role: 'Тяжёлая бронетехника', desc: 'Двухорудийная осадная машина, созданная для разрушения замков и укреплений.' },
    launcher: { name: 'Ракетный меха «Хибуки»', en: 'Hibuki Launcher', house: 'Кланы Аои и Карасу', role: 'Дальнобойная артиллерия', desc: 'Пусковая установка залпового огня. Наносит удар из-за линии фронта.' },
    sonic: { name: 'Резонансный меха «Кодама»', en: 'Kodama Resonator', house: 'Клан Аои', role: 'Акустическое оружие', desc: 'Резонансные кольца поражают цель и ближайших врагов, не задевая союзников.' },
    devastator: { name: 'Меcha «Дайго»', en: 'Daigo Devastator', house: 'Клан Карасу', role: 'Сверхтяжёлый меха', desc: 'Чёрная громада клана Карасу с разрушительным орудием и реактором.' },
    deviator: { name: 'Меcha «Гэнму»', en: 'Genmu', house: 'Клан Кицунэ', role: 'Специальная машина', desc: 'Таинственный меха клана Кицунэ с экспериментальным энергетическим оружием.' },
    saboteur: { name: 'Ниндзя-диверсант', en: 'Saboteur Ninja', house: 'Клан Кицунэ', role: 'Диверсант', desc: 'Проникает в тыл и подрывает здания противника.' },
    harvester: { name: 'Сборщик эфира', en: 'Ether Harvester', house: 'Все кланы', role: 'Добыча эссенции', desc: 'Автоматически собирает розовую эссенцию сакуры и отвозит её в павильон переработки.' },
    mcv: { name: 'Мобильный замок', en: 'Mobile Keep', house: 'Все кланы', role: 'Развёртывание базы', desc: 'Разворачивается в новый замок клана и расширяет зону строительства.' },
    carryall: { name: 'Небесный извозчик', en: 'Sky Carrier', house: 'Все кланы', role: 'Транспорт поддержки', desc: 'Летающий дрон сопровождает сборщик и ускоряет его движение.' },
    ornithopter: { name: 'Орнитоптер «Тэнгу»', en: 'Tengu Ornithopter', house: 'Кланы Аои и Кицунэ', role: 'Ударная авиация', desc: 'Быстрый аппарат с машущими крыльями, вдохновлённый крыльями тэнгу.' },
    emperor: { name: 'Командный меха «Кагэ»', en: 'Kage Command Mecha', house: 'Сёгунат Кагэ', role: 'Главнокомандующий', desc: 'Финальный босс: колоссальный командный меха сёгуна Кагэ.' },
    frigate: { name: 'Фрегат дома Цуру', en: 'Tsuru Frigate', house: 'Торговый дом Цуру', role: 'Межпланетная доставка', desc: 'Грузовой корабль доставляет заказанную в небесном порту технику.' },
    worm: { name: 'Дух пустоши', en: 'Wasteland Spirit', house: 'Нео-Ямато', role: 'Хозяин островов', desc: 'Древний дух реагирует на вибрации земли. Красное кольцо предупреждает об опасности.' }
  };

  const BUILD_ART = {
    yard: ['Замок клана', 'Главный командный центр и сердце поселения'],
    wind: ['Ветровой храм', '+100 энергии · вращающиеся лепестки'],
    refinery: ['Павильон эфира', 'Переработка эссенции + сборщик'],
    factory: ['Завод меха', 'Каждый завод ускоряет сборку меха на 20%'],
    turret: ['Турель «Они»', 'Автоматическая оборона'],
    barracks: ['Додзё', 'Обучение пехоты и синоби'],
    radar: ['Башня наблюдения', '+12 мест в армии'],
    starport: ['Небесный порт', 'Открывает рынок дома Цуру и доставку техники'],
    repairbay: ['Мастерская меха', 'Бесплатно ремонтирует ближайшую технику'],
    rocketTurret: ['Ракетная турель', 'Дальнобойная оборона']
  };

  const ANIME_CAMPAIGN = [
    { name: 'Первый урожай сакуры', enemy: 'Клан Карасу', quota: 1000, brief: 'Высшее командование клана Аои поручило добыть эссенцию сакуры на сумму 1 000 кредитов. Запустите павильон переработки и защитите сборщик.' },
    { name: 'Добыча под угрозой', enemy: 'Клан Кицунэ', quota: 2700, brief: 'В новом районе замечена база клана Кицунэ. Выполните квоту 2 700 кредитов и не допустите остановки добычи.' },
    { name: 'Удар по клану Карасу', enemy: 'Клан Карасу', brief: 'Клан Карасу мешает нашим операциям. Уничтожьте их присутствие в регионе.' },
    { name: 'Защита сборщиков', enemy: 'Клан Карасу', brief: 'Клан Карасу продолжает нападать на наши сборщики. Защитите добычу и вытесните врага.' },
    { name: 'Вмешательство сёгуна', enemy: 'Клан Кицунэ', brief: 'Сёгун Кагэ помогает клану Кицунэ. Уничтожьте силы противника в этом регионе.' },
    { name: 'Пепел сакуры', enemy: 'Клан Карасу', brief: 'Борьба за Нео-Ямато обостряется. Отправляйтесь в новый сектор и разгромите клан Карасу.' },
    { name: 'Лисьи сады', enemy: 'Клан Кицунэ', brief: 'Переговоры нуждаются в поддержке победой. Уничтожьте силы клана Кицунэ в регионе.' },
    { name: 'Два враждебных клана', enemy: 'Кицунэ и Карасу', brief: 'Кланы Кицунэ и Карасу объединили войска. Уничтожьте их общую армию в секторе.' },
    { name: 'Последняя битва', enemy: 'Император Кагэ', brief: 'Сёгун Кагэ вступил в войну. Уничтожьте командный меха и все вражеские силы: судьба Нео-Ямато зависит от вас.' }
  ];

  const ANIME_REPLIES = [
    ['Офицер снабжения Аой', 'Сборщик уже готов к работе. Я прослежу за поставками; защитите его от налётов клана Карасу.'],
    ['Куноити фрименов Каэдэ', 'Кицунэ укрепляются за восточными воротами. Мои хранители помогут в бою, но добычу придётся охранять.'],
    ['Офицер разведки Рин', 'Карасу бросает в бой меха. Их выжившие части из предыдущих операций всё ещё опасны.'],
    ['Офицер снабжения Аой', 'Враг охотится за нашими сборщиками. Без эссенции не будет кредитов для подкреплений.'],
    ['Ментат Кэйто', 'Сёгун Кагэ усиливает клан Кицунэ. На карту поставлена судьба всех цветущих островов.'],
    ['Куноити фрименов Каэдэ', 'Новые укрепления поднимаются из земли. Пока они не появились полностью, ваши орудия не смогут их повредить.'],
    ['Офицер разведки Рин', 'Кицунэ рассчитывает переждать наш натиск. Лишите их базы и армии поддержки.'],
    ['Ментат Кэйто', 'Два клана выступают против нас. В этой операции их силы действуют как единая армия.'],
    ['Офицер разведки Рин', 'На поле замечен командный меха сёгуна Кагэ. Уничтожьте его вместе с остальными силами противника.']
  ];

  const ANIME_EXTRA = [
    ['Ментат Кэйто', 'Эссенция оплачивает нашу армию. Начните с защиты добычи, а не с безрассудной атаки на вражеский лагерь.'],
    ['Офицер снабжения Аой', 'Предыдущие войска и здания остались на местах. Новая квота считается отдельно от первой поставки.'],
    ['Ментат Кэйто', 'Нам придётся уничтожить не только постройки, но и все оставшиеся вражеские отряды.'],
    ['Куноити фрименов Каэдэ', 'Следите за землёй и уводите технику от красного кольца: дух пустоши атакует опасную область.'],
    ['Офицер разведки Рин', 'Приготовьте подкрепления заранее: противник продолжает добывать эссенцию и производить меха.'],
    ['Офицер снабжения Аой', 'Ветровые храмы поддержат производство. Если энергии не хватает, строительство и выпуск войск замедлятся.'],
    ['Куноити фрименов Каэдэ', 'Наши хранители и наёмники сражаются самостоятельно. Ваши собственные отряды по-прежнему ждут приказов.'],
    ['Офицер снабжения Аой', 'Сохраните войска и кредиты: после победы они понадобятся в последнем сражении.'],
    ['Ментат Кэйто', 'Это решающее сражение. Берегите замок клана: если потеряем все замки, операция будет проиграна.']
  ];

  const ANIME_MISSIONS = {
    campaign: { name: 'Кампания клана Аои', harvest: 1000, objective: 'Квота эссенции', description: 'Девять миссий клана Аои. Следующая начнётся автоматически после победы.' },
    conquest: { name: 'Битва за Ханасаки', harvest: 2000, objective: 'Уничтожить замок врага', description: 'Разгромите замок клана Карасу и соберите 2 000 единиц эссенции.' },
    economy: { name: 'Караван дома Цуру', harvest: 3000, objective: 'Продержаться 4 минуты', description: 'Наладьте добычу 3 000 единиц эссенции и удерживайте базу 4 минуты.' },
    defense: { name: 'Оборона сакурового рубежа', harvest: 1500, objective: '12 целей или замок', description: 'Уничтожьте 12 вражеских целей или их замок и соберите 1 500 единиц эссенции.' }
  };

  const ANIME_STORY = [
    ['I / ЭССЕНЦИЯ ДОЛЖНА ТЕЧЬ', 'Тактик: обеспечьте первый груз — переработайте 500 единиц эссенции. Награда: 250 кредитов.'],
    ['II / СВЯЗЬ С ДОМОМ ЦУРУ', 'Торговцы дома Цуру ждут сигнал. Постройте башню наблюдения и небесный порт. Награда: 300 кредитов.'],
    ['III / БИТВА ЗА ХАНАСАКИ', 'Клан Карасу готовит наступление. Переработайте 2 000 единиц эссенции и уничтожьте их замок.']
  ];

  const ANIME_TUTORIAL = [
    ['Цель операции', 'Следите за панелью «Задачи операции» справа. В первых миссиях нужно выполнить квоту эссенции; позже — уничтожить все силы врага.'],
    ['Выбор и приказы', 'Нажмите на свой отряд или выделите несколько рамкой. Правая кнопка мыши отдаёт приказ двигаться или атаковать. На телефоне выберите отряд и коснитесь точки или врага. Q выбирает всю армию.'],
    ['Эссенция и кредиты', 'Сборщики автоматически собирают розовую эссенцию сакуры и отвозят её в павильон. Кредиты наверху нужны для войск и построек. Защищайте сборщики!'],
    ['Войска и строительство', 'Справа выберите «Войска» для заказа отряда или «Постройки», затем здание и свободное место рядом с замком. Новые технологии требуют определённых построек.'],
    ['Энергия и оборона', 'Ветровые храмы дают энергию; при её нехватке производство замедляется. Турели защищают базу. Сохраняйте хотя бы один замок клана.'],
    ['Союзники и враги', 'Хранители Сакуры и наёмники сражаются самостоятельно. Новые вражеские постройки появляются из земли 12 секунд и пока неуязвимы.'],
    ['Как выбрать отряд', 'Щёлкните по своему бойцу левой кнопкой. Чтобы выбрать несколько, зажмите левую кнопку и обведите их рамкой. Shift добавляет или убирает отдельных бойцов.'],
    ['Приказы на ноутбуке', 'Выделите отряд и щёлкните правой кнопкой по земле для движения или по врагу для атаки. На тачпаде правая кнопка обычно вызывается нажатием двумя пальцами.'],
    ['Команды без правой кнопки', 'Выберите отряд, нажмите M для движения или A для атаки, затем щёлкните по месту или врагу. Esc отменяет выбранную команду.'],
    ['Заказ войск', 'Во вкладке «Войска» нажмите карточку бойца. Кредиты спишутся сразу, а отряд появится после производства. Очередь видна под списком.'],
    ['Строительство по шагам', 'Откройте «Постройки», выберите доступное здание и щёлкните по свободному месту рядом с замком. Если не хватает технологии или кредитов, игра сообщит об этом.'],
    ['Задачи и повтор миссии', 'В кампании следите за целью справа. После поражения можно повторить текущую миссию с контрольной точки; обновление страницы сбрасывает прогресс.'],
    ['Карта и пауза', 'Мини-карта перемещает камеру, кнопки + и − меняют масштаб. Пробел ставит игру на паузу. Подсказки открываются кнопкой ? над картой.']
  ];

  const ANIME_UPGRADES = {
    weapons: { name: 'Оружие меха', desc: '+20% урона за уровень' },
    armor: { name: 'Броня меха', desc: '+20% прочности существующим и новым юнитам' },
    harvest: { name: 'Добыча эссенции', desc: '+25% к скорости сбора' },
    production: { name: 'Сборка замка', desc: '+20% к скорости производства' }
  };

  const ANIME_RECORDED = {
    'm1-0': 'assets/voices/anime/m1-0.mp3',
    'm1-1': 'assets/voices/anime/m1-1.mp3',
    'm1-2': 'assets/voices/anime/m1-2.mp3',
    'm1-3': 'assets/voices/anime/m1-3.mp3',
    'm1-4': 'assets/voices/anime/m1-4.mp3',
    'm2-0': 'assets/voices/anime/m2-0.mp3',
    'm2-1': 'assets/voices/anime/m2-1.mp3',
    'm2-2': 'assets/voices/anime/m2-2.mp3',
    'm3-0': 'assets/voices/anime/m3-0.mp3',
    'm3-1': 'assets/voices/anime/m3-1.mp3'
  };

  const EMPEROR_LINES = {
    0: 'Клан Аои, вы прибыли на Нео-Ямато за эссенцией сакуры. Но Империя давно наблюдает за вами. Докажите, что достойны этих земель, командир. Когда падёт последний лепесток, мы встретимся на поле боя.',
    8: 'Командир клана Аои, вы прошли долгий путь. Но теперь перед вами сама Империя. Посмотрим, кому достанется будущее Нео-Ямато.'
  };

  const EXACT = {
    'DUNE': 'NEO-YAMATO',
    'Спайс должен': 'Эссенция должна',
    'Переработать спайс': 'Переработать эссенцию',
    'Добыча спайса': 'Добыча эссенции',
    'СЕКТОР ПОД НАБЛЮДЕНИЕМ': 'САДОВЫЙ СЕКТОР ПОД НАБЛЮДЕНИЕМ',
    'ВРАЖЕСКИЕ БАЗЫ УНИЧТОЖЕНЫ': 'ВРАЖЕСКИЕ ЗАМКИ УНИЧТОЖЕНЫ',
    'Уничтожить силы противника': 'Уничтожить силы вражеских кланов',
    'Командование принято. Харвестер приступил к добыче.': 'Командование принято. Сборщик приступил к добыче эссенции.',
    'Глава II: поставки налажены. Совет выделил 250 кредитов.': 'Глава II: поставки налажены. Совет клана выделил 250 кредитов.',
    'Глава III: связь с CHOAM установлена. Подкрепление: 300 кредитов.': 'Глава III: связь с домом Цуру установлена. Подкрепление: 300 кредитов.',
    'Битва за Арракис': 'Битва за Ханасаки',
    'THE BATTLE FOR ARRAKIS': 'ХРОНИКИ НЕО-ЯМАТО',
    'REMASTER CONCEPT': 'ANIME REMASTER',
    'ДОМ АТРЕЙДЕСОВ': 'КЛАН АОИ',
    'АТРЕЙДЕСЫ': 'КЛАН АОИ',
    'ЧЕСТЬ ПРЕВЫШЕ ВСЕГО': 'САДЫ НЕ ЗАБУДУТ ЧЕСТЬ',
    'ДОМА АРРАКИСА': 'КЛАНЫ НЕО-ЯМАТО',
    'Арсенал Арракиса': 'Арсенал Нео-Ямато',
    'АРРАКИН · СЕКТОР 07 · 26° N / 62° E': 'ХАНАСАКИ · САДОВЫЙ СЕКТОР 07',
    'АРРАКИС ЖДЁТ ВАШЕГО ПРИКАЗА': 'НЕО-ЯМАТО ЖДЁТ ВАШЕГО ПРИКАЗА',
    'Битва за Арракис': 'Битва за Ханасаки',
    'ГЛАВА 01 · БОРЬБА ЗА СПАЙС': 'ГЛАВА 01 · ТАЙНА ЭССЕНЦИИ',
    'Спайс должен\nтечь.': 'Эссенция должна\nтечь.',
    'Император передал Арракин Атрейдесам, но Харконнены не собираются уступать пряность. Ментат сообщает: враг укрепляет базу и строит армию. Наладьте добычу, развивайте технологии и лишите его командования.': 'Сёгун передал Ханасаки клану Аои, но Карасу не собираются уступать эссенцию сакуры. Тактик сообщает: враг укрепляет замок и собирает меха. Наладьте добычу, развивайте технологии и лишите его командования.',
    'В аниме-теме: кланы Нео-Ямато, меха, новые портреты, фон и русская нейроозвучка.': 'Кланы Нео-Ямато, меха, аниме-портреты, сакуровый фон и русская нейроозвучка.',
    '9 миссий на одной карте. Армии сохраняются; число новых баз и сила противника растут. В финале ждёт Император.': '9 миссий на карте Нео-Ямато. Армии сохраняются; число вражеских замков и сила противника растут. В финале ждёт сёгун Кагэ.',
    'Создатель: CoffeeIT · неофициальная адаптация по мотивам Dune II': 'Создатель: CoffeeIT · аниме-адаптация по мотивам Dune II',
    'В пустынях Арракиса добывают спайс — самое ценное вещество во вселенной. Великие дома сражаются за контроль над планетой, а её жители пытаются выжить между их армиями.': 'На цветущих островах Нео-Ямато собирают эссенцию сакуры — источник энергии и древних тайн. Великие кланы сражаются за контроль над островами, а хранители пытаются выжить между их армиями.',
    'Вы командуете силами Атрейдесов. Добывайте пряность, защищайте свою базу и остановите соперников. Судьба Арракиса зависит от ваших приказов.': 'Вы командуете силами клана Аои. Добывайте эссенцию, защищайте замок и остановите соперников. Судьба Нео-Ямато зависит от ваших приказов.',
    'DUNE II': 'NEO-YAMATO',
    'БИТВА ЗА АРРАКИС': 'САГА О КЛАНЕ АОИ',
    'АРРАКИС — НАШ.': 'НЕО-ЯМАТО — НАШ.',
    'Арракис — наш.': 'Нео-Ямато — наш.',
    'Пустыня забрала своё.': 'Лепестки сакуры опадают.',
    'Фримены и контрабандисты помогают Атрейдесам автоматически и не занимают лимит войск.': 'Хранители Сакуры и наёмники помогают клану Аои автоматически и не занимают лимит войск.',
    'Харконнены добывают спайс, строят базу и производят войска.': 'Карасу добывают эссенцию, строят замок и производят меха.',
    'Сейсмическое кольцо предупреждает о черве: отведите технику!': 'Красное кольцо предупреждает о духе пустоши: отведите технику!',
    'Харвестеры автоматически собирают оранжевый спайс и отвозят его на завод.': 'Сборщики автоматически собирают розовую эссенцию и отвозят её в павильон.',
    'Ветроловки дают энергию, турели защищают базу.': 'Ветровые храмы дают энергию, турели защищают замок.',
    'Потеря всех строительных дворов означает поражение.': 'Потеря всех замков клана означает поражение.'
  };

  const TOKENS = [
    [/DUNE II/g, 'NEO-YAMATO'],
    [/Арракис[а-яё]*/gi, 'Нео-Ямато'], [/Арракин[а-яё]*/gi, 'Ханасаки'],
    [/Атрейдес[а-яё]*/gi, 'клан Аои'], [/Харконнен[а-яё]*/gi, 'Карасу'],
    [/Ордос[а-яё]*/gi, 'Кицунэ'], [/фримен[а-яё]*/gi, 'хранител'],
    [/харвестер[а-яё]*/gi, 'сборщик'], [/спайс[а-яё]*/gi, 'эссенция'],
    [/пряност[а-яё]*/gi, 'эссенция'], [/строительн[а-яё]* двор[а-яё]*/gi, 'замок клана'],
    [/космопорт[а-яё]*/gi, 'небесный порт'], [/CHOAM/g, 'дом Цуру'],
    [/черв[а-яё]*/gi, 'дух'], [/пустын[а-яё]*/gi, 'садов'],
    [/дюнах/gi, 'садах'], [/дюны/gi, 'сады'], [/дюн/gi, 'садов'],
    [/Император/g, 'Сёгун'], [/император/g, 'сёгун']
  ];

  function animeText(value) {
    if (typeof value !== 'string' || !value) return value;
    if (EXACT[value]) return EXACT[value];
    let out = value;
    for (const pair of TOKENS) out = out.replace(pair[0], pair[1]);
    return out;
  }

  const staticText = [];
  const staticAttrs = [];
  const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (textWalker.nextNode()) {
    const node = textWalker.currentNode;
    if (!node.nodeValue.trim() || node.parentElement?.closest('script,style')) continue;
    staticText.push({ node, original: node.nodeValue });
  }
  document.querySelectorAll('[title],[aria-label],[alt]').forEach(el => {
    for (const attr of ['title', 'aria-label', 'alt']) {
      if (el.hasAttribute(attr)) staticAttrs.push({ el, attr, original: el.getAttribute(attr) });
    }
  });

  const images = {};
  function loadImage(key, src) {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    img.onload = () => {
      if (current === 'anime' && key === 'terrain') drawTerrain();
    };
    images[key] = img;
  }
  loadImage('terrain', 'assets/anime/terrain.jpg');
  loadImage('soldier', 'assets/anime/units/soldier-sprite.png');
  loadImage('infantry', 'assets/anime/units/infantry-sprite.png');
  loadImage('trooper', 'assets/anime/units/trooper-sprite.png');
  loadImage('tank', 'assets/anime/units/tank-sprite.png');

  let current = 'dune';
  let savedTheme = 'anime';
  try { savedTheme = localStorage.getItem(THEME_KEY) || 'anime'; } catch (e) { /* file:// privacy */ }

  function replaceObject(target, source) {
    for (const key of Object.keys(target)) delete target[key];
    Object.assign(target, clone(source));
  }

  function applyData() {
    const anime = current === 'anime';
    for (const key of Object.keys(UNIT)) {
      Object.assign(UNIT[key], original.unit[key]);
      if (anime && UNIT_ART[key]) Object.assign(UNIT[key], UNIT_ART[key]);
    }
    for (const key of Object.keys(BUILD)) {
      Object.assign(BUILD[key], original.build[key]);
      if (anime && BUILD_ART[key]) {
        BUILD[key].name = BUILD_ART[key][0];
        BUILD[key].desc = BUILD_ART[key][1];
      }
    }
    CAMPAIGN.splice(0, CAMPAIGN.length, ...clone(anime ? ANIME_CAMPAIGN : original.campaign));
    CAMPAIGN_REPLIES.splice(0, CAMPAIGN_REPLIES.length, ...clone(anime ? ANIME_REPLIES : original.replies));
    CAMPAIGN_EXTRA.splice(0, CAMPAIGN_EXTRA.length, ...clone(anime ? ANIME_EXTRA : original.extra));
    STORY.splice(0, STORY.length, ...clone(anime ? ANIME_STORY : original.story));
    TUTORIAL.splice(0, TUTORIAL.length, ...clone(anime ? ANIME_TUTORIAL : original.tutorial));
    for (const key of Object.keys(MISSIONS)) {
      Object.assign(MISSIONS[key], original.missions[key]);
      if (anime) Object.assign(MISSIONS[key], ANIME_MISSIONS[key]);
    }
    for (const key of Object.keys(UPGRADES)) {
      Object.assign(UPGRADES[key], original.upgrades[key]);
      if (anime) Object.assign(UPGRADES[key], ANIME_UPGRADES[key]);
    }
    for (const key of Object.keys(THEMES)) {
      Object.assign(THEMES[key], original.themes[key]);
      if (anime) {
        THEMES[key].name = { atreides: 'Клан Аои', harkonnen: 'Клан Карасу', ordos: 'Клан Кицунэ', imperium: 'Сёгун Кагэ' }[key];
        THEMES[key].notes = {
          atreides: [45, 48, 52, 55, 57, 55, 52, 48],
          harkonnen: [38, 41, 44, 46, 44, 41, 39, 38],
          ordos: [40, 43, 47, 50, 52, 50, 47, 43],
          imperium: [43, 46, 50, 53, 55, 53, 50, 46]
        }[key];
      }
    }
    for (const key of Object.keys(DIALOGUE_PORTRAITS)) {
      DIALOGUE_PORTRAITS[key] = anime ? 'assets/anime/portraits/' + key + '.jpg' : original.portraits[key];
    }
    replaceObject(RECORDED_VOICES, anime ? ANIME_RECORDED : original.voices);
  }

  function applyStaticText() {
    const anime = current === 'anime';
    for (const item of staticText) item.node.nodeValue = anime ? animeText(item.original) : item.original;
    for (const item of staticAttrs) item.el.setAttribute(item.attr, anime ? animeText(item.original) : item.original);
    document.title = anime ? 'NEO-YAMATO · Сага о клане Аои' : original.title;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute('content', anime ? '#11152a' : '#191c16');
    const backdrop = document.querySelector('.intro-backdrop');
    if (backdrop) {
      if (anime) backdrop.style.backgroundImage = 'url("assets/anime/intro.jpg")';
      else backdrop.setAttribute('style', original.backdropStyle);
    }
  }

  function syncControls() {
    const select = $('themeSelect');
    if (select) select.value = current;
    const button = $('themeToggle');
    if (button) {
      button.setAttribute('aria-pressed', String(current === 'anime'));
      button.title = current === 'anime' ? 'Мир: аниме Нео-Ямато. Нажмите для Dune' : 'Мир: Dune. Нажмите для аниме';
      button.setAttribute('aria-label', button.title);
    }
  }

  function refreshUI() {
    if (typeof iconCache !== 'undefined') for (const key of Object.keys(iconCache)) delete iconCache[key];
    if (typeof G === 'undefined' || !G) return;
    try { renderProduction(); } catch (e) { /* UI may not be ready */ }
    try { updateSelection(); } catch (e) { /* UI may not be ready */ }
    try { updateUI(); } catch (e) { /* UI may not be ready */ }
    try { showMissionDescription(); } catch (e) { /* UI may not be ready */ }
    if ($('archiveOverlay')?.classList.contains('open')) {
      try { renderArchive(); } catch (e) { /* ignore */ }
    }
  }

  function applyTheme(name, persist = true) {
    current = name === 'dune' ? 'dune' : 'anime';
    document.documentElement.dataset.theme = current;
    applyData();
    applyStaticText();
    if (current === 'anime') {
      if (images.terrain.complete && images.terrain.naturalWidth) drawTerrain();
    } else {
      drawTerrain();
    }
    refreshUI();
    syncControls();
    if (persist) {
      try { localStorage.setItem(THEME_KEY, current); } catch (e) { /* ignore */ }
    }
  }

  // Theme controls: the selector lives in the briefing, the torii button is always available.
  const headerRight = document.querySelector('.header-right');
  if (headerRight && !$('themeToggle')) {
    const button = document.createElement('button');
    button.id = 'themeToggle';
    button.type = 'button';
    button.className = 'icon-btn anime-theme-toggle';
    button.textContent = '⛩';
    button.addEventListener('click', () => applyTheme(current === 'anime' ? 'dune' : 'anime'));
    headerRight.insertBefore(button, $('soundBtn'));
  }
  if ($('themeSelect')) $('themeSelect').addEventListener('change', event => applyTheme(event.target.value));

  // Canvas art -----------------------------------------------------------------
  const baseDrawTerrain = drawTerrain;
  const baseDrawUnit = drawUnit;
  const baseDrawBuilding = drawBuilding;
  const baseRender = render;

  function imageReady(img) { return img && img.complete && img.naturalWidth > 0; }

  function torii(c, x, y, scale = 1, color = '#b83b51') {
    c.save(); c.translate(x, y); c.scale(scale, scale);
    rect(c, -24, -4, 48, 6, '#30263a');
    rect(c, -19, -38, 5, 35, color); rect(c, 14, -38, 5, 35, color);
    rect(c, -28, -42, 56, 6, color); rect(c, -23, -49, 46, 5, '#d65c68');
    rect(c, -22, -32, 44, 4, '#7f2c45');
    c.restore();
  }

  function sakuraTree(c, x, y, scale = 1, seed = 1) {
    c.save(); c.translate(x, y); c.scale(scale, scale);
    rect(c, -3, -4, 6, 30, '#513642');
    line(c, 0, 8, -11, -5, '#513642', 3); line(c, 0, 5, 12, -8, '#513642', 3);
    const blobs = [[-13, -10, 15], [1, -18, 18], [16, -8, 14], [-3, -2, 18], [18, 4, 10], [-19, 5, 10]];
    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      ellipse(c, b[0], b[1], b[2], b[2] * .66, ['#e8a4bd', '#f2bdd0', '#ce809f', '#f5c9d8'][ (i + seed) % 4 ]);
    }
    c.restore();
  }

  function crystal(c, x, y, size, seed = 0) {
    const colors = ['#f48bb5', '#d96ca5', '#ffc2d8', '#a96ac4'];
    c.save(); c.translate(x, y); c.rotate((seed % 5 - 2) * .09);
    poly(c, [[0, -size], [size * .55, -size * .25], [size * .38, size * .6], [0, size], [-size * .45, size * .45], [-size * .55, -size * .2]], colors[seed % colors.length], '#743e79');
    line(c, 0, -size + 2, 0, size - 2, '#ffe0ec88', 1);
    c.restore();
  }

  drawTerrain = function () {
    if (current !== 'anime' || !imageReady(images.terrain)) return baseDrawTerrain();
    const img = images.terrain;
    const scale = Math.max(WW / img.naturalWidth, WH / img.naturalHeight);
    const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    tc.clearRect(0, 0, WW, WH);
    tc.drawImage(img, (WW - w) / 2, (WH - h) / 2, w, h);
    const wash = tc.createLinearGradient(0, 0, WW, WH);
    wash.addColorStop(0, 'rgba(26,28,64,.16)'); wash.addColorStop(.55, 'rgba(54,26,66,.04)'); wash.addColorStop(1, 'rgba(18,38,50,.2)');
    tc.fillStyle = wash; tc.fillRect(0, 0, WW, WH);
    // Garden paths and old torii landmarks.
    tc.strokeStyle = '#e8c9b34a'; tc.lineWidth = 15; tc.setLineDash([28, 22]);
    tc.beginPath(); tc.moveTo(280, 760); tc.bezierCurveTo(720, 490, 1090, 880, 1510, 580); tc.bezierCurveTo(1810, 380, 2050, 450, 2240, 620); tc.stroke(); tc.setLineDash([]);
    torii(tc, 365, 690, 1.15); torii(tc, 1515, 583, .85, '#9d3850'); torii(tc, 2100, 1110, 1.1);
    [[170, 480, 1.1], [540, 1080, 1.3], [830, 300, .8], [1160, 510, 1.1], [1430, 1030, 1.25], [1770, 770, .9], [2150, 330, 1.15], [2240, 1320, 1.3]].forEach((p, i) => sakuraTree(tc, p[0], p[1], p[2], i));
    // The harvestable resource is drawn where the original economy expects it.
    spicePatches.forEach((p, index) => {
      tc.save(); tc.translate(p.x, p.y); tc.scale(1, p.ry / p.rx);
      const glow = tc.createRadialGradient(0, 0, 10, 0, 0, p.rx);
      glow.addColorStop(0, 'rgba(244,122,181,.34)'); glow.addColorStop(.65, 'rgba(198,86,161,.12)'); glow.addColorStop(1, 'rgba(160,70,150,0)');
      ellipse(tc, 0, 0, p.rx, p.rx, glow); tc.restore();
      for (let i = 0; i < 34; i++) {
        const a = i * 2.399 + index, r = Math.sqrt((i + 1) / 35);
        crystal(tc, p.x + Math.cos(a) * p.rx * r * .82, p.y + Math.sin(a) * p.ry * r * .78, 4 + (i * 7 % 11), i + index);
      }
    });
    // Petal litter, deterministic so the tactical map remains stable.
    for (let i = 0; i < 2400; i++) {
      const x = (Math.sin(i * 127.1) * 43758.5453 % 1 + 1) % 1 * WW;
      const y = (Math.sin(i * 311.7 + 17) * 24634.6345 % 1 + 1) % 1 * WH;
      tc.save(); tc.translate(x, y); tc.rotate(i * 1.7);
      ellipse(tc, 0, 0, 1.2 + i % 2, .7 + i % 3 * .25, i % 3 ? '#f6bfd32e' : '#ffe5ee42');
      tc.restore();
    }
    tc.save(); tc.textAlign = 'center'; tc.fillStyle = '#f9dce88c';
    tc.font = '18px "IBM Plex Mono", monospace'; tc.fillText('Х А Н А С А К И   ·   С А Д О В Ы Й   С Е К Т О Р', 1120, 1010);
    tc.font = '12px "IBM Plex Mono", monospace'; tc.fillText('СЕВЕРНЫЕ ВРАТА · 07', 330, 330);
    tc.restore();
  };

  function drawAnimeBuilding(c, b, t = 0, icon = false) {
    const d = BUILD[b.kind]; if (!d) return;
    const w = d.w, h = d.h, own = b.owner !== 1;
    const wall = own ? '#d9dde2' : '#514351', shade = own ? '#8798ad' : '#332b3b';
    const roof = own ? '#314b70' : '#713344', roof2 = own ? '#517ca0' : '#a34c59';
    const accent = own ? '#ef7fa5' : '#ff9c72', glass = own ? '#8ff3e1' : '#ffb084';
    c.save(); c.translate(b.x || 0, b.y || 0);
    if (!icon) { ellipse(c, 5, h * .35, w * .62, h * .25, '#17152655'); rect(c, -w / 2 - 6, h / 2 - 2, w + 12, 9, '#25233888'); }
    // Cel-shaded body and a curved Japanese roof.
    rect(c, -w / 2 + 3, -h / 2 + 12, w - 6, h - 14, shade);
    rect(c, -w / 2 + 6, -h / 2 + 10, w - 12, h - 22, wall);
    c.beginPath(); c.moveTo(-w / 2 - 8, -h / 2 + 13); c.quadraticCurveTo(0, -h / 2 - 18, w / 2 + 8, -h / 2 + 13); c.lineTo(w / 2 + 2, -h / 2 + 4); c.quadraticCurveTo(0, -h / 2 - 7, -w / 2 - 2, -h / 2 + 4); c.closePath(); c.fillStyle = roof; c.fill(); c.strokeStyle = '#202238'; c.lineWidth = 2; c.stroke();
    line(c, -w / 2, -h / 2 + 11, w / 2, -h / 2 + 11, roof2, 3);
    for (let x = -w / 2 + 12; x < w / 2 - 6; x += 17) rect(c, x, -h / 2 + 14, 3, h - 26, shade);
    if (b.kind === 'yard') {
      rect(c, -w * .28, -h * .68, w * .56, h * .42, wall); rect(c, -w * .34, -h * .69, w * .68, 8, roof);
      rect(c, -7, -h * .57, 14, h * .29, glass); torii(c, 0, -h * .7, .42, own ? '#b83b51' : '#a34c59');
      rect(c, -w * .38, h * .12, w * .76, h * .25, '#293449');
      for (let x = -w * .3; x < w * .3; x += 15) rect(c, x, h * .16, 9, 5, accent);
    } else if (b.kind === 'wind') {
      for (const x of [-w * .22, w * .22]) {
        ellipse(c, x, 4, 16, 21, shade); ellipse(c, x, 2, 12, 16, wall);
        c.save(); c.translate(x, 1); c.rotate(t * 1.8); for (let i = 0; i < 5; i++) { c.rotate(Math.PI * 2 / 5); poly(c, [[0, 0], [3, -15], [8, -12], [6, -2]], accent, roof); } ellipse(c, 0, 0, 3, 3, glass); c.restore();
      }
    } else if (b.kind === 'refinery') {
      for (const x of [-w * .3, -w * .08]) { rect(c, x - 9, -h * .2, 18, h * .55, shade); ellipse(c, x, -h * .2, 9, 5, wall); rect(c, x - 7, -h * .12, 14, 5, accent); }
      rect(c, w * .05, -h * .36, w * .36, h * .7, wall); rect(c, w * .1, -h * .25, w * .25, h * .27, glass);
      for (let i = 0; i < 3; i++) crystal(c, w * (.13 + i * .09), h * .2, 8, i);
    } else if (b.kind === 'factory') {
      rect(c, -w * .39, -h * .12, w * .78, h * .42, '#283449');
      for (let x = -w * .32; x < w * .32; x += 15) rect(c, x, -h * .06, 9, h * .27, shade);
      rect(c, -w * .22, -h * .38, w * .44, h * .2, roof2); rect(c, -w * .15, -h * .33, w * .3, 5, glass);
      torii(c, 0, -h * .42, .35, own ? '#b83b51' : '#a34c59');
    } else if (b.kind === 'barracks') {
      rect(c, -w * .34, -h * .02, w * .68, h * .34, '#30344a');
      for (let x = -w * .27; x < w * .27; x += 14) rect(c, x, h * .02, 3, h * .25, accent);
      torii(c, 0, -h * .15, .4, own ? '#b83b51' : '#a34c59');
    } else if (b.kind === 'radar') {
      rect(c, -w * .25, -h * .05, w * .5, h * .38, shade);
      line(c, 0, 0, 0, -h * .55, '#34344c', 5);
      c.save(); c.translate(0, -h * .52); c.rotate(Math.sin(t * .5) * .35); c.beginPath(); c.ellipse(0, 0, w * .38, h * .24, -.35, 0, Math.PI * 2); c.fillStyle = wall; c.fill(); c.strokeStyle = roof; c.lineWidth = 3; c.stroke(); line(c, -w * .25, 3, w * .25, -3, accent, 2); c.restore();
      ellipse(c, 0, -h * .55, 4, 4, glass);
    } else if (b.kind === 'starport') {
      rect(c, -w * .42, -h * .03, w * .84, h * .3, '#252e43');
      line(c, -w * .28, h * .1, w * .28, h * .1, accent, 3); line(c, 0, -h * .03, 0, h * .25, accent, 3);
      torii(c, 0, -h * .13, .55, own ? '#b83b51' : '#a34c59');
    } else if (b.kind === 'repairbay') {
      rect(c, -w * .36, -h * .08, w * .72, h * .38, '#263445');
      line(c, -w * .25, -h * .36, -w * .25, h * .28, roof2, 5); line(c, w * .25, -h * .36, w * .25, h * .28, roof2, 5); line(c, -w * .25, -h * .36, w * .25, -h * .36, roof2, 5);
      rect(c, -4, -h * .24, 8, h * .34, glass); rect(c, -w * .13, -h * .11, w * .26, 8, glass);
    } else if (b.kind === 'turret' || b.kind === 'rocketTurret') {
      rect(c, -w * .36, -h * .1, w * .72, h * .4, shade); ellipse(c, 0, -h * .08, w * .3, h * .24, roof2);
      c.save(); c.rotate(b.turretAngle || -.7); rect(c, -5, -6, w * .68, 12, roof); rect(c, w * .35, -4, w * .28, 8, accent); c.restore();
      if (b.kind === 'rocketTurret') for (const y of [-9, 0, 9]) rect(c, -w * .2, y - 3, w * .55, 6, glass);
    } else {
      rect(c, -w * .3, -h * .1, w * .6, h * .38, shade); rect(c, -w * .2, -h * .25, w * .4, 8, accent);
    }
    rect(c, -w / 2 + 3, h / 2 - 7, w - 6, 5, accent);
    if (b.build < 1) { c.globalAlpha = .35; rect(c, -w / 2, -h / 2, w, h, '#f6c6d8'); c.globalAlpha = 1; for (let y = -h / 2; y < h / 2; y += 9) line(c, -w / 2, y, w / 2, y, '#ffffff66'); }
    if (b.flash > 0) { c.globalAlpha = .35; rect(c, -w / 2, -h / 2, w, h, '#fff4f8'); }
    c.restore();
  }

  function spriteFor(kind) {
    if (kind === 'soldier' || kind === 'fremen' || kind === 'sardaukar' || kind === 'saboteur') return 'soldier';
    if (kind === 'infantry') return 'infantry';
    if (kind === 'trooper' || kind === 'troopers') return 'trooper';
    if (['tank', 'siege', 'devastator', 'emperor', 'sonic', 'launcher', 'deviator'].includes(kind)) return 'tank';
    return null;
  }

  function drawMechDetails(c, u, w, h) {
    if (u.kind === 'sonic') {
      c.save(); c.translate(w * .22, -h * .12); c.strokeStyle = '#9ffff1'; c.lineWidth = 2; for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(0, 0, 7 + i * 5, -.9, .9); c.stroke(); } c.restore();
    } else if (u.kind === 'launcher') {
      rect(c, -w * .18, -h * .43, w * .46, h * .22, '#303449'); for (let i = 0; i < 3; i++) rect(c, -w * .12 + i * 8, -h * .4, 5, h * .15, '#ffba8b');
    } else if (u.kind === 'siege' || u.kind === 'devastator' || u.kind === 'emperor') {
      rect(c, 0, -h * .25, w * .55, 4, '#343446'); rect(c, 0, h * .06, w * .55, 4, '#343446');
    }
  }

  function drawAnimeUnit(c, u, t = 0, icon = false) {
    const d = UNIT[u.kind]; if (!d) return;
    if (u.kind === 'worm') {
      c.save(); c.translate(u.x || 0, u.y || 0);
      for (let i = 5; i >= 0; i--) { ellipse(c, -i * 8, Math.sin(i) * 3, 18 - i, 20 - i * .8, ['#6d4c71', '#95658a'][i % 2]); c.strokeStyle = '#efb1ce'; c.lineWidth = 2; c.beginPath(); c.ellipse(-i * 8, Math.sin(i) * 3, 16 - i, 18 - i * .8, 0, 0, Math.PI * 2); c.stroke(); }
      ellipse(c, 5, 0, 13, 17, '#281d38'); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; poly(c, [[4 + Math.cos(a) * 14, Math.sin(a) * 17], [6 + Math.cos(a + .15) * 12, Math.sin(a + .15) * 14], [7 + Math.cos(a) * 6, Math.sin(a) * 8]], '#f6d4e2'); }
      c.restore(); return;
    }
    if (d.group === 'air') {
      c.save(); c.translate(u.x || 0, u.y || 0); if (!icon) c.translate(0, Math.sin(t * 2 + (u.id || 0)) * 3);
      const angle = u.angle || 0; if (Math.cos(angle) < 0) c.scale(-1, 1);
      if (u.kind === 'frigate') {
        poly(c, [[-55, -12], [-28, -28], [35, -25], [60, 0], [35, 24], [-28, 28], [-55, 12]], '#53657d', '#b8d6df'); rect(c, -28, -14, 60, 28, '#6f89a4'); for (let i = -20; i < 30; i += 12) rect(c, i, -11, 7, 22, '#ef9fba');
      } else {
        const flap = icon ? 0 : Math.sin(t * 16) * 6;
        poly(c, [[-16, -6], [-30, -30 - flap], [-4, -23 - flap], [18, -8], [28, 0], [18, 8], [-4, 23 + flap], [-30, 30 + flap], [-16, 6]], '#374d70', '#b8d6df');
        poly(c, [[-24, -25 - flap], [-4, -18 - flap], [10, -6], [-14, -8]], '#e5a0bb'); poly(c, [[-24, 25 + flap], [-4, 18 + flap], [10, 6], [-14, 8]], '#6baeb5');
        poly(c, [[-25, -5], [12, -8], [28, 0], [12, 8], [-25, 5]], '#d9e4e7', '#33364e'); ellipse(c, 12, 0, 7, 4, '#8ff3e1');
      }
      c.restore(); return;
    }
    const sprite = spriteFor(u.kind);
    if (sprite && imageReady(images[sprite])) {
      const widths = { soldier: 27, infantry: 42, trooper: 30, troopers: 40, fremen: 34, sardaukar: 35, saboteur: 27, tank: 55, siege: 65, devastator: 72, emperor: 102, sonic: 59, launcher: 59, deviator: 57 };
      const w = widths[u.kind] || 48, h = w * images[sprite].naturalHeight / images[sprite].naturalWidth;
      c.save(); c.translate(u.x || 0, u.y || 0); if (u.kind === 'emperor') c.scale(1.12, 1.12);
      if (!icon) ellipse(c, 3, h * .34, w * .43, Math.max(4, h * .12), '#17152655');
      const angle = u.angle || 0; if (Math.cos(angle) < 0) c.scale(-1, 1);
      c.filter = u.owner === 1 ? 'sepia(.45) saturate(1.8) hue-rotate(285deg) brightness(.88)' : u.ally ? 'sepia(.2) saturate(1.4) hue-rotate(105deg)' : 'none';
      c.drawImage(images[sprite], -w / 2, -h / 2, w, h); c.filter = 'none';
      drawMechDetails(c, u, w, h);
      if (u.flash > 0) { c.globalAlpha = .45; ellipse(c, 0, 0, w * .45, h * .4, '#fff4f8'); }
      c.restore(); return;
    }
    // Remaining ground units use cel-shaded vector mecha with the same silhouette logic.
    c.save(); c.translate(u.x || 0, u.y || 0);
    const angle = u.angle || 0; if (Math.cos(angle) < 0) c.scale(-1, 1);
    const own = u.owner !== 1, main = own ? '#6d91b5' : '#9b5260', light = own ? '#d7e5e8' : '#d69aa0', dark = own ? '#2d3b55' : '#432b3d', accent = own ? '#ef8fb2' : '#ffad78';
    if (['trike', 'raider', 'quad'].includes(u.kind)) {
      for (const x of [-14, 13]) for (const y of [-11, 11]) { if (u.kind !== 'quad' && x === 13 && y === 11) continue; ellipse(c, x, y, 6, 5, '#242638'); ellipse(c, x, y, 3, 3, accent); }
      poly(c, [[-18, -9], [8, -10], [20, -3], [20, 4], [8, 10], [-18, 9]], main, '#252a3d'); poly(c, [[-10, -8], [4, -8], [11, -2], [-10, -2]], light); rect(c, 3, -2, 23, 4, dark); rect(c, -15, -8, 5, 3, accent);
    } else if (u.kind === 'harvester' || u.kind === 'mcv') {
      const w = 49, h = 35;
      rect(c, -w / 2 - 2, -h / 2 - 2, w + 4, 8, '#242638'); rect(c, -w / 2 - 2, h / 2 - 6, w + 4, 8, '#242638');
      poly(c, [[-w / 2, -h / 2 + 4], [w / 2 - 5, -h / 2 + 4], [w / 2 + 3, -h / 2 + 10], [w / 2 + 3, h / 2 - 9], [w / 2 - 5, h / 2 - 3], [-w / 2, h / 2 - 3]], main, '#252a3d');
      rect(c, -17, -11, 25, 22, light); rect(c, 8, -10, 12, 20, dark); rect(c, 10, -7, 8, 7, '#8ff3e1');
      if (u.kind === 'harvester') { rect(c, -25, 8, 16, 7, accent); for (let i = 0; i < 4; i++) crystal(c, -23 + i * 6, 5, 6, i); if (u.cargo > 0) rect(c, -15, 7, 22 * clamp(u.cargo / 250, 0, 1), 2, '#ffc2d8'); }
      else { line(c, -13, -16, 16, -20, light, 3); rect(c, 10, -25, 6, 10, accent); }
    } else {
      tracks(c, 34, 25); poly(c, [[-18, -10], [15, -10], [20, -4], [20, 8], [14, 13], [-18, 12]], main, '#252a3d'); rect(c, -10, -13, 14, 8, light); rect(c, -3, -3, 30, 5, dark); rect(c, 20, -2, 8, 3, accent);
    }
    if (u.flash > 0) { c.globalAlpha = .45; ellipse(c, 0, 0, 20, 15, '#fff4f8'); }
    c.restore();
  }

  drawUnit = function (c, u, t = 0, icon = false) {
    if (current === 'anime') return drawAnimeUnit(c, u, t, icon);
    return baseDrawUnit(c, u, t, icon);
  };
  drawBuilding = function (c, b, t = 0, icon = false) {
    if (current === 'anime') return drawAnimeBuilding(c, b, t, icon);
    return baseDrawBuilding(c, b, t, icon);
  };

  // Floating screen-space sakura petals complete the anime battlefield.
  render = function (t) {
    baseRender(t);
    if (current !== 'anime') return;
    ctx.save();
    for (let i = 0; i < 26; i++) {
      const x = ((i * 137.3 + t * (8 + i % 5)) % (CW + 60)) - 30;
      const y = ((i * 83.7 + t * (15 + i % 7)) % (CH + 60)) - 30;
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * .7 + i);
      ctx.globalAlpha = .26 + (i % 4) * .08; ellipse(ctx, 0, 0, 2.2 + i % 3, 1.1 + i % 2, '#ffd3e2'); ctx.restore();
    }
    ctx.restore();
  };

  // Text, dialogue and UI hooks ------------------------------------------------
  const baseToast = toast;
  toast = function (text, warning = false) { return baseToast(current === 'anime' ? animeText(text) : text, warning); };

  const baseLabel = label;
  label = function (c, text, x, y, color) {
    if (current === 'anime') {
      const mapped = { 'БАЗА АТРЕЙДЕСОВ': 'ЗАМОК КЛАНА АОИ', 'ИМПЕРАТОР': 'СЁГУН КАГЭ' }[text] || animeText(text).replace(' · СОЮЗНИКИ', ' · ХРАНИТЕЛИ');
      return baseLabel(c, mapped, x, y, color);
    }
    return baseLabel(c, text, x, y, color);
  };

  const baseRecordedVoiceKey = recordedVoiceKey;
  recordedVoiceKey = function () {
    if (current === 'anime') {
      const line = dialogueLines[dialogueIndex];
      if (line && line[0].startsWith('Офицер снабжения') && line[1] === 'Командир, приказы приняты. Держите связь и следите за задачами операции на правой панели.') return 'm1-3';
    }
    return baseRecordedVoiceKey();
  };

  const baseOpenMissionDialogue = openMissionDialogue;
  openMissionDialogue = function (first) {
    if (current !== 'anime') return baseOpenMissionDialogue(first);
    const campaign = G.mission === 'campaign';
    const mission = campaign ? CAMPAIGN[G.campaignIndex] : MISSIONS[G.mission];
    $('dialogueTitle').textContent = campaign ? 'Миссия ' + (G.campaignIndex + 1) + ' · ' + mission.name : mission.name;
    const standard = ['Офицер снабжения Аой', 'Командир, приказы приняты. Держите связь и следите за задачами операции на правой панели.'];
    dialogueLines = campaign ? [
      ['Ментат Кэйто', mission.brief.replace(/^Кэйто:\s*/, '')],
      CAMPAIGN_REPLIES[G.campaignIndex],
      CAMPAIGN_EXTRA[G.campaignIndex],
      standard
    ] : [
      ['Ментат Кэйто', 'Командир, наша операция — «' + mission.name + '». ' + mission.description],
      ['Офицер снабжения Аой', 'Сначала наладьте поставки и связь с домом Цуру. Текущие задачи всегда отображаются справа.'],
      ['Офицер разведки Рин', 'Карасу укрепляются на другой стороне карты. Защитите добычу, прежде чем начинать наступление.'],
      ['Ментат Кэйто', 'Помните: после потери всех замков клана операция будет проиграна.']
    ];
    if (campaign && EMPEROR_LINES[G.campaignIndex]) dialogueLines.push(['Император', EMPEROR_LINES[G.campaignIndex]]);
    dialogueIndex = 0; showTipsAfterDialogue = first; modalOpen = true; $('dialogueScreen').hidden = false;
    renderDialogue(); $('dialogueNext').focus();
  };

  const baseRenderEnemyHouses = renderEnemyHouses;
  renderEnemyHouses = function () {
    if (current !== 'anime') return baseRenderEnemyHouses();
    const names = buildings.filter(b => b.owner === 1 && b.kind === 'yard' && !b.dead).map(b => b.houseLabel || 'Клан Карасу');
    if (!names.length) names.push(G.mission === 'campaign' ? CAMPAIGN[G.campaignIndex].enemy : 'Клан Карасу');
    const keys = [];
    for (const name of names) {
      if (name.includes('Кицунэ')) keys.push('ordos');
      if (name.includes('Карасу')) keys.push('harkonnen');
      if (name.includes('Император') || name.includes('Кагэ')) keys.push('imperium');
    }
    const houses = {
      ordos: { name: 'Клан Кицунэ', icon: 'ordos', color: '#c5a1e8' },
      harkonnen: { name: 'Клан Карасу', icon: 'harkonnen', color: '#ef8d9f' },
      imperium: { name: 'Сёгунат Кагэ', icon: 'imperium', color: '#f2c48f' }
    };
    $('enemyHouses').innerHTML = [...new Set(keys)].map(k => {
      const h = houses[k];
      return '<div title="' + h.name + '" style="display:flex;align-items:center;gap:5px;color:' + h.color + ';font-size:9px"><svg style="width:26px;height:26px"><use href="#i-' + h.icon + '"/></svg><span>' + h.name + '</span></div>';
    }).join('');
  };

  const baseMissionMusicTheme = missionMusicTheme;
  missionMusicTheme = function () {
    if (current !== 'anime') return baseMissionMusicTheme();
    if (!G || G.mission !== 'campaign') return 'harkonnen';
    const name = CAMPAIGN[G.campaignIndex].enemy;
    return name.includes('Император') || name.includes('Кагэ') ? 'imperium' : name.includes('Кицунэ') ? 'ordos' : 'harkonnen';
  };

  const baseShowMissionDescription = showMissionDescription;
  showMissionDescription = function () {
    if (current !== 'anime') return baseShowMissionDescription();
    $('missionDescription').textContent = $('missionSelect').value === 'campaign'
      ? '9 миссий на карте Нео-Ямато. Армии сохраняются; число вражеских замков и сила противника растут. В финале ждёт сёгун Кагэ.'
      : MISSIONS[$('missionSelect').value].description;
  };

  const baseEndGame = endGame;
  endGame = function (won) {
    baseEndGame(won);
    if (current !== 'anime') return;
    $('resultTitle').textContent = won ? 'Нео-Ямато — наш.' : 'Лепестки сакуры опадают.';
    $('resultText').textContent = won
      ? (G.mission === 'campaign' ? 'Все девять миссий кампании клана Аои завершены. Сакура снова цветёт над Ханасаки.' : 'Операция «' + MISSIONS[G.mission].name + '» завершена. Клан Аои закрепился на островах Нео-Ямато.')
      : 'Замки клана уничтожены. В следующей операции усильте добычу, поставьте турели и берегите сборщики.';
  };

  const baseUpdateUI = updateUI;
  updateUI = function () {
    baseUpdateUI();
    if (current !== 'anime') return;
    $('alliedStatus').textContent = G.mission === 'campaign'
      ? 'СОЮЗНИКИ: ХРАНИТЕЛИ И НАЁМНИКИ · ' + units.filter(u => u.ally && !u.dead).length
      : 'СОЮЗНИКИ: НЕТ';
    for (const id of ['waveLabel', 'queueLabel', 'marketStatus', 'missionObjective']) {
      const el = $(id); if (el) el.textContent = animeText(el.textContent);
    }
    if (G.mission === 'campaign') $('baseValue').textContent = animeText($('baseValue').textContent);
  };

  const baseUpdateSelection = updateSelection;
  updateSelection = function () {
    baseUpdateSelection();
    if (current !== 'anime') return;
    $('selectionType').textContent = animeText($('selectionType').textContent);
    $('selectionStatus').textContent = animeText($('selectionStatus').textContent);
    $('selectionName').textContent = animeText($('selectionName').textContent);
  };

  const baseRenderProduction = renderProduction;
  renderProduction = function () {
    baseRenderProduction();
    if (current !== 'anime') return;
    $('marketStatus').textContent = animeText($('marketStatus').textContent);
    document.querySelectorAll('#productionGrid [title]').forEach(el => { el.title = animeText(el.title); });
  };

  const baseRenderArchive = renderArchive;
  renderArchive = function () {
    baseRenderArchive();
    if (current !== 'anime') return;
    document.querySelectorAll('#archiveGrid [title],#archiveDetail [title]').forEach(el => { el.title = animeText(el.title); });
  };

  // The anime stylesheet is kept separate so the original Dune presentation stays intact.
  const style = document.createElement('style');
  style.id = 'anime-theme-style';
  style.textContent = `
html[data-theme="anime"]{--bg:#0d1120;--panel:#141a2b;--panel2:#1b2338;--line:#303b5a;--text:#f3edf7;--muted:#9aa6c3;--gold:#f2a7c3;--green:#80e1d0;--red:#ff7d92}
html[data-theme="anime"] body{background:radial-gradient(circle at 50% -20%,#273457 0,#0d1120 52%,#090d18 100%)}
html[data-theme="anime"] .brand-logo{letter-spacing:3px;color:#f6d8e5;text-shadow:0 0 24px #ef8fb244}
html[data-theme="anime"] .brand-logo b{color:#f2a7c3}
html[data-theme="anime"] .brand-note{color:#b6a6ca;border-color:#4b4160}
html[data-theme="anime"] header{border-color:#343d60}
html[data-theme="anime"] nav button.active{color:#f2a7c3}
html[data-theme="anime"] nav button.active:after{background:#f2a7c3;box-shadow:0 0 12px #f2a7c3}
html[data-theme="anime"] .dot{background:#80e1d0;box-shadow:0 0 8px #80e1d066}
html[data-theme="anime"] .battlefield{border-color:#6e5b89;background:#1c2038;box-shadow:0 12px 45px #080a1866}
html[data-theme="anime"] .map-title,html[data-theme="anime"] .map-tools button,html[data-theme="anime"] .zoom-level,html[data-theme="anime"] .army-btn{background:#171b35df;border-color:#b38ac54d;color:#f5e8f2}
html[data-theme="anime"] .map-title small{color:#d2b9d3}
html[data-theme="anime"] .briefing-card,html[data-theme="anime"] .pause-card{background:linear-gradient(135deg,#202443f7,#13182cf5);border-color:#b77ca680;box-shadow:0 15px 50px #090b2088}
html[data-theme="anime"] .briefing-card p{color:#c2bdd4}
html[data-theme="anime"] .primary{background:linear-gradient(120deg,#f2a7c3,#e9c48f);border-color:#ffd7e4;color:#2b1b30}
html[data-theme="anime"] .primary:hover{background:linear-gradient(120deg,#ffc4d8,#f5d5a5)}
html[data-theme="anime"] .house-panel{background:linear-gradient(115deg,#2a3152,#171b30)}
html[data-theme="anime"] .house-sigil{color:#f2a7c3;border-color:#f2a7c355;background:#f2a7c30d}
html[data-theme="anime"] .house-panel strong{color:#f6d8e5}
html[data-theme="anime"] .house-panel .eyebrow{color:#b9a7d1}
html[data-theme="anime"] .panel{box-shadow:0 5px 18px #080a1833}
html[data-theme="anime"] .objectives,html[data-theme="anime"] .production,html[data-theme="anime"] .radar{background:#141a2be8}
html[data-theme="anime"] .production-card{background:linear-gradient(120deg,#252d4a,#1c233b);border-color:#3b4770}
html[data-theme="anime"] .production-card:hover{background:#34375a;border-color:#f2a7c3}
html[data-theme="anime"] .production-card .price{color:#f2a7c3}
html[data-theme="anime"] .command{background:#202844;border-color:#3c4971;color:#d6d8ed}
html[data-theme="anime"] .command:hover,html[data-theme="anime"] .command.active{background:#3a3152;border-color:#f2a7c3;color:#ffd6e5}
html[data-theme="anime"] .selection-bar,html[data-theme="anime"] .modal,html[data-theme="anime"] .archive-detail,html[data-theme="anime"] .help-block{background:#151b30;border-color:#354163}
html[data-theme="anime"] .selection-art{background:radial-gradient(#ef8fb22b,transparent)}
html[data-theme="anime"] .archive-item,html[data-theme="anime"] .filter{background:#202944;border-color:#3b4970;color:#d8cfe5}
html[data-theme="anime"] .archive-item:hover,html[data-theme="anime"] .archive-item.selected{background:#38334f;border-color:#f2a7c3}
html[data-theme="anime"] .archive-grid,html[data-theme="anime"] .production-grid{scrollbar-color:#f2a7c3 #171b30}
html[data-theme="anime"] .portrait-frame{border-color:#ef9fba;box-shadow:0 0 30px #ef8fb233;background:#181b30}
html[data-theme="anime"] .dialogue-name,html[data-theme="anime"] .cinema-panel .eyebrow{color:#f2a7c3}
html[data-theme="anime"] .cinematic{background:radial-gradient(ellipse at 50% 80%,#513454 0,#1d2340 45%,#0b1020 100%)}
html[data-theme="anime"] .cinema-panel{background:#151a2ef2;border-color:#c184aa}
html[data-theme="anime"] .sand-drift{opacity:.35;background:repeating-linear-gradient(170deg,transparent 0 70px,#f7b8d312 73px,transparent 77px 160px)}
html[data-theme="anime"] .intro-logo-mark,html[data-theme="anime"] .intro-title-card strong{color:#ffd5e5;text-shadow:0 0 38px #ef8fb277}
html[data-theme="anime"] .intro-title-card strong{letter-spacing:.08em;font-size:clamp(40px,9vw,100px)}
html[data-theme="anime"] .tutorial-pop,html[data-theme="anime"] .toast,html[data-theme="anime"] .auto-hint{background:#191d36f2;border-color:#d58fb2;color:#f5eaf3}
html[data-theme="anime"] .auto-hint strong{color:#f2a7c3}
html[data-theme="anime"] .anime-theme-toggle{font-size:17px;color:#ffd3e2}
html[data-theme="anime"] #minimap{border-color:#6f5b88;background:#171a2c}
html[data-theme="anime"] .footer{color:#8c83a8}
@media(max-width:620px){html[data-theme="anime"] .anime-theme-toggle{width:28px;height:28px;font-size:14px}}
`;
  document.head.appendChild(style);

  // The default is anime because this is the requested world; Dune remains one click away.
  applyTheme(savedTheme === 'dune' ? 'dune' : 'anime', false);
})();