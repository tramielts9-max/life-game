import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import presetRaw from '../../data/tram_ielts_preset.json';
import playbooksRaw from '../../data/playbooks_and_scripts.json';
import rulesRaw from '../../data/cotienlo_engine_rules.json';
import type {
  AbTestEntry,
  AchievementItem,
  ActiveTab,
  CloudSyncConfig,
  CompetitorChannel,
  ContentStatus,
  DailyLog,
  GearItem,
  LoadoutModule,
  MonthlyFinanceRow,
  PricingConfig,
  RoleType,
  SlotType,
  StudentRecord,
  ThemeMode,
  TierConfig,
  WeeklyFunnelRow,
} from '../types';
import { getTodayKey } from '../lib/engine';

export interface GameState {
  activeTab: ActiveTab;
  themeMode: ThemeMode;
  displayName: string;
  mainDiscipline: string;
  subDisciplines: string[];
  activeTitle: string;

  // Vertical Progression
  currentTier: number;
  currentSubStage: number; // 1..4
  currentXp: number;
  disciplineXp: number;
  weeklyInsights: number;
  optimalDailyTeachingCap: number;
  seclusionActive: boolean;
  seasonNumber: number;
  seasonXp: number;
  campaignStartDate: string;

  // 4 Năng lực nền
  attributes: {
    vitality: number;
    execution: number;
    focus: number;
    agility: number;
    unspentPoints: number;
  };

  // Editable Game Systems
  pricing: PricingConfig;
  tiers: TierConfig[];
  modules: LoadoutModule[];
  gear: GearItem[];
  achievements: AchievementItem[];

  // Daily & 100-Day Tracker
  dailyLogs: Record<string, DailyLog>;
  diceCompletedDays: string[];

  // Diagnostics, Finance & Students
  weeklyFunnel: WeeklyFunnelRow[];
  monthlyFinance: MonthlyFinanceRow[];
  abTests: AbTestEntry[];
  students: StudentRecord[];
  assetGarden: {
    publishedVideos: number;
    cleanCaseStudies: number;
    activeAffiliates: number;
  };

  // Playbooks & Progress
  contentStatuses: Record<number, ContentStatus>;
  chapterChecklistDone: Record<string, boolean>;

  // Competitive & Cloud
  competitors: CompetitorChannel[];
  cloudConfig: CloudSyncConfig;

  // Actions
  setActiveTab: (tab: ActiveTab) => void;
  toggleTheme: () => void;
  toggleSeclusion: () => void;
  toggleOtgBlock: (blockId: string) => void;
  logTeachingSession: (kind: '1on1' | 'group', delta: number, groupSize?: number) => void;
  toggleDiceDay: (dayIndex: number) => void;

  // Ascension & Tiers (Editable)
  toggleBreakthroughMaterial: (tierNum: number, matId: string) => void;
  addBreakthroughMaterial: (tierNum: number, label: string) => void;
  deleteBreakthroughMaterial: (tierNum: number, matId: string) => void;
  updateTierTarget: (tierNum: number, earnedRevenueVnd: number, targetStudents: number) => void;
  executeBreakthrough: (override?: boolean) => void;
  spendAttributePoint: (attr: 'vitality' | 'execution' | 'focus' | 'agility') => void;
  grantBonusXp: (amount: number, reason?: string) => void;

  // Engine Modules
  feedModule: (modId: string) => void;
  rescueModule: (modId: string) => void;
  upgradeModuleStar: (modId: string) => void;
  addCustomModule: (payload: {
    name: string;
    role: RoleType;
    slot_type: SlotType;
    description: string;
    feed_cadence_hours: number;
    feed_action: string;
  }) => void;
  deleteModule: (modId: string) => void;

  // 4 Infrastructures (Web LMS, AutoEdit, Zalo, Brand)
  repairGear: (slot: string) => void;
  enhanceGear: (slot: string) => void;
  upgradeGearSocket: (slot: string) => void;
  toggleGearMilestone: (slot: string, index: number) => void;

  // Diagnostics, Finance, Students, Tests
  addWeeklyFunnel: (row: Omit<WeeklyFunnelRow, 'id'>) => void;
  updateWeeklyFunnel: (id: string, patch: Partial<WeeklyFunnelRow>) => void;
  addMonthlyFinance: (row: Omit<MonthlyFinanceRow, 'id'>) => void;
  addAbTest: (entry: Omit<AbTestEntry, 'id'>) => void;
  updateAbTestResult: (id: string, result: 'running' | 'win' | 'loss', learning?: string) => void;
  addStudent: (student: Omit<StudentRecord, 'id'>) => void;
  updateStudent: (id: string, patch: Partial<StudentRecord>) => void;
  deleteStudent: (id: string) => void;
  updateAssetGarden: (
    patch: Partial<{ publishedVideos: number; cleanCaseStudies: number; activeAffiliates: number }>
  ) => void;

