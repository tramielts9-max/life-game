import React, { useState, useMemo } from 'react';
import { Check, Copy, MessageSquareText } from 'lucide-react';

interface RichPlaybookViewProps {
  markdown: string;
}

type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'message'; label?: string; text: string };

/**
 * Strip Google Docs export artifacts & stray citations cleanly
 */
function sanitizeRaw(raw: string): string {
  const lines = raw.split(/\r?\n/);
  const cleaned: string[] = [];

  for (let line of lines) {
    const trimmed = line.trim();
    // Skip raw book filename citations and image refs exported by Google Docs
    if (
      /^(pdfcoffee\.com|100M-Leads-by-Alex-Hormozi|100M MONEY MODELS|image_[a-z0-9]+\.png)/i.test(
        trimmed
      ) ||
      /^\*?(pdfcoffee\.com|100M-Leads|100M MONEY MODELS)/i.test(trimmed) ||
      trimmed === '.' ||
      trimmed === ',' ||
      trimmed === '!' ||
      trimmed === ':' ||
      trimmed === '- .' ||
      trimmed === '- ,' ||
      /^\+ \d+$/.test(trimmed)
    ) {
      continue;
    }

    // Unescape Google Docs markdown escapes: \[ \] \_ \# \- \*
    line = line
      .replace(/\\\[/g, '[')
      .replace(/\\\]/g, ']')
      .replace(/\\_/g, '_')
      .replace(/\\#/g, '#')
      .replace(/\\-/g, '-')
      .replace(/\[smart-chip\]/g, '')
      .replace(/\s*image_[a-z0-9_]+\.png\s*/gi, ' ')
      .replace(/\s*(pdfcoffee\.com[^\s]*|100M-Leads[^\s]*|100M MONEY MODELS[^\n]*?\.docx)(\s*\+\s*\d+)?/gi, '');

    cleaned.push(line);
  }

  return cleaned.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Clean inline text for plain-text clipboard copy (no markdown stars/backticks)
 */
function toCleanCopyText(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .replace(/^["“”']+|["“”']+$/g, '')
    .replace(/\s+\n/g, '\n')
    .trim();
}

/**
 * Render inline **bold**, *italic*, and `highlight` safely as React nodes
 */
function renderInline(text: string): React.ReactNode {
  const cleaned = text.replace(/`/g, '');
  const parts = cleaned.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-extrabold text-[var(--text-strong)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

/**
 * Detect whether a paragraph/block is a copy-paste message template (Zalo / Meet script)
 */
function isCopyableMessageLine(trimmed: string): boolean {
  if (trimmed.startsWith('`') && (trimmed.includes('"') || trimmed.includes('Em chào') || trimmed.includes('Chào') || trimmed.includes('[Tên') || trimmed.includes('🟢') || trimmed.includes('🟡') || trimmed.includes('🔴'))) {
    return true;
  }
  if (/^["“].{25,}["”]?$/.test(trimmed)) return true;
  if (/^(🟢|🟡|🔴)\s*\[TRẠM IELTS/.test(trimmed.replace(/\*\*/g, ''))) return true;
  if (/^"Em chào|^"Chào |^"Chị |^"Anh |^"Dạ /.test(trimmed.replace(/`/g, '').replace(/\*\*/g, ''))) {
    return true;
  }
  return false;
}

/**
 * Parse sanitized markdown into clean structured UI blocks
 */
function parseToBlocks(raw: string): Block[] {
  const clean = sanitizeRaw(raw);
  const lines = clean.split('\n');
  const blocks: Block[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code blocks -> Treat as clean copyable Message Box!
    if (trimmed.startsWith('```')) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      const content = toCleanCopyText(buf.join('\n'));
      if (content) {
        blocks.push({ type: 'message', label: 'Mẫu copy nhanh', text: content });
      }
      continue;
    }

    // Headings (##, ###, ####, #####)
    const hMatch = trimmed.match(/^(#{2,5})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const text = hMatch[2].replace(/\*\*/g, '').replace(/`/g, '').trim();
      blocks.push({ type: level <= 3 ? 'h2' : 'h3', text });
      i++;
      continue;
    }

    // Markdown Tables
    if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i++;
      }
      if (tableLines.length >= 2) {
        const parseRow = (r: string) =>
          r
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim());
        const headers = parseRow(tableLines[0]).map((h) => h.replace(/\*\*/g, ''));
        const rows = tableLines
          .slice(1)
          .filter((r) => !/^\|[\s:|-]+\|$/.test(r))
          .map(parseRow);
        if (headers.length > 0 && rows.length > 0) {
          blocks.push({ type: 'table', headers, rows });
          continue;
        }
      }
      continue;
    }

    // Backtick / Quoted multi-line Zalo message templates (group consecutive message lines!)
    if (isCopyableMessageLine(trimmed)) {
      const msgLines: string[] = [];
      let label: string | undefined;

      // Check if line has a prefix label like **Gửi ngay Tin Nhắn...:** `"Em chào...`
      const splitIdx = trimmed.indexOf(':"');
      const splitIdx2 = trimmed.indexOf(': `');
      if (splitIdx > 0 && splitIdx < 120) {
        label = trimmed.slice(0, splitIdx).replace(/\*\*/g, '').replace(/`/g, '').trim();
        msgLines.push(trimmed.slice(splitIdx + 1));
      } else if (splitIdx2 > 0 && splitIdx2 < 120) {
        label = trimmed.slice(0, splitIdx2).replace(/\*\*/g, '').replace(/`/g, '').trim();
        msgLines.push(trimmed.slice(splitIdx2 + 2));
      } else {
        msgLines.push(trimmed);
      }

      i++;
      while (i < lines.length) {
        const nextT = lines[i].trim();
        if (!nextT) {
          // Peek ahead: if next non-empty line continues backtick message block, keep grouping
          let peek = i + 1;
          while (peek < lines.length && !lines[peek].trim()) peek++;
          if (
            peek < lines.length &&
            (lines[peek].trim().startsWith('`') ||
              lines[peek].trim().startsWith('*`•`*') ||
              lines[peek].trim().startsWith('- `👉`'))
          ) {
            msgLines.push('');
            i++;
            continue;
          }
          break;
        }
        if (
          nextT.startsWith('#') ||
          nextT.startsWith('|') ||
          nextT.startsWith('---') ||
          (nextT.startsWith('- **') && !nextT.includes('`'))
        ) {
          break;
        }
        if (
          nextT.startsWith('`') ||
          nextT.startsWith('*`') ||
          nextT.startsWith('- `') ||
          nextT.startsWith('"') ||
          nextT.endsWith('`') ||
          nextT.endsWith('"`') ||
          nextT.endsWith('"')
        ) {
          msgLines.push(nextT);
          i++;
        } else {
          break;
        }
      }

      const cleanedMsg = toCleanCopyText(
        msgLines
          .map((l) => l.replace(/^\*`•`\*\s*/, '• ').replace(/^-\s*`👉`\s*/, '👉 '))
          .join('\n')
      );
      if (cleanedMsg.length > 12) {
        blocks.push({ type: 'message', label: label || 'Mẫu tin nhắn / Lời thoại sạch', text: cleanedMsg });
        continue;
      }
    }

    // Bullet lists
    if (/^[-•*]\s+/.test(trimmed) && !trimmed.startsWith('---')) {
      const items: string[] = [];
      while (i < lines.length && /^[-•*]\s+/.test(lines[i].trim())) {
        const itemText = lines[i].trim().replace(/^[-•*]\s+/, '').trim();
        // If a bullet itself contains an embedded long quoted script ("..."), split into bullet + message box!
        const quoteMatch = itemText.match(/^(.+?):\s*[`"]?(["“][^"”]{35,}["”])[`"]?$/);
        if (quoteMatch) {
          if (items.length > 0) {
            blocks.push({ type: 'ul', items: [...items] });
            items.length = 0;
          }
          blocks.push({
            type: 'message',
            label: quoteMatch[1].replace(/\*\*/g, '').replace(/`/g, '').trim(),
            text: toCleanCopyText(quoteMatch[2]),
          });
        } else {
          items.push(itemText);
        }
        i++;
      }
      if (items.length > 0) {
        blocks.push({ type: 'ul', items });
      }
      continue;
    }

    // Horizontal rule
    if (trimmed === '---') {
      i++;
      continue;
    }

    // Regular paragraph — check if it's "Label: "Long quoted message...""
    const inlineQuote = trimmed.match(/^(.{4,120}?):\s*[`]?(["“].{35,}["”])[`]?$/);
    if (inlineQuote) {
      blocks.push({
        type: 'message',
        label: inlineQuote[1].replace(/\*\*/g, '').replace(/`/g, '').trim(),
        text: toCleanCopyText(inlineQuote[2]),
      });
      i++;
      continue;
    }

    blocks.push({ type: 'p', text: trimmed });
    i++;
  }

  return blocks;
}

/**
 * Extract clean message text from table cells that look like copy-paste Zalo templates
 */
function extractQuotedCellText(cell: string): string | null {
  const cleaned = cell.replace(/\*\*/g, '').replace(/`/g, '').trim();
  const m = cleaned.match(/["“]([^"”]{25,})["”]/);
  if (m) return m[1].trim();
  if (cleaned.length >= 45 && (cleaned.includes('Em chào') || cleaned.includes('chị') || cleaned.includes('[Tên'))) {
    return cleaned;
  }
  return null;
}

export const RichPlaybookView: React.FC<RichPlaybookViewProps> = ({ markdown }) => {
  const blocks = useMemo(() => parseToBlocks(markdown), [markdown]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyClean = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  return (
    <div className="space-y-4 text-[15px] leading-relaxed text-[var(--text-main)]">
      {blocks.map((b, idx) => {
        if (b.type === 'h2') {
          return (
            <h3
              key={idx}
              className="mt-5 border-b-2 border-[var(--border)] pb-2 text-[18px] font-black text-[var(--text-strong)] first:mt-0"
            >
              {b.text}
            </h3>
          );
        }

        if (b.type === 'h3') {
          return (
            <h4
              key={idx}
              className="mt-4 text-[16px] font-extrabold text-[var(--duo-blue-dark)]"
            >
              {b.text}
            </h4>
          );
        }

        if (b.type === 'p') {
          return (
            <p key={idx} className="m-0 text-[15px] font-medium leading-relaxed">
              {renderInline(b.text)}
            </p>
          );
        }

        if (b.type === 'ul') {
          return (
            <ul key={idx} className="m-0 list-disc space-y-2 pl-5">
              {b.items.map((it, i) => (
                <li key={i} className="text-[15px] font-medium leading-relaxed">
                  {renderInline(it)}
                </li>
              ))}
            </ul>
          );
        }

        if (b.type === 'message') {
          const key = `msg_${idx}`;
          const isCopied = copiedKey === key;
          return (
            <div
              key={idx}
              className="rounded-2xl border-2 border-[var(--duo-blue-border)] bg-[var(--duo-blue-bg)] p-4"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[13px] font-extrabold uppercase tracking-wide text-[var(--duo-blue-dark)]">
                  <MessageSquareText className="h-4 w-4" />
                  {b.label || 'Mẫu tin nhắn copy sạch'}
                </span>
                <button
                  type="button"
                  onClick={() => copyClean(key, b.text)}
                  className={`duo-btn px-3.5 py-1.5 text-[13px] ${
                    isCopied ? 'duo-btn-green' : 'duo-btn-blue'
                  }`}
                >
                  {isCopied ? (
                    <>
                      <Check className="h-4 w-4" /> Đã Copy Text Sạch!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" /> Copy đoạn này
                    </>
                  )}
                </button>
              </div>
              <div className="whitespace-pre-wrap rounded-xl border-2 border-[var(--border)] bg-[var(--bg-card)] p-4 text-[15px] font-semibold leading-relaxed text-[var(--text-strong)] select-text">
                {b.text}
              </div>
            </div>
          );
        }

        if (b.type === 'table') {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-card)]"
            >
              <table className="w-full border-collapse text-left text-[14.5px]">
                <thead>
                  <tr className="border-b-2 border-[var(--border)] bg-[var(--bg-subtle)]">
                    {b.headers.map((h, hi) => (
                      <th
                        key={hi}
                        className="px-4 py-3 font-extrabold text-[var(--text-strong)]"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      className="border-b border-[var(--border)] last:border-b-0"
                    >
                      {row.map((cell, ci) => {
                        const copyText =
                          ci === row.length - 1 ? extractQuotedCellText(cell) : null;
                        const cellKey = `tbl_${idx}_${ri}_${ci}`;
                        return (
                          <td
                            key={ci}
                            className="align-top px-4 py-3 font-medium leading-relaxed text-[var(--text-main)]"
                          >
                            <div>{renderInline(cell)}</div>
                            {copyText && (
                              <button
                                type="button"
                                onClick={() => copyClean(cellKey, copyText)}
                                className={`duo-btn mt-2 px-3 py-1 text-[12.5px] ${
                                  copiedKey === cellKey ? 'duo-btn-green' : 'duo-btn-blue'
                                }`}
                              >
                                {copiedKey === cellKey ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" /> Đã Copy!
                                  </>
                                ) : (
                                  <>
                                    <Copy className="h-3.5 w-3.5" /> Copy tin nhắn này
                                  </>
                                )}
                              </button>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
};
