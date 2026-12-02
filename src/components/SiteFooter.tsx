import {SITE_CONFIG} from '../config/site';
import type {TranslationCopy} from '../i18n/translations';
import type {LegalDoc, PageRoute} from '../types';

interface SiteFooterProps {
  navCopy: TranslationCopy['nav'];
  footerCopy: TranslationCopy['footer'];
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenLegal: (doc: Exclude<LegalDoc, null>) => void;
}

export function SiteFooter({
  navCopy,
  footerCopy,
  onNavigate,
  onOpenLegal,
}: SiteFooterProps) {
  return (
    <footer className="bg-paper border-t border-ink/12">
      <div className="wrap-container flex flex-wrap gap-[18px] items-center justify-between py-[30px] max-[640px]:flex-col max-[640px]:items-start max-[640px]:gap-[14px] max-[640px]:py-[26px]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          className="flex flex-wrap items-center gap-[10px] no-underline text-ink hover:text-ink"
        >
          <img
            src="/assets/aistudio/logo-mark_ca4928d5.jpg"
            alt=""
            referrerPolicy="no-referrer"
            className="block w-[46px] max-[640px]:w-[38px] h-auto mix-blend-multiply"
          />
          <b className="text-[21px] max-[640px]:text-[19px] font-bold tracking-[-0.01em] text-teal whitespace-nowrap">
            {SITE_CONFIG.brandName}
          </b>
          <span className="text-ink/75 text-[15px] ml-[6px]">{footerCopy.tagline}</span>
        </a>

        <nav
          aria-label={footerCopy.footerNavAriaLabel}
          className="flex flex-wrap gap-[18px] max-[640px]:gap-x-[18px] max-[640px]:gap-y-[14px]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="text-ink hover:text-teal no-underline text-[15px] transition-colors duration-150"
          >
            {navCopy.home}
          </a>
          <a
            href="/experience"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('experience');
            }}
            className="text-ink hover:text-teal no-underline text-[15px] transition-colors duration-150"
          >
            {navCopy.experience}
          </a>
          <a
            href="/experience#request"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('experience', 'request');
            }}
            className="text-ink hover:text-teal no-underline text-[15px] transition-colors duration-150"
          >
            {navCopy.cta}
          </a>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-ink hover:text-teal no-underline text-[15px] transition-colors duration-150"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </nav>
      </div>

      <div className="wrap-container pb-8 text-[14px] text-ink/75">
        <p className="m-0">
          © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName} ·{' '}
          <a
            href="/impressum"
            onClick={(e) => {
              e.preventDefault();
              onOpenLegal('imprint');
            }}
            className="text-ink hover:text-teal underline underline-offset-[3px]"
          >
            {footerCopy.imprint}
          </a>{' '}
          ·{' '}
          <a
            href="/datenschutz"
            onClick={(e) => {
              e.preventDefault();
              onOpenLegal('privacy');
            }}
            className="text-ink hover:text-teal underline underline-offset-[3px]"
          >
            {footerCopy.privacy}
          </a>{' '}
          · {footerCopy.location}
        </p>
      </div>
    </footer>
  );
}
