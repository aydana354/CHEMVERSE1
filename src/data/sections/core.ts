import type { Entry, L, SectionData } from '../types';

const l = (ru: string, kk: string, en: string): L => ({ ru, kk, en });
type T = [string, string, string];
const e = (id: string, title: T, body: T, extra: Partial<Entry> = {}): Entry => ({
  id,
  title: l(...title),
  body: l(...body),
  ...extra,
});

export const CORE_SECTIONS: SectionData[] = [
  {
    slug: 'redox',
    title: l('Тотығу-тотықсыздану реакциялары', 'Окислительно-восстановительные реакции', 'Redox reactions'),
    tagline: l('Электрондардың орын ауысуы', 'Перенос электронов', 'The transfer of electrons'),
    intro: l(
      'Тотығу — электронды жоғалту, тотықсыздану — электронды қабылдау. Электрондық баланс коэффициенттерді табуға мүмкіндік береді.',
      'Окисление — потеря электронов, восстановление — их принятие. Электронный баланс позволяет расставить коэффициенты.',
      'Oxidation is electron loss, reduction is electron gain; the electron balance fixes the coefficients.',
    ),
    accent: '#d98f8f',
    groups: [
      {
        title: l('Баланс әдісі', 'Метод баланса', 'Balancing method'),
        entries: [
          e('balance', ['Электрондық баланс', 'Электронный баланс', 'Electron balance'],
            ['Тотығу дәрежелерінің өзгерісін жазып, берілген және қабылданған электрондар санын теңестіреді.', 'Записывают изменение степеней окисления и уравнивают число отданных и принятых электронов.', 'Track oxidation-state changes and equalise the electrons lost and gained.'],
            { equation: '2Fe + 3Cl₂ → 2FeCl₃', tags: ['Fe⁰ → Fe³⁺', 'Cl⁰ → Cl⁻'], visual: 'cell' }),
          e('medium', ['Ортаның әсері', 'Влияние среды', 'Effect of medium'],
            ['Қышқыл ортада ОВР сутегі иондарымен, сілтілік ортада гидроксид-иондармен теңестіріледі.', 'В кислой среде баланс дополняют ионами H⁺, в щелочной — OH⁻.', 'In acidic media balance with H⁺, in alkaline media with OH⁻.'],
            { equation: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', tags: ['acidic'] }),
        ],
      },
      {
        title: l('Маңызды тотықтырғыштар', 'Важные окислители', 'Key oxidisers'),
        entries: [
          e('permanganate', ['Перманганат', 'Перманганат', 'Permanganate'],
            ['KMnO₄ қышқыл ортада Mn²⁺-ке дейін тотықсызданып, ерітінді түссізденеді.', 'В кислой среде KMnO₄ восстанавливается до Mn²⁺, раствор обесцвечивается.', 'In acid, KMnO₄ is reduced to Mn²⁺ and the solution decolourises.'],
            { formula: 'KMnO₄', tags: ['MnO₄⁻ + 5e⁻'], visual: 'spectrum' }),
          e('dichromate', ['Дихромат', 'Дихромат', 'Dichromate'],
            ['K₂Cr₂O₇ тотықтырғыш; Cr³⁺-ке дейін тотықсызданып, жасыл түс береді.', 'K₂Cr₂O₇ — окислитель; восстанавливается до Cr³⁺ с зелёной окраской.', 'K₂Cr₂O₇ is an oxidiser reducing to green Cr³⁺.'],
            { formula: 'K₂Cr₂O₇', tags: ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻'], visual: 'spectrum' }),
        ],
      },
    ],
  },
  {
    slug: 'electrochemistry',
    title: l('Электрохимия', 'Электрохимия', 'Electrochemistry'),
    tagline: l('Химиядан токқа, токтан химияға', 'От химии к току и обратно', 'From chemistry to current and back'),
    intro: l(
      'Гальваникалық элемент химиялық энергияны электрлік энергияға айналдырады; электролиз кері процесті жүргізеді.',
      'Гальванический элемент превращает химическую энергию в электрическую, электролиз идёт в обратном направлении.',
      'A galvanic cell converts chemical energy into electrical energy; electrolysis runs the reverse.',
    ),
    accent: '#6fb3c9',
    groups: [
      {
        title: l('Гальваникалық элемент', 'Гальванический элемент', 'Galvanic cell'),
        entries: [
          e('daniell', ['Даниэль элементі', 'Элемент Даниэля', 'Daniell cell'],
            ['Мырыш анодта тотығады, мыс катодта тотықсызданады; ЭҚК ≈ 1,10 В.', 'Цинк окисляется на аноде, медь восстанавливается на катоде; ЭДС ≈ 1,10 В.', 'Zinc oxidises at the anode and copper reduces at the cathode; EMF ≈ 1.10 V.'],
            { equation: 'Zn + Cu²⁺ → Zn²⁺ + Cu', tags: ['anode Zn', 'cathode Cu'], visual: 'cell' }),
          e('nernst', ['Нернст теңдеуі', 'Уравнение Нернста', 'Nernst equation'],
            ['Потенциал концентрацияға тәуелді: E = E° − (RT/nF)·ln Q.', 'Потенциал зависит от концентрации: E = E° − (RT/nF)·ln Q.', 'Potential depends on concentration: E = E° − (RT/nF)·ln Q.'],
            { equation: 'E = E° − 0,059/n · lg Q', tags: ['25 °C'] }),
        ],
      },
      {
        title: l('Электролиз', 'Электролиз', 'Electrolysis'),
        entries: [
          e('electrolysis', ['Балқыма мен ерітінді электролизі', 'Электролиз расплавов и растворов', 'Electrolysis of melts and solutions'],
            ['Балқымада металл катодта, анион анодта тотығады. Су ерітіндісінде сутегі мен оттек бөлінуі мүмкін.', 'В расплаве металл выделяется на катоде, анион окисляется на аноде; в водном растворе возможно выделение водорода и кислорода.', 'In a melt the metal forms at the cathode; in aqueous solution hydrogen or oxygen may evolve.'],
            { equation: '2NaCl(балқыма) → 2Na + Cl₂', tags: ['electrolysis'], visual: 'cell' }),
          e('faraday', ['Фарадей заңы', 'Закон Фарадея', 'Faraday’s law'],
            ['Бөлінген зат массасы зарядқа пропорционал: m = M·I·t/(n·F).', 'Масса выделенного вещества пропорциональна заряду: m = M·I·t/(n·F).', 'The mass deposited is proportional to charge: m = M·I·t/(n·F).'],
            { equation: 'm = (M·I·t)/(n·F)', tags: ['F = 96485 Кл/моль'] }),
        ],
      },
    ],
  },
  {
    slug: 'ecology',
    title: l('Экологиялық химия', 'Экологическая химия', 'Environmental chemistry'),
    tagline: l('Табиғаттағы заттар айналымы', 'Круговорот веществ в природе', 'Cycles of matter in nature'),
    intro: l(
      'Атмосфера, гидросфера және топырақ біртұтас жүйе. Химиялық заттардың таралуы мен ыдырауы экожүйелердің тұрақтылығын анықтайды.',
      'Атмосфера, гидросфера и почва — единая система. Распространение и разложение веществ определяют устойчивость экосистем.',
      'Atmosphere, hydrosphere and soil form one system; how substances spread and degrade determines ecosystem stability.',
    ),
    accent: '#8fc98f',
    groups: [
      {
        title: l('Атмосфера', 'Атмосфера', 'Atmosphere'),
        entries: [
          e('co2', ['Көміртек циклі', 'Углеродный цикл', 'Carbon cycle'],
            ['Фотосинтез CO₂-ны байланыстырады, тыныс алу мен жану оны қайтарады. Тепе-теңдіктің бұзылуы климатқа әсер етеді.', 'Фотосинтез связывает CO₂, дыхание и горение возвращают его. Нарушение баланса влияет на климат.', 'Photosynthesis fixes CO₂ while respiration and combustion release it; an imbalance affects climate.'],
            { equation: '6CO₂ + 6H₂O →(hv) C₆H₁₂O₆ + 6O₂', tags: ['carbon'], visual: 'spectrum' }),
          e('ozone', ['Озон қабаты', 'Озоновый слой', 'Ozone layer'],
            ['O₃ стратосферада УК сәулені ұстайды; хлорфторкөміртектер оны ыдыратады.', 'O₃ в стратосфере поглощает УФ-излучение; хлорфторуглероды его разрушают.', 'Stratospheric O₃ absorbs UV; chlorofluorocarbons destroy it.'],
            { equation: 'O₃ + UV → O₂ + O', tags: ['UV'] }),
        ],
      },
      {
        title: l('Су және топырақ', 'Вода и почва', 'Water and soil'),
        entries: [
          e('water', ['Судың сапасы', 'Качество воды', 'Water quality'],
            ['pH, еріген оттек, нитраттар мен ауыр металдар — негізгі көрсеткіштер.', 'pH, растворённый кислород, нитраты и тяжёлые металлы — основные показатели.', 'pH, dissolved oxygen, nitrate and heavy metals are the key indicators.'],
            { tags: ['pH', 'O₂'], visual: 'spectrum' }),
          e('soil', ['Топырақ химиясы', 'Химия почвы', 'Soil chemistry'],
            ['Топырақтың қышқылдығы мен сорбция қабілеті өсімдікке қоректік заттардың жетуін анықтайды.', 'Кислотность и сорбционная способность почвы определяют доступность питательных веществ.', 'Soil acidity and sorption capacity control nutrient availability.'],
            { tags: ['pH', 'sorption'] }),
        ],
      },
    ],
  },
  {
    slug: 'everyday',
    title: l('Күнделікті өмір химиясы', 'Химия повседневной жизни', 'Chemistry of everyday life'),
    tagline: l('Ас үйден ғарышқа дейін', 'От кухни до космоса', 'From the kitchen to space'),
    intro: l(
      'Сабын, тағам, дәрі, батарея — барлығы химия. Тұрмыстағы заттардың қасиеттерін түсіну қауіпсіз таңдауға көмектеседі.',
      'Мыло, еда, лекарства, батареи — всё это химия. Понимание свойств бытовых веществ помогает безопасному выбору.',
      'Soap, food, medicines and batteries are all chemistry; knowing their properties supports safer choices.',
    ),
    accent: '#d9b98f',
    groups: [
      {
        title: l('Үй химиясы', 'Домашняя химия', 'Household chemistry'),
        entries: [
          e('soap', ['Сабын және синтез', 'Мыло и синтез', 'Soap and detergents'],
            ['Май қышқылдарының тұздары су мен майды байланыстырады: гидрофильді бас және гидрофобты құйрық.', 'Соли жирных кислот связывают воду и жир: гидрофильная голова и гидрофобный хвост.', 'Fatty-acid salts bridge water and grease with a hydrophilic head and hydrophobic tail.'],
            { equation: 'C₁₇H₃₅COONa', tags: ['surfactant'] }),
          e('battery', ['Батареялар', 'Батарейки', 'Batteries'],
            ['Литий-ионды аккумуляторда Li⁺ иондары заряд пен разряд кезінде электродтар арасында ауысады.', 'В литий-ионном аккумуляторе ионы Li⁺ перемещаются между электродами при заряде и разряде.', 'In a lithium-ion cell Li⁺ ions shuttle between electrodes on charge and discharge.'],
            { tags: ['Li-ion'], visual: 'cell' }),
        ],
      },
      {
        title: l('Тағам және денсаулық', 'Пища и здоровье', 'Food and health'),
        entries: [
          e('food', ['Тағам химиясы', 'Химия пищи', 'Food chemistry'],
            ['Ақуыздар, майлар, көмірсулар — энергия көздері; дәрумендер мен минералдар метаболизмге қатысады.', 'Белки, жиры и углеводы — источники энергии; витамины и минералы участвуют в метаболизме.', 'Proteins, fats and carbohydrates supply energy; vitamins and minerals support metabolism.'],
            { tags: ['macronutrients'] }),
          e('medicine', ['Дәрілер', 'Лекарства', 'Medicines'],
            ['Аспирин (ацетилсалицил қышқылы) циклооксигеназаны тежейді; доза мен нысан маңызды.', 'Аспирин (ацетилсалициловая кислота) ингибирует циклооксигеназу; важны доза и форма.', 'Aspirin (acetylsalicylic acid) inhibits cyclooxygenase; dose and form matter.'],
            { formula: 'C₉H₈O₄', tags: ['pharmacology'] }),
        ],
      },
    ],
  },
  {
    slug: 'solubility',
    title: l('Ерігіштік кестесі', 'Таблица растворимости', 'Solubility table'),
    tagline: l('Тұнбаның түзілу шарты', 'Условия образования осадка', 'When a precipitate forms'),
    intro: l(
      'Ерігіштік — қаныққан ерітіндідегі зат мөлшері. Тұнба түзілуі ерігіштік көбейтіндісіне (Ksp) тәуелді.',
      'Растворимость — количество вещества в насыщенном растворе. Образование осадка определяется произведением растворимости (Ksp).',
      'Solubility is the amount in a saturated solution; precipitation depends on the solubility product (Ksp).',
    ),
    accent: '#8fb8d8',
    groups: [
      {
        title: l('Ережелер', 'Правила', 'Rules'),
        entries: [
          e('nitrates', ['Нитраттар мен ацетаттар', 'Нитраты и ацетаты', 'Nitrates and acetates'],
            ['Барлық нитраттар мен ацетаттар суда жақсы ериді — бұл ереженің ерекшелігі жоқ.', 'Все нитраты и ацетаты хорошо растворимы — исключений практически нет.', 'All nitrates and acetates are soluble, with almost no exceptions.'],
            { tags: ['soluble'] }),
          e('chlorides', ['Хлоридтер', 'Хлориды', 'Chlorides'],
            ['AgCl, PbCl₂ және Hg₂Cl₂ ерімейді, қалғандары ериді.', 'AgCl, PbCl₂ и Hg₂Cl₂ нерастворимы, остальные растворимы.', 'AgCl, PbCl₂ and Hg₂Cl₂ are insoluble; the rest dissolve.'],
            { equation: 'Ag⁺ + Cl⁻ → AgCl↓', tags: ['insoluble'] }),
          e('sulfates', ['Сульфаттар', 'Сульфаты', 'Sulfates'],
            ['BaSO₄, PbSO₄, SrSO₄ ерімейді; CaSO₄ аз ериді.', 'BaSO₄, PbSO₄, SrSO₄ нерастворимы; CaSO₄ малорастворим.', 'BaSO₄, PbSO₄ and SrSO₄ are insoluble; CaSO₄ is sparingly soluble.'],
            { equation: 'Ba²⁺ + SO₄²⁻ → BaSO₄↓', tags: ['insoluble'] }),
          e('hydroxides', ['Гидроксидтер', 'Гидроксиды', 'Hydroxides'],
            ['Сілтілік металдардың гидроксидтері ериді; сілтілік-жер металдарының ерігіштігі төмен.', 'Гидроксиды щелочных металлов растворимы; у щёлочноземельных растворимость низкая.', 'Alkali-metal hydroxides dissolve; alkaline-earth hydroxides are sparingly soluble.'],
            { tags: ['Ksp'] }),
        ],
      },
    ],
    notes: [
      l('Нақты мәндер температураға тәуелді; кесте 25 °C үшін берілген.', 'Точные значения зависят от температуры; таблица приведена для 25 °C.', 'Exact values depend on temperature; the table refers to 25 °C.'),
    ],
  },
  {
    slug: 'acids',
    title: l('Қышқылдар, негіздер, тұздар, оксидтер', 'Кислоты, основания, соли, оксиды', 'Acids, bases, salts, oxides'),
    tagline: l('Заттар кластарының генетикалық байланысы', 'Генетическая связь классов веществ', 'The genetic link between substance classes'),
    intro: l(
      'Металл → оксид → гидроксид → тұз тізбегі заттардың өзара ауысуын көрсетеді. Әр қадам нақты реакциямен расталады.',
      'Цепь металл → оксид → гидроксид → соль показывает взаимные превращения веществ; каждый шаг подтверждается реакцией.',
      'The metal → oxide → hydroxide → salt series shows interconversions, each step backed by a reaction.',
    ),
    accent: '#d9a0b8',
    groups: [
      {
        title: l('Генетикалық қатар', 'Генетический ряд', 'Genetic series'),
        entries: [
          e('series', ['Металдың генетикалық қатары', 'Генетический ряд металла', 'Metal genetic series'],
            ['Ca → CaO → Ca(OH)₂ → CaCl₂: негіздік оксид, негіз, тұз.', 'Ca → CaO → Ca(OH)₂ → CaCl₂: основной оксид, основание, соль.', 'Ca → CaO → Ca(OH)₂ → CaCl₂: basic oxide, base, salt.'],
            { equation: 'CaO + H₂O → Ca(OH)₂', tags: ['basic oxide'] }),
          e('acid-series', ['Бейметалдың генетикалық қатары', 'Генетический ряд неметалла', 'Non-metal genetic series'],
            ['S → SO₂ → H₂SO₃ → Na₂SO₃: қышқылдық оксид, қышқыл, тұз.', 'S → SO₂ → H₂SO₃ → Na₂SO₃: кислотный оксид, кислота, соль.', 'S → SO₂ → H₂SO₃ → Na₂SO₃: acidic oxide, acid, salt.'],
            { equation: 'SO₂ + H₂O ⇄ H₂SO₃', tags: ['acidic oxide'] }),
          e('indicator', ['Индикаторлар', 'Индикаторы', 'Indicators'],
            ['Лакмус қышқылда қызыл, сілтіде көк; фенолфталеин сілтіде қызғылт-қызыл.', 'Лакмус красный в кислоте и синий в щёлочи; фенолфталеин малиновый в щёлочи.', 'Litmus is red in acid and blue in alkali; phenolphthalein turns magenta in alkali.'],
            { tags: ['pH'], visual: 'spectrum' }),
        ],
      },
    ],
  },
  {
    slug: 'physical',
    title: l('Физикалық химия', 'Физическая химия', 'Physical chemistry'),
    tagline: l('Термодинамика, кинетика, тепе-теңдік', 'Термодинамика, кинетика, равновесие', 'Thermodynamics, kinetics, equilibrium'),
    intro: l(
      'Реакцияның бағытын энергия анықтайды, жылдамдығын кинетика, ал тепе-теңдік жағдайын Ле Шателье принципі сипаттайды.',
      'Направление реакции задаёт энергия, скорость — кинетика, состояние равновесия — принцип Ле Шателье.',
      'Energy sets the direction, kinetics the rate, and Le Chatelier’s principle the equilibrium position.',
    ),
    accent: '#9aa6d8',
    groups: [
      {
        title: l('Термохимия', 'Термохимия', 'Thermochemistry'),
        entries: [
          e('enthalpy', ['Энтальпия', 'Энтальпия', 'Enthalpy'],
            ['Экзотермиялық реакцияда ΔH < 0, эндотермиялықта ΔH > 0. Гесс заңы бойынша жолға тәуелсіз.', 'В экзотермической реакции ΔH < 0, в эндотермической ΔH > 0; по закону Гесса путь не важен.', 'Exothermic reactions have ΔH < 0 and endothermic ΔH > 0; by Hess’s law the path does not matter.'],
            { equation: 'CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH = −890 кДж', tags: ['ΔH'] }),
          e('kinetics', ['Кинетика', 'Кинетика', 'Kinetics'],
            ['Жылдамдық концентрацияға, температураға және катализаторға тәуелді; Вант-Гофф ережесі шамамен 2–4 есе өсуді береді.', 'Скорость зависит от концентрации, температуры и катализатора; правило Вант-Гоффа даёт рост в 2–4 раза.', 'Rate depends on concentration, temperature and catalyst; van’t Hoff’s rule gives a 2–4 fold rise.'],
            { tags: ['rate'] }),
          e('equilibrium', ['Химиялық тепе-теңдік', 'Химическое равновесие', 'Chemical equilibrium'],
            ['Ле Шателье принципі: сыртқы әсер тепе-теңдікті сол әсерді әлсірететін жаққа ығыстырады.', 'Принцип Ле Шателье: внешнее воздействие смещает равновесие в сторону его ослабления.', 'Le Chatelier: an external change shifts equilibrium to counteract it.'],
            { equation: 'N₂ + 3H₂ ⇄ 2NH₃, ΔH < 0', tags: ['equilibrium'] }),
        ],
      },
    ],
  },
  {
    slug: 'quantum',
    title: l('Кванттық химия', 'Квантовая химия', 'Quantum chemistry'),
    tagline: l('Электронның ықтималдық бұлты', 'Вероятностное облако электрона', 'The electron’s probability cloud'),
    intro: l(
      'Электронды нақты траектория ретінде елестету дұрыс емес: ол орбиталь — ықтималдық тығыздығымен сипатталады.',
      'Электрон нельзя представить точной траекторией: его описывает орбиталь — распределение плотности вероятности.',
      'An electron has no definite trajectory: it is described by an orbital, a probability-density distribution.',
    ),
    accent: '#a89ae0',
    groups: [
      {
        title: l('Негізгі ұғымдар', 'Основные понятия', 'Core concepts'),
        entries: [
          e('quantum-numbers', ['Кванттық сандар', 'Квантовые числа', 'Quantum numbers'],
            ['n — деңгей, l — пішін, mₗ — бағыт, mₛ — спин. Паули принципі бойынша төрт сан қайталанбайды.', 'n — уровень, l — форма, mₗ — ориентация, mₛ — спин; по принципу Паули наборы не повторяются.', 'n is the level, l the shape, mₗ the orientation and mₛ the spin; no two electrons share all four.'],
            { tags: ['Pauli'], visual: 'orbital' }),
          e('hybrid', ['Гибридтену', 'Гибридизация', 'Hybridisation'],
            ['sp³ — тетраэдр (109,5°), sp² — жазық (120°), sp — сызықтық (180°).', 'sp³ — тетраэдр (109,5°), sp² — плоскость (120°), sp — линия (180°).', 'sp³ is tetrahedral (109.5°), sp² planar (120°) and sp linear (180°).'],
            { tags: ['sp³', 'sp²', 'sp'], visual: 'orbital' }),
        ],
      },
    ],
    notes: [
      l('Орбиталь диаграммалары — оқу моделі, электронның нақты траекториясы емес.', 'Орбитальные диаграммы — учебная модель, а не реальная траектория электрона.', 'Orbital diagrams are teaching models, not real electron trajectories.'),
    ],
  },
  {
    slug: 'history',
    title: l('Химия тарихы', 'История химии', 'History of chemistry'),
    tagline: l('Алхимиядан периодтық заңға', 'От алхимии к периодическому закону', 'From alchemy to the periodic law'),
    intro: l(
      'Химияның тарихы — бақылаудан өлшеуге, өлшеуден теорияға дейінгі жол. Менделеев кестесі — болжам күшінің мысалы.',
      'История химии — путь от наблюдения к измерению и теории. Таблица Менделеева — пример предсказательной силы.',
      'The history of chemistry runs from observation to measurement to theory; Mendeleev’s table is a case study in prediction.',
    ),
    accent: '#c9b08f',
    groups: [
      {
        title: l('Белесті кезеңдер', 'Ключевые этапы', 'Key milestones'),
        entries: [
          e('alchemy', ['Алхимия', 'Алхимия', 'Alchemy'],
            ['Заттарды айналдыру идеясы эксперимент әдістерін дамытты, бірақ теориялық негізі болмады.', 'Идея превращения веществ развила экспериментальные методы, но не имела теоретической основы.', 'The idea of transmutation advanced experimental methods without a theoretical basis.'],
            { tags: ['antiquity'] }),
          e('lavoisier', ['Лавуазье', 'Лавуазье', 'Lavoisier'],
            ['XVIII ғасырда массаның сақталу заңын дәлелдеп, жанудың оттектік теориясын ұсынды.', 'В XVIII веке доказал закон сохранения массы и предложил кислородную теорию горения.', 'In the 18th century he established conservation of mass and the oxygen theory of combustion.'],
            { tags: ['1777'] }),
          e('mendeleev', ['Менделеев', 'Менделеев', 'Mendeleev'],
            ['1869 жылы периодтық заңды тұжырымдап, бос орындардағы элементтердің қасиеттерін болжады.', 'В 1869 году сформулировал периодический закон и предсказал свойства ещё не открытых элементов.', 'In 1869 he formulated the periodic law and predicted the properties of undiscovered elements.'],
            { tags: ['1869'], visual: 'crystal' }),
        ],
      },
    ],
  },
  {
    slug: 'dictionary',
    title: l('Ғылыми сөздік', 'Научный словарь', 'Scientific glossary'),
    tagline: l('Терминдердің нақты мағынасы', 'Точное значение терминов', 'Precise meanings of terms'),
    intro: l(
      'Химия тілі дәлдікті талап етеді: атом, молекула, ион, моль, концентрация ұғымдарын шатастыру қате есептеулерге әкеледі.',
      'Язык химии требует точности: смешение понятий атома, молекулы, иона, моля и концентрации ведёт к ошибкам.',
      'The language of chemistry demands precision; conflating atom, molecule, ion, mole and concentration leads to errors.',
    ),
    accent: '#9fb8c9',
    groups: [
      {
        title: l('Негізгі терминдер', 'Базовые термины', 'Basic terms'),
        entries: [
          e('atom', ['Атом', 'Атом', 'Atom'],
            ['Ядро мен электрондардан тұратын химиялық элементтің ең кіші бөлшегі.', 'Наименьшая частица химического элемента, состоящая из ядра и электронов.', 'The smallest particle of an element, consisting of a nucleus and electrons.'],
            { tags: ['definition'] }),
          e('mole', ['Моль', 'Моль', 'Mole'],
            ['6,022·10²³ бөлшектен тұратын зат мөлшері — Авогадро саны.', 'Количество вещества, содержащее 6,022·10²³ частиц — число Авогадро.', 'The amount containing 6.022×10²³ particles — Avogadro’s number.'],
            { tags: ['6.022e23'] }),
          e('concentration', ['Молярлық концентрация', 'Молярная концентрация', 'Molar concentration'],
            ['1 л ерітіндідегі зат мөлшері, моль/л. Температураға байланысты көлем өзгеретінін ескеру керек.', 'Количество вещества в 1 л раствора, моль/л; объём зависит от температуры.', 'Amount of substance per litre of solution (mol/L); volume depends on temperature.'],
            { tags: ['mol/L'] }),
        ],
      },
    ],
  },
  {
    slug: 'reactions',
    title: l('Реакциялар кітапханасы', 'Библиотека реакций', 'Reaction library'),
    tagline: l('Теңдеу, шарт, белгі, түсіндірме', 'Уравнение, условие, признак, объяснение', 'Equation, condition, evidence, explanation'),
    intro: l(
      'Әрбір реакция үшін реагенттер, өнімдер, теңдестірілген теңдеу, жүру шарттары және байқалатын белгілер көрсетіледі.',
      'Для каждой реакции показаны реагенты, продукты, сбалансированное уравнение, условия и наблюдаемые признаки.',
      'Each reaction lists reagents, products, a balanced equation, conditions and observable evidence.',
    ),
    accent: '#8fc9b8',
    groups: [
      {
        title: l('Кітапхана', 'Библиотека', 'Library'),
        entries: [
          e('library', ['Реакцияны таңдау', 'Выбор реакции', 'Choose a reaction'],
            ['Реакцияларды санат бойынша сүзіп, электрондық баланспен және иондық теңдеумен танысуға болады.', 'Реакции можно фильтровать по категории и изучать с электронным балансом и ионными уравнениями.', 'Filter reactions by category and study the electron balance and ionic equations.'],
            { tags: ['interactive'] }),
        ],
      },
    ],
  },
  {
    slug: 'lab',
    title: l('Виртуалды зертхана', 'Виртуальная лаборатория', 'Virtual laboratory'),
    tagline: l('Қауіпсіз оқу тәжірибесі', 'Безопасный учебный эксперимент', 'A safe learning experiment'),
    intro: l(
      'Бұл симуляция нақты экспериментті алмастырмайды: ол қышқылдық-негіздік тепе-теңдік, тұнба және жылу эффектісін модельдеуге көмектеседі.',
      'Эта симуляция не заменяет реальный эксперимент: она моделирует кислотно-основное равновесие, осаждение и тепловые эффекты.',
      'This simulation does not replace a real experiment; it models acid–base equilibrium, precipitation and thermal effects.',
    ),
    accent: '#9fc9d8',
    groups: [
      {
        title: l('Модульдер', 'Модули', 'Modules'),
        entries: [
          e('mix', ['Араластыру', 'Смешивание', 'Mixing'],
            ['Күшті қышқыл мен негізді араластырғанда pH нейтралдау дәрежесіне қарай есептеледі.', 'При смешивании сильной кислоты и щёлочи pH рассчитывается по степени нейтрализации.', 'When a strong acid and base are mixed, pH follows the degree of neutralisation.'],
            { tags: ['pH'], visual: 'cell' }),
          e('precip', ['Тұнба', 'Осадок', 'Precipitation'],
            ['Ерігіштік ережелері бойынша тұнба түзілуі болжанады.', 'Образование осадка предсказывается по правилам растворимости.', 'Precipitation is predicted from solubility rules.'],
            { tags: ['Ksp'] }),
        ],
      },
    ],
    notes: [
      l('Симуляция тек оқу мақсатында; нақты реактивтермен жұмыс нұсқаулығы емес.', 'Симуляция предназначена только для обучения и не является инструкцией к работе с реальными реактивами.', 'The simulation is for learning only and is not a procedure for handling real reagents.'),
    ],
  },
];
