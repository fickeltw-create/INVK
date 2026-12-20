import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { COMPANY, SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath } from '../types';

interface HeaderProps {
  lang: Lang;
  route: RoutePath;
  onNavigate: (path: RoutePath) => void;
  onChangeLang: (lang: Lang) => void;
}

const LANGS: { code: Lang; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'nl', label: 'NL' },
  { code: 'en', label: 'EN' },
];

export function Header({ lang, route, onNavigate, onChangeLang }: HeaderProps) {
  const content = SITE_CONTENT[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const go = (path: RoutePath) => {
    setMobileOpen(false);
    setServicesOpen(false);
    onNavigate(path);
  };

  const isServicesActive = route.startsWith('/services');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#F8FAFC]/95 backdrop-blur-md border-b border-[#0E1629]/8 shadow-[0_8px_24px_-18px_rgba(14,22,41,0.18)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-5 py-4 sm:px-8">
        {/* Zone 1: Single clean wordmark */}
        <button
          type="button"
          onClick={() => go('/')}
          className="font-display text-[20px] sm:text-[22px] font-extrabold tracking-[-0.03em] text-[#0E1629] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0B1BFF]"
        >
          Innovatek<span className="text-[#0B1BFF]">.</span>
        </button>

        {/* Zone 2: Clean single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[13px] font-semibold text-[#0E1629]/80"
        >
          <button
            type="button"
            onClick={() => go('/')}
            data-active={route === '/'}
            className="nav-link-underline whitespace-nowrap shrink-0 hover:text-[#0B1BFF] transition-colors cursor-pointer"
          >
            {content.nav.home}
          </button>

          <button
            type="button"
            onClick={() => go('/about')}
            data-active={route === '/about'}
            className="nav-link-underline whitespace-nowrap shrink-0 hover:text-[#0B1BFF] transition-colors cursor-pointer"
          >
            {content.nav.about}
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              data-active={isServicesActive}
              className="nav-link-underline inline-flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#0B1BFF] transition-colors cursor-pointer"
            >
              <span>{content.nav.services}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180 text-[#0B1BFF]' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-4 w-[280px] rounded-[24px] bg-white border border-[#0E1629]/10 p-2 shadow-[0_24px_50px_-20px_rgba(14,22,41,0.22)]">
                <button
                  type="button"
                  onClick={() => go('/services')}
                  className="w-full text-left px-4 py-2.5 rounded-[16px] text-[12px] font-bold uppercase tracking-[0.06em] text-[#8D9BB5] hover:bg-[#F1F5F9] hover:text-[#0E1629] transition-colors cursor-pointer"
                >
                  {content.servicesOverview.backToAll}
                </button>
                <div className="my-1 h-px bg-[#0E1629]/8" />
                {content.services.map((svc) => (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => go(svc.path)}
                    className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-[16px] text-left transition-colors cursor-pointer ${
                      route === svc.path
                        ? 'bg-[#EEF2FF] text-[#0B1BFF]'
                        : 'text-[#0E1629] hover:bg-[#F8FAFC] hover:text-[#0B1BFF]'
                    }`}
                  >
                    <div>
                      <span className="block text-[13px] font-semibold">{svc.title}</span>
                    </div>
                    <span className="font-display text-[11px] font-bold text-[#0B1BFF] tabular-nums">
                      {svc.number}
                    </span>
                  </button>
                ))}
                <div className="my-1 h-px bg-[#0E1629]/8" />
                <a
                  href={COMPANY.moduraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 px-4 py-3 rounded-[16px] text-[13px] font-semibold text-[#0E1629] hover:bg-[#EEF2FF] hover:text-[#0B1BFF] transition-colors"
                >
                  <span>Modura (modura.be)</span>
                  <ArrowUpRight className="h-4 w-4 text-[#0B1BFF]" />
                </a>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => go('/cases')}
            data-active={route === '/cases'}
            className="nav-link-underline whitespace-nowrap shrink-0 hover:text-[#0B1BFF] transition-colors cursor-pointer"
          >
            {content.nav.cases}
          </button>

          <button
            type="button"
            onClick={() => go('/insights')}
            data-active={route === '/insights'}
            className="nav-link-underline whitespace-nowrap shrink-0 hover:text-[#0B1BFF] transition-colors cursor-pointer"
          >
            {content.nav.insights}
          </button>

          <a
            href={COMPANY.moduraUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-[#0B1BFF] hover:text-[#0714CC] transition-colors"
          >
            <span>{content.nav.modura}</span>
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.25]" />
          </a>
        </nav>

        {/* Zone 3: Language switcher + primary CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={content.footer.languageLabel}
            className="flex items-center rounded-full bg-white/85 border border-[#0E1629]/10 p-0.5"
          >
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => onChangeLang(item.code)}
                aria-pressed={lang === item.code}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-[0.04em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === item.code
                    ? 'bg-[#0E1629] text-white'
                    : 'text-[#64748B] hover:text-[#0E1629]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go('/contact')}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B1BFF] pl-5 pr-1.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.06em] text-white hover:bg-[#0714CC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{content.nav.contact}</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B1BFF]">
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
            </span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <div className="flex items-center rounded-full bg-white/90 border border-[#0E1629]/10 p-0.5">
            {LANGS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => onChangeLang(item.code)}
                className={`px-2 py-1 rounded-full text-[10px] font-bold transition-colors ${
                  lang === item.code ? 'bg-[#0E1629] text-white' : 'text-[#64748B]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-[#0E1629]/12 text-[#0E1629]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0E1629]/10 bg-[#F8FAFC] shadow-[0_24px_48px_-24px_rgba(14,22,41,0.28)]">
          <nav className="mx-auto max-w-[1280px] px-5 py-6 flex flex-col gap-1">
            {[
              { path: '/' as RoutePath, label: content.nav.home },
              { path: '/about' as RoutePath, label: content.nav.about },
              { path: '/services' as RoutePath, label: content.nav.services },
              { path: '/cases' as RoutePath, label: content.nav.cases },
              { path: '/insights' as RoutePath, label: content.nav.insights },
            ].map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => go(item.path)}
                className={`min-h-[44px] flex items-center justify-between px-4 rounded-2xl text-left font-display text-[19px] font-bold transition-colors ${
                  route === item.path
                    ? 'bg-[#EEF2FF] text-[#0B1BFF]'
                    : 'text-[#0E1629] hover:bg-white'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}

            <div className="pl-4 py-2 flex flex-col gap-1">
              {content.services.map((svc) => (
                <button
                  key={svc.slug}
                  type="button"
                  onClick={() => go(svc.path)}
                  className="min-h-[40px] flex items-center justify-between px-4 rounded-xl text-left text-[14px] font-medium text-[#64748B] hover:text-[#0B1BFF] hover:bg-white"
                >
                  <span>{svc.title}</span>
                  <span className="font-display text-[11px] font-bold text-[#0B1BFF]">
                    {svc.number}
                  </span>
                </button>
              ))}
            </div>

            <a
              href={COMPANY.moduraUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex items-center justify-between px-4 rounded-2xl text-[15px] font-semibold text-[#0B1BFF] bg-[#EEF2FF]/70 mt-1"
            >
              <span>Modura — modura.be</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => go('/contact')}
              className="mt-4 min-h-[48px] flex items-center justify-between rounded-full bg-[#0B1BFF] pl-6 pr-2 py-2 text-[13px] font-bold uppercase tracking-[0.06em] text-white"
            >
              <span>{content.nav.contact}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B1BFF]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
