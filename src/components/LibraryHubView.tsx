import React, { useState } from 'react';
import { ArrowLeft, Search, CheckSquare, Square } from 'lucide-react';
import { STATIC_PLAYBOOKS, useGameStore } from '../store/useGameStore';
import { computeComboPower, formatVnd } from '../lib/engine';
import type { ContentStatus } from '../types';
import { HelpTerm } from './HelpTerm';
import { RichPlaybookView } from './RichPlaybookView';
import { SectionBrief } from './SectionBrief';

export type LibSection = 'hub' | 'combos' | 'content' | 'objections' | 'proof' | 'checklists';

const STATUS_BADGE: Record<ContentStatus, { label: string; btnCls: string }> = {
  todo: { label: 'Chưa làm', btnCls: '' },
  scripting: { label: 'Đang viết', btnCls: 'duo-btn-amber' },
  filmed: { label: 'Đã quay', btnCls: 'duo-btn-blue' },
  published: { label: 'Đã đăng ✓', btnCls: 'duo-btn-green' },
};

function getCleanPlaybookTitle(id: string, fallback: string): string {
  if (id === 'sc_cold_sniper_and_affiliate') {
    return 'Hỗ Trợ Cộng Đồng Có Nhu Cầu (Bình Luận 3 Lớp — Không Spam DM) & Mời Đối Tác';
  }
  return fallback;
}

