import type {
  GearItem,
  LoadoutModule,
  MonthlyFinanceRow,
  StudentRecord,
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
 * Tính % nhịp duy trì thực tế (0-100) dựa trên lần làm gần nhất & chu kỳ giờ.
 * Đóng băng hoàn toàn khi bật Chế độ Tạm nghỉ (mượn cơ chế Bế quan).
 */
export function computeLiveSatiety(
  mod: LoadoutModule,
  seclusionActive: boolean,
  nowMs: number = Date.now()
): number {
  if (seclusionActive) return Math.round(mod.satiety);
  const elapsedHours = Math.max(0, (nowMs - mod.lastFedAt) / (1000 * 60 * 60));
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
    return { label: 'Ổn định', color: 'emerald', efficiency: 1.0, sealed: false };
  }
  if (satiety >= 20) {
    return { label: 'Đang nguội', color: 'amber', efficiency: 0.7, sealed: false };
  }
  if (satiety >= 1) {
    return { label: 'Sắp đứt nhịp', color: 'orange', efficiency: 0.3, sealed: false };
  }
  return { label: 'Tạm khóa (cần khôi phục)', color: 'rose', efficiency: 0.0, sealed: true };
}

const LEGACY_MODULE_ALIASES: Record<string, string> = {
  mod_cold_sniper: 'mod_community_intent',
};

/**
 * Luật Mắt Xích Yếu Nhất:
 * Độ sẵn sàng của 1 Quy trình bị giới hạn bởi Động cơ yếu nhất trong nhóm thành phần.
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

  for (const rawId of requiredModuleIds) {
    const id = LEGACY_MODULE_ALIASES[rawId] || rawId;
    const found = modules.find((m) => m.id === id);
    if (!found) continue;
    const sat = computeLiveSatiety(found, seclusionActive);
    const st = getModuleHealthState(sat);
    if (st.efficiency <= minEff) {
      minEff = st.efficiency;
      weakestName = found.name;
    }
    starBonus += found.stars * 2;
  }

  const powerPct = Math.round(minEff * (100 + starBonus));
  return { powerPct, weakestName: weakestName || 'Ổn định', ready: minEff > 0 };
}

/**
 * Công thức giảm dần hiệu suất cho 4 Năng lực nền:
 * 1-35 điểm: +1.5% | 36-75 điểm: +1.0% | 76+ điểm: +0.6%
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
    return { name: 'Bậc 5 · Kiến Trúc Sư Hệ Thống', bonusPct: 24, nextXp: null };
  }
  if (xp >= 100000 && currentTier >= 4) {
    return { name: 'Bậc 4 · Điều Phối Toàn Diện', bonusPct: 20, nextXp: 200000 };
  }
  if (xp >= 30000 && currentTier >= 3) {
    return { name: 'Bậc 3 · Vận Hành Chuyên Sâu', bonusPct: 16, nextXp: 100000 };
  }
  if (xp >= 5000) {
    return { name: 'Bậc 2 · Thành Thạo Hệ Thống', bonusPct: 8, nextXp: 30000 };
  }
  return { name: 'Bậc 1 · Đang Chuẩn Hóa', bonusPct: 0, nextXp: 5000 };
}

export function hasFourSymbolsResonance(gear: GearItem[]): boolean {
  const symbols = new Set(
    gear.filter((g) => g.socket_level >= 3 && g.durability_pct >= 50).map((g) => g.socket)
  );
  return symbols.size >= 4;
}

export interface PowerLoopPillar {
  id: 'product' | 'students' | 'content' | 'revenue';
  stepNum: number;
  title: string;
  shortName: string;
  scorePct: number;
  status: TrafficLight;
  summary: string;
  feedsInto: string;
  actionLabel: string;
  targetRoute:
    | { tab: 'system'; section: 'gear' | 'students' | 'loadout' | 'tiers' }
    | { tab: 'library'; section?: 'content' }
    | { tab: 'progress' };
}

/**
 * Bảng Mạnh Lên 4 Bánh Răng (mượn cơ chế Xanh/Vàng/Đỏ của Cổ Tiên Lộ):
 * Kết nối trực tiếp Sản phẩm Web LMS -> Học viên & Phụ huynh -> Video AutoEdit -> Doanh thu & Lên Cấp.
 */
