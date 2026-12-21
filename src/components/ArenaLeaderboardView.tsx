import React, { useState } from 'react';
import {
  Trophy,
  Swords,
  Crown,
  Flame,
  Plus,
  Trash2,
  CheckCircle2,
  Radar,
  Shield,
} from 'lucide-react';
import { STATIC_PRESET, useGameStore } from '../store/useGameStore';
import { computeSeasonScore, formatVnd } from '../lib/engine';
import type { CompetitorChannel } from '../types';

const RANK_BADGE: Record<string, string> = {
  Bronze: 'border-amber-700/50 bg-amber-900/20 text-amber-500',
  Iron: 'border-slate-500/50 bg-slate-700/30 text-slate-200',
  Silver: 'border-sky-400/50 bg-sky-500/15 text-sky-200',
  Gold: 'border-amber-400/60 bg-amber-500/20 text-amber-300',
  Amethyst: 'border-violet-400/60 bg-violet-500/20 text-violet-300',
};

export const ArenaLeaderboardView: React.FC = () => {
  const {
    displayName,
    currentTier,
    activeTitle,
    seasonNumber,
    seasonXp,
    diceCompletedDays,
    weeklyFunnel,
    monthlyFinance,
    students,
    pricing,
    competitors,
    achievements,
    addCompetitor,
    deleteCompetitor,
    toggleAchievement,
    setActiveTitle,
  } = useGameStore();

  const [compName, setCompName] = useState('');
  const [compPlatform, setCompPlatform] = useState<CompetitorChannel['platform']>('TikTok');
  const [compPosts, setCompPosts] = useState(5);
  const [compFollowers, setCompFollowers] = useState('15k');
  const [compNote, setCompNote] = useState('');

  // Compute user's live competitive stats
  const latestMonth = monthlyFinance[monthlyFinance.length - 1];
  const latestWeek = weeklyFunnel[weeklyFunnel.length - 1];
  const prevWeek = weeklyFunnel.length >= 2 ? weeklyFunnel[weeklyFunnel.length - 2] : weeklyFunnel[0];

  const earnedMonthly = latestMonth?.earnedRevenueVnd || 20_000_000;
  // Approximate direct hours/month from active student sessions (~2h/session)
  const weeklyHours = Math.max(
    8,
    students.reduce((s, st) => s + (st.packageType === 'hybrid_1190k' ? 0.5 : st.sessionsPerWeek * 1.5), 0)
  );
  const effectiveHourlyVnd = Math.round(earnedMonthly / (weeklyHours * 4));
  const avgWeeklyOtg = latestWeek?.actionPoints || 300;
  const lmsGreenPct = latestWeek?.lmsGreenPct || 85;

  const userScore = computeSeasonScore({
    earnedRevenueMonthlyVnd: earnedMonthly,
    effectiveHourlyRateVnd: effectiveHourlyVnd,
    weeklyOtgAvg: avgWeeklyOtg,
    lmsGreenPct,
    streakDays: diceCompletedDays.length,
  });

  // Build Hybrid Leaderboard (User + 6 Vietnam Market Ghosts)
  const leaderboardRows = [
    ...STATIC_PRESET.competitive_benchmarks.vietnam_market_ghosts.map((g) => {
      const s = computeSeasonScore({
        earnedRevenueMonthlyVnd: g.earned_revenue_vnd,
        effectiveHourlyRateVnd: g.hourly_rate_vnd,
        weeklyOtgAvg: g.discipline_score * 0.65,
        lmsGreenPct: 85,
        streakDays: 15,
      });
      return {
        id: g.id,
        name: g.name,
        isUser: false,
        tier: g.tier,
        rankTier: g.rank_tier,
        earnedVnd: g.earned_revenue_vnd,
        hourlyVnd: g.hourly_rate_vnd,
        score: s.totalScore,
        note: g.note,
      };
    }),
    {
      id: 'USER_SELF',
      name: `${displayName} (BẠN)`,
      isUser: true,
      tier: currentTier,
      rankTier: userScore.arenaRank,
      earnedVnd: earnedMonthly,
      hourlyVnd: effectiveHourlyVnd,
      score: userScore.totalScore,
      note: `${activeTitle} · ${students.length} HV (${formatVnd(pricing.core1on1Vnd)}/ca)`,
    },
  ].sort((a, b) => b.score - a.score);

  const userRankIdx = leaderboardRows.findIndex((r) => r.isUser);
  const nextRival = userRankIdx > 0 ? leaderboardRows[userRankIdx - 1] : null;
  const seasonLevel = Math.min(40, Math.floor(seasonXp / 150) + 1);
  const seasonLevelPct = Math.round(((seasonXp % 150) / 150) * 100);

  return (
    <div className="space-y-6">
      {/* SEASON SCORE BREAKDOWN */}
      <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#161327] via-[#111520] to-[#0b0f18] p-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full border px-3 py-0.5 font-mono text-xs font-bold uppercase ${
                  RANK_BADGE[userScore.arenaRank]
                }`}
              >
                RANK: {userScore.arenaRank}
              </span>
              <span className="font-mono text-xs text-slate-400">
                Mùa {seasonNumber} (21 ngày) · Lv.{seasonLevel}/40
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-extrabold text-white">
              Ascend Power Score:{' '}
              <span className="font-mono text-cyan-300">{userScore.totalScore}</span>
            </h2>
            {nextRival && (
              <p className="mt-1 text-xs text-slate-300">
                Còn thiếu{' '}
                <strong className="font-mono text-amber-300">
                  {nextRival.score - userScore.totalScore} điểm
                </strong>{' '}
                để vượt qua đối thủ xếp ngay trên: <strong>{nextRival.name}</strong>!
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl border border-slate-800 bg-[#0b0f18] px-3 py-2">
              <div className="text-[10px] uppercase text-slate-500">40% Doanh thu</div>
              <div className="font-mono text-base font-bold text-emerald-300">
                {userScore.revenueComponent}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0b0f18] px-3 py-2">
              <div className="text-[10px] uppercase text-slate-500">30% Đòn bẩy/h</div>
              <div className="font-mono text-base font-bold text-cyan-300">
                {userScore.leverageComponent}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0b0f18] px-3 py-2">
              <div className="text-[10px] uppercase text-slate-500">30% Kỷ luật</div>
              <div className="font-mono text-base font-bold text-violet-300">
                {userScore.healthComponent}
              </div>
            </div>
          </div>
        </div>

        {/* 40-LEVEL SEASON PASS BAR */}
        <div className="mt-4">
          <div className="mb-1 flex justify-between font-mono text-[11px] text-slate-400">
            <span>Thẻ Tu Hành Mùa {seasonNumber} — Cấp {seasonLevel} / 40</span>
            <span>{seasonXp} Season XP</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
              style={{ width: `${seasonLevelPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* HYBRID LEADERBOARD */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">
              Hybrid Leaderboard (Public + 6 Mốc Thị Trường Việt Nam)
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            Vượt từng mốc thực tế · Không phụ thuộc số lượng người chơi online
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {leaderboardRows.map((row, idx) => (
            <div
              key={row.id}
              className={`flex flex-col justify-between gap-2 rounded-xl border px-4 py-3 sm:flex-row sm:items-center ${
                row.isUser
                  ? 'border-cyan-400 bg-cyan-500/15 shadow-md shadow-cyan-500/10'
                  : 'border-slate-800 bg-[#0b0f18]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-extrabold ${
                    idx === 0
                      ? 'bg-amber-400 text-slate-950'
                      : idx === 1
                      ? 'bg-slate-300 text-slate-950'
                      : idx === 2
                      ? 'bg-amber-700 text-white'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  #{idx + 1}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-sm font-bold ${row.isUser ? 'text-cyan-200' : 'text-white'}`}>
                      {row.name}
                    </span>
                    <span
                      className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        RANK_BADGE[row.rankTier] || RANK_BADGE.Bronze
                      }`}
                    >
                      {row.rankTier} · T{row.tier}
                    </span>
                  </div>
                  <div className="text-xs text-slate-400">{row.note}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 font-mono text-xs">
                <div className="text-right">
                  <div className="text-emerald-300 font-bold">{formatVnd(row.earnedVnd)}/th</div>
                  <div className="text-slate-500">{formatVnd(row.hourlyVnd)}/giờ</div>
                </div>
                <div className="rounded-lg border border-slate-700 bg-[#111520] px-3 py-1.5 text-sm font-extrabold text-white">
                  {row.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SHADOW ARENA + COMPETITOR RADAR */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* SHADOW ARENA */}
        <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
          <div className="flex items-center gap-2">
            <Swords className="h-5 w-5 text-rose-400" />
            <h3 className="text-base font-bold text-white">
              Lôi Đài Bóng — Đấu Tuần Với Chính Mình Tuần Trước
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Thua không mất gì, thắng cộng chuỗi <em>Phá Ảnh Khách</em>. Cập nhật tự động khi bạn
            nhập tuần mới ở tab Diagnostics.
          </p>

          <div className="mt-4 space-y-2.5">
            {[
              {
                label: 'Điểm Open To Goal',
                now: latestWeek?.actionPoints || 0,
                prev: prevWeek?.actionPoints || 0,
                suffix: 'đ',
              },
              {
                label: 'Engaged Leads',
                now: latestWeek?.engagedLeads || 0,
                prev: prevWeek?.engagedLeads || 0,
                suffix: ' lượt',
              },
              {
                label: 'Học viên chốt mới',
                now: latestWeek?.closes || 0,
                prev: prevWeek?.closes || 0,
                suffix: ' bạn',
              },
              {
                label: 'Tỷ lệ Cờ Xanh LMS',
                now: latestWeek?.lmsGreenPct || 0,
                prev: prevWeek?.lmsGreenPct || 0,
                suffix: '%',
              },
            ].map((m) => {
              const win = m.now >= m.prev;
              return (
                <div
                  key={m.label}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0b0f18] px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-slate-300">{m.label}</span>
                  <div className="flex items-center gap-3 font-mono">
                    <span className="text-slate-500">
                      Bóng: {m.prev}
                      {m.suffix}
                    </span>
                    <span className={`font-bold ${win ? 'text-emerald-300' : 'text-rose-400'}`}>
                      Bạn: {m.now}
                      {m.suffix} {win ? '▲' : '▼'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* COMPETITOR CONTENT RADAR */}
        <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
          <div className="flex items-center gap-2">
            <Radar className="h-5 w-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">
              Sổ Thú Vương — Competitor Radar (MXH)
            </h3>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Dùng Threads / FB / TikTok đúng cách: soi chỉ số công khai (tần suất ra bài/tuần) để
            đua kỷ luật, không so thu nhập flex ảo.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!compName.trim()) return;
              addCompetitor({
                name: compName.trim(),
                platform: compPlatform,
                weeklyPosts: compPosts,
                followers: compFollowers,
                edgeNote: compNote,
              });
              setCompName('');
              setCompNote('');
            }}
            className="mt-3 grid grid-cols-2 gap-2"
          >
            <input
              value={compName}
              onChange={(e) => setCompName(e.target.value)}
              placeholder="Tên kênh / GV đối thủ..."
              className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 text-xs text-white"
            />
            <div className="flex gap-1.5">
              <select
                value={compPlatform}
                onChange={(e) => setCompPlatform(e.target.value as CompetitorChannel['platform'])}
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2 py-1.5 text-xs text-white"
              >
                <option value="TikTok">TikTok</option>
                <option value="Facebook">Facebook</option>
                <option value="YouTube">YouTube</option>
                <option value="Threads">Threads</option>
              </select>
              <input
                type="number"
                value={compPosts}
                onChange={(e) => setCompPosts(Number(e.target.value))}
                className="w-16 rounded-lg border border-slate-700 bg-[#0b0f18] px-2 py-1.5 font-mono text-xs text-white"
                title="Số bài/tuần"
              />
              <button
                type="submit"
                className="rounded-lg bg-cyan-500 px-2.5 py-1.5 text-xs font-bold text-slate-950"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          <div className="mt-3 space-y-2">
            {competitors.map((c) => (
              <div
                key={c.id}
                className="flex items-start justify-between gap-2 rounded-xl border border-slate-800 bg-[#0b0f18] p-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{c.name}</span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                      {c.platform} · {c.weeklyPosts} bài/tuần
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-slate-400">{c.edgeNote}</p>
                </div>
                <button
                  onClick={() => deleteCompetitor(c.id)}
                  className="p-1 text-slate-600 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ACHIEVEMENTS & TITLES HALL */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
        <div className="flex items-center gap-2">
          <Crown className="h-5 w-5 text-amber-400" />
          <h3 className="text-base font-bold text-white">
            Sổ Thành Tựu & Danh Hiệu Cày ({achievements.filter((a) => a.unlocked).length}/
            {achievements.length})
          </h3>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {achievements.map((a) => (
            <div
              key={a.id}
              className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 ${
                a.unlocked
                  ? 'border-amber-500/40 bg-amber-500/10'
                  : 'border-slate-800 bg-[#0b0f18]'
              }`}
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white">{a.title}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                    Tier {a.tier}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-400">{a.condition}</p>
                <p className="mt-1 font-mono text-[11px] text-emerald-400">Thưởng: {a.bonus}</p>
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => toggleAchievement(a.id)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold ${
                    a.unlocked
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'border border-slate-700 bg-slate-800 text-slate-300 hover:border-amber-500/50'
                  }`}
                >
                  {a.unlocked ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Đạt
                    </>
                  ) : (
                    <>
                      <Flame className="h-3.5 w-3.5" /> Mở khóa
                    </>
                  )}
                </button>
                {a.unlocked && (
                  <button
                    onClick={() => setActiveTitle(a.title)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                      activeTitle === a.title
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-800 text-amber-300 hover:bg-slate-700'
                    }`}
                  >
                    {activeTitle === a.title ? 'Đang đeo' : 'Đeo'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
