import { ArrowUpRight } from 'lucide-react';
import { COMPANY, IMAGES, SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath } from '../types';
import { PillButton, Reveal } from '../components/Reveal';
import { SmartImage } from '../components/SmartImage';

interface AboutPageProps {
  lang: Lang;
  onNavigate: (path: RoutePath) => void;
}

export function AboutPage({ lang, onNavigate }: AboutPageProps) {
  const c = SITE_CONTENT[lang];
  const a = c.aboutPage;

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      {/* Header banner */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-16">
        <div className="hero-atmosphere rounded-[36px] sm:rounded-[48px] px-6 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B1BFF] mb-4">
            {COMPANY.legalName} · {COMPANY.vat}
          </p>
          <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1629] max-w-[820px] text-balance">
            {a.title}
          </h1>
          <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.65] text-[#475569] max-w-[680px]">
            {a.subtitle}
          </p>

          <div className="mt-10 pt-8 border-t border-[#0E1629]/12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {a.facts.map((fact) => (
              <div key={fact.label}>
                <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                  {fact.label}
                </p>
                <p className="mt-1 font-display text-[17px] font-bold text-[#0E1629] tabular-nums">
                  {fact.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story + Brussels office image */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <h2 className="font-display text-[30px] sm:text-[38px] font-bold text-[#0E1629]">
              {a.storyTitle}
            </h2>
            <div className="space-y-4 text-[15px] sm:text-[16px] leading-[1.7] text-[#475569]">
              {a.storyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="pt-2 text-[13px] text-[#64748B]">
              <span>{COMPANY.registeredActivity[lang]}</span>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-[36px] overflow-hidden border border-[#0E1629]/10 bg-white">
              <SmartImage
                src={IMAGES.brusselsOffice}
                alt="Bureaux Innovatek à Bruxelles"
                className="w-full h-full object-cover"
                fallbackTitle="Innovatek SRL — Bruxelles"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & values */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="rounded-[36px] sm:rounded-[48px] bg-[#0E1629] text-white px-6 sm:px-12 lg:px-16 py-14 sm:py-16">
            <div className="max-w-[780px] space-y-4 mb-12">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#7CA0FF]">
                {a.missionTitle}
              </p>
              <h2 className="font-display text-[26px] sm:text-[34px] lg:text-[40px] font-bold leading-[1.2]">
                {a.missionText}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-white/15">
              {a.values.map((v) => (
                <div key={v.number} className="space-y-3">
                  <span className="font-display text-[20px] font-bold text-[#7CA0FF] tabular-nums">
                    {v.number}
                  </span>
                  <h3 className="font-display text-[20px] font-bold text-white">{v.title}</h3>
                  <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#CBD5E1]">
                    {v.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-display text-[30px] sm:text-[40px] font-bold text-[#0E1629]">
                {a.teamTitle}
              </h2>
              <p className="mt-2 text-[15px] sm:text-[16px] text-[#64748B]">{a.teamSubtitle}</p>
            </div>
            <p className="text-[12px] text-[#8D9BB5] max-w-[300px]">{a.teamNote}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {a.team.map((member, idx) => (
            <Reveal key={member.name + idx} delay={idx * 70}>
              <article className="card-interactive h-full rounded-[28px] border border-[#0E1629]/12 bg-white overflow-hidden flex flex-col">
                <div className="aspect-[4/5] bg-[#EEF2FF] overflow-hidden">
                  {member.image ? (
                    <SmartImage
                      src={member.image}
                      alt={member.role}
                      className="w-full h-full object-cover object-top"
                      fallbackTitle={member.name}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0E1629] via-[#16223D] to-[#0B1BFF]/85 flex flex-col justify-between p-6 text-white">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-white/70">
                        {member.focus}
                      </span>
                      <span className="font-display text-[48px] font-extrabold tracking-[-0.04em] text-white/90">
                        {member.initials}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6 flex-1 flex flex-col gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0B1BFF]">
                    {member.focus}
                  </span>
                  <h3 className="font-display text-[18px] font-bold text-[#0E1629]">
                    {member.name}
                  </h3>
                  <p className="text-[13px] font-medium text-[#64748B]">{member.role}</p>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#475569]">{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Method */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
        <Reveal>
          <div className="mb-10 max-w-[680px]">
            <h2 className="font-display text-[30px] sm:text-[40px] font-bold text-[#0E1629]">
              {a.methodTitle}
            </h2>
            <p className="mt-2 text-[16px] text-[#64748B]">{a.methodSubtitle}</p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {a.methodSteps.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 60}>
              <div className="h-full rounded-[28px] border border-[#0E1629]/12 bg-white p-7 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <span className="font-display text-[32px] font-bold text-[#0B1BFF] leading-none tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="font-display text-[20px] font-bold text-[#0E1629]">
                    {step.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#64748B]">
                    {step.description}
                  </p>
                </div>
                <p className="pt-4 border-t border-[#0E1629]/8 text-[12px] font-semibold text-[#0E1629]">
                  {step.output}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Modura synergy */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[36px] bg-[#0B1BFF] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-[680px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-white/75">
                {c.moduraBanner.kicker}
              </p>
              <h2 className="font-display text-[26px] sm:text-[34px] font-bold leading-tight">
                {c.moduraBanner.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-white/88">
                {c.moduraBanner.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <PillButton
                href={COMPANY.moduraUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="white"
              >
                {c.moduraBanner.cta}
              </PillButton>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-[12px] font-bold uppercase tracking-[0.06em] text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>{c.nav.contact}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
