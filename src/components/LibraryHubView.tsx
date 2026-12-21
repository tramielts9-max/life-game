import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Search,
  CheckSquare,
  Square,
} from 'lucide-react';
import { STATIC_PLAYBOOKS, useGameStore } from '../store/useGameStore';
import { computeComboPower, formatVnd } from '../lib/engine';
import type { ContentStatus } from '../types';

type LibSection = 'hub' | 'combos' | 'content' | 'objections' | 'proof' | 'checklists';

const STATUS_BADGE: Record<ContentStatus, { label: string; btnCls: string }> = {
  todo: { label: 'Chưa làm', btnCls: '' },
  scripting: { label: 'Đang viết', btnCls: 'duo-btn-amber' },
  filmed: { label: 'Đã quay', btnCls: 'duo-btn-blue' },
  published: { label: 'Đã đăng ✓', btnCls: 'duo-btn-green' },
};

export const LibraryHubView: React.FC = () => {
  const {
    modules,
    seclusionActive,
    contentStatuses,
    chapterChecklistDone,
    pricing,
    cycleContentStatus,
    toggleChapterChecklist,
  } = useGameStore();

  const [section, setSection] = useState<LibSection>('hub');
  const [selectedComboId, setSelectedComboId] = useState(STATIC_PLAYBOOKS.signature_playbooks[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchText, setSearchText] = useState('');
  const [pillarFilter, setPillarFilter] = useState('ALL');
  const [openChapter, setOpenChapter] = useState(1);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const publishedCount = Object.values(contentStatuses).filter((s) => s === 'published').length;
  const totalChecks = STATIC_PLAYBOOKS.chapters_summary.reduce((s, c) => s + c.checklist.length, 0);
  const doneChecks = Object.values(chapterChecklistDone).filter(Boolean).length;

  // STEP 1: CLEAN 5-ITEM LIBRARY HUB (Y HỆT TAB THƯ VIỆN CỦA IELTS-TEST12)
  if (section === 'hub') {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="m-0 text-[24px] font-black text-[var(--text-strong)]">
            📚 Kho Chiêu & Sổ Tay 12 Chương
          </h1>
          <p className="mt-1 text-[15px] font-semibold text-[var(--text-muted)]">
            Mọi kịch bản, lời từ chối, 40 ý tưởng content và 137 checklist nằm gọn ở đây — cần gì
            bấm mở đúng mục đó.
          </p>
        </div>

        <div className="space-y-3.5">
          {[
            {
              id: 'combos' as const,
              emoji: '⚔️',
              bg: '#FFDFE0',
              title: '8 Sát Chiêu Copy–Paste (Playbooks)',
              sub: '48 Giờ Vàng · Báo cáo Đèn Giao Thông · Meet 30p · Follow-up 7 ngày · Referral · Affiliates · Batch Video',
            },
            {
              id: 'content' as const,
              emoji: '🎬',
              bg: '#DDF4FF',
              title: `Ma Trận 40 Ý Tưởng Content & 12 Hook (${publishedCount}/40 đã đăng)`,
              sub: 'Bấm 1 chạm để chuyển trạng thái Chưa làm → Đang viết → Đã quay → Đã đăng',
            },
            {
              id: 'objections' as const,
              emoji: '💬',
              bg: '#FFF5D1',
              title: '10 Kịch Bản Xử Lý Từ Chối Phụ Huynh (Meet)',
              sub: 'Tìm nhanh ngay lúc đang tư vấn Google Meet (đắt, online, trẻ, cam kết...)',
            },
            {
              id: 'proof' as const,
              emoji: '🏆',
              bg: '#D7FFB8',
              title: 'Bảng Giá 300k/250k/1,19tr · 10 Case Study · 6 Bonus',
              sub: 'Mở chiếu trực tiếp khi tư vấn phụ huynh — rõ ràng, sang trọng, không làm màu',
            },
            {
              id: 'checklists' as const,
              emoji: '✅',
              bg: '#F3E8FF',
              title: `137 Checklist Toàn Bộ 12 Chương (${doneChecks}/${totalChecks})`,
              sub: 'Lộ trình cầm tay chỉ việc theo từng chương từ Chương 1 đến Chương 12',
            },
          ].map((item) => (
            <button key={item.id} onClick={() => setSection(item.id)} className="duo-tile">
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
        setSection('hub');
        setSearchText('');
      }}
      className="inline-flex items-center gap-2 bg-transparent text-[15px] font-extrabold text-[var(--text-muted)] hover:text-[var(--text-strong)]"
    >
      <ArrowLeft className="h-5 w-5" /> Quay lại Kho Chiêu
    </button>
  );

  // SUB-VIEW 1: 8 SIGNATURE COMBOS
  if (section === 'combos') {
    const selected =
      STATIC_PLAYBOOKS.signature_playbooks.find((c) => c.id === selectedComboId) ||
      STATIC_PLAYBOOKS.signature_playbooks[0];
    const power = computeComboPower(selected.required_modules, modules, seclusionActive);

    return (
      <div className="space-y-5">
        <BackBtn />
        <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
          ⚔️ 8 Sát Chiêu Copy–Paste
        </h2>

        <div className="flex flex-wrap gap-2">
          {STATIC_PLAYBOOKS.signature_playbooks.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedComboId(c.id)}
              className={`duo-btn text-[13px] ${selected.id === c.id ? 'duo-btn-blue' : ''}`}
            >
              Ch.{c.source_chapter}: {c.name.split('(')[0].trim()}
            </button>
          ))}
        </div>

        <div className="duo-card space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-[var(--border)] pb-4">
            <div>
              <div className="text-[13px] font-extrabold text-[var(--duo-blue-dark)]">
                Uy lực hiện tại: {power.powerPct}% (Giới hạn bởi: {power.weakestName})
              </div>
              <h3 className="mt-1 text-[19px] font-black text-[var(--text-strong)]">
                {selected.name}
              </h3>
            </div>
            <button
              onClick={() => handleCopy(selected.id, selected.content_markdown)}
              className="duo-btn duo-btn-green"
            >
              {copiedId === selected.id ? (
                <>
                  <Check className="h-4 w-4" /> Đã Copy!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" /> Copy Kịch Bản
                </>
              )}
            </button>
          </div>
          <pre className="max-h-[65vh] overflow-y-auto whitespace-pre-wrap rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-5 font-sans text-[15px] leading-relaxed text-[var(--text-strong)]">
            {selected.content_markdown}
          </pre>
        </div>
      </div>
    );
  }

  // SUB-VIEW 2: 40 CONTENT + 12 HOOKS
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
              🎬 Ma Trận 40 Ý Tưởng Content ({publishedCount}/40)
            </h2>
            <p className="text-[14.5px] font-semibold text-[var(--text-muted)]">
              Bấm vào nút trạng thái để chuyển vòng đời — "Đã đăng ✓" tự cộng XP & nuôi Content!
            </p>
          </div>
          <select
            value={pillarFilter}
            onChange={(e) => setPillarFilter(e.target.value)}
            className="duo-input max-w-[280px]"
          >
            <option value="ALL">Tất cả 4 Trụ Cột (40 ý)</option>
            {pillars.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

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

        <div className="duo-card space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
              🎙️ 12 Câu Hook 3 Giây (Chương 9)
            </h3>
            <button
              onClick={() => handleCopy('hooks', STATIC_PLAYBOOKS.video_hooks_12_md)}
              className="duo-btn duo-btn-blue"
            >
              {copiedId === 'hooks' ? 'Đã Copy!' : 'Copy 12 Hook'}
            </button>
          </div>
          <pre className="max-h-96 overflow-y-auto whitespace-pre-wrap rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4 font-sans text-[15px] leading-relaxed text-[var(--text-strong)]">
            {STATIC_PLAYBOOKS.video_hooks_12_md}
          </pre>
        </div>
      </div>
    );
  }

  // SUB-VIEW 3: 10 OBJECTIONS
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
          💬 10 Lời Từ Chối Phụ Huynh (Mở Nhanh Khi Ngồi Meet)
        </h2>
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
              <div className="flex items-start justify-between gap-3">
                <h3 className="m-0 text-[16.5px] font-black text-[var(--tram-red)]">
                  #{obj.id}. {obj.objection}
                </h3>
                <button
                  onClick={() => handleCopy(`obj_${obj.id}`, obj.script_markdown)}
                  className="duo-btn duo-btn-blue px-3 py-1.5 text-[13px]"
                >
                  {copiedId === `obj_${obj.id}` ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <pre className="whitespace-pre-wrap rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4 font-sans text-[15px] leading-relaxed text-[var(--text-strong)]">
                {obj.script_markdown}
              </pre>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SUB-VIEW 4: PRICING + 10 CASE STUDIES + 6 BONUSES
  if (section === 'proof') {
    return (
      <div className="space-y-6">
        <BackBtn />
        <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
          🏆 Bảng Giá Chuẩn & 10 Bằng Chứng Thật
        </h2>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="duo-card border-[var(--duo-blue)] bg-[var(--duo-blue-bg)]">
            <div className="text-[12.5px] font-extrabold uppercase text-[var(--duo-blue-dark)]">
              GÓI CHỦ LỰC (CORE)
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
              ANCHOR (NEO GIÁ · MAX 2 SUẤT)
            </div>
            <div className="mt-1 text-[17px] font-black text-[var(--text-strong)]">
              VIP 1-1 Trực Tiếp: {formatVnd(pricing.anchorVipOfflineVnd)}/ca
            </div>
          </div>
          <div className="duo-card">
            <div className="text-[12.5px] font-extrabold uppercase text-[var(--duo-purple-dark)]">
              HYBRID STEP-LOCK LMS
            </div>
            <div className="mt-1 text-[17px] font-black text-[var(--text-strong)]">
              Tự học có Q&A CN: {formatVnd(pricing.hybrid4wVnd)}/4 tuần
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
            6 Quà Tặng 0đ Chi Phí Biên (Chương 3)
          </h3>
          {STATIC_PLAYBOOKS.meta.zero_cogs_bonuses.map((b, i) => (
            <div
              key={b.id}
              className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
            >
              <div className="text-[15.5px] font-extrabold text-[var(--duo-blue-dark)]">
                Bonus #{i + 1}: {b.name}
              </div>
              <div className="mt-0.5 text-[14px] font-medium text-[var(--text-muted)]">
                Diệt nỗi sợ: {b.kills_objection}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // SUB-VIEW 5: 137 CHECKLISTS ACROSS 12 CHAPTERS
  const ch = STATIC_PLAYBOOKS.chapters_summary.find((c) => c.chapter === openChapter);
  return (
    <div className="space-y-5">
      <BackBtn />
      <h2 className="m-0 text-[22px] font-black text-[var(--text-strong)]">
        ✅ 137 Checklist Toàn Bộ 12 Chương ({doneChecks}/{totalChecks})
      </h2>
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
