import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--color-border-hairline)] rounded-[var(--radius-lg)] border border-[var(--color-border-hairline)] bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-4.5 text-left font-[var(--font-display)] text-[16px] font-semibold text-[var(--color-brand-navy)] transition-colors hover:bg-[var(--color-canvas)]/70 cursor-pointer"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[var(--color-brand-cobalt)]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {isOpen && (
              <div className="px-6 pb-5 pt-0.5 text-[14.5px] leading-[1.65] text-[var(--color-ink-secondary)]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
