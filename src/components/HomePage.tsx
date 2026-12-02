import type {TranslationCopy} from '../i18n/translations';
import type {PageRoute} from '../types';
import {CheckIcon, CrossIcon, StonesMark} from './Icons';
import {LogoImage} from './LogoImage';

interface HomePageProps {
  copy: TranslationCopy;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function HomePage({copy, onNavigate}: HomePageProps) {
  const {hero, whatItIs, stagesSummary, homeCta} = copy;

  return (
    <main>
      {/* HERO */}
      <section className="bg-teal/[0.06] border-b border-teal/15">
        <div className="wrap-container py-[clamp(40px,6vw,76px)] max-[640px]:pt-[30px] max-[640px]:pb-[34px]">
          <div className="flex flex-wrap gap-[clamp(28px,4vw,56px)] items-center max-[860px]:flex-col-reverse max-[860px]:items-start">
            <div className="flex-[1_1_380px] min-w-0 max-[860px]:flex-none max-[860px]:w-full">
              <ul className="flex flex-wrap gap-[9px] m-0 mb-5 p-0 list-none">
                {hero.pillars.map((pillar) => (
                  <li
                    key={pillar}
                    className="bg-yellow text-ink font-bold text-[14px] tracking-[0.03em] px-[15px] py-[6px] rounded-full"
                  >
                    {pillar}
                  </li>
                ))}
              </ul>

              <h1>{hero.title}</h1>

              <p className="text-[clamp(18px,2vw,21px)] leading-[1.6] mt-5 mb-0 max-w-[48ch] max-[640px]:max-w-none">
                {hero.lede}
              </p>

              <p className="flex flex-wrap gap-3 mt-7 mb-0 max-[640px]:flex-col max-[640px]:items-stretch">
                <a
                  href="/experience#request"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('experience', 'request');
                  }}
                  className="inline-flex items-center justify-center min-h-[52px] px-[30px] max-[400px]:px-[22px] py-[14px] rounded-[6px] border-2 border-transparent bg-teal hover:bg-teal-dark text-paper hover:text-paper text-[17px] font-bold no-underline transition-colors duration-180 max-[640px]:w-full"
                >
                  {hero.primaryCta}
                </a>
                <a
                  href="/experience"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('experience');
                  }}
                  className="inline-flex items-center justify-center min-h-[52px] px-[30px] max-[400px]:px-[22px] py-[14px] rounded-[6px] border-2 border-teal text-teal hover:bg-teal hover:text-paper bg-transparent text-[17px] font-bold no-underline transition-colors duration-180 max-[640px]:w-full"
                >
                  {hero.secondaryCta}
                </a>
              </p>
            </div>

            <div className="flex-[0_1_330px] min-w-0 text-center max-[860px]:flex-none max-[860px]:w-full max-[860px]:text-left">
              <LogoImage
                src="/assets/aistudio/logo_7140a9a3.jpg"
                alt={hero.logoAlt}
                className="w-full max-w-[340px] max-[860px]:max-w-[260px] max-[640px]:max-w-[210px] h-auto mix-blend-multiply inline-block"
              />
            </div>
          </div>

          <dl className="mt-8 pt-[22px] border-t border-teal/15 flex flex-wrap gap-[clamp(18px,3.4vw,44px)] max-[640px]:grid max-[640px]:grid-cols-2 max-[640px]:gap-x-[18px] max-[640px]:gap-y-4 max-[400px]:grid-cols-1">
            <div className="min-w-[120px] max-[640px]:min-w-0">
              <dt className="text-[12.5px] font-bold tracking-[0.1em] uppercase text-teal mb-[2px]">
                {hero.facts.startsLabel}
              </dt>
              <dd className="m-0 text-[19px] font-bold tabular-nums">{hero.facts.startsValue}</dd>
            </div>
            <div className="min-w-[120px] max-[640px]:min-w-0">
              <dt className="text-[12.5px] font-bold tracking-[0.1em] uppercase text-teal mb-[2px]">
                {hero.facts.endsLabel}
              </dt>
              <dd className="m-0 text-[19px] font-bold tabular-nums">{hero.facts.endsValue}</dd>
            </div>
            <div className="min-w-[120px] max-[640px]:min-w-0">
              <dt className="text-[12.5px] font-bold tracking-[0.1em] uppercase text-teal mb-[2px]">
                {hero.facts.groupLabel}
              </dt>
              <dd className="m-0 text-[19px] font-bold tabular-nums">{hero.facts.groupValue}</dd>
            </div>
            <div className="min-w-[120px] max-[640px]:min-w-0">
              <dt className="text-[12.5px] font-bold tracking-[0.1em] uppercase text-teal mb-[2px]">
                {hero.facts.whereLabel}
              </dt>
              <dd className="m-0 text-[19px] font-bold">{hero.facts.whereValue}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* WHAT IT IS */}
      <section className="section-pad bg-paper">
        <div className="wrap-container">
          <span className="block mb-[14px] text-[13px] font-bold tracking-[0.18em] uppercase text-teal">
            {whatItIs.kicker}
          </span>
          <h2 className="max-w-[18ch]">{whatItIs.title}</h2>
          <p className="text-[clamp(18px,2vw,21px)] leading-[1.6] text-ink/75 mt-[18px] mb-0 max-w-[60ch] max-[640px]:max-w-none">
            {whatItIs.lede}
          </p>

          <div className="flex flex-wrap gap-[clamp(18px,2.4vw,26px)] max-[640px]:gap-[18px] mt-[38px]">
            <div className="flex-[1_1_270px] min-w-0 bg-teal/[0.06] rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5">
              <h3>{whatItIs.getTitle}</h3>
              <ul className="m-0 mt-[14px] p-0 list-none">
                {whatItIs.getItems.map((item, idx) => (
                  <li
                    key={item}
                    className={`flex gap-[11px] items-start text-[16.5px] ${
                      idx === whatItIs.getItems.length - 1 ? 'mb-0' : 'mb-[10px]'
                    }`}
                  >
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-[1_1_270px] min-w-0 bg-paper border border-ink/12 rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5">
              <h3>{whatItIs.isntTitle}</h3>
              <ul className="m-0 mt-[14px] p-0 list-none text-ink/75">
                {whatItIs.isntItems.map((item, idx) => (
                  <li
                    key={item}
                    className={`flex gap-[11px] items-start text-[16.5px] ${
                      idx === whatItIs.isntItems.length - 1 ? 'mb-0' : 'mb-[10px]'
                    }`}
                  >
                    <CrossIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex-[1_1_270px] min-w-0 bg-yellow/30 rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5">
              <h3>{whatItIs.whoTitle}</h3>
              <p className="mt-[14px] mb-[1em] max-w-[68ch] max-[640px]:max-w-none">
                {whatItIs.whoParagraphs[0]}
              </p>
              <p className="m-0 max-w-[68ch] max-[640px]:max-w-none">
                {whatItIs.whoParagraphs[1]}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE THREE STAGES */}
      <section className="section-pad bg-teal text-paper">
        <div className="wrap-container">
          <StonesMark />
          <h2 className="text-center mt-[22px] text-paper">{stagesSummary.title}</h2>
          <p className="text-[clamp(18px,2vw,21px)] leading-[1.6] text-center mt-4 mb-0 mx-auto max-w-[54ch] opacity-95">
            {stagesSummary.lede}
          </p>

          <div className="flex flex-wrap gap-[clamp(18px,2.4vw,26px)] max-[640px]:gap-[18px] mt-11">
            {stagesSummary.stages.map((stage) => (
              <div
                key={stage.title}
                className="flex-[1_1_270px] min-w-0 bg-paper rounded-[12px] max-[640px]:rounded-[10px] p-[clamp(22px,2.6vw,30px)] max-[640px]:p-5 flex flex-col gap-[10px]"
              >
                <p className="text-[13.5px] font-bold tracking-[0.08em] uppercase text-teal m-0 tabular-nums">
                  {stage.when}
                </p>
                <h3 className="text-ink">{stage.title}</h3>
                <p className="text-ink/75 m-0">{stage.body}</p>
                <p className="font-bold text-teal m-0">{stage.line}</p>
              </div>
            ))}
          </div>

          <p className="text-center mt-10 mb-0">
            <a
              href="/experience"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('experience');
              }}
              className="inline-flex items-center justify-center min-h-[52px] px-[30px] max-[400px]:px-[22px] py-[14px] rounded-[6px] border-2 border-transparent bg-paper hover:bg-yellow text-teal hover:text-ink text-[17px] font-bold no-underline transition-colors duration-180"
            >
              {stagesSummary.cta}
            </a>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-yellow text-ink py-[clamp(36px,4.5vw,58px)]">
        <div className="wrap-container flex flex-wrap gap-5 items-center justify-between max-[640px]:flex-col max-[640px]:items-stretch max-[640px]:gap-4">
          <div>
            <h2 className="text-[clamp(23px,2.8vw,32px)]">{homeCta.title}</h2>
            <p className="mt-[6px] mb-0 max-w-[48ch] max-[640px]:max-w-none">{homeCta.body}</p>
          </div>
          <a
            href="/experience#request"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('experience', 'request');
            }}
            className="inline-flex items-center justify-center min-h-[52px] px-[30px] max-[400px]:px-[22px] py-[14px] rounded-[6px] border-2 border-transparent bg-teal hover:bg-teal-dark text-paper hover:text-paper text-[17px] font-bold no-underline whitespace-nowrap shrink-0 transition-colors duration-180 max-[640px]:w-full"
          >
            {homeCta.button}
          </a>
        </div>
      </section>
    </main>
  );
}
