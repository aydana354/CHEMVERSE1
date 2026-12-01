import { useMemo, useState } from 'react';
import { ELEMENTS } from '../../data/elements';
import { REACTIONS } from '../../data/reactions';
import { MINERALS } from '../../data/minerals';
import type { ElementData, L } from '../../data/types';
import { useLang } from '../../i18n';
import { CAT_COLOR } from '../../lib/cats';

type Q = {
  prompt: L;
  hint: L;
  options: string[];
  correct: number;
  explain: L;
};

const l = (ru: string, kk: string, en: string): L => ({ ru, kk, en });

const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

function optionsWith(correct: string, pool: string[], count = 4): { options: string[]; correct: number } {
  const others = shuffle(pool.filter((p) => p !== correct)).slice(0, count - 1);
  const options = shuffle([correct, ...others]);
  return { options, correct: options.indexOf(correct) };
}

/* ---------------------------- генераторы ---------------------------- */

function qSymbol(el: ElementData, t: (k: string) => string): Q {
  const pool = ELEMENTS.map((e) => e.sym);
  const { options, correct } = optionsWith(el.sym, pool);
  return {
    prompt: l(
      `Қай элемент: №${el.z}, ${el.period}-кезең, ${el.group}-топ, массасы ${el.mass}?`,
      `Какой это элемент: №${el.z}, период ${el.period}, группа ${el.group}, масса ${el.mass}?`,
      `Which element is No. ${el.z}, period ${el.period}, group ${el.group}, mass ${el.mass}?`,
    ),
    hint: l(
      `Символының бірінші әрпі — «${el.sym[0]}».`,
      `Первая буква символа — «${el.sym[0]}».`,
      `The symbol starts with “${el.sym[0]}”.`,
    ),
    options,
    correct,
    explain: l(
      `${el.sym} — ${el.name.ru}. ${t('el.z')}: ${el.z}, ${el.cfg}.`,
      `${el.sym} — ${el.name.ru}. ${t('el.z')}: ${el.z}, ${el.cfg}.`,
      `${el.sym} — ${el.name.en}. ${t('el.z')}: ${el.z}, ${el.cfg}.`,
    ),
  };
}

function qCategory(el: ElementData, t: (k: string) => string): Q {
  const cats = Object.keys(CAT_COLOR);
  const { options, correct } = optionsWith(el.cat, cats);
  return {
    prompt: l(
      `${el.sym} қай топқа жатады?`,
      `К какому семейству относится ${el.sym}?`,
      `Which family does ${el.sym} belong to?`,
    ),
    hint: l('Металл, бейметалл немесе асыл газ екенін ойлаңыз.', 'Подумайте: металл, неметалл или благородный газ.', 'Think: metal, non-metal or noble gas.'),
    options: options.map((c) => t(`cat.${c}`)),
    correct,
    explain: l(
      `${el.sym} — ${t(`cat.${el.cat}`)}.`,
      `${el.sym} — ${t(`cat.${el.cat}`)}.`,
      `${el.sym} is a ${t(`cat.${el.cat}`)}.`,
    ),
  };
}

function qElectrons(el: ElementData): Q {
  const correctVal = String(el.shells.reduce((a, b) => a + b, 0));
  const pool = Array.from({ length: 30 }, (_, i) => String(el.z + i - 15)).filter((v) => Number(v) > 0);
  const { options, correct } = optionsWith(correctVal, pool);
  return {
    prompt: l(
      `Бейтарап ${el.sym} атомында неше электрон бар?`,
      `Сколько электронов в нейтральном атоме ${el.sym}?`,
      `How many electrons are in a neutral ${el.sym} atom?`,
    ),
    hint: l('Бейтарап атомда электрон саны протон санына тең.', 'В нейтральном атоме число электронов равно числу протонов.', 'In a neutral atom electrons equal protons.'),
    options,
    correct,
    explain: l(
      `Бейтарап атомда Z = ${el.z}, сондықтан ${correctVal} электрон.`,
      `В нейтральном атоме Z = ${el.z}, значит ${correctVal} электронов.`,
      `For a neutral atom Z = ${el.z}, so ${correctVal} electrons.`,
    ),
  };
}

