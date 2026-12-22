import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { computePowerLoop, type PowerLoopPillar } from '../lib/engine';
import { HelpTerm } from './HelpTerm';

interface PowerLoopCardProps {
  onNavigate: (route: PowerLoopPillar['targetRoute']) => void;
}

const STATUS_STYLE = {
  green: {
    badge: '🟢 Mạnh',
    cardCls: 'border-[var(--duo-green)] bg-[var(--duo-green-bg)]',
    pillCls: 'bg-[var(--duo-green)] text-white',
    barColor: 'var(--duo-green)',
  },
  yellow: {
    badge: '🟡 Cần bù',
    cardCls: 'border-[var(--duo-amber)] bg-[var(--duo-amber-bg)]',
    pillCls: 'bg-[#D97706] text-white',
    barColor: 'var(--duo-amber)',
  },
  red: {
    badge: '🔴 Đang tắc',
    cardCls: 'border-[var(--duo-red)] bg-[var(--duo-red-bg)]',
    pillCls: 'bg-[var(--duo-red)] text-white',
    barColor: 'var(--duo-red)',
  },
} as const;

export const PowerLoopCard: React.FC<PowerLoopCardProps> = ({ onNavigate }) => {
  const {
    currentTier,
    tiers,
    gear,
    modules,
    students,
    assetGarden,
    monthlyFinance,
    seclusionActive,
  } = useGameStore();

  const curTierCfg = tiers.find((t) => t.tier === currentTier) || tiers[0];
  const latestMonth = monthlyFinance[monthlyFinance.length - 1];
  const earnedMonthly = latestMonth?.earnedRevenueVnd || 20_000_000;

  const { pillars, weakestPillar } = computePowerLoop({
    gear,
    modules,
    students,
    publishedVideos: assetGarden.publishedVideos,
    earnedRevenueMonthlyVnd: earnedMonthly,
    targetRevenueVnd: curTierCfg.target_earned_revenue_vnd,
    seclusionActive,
  });

  return (
    <div className="duo-card space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
            🔄 <HelpTerm id="power_loop">Bảng Mạnh Lên · Vòng Lặp 4 Bánh Răng</HelpTerm>
          </h2>
          <p className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
            4 mảng nối vòng khép kín: <strong>1. Web LMS tốt</strong> →{' '}
            <strong>2. Phụ huynh yên tâm & truyền miệng</strong> →{' '}
            <strong>3. Video AutoEdit kéo khách</strong> → <strong>4. Doanh thu & lên Cấp</strong>.
          </p>
        </div>
      </div>

      {/* GỢI Ý BÙ KHÂU YẾU NHẤT (Y HỆT CƠ CHẾ BẢNG MẠNH LÊN CỦA CỔ TIÊN LỘ) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--duo-blue-border)] bg-[var(--duo-blue-bg)] p-3.5">
        <div className="flex items-start gap-2.5 text-[14px] font-bold text-[var(--text-strong)]">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--duo-blue-dark)]" />
          <span>
            Khâu đang yếu nhất của hệ thống là{' '}
            <strong className="text-[var(--duo-blue-dark)]">
              {weakestPillar.shortName} ({weakestPillar.scorePct}%)
            </strong>
            . Bù khâu này trước sẽ kéo cả vòng lặp chạy nhanh hơn!
          </span>
        </div>
        <button
          onClick={() => onNavigate(weakestPillar.targetRoute)}
          className="duo-btn duo-btn-blue shrink-0 px-3.5 py-2 text-[13px]"
        >
          {weakestPillar.actionLabel} <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* 4 BÁNH RĂNG KẾT NỐI */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {pillars.map((p) => {
          const st = STATUS_STYLE[p.status];
          return (
            <button
              key={p.id}
              onClick={() => onNavigate(p.targetRoute)}
              className={`flex flex-col justify-between gap-2.5 rounded-2xl border-2 p-4 text-left transition hover:brightness-[0.98] ${st.cardCls}`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-black uppercase tracking-wide text-[var(--text-strong)]">
                    Bước {p.stepNum} / 4
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-extrabold ${st.pillCls}`}>
                    {st.badge} · {p.scorePct}%
                  </span>
                </div>

                <div className="text-[16px] font-black text-[var(--text-strong)]">{p.title}</div>
                <div className="text-[13.5px] font-bold text-[var(--text-main)]">{p.summary}</div>
              </div>

              <div className="space-y-2">
                <div className="duo-progress-track" style={{ height: 10 }}>
                  <div
                    className="duo-progress-fill"
                    style={{ width: `${Math.max(6, p.scorePct)}%`, background: st.barColor }}
                  />
                </div>
                <div className="text-[12.5px] font-semibold text-[var(--text-muted)]">
                  ↳ {p.feedsInto}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
