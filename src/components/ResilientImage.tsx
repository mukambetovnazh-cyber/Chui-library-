import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  aspectClass = 'aspect-[4/3]',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#0B1F3A] via-[#13315C] to-[#0D9488]/80 flex flex-col items-center justify-center p-6 text-center text-white`}
        role="img"
        aria-label={alt}
      >
        <BookOpen className="w-8 h-8 text-teal-300 mb-2" strokeWidth={1.5} />
        <span className="text-xs font-medium text-slate-200 max-w-[22ch] line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
