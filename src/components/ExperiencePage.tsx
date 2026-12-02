import type {TranslationCopy} from '../i18n/translations';
import {
  CheckIcon,
  ReconnectStageIcon,
  RediscoverStageIcon,
  ResetStageIcon,
} from './Icons';
import {LogoImage} from './LogoImage';
import {RequestForm} from './RequestForm';

interface ExperiencePageProps {
  copy: TranslationCopy;
}

const STAGE_ICONS = [ResetStageIcon, ReconnectStageIcon, RediscoverStageIcon];

export function ExperiencePage({copy}: ExperiencePageProps) {
  const {experiencePage, form} = copy;

  return (
    <main>
      {/* INTRO */}
      <section className="bg-teal/[0.06] border-b border-teal/15">
        <div className="wrap-container py-[clamp(40px,6vw,76px)] max-[640px]:pt-[30px] max-[640px]:pb-[34px] flex flex-wrap gap-[clamp(22px,4vw,48px)] items-center">
          <div className="flex-[999_1_420px] min-w-0">
            <span className="block mb-[14px] text-[13px] font-bold tracking-[0.18em] uppercase text-teal">
              {experiencePage.kicker}
            </span>
            <h1 className="max-w-[16ch]">{experiencePage.title}</h1>
            <p className="text-[clamp(18px,2vw,21px)] leading-[1.6] mt-[18px] mb-0 max-w-[54ch] max-[640px]:max-w-none">
              {experiencePage.lede}
            </p>
          </div>
          <div className="flex-[0_1_190px] min-w-0 text-center max-[860px]:order-[-1] max-[860px]:text-left max-[860px]:basis-full">
            <LogoImage
              src="/assets/aistudio/logo_7140a9a3.jpg"
              alt={experiencePage.logoAlt}
              className="w-full max-w-[200px] max-[860px]:max-w-[160px] h-auto mix-blend-multiply inline-block"
            />
          </div>
        </div>
      </section>

      {/* THE THREE STAGES, IN DETAIL */}
      <section className="section-pad bg-paper">
        <div className="wrap-container">
          {experiencePage.stages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx];
            return (
              <div key={stage.title}>
                {idx > 0 && (
                  <hr className="border-0 border-t border-ink/12 my-[clamp(34px,4vw,52px)]" />
                )}
                <article className="flex flex-wrap gap-[clamp(26px,4vw,56px)] max-[640px]:gap-[18px] items-start">
                  <div className="flex-[1_1_200px] min-w-0">
                    <Icon />
                    <p className="text-[13.5px] font-bold tracking-[0.08em] uppercase text-teal mt-3 mb-0 tabular-nums">
                      {stage.when}
                    </p>
                    <h2 className="text-[clamp(24px,3vw,34px)] mt-1">{stage.title}</h2>
                  </div>
                  <div className="flex-[999_1_420px] min-w-0">
                    {stage.paragraphs.map((p) => (
                      <p key={p} className="mt-0 mb-[1em] max-w-[68ch] max-[640px]:max-w-none">
                        {p}
                      </p>
                    ))}
                    <p className="font-bold text-teal m-0 max-w-[68ch] max-[640px]:max-w-none">
                      {stage.closing}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* INCLUDED */}
      <section className="section-pad bg-yellow/20">
        <div className="wrap-container">
          <span className="block mb-[14px] text-[13px] font-bold tracking-[0.18em] uppercase text-teal">
            {experiencePage.included.kicker}
          </span>
          <h2>{experiencePage.included.title}</h2>

          <div className="flex flex-wrap gap-[clamp(18px,2.4vw,26px)] max-[640px]:gap-[18px] mt-8">
            {experiencePage.included.columns.map((col, colIdx) => (
              <ul key={colIdx} className="m-0 p-0 list-none flex-[1_1_260px] min-w-0">
                {col.map((item, itemIdx) => (
                  <li
                    key={item}
                    className={`flex gap-[11px] items-start text-[16.5px] ${
                      itemIdx === col.length - 1 ? 'mb-0' : 'mb-[10px]'
                    }`}
                  >
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>

          <div className="flex flex-wrap gap-[clamp(18px,2.4vw,26px)] max-[640px]:gap-[18px] mt-[34px]">
            <div className="flex-[1_1_300px] min-w-0 bg-paper border border-ink/12 rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5">
              <h3>{experiencePage.included.whereTitle}</h3>
              <p className="mt-[10px] mb-0 text-ink/75">
                {experiencePage.included.whereBody}
              </p>
            </div>
            <div className="flex-[1_1_300px] min-w-0 bg-yellow rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5">
              <h3>{experiencePage.included.emergencyTitle}</h3>
              <p className="mt-[10px] mb-0">{experiencePage.included.emergencyBody}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad bg-paper border-b border-ink/12">
        <div className="wrap-container">
          <span className="block mb-[14px] text-[13px] font-bold tracking-[0.18em] uppercase text-teal">
            {experiencePage.faq.kicker}
          </span>
          <h2 className="max-w-[20ch]">{experiencePage.faq.title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(18px,2.4vw,26px)] mt-8">
            {experiencePage.faq.items.map((item) => (
              <div
                key={item.q}
                className="bg-teal/[0.05] rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,28px)] max-[640px]:p-5"
              >
                <h3 className="text-[19px] text-ink">{item.q}</h3>
                <p className="mt-3 mb-0 text-[16.5px] text-ink/75">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REQUEST */}
      <section className="section-pad bg-paper" id="request">
        <div className="wrap-container flex flex-wrap gap-[clamp(26px,4vw,56px)] max-[640px]:gap-[18px]">
          <div className="flex-[1_1_340px] min-w-0">
            <span className="block mb-[14px] text-[13px] font-bold tracking-[0.18em] uppercase text-teal">
              {experiencePage.request.kicker}
            </span>
            <h2 className="max-w-[14ch]">{experiencePage.request.title}</h2>
            <p className="text-[clamp(18px,2vw,21px)] leading-[1.6] text-ink/75 mt-4 mb-[1em] max-w-[68ch] max-[640px]:max-w-none">
              {experiencePage.request.body1}
            </p>
            <p className="text-ink/75 mt-[14px] mb-0 max-w-[68ch] max-[640px]:max-w-none">
              {experiencePage.request.body2}
            </p>
          </div>

          <div className="flex-[999_1_380px] min-w-0">
            <RequestForm copy={form} />
          </div>
        </div>
      </section>
    </main>
  );
}
