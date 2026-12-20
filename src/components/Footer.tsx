import { ArrowUpRight } from 'lucide-react';
import { COMPANY, SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath } from '../types';

interface FooterProps {
  lang: Lang;
  onNavigate: (path: RoutePath) => void;
  onChangeLang: (lang: Lang) => void;
}

export function Footer({ lang, onNavigate, onChangeLang }: FooterProps) {
  const content = SITE_CONTENT[lang];
  const langs: Lang[] = ['fr', 'nl', 'en'];

  return (
    <footer className="bg-[#0E1629] text-white pt-16 pb-10">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-white/12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="font-display text-[28px] font-extrabold tracking-[-0.03em] text-white cursor-pointer"
            >
              Innovatek<span className="text-[#0B1BFF]">.</span>
            </button>
            <p className="text-[14px] leading-relaxed text-[#CBD5E1] max-w-[340px]">
              {content.footer.tagline}
            </p>
            <div className="pt-1 text-[13px] text-[#94A3B8] space-y-1">
              <p className="font-semibold text-white">{COMPANY.legalName}</p>
              <p>
                {COMPANY.street}, {COMPANY.postalCity}, {COMPANY.country[lang]}
              </p>
              <p className="tabular-nums">{COMPANY.vat}</p>
            </div>
          </div>

          {/* Services column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-[#8D9BB5]">
              {content.footer.servicesHeading}
            </h3>
            <ul className="space-y-3 text-[14px]">
              {content.services.map((svc) => (
                <li key={svc.slug}>
                  <button
                    type="button"
                    onClick={() => onNavigate(svc.path)}
                    className="text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href={COMPANY.moduraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#7CA0FF] hover:text-white transition-colors font-semibold"
                >
                  <span>{content.footer.moduraLink}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Company column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-[#8D9BB5]">
              {content.footer.companyHeading}
            </h3>
            <ul className="space-y-3 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  {content.nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/cases')}
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  {content.nav.cases}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/insights')}
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  {content.nav.insights}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  {content.nav.contact}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & language column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-[13px] font-bold uppercase tracking-[0.08em] text-[#8D9BB5]">
              {content.footer.contactHeading}
            </h3>
            <div className="space-y-2 text-[14px] text-white/85">
              <p>
                <a
                  href={`mailto:${COMPANY.emailPlaceholder}`}
                  className="hover:text-white transition-colors"
                >
                  {COMPANY.emailPlaceholder}
                </a>
              </p>
              <p className="tabular-nums">{COMPANY.phonePlaceholder}</p>
            </div>

            <div className="pt-3">
              <span className="block text-[12px] text-[#8D9BB5] mb-2">
                {content.footer.languageLabel}
              </span>
              <div className="inline-flex items-center gap-1 rounded-full border border-white/15 p-1">
                {langs.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={lang === code}
                    className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.05em] transition-colors cursor-pointer ${
                      lang === code
                        ? 'bg-[#0B1BFF] text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="pt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[12px] text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName}. {content.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('/legal')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {content.footer.legalLink}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {content.footer.privacyLink}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/cookies')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              {content.footer.cookiesLink}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