function qOxide(el: ElementData): Q {
  const st = el.ox[el.ox.length - 1];
  const pool = ['+1', '+2', '+3', '+4', '+5', '+6', '+7', '-1', '-2', '-3', '-4'];
  const { options, correct } = optionsWith(st, pool);
  return {
    prompt: l(
      `${el.sym} үшін ең жоғары тотығу дәрежесі қандай?`,
      `Какая высшая степень окисления характерна для ${el.sym}?`,
      `Which is the highest oxidation state of ${el.sym}?`,
    ),
    hint: l('Валенттік электрондар санын еске түсіріңіз.', 'Вспомните число валентных электронов.', 'Recall the number of valence electrons.'),
    options,
    correct,
    explain: l(
      `Тотығу дәрежелері: ${el.ox.join(', ')}. Ең жоғарысы — ${st}.`,
      `Степени окисления: ${el.ox.join(', ')}. Высшая — ${st}.`,
      `Oxidation states: ${el.ox.join(', ')}. The highest is ${st}.`,
    ),
  };
}

function qReactionType(): Q {
  const r = pick(REACTIONS);
  const types = ['redox', 'exchange', 'decomposition', 'synthesis', 'neutralization'];
  const { options, correct } = optionsWith(r.category, types);
  return {
    prompt: l(`Реакция түрін анықтаңыз: ${r.equation}`, `Определите тип реакции: ${r.equation}`, `Identify the reaction type: ${r.equation}`),
    hint: l('Электрон алмасу бар ма? Тотығу дәрежелері өзгерді ме?', 'Есть ли перенос электронов? Изменились ли степени окисления?', 'Is there electron transfer? Do oxidation states change?'),
    options: options.map((c) => tType(c)),
    correct,
    explain: r.explanation,
  };
}

function tType(c: string): string {
  const map: Record<string, string> = {
    redox: 'ОВР / тотығу-тотықсыздану',
    exchange: 'ион алмасу',
    decomposition: 'ыдырау',
    synthesis: 'қосылу',
    neutralization: 'бейтараптану',
  };
  return map[c] ?? c;
}

function qMineral(): Q {
  const m = pick(MINERALS);
  const pool = MINERALS.map((x) => x.formula);
  const { options, correct } = optionsWith(m.formula, pool);
  return {
    prompt: l(`${m.name.ru} минералының формуласы қандай?`, `Какая формула у минерала ${m.name.ru}?`, `What is the formula of ${m.name.en}?`),
    hint: l('Құрамындағы элементтерге қараңыз.', 'Посмотрите на элементы в составе.', 'Look at the elements it contains.'),
    options,
    correct,
    explain: l(
      `${m.name.ru} — ${m.formula}. Қаттылығы ${m.hardness}, тығыздығы ${m.density} г/см³.`,
      `${m.name.ru} — ${m.formula}. Твёрдость ${m.hardness}, плотность ${m.density} г/см³.`,
      `${m.name.en} — ${m.formula}. Hardness ${m.hardness}, density ${m.density} g/cm³.`,
    ),
  };
}

function qState(): Q {
  const el = pick(ELEMENTS.filter((e) => e.state !== 'unknown'));
  const states = ['solid', 'liquid', 'gas'];
  const { options, correct } = optionsWith(el.state, states);
  return {
    prompt: l(
      `25 °C-та ${el.sym} қандай агрегаттық күйде?`,
      `В каком агрегатном состоянии ${el.sym} при 25 °C?`,
      `What is the state of ${el.sym} at 25 °C?`,
    ),
    hint: l('Бөлме температурасында сұйық металдар аз.', 'При комнатной температуре жидких металлов мало.', 'Few metals are liquid at room temperature.'),
    options: options.map((s) => stateLabel(s)),
    correct,
    explain: l(
      `${el.sym}: балқу ${el.melt ?? '—'} K, қайнау ${el.boil ?? '—'} K.`,
      `${el.sym}: плавление ${el.melt ?? '—'} K, кипение ${el.boil ?? '—'} K.`,
      `${el.sym}: melting ${el.melt ?? '—'} K, boiling ${el.boil ?? '—'} K.`,
    ),
  };
}

