import {useState} from 'react';
import {StonesMark} from './Icons';

interface LogoImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function LogoImage({src, alt, className = ''}: LogoImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`inline-flex flex-col items-center justify-center gap-3 rounded-xl bg-teal border border-teal p-8 ${className}`}
      >
        <StonesMark />
        <span className="text-paper font-bold text-xl tracking-tight">Refynd Soul</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
