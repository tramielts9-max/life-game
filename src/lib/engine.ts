import type {
  GearItem,
  LoadoutModule,
  MonthlyFinanceRow,
  TrafficLight,
  WeeklyFunnelRow,
} from '../types';

export function formatVnd(amount: number): string {
  if (!Number.isFinite(amount)) return '0đ';
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    const m = abs / 1_000_000;
    return `${sign}${Number.isInteger(m) ? m : m.toFixed(1)}tr`;
  }
  if (abs >= 1_000) {
    return `${sign}${Math.round(abs / 1_000)}k`;
  }
  return `${sign}${Math.round(abs)}đ`;
}

export function formatVndFull(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')}đ`;
}

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Compute live satiety (0-100) from lastFedAt and feed_cadence_hours.
 * Paused when Seclusion Mode (Bế Quan) is enabled.
 */
export function computeLiveSatiety(
  mod: LoadoutModule,
  seclusionActive: boolean,
  nowMs: number = Date.now()
): number {
  if (seclusionActive) return Math.round(mod.satiety);
  const elapsedHours = Math.max(0, (nowMs - mod.lastFedAt) / (1000 * 60 * 60));
  // Drops 65% over 1 full cadence window (so 100% -> 35% hungry if missed 1 cycle, 0% if missed ~1.5 cycles)
  const decay = (elapsedHours / Math.max(1, mod.feed_cadence_hours)) * 65;
  return Math.max(0, Math.min(100, Math.round(mod.satiety - decay)));
}

export function getModuleHealthState(satiety: number): {
  label: string;
  color: 'emerald' | 'amber' | 'orange' | 'rose';
  efficiency: number;
  sealed: boolean;
} {
  if (satiety >= 60) {
    return { label: 'No (Thriving)', color: 'emerald', efficiency: 1.0, sealed: false };
  }
  if (satiety >= 20) {
    return { label: 'Đói (Hungry)', color: 'amber', efficiency: 0.7, sealed: false };
  }
  if (satiety >= 1) {
    return { label: 'Kiệt sức', color: 'orange', efficiency: 0.3, sealed: false };
  }
  return { label: 'Tự phong (Sealed)', color: 'rose', efficiency: 0.0, sealed: true };
}

/**
 * Weakest-Link Rule from sat_chieu.md:
 * Combo effectiveness is bottlenecked by the hungriest required module.
 */
export function computeComboPower(
  requiredModuleIds: string[],
  modules: LoadoutModule[],
  seclusionActive: boolean
): { powerPct: number; weakestName: string; ready: boolean } {
  if (!requiredModuleIds.length) return { powerPct: 100, weakestName: '-', ready: true };
  let minEff = 1;
  let weakestName = '';
  let starBonus = 0;

  for (const id of requiredModuleIds) {
    const found = modules.find((m) => m.id === id);
    if (!found) continue;
    const sat = computeLiveSatiety(found, seclusionActive);
    const st = getModuleHealthState(sat);
    if (st.efficiency <= minEff) {
      minEff = st.efficiency;
      weakestName = found.name;
    }
    starBonus += found.stars * 2; // +2% per star per component (sat_chieu.md)
  }

  const powerPct = Math.round(minEff * (100 + starBonus));
  return { powerPct, weakestName, ready: minEff > 0 };
}

/**
 * Diminishing Returns curve from tiem_nang.md:
 * Points 1-35: +1.5% | 36-75: +1.0% | 76+: +0.6%
 */
export function computeAttributeBonusPct(points: number): number {
  let remaining = Math.max(0, points);
  let total = 0;

  const tier1 = Math.min(remaining, 35);
  total += tier1 * 1.5;
  remaining -= tier1;

  const tier2 = Math.min(remaining, 40);
  total += tier2 * 1.0;
  remaining -= tier2;

  if (remaining > 0) {
    total += remaining * 0.6;
  }
  return Number(total.toFixed(1));
}

export function getDisciplineRank(xp: number, currentTier: number): {
  name: string;
  bonusPct: number;
  nextXp: number | null;
} {
  if (xp >= 200000 && currentTier >= 4) {
    return { name: 'Grandmaster (Tông Sư)', bonusPct: 24, nextXp: null };
  }
  if (xp >= 100000 && currentTier >= 4) {
    return { name: 'Principal (Chuẩn Tông Sư)', bonusPct: 20, nextXp: 200000 };
  }
  if (xp >= 30000 && currentTier >= 3) {
    return { name: 'Master (Đại Sư)', bonusPct: 16, nextXp: 100000 };
  }
  if (xp >= 5000) {
    return { name: 'Specialist (Chuẩn Đại Sư)', bonusPct: 8, nextXp: 30000 };
  }
  return { name: 'Novice (Phổ Thông)', bonusPct: 0, nextXp: 5000 };
}

export function hasFourSymbolsResonance(gear: GearItem[]): boolean {
  const symbols = new Set(
    gear.filter((g) => g.socket_level >= 3 && g.durability_pct >= 50).map((g) => g.socket)
  );
  return symbols.size >= 4;
}

