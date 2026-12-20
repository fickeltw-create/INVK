import { ArrowLeft, Check } from 'lucide-react';
import { COMPANY, IMAGES, SITE_CONTENT, getServiceBySlug } from '../data/siteData';
import { Lang, RoutePath, ServiceSlug } from '../types';
import { PillButton, Reveal } from '../components/Reveal';
import { MaskedReveal } from '../components/ScrollEffects';
import { SmartImage } from '../components/SmartImage';
import { TransportMorph3D } from '../components/TransportMorph3D';

interface ServiceDetailPageProps {
  lang: Lang;
  slug: ServiceSlug;
  onNavigate: (path: RoutePath) => void;
  onSelectServiceForContact: (service: ServiceSlug) => void;
}

export function ServiceDetailPage({
  lang,
  slug,
  onNavigate,
  onSelectServiceForContact,
}: ServiceDetailPageProps) {
  const c = SITE_CONTENT[lang];
  const service = getServiceBySlug(lang, slug);
  const ov = c.servicesOverview;
  const relatedCase = c.casesPage.items.find((item) => item.sector === slug);

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-16">
        <button
          type="button"
          onClick={() => onNavigate('/services')}
          className="mb-6 inline-flex items-center gap-2 text-[13px] font-semibold text-[#64748B] hover:text-[#0B1BFF] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{ov.backToAll}</span>
        </button>

        <div className="hero-atmosphere rounded-[36px] sm:rounded-[48px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-7 sm:p-12 lg:p-14 flex flex-col justify-center gap-6">
            <div className="flex items-center gap-3 text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B1BFF]">
              <span className="tabular-nums">{service.number}</span>
              <span aria-hidden="true">·</span>
              <span>{service.shortTitle}</span>
            </div>
            <MaskedReveal>
              <h1 className="font-display text-[34px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1629] text-balance">
                {service.title}
              </h1>
            </MaskedReveal>
            <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#475569] max-w-[580px]">
              {service.heroSummary}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <PillButton
                variant="primary"
                onClick={() => {
                  onSelectServiceForContact(slug);
                  onNavigate('/contact');
                }}
              >
                {service.ctaLabel}
              </PillButton>
            </div>
          </div>
          <div className="lg:col-span-5 min-h-[260px]">
            <SmartImage
              src={service.image}
              alt={service.imageAlt}
              className="w-full h-full object-cover"
              fallbackTitle={service.title}
            />
          </div>
        </div>
      </section>

      {/* Benefits strip */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {service.benefits.map((b, idx) => (
            <Reveal key={b.label} delay={idx * 70}>
              <div className="card-interactive rounded-[28px] border border-[#0E1629]/10 bg-white px-7 py-6">
                <p className="font-display text-[28px] sm:text-[32px] font-bold text-[#0B1BFF]">
                  {b.value}
                </p>
                <p className="mt-1 text-[14px] text-[#64748B]">{b.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive 3D multimodal transport showcase on Transport page */}
      {slug === 'transport' && (
        <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
          <Reveal>
            <div className="rounded-[36px] border border-[#0E1629]/12 bg-white px-6 sm:px-12 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B1BFF]">
                  {c.scene3d.ship} · {c.scene3d.truck} · {c.scene3d.plane}
                </p>
                <h2 className="font-display text-[26px] sm:text-[34px] font-bold leading-tight text-[#0E1629]">
                  {service.subtitle}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#64748B]">
                  {service.overviewDescription}
                </p>
              </div>
              <div className="lg:col-span-7">
                <TransportMorph3D labels={c.scene3d} />
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Offers list (marked clearly as indicative to confirm with client) */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h2 className="font-display text-[28px] sm:text-[38px] font-bold text-[#0E1629]">
              {ov.offersHeading}
            </h2>
            <p className="text-[13px] text-[#64748B] max-w-[380px]">{ov.offersNote}</p>
          </div>
        </Reveal>

        <div className="rounded-[36px] bg-[#0E1629] text-white px-6 sm:px-10 lg:px-14 py-4">
          {service.offers.map((offer, idx) => (
            <div
              key={offer.title}
              className={`py-8 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start lg:items-center ${
                idx !== service.offers.length - 1 ? 'border-b border-white/15' : ''
              }`}
            >
              <div className="lg:col-span-1 font-display text-[15px] font-bold text-[#7CA0FF] tabular-nums">
                0{idx + 1}
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-display text-[22px] sm:text-[24px] font-bold text-white">
                  {offer.title}
                </h3>
              </div>
              <div className="lg:col-span-4">
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                  {offer.description}
                </p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <span className="block text-[11px] uppercase tracking-[0.06em] text-[#8D9BB5]">
                  {ov.deliverableLabel}
                </span>
                <span className="mt-1 block text-[13px] font-semibold text-white">
                  {offer.deliverable}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Prominent Modura section on Real Estate page */}
      {slug === 'real-estate' && (
        <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
          <Reveal>
            <div className="rounded-[36px] bg-[#0B1BFF] text-white overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center gap-5">
                <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/75">
                  {c.moduraBanner.kicker}
                </p>
                <h2 className="font-display text-[28px] sm:text-[36px] font-bold leading-tight">
                  {c.moduraBanner.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-white/90">
                  {c.moduraBanner.description}
                </p>
                <ul className="space-y-2 text-[14px] text-white/95 pt-1">
                  {c.moduraBanner.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-white shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-3">
                  <PillButton
                    href={COMPANY.moduraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="white"
                  >
                    {c.moduraBanner.cta}
                  </PillButton>
                </div>
              </div>
              <div className="lg:col-span-6 min-h-[280px]">
                <SmartImage
                  src={IMAGES.moduraHouse}
                  alt="Maison modulaire Modura en acier"
                  className="w-full h-full object-cover"
                  fallbackTitle="Modura"
                />
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* Related Case Study */}
      {relatedCase && (
        <section className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <Reveal>
            <div className="rounded-[36px] border border-[#0E1629]/12 bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-[680px]">
                <div className="text-[12px] font-semibold text-[#64748B]">
                  {relatedCase.sectorLabel} · {relatedCase.location} · {relatedCase.year}
                </div>
                <h2 className="font-display text-[24px] sm:text-[30px] font-bold text-[#0E1629]">
                  {relatedCase.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-[#475569]">
                  {relatedCase.result}
                </p>
              </div>
              <PillButton variant="outlineDark" onClick={() => onNavigate('/cases')}>
                {c.referencesSection.seeAll}
              </PillButton>
            </div>
          </Reveal>
        </section>
      )}
    </div>
  );
}
