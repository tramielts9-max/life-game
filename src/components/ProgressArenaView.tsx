import React, { useState } from 'react';
import {
  Trophy,
  Swords,
  AlertTriangle,
  Lock,
  Plus,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  Save,
  Copy,
  Check,
} from 'lucide-react';
import { STATIC_PRESET, useGameStore } from '../store/useGameStore';
import {
  computeFinanceSummary,
  computeSeasonScore,
  formatVnd,
  formatVndFull,
  runConstraintDiagnostics,
} from '../lib/engine';
import type { CompetitorChannel, WeeklyFunnelRow } from '../types';
import { HelpTerm } from './HelpTerm';

const SUPABASE_SQL = `create table if not exists public.ascend_profiles (
  id uuid primary key default gen_random_uuid(),
  handle text unique not null,
  display_name text not null,
  main_discipline text not null,
  current_tier int not null default 1,
  earned_revenue_vnd bigint not null default 0,
  hourly_rate_vnd bigint not null default 0,
  season_score int not null default 0,
  arena_rank text not null default 'Bronze',
  state_json jsonb,
  updated_at timestamptz not null default now()
);`;

export const ProgressArenaView: React.FC = () => {
  const store = useGameStore();
  const [seg, setSeg] = useState<'arena' | 'finance' | 'config'>('arena');

  // Weekly Funnel form
  const [wkOtg, setWkOtg] = useState(550);
  const [wkLeads, setWkLeads] = useState(10);
  const [wkQual, setWkQual] = useState(5);
  const [wkTests, setWkTests] = useState(4);
  const [wkShows, setWkShows] = useState(3);
  const [wkCloses, setWkCloses] = useState(1);
  const [wkLms, setWkLms] = useState(88);
  const [wkCash, setWkCash] = useState(6800000);
  const [wkEarned, setWkEarned] = useState(6000000);

  // Competitor form
  const [cName, setCName] = useState('');
  const [cPlat, setCPlat] = useState<CompetitorChannel['platform']>('TikTok');
  const [cPosts, setCPosts] = useState(5);

  // Config state
  const [nameInput, setNameInput] = useState(store.displayName);
  const [p1on1, setP1on1] = useState(store.pricing.core1on1Vnd);
  const [pGroup, setPGroup] = useState(store.pricing.group2to4Vnd);
  const [pHybrid, setPHybrid] = useState(store.pricing.hybrid4wVnd);
  const [importJson, setImportJson] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [copiedSql, setCopiedSql] = useState(false);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const latestWeek = store.weeklyFunnel[store.weeklyFunnel.length - 1];
  const prevWeek =
    store.weeklyFunnel.length >= 2
      ? store.weeklyFunnel[store.weeklyFunnel.length - 2]
      : store.weeklyFunnel[0];
  const latestMonth = store.monthlyFinance[store.monthlyFinance.length - 1];
  const fin = computeFinanceSummary(store.monthlyFinance);
  const { checks, primaryBottleneck } = runConstraintDiagnostics(latestWeek);

  const earnedMonthly = latestMonth?.earnedRevenueVnd || 20_000_000;
  const weeklyHours = Math.max(
    8,
    store.students.reduce(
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
    streakDays: store.diceCompletedDays.length,
  });

  const rows = [
    ...STATIC_PRESET.competitive_benchmarks.vietnam_market_ghosts.map((g) => ({
      id: g.id,
      name: g.name,
      isUser: false,
      rank: g.rank_tier,
      earned: g.earned_revenue_vnd,
      hourly: g.hourly_rate_vnd,
      score: computeSeasonScore({
        earnedRevenueMonthlyVnd: g.earned_revenue_vnd,
        effectiveHourlyRateVnd: g.hourly_rate_vnd,
        weeklyOtgAvg: g.discipline_score * 0.65,
        lmsGreenPct: 85,
        streakDays: 15,
      }).totalScore,
      note: g.note,
    })),
    {
      id: 'USER',
      name: `${store.displayName} (BẠN)`,
      isUser: true,
      rank: userScore.arenaRank,
      earned: earnedMonthly,
      hourly,
      score: userScore.totalScore,
      note: `${store.activeTitle} · ${store.students.length} HV`,
    },
  ].sort((a, b) => b.score - a.score);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="m-0 text-[24px] font-black text-[var(--text-strong)]">
          📊 Đấu Hạng, Tài Chính & Cài Đặt
        </h1>
        <p className="mt-1 text-[15px] font-semibold text-[var(--text-muted)]">
          Chọn 1 góc nhìn bên dưới để soi thứ hạng thị trường, chẩn đoán phễu Thứ Hai hoặc sao lưu.
        </p>
      </div>

      {toast && (
        <div className="rounded-2xl border-2 border-[var(--duo-green)] bg-[var(--duo-green-bg)] px-4 py-3 text-[15px] font-extrabold text-[var(--duo-green-dark)]">
          ✓ {toast}
        </div>
      )}

      {/* CLEAN 3-OPTION SEGMENTED SWITCH (Y HỆT IELTS-TEST12) */}
      <div className="duo-segmented">
        <button
          onClick={() => setSeg('arena')}
          className={`duo-seg-btn ${seg === 'arena' ? 'active' : ''}`}
        >
          🏆 Đấu Hạng & Lôi Đài
        </button>
        <button
          onClick={() => setSeg('finance')}
          className={`duo-seg-btn ${seg === 'finance' ? 'active' : ''}`}
        >
          🩺 Chẩn Đoán & Tiền
        </button>
        <button
          onClick={() => setSeg('config')}
          className={`duo-seg-btn ${seg === 'config' ? 'active' : ''}`}
        >
          ⚙️ Cài Đặt & Sao Lưu
        </button>
      </div>

      {/* SEGMENT 1: ARENA & HYBRID LEADERBOARD */}
      {seg === 'arena' && (
        <div className="space-y-6">
          <div className="duo-card space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="m-0 flex items-center gap-2 text-[19px] font-black text-[var(--text-strong)]">
                <Trophy className="h-5 w-5 text-[#E5A400]" />{' '}
                <HelpTerm id="arena_score">Bảng Xếp Hạng Thị Trường VN</HelpTerm>
              </h2>
              <span className="rounded-xl bg-[var(--duo-blue-bg)] px-3 py-1 font-mono text-[14px] font-extrabold text-[var(--duo-blue-dark)]">
                Điểm của bạn: {userScore.totalScore} ({userScore.arenaRank})
              </span>
            </div>

            <div className="space-y-2.5">
              {rows.map((r, idx) => (
                <div
                  key={r.id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 p-4 ${
                    r.isUser
                      ? 'border-[var(--duo-blue)] bg-[var(--duo-blue-bg)]'
                      : 'border-[var(--border)] bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-card)] font-mono text-[15px] font-black text-[var(--text-strong)]">
                      #{idx + 1}
                    </span>
                    <div>
                      <div className="text-[16px] font-black text-[var(--text-strong)]">
                        {r.name}
                      </div>
                      <div className="text-[13.5px] font-semibold text-[var(--text-muted)]">
                        {r.note}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 font-mono">
                    <div className="text-right">
                      <div className="text-[15px] font-black text-[var(--duo-green-dark)]">
                        {formatVnd(r.earned)}/th
                      </div>
                      <div className="text-[12.5px] font-bold text-[var(--text-muted)]">
                        {formatVnd(r.hourly)}/giờ
                      </div>
                    </div>
                    <span className="rounded-xl border-2 border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 text-[16px] font-black text-[var(--text-strong)]">
                      {r.score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SHADOW ARENA */}
          <div className="duo-card space-y-3">
            <h3 className="m-0 flex items-center gap-2 text-[18px] font-black text-[var(--text-strong)]">
              <Swords className="h-5 w-5 text-[var(--duo-red)]" />{' '}
              <HelpTerm id="shadow_arena">Lôi Đài Bóng (Đấu Chính Mình Tuần Trước)</HelpTerm>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { label: 'Điểm Open To Goal', now: latestWeek?.actionPoints || 0, prev: prevWeek?.actionPoints || 0, u: 'đ' },
                { label: 'Engaged Leads', now: latestWeek?.engagedLeads || 0, prev: prevWeek?.engagedLeads || 0, u: '' },
                { label: 'Học viên chốt mới', now: latestWeek?.closes || 0, prev: prevWeek?.closes || 0, u: ' HV' },
                { label: 'Cờ Xanh LMS', now: latestWeek?.lmsGreenPct || 0, prev: prevWeek?.lmsGreenPct || 0, u: '%' },
              ].map((m) => (
                <div
                  key={m.label}
                  className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4"
                >
                  <span className="text-[14.5px] font-bold text-[var(--text-strong)]">{m.label}</span>
                  <span
                    className={`font-mono text-[15px] font-black ${
                      m.now >= m.prev ? 'text-[var(--duo-green-dark)]' : 'text-[var(--duo-red-dark)]'
                    }`}
                  >
                    {m.now}
                    {m.u} <span className="text-[13px] font-semibold text-[var(--text-muted)]">(vs {m.prev})</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* COMPETITOR RADAR + ACHIEVEMENTS */}
          <div className="duo-card space-y-4">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              🎯 <HelpTerm id="competitor_radar">Sổ Đối Thủ MXH (Đua Tần Suất Ra Bài)</HelpTerm>
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!cName.trim()) return;
                store.addCompetitor({
                  name: cName.trim(),
                  platform: cPlat,
                  weeklyPosts: cPosts,
                  followers: '',
                  edgeNote: '',
                });
                setCName('');
              }}
              className="flex flex-wrap gap-2"
            >
              <input
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="Tên kênh đối thủ..."
                className="duo-input flex-1 min-w-[180px]"
              />
              <select
                value={cPlat}
                onChange={(e) => setCPlat(e.target.value as CompetitorChannel['platform'])}
                className="duo-input max-w-[130px]"
              >
                <option value="TikTok">TikTok</option>
                <option value="Facebook">Facebook</option>
                <option value="YouTube">YouTube</option>
                <option value="Threads">Threads</option>
              </select>
              <input
                type="number"
                value={cPosts}
                onChange={(e) => setCPosts(Number(e.target.value))}
                className="duo-input max-w-[85px]"
                title="Bài/tuần"
              />
              <button type="submit" className="duo-btn duo-btn-blue">
                <Plus className="h-4 w-4" /> Thêm
              </button>
            </form>
            <div className="space-y-2.5">
              {store.competitors.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
                >
                  <div>
                    <div className="text-[15.5px] font-extrabold text-[var(--text-strong)]">
                      {c.name}{' '}
                      <span className="text-[13px] font-bold text-[var(--duo-blue-dark)]">
                        · {c.platform} ({c.weeklyPosts} bài/tuần)
                      </span>
                    </div>
                    {c.edgeNote && (
                      <div className="text-[13.5px] text-[var(--text-muted)]">{c.edgeNote}</div>
                    )}
                  </div>
                  <button
                    onClick={() => store.deleteCompetitor(c.id)}
                    className="p-1.5 text-[var(--text-muted)] hover:text-[var(--duo-red)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="duo-card space-y-3">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              👑 10 Danh Hiệu Cày ({store.achievements.filter((a) => a.unlocked).length}/10)
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {store.achievements.map((a) => (
                <div
                  key={a.id}
                  className={`flex items-start justify-between gap-3 rounded-2xl border-2 p-4 ${
                    a.unlocked
                      ? 'border-[var(--duo-amber)] bg-[var(--duo-amber-bg)]'
                      : 'border-[var(--border)] bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div>
                    <div className="text-[15.5px] font-black text-[var(--text-strong)]">
                      {a.title}
                    </div>
                    <div className="mt-0.5 text-[13.5px] font-medium text-[var(--text-muted)]">
                      {a.condition}
                    </div>
                  </div>
                  <button
                    onClick={() => store.toggleAchievement(a.id)}
                    className={`duo-btn px-3 py-1.5 text-[12.5px] ${
                      a.unlocked ? 'duo-btn-green' : ''
                    }`}
                  >
                    {a.unlocked ? 'Đã đạt ✓' : 'Mở'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SEGMENT 2: DIAGNOSTICS & 3 FINANCIAL WALLETS */}
      {seg === 'finance' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-4 text-[14px] font-bold text-[var(--text-muted)]">
            <HelpTerm id="earned_vs_cash">Tại sao phải tách 3 Ví Tiền?</HelpTerm>
            <HelpTerm id="ltgp_cac">LTGP : CAC là gì?</HelpTerm>
            <HelpTerm id="constraint_6">Cây Chẩn Đoán 6 Điểm Nghẽn là gì?</HelpTerm>
          </div>
          {/* 3 FINANCIAL WALLETS */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="duo-card border-[var(--duo-green)] bg-[var(--duo-green-bg)]">
              <div className="text-[13px] font-extrabold uppercase text-[var(--duo-green-dark)]">
                DOANH THU THỰC DẠY (EARNED)
              </div>
              <div className="mt-1 font-mono text-[22px] font-black text-[var(--text-strong)]">
                {formatVndFull(fin.totalEarned)}
              </div>
            </div>
            <div className="duo-card">
              <div className="text-[13px] font-extrabold uppercase text-[var(--text-muted)]">
                TIỀN MẶT THU VÀO (CASH)
              </div>
              <div className="mt-1 font-mono text-[22px] font-black text-[var(--text-strong)]">
                {formatVndFull(fin.totalCash)}
              </div>
            </div>
            <div className="duo-card border-[var(--duo-amber)] bg-[var(--duo-amber-bg)]">
              <div className="flex items-center gap-1 text-[13px] font-extrabold uppercase text-[#B45309]">
                <Lock className="h-3.5 w-3.5" /> QUỸ CHƯA DẠY (KHÓA)
              </div>
              <div className="mt-1 font-mono text-[22px] font-black text-[var(--text-strong)]">
                {formatVndFull(fin.unearnedVault)}
              </div>
            </div>
          </div>

          {/* PRIMARY BOTTLENECK */}
          {primaryBottleneck && (
            <div className="duo-card border-[var(--duo-red)] bg-[var(--duo-red-bg)] space-y-2">
              <div className="flex items-center gap-2 text-[14px] font-black uppercase text-[var(--duo-red-dark)]">
                <AlertTriangle className="h-5 w-5" /> Điểm nghẽn số 1 cần sửa tuần này
              </div>
              <h3 className="m-0 text-[19px] font-black text-[var(--text-strong)]">
                {primaryBottleneck.label}: {primaryBottleneck.valueDisplay} (Chuẩn:{' '}
                {primaryBottleneck.targetDisplay})
              </h3>
              <p className="text-[15px] font-semibold text-[var(--text-main)]">
                👉 {primaryBottleneck.prescription}
              </p>
            </div>
          )}

          {/* ALL 7 CHECKS COMPACT */}
          <div className="duo-card space-y-3">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              Sức khỏe 6 Tầng Phễu ({latestWeek?.weekLabel})
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {checks.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
                >
                  <span className="text-[14.5px] font-bold text-[var(--text-strong)]">{c.label}</span>
                  <span
                    className={`rounded-xl px-2.5 py-1 font-mono text-[13.5px] font-black ${
                      c.status === 'green'
                        ? 'bg-[var(--duo-green-bg)] text-[var(--duo-green-dark)]'
                        : c.status === 'yellow'
                        ? 'bg-[var(--duo-amber-bg)] text-[#B45309]'
                        : 'bg-[var(--duo-red-bg)] text-[var(--duo-red-dark)]'
                    }`}
                  >
                    {c.valueDisplay}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* LOG MONDAY 15-MIN CHECKIN */}
          <div className="duo-card space-y-4">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              📝 Nhập Số Liệu Sáng Thứ Hai (Tự Chẩn Đoán Tuần Mới)
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                store.addWeeklyFunnel({
                  weekLabel: `Tuần ${store.weeklyFunnel.length}`,
                  actionPoints: wkOtg,
                  reachAndMessages: wkOtg * 2,
                  engagedLeads: wkLeads,
                  greenYellowQualified: wkQual,
                  testsCompleted: wkTests,
                  meetShows: wkShows,
                  closes: wkCloses,
                  cashCollected30dVnd: wkCash,
                  earnedRevenueWeekVnd: wkEarned,
                  lmsGreenPct: wkLms,
                  mainSource: 'WARM' as WeeklyFunnelRow['mainSource'],
                });
                notify('Đã lưu tuần mới & chạy xong chẩn đoán 6 điểm nghẽn!');
              }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Điểm OTG</label>
                <input type="number" value={wkOtg} onChange={(e) => setWkOtg(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Engaged Leads</label>
                <input type="number" value={wkLeads} onChange={(e) => setWkLeads(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Đèn Xanh/Vàng</label>
                <input type="number" value={wkQual} onChange={(e) => setWkQual(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Hoàn thành Test</label>
                <input type="number" value={wkTests} onChange={(e) => setWkTests(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Vào Meet 30p</label>
                <input type="number" value={wkShows} onChange={(e) => setWkShows(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Chốt mới (HV)</label>
                <input type="number" value={wkCloses} onChange={(e) => setWkCloses(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">% Cờ Xanh LMS</label>
                <input type="number" value={wkLms} onChange={(e) => setWkLms(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Cash mới (VNĐ)</label>
                <input type="number" value={wkCash} onChange={(e) => setWkCash(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div className="flex items-end">
                <button type="submit" className="duo-btn duo-btn-green w-full">
                  + Lưu & Chẩn Đoán
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SEGMENT 3: CONFIG & BACKUP */}
      {seg === 'config' && (
        <div className="space-y-6">
          <div className="duo-card space-y-4">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              Hồ Sơ & Bảng Giá Gốc (VNĐ)
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="text-[13.5px] font-bold text-[var(--text-muted)]">Tên hiển thị</label>
                <input value={nameInput} onChange={(e) => setNameInput(e.target.value)} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13.5px] font-bold text-[var(--text-muted)]">1-1 Online / ca</label>
                <input type="number" value={p1on1} onChange={(e) => setP1on1(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13.5px] font-bold text-[var(--text-muted)]">Nhóm 2–4 / ca</label>
                <input type="number" value={pGroup} onChange={(e) => setPGroup(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13.5px] font-bold text-[var(--text-muted)]">Hybrid LMS / 4w</label>
                <input type="number" value={pHybrid} onChange={(e) => setPHybrid(Number(e.target.value))} className="duo-input mt-1" />
              </div>
            </div>
            <button
              onClick={() => {
                store.updateProfile({ displayName: nameInput });
                store.updatePricing({ core1on1Vnd: p1on1, group2to4Vnd: pGroup, hybrid4wVnd: pHybrid });
                notify('Đã lưu hồ sơ & bảng giá!');
              }}
              className="duo-btn duo-btn-blue"
            >
              <Save className="h-4 w-4" /> Lưu Thay Đổi
            </button>
          </div>

          <div className="duo-card space-y-4">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              Sao Lưu & Khôi Phục JSON (Đồng bộ PC ↔ Điện thoại)
            </h3>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  const raw = localStorage.getItem('ascend-os-tram-ielts-v1');
                  if (!raw) return;
                  const blob = new Blob([raw], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `ascend-os-backup-${new Date().toISOString().slice(0, 10)}.json`;
                  a.click();
                  URL.revokeObjectURL(url);
                  notify('Đã tải file backup JSON!');
                }}
                className="duo-btn duo-btn-green"
              >
                <Download className="h-4 w-4" /> Tải Backup JSON
              </button>
              <button
                onClick={() => {
                  if (window.confirm('Đặt lại về dữ liệu gốc Trạm IELTS?')) {
                    store.resetToPreset();
                    notify('Đã reset về mặc định!');
                  }
                }}
                className="duo-btn duo-btn-red"
              >
                <RotateCcw className="h-4 w-4" /> Reset Mặc Định
              </button>
            </div>
            <textarea
              rows={3}
              value={importJson}
              onChange={(e) => setImportJson(e.target.value)}
              placeholder="Dán nội dung file backup JSON vào đây để khôi phục..."
              className="duo-input font-mono text-[13px]"
            />
            <button
              onClick={() => {
                try {
                  const parsed = JSON.parse(importJson);
                  const ok = store.importStateJson(JSON.stringify(parsed.state || parsed));
                  notify(ok ? 'Khôi phục thành công!' : 'JSON không hợp lệ.');
                  if (ok) setImportJson('');
                } catch {
                  notify('Lỗi cú pháp JSON.');
                }
              }}
              className="duo-btn"
            >
              <Upload className="h-4 w-4" /> Khôi Phục JSON
            </button>
          </div>

          <div className="duo-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="m-0 text-[17px] font-black text-[var(--text-strong)]">
                ☁️ SQL Schema Supabase (Phase 2 Public Leaderboard)
              </h3>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(SUPABASE_SQL);
                  setCopiedSql(true);
                  setTimeout(() => setCopiedSql(false), 1800);
                }}
                className="duo-btn px-3 py-1.5 text-[13px]"
              >
                {copiedSql ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{' '}
                {copiedSql ? 'Đã Copy' : 'Copy SQL'}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4 font-mono text-[13px] text-[var(--text-strong)]">
              {SUPABASE_SQL}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
