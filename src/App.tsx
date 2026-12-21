import React, { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, HelpCircle, Moon, Sun, X } from 'lucide-react';
import { useGameStore } from './store/useGameStore';
import { TodayView } from './components/TodayView';
import { SystemHubView } from './components/SystemHubView';
import { LibraryHubView } from './components/LibraryHubView';
import { ProgressArenaView } from './components/ProgressArenaView';
import { RightRail } from './components/RightRail';
import type { ActiveTab } from './types';

const NAV_ITEMS: { id: ActiveTab; label: string; emoji: string; iconBg: string }[] = [
  { id: 'today', label: 'Hôm nay', emoji: '🏠', iconBg: '#FFF3CD' },
  { id: 'system', label: 'Hệ thống', emoji: '🎯', iconBg: '#DDF4FF' },
  { id: 'library', label: 'Kho chiêu', emoji: '📚', iconBg: '#F3E8FF' },
  { id: 'progress', label: 'Hạng & Tiền', emoji: '📊', iconBg: '#D7FFB8' },
];

export function App() {
  const {
    activeTab,
    themeMode,
    displayName,
    currentTier,
    diceCompletedDays,
    setActiveTab,
    toggleTheme,
  } = useGameStore();

  const [systemSection, setSystemSection] = useState<'hub' | 'tiers' | 'loadout' | 'gear' | 'students'>('hub');
  const [showGuide, setShowGuide] = useState(false);

  const safeTab: ActiveTab = ['today', 'system', 'library', 'progress'].includes(activeTab)
    ? activeTab
    : 'today';

  // Sync html dark-theme class with Zustand persisted themeMode
  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', themeMode === 'dark');
    try {
      localStorage.setItem('ascend_theme_mode', themeMode);
    } catch {}
  }, [themeMode]);

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'system') setSystemSection('hub');
  };

  const handleOpenSystemSection = (section: 'tiers' | 'loadout' | 'gear' | 'students') => {
    setSystemSection(section);
    setActiveTab('system');
  };

  return (
    <>
      {/* MOBILE HEADER */}
      <header className="duo-mobile-header">
        <button
          onClick={() => handleTabClick('today')}
          className="flex items-center gap-2.5 bg-transparent text-left"
        >
          <div className="tram-roundel" style={{ width: 30, height: 30, borderWidth: 4.5 }} />
          <span className="text-[18px] font-black text-[var(--tram-red)]">Ascend OS</span>
        </button>
        <div className="flex items-center gap-2">
          <span className="rounded-xl bg-[var(--duo-amber-bg)] px-2.5 py-1 text-[13px] font-extrabold text-[#B45309]">
            🔥 {diceCompletedDays.length}
          </span>
          <span className="rounded-xl bg-[var(--duo-blue-bg)] px-2.5 py-1 text-[13px] font-extrabold text-[var(--duo-blue-dark)]">
            T{currentTier}
          </span>
          <a
            href="./wiki.html"
            target="_blank"
            rel="noopener noreferrer"
            className="duo-btn px-2.5 py-1.5 text-[12px] no-underline"
            title="Mở Wiki Cẩm Nang"
          >
            📖 Wiki
          </a>
          <button
            onClick={() => setShowGuide(true)}
            className="duo-btn px-2.5 py-1.5 text-[12px]"
            aria-label="Hướng dẫn"
          >
            ?
          </button>
        </div>
      </header>

      {/* MAIN 3-COLUMN DUOLINGO SHELL */}
      <div className="duo-shell">
        {/* LEFT SIDEBAR (240px) */}
        <aside className="duo-left-nav">
          <div>
            <button
              onClick={() => handleTabClick('today')}
              className="mb-6 flex w-full items-center gap-3 bg-transparent px-2.5 py-1 text-left"
            >
              <div className="tram-roundel" />
              <div>
                <div className="text-[20px] font-black leading-none tracking-tight text-[var(--tram-red)]">
                  Ascend OS
                </div>
                <div className="mt-1 text-[12px] font-bold text-[var(--text-muted)]">
                  Trạm IELTS · Tier {currentTier}
                </div>
              </div>
            </button>

            <nav className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`duo-nav-item ${safeTab === item.id ? 'active' : ''}`}
                >
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[18px]"
                    style={{ background: item.iconBg }}
                  >
                    {item.emoji}
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="space-y-2 border-t-2 border-[var(--border)] pt-4">
            <a
              href="./wiki.html"
              target="_blank"
              rel="noopener noreferrer"
              className="duo-nav-item no-underline"
              style={{ textTransform: 'none', letterSpacing: 0 }}
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--duo-blue-bg)] text-[var(--duo-blue-dark)]">
                <BookOpen className="h-5 w-5" />
              </span>
              <span className="flex flex-1 items-center justify-between font-extrabold text-[var(--duo-blue-dark)]">
                Wiki Cẩm Nang <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>

            <button
              onClick={() => setShowGuide(true)}
              className="duo-nav-item"
              style={{ textTransform: 'none', letterSpacing: 0 }}
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[var(--duo-blue-dark)]">
                <HelpCircle className="h-5 w-5" />
              </span>
              <span>Hướng dẫn nhanh</span>
            </button>

            <button
              onClick={() => handleTabClick('progress')}
              className="duo-nav-item"
              style={{ textTransform: 'none', letterSpacing: 0 }}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--duo-blue-bg)] text-[15px] font-black text-[var(--duo-blue-dark)]">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <span className="truncate font-extrabold text-[var(--text-strong)]">
                {displayName}
              </span>
            </button>
          </div>
        </aside>

        {/* CENTER COLUMN (MAX 820px — 1 FOCUS PER SCREEN) */}
        <main className="duo-center-col">
          <div className="duo-center-inner">
            {safeTab === 'today' && (
              <TodayView onOpenSystemSection={handleOpenSystemSection} />
            )}
            {safeTab === 'system' && (
              <SystemHubView
                section={systemSection}
                onSelectSection={setSystemSection}
              />
            )}
            {safeTab === 'library' && <LibraryHubView />}
            {safeTab === 'progress' && <ProgressArenaView />}
          </div>
        </main>

        {/* RIGHT RAIL (316px) */}
        <RightRail />
      </div>

      {/* MOBILE BOTTOM NAV (4 BIG BUTTONS) */}
      <nav className="duo-mobile-bottom-nav">
        {NAV_ITEMS.map((item) => {
          const active = safeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabClick(item.id)}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl border-2 py-1.5 text-[11.5px] font-extrabold ${
                active
                  ? 'border-[var(--duo-blue-border)] bg-[var(--duo-blue-bg)] text-[var(--duo-blue-dark)]'
                  : 'border-transparent bg-transparent text-[var(--text-muted)]'
              }`}
            >
              <span className="text-[18px] leading-none">{item.emoji}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* FLOATING 3D LIGHT/DARK TOGGLE (Y HỆT IELTS-TEST12) */}
      <button
        onClick={toggleTheme}
        className="duo-btn floating-theme-btn"
        title="Chuyển chế độ Sáng / Tối"
      >
        {themeMode === 'dark' ? (
          <>
            <Sun className="h-4 w-4 text-[#FFC800]" /> Sáng
          </>
        ) : (
          <>
            <Moon className="h-4 w-4 text-[#1899D6]" /> Tối
          </>
        )}
      </button>

      {/* QUICK 3-STEP ONBOARDING GUIDE MODAL */}
      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border-2 border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-black text-[var(--text-strong)]">
                🧭 Cách chơi Ascend OS trong 30 giây
              </h3>
              <button onClick={() => setShowGuide(false)} className="duo-btn px-3 py-1.5">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-[15px] text-[var(--text-main)]">
              <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <strong className="text-[var(--text-strong)]">1. Mở mắt ra chỉ nhìn tab 🏠 Hôm nay:</strong>{' '}
                Làm đúng khung xanh <em>"Nhiệm vụ tiếp theo"</em> ở trên cùng (đã đính kèm sẵn mẫu
                kịch bản). Xong là tự trượt sang bước kế tiếp!
              </div>
              <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <strong className="text-[var(--text-strong)]">2. Muốn chỉnh 5 Tier, Nuôi Cổ hay xem Học viên:</strong>{' '}
                Vào tab <strong>🎯 Hệ thống</strong> → chọn đúng 1 trong 4 ô lớn.
              </div>
              <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <strong className="text-[var(--text-strong)]">3. Đang ngồi Meet hay muốn đua hạng VN:</strong>{' '}
                Mở <strong>📚 Kho chiêu</strong> để copy kịch bản / 40 Content; mở{' '}
                <strong>📊 Hạng & Tiền</strong> mỗi sáng Thứ Hai để soi điểm nghẽn & xem thứ hạng!
              </div>
            </div>
            <button
              onClick={() => setShowGuide(false)}
              className="duo-btn duo-btn-green mt-5 w-full text-[15px]"
            >
              Đã hiểu — Bắt đầu chơi!
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
