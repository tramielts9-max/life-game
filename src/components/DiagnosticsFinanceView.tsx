import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  DollarSign,
  FlaskConical,
  Lock,
  Plus,
  Sprout,
  Trash2,
  Users,
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import {
  computeFinanceSummary,
  formatVnd,
  formatVndFull,
  runConstraintDiagnostics,
} from '../lib/engine';
import type { StudentRecord, TrafficLight, WeeklyFunnelRow } from '../types';

export const DiagnosticsFinanceView: React.FC = () => {
  const {
    weeklyFunnel,
    monthlyFinance,
    abTests,
    students,
    assetGarden,
    pricing,
    addWeeklyFunnel,
    addMonthlyFinance,
    addAbTest,
    updateAbTestResult,
    addStudent,
    updateStudent,
    deleteStudent,
    updateAssetGarden,
  } = useGameStore();

  const [subTab, setSubTab] = useState<'diagnostic' | 'finance' | 'students' | 'tests'>('diagnostic');

  // Add Week Form state
  const [wkLabel, setWkLabel] = useState(`Tuần ${weeklyFunnel.length}`);
  const [wkOtg, setWkOtg] = useState(550);
  const [wkLeads, setWkLeads] = useState(10);
  const [wkQual, setWkQual] = useState(5);
  const [wkTests, setWkTests] = useState(4);
  const [wkShows, setWkShows] = useState(3);
  const [wkCloses, setWkCloses] = useState(1);
  const [wkCash, setWkCash] = useState(6800000);
  const [wkEarned, setWkEarned] = useState(6000000);
  const [wkLms, setWkLms] = useState(88);
  const [wkSrc, setWkSrc] = useState<WeeklyFunnelRow['mainSource']>('WARM');

  // Add Month Finance Form
  const [moName, setMoName] = useState(`Tháng ${monthlyFinance.length}`);
  const [moCash, setMoCash] = useState(32000000);
  const [moEarned, setMoEarned] = useState(26000000);
  const [moCost, setMoCost] = useState(500000);
  const [moNew, setMoNew] = useState(4);
  const [moChurn, setMoChurn] = useState(0);
  const [moRef, setMoRef] = useState(2);

  // Add Student Form
  const [stName, setStName] = useState('');
  const [stPkg, setStPkg] = useState<StudentRecord['packageType']>('1on1_300k');
  const [stSessions, setStSessions] = useState(2);

  // Add A/B Test Form
  const [abChannel, setAbChannel] = useState('');
  const [abControl, setAbControl] = useState('');
  const [abVariant, setAbVariant] = useState('');
  const [abMetric, setAbMetric] = useState('');

  const latestWeek = weeklyFunnel[weeklyFunnel.length - 1];
  const { checks, primaryBottleneck } = runConstraintDiagnostics(latestWeek);
  const finSummary = computeFinanceSummary(monthlyFinance);

  // Student live stats
  const totalStudents = students.length;
  const greenStudents = students.filter((s) => s.flag === 'green').length;
  const liveLmsGreenPct = totalStudents ? Math.round((greenStudents / totalStudents) * 100) : 100;
  const groupOrHybridCount = students.filter(
    (s) => s.packageType === 'group_250k' || s.packageType === 'hybrid_1190k'
  ).length;
  const groupHybridRatioPct = totalStudents
    ? Math.round((groupOrHybridCount / totalStudents) * 100)
    : 0;
  const projectedMonthlyEarnedVnd = students.reduce((sum, s) => {
    if (s.packageType === 'hybrid_1190k') return sum + pricing.hybrid4wVnd;
    const rate =
      s.packageType === 'vip_600k'
        ? pricing.anchorVipOfflineVnd
        : s.packageType === 'group_250k'
        ? pricing.group2to4Vnd
        : pricing.core1on1Vnd;
    return sum + rate * s.sessionsPerWeek * 4;
  }, 0);

  return (
    <div className="space-y-6">
      {/* TOP SUB-TABS */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-[#111520] p-2">
        {(
          [
            { id: 'diagnostic', label: 'Bảng Mạnh Lên & 6 Điểm Nghẽn (Tab 1)', icon: Activity },
            { id: 'finance', label: '3 Ví Tài Chính & Gia Viên (Tab 2–3)', icon: DollarSign },
            { id: 'students', label: `Danh Sách Học Viên (${totalStudents})`, icon: Users },
            { id: 'tests', label: `Nhật Ký A/B Test (${abTests.length})`, icon: FlaskConical },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          const active = subTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition ${
                active
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: DIAGNOSTIC + WEEKLY FUNNEL */}
      {subTab === 'diagnostic' && (
        <div className="space-y-6">
          {/* PRIMARY BOTTLENECK CALLOUT */}
          {primaryBottleneck && (
            <div
              className={`rounded-2xl border p-5 ${
                primaryBottleneck.status === 'red'
                  ? 'border-rose-500/50 bg-rose-950/20'
                  : 'border-amber-500/50 bg-amber-950/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className={`mt-0.5 h-6 w-6 shrink-0 ${
                    primaryBottleneck.status === 'red' ? 'text-rose-400' : 'text-amber-400'
                  }`}
                />
                <div className="space-y-1.5">
                  <div className="font-mono text-xs font-bold uppercase tracking-wider text-rose-300">
                    ĐIỂM NGHẼN SỐ 1 CẦN SỬA TUẦN NÀY (CHƯƠNG 12 — CHỈ SỬA 1 BIẾN SỐ!)
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {primaryBottleneck.label}:{' '}
                    <span className="font-mono text-rose-300">{primaryBottleneck.valueDisplay}</span>{' '}
                    <span className="text-sm font-normal text-slate-400">
                      (Chuẩn: {primaryBottleneck.targetDisplay})
                    </span>
                  </h3>
                  <p className="text-sm text-slate-300">
                    <strong>Chẩn đoán:</strong> {primaryBottleneck.diagnosis}
                  </p>
                  <p className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-3 text-sm text-cyan-100">
                    <strong>Đơn thuốc hành động:</strong> {primaryBottleneck.prescription}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TRAFFIC LIGHT MATRIX (7 CHECKS) */}
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <h2 className="text-base font-bold text-white">
              Bảng Mạnh Lên Tự Động — {latestWeek?.weekLabel}
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {checks.map((c) => {
                const badge =
                  c.status === 'green'
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                    : c.status === 'yellow'
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                    : 'border-rose-500/50 bg-rose-500/15 text-rose-300';
                return (
                  <div
                    key={c.id}
                    className={`rounded-xl border p-3.5 ${
                      c.status === 'red'
                        ? 'border-rose-500/40 bg-rose-950/15'
                        : 'border-slate-800 bg-[#0b0f18]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-200">{c.label}</span>
                      <span className={`rounded border px-2 py-0.5 font-mono text-[11px] font-bold ${badge}`}>
                        {c.valueDisplay}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-slate-500">
                      Chuẩn: {c.targetDisplay}
                    </div>
                    {c.status !== 'green' && (
                      <p className="mt-2 text-xs text-slate-400">{c.prescription}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* LOG NEW MONDAY FUNNEL WEEK */}
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <h3 className="text-base font-bold text-white">
              Nhập Số Liệu 15 Phút Sáng Thứ Hai (`FUNNEL_TUAN`)
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addWeeklyFunnel({
                  weekLabel: wkLabel,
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
                  mainSource: wkSrc,
                });
                setWkLabel(`Tuần ${weeklyFunnel.length + 1}`);
              }}
              className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6"
            >
              <div>
                <label className="text-[11px] text-slate-400">Nhãn tuần</label>
                <input
                  value={wkLabel}
                  onChange={(e) => setWkLabel(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Điểm OTG (≥550)</label>
                <input
                  type="number"
                  value={wkOtg}
                  onChange={(e) => setWkOtg(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Engaged Leads (≥10)</label>
                <input
                  type="number"
                  value={wkLeads}
                  onChange={(e) => setWkLeads(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Đèn Xanh/Vàng</label>
                <input
                  type="number"
                  value={wkQual}
                  onChange={(e) => setWkQual(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Nộp bài Test</label>
                <input
                  type="number"
                  value={wkTests}
                  onChange={(e) => setWkTests(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Vào Meet 30p</label>
                <input
                  type="number"
                  value={wkShows}
                  onChange={(e) => setWkShows(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Chốt mới (Closes)</label>
                <input
                  type="number"
                  value={wkCloses}
                  onChange={(e) => setWkCloses(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Cash mới (VNĐ)</label>
                <input
                  type="number"
                  value={wkCash}
                  onChange={(e) => setWkCash(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Earned tuần (VNĐ)</label>
                <input
                  type="number"
                  value={wkEarned}
                  onChange={(e) => setWkEarned(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">% Cờ Xanh LMS</label>
                <input
                  type="number"
                  value={wkLms}
                  onChange={(e) => setWkLms(Number(e.target.value))}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
                />
              </div>
              <div>
                <label className="text-[11px] text-slate-400">Nguồn chính</label>
                <select
                  value={wkSrc}
                  onChange={(e) => setWkSrc(e.target.value as WeeklyFunnelRow['mainSource'])}
                  className="mt-1 w-full rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 text-xs text-white"
                >
                  <option value="WARM">WARM</option>
                  <option value="REF">REF</option>
                  <option value="FB">FB</option>
                  <option value="TIKTOK">TIKTOK</option>
                  <option value="COLD">COLD</option>
                  <option value="AFF">AFF</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full rounded-lg bg-cyan-500 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
                >
                  + Lưu Tuần & Chẩn Đoán
                </button>
              </div>
            </form>

            {/* HISTORY TABLE */}
            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-500">
                    <th className="py-2 pr-3">Tuần</th>
                    <th className="py-2 pr-3">OTG</th>
                    <th className="py-2 pr-3">Leads</th>
                    <th className="py-2 pr-3">Test%</th>
                    <th className="py-2 pr-3">Show%</th>
                    <th className="py-2 pr-3">Close%</th>
                    <th className="py-2 pr-3">Chốt</th>
                    <th className="py-2 pr-3">Cash Mới</th>
                    <th className="py-2 pr-3">LMS%</th>
                    <th className="py-2">Nguồn</th>
                  </tr>
                </thead>
                <tbody>
                  {weeklyFunnel.map((w) => {
                    const tPct = w.greenYellowQualified
                      ? Math.round((w.testsCompleted / w.greenYellowQualified) * 100)
                      : 0;
                    const sPct = w.testsCompleted
                      ? Math.round((w.meetShows / w.testsCompleted) * 100)
                      : 0;
                    const cPct = w.meetShows ? Math.round((w.closes / w.meetShows) * 100) : 0;
                    return (
                      <tr key={w.id} className="border-b border-slate-800/50 text-slate-200">
                        <td className="py-2 pr-3 font-sans font-semibold">{w.weekLabel}</td>
                        <td className="py-2 pr-3">{w.actionPoints}đ</td>
                        <td className="py-2 pr-3">{w.engagedLeads}</td>
                        <td className="py-2 pr-3">{tPct}%</td>
                        <td className="py-2 pr-3">{sPct}%</td>
                        <td className="py-2 pr-3 font-bold text-cyan-300">{cPct}%</td>
                        <td className="py-2 pr-3 font-bold text-emerald-400">{w.closes}</td>
                        <td className="py-2 pr-3">{formatVnd(w.cashCollected30dVnd)}</td>
                        <td className="py-2 pr-3">{w.lmsGreenPct}%</td>
                        <td className="py-2">
                          <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px]">
                            {w.mainSource}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: 3 FINANCIAL WALLETS & ASSET GARDEN */}
      {subTab === 'finance' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
              <div className="text-xs font-semibold uppercase text-slate-400">
                Tổng Tiền Mặt Thu Về (Cash Collected)
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-white">
                {formatVndFull(finSummary.totalCash)}
              </div>
              <p className="mt-1 text-xs text-slate-500">Gồm cả tiền đóng trước Chặng 12 tuần</p>
            </div>
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
              <div className="text-xs font-semibold uppercase text-emerald-400">
                Doanh Thu Thực Dạy (Earned Revenue)
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-emerald-300">
                {formatVndFull(finSummary.totalEarned)}
              </div>
              <p className="mt-1 text-xs text-emerald-200/70">
                Chỉ con số này được phép rút tiêu & tính Rank!
              </p>
            </div>
            <div className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase text-amber-300">
                <Lock className="h-3.5 w-3.5" /> Quỹ Dự Trữ Chưa Dạy (Unearned Vault)
              </div>
              <div className="mt-2 font-mono text-2xl font-extrabold text-amber-200">
                {formatVndFull(finSummary.unearnedVault)}
              </div>
              <p className="mt-1 text-xs text-amber-200/70">
                Bắt buộc gửi riêng tài khoản dự trữ (Ch.12)
              </p>
            </div>
          </div>

          {/* UNIT ECONOMICS & GIA VIÊN */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 space-y-4">
              <h3 className="text-base font-bold text-white">
                Unit Economics & Phương Trình Tăng Trưởng
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-slate-800 bg-[#0b0f18] p-3">
                  <div className="text-[11px] text-slate-400">LTGP Ước tính / HV</div>
                  <div className="mt-1 font-mono text-lg font-bold text-cyan-300">
                    {formatVnd(finSummary.ltgp)}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0b0f18] p-3">
                  <div className="text-[11px] text-slate-400">Tỷ lệ LTGP : CAC (≥ 3:1)</div>
                  <div className="mt-1 font-mono text-lg font-bold text-emerald-300">
                    {finSummary.ltgpCacRatio === Infinity ? '∞ (0đ)' : `${finSummary.ltgpCacRatio}:1`}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0b0f18] p-3">
                  <div className="text-[11px] text-slate-400">Referral Rate (≥ 15%)</div>
                  <div className="mt-1 font-mono text-lg font-bold text-violet-300">
                    {finSummary.referralPct}%
                  </div>
                </div>
                <div className="rounded-xl border border-slate-800 bg-[#0b0f18] p-3">
                  <div className="text-[11px] text-slate-400">Bad Churn (&lt; 5%)</div>
                  <div
                    className={`mt-1 font-mono text-lg font-bold ${
                      finSummary.badChurnPct >= 10 ? 'text-rose-400' : 'text-emerald-300'
                    }`}
                  >
                    {finSummary.badChurnPct}%
                  </div>
                </div>
              </div>

              <div
                className={`rounded-xl border p-3 text-xs ${
                  finSummary.isEternalGrowth
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-200'
                    : 'border-slate-800 bg-[#0b0f18] text-slate-400'
                }`}
              >
                {finSummary.isEternalGrowth ? (
                  <span className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    GIA VIÊN TỰ SINH TRƯỞNG VĨNH CỬU! Referral Rate vượt Bad Churn — hệ thống tự
                    lớn lên ngay cả khi dừng quảng cáo.
                  </span>
                ) : (
                  'Mục tiêu Gia Viên: Đẩy Referral Rate ≥ 15% và giữ Bad Churn < 5% để kích hoạt trạng thái Tự Sinh Trưởng.'
                )}
              </div>
            </div>

            {/* ASSET GARDEN */}
            <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 space-y-4">
              <div className="flex items-center gap-2">
                <Sprout className="h-5 w-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">
                  Gia Viên (Tài Sản Cộng Dồn Trồng 1 Lần, Thu Mãi)
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  {
                    key: 'publishedVideos' as const,
                    label: 'Video / Bài viết chất lượng (Mục tiêu 100 ngày: 50)',
                    val: assetGarden.publishedVideos,
                    target: 50,
                  },
                  {
                    key: 'cleanCaseStudies' as const,
                    label: 'Kho Case Study điểm cao sạch (Mục tiêu: 15+)',
                    val: assetGarden.cleanCaseStudies,
                    target: 15,
                  },
                  {
                    key: 'activeAffiliates' as const,
                    label: 'Đối tác Affiliates gửi khách đều (Mục tiêu: 5)',
                    val: assetGarden.activeAffiliates,
                    target: 5,
                  },
                ].map((a) => (
                  <div key={a.key} className="rounded-xl border border-slate-800 bg-[#0b0f18] p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-300">{a.label}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-cyan-300">
                          {a.val} / {a.target}
                        </span>
                        <button
                          onClick={() => updateAssetGarden({ [a.key]: a.val + 1 })}
                          className="rounded bg-slate-800 px-2 py-0.5 font-mono text-xs text-emerald-300 hover:bg-slate-700"
                        >
                          +1
                        </button>
                      </div>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-emerald-500"
                        style={{ width: `${Math.min(100, Math.round((a.val / a.target) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ADD MONTHLY RECORD */}
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <h3 className="text-sm font-bold text-white">Ghi Chốt Tháng Mới (`TAI_CHINH_30NGAY`)</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                addMonthlyFinance({
                  month: moName,
                  cashCollectedVnd: moCash,
                  earnedRevenueVnd: moEarned,
                  marketingAndAffiliateCostVnd: moCost,
                  newStudents: moNew,
                  avgRetentionMonths: 5.5,
                  activeStudentsStart: totalStudents,
                  badChurnCount: moChurn,
                  referralNewCount: moRef,
                  goldenHourFillPct: 50,
                });
                setMoName(`Tháng ${monthlyFinance.length + 1}`);
              }}
              className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
            >
              <input
                value={moName}
                onChange={(e) => setMoName(e.target.value)}
                placeholder="Tháng"
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 text-xs text-white"
              />
              <input
                type="number"
                value={moCash}
                onChange={(e) => setMoCash(Number(e.target.value))}
                placeholder="Cash Collected"
                title="Tổng tiền mặt thu vào"
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
              />
              <input
                type="number"
                value={moEarned}
                onChange={(e) => setMoEarned(Number(e.target.value))}
                placeholder="Earned Revenue"
                title="Doanh thu thực dạy"
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
              />
              <input
                type="number"
                value={moCost}
                onChange={(e) => setMoCost(Number(e.target.value))}
                placeholder="Chi phí Mkt/Aff"
                title="Chi phí Mkt & Hoa hồng Affiliate"
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
              />
              <input
                type="number"
                value={moNew}
                onChange={(e) => setMoNew(Number(e.target.value))}
                placeholder="HV mới"
                title="Số học viên mới"
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
              />
              <input
                type="number"
                value={moRef}
                onChange={(e) => setMoRef(Number(e.target.value))}
                placeholder="HV Referral"
                title="Số HV mới từ Giới thiệu/Affiliates"
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
              />
              <input
                type="number"
                value={moChurn}
                onChange={(e) => setMoChurn(Number(e.target.value))}
                placeholder="Nghỉ ngang"
                title="Số HV bỏ ngang (Bad Churn)"
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-1.5 font-mono text-xs text-white"
              />
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                + Chốt Tháng
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 3: STUDENT ROSTER & TRAFFIC LIGHT */}
      {subTab === 'students' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-[#111520] p-3.5">
              <div className="text-[11px] text-slate-400">Tổng HV đang học</div>
              <div className="mt-1 font-mono text-xl font-bold text-white">{totalStudents} bạn</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#111520] p-3.5">
              <div className="text-[11px] text-slate-400">Dự kiến Earned / 4 tuần</div>
              <div className="mt-1 font-mono text-xl font-bold text-emerald-300">
                {formatVnd(projectedMonthlyEarnedVnd)}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#111520] p-3.5">
              <div className="text-[11px] text-slate-400">Tỷ lệ Cờ Xanh LMS</div>
              <div
                className={`mt-1 font-mono text-xl font-bold ${
                  liveLmsGreenPct >= 85 ? 'text-emerald-300' : 'text-amber-300'
                }`}
              >
                {liveLmsGreenPct}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#111520] p-3.5">
              <div className="text-[11px] text-slate-400">Tỷ trọng Nhóm / Hybrid</div>
              <div className="mt-1 font-mono text-xl font-bold text-cyan-300">
                {groupHybridRatioPct}%
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!stName.trim()) return;
                addStudent({
                  name: stName.trim(),
                  packageType: stPkg,
                  billingCycle: '4_weeks',
                  sessionsPerWeek: stSessions,
                  lmsCompletionPct: 90,
                  flag: 'green',
                  paidUntilDate: '2027-02-01',
                  note: '',
                });
                setStName('');
              }}
              className="mb-4 flex flex-wrap gap-2"
            >
              <input
                value={stName}
                onChange={(e) => setStName(e.target.value)}
                placeholder="Tên học viên mới..."
                className="flex-1 rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 text-xs text-white"
              />
              <select
                value={stPkg}
                onChange={(e) => setStPkg(e.target.value as StudentRecord['packageType'])}
                className="rounded-lg border border-slate-700 bg-[#0b0f18] px-3 py-2 text-xs text-white"
              >
                <option value="1on1_300k">1-1 Online (300k/ca)</option>
                <option value="group_250k">Nhóm 2–4 (250k/ca)</option>
                <option value="hybrid_1190k">Hybrid LMS (1,19tr/4w)</option>
                <option value="vip_600k">VIP Offline (600k/ca)</option>
              </select>
              <input
                type="number"
                min={1}
                max={6}
                value={stSessions}
                onChange={(e) => setStSessions(Number(e.target.value))}
                className="w-20 rounded-lg border border-slate-700 bg-[#0b0f18] px-2.5 py-2 font-mono text-xs text-white"
                title="Số buổi/tuần"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                <Plus className="h-3.5 w-3.5" /> Thêm HV
              </button>
            </form>

            <div className="space-y-2">
              {students.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b0f18] px-3.5 py-2.5"
                >
                  <div>
                    <div className="text-sm font-bold text-white">{s.name}</div>
                    <div className="font-mono text-[11px] text-slate-400">
                      Gói: {s.packageType} · {s.sessionsPerWeek}b/tuần · LMS {s.lmsCompletionPct}% ·{' '}
                      {s.note}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {(['green', 'yellow', 'red'] as TrafficLight[]).map((fl) => (
                      <button
                        key={fl}
                        onClick={() => updateStudent(s.id, { flag: fl })}
                        className={`h-6 w-6 rounded-full border-2 transition ${
                          fl === 'green'
                            ? s.flag === 'green'
                              ? 'border-white bg-emerald-500'
                              : 'border-emerald-900 bg-emerald-950'
                            : fl === 'yellow'
                            ? s.flag === 'yellow'
                              ? 'border-white bg-amber-400'
                              : 'border-amber-900 bg-amber-950'
                            : s.flag === 'red'
                            ? 'border-white bg-rose-500'
                            : 'border-rose-900 bg-rose-950'
                        }`}
                        title={`Đặt Cờ ${fl.toUpperCase()}`}
                      />
                    ))}
                    <button
                      onClick={() => deleteStudent(s.id)}
                      className="ml-2 p-1 text-slate-600 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: A/B TEST LOG (MORE-BETTER-NEW) */}
      {subTab === 'tests' && (
        <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 space-y-4">
          <div>
            <h2 className="text-base font-bold text-white">
              Nhật Ký A/B Test (`NHAT_KY_TEST` — Luật 1 Biến Số / Tuần)
            </h2>
            <p className="text-xs text-slate-400">
              Quy tắc Hormozi: Chạy đủ 7 ngày → Thắng giữ làm Control mới → Thua 4 tuần liên tiếp ở
              1 điểm nghẽn thì chuyển điểm nghẽn kế tiếp.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!abChannel.trim() || !abVariant.trim()) return;
              addAbTest({
                week: `Tuần ${weeklyFunnel.length}`,
                channel: abChannel,
                control: abControl || 'Bản cũ',
                variant: abVariant,
                metric: abMetric || 'Tỷ lệ chuyển đổi',
                result: 'running',
                learning: 'Đang thu thập dữ liệu 7 ngày...',
              });
              setAbChannel('');
              setAbControl('');
              setAbVariant('');
              setAbMetric('');
            }}
            className="grid grid-cols-1 gap-2.5 rounded-xl border border-slate-800 bg-[#0b0f18] p-3.5 sm:grid-cols-2 lg:grid-cols-5"
          >
            <input
              value={abChannel}
              onChange={(e) => setAbChannel(e.target.value)}
              placeholder="Kênh / Điểm nghẽn"
              className="rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white"
            />
            <input
              value={abControl}
              onChange={(e) => setAbControl(e.target.value)}
              placeholder="Bản cũ (Control)"
              className="rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white"
            />
            <input
              value={abVariant}
              onChange={(e) => setAbVariant(e.target.value)}
              placeholder="Biến số mới (Test)"
              className="rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white"
            />
            <input
              value={abMetric}
              onChange={(e) => setAbMetric(e.target.value)}
              placeholder="Chỉ số đo"
              className="rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white"
            />
            <button
              type="submit"
              className="rounded-lg bg-cyan-500 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
            >
              + Bắt đầu Test 7 ngày
            </button>
          </form>

          <div className="space-y-2.5">
            {abTests.map((t) => (
              <div
                key={t.id}
                className="rounded-xl border border-slate-800 bg-[#0b0f18] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-cyan-400">{t.week}</span>
                    <span className="text-sm font-bold text-white">{t.channel}</span>
                  </div>
                  <div className="flex gap-1.5">
                    {(['running', 'win', 'loss'] as const).map((st) => (
                      <button
                        key={st}
                        onClick={() => updateAbTestResult(t.id, st)}
                        className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                          t.result === st
                            ? st === 'win'
                              ? 'bg-emerald-500 text-slate-950'
                              : st === 'loss'
                              ? 'bg-rose-500 text-white'
                              : 'bg-amber-400 text-slate-950'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                  <div className="text-slate-400">
                    <strong>Control:</strong> {t.control}
                  </div>
                  <div className="text-cyan-200">
                    <strong>Test:</strong> {t.variant}
                  </div>
                </div>
                <div className="mt-1.5 text-xs text-slate-500">
                  <strong>Đo:</strong> {t.metric} · <strong>Bài học:</strong> {t.learning}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
