import React, { useState, useRef, useEffect } from 'react';
import { HelpCircle, ExternalLink } from 'lucide-react';
import { GLOSSARY } from '../data/glossary';

interface HelpTermProps {
  id: keyof typeof GLOSSARY;
  children?: React.ReactNode;
  iconOnly?: boolean;
  className?: string;
}

export const HelpTerm: React.FC<HelpTermProps> = ({
  id,
  children,
  iconOnly = false,
  className = '',
}) => {
  const entry = GLOSSARY[id];
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const wrapRef = useRef<HTMLSpanElement>(null);

  const openPopover = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (wrapRef.current) {
      const rect = wrapRef.current.getBoundingClientRect();
      setAlignRight(rect.left > window.innerWidth - 340);
    }
    setOpen(true);
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  if (!entry) return <>{children}</>;

  const handleEnter = () => {
    openPopover();
  };

  const handleLeave = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 180);
  };

  const wikiHref = `./wiki.html#${entry.wikiSlug}`;

  return (
    <span
      ref={wrapRef}
      className={`relative inline-flex items-center gap-1 ${className}`}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (open) setOpen(false);
          else openPopover();
        }}
        className={`inline-flex items-center gap-1 bg-transparent p-0 text-left font-inherit ${
          iconOnly
            ? 'text-[var(--duo-blue-dark)] hover:text-[var(--duo-blue)]'
            : 'border-b-2 border-dotted border-[var(--duo-blue)] text-inherit hover:text-[var(--duo-blue-dark)]'
        }`}
        aria-label={`Giải thích: ${entry.term}`}
      >
        {!iconOnly && children}
        <HelpCircle className="inline h-4 w-4 shrink-0 text-[var(--duo-blue)] opacity-85" />
      </button>

      {open && (
        <div
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          onClick={(e) => e.stopPropagation()}
          className={`absolute top-full z-[90] mt-2 w-[310px] max-w-[85vw] rounded-2xl border-2 border-[var(--duo-blue-border)] bg-[var(--bg-card)] p-4 text-left shadow-2xl ${
            alignRight ? 'right-0' : 'left-0'
          }`}
        >
          <div className="text-[14.5px] font-black text-[var(--duo-blue-dark)]">
            💡 {entry.term}
          </div>
          <p className="mt-1.5 text-[13.5px] font-semibold leading-relaxed text-[var(--text-strong)]">
            {entry.shortExplain}
          </p>
          <p className="mt-1.5 rounded-xl bg-[var(--bg-subtle)] p-2.5 text-[13px] font-medium leading-relaxed text-[var(--text-main)]">
            {entry.howItWorks}
          </p>
          <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border)] pt-2">
            <span className="text-[11.5px] font-bold text-[var(--text-muted)]">
              Rê chuột hoặc bấm để xem
            </span>
            <a
              href={wikiHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[13px] font-extrabold text-[var(--duo-blue-dark)] no-underline hover:underline"
            >
              Đọc chi tiết Wiki <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </span>
  );
};
