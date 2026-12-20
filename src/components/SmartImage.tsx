import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EEF2FF] via-[#E2E8F0] to-[#CBD5E1] text-[#0E1629]/70 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-7 w-7 text-[#0B1BFF]" />
        {fallbackTitle && (
          <span className="font-display text-sm font-semibold">{fallbackTitle}</span>
        )}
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
