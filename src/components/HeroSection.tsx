import { TopNav } from './TopNav';
import React from 'react';
import { ARCHIVE_ARTICLES } from './ArchiveTab';
import { TO_FOLLOW_ARTICLES } from './ToFollowTab';

interface HeroSectionProps {
  activeTab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact';
  onTabChange: (tab: 'home' | 'welcome' | 'to-follow' | 'archive' | 'contact') => void;
  onOpenWelcome: () => void;
  showArrivalPopup?: boolean;
  isArrivalFading?: boolean;
  onDismissArrival?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeTab,
  onTabChange,
  onOpenWelcome,
  showArrivalPopup = false,
  isArrivalFading = false,
  onDismissArrival,
}) => {
  const toFollowTotal = TO_FOLLOW_ARTICLES.length;
  const archiveTotal = ARCHIVE_ARTICLES.length;

  return (
    <>
      <div id="site-hero" aria-hidden="true" />

      {/* Buttons Directly Under Image: HOME · WELCOME · SAMPLES · FULL WORKS · CONTACT - Sticky at top of page while scrolling */}
      <TopNav activeTab={activeTab} onTabChange={onTabChange} onOpenWelcome={onOpenWelcome} archiveTotal={archiveTotal} toFollowTotal={toFollowTotal} />
    </>
  );
};

