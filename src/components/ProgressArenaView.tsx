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
import { SectionBrief } from './SectionBrief';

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
  const [seg, setSeg] = useState<'finance' | 'arena' | 'config'>('finance');

  // Weekly Funnel form
  const [wkOtg, setWkOtg] = useState(500);
  const [wkLeads, setWkLeads] = useState(8);
  const [wkQual, setWkQual] = useState(5);
  const [wkTests, setWkTests] = useState(4);
  const [wkShows, setWkShows] = useState(3);
  const [wkCloses, setWkCloses] = useState(1);
  const [wkLms, setWkLms] = useState(88);
  const [wkCash, setWkCash] = useState(6800000);
  const [wkEarned, setWkEarned] = useState(6000000);
  const [wkSource, setWkSource] = useState<WeeklyFunnelRow['mainSource']>('REF');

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
          📊 Chẩn Đoán Tuần, Tài Chính & Đối Chiếu Thị Trường
        </h1>
        <p className="mt-1 text-[15px] font-semibold text-[var(--text-muted)]">
          Mở mỗi sáng Thứ Hai (15 phút) để nhìn thẳng vào con số thật: tiền nào được tiêu, khâu nào
          đang tắc và vị thế của mình đang tiến tới đâu.
        </p>
      </div>

      {toast && (
        <div className="rounded-2xl border-2 border-[var(--duo-green)] bg-[var(--duo-green-bg)] px-4 py-3 text-[15px] font-extrabold text-[var(--duo-green-dark)]">
          ✓ {toast}
        </div>
      )}

      {/* 3-OPTION SEGMENTED SWITCH */}
      <div className="duo-segmented">
        <button
          onClick={() => setSeg('finance')}
          className={`duo-seg-btn ${seg === 'finance' ? 'active' : ''}`}
        >
          🩺 Chẩn Đoán & 3 Quỹ Tiền
        </button>
        <button
          onClick={() => setSeg('arena')}
          className={`duo-seg-btn ${seg === 'arena' ? 'active' : ''}`}
        >
          🏆 Đối Chiếu Thị Trường & Danh Hiệu
        </button>
        <button
          onClick={() => setSeg('config')}
          className={`duo-seg-btn ${seg === 'config' ? 'active' : ''}`}
        >
          ⚙️ Cài Đặt & Sao Lưu
        </button>
      </div>

      {/* SEGMENT 1: CHẨN ĐOÁN 6 ĐIỂM NGHẼN & 3 QUỸ TIỀN */}
      {seg === 'finance' && (
        <div className="space-y-6">
          <SectionBrief
            title="Giải thích mục Chẩn Đoán Tuần & 3 Quỹ Tiền"
            whatIsIt="Nơi kiểm soát an toàn tài chính (tách rõ tiền đã dạy xong khỏi học phí phụ huynh đóng trước) và tự động soi 6 chỉ số phễu mỗi sáng Thứ Hai để chỉ ra ĐÚNG 1 khâu đang yếu nhất."
            connectsTo="Đây là Bánh răng #4. Khi bạn nhập xong số liệu tuần ở cuối trang, Động cơ 'Soi Điểm Nghẽn Sáng Thứ Hai' tự được nạp đầy 100%, đồng thời hệ thống tự phát cảnh báo lên cột phải nếu có điểm đỏ."
            steps={[
              'Kiểm tra 3 Quỹ Tiền trên cùng: chỉ coi "Tiền Đã Dạy Xong" là thu nhập thực, khóa riêng "Quỹ Học Phí Chưa Dạy".',
              'Đọc khung đỏ "Điểm nghẽn số 1 cần sửa tuần này" và tập trung sửa đúng 1 việc đó thay vì sửa dàn trải.',
              'Mỗi sáng Thứ Hai (08:45–09:00), điền 8 con số thực tế của tuần vừa qua vào biểu mẫu bên dưới và bấm "+ Lưu & Chẩn Đoán".',
            ]}
            doneCriteria="Quỹ Chưa Dạy luôn đủ, % Học viên Cờ Xanh LMS ≥ 85% và tuần nào cũng rút ra đúng 1 cải tiến rõ ràng."
            defaultOpen={false}
          />

          <div className="flex flex-wrap gap-4 text-[14px] font-bold text-[var(--text-muted)]">
            <HelpTerm id="earned_vs_cash">Tại sao phải tách 3 Quỹ Tiền?</HelpTerm>
            <HelpTerm id="ltgp_cac">Lợi nhuận/Học viên vs Chi phí tìm khách</HelpTerm>
            <HelpTerm id="constraint_6">Chẩn đoán 6 điểm nghẽn là gì?</HelpTerm>
          </div>

          {/* 3 QUỸ TIỀN */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="duo-card border-[var(--duo-green)] bg-[var(--duo-green-bg)]">
              <div className="text-[13px] font-extrabold uppercase text-[var(--duo-green-dark)]">
                TIỀN ĐÃ DẠY XONG (THỰC THU)
              </div>
              <div className="mt-1 font-mono text-[22px] font-black text-[var(--text-strong)]">
                {formatVndFull(fin.totalEarned)}
              </div>
            </div>
            <div className="duo-card">
              <div className="text-[13px] font-extrabold uppercase text-[var(--text-muted)]">
                TỔNG TIỀN ĐÃ THU VÀO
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

          {/* ĐIỂM NGHẼN SỐ 1 */}
          {primaryBottleneck && (
            <div className="duo-card space-y-2 border-[var(--duo-red)] bg-[var(--duo-red-bg)]">
              <div className="flex items-center gap-2 text-[14px] font-black uppercase text-[var(--duo-red-dark)]">
                <AlertTriangle className="h-5 w-5" /> Điểm nghẽn số 1 cần ưu tiên xử lý tuần này
              </div>
              <h3 className="m-0 text-[19px] font-black text-[var(--text-strong)]">
                {primaryBottleneck.label}: {primaryBottleneck.valueDisplay} (Chuẩn:{' '}
                {primaryBottleneck.targetDisplay})
              </h3>
              <p className="text-[14.5px] font-semibold text-[var(--text-muted)]">
                Nguyên nhân: {primaryBottleneck.diagnosis}
              </p>
              <p className="text-[15px] font-bold text-[var(--text-strong)]">
                👉 Cách xử lý: {primaryBottleneck.prescription}
              </p>
            </div>
          )}

          {/* 7 CHỈ SỐ SỨC KHỎE PHỄU */}
          <div className="duo-card space-y-3">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              Sức khỏe toàn bộ phễu ({latestWeek?.weekLabel})
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {checks.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
                >
                  <div>
                    <div className="text-[14.5px] font-bold text-[var(--text-strong)]">{c.label}</div>
                    <div className="text-[12.5px] font-semibold text-[var(--text-muted)]">
                      Mục tiêu: {c.targetDisplay}
                    </div>
                  </div>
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

          {/* FORM NHẬP SỐ SÁNG THỨ HAI */}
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
                  mainSource: wkSource,
                });
                notify('Đã lưu số liệu tuần mới & chạy xong chẩn đoán!');
              }}
              className="grid grid-cols-2 gap-3 sm:grid-cols-3"
            >
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Tổng điểm ngày tuần qua</label>
                <input type="number" value={wkOtg} onChange={(e) => setWkOtg(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Khách tự quan tâm</label>
                <input type="number" value={wkLeads} onChange={(e) => setWkLeads(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Đúng tệp (Xanh/Vàng)</label>
                <input type="number" value={wkQual} onChange={(e) => setWkQual(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Xong Bài Test</label>
                <input type="number" value={wkTests} onChange={(e) => setWkTests(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Vào tư vấn Meet</label>
                <input type="number" value={wkShows} onChange={(e) => setWkShows(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Học viên mới</label>
                <input type="number" value={wkCloses} onChange={(e) => setWkCloses(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">% HV Cờ Xanh LMS</label>
                <input type="number" value={wkLms} onChange={(e) => setWkLms(Number(e.target.value))} className="duo-input mt-1" />
              </div>
              <div>
                <label className="text-[13px] font-bold text-[var(--text-muted)]">Nguồn khách chính</label>
                <select
                  value={wkSource}
                  onChange={(e) => setWkSource(e.target.value as WeeklyFunnelRow['mainSource'])}
                  className="duo-input mt-1"
                >
                  <option value="REF">Truyền miệng (PH/HS)</option>
                  <option value="TIKTOK">Video TikTok/Shorts</option>
                  <option value="FB">Facebook/Cộng đồng</option>
                  <option value="WARM">Tệp ấm Zalo</option>
                  <option value="AFF">Đối tác giới thiệu</option>
                </select>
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

      {/* SEGMENT 2: ĐỐI CHIẾU THỊ TRƯỜNG & DANH HIỆU */}
      {seg === 'arena' && (
        <div className="space-y-6">
          <SectionBrief
            title="Giải thích mục Đối Chiếu Thị Trường & Danh Hiệu"
            whatIsIt="Bảng đo lường tiến độ dài hạn bằng 3 góc nhìn thực tế: (1) So vị thế thu nhập & giá trị giờ dạy của mình với 6 mốc thị trường VN, (2) So tuần này với chính mình tuần trước, (3) Theo dõi nhịp ra bài của các kênh IELTS uy tín."
            connectsTo="Điểm Hệ Thống được tính tự động từ Doanh thu thực dạy (40%) + Giá trị mỗi giờ dạy (30%) + Kỷ luật & % Học viên Xanh LMS (30%). Cứ giữ trần ≤ 4 ca dạy mà tăng được doanh thu và chất lượng sản phẩm thì thứ hạng tự tăng."
            steps={[
              'Xem khoảng cách điểm tới mốc tiếp theo để giữ động lực nâng hệ thống.',
              'Cuối tuần nhìn bảng "So kè với chính mình tuần trước" xem chỉ số nào đi lên, chỉ số nào tụt.',
              'Bấm "Mở" các Danh hiệu khi bạn hoàn thành mốc thực tế tương ứng ngoài đời.',
            ]}
            defaultOpen={false}
          />

          <div className="duo-card space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="m-0 flex items-center gap-2 text-[19px] font-black text-[var(--text-strong)]">
                <Trophy className="h-5 w-5 text-[#E5A400]" />{' '}
                <HelpTerm id="arena_score">Bảng Đối Chiếu Thị Trường VN</HelpTerm>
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

          {/* SO KÈ TUẦN TRƯỚC */}
          <div className="duo-card space-y-3">
            <h3 className="m-0 flex items-center gap-2 text-[18px] font-black text-[var(--text-strong)]">
              <Swords className="h-5 w-5 text-[var(--duo-red)]" />{' '}
              <HelpTerm id="shadow_arena">So Kè Với Chính Mình Tuần Trước</HelpTerm>
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                { label: 'Điểm nhịp tuần', now: latestWeek?.actionPoints || 0, prev: prevWeek?.actionPoints || 0, u: 'đ' },
                { label: 'Khách tự quan tâm', now: latestWeek?.engagedLeads || 0, prev: prevWeek?.engagedLeads || 0, u: '' },
                { label: 'Học viên mới', now: latestWeek?.closes || 0, prev: prevWeek?.closes || 0, u: ' HV' },
                { label: '% HV Cờ Xanh LMS', now: latestWeek?.lmsGreenPct || 0, prev: prevWeek?.lmsGreenPct || 0, u: '%' },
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
                    {m.u}{' '}
                    <span className="text-[13px] font-semibold text-[var(--text-muted)]">
                      (vs {m.prev})
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* SỔ THEO DÕI KÊNH CÙNG NGÁCH */}
          <div className="duo-card space-y-4">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              🎯 <HelpTerm id="competitor_radar">Sổ Theo Dõi Kênh Cùng Ngách (Học Nhịp Ra Video)</HelpTerm>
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
                placeholder="Tên kênh IELTS cần học hỏi..."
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
                title="Video/tuần"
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
              👑 10 Cột Mốc Danh Hiệu ({store.achievements.filter((a) => a.unlocked).length}/10)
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

      {/* SEGMENT 3: CÀI ĐẶT & SAO LƯU */}
      {seg === 'config' && (
        <div className="space-y-6">
          <SectionBrief
            title="Giải thích mục Cài Đặt & Sao Lưu"
            whatIsIt="Nơi chỉnh tên hiển thị, đơn giá các gói học phí và xuất/nhập file JSON sao lưu dữ liệu giữa máy tính và điện thoại."
            connectsTo="Đơn giá chỉnh ở đây tự động cập nhật sang mục Ghi nhận ca dạy (tab Hôm nay), Dự kiến doanh thu (tab Hệ thống) và Bảng học phí (tab Kho quy trình)."
            steps={[
              'Chỉnh đơn giá nếu bạn thay đổi học phí rồi bấm "Lưu Thay Đổi".',
              'Định kỳ cuối tháng bấm "Tải Backup JSON" để cất một bản dự phòng an toàn.',
            ]}
            defaultOpen={false}
          />

          <div className="duo-card space-y-4">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              Hồ Sơ & Bảng Học Phí Chuẩn (VNĐ)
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
                <label className="text-[13.5px] font-bold text-[var(--text-muted)]">Tự học Hybrid LMS / 4 tuần</label>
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
                  const raw = localStorage.getItem('ascend-os-tram-ielts-v2');
                  if (!raw) return;
                  const blob = new Blob([raw], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = `ascend-os-v2-backup-${new Date().toISOString().slice(0, 10)}.json`;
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
                  if (window.confirm('Đặt lại về bộ dữ liệu chuẩn Trạm IELTS v2?')) {
                    store.resetToPreset();
                    notify('Đã đặt lại về mặc định v2!');
                  }
                }}
                className="duo-btn duo-btn-red"
              >
                <RotateCcw className="h-4 w-4" /> Đặt Lại Mặc Định v2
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
                ☁️ SQL Schema Supabase (Đồng bộ Cloud tùy chọn)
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
