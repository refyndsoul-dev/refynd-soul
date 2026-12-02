import {ExperiencePage} from './components/ExperiencePage';
import {HomePage} from './components/HomePage';
import {LegalModal} from './components/LegalModal';
import {SiteFooter} from './components/SiteFooter';
import {SiteHeader} from './components/SiteHeader';
import {useAppRouter} from './hooks/useAppRouter';
import {useLanguage} from './hooks/useLanguage';
import {TRANSLATIONS} from './i18n/translations';

export default function App() {
  const {language, changeLanguage} = useLanguage();
  const {route, navigate, openLegal, closeLegal} = useAppRouter(language);
  const copy = TRANSLATIONS[language];

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <SiteHeader
        currentPage={route.page}
        language={language}
        copy={copy.nav}
        onNavigate={navigate}
        onChangeLanguage={changeLanguage}
      />

      <div className="flex-1">
        {route.page === 'home' ? (
          <HomePage copy={copy} onNavigate={navigate} />
        ) : (
          <ExperiencePage copy={copy} />
        )}
      </div>

      <SiteFooter
        navCopy={copy.nav}
        footerCopy={copy.footer}
        onNavigate={navigate}
        onOpenLegal={openLegal}
      />

      <LegalModal doc={route.legal} copy={copy.legal} onClose={closeLegal} />
    </div>
  );
}
