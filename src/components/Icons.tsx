export function CheckIcon({className = 'shrink-0 mt-[5px]'}: {className?: string}) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#038095"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 12.5l5 5L20 6.5" />
    </svg>
  );
}

export function CrossIcon({className = 'shrink-0 mt-[5px]'}: {className?: string}) {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#131212"
      strokeOpacity="0.65"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function StonesMark() {
  return (
    <svg
      className="block mx-auto w-16 sm:w-[78px] h-auto"
      viewBox="0 0 90 60"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="45" cy="9" r="6" fill="#FBD884" />
      <path d="M22 28c6-6 40-6 46 0s-6 8-23 8-29-2-23-8z" fill="#FDFCFD" fillOpacity="0.88" />
      <path d="M14 47c8-7 54-7 62 0s-8 9-31 9-39-2-31-9z" fill="#FDFCFD" />
    </svg>
  );
}

export function ResetStageIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <circle cx="30" cy="12" r="8" fill="#FBD884" />
      <path d="M12 32c5-6 31-6 36 0s-5 8-18 8-23-2-18-8z" fill="#038095" />
    </svg>
  );
}

export function ReconnectStageIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <path d="M10 22c6-6 34-6 40 0s-6 8-20 8-26-2-20-8z" fill="#FBD884" />
      <path d="M8 42c7-7 37-7 44 0s-7 9-22 9-29-2-22-9z" fill="#038095" />
    </svg>
  );
}

export function RediscoverStageIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <path
        d="M30 46c-5-6 2-9 1-15 4 3 3 6 5 8 1-2 1-4 0-6 5 4 7 9 4 13-2 3-8 3-10 0z"
        fill="#038095"
      />
      <circle cx="30" cy="14" r="7" fill="#FBD884" />
    </svg>
  );
}

export function GermanFlagIcon({className = 'w-5 h-[14px] rounded-[2px] shrink-0'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 30 21"
      aria-hidden="true"
      className={`${className} border border-ink/15`}
    >
      <rect width="30" height="7" y="0" fill="#131212" />
      <rect width="30" height="7" y="7" fill="#DD0000" />
      <rect width="30" height="7" y="14" fill="#FFCE00" />
    </svg>
  );
}

export function EnglishFlagIcon({className = 'w-5 h-[14px] rounded-[2px] shrink-0'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 30 21"
      aria-hidden="true"
      className={`${className} border border-ink/15`}
    >
      <rect width="30" height="21" fill="#012169" />
      <path d="M0 0L30 21M30 0L0 21" stroke="#FDFCFD" strokeWidth="4" />
      <path d="M0 0L30 21M30 0L0 21" stroke="#C8102E" strokeWidth="2" />
      <path d="M15 0V21M0 10.5H30" stroke="#FDFCFD" strokeWidth="6" />
      <path d="M15 0V21M0 10.5H30" stroke="#C8102E" strokeWidth="3.5" />
    </svg>
  );
}
