import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { ELEMENTS } from '../../data/elements';
import { MOLECULES } from '../../data/molecules';
import { REACTIONS } from '../../data/reactions';
import { MINERALS } from '../../data/minerals';
import { CONNECTIONS } from '../../data/connections';
import { ACTIVITY, ANIONS, CATIONS, precipitateColor, solubility } from '../../data/solubility';
import type { MoleculeData } from '../../data/types';
import { useLang } from '../../i18n';
import { CAT_COLOR } from '../../lib/cats';

const bySym = (s: string) => ELEMENTS.find((e) => e.sym === s);

/* ======================= растворимость ======================= */

export function SolubilityTable() {
  const { t } = useLang();
  return (
    <div className="table-scroll">
      <table className="solubility">
        <thead>
          <tr>
            <th>↓ {t('lab.cation')} / {t('lab.anion')} →</th>
            {ANIONS.map((a) => <th key={a}>{a}</th>)}
          </tr>
        </thead>
        <tbody>
          {CATIONS.map((c) => (
            <tr key={c}>
              <th>{c}</th>
              {ANIONS.map((a) => {
                const s = solubility(c, a);
                const cls = s === 's' ? 'sol sol--s' : s === 'i' ? 'sol sol--i' : s === 'sl' ? 'sol sol--sl' : 'sol sol--d';
                return (
                  <td key={a} className={cls} title={`${c} + ${a}`}>
                    {s === 's' ? 'Р' : s === 'i' ? 'Н' : s === 'sl' ? 'М' : '—'}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="note">Р — растворимо · Н — нерастворимо (осадок) · М — малорастворимо · 20 °C</p>
    </div>
  );
}

/* ======================= ряд активности ======================= */

export function ActivitySeries() {
  const { lang } = useLang();
  const label = (i: number) => {
    if (i <= 4) return lang === 'kk' ? 'сумен белсенді әрекеттеседі' : lang === 'en' ? 'reacts with water' : 'реагирует с водой';
    if (i <= 6) return lang === 'kk' ? 'қышқылдармен әрекеттеседі' : lang === 'en' ? 'reacts with acids' : 'реагирует с кислотами';
    if (i <= 11) return lang === 'kk' ? 'қышқылдармен баяу' : lang === 'en' ? 'slowly with acids' : 'с кислотами медленно';
    if (i === 12) return lang === 'kk' ? 'салыстыру нүктесі' : lang === 'en' ? 'reference point' : 'точка сравнения';
    if (i <= 14) return lang === 'kk' ? 'қышқылдармен әрекеттеспейді' : lang === 'en' ? 'no reaction with acids' : 'не реагирует с кислотами';
    return lang === 'kk' ? 'тек күшті тотықтырғыштармен' : lang === 'en' ? 'only strong oxidisers' : 'только с сильными окислителями';
  };
  return (
    <ol className="activity">
      {ACTIVITY.map((m, i) => {
        const el = bySym(m.sym);
        return (
          <li key={m.sym} className={m.sym === 'H' ? 'activity__row activity__row--h' : 'activity__row'}>
            <Link to={`/e/${m.sym}`} className="activity__sym" style={{ background: el ? CAT_COLOR[el.cat].bg : undefined }}>
              {m.sym}
            </Link>
            <span className="activity__note">{label(i)}</span>
            <span className="activity__idx">{i + 1}</span>
          </li>
        );
      })}
    </ol>
  );
}

/* ======================= реакции ======================= */

const CATS = ['redox', 'exchange', 'synthesis', 'decomposition', 'acidbase', 'organic', 'electro'] as const;

export function ReactionExplorer() {
  const { t, L } = useLang();
  const [cat, setCat] = useState<string>('all');
  const [id, setId] = useState(REACTIONS[0].id);
  const list = useMemo(() => (cat === 'all' ? REACTIONS : REACTIONS.filter((r) => r.category === cat)), [cat]);
  const r = REACTIONS.find((x) => x.id === id) ?? list[0];

  return (
    <div className="rx">
      <div className="chips">
        <button type="button" className={cat === 'all' ? 'chip chip--on' : 'chip'} onClick={() => setCat('all')}>
          {t('table.all')}
        </button>
        {CATS.map((c) => (
          <button key={c} type="button" className={cat === c ? 'chip chip--on' : 'chip'} onClick={() => setCat(c)}>
            {c === 'redox' ? 'ОВР' : c === 'acidbase' ? t('sec.acidbase') : c}
          </button>
        ))}
      </div>

      <div className="rx__grid">
        <ul className="rx__list">
          {list.map((x) => (
            <li key={x.id}>
              <button type="button" className={x.id === r.id ? 'rx__item rx__item--on' : 'rx__item'} onClick={() => setId(x.id)}>
                <span className="mono">{x.equation}</span>
                <small>{L(x.title)}</small>
              </button>
            </li>
          ))}
        </ul>

        <div className="rx__detail">
          <h3>{L(r.title)}</h3>
          <p className="rx__eq mono">{r.equation}</p>
          {r.ionic && <p className="mono note">{r.ionic}</p>}
          {r.netIonic && <p className="mono note">{r.netIonic}</p>}
          <dl className="kv">
            <div><dt>{t('el.reactions')}</dt><dd>{L(r.type)}</dd></div>
            <div><dt>{t('calc.conditions')}</dt><dd>{L(r.conditions)}</dd></div>
            <div><dt>{t('el.appearance')}</dt><dd>{L(r.observation)}</dd></div>
          </dl>
          <p>{L(r.explanation)}</p>
          {r.redox && (
            <div className="rx__redox">
              <p><b>{t('sec.redox')}:</b> {r.redox.oxidizer} / {r.redox.reducer}</p>
              <p className="mono">{r.redox.balance}</p>
            </div>
          )}
          <div className="chips">
            {r.elements.slice(0, 6).map((s) => (
              <Link key={s} to={`/e/${s}`} className="chip">{s}</Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================= молекулы 3D ======================= */

const ATOM_COLOR: Record<string, string> = {
  H: '#f2f6fb', C: '#39465a', N: '#4a6fe3', O: '#dd5548', S: '#dfb03c',
  P: '#de8a3c', Cl: '#4faa63', Na: '#9a6ee0', K: '#7a5cd6', Ca: '#5fb492',
  Mg: '#79bd7c', Fe: '#bd7440', Cu: '#c4703a', Zn: '#8798ad', I: '#6b4fa8',
  Si: '#b0a06a', Al: '#a3adbb', Pb: '#666b75', Ag: '#b3bcc9', Ba: '#86ad63',
  Li: '#a86ee0', B: '#c99a6a', Br: '#a9503a', F: '#7fc98a', Mn: '#b07bb0',
  Cr: '#7fa0c0', Ni: '#93b06a', Ti: '#9aa8b8', He: '#c9b0e0', Ne: '#c9b0e0',
};

const RADIUS: Record<string, number> = { H: 0.3, C: 0.52, N: 0.5, O: 0.48, S: 0.58, P: 0.58, Cl: 0.58, F: 0.45, Br: 0.62, I: 0.7 };

function Bond({ a, b }: { a: [number, number, number]; b: [number, number, number] }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new THREE.Vector3(...a);
    const vb = new THREE.Vector3(...b);
    const dir = new THREE.Vector3().subVectors(vb, va);
    const len = dir.length();
    const mid = new THREE.Vector3().addVectors(va, vb).multiplyScalar(0.5);
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    return { pos: mid, quat, len };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat}>
      <cylinderGeometry args={[0.09, 0.09, len, 12]} />
      <meshStandardMaterial color="#9fb2c8" roughness={0.35} metalness={0.25} />
    </mesh>
  );
}

function MoleculeModel({ mol, onPick, picked }: { mol: MoleculeData; onPick: (i: number) => void; picked: number | null }) {
  return (
    <Canvas camera={{ position: [0, 0.6, 5.2], fov: 45 }} dpr={[1, 2]}>
      <color attach="background" args={['#f4f9ff']} />
      <ambientLight intensity={1.1} />
      <directionalLight position={[4, 6, 5]} intensity={1.5} />
      <directionalLight position={[-4, -3, -4]} intensity={0.7} color="#bcd8ff" />
      <group>
        {mol.atoms.map((a, i) => (
          <mesh
            key={i}
            position={[a.x, a.y, a.z]}
            onClick={(e) => { e.stopPropagation(); onPick(i); }}
          >
            <sphereGeometry args={[RADIUS[a.el] ?? 0.5, 32, 32]} />
            <meshStandardMaterial
              color={ATOM_COLOR[a.el] ?? '#8fa3bb'}
              roughness={0.28}
              metalness={0.15}
              emissive={picked === i ? '#2f7fb5' : '#000000'}
              emissiveIntensity={picked === i ? 0.45 : 0}
            />
          </mesh>
        ))}
        {mol.bonds.map(([i, j], k) => (
          <Bond
            key={k}
            a={[mol.atoms[i].x, mol.atoms[i].y, mol.atoms[i].z]}
            b={[mol.atoms[j].x, mol.atoms[j].y, mol.atoms[j].z]}
          />
        ))}
      </group>
      <OrbitControls enablePan={false} minDistance={2.4} maxDistance={11} />
    </Canvas>
  );
}

export function MoleculeViewer() {
  const { t, L } = useLang();
  const [id, setId] = useState(MOLECULES[0].id);
  const [picked, setPicked] = useState<number | null>(null);
  const mol = MOLECULES.find((m) => m.id === id)!;
  const atom = picked !== null ? mol.atoms[picked] : null;
  const el = atom ? bySym(atom.el) : null;
  const partners = picked !== null
    ? mol.bonds.filter(([a, b]) => a === picked || b === picked).map(([a, b]) => (a === picked ? b : a))
    : [];

  return (
    <div className="mol">
      <div className="chips">
        {MOLECULES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={m.id === id ? 'chip chip--on' : 'chip'}
            onClick={() => { setId(m.id); setPicked(null); }}
          >
            {m.formula}
          </button>
        ))}
      </div>

      <div className="mol__grid">
        <div className="mol__canvas">
          <MoleculeModel mol={mol} onPick={setPicked} picked={picked} />
          <span className="mol__hint">{t('el.rotate')}</span>
        </div>

        <div className="mol__info">
          <h3>{mol.formula} · {L(mol.name)}</h3>
          <p>{L(mol.note)}</p>
          <p className="note">{t('mol.atoms')}: {mol.atoms.length} · {t('mol.bond')}: {mol.bonds.length}</p>
          {atom && (
            <div className="mol__atom">
              <p><b>{t('mol.selected')}:</b> {atom.el}{el ? ` — ${L(el.name)}` : ''}</p>
              <p>{t('el.z')}: {el?.z ?? '—'} · {t('el.cfg')}: {el?.cfg ?? '—'}</p>
              <p>{t('el.en')}: {el?.en ?? '—'} · {t('el.ox')}: {el?.ox.join(', ') ?? '—'}</p>
              <p>{t('mol.role')}: {partners.map((p) => mol.atoms[p].el).join(', ') || '—'}</p>
              {el && <Link to={`/e/${el.sym}`} className="btn btn--ghost">{t('el.passport')}</Link>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ======================= карта связей ======================= */

export function ConnectionsMap() {
  const { t, L } = useLang();
  const [sel, setSel] = useState(CONNECTIONS[0].id);
  const nodes = useMemo(() => {
    const syms = Array.from(new Set(CONNECTIONS.flatMap((c) => [c.a, c.b])));
    const R = 240;
    return syms.map((s, i) => {
      const ang = (i / syms.length) * Math.PI * 2 - Math.PI / 2;
      return { sym: s, x: 300 + R * Math.cos(ang), y: 300 + R * Math.sin(ang) };
    });
  }, []);
  const node = (s: string) => nodes.find((n) => n.sym === s)!;
  const conn = CONNECTIONS.find((c) => c.id === sel)!;
  const elA = bySym(conn.a);
  const elB = bySym(conn.b);

  return (
    <div className="conn">
      <div className="conn__map">
        <svg viewBox="0 0 600 600" role="img" aria-label="Chemical connection map">
          <defs>
            <radialGradient id="cg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#eaf4ff" />
              <stop offset="100%" stopColor="#f9fcff" />
            </radialGradient>
          </defs>
          <circle cx="300" cy="300" r="290" fill="url(#cg)" />
          {CONNECTIONS.map((c) => {
            const A = node(c.a);
            const B = node(c.b);
            const on = c.id === sel;
            return (
              <g key={c.id} onClick={() => setSel(c.id)} className="conn__edge" role="button">
                <line
                  x1={A.x} y1={A.y} x2={B.x} y2={B.y}
                  stroke={on ? '#0d7c92' : '#b9cde0'}
                  strokeWidth={on ? 3.2 : 1.4}
                  strokeLinecap="round"
                />
                <text x={(A.x + B.x) / 2} y={(A.y + B.y) / 2 - 4} className={on ? 'conn__lbl conn__lbl--on' : 'conn__lbl'}>
                  {c.compound}
                </text>
              </g>
            );
          })}
          {nodes.map((n) => {
            const el = bySym(n.sym);
            return (
              <g key={n.sym} className="conn__node">
                <circle cx={n.x} cy={n.y} r={17} fill={el ? CAT_COLOR[el.cat].ink : '#2b3a4d'} opacity={0.9} />
                <text x={n.x} y={n.y + 4} className="conn__sym">{n.sym}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="conn__detail">
        <h3 className="mono">{conn.compound}</h3>
        <p className="note">{L(conn.kind)}</p>
        <p>{L(conn.note)}</p>
        <div className="chips">
          {elA && <Link to={`/e/${elA.sym}`} className="chip">{elA.sym} · {L(elA.name)}</Link>}
          {elB && <Link to={`/e/${elB.sym}`} className="chip">{elB.sym} · {L(elB.name)}</Link>}
        </div>
        <p className="note">{t('conn.select')}</p>
      </div>
    </div>
  );
}

/* ======================= минералы ======================= */

export function MineralMuseum() {
  const { t, L } = useLang();
  const [id, setId] = useState(MINERALS[0].id);
  const m = MINERALS.find((x) => x.id === id)!;

  return (
    <div className="minerals">
      <div className="minerals__grid">
        {MINERALS.map((x) => (
          <button
            key={x.id}
            type="button"
            className={x.id === id ? 'mineral mineral--on' : 'mineral'}
            onClick={() => setId(x.id)}
          >
            <span className="mineral__crystal" style={{ background: `linear-gradient(150deg, #ffffff, ${x.tint})` }} />
            <b>{L(x.name)}</b>
            <span className="mono">{x.formula}</span>
          </button>
        ))}
      </div>

      <div className="minerals__detail">
        <div className="minerals__hero" style={{ background: `radial-gradient(circle at 30% 20%, #ffffff, ${m.tint})` }}>
          <span className="minerals__shape" style={{ background: `linear-gradient(140deg, #ffffffcc, ${m.tint})` }} />
        </div>
        <div>
          <h3>{L(m.name)} <span className="mono">{m.formula}</span></h3>
          <dl className="kv">
            <div><dt>{t('el.crystal')}</dt><dd>{L(m.system)}</dd></div>
            <div><dt>{t('el.hardness')}</dt><dd>{m.hardness} (Моос)</dd></div>
            <div><dt>{t('el.dens')}</dt><dd>{m.density} г/см³</dd></div>
            <div><dt>{t('el.appearance')}</dt><dd>{L(m.color)}</dd></div>
          </dl>
          <p>{L(m.note)}</p>
          <p><b>{t('el.uses')}:</b> {L(m.use)}</p>
          <div className="chips">
            {m.elements.map((s) => <Link key={s} to={`/e/${s}`} className="chip">{s}</Link>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ======================= осадки: подсказка цвета ======================= */

export function PrecipitateLegend() {
  const pairs: [string, string][] = [['Cu²⁺', 'OH⁻'], ['Fe³⁺', 'OH⁻'], ['Ag⁺', 'Cl⁻'], ['Ag⁺', 'I⁻'], ['Ba²⁺', 'SO₄²⁻'], ['Cu²⁺', 'S²⁻']];
  return (
    <div className="chips">
      {pairs.map(([c, a]) => (
        <span key={`${c}${a}`} className="chip">
          <i className="dot" style={{ background: precipitateColor(c, a) }} /> {c} + {a}
        </span>
      ))}
    </div>
  );
}
