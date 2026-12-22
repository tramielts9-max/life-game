import React from 'react';
import { Flame, PauseCircle, PlayCircle, Trophy, AlertTriangle, RefreshCw } from 'lucide-react';
import { STATIC_PRESET, useGameStore } from '../store/useGameStore';
import {
  computeLiveSatiety,
  computeSeasonScore,
  formatVnd,
  getTodayKey,
  runConstraintDiagnostics,
} from '../lib/engine';
import { HelpTerm } from './HelpTerm';

export const RightRail: React.FC<{
  onOpenSystemSection?: (section: 'tiers' | 'loadout' | 'gear' | 'students') => void;
}> = ({ onOpenSystemSection }) => {
  const {
    currentTier,
    currentSubStage,
    currentXp,
    tiers,
    modules,
    dailyLogs,
    diceCompletedDays,
    optimalDailyTeachingCap,
    seclusionActive,
    weeklyFunnel,
    monthlyFinance,
    students,
    toggleSeclusion,
    feedModule,
    setActiveTab,
  } = useGameStore();

  const today = getTodayKey();
  const todayLog = dailyLogs[today] || {
    totalPoints: 0,
    sessions1on1: 0,
    sessionsGroup: 0,
  };

  const tierCfg = tiers.find((t) => t.tier === currentTier) || tiers[0];
  const stepTargetXp = tierCfg.xp_steps[Math.min(3, currentSubStage - 1)] || 750;
  const xpPct = Math.min(100, Math.round((currentXp / stepTargetXp) * 100));

  const latestMonth = monthlyFinance[monthlyFinance.length - 1];
  const latestWeek = weeklyFunnel[weeklyFunnel.length - 1];
  const earnedMonthly = latestMonth?.earnedRevenueVnd || 20_000_000;
  const weeklyHours = Math.max(
    8,
    students.reduce(
      (s, st) => s + (st.packageType === 'hybrid_1190k' ? 0.5 : st.sessionsPerWeek * 1.5),
      0
    )
  );
  const hourly = Math.round(earnedMonthly / (weeklyHours * 4));
  const userScore = computeSeasonScore({
    earnedRevenueMonthlyVnd: earnedMonthly,
    effectiveHourlyRateVnd: hourly,
    weeklyOtgAvg: latestWeek?.actionPoints || 300,
    lmsGreenPct: latestWeek?.lmsGreenPct || 85,
    streakDays: diceCompletedDays.length,
  });

  const sortedGhosts = STATIC_PRESET.competitive_benchmarks.vietnam_market_ghosts
    .map((g) => ({
      name: g.name,
      score: computeSeasonScore({
        earnedRevenueMonthlyVnd: g.earned_revenue_vnd,
        effectiveHourlyRateVnd: g.hourly_rate_vnd,
        weeklyOtgAvg: g.discipline_score * 0.65,
        lmsGreenPct: 85,
        streakDays: 15,
      }).totalScore,
    }))
    .filter((g) => g.score > userScore.totalScore)
    .sort((a, b) => a.score - b.score);
  const nextRival = sortedGhosts[0];

  const hungriest = modules
    .filter((m) => m.unlock_tier <= currentTier)
    .map((m) => ({ mod: m, sat: computeLiveSatiety(m, seclusionActive) }))
    .filter((x) => x.sat < 60)
    .sort((a, b) => a.sat - b.sat)[0];

  const { primaryBottleneck } = runConstraintDiagnostics(latestWeek);
  const totalSessions = todayLog.sessions1on1 + todayLog.sessionsGroup;

  return (
    <aside className="duo-right-rail">
      {/* TOP STAT CHIPS */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--duo-amber-bg)] px-3 py-1.5 text-[14px] font-extrabold text-[#B45309]">
          <Flame className="h-4 w-4 text-[#FF9600]" /> {diceCompletedDays.length} ngày
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--duo-blue-bg)] px-3 py-1.5 text-[14px] font-extrabold text-[var(--duo-blue-dark)]">
          💎 Cấp {currentTier}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--duo-green-bg)] px-3 py-1.5 font-mono text-[14px] font-extrabold text-[#2F6F00]">
          {formatVnd(earnedMonthly)}
        </span>
      </div>

      {/* CARD 1: NHỊP HÔM NAY & TẠM NGHỈ */}
      <div className="duo-rail-card space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="m-0 text-[16px] font-black text-[var(--text-strong)]">Mục tiêu hôm nay</h3>
          <span className="font-mono text-[14px] font-extrabold text-[var(--duo-green-dark)]">
            {todayLog.totalPoints}/100đ
          </span>
        </div>
        <div className="duo-progress-track">
          <div
            className="duo-progress-fill"
            style={{ width: `${Math.min(100, todayLog.totalPoints)}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[13.5px] font-bold text-[var(--text-muted)]">
          <span>Tiến độ Cấp {currentTier} (Bước {currentSubStage}/4)</span>
          <span className="font-mono text-[var(--duo-blue-dark)]">{xpPct}%</span>
        </div>
        <div className="flex items-center justify-between text-[13.5px] font-bold text-[var(--text-muted)]">
          <HelpTerm id="tai_khieu">Giới hạn ca dạy</HelpTerm>
          <span className="font-mono text-[var(--text-strong)]">
            {totalSessions}/{optimalDailyTeachingCap} ca
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleSeclusion}
            className={`duo-btn flex-1 text-[13px] ${seclusionActive ? 'duo-btn-amber' : ''}`}
          >
            {seclusionActive ? (
              <>
                <PlayCircle className="h-4 w-4" /> Đang Tạm Nghỉ (Tắt)
              </>
            ) : (
              <>
                <PauseCircle className="h-4 w-4" /> Bật Chế Độ Tạm Nghỉ
              </>
            )}
          </button>
          <HelpTerm id="be_quan" iconOnly />
        </div>
      </div>

      {/* CARD 2: VỊ THẾ THỊ TRƯỜNG */}
      <div className="duo-rail-card space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="m-0 flex items-center gap-1.5 text-[16px] font-black text-[var(--text-strong)]">
            <Trophy className="h-4 w-4 text-[#E5A400]" />{' '}
            <HelpTerm id="arena_score">Hạng {userScore.arenaRank}</HelpTerm>
          </h3>
          <span className="font-mono text-[16px] font-black text-[var(--duo-blue-dark)]">
            {userScore.totalScore}đ
          </span>
        </div>
        {nextRival ? (
          <p className="text-[13.5px] font-semibold text-[var(--text-muted)]">
            Còn <strong className="text-[var(--text-strong)]">{nextRival.score - userScore.totalScore}đ</strong>{' '}
            nữa để vượt mốc <strong className="text-[var(--text-strong)]">{nextRival.name}</strong>.
          </p>
        ) : (
          <p className="text-[13.5px] font-bold text-[var(--duo-green-dark)]">
            Bạn đang dẫn đầu toàn bộ bảng mốc thị trường!
          </p>
        )}
        <button
          onClick={() => setActiveTab('progress')}
          className="duo-btn duo-btn-blue w-full text-[13px]"
        >
          Xem Bảng Đối Chiếu & Tiền
        </button>
      </div>

      {/* CARD 3: 1 CẢNH BÁO ƯU TIÊN NHẤT */}
      {hungriest ? (
        <div className="duo-rail-card space-y-2.5 border-[var(--duo-amber)] bg-[var(--duo-amber-bg)]">
          <div className="flex items-center justify-between text-[15px] font-black text-[#92400E]">
            <span className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" /> Động cơ đang nguội ({hungriest.sat}%)
            </span>
            <HelpTerm id="module_decay" iconOnly />
          </div>
          <div className="text-[14.5px] font-extrabold text-[var(--text-strong)]">
            {hungriest.mod.name}
          </div>
          <div className="text-[12.5px] font-semibold text-[var(--text-main)]">
            {hungriest.mod.feed_action}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => feedModule(hungriest.mod.id)}
              className="duo-btn duo-btn-amber flex-1 text-[13px]"
            >
              Đã làm (+100%)
            </button>
            {onOpenSystemSection && (
              <button
                onClick={() => onOpenSystemSection('loadout')}
                className="duo-btn px-3 text-[12.5px]"
              >
                Xem
              </button>
            )}
          </div>
        </div>
      ) : primaryBottleneck && primaryBottleneck.status === 'red' ? (
        <div className="duo-rail-card space-y-2.5 border-[var(--duo-red)] bg-[var(--duo-red-bg)]">
          <div className="flex items-center justify-between text-[15px] font-black text-[var(--duo-red-dark)]">
            <span className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" /> Điểm nghẽn tuần này
            </span>
            <HelpTerm id="constraint_6" iconOnly />
          </div>
          <div className="text-[14px] font-extrabold text-[var(--text-strong)]">
            {primaryBottleneck.label} ({primaryBottleneck.valueDisplay})
          </div>
          <button
            onClick={() => setActiveTab('progress')}
            className="duo-btn duo-btn-red w-full text-[13px]"
          >
            Xem cách xử lý →
          </button>
        </div>
      ) : null}
    </aside>
  );
};
