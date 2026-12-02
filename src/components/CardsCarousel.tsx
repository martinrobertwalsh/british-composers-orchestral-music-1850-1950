import {FramedYouTubePlayer} from './FramedYouTubePlayer';
import {useYouTubeWorkPlayer,type YouTubeWorkPlayerController} from '../utils/youtubePlayer';
import {useSharedComposer} from '../utils/shareNavigation';
import {carouselPortrait} from '../utils/carouselPortrait';
import { createPortal } from 'react-dom';
import React, { useLayoutEffect, useRef, useState, useEffect, useCallback, useMemo } from 'react';
import { ChevronLeft, ChevronRight, BookOpen, X } from 'lucide-react';

const cardRecordings:Record<string,Array<{videoId:string;work:string}>>={
 'percy-pitt':[{videoId:'-6HZxgXJLDI',work:'Coronation March (1896)'}],
 macfarren:[{videoId:'bMRjgkb7tpM',work:'Symphony in B flat major (1879)'}],
 matthay:[{videoId:'40F3rR1Oa3g',work:'In May (1883)'}],
 'cunningham-woods':[{videoId:'ycqz2UDNdq0',work:'The Gressenhall Suite (1915)'}],
 fenney:[{videoId:'rEgbrM6bUms',work:'Pastoral for Small Orchestra (1916)'}],
 speer:[{videoId:'YaoSnd5XOdY',work:'Rhapsody in E flat (1898)'},{videoId:'oLGJG2fb7fw',work:'Nocturne for strings (1907)'}],
};
const MacfarrenFullPage=React.lazy(()=>import('./FeaturedPost').then(module=>({default:module.FeaturedPost})));
function MacfarrenBiography({player}:{player:YouTubeWorkPlayerController}){
 const dialog=useRef<HTMLDialogElement>(null);const [mode,setMode]=useState<'page'|'score'|null>(null);const previousOverflow=useRef('');
 const close=()=>{dialog.current?.close();setMode(null);document.body.style.overflow=previousOverflow.current;};
 const open=(next:'page'|'score')=>{previousOverflow.current=document.body.style.overflow;document.body.style.overflow='hidden';setMode(next);dialog.current?.showModal();};
 useEffect(()=>()=>{if(dialog.current?.open)document.body.style.overflow=previousOverflow.current;},[]);
 return <><div className="flex flex-wrap gap-x-4 gap-y-2"><button type="button" className="font-serif text-base text-amber-900 underline underline-offset-4 hover:text-amber-950 cursor-pointer" onClick={()=>open('page')}>Brief biography</button><button type="button" className="font-serif text-base text-amber-900 underline underline-offset-4 hover:text-amber-950 cursor-pointer" onClick={()=>open('score')}>Score snippet</button></div><dialog ref={dialog} aria-labelledby="macfarren-popup-title" onCancel={event=>{event.preventDefault();close();}} onClick={event=>{if(event.target===event.currentTarget)close();}} className="w-[calc(100%-2rem)] max-w-4xl max-h-[85dvh] overflow-y-auto overscroll-contain rounded-lg border border-[#bda77e] bg-[#FAF8F5] text-stone-900 backdrop:bg-black/70"><div className="sticky top-0 z-40 flex items-center justify-between gap-4 p-4 bg-[#FAF8F5] border-b border-stone-200"><h2 id="macfarren-popup-title" className="font-serif text-2xl text-amber-900">{mode==='score'?'Score snippet':'Walter Macfarren'}</h2><button type="button" aria-label="Close Macfarren popup" onClick={close} className="shrink-0 cursor-pointer"><X className="w-7 h-7"/></button></div>{mode==='score'?<img src={import.meta.env.BASE_URL+'assets/aistudio/snippet_89ad4c83.jpg'} alt="Walter Macfarren — Symphony in B flat major score snippet" className="block w-full h-auto p-4"/>:mode==='page'?<React.Suspense fallback={<p className="p-6 font-serif">Loading…</p>}><MacfarrenFullPage hideScoreSnippet hidePlayer sharedPlayer={player}/></React.Suspense>:null}</dialog></>;
}
function MacfarrenPhotoPlayer(){
 const player=useYouTubeWorkPlayer('bMRjgkb7tpM');
 return <div onClick={event=>event.stopPropagation()} onMouseDown={event=>event.stopPropagation()} onTouchStart={event=>event.stopPropagation()}><FramedYouTubePlayer player={player} iframeId="macfarren-photo-card-player" title="Walter Macfarren — Symphony in B flat major" caption={null} className="w-full mt-0" showNavigation={false} cover={<div className="relative w-full h-full bg-[#211c16] overflow-hidden"><img src={import.meta.env.BASE_URL+'assets/aistudio/photo_200faca6.webp?v=4'} alt="Walter Macfarren" className="absolute inset-0 w-full h-full object-contain"/><div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-[#e5c16b] font-serif" style={{opacity:player.isPlaying?1:0,transition:'opacity 3s ease',background:'rgba(0,0,0,.35)',textShadow:'0 2px 4px #000'}}><div className="text-2xl leading-tight">Symphony in B flat major</div><div className="mt-2 text-lg">1879</div></div></div>}/><div className="px-3 py-3 flex flex-wrap gap-2">{[{label:'1st mov',time:0},{label:'2nd mov',time:571},{label:'3rd mov',time:1015.5},{label:'4th mov',time:1227}].map(movement=><button key={movement.label} type="button" onClick={()=>movement.time===0?player.playFromStart():player.seekWithFade(movement.time)} className="inline-flex items-center gap-1 border border-stone-300 rounded px-2 py-1 font-serif text-xs bg-white hover:bg-amber-50 cursor-pointer">{movement.label}</button>)}</div><div className="px-3 pb-4"><MacfarrenBiography player={player}/></div></div>;
}
function CardRecordingPlayer({cardId,name,videoId,work}:{cardId:string;name:string;videoId:string;work:string}){
 const player=useYouTubeWorkPlayer(videoId);
 return <FramedYouTubePlayer player={player} iframeId={cardId+'-card-'+videoId} title={name+' — '+work} caption={name+' — '+work} className="w-full mt-0" showNavigation={false}/>;
}
function CardRecordings({article}:{article:CarouselCard}){
 const holder=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(false);
 useEffect(()=>{const element=holder.current;if(!element)return;if(!('IntersectionObserver' in window)){setVisible(true);return;}const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){setVisible(true);observer.disconnect();}},{rootMargin:'100px'});observer.observe(element);return()=>observer.disconnect();},[]);
 return <div ref={holder} className="space-y-4 min-h-[240px]">{visible&&cardRecordings[article.id].map(recording=><CardRecordingPlayer key={recording.videoId} cardId={article.id} name={article.name} {...recording}/>)}</div>;
}

