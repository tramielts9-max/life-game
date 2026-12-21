import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Lock,
  Unlock,
  Utensils,
  Wrench,
  ArrowUpCircle,
  RefreshCw,
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import {
  computeAttributeBonusPct,
  computeLiveSatiety,
  formatVnd,
  getModuleHealthState,
  hasFourSymbolsResonance,
} from '../lib/engine';
import type { RoleType, SlotType, StudentRecord, TrafficLight } from '../types';
import { HelpTerm } from './HelpTerm';

type SectionType = 'hub' | 'tiers' | 'loadout' | 'gear' | 'students';

export const SystemHubView: React.FC<{
  section: SectionType;
  onSelectSection: (s: SectionType) => void;
}> = ({ section, onSelectSection }) => {
  const {
    currentTier,
    currentSubStage,
    tiers,
    attributes,
    modules,
    gear,
    students,
    assetGarden,
    seclusionActive,
    pricing,
    toggleBreakthroughMaterial,
    addBreakthroughMaterial,
    deleteBreakthroughMaterial,
    updateTierTarget,
    executeBreakthrough,
    spendAttributePoint,
    feedModule,
    rescueModule,
    upgradeModuleStar,
    addCustomModule,
    deleteModule,
    repairGear,
    enhanceGear,
    upgradeGearSocket,
    toggleGearMilestone,
    addStudent,
    updateStudent,
    deleteStudent,
    updateAssetGarden,
  } = useGameStore();

  // Tier detail state
  const [selectedTierNum, setSelectedTierNum] = useState(currentTier);
  const [newMat, setNewMat] = useState('');
  const [editRev, setEditRev] = useState('');
  const [showEditTarget, setShowEditTarget] = useState(false);

  // Add module state
  const [showAddMod, setShowAddMod] = useState(false);
  const [mName, setMName] = useState('');
  const [mRole, setMRole] = useState<RoleType>('Offense');
  const [mSlot, setMSlot] = useState<SlotType>('active');
  const [mCadence, setMCadence] = useState(72);
  const [mFeed, setMFeed] = useState('');

  // Add student state
  const [stName, setStName] = useState('');
  const [stPkg, setStPkg] = useState<StudentRecord['packageType']>('1on1_300k');
  const [stSessions, setStSessions] = useState(2);

  const curTierCfg = tiers.find((t) => t.tier === currentTier) || tiers[0];
  const btDone = curTierCfg.breakthrough_to_next.required_materials.filter((m) => m.done).length;
  const btTot = curTierCfg.breakthrough_to_next.required_materials.length;
  const hungryCount = modules.filter(
    (m) => m.unlock_tier <= currentTier && computeLiveSatiety(m, seclusionActive) < 60
  ).length;
  const lowDurCount = gear.filter((g) => g.durability_pct < 50).length;
  const greenStudents = students.filter((s) => s.flag === 'green').length;
  const liveGreenPct = students.length ? Math.round((greenStudents / students.length) * 100) : 100;

  // STEP 1: CLEAN 4-TILE HUB (Y HỆT TAB LUYỆN TẬP CỦA IELTS-TEST12)
  if (section === 'hub') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="m-0 text-[24px] font-black text-[var(--text-strong)]">
            🎯 Hệ thống nhân vật
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-[var(--text-muted)]">
            Chọn đúng 1 mảng bạn muốn xem hoặc nâng cấp — không nhồi tất cả ra cùng một lúc.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button onClick={() => onSelectSection('tiers')} className="duo-tile">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
              style={{ background: '#1CB0F6' }}
            >
              🗺️
            </div>
            <div>
              <div className="text-[17px] font-black text-[var(--text-strong)]">
                5 Tier & Đột phá
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                Tier {currentTier} ({curTierCfg.name}) · {btDone}/{btTot} nguyên liệu
              </div>
              {attributes.unspentPoints > 0 && (
                <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-green-dark)]">
                  ✨ Còn {attributes.unspentPoints} điểm chỉ số chưa cộng
                </div>
              )}
            </div>
          </button>

          <button onClick={() => onSelectSection('loadout')} className="duo-tile">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
              style={{ background: '#FF9600' }}
            >
              🧬
            </div>
            <div>
              <div className="text-[17px] font-black text-[var(--text-strong)]">
                Loadout 4 Vai (Nuôi Cổ)
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                {modules.length} Module · Theo dõi suy hao & cho ăn
              </div>
              {hungryCount > 0 ? (
                <div className="mt-1 text-[13px] font-extrabold text-[#D97706]">
                  ⚠️ {hungryCount} Module đang đói
                </div>
              ) : (
                <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-green-dark)]">
                  ✓ Tất cả đang No
                </div>
              )}
            </div>
          </button>

          <button onClick={() => onSelectSection('gear')} className="duo-tile">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
              style={{ background: '#A55EE0' }}
            >
              🛡️
            </div>
            <div>
              <div className="text-[17px] font-black text-[var(--text-strong)]">
                Hộ Cụ 4 Ô & Tứ Tượng
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                Web LMS · Quay dựng · Vận hành · Landing Page
              </div>
              {lowDurCount > 0 && (
                <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-red-dark)]">
                  🔧 {lowDurCount} món độ bền &lt;50% cần sửa
                </div>
              )}
            </div>
          </button>

          <button onClick={() => onSelectSection('students')} className="duo-tile">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
              style={{ background: '#58CC02' }}
            >
              👥
            </div>
            <div>
              <div className="text-[17px] font-black text-[var(--text-strong)]">
                Học viên & Gia viên
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                {students.length} học viên · Cờ Xanh LMS: {liveGreenPct}%
              </div>
              <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-blue-dark)]">
                🌱 {assetGarden.publishedVideos} video · {assetGarden.cleanCaseStudies} case study
              </div>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // STEP 2 HEADER BACK BUTTON
  const BackHeader = ({
    title,
    subtitle,
    bannerColor,
  }: {
    title: string;
    subtitle: string;
    bannerColor: string;
  }) => (
    <div className="space-y-3">
      <button
        onClick={() => onSelectSection('hub')}
        className="inline-flex items-center gap-2 bg-transparent text-[15px] font-extrabold text-[var(--text-muted)] hover:text-[var(--text-strong)]"
      >
        <ArrowLeft className="h-5 w-5" /> Quay lại Hệ thống
      </button>
      <div
        className="rounded-2xl px-6 py-5 text-white"
        style={{ background: bannerColor }}
      >
        <h2 className="m-0 text-[21px] font-black">{title}</h2>
        <p className="mt-1 text-[14.5px] font-semibold opacity-95">{subtitle}</p>
      </div>
    </div>
  );

  // =========================================================================
  // SUB-VIEW A: 5 TIERS + 4 POTENTIAL ATTRIBUTES
  // =========================================================================
  if (section === 'tiers') {
    const sel = tiers.find((t) => t.tier === selectedTierNum) || tiers[0];
    const mats = sel.breakthrough_to_next.required_materials;
    const mDone = mats.filter((m) => m.done).length;
    const canBt = sel.tier === currentTier && currentSubStage === 4 && mDone === mats.length;

    return (
      <div className="space-y-6">
        <BackHeader
          title="🗺️ 5 Tier & Nguyên Liệu Đột Phá"
          subtitle="Tự do thêm/xóa mục tiêu cho từng Tier và cộng điểm 4 chỉ số tiềm năng."
          bannerColor="linear-gradient(135deg, #1CB0F6, #1899D6)"
        />

        {/* TIER SWITCHER */}
        <div className="duo-segmented w-full justify-between">
          {tiers.map((t) => (
            <button
              key={t.tier}
              onClick={() => {
                setSelectedTierNum(t.tier);
                setEditRev(String(t.target_earned_revenue_vnd));
                setShowEditTarget(false);
              }}
              className={`duo-seg-btn flex-1 ${selectedTierNum === t.tier ? 'active' : ''}`}
            >
              {t.tier < currentTier ? '✓ ' : t.tier === currentTier ? '📍 ' : '🔒 '}
              Tier {t.tier}
            </button>
          ))}
        </div>

        {/* TIER CONTENT */}
        <div className="duo-card space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[13px] font-extrabold uppercase text-[var(--duo-blue-dark)]">
                {sel.hormozi_level_map} · Mục tiêu {formatVnd(sel.target_earned_revenue_vnd)}/tháng
              </div>
              <h3 className="mt-1 text-[20px] font-black text-[var(--text-strong)]">
                Tier {sel.tier}: {sel.name}
              </h3>
              <p className="text-[14.5px] font-medium text-[var(--text-muted)]">{sel.subtitle}</p>
            </div>
            <button
              onClick={() => {
                setEditRev(String(sel.target_earned_revenue_vnd));
                setShowEditTarget(!showEditTarget);
              }}
              className="duo-btn text-[13px]"
            >
              Chỉnh mốc doanh thu
            </button>
          </div>

          {showEditTarget && (
            <div className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[var(--duo-blue-border)] bg-[var(--duo-blue-bg)] p-4">
              <input
                type="number"
                value={editRev}
                onChange={(e) => setEditRev(e.target.value)}
                className="duo-input max-w-[220px]"
                placeholder="VNĐ/tháng"
              />
              <button
                onClick={() => {
                  updateTierTarget(sel.tier, Number(editRev) || 0, sel.target_active_students);
                  setShowEditTarget(false);
                }}
                className="duo-btn duo-btn-blue"
              >
                Lưu mốc
              </button>
            </div>
          )}

          {/* BREAKTHROUGH MATERIALS */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-black text-[var(--text-strong)]">
                <HelpTerm id="breakthrough_mat">Nguyên liệu Đột phá</HelpTerm> ({mDone}/{mats.length})
              </span>
            </div>

            {mats.map((mat) => (
              <div
                key={mat.id}
                className={`flex items-start justify-between gap-3 rounded-2xl border-2 p-3.5 ${
                  mat.done
                    ? 'border-[var(--duo-green)] bg-[var(--duo-green-bg)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)]'
                }`}
              >
                <button
                  onClick={() => toggleBreakthroughMaterial(sel.tier, mat.id)}
                  className="flex flex-1 items-start gap-3 text-left"
                >
                  {mat.done ? (
                    <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[var(--duo-green-dark)]" />
                  ) : (
                    <Square className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" />
                  )}
                  <span
                    className={`text-[15px] font-semibold ${
                      mat.done
                        ? 'text-[var(--duo-green-dark)] line-through'
                        : 'text-[var(--text-strong)]'
                    }`}
                  >
                    {mat.label}
                  </span>
                </button>
                <button
                  onClick={() => deleteBreakthroughMaterial(sel.tier, mat.id)}
                  className="p-1 text-[var(--text-muted)] hover:text-[var(--duo-red)]"
                  title="Xóa"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newMat.trim()) return;
                addBreakthroughMaterial(sel.tier, newMat);
                setNewMat('');
              }}
              className="flex gap-2 pt-1"
            >
              <input
                value={newMat}
                onChange={(e) => setNewMat(e.target.value)}
                placeholder="Tự thêm nguyên liệu đột phá / mục tiêu riêng vào Tier này..."
                className="duo-input flex-1"
              />
              <button type="submit" className="duo-btn duo-btn-blue">
                <Plus className="h-4 w-4" /> Thêm
              </button>
            </form>
          </div>

          {/* SKILL TRIAL + BREAKTHROUGH ACTION */}
          <div className="rounded-2xl border-2 border-[var(--duo-purple)] bg-[var(--duo-purple-bg)] p-4">
            <div className="text-[13px] font-extrabold uppercase text-[var(--duo-purple-dark)]">
              Thử thách Kỹ năng Đột phá
            </div>
            <p className="mt-1 text-[15px] font-bold text-[var(--text-strong)]">
              {sel.breakthrough_to_next.skill_trial.condition}
            </p>
            {sel.tier === currentTier && currentTier < 5 && (
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  onClick={() => executeBreakthrough(false)}
                  disabled={!canBt}
                  className="duo-btn duo-btn-green"
                >
                  {canBt
                    ? `🚀 ĐỘT PHÁ LÊN TIER ${currentTier + 1}!`
                    : `Cần đủ ${mats.length} nguyên liệu`}
                </button>
                {!canBt && (
                  <button
                    onClick={() => executeBreakthrough(true)}
                    className="duo-btn duo-btn-amber"
                  >
                    Mở khóa thủ công (Override)
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 4 POTENTIAL ATTRIBUTES */}
        <div className="duo-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              ⚡ <HelpTerm id="potential_attrs">4 Chỉ Số Tiềm Năng</HelpTerm>
            </h3>
            <span className="rounded-xl bg-[var(--duo-amber-bg)] px-3 py-1 font-mono text-[14px] font-extrabold text-[#B45309]">
              Điểm chưa cộng: {attributes.unspentPoints}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                { key: 'vitality', label: 'Vitality (Sức bền)', desc: 'Chịu tải lịch ĐH + dạy học' },
                { key: 'execution', label: 'Execution (Thực thi)', desc: 'Tốc độ sản xuất & chốt đơn' },
                { key: 'focus', label: 'Focus (Tập trung)', desc: 'Dung lượng Deep Work 90p' },
                { key: 'agility', label: 'Agility (Linh hoạt)', desc: 'Phản hồi Lead <15p & A/B test' },
              ] as const
            ).map((a) => (
              <div
                key={a.key}
                className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4"
              >
                <div>
                  <div className="text-[15.5px] font-extrabold text-[var(--text-strong)]">
                    {a.label}
                  </div>
                  <div className="text-[13.5px] font-semibold text-[var(--text-muted)]">
                    {attributes[a.key]} điểm (+{computeAttributeBonusPct(attributes[a.key])}%) ·{' '}
                    {a.desc}
                  </div>
                </div>
                <button
                  onClick={() => spendAttributePoint(a.key)}
                  disabled={attributes.unspentPoints <= 0}
                  className="duo-btn duo-btn-blue px-3.5 py-2"
                >
                  +1
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SUB-VIEW B: LOADOUT 4 VAI (NUÔI CỔ)
  // =========================================================================
  if (section === 'loadout') {
    return (
      <div className="space-y-6">
        <BackHeader
          title="🧬 Loadout 4 Vai (Nuôi Cổ & Suy Hao)"
          subtitle="Bỏ bê quá chu kỳ Module sẽ đói và giảm hiệu suất. Bấm Cho ăn ngay khi bạn hoàn thành công việc."
          bannerColor="linear-gradient(135deg, #FF9600, #E5A400)"
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 text-[14px] font-bold text-[var(--text-muted)]">
            <HelpTerm id="loadout_4_roles">Luật Loadout 4 Vai</HelpTerm>
            <HelpTerm id="core_pillar">Bản Mệnh Cổ</HelpTerm>
            <HelpTerm id="module_decay">Cơ chế Suy Hao</HelpTerm>
          </div>
          <button
            onClick={() => setShowAddMod(!showAddMod)}
            className="duo-btn duo-btn-blue"
          >
            <Plus className="h-4 w-4" /> Thêm Module mới
          </button>
        </div>

        {showAddMod && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!mName.trim()) return;
              addCustomModule({
                name: mName,
                role: mRole,
                slot_type: mSlot,
                description: '',
                feed_cadence_hours: mCadence,
                feed_action: mFeed,
              });
              setMName('');
              setMFeed('');
              setShowAddMod(false);
            }}
            className="duo-card grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <input
              required
              value={mName}
              onChange={(e) => setMName(e.target.value)}
              placeholder="Tên Module (VD: Ôn thi Đại học / Chạy bộ...)"
              className="duo-input"
            />
            <div className="flex gap-2">
              <select
                value={mRole}
                onChange={(e) => setMRole(e.target.value as RoleType)}
                className="duo-input"
              >
                <option value="Offense">Offense (Công)</option>
                <option value="Defense">Defense (Thủ)</option>
                <option value="Intel">Intel (Trinh sát)</option>
                <option value="Recovery">Recovery (Thể chất)</option>
              </select>
              <input
                type="number"
                min={12}
                value={mCadence}
                onChange={(e) => setMCadence(Number(e.target.value))}
                className="duo-input max-w-[100px]"
                title="Chu kỳ ăn (giờ)"
              />
            </div>
            <input
              value={mFeed}
              onChange={(e) => setMFeed(e.target.value)}
              placeholder="Cách cho ăn (VD: Tập 30 phút 3 lần/tuần)"
              className="duo-input"
            />
            <button type="submit" className="duo-btn duo-btn-green">
              Lưu Module mới
            </button>
          </form>
        )}

        <div className="space-y-4">
          {modules.map((mod) => {
            const locked = mod.unlock_tier > currentTier;
            const sat = computeLiveSatiety(mod, seclusionActive);
            const health = getModuleHealthState(sat);
            return (
              <div
                key={mod.id}
                className={`duo-card space-y-3 ${locked ? 'opacity-60' : ''}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[var(--duo-blue-bg)] px-2.5 py-0.5 text-[12.5px] font-extrabold text-[var(--duo-blue-dark)]">
                        {mod.is_core_pillar ? '💎 BẢN MỆNH CỔ' : `${mod.role} · ${mod.slot_type}`}
                      </span>
                      <span className="text-[14px] font-extrabold text-[#E5A400]">
                        {'★'.repeat(mod.stars)}
                      </span>
                      {locked && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-subtle)] px-2 py-0.5 text-[12.5px] font-bold text-[var(--text-muted)]">
                          <Lock className="h-3.5 w-3.5" /> Mở ở Tier {mod.unlock_tier}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-[18px] font-black text-[var(--text-strong)]">
                      {mod.name}
                    </h3>
                    <p className="mt-0.5 text-[14.5px] font-medium text-[var(--text-muted)]">
                      Cho ăn: {mod.feed_action}
                    </p>
                  </div>

                  {!locked && (
                    <div className="flex items-center gap-2">
                      {health.sealed ? (
                        <button
                          onClick={() => rescueModule(mod.id)}
                          className="duo-btn duo-btn-red"
                        >
                          <RefreshCw className="h-4 w-4" /> Cứu Module
                        </button>
                      ) : (
                        <button
                          onClick={() => feedModule(mod.id)}
                          className="duo-btn duo-btn-green"
                        >
                          <Utensils className="h-4 w-4" /> Cho ăn
                        </button>
                      )}
                      <button
                        onClick={() => upgradeModuleStar(mod.id)}
                        disabled={mod.stars >= 5}
                        className="duo-btn px-3"
                        title="Nâng sao thuần thục"
                      >
                        ★+
                      </button>
                      {!mod.is_core_pillar && (
                        <button
                          onClick={() => deleteModule(mod.id)}
                          className="p-2 text-[var(--text-muted)] hover:text-[var(--duo-red)]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[13.5px] font-bold">
                    <span className="text-[var(--text-muted)]">
                      {seclusionActive ? 'Đóng băng (Bế Quan)' : health.label} · Hiệu lực{' '}
                      {Math.round(health.efficiency * 100)}%
                    </span>
                    <span className="font-mono text-[var(--text-strong)]">{sat}%</span>
                  </div>
                  <div className="duo-progress-track">
                    <div
                      className="duo-progress-fill"
                      style={{
                        width: `${sat}%`,
                        background:
                          sat >= 60
                            ? 'var(--duo-green)'
                            : sat >= 20
                            ? 'var(--duo-amber)'
                            : 'var(--duo-red)',
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // SUB-VIEW C: 4-SLOT GEAR (HỘ CỤ & TỨ TƯỢNG)
  // =========================================================================
  if (section === 'gear') {
    const fourSym = hasFourSymbolsResonance(gear);
    return (
      <div className="space-y-6">
        <BackHeader
          title="🛡️ Hộ Cụ 4 Ô & Đá Tứ Tượng"
          subtitle={
            fourSym
              ? '✨ ĐÃ KÍCH HOẠT Tứ Tượng Tề Tụ (+2% Capacity, +1% Output)!'
              : 'Nâng cả 4 Đá Tứ Tượng lên Lv.3 & giữ độ bền ≥50% để kích hoạt bộ Tứ Tượng Tề Tụ.'
          }
          bannerColor="linear-gradient(135deg, #A55EE0, #7C3AED)"
        />
        <div className="flex flex-wrap gap-4 text-[14px] font-bold text-[var(--text-muted)]">
          <HelpTerm id="gear_4_slots">Hộ Cụ 4 Ô là gì?</HelpTerm>
          <HelpTerm id="four_symbols">Đá Tứ Tượng Tề Tụ là gì?</HelpTerm>
        </div>

        <div className="space-y-4">
          {gear.map((item) => {
            const lowDur = item.durability_pct < 50;
            return (
              <div key={item.slot} className="duo-card space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-lg bg-[var(--duo-purple-bg)] px-2.5 py-0.5 font-mono text-[13px] font-extrabold text-[var(--duo-purple-dark)]">
                        {item.rarity} +{item.enhance_level}
                      </span>
                      <span className="font-mono text-[13px] font-bold text-[var(--duo-blue-dark)]">
                        ◆ Đá Lv.{item.socket_level}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[18px] font-black text-[var(--text-strong)]">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => repairGear(item.slot)} className="duo-btn">
                      <Wrench className="h-4 w-4" /> Sửa 100%
                    </button>
                    <button onClick={() => enhanceGear(item.slot)} className="duo-btn duo-btn-blue">
                      <ArrowUpCircle className="h-4 w-4" /> Lên cấp
                    </button>
                    <button onClick={() => upgradeGearSocket(item.slot)} className="duo-btn duo-btn-purple">
                      Đá+
                    </button>
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[13.5px] font-bold">
                    <span className={lowDur ? 'text-[var(--duo-red-dark)]' : 'text-[var(--text-muted)]'}>
                      Độ bền {lowDur ? '(⚠️ Dưới 50% giảm 30% hiệu lực — Cần sửa gấp!)' : ''}
                    </span>
                    <span className="font-mono">{item.durability_pct}%</span>
                  </div>
                  <div className="duo-progress-track">
                    <div
                      className="duo-progress-fill"
                      style={{
                        width: `${item.durability_pct}%`,
                        background: lowDur ? 'var(--duo-red)' : 'var(--duo-green)',
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-2 border-t-2 border-[var(--border)] pt-3">
                  {item.upgrade_milestones.map((ms, idx) => {
                    const done = item.completed_milestones.includes(idx);
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleGearMilestone(item.slot, idx)}
                        className="flex w-full items-start gap-2.5 text-left text-[14.5px] font-semibold text-[var(--text-main)]"
                      >
                        {done ? (
                          <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[var(--duo-green-dark)]" />
                        ) : (
                          <Square className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" />
                        )}
                        <span className={done ? 'text-[var(--duo-green-dark)] line-through' : ''}>
                          {ms}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // =========================================================================
  // SUB-VIEW D: STUDENT ROSTER & ASSET GARDEN (GIA VIÊN)
  // =========================================================================
  const projectedEarned = students.reduce((sum, s) => {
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
      <BackHeader
        title="👥 Danh Sách Học Viên & Gia Viên"
        subtitle={`${students.length} học viên · Dự kiến ${formatVnd(projectedEarned)}/4 tuần · Cờ Xanh LMS ${liveGreenPct}%`}
        bannerColor="linear-gradient(135deg, #58CC02, #46A302)"
      />

      {/* GIA VIÊN ASSETS */}
      <div className="duo-card space-y-3">
        <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
          🌱 <HelpTerm id="asset_garden">Gia Viên (Tài sản cộng dồn)</HelpTerm>
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { key: 'publishedVideos' as const, label: 'Video đã đăng', val: assetGarden.publishedVideos, target: 50 },
            { key: 'cleanCaseStudies' as const, label: 'Case Study sạch', val: assetGarden.cleanCaseStudies, target: 15 },
            { key: 'activeAffiliates' as const, label: 'Đối tác Affiliates', val: assetGarden.activeAffiliates, target: 5 },
          ].map((a) => (
            <div
              key={a.key}
              className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
            >
              <div>
                <div className="text-[13.5px] font-bold text-[var(--text-muted)]">{a.label}</div>
                <div className="font-mono text-[18px] font-black text-[var(--text-strong)]">
                  {a.val}/{a.target}
                </div>
              </div>
              <button
                onClick={() => updateAssetGarden({ [a.key]: a.val + 1 })}
                className="duo-btn duo-btn-green px-3 py-1.5"
              >
                +1
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* STUDENT ROSTER */}
      <div className="duo-card space-y-4">
        <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
          <HelpTerm id="traffic_light_report">Báo Cáo Đèn Giao Thông Chủ Nhật</HelpTerm> ({students.length} bạn)
        </h3>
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
          className="flex flex-wrap gap-2"
        >
          <input
            value={stName}
            onChange={(e) => setStName(e.target.value)}
            placeholder="Thêm tên học viên mới..."
            className="duo-input flex-1 min-w-[180px]"
          />
          <select
            value={stPkg}
            onChange={(e) => setStPkg(e.target.value as StudentRecord['packageType'])}
            className="duo-input max-w-[190px]"
          >
            <option value="1on1_300k">1-1 (300k/ca)</option>
            <option value="group_250k">Nhóm (250k/ca)</option>
            <option value="hybrid_1190k">Hybrid (1,19tr/4w)</option>
            <option value="vip_600k">VIP (600k/ca)</option>
          </select>
          <input
            type="number"
            min={1}
            max={6}
            value={stSessions}
            onChange={(e) => setStSessions(Number(e.target.value))}
            className="duo-input max-w-[80px]"
            title="Buổi/tuần"
          />
          <button type="submit" className="duo-btn duo-btn-green">
            <Plus className="h-4 w-4" /> Thêm
          </button>
        </form>

        <div className="space-y-2.5">
          {students.map((s) => (
            <div
              key={s.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4"
            >
              <div>
                <div className="text-[16px] font-extrabold text-[var(--text-strong)]">{s.name}</div>
                <div className="text-[13.5px] font-semibold text-[var(--text-muted)]">
                  {s.packageType} · {s.sessionsPerWeek}b/tuần · LMS {s.lmsCompletionPct}%
                </div>
              </div>
              <div className="flex items-center gap-2">
                {(['green', 'yellow', 'red'] as TrafficLight[]).map((fl) => (
                  <button
                    key={fl}
                    onClick={() => updateStudent(s.id, { flag: fl })}
                    className={`h-8 w-8 rounded-full border-2 transition ${
                      fl === 'green'
                        ? s.flag === 'green'
                          ? 'scale-110 border-[#2F6F00] bg-[#58CC02]'
                          : 'border-[var(--border)] bg-[var(--bg-card)] opacity-45'
                        : fl === 'yellow'
                        ? s.flag === 'yellow'
                          ? 'scale-110 border-[#B45309] bg-[#FFC800]'
                          : 'border-[var(--border)] bg-[var(--bg-card)] opacity-45'
                        : s.flag === 'red'
                        ? 'scale-110 border-[#991B1B] bg-[#FF4B4B]'
                        : 'border-[var(--border)] bg-[var(--bg-card)] opacity-45'
                    }`}
                    title={`Đặt Cờ ${fl.toUpperCase()}`}
                  />
                ))}
                <button
                  onClick={() => deleteStudent(s.id)}
                  className="ml-2 p-1.5 text-[var(--text-muted)] hover:text-[var(--duo-red)]"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