export interface DiagnosticResult {
  id: string;
  label: string;
  valueDisplay: string;
  targetDisplay: string;
  status: TrafficLight;
  diagnosis: string;
  prescription: string;
  priority: number;
}

/**
 * Automated Chapter 12 6-Constraint Finder + Core LMS Guard
 */
export function runConstraintDiagnostics(week: WeeklyFunnelRow | undefined): {
  checks: DiagnosticResult[];
  primaryBottleneck: DiagnosticResult | null;
} {
  if (!week) {
    return { checks: [], primaryBottleneck: null };
  }

  const qualPct =
    week.engagedLeads > 0 ? Math.round((week.greenYellowQualified / week.engagedLeads) * 100) : 0;
  const testPct =
    week.greenYellowQualified > 0
      ? Math.round((week.testsCompleted / week.greenYellowQualified) * 100)
      : 0;
  const showPct =
    week.testsCompleted > 0 ? Math.round((week.meetShows / week.testsCompleted) * 100) : 0;
  const closePct = week.meetShows > 0 ? Math.round((week.closes / week.meetShows) * 100) : 0;

  const checks: DiagnosticResult[] = [
    {
      id: 'c0_core_lms',
      label: 'Bản Mệnh: Tỷ lệ Cờ Xanh LMS',
      valueDisplay: `${week.lmsGreenPct}%`,
      targetDisplay: '≥ 85%',
      status: week.lmsGreenPct < 75 ? 'red' : week.lmsGreenPct < 85 ? 'yellow' : 'green',
      diagnosis: 'Chất lượng bám sát học viên đang tụt — nguy cơ rớt điểm & nghỉ ngang tháng sau.',
      prescription:
        'Dừng mở rộng marketing mới; xử lý ngay 100% học viên Cờ Đỏ/Vàng bằng gọi 5 phút phụ huynh + giảm tải bài tập LMS tạm thời.',
      priority: 0,
    },
    {
      id: 'c1_volume',
      label: '1. Kỷ luật Khối lượng (Open To Goal)',
      valueDisplay: `${week.actionPoints}đ`,
      targetDisplay: '≥ 550đ/tuần',
      status: week.actionPoints < 500 ? 'red' : week.actionPoints < 550 ? 'yellow' : 'green',
      diagnosis: 'Chưa đủ số lần tung xúc xắc (Volume) để đánh giá chiến lược đúng hay sai.',
      prescription:
        'KHÔNG sửa web, KHÔNG đổi chiến lược! Khóa cứng khung 09:00–10:30 làm tròn 100 điểm/ngày suốt 14 ngày liên tục.',
      priority: 1,
    },
    {
      id: 'c2_leads',
      label: '2. Engaged Leads (Điền Form / Test 10p)',
      valueDisplay: `${week.engagedLeads} lượt`,
      targetDisplay: '≥ 10/tuần',
      status: week.engagedLeads < 6 ? 'red' : week.engagedLeads < 10 ? 'yellow' : 'green',
      diagnosis: 'Hook 3 giây đầu nhạt, DM mang mùi bán hàng sớm, hoặc tiêu đề Lead Magnet chưa trúng nỗi đau.',
      prescription:
        'Test đổi Hook (Relevancy + Conflict), chạy Poll test tiêu đề Lead Magnet trong Group Zalo 389 người, kiểm tra lại 5 Bình luận 3 Lớp.',
      priority: 2,
    },
    {
      id: 'c3_qual',
      label: '3. Tỷ lệ Lọc Đèn Xanh/Vàng',
      valueDisplay: `${qualPct}%`,
      targetDisplay: '≥ 50%',
      status: qualPct < 40 ? 'red' : qualPct < 50 ? 'yellow' : 'green',
      diagnosis: 'Nội dung kéo sai tệp (nhiều học sinh săn free thay vì phụ huynh có ngân sách 300k/250k).',
      prescription:
        'Đẩy tỷ trọng Trụ cột 1 & 2 (đánh thẳng Phụ huynh Cấp 2–3) lên 70% lịch đăng và nhấn mạnh câu lọc ngân sách trong Form 8 câu.',
      priority: 3,
    },
    {
      id: 'c4_test',
      label: '4. Tỷ lệ Hoàn Thành Bài Test',
      valueDisplay: `${testPct}%`,
      targetDisplay: '≥ 70%',
      status: testPct < 60 ? 'red' : testPct < 70 ? 'yellow' : 'green',
      diagnosis: 'Ma sát làm bài cao (test quá dài) hoặc gửi link Zalo quá chậm (>2 giờ) khiến khách nguội.',
      prescription:
        'Rút gọn bài test còn 25–30 phút; phản hồi gửi link trong <15 phút + nhắn nhắc lịch sự sau 24 giờ.',
      priority: 4,
    },
    {
      id: 'c5_show',
      label: '5. Tỷ lệ Vào Phòng Meet (Show-Up)',
      valueDisplay: `${showPct}%`,
      targetDisplay: '≥ 80%',
      status: showPct < 70 ? 'red' : showPct < 80 ? 'yellow' : 'green',
      diagnosis: 'Phụ huynh ngại bị ép chốt sale hoặc quên lịch Meet.',
      prescription:
        'Nhắn rõ "chiếu 25p trả hồ sơ có 2 phát hiện bất ngờ, tuyệt đối không ép đăng ký"; gửi nhắc trước 1 giờ kèm ảnh mờ bảng điểm test.',
      priority: 5,
    },
    {
      id: 'c6_close',
      label: '6. Tỷ lệ Chốt Đơn Meet (Close Rate)',
      valueDisplay: `${closePct}%`,
      targetDisplay: '≥ 35%',
      status: closePct < 25 ? 'red' : closePct < 35 ? 'yellow' : 'green',
      diagnosis: 'Thiếu Mini-Demo 5p Đọc Trọn Mạch, báo giá 300k trước khi demo LMS & Anchor 600k, hoặc quên thang Downsell.',
      prescription:
        'Ghi âm tự nghe lại 2 buổi Meet gần nhất; luyện lại 3 đoạn: Mini-Demo 5p, Anchor 600k→300k, và Downsell Nhóm 250k / Chia kỳ.',
      priority: 6,
    },
  ];

  const redItems = checks.filter((c) => c.status === 'red').sort((a, b) => a.priority - b.priority);
  const yellowItems = checks
    .filter((c) => c.status === 'yellow')
    .sort((a, b) => a.priority - b.priority);

  return {
    checks,
    primaryBottleneck: redItems[0] || yellowItems[0] || null,
  };
}

