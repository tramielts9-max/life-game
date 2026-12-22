import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Info } from 'lucide-react';

interface SectionBriefProps {
  title: string;
  whatIsIt: string;
  connectsTo: string;
  steps: string[];
  doneCriteria?: string;
  defaultOpen?: boolean;
}

/**
 * Khối giải thích chi tiết tại chỗ cho từng màn hình / từng phần:
 * Trả lời thẳng 4 câu: (1) Là gì? (2) Nối với đâu? (3) Vào đây làm gì? (4) Khi nào đạt chuẩn?
 */
export const SectionBrief: React.FC<SectionBriefProps> = ({
  title,
  whatIsIt,
  connectsTo,
  steps,
  doneCriteria,
  defaultOpen = true,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-2xl border-2 border-[var(--duo-blue-border)] bg-[var(--duo-blue-bg)] p-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 bg-transparent p-0 text-left"
      >
        <div className="flex items-center gap-2 text-[15px] font-black text-[var(--duo-blue-dark)]">
          <Info className="h-5 w-5 shrink-0" />
          <span>{title}</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-xl bg-[var(--bg-card)] px-2.5 py-1 text-[12.5px] font-extrabold text-[var(--duo-blue-dark)]">
          {open ? (
            <>
              Thu gọn <ChevronUp className="h-4 w-4" />
            </>
          ) : (
            <>
              Xem hướng dẫn <ChevronDown className="h-4 w-4" />
            </>
          )}
        </span>
      </button>

      {open && (
        <div className="mt-3.5 space-y-2.5 border-t-2 border-[var(--duo-blue-border)] pt-3.5 text-[14px] leading-relaxed text-[var(--text-strong)]">
          <div className="rounded-xl bg-[var(--bg-card)] p-3">
            <strong className="text-[var(--duo-blue-dark)]">📌 Phần này là gì: </strong>
            <span className="font-medium text-[var(--text-main)]">{whatIsIt}</span>
          </div>

          <div className="rounded-xl bg-[var(--bg-card)] p-3">
            <strong className="text-[var(--duo-purple-dark)]">🔗 Kết nối với hệ thống: </strong>
            <span className="font-medium text-[var(--text-main)]">{connectsTo}</span>
          </div>

          <div className="rounded-xl bg-[var(--bg-card)] p-3">
            <strong className="text-[var(--duo-green-dark)]">🛠️ Vào đây làm gì (từng bước):</strong>
            <ol className="mb-0 mt-1.5 list-decimal space-y-1 pl-5 font-medium text-[var(--text-main)]">
              {steps.map((st, idx) => (
                <li key={idx}>{st}</li>
              ))}
            </ol>
          </div>

          {doneCriteria && (
            <div className="rounded-xl border border-[var(--duo-green)] bg-[var(--duo-green-bg)] p-3 text-[13.5px] font-bold text-[var(--duo-green-dark)]">
              🎯 Khi nào đạt chuẩn: {doneCriteria}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
