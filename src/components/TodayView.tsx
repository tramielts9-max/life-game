import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  BookOpen,
  X,
  Plus,
  Minus,
  MapPin,
  Lock,
  Check,
  Grid,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { STATIC_PLAYBOOKS, STATIC_PRESET, useGameStore } from '../store/useGameStore';
import { formatVnd, formatVndFull, getTodayKey, type PowerLoopPillar } from '../lib/engine';
import { HelpTerm } from './HelpTerm';
import { RichPlaybookView } from './RichPlaybookView';
import { SectionBrief } from './SectionBrief';
import { PowerLoopCard } from './PowerLoopCard';

const BLOCK_TO_PLAYBOOK: Record<string, string> = {
  otg_content: 'sc_video_batch_120m',
  otg_warm: 'sc_sunday_traffic_light',
  otg_community: 'sc_cold_sniper_and_affiliate',
};

export const TodayView: React.FC<{
  onOpenSystemSection: (section: 'tiers' | 'loadout' | 'gear' | 'students') => void;
  onPowerLoopNavigate: (route: PowerLoopPillar['targetRoute']) => void;
}> = ({ onOpenSystemSection, onPowerLoopNavigate }) => {
  const {
    currentTier,
    currentSubStage,
    tiers,
    students,
    dailyLogs,
    diceCompletedDays,
    optimalDailyTeachingCap,
    pricing,
    toggleOtgBlock,
    toggleBreakthroughMaterial,
    logTeachingSession,
    toggleDiceDay,
  } = useGameStore();

  const [groupSize, setGroupSize] = useState(2);
  const [showDiceModal, setShowDiceModal] = useState(false);
  const [previewPlaybookId, setPreviewPlaybookId] = useState<string | null>(null);

  const today = getTodayKey();
  const todayLog = dailyLogs[today] || {
    date: today,
    completedOtgIds: [],
    totalPoints: 0,
    sessions1on1: 0,
    sessionsGroup: 0,
    groupStudentsTotal: 0,
    seclusionActive: false,
  };

  const tierCfg = tiers.find((t) => t.tier === currentTier) || tiers[0];
  const btMats = tierCfg.breakthrough_to_next.required_materials;
  const btDone = btMats.filter((m) => m.done).length;
  const nextUnfinishedBt = btMats.find((m) => !m.done);

  const dow = new Date().getDay();
  const dayTheme =
    STATIC_PRESET.weekly_day_themes.find((d) => d.day === dow) || STATIC_PRESET.weekly_day_themes[0];

  const redStudent = students.find((s) => s.flag === 'red');
  const nextOtgIdx = STATIC_PRESET.daily_open_to_goal.blocks.findIndex(
    (b) => !todayLog.completedOtgIds.includes(b.id)
  );
  const nextOtg =
    nextOtgIdx >= 0 ? STATIC_PRESET.daily_open_to_goal.blocks[nextOtgIdx] : null;

  const totalSessions = todayLog.sessions1on1 + todayLog.sessionsGroup;
  const isOverCap = totalSessions > optimalDailyTeachingCap;
  const todayEarned =
    todayLog.sessions1on1 * pricing.core1on1Vnd +
    todayLog.groupStudentsTotal * pricing.group2to4Vnd;

  const previewPlaybook = previewPlaybookId
    ? STATIC_PLAYBOOKS.signature_playbooks.find((p) => p.id === previewPlaybookId)
    : null;

  const handleBlockGuide = (blockId: string) => {
    if (blockId === 'otg_product') {
      onOpenSystemSection('gear');
      return;
    }
    setPreviewPlaybookId(BLOCK_TO_PLAYBOOK[blockId] || 'sc_sunday_traffic_light');
  };

  return (
    <div className="space-y-6">
      {/* PAGE HEADER */}
      <div>
        <h1 className="m-0 text-[24px] font-black tracking-tight text-[var(--text-strong)]">
          🏠 Hôm nay làm gì?
        </h1>
        <p className="mt-1 text-[15px] font-semibold text-[var(--text-muted)]">
          <HelpTerm id="day_theme">Trọng tâm hôm nay</HelpTerm>:{' '}
          <span className="text-[var(--duo-blue-dark)]">{dayTheme.name}</span> (+
          {dayTheme.xp_bonus_pct}% XP)
        </p>
      </div>

      {/* HƯỚNG DẪN CHI TIẾT MÀN HÌNH HÔM NAY */}
      <SectionBrief
        title="Hướng dẫn màn hình Hôm Nay (Mở ra là biết làm gì ngay)"
        whatIsIt="Bảng điều khiển hàng ngày gom đúng những việc quan trọng nhất trong ngày: ưu tiên cứu học viên Cờ Đỏ → làm tròn 4 việc 100 điểm sáng → theo dõi số ca dạy không quá tải."
        connectsTo="Mỗi dấu tích ở đây tự động cập nhật sang Bảng Mạnh Lên 4 Bánh Răng, nạp đầy nhịp cho các Động cơ trong tab Hệ thống, cộng XP lên Cấp và tô xanh Chuỗi 100 Ngày."
        steps={[
          'Nhìn khung trên cùng "Việc ưu tiên tiếp theo" và làm đúng 1 việc đang hiện ra trước (không nhảy cóc).',
          'Nhìn Bảng Mạnh Lên 4 Bánh Răng bên dưới: bánh răng nào đang Vàng/Đỏ thì bấm thẳng vào đó để xử lý.',
          'Cuối ngày sau khi dạy xong, bấm dấu (+) ở mục Ca dạy hôm nay để ghi nhận doanh thu thực và kiểm tra xem có vượt trần 4 ca/ngày không.',
        ]}
        doneCriteria="Đạt 100/100 điểm sáng + không có học viên Cờ Đỏ bị bỏ quên + tổng ca dạy ≤ 4 ca/ngày."
        defaultOpen={false}
      />

      {/* KHỐI 1: VIỆC ƯU TIÊN TIẾP THEO */}
      <div className="duo-hero-card">
        {redStudent ? (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--duo-red)] px-3.5 py-1 text-[13px] font-extrabold text-white">
              🚨 ƯU TIÊN SỐ 1 · CHĂM SÓC HỌC VIÊN CỜ ĐỎ
            </div>
            <div>
              <h2 className="text-[20px] font-black text-[var(--text-strong)]">
                Học viên {redStudent.name} đang Cờ Đỏ (nguy cơ tụt nhịp)!
              </h2>
              <p className="mt-1 text-[15px] font-medium text-[var(--text-main)]">
                Sản phẩm tốt là gốc: gửi Báo cáo Lộ trình (parent-report.html) & trao đổi 5 phút với
                phụ huynh để tháo gỡ ngay trước khi tìm khách mới.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setPreviewPlaybookId('sc_sunday_traffic_light')}
                className="duo-btn duo-btn-red"
              >
                <BookOpen className="h-4 w-4" /> Xem mẫu nhắn phụ huynh Cờ Đỏ
              </button>
              <button
                onClick={() => onOpenSystemSection('students')}
                className="duo-btn"
              >
                Mở danh sách học viên
              </button>
            </div>
          </div>
        ) : nextOtg ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--duo-blue)] px-3.5 py-1 text-[13px] font-extrabold text-white">
                <Sparkles className="h-4 w-4" /> VIỆC TIẾP THEO · BƯỚC {nextOtgIdx + 1}/4
              </span>
              <span className="font-mono text-[14px] font-extrabold text-[var(--duo-blue-dark)]">
                09:00 – 10:30 · +{nextOtg.points} điểm
              </span>
            </div>

            <div>
              <h2 className="text-[21px] font-black text-[var(--text-strong)]">
                {nextOtg.label}
              </h2>
              <p className="mt-1 text-[15.5px] font-medium text-[var(--text-main)]">
                {nextOtg.detail}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                onClick={() => toggleOtgBlock(nextOtg.id)}
                className="duo-btn duo-btn-green text-[15px]"
              >
                <Check className="h-5 w-5" /> Đánh dấu xong (+{nextOtg.points}đ)
              </button>
              <button
                onClick={() => handleBlockGuide(nextOtg.id)}
                className="duo-btn"
              >
                {nextOtg.id === 'otg_product' ? (
                  <>
                    <Wrench className="h-4 w-4" /> Mở lộ trình nâng cấp Web LMS
                  </>
                ) : (
                  <>
                    <BookOpen className="h-4 w-4" /> Xem hướng dẫn / mẫu bước này
                  </>
                )}
              </button>
            </div>
          </div>
        ) : nextUnfinishedBt ? (
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--duo-green)] px-3.5 py-1 text-[13px] font-extrabold text-white">
              🎉 ĐÃ XONG 100Đ HÔM NAY · HẠNG MỤC LÊN CẤP TIẾP THEO
            </div>
            <div>
              <h2 className="text-[20px] font-black text-[var(--text-strong)]">
                Điều kiện lên Cấp {currentTier + 1} ({btDone}/{btMats.length} hạng mục)
              </h2>
              <p className="mt-1 text-[15.5px] font-medium text-[var(--text-main)]">
                {nextUnfinishedBt.label}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => toggleBreakthroughMaterial(currentTier, nextUnfinishedBt.id)}
                className="duo-btn duo-btn-green"
              >
                <Check className="h-4 w-4" /> Đánh dấu xong hạng mục này
              </button>
              <button onClick={() => onOpenSystemSection('tiers')} className="duo-btn">
                Xem toàn bộ Lộ trình 5 Cấp
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="text-[21px] font-black text-[var(--text-strong)]">
              🚀 Tuyệt vời! Bạn đã hoàn thành việc ngày & đủ điều kiện lên Cấp {Math.min(5, currentTier + 1)}!
            </h2>
            <button onClick={() => onOpenSystemSection('tiers')} className="duo-btn duo-btn-green">
              Mở bảng Lên Cấp {Math.min(5, currentTier + 1)} →
            </button>
          </div>
        )}
      </div>

      {/* KHỐI 2: BẢNG MẠNH LÊN & VÒNG LẶP 4 BÁNH RĂNG (CƠ CHẾ KẾT NỐI LÕI) */}
      <PowerLoopCard onNavigate={onPowerLoopNavigate} />

      {/* KHỐI 3: CHECKLIST 4 BƯỚC 100 ĐIỂM HÔM NAY */}
      <div className="duo-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-black text-[var(--text-strong)]">
              🔥 4 Bước <HelpTerm id="open_to_goal">Mục Tiêu 100 Điểm</HelpTerm> Hôm Nay
            </h2>
            <p className="text-[14px] font-semibold text-[var(--text-muted)]">
              Cân bằng giữa Sản phẩm Web LMS (30đ) · Video AutoEdit (30đ) · Chăm PH/Zalo (25đ) ·
              Hỗ trợ cộng đồng không spam (15đ)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <HelpTerm id="dice_100" iconOnly />
            <button onClick={() => setShowDiceModal(true)} className="duo-btn">
              <Grid className="h-4 w-4" /> Chuỗi 100 Ngày ({diceCompletedDays.length}/100)
            </button>
          </div>
        </div>

        <div className="duo-progress-track">
          <div
            className="duo-progress-fill"
            style={{ width: `${Math.min(100, todayLog.totalPoints)}%` }}
          />
        </div>

        <div className="space-y-3">
          {STATIC_PRESET.daily_open_to_goal.blocks.map((block) => {
            const done = todayLog.completedOtgIds.includes(block.id);
            return (
              <div
                key={block.id}
                className={`flex flex-col justify-between gap-3 rounded-2xl border-2 p-4 sm:flex-row sm:items-center ${
                  done
                    ? 'border-[var(--duo-green)] bg-[var(--duo-green-bg)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)]'
                }`}
              >
                <button
                  onClick={() => toggleOtgBlock(block.id)}
                  className="flex flex-1 items-start gap-3 text-left"
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--duo-green-dark)]" />
                  ) : (
                    <Circle className="mt-0.5 h-6 w-6 shrink-0 text-[var(--text-muted)]" />
                  )}
                  <div>
                    <div
                      className={`text-[15.5px] font-extrabold ${
                        done
                          ? 'text-[var(--duo-green-dark)] line-through'
                          : 'text-[var(--text-strong)]'
                      }`}
                    >
                      {block.label}
                    </div>
                    <div className="mt-0.5 text-[14px] font-medium text-[var(--text-muted)]">
                      {block.detail}
                    </div>
                  </div>
                </button>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => handleBlockGuide(block.id)}
                    className="duo-btn px-3 py-2 text-[13px]"
                  >
                    {block.id === 'otg_product' ? 'Lộ trình Web' : 'Hướng dẫn'}
                  </button>
                  <button
                    onClick={() => toggleOtgBlock(block.id)}
                    className={`duo-btn px-3.5 py-2 text-[13px] ${
                      done ? '' : 'duo-btn-green'
                    }`}
                  >
                    {done ? 'Đã xong' : `+${block.points}đ`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* KHỐI 4: BẢN ĐỒ 5 CẤP ("BẠN ĐANG Ở ĐÂU") */}
      <div className="duo-card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-black text-[var(--text-strong)]">
              📍 Tiến trình 5 Cấp <HelpTerm id="tier_ascension" iconOnly />
            </h2>
            <p className="mt-0.5 text-[14.5px] font-semibold text-[var(--text-muted)]">
              Đang ở <strong>Cấp {currentTier}: {tierCfg.name}</strong> · Còn{' '}
              <strong>{btMats.length - btDone}</strong> hạng mục nữa lên Cấp{' '}
              {Math.min(5, currentTier + 1)}
            </p>
          </div>
          <button onClick={() => onOpenSystemSection('tiers')} className="duo-btn">
            Xem & sửa 5 Cấp →
          </button>
        </div>

        <div className="mt-4 grid grid-cols-5 gap-2">
          {tiers.map((t) => {
            const isCurrent = t.tier === currentTier;
            const isPassed = t.tier < currentTier;
            return (
              <button
                key={t.tier}
                onClick={() => onOpenSystemSection('tiers')}
                className={`flex flex-col items-center rounded-2xl border-2 px-2 py-3 text-center transition ${
                  isCurrent
                    ? 'border-[var(--duo-blue)] bg-[var(--duo-blue-bg)]'
                    : isPassed
                    ? 'border-[var(--duo-green)] bg-[var(--duo-green-bg)]'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] opacity-75 hover:opacity-100'
                }`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-black ${
                    isCurrent
                      ? 'bg-[var(--duo-blue)] text-white'
                      : isPassed
                      ? 'bg-[var(--duo-green)] text-white'
                      : 'bg-[var(--border)] text-[var(--text-muted)]'
                  }`}
                >
                  {isCurrent ? (
                    <MapPin className="h-5 w-5" />
                  ) : isPassed ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </div>
                <div className="mt-1.5 text-[13px] font-black text-[var(--text-strong)]">
                  Cấp {t.tier}
                </div>
                <div className="font-mono text-[12px] font-bold text-[var(--text-muted)]">
                  {formatVnd(t.target_earned_revenue_vnd)}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* KHỐI 5: BỘ ĐẾM CA DẠY HÔM NAY */}
      <div className="duo-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-[18px] font-black text-[var(--text-strong)]">
              📅 Ca dạy hôm nay (<HelpTerm id="tai_khieu">Giới hạn ≤ {optimalDailyTeachingCap} ca</HelpTerm>)
            </h2>
            <p className="text-[14px] font-semibold text-[var(--text-muted)]">
              Doanh thu thực dạy hôm nay:{' '}
              <strong className="font-mono text-[16px] text-[var(--duo-green-dark)]">
                {formatVndFull(todayEarned)}
              </strong>
            </p>
          </div>
          <span
            className={`rounded-xl px-3.5 py-1.5 font-mono text-[14px] font-extrabold ${
              isOverCap
                ? 'bg-[var(--duo-red-bg)] text-[var(--duo-red-dark)]'
                : 'bg-[var(--duo-green-bg)] text-[var(--duo-green-dark)]'
            }`}
          >
            {totalSessions} / {optimalDailyTeachingCap} ca {isOverCap ? '⚠️ Quá tải' : '✓ An toàn'}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
            <div>
              <div className="text-[15.5px] font-extrabold text-[var(--text-strong)]">
                Ca 1-1 ({formatVnd(pricing.core1on1Vnd)})
              </div>
              <div className="text-[13.5px] font-semibold text-[var(--text-muted)]">2 giờ / ca</div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => logTeachingSession('1on1', -1)}
                className="duo-btn px-3 py-2"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-7 text-center font-mono text-[18px] font-black text-[var(--text-strong)]">
                {todayLog.sessions1on1}
              </span>
              <button
                onClick={() => logTeachingSession('1on1', 1)}
                className="duo-btn duo-btn-blue px-3 py-2"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4">
            <div>
              <div className="flex items-center gap-2 text-[15.5px] font-extrabold text-[var(--text-strong)]">
                <span>Ca Nhóm</span>
                <select
                  value={groupSize}
                  onChange={(e) => setGroupSize(Number(e.target.value))}
                  className="rounded-lg border-2 border-[var(--border)] bg-[var(--bg-card)] px-2 py-0.5 text-[13px] font-bold"
                >
                  <option value={2}>2 bạn</option>
                  <option value={3}>3 bạn</option>
                  <option value={4}>4 bạn</option>
                </select>
              </div>
              <div className="text-[13.5px] font-semibold text-[var(--text-muted)]">
                {formatVnd(pricing.group2to4Vnd * groupSize)} / ca
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => logTeachingSession('group', -1, groupSize)}
                className="duo-btn px-3 py-2"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-7 text-center font-mono text-[18px] font-black text-[var(--text-strong)]">
                {todayLog.sessionsGroup}
              </span>
              <button
                onClick={() => logTeachingSession('group', 1, groupSize)}
                className="duo-btn duo-btn-green px-3 py-2"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* MODAL: CHUỖI 100 NGÀY */}
      {showDiceModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setShowDiceModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-2 border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-[20px] font-black text-[var(--text-strong)]">
                  🎲 Chuỗi 100 Ngày Xây Hệ Thống ({diceCompletedDays.length}/100 ngày)
                </h3>
                <p className="text-[14px] font-semibold text-[var(--text-muted)]">
                  Nguyên tắc: Không để 2 ngày liên tiếp trống hoàn toàn (trừ khi bật Chế độ Tạm nghỉ).
                  Bấm vào từng ô để đánh dấu tay nếu cần.
                </p>
              </div>
              <button onClick={() => setShowDiceModal(false)} className="duo-btn px-3 py-2">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 grid grid-cols-10 gap-2">
              {Array.from({ length: 100 }).map((_, idx) => {
                const key = `day_${idx + 1}`;
                const filled =
                  diceCompletedDays.includes(key) ||
                  idx < diceCompletedDays.filter((k) => !k.startsWith('day_')).length;
                return (
                  <button
                    key={idx}
                    onClick={() => toggleDiceDay(idx)}
                    className={`flex h-10 items-center justify-center rounded-xl border-2 font-mono text-[13px] font-extrabold transition ${
                      filled
                        ? 'border-[var(--duo-green-dark)] bg-[var(--duo-green)] text-white'
                        : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] hover:border-[var(--duo-blue)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: XEM NHANH HƯỚNG DẪN / KỊCH BẢN */}
      {previewPlaybook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setPreviewPlaybookId(null)}
        >
          <div
            className="flex max-h-[88vh] w-full max-w-3xl flex-col rounded-3xl border-2 border-[var(--border)] bg-[var(--bg-card)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--border)] pb-4">
              <div>
                <div className="text-[12.5px] font-extrabold uppercase text-[var(--duo-blue-dark)]">
                  QUY TRÌNH THỰC CHIẾN · THAM KHẢO CHƯƠNG {previewPlaybook.source_chapter}
                </div>
                <h3 className="text-[19px] font-black text-[var(--text-strong)]">
                  {previewPlaybook.id === 'sc_cold_sniper_and_affiliate'
                    ? 'Hỗ Trợ Cộng Đồng Có Nhu Cầu (Bình Luận 3 Lớp — Không Spam DM) & Đối Tác'
                    : previewPlaybook.name}
                </h3>
              </div>
              <button onClick={() => setPreviewPlaybookId(null)} className="duo-btn px-3">
                <X className="h-5 w-5" /> Đóng
              </button>
            </div>
            {previewPlaybook.id === 'sc_cold_sniper_and_affiliate' && (
              <div className="mt-3 rounded-2xl border-2 border-[var(--duo-amber)] bg-[var(--duo-amber-bg)] p-3.5 text-[13.5px] font-bold text-[#92400E]">
                ⚠️ Lưu ý thị trường Việt Nam: Chỉ dùng phần <strong>Bình luận 3 Lớp trả lời có tâm</strong> khi phụ huynh/HS chủ động đăng bài hỏi và phần <strong>Mời Đối tác</strong>. <strong>Bỏ qua phần chủ động nhắn tin lạnh (Cold DM) cho người lạ</strong> để bảo vệ uy tín & tránh bị Facebook/Zalo khóa tài khoản.
              </div>
            )}
            <div className="mt-4 flex-1 overflow-y-auto pr-1">
              <RichPlaybookView markdown={previewPlaybook.content_markdown} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
