import React, { useState } from 'react';
import {
  HeartPulse,
  Star,
  Plus,
  Trash2,
  Lock,
  Utensils,
  RefreshCw,
  AlertOctagon,
  ShieldCheck,
} from 'lucide-react';
import { useGameStore } from '../store/useGameStore';
import { computeLiveSatiety, getModuleHealthState } from '../lib/engine';
import type { RoleType, SlotType } from '../types';

const ROLE_BADGE: Record<RoleType, string> = {
  Core: 'border-violet-500/40 bg-violet-500/15 text-violet-300',
  Offense: 'border-rose-500/40 bg-rose-500/15 text-rose-300',
  Defense: 'border-sky-500/40 bg-sky-500/15 text-sky-300',
  Intel: 'border-cyan-500/40 bg-cyan-500/15 text-cyan-300',
  Recovery: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
};

export const LoadoutView: React.FC = () => {
  const {
    currentTier,
    tiers,
    modules,
    seclusionActive,
    feedModule,
    rescueModule,
    upgradeModuleStar,
    addCustomModule,
    deleteModule,
  } = useGameStore();

  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState<RoleType>('Offense');
  const [slotType, setSlotType] = useState<SlotType>('active');
  const [cadence, setCadence] = useState(72);
  const [feedAction, setFeedAction] = useState('');
  const [desc, setDesc] = useState('');

  const tierCfg = tiers.find((t) => t.tier === currentTier) || tiers[0];
  const coreMod = modules.find((m) => m.is_core_pillar);
  const coreSat = coreMod ? computeLiveSatiety(coreMod, seclusionActive) : 100;
  const coreInjured = coreSat < 20;

  // Role distribution among unlocked active modules
  const activeUnlocked = modules.filter(
    (m) => m.unlock_tier <= currentTier && m.slot_type === 'active'
  );
  const maxPerRole = Math.max(1, Math.ceil(tierCfg.slots_unlocked.active * 0.5));

  const roleCounts: Record<string, number> = {
    Offense: activeUnlocked.filter((m) => m.role === 'Offense').length,
    Defense: activeUnlocked.filter((m) => m.role === 'Defense').length,
    Intel: activeUnlocked.filter((m) => m.role === 'Intel').length,
    Recovery: activeUnlocked.filter((m) => m.role === 'Recovery').length,
  };

  return (
    <div className="space-y-6">
      {/* HEADER + ROLE CAP CHECK */}
      <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">
              Loadout 4 Vai & Đồng Hồ Suy Hao (Maintenance Decay)
            </h2>
            <p className="text-xs text-slate-400">
              Cơ chế <em>Nuôi Cổ</em>: Bỏ bê quá chu kỳ sẽ tụt Độ No → Giảm hiệu suất → Tự phong
              (cứu lại được, không mất vĩnh viễn). Mỗi vai tối đa 50% số ô Active.
            </p>
          </div>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
          >
            <Plus className="h-4 w-4" /> Thêm Module Tùy Chỉnh
          </button>
        </div>

        {/* SLOT & ROLE BALANCE BAR */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {(['Offense', 'Defense', 'Intel', 'Recovery'] as const).map((r) => {
            const count = roleCounts[r] || 0;
            const over = count > maxPerRole;
            return (
              <div
                key={r}
                className={`rounded-xl border px-3 py-2 ${
                  over
                    ? 'border-amber-500/40 bg-amber-500/10'
                    : 'border-slate-800 bg-[#0b0f18]'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-300">{r}</span>
                  <span
                    className={`font-mono font-bold ${
                      over ? 'text-amber-300' : 'text-cyan-300'
                    }`}
                  >
                    {count} / {maxPerRole} max
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* ADD CUSTOM MODULE FORM */}
        {showAdd && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!name.trim()) return;
              addCustomModule({
                name,
                role,
                slot_type: slotType,
                description: desc,
                feed_cadence_hours: cadence,
                feed_action: feedAction,
              });
              setName('');
              setDesc('');
              setFeedAction('');
              setShowAdd(false);
            }}
            className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-cyan-500/30 bg-[#0b0f18] p-4 sm:grid-cols-2"
          >
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tên Module (VD: Ôn thi Đại học / Học AI Automation...)"
              className="rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white"
            />
            <div className="flex gap-2">
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as RoleType)}
                className="flex-1 rounded-lg border border-slate-700 bg-[#111520] px-2.5 py-2 text-xs text-white"
              >
                <option value="Offense">Offense (Công)</option>
                <option value="Defense">Defense (Thủ)</option>
                <option value="Intel">Intel (Trinh sát)</option>
                <option value="Recovery">Recovery (Trị/Thể chất)</option>
              </select>
              <select
                value={slotType}
                onChange={(e) => setSlotType(e.target.value as SlotType)}
                className="flex-1 rounded-lg border border-slate-700 bg-[#111520] px-2.5 py-2 text-xs text-white"
              >
                <option value="active">Active</option>
                <option value="passive">Passive</option>
                <option value="support">Support</option>
              </select>
              <input
                type="number"
                min={12}
                value={cadence}
                onChange={(e) => setCadence(Number(e.target.value))}
                className="w-24 rounded-lg border border-slate-700 bg-[#111520] px-2.5 py-2 font-mono text-xs text-white"
                title="Chu kỳ ăn (giờ)"
              />
            </div>
            <input
              type="text"
              value={feedAction}
              onChange={(e) => setFeedAction(e.target.value)}
              placeholder="Hành động cho ăn (VD: Hoàn thành 2 buổi/tuần)"
              className="rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white"
            />
            <div className="flex gap-2">
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Mô tả ngắn vai trò..."
                className="flex-1 rounded-lg border border-slate-700 bg-[#111520] px-3 py-2 text-xs text-white"
              />
              <button
                type="submit"
                className="rounded-lg bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                Lưu
              </button>
            </div>
          </form>
        )}
      </div>

      {/* CORE PILLAR SPOTLIGHT */}
      {coreMod && (
        <div
          className={`rounded-2xl border p-5 ${
            coreInjured
              ? 'border-rose-500 bg-rose-950/25'
              : 'border-violet-500/40 bg-gradient-to-r from-violet-950/30 via-[#111520] to-[#111520]'
          }`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-violet-300">
                  <HeartPulse className="h-3.5 w-3.5" /> CORE PILLAR (BẢN MỆNH CỔ)
                </span>
                <span className="font-mono text-xs text-amber-300">
                  {'★'.repeat(coreMod.stars)}
                  {'☆'.repeat(5 - coreMod.stars)}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{coreMod.name}</h3>
              <p className="text-xs text-slate-300">{coreMod.description}</p>
              <p className="text-xs text-cyan-300">
                <strong>Lịch cho ăn (mỗi {coreMod.feed_cadence_hours / 24} ngày):</strong>{' '}
                {coreMod.feed_action}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
              <div className="font-mono text-2xl font-extrabold text-white">{coreSat}%</div>
              <div className="flex gap-2">
                <button
                  onClick={() => feedModule(coreMod.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-500 px-4 py-2 text-xs font-bold text-white hover:bg-violet-400"
                >
                  <Utensils className="h-3.5 w-3.5" /> Cho Ăn (Hoàn thành CN)
                </button>
                <button
                  onClick={() => upgradeModuleStar(coreMod.id)}
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-500/20"
                >
                  <Star className="h-3.5 w-3.5" /> Nâng Sao
                </button>
              </div>
            </div>
          </div>

          {coreInjured && (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-500/15 p-2.5 text-xs text-rose-200">
              <AlertOctagon className="h-4 w-4 shrink-0 text-rose-400" />
              <strong>KHIẾU TRỌNG THƯƠNG:</strong> Bản mệnh cổ đang nguy cấp! Giảm 30% toàn bộ XP
              cho đến khi bạn cứu lại chất lượng học viên.
            </div>
          )}
        </div>
      )}

      {/* ALL OTHER MODULES GRID */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {modules
          .filter((m) => !m.is_core_pillar)
          .map((mod) => {
            const locked = mod.unlock_tier > currentTier;
            const sat = computeLiveSatiety(mod, seclusionActive);
            const health = getModuleHealthState(sat);
            const barColor =
              health.color === 'emerald'
                ? 'bg-emerald-500'
                : health.color === 'amber'
                ? 'bg-amber-400'
                : health.color === 'orange'
                ? 'bg-orange-500'
                : 'bg-rose-500';

            return (
              <div
                key={mod.id}
                className={`rounded-2xl border p-4 transition ${
                  locked
                    ? 'border-slate-800/60 bg-[#0c0f17] opacity-65'
                    : health.sealed
                    ? 'border-rose-500/50 bg-rose-950/15'
                    : 'border-slate-800 bg-[#111520]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded border px-2 py-0.5 font-mono text-[10px] font-bold ${
                          ROLE_BADGE[mod.role]
                        }`}
                      >
                        {mod.role} · {mod.slot_type}
                      </span>
                      <span className="font-mono text-xs text-amber-300">
                        {'★'.repeat(mod.stars)}
                        {'☆'.repeat(5 - mod.stars)}
                      </span>
                      {locked && (
                        <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                          <Lock className="h-2.5 w-2.5" /> Mở ở Tier {mod.unlock_tier}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-white">{mod.name}</h3>
                  </div>

                  {!locked && (
                    <button
                      onClick={() => deleteModule(mod.id)}
                      className="p-1 text-slate-600 hover:text-rose-400"
                      title="Xóa Module"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{mod.description}</p>

                {/* SATIETY BAR */}
                <div className="mt-3">
                  <div className="mb-1 flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate-400">
                      {seclusionActive ? 'Đóng băng (Bế Quan)' : health.label} · Hiệu lực{' '}
                      {Math.round(health.efficiency * 100)}%
                    </span>
                    <span className="font-bold text-slate-200">
                      {sat}% (Chu kỳ {mod.feed_cadence_hours}h)
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className={`h-full rounded-full transition-all ${barColor}`}
                      style={{ width: `${sat}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 rounded-lg bg-[#0b0f18] p-2.5 text-[11px] text-slate-300">
                  <span className="font-semibold text-cyan-400">Cho ăn:</span> {mod.feed_action}
                </div>

                {!locked && (
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500">
                      Thuần thục: <strong className="text-slate-300">{mod.mastery_xp} XP</strong>
                    </span>
                    <div className="flex gap-1.5">
                      {health.sealed ? (
                        <button
                          onClick={() => rescueModule(mod.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-rose-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-400"
                        >
                          <RefreshCw className="h-3.5 w-3.5" /> Cứu Module
                        </button>
                      ) : (
                        <button
                          onClick={() => feedModule(mod.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" /> Cho Ăn (+100%)
                        </button>
                      )}
                      <button
                        onClick={() => upgradeModuleStar(mod.id)}
                        disabled={mod.stars >= 5}
                        className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-amber-300 hover:bg-slate-700 disabled:opacity-40"
                        title="Nâng sao thuần thục (+2% sức Sát Chiêu)"
                      >
                        ★+
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
};
