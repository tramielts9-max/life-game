import React from 'react';
import {
  Activity,
  BookOpen,
  Compass,
  Layers,
  Settings,
  Shield,
  Trophy,
  Zap,
} from 'lucide-react';
import { useGameStore } from './store/useGameStore';
import { CommandCenter } from './components/CommandCenter';
import { AscensionView } from './components/AscensionView';
import { LoadoutView } from './components/LoadoutView';
import { DiagnosticsFinanceView } from './components/DiagnosticsFinanceView';
import { PlaybooksStudioView } from './components/PlaybooksStudioView';
import { ArenaLeaderboardView } from './components/ArenaLeaderboardView';
import { ConfigView } from './components/ConfigView';
import { computeLiveSatiety, getTodayKey } from './lib/engine';
import type { ActiveTab } from './types';

const NAV_ITEMS: { id: ActiveTab; label: string; shortLabel: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'command', label: 'Bảng Hôm Nay', shortLabel: 'Hôm nay', icon: Compass },
  { id: 'ascension', label: '5 Tier & Hộ Cụ', shortLabel: '5 Tier', icon: Shield },
  { id: 'loadout', label: 'Loadout 4 Vai', shortLabel: 'Loadout', icon: Layers },
  { id: 'diagnostics', label: 'Mạnh Lên & Tài Chính', shortLabel: 'Tài chính', icon: Activity },
  { id: 'playbooks', label: 'Sát Chiêu & 40 Content', shortLabel: 'Playbooks', icon: BookOpen },
  { id: 'arena', label: 'Đấu Trường & Rank', shortLabel: 'Arena', icon: Trophy },
  { id: 'config', label: 'Cài Đặt & Cloud', shortLabel: 'Config', icon: Settings },
];

export function App() {
  const {
    activeTab,
    setActiveTab,
    currentTier,
    seclusionActive,
    modules,
    dailyLogs,
  } = useGameStore();

  const today = getTodayKey();
  const todayPts = dailyLogs[today]?.totalPoints || 0;
  const hungryCount = modules.filter(
    (m) => m.unlock_tier <= currentTier && computeLiveSatiety(m, seclusionActive) < 60
  ).length;

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* DESKTOP SIDEBAR */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-slate-800/80 bg-[#0c0f17] p-4 lg:flex">
          <div className="flex items-center gap-2.5 px-2 py-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950 shadow-lg shadow-cyan-500/20">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-extrabold tracking-tight text-white">ASCEND OS</div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400">
                Trạm IELTS · Tier {currentTier}
              </div>
            </div>
          </div>

          <nav className="mt-6 flex-1 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    active
                      ? 'border border-cyan-500/30 bg-cyan-500/15 text-cyan-200'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`h-4 w-4 ${active ? 'text-cyan-400' : 'text-slate-500'}`} />
                    {item.label}
                  </span>
                  {item.id === 'command' && (
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                      {todayPts}đ
                    </span>
                  )}
                  {item.id === 'loadout' && hungryCount > 0 && (
                    <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                      {hungryCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="rounded-xl border border-slate-800 bg-[#111520] p-3 text-[11px] text-slate-400">
            <div className="font-semibold text-slate-200">Luật 100 Ngày (Ch.11)</div>
            <p className="mt-1 leading-relaxed">
              Tung xúc xắc đủ 100 ngày — không bỏ cuộc thì không thể thua.
            </p>
          </div>
        </aside>

        {/* MOBILE TOP BAR */}
        <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0c0f17]/95 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500 text-slate-950">
                <Zap className="h-4 w-4" />
              </div>
              <span className="font-extrabold tracking-tight text-white">ASCEND OS</span>
              <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                T{currentTier}
              </span>
            </div>
            <span className="font-mono text-xs font-bold text-emerald-300">
              OTG: {todayPts}/100đ
            </span>
          </div>
          <div className="flex gap-1 overflow-x-auto px-3 pb-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    active ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.shortLabel}
                </button>
              );
            })}
          </div>
        </header>

        {/* MAIN CONTENT */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'command' && <CommandCenter />}
          {activeTab === 'ascension' && <AscensionView />}
          {activeTab === 'loadout' && <LoadoutView />}
          {activeTab === 'diagnostics' && <DiagnosticsFinanceView />}
          {activeTab === 'playbooks' && <PlaybooksStudioView />}
          {activeTab === 'arena' && <ArenaLeaderboardView />}
          {activeTab === 'config' && <ConfigView />}
        </main>
      </div>
    </div>
  );
}

export default App;
