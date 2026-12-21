export type RoleType = 'Core' | 'Offense' | 'Defense' | 'Intel' | 'Recovery';
export type SlotType = 'core' | 'active' | 'passive' | 'support';
export type GearRarity = 'Common' | 'Uncommon' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
export type TrafficLight = 'green' | 'yellow' | 'red';
export type ContentStatus = 'todo' | 'scripting' | 'filmed' | 'published';

export interface BreakthroughMaterial {
  id: string;
  label: string;
  done: boolean;
  editable?: boolean;
}

export interface TierConfig {
  tier: number;
  code: string;
  name: string;
  subtitle: string;
  hormozi_level_map: string;
  target_earned_revenue_vnd: number;
  target_active_students: number;
  xp_steps: number[];
  requires_weekly_insight_per_step?: boolean;
  slots_unlocked: { active: number; passive: number; support: number };
  unlocked_features: string[];
  locked_features: string[];
  breakthrough_to_next: {
    title: string;
    sprint_reference: string;
    required_earned_revenue_vnd: number;
    required_materials: BreakthroughMaterial[];
    skill_trial: {
      title: string;
      condition: string;
    };
  };
}

export interface LoadoutModule {
  id: string;
  name: string;
  role: RoleType;
  slot_type: SlotType;
  is_core_pillar?: boolean;
  unlock_tier: number;
  description: string;
  feed_cadence_hours: number;
  feed_action: string;
  rescue_protocol: string;
  mastery_xp_per_use: number;
  mastery_xp: number;
  stars: number;
  satiety: number; // 0-100 baseline at lastFedAt
  lastFedAt: number; // epoch ms
  equipped: boolean;
}

export interface GearItem {
  slot: string;
  name: string;
  rarity: GearRarity;
  enhance_level: number;
  pity_progress: number; // 0-100
  durability_pct: number;
  socket: 'white_tiger' | 'vermilion_bird' | 'black_tortoise' | 'azure_dragon';
  socket_level: number;
  upgrade_milestones: string[];
  completed_milestones: number[];
}

export interface DailyOtgBlock {
  id: string;
  label: string;
  detail: string;
  points: number;
  feeds_module: string;
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  completedOtgIds: string[];
  totalPoints: number;
  sessions1on1: number;
  sessionsGroup: number;
  groupStudentsTotal: number;
  seclusionActive: boolean;
  notes?: string;
}

export interface WeeklyFunnelRow {
  id: string;
  weekLabel: string;
  actionPoints: number;
  reachAndMessages: number;
  engagedLeads: number;
  greenYellowQualified: number;
  testsCompleted: number;
  meetShows: number;
  closes: number;
  cashCollected30dVnd: number;
  earnedRevenueWeekVnd: number;
  lmsGreenPct: number;
  mainSource: 'WARM' | 'REF' | 'FB' | 'TIKTOK' | 'COLD' | 'AFF';
}

export interface MonthlyFinanceRow {
  id: string;
  month: string;
  cashCollectedVnd: number;
  earnedRevenueVnd: number;
  marketingAndAffiliateCostVnd: number;
  newStudents: number;
  avgRetentionMonths: number;
  activeStudentsStart: number;
  badChurnCount: number;
  referralNewCount: number;
  goldenHourFillPct: number;
}

export interface AbTestEntry {
  id: string;
  week: string;
  channel: string;
  control: string;
  variant: string;
  metric: string;
  result: 'running' | 'win' | 'loss';
  learning: string;
}

export interface StudentRecord {
  id: string;
  name: string;
  packageType: '1on1_300k' | 'group_250k' | 'hybrid_1190k' | 'vip_600k';
  billingCycle: '4_weeks' | '12_weeks';
  sessionsPerWeek: number;
  lmsCompletionPct: number;
  flag: TrafficLight;
  paidUntilDate: string;
  note: string;
}

export interface CompetitorChannel {
  id: string;
  name: string;
  platform: 'TikTok' | 'Facebook' | 'YouTube' | 'Threads';
  weeklyPosts: number;
  followers: string;
  edgeNote: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  condition: string;
  bonus: string;
  tier: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface PricingConfig {
  core1on1Vnd: number;
  group2to4Vnd: number;
  hybrid4wVnd: number;
  anchorVipOfflineVnd: number;
  pack12w1on1Vnd: number;
  pack12wGroupVnd: number;
}

export interface CloudSyncConfig {
  provider: 'supabase' | 'none';
  supabaseUrl: string;
  supabaseAnonKey: string;
  publicHandle: string;
  shareToPublicLeaderboard: boolean;
  lastSyncedAt?: string;
}

export type ActiveTab =
  | 'command'
  | 'ascension'
  | 'loadout'
  | 'diagnostics'
  | 'playbooks'
  | 'arena'
  | 'config';
