import { ArrowUpRight, Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY, SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath } from '../types';
import { ContactForm } from '../components/ContactForm';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  lang: Lang;
  prefillEmail?: string;
  prefillService?: string;
  onNavigate: (path: RoutePath) => void;
}

export function ContactPage({
  lang,
  prefillEmail = '',
  prefillService = 'transport',
  onNavigate,
}: ContactPageProps) {
  const c = SITE_CONTENT[lang];
  const cp = c.contactPage;

  // OpenStreetMap embed centered on Avenue des Croix du Feu 221C, 1020 Bruxelles (Laeken / Neder-Over-Heembeek)
  const mapEmbedUrl =
    'https://www.openstreetmap.org/export/embed.html?bbox=4.354%2C50.884%2C4.394%2C50.902&layer=mapnik&marker=50.8926%2C4.3742';
  const mapExternalUrl =
    'https://www.openstreetmap.org/?mlat=50.8926&mlon=4.3742#map=16/50.8926/4.3742';

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-12">
        <div className="hero-atmosphere rounded-[36px] sm:rounded-[48px] px-6 sm:px-12 lg:px-16 py-12 sm:py-16">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B1BFF] mb-4">
            {COMPANY.legalName} · {COMPANY.postalCity}
          </p>
          <h1 className="font-display text-[36px] sm:text-[50px] lg:text-[60px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0E1629] text-balance">
            {cp.title}
          </h1>
          <p className="mt-5 text-[16px] sm:text-[18px] leading-[1.65] text-[#475569] max-w-[660px]">
            {cp.subtitle}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-7">
            <div className="rounded-[36px] border border-[#0E1629]/12 bg-white p-6 sm:p-10">
              <ContactForm
                lang={lang}
                prefillEmail={prefillEmail}
                prefillService={prefillService}
                idPrefix="page-contact"
              />
            </div>
          </Reveal>

          <Reveal delay={90} className="lg:col-span-5 space-y-6">
            <div className="rounded-[32px] border border-[#0E1629]/12 bg-white p-7 sm:p-9 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#0B1BFF]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#8D9BB5]">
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
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#8D9BB5]">
                    {c.contactSection.details.phoneLabel}
                  </p>
                  <p className="mt-1 text-[15px] font-semibold text-[#0E1629] tabular-nums">
                    {COMPANY.phonePlaceholder}
                  </p>
                </div>
              </div>

              <div className="h-px bg-[#0E1629]/8" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#0B1BFF]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#8D9BB5]">
                    {c.contactSection.details.emailLabel}
                  </p>
                  <a
                    href={`mailto:${COMPANY.emailPlaceholder}`}
                    className="mt-1 block text-[15px] font-semibold text-[#0E1629] hover:text-[#0B1BFF]"
                  >
                    {COMPANY.emailPlaceholder}
                  </a>
                </div>
              </div>

              <div className="h-px bg-[#0E1629]/8" />

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#EEF2FF] text-[#0B1BFF]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#8D9BB5]">
                    {c.contactSection.details.hoursLabel}
                  </p>
                  <p className="mt-1 text-[14px] font-semibold text-[#0E1629]">
                    {c.contactSection.details.hoursValue}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] bg-[#0E1629] text-white p-7 sm:p-9 space-y-4">
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-[#7CA0FF]" />
                <h2 className="font-display text-[18px] font-bold">{cp.legalSummaryTitle}</h2>
              </div>
              <div className="text-[13px] text-[#CBD5E1] space-y-1.5">
                <p>
                  <span className="text-white font-semibold">{COMPANY.legalName}</span> ·{' '}
                  <span className="tabular-nums">{COMPANY.vat}</span>
                </p>
                <p>{COMPANY.foundedDate}</p>
                <p>{COMPANY.registeredActivity[lang]}</p>
              </div>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/legal')}
                  className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#7CA0FF] hover:text-white cursor-pointer"
                >
                  {cp.legalLink}
                </button>
                <a
                  href={COMPANY.moduraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12px] font-bold uppercase tracking-[0.05em] text-white hover:text-[#7CA0FF]"
                >
                  <span>modura.be</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Embedded Brussels map */}
      <section className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[36px] border border-[#0E1629]/12 bg-white overflow-hidden">
            <div className="px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#0E1629]/10">
              <div>
                <h2 className="font-display text-[20px] font-bold text-[#0E1629]">
                  {cp.mapTitle}
                </h2>
                <p className="text-[13px] text-[#64748B]">{COMPANY.fullAddress}</p>
              </div>
              <a
                href={mapExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B1BFF] hover:text-[#0714CC]"
              >
                <span>{cp.mapDirections}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="h-[340px] sm:h-[400px] w-full bg-[#E2E8F0]">
              <iframe
                title={cp.mapTitle}
                src={mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
