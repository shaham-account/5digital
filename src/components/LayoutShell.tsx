import type { ReactNode } from 'react';
import { Header } from './Header';
import { AuditFormSection } from './AuditFormSection';
import { Footer } from './Footer';

interface LayoutShellProps {
  currentPath: string;
  onNavigate: (href: string) => void;
  onScrollToAudit: () => void;
  children: ReactNode;
}

export function LayoutShell({
  currentPath,
  onNavigate,
  onScrollToAudit,
  children,
}: LayoutShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-md)] focus:bg-[var(--color-brand-navy)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        currentPath={currentPath}
        onNavigate={onNavigate}
        onScrollToAudit={onScrollToAudit}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <AuditFormSection currentPath={currentPath} />

      <Footer currentPath={currentPath} onNavigate={onNavigate} />
    </div>
  );
}