function stateLabel(s: string): string {
  return s === 'solid' ? 'қатты / твёрдое / solid' : s === 'liquid' ? 'сұйық / жидкое / liquid' : 'газ / газ / gas';
}

const GAMES: { id: string; key: string; make: () => Q }[] = [
  { id: 'g1', key: 'game.g1', make: () => qSymbol(pick(ELEMENTS), (k) => k) },
  { id: 'g2', key: 'game.g2', make: () => qElectrons(pick(ELEMENTS)) },
  { id: 'g3', key: 'game.g3', make: () => qCategory(pick(ELEMENTS), (k) => k) },
  { id: 'g4', key: 'game.g4', make: () => qOxide(pick(ELEMENTS.filter((e) => e.ox.length > 0))) },
  { id: 'g5', key: 'game.g5', make: () => qReactionType() },
  { id: 'g6', key: 'game.g6', make: () => qMineral() },
  { id: 'g7', key: 'game.g7', make: () => qState() },
];

export function Games() {
  const { t, L } = useLang();
  const [game, setGame] = useState<string>('g1');
  const [seed, setSeed] = useState(0);
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  const [level, setLevel] = useState<'easy' | 'medium' | 'hard'>('medium');

  const questions = useMemo(() => {
    const g = GAMES.find((x) => x.id === game)!;
    const n = level === 'easy' ? 5 : level === 'medium' ? 8 : 10;
    return Array.from({ length: n }, () => g.make());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game, seed, level]);

  const q = questions[Math.min(i, questions.length - 1)];
  const done = i >= questions.length;

  const answer = (idx: number) => {
    if (chosen !== null) return;
    setChosen(idx);
    if (idx === q.correct) setScore((s) => s + (hint ? 5 : 10));
  };

  const next = () => {
    setChosen(null);
    setHint(false);
    setI((v) => v + 1);
  };

  const restart = () => {
    setSeed((s) => s + 1);
    setI(0);
    setScore(0);
    setChosen(null);
    setHint(false);
  };

  return (
    <div className="games">
      <div className="games__picker">
        {GAMES.map((g) => (
          <button
            key={g.id}
            type="button"
            className={game === g.id ? 'chip chip--on' : 'chip'}
            onClick={() => { setGame(g.id); restart(); }}
          >
            {t(g.key)}
          </button>
        ))}
      </div>

      <div className="games__bar">
        <span>{t('game.score')}: <b>{score}</b></span>
        <span>{t('game.progress')}: {Math.min(i + 1, questions.length)}/{questions.length}</span>
        <div className="tabs tabs--sm">
          {(['easy', 'medium', 'hard'] as const).map((lv) => (
            <button
              key={lv}
              type="button"
              className={level === lv ? 'tab tab--on' : 'tab'}
              onClick={() => { setLevel(lv); restart(); }}
            >
              {t(`game.${lv}`)}
            </button>
          ))}
        </div>
      </div>

      {done ? (
        <div className="games__done">
          <h3>{t('game.score')}: {score} / {questions.length * 10}</h3>
          <button type="button" className="btn btn--primary" onClick={restart}>{t('game.restart')}</button>
        </div>
      ) : (
        <div className="games__card">
          <p className="games__q">{L(q.prompt)}</p>
          <div className="games__opts">
            {q.options.map((o, idx) => {
              const cls =
                chosen === null ? 'opt'
                  : idx === q.correct ? 'opt opt--ok'
                    : idx === chosen ? 'opt opt--bad' : 'opt opt--dim';
              return (
                <button key={idx} type="button" className={cls} onClick={() => answer(idx)}>
                  {o}
                </button>
              );
            })}
          </div>

          {chosen === null && (
            <div className="games__foot">
              <button type="button" className="btn btn--ghost" onClick={() => setHint(true)}>{t('game.hint')} (−5)</button>
            </div>
          )}

          {hint && chosen === null && <p className="note">💡 {L(q.hint)}</p>}

          {chosen !== null && (
            <>
              <p className={chosen === q.correct ? 'games__ok' : 'games__bad'}>
                {chosen === q.correct ? t('game.correct') : t('game.wrong')}
              </p>
              <p className="note">{L(q.explain)}</p>
              <button type="button" className="btn btn--primary" onClick={next}>{t('game.next')}</button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
