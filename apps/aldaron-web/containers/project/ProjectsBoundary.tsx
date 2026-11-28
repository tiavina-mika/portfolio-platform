'use client';

import { useTranslations } from 'next-intl';
import { ReactNode } from 'react';

import RefreshErrorBoundary, { RefreshErrorFallbackProps } from '@/components/RefreshErrorBoundary';
import StatusBanner from '@/components/StatusBanner';

const ProjectsFallback = ({ isOnline, onRetry }: RefreshErrorFallbackProps) => {
  const t = useTranslations('ProjectsPage');
  const tCommon = useTranslations('Common');

  if (!isOnline) return <StatusBanner variant="offline">{t('offline')}</StatusBanner>;

  return (
    <StatusBanner onRetry={onRetry} retryLabel={tCommon('tryAgain')} variant="error">
      {t('loadError')}
    </StatusBanner>
  );
};

type Props = {
  children: ReactNode;
};

/**
 * If the projects fail to load, a banner takes the place of the cards (the hero of the page stays): a
 * retry when online, a notice when the device is offline
 */
const ProjectsBoundary = ({ children }: Props) => (
  <RefreshErrorBoundary fallback={ProjectsFallback}>
    {children}
  </RefreshErrorBoundary>
);

export default ProjectsBoundary;
