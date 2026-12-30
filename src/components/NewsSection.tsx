import { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { EVNewsArticle } from '@/data/news';
import { SafeImage } from './SafeImage';

interface NewsSectionProps {
  articles: EVNewsArticle[];
  isStandalonePage?: boolean;
}

export function NewsSection({ articles, isStandalonePage = false }: NewsSectionProps) {
  const [selectedArticle, setSelectedArticle] = useState<EVNewsArticle | null>(null);
  // Strictly cap displayed updates at 4 as requested.
  const displayedArticles = articles.slice(0, 4);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <section
      className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${
        isStandalonePage ? 'pt-10 pb-16' : 'py-14'
      }`}
    >
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
            Industry Desk
          </p>
          {isStandalonePage ? (
            <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-tight">
              Latest EV News &amp; Upcoming Launches
            </h1>
          ) : (
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              Latest EV News &amp; Upcoming Launches
            </h2>
          )}
          <p className="mt-1.5 text-sm text-[#475569] max-w-2xl">
            Curated Indian EV policy shifts, charging infrastructure rollouts, and upcoming model debuts.
          </p>
        </div>
        <span className="text-xs font-medium text-[#475569]">
          Showing 4 Latest Updates
        </span>
      </div>

      {/* 4-column desktop / 2x2 tablet grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {displayedArticles.map((article) => (
          <article
            key={article.id}
            className="group flex flex-col h-full bg-white border border-[#BAE6FD] rounded-xl overflow-hidden hover:border-[#0284C7] hover:shadow-[0_10px_28px_rgba(2,132,199,0.08)] transition-all duration-200"
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(article)}
              className="w-full aspect-[4/3] overflow-hidden bg-[#F0F9FF] cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0EA5E9]"
              aria-label={`Read article: ${article.title}`}
            >
              <SafeImage
                src={article.image}
                alt={article.imageAlt}
                fallbackTitle={article.title}
                className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300"
              />
            </button>

            <div className="flex flex-col flex-1 p-5">
              <div className="flex items-center gap-2 text-xs text-[#475569]">
                <span
                  className={
                    article.category === 'Upcoming Launch'
                      ? 'font-semibold text-[#0284C7]'
                      : 'font-semibold text-[#0F172A]'
                  }
                >
                  {article.category}
                </span>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={article.date}>{article.date}</time>
              </div>

              <h3 className="mt-2.5 text-[16px] font-bold text-[#0F172A] leading-snug tracking-tight">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="text-left hover:text-[#0284C7] transition-colors cursor-pointer"
                >
                  {article.title}
                </button>
              </h3>

              <p className="mt-2 text-[13.5px] text-[#475569] leading-relaxed line-clamp-2">
                {article.summary}
              </p>

              <div className="mt-auto pt-4 flex items-center justify-between border-t border-[#E0F2FE]">
                <span className="text-xs text-[#475569]">{article.readTime}</span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0284C7] hover:text-[#0369A1] transition-colors cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Read More Modal Drawer */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-[2px] p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedArticle(null);
          }}
        >
          <div className="relative bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#BAE6FD]">
            <button
              type="button"
              onClick={() => setSelectedArticle(null)}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 border border-[#BAE6FD] text-[#0F172A] hover:bg-[#F0F9FF] shadow-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-full aspect-[16/9] bg-[#F0F9FF]">
              <SafeImage
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                fallbackTitle={selectedArticle.title}
                className="w-full h-full"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569]">
                <span
                  className={
                    selectedArticle.category === 'Upcoming Launch'
                      ? 'font-semibold text-[#0284C7]'
                      : 'font-semibold text-[#0F172A]'
                  }
                >
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{selectedArticle.date}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{selectedArticle.readTime}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{selectedArticle.sourceLabel}</span>
              </div>

              <h3
                id="news-modal-title"
                className="mt-3 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight leading-tight"
              >
                {selectedArticle.title}
              </h3>

              <div className="mt-5 space-y-4 text-[15px] text-[#334155] leading-relaxed">
                {selectedArticle.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-[#E0F2FE]">
                <h4 className="text-sm font-bold text-[#0F172A]">Key Takeaways</h4>
                <ul className="mt-3 space-y-2 text-sm text-[#475569]">
                  {selectedArticle.keyHighlights.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#0284C7] shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-lg transition-colors cursor-pointer"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
