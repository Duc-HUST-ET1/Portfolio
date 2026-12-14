import { useRef, type ReactNode } from 'react';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { SkipLink } from './SkipLink';
import type { NavigationItem } from './navigation';
import { usePortfolioMotion } from '../../hooks/usePortfolioMotion';
import { ReadingProgress } from '../ui/ReadingProgress';

type SiteLayoutProps = {
  navigationItems: readonly NavigationItem[];
  children: ReactNode;
};

export function SiteLayout({ navigationItems, children }: SiteLayoutProps) {
  const root = useRef<HTMLDivElement>(null);
  usePortfolioMotion(root);
  return (
    <div className="site-shell" ref={root}>
      <SkipLink />
      <ReadingProgress />
      <SiteHeader navigationItems={navigationItems} />
      <main className="site-main site-container" id="main-content" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
