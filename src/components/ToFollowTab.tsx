import React, { useState, useEffect, useRef } from 'react';
import { NormanONeillPost } from './NormanONeillPost';
import { PercyGodfreyPost } from './PercyGodfreyPost';
import { ROMorrisPost } from './ROMorrisPost';
import { WilliamSpeerPost } from './WilliamSpeerPost';
import { ArthurHerveyPost } from './ArthurHerveyPost';
import { PercySherwoodPost } from './PercySherwoodPost';
import { SamHartleyBraithwaitePost } from './SamHartleyBraithwaitePost';
import { WilliamGeorgeCusinsPost } from './WilliamGeorgeCusinsPost';
import { ErnestAustinPost } from './ErnestAustinPost';
import { EmanuelMoorPost } from './EmanuelMoorPost';
import { MaryAndersonLucasPost } from './MaryAndersonLucasPost';
import { ArthurHintonPost } from './ArthurHintonPost';
import { WilliamHenryReedPost } from './WilliamHenryReedPost';
import { CardsCarousel, CarouselCard } from './CardsCarousel';
import { ArrowLeft } from 'lucide-react';
import { trackPage } from '../lib/analytics';

export interface ToFollowArticle {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote: string;
  notableWork: string;
  tags: string[];
}

export const TO_FOLLOW_ARTICLES: ToFollowArticle[] = [
  {
    id: 'hervey',
    name: 'Arthur Hervey',
    dates: '1855–1922',
    image: `${import.meta.env.BASE_URL}assets/aistudio/arthur_hervey_portrait.webp?v=4`,
    quote: '“Writer, critic, promoter and composer”',
    notableWork: 'Tone Poem: In the East (1904)',
    tags: [
      'Arthur Hervey',
      'In the East',
      'Tone Poem',
      'On the Heights',
      'Cardiff Festival',
      'The Morning Post',
      "Queen's Hall"
    ]
  },
  {
    id: 'oneill',
    name: "Norman O’Neill",
    dates: '1875–1934',
    image: `${import.meta.env.BASE_URL}assets/aistudio/norman_oneill_portrait.webp?v=4`,
    quote: '“Music from behind the curtain”',
    notableWork: 'In Autumn — Tone Poem (1901)',
    tags: ["Norman O'Neill", 'Norman O’Neill', 'In Autumn', 'Tone Poem', 'Frankfurt Group', "Queen's Hall", 'Henry Wood']
  },
  {
    id: 'godfrey',
    name: 'Percy Godfrey',
    dates: '1859–1945',
    image: `${import.meta.env.BASE_URL}assets/aistudio/percy_godfrey_portrait.webp?v=2`,
    quote: '“From prizewinner to obscurity”',
    notableWork: 'Coronation Prize-March (1902)',
    tags: ['Percy Godfrey', 'Coronation March', 'Worshipful Company of Musicians', 'Canterbury', 'Edward VII', 'Dan Godfrey']
  },
  {
    id: 'morris',
    name: 'R. O. Morris',
    dates: '1886–1948',
    image: `${import.meta.env.BASE_URL}assets/aistudio/ro_morris_portrait.webp?v=2`,
    quote: '“The quiet composer behind the great teacher”',
    notableWork: 'Sinfonia in C major (A Little Symphony) (1928)',
    tags: ['R. O. Morris', 'Reginald Owen Morris', 'Sinfonia in C major', 'A Little Symphony', 'Arthur Bliss', 'Adrian Boult', 'Howard Ferguson', 'Gerald Finzi', 'Counterpoint']
  },
  {
    id: 'percy-sherwood',
    name: 'Percy Sherwood',
    dates: '1866–1939',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo2_199f64f0.webp`,
    quote: '“A tale of two cities and three symphonies”',
    notableWork: 'Symphony No. 2 in G major (1905)',
    tags: [
      'Percy Sherwood',
      '2nd Symphony',
      'Symphony No. 2',
      'Dresden',
      'Mendelssohn Prize',
      'Felix Draeseke',
      'SLUB Dresden',
      'Piano Concerto'
    ]
  },
  {
    id: 'braithwaite',
    name: 'Sam Hartley Braithwaite',
    dates: '1883–1947',
    image: `${import.meta.env.BASE_URL}assets/aistudio/sam_hartley_braithwaite_portrait.webp`,
    quote: '“Composer and artist”',
    notableWork: 'Elegy for Orchestra (1926)',
    tags: [
      'Sam Hartley Braithwaite',
      'Elegy',
      'Snow Picture',
      'Carnegie Collection',
      'Bournemouth',
      'Arnold Bax',
      'Royal Academy of Music',
      'Eric Coates',
      'Passmore Edwards Settlement'
    ]
  },
  {
    id: 'cusins',
    name: 'William George Cusins',
    dates: '1833–1893',
    image: `${import.meta.env.BASE_URL}assets/aistudio/cusins_portrait_bw.webp?v=4`,
    quote: '“Master of the Queen’s Musick”',
    notableWork: 'Les Travailleurs de la mer (1869)',
    tags: [
      'William George Cusins',
      'Sir William George Cusins',
      'Les Travailleurs de la mer',
      "Love's Labour's Lost",
      'Master of the Queen’s Musick',
      'Philharmonic Society',
      'Royal Academy of Music',
      'Victor Hugo',
      'Chapel Royal'
    ]
  },
  {
    id: 'austin',
    name: 'Ernest Austin',
    dates: '1874–1947',
    image: `${import.meta.env.BASE_URL}assets/aistudio/ernest_austin_portrait.webp?v=5`,
    quote: '“A late call to music”',
    notableWork: 'Variations on “The Vicar of Bray”',
    tags: [
      'Ernest Austin',
      'Frederic Austin',
      'Stella-Mary Dances',
      'Vicar of Bray',
      "The Beggar's Opera",
      'BBC Radio',
      'Board of Trade'
    ]
  },
  {
    id: 'emanuel-moor',
    name: 'Emanuel Moór',
    dates: '1863–1931',
    image: `${import.meta.env.BASE_URL}assets/aistudio/emanuel_moor_portrait.webp?v=4`,
    quote: '“Symphonies from Surrey”',
    notableWork: 'Symphony No. 3 (1895–96) · Symphony No. 5 (1901)',
    tags: [
      'Emanuel Moór',
      'Emanuel Moor',
      'Symphony No. 3',
      'Symphony No. 5',
      'Frühlingszauber',
      'In Memoriam Kossuth',
      'Surrey',
      'Lausanne'
    ]
  },
  {
    id: 'mary-anderson-lucas',
    name: 'Mary Anderson Lucas',
    dates: '1882–1952',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_8de8d51a.webp`,
    quote: '“Juggling motherhood and music”',
    notableWork: 'The Circus, suite for orchestra (1939)',
    tags: [
      'Mary Anderson Lucas',
      'Mary Anderson Juler',
      'The Circus',
      'Circus Suite',
      'Sawdust',
      'Préludes de Ballet',
      'Herbert Howells',
      'R. O. Morris',
      'Pauline Juler',
      'Leighton Lucas',
      'Henry Wood',
      'Proms'
    ]
  },
  {
    id: 'arthur-hinton',
    name: 'Arthur Hinton',
    dates: '1869–1941',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_fbef27ce.webp?v=4`,
    quote: '“A forgotten voice of British Romanticism.”',
    notableWork: 'Lancelot and Guinevere (1892)',
    tags: [
      'Arthur Hinton',
      'Lancelot and Guinevere',
      'Katharine Goodson',
      'Josef Rheinberger',
      'Royal Academy of Music',
      'Symphony No. 1',
      'Symphony No. 2',
      'Endymion',
      'Porphyria’s Lover',
      'Rottingdean'
    ]
  },
  {
    id: 'william-henry-reed',
    name: 'William “Billy” Reed',
    dates: '1875–1942',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_4693fd63.webp`,
    quote: '“Composer, violinist, and Elgar’s confidant”',
    notableWork: 'Symphony for Strings (1933)',
    tags: [
      'William Henry Reed',
      'Billy Reed',
      'Symphony for Strings',
      'Edward Elgar',
      'London Symphony Orchestra',
      'Bromley and Chislehurst Orchestra',
      'Marjorie Whyte',
      'Elgar as I Knew Him'
    ]
  }
];

