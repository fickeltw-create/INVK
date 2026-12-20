import { useEffect, useState } from 'react';
import { Lang, RoutePath, ServiceSlug } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollProgressBar } from './components/ScrollEffects';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesOverviewPage } from './pages/ServicesOverviewPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { CasesPage } from './pages/CasesPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

const LANG_KEY = 'innovatek_lang';
const VALID_ROUTES: RoutePath[] = [
  '/',
  '/about',
  '/services',
  '/services/transport',
  '/services/it',
  '/services/real-estate',
  '/cases',
  '/insights',
  '/contact',
  '/legal',
  '/privacy',
  '/cookies',
];

function parseHashRoute(): RoutePath {
  const hash = window.location.hash.replace(/^#/, '');
  if (VALID_ROUTES.includes(hash as RoutePath)) {
    return hash as RoutePath;
  }
  return '/';
}

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'fr' || saved === 'nl' || saved === 'en') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'fr';
}

export default function App() {
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [route, setRoute] = useState<RoutePath>(parseHashRoute);
  const [capturedEmail, setCapturedEmail] = useState('');
  const [contactService, setContactService] = useState<ServiceSlug>('transport');

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (path: RoutePath) => {
    setRoute(path);
    const targetHash = path === '/' ? '' : `#${path}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash || window.location.pathname);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (route) {
      case '/about':
        return <AboutPage lang={lang} onNavigate={navigate} />;
      case '/services':
        return <ServicesOverviewPage lang={lang} onNavigate={navigate} />;
      case '/services/transport':
        return (
          <ServiceDetailPage
            lang={lang}
            slug="transport"
            onNavigate={navigate}
            onSelectServiceForContact={setContactService}
          />
        );
      case '/services/it':
        return (
          <ServiceDetailPage
            lang={lang}
            slug="it"
            onNavigate={navigate}
            onSelectServiceForContact={setContactService}
          />
        );
      case '/services/real-estate':
        return (
          <ServiceDetailPage
            lang={lang}
            slug="real-estate"
            onNavigate={navigate}
            onSelectServiceForContact={setContactService}
          />
        );
      case '/cases':
        return <CasesPage lang={lang} onNavigate={navigate} />;
      case '/insights':
        return <InsightsPage lang={lang} onNavigate={navigate} />;
      case '/contact':
        return (
          <ContactPage
            lang={lang}
            prefillEmail={capturedEmail}
            prefillService={contactService}
            onNavigate={navigate}
          />
        );
      case '/legal':
        return <LegalPage lang={lang} mode="legal" onNavigate={navigate} />;
      case '/privacy':
        return <LegalPage lang={lang} mode="privacy" onNavigate={navigate} />;
      case '/cookies':
        return <LegalPage lang={lang} mode="cookies" onNavigate={navigate} />;
      case '/':
      default:
        return (
          <HomePage
            lang={lang}
            onNavigate={navigate}
            onCaptureHeroEmail={setCapturedEmail}
            capturedEmail={capturedEmail}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0E1629]">
      <ScrollProgressBar />
      <Header
        lang={lang}
        route={route}
        onNavigate={navigate}
        onChangeLang={setLang}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer lang={lang} onNavigate={navigate} onChangeLang={setLang} />
    </div>
  );
}
