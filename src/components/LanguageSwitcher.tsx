import type {Language, TranslationCopy} from '../i18n/translations';
import {EnglishFlagIcon, GermanFlagIcon} from './Icons';

interface LanguageSwitcherProps {
  language: Language;
  copy: TranslationCopy['nav'];
  onChangeLanguage: (lang: Language) => void;
  className?: string;
}

export function LanguageSwitcher({
  language,
  copy,
  onChangeLanguage,
  className = '',
}: LanguageSwitcherProps) {
  return (
    <div
      role="group"
      aria-label={copy.languageLabel}
      className={`items-center gap-1 p-1 rounded-[6px] bg-teal/[0.06] border border-ink/12 shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => onChangeLanguage('de')}
        aria-pressed={language === 'de'}
        aria-label={copy.switchToGerman}
        title={copy.switchToGerman}
        className={`inline-flex items-center justify-center min-h-[36px] min-w-[40px] px-2 py-1 rounded-[4px] shrink-0 cursor-pointer transition-all duration-150 ${
          language === 'de'
            ? 'bg-paper border border-teal/50 shadow-[0_1px_2px_rgba(19,18,18,0.08)]'
            : 'bg-transparent border border-transparent opacity-65 hover:opacity-100'
        }`}
      >
        <GermanFlagIcon className="w-[22px] h-[15px] rounded-[2px] shrink-0" />
        <span className="sr-only">{copy.switchToGerman}</span>
      </button>
      <button
        type="button"
        onClick={() => onChangeLanguage('en')}
        aria-pressed={language === 'en'}
        aria-label={copy.switchToEnglish}
        title={copy.switchToEnglish}
        className={`inline-flex items-center justify-center min-h-[36px] min-w-[40px] px-2 py-1 rounded-[4px] shrink-0 cursor-pointer transition-all duration-150 ${
          language === 'en'
            ? 'bg-paper border border-teal/50 shadow-[0_1px_2px_rgba(19,18,18,0.08)]'
            : 'bg-transparent border border-transparent opacity-65 hover:opacity-100'
        }`}
      >
        <EnglishFlagIcon className="w-[22px] h-[15px] rounded-[2px] shrink-0" />
        <span className="sr-only">{copy.switchToEnglish}</span>
      </button>
    </div>
  );
}
