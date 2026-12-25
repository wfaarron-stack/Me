import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface PortfolioImageProps {
  src?: string;
  alt: string;
  title?: string;
  graphicPoster?: 'grid-archive';
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

function GridArchivePoster() {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#f2f4f8] p-6 sm:p-8 text-[#111827]"
      aria-hidden="true"
    >
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        viewBox="0 0 400 300"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="swiss-grid-pattern"
            width="50"
            height="50"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 50 0 L 0 0 0 50"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect width="400" height="300" fill="url(#swiss-grid-pattern)" />
        <line
          x1="0"
          y1="225"
          x2="400"
          y2="75"
          stroke="#2563eb"
          strokeWidth="1.5"
        />
        <circle cx="250" cy="131" r="42" fill="none" stroke="#111827" strokeWidth="1" />
        <rect x="48" y="48" width="54" height="54" fill="#2563eb" />
      </svg>

      <div className="relative z-10 flex items-start justify-between text-xs font-medium tracking-tight text-[#4b5563] tabular-nums">
        <span>Series IV</span>
        <span>1954 — 2024</span>
      </div>

      <div className="relative z-10 mt-auto flex items-end justify-between gap-4 border-t border-[#d1d5db] pt-4">
        <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight leading-none text-[#111827]">
          Raster
          <br />
          Index
        </span>
        <span className="text-right text-xs leading-snug text-[#4b5563] tabular-nums">
          14,000 Plates
          <br />
          Zurich Archive
        </span>
      </div>
    </div>
  );
}

export function PortfolioImage({
  src,
  alt,
  title,
  graphicPoster,
  className = '',
  imgClassName = '',
  priority = false,
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (graphicPoster === 'grid-archive') {
    return (
      <div className={`relative overflow-hidden bg-[#f2f4f8] ${className}`}>
        <div
          className={`h-full w-full transition-transform duration-500 ease-out ${imgClassName}`}
        >
          <GridArchivePoster />
        </div>
      </div>
    );
  }

  if (!src || hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#f1f3f6] p-6 text-center text-[#525866] ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-5 w-5 text-[#6b7280]" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#111827]">
          {title || 'Studio Preview'}
        </span>
        <span className="text-xs text-[#525866]">Image preview unavailable</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#f1f3f6] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
