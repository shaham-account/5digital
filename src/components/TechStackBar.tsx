interface TechStackBarProps {
  variant?: 'light' | 'dark';
}

/**
 * Monochrome SVG tech stack trust bar for WordPress, Next.js, n8n, OpenAI, Stripe, and Supabase.
 */
export function TechStackBar({ variant = 'light' }: TechStackBarProps) {
  const isDark = variant === 'dark';
  const containerClass = isDark
    ? 'mt-12 border-t border-white/12 pt-7'
    : 'mt-12 border-t border-[var(--color-border-hairline)] pt-7';
  const headingClass = isDark
    ? 'text-[12.5px] font-medium text-[#94a3b8]'
    : 'text-[12.5px] font-medium text-[var(--color-ink-muted)]';
  const itemClass = isDark
    ? 'flex items-center gap-2 text-[#cbd5e1]/85 transition-colors hover:text-white'
    : 'flex items-center gap-2 text-[#475569] transition-colors hover:text-[var(--color-brand-navy)]';

  return (
    <div aria-label="Core engineering technology stack" className={containerClass}>
      <p className={headingClass}>
        Production stack we engineer and hand over cleanly
      </p>

      <div className="mt-5 grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-6 items-center">
        {/* WordPress */}
        <div className={itemClass}>
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            className="h-5 w-5 shrink-0 fill-current"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 1.45a8.55 8.55 0 0 1 7.64 4.74 4.4 4.4 0 0 0-1.1-.13c-.86 0-1.48.74-1.48 1.54 0 .71.41 1.32.85 2.03.33.58.71 1.32.71 2.4 0 .74-.28 1.61-.66 2.81l-.87 2.91-3.16-9.41c.52-.03 1-.09 1-.09.47-.05.41-.74-.06-.71 0 0-1.42.11-2.34.11-.86 0-2.31-.11-2.31-.11-.47-.03-.53.68-.06.71 0 0 .45.06.92.09l1.36 3.74-1.91 5.74-3.19-9.48c.53-.03 1-.09 1-.09.47-.05.41-.74-.06-.71 0 0-1.42.11-2.34.11-.17 0-.36 0-.56-.01A8.55 8.55 0 0 1 12 3.45Zm-8.55 8.55c0-1.26.28-2.45.77-3.52l4.23 11.6A8.55 8.55 0 0 1 3.45 12Zm8.7 1.19 2.52 7.31a8.56 8.56 0 0 1-5.22.07l2.7-7.38Zm4.26 6.53 2.57-7.44c.48-1.2.64-2.16.64-3.02 0-.31-.02-.6-.06-.87A8.54 8.54 0 0 1 16.41 19.72Z" />
          </svg>
          <span className="font-[var(--font-display)] text-[14.5px] font-semibold tracking-tight">
            WordPress
          </span>
        </div>

        {/* Next.js */}
        <div className={itemClass}>
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            className="h-5 w-5 shrink-0 fill-current"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 1 0 6.89 17.24L9.75 7.45V16H8.3V6h1.68l9.88 12.69A10 10 0 0 0 12 2Zm3.95 10.62-1.45-1.88V6h1.45v6.62Z" />
          </svg>
          <span className="font-[var(--font-display)] text-[14.5px] font-semibold tracking-tight">
            Next.js
          </span>
        </div>

        {/* n8n */}
        <div className={itemClass}>
          <svg
            viewBox="0 0 28 20"
            width="28"
            height="20"
            className="h-5 w-7 shrink-0 stroke-current fill-none"
            strokeWidth="1.9"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="4.5" cy="10" r="2.7" />
            <circle cx="14" cy="10" r="2.7" />
            <circle cx="23.5" cy="5.5" r="2.7" />
            <circle cx="23.5" cy="14.5" r="2.7" />
            <line x1="7.2" y1="10" x2="11.3" y2="10" />
            <path d="M16.5 9.1 C18.6 8.3 19.3 6.2 20.8 5.7" />
            <path d="M16.5 10.9 C18.6 11.7 19.3 13.8 20.8 14.3" />
          </svg>
          <span className="font-[var(--font-display)] text-[15px] font-bold tracking-tight">
            n8n
          </span>
        </div>

        {/* OpenAI */}
        <div className={itemClass}>
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            className="h-5 w-5 shrink-0 stroke-current fill-none"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3.2a4.3 4.3 0 0 1 3.7 2.15A4.3 4.3 0 0 1 19.6 11a4.3 4.3 0 0 1-1.9 5.5A4.3 4.3 0 0 1 12 20.8a4.3 4.3 0 0 1-3.7-2.15A4.3 4.3 0 0 1 4.4 13a4.3 4.3 0 0 1 1.9-5.5A4.3 4.3 0 0 1 12 3.2Z" />
            <polygon points="12,8.4 15.1,10.2 15.1,13.8 12,15.6 8.9,13.8 8.9,10.2" />
          </svg>
          <span className="font-[var(--font-display)] text-[14.5px] font-semibold tracking-tight">
            OpenAI
          </span>
        </div>

        {/* Stripe */}
        <div className={itemClass}>
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            className="h-5 w-5 shrink-0 fill-current"
            aria-hidden="true"
          >
            <path d="M13.97 10.72c-1.84-.66-2.54-1.08-2.54-1.85 0-.64.56-1.07 1.48-1.07 1.15 0 2.34.43 3.21.86l.47-2.88A8.3 8.3 0 0 0 13.06 5C10.17 5 8.2 6.53 8.2 9.04c0 2.34 1.78 3.41 3.79 4.13 1.72.62 2.29 1.07 2.29 1.84 0 .74-.62 1.2-1.71 1.2-1.35 0-2.78-.54-3.83-1.15l-.49 2.93c1.05.59 2.66 1.01 4.28 1.01 3.06 0 5.05-1.48 5.05-4.13 0-2.48-1.69-3.44-3.61-4.15Z" />
          </svg>
          <span className="font-[var(--font-display)] text-[15px] font-bold tracking-tight">
            Stripe
          </span>
        </div>

        {/* Supabase */}
        <div className={itemClass}>
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            className="h-5 w-5 shrink-0 fill-current"
            aria-hidden="true"
          >
            <path d="M13.4 20.6c-.48.61-1.46.28-1.48-.5l-.17-7.25h7.62c1.1 0 1.72 1.27 1.03 2.13l-7 5.62ZM10.6 3.4c.48-.61 1.46-.28 1.48.5l.08 7.25H4.63c-1.1 0-1.72-1.27-1.03-2.13l7-5.62Z" />
          </svg>
          <span className="font-[var(--font-display)] text-[14.5px] font-semibold tracking-tight">
            Supabase
          </span>
        </div>
      </div>
    </div>
  );
}
