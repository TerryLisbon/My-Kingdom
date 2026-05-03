import {
  BadgeCheck,
  Castle,
  Coins,
  Crown,
  Eye,
  EyeOff,
  Footprints,
  Home,
  Map,
  Pause,
  Route,
  ScrollText,
  Settings,
  Shield,
  Star,
  Swords,
  Trophy,
  UserRound,
  UsersRound,
  X
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { MapCanvas } from './MapCanvas';
import { TabId, Territory, medievalLayerRules, territories, titleRanks } from './data';

const navItems = [
  { id: 'map', label: 'Mapa', icon: Map },
  { id: 'expedition', label: 'Expedição', icon: Footprints },
  { id: 'home', label: 'Casa', icon: Castle },
  { id: 'guild', label: 'Guilda', icon: Shield },
  { id: 'profile', label: 'Perfil', icon: UserRound }
] satisfies Array<{ id: TabId; label: string; icon: typeof Map }>;

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('map');
  const [honor, setHonor] = useState(72);
  const [conquered, setConquered] = useState(1);
  const [selectedTerritory, setSelectedTerritory] = useState<Territory>(territories[0]);
  const [toast, setToast] = useState('GPS pronto em Coimbra');
  const [territoryOverlay, setTerritoryOverlay] = useState(false);

  const rank = useMemo(() => {
    const current = [...titleRanks].reverse().find((item) => honor >= item.points) ?? titleRanks[0];
    const currentIndex = titleRanks.findIndex((item) => item.title === current.title);
    const next = titleRanks[currentIndex + 1] ?? current;
    const span = Math.max(1, next.points - current.points);
    const progress = next === current ? 100 : Math.min(100, ((honor - current.points) / span) * 100);

    return { current, next, progress };
  }, [honor]);

  function conquerSelectedTerritory() {
    setHonor((value) => value + 5);
    setConquered((value) => value + 1);
    setToast(`${selectedTerritory.name} rendeu homenagem. +5 honra`);
  }

  function renderPanel() {
    if (activeTab === 'expedition') {
      return (
        <>
          <div className="expedition-banner">
            <span>Expedição ativa</span>
            <strong>00:31:47</strong>
          </div>
          <div className="expedition-stats glass-strip">
            <Stat icon={Route} value="3,87" label="km" />
            <Stat icon={Footprints} value="5.432" label="passos" />
            <Stat icon={Star} value="245" label="honra estimada" />
          </div>
          <div className="quest-card quest-card--expedition">
            <div className="mini-crest mini-crest--green"><Shield size={22} /></div>
            <div>
              <strong>Você está explorando Coimbra!</strong>
              <span>Pontos de GPS válidos. Continue assim.</span>
              <div className="progress-track progress-track--segmented">
                <i style={{ width: '62%' }} />
              </div>
            </div>
          </div>
          <div className="expedition-actions">
            <button className="action-button action-button--quiet" type="button">
              <X size={21} /> Encerrar
            </button>
            <button className="pause-button" type="button" aria-label="Pausar expedição">
              <Pause size={30} fill="currentColor" />
            </button>
            <button className="action-button action-button--quiet" type="button" onClick={() => setActiveTab('profile')}>
              <ScrollText size={21} /> Resumo
            </button>
          </div>
        </>
      );
    }

    return (
      <>
        <div className="top-hud">
          <div className="profile-block">
            <div className="avatar" aria-hidden="true" />
            <div>
              <strong>{rank.current.title} Real</strong>
              <span>Nv. 14</span>
              <div className="xp-track">
                <i style={{ width: `${rank.progress}%` }} />
              </div>
            </div>
          </div>
          <div className="hud-actions">
            <button
              className={`crest-button ${territoryOverlay ? '' : 'is-muted'}`}
              type="button"
              aria-label={territoryOverlay ? 'Ocultar territórios' : 'Mostrar territórios'}
              title={territoryOverlay ? 'Ocultar territórios' : 'Mostrar territórios'}
              onClick={() => setTerritoryOverlay((value) => !value)}
            >
              {territoryOverlay ? <Eye size={21} /> : <EyeOff size={21} />}
            </button>
            <button className="crest-button" type="button" aria-label="Definições">
              <Settings size={21} />
            </button>
          </div>
        </div>
        <div className="stat-row glass-strip">
          <Stat icon={Star} value={honor.toLocaleString('pt-PT')} label="Honra" />
          <Stat icon={Castle} value={conquered.toString()} label="Territórios" />
          <Stat icon={UsersRound} value="Os Guardiões" label="Sua Guilda" />
        </div>
        <div className="side-rail">
          <button type="button" aria-label="Missões"><ScrollText size={22} /></button>
          <button type="button" aria-label="Guilda"><Shield size={22} /></button>
          <button type="button" aria-label="Ranking"><Trophy size={22} /></button>
        </div>
        <div className="quest-card">
          <div className="mini-crest"><Castle size={22} /></div>
          <div>
            <strong>{selectedTerritory.name}</strong>
            <span>{selectedTerritory.owner}</span>
            <small>{selectedTerritory.firstConqueror}</small>
          </div>
          <button className="conquer-button" type="button" onClick={conquerSelectedTerritory}>
            <Swords size={18} /> Conquistar
          </button>
        </div>
      </>
    );
  }

  return (
    <main className="app-page">
      <div className="phone-shell">
        {activeTab === 'profile' ? (
          <SummaryScreen honor={honor} conquered={conquered} onReturn={() => setActiveTab('map')} />
        ) : activeTab === 'home' ? (
          <CodexScreen />
        ) : activeTab === 'guild' ? (
          <GuildScreen />
        ) : (
          <>
            <MapCanvas
              activeTab={activeTab}
              showTerritories={territoryOverlay}
              onTerritorySelect={(territory) => {
                setSelectedTerritory(territory);
                setToast(territory.name);
              }}
            />
            {renderPanel()}
          </>
        )}

        {activeTab === 'map' && <div className="toast-line" aria-live="polite">{toast}</div>}
        <nav className="bottom-nav" aria-label="Navegação principal">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={activeTab === item.id ? 'is-active' : ''}
                type="button"
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={23} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </main>
  );
}