export const LibraryHubView: React.FC<{
  section: LibSection;
  onSelectSection: (s: LibSection) => void;
}> = ({ section, onSelectSection }) => {
  const {
    modules,
    seclusionActive,
    contentStatuses,
    chapterChecklistDone,
    pricing,
    cycleContentStatus,
    toggleChapterChecklist,
  } = useGameStore();

  const [selectedComboId, setSelectedComboId] = useState(STATIC_PLAYBOOKS.signature_playbooks[0].id);
  const [searchText, setSearchText] = useState('');
  const [pillarFilter, setPillarFilter] = useState('ALL');
  const [openChapter, setOpenChapter] = useState(1);

  const publishedCount = Object.values(contentStatuses).filter((s) => s === 'published').length;
  const totalChecks = STATIC_PLAYBOOKS.chapters_summary.reduce((s, c) => s + c.checklist.length, 0);
  const doneChecks = Object.values(chapterChecklistDone).filter(Boolean).length;

  // STEP 1: LIBRARY HUB
  if (section === 'hub') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="m-0 text-[24px] font-black text-[var(--text-strong)]">
            📚 Kho Quy Trình, Nội Dung & Bằng Chứng
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-[var(--text-muted)]">
            Thư viện làm sẵn để bạn tiết kiệm thời gian: chọn chủ đề quay Video AutoEdit, copy mẫu
            nhắn Zalo hoặc mở bảng giá + bằng chứng khi tư vấn phụ huynh.
          </p>
        </div>

        <SectionBrief
          title="Hướng dẫn tab Kho Quy Trình (Dùng khi nào?)"
          whatIsIt="Kho chứa toàn bộ mẫu có sẵn cho Trạm IELTS: 40 chủ đề quay Video (cho TramIELTS_AutoEdit), 8 quy trình mẫu copy–paste, 10 tình huống phụ huynh hay băn khoăn khi tư vấn, Bảng học phí & 10 Case Study điểm thật."
          connectsTo="Đây là kho nguyên liệu nuôi trực tiếp Bánh răng #3 (Video & Uy tín) và Bánh răng #2 (Báo cáo & Chăm sóc Phụ huynh). Mỗi khi bạn bấm 'Đã đăng ✓' ở Kho 40 Chủ Đề Video, hệ thống tự +1 Video trong Kho Tài Sản, +100 XP lên Cấp và nạp đầy nhịp Động cơ Video AutoEdit."
          steps={[
            'Chuẩn bị quay video chạy TramIELTS_AutoEdit → mở ô "40 Chủ Đề Video & 12 Hook 3 Giây".',
            'Tối Chủ Nhật gửi báo cáo phụ huynh hoặc chuẩn bị ngồi Google Meet tư vấn → mở ô "8 Quy Trình Mẫu" hoặc "10 Băn Khoăn Phụ Huynh".',
            'Đang chia sẻ màn hình tư vấn phụ huynh → mở ô "Bảng Học Phí & 10 Bằng Chứng Thật" để trình bày gọn gàng, minh bạch.',
          ]}
          defaultOpen={false}
        />

        <div className="space-y-3.5">
          {[
            {
              id: 'content' as const,
              emoji: '🎬',
              bg: '#DDF4FF',
              title: `1. Kho 40 Chủ Đề Video (Cho AutoEdit) & 12 Hook 3 Giây (${publishedCount}/40 đã đăng)`,
              sub: 'Chọn chủ đề đánh đúng phụ huynh & học sinh VN → chuyển trạng thái Chưa làm → Đang viết → Đã quay → Đã đăng ✓',
            },
            {
              id: 'combos' as const,
              emoji: '📋',
              bg: '#FFDFE0',
              title: '2. 8 Quy Trình Copy–Paste (Zalo, Báo Cáo PH, Tư Vấn Meet, Quay Video)',
              sub: 'Các mẫu tin nhắn sạch, tự nhiên — bấm 1 nút copy từng đoạn, có lưu ý tránh spam tại VN',
            },
            {
              id: 'proof' as const,
              emoji: '🏆',
              bg: '#D7FFB8',
              title: '3. Bảng Học Phí Minh Bạch (300k/250k/1,19tr) & 10 Case Study Thật',
              sub: 'Mở chiếu trực tiếp khi tư vấn phụ huynh cùng với Web LMS & parent-report.html',
            },
            {
              id: 'objections' as const,
              emoji: '💬',
              bg: '#FFF5D1',
              title: '4. 10 Băn Khoăn Phụ Huynh Hay Hỏi Khi Tư Vấn',
              sub: 'Tra nhanh trong 3 giây khi phụ huynh hỏi về học phí, học online, cam kết đầu ra, tuổi giáo viên...',
            },
            {
              id: 'checklists' as const,
              emoji: '✅',
              bg: '#F3E8FF',
              title: `5. Sổ Tay Checklist Chi Tiết 12 Chương Tham Khảo (${doneChecks}/${totalChecks})`,
              sub: 'Kho lưu trữ toàn bộ 137 đầu việc tham khảo khi cần rà soát sâu từng khâu',
            },
          ].map((item) => (
            <button key={item.id} onClick={() => onSelectSection(item.id)} className="duo-tile">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[28px]"
                style={{ background: item.bg }}
              >
                {item.emoji}
              </div>
              <div className="flex-1">
                <div className="text-[17px] font-black text-[var(--text-strong)]">{item.title}</div>
                <div className="mt-0.5 text-[14px] font-semibold text-[var(--text-muted)]">
                  {item.sub}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const BackBtn = () => (
    <button
      onClick={() => {
        onSelectSection('hub');
        setSearchText('');
      }}
      className="inline-flex items-center gap-2 bg-transparent text-[15px] font-extrabold text-[var(--text-muted)] hover:text-[var(--text-strong)]"
    >
      <ArrowLeft className="h-5 w-5" /> Quay lại Kho Quy Trình
    </button>
  );

  // SUB-VIEW 1: 8 QUY TRÌNH COPY–PASTE
  if (section === 'combos') {
    const selected =
      STATIC_PLAYBOOKS.signature_playbooks.find((c) => c.id === selectedComboId) ||
      STATIC_PLAYBOOKS.signature_playbooks[0];
    const power = computeComboPower(selected.required_modules, modules, seclusionActive);
    const cleanTitle = getCleanPlaybookTitle(selected.id, selected.name);

    return (
      <div className="space-y-5">
        <BackBtn />
        <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
          📋 <HelpTerm id="signature_combos">8 Quy Trình Thực Chiến (Copy–Paste)</HelpTerm>
        </h2>

        <SectionBrief
          title="Cách dùng 8 Quy Trình này"
          whatIsIt="Tập hợp các quy trình chi tiết từng bước (Onboarding 48h, Báo cáo phụ huynh tối Chủ nhật, Tư vấn Google Meet 30p, Quay Video Batch, Chăm tệp ấm & Hỗ trợ cộng đồng)."
          connectsTo="Mỗi quy trình tự động kiểm tra độ ổn định của các Động cơ liên quan (Luật Mắt Xích Yếu Nhất) để báo cho bạn biết khâu nền nào đang yếu trước khi chạy."
          steps={[
            'Chọn đúng tình huống bạn sắp làm ở dãy nút bên dưới.',
            'Đọc nhanh khung tóm tắt, rồi bấm nút "Copy đoạn này" ở các hộp màu xanh để lấy mẫu nhắn Zalo/kịch bản sạch.',
            'Riêng mục Hỗ Trợ Cộng Đồng: chỉ dùng phần bình luận trả lời có tâm & mời đối tác, KHÔNG gửi tin nhắn lạnh (Cold DM) làm phiền người lạ.',
          ]}
          defaultOpen={false}
        />

        <div className="flex flex-wrap gap-2">
          {STATIC_PLAYBOOKS.signature_playbooks.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedComboId(c.id)}
              className={`duo-btn text-[13px] ${selected.id === c.id ? 'duo-btn-blue' : ''}`}
            >
              {c.id === 'sc_cold_sniper_and_affiliate'
                ? 'Hỗ Trợ Cộng Đồng & Đối Tác'
                : c.name.split('(')[0].trim()}
            </button>
          ))}
        </div>

        <div className="duo-card space-y-5">
          <div className="border-b-2 border-[var(--border)] pb-4">
            <div className="text-[13.5px] font-extrabold text-[var(--duo-blue-dark)]">
              <HelpTerm id="signature_combos">
                Độ sẵn sàng hiện tại: {power.powerPct}% (Giới hạn bởi: {power.weakestName})
              </HelpTerm>
            </div>
            <h3 className="mt-1.5 text-[20px] font-black text-[var(--text-strong)]">
              {cleanTitle}
            </h3>
            {selected.id === 'sc_cold_sniper_and_affiliate' && (
              <div className="mt-3 rounded-2xl border-2 border-[var(--duo-amber)] bg-[var(--duo-amber-bg)] p-3.5 text-[13.5px] font-bold text-[#92400E]">
                ⚠️ Điều chỉnh theo thị trường VN: Chỉ dùng phần <strong>Bình luận 3 Lớp giải đáp chân thành</strong> cho bài phụ huynh chủ động đăng hỏi và phần <strong>Mời Đối tác</strong>. <strong>KHÔNG gửi tin nhắn lạnh (Cold DM) cho người lạ</strong> để giữ uy tín thương hiệu & tránh bị Zalo/Facebook hạn chế tài khoản.
              </div>
            )}
          </div>
          <RichPlaybookView markdown={selected.content_markdown} />
        </div>
      </div>
    );
  }

  // SUB-VIEW 2: 40 CHỦ ĐỀ VIDEO (CHO TRAMIELTS_AUTOEDIT) & 12 HOOK
  if (section === 'content') {
    const pillars = Array.from(new Set(STATIC_PLAYBOOKS.content_matrix_40.map((c) => c.pillar)));
    const items = STATIC_PLAYBOOKS.content_matrix_40.filter(
      (c) => pillarFilter === 'ALL' || c.pillar === pillarFilter
    );
    return (
      <div className="space-y-5">
        <BackBtn />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
              🎬 <HelpTerm id="content_40">Kho 40 Chủ Đề Video (TramIELTS_AutoEdit)</HelpTerm> ({publishedCount}/40)
            </h2>
            <p className="text-[14.5px] font-semibold text-[var(--text-muted)]">
              Bạn chỉ cần chọn chủ đề + nói Hook 3 giây thật tự nhiên → ném video thô cho
              TramIELTS_AutoEdit xử lý!
            </p>
          </div>
          <select
            value={pillarFilter}
            onChange={(e) => setPillarFilter(e.target.value)}
            className="duo-input max-w-[300px]"
          >
            <option value="ALL">Tất cả 4 Trụ Cột (40 chủ đề)</option>
            {pillars.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <SectionBrief
          title="Quy trình quay video nhàn nhất với TramIELTS_AutoEdit"
          whatIsIt="Danh sách 40 đề tài bám đúng 2 tệp khách hàng Việt Nam: Phụ huynh cấp 2–3 (trên Facebook/Zalo) và Học sinh/Sinh viên (trên TikTok/YouTube Shorts)."
          connectsTo="Mỗi khi bạn chuyển 1 chủ đề sang 'Đã đăng ✓', hệ thống tự động +1 Video vào Kho Tài Sản Tích Lũy, cộng +100 XP lên Cấp và nạp đầy 100% nhịp cho Động cơ Video AutoEdit."
          steps={[
            'Chọn 1–3 chủ đề cùng nhóm ở bên dưới (ưu tiên Trụ cột 2 Case Study và Trụ cột 4 Demo Web LMS + Báo cáo Phụ huynh).',
            'Chọn 1 câu mở đầu trong phần "12 Câu Hook 3 Giây" ở cuối trang, quay thô 60 giây bằng điện thoại/máy tính.',
            'Đưa video vào CapCut + chạy run_auto_edit.bat bên thư mục TramIELTS_AutoEdit để tự cắt khoảng lặng, vẽ thẻ PNG và chèn zoom.',
            'Đăng chéo lên TikTok / Reels / Shorts / Facebook kèm CTA kéo về Bài Test Chẩn Đoán hoặc Zalo, rồi bấm đổi nút sang "Đã đăng ✓".',
          ]}
          doneCriteria="Đăng đều 3–5 video/tuần; sau 10 video đầu tiên xem lại 2–3 clip giữ chân tốt nhất để nhân bản."
          defaultOpen={false}
        />

        <div className="space-y-3">
          {items.map((item) => {
            const st = contentStatuses[item.id] || 'todo';
            const badge = STATUS_BADGE[st];
            return (
              <div
                key={item.id}
                className="duo-card flex flex-col justify-between gap-3 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="text-[13px] font-extrabold text-[var(--duo-blue-dark)]">
                    #{item.id} · {item.channel_format} · CTA: {item.cta}
                  </div>
                  <div className="mt-1 text-[15.5px] font-bold text-[var(--text-strong)]">
                    {item.hook_title.replace(/\*\*/g, '')}
                  </div>
                </div>
                <button
                  onClick={() => cycleContentStatus(item.id)}
                  className={`duo-btn shrink-0 ${badge.btnCls}`}
                >
                  {badge.label}
                </button>
              </div>
            );
          })}
        </div>

        <div className="duo-card space-y-4">
          <h3 className="m-0 text-[19px] font-black text-[var(--text-strong)]">
            🎙️ 12 Câu Mở Đầu (Hook 3 Giây) — Bấm Copy Từng Câu
          </h3>
          <RichPlaybookView markdown={STATIC_PLAYBOOKS.video_hooks_12_md} />
        </div>
      </div>
    );
  }

  // SUB-VIEW 3: 10 BĂN KHOĂN PHỤ HUYNH
  if (section === 'objections') {
    const filtered = STATIC_PLAYBOOKS.objections_10.filter(
      (o) =>
        o.objection.toLowerCase().includes(searchText.toLowerCase()) ||
        o.script_markdown.toLowerCase().includes(searchText.toLowerCase())
    );
    return (
      <div className="space-y-5">
        <BackBtn />
        <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
          💬 10 Băn Khoăn Phụ Huynh Hay Hỏi Khi Tư Vấn
        </h2>
        <SectionBrief
          title="Cách dùng mục này khi tư vấn phụ huynh"
          whatIsIt="Bộ trả lời bình tĩnh, thẳng thắn và minh bạch cho 10 câu hỏi phổ biến nhất của phụ huynh Việt Nam (học phí cao, sợ học online con mất tập trung, hỏi cam kết đầu ra, ngại giáo viên trẻ...)."
          connectsTo="Hỗ trợ trực tiếp cho Động cơ Tư Vấn Lộ Trình & Chốt Lớp (tăng tỷ lệ đăng ký từ khách đã tự tìm tới)."
          steps={[
            'Gõ 1 từ khóa vào ô tìm kiếm bên dưới ngay khi phụ huynh đặt câu hỏi.',
            'Trả lời theo tinh thần trung thực (không hứa cam kết ảo), kết hợp mở cho phụ huynh xem trực tiếp Web LMS & mẫu parent-report.html.',
          ]}
          defaultOpen={false}
        />
        <div className="relative">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-[var(--text-muted)]" />
          <input
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Gõ từ khóa: đắt, online, trẻ, cam kết, bàn với bố..."
            className="duo-input pl-11"
          />
        </div>
        <div className="space-y-4">
          {filtered.map((obj) => (
            <div key={obj.id} className="duo-card space-y-3">
              <h3 className="m-0 border-b-2 border-[var(--border)] pb-2.5 text-[17px] font-black text-[var(--tram-red)]">
                #{obj.id}. {obj.objection}
              </h3>
              <RichPlaybookView markdown={obj.script_markdown} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SUB-VIEW 4: BẢNG HỌC PHÍ + 10 CASE STUDY + 6 QUÀ TẶNG
  if (section === 'proof') {
    return (
      <div className="space-y-6">
        <BackBtn />
        <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
          🏆 <HelpTerm id="pricing_money_model">Bảng Học Phí Minh Bạch</HelpTerm> & 10 Bằng Chứng Thật
        </h2>

        <SectionBrief
          title="Cách dùng Bảng Học Phí & Bằng Chứng"
          whatIsIt="Trang tổng hợp sạch đẹp toàn bộ 4 gói học phí, 10 học viên đạt kết quả thật và 6 tài liệu tặng kèm để mở chia sẻ màn hình trực tiếp khi tư vấn phụ huynh."
          connectsTo="Số liệu học phí ở đây đồng bộ trực tiếp từ mục Cài đặt (tab Hạng & Tiền) và tự dùng để tính doanh thu thực khi bạn bấm ghi nhận ca dạy mỗi ngày."
          steps={[
            'Trước khi chiếu học phí, luôn mở Web LMS & mẫu Báo cáo Phụ huynh (parent-report.html) để phụ huynh thấy rõ sự khác biệt.',
            'Chiếu 1–2 Case Study có xuất phát điểm giống con phụ huynh nhất (ví dụ: Gia Phúc lớp 8 mất gốc → 7.0 / Reading 8.5).',
            'Đưa 2–3 lựa chọn học phí rõ ràng (1-1 300k · Nhóm 250k · Tự học Hybrid 1,19tr) để phụ huynh thoải mái chọn đúng ngân sách.',
          ]}
          defaultOpen={false}
        />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="duo-card border-[var(--duo-blue)] bg-[var(--duo-blue-bg)]">
            <div className="text-[12.5px] font-extrabold uppercase text-[var(--duo-blue-dark)]">
              GÓI CHỦ LỰC
            </div>
            <div className="mt-1 text-[18px] font-black text-[var(--text-strong)]">
              1-1 Online Cá Nhân Hóa
            </div>
            <div className="mt-1 font-mono text-[24px] font-black text-[var(--duo-blue-dark)]">
              {formatVnd(pricing.core1on1Vnd)} / ca 2h
            </div>
            <div className="mt-1 text-[14px] font-bold text-[var(--text-main)]">
              4 tuần (8b): 2,4tr · 12 tuần (24b): {formatVnd(pricing.pack12w1on1Vnd)}
            </div>
          </div>
          <div className="duo-card border-[var(--duo-green)] bg-[var(--duo-green-bg)]">
            <div className="text-[12.5px] font-extrabold uppercase text-[var(--duo-green-dark)]">
              NHÓM SIÊU NHỎ (2–4 BẠN)
            </div>
            <div className="mt-1 text-[18px] font-black text-[var(--text-strong)]">
              Nhóm Cá Nhân Hóa LMS
            </div>
            <div className="mt-1 font-mono text-[24px] font-black text-[var(--duo-green-dark)]">
              {formatVnd(pricing.group2to4Vnd)} / ca 2h
            </div>
            <div className="mt-1 text-[14px] font-bold text-[var(--text-main)]">
              4 tuần (8b): 2,0tr · 12 tuần (24b): {formatVnd(pricing.pack12wGroupVnd)}
            </div>
          </div>
          <div className="duo-card">
            <div className="text-[12.5px] font-extrabold uppercase text-[#B45309]">
              TRỰC TIẾP VIP (TỐI ĐA 2 SUẤT)
            </div>
            <div className="mt-1 text-[17px] font-black text-[var(--text-strong)]">
              1-1 Trực Tiếp: {formatVnd(pricing.anchorVipOfflineVnd)}/ca
            </div>
          </div>
          <div className="duo-card">
            <div className="text-[12.5px] font-extrabold uppercase text-[var(--duo-purple-dark)]">
              TỰ HỌC KÈM WEB LMS
            </div>
            <div className="mt-1 text-[17px] font-black text-[var(--text-strong)]">
              Hybrid LMS + Q&A CN: {formatVnd(pricing.hybrid4wVnd)}/4 tuần
            </div>
          </div>
        </div>

        <div className="duo-card space-y-3">
          <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
            10 Case Study Học Sinh Thật
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {STATIC_PLAYBOOKS.meta.case_studies_proof.map((cs) => (
              <div
                key={cs.id}
                className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[16px] font-black text-[var(--text-strong)]">
                    {cs.student}
                  </span>
                  <span className="rounded-lg bg-[var(--duo-amber-bg)] px-2 py-0.5 text-[12px] font-extrabold text-[#B45309]">
                    {cs.badge}
                  </span>
                </div>
                <p className="mt-1 text-[14px] font-medium text-[var(--text-muted)]">
                  {cs.profile}
                </p>
                {cs.overall && (
                  <div className="mt-2 font-mono text-[14px] font-extrabold text-[var(--duo-green-dark)]">
                    Overall {cs.overall} {cs.R ? `· Reading ${cs.R}` : ''}{' '}
                    {cs.W ? `· Writing ${cs.W}` : ''}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="duo-card space-y-3">
          <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
            6 Tài Liệu & Đặc Quyền Tặng Kèm (0đ Chi Phí Thêm)
          </h3>
          {STATIC_PLAYBOOKS.meta.zero_cogs_bonuses.map((b, i) => (
            <div
              key={b.id}
              className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
            >
              <div className="text-[15.5px] font-extrabold text-[var(--duo-blue-dark)]">
                Quà tặng #{i + 1}: {b.name}
              </div>
              <div className="mt-0.5 text-[14px] font-medium text-[var(--text-muted)]">
                Giải quyết nỗi lo: {b.kills_objection}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SUB-VIEW 5: 137 CHECKLISTS THAM KHẢO
  const ch = STATIC_PLAYBOOKS.chapters_summary.find((c) => c.chapter === openChapter);
  return (
    <div className="space-y-5">
      <BackBtn />
      <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
        ✅ Sổ Tay Checklist Tham Khảo ({doneChecks}/{totalChecks})
      </h2>
      <SectionBrief
        title="Lưu ý khi dùng Sổ Tay Checklist 12 Chương"
        whatIsIt="Kho lưu trữ toàn bộ 137 đầu việc chi tiết từ tài liệu gốc 12 chương để bạn tra cứu sâu từng khâu."
        connectsTo="Bạn KHÔNG cần làm mù quáng hết 137 đầu việc này (nhất là các phần nhắn tin lạnh kiểu Mỹ). Hãy ưu tiên bám theo Lộ trình 5 Cấp và 4 Hạ Tầng ở tab Hệ thống, chỉ mở sổ tay này khi cần tham khảo chi tiết."
        steps={[
          'Chọn chương cần tra cứu (VD: Chương 1 Bằng chứng, Chương 5 Trang đích, Chương 8–9 Video, Chương 11 Báo cáo CN).',
          'Bấm tích các mục hữu ích đã hoàn thành để lưu tiến độ.',
        ]}
        defaultOpen={false}
      />
      <div className="flex flex-wrap gap-2">
        {STATIC_PLAYBOOKS.chapters_summary.map((c) => (
          <button
            key={c.chapter}
            onClick={() => setOpenChapter(c.chapter)}
            className={`duo-btn px-3 py-2 text-[13px] ${
              openChapter === c.chapter ? 'duo-btn-blue' : ''
            }`}
          >
            Ch.{c.chapter}
          </button>
        ))}
      </div>
      {ch && (
        <div className="duo-card space-y-3">
          <h3 className="m-0 text-[17px] font-black text-[var(--text-strong)]">
            CHƯƠNG {ch.chapter}: {ch.title}
          </h3>
          {ch.checklist.map((text, idx) => {
            const done = Boolean(chapterChecklistDone[`ch${ch.chapter}_${idx}`]);
            return (
              <button
                key={idx}
                onClick={() => toggleChapterChecklist(ch.chapter, idx)}
                className={`flex w-full items-start gap-3 rounded-2xl border-2 p-3.5 text-left text-[15px] font-semibold ${
                  done
                    ? 'border-[var(--duo-green)] bg-[var(--duo-green-bg)] text-[var(--duo-green-dark)] line-through'
                    : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-strong)]'
                }`}
              >
                {done ? (
                  <CheckSquare className="mt-0.5 h-5 w-5 shrink-0" />
                ) : (
                  <Square className="mt-0.5 h-5 w-5 shrink-0 text-[var(--text-muted)]" />
                )}
                <span>{text.replace(/\*\*/g, '')}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