  // Playbooks & Checklists
  cycleContentStatus: (contentId: number) => void;
  toggleChapterChecklist: (chapterNum: number, idx: number) => void;

  // Arena, Competitors & Achievements
  addCompetitor: (c: Omit<CompetitorChannel, 'id'>) => void;
  deleteCompetitor: (id: string) => void;
  toggleAchievement: (achId: string) => void;
  setActiveTitle: (title: string) => void;

  // Config & Backup
  updateProfile: (
    patch: Partial<{ displayName: string; mainDiscipline: string; optimalDailyTeachingCap: number }>
  ) => void;
  updatePricing: (patch: Partial<PricingConfig>) => void;
  updateCloudConfig: (patch: Partial<CloudSyncConfig>) => void;
  importStateJson: (jsonStr: string) => boolean;
  resetToPreset: () => void;
}

const now = Date.now();

const GEAR_TO_MODULE: Record<string, string> = {
  infrastructure_armor: 'mod_product_builder',
  production_gloves: 'mod_content_camera',
  operations_boots: 'mod_warm_followup',
  brand_accessory: 'mod_warm_followup',
};

function applyTierXpGain(
  state: {
    currentTier: number;
    currentSubStage: number;
    currentXp: number;
    tiers: TierConfig[];
    attributes: GameState['attributes'];
  },
  gainedXp: number
) {
  let nextXp = state.currentXp + gainedXp;
  let nextSub = state.currentSubStage;
  let nextUnspent = state.attributes.unspentPoints;
  const tierCfg = state.tiers.find((t) => t.tier === state.currentTier);
  if (tierCfg) {
    while (nextSub < 4 && nextXp >= tierCfg.xp_steps[nextSub - 1]) {
      nextXp -= tierCfg.xp_steps[nextSub - 1];
      nextSub += 1;
      nextUnspent += 2;
    }
    if (nextSub === 4) {
      nextXp = Math.min(nextXp, tierCfg.xp_steps[3]);
    }
  }
  return { nextXp, nextSub, nextUnspent };
}

function buildInitialModules(): LoadoutModule[] {
  return presetRaw.loadout_modules.map((m) => ({
    id: m.id,
    name: m.name,
    role: m.role as RoleType,
    slot_type: m.slot_type as SlotType,
    is_core_pillar: Boolean((m as { is_core_pillar?: boolean }).is_core_pillar),
    unlock_tier: m.unlock_tier,
    description: m.description,
    feed_cadence_hours: m.feed_cadence_hours,
    feed_action: m.feed_action,
    rescue_protocol: m.rescue_protocol,
    mastery_xp_per_use: m.mastery_xp_per_use,
    mastery_xp: m.stars * 400,
    stars: m.stars,
    satiety: m.satiety,
    lastFedAt: now - 4 * 3600 * 1000,
    equipped: m.unlock_tier <= 1,
  }));
}

function buildInitialGear(): GearItem[] {
  return presetRaw.gear_equipment.map((g) => ({
    slot: g.slot,
    name: g.name,
    rarity: g.rarity as GearItem['rarity'],
    enhance_level: g.enhance_level,
    pity_progress: 0,
    durability_pct: g.durability_pct,
    socket: g.socket as GearItem['socket'],
    socket_level: g.enhance_level >= 4 ? 3 : 2,
    upgrade_milestones: g.upgrade_milestones,
    completed_milestones: [0],
  }));
}

