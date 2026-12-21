import React, { useState } from 'react';
import {
  Flame,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  Circle,
  PauseCircle,
  PlayCircle,
  Calendar,
  Plus,
  Minus,
  Zap,
  AlertTriangle,
  ArrowRight,
  Award,
} from 'lucide-react';
import { STATIC_PRESET, useGameStore } from '../store/useGameStore';
import {
  computeLiveSatiety,
  formatVnd,
  formatVndFull,
  getDisciplineRank,
  getModuleHealthState,
  getTodayKey,
} from '../lib/engine';

const SUB_STAGE_NAMES = ['Sơ giai (Early)', 'Trung giai (Mid)', 'Cao giai (High)', 'Đỉnh phong (Peak)'];

export const CommandCenter: React.FC = () => {
  const {
    displayName,
    mainDiscipline,
    activeTitle,
    currentTier,
    currentSubStage,
    currentXp,
    disciplineXp,
    seasonNumber,
    seasonXp,
    optimalDailyTeachingCap,
    seclusionActive,
    tiers,
    modules,
    dailyLogs,
    diceCompletedDays,
    pricing,
    toggleSeclusion,
    toggleOtgBlock,
    logTeachingSession,
    toggleDiceDay,
    feedModule,
    setActiveTab,
  } = useGameStore();

  const [groupSize, setGroupSize] = useState(2);

  const today = getTodayKey();
  const todayLog = dailyLogs[today] || {
    date: today,
    completedOtgIds: [],
    totalPoints: 0,
    sessions1on1: 0,
    sessionsGroup: 0,
    groupStudentsTotal: 0,
    seclusionActive,
  };

  const tierCfg = tiers.find((t) => t.tier === currentTier) || tiers[0];
  const stepTargetXp = tierCfg.xp_steps[Math.min(3, currentSubStage - 1)] || 750;
  const xpPct = Math.min(100, Math.round((currentXp / stepTargetXp) * 100));
  const discRank = getDisciplineRank(disciplineXp, currentTier);
  const seasonLevel = Math.min(40, Math.floor(seasonXp / 150) + 1);

  const dow = new Date().getDay();
  const dayTheme =
    STATIC_PRESET.weekly_day_themes.find((d) => d.day === dow) || STATIC_PRESET.weekly_day_themes[0];

  const totalSessionsToday = todayLog.sessions1on1 + todayLog.sessionsGroup;
  const isOverCap = totalSessionsToday > optimalDailyTeachingCap;
  const todayEarnedVnd =
    todayLog.sessions1on1 * pricing.core1on1Vnd +
    todayLog.groupStudentsTotal * pricing.group2to4Vnd;

  // Hungry / Danger modules
  const activeModules = modules.filter((m) => m.unlock_tier <= currentTier);
  const hungryModules = activeModules
    .map((m) => {
      const sat = computeLiveSatiety(m, seclusionActive);
      return { mod: m, sat, health: getModuleHealthState(sat) };
    })
    .filter((x) => x.sat < 60)
    .sort((a, b) => a.sat - b.sat);

  // Breakthrough progress
  const btMats = tierCfg.breakthrough_to_next.required_materials;
  const btDone = btMats.filter((m) => m.done).length;
  const btPct = btMats.length ? Math.round((btDone / btMats.length) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* HERO CHARACTER HUD */}
      <div className="rounded-2xl border border-slate-800/80 bg-gradient-to-br from-[#121826] via-[#0f1420] to-[#0b0f18] p-5 shadow-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan-300">
                TIER {currentTier} · {tierCfg.name.toUpperCase()}
              </span>
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-xs text-violet-300">
                {SUB_STAGE_NAMES[currentSubStage - 1]}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-xs text-amber-300">
                <Award className="h-3.5 w-3.5" />
                {activeTitle}
              </span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">{displayName}</h1>
            <p className="text-sm text-slate-400">
              Main Track: <span className="font-medium text-slate-200">{mainDiscipline}</span> · Bậc{' '}
              <span className="font-semibold text-cyan-300">{discRank.name}</span> (+
              {discRank.bonusPct}% hiệu suất)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-slate-800 bg-[#0a0d14] px-4 py-2.5">
              <div className="text-[11px] uppercase tracking-wider text-slate-500">Mùa {seasonNumber} (21 ngày)</div>
              <div className="font-mono text-lg font-bold text-violet-300">
                Lv.{seasonLevel} <span className="text-xs font-normal text-slate-500">/ 40</span>
              </div>
            </div>

            <button
              onClick={toggleSeclusion}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                seclusionActive
                  ? 'border-amber-500/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
                  : 'border-slate-700 bg-slate-800/70 text-slate-200 hover:border-cyan-500/50 hover:text-white'
              }`}
              title="Bật chế độ Bế Quan khi nghỉ sáng CN, thi Đại học hoặc ốm để đóng băng Suy Hao Module"
            >
              {seclusionActive ? (
                <>
                  <PlayCircle className="h-4 w-4 text-amber-300" />
                  Đang Bế Quan (Đóng băng Decay)
                </>
              ) : (
                <>
                  <PauseCircle className="h-4 w-4 text-cyan-400" />
                  Chế độ Bế Quan
                </>
              )}
            </button>
          </div>
        </div>

        {/* XP PROGRESS BAR */}
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-300">
              Execution XP ({SUB_STAGE_NAMES[currentSubStage - 1]})
            </span>
            <span className="font-mono text-cyan-300">
              {currentXp.toLocaleString()} / {stepTargetXp.toLocaleString()} XP ({xpPct}%)
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-500 via-sky-400 to-violet-500 transition-all duration-500"
              style={{ width: `${xpPct}%` }}
            />
          </div>
          {currentSubStage === 4 && currentXp >= stepTargetXp && (
            <div className="mt-2 flex items-center justify-between rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs text-violet-200">
              <span>
                Đã đầy thanh XP Đỉnh phong Tier {currentTier}! Hoàn thành Nguyên liệu Đột phá để lên
                Tier {currentTier + 1}.
              </span>
              <button
                onClick={() => setActiveTab('ascension')}
                className="inline-flex items-center gap-1 font-semibold text-violet-300 hover:text-white"
              >
                Mở Bảng Đột Phá <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* DAY THEME + ALERTS */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-4 lg:col-span-2">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-cyan-500/15 p-2 text-cyan-300">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Lệ Ngày Hôm Nay (+{dayTheme.xp_bonus_pct}% XP)
                </span>
                <span className="font-mono text-xs text-slate-500">{today}</span>
              </div>
              <div className="mt-0.5 text-base font-bold text-white">{dayTheme.name}</div>
              <p className="mt-1 text-sm text-slate-300">{dayTheme.bonus_focus}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#111520] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Đột phá Tier {currentTier} → {Math.min(5, currentTier + 1)}
            </span>
            <span className="font-mono text-xs font-bold text-emerald-400">
              {btDone}/{btMats.length} ({btPct}%)
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all"
              style={{ width: `${btPct}%` }}
            />
          </div>
          <p className="mt-2 line-clamp-2 text-xs text-slate-400">
            {tierCfg.breakthrough_to_next.title}
          </p>
          <button
            onClick={() => setActiveTab('ascension')}
            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Xem & chỉnh sửa nguyên liệu <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* MAIN GRID: OPEN TO GOAL + TEACHING CAP */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT 7 COLS: 100-POINT OPEN TO GOAL */}
        <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 text-orange-400" />
                <h2 className="text-lg font-bold text-white">Open To Goal — 100 Điểm / Ngày</h2>
              </div>
              <p className="mt-0.5 text-xs text-slate-400">
                Khung khóa cứng: <span className="font-mono text-rose-300">09:00 – 10:30 (T2→T7)</span>{' '}
                · Chưa đủ 100đ chưa mở việc phụ!
              </p>
            </div>
            <div className="text-right">
              <div className="font-mono text-2xl font-extrabold text-cyan-300">
                {todayLog.totalPoints}
                <span className="text-sm font-normal text-slate-500"> / 100đ</span>
              </div>
            </div>
          </div>

          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                todayLog.totalPoints >= 100
                  ? 'bg-gradient-to-r from-emerald-500 to-cyan-400'
                  : 'bg-gradient-to-r from-orange-500 to-amber-400'
              }`}
              style={{ width: `${Math.min(100, todayLog.totalPoints)}%` }}
            />
          </div>

          <div className="mt-4 space-y-2.5">
            {STATIC_PRESET.daily_open_to_goal.blocks.map((block) => {
              const checked = todayLog.completedOtgIds.includes(block.id);
              const linkedMod = modules.find((m) => m.id === block.feeds_module);
              return (
                <button
                  key={block.id}
                  onClick={() => toggleOtgBlock(block.id)}
                  className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                    checked
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-slate-800 bg-[#0b0f18] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {checked ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-600" />
                    )}
                    <div>
                      <div
                        className={`text-sm font-semibold ${
                          checked ? 'text-emerald-200 line-through' : 'text-slate-100'
                        }`}
                      >
                        {block.label}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-400">{block.detail}</div>
                      {linkedMod && (
                        <div className="mt-1 inline-flex items-center gap-1 rounded bg-slate-800/80 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                          <Zap className="h-2.5 w-2.5" /> Nuôi: {linkedMod.name}
                        </div>
                      )}
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${
                      checked
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'bg-slate-800 text-amber-300'
                    }`}
                  >
                    +{block.points}đ
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT 5 COLS: TẢI KHIẾU (TEACHING CAP) + HUNGRY MODULES */}
        <div className="space-y-6 lg:col-span-5">
          {/* TẢI KHIẾU */}
          <div
            className={`rounded-2xl border p-5 ${
              isOverCap
                ? 'border-rose-500/50 bg-rose-950/20'
                : 'border-slate-800 bg-[#111520]'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-cyan-400" />
                <h2 className="text-base font-bold text-white">Tải Khiếu — Ca Dạy Hôm Nay</h2>
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold ${
                  isOverCap
                    ? 'bg-rose-500/20 text-rose-300'
                    : 'bg-emerald-500/15 text-emerald-300'
                }`}
              >
                {totalSessionsToday} / {optimalDailyTeachingCap} ca tối ưu
              </span>
            </div>

            {isOverCap && (
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 p-2.5 text-xs text-rose-200">
                <AlertTriangle className="h-4 w-4 shrink-0 text-rose-400" />
                Quá tải khiếu (&gt;{optimalDailyTeachingCap} ca/ngày)! Nguy cơ burnout và tụt năng
                lượng quay video/tư vấn.
              </div>
            )}

            <div className="mt-4 space-y-3">
              {/* 1-1 Session */}
              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0b0f18] px-3.5 py-2.5">
                <div>
                  <div className="text-sm font-semibold text-white">Ca 1-1 Online / Trực tiếp</div>
                  <div className="font-mono text-xs text-slate-400">
                    {formatVnd(pricing.core1on1Vnd)} / ca 2h
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => logTeachingSession('1on1', -1)}
                    className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center font-mono text-base font-bold text-white">
                    {todayLog.sessions1on1}
                  </span>
                  <button
                    onClick={() => logTeachingSession('1on1', 1)}
                    className="rounded-lg border border-cyan-500/40 bg-cyan-500/15 p-1.5 text-cyan-300 hover:bg-cyan-500/25"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Group Session */}
              <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0b0f18] px-3.5 py-2.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">Ca Nhóm (2–4 bạn)</span>
                    <select
                      value={groupSize}
                      onChange={(e) => setGroupSize(Number(e.target.value))}
                      className="rounded border border-slate-700 bg-slate-900 px-1.5 py-0.5 font-mono text-[11px] text-cyan-300"
                    >
                      <option value={2}>2 bạn</option>
                      <option value={3}>3 bạn</option>
                      <option value={4}>4 bạn</option>
                    </select>
                  </div>
                  <div className="font-mono text-xs text-slate-400">
                    {formatVnd(pricing.group2to4Vnd * groupSize)} / ca ({groupSize} ×{' '}
                    {formatVnd(pricing.group2to4Vnd)})
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => logTeachingSession('group', -1, groupSize)}
                    className="rounded-lg border border-slate-700 bg-slate-800 p-1.5 text-slate-300 hover:bg-slate-700"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center font-mono text-base font-bold text-white">
                    {todayLog.sessionsGroup}
                  </span>
                  <button
                    onClick={() => logTeachingSession('group', 1, groupSize)}
                    className="rounded-lg border border-emerald-500/40 bg-emerald-500/15 p-1.5 text-emerald-300 hover:bg-emerald-500/25"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5">
                <span className="text-xs font-medium text-emerald-200">
                  Doanh Thu Thực Dạy Hôm Nay (Earned)
                </span>
                <span className="font-mono text-base font-bold text-emerald-300">
                  {formatVndFull(todayEarnedVnd)}
                </span>
              </div>
            </div>
          </div>

          {/* HUNGRY MODULES RADAR */}
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-5 w-5 text-amber-400" />
                <h2 className="text-base font-bold text-white">Cảnh Báo Module Đói</h2>
              </div>
              <button
                onClick={() => setActiveTab('loadout')}
                className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
              >
                Mở Loadout →
              </button>
            </div>
            {hungryModules.length === 0 ? (
              <p className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3 text-xs text-emerald-300">
                Toàn bộ Module đang lắp đều No (≥60%). Hệ thống đang vận hành ở 100% hiệu suất!
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {hungryModules.slice(0, 4).map(({ mod, sat, health }) => (
                  <div
                    key={mod.id}
                    className="flex items-center justify-between rounded-xl border border-amber-500/25 bg-amber-500/5 px-3 py-2"
                  >
                    <div>
                      <div className="text-xs font-bold text-slate-100">{mod.name}</div>
                      <div className="font-mono text-[11px] text-amber-300">
                        Độ no: {sat}% · {health.label}
                      </div>
                    </div>
                    <button
                      onClick={() => feedModule(mod.id)}
                      className="rounded-lg bg-amber-500/20 px-2.5 py-1 text-xs font-semibold text-amber-200 hover:bg-amber-500/30"
                    >
                      Cho ăn
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 100-DAY DICE GRID (CHƯƠNG 11) */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">
              Bảng 100 Ô Xúc Xắc (Chiến dịch 100 Ngày · 20tr → 60tr/tháng)
            </h2>
            <p className="text-xs text-slate-400">
              Luật bất di bất dịch (Ch.11): Không bao giờ để 2 ngày liên tiếp bị trống màu! Bấm vào
              ô để đánh dấu tay hoặc tự tô khi đạt 100đ Open To Goal.
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono text-sm">
            <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-bold text-emerald-300">
              {diceCompletedDays.length} / 100 ngày
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-10 gap-1.5 sm:grid-cols-20">
          {Array.from({ length: 100 }).map((_, idx) => {
            const key = `day_${idx + 1}`;
            const isFilled =
              diceCompletedDays.includes(key) || idx < diceCompletedDays.filter((k) => !k.startsWith('day_')).length;
            const sprintColor =
              idx < 14
                ? 'border-cyan-500/30'
                : idx < 45
                ? 'border-sky-500/30'
                : idx < 75
                ? 'border-violet-500/30'
                : 'border-amber-500/30';
            return (
              <button
                key={idx}
                onClick={() => toggleDiceDay(idx)}
                title={`Ngày ${idx + 1} (${
                  idx < 14
                    ? 'Chặng 1: Bệ phóng'
                    : idx < 45
                    ? 'Chặng 2: Cỗ máy 0đ'
                    : idx < 75
                    ? 'Chặng 3: Affiliates & Referral'
                    : 'Chặng 4: Tối ưu 60tr+'
                })`}
                className={`flex h-8 items-center justify-center rounded-md border font-mono text-[11px] font-semibold transition ${
                  isFilled
                    ? 'border-emerald-400 bg-emerald-500/80 text-slate-950 shadow-sm shadow-emerald-500/30'
                    : `${sprintColor} bg-[#0b0f18] text-slate-500 hover:border-slate-500 hover:text-slate-200`
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-slate-400">
          <span>
            <strong className="text-cyan-400">1–14:</strong> Chặng 1 (Bệ phóng & Tệp ấm)
          </span>
          <span>
            <strong className="text-sky-400">15–45:</strong> Chặng 2 (Cỗ máy 0đ & 10 Video)
          </span>
          <span>
            <strong className="text-violet-400">46–75:</strong> Chặng 3 (Affiliates & Referral)
          </span>
          <span>
            <strong className="text-amber-400">76–100:</strong> Chặng 4 (Tối ưu & 60tr+)
          </span>
        </div>
      </div>
    </div>
  );
};
