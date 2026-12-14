// ============================================================================
//  НАСТРОЙКИ ДЕМО-МАГАЗИНА (универсальная версия для рекламы)
//  Название, бренды и товары вымышленные и обезличенные: нет реальных
//  магазинов, торговых марок и логотипов.
//  Всё, что относится к конкретному магазину, лежит в этом файле:
//  бренд, валюта, категории, товары, цены и планировка зала.
//  Чтобы перенести реальный магазин — меняем только этот файл.
// ============================================================================

export const STORE = {
  name: 'DEMO MARKET',
  tagline: { tj: 'супермаркет', ru: 'супермаркет', uz: 'supermarket', en: 'supermarket' },
  slogan: { tj: 'Мағозаи шумо дар 3D', ru: 'Ваш магазин в 3D', uz: 'Do‘koningiz 3D formatda', en: 'Your store in 3D' },
  city: { tj: 'демо-версия', ru: 'демо-версия', uz: 'demo-versiya', en: 'demo version' },
  brandColor: '#1f6feb',     // нейтральный синий (не фирменный цвет какого-либо магазина)
  brandDark: '#1349a8',      // тёмный синий для текста и панелей
  brandColor2: '#ffffff',
  accent: '#ffb020',         // оранжевый цвет акций
  currency: { tj: 'с', ru: 'с', uz: 's', en: 'TJS' },
  defaultLang: 'ru',
  langs: ['tj', 'ru', 'uz', 'en'],
  // размеры торгового зала в метрах (x — ширина, z — глубина)
  size: { w: 36, d: 28, h: 4 },
  // где появляется покупатель
  spawn: { x: 13, z: 12, yaw: 0 },
  payMethods: [
    { id: 'card', n: { tj: 'Корти бонкӣ', ru: 'Банковская карта', uz: 'Bank kartasi', en: 'Bank card' } },
    { id: 'qr', n: { tj: 'Пардохт бо QR', ru: 'Оплата по QR', uz: 'QR orqali to‘lov', en: 'QR payment' } },
    { id: 'cash', n: { tj: 'Пули нақд', ru: 'Наличные', uz: 'Naqd pul', en: 'Cash' } },
  ],
};

export const CATEGORIES = {
  grocery:   { tj: 'Хӯрокворӣ', ru: 'Бакалея', uz: 'Oziq-ovqat', en: 'Grocery' },
  sweets:    { tj: 'Ширинӣ', ru: 'Сладости', uz: 'Shirinliklar', en: 'Sweets' },
  drinks:    { tj: 'Нӯшокиҳо', ru: 'Напитки', uz: 'Ichimliklar', en: 'Drinks' },
  dairy:     { tj: 'Маҳсулоти ширӣ', ru: 'Молочные продукты', uz: 'Sut mahsulotlari', en: 'Dairy' },
  frozen:    { tj: 'Яхкардашуда', ru: 'Заморозка', uz: 'Muzlatilgan', en: 'Frozen' },
  household: { tj: 'Маводи хоҷагӣ', ru: 'Бытовая химия', uz: 'Maishiy kimyo', en: 'Household' },
  bakery:    { tj: 'Нон', ru: 'Хлеб и выпечка', uz: 'Non mahsulotlari', en: 'Bakery' },
  produce:   { tj: 'Мева ва сабзавот', ru: 'Фрукты и овощи', uz: 'Meva va sabzavot', en: 'Fruit & veg' },
};

// shape: box [w,h,d] | bottle [r,h] | can [r,h] | jar [r,h] | tub [r,h] | fruit [r]
// price — цена в валюте магазина; old — старая цена (если акция); unit — 'kg' для весового товара
// Все товары обезличенные: вместо марок на упаковке — общее название товара. Цены условные.
const P = (id, cat, ru, tj, uz, en, brand, shape, size, color, price, extra = {}) =>
  ({ id, cat, n: { ru, tj, uz, en }, brand, shape, size, color, price, ...extra });