function buildInitialStudents(): StudentRecord[] {
  return [
    {
      id: 'st_1',
      name: 'Học viên 1-1 #1 (Online)',
      packageType: '1on1_300k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 2,
      lmsCompletionPct: 92,
      flag: 'green',
      paidUntilDate: '2027-01-15',
      note: 'Aim 7.0 — theo dõi qua parent-report.html',
    },
    {
      id: 'st_2',
      name: 'Học viên 1-1 #2 (Online)',
      packageType: '1on1_300k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 2,
      lmsCompletionPct: 88,
      flag: 'green',
      paidUntilDate: '2027-01-18',
      note: 'Cấp 3 — tập trung Reading Đọc Trọn Mạch',
    },
    {
      id: 'st_3',
      name: 'Học viên 1-1 #3 (Online)',
      packageType: '1on1_300k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 3,
      lmsCompletionPct: 74,
      flag: 'yellow',
      paidUntilDate: '2027-01-10',
      note: 'Bận thi học kỳ, cần giảm nhẹ tải bài & báo phụ huynh',
    },
    {
      id: 'st_4',
      name: 'Học viên 1-1 #4 (Trực tiếp)',
      packageType: '1on1_300k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 2,
      lmsCompletionPct: 90,
      flag: 'green',
      paidUntilDate: '2027-01-20',
      note: 'Lớp dạy trực tiếp hiện tại',
    },
    {
      id: 'st_5',
      name: 'Nhóm Đôi A — Bạn 1',
      packageType: 'group_250k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 2,
      lmsCompletionPct: 95,
      flag: 'green',
      paidUntilDate: '2027-01-14',
      note: 'Nhóm 2 bạn 250k/ca (500k/ca)',
    },
    {
      id: 'st_6',
      name: 'Nhóm Đôi A — Bạn 2',
      packageType: 'group_250k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 2,
      lmsCompletionPct: 86,
      flag: 'green',
      paidUntilDate: '2027-01-14',
      note: 'Nhóm 2 bạn 250k/ca',
    },
    {
      id: 'st_7',
      name: 'Nhóm Đôi B — Bạn 1 (Trực tiếp)',
      packageType: 'group_250k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 2,
      lmsCompletionPct: 88,
      flag: 'green',
      paidUntilDate: '2027-01-22',
      note: 'Lớp đôi trực tiếp',
    },
    {
      id: 'st_8',
      name: 'Nhóm Đôi B — Bạn 2 (Trực tiếp)',
      packageType: 'group_250k',
      billingCycle: '4_weeks',
      sessionsPerWeek: 2,
      lmsCompletionPct: 82,
      flag: 'yellow',
      paidUntilDate: '2027-01-22',
      note: 'Cần nhắc nộp Writing định kỳ',
    },
  ];
}

function createDefaultState() {
  const today = getTodayKey();
  return {
    activeTab: 'today' as ActiveTab,
    themeMode: 'light' as ThemeMode,
    displayName: presetRaw.starting_profile.display_name,
    mainDiscipline: presetRaw.starting_profile.main_discipline,
    subDisciplines: [...presetRaw.starting_profile.sub_disciplines],
    activeTitle: 'Xây Hệ Thống Trạm IELTS · Cấp 1',

    currentTier: 1,
    currentSubStage: 4,
    currentXp: 680,
    disciplineXp: 3800,
    weeklyInsights: 1,
    optimalDailyTeachingCap: 4,
    seclusionActive: false,
    seasonNumber: 1,
    seasonXp: 420,
    campaignStartDate: today,

    attributes: {
      vitality: presetRaw.starting_profile.potential_attributes.vitality,
      execution: presetRaw.starting_profile.potential_attributes.execution,
      focus: presetRaw.starting_profile.potential_attributes.focus,
      agility: presetRaw.starting_profile.potential_attributes.agility,
      unspentPoints: 3,
    },

    pricing: {
      core1on1Vnd: 300000,
      group2to4Vnd: 250000,
      hybrid4wVnd: 1190000,
      anchorVipOfflineVnd: 600000,
      pack12w1on1Vnd: 6800000,
      pack12wGroupVnd: 5600000,
    },

    tiers: JSON.parse(JSON.stringify(presetRaw.tiers)) as TierConfig[],
    modules: buildInitialModules(),
    gear: buildInitialGear(),
    achievements: presetRaw.achievements_and_titles.map((a) => ({
      ...a,
      unlocked: false,
    })) as AchievementItem[],

    dailyLogs: {
      [today]: {
        date: today,
        completedOtgIds: [],
        totalPoints: 0,
        sessions1on1: 0,
        sessionsGroup: 0,
        groupStudentsTotal: 0,
        seclusionActive: false,
      },
    },
    diceCompletedDays: [],

    weeklyFunnel: [
      {
        id: 'wk_0',
        weekLabel: 'Tuần 0 (Mốc xuất phát)',
        actionPoints: 260,
        reachAndMessages: 25,
        engagedLeads: 3,
        greenYellowQualified: 2,
        testsCompleted: 2,
        meetShows: 1,
        closes: 1,
        cashCollected30dVnd: 2400000,
        earnedRevenueWeekVnd: 5000000,
        lmsGreenPct: 86,
        mainSource: 'REF' as const,
      },
    ] as WeeklyFunnelRow[],

    monthlyFinance: [
      {
        id: 'mo_0',
        month: 'Tháng 0 (Xuất phát)',
        cashCollectedVnd: 20000000,
        earnedRevenueVnd: 20000000,
        marketingAndAffiliateCostVnd: 0,
        newStudents: 1,
        avgRetentionMonths: 5.5,
        activeStudentsStart: 8,
        badChurnCount: 0,
        referralNewCount: 1,
        goldenHourFillPct: 25,
      },
    ],

    abTests: [
      {
        id: 'ab_1',
        week: 'Tuần 1',
        channel: 'Zalo Phụ Huynh & parent-report.html',
        control: 'Gửi nhận xét dạng chữ thuần trên Zalo',
        variant: 'Gửi link Báo cáo Lộ trình kiểu Grab + 2 dòng tóm tắt tiến độ',
        metric: 'Tỷ lệ phụ huynh phản hồi tích cực & giới thiệu bạn bè',
        result: 'running' as const,
        learning: 'Đo xem trải nghiệm báo cáo trực quan có tăng độ tin tưởng và truyền miệng không.',
      },
    ] as AbTestEntry[],

    students: buildInitialStudents(),
    assetGarden: {
      publishedVideos: 0,
      cleanCaseStudies: 10,
      activeAffiliates: 0,
    },

    contentStatuses: {},
    chapterChecklistDone: {},

    competitors: [
      {
        id: 'comp_1',
        name: 'DOL English (IELTS Đình Lực)',
        platform: 'Facebook' as const,
        weeklyPosts: 7,
        followers: '200k+',
        edgeNote: 'Học cách làm truyền thông rõ phương pháp & bảng điểm thật; lợi thế của Trạm IELTS là bám sát 1-1/nhóm nhỏ + Web LMS & báo cáo phụ huynh trực quan.',
      },
      {
        id: 'comp_2',
        name: 'Kênh Giáo Viên IELTS Độc Lập (6.5–8.0)',
        platform: 'TikTok' as const,
        weeklyPosts: 4,
        followers: '25k',
        edgeNote: 'Học cách viết Hook 3 giây đầu; lợi thế của mình là TramIELTS_AutoEdit giúp ra clip đều mà tốn ít sức dựng.',
      },
    ] as CompetitorChannel[],

    cloudConfig: {
      provider: 'none' as const,
      supabaseUrl: '',
      supabaseAnonKey: '',
      publicHandle: 'phuc-tram-ielts',
      shareToPublicLeaderboard: true,
    },
  };
}

