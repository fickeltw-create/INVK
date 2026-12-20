import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { COMPANY, SITE_CONTENT } from '../data/siteData';
import { Lang, RoutePath } from '../types';
import { PillButton } from '../components/Reveal';

interface LegalPageProps {
  lang: Lang;
  mode: 'legal' | 'privacy' | 'cookies';
  onNavigate: (path: RoutePath) => void;
}

const COOKIE_STORAGE_KEY = 'innovatek_cookie_prefs';

export function LegalPage({ lang, mode, onNavigate }: LegalPageProps) {
  const lp = SITE_CONTENT[lang].legalPages;

  const [prefs, setPrefs] = useState<{ language: boolean; analytics: boolean }>(() => {
    try {
      const raw = localStorage.getItem(COOKIE_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore storage errors
    }
    return { language: true, analytics: false };
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const savePrefs = () => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage errors
    }
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3200);
  };

  const title =
    mode === 'legal' ? lp.legalTitle : mode === 'privacy' ? lp.privacyTitle : lp.cookiesTitle;

  const tabs: { key: 'legal' | 'privacy' | 'cookies'; path: RoutePath; label: string }[] = [
    { key: 'legal', path: '/legal', label: lp.tabs.legal },
    { key: 'privacy', path: '/privacy', label: lp.tabs.privacy },
    { key: 'cookies', path: '/cookies', label: lp.tabs.cookies },
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-24">
      <section className="mx-auto max-w-[960px] px-5 sm:px-8">
        <div className="hero-atmosphere rounded-[36px] px-6 sm:px-12 py-12 mb-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0B1BFF] mb-3">
            {COMPANY.legalName} · {COMPANY.vat}
          </p>
          <h1 className="font-display text-[32px] sm:text-[46px] font-bold leading-[1.1] text-[#0E1629]">
            {title}
          </h1>
          <p className="mt-3 text-[13px] text-[#64748B]">{lp.updatedLabel}</p>

          <div className="mt-7 inline-flex flex-wrap items-center gap-1.5 rounded-full bg-white p-1.5 border border-[#0E1629]/10">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => onNavigate(tab.path)}
                className={`px-4 py-2 rounded-full text-[12px] font-bold uppercase tracking-[0.05em] transition-colors cursor-pointer ${
                  mode === tab.key
                    ? 'bg-[#0E1629] text-white'
                    : 'text-[#64748B] hover:text-[#0E1629]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[36px] border border-[#0E1629]/12 bg-white p-7 sm:p-12 space-y-10">
          {mode === 'legal' &&
            lp.legalBlocks.map((block) => (
              <section key={block.heading} className="space-y-3">
                <h2 className="font-display text-[22px] font-bold text-[#0E1629]">
                  {block.heading}
                </h2>
                <ul className="space-y-2 text-[15px] leading-relaxed text-[#475569]">
                  {block.content.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </section>
            ))}

          {mode === 'privacy' &&
            lp.privacyBlocks.map((block) => (
              <section key={block.heading} className="space-y-3">
                <h2 className="font-display text-[22px] font-bold text-[#0E1629]">
                  {block.heading}
                </h2>
                <ul className="space-y-2 text-[15px] leading-relaxed text-[#475569]">
                  {block.content.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </section>
            ))}

          {mode === 'cookies' && (
            <div className="space-y-6">
              <p className="text-[15px] leading-relaxed text-[#475569]">{lp.cookieIntro}</p>

              <div className="divide-y divide-[#0E1629]/10 border-t border-b border-[#0E1629]/10">
                <div className="py-5 flex items-start justify-between gap-6">
                  <div>
                    <h2 className="font-display text-[18px] font-bold text-[#0E1629]">
                      {lp.cookieEssentialTitle}
                    </h2>
                    <p className="mt-1 text-[14px] text-[#64748B]">{lp.cookieEssentialDesc}</p>
                  </div>
                  <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#0B1BFF] shrink-0 pt-1">
                    {lp.cookieAlwaysOn}
                  </span>
                </div>

                <label className="py-5 flex items-start justify-between gap-6 cursor-pointer">
                  <div>
                    <h2 className="font-display text-[18px] font-bold text-[#0E1629]">
                      {lp.cookiePrefTitle}
                    </h2>
                    <p className="mt-1 text-[14px] text-[#64748B]">{lp.cookiePrefDesc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.language}
                    onChange={(e) => setPrefs((p) => ({ ...p, language: e.target.checked }))}
                    className="mt-1.5 h-5 w-5 accent-[#0B1BFF] shrink-0"
                  />
                </label>

                <label className="py-5 flex items-start justify-between gap-6 cursor-pointer">
                  <div>
                    <h2 className="font-display text-[18px] font-bold text-[#0E1629]">
                      {lp.cookieAnalyticsTitle}
                    </h2>
                    <p className="mt-1 text-[14px] text-[#64748B]">{lp.cookieAnalyticsDesc}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={prefs.analytics}
                    onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                    className="mt-1.5 h-5 w-5 accent-[#0B1BFF] shrink-0"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <PillButton variant="primary" onClick={savePrefs}>
                  {lp.cookieSave}
                </PillButton>
                {savedNotice && (
                  <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0B1BFF]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{lp.cookieSaved}</span>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
