import { useState } from 'react';
import { Calculators } from '../components/tools/Tools';
import { VirtualLab } from '../components/tools/Lab';
import { Games } from '../components/tools/Games';
import {
  ActivitySeries, ConnectionsMap, MineralMuseum, MoleculeViewer, PrecipitateLegend,
  ReactionExplorer, SolubilityTable,
} from '../components/tools/Explorer';
import { useLang } from '../i18n';

const TABS = [
  { id: 'calc', key: 'calc.title' },
  { id: 'lab', key: 'lab.title' },
  { id: 'games', key: 'game.title' },
  { id: 'molecules', key: 'mol.title' },
  { id: 'reactions', key: 'el.reactions' },
  { id: 'connections', key: 'conn.title' },
  { id: 'minerals', key: 'sec.minerals' },
  { id: 'solubility', key: 'sec.solubility' },
  { id: 'activity', key: 'sec.activity' },
] as const;

export function ToolsPage() {
  const { t } = useLang();
  const [tab, setTab] = useState<string>('calc');

  return (
    <div className="tools-page">
      <header className="section-head">
        <p className="eyebrow">CHEMVERSE · LAB</p>
        <h1 className="display-2">{t('tools.title')}</h1>
        <p className="lead">{t('tools.lead')}</p>
      </header>

      <div className="chips tools-page__tabs">
        {TABS.map((x) => (
          <button
            key={x.id}
            type="button"
            className={tab === x.id ? 'chip chip--on' : 'chip'}
            onClick={() => setTab(x.id)}
          >
            {t(x.key)}
          </button>
        ))}
      </div>

      <div className="panel panel--pad">
        {tab === 'calc' && <Calculators />}
        {tab === 'lab' && <VirtualLab />}
        {tab === 'games' && <Games />}
        {tab === 'molecules' && <MoleculeViewer />}
        {tab === 'reactions' && <ReactionExplorer />}
        {tab === 'connections' && <ConnectionsMap />}
        {tab === 'minerals' && <MineralMuseum />}
        {tab === 'solubility' && (
          <>
            <h3>{t('sec.solubility')}</h3>
            <SolubilityTable />
            <PrecipitateLegend />
          </>
        )}
        {tab === 'activity' && (
          <>
            <h3>{t('sec.activity')}</h3>
            <ActivitySeries />
          </>
        )}
      </div>
    </div>
  );
}
