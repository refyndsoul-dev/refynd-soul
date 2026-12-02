import {useEffect} from 'react';
import {SITE_CONFIG} from '../config/site';
import type {TranslationCopy} from '../i18n/translations';
import type {LegalDoc} from '../types';

interface LegalModalProps {
  doc: LegalDoc;
  copy: TranslationCopy['legal'];
  onClose: () => void;
}

export function LegalModal({doc, copy, onClose}: LegalModalProps) {
  useEffect(() => {
    if (!doc) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-paper border border-ink/15 rounded-[12px] max-w-[640px] w-full max-h-[85vh] overflow-y-auto p-[clamp(22px,3vw,34px)] shadow-lg"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-ink/12">
          <div>
            <span className="block text-[12px] font-bold tracking-[0.16em] uppercase text-teal mb-1">
              {copy.kicker}
            </span>
            <h2 id="legal-modal-title" className="text-[24px]">
              {doc === 'imprint' ? copy.imprintTitle : copy.privacyTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-[6px] border border-ink/15 bg-paper hover:bg-teal/[0.06] text-ink text-[15px] font-bold cursor-pointer transition-colors duration-150 px-3"
          >
            {copy.close}
          </button>
        </div>

        {doc === 'imprint' ? (
          <div className="pt-5 space-y-4 text-[16px] text-ink/75">
            <p className="m-0">
              <strong className="text-ink">{copy.imprintLines.brand}</strong>
              <br />
              {copy.imprintLines.city}
            </p>
            <p className="m-0">
              <strong className="text-ink">{copy.imprintLines.contactHeading}</strong>
              <br />
              {copy.imprintLines.emailLabel}:{' '}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-teal hover:text-teal-dark underline underline-offset-[3px]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </p>
            <p className="m-0">
              <strong className="text-ink">{copy.imprintLines.locationHeading}</strong>
              <br />
              {copy.imprintLines.locationValue}
            </p>
          </div>
        ) : (
          <div className="pt-5 space-y-4 text-[16px] text-ink/75">
            {copy.privacySections.map((section) => (
              <p key={section.heading} className="m-0">
                <strong className="text-ink">{section.heading}</strong>
                <br />
                {section.body}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
