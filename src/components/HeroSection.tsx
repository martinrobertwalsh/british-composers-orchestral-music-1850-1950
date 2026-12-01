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
      <section id="site-hero" className="relative w-full aspect-[2170/350] min-h-[6.5rem] sm:min-h-0 bg-[#FAF8F5]" style={{backgroundImage:`linear-gradient(rgba(250,248,245,.35),rgba(250,248,245,.35)),url(${import.meta.env.BASE_URL}header-paper-texture.png)`,backgroundRepeat:'repeat'}}> 
        <img src={import.meta.env.BASE_URL+'british-circle-flag.svg'} alt="Great Britain flag" className="absolute left-[1.4%] top-[5.7%] h-[44.3%] aspect-square object-contain pointer-events-none" style={{filter:'drop-shadow(2px 4px 3px rgba(35,25,15,.25))',zIndex:55}} />
        <div className="pointer-events-none absolute inset-y-0 left-[24.3%] right-[0.7%] text-center" style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}}>
          <h1 style={{textShadow:"0 2px 3px rgba(35,25,15,.35), 0 5px 10px rgba(35,25,15,.18)"}} className="absolute inset-x-0 top-[18.4%] h-[38.8%] flex items-center justify-center text-[clamp(1rem,4.72vw,7rem)] font-bold leading-none text-[#171310] whitespace-nowrap">
            Forgotten Composers
          </h1>
          <p style={{fontFamily:"'Cormorant Garamond', Georgia, serif"}} className="absolute inset-x-0 top-[54.1%] h-[24.6%] flex items-center justify-center text-[clamp(0.65rem,2.64vw,3.5rem)] leading-none text-[#4C2919]">
            Orchestral Music in Great Britain 1850–1950
          </p>
        </div>
      </section>

      {/* Buttons Directly Under Image: HOME · WELCOME · SAMPLES · ARCHIVE · CONTACT - Sticky at top of page while scrolling */}
      <TopNav activeTab={activeTab} onTabChange={onTabChange} onOpenWelcome={onOpenWelcome} archiveTotal={archiveTotal} toFollowTotal={toFollowTotal} />
    </>
  );
};

