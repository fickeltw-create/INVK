import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Plus,
} from 'lucide-react';
import { COMPANY, SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath } from '../types';
import { HeroEcosystem3D } from '../components/HeroEcosystem3D';
import { TransportMorph3D } from '../components/TransportMorph3D';
import { ContactForm } from '../components/ContactForm';
import { PillButton, Reveal } from '../components/Reveal';
import {
  AnimatedCounter,
  MaskedReveal,
  ParallaxDrift,
} from '../components/ScrollEffects';

interface HomePageProps {
  lang: Lang;
  onNavigate: (path: RoutePath) => void;
  onCaptureHeroEmail: (email: string) => void;
  capturedEmail: string;
}

export function HomePage({
  lang,
  onNavigate,
  onCaptureHeroEmail,
  capturedEmail,
}: HomePageProps) {
  const c = SITE_CONTENT[lang];
  const [heroEmail, setHeroEmail] = useState('');
  const [heroFeedback, setHeroFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );
  const [openFaq, setOpenFaq] = useState<string>(c.faq.items[0]?.id ?? '');
  const [stepsActive, setStepsActive] = useState(false);

  const carouselRef = useRef<HTMLDivElement | null>(null);
  const contactAnchorRef = useRef<HTMLElement | null>(null);
  const stepsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setStepsActive(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStepsActive(true);
          obs.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = heroEmail.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
    if (!valid) {
      setHeroFeedback({ type: 'err', text: c.hero.emailError });
      return;
    }
    onCaptureHeroEmail(cleaned);
    setHeroFeedback({ type: 'ok', text: c.hero.emailSuccess });
    contactAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollCarousel = (dir: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.78, 420), behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* 1. HERO SECTION — Soft blue gradient, rounded bottom corners, interactive 3D ecosystem */}
      <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
        <div className="hero-atmosphere relative mx-auto max-w-[1440px] rounded-b-[40px] sm:rounded-b-[56px] lg:rounded-b-[64px] px-5 sm:px-8 lg:px-14 pt-6 pb-14 sm:pb-16 lg:pb-14 overflow-visible">
          <div className="mx-auto max-w-[1220px] grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
            {/* Left copy & lead input */}
            <div className="lg:col-span-6 relative z-10 space-y-6 sm:space-y-7">
              <MaskedReveal delay={40}>
                <p className="text-[12px] sm:text-[13px] font-semibold tracking-[0.06em] uppercase text-[#64748B]">
                  {c.hero.metaNote}
                </p>
              </MaskedReveal>

              <h1 className="font-display text-[36px] sm:text-[48px] lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em] text-balance">
                <MaskedReveal delay={110}>
                  <span className="block text-[#0B1BFF]">{c.hero.line1}</span>
                </MaskedReveal>
                <MaskedReveal delay={190}>
                  <span className="block text-[#0E1629]">{c.hero.line2}</span>
                </MaskedReveal>
              </h1>

              <Reveal delay={240}>
                <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#475569] max-w-[520px]">
                  {c.hero.subtitle}
                </p>
              </Reveal>

              {/* Rounded white email input + blue pill button */}
              <Reveal delay={300}>
                <form
                  onSubmit={handleHeroSubmit}
                  noValidate
                  className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-[540px]"
                >
                  <label htmlFor="hero-email-input" className="sr-only">
                    {c.hero.emailPlaceholder}
                  </label>
                  <input
                    id="hero-email-input"
                    type="email"
                    value={heroEmail}
                    onChange={(e) => {
                      setHeroEmail(e.target.value);
                      if (heroFeedback) setHeroFeedback(null);
                    }}
                    placeholder={c.hero.emailPlaceholder}
                    className="flex-1 rounded-full bg-white px-6 py-4 text-[14px] text-[#0E1629] placeholder:text-[#8D9BB5] shadow-[0_14px_34px_-18px_rgba(14,22,41,0.18)] border border-[#0E1629]/6 focus:border-[#0B1BFF] focus:outline-none focus:ring-2 focus:ring-[#0B1BFF]/15"
                  />
                  <PillButton type="submit" variant="primary" className="justify-between">
                    {c.hero.cta}
                  </PillButton>
                </form>
              </Reveal>

              {heroFeedback && (
                <p
                  role="status"
                  className={`text-[13px] font-medium ${
                    heroFeedback.type === 'err' ? 'text-[#B91C1C]' : 'text-[#0B1BFF]'
                  }`}
                >
                  {heroFeedback.text}
                </p>
              )}

              {/* Direct link to Modura branch */}
              <Reveal delay={350}>
                <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] font-medium text-[#64748B]">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className="hover:text-[#0B1BFF] transition-colors cursor-pointer"
                  >
                    Transport · IT · Immobilier
                  </button>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <a
                    href={COMPANY.moduraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#0E1629] font-semibold hover:text-[#0B1BFF] transition-colors"
                  >
                    <span>Modura (modura.be)</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#0B1BFF]" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Right interactive Three.js 3D ecosystem (Transport + IT + Real Estate) */}
            <div className="lg:col-span-6 relative z-20 lg:-mb-8">
              <HeroEcosystem3D labels={c.scene3d} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROBLEMS SECTION — 3 interactive rounded cards with animated numbers */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-16 pb-16 lg:pb-24">
        <div className="max-w-[720px] mb-10 sm:mb-14 space-y-3">
          <Reveal>
            <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#8D9BB5]">
              {c.problems.kicker}
            </p>
          </Reveal>
          <MaskedReveal delay={60}>
            <h2 className="font-display text-[30px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.15] tracking-[-0.02em] text-[#0E1629] text-balance">
              {c.problems.title}
            </h2>
          </MaskedReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {c.problems.items.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 95}>
              <article className="card-interactive h-full rounded-[32px] border border-[#0E1629]/12 bg-white p-7 sm:p-9 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-display text-[40px] sm:text-[46px] font-bold leading-none text-[#0B1BFF]">
                      <AnimatedCounter value={idx + 1} pad={2} duration={650 + idx * 140} />
                    </span>
                    <span className="text-[12px] font-semibold text-[#8D9BB5]">
                      {item.sector}
                    </span>
                  </div>
                  <h3 className="font-display text-[21px] sm:text-[23px] font-bold leading-[1.25] text-[#0E1629]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#64748B]">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. SERVICES SECTION — Uppercase dual-tone title + Midnight panel + Electric blue Modura band */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20 lg:pb-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <MaskedReveal className="max-w-[780px]">
            <h2 className="font-display text-[32px] sm:text-[42px] lg:text-[50px] font-extrabold uppercase leading-[1.08] tracking-[-0.02em]">
              <span className="text-[#8D9BB5]">{c.servicesSection.titleMuted}</span>
              <span className="text-[#0B1BFF]">{c.servicesSection.titleAccent}</span>
            </h2>
          </MaskedReveal>
          <Reveal delay={100}>
            <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#64748B] max-w-[360px]">
              {c.servicesSection.subtitle}
            </p>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="rounded-[32px] sm:rounded-[44px] bg-[#0E1629] text-white overflow-hidden">
            <div className="px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 pb-4">
              {c.services.map((svc, idx) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => onNavigate(svc.path)}
                  className={`group w-full text-left py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 items-start lg:items-center gap-5 lg:gap-8 cursor-pointer transition-all duration-300 hover:pl-2 ${
                    idx !== c.services.length - 1 ? 'border-b border-white/18' : ''
                  }`}
                >
                  <div className="lg:col-span-1 flex items-center gap-3 text-[#7CA0FF]">
                    <ArrowDownRight className="h-7 w-7 sm:h-9 sm:w-9 stroke-[1.75] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5 group-hover:text-white" />
                  </div>

                  <div className="lg:col-span-5">
                    <span className="block text-[12px] font-semibold tracking-[0.06em] text-[#8D9BB5] mb-1 tabular-nums">
                      {svc.number} · {svc.shortTitle}
                    </span>
                    <h3 className="font-display text-[26px] sm:text-[34px] lg:text-[38px] font-bold leading-[1.12] text-white group-hover:text-[#93B4FF] transition-colors">
                      {svc.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-[15px] leading-[1.65] text-[#CBD5E1]">
                      {svc.overviewDescription}
                    </p>
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-200 group-hover:bg-[#0B1BFF] group-hover:border-[#0B1BFF] group-hover:scale-105">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Electric-blue final band featuring Modura */}
            <div className="bg-[#0B1BFF] px-6 sm:px-10 lg:px-14 py-9 sm:py-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-2 max-w-[680px]">
                <h3 className="font-display text-[22px] sm:text-[26px] font-bold text-white leading-tight">
                  {c.servicesSection.bandTitle}
                </h3>
                <p className="text-[14px] sm:text-[15px] text-white/88 leading-relaxed">
                  {c.servicesSection.bandSubtitle}
                </p>
              </div>
              <PillButton
                href={COMPANY.moduraUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineLight"
              >
                {c.servicesSection.bandCta}
              </PillButton>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. APPROACH SECTION — Uppercase heading + 3D Multimodal Transport cycle (Ship → Truck → Plane) */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          <div className="lg:col-span-4 space-y-4">
            <MaskedReveal>
              <h2 className="font-display text-[36px] sm:text-[48px] lg:text-[54px] font-extrabold uppercase leading-[1.0] tracking-[-0.03em] text-[#0E1629]">
                <span className="block">{c.approach.titleLine1}</span>
                <span className="inline-flex items-center gap-3 text-[#0B1BFF]">
                  <span>{c.approach.titleLine2}</span>
                  <ArrowDownRight className="h-10 w-10 sm:h-11 sm:w-11 stroke-[1.75]" />
                </span>
              </h2>
            </MaskedReveal>
          </div>

          <Reveal delay={80} className="lg:col-span-4 flex justify-center">
            <TransportMorph3D labels={c.scene3d} />
          </Reveal>

          <Reveal delay={140} className="lg:col-span-4 space-y-6">
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-[#475569]">
              {c.approach.body}
            </p>
            <PillButton variant="outlineDark" onClick={() => onNavigate('/about')}>
              {c.approach.cta}
            </PillButton>
          </Reveal>
        </div>

        {/* Scroll-illuminated 4-step approach timeline */}
        <div ref={stepsRef} className="mt-14 pt-10 relative">
          <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#0E1629]/10">
            <div
              className="step-rail-fill h-full w-full bg-[#0B1BFF]"
              data-active={stepsActive}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {c.approach.steps.map((step, idx) => (
              <div
                key={step.number}
                style={{ transitionDelay: `${idx * 130}ms` }}
                className={`space-y-2.5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  stepsActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
                }`}
              >
                <span className="font-display text-[13px] font-bold text-[#0B1BFF] tabular-nums">
                  {step.number}
                </span>
                <h3 className="font-display text-[18px] font-bold text-[#0E1629]">
                  {step.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#64748B]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REFERENCES SECTION — Midnight dark band, drifting outline title, carousel */}
      <section className="mx-auto max-w-[1440px] px-0 sm:px-5 lg:px-8 pb-20 lg:pb-28">
        <div className="bg-[#0E1629] text-white sm:rounded-[44px] lg:rounded-[56px] px-5 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24 overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="space-y-4 max-w-[780px]">
              <ParallaxDrift axis="x" strength={-24}>
                <h2 className="font-display text-[34px] sm:text-[48px] lg:text-[60px] font-extrabold uppercase leading-[1.02] tracking-[-0.02em]">
                  <span className="text-outline-light">{c.referencesSection.titleOutline}</span>
                  <span className="text-white">{c.referencesSection.titleSolid}</span>
                </h2>
              </ParallaxDrift>
              <Reveal delay={80}>
                <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#94A3B8] max-w-[540px]">
                  {c.referencesSection.subtitle}
                </p>
              </Reveal>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollCarousel(-1)}
                aria-label="Précédent"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0E1629] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(1)}
                aria-label="Suivant"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white hover:bg-white hover:text-[#0E1629] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
          >
            {c.referencesSection.quotes.map((item, idx) => {
              const isPrimary = idx === 0;
              return (
                <article
                  key={item.author + idx}
                  className={`snap-start shrink-0 w-[86%] sm:w-[400px] lg:w-[420px] rounded-[32px] p-8 sm:p-10 flex flex-col justify-between gap-10 transition-transform duration-300 hover:-translate-y-1 ${
                    isPrimary
                      ? 'bg-[#0B1BFF] text-white'
                      : 'bg-[#16223D] border border-white/10 text-white'
                  }`}
                >
                  <div className="space-y-6">
                    <span
                      className={`text-[12px] font-semibold uppercase tracking-[0.08em] ${
                        isPrimary ? 'text-white/80' : 'text-[#8D9BB5]'
                      }`}
                    >
                      {item.sector}
                    </span>
                    <p className="text-[17px] sm:text-[18px] leading-[1.6] font-medium">
                      « {item.quote} »
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/18">
                    <p className="font-display text-[16px] font-bold">{item.author}</p>
                    <p
                      className={`text-[13px] mt-1 ${
                        isPrimary ? 'text-white/80' : 'text-[#94A3B8]'
                      }`}
                    >
                      {item.role}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex justify-start">
            <PillButton variant="outlineLight" onClick={() => onNavigate('/cases')}>
              {c.referencesSection.seeAll}
            </PillButton>
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTION — Slate-blue rounded panel with accordion */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20 lg:pb-28">
        <Reveal>
          <div className="rounded-[36px] sm:rounded-[48px] bg-[#64748B] text-white px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div className="lg:col-span-4 space-y-4">
                <MaskedReveal>
                  <h2 className="font-display text-[30px] sm:text-[38px] font-bold leading-[1.12] tracking-[-0.02em]">
                    {c.faq.title}
                  </h2>
                </MaskedReveal>
                <p className="text-[15px] leading-relaxed text-white/85">
                  {c.faq.subtitle}
                </p>
              </div>

              <div className="lg:col-span-8 divide-y divide-white/25 border-t border-b border-white/25">
                {c.faq.items.map((item) => {
                  const isOpen = openFaq === item.id;
                  return (
                    <div key={item.id} className="py-5 sm:py-6">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? '' : item.id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                      >
                        <span className="font-display text-[17px] sm:text-[20px] font-bold leading-[1.3] text-white group-hover:text-[#E0E7FF] transition-colors">
                          {item.question}
                        </span>
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 transition-transform duration-200 ${
                            isOpen ? 'rotate-45 bg-white text-[#0E1629]' : 'text-white'
                          }`}
                        >
                          <Plus className="h-4 w-4" />
                        </span>
                      </button>
                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="pt-4 pr-12 text-[15px] leading-[1.68] text-white/88">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. CONTACT SECTION — Big title + arrow, pill form, Brussels coordinates */}
      <section
        ref={contactAnchorRef}
        id="home-contact"
        className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-24 lg:pb-32 scroll-mt-24"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="font-display text-[36px] sm:text-[50px] lg:text-[62px] font-extrabold uppercase leading-[1.02] tracking-[-0.03em]">
            <MaskedReveal>
              <span className="block text-[#0E1629]">{c.contactSection.titleLine1}</span>
            </MaskedReveal>
            <MaskedReveal delay={90}>
              <span className="inline-flex items-center gap-3 text-[#0B1BFF]">
                <span>{c.contactSection.titleLine2}</span>
                <ArrowDownRight className="h-10 w-10 sm:h-12 sm:w-12 stroke-[1.75]" />
              </span>
            </MaskedReveal>
          </h2>
          <Reveal delay={120}>
            <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#64748B] max-w-[380px]">
              {c.contactSection.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <ContactForm
              lang={lang}
              prefillEmail={capturedEmail}
              idPrefix="home-contact"
            />
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="rounded-[32px] border border-[#0E1629]/12 bg-white p-8 sm:p-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#0B1BFF]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8D9BB5]">
                    {c.contactSection.details.addressLabel}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#0E1629]">
                    {COMPANY.street}
                  </p>
                  <p className="text-[14px] text-[#64748B]">
                    {COMPANY.postalCity}, {COMPANY.country[lang]}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#0E1629]/8" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#0B1BFF]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8D9BB5]">
                    {c.contactSection.details.emailLabel}
                  </p>
                  <a
                    href={`mailto:${COMPANY.emailPlaceholder}`}
                    className="mt-1 block text-[15px] font-semibold text-[#0E1629] hover:text-[#0B1BFF] transition-colors"
                  >
                    {COMPANY.emailPlaceholder}
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#0E1629]/8" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#0B1BFF]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#8D9BB5]">
                    {c.contactSection.details.phoneLabel}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#0E1629] tabular-nums">
                    {COMPANY.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#0E1629]/8" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-start gap-3">
                  <Building2 className="h-4 w-4 text-[#0B1BFF] mt-1 shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8D9BB5]">
                      {c.contactSection.details.vatLabel}
                    </p>
                    <p className="text-[14px] font-semibold text-[#0E1629] tabular-nums mt-0.5">
                      {COMPANY.vat}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#0B1BFF] mt-1 shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#8D9BB5]">
                      {c.contactSection.details.hoursLabel}
                    </p>
                    <p className="text-[14px] font-semibold text-[#0E1629] mt-0.5">
                      {c.contactSection.details.hoursValue}
                    </p>
                  </div>
                </div>
              </div>

              <div className="h-px bg-[#0E1629]/8" />

              <a
                href={COMPANY.moduraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#EEF2FF] px-5 py-4 text-[#0E1629] hover:bg-[#0B1BFF] hover:text-white transition-colors group"
              >
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0B1BFF] group-hover:text-white/80">
                    {c.contactSection.details.moduraLabel}
                  </span>
                  <span className="font-display text-[17px] font-bold">
                    {c.contactSection.details.moduraValue}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#0B1BFF] group-hover:text-white" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
