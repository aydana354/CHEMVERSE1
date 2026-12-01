import type { L } from './types';

export type Connection = {
  id: string;
  a: string;
  b: string;
  compound: string;
  kind: L;
  note: L;
};

const l = (ru: string, kk: string, en: string): L => ({ ru, kk, en });

/** Химические связи между элементами через реальные соединения. */
export const CONNECTIONS: Connection[] = [
  { id: 'nacl', a: 'Na', b: 'Cl', compound: 'NaCl', kind: l('ионное соединение', 'иондық қосылыс', 'ionic compound'), note: l('Поваренная соль: кубическая решётка, температура плавления 801 °C.', 'Ас тұзы: кубтық тор, балқу температурасы 801 °C.', 'Table salt: cubic lattice, melting point 801 °C.') },
  { id: 'h2o', a: 'H', b: 'O', compound: 'H₂O', kind: l('ковалентное соединение', 'коваленттік қосылыс', 'covalent compound'), note: l('Угол 104,5°, сильные водородные связи, аномально высокая теплоёмкость.', 'Бұрыш 104,5°, күшті сутектік байланыстар, аномальді жоғары жылусыйымдылық.', 'Bond angle 104.5°, strong hydrogen bonds and unusually high heat capacity.') },
  { id: 'co2', a: 'C', b: 'O', compound: 'CO₂', kind: l('кислотный оксид', 'қышқылдық оксид', 'acidic oxide'), note: l('Линейная молекула; в воде даёт угольную кислоту.', 'Сызықтық молекула; суда көмір қышқылын береді.', 'A linear molecule that forms carbonic acid in water.') },
  { id: 'fe2o3', a: 'Fe', b: 'O', compound: 'Fe₂O₃', kind: l('оксид', 'оксид', 'oxide'), note: l('Гематит — главная железная руда, красный пигмент.', 'Гематит — негізгі темір кені, қызыл пигмент.', 'Hematite — the main iron ore and a red pigment.') },
  { id: 'caco3', a: 'Ca', b: 'C', compound: 'CaCO₃', kind: l('карбонат', 'карбонат', 'carbonate'), note: l('Известняк, мрамор, раковины; разлагается при 825 °C.', 'Әктас, мәрмәр, қабыршақтар; 825 °C-та ыдырайды.', 'Limestone, marble and shells; decomposes near 825 °C.') },
  { id: 'sio2', a: 'Si', b: 'O', compound: 'SiO₂', kind: l('каркасный оксид', 'қаңқалы оксид', 'framework oxide'), note: l('Кварц и песок; основа стекла и силикатов.', 'Кварц және құм; шыны мен силикаттардың негізі.', 'Quartz and sand, the basis of glass and silicates.') },
  { id: 'nh3', a: 'N', b: 'H', compound: 'NH₃', kind: l('гидрид', 'гидрид', 'hydride'), note: l('Пирамидальная молекула, слабое основание, сырьё для удобрений.', 'Пирамидальды молекула, әлсіз негіз, тыңайтқыш шикізаты.', 'A pyramidal weak base and fertiliser feedstock.') },
  { id: 'h2so4', a: 'S', b: 'O', compound: 'H₂SO₄', kind: l('кислота', 'қышқыл', 'acid'), note: l('Сильная двухосновная кислота, сильный водоотнимающий агент.', 'Күшті екі негізді қышқыл, күшті сусыздандырғыш.', 'A strong diprotic acid and powerful dehydrating agent.') },
  { id: 'ch4', a: 'C', b: 'H', compound: 'CH₄', kind: l('углеводород', 'көмірсутек', 'hydrocarbon'), note: l('Тетраэдрическая молекула, главный компонент природного газа.', 'Тетраэдрлік молекула, табиғи газдың негізгі компоненті.', 'A tetrahedral molecule and the main component of natural gas.') },
  { id: 'p4o10', a: 'P', b: 'O', compound: 'P₄O₁₀', kind: l('оксид', 'оксид', 'oxide'), note: l('Сильнейший осушитель, образуется при горении фосфора.', 'Ең күшті кептіргіш, фосфор жанғанда түзіледі.', 'A powerful desiccant formed when phosphorus burns.') },
  { id: 'al2o3', a: 'Al', b: 'O', compound: 'Al₂O₃', kind: l('амфотерный оксид', 'амфотерлі оксид', 'amphoteric oxide'), note: l('Корунд, рубин, сапфир; сырьё для алюминия.', 'Корунд, рубин, сапфир; алюминий шикізаты.', 'Corundum, ruby and sapphire; the ore for aluminium.') },
  { id: 'mgo', a: 'Mg', b: 'O', compound: 'MgO', kind: l('основный оксид', 'негіздік оксид', 'basic oxide'), note: l('Огнеупорный материал с температурой плавления 2852 °C.', 'Балқу температурасы 2852 °C отқа төзімді материал.', 'A refractory material melting at 2852 °C.') },
  { id: 'zns', a: 'Zn', b: 'S', compound: 'ZnS', kind: l('сульфид', 'сульфид', 'sulfide'), note: l('Сфалерит — главная руда цинка; люминофор.', 'Сфалерит — мырыштың негізгі кені; люминофор.', 'Sphalerite, the main zinc ore and a phosphor.') },
  { id: 'fes2', a: 'Fe', b: 'S', compound: 'FeS₂', kind: l('дисульфид', 'дисульфид', 'disulfide'), note: l('Пирит: сырьё для серной кислоты, «золото дураков».', 'Пирит: күкірт қышқылының шикізаты, «ақымақтар алтыны».', 'Pyrite: sulfuric-acid feedstock and “fool’s gold”.') },
  { id: 'cu2o', a: 'Cu', b: 'O', compound: 'Cu₂O', kind: l('оксид', 'оксид', 'oxide'), note: l('Красный пигмент и полупроводник.', 'Қызыл пигмент және жартылай өткізгіш.', 'A red pigment and semiconductor.') },
  { id: 'agcl', a: 'Ag', b: 'Cl', compound: 'AgCl', kind: l('галогенид', 'галогенид', 'halide'), note: l('Белый осадок, чувствителен к свету — основа фотографии.', 'Ақ тұнба, жарыққа сезімтал — фотография негізі.', 'A white light-sensitive precipitate behind photography.') },
  { id: 'baco3', a: 'Ba', b: 'C', compound: 'BaCO₃', kind: l('карбонат', 'карбонат', 'carbonate'), note: l('Нерастворимый карбонат, используется в стекле и керамике.', 'Ерімейтін карбонат, шыны мен керамикада қолданылады.', 'An insoluble carbonate used in glass and ceramics.') },
  { id: 'tio2', a: 'Ti', b: 'O', compound: 'TiO₂', kind: l('оксид', 'оксид', 'oxide'), note: l('Главный белый пигмент, фотокатализатор.', 'Негізгі ақ пигмент, фотокатализатор.', 'The main white pigment and a photocatalyst.') },
  { id: 'kcl', a: 'K', b: 'Cl', compound: 'KCl', kind: l('ионное соединение', 'иондық қосылыс', 'ionic compound'), note: l('Калийное удобрение, компонент солевых растворов.', 'Калий тыңайтқышы, тұзды ерітінділердің компоненті.', 'A potassium fertiliser and component of saline solutions.') },
  { id: 'c6h12o6', a: 'C', b: 'H', compound: 'C₆H₁₂O₆', kind: l('биомолекула', 'биомолекула', 'biomolecule'), note: l('Глюкоза — основной энергетический субстрат клетки.', 'Глюкоза — жасушаның негізгі энергетикалық субстраты.', 'Glucose is the cell’s primary energy substrate.') },
  { id: 'hcl', a: 'H', b: 'Cl', compound: 'HCl', kind: l('кислота', 'қышқыл', 'acid'), note: l('Сильная кислота; в желудке создаёт pH ≈ 1,5–2.', 'Күшті қышқыл; асқазанда pH ≈ 1,5–2 жасайды.', 'A strong acid that keeps stomach pH near 1.5–2.') },
  { id: 'so2', a: 'S', b: 'O', compound: 'SO₂', kind: l('кислотный оксид', 'қышқылдық оксид', 'acidic oxide'), note: l('Газ с резким запахом; причина кислотных дождей.', 'Өткір иісті газ; қышқыл жаңбырдың себебі.', 'A pungent gas and a cause of acid rain.') },
  { id: 'no2', a: 'N', b: 'O', compound: 'NO₂', kind: l('оксид', 'оксид', 'oxide'), note: l('Бурый газ, участвует в образовании фотохимического смога.', 'Қоңыр газ, фотохимиялық тұманның түзілуіне қатысады.', 'A brown gas involved in photochemical smog.') },
  { id: 'cufes2', a: 'Cu', b: 'Fe', compound: 'CuFeS₂', kind: l('сульфид', 'сульфид', 'sulfide'), note: l('Халькопирит — главная медная руда.', 'Халькопирит — негізгі мыс кені.', 'Chalcopyrite, the principal copper ore.') },
  { id: 'li2co3', a: 'Li', b: 'C', compound: 'Li₂CO₃', kind: l('карбонат', 'карбонат', 'carbonate'), note: l('Сырьё для литиевых аккумуляторов и лекарств.', 'Литий аккумуляторлары мен дәрілерге шикізат.', 'Feedstock for lithium batteries and medicines.') },
  { id: 'ca3po4', a: 'Ca', b: 'P', compound: 'Ca₃(PO₄)₂', kind: l('фосфат', 'фосфат', 'phosphate'), note: l('Минеральная основа костей и зубов.', 'Сүйек пен тістің минералдық негізі.', 'The mineral basis of bones and teeth.') },
  { id: 'fe3c', a: 'Fe', b: 'C', compound: 'Fe₃C', kind: l('карбид', 'карбид', 'carbide'), note: l('Цементит — фаза, определяющая твёрдость стали.', 'Цементит — болат қаттылығын анықтайтын фаза.', 'Cementite, the phase that sets steel hardness.') },
  { id: 'sno2', a: 'Sn', b: 'O', compound: 'SnO₂', kind: l('оксид', 'оксид', 'oxide'), note: l('Прозрачный проводящий слой в сенсорных экранах.', 'Сенсорлық экрандардағы мөлдір өткізгіш қабат.', 'A transparent conductive layer in touchscreens.') },
  { id: 'wo3', a: 'W', b: 'O', compound: 'WO₃', kind: l('оксид', 'оксид', 'oxide'), note: l('Электрохромный материал «умных» стёкол.', '«Ақылды» шынылардың электрохромды материалы.', 'An electrochromic material for smart glass.') },
  { id: 'u3o8', a: 'U', b: 'O', compound: 'U₃O₈', kind: l('оксид', 'оксид', 'oxide'), note: l('Основная форма урана в топливном цикле.', 'Отын цикліндегі уранның негізгі түрі.', 'The main uranium form in the fuel cycle.') },
];
