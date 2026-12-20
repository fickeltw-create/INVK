import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { COMPANY, SITE_CONTENT } from '../data/siteData';
import { InsightArticle, Lang, RoutePath } from '../types';
import { PillButton, Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

interface InsightsPageProps {
  lang: Lang;
  onNavigate: (path: RoutePath) => void;
}

export function InsightsPage({ lang, onNavigate }: InsightsPageProps) {
  const c = SITE_CONTENT[lang];
  const ip = c.insightsPage;
  const [selected, setSelected] = useState<InsightArticle | null>(null);

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-12">
        <div className="hero-atmosphere rounded-[36px] sm:rounded-[48px] px-6 sm:px-12 lg:px-16 py-12 sm:py-16">
          <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1629] text-balance">
            {ip.title}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#475569] max-w-[640px]">
            {ip.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-7 pb-16">
        {ip.items.map((article, idx) => (
          <Reveal key={article.id} delay={idx * 70}>
            <article className="card-interactive h-full rounded-[32px] border border-[#0E1629]/12 bg-white overflow-hidden flex flex-col">
              <div className="aspect-[4/3] overflow-hidden">
                <SmartImage
                  src={article.image}
                  alt={article.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  fallbackTitle={article.sectorLabel}
                />
              </div>

              <div className="p-7 flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="text-[12px] font-semibold text-[#64748B]">
                    <span className="text-[#0B1BFF]">{article.sectorLabel}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>{article.date}</span>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h2 className="font-display text-[20px] font-bold leading-[1.28] text-[#0E1629]">
                    {article.title}
                  </h2>
                  <p className="text-[14px] leading-relaxed text-[#64748B]">{article.excerpt}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(article)}
                  className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B1BFF] hover:text-[#0714CC] cursor-pointer"
                >
                  <span>{ip.readMore}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Clean reader modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1629]/60 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="insight-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-[740px] max-h-[90vh] overflow-y-auto rounded-[36px] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[240px] sm:h-[280px] overflow-hidden">
              <SmartImage
                src={selected.image}
                alt={selected.imageAlt}
                className="w-full h-full object-cover"
                fallbackTitle={selected.title}
              />
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label={ip.close}
                className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0E1629] shadow-md hover:bg-[#0B1BFF] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-7 sm:p-10 space-y-5">
              <div className="text-[12px] font-semibold text-[#64748B]">
                <span className="text-[#0B1BFF]">{selected.sectorLabel}</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>{selected.date}</span>
                <span aria-hidden="true" className="mx-2">
                  ·
                </span>
                <span>{selected.readTime}</span>
              </div>

              <h2
                id="insight-modal-title"
                className="font-display text-[26px] sm:text-[32px] font-bold leading-tight text-[#0E1629]"
              >
                {selected.title}
              </h2>

              <div className="space-y-4 text-[15px] leading-[1.75] text-[#475569]">
                {selected.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-[#0E1629]/10 flex flex-wrap items-center justify-between gap-4">
                {selected.sector === 'real-estate' ? (
                  <PillButton
                    href={COMPANY.moduraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                  >
                    {c.moduraBanner.cta}
                  </PillButton>
                ) : (
                  <PillButton
                    variant="primary"
                    onClick={() => {
                      setSelected(null);
                      onNavigate('/contact');
                    }}
                  >
                    {c.nav.contact}
                  </PillButton>
                )}

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  className="text-[13px] font-semibold text-[#64748B] hover:text-[#0E1629] cursor-pointer"
                >
                  {ip.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
