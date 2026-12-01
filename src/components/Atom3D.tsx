import { Component, Suspense, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { ElementData } from '../data/types';
import { useLang } from '../i18n';

/* ------------------------------------------------------------------ */
/* 2D-схема оболочек — работает всегда, даже без WebGL                */
/* ------------------------------------------------------------------ */

export function ShellDiagram({ el, size = 300 }: { el: ElementData; size?: number }) {
  const shells = el.sh.filter((n) => n > 0);
  const maxR = size / 2 - 8;
  const step = (maxR - 26) / Math.max(shells.length, 1);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} role="img" aria-label={`${el.sym} shells`} style={{ display: 'block' }}>
      <defs>
        <radialGradient id={`nuc-${el.z}`} cx="34%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="45%" stopColor="#f2b7a0" />
          <stop offset="100%" stopColor="#c96a4e" />
        </radialGradient>
      </defs>
      <circle cx={size / 2} cy={size / 2} r={maxR} fill="none" stroke="rgba(26,166,187,0.12)" strokeDasharray="2 6" />
      {shells.map((count, i) => {
        const r = 26 + step * (i + 1);
        return (
          <g key={i}>
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(58,111,216,0.28)" strokeWidth={1} />
            {Array.from({ length: count }, (_, k) => {
              const a = (k / count) * Math.PI * 2 - Math.PI / 2 + i * 0.24;
              return (
                <circle
                  key={k}
                  cx={size / 2 + Math.cos(a) * r}
                  cy={size / 2 + Math.sin(a) * r}
                  r={Math.max(1.5, 3.4 - shells.length * 0.2)}
                  fill="#1aa6bb"
                  opacity={0.9}
                />
              );
            })}
            <text x={size / 2 + r} y={size / 2 - 3} fontSize={size * 0.033} fill="#6b7794" fontWeight={700}>
              {count}
            </text>
          </g>
        );
      })}
      <circle cx={size / 2} cy={size / 2} r={18} fill={`url(#nuc-${el.z})`} />
      <text x={size / 2} y={size / 2 + 4} fontSize={12} textAnchor="middle" fill="#5a2b1c" fontWeight={800}>
        {el.z}p
      </text>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* 3D-модель атома                                                     */
/* ------------------------------------------------------------------ */

const ELECTRON = '#1296ab';
const PROTON = '#e2694f';
const NEUTRON = '#8fa3bf';

function nucleusPoints(count: number, radius: number) {
  const pts: [number, number, number][] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / Math.max(count - 1, 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    pts.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
  }
  return pts;
}

function Nucleus({ protons, neutrons, show }: { protons: number; neutrons: number; show: boolean }) {
  const shown = Math.min(protons + neutrons, 120);
  const pts = useMemo(() => nucleusPoints(shown, 0.62), [shown]);
  if (!show) return null;
  return (
    <group>
      {pts.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.16, 12, 12]} />
          <meshStandardMaterial color={i % 2 === 0 ? PROTON : NEUTRON} roughness={0.35} metalness={0.15} />
        </mesh>
      ))}
      <mesh>
        <sphereGeometry args={[0.95, 20, 20]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.06} />
      </mesh>
    </group>
  );
}

function Shells({ el, showShells, showElectrons }: { el: ElementData; showShells: boolean; showElectrons: boolean }) {
  const group = useRef<THREE.Group>(null);
  const shells = el.sh.filter((n) => n > 0);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={group}>
      {shells.map((count, i) => {
        const radius = 1.5 + i * 0.62;
        const tiltX = (i % 3) * 0.5;
        const tiltZ = (i % 2) * 0.4;
        return (
          <group key={i} rotation={[tiltX, 0, tiltZ]}>
            {showShells && (
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[radius, 0.006, 8, 128]} />
                <meshBasicMaterial color="#5b7fd6" transparent opacity={0.35} />
              </mesh>
            )}
            {showElectrons &&
              Array.from({ length: Math.min(count, 32) }, (_, k) => {
                const a = (k / Math.min(count, 32)) * Math.PI * 2;
                return (
                  <mesh key={k} position={[Math.cos(a) * radius, 0, Math.sin(a) * radius]}>
                    <sphereGeometry args={[0.075, 12, 12]} />
                    <meshStandardMaterial color={ELECTRON} emissive={ELECTRON} emissiveIntensity={0.55} />
                  </mesh>
                );
              })}
          </group>
        );
      })}
    </group>
  );
}

class GLBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

