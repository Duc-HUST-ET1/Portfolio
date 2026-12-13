import { portfolioContent } from '../content';
import { selectContentAvailability } from '../features/contentAvailability/selectors';
import { getAvailableNavigationItems } from '../components/layout/navigation';
import { SiteLayout } from '../components/layout/SiteLayout';
import { HomePage } from '../pages/HomePage';
import { lazy, Suspense } from 'react';
import type { PortfolioContent } from '../content/types';

export function PortfolioApp({ content = portfolioContent }: { content?: PortfolioContent }) {
  const availability = selectContentAvailability(content);
  const navigationItems = getAvailableNavigationItems(availability);
  return <SiteLayout navigationItems={navigationItems}>
    <HomePage content={content} availability={availability} />
  </SiteLayout>;
}

const StressPreview = import.meta.env.DEV ? lazy(() => import('../dev/StressPreview')) : undefined;

export function App() {
  return StressPreview
    ? <Suspense fallback={<PortfolioApp />}><StressPreview /></Suspense>
    : <PortfolioApp />;
}
