import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Moon, Search, Sun, Sparkles } from 'lucide-react';
import { WIKI_ARTICLES, type WikiArticle } from './wikiData';
import { GLOSSARY } from '../data/glossary';

export const WikiApp: React.FC = () => {
  const [dark, setDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('ascend_theme_mode') === 'dark';
    } catch {
      return false;
    }
  });
  const [search, setSearch] = useState('');
  const [activeSlug, setActiveSlug] = useState<string>(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && WIKI_ARTICLES.some((a) => a.slug === hash)) return hash;
    return WIKI_ARTICLES[0].slug;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark-theme', dark);
    try {
      localStorage.setItem('ascend_theme_mode', dark ? 'dark' : 'light');
    } catch {}
  }, [dark]);

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace(/^#/, '');
      if (h && WIKI_ARTICLES.some((a) => a.slug === h)) {
        setActiveSlug(h);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const selectArticle = (slug: string) => {
    setActiveSlug(slug);
    window.history.replaceState(null, '', `#${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const q = search.trim().toLowerCase();

  const matchingGlossary = useMemo(() => {
    if (!q) return [];
    return Object.values(GLOSSARY).filter(
      (g) =>
        g.term.toLowerCase().includes(q) ||
        g.shortExplain.toLowerCase().includes(q) ||
        g.howItWorks.toLowerCase().includes(q)
    );
  }, [q]);

  const filteredArticles = useMemo(() => {
    if (!q) return WIKI_ARTICLES;
    return WIKI_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.sections.some(
          (s) =>
            s.heading.toLowerCase().includes(q) ||
            (s.paragraphs || []).some((p) => p.toLowerCase().includes(q)) ||
            (s.bullets || []).some((b) => b.toLowerCase().includes(q))
        )
    );
  }, [q]);

  const currentArticle: WikiArticle =
    WIKI_ARTICLES.find((a) => a.slug === activeSlug) || WIKI_ARTICLES[0];

  const categories: WikiArticle['category'][] = [
    'Tổng quan & Chiến lược VN',
    'Vòng Lặp Game',
    'Sản phẩm & Nội dung',
    'Tài chính & Đo lường',
  ];

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)]">
      {/* TOP BAR */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border)] bg-[var(--bg-page)]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <a href="./index.html" className="duo-btn px-3.5 py-2 text-[13.5px] no-underline">
              <ArrowLeft className="h-4 w-4" /> Quay về Game
            </a>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[var(--duo-blue)]" />
              <span className="text-[18px] font-black text-[var(--text-strong)]">
                Wiki Cẩm Nang Ascend OS
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative w-56 sm:w-72">
              <Search className="absolute left-3.5 top-3 h-4 w-4 text-[var(--text-muted)]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm thuật ngữ (VD: Tải khiếu, Rank...)"
                className="duo-input py-2 pl-10 text-[14px]"
              />
            </div>
            <button onClick={() => setDark((d) => !d)} className="duo-btn px-3 py-2 text-[13px]">
              {dark ? (
                <>
                  <Sun className="h-4 w-4 text-[#FFC800]" /> Sáng
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-[#1899D6]" /> Tối
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* BODY: SIDEBAR TOC + MAIN ARTICLE */}
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 py-6 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        {/* LEFT TOC */}
        <aside className="space-y-5 lg:sticky lg:top-20 lg:h-[calc(100vh-100px)] lg:overflow-y-auto lg:pr-2">
          {categories.map((cat) => {
            const list = filteredArticles.filter((a) => a.category === cat);
            if (!list.length) return null;
            return (
              <div key={cat}>
                <div className="mb-2 px-2 text-[12px] font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
                  {cat}
                </div>
                <div className="space-y-1">
                  {list.map((art) => {
                    const active = art.slug === currentArticle.slug && !q;
                    return (
                      <button
                        key={art.slug}
                        onClick={() => {
                          setSearch('');
                          selectArticle(art.slug);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-xl border-2 px-3 py-2.5 text-left text-[14px] font-bold transition ${
                          active
                            ? 'border-[var(--duo-blue-border)] bg-[var(--duo-blue-bg)] text-[var(--duo-blue-dark)]'
                            : 'border-transparent bg-transparent text-[var(--text-main)] hover:bg-[var(--bg-subtle)]'
                        }`}
                      >
                        <span className="text-[17px]">{art.emoji}</span>
                        <span className="leading-snug">{art.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </aside>

        {/* RIGHT CONTENT */}
        <main className="min-w-0 space-y-6 pb-16">
          {/* INSTANT GLOSSARY SEARCH MATCHES */}
          {q && (
            <div className="duo-card space-y-4">
              <h2 className="m-0 text-[18px] font-black text-[var(--text-strong)]">
                🔎 Kết quả tìm nhanh cho "{search}" ({matchingGlossary.length} thuật ngữ ·{' '}
                {filteredArticles.length} bài viết)
              </h2>
              {matchingGlossary.length > 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {matchingGlossary.map((g) => (
                    <div
                      key={g.id}
                      className="rounded-2xl border-2 border-[var(--border)] bg-[var(--bg-subtle)] p-4"
                    >
                      <div className="text-[15px] font-black text-[var(--duo-blue-dark)]">
                        {g.term}
                      </div>
                      <p className="mt-1 text-[14px] font-semibold text-[var(--text-strong)]">
                        {g.shortExplain}
                      </p>
                      <button
                        onClick={() => {
                          setSearch('');
                          selectArticle(g.wikiSlug);
                        }}
                        className="mt-2 bg-transparent p-0 text-[13.5px] font-extrabold text-[var(--duo-blue-dark)] underline"
                      >
                        Mở bài giải thích đầy đủ →
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {filteredArticles.length > 0 && (
                <div className="space-y-2">
                  {filteredArticles.map((a) => (
                    <button
                      key={a.slug}
                      onClick={() => {
                        setSearch('');
                        selectArticle(a.slug);
                      }}
                      className="duo-tile"
                    >
                      <span className="text-[26px]">{a.emoji}</span>
                      <div>
                        <div className="text-[16px] font-black text-[var(--text-strong)]">
                          {a.title}
                        </div>
                        <div className="text-[14px] font-medium text-[var(--text-muted)]">
                          {a.summary}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ARTICLE VIEW */}
          {!q && (
            <article className="space-y-6">
              <div className="duo-hero-card">
                <div className="text-[13px] font-extrabold uppercase tracking-wider text-[var(--duo-blue-dark)]">
                  {currentArticle.category} · WIKI ASCEND OS
                </div>
                <h1 className="mt-1.5 text-[26px] font-black leading-tight text-[var(--text-strong)]">
                  {currentArticle.emoji} {currentArticle.title}
                </h1>
                <p className="mt-2 text-[16px] font-semibold text-[var(--text-main)]">
                  {currentArticle.summary}
                </p>
              </div>

              {currentArticle.sections.map((sec, sIdx) => (
                <section key={sIdx} className="duo-card space-y-4">
                  <h2 className="m-0 text-[19px] font-black text-[var(--text-strong)]">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs?.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="m-0 text-[15.5px] font-medium leading-relaxed text-[var(--text-main)]"
                    >
                      {p}
                    </p>
                  ))}

                  {sec.bullets && (
                    <ul className="m-0 list-disc space-y-2.5 pl-6 text-[15.5px] font-medium leading-relaxed text-[var(--text-main)]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-2xl border-2 border-[var(--border)]">
                      <table className="w-full border-collapse text-left text-[14.5px]">
                        <thead>
                          <tr className="border-b-2 border-[var(--border)] bg-[var(--bg-subtle)]">
                            {sec.table.headers.map((h, hi) => (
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
                          {sec.table.rows.map((row, ri) => (
                            <tr
                              key={ri}
                              className="border-b border-[var(--border)] last:border-b-0"
                            >
                              {row.map((cell, ci) => (
                                <td
                                  key={ci}
                                  className={`px-4 py-3 align-top leading-relaxed ${
                                    ci === 0
                                      ? 'font-extrabold text-[var(--text-strong)]'
                                      : 'font-medium text-[var(--text-main)]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.tip && (
                    <div className="flex items-start gap-2.5 rounded-2xl border-2 border-[var(--duo-green)] bg-[var(--duo-green-bg)] p-4 text-[14.5px] font-bold text-[var(--duo-green-dark)]">
                      <Sparkles className="mt-0.5 h-5 w-5 shrink-0" />
                      <span>{sec.tip}</span>
                    </div>
                  )}
                </section>
              ))}

              {/* PREV / NEXT ARTICLE NAVIGATION */}
              {(() => {
                const idx = WIKI_ARTICLES.findIndex((a) => a.slug === currentArticle.slug);
                const prev = idx > 0 ? WIKI_ARTICLES[idx - 1] : null;
                const next = idx < WIKI_ARTICLES.length - 1 ? WIKI_ARTICLES[idx + 1] : null;
                return (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    {prev ? (
                      <button onClick={() => selectArticle(prev.slug)} className="duo-btn">
                        ← {prev.title.split('—')[0].trim()}
                      </button>
                    ) : (
                      <div />
                    )}
                    {next && (
                      <button
                        onClick={() => selectArticle(next.slug)}
                        className="duo-btn duo-btn-blue"
                      >
                        {next.title.split('—')[0].trim()} →
                      </button>
                    )}
                  </div>
                );
              })()}
            </article>
          )}
        </main>
      </div>
    </div>
  );
};