/**
 * Composite Ascend Competitive Score (0 - 1000+):
 * 40% Normalized Earned Revenue + 30% Leverage (VND/hr) + 30% System Health
 */
export function computeSeasonScore(params: {
  earnedRevenueMonthlyVnd: number;
  effectiveHourlyRateVnd: number;
  weeklyOtgAvg: number;
  lmsGreenPct: number;
  streakDays: number;
}): {
  totalScore: number;
  revenueComponent: number;
  leverageComponent: number;
  healthComponent: number;
  arenaRank: 'Bronze' | 'Iron' | 'Silver' | 'Gold' | 'Amethyst';
} {
  // Normalize 100M VND/month => 1000 raw, capped softly around 1200
  const revRaw = Math.min(1200, (params.earnedRevenueMonthlyVnd / 100_000_000) * 1000);
  // Normalize 500k VND/hour => 1000 raw
  const levRaw = Math.min(1200, (params.effectiveHourlyRateVnd / 500_000) * 1000);
  // Health: OTG (600/wk = 500) + LMS Green (100% = 350) + Streak (30d = 150)
  const otgPart = Math.min(500, (params.weeklyOtgAvg / 600) * 500);
  const lmsPart = (Math.min(100, params.lmsGreenPct) / 100) * 350;
  const streakPart = Math.min(150, (params.streakDays / 30) * 150);
  const healthRaw = otgPart + lmsPart + streakPart;

  const revenueComponent = Math.round(revRaw * 0.4);
  const leverageComponent = Math.round(levRaw * 0.3);
  const healthComponent = Math.round(healthRaw * 0.3);
  const totalScore = revenueComponent + leverageComponent + healthComponent;

  let arenaRank: 'Bronze' | 'Iron' | 'Silver' | 'Gold' | 'Amethyst' = 'Bronze';
  if (totalScore >= 850) arenaRank = 'Amethyst';
  else if (totalScore >= 680) arenaRank = 'Gold';
  else if (totalScore >= 520) arenaRank = 'Silver';
  else if (totalScore >= 360) arenaRank = 'Iron';

  return {
    totalScore,
    revenueComponent,
    leverageComponent,
    healthComponent,
    arenaRank,
  };
}

export function computeFinanceSummary(rows: MonthlyFinanceRow[]) {
  const totalCash = rows.reduce((s, r) => s + r.cashCollectedVnd, 0);
  const totalEarned = rows.reduce((s, r) => s + r.earnedRevenueVnd, 0);
  const unearnedVault = Math.max(0, totalCash - totalEarned);
  const latest = rows[rows.length - 1];
  const cac =
    latest && latest.newStudents > 0
      ? Math.round(latest.marketingAndAffiliateCostVnd / latest.newStudents)
      : 0;
  // Avg 3tr/mo * 95% gross margin * avgRetentionMonths
  const ltgp = latest ? Math.round(3_000_000 * 0.95 * latest.avgRetentionMonths) : 15_675_000;
  const ltgpCacRatio = cac > 0 ? Number((ltgp / cac).toFixed(1)) : Infinity;
  const badChurnPct =
    latest && latest.activeStudentsStart > 0
      ? Number(((latest.badChurnCount / latest.activeStudentsStart) * 100).toFixed(1))
      : 0;
  const referralPct =
    latest && latest.activeStudentsStart > 0
      ? Number(((latest.referralNewCount / latest.activeStudentsStart) * 100).toFixed(1))
      : 0;

  return {
    totalCash,
    totalEarned,
    unearnedVault,
    cac,
    ltgp,
    ltgpCacRatio,
    badChurnPct,
    referralPct,
    isEternalGrowth: referralPct >= 15 && referralPct > badChurnPct && badChurnPct < 5,
  };
}
