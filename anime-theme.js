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
    'm3-1': 'assets/voices/anime/m3-1.mp3',
    'm4-0': 'assets/voices/anime/m4-0.mp3',
    'm4-1': 'assets/voices/anime/m4-1.mp3',
    'm5-0': 'assets/voices/anime/m5-0.mp3',
    'm6-0': 'assets/voices/anime/m6-0.mp3',
    'm7-0': 'assets/voices/anime/m7-0.mp3',
    'm8-0': 'assets/voices/anime/m8-0.mp3',
    'm9-0': 'assets/voices/anime/m9-0.mp3',
    'm9-4': 'assets/voices/anime/m9-4.mp3'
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
    'АРРАКИН · СЕКТОР 07 · 26° N / 62° E': 'ХАНАСАКИ · РИСОВЫЕ ТЕРРАСЫ 07',
    'ХАНАСАКИ · САДОВЫЙ СЕКТОР 07': 'ХАНАСАКИ · РИСОВЫЕ ТЕРРАСЫ 07',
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
    out = out.replace(/NEO-YAMATO(\s*II)\b/g, 'NEO-YAMATO');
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
  loadImage('terrain', 'assets/anime/terrain-gardens.jpg');
  loadImage('soldier', 'assets/anime/units/soldier-sprite.png');
  loadImage('infantry', 'assets/anime/units/infantry-sprite.png');
  loadImage('trooper', 'assets/anime/units/trooper-sprite.png');
  loadImage('tank', 'assets/anime/units/tank-sprite.png');
  loadImage('trike', 'assets/anime/units/trike-sprite.png');
  loadImage('quad', 'assets/anime/units/quad-sprite.png');
  loadImage('siege', 'assets/anime/units/siege-sprite.png');
  loadImage('launcher', 'assets/anime/units/launcher-sprite.png');
  loadImage('sonic', 'assets/anime/units/sonic-sprite.png');
  loadImage('devastator', 'assets/anime/units/devastator-sprite.png');
  loadImage('harvester', 'assets/anime/units/harvester-sprite.png');
  loadImage('ornithopter', 'assets/anime/units/ornithopter-sprite.png');
  loadImage('carryall', 'assets/anime/units/carryall-sprite.png');
  loadImage('frigate', 'assets/anime/units/frigate-sprite.png');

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
    const brandNode = document.querySelector('.brand-logo');
    if (brandNode && !brandNode.dataset.originalHtml) brandNode.dataset.originalHtml = brandNode.innerHTML;
    for (const item of staticText) item.node.nodeValue = anime ? animeText(item.original) : item.original;
    for (const item of staticAttrs) item.el.setAttribute(item.attr, anime ? animeText(item.original) : item.original);
    document.title = anime ? 'NEO-YAMATO · Сага о клане Аои' : original.title;
    const brand = document.querySelector('.brand-logo');
    if (brand) {
      if (anime) brand.innerHTML = 'NEO-YAMATO';
      else if (brand.dataset.originalHtml) brand.innerHTML = brand.dataset.originalHtml;
    }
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

  // Intro screen: anime cast strip + a one-tap voice check, so the art and the
  // Russian recordings are obvious before the battle starts.
  const CAST = [
    ['mentor', 'Кэйто', 'тактик клана'],
    ['officer', 'Аой', 'офицер штаба'],
    ['scout', 'Каэдэ', 'куноити'],
    ['emperor', 'Кагэ', 'сёгун']
  ];
  let introExtras = null;
  function buildIntroExtras() {
    const panel = document.querySelector('.cinema-panel');
    if (!panel || introExtras) return;
    const cast = document.createElement('div');
    cast.className = 'anime-cast';
    cast.innerHTML = CAST.map(([key, name, role]) =>
      `<figure class="anime-cast-item"><img src="assets/anime/portraits/${key}.jpg" alt="${name}" loading="lazy"><figcaption><b>${name}</b><span>${role}</span></figcaption></figure>`
    ).join('');
    const actions = panel.querySelector('.cinema-actions');
    const voice = document.createElement('button');
    voice.type = 'button';
    voice.className = 'anime-voice-test';
    voice.textContent = '🔊 Проверить русскую озвучку';
    voice.addEventListener('click', () => {
      try {
        const audio = new Audio(ANIME_RECORDED['m1-0']);
        audio.volume = 1;
        audio.play().catch(() => { voice.textContent = '🔇 Браузер заблокировал звук — нажмите ещё раз'; });
      } catch (e) { /* ignore */ }
    });
    panel.insertBefore(cast, actions || null);
    if (actions) actions.appendChild(voice); else panel.appendChild(voice);
    introExtras = { cast, voice };
  }
  function updateIntroExtras() {
    buildIntroExtras();
    if (!introExtras) return;
    const show = current === 'anime';
    introExtras.cast.style.display = show ? '' : 'none';
    introExtras.voice.style.display = show ? '' : 'none';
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
    updateIntroExtras();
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
  // Animation layer -----------------------------------------------------------
  // Movement, dust, tread marks, recoil, muzzle flashes, explosions, harvesting and small
  // idle motion. Everything lives in world coordinates so it follows the camera.
  const motion = new Map();
  const particles = [];
  const MAX_PARTICLES = 460;
  let animeNow = 0, animePrevT = 0, trackCanvas = null, trackCtx = null, lastComposite = 0, lastFade = 0;
  let trackDirty = false;

  function ensureTracks() {
    if (trackCanvas) return;
    trackCanvas = document.createElement('canvas');
    trackCanvas.width = Math.round(WW / 2); trackCanvas.height = Math.round(WH / 2);
    trackCtx = trackCanvas.getContext('2d');
  }

  function stampTrack(x, y, angle, spread) {
    ensureTracks();
    const draw = (c, k) => {
      c.save(); c.translate(x * k, y * k); c.rotate(angle);
      c.fillStyle = 'rgba(58,48,40,.5)';
      const w = Math.max(1.8, 2.4 * k), len = 26 * k;
      c.fillRect(-len / 2, -spread * k - w / 2, len, w);
      c.fillRect(-len / 2, spread * k - w / 2, len, w);
      c.restore();
    };
    draw(tc, 1);
    draw(trackCtx, .5);
    trackDirty = true;
  }

  function fadeTracks() {
    if (!trackCtx) return;
    trackCtx.globalCompositeOperation = 'destination-out';
    trackCtx.fillStyle = 'rgba(0,0,0,.22)';
    trackCtx.fillRect(0, 0, trackCanvas.width, trackCanvas.height);
    trackCtx.globalCompositeOperation = 'source-over';
    trackDirty = true;
  }

  function puff(x, y, vx, vy, size, life, kind, color) {
    if (particles.length >= MAX_PARTICLES) return;
    particles.push({ x, y, vx, vy, size, life, max: life, kind, color });
  }

  function updateAnimations(t) {
    const dt = Math.min(.12, Math.max(.001, t - animePrevT || .016));
    animePrevT = t; animeNow = t;

    for (const u of units) {
      if (u.dead) continue;
      let m = motion.get(u.id);
      if (!m) { motion.set(u.id, m = { x: u.x, y: u.y, tx: u.x, ty: u.y, wheel: 0 }); continue; }
      const dx = u.x - m.x, dy = u.y - m.y;
      const dist = Math.hypot(dx, dy);
      const speed = dist / dt;
      m.x = u.x; m.y = u.y;
      u.__speed = speed;
      u.__moving = speed > 8 && !u.building;
      if (u.__moving) {
        m.wheel += dist;
        const d = UNIT[u.kind];
        const air = d.group === 'air';
        if (!air && Math.random() < Math.min(.95, speed / 32)) {
          puff(u.x - dx * 2.2 + (Math.random() - .5) * 12, u.y - dy * 2.2 + (Math.random() - .5) * 8,
            (Math.random() - .5) * 12 - dx * 4, -8 - Math.random() * 12,
            4 + Math.random() * 7, .6 + Math.random() * .5, 'dust');
        }
        if (!air && d.group !== 'infantry') {
          const crossed = Math.hypot(u.x - m.tx, u.y - m.ty);
          if (crossed > 9) {
            stampTrack(u.x, u.y, Math.atan2(dy, dx), d.role && d.role.includes('Сверхтяжёлый') ? 9 : 6);
            m.tx = u.x; m.ty = u.y;
          }
        }
        if (air) puff(u.x, u.y + 8, -dx * 3, -dy * 3, 2.5, .3, 'trail', 'rgba(255,255,255,.5)');
      }
      // Harvesting sparkle fountain.
      if (u.kind === 'harvester' && u.harvestState === 'collect' && !u.__moving && Math.random() < .18) {
        puff(u.x + (Math.random() - .5) * 24, u.y + 6, (Math.random() - .5) * 10, -10 - Math.random() * 8,
          2.5 + Math.random() * 2, .7, 'spark', '#ffb6d8');
      }
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.kind === 'dust') { p.vy += 6 * dt; p.vx *= .97; p.vy *= .97; p.size += 9 * dt; }
      else if (p.kind === 'smoke') { p.vy -= 5 * dt; p.size += 12 * dt; }
      else if (p.kind === 'spark') { p.vy += 22 * dt; }
    }

    // Memory bookkeeping for destroyed units.
    if (motion.size > 400) {
      const alive = new Set(units.map(u => u.id));
      for (const key of motion.keys()) if (!alive.has(key)) motion.delete(key);
    }

    if (animeNow - lastFade > 2.4) {
      lastFade = animeNow;
      fadeTracks();
      drawTerrain();
      trackDirty = false;
    }
  }

  function worldTransform(c) {
    c.save();
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    c.translate(CW / 2, CH / 2);
    c.scale(scale, scale);
    c.translate(-camera.x, -camera.y);
  }

  function drawParticleLayer() {
    worldTransform(ctx);
    for (const p of particles) {
      const k = p.life / p.max;
      if (p.kind === 'dust') {
        ctx.globalAlpha = .26 * k;
        ellipse(ctx, p.x, p.y, p.size * 1.4, p.size * 1.0, '#a2937c');
      } else if (p.kind === 'trail') {
        ctx.globalAlpha = .5 * k;
        ellipse(ctx, p.x, p.y, p.size, p.size, p.color || '#fff');
      } else if (p.kind === 'spark') {
        ctx.globalAlpha = .85 * k;
        ellipse(ctx, p.x, p.y, p.size, p.size, p.color || '#ffd0e6');
      } else if (p.kind === 'smoke') {
        ctx.globalAlpha = .22 * k;
        ellipse(ctx, p.x, p.y, p.size, p.size * .85, '#3a3550');
      } else {
        ctx.globalAlpha = k;
        ellipse(ctx, p.x, p.y, p.size, p.size, p.color || '#fff');
      }
    }
    ctx.globalAlpha = 1;

    // Explosion shockwaves above the base puffs.
    for (const e of effects) {
      if (e.type !== 'explosion' && e.type !== 'hit' && e.type !== 'sonic') continue;
      const prog = 1 - e.life / e.max;
      const size = (e.size || (e.type === 'hit' ? 16 : 30)) * 1.5;
      ctx.globalAlpha = Math.max(0, .55 * (1 - prog));
      ctx.beginPath();
      ctx.ellipse(e.x, e.y, size * (.4 + prog * 1.5), size * (.4 + prog * 1.5) * .62, 0, 0, Math.PI * 2);
      ctx.strokeStyle = e.type === 'sonic' ? '#5fe3c2' : e.type === 'hit' ? '#ffb469' : '#ff8a4c';
      ctx.lineWidth = 2.5 * (1 - prog) + .6;
      ctx.stroke();
      if (e.type === 'explosion') {
        // Anime blast: white-hot core, orange ring, petal spikes and smoke.
        const core = Math.max(0, 1 - prog * 1.9);
        if (core > 0) {
          const g2 = ctx.createRadialGradient(e.x, e.y, 1, e.x, e.y, size * (1.2 + prog * .8));
          g2.addColorStop(0, 'rgba(255,255,248,' + (.98 * core) + ')');
          g2.addColorStop(.35, 'rgba(255,214,120,' + (.85 * core) + ')');
          g2.addColorStop(.75, 'rgba(255,138,76,' + (.45 * core) + ')');
          g2.addColorStop(1, 'rgba(255,110,60,0)');
          ctx.globalAlpha = 1;
          ctx.beginPath(); ctx.arc(e.x, e.y, size * (1.2 + prog * .8), 0, Math.PI * 2);
          ctx.fillStyle = g2; ctx.fill();
        }
        ctx.globalAlpha = Math.max(0, .85 * (1 - prog));
        ctx.beginPath();
        ctx.ellipse(e.x, e.y, size * (.5 + prog * 1.6), size * (.5 + prog * 1.6) * .7, 0, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffb066'; ctx.lineWidth = 3.5 * (1 - prog) + .8; ctx.stroke();
        // Petal-shaped blast spikes.
        ctx.globalAlpha = Math.max(0, .8 * (1 - prog));
        for (let i = 0; i < 9; i++) {
          const a = i / 9 * Math.PI * 2 + e.x * .01;
          const r = size * (.55 + prog * 1.5);
          const w = size * .16 * (1 - prog * .5);
          poly(ctx, [[e.x + Math.cos(a) * r * .35, e.y + Math.sin(a) * r * .35],
            [e.x + Math.cos(a - .16) * r, e.y + Math.sin(a - .16) * r * .72],
            [e.x + Math.cos(a) * (r + w), e.y + Math.sin(a) * (r + w) * .72],
            [e.x + Math.cos(a + .16) * r, e.y + Math.sin(a + .16) * r * .72]],
            i % 2 ? 'rgba(255,196,110,.75)' : 'rgba(255,132,86,.7)');
        }
        // Sparks.
        ctx.globalAlpha = .8 * (1 - prog);
        for (let i = 0; i < 7; i++) {
          const a = i * 2.399 + e.x * .01;
          const r = size * prog * (1.1 + (i % 3) * .25);
          ellipse(ctx, e.x + Math.cos(a) * r, e.y + Math.sin(a) * r * .7, 2.6 * (1 - prog) + .8, 2.6 * (1 - prog) + .8, i % 2 ? '#ffd28a' : '#ff8f7a');
        }
        ctx.globalAlpha = 1;
      }
    }

    // Anime speed lines: short white streaks behind fast vehicles.
    for (const u of units) {
      if (u.dead || !u.__moving || (u.__speed || 0) < 70) continue;
      const st = motion.get(u.id);
      if (!st) continue;
      const ang = u.angle || 0;
      ctx.globalAlpha = .3;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        const off = (i - 1) * 9;
        const len = 16 + i * 6;
        ctx.beginPath();
        ctx.moveTo(u.x - Math.cos(ang) * 18 + Math.sin(ang) * off, u.y - Math.sin(ang) * 18 - Math.cos(ang) * off);
        ctx.lineTo(u.x - Math.cos(ang) * (18 + len) + Math.sin(ang) * off, u.y - Math.sin(ang) * (18 + len) - Math.cos(ang) * off);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;

    // Harvest glow: an anime resource beam under working harvesters.
    for (const u of units) {
      if (u.dead || u.kind !== 'harvester' || u.harvestState !== 'collect' || u.__moving) continue;
      const pulse = .5 + .5 * Math.sin(animeNow * 4 + (u.id || 0));
      ctx.globalAlpha = .16 + pulse * .18;
      ctx.beginPath();
      ctx.ellipse(u.x, u.y + 10, 46 + pulse * 6, 18 + pulse * 3, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ff9ecb'; ctx.fill();
      ctx.globalAlpha = .5;
      for (let i = 0; i < 3; i++) {
        const a = animeNow * 2.2 + i * 2.1;
        ellipse(ctx, u.x + Math.cos(a) * 22, u.y + 4 + Math.sin(a * 1.6) * 6, 2, 2, '#ffe0ef');
      }
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  // Debug hook for tests and for poking at the animation state in a browser console.
  window.__animeAnim = {
    particles, motion,
    get shake() { return shake; },
    get tracksPainted() { return !!trackCanvas; },
    blast(x, y, size = 40) { effects.push({ type: 'explosion', x, y, life: .55, max: .55, size }); }
  };

  const seenBlasts = new WeakSet();
  let shake = 0;
  function updateShake() {
    for (const e of effects) {
      if (e.type !== 'explosion' || seenBlasts.has(e)) continue;
      seenBlasts.add(e);
      const power = Math.min(1, (e.size || 30) / 45);
      shake = Math.max(shake, power);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        puff(e.x + Math.cos(a) * 10, e.y + Math.sin(a) * 6, Math.cos(a) * 40, Math.sin(a) * 26 - 12, 3 + Math.random() * 3, .45, 'spark', '#ffc98a');
      }
    }
    shake = Math.max(0, shake - .06);
  }

  // Retro frames: the 90s look comes from stepping the animation at ~10 fps and from four
  // separate frames per vehicle. Frames are baked once from the sprite: the hull dips, rises and
  // leans a fraction of a degree, so a column of tanks does not march in lockstep.
  const FRAME_COUNT = 4;
  const frameCache = new Map();

  function spriteFrames(key, img) {
    if (frameCache.has(key)) return frameCache.get(key);
    const W = img.naturalWidth, H = img.naturalHeight;
    // Four drawings per vehicle, the way a 90s cel animation was shot "on twos":
    // the hull dips, rises and leans a fraction of a degree.
    const steps = [
      { dy: 0, ang: 0 },
      { dy: 2.5, ang: .009 },
      { dy: 0, ang: 0 },
      { dy: -2.5, ang: -.009 }
    ];
    const frames = steps.map(step => {
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      const g = canvas.getContext('2d');
      g.translate(W / 2, H / 2 + step.dy);
      g.rotate(step.ang);
      g.translate(-W / 2, -H / 2);
      g.drawImage(img, 0, 0);
      return canvas;
    });
    frameCache.set(key, frames);
    return frames;
  }

  // 10 fps stepping keeps every motion looking like an old anime cel sequence.
  function retroStep(value) { return Math.floor(value * 10) / 10; }

  const baseShoot = shoot;
  shoot = function (u, target, d) {
    const result = baseShoot(u, target, d);
    if (current === 'anime' && u) {
      u.__shot = animeNow;
      u.__recoil = 1;
      const angle = u.turretAngle || u.angle || 0;
      puff(u.x + Math.cos(angle) * 26, u.y + Math.sin(angle) * 26, Math.cos(angle) * 30, Math.sin(angle) * 30, 3, .22, 'spark', '#ffe9b8');
      puff(u.x + Math.cos(angle) * 20, u.y + Math.sin(angle) * 20, Math.cos(angle) * 10, -14, 4, .5, 'smoke');
    }
    return result;
  };

  // Recoil and muzzle flash are painted with the sprite itself.
  function drawMuzzleFlash(c, u, w, h, now) {
    if (!u.__shot || now - u.__shot > .16) return;
    const k = 1 - (now - u.__shot) / .16;
    const angle = (u.turretAngle || u.angle || 0) - (Math.cos(u.angle || 0) < 0 ? Math.PI : 0);
    c.save();
    c.translate(w * .42, -h * .04);
    c.rotate(angle * .3);
    c.globalAlpha = Math.min(1, k * 1.3);
    const len = w * .32 + w * .3 * k, thick = h * .13 + h * .1 * k;
    const glow = c.createRadialGradient(0, 0, 1, 0, 0, len);
    glow.addColorStop(0, 'rgba(255,246,214,.95)');
    glow.addColorStop(.45, 'rgba(255,196,110,.55)');
    glow.addColorStop(1, 'rgba(255,150,80,0)');
    c.fillStyle = glow;
    c.beginPath(); c.ellipse(len * .35, 0, len * .8, thick * 1.6, 0, 0, Math.PI * 2); c.fill();
    poly(c, [[0, -thick], [len, -thick * .25], [len * 1.15, 0], [len, thick * .25], [0, thick], [thick * .6, 0]], '#fff6d6', 'rgba(255,170,90,.85)');
    ellipse(c, len * .25, 0, thick * .8, thick * .55, '#fffdf0');
    c.globalAlpha = 1;
    c.restore();
  }


  // A full-map overview made squads a few pixels tall, especially on phones. Zoom in until a
  // tank is roughly 45-60 screen pixels, and always start on the player's own castle.
  const baseResize = resize;
  function animeZoom() {
    if (!(CW > 0 && CH > 0)) return 1.1;
    // "Cover" instead of "contain": the painted garden always fills the canvas, so no empty
    // backdrop shows and squads are as large as the screen allows.
    const contain = Math.min(CW / WW, CH / WH);
    const cover = Math.max(CW / WW, CH / WH);
    // At least ~1.6x so the battlefield is not a postage stamp; more on narrow screens.
    return Math.min(4.2, Math.max(1.55, cover / contain));
  }
  resize = function () {
    baseResize();
    if (current !== 'anime') return;
    const zoom = animeZoom();
    if (Math.abs(camera.zoom - zoom) > .01) { camera.zoom = zoom; baseResize(); }
  };

  function focusPlayerCastle() {
    const castle = buildings.find(b => b.owner === 0 && b.kind === 'yard' && !b.dead);
    if (!castle) return;
    camera.x = castle.x; camera.y = castle.y;
  }

  const baseStartGame = startGame;
  startGame = function (a, b2, c3) {
    const result = baseStartGame(a, b2, c3);
    if (current === 'anime') { try { resize(); focusPlayerCastle(); } catch (e) { /* keep default view */ } }
    return result;
  };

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
    const colors = ['#f9a6c6', '#ef7fb0', '#ffd0e2', '#d98cc6'];
    c.save(); c.translate(x, y); c.rotate((seed % 5 - 2) * .09);
    poly(c, [[0, -size], [size * .55, -size * .25], [size * .38, size * .6], [0, size], [-size * .45, size * .45], [-size * .55, -size * .2]], colors[seed % colors.length], '#743e79');
    line(c, 0, -size + 2, 0, size - 2, '#ffe0ec88', 1);
    c.restore();
  }

  drawTerrain = function () {
    if (current !== 'anime' || !imageReady(images.terrain)) return baseDrawTerrain();
    const img = images.terrain;
    // Slight overscan keeps the painted garden under the camera on any aspect ratio.
    const scale = Math.max(WW / img.naturalWidth, WH / img.naturalHeight) * 1.38;
    const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
    tc.clearRect(0, 0, WW, WH);
    tc.drawImage(img, (WW - w) / 2, (WH - h) / 2, w, h);
    // Light wash keeps the rice terraces readable without drowning the units.
    tc.fillStyle = 'rgba(245,251,255,.10)'; tc.fillRect(0, 0, WW, WH);
    const wash = tc.createLinearGradient(0, 0, 0, WH);
    wash.addColorStop(0, 'rgba(150,205,225,.10)'); wash.addColorStop(.55, 'rgba(255,255,255,0)'); wash.addColorStop(1, 'rgba(120,170,160,.12)');
    tc.fillStyle = wash; tc.fillRect(0, 0, WW, WH);
    // The harvestable resource stays exactly where the economy expects it.
    spicePatches.forEach((p, index) => {
      tc.save(); tc.translate(p.x, p.y); tc.scale(1, p.ry / p.rx);
      const glow = tc.createRadialGradient(0, 0, 8, 0, 0, p.rx);
      glow.addColorStop(0, 'rgba(248,150,196,.42)'); glow.addColorStop(.62, 'rgba(226,120,180,.18)'); glow.addColorStop(1, 'rgba(200,100,170,0)');
      ellipse(tc, 0, 0, p.rx, p.rx, glow); tc.restore();
      for (let i = 0; i < 22; i++) {
        const a = i * 2.399 + index, r = Math.sqrt((i + 1) / 23);
        crystal(tc, p.x + Math.cos(a) * p.rx * r * .78, p.y + Math.sin(a) * p.ry * r * .74, 3 + (i * 7 % 6), i + index);
      }
    });
    tc.save(); tc.textAlign = 'center';
    tc.fillStyle = 'rgba(52,74,86,.55)';
    tc.font = '17px "IBM Plex Mono", monospace'; tc.fillText('Х А Н А С А К И   ·   Р И С О В Ы Е   Т Е Р Р А С Ы', 1180, 1438);
    tc.font = '11px "IBM Plex Mono", monospace'; tc.fillText('ВЕРХНИЕ САДЫ · СЕКТОР 07', 420, 1452);
    tc.restore();
    if (trackCanvas) { tc.save(); tc.globalAlpha = .9; tc.drawImage(trackCanvas, 0, 0, WW, WH); tc.restore(); }
  };

  // Japanese architecture helpers ------------------------------------------------
  function roofTier(c, rw, y, hh, colA, colB) {
    c.beginPath();
    c.moveTo(-rw, y);
    c.quadraticCurveTo(-rw * .66, y - hh * .58, -rw * .28, y - hh);
    c.lineTo(rw * .28, y - hh);
    c.quadraticCurveTo(rw * .66, y - hh * .58, rw, y);
    c.quadraticCurveTo(rw * .52, y + hh * .26, 0, y + hh * .3);
    c.quadraticCurveTo(-rw * .52, y + hh * .26, -rw, y);
    c.closePath();
    c.fillStyle = colA; c.fill();
    c.strokeStyle = '#211d33'; c.lineWidth = 2.4; c.stroke();
    // Tile ribs.
    c.save(); c.beginPath(); c.moveTo(-rw, y); c.quadraticCurveTo(-rw * .66, y - hh * .58, -rw * .28, y - hh);
    c.lineTo(rw * .28, y - hh); c.quadraticCurveTo(rw * .66, y - hh * .58, rw, y); c.closePath(); c.clip();
    for (let x = -rw; x <= rw; x += 7) line(c, x, y + 6, x + 3, y - hh, 'rgba(16,18,36,.18)', 1);
    c.restore();
    // Ridge beam and upturned tips.
    line(c, -rw * .28, y - hh, rw * .28, y - hh, colB, 4);
    c.beginPath(); c.moveTo(-rw, y); c.quadraticCurveTo(-rw - 6, y - 5, -rw - 3, y - 10); c.strokeStyle = colB; c.lineWidth = 3; c.stroke();
    c.beginPath(); c.moveTo(rw, y); c.quadraticCurveTo(rw + 6, y - 5, rw + 3, y - 10); c.stroke();
    // Eave shadow.
    c.beginPath(); c.moveTo(-rw, y + 1); c.quadraticCurveTo(0, y + hh * .3, rw, y + 1);
    c.strokeStyle = 'rgba(16,18,36,.35)'; c.lineWidth = 2; c.stroke();
  }

  function lantern(c, x, y, scale, color, glow) {
    c.save(); c.translate(x, y); c.scale(scale, scale);
    rect(c, -1.5, 0, 3, 12, '#4c3a3f');
    const flicker = .78 + .22 * Math.sin(animeNow * 5.3 + x * .1);
    c.globalAlpha = flicker;
    ellipse(c, 0, -4, 6.5, 7.5, glow);
    c.globalAlpha = 1;
    ellipse(c, 0, -4, 3.4, 4.6, color);
    rect(c, -5, -10, 10, 3, '#33272f');
    c.restore();
  }

  function banner(c, x, y, w, h, pole, cloth, crest) {
    rect(c, x - 1, y, 2.4, h, pole);
    const phase = animeNow * 3.4;
    const wave = Math.sin(phase) * w * .1;
    c.beginPath();
    c.moveTo(x + 1, y + 3);
    c.quadraticCurveTo(x + w * .5, y + 6 + wave, x + w, y + 6 + wave * .6);
    c.lineTo(x + w - 1, y + h * .78 + wave * .8);
    c.quadraticCurveTo(x + w * .5, y + h * .76 - wave * .5, x + 1, y + h * .74);
    c.closePath();
    c.fillStyle = cloth; c.fill();
    c.strokeStyle = '#2b2233'; c.lineWidth = 1.4; c.stroke();
    ellipse(c, x + w * .5, y + h * .38 + wave * .5, w * .16, w * .16, crest);
  }

  function drawAnimeBuilding(c, b, t = 0, icon = false) {
    const d = BUILD[b.kind]; if (!d) return;
    const w = d.w, h = d.h, own = b.owner !== 1;
    const P = own
      ? { wall: '#f4e8d5', wall2: '#d9c8b3', wood: '#6b3f45', roof: '#33507c', roof2: '#5f8ab5', gold: '#e8bf6f', trim: '#ef8fae', win: '#ffd79b', stone: '#9a9184', stone2: '#6e665b', glow: '#9ef4e2' }
      : { wall: '#e6d5cb', wall2: '#c1aaa2', wood: '#57282f', roof: '#7c2534', roof2: '#ad4955', gold: '#d9a45d', trim: '#ff9c72', win: '#ffb488', stone: '#796b61', stone2: '#4d443e', glow: '#ffb084' };
    c.save(); c.translate(b.x || 0, b.y || 0);
    if (!icon) ellipse(c, 4, h * .46, w * .56, h * .2, 'rgba(16,14,34,.34)');

    if (b.kind === 'turret' || b.kind === 'rocketTurret') {
      // Curved stone tower with a rotating weapon on top.
      ellipse(c, 0, h * .34, w * .46, h * .18, P.stone2);
      ellipse(c, 0, h * .3, w * .44, h * .17, P.stone);
      rect(c, -w * .36, -h * .04, w * .72, h * .36, P.wall2);
      for (let x = -w * .3; x < w * .3; x += 9) line(c, x, -h * .02, x, h * .3, 'rgba(70,50,50,.25)', 2);
      rect(c, -w * .12, h * .04, w * .24, h * .2, '#2b2a3f');
      roofTier(c, w * .5, -h * .04, h * .26, P.roof, P.roof2);
      c.save(); c.translate(0, -h * .16); c.rotate(b.turretAngle || -.7);
      rect(c, 0, -4.5, w * .58, 9, P.stone2); rect(c, w * .2, -6.5, w * .3, 13, P.wood);
      if (b.kind === 'rocketTurret') for (const y of [-9, 0, 9]) { rect(c, 2, y - 3, w * .42, 6, P.trim); ellipse(c, w * .44, y, 3, 3, '#ffe0b0'); }
      else { rect(c, w * .46, -3, 8, 6, P.gold); rect(c, -3, -7, 12, 14, P.roof2); }
      c.restore();
      if (b.flash > 0) { c.globalAlpha = .4; ellipse(c, 0, -h * .16, w * .4, h * .3, '#fff4f8'); c.globalAlpha = 1; }
      c.restore(); return;
    }

    // Stone plinth with steps and wandering lanterns.
    rect(c, -w * .52, h * .26, w * 1.04, h * .2, P.stone2);
    rect(c, -w * .5, h * .24, w, h * .16, P.stone);
    rect(c, -w * .2, h * .2, w * .4, h * .08, P.wall2);
    rect(c, -w * .16, h * .26, w * .32, h * .07, P.stone);
    lantern(c, -w * .47, h * .24, 1.1, P.win, 'rgba(255,196,120,.35)');
    lantern(c, w * .47, h * .24, 1.1, P.win, 'rgba(255,196,120,.35)');

    // Main hall: plaster walls, dark timber frame, glowing shoji.
    rect(c, -w * .46, -h * .16, w * .92, h * .44, P.wall2);
    rect(c, -w * .44, -h * .18, w * .88, h * .42, P.wall);
    const bays = Math.max(3, Math.round(w / 14));
    for (let i = 0; i <= bays; i++) {
      const x = -w * .44 + (w * .88) * (i / bays);
      line(c, x, -h * .18, x, h * .22, P.wood, 2);
    }
    line(c, -w * .44, h * .02, w * .44, h * .02, P.wood, 3);
    for (let i = 0; i < bays; i++) {
      const x = -w * .44 + (w * .88) * ((i + .5) / bays);
      rect(c, x - w * .3 / bays, -h * .1, w * .6 / bays, h * .1, P.win);
      rect(c, x - w * .3 / bays, -h * .1, w * .6 / bays, h * .1 - 1, 'rgba(255,240,210,.35)');
    }
    // Gable crest.
    ellipse(c, 0, -h * .22, w * .085, w * .085, P.wall);
    ellipse(c, 0, -h * .22, w * .062, w * .062, P.trim);
    line(c, -w * .03, -h * .22, w * .03, -h * .22, '#fff4e6', 2);

    // Roofs.
    roofTier(c, w * .6, -h * .16, h * .3, P.roof, P.roof2);
    if (['yard', 'factory', 'starport', 'refinery', 'radar', 'repairbay'].includes(b.kind)) {
      roofTier(c, w * .34, -h * .46, h * .22, P.roof, P.roof2);
      line(c, -w * .34, -h * .46, -w * .34, -h * .56, P.gold, 3);
      line(c, w * .34, -h * .46, w * .34, -h * .56, P.gold, 3);
      ellipse(c, 0, -h * .7, 5, 5, P.gold);
    }

    if (b.kind === 'yard') {
      // Great keep with banners and an open command gate.
      rect(c, -w * .17, -h * .74, w * .34, h * .3, P.wall);
      for (let i = -1; i <= 1; i++) line(c, i * w * .09, -h * .74, i * w * .09, -h * .44, P.wood, 2);
      rect(c, -w * .08, -h * .68, w * .16, h * .14, P.win);
      roofTier(c, w * .26, -h * .74, h * .2, P.roof, P.roof2);
      banner(c, -w * .4, -h * .1, w * .13, h * .36, P.wood, P.trim, P.gold);
      banner(c, w * .27, -h * .1, w * .13, h * .36, P.wood, P.roof2, P.gold);
    } else if (b.kind === 'wind') {
      // Wind temple: two striped rotors.
      for (const x of [-w * .24, w * .24]) {
        ellipse(c, x, h * .04, 15, 17, P.wall2);
        ellipse(c, x, h * .03, 12, 14, P.wall);
        c.save(); c.translate(x, h * .02); c.rotate(t * 1.7 + (x > 0 ? .8 : 0));
        for (let i = 0; i < 4; i++) {
          c.rotate(Math.PI / 2);
          poly(c, [[0, -2], [4, -15], [12, -13], [3, 1]], P.trim, P.wood);
        }
        ellipse(c, 0, 0, 3.4, 3.4, P.gold);
        c.restore();
      }
    } else if (b.kind === 'refinery') {
      for (const x of [-w * .28, -w * .06]) {
        rect(c, x - 9, -h * .3, 18, h * .42, P.wall2);
        ellipse(c, x, -h * .3, 9, 4.5, P.wall);
        rect(c, x - 7, -h * .18, 14, 4, P.trim);
        rect(c, x - 7, -h * .08, 14, 3, P.wood);
      }
      rect(c, w * .04, -h * .3, w * .32, h * .48, P.wall);
      rect(c, w * .09, -h * .22, w * .22, h * .16, P.glow);
      for (let i = 0; i < 3; i++) crystal(c, w * (.2 + i * .06), h * .14, 7 + i, i);
    } else if (b.kind === 'factory') {
      // Hangar door with mecha gantry.
      rect(c, -w * .3, -h * .1, w * .6, h * .3, '#2b2f47');
      for (let x = -w * .28; x < w * .28; x += 7) line(c, x, -h * .1, x, h * .19, 'rgba(150,190,220,.25)', 2);
      rect(c, -w * .3, -h * .12, w * .6, 5, P.gold);
      line(c, -w * .42, -h * .02, -w * .42, h * .2, P.wood, 4);
      line(c, w * .42, -h * .02, w * .42, h * .2, P.wood, 4);
      rect(c, -w * .05, h * .1, w * .1, h * .1, P.trim);
    } else if (b.kind === 'barracks') {
      // Dojo with open door and training dummy.
      rect(c, -w * .2, 0, w * .4, h * .22, '#2c2a40');
      rect(c, -w * .2, 0, w * .4, h * .22, 'rgba(255,214,160,.18)');
      rect(c, -w * .22, -h * .02, w * .44, 4, P.wood);
      line(c, w * .34, h * .2, w * .34, -h * .02, P.wood, 3);
      ellipse(c, w * .34, -h * .04, 6, 6, P.wall);
      banner(c, -w * .4, -h * .06, w * .12, h * .3, P.wood, P.roof2, P.gold);
    } else if (b.kind === 'radar') {
      line(c, 0, -h * .1, 0, -h * .58, P.wood, 4);
      c.save(); c.translate(0, -h * .56); c.rotate(Math.sin(t * .6) * .3);
      c.beginPath(); c.ellipse(0, 0, w * .3, h * .16, -.4, 0, Math.PI * 2);
      c.fillStyle = P.wall; c.fill(); c.strokeStyle = P.roof; c.lineWidth = 3; c.stroke();
      line(c, -w * .2, 3, w * .2, -3, P.trim, 2);
      c.restore();
      lantern(c, 0, -h * .3, .9, P.glow, 'rgba(140,240,220,.3)');
    } else if (b.kind === 'starport') {
      // Landing pad with torii gate and crane arm.
      rect(c, -w * .44, h * .02, w * .88, h * .24, '#252e43');
      for (let x = -w * .36; x < w * .36; x += 18) line(c, x, h * .06, x, h * .22, P.trim, 2);
      torii(c, 0, h * .04, .6, own ? '#b83b51' : '#a34c59');
      line(c, w * .3, h * .02, w * .3, -h * .4, P.wood, 4);
      line(c, w * .3, -h * .38, w * .06, -h * .38, P.wood, 4);
      line(c, w * .06, -h * .38, w * .06, -h * .26, 'rgba(200,200,220,.6)', 2);
    } else if (b.kind === 'repairbay') {
      rect(c, -w * .34, 0, w * .68, h * .24, '#283444');
      c.beginPath(); c.moveTo(-w * .3, 0); c.quadraticCurveTo(0, -h * .22, w * .3, 0);
      c.strokeStyle = P.gold; c.lineWidth = 4; c.stroke();
      rect(c, -4, -h * .16, 8, h * .34, P.glow);
      rect(c, -w * .12, -h * .3, 6, h * .2, P.wood); rect(c, w * .06, -h * .3, 6, h * .2, P.wood);
    } else {
      rect(c, -w * .26, 0, w * .52, h * .24, '#2b2a40');
      rect(c, -w * .2, -h * .3, w * .4, 8, P.gold);
    }

    if (b.build < 1) {
      c.globalAlpha = .35; rect(c, -w / 2, -h / 2, w, h, '#f6c6d8'); c.globalAlpha = 1;
      for (let y = -h / 2; y < h / 2; y += 9) line(c, -w / 2, y, w / 2, y, '#ffffff66');
    }
    if (b.flash > 0) { c.globalAlpha = .35; rect(c, -w / 2, -h / 2, w, h, '#fff4f8'); c.globalAlpha = 1; }
    c.restore();
  }

  const SPRITES = {
    soldier: 'soldier', fremen: 'soldier', sardaukar: 'soldier', saboteur: 'soldier',
    infantry: 'infantry', trooper: 'trooper', troopers: 'trooper',
    trike: 'trike', raider: 'trike', quad: 'quad',
    tank: 'tank', siege: 'siege', launcher: 'launcher', sonic: 'sonic',
    devastator: 'devastator', deviator: 'siege', emperor: 'devastator',
    harvester: 'harvester', mcv: 'harvester',
    ornithopter: 'ornithopter', carryall: 'carryall', frigate: 'frigate'
  };

  // Sprites are wide three-quarter views; sizes are tuned so an army stays readable at the
  // default zoom (the map is 1.44x wider than the viewport).
  const SPRITE_WIDTH = {
    soldier: 46, infantry: 70, trooper: 50, troopers: 68,
    trike: 70, quad: 78, tank: 96, siege: 108, launcher: 100, sonic: 98,
    devastator: 118, emperor: 150, harvester: 92, mcv: 96, ornithopter: 80,
    carryall: 96, frigate: 116
  };

  function spriteFor(kind) { return SPRITES[kind] || null; }

  const tintCache = new Map();
  function tintedSprite(key, sprite, owner, ally) {
    const img = images[sprite];
    if (!img || !img.complete || !img.naturalWidth) return null;
    const tint = owner === 1 ? 'rgba(214,54,74,.34)' : ally ? 'rgba(56,196,168,.28)' : null;
    if (!tint) return img;
    const cacheKey = sprite + (ally ? '-ally' : '-enemy');
    if (tintCache.has(cacheKey)) return tintCache.get(cacheKey);
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
    const g = canvas.getContext('2d');
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = tint;
    g.fillRect(0, 0, canvas.width, canvas.height);
    g.globalCompositeOperation = 'source-over';
    tintCache.set(cacheKey, canvas);
    return canvas;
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
    const sprite = spriteFor(u.kind);
    if (sprite && imageReady(images[sprite])) {
      const w = SPRITE_WIDTH[u.kind] || 60;
      const h = w * images[sprite].naturalHeight / images[sprite].naturalWidth;
      const art = tintedSprite(u.kind, sprite, u.owner, u.ally);
      c.save(); c.translate(u.x || 0, u.y || 0);
      if (d.group === 'air' && !icon) c.translate(0, Math.sin(t * 2 + (u.id || 0)) * 3);
      if (d.group !== 'air' && !icon) {
        ellipse(c, 2, h * .40, w * .40, Math.max(4, h * .10), 'rgba(22,20,44,.34)');
        // Owner marker keeps squads readable on the bright garden terrain.
        c.beginPath(); c.ellipse(2, h * .38, w * .34, Math.max(3, h * .085), 0, 0, Math.PI * 2);
        c.strokeStyle = u.owner === 1 ? 'rgba(232,78,96,.75)' : u.ally ? 'rgba(58,208,176,.7)' : 'rgba(74,140,232,.7)';
        c.lineWidth = 2.2; c.stroke();
      }
      const angle = u.angle || 0; if (Math.cos(angle) < 0) c.scale(-1, 1);
      if (icon) c.scale(1.35, 1.35);
      const clock = retroStep(animeNow || t || 0);
      const state = motion.get(u.id);
      const wheel = state ? state.wheel : 0;
      const walk = u.__moving ? (d.group === 'infantry' ? Math.round(Math.sin(wheel / 5) * 2) : 0) : 0;
      const recoil = u.__shot && clock - u.__shot < .2 ? (1 - (clock - u.__shot) / .2) * 5.5 : 0;
      c.translate(-recoil, walk);
      let art2 = art || images[sprite];
      const ground = d.group !== 'air' && d.group !== 'infantry';
      if (ground && u.__moving && !icon) {
        const frames = spriteFrames(sprite, images[sprite]);
        art2 = frames[Math.floor(wheel / 11) % FRAME_COUNT];
      }
      c.drawImage(art2, -w / 2, -h / 2, w, h);
      drawMechDetails(c, u, w, h);
      if (!icon) drawMuzzleFlash(c, u, w, h, clock);
      if (u.flash > 0) { c.globalAlpha = .45; ellipse(c, 0, 0, w * .45, h * .4, '#fff4f8'); }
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
    let shakeBack = null;
    if (current === 'anime') {
      try { updateAnimations(t); updateShake(); } catch (e) { /* never block the frame loop */ }
      // Keep the view inside the painted map so the empty backdrop never shows.
      const halfW = CW / (2 * scale), halfH = CH / (2 * scale);
      camera.x = halfW * 2 >= WW ? WW / 2 : Math.min(WW - halfW, Math.max(halfW, camera.x));
      camera.y = halfH * 2 >= WH ? WH / 2 : Math.min(WH - halfH, Math.max(halfH, camera.y));
      if (shake > .01) {
        const amount = 9 * shake;
        shakeBack = { x: camera.x, y: camera.y };
        camera.x += (Math.random() - .5) * amount;
        camera.y += (Math.random() - .5) * amount * .7;
      }
    }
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
    try { drawParticleLayer(); } catch (e) { /* ignore */ }
    if (shakeBack) { camera.x = shakeBack.x; camera.y = shakeBack.y; }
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

  // Anime score ---------------------------------------------------------------
  // A small adaptive orchestra: koto plucks, shakuhachi-like flute, taiko drums and a soft
  // string pad. The scene (intro / calm / battle) changes instruments, tempo and harmony the
  // same way the base game switches its themes.
  const CHORDS = [
    [57, 60, 64, 67], // Am7
    [53, 57, 60, 65], // Fmaj7
    [48, 52, 55, 59], // C
    [55, 59, 62, 66]  // G
  ];
  const MELODY = [69, 72, 74, 76, 79, 81, 79, 76, 74, 72];

  let animeNextNote = 0, animeStep = 0, animeSceneKey = '', noiseBuffer = null;

  function musicAudioReady() {
    return typeof audio !== 'undefined' && audio && musicBus && audio.state === 'running' && !document.hidden;
  }

  function koto(midi, when, dur, vol) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    for (const [type, detune, v] of [['triangle', 0, 1], ['sine', 12, .35]]) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = type;
      o.frequency.setValueAtTime(f * Math.pow(2, detune / 1200), when);
      g.gain.setValueAtTime(.0001, when);
      g.gain.linearRampToValueAtTime(vol * v, when + .008);
      g.gain.exponentialRampToValueAtTime(.0001, when + dur);
      o.connect(g); g.connect(musicBus);
      o.start(when); o.stop(when + dur + .03);
    }
  }

  function flute(midi, when, dur, vol) {
    const f = 440 * Math.pow(2, (midi - 69) / 12);
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(f * .995, when);
    o.frequency.linearRampToValueAtTime(f, when + .06);
    o.frequency.linearRampToValueAtTime(f * .997, when + dur);
    g.gain.setValueAtTime(.0001, when);
    g.gain.linearRampToValueAtTime(vol, when + .07);
    g.gain.exponentialRampToValueAtTime(.0001, when + dur);
    o.connect(g); g.connect(musicBus);
    o.start(when); o.stop(when + dur + .03);
  }

  function taiko(when, vol, high) {
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(high ? 190 : 130, when);
    o.frequency.exponentialRampToValueAtTime(high ? 92 : 52, when + (high ? .07 : .16));
    g.gain.setValueAtTime(vol, when);
    g.gain.exponentialRampToValueAtTime(.0001, when + (high ? .12 : .26));
    o.connect(g); g.connect(musicBus);
    o.start(when); o.stop(when + .3);
    if (typeof audio.createBuffer === 'function' && typeof audio.createBufferSource === 'function') {
      if (!noiseBuffer) {
        noiseBuffer = audio.createBuffer(1, Math.floor(audio.sampleRate * .12), audio.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
      }
      const src = audio.createBufferSource(), ng = audio.createGain();
      src.buffer = noiseBuffer;
      ng.gain.setValueAtTime(vol * .5, when);
      ng.gain.exponentialRampToValueAtTime(.0001, when + .1);
      src.connect(ng); ng.connect(musicBus);
      src.start(when); src.stop(when + .13);
    }
  }

  function pad(notes, when, dur, vol) {
    for (const midi of notes) {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(440 * Math.pow(2, (midi - 69) / 12), when);
      g.gain.setValueAtTime(.0001, when);
      g.gain.linearRampToValueAtTime(vol, when + .18);
      g.gain.exponentialRampToValueAtTime(.0001, when + dur);
      if (typeof audio.createBiquadFilter === 'function') {
        const f = audio.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.setValueAtTime(900, when);
        f.frequency.linearRampToValueAtTime(2100, when + dur * .6);
        o.connect(f); f.connect(g);
      } else {
        o.connect(g);
      }
      g.connect(musicBus);
      o.start(when); o.stop(when + dur + .05);
    }
  }

  function bell(when, vol) {
    koto(84, when, .9, vol);
    koto(88, when + .04, .7, vol * .5);
  }

  function animeMusicTick() {
    if (!musicOn) return;
    if (!musicAudioReady()) { animeNextNote = 0; activeMusicTheme = ''; return; }
    const scene = musicScene();
    const now = audio.currentTime;
    const variation = typeof musicVariation === 'function' ? musicVariation() || 0 : 0;
    const shift = [0, 2, 3, 5, 7, -2, 1, 4, 6][variation % 9];
    const step = scene === 'battle' ? .145 : scene === 'intro' ? .46 : .30;
    const volume = modalOpen && scene !== 'intro' ? .10 : scene === 'battle' ? .18 : .16;
    musicBus.gain.setTargetAtTime(scene === 'silent' ? 0 : volume, now, .5);
    if (scene === 'silent') { animeNextNote = 0; return; }
    const key = scene + ':' + shift;
    if (key !== animeSceneKey) { animeSceneKey = key; animeStep = 0; animeNextNote = now + .05; activeMusicTheme = 'anime:' + key; }
    if (!animeNextNote || animeNextNote < now - .6) animeNextNote = now + .05;
    while (animeNextNote < now + .2) {
      const t = animeNextNote;
      const bar = Math.floor(animeStep / 8) % 4;
      const chord = CHORDS[bar].map(n => n + shift);
      if (scene === 'intro') {
        if (animeStep % 8 === 0) { bell(t, .05); pad(chord, t, step * 8 * .95, .012); }
        if (animeStep % 2 === 0) flute(MELODY[(animeStep / 2) % MELODY.length] + 7 + shift, t, step * 1.8, .055);
      } else if (scene === 'battle') {
        taiko(t, animeStep % 4 === 0 ? .10 : .05, animeStep % 2 === 1);
        koto(chord[animeStep % 4] + 12, t, .13, .045);
        if (animeStep % 8 === 0) pad(chord, t, step * 7, .02);
        if (animeStep % 16 === 8) flute(chord[3] + 12, t, step * 3, .04);
      } else {
        koto(chord[(animeStep + bar) % 4] + 12, t, .42, .05);
        if (animeStep % 8 === 0) { pad(chord, t, step * 8, .015); taiko(t, .045, false); }
        if (animeStep % 16 === 4) flute(MELODY[(animeStep / 4) % MELODY.length] + shift, t, step * 2.2, .045);
        if (animeStep % 8 === 6) bell(t, .028);
      }
      animeNextNote += step;
      animeStep++;
    }
  }

  const baseUpdateMusic = updateMusic;
  updateMusic = function () {
    if (current !== 'anime') return baseUpdateMusic();
    try { animeMusicTick(); } catch (e) { baseUpdateMusic(); }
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