import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckSquare,
  Square,
  Plus,
  Trash2,
  Lock,
  Wrench,
  ArrowUpCircle,
  RefreshCw,
  CheckCircle2,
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
import { SectionBrief } from './SectionBrief';

type SectionType = 'hub' | 'tiers' | 'loadout' | 'gear' | 'students';

const ROLE_LABELS: Record<RoleType, string> = {
  Core: 'Lõi Sống Còn',
  Offense: 'Tạo Khách & Nội Dung',
  Defense: 'Sản Phẩm & Bảo Vệ',
  Intel: 'Đo Lường & Cộng Đồng',
  Recovery: 'Thể Lực & Phục Hồi',
};

const PACKAGE_LABELS: Record<StudentRecord['packageType'], string> = {
  '1on1_300k': '1-1 Online (300k/ca)',
  group_250k: 'Nhóm 2–4 bạn (250k/ca)',
  hybrid_1190k: 'Tự học Hybrid LMS (1,19tr/4w)',
  vip_600k: 'VIP Trực tiếp (600k/ca)',
};

const RARITY_LABELS: Record<string, string> = {
  Common: 'Cơ bản',
  Uncommon: 'Ổn định',
  Rare: 'Tốt',
  Epic: 'Mạnh',
  Legendary: 'Chuyên nghiệp',
  Mythic: 'Tự vận hành',
};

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

  const [selectedTierNum, setSelectedTierNum] = useState(currentTier);
  const [newMat, setNewMat] = useState('');
  const [editRev, setEditRev] = useState('');
  const [showEditTarget, setShowEditTarget] = useState(false);

  const [showAddMod, setShowAddMod] = useState(false);
  const [mName, setMName] = useState('');
  const [mRole, setMRole] = useState<RoleType>('Defense');
  const [mSlot] = useState<SlotType>('active');
  const [mCadence, setMCadence] = useState(72);
  const [mFeed, setMFeed] = useState('');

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
  const webGear = gear.find((g) => g.slot === 'infrastructure_armor');
  const webDone = webGear?.completed_milestones.length || 0;
  const webTot = webGear?.upgrade_milestones.length || 6;
  const greenStudents = students.filter((s) => s.flag === 'green').length;
  const liveGreenPct = students.length ? Math.round((greenStudents / students.length) * 100) : 100;

  // =========================================================================
  // HUB: 4 MẢNG HỆ THỐNG RÕ RÀNG
  // =========================================================================
  if (section === 'hub') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="m-0 text-[24px] font-black text-[var(--text-strong)]">
            ⚙️ Quản Lý Hệ Thống Trạm IELTS
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-[var(--text-muted)]">
            4 mảnh ghép tạo nên cỗ máy tự vận hành — bấm vào đúng mảng bạn đang muốn xem hoặc nâng cấp.
          </p>
        </div>

        <SectionBrief
          title="Hướng dẫn tab Hệ Thống (4 mảng liên kết nhau ra sao?)"
          whatIsIt="Đây là trung tâm điều phối 4 thành phần thật của Trạm IELTS: (1) Lộ trình nâng cấp Web LMS & AutoEdit, (2) Danh sách Học viên & Báo cáo Phụ huynh, (3) Các Động cơ giữ nhịp công việc lặp lại, và (4) Lộ trình 5 Cấp mục tiêu."
          connectsTo="Bạn nâng cấp Web LMS & AutoEdit ở ô 1 → Học viên & Phụ huynh ở ô 2 học mượt hơn, báo cáo đẹp hơn → Tự nuôi no các Động cơ ở ô 3 → Đủ điều kiện mở khóa Cấp mới ở ô 4."
          steps={[
            'Muốn xem danh sách việc nâng cấp Web LMS (đặc biệt phần Báo cáo & Track lộ trình Phụ huynh) và TramIELTS_AutoEdit → vào ô "4 Hạ Tầng Tự Động Hóa".',
            'Tối Chủ Nhật trước khi gửi báo cáo Zalo → vào ô "Học Viên & Báo Cáo Phụ Huynh" để chấm Cờ Xanh/Vàng/Đỏ.',
            'Khi thấy cột phải báo có Động cơ đang nguội → vào ô "Động Cơ Giữ Nhịp" để xem việc cần làm lại.',
            'Cuối tuần hoặc khi muốn sửa mục tiêu doanh thu/hạng mục lớn → vào ô "Lộ Trình 5 Cấp".',
          ]}
          defaultOpen={false}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <button onClick={() => onSelectSection('gear')} className="duo-tile">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
              style={{ background: '#A55EE0' }}
            >
              🛠️
            </div>
            <div>
              <div className="text-[17px] font-black text-[var(--text-strong)]">
                1. 4 Hạ Tầng Tự Động Hóa
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                Web LMS & Báo cáo PH ({webDone}/{webTot} mốc) · AutoEdit · Zalo · Kênh Tin Cậy
              </div>
              {lowDurCount > 0 ? (
                <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-red-dark)]">
                  🔧 {lowDurCount} hạ tầng cần bảo trì gấp
                </div>
              ) : (
                <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-purple-dark)]">
                  ★ Trọng tâm ưu tiên: Báo cáo Phụ huynh 1 chạm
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
                2. Học Viên, Báo Cáo PH & Tài Sản
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                {students.length} học viên · Cờ Xanh LMS: {liveGreenPct}%
              </div>
              <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-blue-dark)]">
                🎬 {assetGarden.publishedVideos} video · 🏆 {assetGarden.cleanCaseStudies} case study
              </div>
            </div>
          </button>

          <button onClick={() => onSelectSection('loadout')} className="duo-tile">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
              style={{ background: '#FF9600' }}
            >
              ⚙️
            </div>
            <div>
              <div className="text-[17px] font-black text-[var(--text-strong)]">
                3. Động Cơ Giữ Nhịp (Chống Bỏ Bê)
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                {modules.length} động cơ định kỳ · Tự báo khi quá chu kỳ
              </div>
              {hungryCount > 0 ? (
                <div className="mt-1 text-[13px] font-extrabold text-[#D97706]">
                  ⚠️ {hungryCount} động cơ đang nguội
                </div>
              ) : (
                <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-green-dark)]">
                  ✓ Tất cả đang chạy ổn định
                </div>
              )}
            </div>
          </button>

          <button onClick={() => onSelectSection('tiers')} className="duo-tile">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
              style={{ background: '#1CB0F6' }}
            >
              🗺️
            </div>
            <div>
              <div className="text-[17px] font-black text-[var(--text-strong)]">
                4. Lộ Trình 5 Cấp & Năng Lực Nền
              </div>
              <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                Cấp {currentTier} · Xong {btDone}/{btTot} hạng mục lên Cấp {Math.min(5, currentTier + 1)}
              </div>
              {attributes.unspentPoints > 0 && (
                <div className="mt-1 text-[13px] font-extrabold text-[var(--duo-green-dark)]">
                  ✨ Còn {attributes.unspentPoints} điểm năng lực chưa cộng
                </div>
              )}
            </div>
          </button>
        </div>
      </div>
    );
  }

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
      <div className="rounded-2xl px-6 py-5 text-white" style={{ background: bannerColor }}>
        <h2 className="m-0 text-[21px] font-black">{title}</h2>
        <p className="mt-1 text-[14.5px] font-semibold opacity-95">{subtitle}</p>
      </div>
    </div>
  );

  // =========================================================================
  // SUB-VIEW A: LỘ TRÌNH 5 CẤP & 4 NĂNG LỰC NỀN
  // =========================================================================
  if (section === 'tiers') {
    const sel = tiers.find((t) => t.tier === selectedTierNum) || tiers[0];
    const mats = sel.breakthrough_to_next.required_materials;
    const mDone = mats.filter((m) => m.done).length;
    const canBt = sel.tier === currentTier && currentSubStage === 4 && mDone === mats.length;

    return (
      <div className="space-y-6">
        <BackHeader
          title="🗺️ Lộ Trình 5 Cấp & Điều Kiện Lên Cấp"
          subtitle="Mỗi cấp chỉ tập trung đúng những việc nền tảng nhất — làm xong mới mở khóa giai đoạn lớn hơn."
          bannerColor="linear-gradient(135deg, #1CB0F6, #1899D6)"
        />

        <SectionBrief
          title="Giải thích mục Lộ Trình 5 Cấp"
          whatIsIt="Bản đồ phát triển dài hạn của Trạm IELTS từ 20tr/tháng (Cấp 1: hoàn thiện Web LMS & Báo cáo Phụ huynh) lên 45tr (Cấp 2: Phễu Test Web + Video AutoEdit), 65tr (Cấp 3: Truyền miệng & Nhóm nhỏ), 120tr (Cấp 4: Trợ lý/Ads an toàn) và 150tr+ (Cấp 5)."
          connectsTo="Các hạng mục trong Cấp hiện tại được tự động đẩy lên màn hình Hôm nay để bạn làm dần. Tích xong mỗi hạng mục sẽ tự cộng +90 XP tiến độ lên Cấp và mở khóa các Động cơ nâng cao ở Cấp sau."
          steps={[
            'Chọn Cấp bạn muốn xem ở thanh ngang bên dưới (mặc định đang ở Cấp hiện tại của bạn).',
            'Làm xong hạng mục nào ngoài đời (ví dụ xong luồng Báo cáo Phụ huynh 1 chạm trên admin.html) thì tích đánh dấu vào ô đó.',
            'Bạn có thể tự thêm hoặc xóa hạng mục cho khớp 100% với kế hoạch riêng, hoặc bấm "Chỉnh mốc doanh thu".',
            'Khi xong đủ toàn bộ hạng mục + thử thách thực tế, bấm nút xanh "LÊN CẤP" để mở giai đoạn mới và nhận +5 điểm năng lực nền.',
          ]}
          doneCriteria="Hoàn thành đủ 100% hạng mục bắt buộc & thử thách thực tế của Cấp hiện tại."
        />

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
              Cấp {t.tier}
            </button>
          ))}
        </div>

        <div className="duo-card space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="text-[13px] font-extrabold uppercase text-[var(--duo-blue-dark)]">
                {sel.hormozi_level_map} · Mục tiêu {formatVnd(sel.target_earned_revenue_vnd)}/tháng
              </div>
              <h3 className="mt-1 text-[20px] font-black text-[var(--text-strong)]">
                Cấp {sel.tier}: {sel.name}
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

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-black text-[var(--text-strong)]">
                <HelpTerm id="breakthrough_mat">Hạng mục bắt buộc lên Cấp tiếp theo</HelpTerm> ({mDone}/{mats.length})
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
                placeholder="Tự thêm hạng mục/mục tiêu riêng vào Cấp này..."
                className="duo-input flex-1"
              />
              <button type="submit" className="duo-btn duo-btn-blue">
                <Plus className="h-4 w-4" /> Thêm
              </button>
            </form>
          </div>

          <div className="rounded-2xl border-2 border-[var(--duo-purple)] bg-[var(--duo-purple-bg)] p-4">
            <div className="text-[13px] font-extrabold uppercase text-[var(--duo-purple-dark)]">
              Tiêu chí kiểm chứng thực tế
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
                    ? `🚀 LÊN CẤP ${currentTier + 1} NGAY!`
                    : `Cần hoàn thành đủ ${mats.length} hạng mục`}
                </button>
                {!canBt && (
                  <button
                    onClick={() => executeBreakthrough(true)}
                    className="duo-btn duo-btn-amber"
                  >
                    Mở khóa thủ công
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* 4 NĂNG LỰC NỀN */}
        <div className="duo-card space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              ⚡ <HelpTerm id="potential_attrs">4 Năng Lực Nền (Phát Triển Cân Bằng)</HelpTerm>
            </h3>
            <span className="rounded-xl bg-[var(--duo-amber-bg)] px-3 py-1 font-mono text-[14px] font-extrabold text-[#B45309]">
              Điểm chưa cộng: {attributes.unspentPoints}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(
              [
                { key: 'vitality', label: 'Sức bền & Giữ nhịp', desc: 'Cân bằng lịch ĐH, dạy ≤ 4 ca & nghỉ ngơi' },
                { key: 'execution', label: 'Xây Hệ thống & Web', desc: 'Tốc độ hoàn thiện Web LMS & AutoEdit' },
                { key: 'focus', label: 'Nội dung & Truyền đạt', desc: 'Chất lượng dạy thật & Hook video ngắn' },
                { key: 'agility', label: 'Vận hành & Chăm sóc', desc: 'Phản hồi Zalo <15p, báo cáo PH & tư vấn' },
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
  // SUB-VIEW B: ĐỘNG CƠ GIỮ NHỊP (MƯỢN CƠ CHẾ SUY HAO CỦA CỔ TIÊN LỘ)
  // =========================================================================
  if (section === 'loadout') {
    return (
      <div className="space-y-6">
        <BackHeader
          title="⚙️ Động Cơ Giữ Nhịp Hệ Thống (Chống Bỏ Bê)"
          subtitle="Mỗi công việc lặp lại có một đồng hồ chu kỳ riêng — bỏ quên lâu sẽ tụt % để nhắc bạn quay lại kịp lúc."
          bannerColor="linear-gradient(135deg, #FF9600, #E5A400)"
        />

        <SectionBrief
          title="Giải thích mục Động Cơ Giữ Nhịp"
          whatIsIt="Gom toàn bộ các đầu việc định kỳ của Trạm IELTS thành từng Động cơ có chu kỳ (ví dụ: Báo cáo Phụ huynh 7 ngày/lần, Nâng cấp Web LMS 3 ngày/lần, Video AutoEdit 3 ngày/lần). Nếu quá chu kỳ chưa làm, % sẽ tự giảm dần từ Xanh → Vàng → Đỏ."
          connectsTo="Khi bạn hoàn thành việc ở tab Hôm nay, tích mốc nâng Web ở mục 4 Hạ Tầng, hoặc bấm Đã đăng ở Kho 40 Video, các Động cơ tương ứng sẽ TỰ ĐỘNG nạp đầy 100%. Độ ổn định của các Động cơ quyết định trực tiếp điểm của Bảng Mạnh Lên và Độ sẵn sàng của các Quy trình."
          steps={[
            'Xem Động cơ nào đang dưới 60% (màu Vàng/Đỏ), đọc dòng "Việc cần làm để nạp lại" ngay bên dưới tên Động cơ.',
            'Thực hiện việc đó ngoài đời thật xong thì bấm nút xanh "Đã làm (+100%)" (hoặc "Khôi phục" nếu đang bị Tạm khóa ở 0%).',
            'Mỗi khi bạn thấy mình làm đều đặn thành thạo một mảng, bấm "★+" để nâng bậc thuần thục (tối đa 5 sao).',
            'Muốn theo dõi thêm thói quen riêng (ví dụ: Ôn thi Đại học, Tập gym) → bấm "+ Thêm Động cơ mới".',
          ]}
          doneCriteria="Động cơ Lõi (Chất lượng dạy & Báo cáo PH) luôn ≥ 60% và không có động cơ nào đang mở bị tụt về 0%."
        />

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3 text-[14px] font-bold text-[var(--text-muted)]">
            <HelpTerm id="core_pillar">Động cơ Lõi là gì?</HelpTerm>
            <HelpTerm id="module_decay">Cơ chế tụt nhịp hoạt động sao?</HelpTerm>
          </div>
          <button onClick={() => setShowAddMod(!showAddMod)} className="duo-btn duo-btn-blue">
            <Plus className="h-4 w-4" /> Thêm Động cơ mới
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
              placeholder="Tên Động cơ (VD: Ôn thi ĐH / Tập thể dục...)"
              className="duo-input"
            />
            <div className="flex gap-2">
              <select
                value={mRole}
                onChange={(e) => setMRole(e.target.value as RoleType)}
                className="duo-input"
              >
                <option value="Defense">Sản Phẩm & Bảo Vệ</option>
                <option value="Offense">Tạo Khách & Nội Dung</option>
                <option value="Intel">Đo Lường & Cộng Đồng</option>
                <option value="Recovery">Thể Lực & Phục Hồi</option>
              </select>
              <input
                type="number"
                min={12}
                value={mCadence}
                onChange={(e) => setMCadence(Number(e.target.value))}
                className="duo-input max-w-[110px]"
                title="Chu kỳ lặp lại (giờ)"
              />
            </div>
            <input
              value={mFeed}
              onChange={(e) => setMFeed(e.target.value)}
              placeholder="Việc cần làm để nạp lại (VD: Tập 30 phút)"
              className="duo-input"
            />
            <button type="submit" className="duo-btn duo-btn-green">
              Lưu Động cơ mới
            </button>
          </form>
        )}

        <div className="space-y-4">
          {modules.map((mod) => {
            const locked = mod.unlock_tier > currentTier;
            const sat = computeLiveSatiety(mod, seclusionActive);
            const health = getModuleHealthState(sat);
            return (
              <div key={mod.id} className={`duo-card space-y-3 ${locked ? 'opacity-60' : ''}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[var(--duo-blue-bg)] px-2.5 py-0.5 text-[12.5px] font-extrabold text-[var(--duo-blue-dark)]">
                        {mod.is_core_pillar ? '💎 ĐỘNG CƠ LÕI SỐ 1' : ROLE_LABELS[mod.role]}
                      </span>
                      <span className="rounded-lg bg-[var(--bg-subtle)] px-2 py-0.5 text-[12px] font-bold text-[var(--text-muted)]">
                        Chu kỳ: {Math.round(mod.feed_cadence_hours / 24)} ngày
                      </span>
                      <span className="text-[14px] font-extrabold text-[#E5A400]">
                        {'★'.repeat(mod.stars)}
                      </span>
                      {locked && (
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-subtle)] px-2 py-0.5 text-[12.5px] font-bold text-[var(--text-muted)]">
                          <Lock className="h-3.5 w-3.5" /> Mở ở Cấp {mod.unlock_tier}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 text-[18px] font-black text-[var(--text-strong)]">
                      {mod.name}
                    </h3>
                    <p className="mt-0.5 text-[14px] font-medium text-[var(--text-muted)]">
                      {mod.description}
                    </p>
                    <p className="mt-1.5 text-[14px] font-bold text-[var(--text-strong)]">
                      👉 Cách nạp lại: {mod.feed_action}
                    </p>
                  </div>

                  {!locked && (
                    <div className="flex items-center gap-2">
                      {health.sealed ? (
                        <button onClick={() => rescueModule(mod.id)} className="duo-btn duo-btn-red">
                          <RefreshCw className="h-4 w-4" /> Khôi phục
                        </button>
                      ) : (
                        <button onClick={() => feedModule(mod.id)} className="duo-btn duo-btn-green">
                          <CheckCircle2 className="h-4 w-4" /> Đã làm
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
                      {seclusionActive ? 'Đang đóng băng (Chế độ Tạm nghỉ)' : health.label} · Hiệu suất{' '}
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
  // SUB-VIEW C: 4 HẠ TẦNG TỰ ĐỘNG HÓA (WEB LMS, AUTOEDIT, ZALO, KÊNH TIN CẬY)
  // =========================================================================
  if (section === 'gear') {
    const fourSym = hasFourSymbolsResonance(gear);
    return (
      <div className="space-y-6">
        <BackHeader
          title="🛠️ 4 Hạ Tầng Tự Động Hóa (Lộ Trình Nâng Cấp Sản Phẩm)"
          subtitle={
            fourSym
              ? '✨ ĐÃ ĐỒNG BỘ CẢ 4 HẠ TẦNG (+2% Công suất, +1% Hiệu suất)!'
              : 'Lộ trình nâng cấp bám sát 4 hệ thống thật của bạn: Web LMS (Báo cáo PH) · TramIELTS_AutoEdit · Zalo · Kênh Tin Cậy.'
          }
          bannerColor="linear-gradient(135deg, #A55EE0, #7C3AED)"
        />

        <SectionBrief
          title="Giải thích mục 4 Hạ Tầng Tự Động Hóa (Trọng tâm xây sản phẩm)"
          whatIsIt="Bản đồ kỹ thuật tập hợp đúng 4 công cụ thực tế giúp bạn dạy nhàn nhất và kéo khách tự động nhất: (1) Web LMS & Báo cáo Phụ huynh bên ielts-test12-main, (2) Tool dựng video AI TramIELTS_AutoEdit, (3) Extension & Quy trình Zalo, (4) Kênh Tin Cậy & Kho Bằng Chứng."
          connectsTo="Đây là Bánh răng #1 (Gốc của toàn bộ hệ thống). Mỗi khi bạn hoàn thành 1 mốc nâng cấp thật ngoài đời và tích vào danh sách bên dưới, game tự động tăng cấp hạ tầng, hồi +15% độ bền, cộng +120 XP lên Cấp và tự nạp đầy 100% cho Động cơ Xây Web / Video AutoEdit."
          steps={[
            'Tập trung hoàn thiện trước Hạ tầng #1 (Web LMS & Báo cáo Phụ huynh) — bắt đầu từ Ưu tiên #1 (Gửi Báo cáo 1 chạm) và Ưu tiên #2 (Tối ưu parent-report.html trên Zalo điện thoại + AI nháp nhận xét).',
            'Song song nâng Hạ tầng #2 (TramIELTS_AutoEdit) để giảm thao tác mở/đóng CapCut thủ công.',
            'Hoàn thành mốc nào trong thực tế thì bấm tích thẳng vào dòng mốc đó (có thể bấm "Bảo trì 100%" sau khi bạn dọn bug/cập nhật).',
          ]}
          doneCriteria="Hoàn thành xong Ưu tiên #1 → #3 của Web LMS & Báo cáo Phụ huynh để biến trải nghiệm phụ huynh thành nguồn truyền miệng mạnh nhất."
        />

        <div className="flex flex-wrap gap-4 text-[14px] font-bold text-[var(--text-muted)]">
          <HelpTerm id="gear_4_slots">Cách tính cấp & độ bền Hạ tầng</HelpTerm>
          <HelpTerm id="four_symbols">Thưởng Đồng bộ 4 Hạ tầng</HelpTerm>
        </div>

        <div className="space-y-4">
          {gear.map((item) => {
            const lowDur = item.durability_pct < 50;
            const doneCount = item.completed_milestones.length;
            const totalCount = item.upgrade_milestones.length;
            return (
              <div key={item.slot} className="duo-card space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-[var(--duo-purple-bg)] px-2.5 py-0.5 font-mono text-[13px] font-extrabold text-[var(--duo-purple-dark)]">
                        {RARITY_LABELS[item.rarity] || item.rarity} · Cấp {item.enhance_level}/10
                      </span>
                      <span className="font-mono text-[13px] font-bold text-[var(--duo-blue-dark)]">
                        Lõi đồng bộ Lv.{item.socket_level}
                      </span>
                      <span className="rounded-lg bg-[var(--duo-green-bg)] px-2.5 py-0.5 text-[12.5px] font-extrabold text-[var(--duo-green-dark)]">
                        {doneCount}/{totalCount} mốc xong
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[18px] font-black text-[var(--text-strong)]">
                      {item.name}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => repairGear(item.slot)} className="duo-btn text-[13px]">
                      <Wrench className="h-4 w-4" /> Bảo trì 100%
                    </button>
                    <button
                      onClick={() => enhanceGear(item.slot)}
                      className="duo-btn duo-btn-blue text-[13px]"
                    >
                      <ArrowUpCircle className="h-4 w-4" /> Nâng cấp
                    </button>
                    <button
                      onClick={() => upgradeGearSocket(item.slot)}
                      className="duo-btn duo-btn-purple text-[13px]"
                    >
                      Lõi+
                    </button>
                  </div>
                </div>

                <div>
                  <div className="mb-1 flex justify-between text-[13.5px] font-bold">
                    <span className={lowDur ? 'text-[var(--duo-red-dark)]' : 'text-[var(--text-muted)]'}>
                      Độ ổn định / Độ bền{' '}
                      {lowDur ? '(⚠️ Dưới 50% đang làm giảm hiệu suất — Cần sửa/cập nhật ngay!)' : ''}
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
                  <div className="text-[13px] font-extrabold uppercase text-[var(--text-muted)]">
                    Bấm tích từng mốc khi làm xong ngoài đời (+120 XP & tự nạp nhịp Động cơ):
                  </div>
                  {item.upgrade_milestones.map((ms, idx) => {
                    const done = item.completed_milestones.includes(idx);
                    return (
                      <button
                        key={idx}
                        onClick={() => toggleGearMilestone(item.slot, idx)}
                        className={`flex w-full items-start gap-2.5 rounded-xl border-2 p-3 text-left text-[14.5px] font-semibold transition ${
                          done
                            ? 'border-[var(--duo-green)] bg-[var(--duo-green-bg)] text-[var(--duo-green-dark)]'
                            : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-strong)] hover:border-[var(--duo-blue)]'
                        }`}
                      >
                        {done ? (
                          <CheckSquare className="mt-0.5 h-5 w-5 shrink-0 text-[var(--duo-green-dark)]" />
                        ) : (
                          <Square className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" />
                        )}
                        <span className={done ? 'line-through' : ''}>{ms}</span>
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
  // SUB-VIEW D: HỌC VIÊN, BÁO CÁO PHỤ HUYNH & KHO TÀI SẢN TÍCH LŨY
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
        title="👥 Học Viên, Báo Cáo Phụ Huynh & Kho Tài Sản"
        subtitle={`${students.length} học viên · Dự kiến ${formatVnd(projectedEarned)}/4 tuần · Đạt Cờ Xanh LMS: ${liveGreenPct}%`}
        bannerColor="linear-gradient(135deg, #58CC02, #46A302)"
      />

      <SectionBrief
        title="Giải thích mục Học Viên & Báo Cáo Phụ Huynh"
        whatIsIt="Nơi theo dõi trạng thái học tập của từng học viên (Xanh / Vàng / Đỏ) để gửi kèm link parent-report.html mỗi tối Chủ Nhật, đồng thời đếm 3 tài sản tích lũy lâu dài (Video đã đăng, Case Study sạch, Đối tác giới thiệu)."
        connectsTo="Đây là Bánh răng #2. Nếu bất kỳ học viên nào bị bật Cờ Đỏ ở đây, màn hình Hôm nay sẽ tự đẩy cảnh báo xử lý lên vị trí số 1. Khi bạn chăm tốt chuyển em đó về Cờ Xanh, Động cơ Lõi tự được cộng nhịp và kéo điểm Bảng Mạnh Lên tăng lên."
        steps={[
          'Mỗi tối Chủ Nhật (19:30), mở danh sách này song song với admin.html / parent-report.html bên web dạy.',
          'Bấm chọn chấm Xanh (≥85% bài LMS), Vàng (50–80%) hoặc Đỏ (<50%) cho từng học viên rồi gửi link báo cáo qua Zalo.',
          'Mỗi khi có học viên mới hoặc đạt bảng điểm đẹp, bấm thêm học viên hoặc +1 vào Kho Tài Sản Tích Lũy.',
        ]}
        doneCriteria="≥ 85% học viên ở Cờ Xanh, 0 học viên Cờ Đỏ bị bỏ qua quá 24 giờ, 100% phụ huynh nhận được báo cáo tuần."
      />

      {/* KHO TÀI SẢN TÍCH LŨY */}
      <div className="duo-card space-y-3">
        <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
          🌱 <HelpTerm id="asset_garden">Kho Tài Sản Tích Lũy (Làm 1 Lần, Mang Khách Mãi Mãi)</HelpTerm>
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { key: 'publishedVideos' as const, label: 'Video AutoEdit đã đăng', val: assetGarden.publishedVideos, target: 40 },
            { key: 'cleanCaseStudies' as const, label: 'Case Study điểm thật', val: assetGarden.cleanCaseStudies, target: 15 },
            { key: 'activeAffiliates' as const, label: 'Đối tác giới thiệu', val: assetGarden.activeAffiliates, target: 5 },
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

      {/* DANH SÁCH HỌC VIÊN & BÁO CÁO ĐÈN GIAO THÔNG */}
      <div className="duo-card space-y-4">
        <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
          <HelpTerm id="traffic_light_report">Báo Cáo Phụ Huynh Đèn Giao Thông</HelpTerm> ({students.length} bạn)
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
            className="duo-input max-w-[200px]"
          >
            <option value="1on1_300k">1-1 Online (300k/ca)</option>
            <option value="group_250k">Nhóm 2–4 (250k/ca)</option>
            <option value="hybrid_1190k">Hybrid LMS (1,19tr/4w)</option>
            <option value="vip_600k">VIP Trực tiếp (600k/ca)</option>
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
                  {PACKAGE_LABELS[s.packageType]} · {s.sessionsPerWeek}b/tuần · Hoàn thành LMS{' '}
                  {s.lmsCompletionPct}%
                </div>
                {s.note && (
                  <div className="mt-0.5 text-[13px] font-medium text-[var(--text-muted)]">
                    Ghi chú: {s.note}
                  </div>
                )}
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
                    title={
                      fl === 'green'
                        ? 'Cờ Xanh (Học tốt ≥85%)'
                        : fl === 'yellow'
                        ? 'Cờ Vàng (Cần nhắc nhẹ 50–80%)'
                        : 'Cờ Đỏ (Cần gọi phụ huynh <50%)'
                    }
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