export function Atom3D({ el }: { el: ElementData }) {
  const { t } = useLang();
  const baseA = Math.round(el.mass);
  const [massNumber, setMassNumber] = useState(baseA);
  const [showShells, setShowShells] = useState(true);
  const [showElectrons, setShowElectrons] = useState(true);
  const [showNucleus, setShowNucleus] = useState(true);

  const neutrons = Math.max(massNumber - el.z, 0);
  const options = Array.from(new Set([baseA - 2, baseA - 1, baseA, baseA + 1, baseA + 2].filter((a) => a >= el.z)));

  return (
    <div className="atom3d">
      <div className="atom3d-canvas" style={{ height: 380, borderRadius: 18, overflow: 'hidden', background: 'radial-gradient(circle at 50% 40%, #ffffff 0%, #eef5ff 55%, #e4ecfb 100%)', position: 'relative' }}>
        <GLBoundary fallback={<div style={{ display: 'grid', placeItems: 'center', height: '100%' }}><ShellDiagram el={el} size={320} /></div>}>
          <Canvas dpr={[1, 1.8]} camera={{ position: [0, 2.4, 7.2], fov: 42 }} gl={{ antialias: true, alpha: true }}>
            <ambientLight intensity={1.15} />
            <directionalLight position={[4, 6, 5]} intensity={1.5} />
            <directionalLight position={[-5, -3, -4]} intensity={0.6} color="#c9d9ff" />
            <Suspense fallback={null}>
              <Nucleus protons={el.z} neutrons={neutrons} show={showNucleus} />
              <Shells el={el} showShells={showShells} showElectrons={showElectrons} />
              <OrbitControls enablePan={false} minDistance={3} maxDistance={16} autoRotate autoRotateSpeed={0.6} />
            </Suspense>
          </Canvas>
        </GLBoundary>
        <div className="tiny" style={{ position: 'absolute', left: 12, bottom: 10, textTransform: 'none', letterSpacing: 0, fontWeight: 600 }}>
          {el.cfg} · {el.z}p · {neutrons}n
        </div>
      </div>

      <div className="row" style={{ marginTop: 10, gap: 6 }}>
        <button type="button" className={`chip ${showShells ? 'on' : ''}`} onClick={() => setShowShells((v) => !v)}>
          {t('el.shellsToggle')}
        </button>
        <button type="button" className={`chip ${showElectrons ? 'on' : ''}`} onClick={() => setShowElectrons((v) => !v)}>
          {t('el.electronsToggle')}
        </button>
        <button type="button" className={`chip ${showNucleus ? 'on' : ''}`} onClick={() => setShowNucleus((v) => !v)}>
          {t('el.nucleus')}
        </button>
      </div>

      <div className="row" style={{ marginTop: 8, gap: 6 }}>
        <span className="tiny" style={{ textTransform: 'none', letterSpacing: 0 }}>{t('el.isotope')}:</span>
        {options.map((a) => (
          <button key={a} type="button" className={`chip ${massNumber === a ? 'on' : ''}`} onClick={() => setMassNumber(a)}>
            {a}
            {a === baseA ? ' ★' : ''}
          </button>
        ))}
      </div>

      <p className="tiny" style={{ marginTop: 10, textTransform: 'none', letterSpacing: 0, fontWeight: 500, lineHeight: 1.5 }}>
        {t('el.atom3dNote')}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Орбитальная диаграмма (учебная модель)                              */
/* ------------------------------------------------------------------ */

const ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'];
const CAP: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 };

export function OrbitalDiagram({ el }: { el: ElementData }) {
  const boxes: { label: string; electrons: number }[] = [];
  let left = el.z;
  for (const sub of ORDER) {
    if (left <= 0) break;
    const cap = CAP[sub[1]];
    const n = Math.min(cap, left);
    boxes.push({ label: sub, electrons: n });
    left -= n;
  }

  return (
    <div className="orbital-diagram">
      {boxes.map((b) => {
        const orbitals = b.electrons <= 2 ? 1 : b.electrons <= 8 ? 2 : b.electrons <= 10 ? (b.label.endsWith('d') ? 5 : 3) : 7;
        const per = Math.ceil(b.electrons / orbitals);
        return (
          <div key={b.label} className="orb-box">
            <span className="orb-label mono">{b.label}</span>
            <div className="orb-cells">
              {Array.from({ length: orbitals }, (_, i) => {
                const inCell = Math.max(0, Math.min(2, b.electrons - i * per));
                return (
                  <span key={i} className="orb-cell">
                    {inCell >= 1 ? '↑' : ''}
                    {inCell >= 2 ? '↓' : ''}
                  </span>
                );
              })}
            </div>
            <span className="orb-count mono">{b.electrons}e⁻</span>
          </div>
        );
      })}
    </div>
  );
}
