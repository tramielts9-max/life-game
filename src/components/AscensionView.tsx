import React, { useState } from 'react';
import {
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Lock,
  Unlock,
  Wrench,
  ArrowUpCircle,
  Gem,
  Zap,
  Shield,
  Sliders,
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import {
  computeAttributeBonusPct,
  formatVnd,
  hasFourSymbolsResonance,
} from '../lib/engine';

const RARITY_STYLES: Record<string, string> = {
  Common: 'border-slate-600 text-slate-300 bg-slate-800/60',
  Uncommon: 'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
  Rare: 'border-sky-500/40 text-sky-300 bg-sky-500/10',
  Epic: 'border-violet-500/40 text-violet-300 bg-violet-500/10',
  Legendary: 'border-amber-500/50 text-amber-300 bg-amber-500/10',
  Mythic: 'border-rose-500/50 text-rose-300 bg-rose-500/10',
};

const SOCKET_LABELS: Record<string, { name: string; color: string }> = {
  azure_dragon: { name: 'Capacity Core (Thanh Long)', color: 'text-emerald-300' },
  white_tiger: { name: 'Output Core (Bạch Hổ)', color: 'text-amber-300' },
  black_tortoise: { name: 'Shield Core (Huyền Vũ)', color: 'text-sky-300' },
  vermilion_bird: { name: 'Conversion Core (Chu Tước)', color: 'text-rose-300' },
};

export const AscensionView: React.FC = () => {
  const {
    currentTier,
    currentSubStage,
    tiers,
    attributes,
    gear,
    toggleBreakthroughMaterial,
    addBreakthroughMaterial,
    deleteBreakthroughMaterial,
    updateTierTarget,
    executeBreakthrough,
    spendAttributePoint,
    repairGear,
    enhanceGear,
    upgradeGearSocket,
    toggleGearMilestone,
  } = useGameStore();

  const [selectedTierNum, setSelectedTierNum] = useState(currentTier);
  const [newMatText, setNewMatText] = useState('');
  const [editingTarget, setEditingTarget] = useState(false);

  const selectedTier = tiers.find((t) => t.tier === selectedTierNum) || tiers[0];
  const [revInput, setRevInput] = useState(String(selectedTier.target_earned_revenue_vnd));
  const [stuInput, setStuInput] = useState(String(selectedTier.target_active_students));

  const mats = selectedTier.breakthrough_to_next.required_materials;
  const doneCount = mats.filter((m) => m.done).length;
  const allMatsDone = mats.length > 0 && doneCount === mats.length;
  const canBreakthrough = selectedTier.tier === currentTier && currentSubStage === 4 && allMatsDone;
  const fourSymbolsActive = hasFourSymbolsResonance(gear);

  const handleSelectTier = (num: number) => {
    setSelectedTierNum(num);
    const t = tiers.find((x) => x.tier === num);
    if (t) {
      setRevInput(String(t.target_earned_revenue_vnd));
      setStuInput(String(t.target_active_students));
    }
    setEditingTarget(false);
  };

  return (
    <div className="space-y-6">
      {/* 5-TIER HORIZONTAL STEPPER */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">
              Trục Dọc: 5 Tier & Nguyên Liệu Đột Phá (100% Editable)
            </h2>
            <p className="text-xs text-slate-400">
              Chọn từng Tier để xem tính năng mở/khóa và tự thêm/xóa nguyên liệu đột phá theo thực
              tế cuộc sống của bạn.
            </p>
          </div>
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs text-cyan-300">
            Đang ở Tier {currentTier} · Tiểu giai {currentSubStage}/4
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
          {tiers.map((t) => {
            const isCurrent = t.tier === currentTier;
            const isPassed = t.tier < currentTier;
            const isSelected = t.tier === selectedTierNum;
            const mDone = t.breakthrough_to_next.required_materials.filter((m) => m.done).length;
            const mTot = t.breakthrough_to_next.required_materials.length;

            return (
              <button
                key={t.tier}
                onClick={() => handleSelectTier(t.tier)}
                className={`rounded-xl border p-3 text-left transition ${
                  isSelected
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-md shadow-cyan-500/10'
                    : isCurrent
                    ? 'border-violet-500/40 bg-violet-500/5 hover:border-violet-400'
                    : 'border-slate-800 bg-[#0b0f18] hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-300">TIER {t.tier}</span>
                  {isPassed ? (
                    <Unlock className="h-3.5 w-3.5 text-emerald-400" />
                  ) : isCurrent ? (
                    <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-slate-600" />
                  )}
                </div>
                <div className="mt-1 text-sm font-bold text-white">{t.name}</div>
                <div className="mt-0.5 font-mono text-xs text-emerald-400">
                  {formatVnd(t.target_earned_revenue_vnd)}/th
                </div>
                <div className="mt-1.5 text-[11px] text-slate-500">
                  Nguyên liệu: {mDone}/{mTot}
                </div>
              </button>
            );
          })}
        </div>

        {/* SELECTED TIER DETAIL */}
        <div className="mt-5 grid grid-cols-1 gap-5 border-t border-slate-800 pt-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-violet-400">
                  {selectedTier.hormozi_level_map} · {selectedTier.breakthrough_to_next.sprint_reference}
                </div>
                <h3 className="text-xl font-bold text-white">
                  Tier {selectedTier.tier}: {selectedTier.name}
                </h3>
                <p className="text-sm text-slate-400">{selectedTier.subtitle}</p>
              </div>
              <button
                onClick={() => setEditingTarget(!editingTarget)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-cyan-500/50"
              >
                <Sliders className="h-3.5 w-3.5" /> Chỉnh Mốc Doanh Thu
              </button>
            </div>

            {editingTarget && (
              <div className="flex flex-wrap items-end gap-3 rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-3">
                <div>
                  <label className="block text-[11px] text-slate-400">Mục tiêu Earned Revenue (VNĐ/th)</label>
                  <input
                    type="number"
                    value={revInput}
                    onChange={(e) => setRevInput(e.target.value)}
                    className="mt-1 w-40 rounded-lg border border-slate-700 bg-[#090b10] px-2.5 py-1.5 font-mono text-xs text-white"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-400">Số HV mục tiêu</label>
                  <input
                    type="number"
                    value={stuInput}
                    onChange={(e) => setStuInput(e.target.value)}
                    className="mt-1 w-24 rounded-lg border border-slate-700 bg-[#090b10] px-2.5 py-1.5 font-mono text-xs text-white"
                  />
                </div>
                <button
                  onClick={() => {
                    updateTierTarget(selectedTier.tier, Number(revInput) || 0, Number(stuInput) || 0);
                    setEditingTarget(false);
                  }}
                  className="rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-cyan-400"
                >
                  Lưu mốc
                </button>
              </div>
            )}

            {/* BREAKTHROUGH CHECKLIST */}
            <div className="rounded-xl border border-slate-800 bg-[#0b0f18] p-4">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-bold text-white">
                  {selectedTier.breakthrough_to_next.title}
                </span>
                <span className="font-mono text-xs font-bold text-cyan-300">
                  {doneCount}/{mats.length}
                </span>
              </div>

              <div className="space-y-2">
                {mats.map((mat) => (
                  <div
                    key={mat.id}
                    className="flex items-start justify-between gap-2 rounded-lg border border-slate-800/80 bg-[#111520] px-3 py-2"
                  >
                    <button
                      onClick={() => toggleBreakthroughMaterial(selectedTier.tier, mat.id)}
                      className="flex items-start gap-2.5 text-left"
                    >
                      {mat.done ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                      )}
                      <span
                        className={`text-xs leading-relaxed ${
                          mat.done ? 'text-emerald-200 line-through' : 'text-slate-200'
                        }`}
                      >
                        {mat.label}
                      </span>
                    </button>
                    <button
                      onClick={() => deleteBreakthroughMaterial(selectedTier.tier, mat.id)}
                      className="shrink-0 p-1 text-slate-600 hover:text-rose-400"
                      title="Xóa mục này"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              {/* ADD CUSTOM MATERIAL */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newMatText.trim()) return;
                  addBreakthroughMaterial(selectedTier.tier, newMatText);
                  setNewMatText('');
                }}
                className="mt-3 flex gap-2"
              >
                <input
                  type="text"
                  value={newMatText}
                  onChange={(e) => setNewMatText(e.target.value)}
                  placeholder="Tự thêm nguyên liệu đột phá / mục tiêu riêng vào Tier này..."
                  className="flex-1 rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-lg bg-cyan-500/20 px-3 py-2 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/30"
                >
                  <Plus className="h-3.5 w-3.5" /> Thêm
                </button>
              </form>
            </div>
          </div>

          {/* RIGHT 5 COLS: SKILL TRIAL + SLOTS + BREAKTHROUGH BUTTON */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-xl border border-violet-500/30 bg-violet-500/5 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-violet-300">
                {selectedTier.breakthrough_to_next.skill_trial.title}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                {selectedTier.breakthrough_to_next.skill_trial.condition}
              </p>

              {selectedTier.tier === currentTier && currentTier < 5 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => executeBreakthrough(false)}
                    disabled={!canBreakthrough}
                    className={`flex-1 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                      canBreakthrough
                        ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-slate-950 shadow-lg hover:opacity-95'
                        : 'cursor-not-allowed border border-slate-700 bg-slate-800/70 text-slate-500'
                    }`}
                  >
                    {canBreakthrough
                      ? `ĐỘT PHÁ LÊN TIER ${currentTier + 1} NGAY!`
                      : `Cần đủ ${mats.length} nguyên liệu & Đỉnh phong`}
                  </button>
                  {!canBreakthrough && (
                    <button
                      onClick={() => executeBreakthrough(true)}
                      className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
                      title="Mở khóa thủ công nếu bạn đã đạt ngoài thực tế"
                    >
                      Override
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0b0f18] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Ô Loadout mở ở Tier {selectedTier.tier}:</span>
                <span className="font-mono font-bold text-cyan-300">
                  {selectedTier.slots_unlocked.active} Active · {selectedTier.slots_unlocked.passive} Passive · {selectedTier.slots_unlocked.support} Support
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Khung XP 4 tiểu giai:</span>
                <span className="font-mono text-slate-200">
                  {selectedTier.xp_steps.map((x) => x.toLocaleString()).join(' → ')}
                </span>
              </div>
              <div>
                <div className="text-xs font-semibold text-emerald-400">Tính năng mở khóa:</div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedTier.unlocked_features.map((f) => (
                    <span
                      key={f}
                      className="rounded bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>
              {selectedTier.locked_features.length > 0 && (
                <div>
                  <div className="text-xs font-semibold text-slate-500">
                    Đang khóa (chống ôm đồm):
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {selectedTier.locked_features.map((f) => (
                      <span
                        key={f}
                        className="rounded bg-slate-800/80 px-2 py-0.5 font-mono text-[10px] text-slate-500"
                      >
                        🔒 {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 4 POTENTIAL ATTRIBUTES (DIMINISHING RETURNS FROM tiem_nang.md) */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">
              4 Chỉ Số Tiềm Năng (Diminishing Returns: 1.5% → 1.0% → 0.6%)
            </h2>
            <p className="text-xs text-slate-400">
              Cộng điểm nhận được khi lên tiểu giai hoặc đột phá Tier. Tránh dồn quá lệch 1 chỉ số.
            </p>
          </div>
          <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-xs font-bold text-amber-300">
            Điểm chưa cộng: {attributes.unspentPoints}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(
            [
              {
                key: 'vitality',
                name: 'Vitality (Căn cốt)',
                desc: 'HP & Sức bền lịch học ĐH + dạy học',
                color: 'text-emerald-300',
              },
              {
                key: 'execution',
                name: 'Execution (Lực)',
                desc: 'Tốc độ sản xuất & sức chốt đơn',
                color: 'text-rose-300',
              },
              {
                key: 'focus',
                name: 'Focus (Thần thức)',
                desc: 'Dung lượng Deep Work & Open To Goal',
                color: 'text-cyan-300',
              },
              {
                key: 'agility',
                name: 'Agility (Thân pháp)',
                desc: 'Phản hồi Lead <15p & tốc độ A/B test',
                color: 'text-violet-300',
              },
            ] as const
          ).map((item) => {
            const val = attributes[item.key];
            const bonus = computeAttributeBonusPct(val);
            return (
              <div
                key={item.key}
                className="rounded-xl border border-slate-800 bg-[#0b0f18] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-bold ${item.color}`}>{item.name}</span>
                  <button
                    onClick={() => spendAttributePoint(item.key)}
                    disabled={attributes.unspentPoints <= 0}
                    className={`rounded-lg px-2 py-1 font-mono text-xs font-bold transition ${
                      attributes.unspentPoints > 0
                        ? 'bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/35'
                        : 'cursor-not-allowed bg-slate-800 text-slate-600'
                    }`}
                  >
                    +1
                  </button>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-extrabold text-white">{val}</span>
                  <span className="font-mono text-xs text-emerald-400">+{bonus}% hiệu lực</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4-SLOT GEAR (HỘ CỤ + ĐỘ BỀN + KHẢM ĐÁ TỨ TƯỢNG) */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-cyan-400" />
              <h2 className="text-lg font-bold text-white">
                Hộ Cụ 4 Ô (Hạ Tầng) · Độ Bền & Đá Tứ Tượng
              </h2>
            </div>
            <p className="text-xs text-slate-400">
              Độ bền &lt; 50% giảm 30% hiệu lực (không vỡ đồ). Đủ 4 loại Đá Tứ Tượng ≥ Lv.3 kích
              hoạt bộ <strong className="text-amber-300">Tứ Tượng Tề Tụ</strong>.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-bold ${
              fourSymbolsActive
                ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                : 'border-slate-700 bg-slate-800 text-slate-400'
            }`}
          >
            <Gem className="h-3.5 w-3.5" />
            {fourSymbolsActive
              ? 'Tứ Tượng Tề Tụ: ĐÃ KÍCH HOẠT (+2% Cap, +1% Output)'
              : 'Tứ Tượng Tề Tụ: Cần 4 Đá ≥ Lv.3 & Độ bền ≥ 50%'}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {gear.map((item) => {
            const lowDur = item.durability_pct < 50;
            const sock = SOCKET_LABELS[item.socket];
            return (
              <div
                key={item.slot}
                className={`rounded-xl border p-4 ${
                  lowDur
                    ? 'border-rose-500/50 bg-rose-950/15'
                    : 'border-slate-800 bg-[#0b0f18]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                          RARITY_STYLES[item.rarity]
                        }`}
                      >
                        {item.rarity} +{item.enhance_level}
                      </span>
                      <span className={`font-mono text-[11px] ${sock.color}`}>
                        ◆ {sock.name} Lv.{item.socket_level}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-white">{item.name}</h3>
                  </div>

                  <div className="flex gap-1.5">
                    <button
                      onClick={() => repairGear(item.slot)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
                      title="Bảo trì về 100% độ bền"
                    >
                      <Wrench className="h-3.5 w-3.5" /> Sửa
                    </button>
                    <button
                      onClick={() => enhanceGear(item.slot)}
                      className="inline-flex items-center gap-1 rounded-lg border border-cyan-500/40 bg-cyan-500/15 px-2.5 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25"
                      title="Cường hóa +1 cấp"
                    >
                      <ArrowUpCircle className="h-3.5 w-3.5" /> Lên cấp
                    </button>
                    <button
                      onClick={() => upgradeGearSocket(item.slot)}
                      className="inline-flex items-center gap-1 rounded-lg border border-violet-500/40 bg-violet-500/15 px-2 py-1.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/25"
                      title="Ghép Đá Tứ Tượng +1 cấp"
                    >
                      <Zap className="h-3.5 w-3.5" /> Đá+
                    </button>
                  </div>
                </div>

                {/* Durability Bar */}
                <div className="mt-3">
                  <div className="mb-1 flex justify-between font-mono text-[11px]">
                    <span className={lowDur ? 'font-bold text-rose-400' : 'text-slate-400'}>
                      Độ bền {lowDur ? '(CẢNH BÁO -30% HIỆU LỰC!)' : ''}
                    </span>
                    <span className={lowDur ? 'text-rose-300' : 'text-slate-200'}>
                      {item.durability_pct}%
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        lowDur ? 'bg-rose-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${item.durability_pct}%` }}
                    />
                  </div>
                </div>

                {/* Upgrade Milestones */}
                <div className="mt-3 space-y-1.5 border-t border-slate-800/80 pt-3">
                  {item.upgrade_milestones.map((ms, idx) => {
                    const done = item.completed_milestones.includes(idx);
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleGearMilestone(item.slot, idx)}
                        className="flex w-full items-start gap-2 text-left text-xs text-slate-300 hover:text-white"
                      >
                        {done ? (
                          <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        ) : (
                          <Square className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600" />
                        )}
                        <span className={done ? 'text-emerald-200 line-through' : ''}>{ms}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