export interface ToFollowTabProps {
  initialArticleId?: string | null;
}

export const ToFollowTab: React.FC<ToFollowTabProps> = ({ initialArticleId = null }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialArticleId);
  const lastTrackedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!selectedArticleId) {
      lastTrackedIdRef.current = null;
      return;
    }
    if (lastTrackedIdRef.current === selectedArticleId) return;
    lastTrackedIdRef.current = selectedArticleId;
    const article = TO_FOLLOW_ARTICLES.find((a) => a.id === selectedArticleId);
    const title =
      selectedArticleId === 'speer'
        ? 'William Henry Speer (1863–1937) — Forgotten Composers'
        : article
        ? `${article.name} (${article.dates}) — Forgotten Composers`
        : `${selectedArticleId} — Forgotten Composers`;
    trackPage(`/to-follow/${selectedArticleId}`, title);
  }, [selectedArticleId]);

  // Convert to CarouselCard items
  const toFollowCards: CarouselCard[] = TO_FOLLOW_ARTICLES.map((a) => ({
    ...a,
    category: 'to-follow'
  }));

  const handleBackToCarousel = () => {
    setSelectedArticleId(null);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  // Selected Article Views
  if (selectedArticleId === 'oneill') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <NormanONeillPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'godfrey') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <PercyGodfreyPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'morris') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <ROMorrisPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'hervey') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <ArthurHerveyPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'speer') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <WilliamSpeerPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'percy-sherwood') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <PercySherwoodPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'braithwaite') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <SamHartleyBraithwaitePost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'cusins') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <WilliamGeorgeCusinsPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'austin') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <ErnestAustinPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'emanuel-moor') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <EmanuelMoorPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'mary-anderson-lucas') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <MaryAndersonLucasPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'arthur-hinton') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <ArthurHintonPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  if (selectedArticleId === 'william-henry-reed') {
    return (
      <div className="space-y-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4">
          <button
            onClick={handleBackToCarousel}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded font-serif text-sm font-semibold transition-colors cursor-pointer shadow-2xs group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1 text-amber-900" />
            <span>Back to Cards Carousel</span>
          </button>
        </div>
        <WilliamHenryReedPost onBack={handleBackToCarousel} />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header bar: Centred title on the page */}
      <div className="border-b border-stone-200/80 pb-4 text-center">
        <h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-amber-900">
          TO FOLLOW
        </h2>
      </div>

      {/* Scrolling Carousel with to-follow cards with centred controls */}
      <CardsCarousel
        cards={toFollowCards}
        centerControls={true}
      />
    </div>
  );
};
