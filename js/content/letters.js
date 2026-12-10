// Every phonics sound in the course, in teaching order.
// sound: IPA; name: how the letter is called (British); guideRu: tip for the
// parent recording the pure sound; exampleWord: used by the TTS fallback.
// mnemonic: story picture + line (only for letters that already have an episode).
// later: true = taught after the first season case.

const L = (letter, sound, name, guideRu, exampleWord, mnemonic = null, later = false) =>
  ({ letter, sound, name, guideRu, exampleWord, mnemonic, later });

export const LETTERS = [
  L('s', '/s/', 'ess', 'Длинное «ссс», как шипит воздух из колеса. Без «э» в конце.', 'sun',
    { ru: 'Колесо у машины бандитов спустило: ссс!', picture: 'flatTyre' }),
  L('a', '/æ/', 'ei', 'Короткий звук между «а» и «э». Рот широко открыт, как будто удивился.', 'ant',
    { ru: 'Муравей увидел полицию и удивился: «а!»', picture: 'ant' }),
  L('t', '/t/', 'tee', 'Короткое «т», кончик языка у бугорков за зубами. Без «э» после.', 'tap',
    { ru: 'Стучим в окно машины бандитов: т-т-т!', picture: 'knock' }),
  L('p', '/p/', 'pee', 'Короткое «п», губы «лопают» воздух. Без «э» после.', 'pig',
    { ru: 'Пузырь жвачки у Таракана лопнул: п!', picture: 'bubble' }),
  L('i', '/ɪ/', 'eye', 'Короткое «и», немного похоже на «ы». Очень коротко.', 'insect',
    { ru: 'Комар пищит: и-и-и!', picture: 'mosquito' }),
  L('n', '/n/', 'en', 'Длинное «ннн», звук идёт через нос.', 'net',
    { ru: 'Мотор полицейской машины гудит: ннн!', picture: 'engine' }),
  L('c', '/k/', 'see', 'Короткое «к» (у этой буквы звук «к»). Без «э» после.', 'cat'),
  L('k', '/k/', 'kay', 'Короткое «к». Без «э» после.', 'kite'),
  L('e', '/e/', 'ee', 'Короткое «э».', 'egg'),
  L('h', '/h/', 'aitch', 'Лёгкий выдох, как будто дышишь на стекло: «хх». Почти без шума.', 'hat'),
  L('r', '/r/', 'ar', 'Мягкое «р» без дрожания: кончик языка не касается нёба.', 'red'),
  L('m', '/m/', 'em', 'Длинное «ммм», губы сомкнуты.', 'map'),
  L('d', '/d/', 'dee', 'Короткое «д», язык у бугорков за зубами. Без «э» после.', 'dog'),
  L('g', '/g/', 'jee', 'Короткое «г». Без «э» после.', 'gum'),
  L('o', '/ɒ/', 'oh', 'Короткое «о», губы округлены.', 'octopus'),
  L('u', '/ʌ/', 'yoo', 'Короткое «а», как в удивлённом «а?».', 'up'),
  L('l', '/l/', 'el', 'Длинное «ллл».', 'lamp'),
  L('f', '/f/', 'ef', 'Длинное «ффф».', 'fish'),
  L('b', '/b/', 'bee', 'Короткое «б». Без «э» после.', 'bus'),
  L('j', '/dʒ/', 'jay', 'Слитное «дж».', 'jam'),
  L('z', '/z/', 'zed', 'Длинное «ззз», как жужжит муха.', 'zoo'),
  L('w', '/w/', 'double-yoo', 'Губы трубочкой, быстрое «у» переходит в гласную: «уа».', 'web'),
  L('v', '/v/', 'vee', 'Длинное «ввв».', 'van'),
  L('y', '/j/', 'wye', 'Короткое «й».', 'yes'),
  L('x', '/ks/', 'eks', 'Слитное «кс».', 'box'),
  L('q', '/kw/', 'kyoo', 'Слитное «кв» (q почти всегда с u: qu).', 'queen'),
  L('sh', '/ʃ/', 's-h', 'Мягкое «ш», губы вперёд: «шшш» (тише!).', 'ship', null, true),
  L('ch', '/tʃ/', 'c-h', 'Мягкое «ч».', 'chips', null, true),
  L('th', '/θ/', 't-h', 'Кончик языка между зубами, выдох: глухой звук.', 'think', null, true),
  L('ck', '/k/', 'c-k', 'Короткое «к».', 'duck', null, true),
  L('ng', '/ŋ/', 'n-g', '«Н» в нос, задней частью языка (как в «ring»).', 'ring', null, true),
  L('ee', '/iː/', 'double e', 'Долгое «ии».', 'bee', null, true),
  L('oo', '/uː/', 'double o', 'Долгое «уу».', 'moon', null, true),
  L('ai', '/eɪ/', 'a-i', '«эй».', 'rain', null, true),
  L('oa', '/əʊ/', 'o-a', '«оу».', 'boat', null, true),
  L('ar', '/ɑː/', 'a-r', 'Долгое глубокое «аа».', 'car', null, true),
  L('or', '/ɔː/', 'o-r', 'Долгое «оо».', 'fork', null, true),
  L('er', '/ə/', 'e-r', 'Слабый короткий звук, средний между «э» и «а».', 'sister', null, true),
];

export const letterInfo = letter => LETTERS.find(l => l.letter === letter);