const savedCarouselPositions = new Map<string, number>();

export interface CarouselCard {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote?: string;
  notableWork: string;
  category: 'archive' | 'to-follow';
  tags: string[];
}

interface CardsCarouselProps {
  cards: CarouselCard[];
  onSelectCard?: (id: string) => void;
  centerControls?: boolean;
  showAlphaIndex?: boolean;
  alphaIndexTitle?: string;
}

const splitNameBySurname = (fullName: string): { surname: string; forenames: string } => {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { surname: fullName.trim(), forenames: '' };
  }
  const surname = parts[parts.length - 1];
  const forenames = parts.slice(0, -1).join(' ');
  return { surname, forenames };
};

export const CardsCarousel: React.FC<CardsCarouselProps> = ({
  cards,
  onSelectCard,
  centerControls = false,
  showAlphaIndex = false,
  alphaIndexTitle = 'Full Works Composers (A–Z)',
}) => {
  const selectCard=(id:string)=>{try{sessionStorage.setItem('fc-current-composer:'+import.meta.env.BASE_URL,id);}catch{}onSelectCard?.(id);};
  useSharedComposer(cards,selectCard);
  const [controlsHost,setControlsHost]=useState<HTMLElement|null>(null);
  useEffect(()=>{setControlsHost(document.getElementById('carousel-top-controls'));},[]);
  const carouselRef = useRef<HTMLDivElement>(null);
  const positionKey = cards.map(card=>card.id).join('|');
  useLayoutEffect(()=>{const el=carouselRef.current;if(!el)return;el.scrollTo({left:savedCarouselPositions.get(positionKey)??0,behavior:'instant'});const save=()=>savedCarouselPositions.set(positionKey,el.scrollLeft);el.addEventListener('scroll',save,{passive:true});return()=>{save();el.removeEventListener('scroll',save);};},[positionKey]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [isAlphaModalOpen, setIsAlphaModalOpen] = useState(false);

  const sortedCardsBySurname = useMemo(
    () =>
      [...cards].sort((a, b) => {
        const aParts = splitNameBySurname(a.name);
        const bParts = splitNameBySurname(b.name);
        const surnameCmp = aParts.surname.localeCompare(bParts.surname, 'en-GB', { sensitivity: 'base' });
        if (surnameCmp !== 0) return surnameCmp;
        return aParts.forenames.localeCompare(bParts.forenames, 'en-GB', { sensitivity: 'base' });
      }),
    [cards]
  );

  useEffect(() => {
    if (!isAlphaModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsAlphaModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAlphaModalOpen]);

  // Drag tracking refs
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftPosRef = useRef(0);
  const hasDraggedRef = useRef(false);

  // Accurately determine which card is closest to the left edge of the visible carousel
  const updateCurrentIndex = useCallback(() => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const articles = container.querySelectorAll<HTMLElement>('article');
    if (articles.length === 0) return;

    const currentScroll = container.scrollLeft;
    let closestIdx = 0;
    let minDistance = Infinity;

    articles.forEach((art, idx) => {
      const artLeft = art.offsetLeft - container.offsetLeft;
      const distance = Math.abs(artLeft - currentScroll);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });

    setCurrentIndex(closestIdx);
  }, []);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;

    const handleScroll = () => {
      updateCurrentIndex();
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    // Initial calculation after layout
    const timer = setTimeout(updateCurrentIndex, 100);

    return () => {
      clearTimeout(timer);
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [updateCurrentIndex, cards.length]);

  // Window-level mouseup cleanup to avoid sticking if mouse leaves carousel
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        setIsMouseDown(false);
        updateCurrentIndex();
      }
    };

    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, [updateCurrentIndex]);

  const scrollToIndex = (idx: number) => {
    if (!carouselRef.current) return;
    const container = carouselRef.current;
    const articles = container.querySelectorAll<HTMLElement>('article');
    if (articles[idx]) {
      const target = articles[idx];
      const targetLeft = target.offsetLeft - container.offsetLeft;
      container.scrollTo({
        left: targetLeft,
        behavior: 'smooth'
      });
      setCurrentIndex(idx);
    }
  };

  const scrollPrev = () => {
    if (!carouselRef.current || cards.length === 0) return;
    const targetIdx = (currentIndex - 1 + cards.length) % cards.length;
    scrollToIndex(targetIdx);
  };

  const scrollNext = () => {
    if (!carouselRef.current || cards.length === 0) return;
    const targetIdx = (currentIndex + 1) % cards.length;
    scrollToIndex(targetIdx);
  };

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!carouselRef.current) return;
    isDraggingRef.current = true;
    hasDraggedRef.current = false;
    startXRef.current = e.pageX - carouselRef.current.offsetLeft;
    scrollLeftPosRef.current = carouselRef.current.scrollLeft;
    setIsMouseDown(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - carouselRef.current.offsetLeft;
    const walk = x - startXRef.current;
    if (Math.abs(walk) > 5) {
      hasDraggedRef.current = true;
    }
    carouselRef.current.scrollLeft = scrollLeftPosRef.current - walk;
  };

  const handleMouseUp = () => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setIsMouseDown(false);
      updateCurrentIndex();
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Controls: Navigation Arrows & Position Counter */}
      {((controls: React.ReactNode)=>controlsHost?createPortal(controls,controlsHost):controls)(
      <div className={`flex items-center ${centerControls ? 'justify-center' : 'justify-start'}`}>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={scrollPrev}
              className="h-[34px] w-[34px] inline-flex items-center justify-center rounded border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 shadow-2xs transition-all cursor-pointer hover:border-amber-900 active:scale-95"
              title="Previous composer card"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-4 h-4 text-amber-950" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="h-[34px] w-[34px] inline-flex items-center justify-center rounded border border-stone-300 bg-white hover:bg-stone-100 text-stone-800 shadow-2xs transition-all cursor-pointer hover:border-amber-900 active:scale-95"
              title="Next composer card"
              aria-label="Next card"
            >
              <ChevronRight className="w-4 h-4 text-amber-950" />
            </button>
          </div>
          <span className="font-mono text-xs text-stone-600 tracking-wider font-semibold">
            {cards.length > 0 ? `${currentIndex + 1} of ${cards.length}` : '0 of 0'}
          </span>
          {showAlphaIndex && cards.length > 0 && (
            <button
              type="button"
              onClick={() => setIsAlphaModalOpen(true)}
              className="ml-2 h-[34px] px-3 inline-flex items-center justify-center rounded border border-stone-300 bg-white hover:bg-amber-50/70 hover:border-amber-900 text-stone-800 hover:text-amber-950 font-serif text-sm font-bold leading-none tracking-wider shadow-2xs transition-all cursor-pointer active:scale-95"
              title="List composers alphabetically by surname"
              aria-label="Open A to Z composer index"
            >
              A–Z
            </button>
          )}
        </div>
      </div>

      )}

      {/* Scrolling Carousel Container */}
      <div className="relative">
        {/* Scroll Track */}
        <div
          ref={carouselRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onDragStart={(e) => e.preventDefault()}
          className={`flex gap-6 overflow-x-auto pb-6 pt-2 px-1 scrollbar-none select-none touch-pan-x ${
            isMouseDown ? 'cursor-grabbing scroll-auto' : 'cursor-grab scroll-smooth snap-x snap-mandatory'
          }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {cards.map((article) => {
            const isToFollow = article.category === 'to-follow';
            return (
              <article
                key={article.id}
                onClick={
                  !onSelectCard
                    ? undefined
                    : () => {
                        if (!hasDraggedRef.current) {
                          selectCard(article.id);
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        }
                      }
                }
                className={`${
                  isToFollow
                    ? 'w-[268px] sm:w-[314px] first:ml-auto last:mr-auto'
                    : 'w-[268px] sm:w-[314px]'
                } shrink-0 self-start snap-start bg-white rounded-lg border border-stone-200/90 overflow-hidden shadow-2xs transition-all duration-200 flex flex-col select-none ${
                  onSelectCard
                    ? 'hover:shadow-md group cursor-pointer'
                    : 'cursor-default'
                }`}
              >
                {article.id==='macfarren'?<><div className="px-5 pt-4 pb-3"><h3 className="font-serif text-xl sm:text-2xl font-bold text-black leading-snug">{article.name}</h3><p className="font-serif text-sm sm:text-base font-medium text-stone-600 tabular-nums mt-0.5">({article.dates})</p><p className="mt-2 font-serif text-base sm:text-lg text-stone-800 leading-snug">Symphony in B flat major (1879)</p></div><MacfarrenPhotoPlayer/></>:<>{/* Original portrait */}                {/* Portrait Container - cleanly proportioned photo, left-justified */}
                <div className="p-5 bg-stone-100/70 border-b border-stone-200/80 flex items-center justify-start">
                  {/* Photo */}
                  <div
                    className={`w-40 sm:w-44 ${
                      onSelectCard ? 'group-hover:border-amber-800 group/portrait' : ''
                    } aspect-3/4 overflow-hidden rounded border border-stone-300 bg-white shadow-[0_12px_22px_-2px_rgba(28,25,23,0.62),0_6px_12px_-1px_rgba(28,25,23,0.42)] shrink-0 transition-all duration-200`}
                    title={onSelectCard ? `Open article on ${article.name}` : undefined}
                  >
                    {article.image ? (
                      <img
                        src={carouselPortrait(article.image)}
                        loading="lazy" decoding="async" width={176} height={235}
                        alt={`${article.name} (${article.dates})`}
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover object-top filter grayscale contrast-105 pointer-events-none ${
                          onSelectCard ? 'group-hover/portrait:scale-105 transition-transform duration-500' : ''
                        }`}
                        draggable={false}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-b from-stone-100 to-stone-200/80 flex flex-col items-center justify-center p-3 text-center">
                        <span className="font-serif text-2xl sm:text-3xl font-bold tracking-widest text-stone-700">
                          {article.name
                            .split(' ')
                            .filter((part) => !part.startsWith('“') && !part.startsWith('"'))
                            .map((part) => part.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+/, '')[0] || '')
                            .join('')}
                        </span>
                        <span className="mt-1.5 font-mono text-[10px] text-stone-500 tabular-nums">
                          {article.dates}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

