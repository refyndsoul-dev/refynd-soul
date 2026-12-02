import {SITE_CONFIG} from '../config/site';
import {usePlaceRequestForm} from '../hooks/usePlaceRequestForm';
import type {TranslationCopy} from '../i18n/translations';
import {CheckIcon} from './Icons';

interface RequestFormProps {
  copy: TranslationCopy['form'];
}

export function RequestForm({copy}: RequestFormProps) {
  const {fields, setters, submitting, error, submitted, handleSubmit, handleReset} =
    usePlaceRequestForm(copy);

  if (submitted) {
    const summaryWhen = copy.whenOptions[submitted.whenIdx] ?? copy.whenOptions[0];
    const summaryWho = copy.whoOptions[submitted.whoIdx] ?? copy.whoOptions[0];

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-teal/[0.06] rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5 flex flex-col gap-4"
      >
        <div className="flex items-start gap-3">
          <CheckIcon className="shrink-0 mt-1" />
          <div>
            <h3>
              {copy.successTitle} {submitted.name}.
            </h3>
            <p className="text-ink/75 mt-2 mb-0">
              {copy.successBodyPrefix} <strong>{submitted.email}</strong> {copy.successBodySuffix}
            </p>
          </div>
        </div>

        <dl className="m-0 pt-4 border-t border-teal/15 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[15px]">
          <div>
            <dt className="text-[12px] font-bold uppercase tracking-[0.08em] text-teal">
              {copy.summaryWhen}
            </dt>
            <dd className="m-0 font-bold text-ink">{summaryWhen}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-bold uppercase tracking-[0.08em] text-teal">
              {copy.summaryWho}
            </dt>
            <dd className="m-0 font-bold text-ink">{summaryWho}</dd>
          </div>
          <div>
            <dt className="text-[12px] font-bold uppercase tracking-[0.08em] text-teal">
              {copy.summaryRef}
            </dt>
            <dd className="m-0 font-bold text-ink tabular-nums">{submitted.referenceId}</dd>
          </div>
        </dl>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center min-h-[44px] px-5 py-[10px] rounded-[6px] border-2 border-teal text-teal hover:bg-teal hover:text-paper bg-transparent text-[15px] font-bold cursor-pointer transition-colors duration-180"
          >
            {copy.sendAnother}
          </button>
          <p className="text-ink/75 text-[14.5px] m-0">
            {copy.questionsLabel}{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-teal hover:text-teal-dark"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex flex-col gap-[15px] bg-teal/[0.06] rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="rq-website">{copy.honeypotLabel}</label>
        <input
          id="rq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(e) => setters.setWebsite(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-[6px]">
        <label htmlFor="rq-name" className="text-[15px] font-bold">
          {copy.nameLabel}
        </label>
        <input
          id="rq-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={SITE_CONFIG.maxFieldLengths.name}
          value={fields.name}
          onChange={(e) => setters.setName(e.target.value)}
          placeholder={copy.namePlaceholder}
          className="font-sans text-[16px] px-[14px] py-3 min-h-[48px] border border-ink/20 rounded-[6px] bg-paper text-ink focus:border-teal focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-[6px]">
        <label htmlFor="rq-email" className="text-[15px] font-bold">
          {copy.emailLabel}
        </label>
        <input
          id="rq-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={SITE_CONFIG.maxFieldLengths.email}
          value={fields.email}
          onChange={(e) => setters.setEmail(e.target.value)}
          placeholder={copy.emailPlaceholder}
          className="font-sans text-[16px] px-[14px] py-3 min-h-[48px] border border-ink/20 rounded-[6px] bg-paper text-ink focus:border-teal focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-[15px]">
        <div className="flex flex-col gap-[6px] flex-[1_1_200px] min-w-0">
          <label htmlFor="rq-when" className="text-[15px] font-bold">
            {copy.whenLabel}
          </label>
          <select
            id="rq-when"
            name="when"
            value={fields.whenIdx}
            onChange={(e) => setters.setWhenIdx(Number(e.target.value))}
            className="font-sans text-[16px] px-[14px] py-3 min-h-[48px] border border-ink/20 rounded-[6px] bg-paper text-ink focus:border-teal focus:outline-none"
          >
            {copy.whenOptions.map((opt, idx) => (
              <option key={opt} value={idx}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-[6px] flex-[1_1_200px] min-w-0">
          <label htmlFor="rq-who" className="text-[15px] font-bold">
            {copy.whoLabel}
          </label>
          <select
            id="rq-who"
            name="who"
            value={fields.whoIdx}
            onChange={(e) => setters.setWhoIdx(Number(e.target.value))}
            className="font-sans text-[16px] px-[14px] py-3 min-h-[48px] border border-ink/20 rounded-[6px] bg-paper text-ink focus:border-teal focus:outline-none"
          >
            {copy.whoOptions.map((opt, idx) => (
              <option key={opt} value={idx}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-[6px]">
        <label htmlFor="rq-note" className="text-[15px] font-bold">
          {copy.noteLabel}
        </label>
        <textarea
          id="rq-note"
          name="note"
          rows={3}
          maxLength={SITE_CONFIG.maxFieldLengths.note}
          value={fields.note}
          onChange={(e) => setters.setNote(e.target.value)}
          placeholder={copy.notePlaceholder}
          className="font-sans text-[16px] px-[14px] py-3 min-h-[92px] resize-y border border-ink/20 rounded-[6px] bg-paper text-ink focus:border-teal focus:outline-none"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="m-0 px-3 py-2 rounded-[6px] bg-yellow text-ink text-[15px] font-bold"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center min-h-[52px] px-[30px] py-[14px] rounded-[6px] border-2 border-transparent bg-teal hover:bg-teal-dark disabled:opacity-60 text-paper text-[17px] font-bold cursor-pointer transition-colors duration-180"
      >
        {submitting ? copy.submitSending : copy.submitIdle}
      </button>

      <p className="text-ink/75 text-[14.5px] m-0">
        {copy.orEmailPrefix}{' '}
        <a
          href={`mailto:${SITE_CONFIG.contactEmail}`}
          className="text-teal hover:text-teal-dark underline underline-offset-[3px]"
        >
          {SITE_CONFIG.contactEmail}
        </a>
        .
      </p>
    </form>
  );
}
