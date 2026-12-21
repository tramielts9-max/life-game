import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Film,
  ListChecks,
  MessageSquareWarning,
  Swords,
  Trophy,
  CheckSquare,
  Square,
  Search,
} from 'lucide-react';
import { STATIC_PLAYBOOKS, useGameStore } from '../store/useGameStore';
import { computeComboPower, formatVnd } from '../lib/engine';
import type { ContentStatus } from '../types';

const STATUS_BADGE: Record<ContentStatus, { label: string; cls: string }> = {
  todo: { label: 'Chưa làm', cls: 'bg-slate-800 text-slate-400' },
  scripting: { label: 'Đang viết', cls: 'bg-amber-500/20 text-amber-300' },
  filmed: { label: 'Đã quay', cls: 'bg-sky-500/20 text-sky-300' },
  published: { label: 'Đã đăng ✓', cls: 'bg-emerald-500/20 text-emerald-300' },
};

export const PlaybooksStudioView: React.FC = () => {
  const {
    modules,
    seclusionActive,
    contentStatuses,
    chapterChecklistDone,
    pricing,
    cycleContentStatus,
    toggleChapterChecklist,
  } = useGameStore();

  const [subTab, setSubTab] = useState<'combos' | 'content' | 'objections' | 'proof' | 'checklists'>('combos');
  const [selectedComboId, setSelectedComboId] = useState(STATIC_PLAYBOOKS.signature_playbooks[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pillarFilter, setPillarFilter] = useState<string>('ALL');
  const [objSearch, setObjSearch] = useState('');
  const [openChapter, setOpenChapter] = useState<number>(1);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const selectedCombo =
    STATIC_PLAYBOOKS.signature_playbooks.find((c) => c.id === selectedComboId) ||
    STATIC_PLAYBOOKS.signature_playbooks[0];

  const pillars = Array.from(new Set(STATIC_PLAYBOOKS.content_matrix_40.map((c) => c.pillar)));
  const filteredContent = STATIC_PLAYBOOKS.content_matrix_40.filter(
    (c) => pillarFilter === 'ALL' || c.pillar === pillarFilter
  );
  const publishedCount = Object.values(contentStatuses).filter((s) => s === 'published').length;

  const filteredObjections = STATIC_PLAYBOOKS.objections_10.filter(
    (o) =>
      o.objection.toLowerCase().includes(objSearch.toLowerCase()) ||
      o.script_markdown.toLowerCase().includes(objSearch.toLowerCase())
  );

  const totalCheckItems = STATIC_PLAYBOOKS.chapters_summary.reduce(
    (sum, c) => sum + c.checklist.length,
    0
  );
  const doneCheckItems = Object.values(chapterChecklistDone).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {/* SUB NAVIGATION */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-[#111520] p-2">
        {(
          [
            { id: 'combos', label: '8 Sát Chiêu (Playbooks)', icon: Swords },
            { id: 'content', label: `40 Content Studio (${publishedCount}/40)`, icon: Film },
            { id: 'objections', label: '10 Lời Từ Chối (Meet)', icon: MessageSquareWarning },
            { id: 'proof', label: '10 Case Study & Bảng Giá', icon: Trophy },
            {
              id: 'checklists',
              label: `12 Chương Checklists (${doneCheckItems}/${totalCheckItems})`,
              icon: ListChecks,
            },
          ] as const
        ).map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setSubTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                subTab === t.id
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {/* SUB-TAB 1: 8 SIGNATURE COMBOS (SÁT CHIÊU) */}
      {subTab === 'combos' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-4">
            {STATIC_PLAYBOOKS.signature_playbooks.map((combo) => {
              const power = computeComboPower(combo.required_modules, modules, seclusionActive);
              const active = combo.id === selectedCombo.id;
              return (
                <button
                  key={combo.id}
                  onClick={() => setSelectedComboId(combo.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/10'
                      : 'border-slate-800 bg-[#111520] hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase text-violet-300">
                      Ch.{combo.source_chapter} · {combo.category}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        power.powerPct >= 80
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : power.powerPct > 0
                          ? 'bg-amber-500/20 text-amber-300'
                          : 'bg-rose-500/20 text-rose-300'
                      }`}
                    >
                      Uy lực {power.powerPct}%
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">{combo.name}</div>
                  <div className="mt-1 font-mono text-[11px] text-slate-500">
                    Nhịp dùng: {combo.cooldown_type}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div>
                <div className="font-mono text-xs text-cyan-400">
                  SÁT CHIÊU · TRÍCH NGUYÊN VĂN CHƯƠNG {selectedCombo.source_chapter}
                </div>
                <h3 className="mt-1 text-lg font-bold text-white">{selectedCombo.name}</h3>
                {(() => {
                  const p = computeComboPower(
                    selectedCombo.required_modules,
                    modules,
                    seclusionActive
                  );
                  return (
                    <p className="mt-1 text-xs text-slate-400">
                      Luật Weakest-Link (Cổ Tiên Lộ): Uy lực hiện tại{' '}
                      <strong className="text-emerald-300">{p.powerPct}%</strong> (giới hạn bởi
                      Module yếu nhất: <strong className="text-amber-300">{p.weakestName}</strong>).
                    </p>
                  );
                })()}
              </div>
              <button
                onClick={() => handleCopy(selectedCombo.id, selectedCombo.content_markdown)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                {copiedId === selectedCombo.id ? (
                  <>
                    <Check className="h-4 w-4" /> Đã Copy!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" /> Copy Toàn Bộ Kịch Bản
                  </>
                )}
              </button>
            </div>

            <pre className="mt-4 max-h-[600px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-[#090b10] p-4 font-sans text-xs leading-relaxed text-slate-200">
              {selectedCombo.content_markdown}
            </pre>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: 40 CONTENT IDEAS + 12 VIDEO HOOKS */}
      {subTab === 'content' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-white">
                  Ma Trận 40 Ý Tưởng Content (3 Tháng · Bấm trạng thái để chuyển vòng đời)
                </h2>
                <p className="text-xs text-slate-400">
                  Chuyển sang <strong>Đã đăng ✓</strong> sẽ tự cho ăn <em>Content & Camera Engine</em>{' '}
                  + cộng 60 Season XP + tăng bộ đếm Gia Viên!
                </p>
              </div>
              <select
                value={pillarFilter}
                onChange={(e) => setPillarFilter(e.target.value)}
                className="rounded-xl border border-slate-700 bg-[#0b0f18] px-3 py-2 text-xs text-white"
              >
                <option value="ALL">Tất cả 4 Trụ Cột (40 ý)</option>
                {pillars.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4 space-y-2">
              {filteredContent.map((item) => {
                const st = contentStatuses[item.id] || 'todo';
                const badge = STATUS_BADGE[st];
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-[#0b0f18] p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-cyan-400">
                          #{item.id}
                        </span>
                        <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">
                          {item.channel_format}
                        </span>
                        <span className="rounded bg-violet-500/15 px-2 py-0.5 text-[10px] text-violet-300">
                          CTA: {item.cta}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-slate-100">
                        {item.hook_title.replace(/\*\*/g, '')}
                      </div>
                    </div>
                    <button
                      onClick={() => cycleContentStatus(item.id)}
                      className={`shrink-0 rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition ${badge.cls}`}
                    >
                      {badge.label}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 12 VIDEO HOOKS */}
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">
                Kho 12 Câu Hook 3 Giây Mở Miệng Là Quay Được Ngay (Chương 9)
              </h3>
              <button
                onClick={() => handleCopy('hooks12', STATIC_PLAYBOOKS.video_hooks_12_md)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-slate-700"
              >
                {copiedId === 'hooks12' ? 'Đã Copy!' : 'Copy 12 Hook'}
              </button>
            </div>
            <pre className="mt-3 max-h-80 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-[#090b10] p-4 font-sans text-xs leading-relaxed text-slate-300">
              {STATIC_PLAYBOOKS.video_hooks_12_md}
            </pre>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: 10 OBJECTION SCRIPTS */}
      {subTab === 'objections' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
            <input
              value={objSearch}
              onChange={(e) => setObjSearch(e.target.value)}
              placeholder="Tìm nhanh lời từ chối lúc đang ngồi Google Meet (VD: đắt, online, trẻ, bàn với bố, cam kết...)"
              className="w-full rounded-xl border border-slate-700 bg-[#111520] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            {filteredObjections.map((obj) => (
              <div
                key={obj.id}
                className="rounded-2xl border border-slate-800 bg-[#111520] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-bold text-amber-300">
                    #{obj.id}. {obj.objection}
                  </h3>
                  <button
                    onClick={() => handleCopy(`obj_${obj.id}`, obj.script_markdown)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-cyan-300 hover:bg-slate-700"
                  >
                    {copiedId === `obj_${obj.id}` ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-slate-800 bg-[#090b10] p-3.5 font-sans text-xs leading-relaxed text-slate-200">
                  {obj.script_markdown}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: 10 CASE STUDIES + 6 BONUSES + STANDARDIZED PRICING */}
      {subTab === 'proof' && (
        <div className="space-y-6">
          {/* PRICING QUICK CARD FOR MEET CALLS */}
          <div className="rounded-2xl border border-cyan-500/30 bg-[#111520] p-5">
            <h2 className="text-base font-bold text-white">
              Bảng Giá Chuẩn Trạm IELTS (Mở Chiếu Nhanh Lúc Tư Vấn Google Meet)
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/5 p-3.5">
                <div className="font-mono text-[10px] font-bold uppercase text-amber-300">
                  ANCHOR (NEO GIÁ · MAX 2 SUẤT)
                </div>
                <div className="mt-1 text-sm font-bold text-white">VIP 1-1 Trực Tiếp</div>
                <div className="mt-1 font-mono text-xl font-extrabold text-amber-300">
                  {formatVnd(pricing.anchorVipOfflineVnd)}/ca
                </div>
                <div className="mt-1 text-xs text-slate-400">Chặng 24b: 14,4tr</div>
              </div>
              <div className="rounded-xl border border-cyan-400 bg-cyan-500/10 p-3.5">
                <div className="font-mono text-[10px] font-bold uppercase text-cyan-300">
                  CORE OFFER (CHỦ LỰC)
                </div>
                <div className="mt-1 text-sm font-bold text-white">1-1 Online Cá Nhân Hóa</div>
                <div className="mt-1 font-mono text-xl font-extrabold text-cyan-300">
                  {formatVnd(pricing.core1on1Vnd)}/ca
                </div>
                <div className="mt-1 text-xs text-slate-300">
                  4w (8b): 2,4tr · 12w (24b): <strong>{formatVnd(pricing.pack12w1on1Vnd)}</strong>
                </div>
              </div>
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/5 p-3.5">
                <div className="font-mono text-[10px] font-bold uppercase text-emerald-300">
                  DOWNSELL BẬC 2 (TỐI ƯU CA)
                </div>
                <div className="mt-1 text-sm font-bold text-white">Nhóm Siêu Nhỏ (2–4 bạn)</div>
                <div className="mt-1 font-mono text-xl font-extrabold text-emerald-300">
                  {formatVnd(pricing.group2to4Vnd)}/ca
                </div>
                <div className="mt-1 text-xs text-slate-300">
                  4w (8b): 2,0tr · 12w (24b): <strong>{formatVnd(pricing.pack12wGroupVnd)}</strong>
                </div>
              </div>
              <div className="rounded-xl border border-violet-500/40 bg-violet-500/5 p-3.5">
                <div className="font-mono text-[10px] font-bold uppercase text-violet-300">
                  DOWNSELL BẬC 4 (HYBRID)
                </div>
                <div className="mt-1 text-sm font-bold text-white">Hybrid Step-Lock LMS</div>
                <div className="mt-1 font-mono text-xl font-extrabold text-violet-300">
                  {formatVnd(pricing.hybrid4wVnd)}/4w
                </div>
                <div className="mt-1 text-xs text-slate-300">Full LMS + Q&A tối CN · 12w: 2,99tr</div>
              </div>
            </div>
          </div>

          {/* 10 CASE STUDIES */}
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <h3 className="text-base font-bold text-white">
              Kho 10 Bằng Chứng Điểm Thật (Proof Vault)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {STATIC_PLAYBOOKS.meta.case_studies_proof.map((cs) => (
                <div
                  key={cs.id}
                  className="rounded-xl border border-slate-800 bg-[#0b0f18] p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{cs.student}</span>
                    <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                      {cs.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">{cs.profile}</p>
                  {cs.overall && (
                    <div className="mt-2 flex flex-wrap gap-2 font-mono text-xs">
                      <span className="rounded bg-emerald-500/20 px-2 py-0.5 font-bold text-emerald-300">
                        Overall {cs.overall}
                      </span>
                      {cs.L && <span className="text-slate-300">L:{cs.L}</span>}
                      {cs.R && <span className="font-bold text-cyan-300">R:{cs.R}</span>}
                      {cs.W && <span className="text-slate-300">W:{cs.W}</span>}
                      {cs.S && <span className="text-slate-300">S:{cs.S}</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 6 ZERO-COGS BONUSES */}
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <h3 className="text-base font-bold text-white">
              Bộ 6 Quà Tặng 0đ Chi Phí Biên (Dùng Trình Bày Trong Meet — Chương 3)
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
              {STATIC_PLAYBOOKS.meta.zero_cogs_bonuses.map((b, i) => (
                <div key={b.id} className="rounded-xl border border-slate-800 bg-[#0b0f18] p-3.5">
                  <div className="text-sm font-bold text-cyan-300">
                    Bonus #{i + 1}: {b.name}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    <strong>Triệt tiêu nỗi sợ:</strong> {b.kills_objection}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: 137 CHECKLISTS ACROSS ALL 12 CHAPTERS */}
      {subTab === 'checklists' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#111520] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-cyan-400" />
                <h2 className="text-base font-bold text-white">
                  Tổng Kho 137 Đầu Mục Checklist — Trọn Bộ 12 Chương Plan
                </h2>
              </div>
              <span className="font-mono text-sm font-bold text-emerald-400">
                {doneCheckItems} / {totalCheckItems} hoàn thành (
                {Math.round((doneCheckItems / Math.max(1, totalCheckItems)) * 100)}%)
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {STATIC_PLAYBOOKS.chapters_summary.map((ch) => {
                const cDone = ch.checklist.filter(
                  (_, i) => chapterChecklistDone[`ch${ch.chapter}_${i}`]
                ).length;
                return (
                  <button
                    key={ch.chapter}
                    onClick={() => setOpenChapter(ch.chapter)}
                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold transition ${
                      openChapter === ch.chapter
                        ? 'border-cyan-400 bg-cyan-500/15 text-cyan-300'
                        : 'border-slate-800 bg-[#0b0f18] text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    Ch.{ch.chapter} ({cDone}/{ch.checklist.length})
                  </button>
                );
              })}
            </div>

            {(() => {
              const ch = STATIC_PLAYBOOKS.chapters_summary.find((c) => c.chapter === openChapter);
              if (!ch) return null;
              return (
                <div className="mt-4 rounded-xl border border-slate-800 bg-[#0b0f18] p-4">
                  <h3 className="text-sm font-bold text-white">
                    CHƯƠNG {ch.chapter}: {ch.title}
                  </h3>
                  <div className="mt-3 space-y-2">
                    {ch.checklist.map((text, idx) => {
                      const done = Boolean(chapterChecklistDone[`ch${ch.chapter}_${idx}`]);
                      return (
                        <button
                          key={idx}
                          onClick={() => toggleChapterChecklist(ch.chapter, idx)}
                          className="flex w-full items-start gap-2.5 rounded-lg border border-slate-800/70 bg-[#111520] px-3 py-2 text-left text-xs text-slate-200 hover:border-slate-700"
                        >
                          {done ? (
                            <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                          ) : (
                            <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-600" />
                          )}
                          <span className={done ? 'text-emerald-200 line-through' : ''}>
                            {text.replace(/\*\*/g, '')}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
