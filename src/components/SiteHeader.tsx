import {SITE_CONFIG} from '../config/site';
import type {Language, TranslationCopy} from '../i18n/translations';
import type {PageRoute} from '../types';
import {LanguageSwitcher} from './LanguageSwitcher';

interface SiteHeaderProps {
  currentPage: PageRoute;
  language: Language;
  copy: TranslationCopy['nav'];
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onChangeLanguage: (lang: Language) => void;
}

export function SiteHeader({
  currentPage,
  language,
  copy,
  onNavigate,
  onChangeLanguage,
}: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-20 bg-paper/95 border-b border-ink/12 backdrop-blur-sm">
      <div className="wrap-container flex flex-wrap items-center justify-between gap-x-[22px] gap-y-[10px] py-[10px] max-[640px]:py-[8px] max-[640px]:gap-x-3 max-[640px]:gap-y-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex items-center gap-[10px] no-underline text-ink hover:text-ink shrink-0"
        >
          <img
            src="/assets/aistudio/logo-mark_ca4928d5.jpg"
            alt={SITE_CONFIG.brandName}
            referrerPolicy="no-referrer"
            className="block w-[46px] max-[640px]:w-[36px] h-auto mix-blend-multiply shrink-0"
          />
          <b className="text-[21px] max-[640px]:text-[18px] max-[400px]:text-[17px] font-bold tracking-[-0.01em] text-teal whitespace-nowrap">
            {SITE_CONFIG.brandName}
          </b>
        </a>

        <nav
          aria-label={copy.mainAriaLabel}
          className="flex flex-wrap items-center gap-[clamp(14px,2.2vw,26px)] max-[640px]:order-3 max-[640px]:w-full max-[640px]:justify-between max-[640px]:gap-[14px] max-[640px]:pt-[6px] max-[640px]:border-t max-[640px]:border-ink/12"
        >
          <div className="flex items-center gap-[clamp(14px,2.2vw,26px)]">
            <a
              href="/"
              aria-current={currentPage === 'home' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className={`no-underline text-[16px] max-[400px]:text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                currentPage === 'home'
                  ? 'text-teal font-bold'
                  : 'text-ink hover:text-teal'
              }`}
            >
              {copy.home}
            </a>
            <a
              href="/experience"
              aria-current={currentPage === 'experience' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('experience');
              }}
              className={`no-underline text-[16px] max-[400px]:text-[15px] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                currentPage === 'experience'
                  ? 'text-teal font-bold'
                  : 'text-ink hover:text-teal'
              }`}
            >
              {copy.experience}
            </a>
          </div>

          <LanguageSwitcher
            language={language}
            copy={copy}
            onChangeLanguage={onChangeLanguage}
            className="hidden max-[640px]:inline-flex"
          />
        </nav>

        <div className="flex items-center gap-3 shrink-0 max-[640px]:order-2">
          <LanguageSwitcher
            language={language}
            copy={copy}
            onChangeLanguage={onChangeLanguage}
            className="inline-flex max-[640px]:hidden"
          />

          <a
            href="/experience#request"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('experience', 'request');
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-5 max-[640px]:px-4 py-[10px] rounded-[6px] border-2 border-transparent bg-teal hover:bg-teal-dark text-paper hover:text-paper text-[15px] font-bold no-underline whitespace-nowrap shrink-0 transition-colors duration-180"
          >
            {copy.cta}
          </a>
        </div>
      </div>
    </header>
  );
}
