import type {Metadata} from 'next';
import PortfolioPage from '@/components/PortfolioPage';
import {buildLocaleMetadata} from '@/lib/seo';

export const metadata: Metadata = buildLocaleMetadata('en', true);

export default function HomePage() {
  return <PortfolioPage locale="en" />;
}
