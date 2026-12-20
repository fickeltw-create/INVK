import { useState } from 'react';
import { SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath, ServiceSlug } from '../types';
import { PillButton, Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

interface CasesPageProps {
  lang: Lang;
  onNavigate: (path: RoutePath) => void;
}

export function CasesPage({ lang, onNavigate }: CasesPageProps) {
  const c = SITE_CONTENT[lang];
  const cp = c.casesPage;
  const [filter, setFilter] = useState<'all' | ServiceSlug>('all');

  const filters: { key: 'all' | ServiceSlug; label: string }[] = [
    { key: 'all', label: cp.filterAll },
    { key: 'transport', label: c.services[0].shortTitle },
    { key: 'it', label: c.services[1].shortTitle },
    { key: 'real-estate', label: c.services[2].shortTitle },
  ];

  const visibleItems =
    filter === 'all' ? cp.items : cp.items.filter((item) => item.sector === filter);

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-12">
        <div className="hero-atmosphere rounded-[36px] sm:rounded-[48px] px-6 sm:px-12 lg:px-16 py-12 sm:py-16">
          <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1629] text-balance">
            {cp.title}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#475569] max-w-[660px]">
            {cp.subtitle}
          </p>
          <p className="mt-4 text-[13px] text-[#64748B]">{cp.note}</p>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter by sector"
            className="mt-8 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white p-1.5 border border-[#0E1629]/10"
          >
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={`px-5 py-2 rounded-full text-[12px] font-bold uppercase tracking-[0.05em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1BFF] text-white'
                      : 'text-[#64748B] hover:text-[#0E1629]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-8 pb-20">
        {visibleItems.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 70}>
            <article className="card-interactive rounded-[36px] border border-[#0E1629]/12 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 min-h-[260px]">
                <SmartImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover"
                  fallbackTitle={item.title}
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="text-[12px] font-semibold text-[#64748B]">
                      <span className="text-[#0B1BFF]">{item.sectorLabel}</span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span>{item.location}</span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span className="tabular-nums">{item.year}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-display text-[22px] font-bold text-[#0E1629] tabular-nums">
                        {item.metric}
                      </span>
                      <span className="block text-[11px] text-[#8D9BB5]">
                        {item.metricLabel}
                      </span>
                    </div>
                  </div>

                  <h2 className="font-display text-[24px] sm:text-[30px] font-bold text-[#0E1629] leading-tight">
                    {item.title}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-3 border-t border-[#0E1629]/10">
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8D9BB5] mb-1.5">
                        {cp.challengeLabel}
                      </h3>
                      <p className="text-[13.5px] leading-relaxed text-[#475569]">
                        {item.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8D9BB5] mb-1.5">
                        {cp.solutionLabel}
                      </h3>
                      <p className="text-[13.5px] leading-relaxed text-[#475569]">
                        {item.solution}
                      </p>
                    </div>
                    <div>
                      <h3 className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0B1BFF] mb-1.5">
                        {cp.resultLabel}
                      </h3>
                      <p className="text-[13.5px] leading-relaxed text-[#0E1629] font-medium">
                        {item.result}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="rounded-[36px] bg-[#0E1629] text-white px-8 sm:px-12 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-[600px]">
            <h2 className="font-display text-[26px] sm:text-[32px] font-bold">
              {c.contactSection.titleLine1} {c.contactSection.titleLine2}
            </h2>
            <p className="text-[15px] text-[#CBD5E1]">{c.contactSection.subtitle}</p>
          </div>
          <PillButton variant="outlineLight" onClick={() => onNavigate('/contact')}>
            {c.nav.contact}
          </PillButton>
        </div>
      </section>
    </div>
  );
}