export const PRODUCTS = [
  // Бакалея
  P('rice', 'grocery', 'Рис девзира 1 кг', 'Биринҷи девзира 1 кг', 'Devzira guruch 1 kg', 'Devzira rice 1 kg', 'RICE', 'box', [.14, .22, .07], '#e9dcc0', 14.0),
  P('flour', 'grocery', 'Мука высший сорт 2 кг', 'Орди олӣ 2 кг', 'Oliy nav un 2 kg', 'Premium flour 2 kg', 'FLOUR', 'box', [.2, .3, .1], '#f4f1ea', 12.5),
  P('pasta', 'grocery', 'Макароны 400 г', 'Макарон 400 г', 'Makaron 400 g', 'Pasta 400 g', 'PASTA', 'box', [.12, .22, .05], '#f2b705', 8.9),
  P('sugar', 'grocery', 'Сахар 1 кг', 'Шакар 1 кг', 'Shakar 1 kg', 'Sugar 1 kg', 'SUGAR', 'box', [.12, .18, .07], '#2b6cb0', 11.0),
  P('tea', 'grocery', 'Чай зелёный 100 г', 'Чойи кабуд 100 г', 'Ko‘k choy 100 g', 'Green tea 100 g', 'GREEN TEA', 'box', [.16, .11, .07], '#2f855a', 18.0),
  P('oil', 'grocery', 'Масло подсолнечное 1 л', 'Равғани офтобпараст 1 л', 'Kungaboqar yog‘i 1 l', 'Sunflower oil 1 l', 'OIL', 'bottle', [.045, .29], '#f6c445', 22.0),
  P('peas', 'grocery', 'Горошек зелёный', 'Нахӯди сабз', 'Yashil no‘xat', 'Green peas', 'PEAS', 'can', [.04, .11], '#38a169', 9.5),
  P('paste', 'grocery', 'Томатная паста', 'Хамираи помидор', 'Tomat pastasi', 'Tomato paste', 'TOMATO', 'jar', [.045, .1], '#c53030', 12.0),
  P('buckwheat', 'grocery', 'Гречка 900 г', 'Гречка 900 г', 'Grechka 900 g', 'Buckwheat 900 g', 'GRECHKA', 'box', [.14, .22, .06], '#8b5a2b', 16.0),
  P('salt', 'grocery', 'Соль йодированная', 'Намаки йоддор', 'Yodlangan tuz', 'Iodized salt', 'SALT', 'box', [.09, .15, .05], '#4299e1', 3.0),
  // Сладости
  P('bar', 'sweets', 'Батончик с арахисом 50 г', 'Батончаи бодомзаминӣ 50 г', 'Yeryong‘oqli batoncha 50 g', 'Peanut bar 50 g', 'NUT BAR', 'box', [.14, .035, .03], '#5b3418', 6.0, { old: 7.0 }),
  P('dragee', 'sweets', 'Шоколадное драже 45 г', 'Драже шоколадӣ 45 г', 'Shokoladli draje 45 g', 'Chocolate dragee 45 g', 'DRAGEE', 'box', [.1, .14, .025], '#6b3a1e', 6.5, { old: 9.0 }),
  P('milkchoc', 'sweets', 'Шоколад молочный 80 г', 'Шоколади ширӣ 80 г', 'Sutli shokolad 80 g', 'Milk chocolate 80 g', 'CHOCOLATE', 'box', [.09, .19, .015], '#4b2a7b', 9.5, { old: 10.5 }),
  P('darkchoc', 'sweets', 'Шоколад тёмный 75 г', 'Шоколади талх 75 г', 'Qora shokolad 75 g', 'Dark chocolate 75 g', 'DARK 70%', 'box', [.09, .18, .015], '#b3171c', 10.5, { old: 11.5 }),
  P('cookies', 'sweets', 'Печенье овсяное', 'Печеньеи ҷуворимакка', 'Suli pechenyesi', 'Oat cookies', 'COOKIES', 'box', [.18, .1, .06], '#d69e2e', 12.0),
  P('candy', 'sweets', 'Конфеты ассорти', 'Конфети гуногун', 'Assorti konfetlar', 'Assorted candy', 'CANDY', 'box', [.25, .18, .04], '#9b2c2c', 45.0),
  P('halva', 'sweets', 'Халва кунжутная', 'Ҳалвои кунҷидӣ', 'Kunjutli holva', 'Sesame halva', 'HALVA', 'jar', [.05, .1], '#b7791f', 25.0),
  P('honey', 'sweets', 'Мёд горный', 'Асали кӯҳӣ', 'Tog‘ asali', 'Mountain honey', 'HONEY', 'jar', [.05, .13], '#ecc94b', 60.0),
  // Напитки
  P('water', 'drinks', 'Вода питьевая 1,5 л', 'Оби ошомиданӣ 1,5 л', 'Ichimlik suvi 1,5 l', 'Drinking water 1.5 l', 'WATER', 'bottle', [.045, .32], '#63b3ed', 4.5),
  P('cola', 'drinks', 'Кола 1 л', 'Кола 1 л', 'Kola 1 l', 'Cola 1 l', 'COLA', 'bottle', [.042, .3], '#7b241c', 9.0),
  P('lemonade', 'drinks', 'Лимонад 0,33 л', 'Лимонад 0,33 л', 'Limonad 0,33 l', 'Lemonade 0.33 l', 'LEMONADE', 'can', [.033, .12], '#9ae6b4', 6.0),
  P('juice', 'drinks', 'Сок яблочный 1 л', 'Шарбати себ 1 л', 'Olma sharbati 1 l', 'Apple juice 1 l', 'JUICE', 'box', [.1, .22, .06], '#e53e3e', 14.0),
  P('icetea', 'drinks', 'Холодный чай 0,5 л', 'Чойи сард 0,5 л', 'Muzli choy 0,5 l', 'Iced tea 0.5 l', 'ICE TEA', 'bottle', [.035, .23], '#dd6b20', 8.5),
  // Молочные
  P('milk', 'dairy', 'Молоко 3,2% 1 л', 'Шир 3,2% 1 л', 'Sut 3,2% 1 l', 'Milk 3.2% 1 l', 'MILK', 'box', [.075, .2, .075], '#ffffff', 9.0),
  P('kefir', 'dairy', 'Кефир 1 л', 'Кефир 1 л', 'Kefir 1 l', 'Kefir 1 l', 'KEFIR', 'bottle', [.04, .22], '#e2e8f0', 8.0),
  P('churgot', 'dairy', 'Чургот 3,2% 400 мл', 'Ҷурғот 3,2% 400 мл', 'Qatiq 3,2% 400 ml', 'Yogurt drink 3.2% 400 ml', 'CHURGOT', 'tub', [.04, .11], '#ffffff', 6.5, { old: 7.5 }),
  P('tvorog', 'dairy', 'Творог 5% 250 г', 'Творог 5% 250 г', 'Tvorog 5% 250 g', 'Cottage cheese 5% 250 g', 'TVOROG', 'box', [.11, .14, .05], '#1f5aa6', 10.5, { old: 12.0 }),
  P('yogurt', 'dairy', 'Йогурт клубничный', 'Йогурти тутизаминӣ', 'Qulupnayli yogurt', 'Strawberry yogurt', 'YOGURT', 'tub', [.045, .07], '#fbb6ce', 6.0),
  P('smetana', 'dairy', 'Сметана 20%', 'Қаймоқ 20%', 'Smetana 20%', 'Sour cream 20%', 'SMETANA', 'tub', [.05, .08], '#fefcbf', 11.0),
  P('cheese', 'dairy', 'Сыр твёрдый', 'Панири сахт', 'Qattiq pishloq', 'Hard cheese', 'CHEESE', 'box', [.12, .05, .08], '#f6e05e', 38.0),
  P('butter', 'dairy', 'Масло сливочное', 'Равғани маска', 'Sariyog‘', 'Butter', 'BUTTER', 'box', [.1, .045, .06], '#faf089', 24.0),
  // Заморозка
  P('icecream', 'frozen', 'Мороженое пломбир', 'Яхмоси пломбир', 'Plombir muzqaymoq', 'Vanilla ice cream', 'ICE CREAM', 'box', [.16, .08, .1], '#90cdf4', 12.0),
  P('pelmeni', 'frozen', 'Пельмени 800 г', 'Чучвара 800 г', 'Chuchvara 800 g', 'Dumplings 800 g', 'PELMENI', 'box', [.2, .27, .05], '#2c5282', 35.0),
  P('frozenveg', 'frozen', 'Овощная смесь', 'Омехтаи сабзавот', 'Sabzavot aralashmasi', 'Vegetable mix', 'VEG MIX', 'box', [.18, .25, .05], '#48bb78', 22.0),
  // Бытовая химия
  P('detergent', 'household', 'Стиральный порошок 3 кг', 'Хокаи ҷомашӯӣ 3 кг', 'Kir yuvish kukuni 3 kg', 'Washing powder 3 kg', 'POWDER', 'box', [.2, .3, .09], '#3182ce', 48.0),
  P('dishsoap', 'household', 'Средство для посуды', 'Воситаи зарфшӯӣ', 'Idish yuvish vositasi', 'Dish soap', 'DISH', 'bottle', [.035, .22], '#68d391', 15.0),
  P('soap', 'household', 'Мыло туалетное', 'Собуни хушбӯй', 'Atir sovun', 'Hand soap', 'SOAP', 'box', [.09, .06, .035], '#f687b3', 5.0),
  P('towels', 'household', 'Бумажные полотенца', 'Сачоқи коғазӣ', 'Qog‘oz sochiq', 'Paper towels', 'TOWELS', 'can', [.06, .23], '#f7fafc', 14.0),
  P('shampoo', 'household', 'Шампунь 600 мл', 'Шампун 600 мл', 'Shampun 600 ml', 'Shampoo 600 ml', 'SHAMPOO', 'bottle', [.045, .27], '#7b5cc4', 50.0, { old: 63.0 }),
  P('toothpaste', 'household', 'Зубная паста', 'Хамираи дандон', 'Tish pastasi', 'Toothpaste', 'PASTE', 'box', [.18, .045, .045], '#00b5d8', 16.0),
  // Хлеб
  P('non', 'bakery', 'Лепёшка', 'Нон', 'Non', 'Flatbread', 'NON', 'tub', [.12, .045], '#c98b45', 3.0),
  P('loaf', 'bakery', 'Хлеб формовой', 'Нони хиштӣ', 'G‘isht non', 'Bread loaf', 'BREAD', 'box', [.24, .11, .12], '#b7791f', 5.0),
  P('baton', 'bakery', 'Батон нарезной', 'Батон', 'Baton', 'Sliced baton', 'BATON', 'box', [.33, .07, .09], '#d69e2e', 4.5),
  P('cake', 'bakery', 'Торт медовый', 'Торти асалӣ', 'Asalli tort', 'Honey cake', 'CAKE', 'box', [.22, .1, .22], '#fff5f7', 70.0),
  // Фрукты и овощи (весовые)
  P('apple', 'produce', 'Яблоки', 'Себ', 'Olma', 'Apples', '', 'fruit', [.04], '#c53030', 12.0, { unit: 'kg' }),
  P('orange', 'produce', 'Апельсины', 'Афлесун', 'Apelsin', 'Oranges', '', 'fruit', [.045], '#ed8936', 18.0, { unit: 'kg' }),
  P('lemon', 'produce', 'Лимоны', 'Лимӯ', 'Limon', 'Lemons', '', 'fruit', [.035], '#ecc94b', 20.0, { unit: 'kg' }),
  P('tomato', 'produce', 'Помидоры', 'Помидор', 'Pomidor', 'Tomatoes', '', 'fruit', [.04], '#e53e3e', 10.0, { unit: 'kg' }),
  P('potato', 'produce', 'Картофель', 'Картошка', 'Kartoshka', 'Potatoes', '', 'fruit', [.037], '#a47148', 5.0, { unit: 'kg' }),
  P('onion', 'produce', 'Лук репчатый', 'Пиёз', 'Piyoz', 'Onions', '', 'fruit', [.04], '#d69e2e', 4.0, { unit: 'kg' }),
  P('pomegranate', 'produce', 'Гранаты', 'Анор', 'Anor', 'Pomegranates', '', 'fruit', [.05], '#9b2c2c', 22.0, { unit: 'kg' }),
];