export function computePowerLoop(params: {
  gear: GearItem[];
  modules: LoadoutModule[];
  students: StudentRecord[];
  publishedVideos: number;
  earnedRevenueMonthlyVnd: number;
  targetRevenueVnd: number;
  seclusionActive: boolean;
}): {
  pillars: PowerLoopPillar[];
  weakestPillar: PowerLoopPillar;
} {
  const {
    gear,
    modules,
    students,
    publishedVideos,
    earnedRevenueMonthlyVnd,
    targetRevenueVnd,
    seclusionActive,
  } = params;

  const webGear = gear.find((g) => g.slot === 'infrastructure_armor');
  const videoGear = gear.find((g) => g.slot === 'production_gloves');

  const webMilestonePct = webGear
    ? Math.round((webGear.completed_milestones.length / Math.max(1, webGear.upgrade_milestones.length)) * 100)
    : 40;
  const prodMod = modules.find((m) => m.id === 'mod_product_builder');
  const prodModSat = prodMod ? computeLiveSatiety(prodMod, seclusionActive) : 70;
  const productScore = Math.round(
    webMilestonePct * 0.55 + (webGear?.durability_pct ?? 75) * 0.25 + prodModSat * 0.2
  );

  const greenStudents = students.filter((s) => s.flag === 'green').length;
  const redStudents = students.filter((s) => s.flag === 'red').length;
  const greenPct = students.length ? Math.round((greenStudents / students.length) * 100) : 100;
  const coreMod = modules.find((m) => m.id === 'mod_core_steplock');
  const coreSat = coreMod ? computeLiveSatiety(coreMod, seclusionActive) : 80;
  const studentScore = Math.max(
    0,
    Math.min(100, Math.round(greenPct * 0.65 + coreSat * 0.35 - redStudents * 20))
  );

  const videoMod = modules.find((m) => m.id === 'mod_content_camera');
  const videoSat = videoMod ? computeLiveSatiety(videoMod, seclusionActive) : 55;
  const videoGearPct = videoGear
    ? Math.round((videoGear.completed_milestones.length / Math.max(1, videoGear.upgrade_milestones.length)) * 100)
    : 20;
  const videoVolPct = Math.min(100, Math.round((publishedVideos / 10) * 100));
  const contentScore = Math.round(videoVolPct * 0.4 + videoSat * 0.35 + videoGearPct * 0.25);

  const revRatioPct = Math.min(
    100,
    Math.round((earnedRevenueMonthlyVnd / Math.max(1, targetRevenueVnd)) * 100)
  );
  const diagMod = modules.find((m) => m.id === 'mod_monday_diag');
  const diagSat = diagMod ? computeLiveSatiety(diagMod, seclusionActive) : 70;
  const revenueScore = Math.round(revRatioPct * 0.7 + diagSat * 0.3);

  const toStatus = (score: number): TrafficLight =>
    score >= 70 ? 'green' : score >= 45 ? 'yellow' : 'red';

  const pillars: PowerLoopPillar[] = [
    {
      id: 'product',
      stepNum: 1,
      title: 'Web LMS & Báo Cáo Phụ Huynh',
      shortName: '1. Sản phẩm Web',
      scorePct: productScore,
      status: toStatus(productScore),
      summary: `${webGear?.completed_milestones.length || 0}/${webGear?.upgrade_milestones.length || 6} mốc nâng cấp · Độ bền ${webGear?.durability_pct || 0}%`,
      feedsInto: 'Giảm việc tay chân khi dạy → Phụ huynh thấy rõ lộ trình con',
      actionLabel: 'Mở lộ trình nâng Web',
      targetRoute: { tab: 'system', section: 'gear' },
    },
    {
      id: 'students',
      stepNum: 2,
      title: 'Học Viên & Truyền Miệng Zalo',
      shortName: '2. HV & Phụ huynh',
      scorePct: studentScore,
      status: redStudents > 0 ? 'red' : toStatus(studentScore),
      summary: `${greenPct}% HV Cờ Xanh (${students.length} bạn)${redStudents > 0 ? ` · ${redStudents} Cờ Đỏ!` : ''}`,
      feedsInto: 'Phụ huynh hài lòng → Tự giới thiệu (89% tin cậy VN) + Case Study thật',
      actionLabel: 'Xem lớp & Báo cáo PH',
      targetRoute: { tab: 'system', section: 'students' },
    },
    {
      id: 'content',
      stepNum: 3,
      title: 'Video AI (TramIELTS_AutoEdit)',
      shortName: '3. Video & Uy tín',
      scorePct: contentScore,
      status: toStatus(contentScore),
      summary: `${publishedVideos} video đã đăng · Nhịp Video ${videoSat}%`,
      feedsInto: 'Khách tự kiểm chứng cách dạy → Tự vào làm Test & nhắn Zalo',
      actionLabel: 'Mở 40 chủ đề Video',
      targetRoute: { tab: 'library', section: 'content' },
    },
    {
      id: 'revenue',
      stepNum: 4,
      title: 'Doanh Thu Thực & Lên Cấp',
      shortName: '4. Tiền & Chẩn đoán',
      scorePct: revenueScore,
      status: toStatus(revenueScore),
      summary: `${formatVnd(earnedRevenueMonthlyVnd)} / mục tiêu ${formatVnd(targetRevenueVnd)}`,
      feedsInto: 'Tạo dòng tiền & dư thời gian → Quay lại nâng cấp Sản phẩm (Bước 1)',
      actionLabel: 'Soi điểm nghẽn & Tiền',
      targetRoute: { tab: 'progress' },
    },
  ];

  const weakestPillar = [...pillars].sort((a, b) => a.scorePct - b.scorePct)[0];
  return { pillars, weakestPillar };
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
 * Cây Chẩn Đoán 6 Điểm Nghẽn Sáng Thứ Hai (đã điều chỉnh cho mô hình Sản phẩm + Video + Truyền miệng tại VN)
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
      label: 'Lõi sản phẩm: Học viên Cờ Xanh LMS',
      valueDisplay: `${week.lmsGreenPct}%`,
      targetDisplay: '≥ 85%',
      status: week.lmsGreenPct < 75 ? 'red' : week.lmsGreenPct < 85 ? 'yellow' : 'green',
      diagnosis: 'Học viên làm bài chưa đều — nguy cơ chững điểm, phụ huynh giảm niềm tin và mất nguồn truyền miệng.',
      prescription:
        'Ưu tiên xử lý 100% học viên Cờ Đỏ/Vàng ngay + gửi đầy đủ link parent-report.html kèm nhận xét rõ cho phụ huynh trước khi kéo thêm khách mới.',
      priority: 0,
    },
    {
      id: 'c1_volume',
      label: '1. Nhịp xây hệ thống (Điểm/tuần)',
      valueDisplay: `${week.actionPoints}đ`,
      targetDisplay: '≥ 500đ/tuần',
      status: week.actionPoints < 400 ? 'red' : week.actionPoints < 500 ? 'yellow' : 'green',
      diagnosis: 'Tuần qua chưa giữ đều khung 90 phút sáng cho 4 mảng (Web, Video AutoEdit, Chăm PH/Zalo, Cộng đồng).',
      prescription:
        'Khoan thay đổi chiến lược! Chỉ cần giữ đều khung 09:00–10:30 hoàn thành đủ 100 điểm/ngày trong 2 tuần liên tục để có đủ dữ liệu thật.',
      priority: 1,
    },
    {
      id: 'c2_leads',
      label: '2. Lượt quan tâm tự tìm tới (Inbound / Giới thiệu)',
      valueDisplay: `${week.engagedLeads} lượt`,
      targetDisplay: '≥ 8/tuần',
      status: week.engagedLeads < 4 ? 'red' : week.engagedLeads < 8 ? 'yellow' : 'green',
      diagnosis: 'Video ngắn chưa chạm đúng nỗi đau ở 3 giây đầu, hoặc chưa kích hoạt đủ nguồn Truyền miệng / Bài Test Chẩn Đoán công khai.',
      prescription:
        'Đổi góc Hook 3 giây đầu (tập trung lỗi sai thật + demo màn hình Web LMS & Báo cáo Phụ huynh), và chia sẻ kết quả học viên thật vào nhóm Zalo 389 / phụ huynh đang hài lòng.',
      priority: 2,
    },
    {
      id: 'c3_qual',
      label: '3. Tỷ lệ đúng tệp (Phụ huynh / Học viên có nhu cầu thật)',
      valueDisplay: `${qualPct}%`,
      targetDisplay: '≥ 50%',
      status: qualPct < 40 ? 'red' : qualPct < 50 ? 'yellow' : 'green',
      diagnosis: 'Nội dung đang kéo nhiều người xem giải trí hoặc tìm mẹo miễn phí thay vì phụ huynh cấp 2–3 / học viên cần lộ trình nghiêm túc.',
      prescription:
        'Tăng tỷ trọng video phân tích lộ trình dài hạn, demo Bản đồ Grab trên parent-report.html và đăng đều song song Facebook (tệp phụ huynh Gen X/Y).',
      priority: 3,
    },
    {
      id: 'c4_test',
      label: '4. Tỷ lệ hoàn thành Bài Test Chẩn Đoán',
      valueDisplay: `${testPct}%`,
      targetDisplay: '≥ 70%',
      status: testPct < 60 ? 'red' : testPct < 70 ? 'yellow' : 'green',
      diagnosis: 'Bài test quá dài/khó mở trên điện thoại Zalo hoặc phản hồi hướng dẫn chậm khiến phụ huynh/học sinh bỏ dở.',
      prescription:
        'Rút gọn bản Test công khai xuống 10–15 phút chạy mượt trên điện thoại, trả link nhanh trong <15 phút và nhắc nhẹ lịch sự sau 24 giờ.',
      priority: 4,
    },
    {
      id: 'c5_show',
      label: '5. Tỷ lệ vào buổi tư vấn lộ trình (Google Meet)',
      valueDisplay: `${showPct}%`,
      targetDisplay: '≥ 80%',
      status: showPct < 70 ? 'red' : showPct < 80 ? 'yellow' : 'green',
      diagnosis: 'Phụ huynh ngại bị chèo kéo bán khóa học hoặc quên lịch hẹn.',
      prescription:
        'Gửi trước ảnh mờ Hồ sơ Chẩn đoán kèm câu nói rõ: "Em chiếu 25 phút phân tích điểm hổng + lộ trình cho con, phụ huynh tham khảo thoải mái không ép đăng ký".',
      priority: 5,
    },
    {
      id: 'c6_close',
      label: '6. Tỷ lệ đăng ký sau tư vấn (Close Rate)',
      valueDisplay: `${closePct}%`,
      targetDisplay: '≥ 35%',
      status: closePct < 25 ? 'red' : closePct < 35 ? 'yellow' : 'green',
      diagnosis: 'Báo học phí trước khi cho phụ huynh thấy tận mắt Web LMS & mẫu Báo cáo Phụ huynh, hoặc chưa đưa phương án Nhóm 250k / Hybrid 1,19tr cho ngân sách vừa.',
      prescription:
        'Luôn demo trực tiếp Web LMS + mở mẫu parent-report.html thật trên màn hình trước khi chiếu bảng giá 1 trang; gửi thêm video 8–10p giới thiệu cách dạy trước buổi Meet.',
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
 * Điểm Hệ Thống (0 - 1000+):
 * 40% Doanh thu thực dạy + 30% Giá trị/giờ dạy + 30% Sức khỏe hệ thống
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
  const revRaw = Math.min(1200, (params.earnedRevenueMonthlyVnd / 100_000_000) * 1000);
  const levRaw = Math.min(1200, (params.effectiveHourlyRateVnd / 500_000) * 1000);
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
