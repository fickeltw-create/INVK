import { ArrowUpRight, Check } from 'lucide-react';
import { COMPANY, IMAGES, SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath } from '../types';
import { PillButton, Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

interface ServicesOverviewPageProps {
  lang: Lang;
  onNavigate: (path: RoutePath) => void;
}

export function ServicesOverviewPage({ lang, onNavigate }: ServicesOverviewPageProps) {
  const c = SITE_CONTENT[lang];
  const ov = c.servicesOverview;

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-14">
        <div className="hero-atmosphere rounded-[36px] sm:rounded-[48px] px-6 sm:px-12 lg:px-16 py-12 sm:py-16">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B1BFF] mb-4">
            {COMPANY.legalName}
          </p>
          <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1629] text-balance">
            {ov.title}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#475569] max-w-[660px]">
            {ov.subtitle}
          </p>
          <p className="mt-4 text-[13px] text-[#64748B]">{ov.offersNote}</p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 space-y-8 pb-20">
        {c.services.map((svc, idx) => (
          <Reveal key={svc.slug} delay={idx * 70}>
            <article className="card-interactive rounded-[36px] border border-[#0E1629]/12 bg-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-5 min-h-[260px] lg:min-h-full overflow-hidden">
                <SmartImage
                  src={svc.image}
                  alt={svc.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  fallbackTitle={svc.title}
                />
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-[12px] font-semibold text-[#64748B]">
                    <span className="font-display text-[#0B1BFF] font-bold tabular-nums">
                      {svc.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ov.exampleOfferTag}</span>
                  </div>
                  <h2 className="font-display text-[28px] sm:text-[36px] font-bold text-[#0E1629] leading-tight">
                    {svc.title}
                  </h2>
                  <p className="text-[15px] sm:text-[16px] leading-[1.65] text-[#475569]">
                    {svc.heroSummary}
                  </p>

                  <ul className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] text-[#0E1629]">
                    {svc.offers.map((offer) => (
                      <li key={offer.title} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-[#0B1BFF] mt-0.5 shrink-0" />
                        <span>{offer.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <PillButton variant="primary" onClick={() => onNavigate(svc.path)}>
                    {c.servicesSection.exploreLabel}
                  </PillButton>
                  {svc.slug === 'real-estate' && (
                    <a
                      href={COMPANY.moduraUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-[0.05em] text-[#0B1BFF] hover:text-[#0714CC]"
                    >
                      <span>modura.be</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      {/* Modura modular construction highlight */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[36px] bg-[#0E1629] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 flex flex-col justify-center gap-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#7CA0FF]">
                {c.moduraBanner.kicker}
              </p>
              <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-tight">
                {c.moduraBanner.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
                {c.moduraBanner.description}
              </p>
              <ul className="space-y-2 text-[14px] text-white/90">
                {c.moduraBanner.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#7CA0FF] shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <PillButton
                  href={COMPANY.moduraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlineLight"
                >
                  {c.moduraBanner.cta}
                </PillButton>
              </div>
            </div>
            <div className="lg:col-span-6 min-h-[260px]">
              <SmartImage
                src={IMAGES.moduraHouse}
                alt="Maison modulaire à ossature acier Modura"
                className="w-full h-full object-cover"
                fallbackTitle="Modura"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
