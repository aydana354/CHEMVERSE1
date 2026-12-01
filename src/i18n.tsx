import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type { L } from './data/types';

export type Lang = 'kk' | 'ru' | 'en';

const ORDER: Lang[] = ['kk', 'ru', 'en'];
const IDX: Record<Lang, 0 | 1 | 2> = { kk: 0, ru: 1, en: 2 };
const STORE = 'chemverse.lang';

/** Строки интерфейса: [қазақша, русский, english] */
const UI: Record<string, [string, string, string]> = {
  'brand.tag': ['ХИМИЯ ӘЛЕМІ', 'ВСЕЛЕННАЯ ХИМИИ', 'THE UNIVERSE OF CHEMISTRY'],
  'brand.slogan': [
    'Ең кішкентай атомнан шексіз ғаламға дейін',
    'От мельчайшего атома до бесконечной Вселенной',
    'From the smallest atom to the infinite universe',
  ],
  'nav.home': ['Басты', 'Главная', 'Home'],
  'nav.table': ['Периодтық кесте', 'Периодическая таблица', 'Periodic table'],
  'nav.sections': ['Бөлімдер', 'Разделы', 'Sections'],
  'nav.tools': ['Құралдар', 'Инструменты', 'Tools'],
  'nav.lab': ['Зертхана', 'Лаборатория', 'Laboratory'],
  'nav.banner': ['Баннер', 'Баннер', 'Banner'],
  'nav.search': ['Іздеу', 'Поиск', 'Search'],
  'nav.menu': ['Мәзір', 'Меню', 'Menu'],
  'nav.close': ['Жабу', 'Закрыть', 'Close'],

  'hero.badge': ['118 элемент · 3 тіл · QR-паспорттар', '118 элементов · 3 языка · QR-паспорта', '118 elements · 3 languages · QR passports'],
  'hero.title1': ['ХИМИЯ', 'ХИМИЯ', 'CHEMISTRY'],
  'hero.title2': ['ҒАЛАМЫ', 'ВСЕЛЕННАЯ', 'UNIVERSE'],
  'hero.lead': [
    'Атомнан басталып, ғаламға жететін интерактивті ғылыми платформа. Әр элемент — жеке зерттеу: құрылым, қасиеттер, реакциялар, минералдар, тарих және адам.',
    'Интерактивная научная платформа, ведущая от атома к Вселенной. Каждый элемент — отдельное исследование: строение, свойства, реакции, минералы, история и человек.',
    'An interactive scientific platform that travels from the atom to the universe. Every element is a research story: structure, properties, reactions, minerals, history and humanity.',
  ],
  'hero.cta1': ['Кестені ашу', 'Открыть таблицу', 'Open the table'],
  'hero.cta2': ['Fe паспорты', 'Паспорт Fe', 'Fe passport'],
  'hero.stat.elements': ['элемент', 'элементов', 'elements'],
  'hero.stat.sections': ['ғылыми бөлім', 'научных разделов', 'scientific sections'],
  'hero.stat.qr': ['QR-код', 'QR-кодов', 'QR codes'],
  'hero.stat.langs': ['тіл', 'языка', 'languages'],

  'table.title': ['Периодтық кесте', 'Периодическая таблица', 'Periodic table'],
  'table.lead': [
    '118 элемент, 7 период, 18 топ. Әр ұяшықтағы QR-код элементтің толық ғылыми паспортына апарады.',
    '118 элементов, 7 периодов, 18 групп. QR-код в каждой ячейке ведёт к полному научному паспорту элемента.',
    '118 elements, 7 periods, 18 groups. The QR code inside each cell opens the full scientific passport.',
  ],
  'table.search': ['Элемент, таңба немесе нөмір…', 'Элемент, символ или номер…', 'Element, symbol or number…'],
  'table.random': ['Кездейсоқ элемент', 'Случайный элемент', 'Random element'],
  'table.reset': ['Сүзгілерді тазалау', 'Сбросить фильтры', 'Reset filters'],
  'table.mode': ['Бояу режимі', 'Режим окраски', 'Colour mode'],
  'table.compare': ['Салыстыру', 'Сравнение', 'Compare'],
  'table.compareHint': ['Салыстыру үшін 2–3 элемент таңдаңыз', 'Выберите 2–3 элемента для сравнения', 'Pick 2–3 elements to compare'],
  'table.study': ['Оқу режимі', 'Режим изучения', 'Study mode'],
  'table.studyHint': ['Таңба ғана көрсетіледі — өзіңізді тексеріңіз', 'Показан только символ — проверьте себя', 'Only the symbol is shown — test yourself'],
  'table.found': ['Табылды', 'Найдено', 'Found'],
  'table.legend': ['Классификация', 'Классификация', 'Classification'],
  'table.period': ['Период', 'Период', 'Period'],
  'table.group': ['Топ', 'Группа', 'Group'],
  'table.block': ['Блок', 'Блок', 'Block'],
  'table.state': ['Агрегаттық күй', 'Агрегатное состояние', 'State'],
  'table.family': ['Тұқымдас', 'Семейство', 'Family'],
  'table.all': ['Барлығы', 'Все', 'All'],
  'table.series': ['Лантаноидтар', 'Лантаноиды', 'Lanthanides'],
  'table.series2': ['Актиноидтар', 'Актиноиды', 'Actinides'],
  'table.qrNote': [
    'Әр QR — нақты /e/ маршрутына апарады, ойдан шығарылған сілтеме жоқ.',
    'Каждый QR ведёт на реальный маршрут /e/, вымышленных ссылок нет.',
    'Every QR points to a real /e/ route — no invented links.',
  ],

  'mode.cat': ['Тұқымдас', 'Семейство', 'Family'],
  'mode.en': ['Электротерістілік', 'Электроотрицательность', 'Electronegativity'],
  'mode.dens': ['Тығыздық', 'Плотность', 'Density'],
  'mode.ie': ['Ионизация энергиясы', 'Энергия ионизации', 'Ionization energy'],
  'mode.melt': ['Балқу температурасы', 'Температура плавления', 'Melting point'],
  'mode.crust': ['Жер қыртысында', 'В земной коре', 'Crust abundance'],

  'cat.alkali': ['Сілтілік металдар', 'Щелочные металлы', 'Alkali metals'],
  'cat.alkaline': ['Сілтілік-жер металдары', 'Щелочноземельные металлы', 'Alkaline earth metals'],
  'cat.transition': ['Өтпелі металдар', 'Переходные металлы', 'Transition metals'],
  'cat.post': ['Постөтпелі металдар', 'Постпереходные металлы', 'Post-transition metals'],
  'cat.metalloid': ['Металлоидтар', 'Металлоиды', 'Metalloids'],
  'cat.nonmetal': ['Бейметалдар', 'Неметаллы', 'Nonmetals'],
  'cat.halogen': ['Галогендер', 'Галогены', 'Halogens'],
  'cat.noble': ['Асыл газдар', 'Благородные газы', 'Noble gases'],
  'cat.lanthanide': ['Лантаноидтар', 'Лантаноиды', 'Lanthanides'],
  'cat.actinide': ['Актиноидтар', 'Актиноиды', 'Actinides'],
  'state.solid': ['Қатты', 'Твёрдое', 'Solid'],
  'state.liquid': ['Сұйық', 'Жидкое', 'Liquid'],
  'state.gas': ['Газ', 'Газ', 'Gas'],
  'state.unknown': ['Белгісіз', 'Неизвестно', 'Unknown'],

  'el.z': ['Реттік нөмір', 'Атомный номер', 'Atomic number'],
  'el.mass': ['Атомдық масса', 'Атомная масса', 'Atomic mass'],
  'el.group': ['Топ', 'Группа', 'Group'],
  'el.period': ['Период', 'Период', 'Period'],
  'el.block': ['Блок', 'Блок', 'Block'],
  'el.state': ['Күйі', 'Состояние', 'State'],
  'el.cat': ['Тұқымдасы', 'Семейство', 'Family'],
  'el.cfg': ['Электрондық конфигурация', 'Электронная конфигурация', 'Electron configuration'],
  'el.shells': ['Қабықшалар', 'Оболочки', 'Shells'],
  'el.valence': ['Валенттік электрондар', 'Валентные электроны', 'Valence electrons'],
  'el.ox': ['Тотығу дәрежелері', 'Степени окисления', 'Oxidation states'],
  'el.en': ['Электротерістілік', 'Электроотрицательность', 'Electronegativity'],
  'el.dens': ['Тығыздық', 'Плотность', 'Density'],
  'el.melt': ['Балқу', 'Плавление', 'Melting point'],
  'el.boil': ['Қайнау', 'Кипение', 'Boiling point'],
  'el.ie': ['Ионизация энергиясы', 'Энергия ионизации', 'Ionization energy'],
  'el.crust': ['Жер қыртысында', 'В земной коре', 'In Earth crust'],
  'el.iso': ['Изотоптар', 'Изотопы', 'Isotopes'],
  'el.ions': ['Тән иондар', 'Характерные ионы', 'Characteristic ions'],
  'el.year': ['Ашылған жылы', 'Год открытия', 'Discovered'],
  'el.by': ['Ашқан', 'Первооткрыватель', 'Discovered by'],
  'el.ancient': ['Ежелден белгілі', 'Известен с древности', 'Known since antiquity'],
  'el.crystal': ['Кристалдық тор', 'Кристаллическая решётка', 'Crystal lattice'],
  'el.mag': ['Магниттік қасиет', 'Магнитные свойства', 'Magnetic behaviour'],
  'el.hardness': ['Қаттылық (Моос)', 'Твёрдость (Моос)', 'Hardness (Mohs)'],
  'el.radio': ['Радиоактивті', 'Радиоактивен', 'Radioactive'],
  'el.appearance': ['Сыртқы түрі', 'Внешний вид', 'Appearance'],
  'el.photo': ['Нақты үлгі', 'Реальный образец', 'Real sample'],
  'el.photoCredit': ['Фото: Wikimedia Commons', 'Фото: Wikimedia Commons', 'Photo: Wikimedia Commons'],
  'el.illustration': ['Процедуралық иллюстрация', 'Процедурная иллюстрация', 'Procedural illustration'],
  'el.openPhoto': ['Толық фото', 'Открыть фото', 'Open full photo'],
  'el.video': ['Бейне және медиа', 'Видео и медиа', 'Video and media'],
  'el.videoNote': [
    'Тексерілген сыртқы ғылыми ресурстарға сілтемелер (жаңа терезеде ашылады).',
    'Ссылки на проверенные внешние научные ресурсы (открываются в новой вкладке).',
    'Links to verified external scientific resources (open in a new tab).',
  ],
  'el.quiz': ['Өзін-өзі тексеру', 'Самопроверка', 'Self-check'],
  'el.quizQ': ['Сұрақ', 'Вопрос', 'Question'],
  'el.quizScore': ['Дұрыс жауап', 'Верно', 'Correct'],
  'el.facts': ['Ғылыми фактілер', 'Научные факты', 'Scientific facts'],
  'el.reactions': ['Сипатты реакциялар', 'Характерные реакции', 'Characteristic reactions'],
  'el.minerals': ['Минералдар мен табиғат', 'Минералы и природа', 'Minerals and nature'],
  'el.uses': ['Қолданылуы', 'Применение', 'Applications'],
  'el.bio': ['Адам және экология', 'Человек и экология', 'Humans and environment'],
  'el.connections': ['Байланыстар картасы', 'Карта связей', 'Connection map'],
  'el.neighbours': ['Көрші элементтер', 'Соседние элементы', 'Neighbouring elements'],
  'el.allElements': ['Барлық элементтер', 'Все элементы', 'All elements'],
  'el.passport': ['Ғылыми паспорт', 'Научный паспорт', 'Scientific passport'],
  'el.qrPassport': ['Паспортқа QR', 'QR на паспорт', 'QR to passport'],
  'el.scanMe': ['Сканерлеп, телефонда ашыңыз', 'Сканируйте и откройте на телефоне', 'Scan to open on your phone'],
  'el.limited': [
    'Бұл элемент үшін курирленген реакция жинағы шектеулі — тек расталған деректер көрсетілген.',
    'Для этого элемента курируемый набор реакций ограничен — показаны только подтверждённые данные.',
    'The curated reaction set for this element is limited — only confirmed data is shown.',
  ],
  'el.superheavy': [
    'Аса ауыр жасанды элемент: эксперименталды деректер өте шектеулі, қасиеттері болжамды.',
    'Сверхтяжёлый искусственный элемент: экспериментальные данные крайне ограничены, свойства прогнозные.',
    'Superheavy synthetic element: experimental data are very limited and properties are predicted.',
  ],
  'el.sources': ['Дереккөздер', 'Источники', 'Sources'],
  'el.sourcesNote': [
    'Мәндер IUPAC, PubChem, NIST және RSC деректерімен үйлестірілген.',
    'Значения сверены с данными IUPAC, PubChem, NIST и RSC.',
    'Values cross-checked against IUPAC, PubChem, NIST and RSC data.',
  ],
  'el.atom3d': ['3D атом моделі', '3D-модель атома', '3D atom model'],
  'el.atom3dNote': [
    'Қабықшалар мен орбитальдар — оқу моделі, электрондардың нақты траекториясы емес.',
    'Оболочки и орбитали — учебная модель, а не реальные траектории электронов.',
    'Shells and orbitals are a teaching model, not real electron trajectories.',
  ],
  'el.rotate': ['Айналдыру', 'Вращение', 'Rotate'],
  'el.shellsToggle': ['Қабықшалар', 'Оболочки', 'Shells'],
  'el.electronsToggle': ['Электрондар', 'Электроны', 'Electrons'],
  'el.nucleus': ['Ядро', 'Ядро', 'Nucleus'],
  'el.isotope': ['Изотоп', 'Изотоп', 'Isotope'],
  'el.neutrons': ['Нейтрондар', 'Нейтроны', 'Neutrons'],
  'el.protons': ['Протондар', 'Протоны', 'Protons'],
  'el.electrons': ['Электрондар', 'Электроны', 'Electrons'],
  'el.orbitalDiagram': ['Орбитальдық диаграмма', 'Орбитальная диаграмма', 'Orbital diagram'],
  'el.energyLevels': ['Энергетикалық деңгейлер', 'Энергетические уровни', 'Energy levels'],
  'el.more': ['Толығырақ', 'Подробнее', 'Details'],
  'el.back': ['Кестеге оралу', 'Вернуться к таблице', 'Back to table'],
  'el.notFound': ['Элемент табылмады', 'Элемент не найден', 'Element not found'],

  'sec.title': ['Ғылыми бөлімдер', 'Научные разделы', 'Scientific sections'],
  'sec.lead': [
    'Химияның барлық негізгі салалары — нақты формулалар, қасиеттер және интерактивті құралдармен.',
    'Все ключевые области химии — с реальными формулами, свойствами и интерактивными инструментами.',
    'Every core branch of chemistry — with real formulas, properties and interactive tools.',
  ],
  'sec.open': ['Бөлімді ашу', 'Открыть раздел', 'Open section'],
  'sec.qr': ['Бөлімге QR', 'QR на раздел', 'QR to section'],
  'sec.entries': ['жазба', 'записей', 'entries'],
  'sec.allSections': ['Барлық бөлімдер', 'Все разделы', 'All sections'],

  'tools.title': ['Зертхана және құралдар', 'Лаборатория и инструменты', 'Laboratory and tools'],
  'tools.lead': [
    'Калькуляторлар, виртуалды зертхана, ойындар және байланыстар картасы — барлығы шынайы есептеулермен.',
    'Калькуляторы, виртуальная лаборатория, игры и карта связей — всё с настоящими расчётами.',
    'Calculators, a virtual lab, games and the connection map — all backed by real computation.',
  ],
  'calc.title': ['Химиялық калькуляторлар', 'Химические калькуляторы', 'Chemistry calculators'],
  'calc.molar': ['Молярлық масса', 'Молярная масса', 'Molar mass'],
  'calc.amount': ['Зат мөлшері', 'Количество вещества', 'Amount of substance'],
  'calc.fraction': ['Массалық үлес', 'Массовая доля', 'Mass fraction'],
  'calc.conc': ['Молярлық концентрация', 'Молярная концентрация', 'Molar concentration'],
  'calc.density': ['Тығыздық', 'Плотность', 'Density'],
  'calc.gas': ['Газ көлемі', 'Объём газа', 'Gas volume'],
  'calc.ph': ['pH есебі', 'Расчёт pH', 'pH calculator'],
  'calc.yield': ['Шығым', 'Выход продукта', 'Yield'],
  'calc.oxstate': ['Тотығу дәрежесі', 'Степень окисления', 'Oxidation state'],
  'calc.balance': ['Теңдеуді теңестіру', 'Балансировка уравнения', 'Balance equation'],
  'calc.units': ['Бірліктерді аудару', 'Перевод единиц', 'Unit conversion'],
  'calc.formula': ['Формула', 'Формула', 'Formula'],
  'calc.input': ['Кіріс деректері', 'Входные данные', 'Input'],
  'calc.result': ['Нәтиже', 'Результат', 'Result'],
  'calc.steps': ['Есептеу барысы', 'Ход вычисления', 'Calculation steps'],
  'calc.note': ['Түсіндірме', 'Пояснение', 'Explanation'],
  'calc.compute': ['Есептеу', 'Вычислить', 'Compute'],
  'calc.invalid': ['Деректерді тексеріңіз', 'Проверьте данные', 'Check the input'],
  'calc.massPlaceholder': ['Мысалы: Fe2O3, Ca(OH)2, CuSO4·5H2O', 'Например: Fe2O3, Ca(OH)2, CuSO4·5H2O', 'e.g. Fe2O3, Ca(OH)2, CuSO4·5H2O'],
  'calc.eqPlaceholder': ['Fe + O2 -> Fe2O3', 'Fe + O2 -> Fe2O3', 'Fe + O2 -> Fe2O3'],
  'calc.mass': ['Масса, г', 'Масса, г', 'Mass, g'],
  'calc.volume': ['Көлем, л', 'Объём, л', 'Volume, L'],
  'calc.solute': ['Еріген зат массасы, г', 'Масса растворённого вещества, г', 'Solute mass, g'],
  'calc.solution': ['Ерітінді массасы, г', 'Масса раствора, г', 'Solution mass, g'],
  'calc.practical': ['Практикалық шығым, г', 'Практический выход, г', 'Practical yield, g'],
  'calc.theoretical': ['Теориялық шығым, г', 'Теоретический выход, г', 'Theoretical yield, g'],
  'calc.oxHelp': [
    'Формуладағы барлық тотығу дәрежелерінің қосындысы зарядқа тең болуы керек.',
    'Сумма всех степеней окисления в частице равна её заряду.',
    'The sum of all oxidation states in a species equals its charge.',
  ],
  'calc.balanceOk': ['Теңдеу теңестірілді', 'Уравнение сбалансировано', 'Equation balanced'],
  'calc.balanceFail': [
    'Бұл жиынтық теңеспейді — коэффициенттерді тексеріңіз.',
    'Этот набор не уравнивает реакцию — проверьте коэффициенты.',
    'This set does not balance the reaction — check the coefficients.',
  ],

  'lab.title': ['Виртуалды зертхана', 'Виртуальная лаборатория', 'Virtual laboratory'],
  'lab.lead': [
    'Қауіпсіз оқу симуляциялары: pH, тұнба, бейтараптану, жылу эффектісі. Бұл нақты эксперимент емес — модель.',
    'Безопасные учебные симуляции: pH, осадок, нейтрализация, тепловой эффект. Это модель, а не реальный эксперимент.',
    'Safe teaching simulations: pH, precipitation, neutralisation, thermal effect. A model, not a real experiment.',
  ],
  'lab.acid': ['Қышқыл', 'Кислота', 'Acid'],
  'lab.base': ['Негіз', 'Основание', 'Base'],
  'lab.volume': ['Көлем, мл', 'Объём, мл', 'Volume, mL'],
  'lab.conc': ['Концентрация, M', 'Концентрация, M', 'Concentration, M'],
  'lab.mix': ['Араластыру', 'Смешать', 'Mix'],
  'lab.precip': ['Тұнба реакциясы', 'Реакция осаждения', 'Precipitation'],
  'lab.cation': ['Катион', 'Катион', 'Cation'],
  'lab.anion': ['Анион', 'Анион', 'Anion'],
  'lab.result': ['Нәтиже', 'Результат', 'Result'],
  'lab.noPrecip': ['Тұнба жоқ — ерітінді мөлдір', 'Осадка нет — раствор прозрачный', 'No precipitate — clear solution'],
  'lab.simNote': [
    'Модель шамамен есептейді: күшті қышқыл/негіз, идеал ерітінді, 25 °C.',
    'Модель считает приближённо: сильная кислота/основание, идеальный раствор, 25 °C.',
    'The model is approximate: strong acid/base, ideal solution, 25 °C.',
  ],
  'lab.electro': ['Электролиз (концепт)', 'Электролиз (концепт)', 'Electrolysis (concept)'],
  'lab.thermal': ['Жылу эффектісі', 'Тепловой эффект', 'Thermal effect'],
  'lab.add': ['Тәжірибені журналға жазу', 'Записать опыт в журнал', 'Record the run'],
  'lab.log': ['Тәжірибе журналы', 'Журнал опытов', 'Experiment log'],
  'lab.exo': ['Экзотермиялық', 'Экзотермическая', 'Exothermic'],
  'lab.endo': ['Эндотермиялық', 'Эндотермическая', 'Endothermic'],

  'game.title': ['Химиялық ойындар', 'Химические игры', 'Chemistry games'],
  'game.lead': [
    'Ұпай, кеңес және түсіндірме бар 10 ойын. Барлық сұрақ нақты деректерден құрылады.',
    '10 игр с баллами, подсказками и объяснениями. Все вопросы строятся на реальных данных.',
    '10 games with points, hints and explanations. Every question is built from real data.',
  ],
  'game.score': ['Ұпай', 'Баллы', 'Score'],
  'game.hint': ['Кеңес', 'Подсказка', 'Hint'],
  'game.next': ['Келесі', 'Далее', 'Next'],
  'game.restart': ['Қайтадан', 'Заново', 'Restart'],
  'game.correct': ['Дұрыс!', 'Верно!', 'Correct!'],
  'game.wrong': ['Қате', 'Неверно', 'Not quite'],
  'game.explain': ['Түсіндірме', 'Объяснение', 'Explanation'],
  'game.level': ['Деңгей', 'Уровень', 'Level'],
  'game.easy': ['Жеңіл', 'Лёгкий', 'Easy'],
  'game.medium': ['Орташа', 'Средний', 'Medium'],
  'game.hard': ['Қиын', 'Сложный', 'Hard'],
  'game.progress': ['Прогресс', 'Прогресс', 'Progress'],
  'game.g1': ['Элементті тап', 'Угадай элемент', 'Guess the element'],
  'game.g2': ['Атом жина', 'Собери атом', 'Build an atom'],
  'game.g3': ['Молекула жина', 'Собери молекулу', 'Build a molecule'],
  'game.g4': ['Кестеден тап', 'Найди в таблице', 'Find in the table'],
  'game.g5': ['Тотығу дәрежесі', 'Степень окисления', 'Oxidation state'],
  'game.g6': ['Теңдеуді теңестір', 'Сбалансируй уравнение', 'Balance the equation'],
  'game.g7': ['Реакция түрі', 'Тип реакции', 'Reaction type'],
  'game.g8': ['Минералды тап', 'Найди минерал', 'Find the mineral'],
  'game.g9': ['Химиялық викторина', 'Химическая викторина', 'Chemistry quiz'],
  'game.g10': ['Химия тарихы', 'История химии', 'History of chemistry'],

  'conn.title': ['Байланыстар картасы', 'Карта связей', 'Connection map'],
  'conn.lead': [
    'Элементтер қосылыстар, минералдар және биологиялық процестер арқылы байланысады. Түйінді басыңыз.',
    'Элементы связаны через соединения, минералы и биологические процессы. Нажмите на узел.',
    'Elements connect through compounds, minerals and biological processes. Click a node.',
  ],
  'conn.select': ['Байланысты таңдаңыз', 'Выберите связь', 'Select a connection'],
  'conn.edge': ['Байланыс', 'Связь', 'Connection'],

  'mol.title': ['3D молекулалар кітапханасы', '3D-библиотека молекул', '3D molecule library'],
  'mol.lead': [
    'Айналдырыңыз, масштабтаңыз, атомды таңдаңыз — оның рөлі мен байланысы көрсетіледі.',
    'Вращайте, масштабируйте, выбирайте атом — увидите его роль и тип связи.',
    'Rotate, zoom, pick an atom — see its role and bond type.',
  ],
  'mol.atoms': ['атом', 'атомов', 'atoms'],
  'mol.selected': ['Таңдалған атом', 'Выбранный атом', 'Selected atom'],
  'mol.bond': ['Байланыс', 'Связь', 'Bond'],
  'mol.role': ['Молекуладағы рөлі', 'Роль в молекуле', 'Role in the molecule'],

  'banner.title': ['Басып шығару баннері', 'Печатный баннер', 'Printable banner'],
  'banner.lead': [
    'A0 формат, тік бағыт: ортада 118 ұяшықты кесте, екі жағында тақырыптық блоктар. QR-кодтар ұяшықтардың ішінде.',
    'Формат A0, вертикальный: в центре таблица из 118 ячеек, по бокам тематические блоки. QR-коды внутри ячеек.',
    'A0 portrait: the 118-cell table in the centre, thematic blocks on both sides. QR codes live inside the cells.',
  ],
  'banner.print': ['PDF ретінде басып шығару', 'Печать в PDF', 'Print to PDF'],
  'banner.open': ['Баннерді ашу', 'Открыть баннер', 'Open banner'],
  'banner.svg': ['SVG жүктеу', 'Скачать SVG', 'Download SVG'],
  'banner.scan': ['Сканерлеу', 'Сканирование', 'Scanning'],
  'banner.note': [
    'QR-кодтар ағымдағы доменнен құрылады. Басып шығарар алдында мына мекенжайды тексеріңіз:',
    'QR-коды строятся от текущего домена. Перед печатью проверьте адрес:',
    'QR codes are built from the current domain. Verify this address before printing:',
  ],
  'banner.sections': ['Тақырыптық бөлімдер', 'Тематические разделы', 'Thematic sections'],
  'banner.small': [
    'Ескерту: A0-де 118 ұяшықтың QR-коды шамамен 12–14 мм. Сканерлеу үшін 300 dpi және 1:1 масштабта басып шығарыңыз.',
    'Внимание: на A0 QR-код ячейки — около 12–14 мм. Печатайте в масштабе 1:1 при 300 dpi.',
    'Note: on A0 each cell QR is about 12–14 mm. Print at 1:1 and 300 dpi for reliable scanning.',
  ],

  'footer.built': [
    'ИНТЕРАКТИВТІ ХИМИЯ ЭНЦИКЛОПЕДИЯСЫ',
    'ИНТЕРАКТИВНАЯ ХИМИЧЕСКАЯ ЭНЦИКЛОПЕДИЯ',
    'INTERACTIVE CHEMISTRY ENCYCLOPEDIA',
  ],
  'footer.rights': ['Оқу мақсатында. Деректер: IUPAC, PubChem, NIST, RSC.', 'В образовательных целях. Данные: IUPAC, PubChem, NIST, RSC.', 'For education. Data: IUPAC, PubChem, NIST, RSC.'],
  'footer.nav': ['Навигация', 'Навигация', 'Navigation'],
  'footer.data': ['Деректер', 'Данные', 'Data'],
  'footer.about': ['Жоба туралы', 'О проекте', 'About'],
  'footer.aboutText': [
    'CHEMVERSE — бір беттегі байланысқан жүйе: атом → қабықша → 3D → қасиет → реакция → минерал → адам → технология → экология → тарих.',
    'CHEMVERSE — связанная система на одной странице: атом → оболочка → 3D → свойство → реакция → минерал → человек → технология → экология → история.',
    'CHEMVERSE is one connected system: atom → shell → 3D → property → reaction → mineral → human → technology → ecology → history.',
  ],
  'loading': ['Жүктелуде…', 'Загрузка…', 'Loading…'],
  'error': ['Қате орын алды', 'Произошла ошибка', 'Something went wrong'],
  'retry': ['Қайталау', 'Повторить', 'Retry'],
  'yes': ['Иә', 'Да', 'Yes'],
  'no': ['Жоқ', 'Нет', 'No'],
  'of': ['/', '/', 'of'],
};

type CtxValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  L: (value: L | undefined | null) => string;
};

const Ctx = createContext<CtxValue | null>(null);

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORE);
    if (saved && (ORDER as string[]).includes(saved)) return saved as Lang;
  } catch {
    /* private mode */
  }
  return 'ru';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORE, l);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'kk' ? 'kk' : lang === 'ru' ? 'ru' : 'en';
  }, [lang]);

  const value = useMemo<CtxValue>(() => ({
    lang,
    setLang,
    t: (key: string) => {
      const row = UI[key];
      if (!row) return key;
      return row[IDX[lang]] ?? row[1];
    },
    L: (v) => (v ? v[lang] || v.ru || v.en : ''),
  }), [lang, setLang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): CtxValue {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLang must be used inside LangProvider');
  return ctx;
}

/** Локализованное число с разделителями. */
export function num(n: number | null | undefined, digits = 2, lang: Lang = 'ru'): string {
  if (n === null || n === undefined || Number.isNaN(n)) return '—';
  return n.toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU', {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  });
}

/** Кельвины → K и °C. */
export function temp(k: number | null | undefined, lang: Lang = 'ru'): string {
  if (k === null || k === undefined) return '—';
  return `${num(k, 0, lang)} K · ${num(k - 273.15, 0, lang)} °C`;
}

export const LANGS: { id: Lang; label: string; full: string }[] = [
  { id: 'kk', label: 'ҚАЗ', full: 'Қазақша' },
  { id: 'ru', label: 'RU', full: 'Русский' },
  { id: 'en', label: 'EN', full: 'English' },
];
