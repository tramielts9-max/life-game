import React, { useEffect, useState } from 'react';
import { BookOpen, ExternalLink, HelpCircle, Moon, Sun, X } from 'lucide-react';
import { useGameStore } from './store/useGameStore';
import { TodayView } from './components/TodayView';
import { SystemHubView } from './components/SystemHubView';
import { LibraryHubView, type LibSection } from './components/LibraryHubView';
import { ProgressArenaView } from './components/ProgressArenaView';
import { RightRail } from './components/RightRail';
import type { ActiveTab } from './types';
import type { PowerLoopPillar } from './lib/engine';

const NAV_ITEMS: { id: ActiveTab; label: string; emoji: string; iconBg: string }[] = [
  { id: 'today', label: 'Hôm nay', emoji: '🏠', iconBg: '#FFF3CD' },
  { id: 'system', label: 'Hệ thống', emoji: '⚙️', iconBg: '#DDF4FF' },
  { id: 'library', label: 'Kho quy trình', emoji: '📚', iconBg: '#F3E8FF' },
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
  const [librarySection, setLibrarySection] = useState<LibSection>('hub');
  const [showGuide, setShowGuide] = useState(false);

  const safeTab: ActiveTab = ['today', 'system', 'library', 'progress'].includes(activeTab)
    ? activeTab
    : 'today';

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', themeMode === 'dark');
    try {
      localStorage.setItem('ascend_theme_mode', themeMode);
    } catch {}
  }, [themeMode]);

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'system') setSystemSection('hub');
    if (tab === 'library') setLibrarySection('hub');
  };

  const handleOpenSystemSection = (section: 'tiers' | 'loadout' | 'gear' | 'students') => {
    setSystemSection(section);
    setActiveTab('system');
  };

  const handlePowerLoopNavigate = (route: PowerLoopPillar['targetRoute']) => {
    if (route.tab === 'system') {
      setSystemSection(route.section);
      setActiveTab('system');
    } else if (route.tab === 'library') {
      setLibrarySection(route.section || 'hub');
      setActiveTab('library');
    } else {
      setActiveTab('progress');
    }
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
            Cấp {currentTier}
          </span>
          <a
            href="./wiki.html"
            target="_blank"
            rel="noopener noreferrer"
            className="duo-btn px-2.5 py-1.5 text-[12px] no-underline"
            title="Mở Cẩm Nang Chi Tiết"
          >
            📖 Cẩm nang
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

      {/* MAIN 3-COLUMN SHELL */}
      <div className="duo-shell">
        {/* LEFT SIDEBAR */}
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
                  Trạm IELTS · Cấp {currentTier}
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
                Cẩm Nang Chi Tiết <ExternalLink className="h-3.5 w-3.5" />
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
              <span>Cách dùng trong 30s</span>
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

        {/* CENTER COLUMN */}
        <main className="duo-center-col">
          <div className="duo-center-inner">
            {safeTab === 'today' && (
              <TodayView
                onOpenSystemSection={handleOpenSystemSection}
                onPowerLoopNavigate={handlePowerLoopNavigate}
              />
            )}
            {safeTab === 'system' && (
              <SystemHubView
                section={systemSection}
                onSelectSection={setSystemSection}
              />
            )}
            {safeTab === 'library' && (
              <LibraryHubView
                section={librarySection}
                onSelectSection={setLibrarySection}
              />
            )}
            {safeTab === 'progress' && <ProgressArenaView />}
          </div>
        </main>

        {/* RIGHT RAIL */}
        <RightRail onOpenSystemSection={handleOpenSystemSection} />
      </div>

      {/* MOBILE BOTTOM NAV */}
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

      {/* FLOATING LIGHT/DARK TOGGLE */}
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

      {/* QUICK 30s GUIDE MODAL */}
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
                🧭 Cách vận hành Ascend OS v2 (30 giây)
              </h3>
              <button onClick={() => setShowGuide(false)} className="duo-btn px-3 py-1.5">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-[14.5px] text-[var(--text-main)]">
              <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <strong className="text-[var(--text-strong)]">
                  1. Vòng lặp 4 bánh răng (Sản phẩm làm gốc):
                </strong>{' '}
                Nâng <strong>Web LMS & Báo cáo Phụ huynh</strong> → Học viên học đều, phụ huynh yên
                tâm <strong>tự giới thiệu</strong> → Lấy kết quả thật quay Video qua{' '}
                <strong>TramIELTS_AutoEdit</strong> → Khách tự tìm tới nhắn Zalo → Tăng doanh thu &
                lên Cấp.
              </div>
              <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <strong className="text-[var(--text-strong)]">2. Mở mắt ra nhìn tab 🏠 Hôm nay:</strong>{' '}
                Xem <strong>Bảng Mạnh Lên</strong> biết bánh răng nào đang yếu nhất, rồi hoàn thành 4
                bước 100 điểm sáng (Web · Video · Chăm PH/Zalo · Hỗ trợ cộng đồng không spam).
              </div>
              <div className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                <strong className="text-[var(--text-strong)]">3. Mọi phần đều có giải thích chi tiết:</strong>{' '}
                Ở đầu mỗi màn hình đều có hộp xanh <em>"Hướng dẫn phần này"</em> ghi rõ nó là gì, nối
                với đâu và từng bước bấm ra sao.
              </div>
            </div>
            <button
              onClick={() => setShowGuide(false)}
              className="duo-btn duo-btn-green mt-5 w-full text-[15px]"
            >
              Đã rõ — Bắt đầu vận hành!
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