</>}
                {/* Content body */}
                {article.id!=='macfarren'&&<div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Name title with dates below */}
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 transition-colors group-hover:text-amber-900 leading-snug">
                      {article.name}
                    </h3>
                    <p className="font-serif text-sm sm:text-base font-medium text-stone-600 tabular-nums mt-0.5">
                      ({article.dates})
                    </p>

                    {/* Notable Work highlight */}
                    <div className="mt-4 pt-3 border-t border-stone-100 text-xs">
                      <div className="font-serif font-semibold text-stone-800 text-base sm:text-lg leading-snug">
                        {article.notableWork.split(/\s*·\s*|\n/).map((work, index) => <span key={index} className="block">{work}</span>)}
                      </div>
                    </div>
                  </div>

                  {/* Actions / Status footer */}

                </div>}
                {article.id!=='macfarren'&&!isToFollow&&cardRecordings[article.id]&&<div className="mx-3 mb-4" onClick={event=>event.stopPropagation()} onMouseDown={event=>event.stopPropagation()} onTouchStart={event=>event.stopPropagation()}>
                  <CardRecordings article={article}/>
                </div>}
              </article>
            );
          })}
        </div>

        {/* Dot Navigation Indicators */}
        {cards.length > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            {cards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => scrollToIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentIndex
                    ? 'w-7 bg-stone-800'
                    : 'w-2 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`Go to slide ${idx + 1}: ${card.name}`}
                title={card.name}
              />
            ))}
          </div>
        )}

        <div className="mt-2 text-center">
          <span className="font-serif italic text-xs text-stone-500">
            Use arrows, drag with mouse, or swipe horizontally to view all composers
          </span>
        </div>
      </div>

      {/* A–Z Alphabetical Composer Index Modal */}
      {showAlphaIndex && isAlphaModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setIsAlphaModalOpen(false)}
        >
          <div
            className="bg-white border-2 border-[#765B37] rounded-lg max-w-md w-full p-5 sm:p-6 shadow-2xl relative cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between pb-3 mb-4 border-b border-stone-200 gap-3">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                  {alphaIndexTitle}
                </h3>
                <p className="font-serif italic text-xs sm:text-sm text-stone-600 mt-0.5">
                  Alphabetical order by surname
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAlphaModalOpen(false)}
                className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className="divide-y divide-stone-200 bg-[#FAF8F5] border border-stone-200 rounded max-h-[245px] overflow-y-scroll alpha-index-scroll">
              {sortedCardsBySurname.map((card) => {
                const { surname, forenames } = splitNameBySurname(card.name);
                return (
                  <li key={card.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIsAlphaModalOpen(false);
                        if (onSelectCard) {
                          selectCard(card.id);
                          window.scrollTo({ top: 380, behavior: 'smooth' });
                        } else {
                          const idx = cards.findIndex((c) => c.id === card.id);
                          if (idx !== -1) scrollToIndex(idx);
                        }
                      }}
                      className="w-full px-4 py-3 text-left hover:bg-amber-50/80 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                    >
                      <div className="min-w-0">
                        <div className="font-serif text-base sm:text-lg text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
                          <span className="font-bold">{surname}</span>
                          {forenames && <span className="font-normal">, {forenames}</span>}
                        </div>
                        <div className="font-serif italic text-xs text-stone-600 truncate mt-0.5">
                          {card.notableWork.split(/\s*·\s*|\n/).map((work, index) => <span key={index} className="block">{work}</span>)}
                        </div>
                      </div>
                      <span className="font-mono text-xs text-stone-500 tabular-nums shrink-0">
                        {card.dates}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};



