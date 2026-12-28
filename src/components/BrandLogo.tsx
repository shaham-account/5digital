import { useState } from 'react';
import { BRAND_INFO } from '../config/navigation';

interface BrandLogoProps {
  size?: 'header' | 'footer';
  className?: string;
}

/**
 * Renders the attached 5Digital geometric wordmark PNG cleanly cropped to its
 * exact horizontal lockup bounds (removing the square canvas vertical whitespace),
 * with a crisp typographic fallback if the image ever fails to load.
 */
export function BrandLogo({ size = 'header', className = '' }: BrandLogoProps) {
  const [imgError, setImgError] = useState(false);

  const dimensions =
    size === 'header' ? 'w-[154px] h-[36px]' : 'w-[146px] h-[34px]';

  if (imgError) {
    return (
      <span
        className={`inline-flex items-center gap-2 font-[var(--font-display)] font-bold tracking-tight text-[var(--color-brand-navy)] whitespace-nowrap shrink-0 ${className}`}
      >
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-gradient-to-r from-[#05092b] to-[#2833c4] text-sm font-bold text-white">
          5
        </span>
        <span className="text-lg tracking-tight">DIGITAL</span>
      </span>
    );
  }

  return (
    <span
      className={`relative block overflow-hidden shrink-0 select-none ${dimensions} ${className}`}
    >
      <img
        src={BRAND_INFO.logoSrc}
        alt="5Digital"
        width={500}
        height={500}
        loading={size === 'footer' ? 'lazy' : 'eager'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-full w-full object-cover object-[50%_52.2%] scale-[1.06]"
        draggable={false}
      />
    </span>
  );
}