export const STATIC_PLAYBOOKS = playbooksRaw;
export const STATIC_RULES = rulesRaw;
export const STATIC_PRESET = presetRaw;

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      ...createDefaultState(),

      setActiveTab: (tab) => set({ activeTab: tab }),

      toggleTheme: () =>
        set((state) => {
          const next: ThemeMode = state.themeMode === 'light' ? 'dark' : 'light';
          try {
            localStorage.setItem('ascend_theme_mode', next);
            document.documentElement.classList.toggle('dark-theme', next === 'dark');
          } catch {}
          return { themeMode: next };
        }),

      toggleSeclusion: () =>
        set((state) => {
          const next = !state.seclusionActive;
          const today = getTodayKey();
          const curLog = state.dailyLogs[today] || {
            date: today,
            completedOtgIds: [],
            totalPoints: 0,
            sessions1on1: 0,
            sessionsGroup: 0,
            groupStudentsTotal: 0,
            seclusionActive: next,
          };
          const updatedModules = next
            ? state.modules
            : state.modules.map((m) => ({ ...m, lastFedAt: Date.now() }));
          return {
            seclusionActive: next,
            modules: updatedModules,
            dailyLogs: {
              ...state.dailyLogs,
              [today]: { ...curLog, seclusionActive: next },
            },
          };
        }),

      toggleOtgBlock: (blockId) =>
        set((state) => {
          const today = getTodayKey();
          const block = presetRaw.daily_open_to_goal.blocks.find((b) => b.id === blockId);
          if (!block) return state;

          const curLog: DailyLog = state.dailyLogs[today] || {
            date: today,
            completedOtgIds: [],
            totalPoints: 0,
            sessions1on1: 0,
            sessionsGroup: 0,
            groupStudentsTotal: 0,
            seclusionActive: state.seclusionActive,
          };

          const exists = curLog.completedOtgIds.includes(blockId);
          const nextIds = exists
            ? curLog.completedOtgIds.filter((id) => id !== blockId)
            : [...curLog.completedOtgIds, blockId];
          const nextPts = nextIds.reduce((sum, id) => {
            const b = presetRaw.daily_open_to_goal.blocks.find((x) => x.id === id);
            return sum + (b ? b.points : 0);
          }, 0);

          let nextXp = state.currentXp;
          let nextSub = state.currentSubStage;
          let nextUnspent = state.attributes.unspentPoints;
          let nextDiscXp = state.disciplineXp;
          let nextSeasonXp = state.seasonXp;
          let nextModules = state.modules;
          let nextDice = state.diceCompletedDays;

          if (!exists) {
            const gainedXp = Math.round(block.points * 3.5);
            const prog = applyTierXpGain(state, gainedXp);
            nextXp = prog.nextXp;
            nextSub = prog.nextSub;
            nextUnspent = prog.nextUnspent;
            nextDiscXp += Math.round(block.points * 4);
            nextSeasonXp += Math.round(block.points * 1.5);

            nextModules = state.modules.map((m) =>
              m.id === block.feeds_module
                ? {
                    ...m,
                    satiety: 100,
                    lastFedAt: Date.now(),
                    mastery_xp: m.mastery_xp + m.mastery_xp_per_use,
                  }
                : m
            );

            if (nextPts >= 100 && !nextDice.includes(today)) {
              nextDice = [...nextDice, today];
            }
          }

          return {
            currentXp: nextXp,
            currentSubStage: nextSub,
            disciplineXp: nextDiscXp,
            seasonXp: nextSeasonXp,
            attributes: { ...state.attributes, unspentPoints: nextUnspent },
            modules: nextModules,
            diceCompletedDays: nextDice,
            dailyLogs: {
              ...state.dailyLogs,
              [today]: {
                ...curLog,
                completedOtgIds: nextIds,
                totalPoints: nextPts,
              },
            },
          };
        }),

      logTeachingSession: (kind, delta, groupSize = 2) =>
        set((state) => {
          const today = getTodayKey();
          const curLog: DailyLog = state.dailyLogs[today] || {
            date: today,
            completedOtgIds: [],
            totalPoints: 0,
            sessions1on1: 0,
            sessionsGroup: 0,
            groupStudentsTotal: 0,
            seclusionActive: state.seclusionActive,
          };

          const next1on1 =
            kind === '1on1' ? Math.max(0, curLog.sessions1on1 + delta) : curLog.sessions1on1;
          const nextGroup =
            kind === 'group' ? Math.max(0, curLog.sessionsGroup + delta) : curLog.sessionsGroup;
          const nextGroupStudents =
            kind === 'group'
              ? Math.max(0, curLog.groupStudentsTotal + delta * groupSize)
              : curLog.groupStudentsTotal;

          const totalAfter = next1on1 + nextGroup;
          const withinCap = totalAfter <= state.optimalDailyTeachingCap;

          return {
            disciplineXp: delta > 0 ? state.disciplineXp + 45 : state.disciplineXp,
            modules:
              delta > 0 && withinCap
                ? state.modules.map((m) =>
                    m.id === 'mod_calendar_shield'
                      ? { ...m, satiety: Math.min(100, m.satiety + 15), lastFedAt: Date.now() }
                      : m
                  )
                : state.modules,
            dailyLogs: {
              ...state.dailyLogs,
              [today]: {
                ...curLog,
                sessions1on1: next1on1,
                sessionsGroup: nextGroup,
                groupStudentsTotal: nextGroupStudents,
              },
            },
          };
        }),

      toggleDiceDay: (dayIndex) =>
        set((state) => {
          const key = `day_${dayIndex + 1}`;
          const exists = state.diceCompletedDays.includes(key);
          return {
            diceCompletedDays: exists
              ? state.diceCompletedDays.filter((k) => k !== key)
              : [...state.diceCompletedDays, key],
          };
        }),

      toggleBreakthroughMaterial: (tierNum, matId) =>
        set((state) => {
          let markedDone = false;
          const nextTiers = state.tiers.map((t) =>
            t.tier === tierNum
              ? {
                  ...t,
                  breakthrough_to_next: {
                    ...t.breakthrough_to_next,
                    required_materials: t.breakthrough_to_next.required_materials.map((m) => {
                      if (m.id !== matId) return m;
                      markedDone = !m.done;
                      return { ...m, done: !m.done };
                    }),
                  },
                }
              : t
          );
          if (!markedDone) return { tiers: nextTiers };
          const prog = applyTierXpGain(state, 90);
          return {
            tiers: nextTiers,
            currentXp: prog.nextXp,
            currentSubStage: prog.nextSub,
            seasonXp: state.seasonXp + 60,
            disciplineXp: state.disciplineXp + 90,
            attributes: { ...state.attributes, unspentPoints: prog.nextUnspent },
          };
        }),

      addBreakthroughMaterial: (tierNum, label) =>
        set((state) => {
          const trimmed = label.trim();
          if (!trimmed) return state;
          return {
            tiers: state.tiers.map((t) =>
              t.tier === tierNum
                ? {
                    ...t,
                    breakthrough_to_next: {
                      ...t.breakthrough_to_next,
                      required_materials: [
                        ...t.breakthrough_to_next.required_materials,
                        {
                          id: `custom_${Date.now()}`,
                          label: trimmed,
                          done: false,
                          editable: true,
                        },
                      ],
                    },
                  }
                : t
            ),
          };
        }),

      deleteBreakthroughMaterial: (tierNum, matId) =>
        set((state) => ({
          tiers: state.tiers.map((t) =>
            t.tier === tierNum
              ? {
                  ...t,
                  breakthrough_to_next: {
                    ...t.breakthrough_to_next,
                    required_materials: t.breakthrough_to_next.required_materials.filter(
                      (m) => m.id !== matId
                    ),
                  },
                }
              : t
          ),
        })),

      updateTierTarget: (tierNum, earnedRevenueVnd, targetStudents) =>
        set((state) => ({
          tiers: state.tiers.map((t) =>
            t.tier === tierNum
              ? {
                  ...t,
                  target_earned_revenue_vnd: earnedRevenueVnd,
                  target_active_students: targetStudents,
                }
              : t
          ),
        })),

      executeBreakthrough: (override = false) =>
        set((state) => {
          if (state.currentTier >= 5) return state;
          const curTierCfg = state.tiers.find((t) => t.tier === state.currentTier);
          if (!curTierCfg) return state;
          const allDone = curTierCfg.breakthrough_to_next.required_materials.every((m) => m.done);
          if (!override && (!allDone || state.currentSubStage < 4)) {
            return state;
          }
          const nextTier = state.currentTier + 1;
          return {
            currentTier: nextTier,
            currentSubStage: 1,
            currentXp: 0,
            seasonXp: state.seasonXp + 500,
            activeTitle: `Xây Hệ Thống Trạm IELTS · Cấp ${nextTier}`,
            attributes: {
              ...state.attributes,
              unspentPoints: state.attributes.unspentPoints + 5,
            },
            modules: state.modules.map((m) =>
              m.unlock_tier <= nextTier ? { ...m, equipped: true, lastFedAt: Date.now() } : m
            ),
          };
        }),

      spendAttributePoint: (attr) =>
        set((state) => {
          if (state.attributes.unspentPoints <= 0) return state;
          return {
            attributes: {
              ...state.attributes,
              [attr]: state.attributes[attr] + 1,
              unspentPoints: state.attributes.unspentPoints - 1,
            },
          };
        }),

      grantBonusXp: (amount) =>
        set((state) => {
          const prog = applyTierXpGain(state, amount);
          return {
            currentXp: prog.nextXp,
            currentSubStage: prog.nextSub,
            disciplineXp: state.disciplineXp + amount,
            seasonXp: state.seasonXp + Math.round(amount * 0.5),
            attributes: { ...state.attributes, unspentPoints: prog.nextUnspent },
          };
        }),

      feedModule: (modId) =>
        set((state) => ({
          seasonXp: state.seasonXp + 30,
          disciplineXp: state.disciplineXp + 40,
          modules: state.modules.map((m) =>
            m.id === modId
              ? {
                  ...m,
                  satiety: 100,
                  lastFedAt: Date.now(),
                  mastery_xp: m.mastery_xp + m.mastery_xp_per_use,
                }
              : m
          ),
        })),

      rescueModule: (modId) =>
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === modId
              ? {
                  ...m,
                  satiety: 70,
                  lastFedAt: Date.now(),
                }
              : m
          ),
        })),

      upgradeModuleStar: (modId) =>
        set((state) => ({
          modules: state.modules.map((m) =>
            m.id === modId && m.stars < 5
              ? { ...m, stars: m.stars + 1, mastery_xp: m.mastery_xp + 250 }
              : m
          ),
        })),

      addCustomModule: (payload) =>
        set((state) => ({
          modules: [
            ...state.modules,
            {
              id: `mod_custom_${Date.now()}`,
              name: payload.name.trim(),
              role: payload.role,
              slot_type: payload.slot_type,
              unlock_tier: state.currentTier,
              description: payload.description.trim() || 'Động cơ tùy chỉnh bạn tự thêm.',
              feed_cadence_hours: Math.max(12, payload.feed_cadence_hours),
              feed_action: payload.feed_action.trim() || 'Hoàn thành chu kỳ duy trì định kỳ',
              rescue_protocol: 'Thực hiện lại 1 phiên làm việc thật để khôi phục nhịp.',
              mastery_xp_per_use: 40,
              mastery_xp: 0,
              stars: 1,
              satiety: 100,
              lastFedAt: Date.now(),
              equipped: true,
            },
          ],
        })),

      deleteModule: (modId) =>
        set((state) => ({
          modules: state.modules.filter((m) => m.id !== modId || m.is_core_pillar),
        })),

      repairGear: (slot) =>
        set((state) => {
          const linkedModId = GEAR_TO_MODULE[slot];
          return {
            gear: state.gear.map((g) => (g.slot === slot ? { ...g, durability_pct: 100 } : g)),
            modules: linkedModId
              ? state.modules.map((m) =>
                  m.id === linkedModId ? { ...m, satiety: 100, lastFedAt: Date.now() } : m
                )
              : state.modules,
          };
        }),

      enhanceGear: (slot) =>
        set((state) => {
          const prog = applyTierXpGain(state, 80);
          return {
            currentXp: prog.nextXp,
            currentSubStage: prog.nextSub,
            attributes: { ...state.attributes, unspentPoints: prog.nextUnspent },
            gear: state.gear.map((g) => {
              if (g.slot !== slot || g.enhance_level >= 10) return g;
              const nextLv = g.enhance_level + 1;
              const rarities: GearItem['rarity'][] = [
                'Common',
                'Uncommon',
                'Rare',
                'Epic',
                'Legendary',
                'Mythic',
              ];
              const rarityIdx = Math.min(rarities.length - 1, Math.floor(nextLv / 2));
              return {
                ...g,
                enhance_level: nextLv,
                rarity: rarities[rarityIdx],
                pity_progress: 0,
                durability_pct: Math.min(100, g.durability_pct + 20),
              };
            }),
            seasonXp: state.seasonXp + 80,
          };
        }),

      upgradeGearSocket: (slot) =>
        set((state) => ({
          gear: state.gear.map((g) =>
            g.slot === slot && g.socket_level < 7 ? { ...g, socket_level: g.socket_level + 1 } : g
          ),
        })),

      toggleGearMilestone: (slot, index) =>
        set((state) => {
          let completedNow = false;
          const nextGear = state.gear.map((g) => {
            if (g.slot !== slot) return g;
            const exists = g.completed_milestones.includes(index);
            completedNow = !exists;
            const nextCompleted = exists
              ? g.completed_milestones.filter((i) => i !== index)
              : [...g.completed_milestones, index];
            const nextDur = completedNow
              ? Math.min(100, g.durability_pct + 15)
              : g.durability_pct;
            const nextLv = Math.max(g.enhance_level, Math.min(10, nextCompleted.length * 2));
            return {
              ...g,
              completed_milestones: nextCompleted,
              durability_pct: nextDur,
              enhance_level: nextLv,
            };
          });

          if (!completedNow) return { gear: nextGear };

          const linkedModId = GEAR_TO_MODULE[slot];
          const prog = applyTierXpGain(state, 120);
          return {
            gear: nextGear,
            currentXp: prog.nextXp,
            currentSubStage: prog.nextSub,
            seasonXp: state.seasonXp + 80,
            disciplineXp: state.disciplineXp + 120,
            attributes: { ...state.attributes, unspentPoints: prog.nextUnspent },
            modules: linkedModId
              ? state.modules.map((m) =>
                  m.id === linkedModId
                    ? {
                        ...m,
                        satiety: 100,
                        lastFedAt: Date.now(),
                        mastery_xp: m.mastery_xp + m.mastery_xp_per_use,
                      }
                    : m
                )
              : state.modules,
          };
        }),

      addWeeklyFunnel: (row) =>
        set((state) => ({
          weeklyFunnel: [...state.weeklyFunnel, { ...row, id: `wk_${Date.now()}` }],
          weeklyInsights: state.weeklyInsights + 1,
          seasonXp: state.seasonXp + 150,
          modules: state.modules.map((m) =>
            m.id === 'mod_monday_diag'
              ? { ...m, satiety: 100, lastFedAt: Date.now(), mastery_xp: m.mastery_xp + 70 }
              : m
          ),
        })),

      updateWeeklyFunnel: (id, patch) =>
        set((state) => ({
          weeklyFunnel: state.weeklyFunnel.map((w) => (w.id === id ? { ...w, ...patch } : w)),
        })),

      addMonthlyFinance: (row) =>
        set((state) => ({
          monthlyFinance: [...state.monthlyFinance, { ...row, id: `mo_${Date.now()}` }],
          modules: state.modules.map((m) =>
            m.id === 'mod_cashflow_vault'
              ? { ...m, satiety: 100, lastFedAt: Date.now(), mastery_xp: m.mastery_xp + 50 }
              : m
          ),
        })),

      addAbTest: (entry) =>
        set((state) => ({
          abTests: [{ ...entry, id: `ab_${Date.now()}` }, ...state.abTests],
        })),

      updateAbTestResult: (id, result, learning) =>
        set((state) => ({
          abTests: state.abTests.map((t) =>
            t.id === id ? { ...t, result, learning: learning ?? t.learning } : t
          ),
        })),

      addStudent: (student) =>
        set((state) => ({
          students: [...state.students, { ...student, id: `st_${Date.now()}` }],
        })),

      updateStudent: (id, patch) =>
        set((state) => ({
          students: state.students.map((s) => (s.id === id ? { ...s, ...patch } : s)),
          modules:
            patch.flag === 'green'
              ? state.modules.map((m) =>
                  m.id === 'mod_core_steplock'
                    ? { ...m, satiety: Math.min(100, m.satiety + 10), lastFedAt: Date.now() }
                    : m
                )
              : state.modules,
        })),

      deleteStudent: (id) =>
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        })),

      updateAssetGarden: (patch) =>
        set((state) => ({
          assetGarden: { ...state.assetGarden, ...patch },
        })),

      cycleContentStatus: (contentId) =>
        set((state) => {
          const order: ContentStatus[] = ['todo', 'scripting', 'filmed', 'published'];
          const cur = state.contentStatuses[contentId] || 'todo';
          const next = order[(order.indexOf(cur) + 1) % order.length];
          const deltaPub = next === 'published' ? 1 : cur === 'published' ? -1 : 0;
          const prog = next === 'published' ? applyTierXpGain(state, 100) : null;
          return {
            contentStatuses: { ...state.contentStatuses, [contentId]: next },
            assetGarden: {
              ...state.assetGarden,
              publishedVideos: Math.max(0, state.assetGarden.publishedVideos + deltaPub),
            },
            currentXp: prog ? prog.nextXp : state.currentXp,
            currentSubStage: prog ? prog.nextSub : state.currentSubStage,
            attributes: prog
              ? { ...state.attributes, unspentPoints: prog.nextUnspent }
              : state.attributes,
            seasonXp: next === 'published' ? state.seasonXp + 60 : state.seasonXp,
            modules:
              next === 'published'
                ? state.modules.map((m) =>
                    m.id === 'mod_content_camera'
                      ? { ...m, satiety: 100, lastFedAt: Date.now(), mastery_xp: m.mastery_xp + 55 }
                      : m
                  )
                : state.modules,
          };
        }),

      toggleChapterChecklist: (chapterNum, idx) =>
        set((state) => {
          const key = `ch${chapterNum}_${idx}`;
          const next = !state.chapterChecklistDone[key];
          return {
            chapterChecklistDone: { ...state.chapterChecklistDone, [key]: next },
            seasonXp: next ? state.seasonXp + 15 : state.seasonXp,
          };
        }),

      addCompetitor: (c) =>
        set((state) => ({
          competitors: [...state.competitors, { ...c, id: `comp_${Date.now()}` }],
        })),

      deleteCompetitor: (id) =>
        set((state) => ({
          competitors: state.competitors.filter((c) => c.id !== id),
        })),

      toggleAchievement: (achId) =>
        set((state) => ({
          achievements: state.achievements.map((a) =>
            a.id === achId
              ? {
                  ...a,
                  unlocked: !a.unlocked,
                  unlockedAt: !a.unlocked ? getTodayKey() : undefined,
                }
              : a
          ),
        })),

      setActiveTitle: (title) => set({ activeTitle: title }),

      updateProfile: (patch) => set((state) => ({ ...state, ...patch })),

      updatePricing: (patch) =>
        set((state) => ({ pricing: { ...state.pricing, ...patch } })),

      updateCloudConfig: (patch) =>
        set((state) => ({ cloudConfig: { ...state.cloudConfig, ...patch } })),

      importStateJson: (jsonStr) => {
        try {
          const parsed = JSON.parse(jsonStr);
          if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.tiers)) {
            return false;
          }
          set((state) => ({ ...state, ...parsed }));
          return true;
        } catch {
          return false;
        }
      },

      resetToPreset: () => set(() => createDefaultState()),
    }),
    {
      name: 'ascend-os-tram-ielts-v2',
    }
  )
);