// ---------------------------------------------------------------------------
//  ПЛАНИРОВКА. Координаты в метрах: центр зала (0,0), вход у стены z = +14.
//  type: gondola — двусторонний стеллаж вдоль оси z (sides: [запад, восток])
//        wall    — пристенный стеллаж; facing: '+x' | '-x' | '+z' | '-z'
//        cooler  — открытый холодильник (горка) у стены
//        freezer — морозильный ларь (остров) вдоль оси z
//        produce — стол с ящиками для фруктов/овощей вдоль оси z
//        checkout— касса; open: работает ли (есть кассир)
//        trolleys— тележки у входа
// ---------------------------------------------------------------------------
export const LAYOUT = [
  { type: 'gondola', x: -12, z0: -9, z1: 3, sides: ['household', 'grocery'] },
  { type: 'gondola', x: -8, z0: -9, z1: 3, sides: ['grocery', 'grocery'] },
  { type: 'gondola', x: -4, z0: -9, z1: 3, sides: ['sweets', 'sweets'] },
  { type: 'gondola', x: 0, z0: -9, z1: 3, sides: ['drinks', 'drinks'] },
  { type: 'gondola', x: 4, z0: -9, z1: 3, sides: ['grocery', 'sweets'] },
  { type: 'wall', facing: '+x', x: -17.6, z0: -12, z1: 5, cat: 'household' },
  { type: 'wall', facing: '-x', x: 17.6, z0: -12, z1: 6, cat: 'bakery' },
  { type: 'cooler', facing: '+z', z: -13.4, x0: -16, x1: -5, cat: 'dairy' },
  { type: 'cooler', facing: '+z', z: -13.4, x0: -5, x1: 7, cat: 'drinks' },
  { type: 'freezer', x: 14, z0: -9, z1: -1, cat: 'frozen' },
  { type: 'freezer', x: 14, z0: 0.5, z1: 4.5, cat: 'frozen' },
  { type: 'produce', x: 9.6, z0: -10, z1: -1, cat: 'produce' },
  { type: 'checkout', x: -12, z: 9, num: 1, open: true },
  { type: 'checkout', x: -8, z: 9, num: 2, open: false },
  { type: 'checkout', x: -4, z: 9, num: 3, open: true },
  { type: 'checkout', x: 0, z: 9, num: 4, open: false },
  { type: 'trolleys', x: 16.6, z: 9.5 },
];