type StatProps = {
  icon: typeof Star;
  value: string;
  label: string;
};

function Stat({ icon: Icon, value, label }: StatProps) {
  return (
    <div className="stat">
      <Icon size={21} />
      <div>
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}

function SummaryScreen({ honor, conquered, onReturn }: { honor: number; conquered: number; onReturn: () => void }) {
  return (
    <section className="summary-scroll">
      <div className="ribbon">Expedição concluída!</div>
      <div className="summary-hero">
        <div className="large-crest"><Crown size={52} /></div>
        <div className="summary-list">
          <Metric icon={Star} label="Honra ganha" value={honor.toString()} />
          <Metric icon={Castle} label="Conquistados" value={conquered.toString()} />
          <Metric icon={Shield} label="Defendidos" value="3" />
          <Metric icon={Route} label="Distância" value="7,21 km" />
        </div>
      </div>
      <h2>Territórios conquistados</h2>
      <div className="badge-grid">
        {territories.map((territory) => (
          <span key={territory.id} className={`territory-badge territory-badge--${territory.status}`}>
            <Castle size={22} />
          </span>
        ))}
      </div>
      <h2>Recompensas</h2>
      <div className="reward-row">
        <Metric icon={Star} label="Honra" value="720" />
        <Metric icon={Coins} label="Moedas" value="60" />
        <Metric icon={Shield} label="Ponto de Guilda" value="80" />
      </div>
      <button className="return-button" type="button" onClick={onReturn}>Retornar ao mapa</button>
    </section>
  );
}

function Metric({ icon: Icon, label, value }: StatProps) {
  return (
    <div className="metric">
      <Icon size={22} />
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function CodexScreen() {
  return (
    <section className="codex-panel">
      <div className="large-crest"><Castle size={54} /></div>
      <h1>Casa Real</h1>
      <p>Baronete de Coimbra</p>
      <div className="rule-list">
        {medievalLayerRules.map((rule) => (
          <div key={rule.osm}>
            <BadgeCheck size={19} />
            <span>{rule.osm}</span>
            <strong>{rule.asset}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

function GuildScreen() {
  return (
    <section className="codex-panel codex-panel--guild">
      <div className="large-crest large-crest--green"><Shield size={54} /></div>
      <h1>Os Guardiões</h1>
      <p>Aliança ativa em Coimbra</p>
      <div className="guild-table">
        <span>Honra semanal</span><strong>18.760</strong>
        <span>Territórios</span><strong>142</strong>
        <span>Defesas</span><strong>37</strong>
      </div>
    </section>
  );
}
