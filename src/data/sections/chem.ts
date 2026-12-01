import type { Entry, L, SectionData } from '../types';

const l = (ru: string, kk: string, en: string): L => ({ ru, kk, en });

type T = [string, string, string];

const e = (
  id: string,
  title: T,
  body: T,
  extra: Partial<Entry> = {},
): Entry => ({ id, title: l(...title), body: l(...body), ...extra });

export const CHEM_SECTIONS: SectionData[] = [
  {
    slug: 'organic',
    title: l('Органикалық химия', 'Органическая химия', 'Organic chemistry'),
    tagline: l('Көміртектің шексіз архитектурасы', 'Бесконечная архитектура углерода', 'The endless architecture of carbon'),
    intro: l(
      'Көміртек төрт байланыс түзіп, тізбектер, сақиналар және кеңістіктік құрылымдар жасайды. Осы қасиет миллиондаған органикалық қосылыстардың негізі.',
      'Углерод образует четыре связи и создаёт цепи, кольца и пространственные структуры. Это свойство лежит в основе миллионов органических соединений.',
      'Carbon forms four bonds, creating chains, rings and three-dimensional frameworks — the basis of millions of organic compounds.',
    ),
    accent: '#6fbf9a',
    groups: [
      {
        title: l('Көмірсутектер', 'Углеводороды', 'Hydrocarbons'),
        note: l('Тек C және H атомдарынан тұрады', 'Состоят только из атомов C и H', 'Built only from C and H atoms'),
        entries: [
          e('alkanes', ['Алкандар', 'Алканы', 'Alkanes'],
            ['Қаныққан көмірсутектер, CₙH₂ₙ₊₂. Байланыстар — σ, реакциялар радикалды орынбасу арқылы жүреді.', 'Предельные углеводороды CₙH₂ₙ₊₂. Связи только σ, реакции идут по радикальному замещению.', 'Saturated hydrocarbons CₙH₂ₙ₊₂. Only σ bonds; reactions proceed by radical substitution.'],
            { formula: 'CₙH₂ₙ₊₂', equation: 'CH₄ + Cl₂ →(hv) CH₃Cl + HCl', tags: ['sp³', 'radical'], visual: 'chain' }),
          e('alkenes', ['Алкендер', 'Алкены', 'Alkenes'],
            ['Қос байланысы бар көмірсутектер, CₙH₂ₙ. Қос байланыс электрофильді қосылуға бейім.', 'Непредельные углеводороды CₙH₂ₙ с двойной связью, склонной к электрофильному присоединению.', 'Unsaturated hydrocarbons CₙH₂ₙ whose double bond undergoes electrophilic addition.'],
            { formula: 'CₙH₂ₙ', equation: 'C₂H₄ + Br₂ → C₂H₄Br₂', tags: ['sp²', 'addition'], visual: 'molecule' }),
          e('arenes', ['Ароматты қосылыстар', 'Арены', 'Arenes'],
            ['Бензол сақинасы — 6 π-электронның делокализацияланған жүйесі; ол қосылуға емес, орынбасуға бейім.', 'Бензольное кольцо — делокализованная система из 6 π-электронов; оно склонно к замещению, а не присоединению.', 'The benzene ring is a delocalised six-π-electron system that prefers substitution over addition.'],
            { formula: 'C₆H₆', equation: 'C₆H₆ + Br₂ →(FeBr₃) C₆H₅Br + HBr', tags: ['aromatic', 'π-system'], visual: 'molecule' }),
        ],
      },
      {
        title: l('Оттекті қосылыстар', 'Кислородсодержащие соединения', 'Oxygen-containing compounds'),
        entries: [
          e('alcohols', ['Спирттер', 'Спирты', 'Alcohols'],
            ['–OH тобы бар қосылыстар. Төменгі спирттер сумен кез келген қатынаста араласады, сутектік байланыс түзеді.', 'Соединения с группой –OH. Низшие спирты смешиваются с водой в любых соотношениях благодаря водородным связям.', 'Compounds with an –OH group; lower alcohols mix with water in all proportions through hydrogen bonding.'],
            { formula: 'CₙH₂ₙ₊₁OH', equation: 'C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O', tags: ['hydrogen bond'], visual: 'molecule' }),
          e('acids', ['Карбон қышқылдары', 'Карбоновые кислоты', 'Carboxylic acids'],
            ['–COOH тобы бар қосылыстар; суда диссоциацияланып, әлсіз қышқыл қасиет көрсетеді.', 'Соединения с группой –COOH; в воде диссоциируют и проявляют свойства слабых кислот.', 'Compounds containing –COOH that dissociate in water as weak acids.'],
            { formula: 'R–COOH', equation: 'CH₃COOH + NaOH → CH₃COONa + H₂O', tags: ['weak acid'], visual: 'molecule' }),
          e('esters', ['Күрделі эфирлер', 'Сложные эфиры', 'Esters'],
            ['Спирт пен қышқылдың этерификация реакциясының өнімі; көпшілігі хош иісті ұшпа сұйықтықтар.', 'Продукт этерификации спирта и кислоты; многие — летучие вещества с приятным запахом.', 'Products of esterification between an alcohol and an acid, often volatile and fragrant.'],
            { formula: 'R–COO–R′', equation: 'CH₃COOH + C₂H₅OH ⇄ CH₃COOC₂H₅ + H₂O', tags: ['esterification', 'equilibrium'] }),
        ],
      },
    ],
    notes: [
      l('Органикалық қосылыстардың номенклатурасы IUPAC ережелеріне негізделеді.', 'Номенклатура органических соединений строится по правилам IUPAC.', 'Organic nomenclature follows IUPAC rules.'),
    ],
  },
  {
    slug: 'inorganic',
    title: l('Бейорганикалық химия', 'Неорганическая химия', 'Inorganic chemistry'),
    tagline: l('Заттар кластарының жүйесі', 'Система классов веществ', 'The system of substance classes'),
    intro: l(
      'Оксидтер, қышқылдар, негіздер және тұздар — бейорганикалық химияның төрт тірегі. Олардың өзара ауысулары генетикалық байланыс тізбегін құрайды.',
      'Оксиды, кислоты, основания и соли — четыре опоры неорганической химии. Их взаимные превращения образуют генетические ряды.',
      'Oxides, acids, bases and salts are the four pillars of inorganic chemistry; their interconversions form genetic series.',
    ),
    accent: '#8fa7d8',
    groups: [
      {
        title: l('Негізгі кластар', 'Основные классы', 'Core classes'),
        entries: [
          e('oxides', ['Оксидтер', 'Оксиды', 'Oxides'],
            ['Екі элементтің қосылысы, оның біреуі оттек. Негіздік, қышқылдық және амфотерлі оксидтер болады.', 'Соединения двух элементов, один из которых кислород. Бывают основными, кислотными и амфотерными.', 'Binary compounds with oxygen; classified as basic, acidic or amphoteric.'],
            { formula: 'ЭₓOᵧ', equation: 'CaO + H₂O → Ca(OH)₂', tags: ['binary'], visual: 'crystal' }),
          e('acids-bases', ['Қышқылдар мен негіздер', 'Кислоты и основания', 'Acids and bases'],
            ['Брёнстед бойынша қышқыл — протон доноры, негіз — протон акцепторы. Күшті қышқыл суда толық диссоциацияланады.', 'По Брёнстеду кислота — донор протона, основание — акцептор. Сильная кислота диссоциирует в воде полностью.', 'In Brønsted terms an acid donates a proton and a base accepts one; strong acids dissociate completely.'],
            { equation: 'HCl + NaOH → NaCl + H₂O', tags: ['Brønsted', 'neutralisation'] }),
          e('salts', ['Тұздар', 'Соли', 'Salts'],
            ['Қышқыл қалдығы мен металл катионынан тұрады. Алмасу реакциялары тұнба, газ немесе әлсіз электролит түзілгенде жүреді.', 'Состоят из катиона металла и кислотного остатка. Обмен идёт при образовании осадка, газа или слабого электролита.', 'Composed of a metal cation and an acid anion; exchange proceeds when a precipitate, gas or weak electrolyte forms.'],
            { equation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃', tags: ['precipitation'], visual: 'crystal' }),
        ],
      },
      {
        title: l('Күрделі қосылыстар', 'Комплексные соединения', 'Coordination compounds'),
        entries: [
          e('complexes', ['Кешенді қосылыстар', 'Комплексные соединения', 'Complexes'],
            ['Орталық ион лигандтармен координациялық байланыс түзеді. Түсі d-орбитальдардың ажырауымен түсіндіріледі.', 'Центральный ион связывается с лигандами координационно; окраска объясняется расщеплением d-орбиталей.', 'A central ion binds ligands coordinatively; colour arises from d-orbital splitting.'],
            { formula: '[Cu(NH₃)₄]²⁺', tags: ['ligand', 'd-d transition'], visual: 'crystal' }),
          e('amphoteric', ['Амфотерлі заттар', 'Амфотерные вещества', 'Amphoteric substances'],
            ['Қышқылмен де, сілтімен де әрекеттеседі: Al(OH)₃, ZnO, BeO сияқты қосылыстар.', 'Реагируют и с кислотами, и со щелочами: Al(OH)₃, ZnO, BeO.', 'React with both acids and alkalis, e.g. Al(OH)₃, ZnO and BeO.'],
            { equation: 'Al(OH)₃ + NaOH → Na[Al(OH)₄]', tags: ['amphoteric'] }),
        ],
      },
    ],
  },
  {
    slug: 'biochemistry',
    title: l('Биохимия', 'Биохимия', 'Biochemistry'),
    tagline: l('Тірі жүйелердің химиясы', 'Химия живых систем', 'The chemistry of living systems'),
    intro: l(
      'Тірі организм — реттелген химиялық реактор. ДНҚ ақпарат сақтайды, ақуыздар реакцияларды катализдейді, АТФ энергия тасымалдайды.',
      'Живой организм — упорядоченный химический реактор. ДНҚ хранит информацию, белки катализируют реакции, АТФ переносит энергию.',
      'A living organism is an ordered chemical reactor: DNA stores information, proteins catalyse reactions and ATP carries energy.',
    ),
    accent: '#c98fb8',
    groups: [
      {
        title: l('Ақпарат молекулалары', 'Молекулы информации', 'Information molecules'),
        entries: [
          e('dna', ['ДНҚ', 'ДНҚ', 'DNA'],
            ['Қос спираль; негіздер A–T және G–C сутектік байланыспен жұптасады. Фосфодиэфирлік қаңқа теріс зарядты.', 'Двойная спираль; основания A–T и G–C спариваются водородными связями. Фосфодиэфирный остов заряжен отрицательно.', 'A double helix where A–T and G–C pair by hydrogen bonds; the phosphodiester backbone is negatively charged.'],
            { formula: 'полинуклеотид', tags: ['helix', 'H-bonds'], visual: 'chain' }),
          e('proteins', ['Ақуыздар', 'Белки', 'Proteins'],
            ['Аминқышқылдарынан түзілген полимерлер. Пептидтік байланыс құрылымды анықтайды, ал пішін — қызметті.', 'Полимеры аминокислот. Пептидная связь задаёт структуру, а структура определяет функцию.', 'Polymers of amino acids: peptide bonds define structure, and structure defines function.'],
            { formula: '–[NH–CHR–CO]ₙ–', tags: ['peptide bond'], visual: 'chain' }),
          e('enzymes', ['Ферменттер', 'Ферменты', 'Enzymes'],
            ['Биологиялық катализаторлар; активті орталықта реакцияның активтену энергиясы төмендейді.', 'Биологические катализаторы; в активном центре снижается энергия активации.', 'Biological catalysts whose active site lowers the activation energy.'],
            { tags: ['catalysis', 'specificity'] }),
        ],
      },
      {
        title: l('Энергия және зат алмасу', 'Энергия и обмен веществ', 'Energy and metabolism'),
        entries: [
          e('atp', ['АТФ', 'АТФ', 'ATP'],
            ['Әмбебап энергия тасымалдаушы. Фосфаттық топтың гидролизі ≈30,5 кДж/моль босатады.', 'Универсальный переносчик энергии: гидролиз фосфатной группы даёт ≈30,5 кДж/моль.', 'The universal energy carrier; phosphate hydrolysis releases about 30.5 kJ/mol.'],
            { formula: 'C₁₀H₁₆N₅O₁₃P₃', equation: 'ATP + H₂O → ADP + H₃PO₄', tags: ['energy'], visual: 'molecule' }),
          e('exchange', ['Зат алмасу', 'Обмен веществ', 'Metabolism'],
            ['Катаболизм молекулаларды ыдыратып энергия береді, анаболизм күрделі молекулаларды синтездейді.', 'Катаболизм расщепляет молекулы и даёт энергию, анаболизм синтезирует сложные молекулы.', 'Catabolism breaks molecules down for energy, while anabolism builds complex molecules.'],
            { tags: ['catabolism', 'anabolism'] }),
        ],
      },
    ],
    notes: [
      l('Биохимиялық модельдер оқу мақсатында жеңілдетілген.', 'Биохимические модели упрощены для обучения.', 'Biochemical models are simplified for teaching.'),
    ],
  },
  {
    slug: 'analytical',
    title: l('Аналитикалық химия', 'Аналитическая химия', 'Analytical chemistry'),
    tagline: l('Затты дәлелдеу өнері', 'Искусство доказать вещество', 'The art of proving what a substance is'),
    intro: l(
      'Сапалық талдау заттың құрамын анықтайды, сандық талдау — мөлшерін. Заманауи әдістер концентрацияны ppm және одан төмен деңгейге дейін өлшейді.',
      'Качественный анализ устанавливает состав, количественный — количество. Современные методы измеряют концентрации до ppm и ниже.',
      'Qualitative analysis identifies composition; quantitative analysis measures amount. Modern methods reach ppm and below.',
    ),
    accent: '#7fb3c8',
    groups: [
      {
        title: l('Сапалық реакциялар', 'Качественные реакции', 'Qualitative tests'),
        entries: [
          e('cations', ['Катиондарды анықтау', 'Определение катионов', 'Cation tests'],
            ['Fe³⁺ — қан қызыл түс KSCN-мен, Cu²⁺ — көк тұнба NaOH-пен, Ca²⁺ — ақ тұнба карбонатпен.', 'Fe³⁺ даёт кроваво-красный цвет с KSCN, Cu²⁺ — синий осадок с NaOH, Ca²⁺ — белый осадок с карбонатом.', 'Fe³⁺ gives blood-red colour with KSCN, Cu²⁺ a blue precipitate with NaOH, Ca²⁺ a white carbonate precipitate.'],
            { equation: 'Fe³⁺ + 3SCN⁻ → Fe(SCN)₃', tags: ['qualitative'], visual: 'spectrum' }),
          e('anions', ['Аниондарды анықтау', 'Определение анионов', 'Anion tests'],
            ['Cl⁻ — ақ тұнба AgNO₃-пен, SO₄²⁻ — ақ тұнба BaCl₂-мен, CO₃²⁻ — газ көпіршігі қышқылмен.', 'Cl⁻ даёт белый осадок с AgNO₃, SO₄²⁻ — с BaCl₂, CO₃²⁻ выделяет газ с кислотой.', 'Cl⁻ precipitates white with AgNO₃, SO₄²⁻ with BaCl₂, and CO₃²⁻ releases gas with acid.'],
            { equation: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓', tags: ['qualitative'] }),
        ],
      },
      {
        title: l('Аспаптық әдістер', 'Инструментальные методы', 'Instrumental methods'),
        entries: [
          e('spectroscopy', ['Спектроскопия', 'Спектроскопия', 'Spectroscopy'],
            ['Заттың жарықты жұтуы мен шығаруы бойынша құрылымды анықтайды; ИҚ спектрі функционалдық топтарды көрсетеді.', 'Определяет строение по поглощению и испусканию света; ИК-спектр показывает функциональные группы.', 'Identifies structure from light absorption and emission; IR spectra reveal functional groups.'],
            { tags: ['IR', 'UV-Vis'], visual: 'spectrum' }),
          e('chromatography', ['Хроматография', 'Хроматография', 'Chromatography'],
            ['Қоспаны қозғалмалы және қозғалмайтын фазалар арасындағы таралу айырмашылығы бойынша бөледі.', 'Разделяет смеси по различию распределения между подвижной и неподвижной фазами.', 'Separates mixtures by differing distribution between mobile and stationary phases.'],
            { tags: ['separation'], visual: 'spectrum' }),
        ],
      },
    ],
  },
  {
    slug: 'polymers',
    title: l('Полимерлер және материалдар', 'Полимеры и материалы', 'Polymers and materials'),
    tagline: l('Мономерден материалға', 'От мономера к материалу', 'From monomer to material'),
    intro: l(
      'Полимер — қайталанатын буындардан тұратын макромолекула. Полимерлену немесе поликонденсация арқылы алынады.',
      'Полимер — макромолекула из повторяющихся звеньев, получаемая полимеризацией или поликонденсацией.',
      'A polymer is a macromolecule of repeating units, made by addition or condensation polymerisation.',
    ),
    accent: '#b7a6e0',
    groups: [
      {
        title: l('Синтетикалық полимерлер', 'Синтетические полимеры', 'Synthetic polymers'),
        entries: [
          e('pe', ['Полиэтилен', 'Полиэтилен', 'Polyethylene'],
            ['Этиленнің қосылу полимерленуінің өнімі; қаптама, құбыр, контейнерлер.', 'Продукт присоединительной полимеризации этилена; упаковка, трубы, контейнеры.', 'Addition polymer of ethylene used in packaging, pipes and containers.'],
            { formula: '–[CH₂–CH₂]ₙ–', tags: ['thermoplastic'], visual: 'chain' }),
          e('pet', ['ПЭТ', 'ПЭТ', 'PET'],
            ['Поликонденсация өнімі; жеңіл, берік, қайта өңделеді — бөтелкелер мен талшықтар.', 'Продукт поликонденсации; лёгкий, прочный, перерабатываемый — бутылки и волокна.', 'A condensation polymer: light, strong and recyclable for bottles and fibres.'],
            { formula: '–[OC–C₆H₄–COO–CH₂CH₂O]ₙ–', tags: ['recyclable'], visual: 'chain' }),
          e('rubber', ['Эластомерлер', 'Эластомеры', 'Elastomers'],
            ['Күкіртпен вулканизацияланған каучук серпімділік береді; шиналар мен тығыздағыштар.', 'Вулканизация серой придаёт каучуку эластичность; шины и уплотнители.', 'Vulcanisation with sulfur gives rubber elasticity for tyres and seals.'],
            { tags: ['vulcanisation', 'cross-links'], visual: 'chain' }),
        ],
      },
      {
        title: l('Экология және қайта өңдеу', 'Экология и переработка', 'Ecology and recycling'),
        entries: [
          e('recycle', ['Қайта өңдеу кодтары', 'Коды переработки', 'Recycling codes'],
            ['PET (1), HDPE (2), PVC (3), LDPE (4), PP (5), PS (6) — бөлек жинау үшін белгіленеді.', 'PET (1), HDPE (2), PVC (3), LDPE (4), PP (5), PS (6) маркируются для раздельного сбора.', 'PET (1), HDPE (2), PVC (3), LDPE (4), PP (5) and PS (6) are marked for separate collection.'],
            { tags: ['recycling'] }),
          e('biopolymers', ['Биополимерлер', 'Биополимеры', 'Biopolymers'],
            ['Крахмал, целлюлоза, полилактид — биологиялық ыдырайтын материалдар.', 'Крахмал, целлюлоза, полилактид — биоразлагаемые материалы.', 'Starch, cellulose and polylactide are biodegradable materials.'],
            { tags: ['biodegradable'], visual: 'chain' }),
        ],
      },
    ],
  },
  {
    slug: 'minerals',
    title: l('Минералдар және геохимия', 'Минералы и геохимия', 'Minerals and geochemistry'),
    tagline: l('Жер қыртысының кристалдық мұрағаты', 'Кристаллический архив земной коры', 'The crystalline archive of the crust'),
    intro: l(
      'Минерал — табиғи кристалдық құрылымы бар зат. Оның қасиеттері құрылым мен құрамға тәуелді: алмаз бен графит — екі түрлі тағдыр.',
      'Минерал — природное вещество с кристаллической структурой. Свойства зависят от строения: алмаз и графит — пример разной судьбы одного элемента.',
      'A mineral is a natural substance with a crystalline structure; properties follow structure, as diamond and graphite show.',
    ),
    accent: '#c9a06a',
    groups: [
      {
        title: l('Кристалдық жүйелер', 'Кристаллические системы', 'Crystal systems'),
        entries: [
          e('cubic', ['Кубтық жүйе', 'Кубическая система', 'Cubic system'],
            ['Үш ось тең және өзара перпендикуляр: галит, галенит, алмаз.', 'Три равные взаимно перпендикулярные оси: галит, галенит, алмаз.', 'Three equal mutually perpendicular axes: halite, galena, diamond.'],
            { tags: ['cubic'], visual: 'crystal' }),
          e('hexagonal', ['Гексагональды жүйе', 'Гексагональная система', 'Hexagonal system'],
            ['Апатит, берилл, графит — алтыбұрышты симметрия.', 'Апатит, берилл, графит — гексагональная симметрия.', 'Apatite, beryl and graphite show six-fold symmetry.'],
            { tags: ['hexagonal'], visual: 'crystal' }),
          e('silicate', ['Силикаттар', 'Силикаты', 'Silicates'],
            ['SiO₄ тетраэдрлерінің байланысу тәсілі қаңқалы (кварц), қабатты (слюда) немесе тізбекті құрылым береді.', 'Способ соединения тетраэдров SiO₄ даёт каркасные (кварц), слоистые (слюда) или цепочечные структуры.', 'How SiO₄ tetrahedra connect gives framework (quartz), sheet (mica) or chain structures.'],
            { formula: 'SiO₄⁴⁻', tags: ['tetrahedra'], visual: 'crystal' }),
        ],
      },
      {
        title: l('Кен орындары', 'Месторождения', 'Deposits'),
        entries: [
          e('kazakhstan', ['Қазақстан минералдары', 'Минералы Казахстана', 'Minerals of Kazakhstan'],
            ['Кемпірсай — хромит, Жезқазған — мыс, Қостанай — темір кені, Шығыс Қазақстан — полиметалдар. Деректер тек расталған кен орындары бойынша.', 'Кемпирсай — хромит, Джезказган — медь, Костанай — железные руды, Восточный Казахстан — полиметаллы. Указаны только подтверждённые месторождения.', 'Kempirsai hosts chromite, Zhezkazgan copper, Kostanay iron ore and East Kazakhstan polymetals; only confirmed deposits are listed.'],
            { tags: ['Kazakhstan'], visual: 'crystal' }),
          e('geochem', ['Геохимиялық цикл', 'Геохимический цикл', 'Geochemical cycle'],
            ['Элементтер магмалық, шөгінді және метаморфтық процестер арқылы айналады; мұхит — көптеген иондардың резервуары.', 'Элементы циркулируют через магматические, осадочные и метаморфические процессы; океан — резервуар многих ионов.', 'Elements cycle through igneous, sedimentary and metamorphic processes; the ocean is a reservoir of many ions.'],
            { tags: ['cycle'], visual: 'crystal' }),
        ],
      },
    ],
    notes: [
      l('Минералдардың нақты құрамы кен орнына қарай өзгереді.', 'Точный состав минералов зависит от месторождения.', 'Exact mineral compositions vary by deposit.'),
    ],
  },
];
