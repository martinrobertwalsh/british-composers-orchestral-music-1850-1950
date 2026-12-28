const JaneJosephPost=React.lazy(()=>import('./JaneJosephPost').then(module=>({default:module.JaneJosephPost})));
const FredericCowenPost=React.lazy(()=>import('./FredericCowenPost').then(module=>({default:module.FredericCowenPost})));
const PercySherwoodPost=React.lazy(()=>import('./PercySherwoodPost').then(module=>({default:module.PercySherwoodPost})));
const EbenezerProutPost=React.lazy(()=>import('./EbenezerProutPost').then(module=>({default:module.EbenezerProutPost})));
const PercyGodfreyPost=React.lazy(()=>import('./PercyGodfreyPost').then(module=>({default:module.PercyGodfreyPost})));
const ROMorrisPost=React.lazy(()=>import('./ROMorrisPost').then(module=>({default:module.ROMorrisPost})));
const NormanONeillPost=React.lazy(()=>import('./NormanONeillPost').then(module=>({default:module.NormanONeillPost})));
const ArthurHerveyPost=React.lazy(()=>import('./ArthurHerveyPost').then(module=>({default:module.ArthurHerveyPost})));
const PercyPittPost=React.lazy(()=>import('./PercyPittPost').then(module=>({default:module.PercyPittPost})));
import React, { useState, useEffect, useRef } from 'react';
const FeaturedPost=React.lazy(()=>import('./FeaturedPost').then(module=>({default:module.FeaturedPost})));
const TobiasMatthayPost=React.lazy(()=>import('./TobiasMatthayPost').then(module=>({default:module.TobiasMatthayPost})));
const CunninghamWoodsPost=React.lazy(()=>import('./CunninghamWoodsPost').then(module=>({default:module.CunninghamWoodsPost})));
const WilliamFenneyPost=React.lazy(()=>import('./WilliamFenneyPost').then(module=>({default:module.WilliamFenneyPost})));
const WilliamSpeerPost=React.lazy(()=>import('./WilliamSpeerPost').then(module=>({default:module.WilliamSpeerPost})));
import { CardsCarousel, CarouselCard } from './CardsCarousel';
import { ArrowLeft } from 'lucide-react';
import { trackPage } from '../lib/analytics';

export interface ArchiveArticle {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote: string;
  notableWork: string;
  tags: string[];
}

export const ARCHIVE_ARTICLES: ArchiveArticle[] = [
{id:'jane-joseph',name:'Jane Joseph',dates:'1894–1929',image:import.meta.env.BASE_URL+'assets/aistudio/jane-joseph.webp',quote:'',notableWork:'Bergamask (1919)',tags:['Jane Joseph','Bergamask','Gustav Holst']},
{id:'frederic-cowen',name:'Frederic H. Cowen',dates:'1852–1935',image:import.meta.env.BASE_URL+'assets/aistudio/frederic-cowen.webp',quote:'',notableWork:'Symphony No. 4 ‘The Welsh’ (1884)',tags:['Cowen','The Welsh']},
 {id:'sherwood',name:'Percy Sherwood',dates:'1866–1939',image:import.meta.env.BASE_URL+'assets/aistudio/percy-sherwood.webp',quote:'',notableWork:'Symphony No. 2 (1892)',tags:['Percy Sherwood','Symphony No. 2','Dresden']},
 {id:'prout',name:'Ebenezer Prout',dates:'1835–1909',image:import.meta.env.BASE_URL+'assets/aistudio/ebenezer-prout.webp',quote:'',notableWork:'Symphony No. 3 (1885)',tags:['Ebenezer Prout','Symphony No. 3','Birmingham']},
 {id:'godfrey',name:'Percy Godfrey',dates:'1859–1945',image:import.meta.env.BASE_URL+'assets/aistudio/percy_godfrey_portrait.webp?v=2',quote:'',notableWork:'Coronation Prize-March (1902)',tags:['Percy Godfrey','Coronation March']},
 {id:'morris',name:'R. O. Morris',dates:'1886–1948',image:import.meta.env.BASE_URL+'assets/aistudio/ro_morris_portrait.webp?v=2',quote:'',notableWork:'Sinfonia in C major (1928)',tags:['R. O. Morris','Sinfonia']},
 {id:'oneill',name:'Norman O’Neill',dates:'1875–1934',image:import.meta.env.BASE_URL+'assets/aistudio/norman_oneill_portrait.webp?v=4',quote:'',notableWork:'In Autumn — Tone Poem (1901)',tags:['Norman O’Neill','In Autumn','Tone Poem']},
 {id:'hervey',name:'Arthur Hervey',dates:'1855–1922',image:import.meta.env.BASE_URL+'assets/aistudio/arthur_hervey_portrait.webp?v=4',quote:'',notableWork:'Summer (1907)',tags:['Arthur Hervey','Summer','Tone Poem']},
 {id:'percy-pitt',name:'Percy Pitt',dates:'1869–1932',image:import.meta.env.BASE_URL+'assets/aistudio/percy_pitt_sharp.webp?v=4',quote:'',notableWork:'Coronation March (1896)',tags:['Percy Pitt']},
  {
    id: 'macfarren',
    name: 'Walter Macfarren',
    dates: '1826–1905',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo_200faca6.webp?v=4`,
    quote: '“A missing symphony finally turns up”',
    notableWork: 'Symphony (1879)',
    tags: ['Walter Macfarren', 'Symphony in Bb', 'Royal Academy of Music', 'Philharmonic']
  },
  {
    id: 'matthay',
    name: 'Tobias Matthay',
    dates: '1858–1945',
    image: `${import.meta.env.BASE_URL}assets/aistudio/tobias_matthay_portrait.webp?v=4`,
    quote: '“Orchestral secrets from a master of the piano”',
    notableWork: 'In May — Tone Poem (1883)',
    tags: ['Tobias Matthay', 'In May', 'Tone Poem', 'Bournemouth', 'Dan Godfrey', 'Piano Pedagogy', 'Royal Academy']
  },
  {
    id: 'cunningham-woods',
    name: 'Francis Cunningham Woods',
    dates: '1862–1929',
    image: `${import.meta.env.BASE_URL}assets/aistudio/cunningham_woods_portrait.webp?v=4`,
    quote: '“From the organ loft to a small village in Norfolk”',
    notableWork: 'The Gressenhall Suite for strings (1915)',
    tags: [
      'Francis Cunningham Woods',
      'The Gressenhall Suite',
      'Highgate School',
      'The Village Organist',
      'Blenheim Palace',
      'Exeter College Oxford',
      'John Stainer',
      'Arthur Sullivan',
      'Ebenezer Prout'
    ]
  },
  {
    id: 'fenney',
    name: 'William Fenney',
    dates: '1891–1957',
    image: `${import.meta.env.BASE_URL}assets/aistudio/william_fenney_portrait.webp?v=4`,
    quote: '“Bright in colour and sad in feeling”',
    notableWork: 'Pastoral for Small Orchestra (1916)',
    tags: [
      'William Fenney',
      'William J. Fenney',
      'Pastoral for Small Orchestra',
      'In Shadow',
      'Dawn',
      'Tragic Poem',
      'Granville Bantock',
      'Handsworth',
      'Birmingham',
      'Bournemouth',
      'Dan Godfrey',
      'Joseph Holbrooke'
    ]
  },
  {
    id: 'speer',
    name: 'William Henry Speer',
    dates: '1863–1937',
    image: `${import.meta.env.BASE_URL}assets/aistudio/speer_portrait_restored.webp?v=4`,
    quote: '“In the shadow of the Malverns and Elgar”',
    notableWork: 'Rhapsody in E♭ (1898) · Nocturne for strings (1907)',
    tags: [
      'William Henry Speer',
      'Rhapsody in Eb',
      'Nocturne for strings',
      'Malvern',
      'Elgar',
      'Charles Villiers Stanford',
      'Trinity College Cambridge',
      'Bournemouth',
      'Dan Godfrey'
    ]
  }
];

export interface ArchiveTabProps {
  initialArticleId?: string | null;
}

export const ArchiveTab: React.FC<ArchiveTabProps> = ({ initialArticleId = null }) => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialArticleId);
  const lastTrackedIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!selectedArticleId) {
      lastTrackedIdRef.current = null;
      return;
    }
    if (lastTrackedIdRef.current === selectedArticleId) return;
    lastTrackedIdRef.current = selectedArticleId;
    const article = ARCHIVE_ARTICLES.find((a) => a.id === selectedArticleId);
    const title = article
      ? `${article.name} (${article.dates}) — Forgotten Composers`
      : `${selectedArticleId} — Forgotten Composers`;
    trackPage(`/archive/${selectedArticleId}`, title);
  }, [selectedArticleId]);

  // Convert to CarouselCard items
  const archiveCards: CarouselCard[] = ARCHIVE_ARTICLES.map((a) => ({
    ...a,
    category: 'archive'
  }));

  const handleBackToCarousel = () => {
    setSelectedArticleId(null);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

 if(selectedArticleId==='jane-joseph')return <JaneJosephPost/>;
 if(selectedArticleId==='frederic-cowen')return <FredericCowenPost/>;
 if(selectedArticleId==='sherwood')return <PercySherwoodPost/>;
 if(selectedArticleId==='prout')return <EbenezerProutPost/>;
 if(selectedArticleId==='godfrey')return <PercyGodfreyPost onBack={handleBackToCarousel}/>;
 if(selectedArticleId==='morris')return <ROMorrisPost onBack={handleBackToCarousel}/>;
 if(selectedArticleId==='oneill')return <NormanONeillPost onBack={handleBackToCarousel}/>;
 if(selectedArticleId==='hervey')return <ArthurHerveyPost onBack={handleBackToCarousel}/>;
 if(selectedArticleId==='percy-pitt')return <PercyPittPost onBack={handleBackToCarousel}/>;
  // Selected Article Views
  if (selectedArticleId === 'macfarren') {
    return <FeaturedPost />;
  }

  if (selectedArticleId === 'matthay') {
    return <TobiasMatthayPost />;
  }

  if (selectedArticleId === 'cunningham-woods') {
    return <CunninghamWoodsPost onBack={handleBackToCarousel} />;
  }

  if (selectedArticleId === 'fenney') {
    return <WilliamFenneyPost />;
  }

  if (selectedArticleId === 'speer') {
    return (
      <div className="space-y-4">
        
        <WilliamSpeerPost onBack={handleBackToCarousel} />
      </div>
    );
  }


  return (
    <div className="w-full min-w-0">
      {/* Scrolling Carousel with archive cards */}
      <CardsCarousel
        cards={archiveCards}
        centerControls={true}
        showAlphaIndex={true}
        alphaIndexTitle="Full Works Composers (A–Z)"
        onSelectCard={(id) => {
          setSelectedArticleId(id);
          window.scrollTo({ top: 380, behavior: 'smooth' });
        }}
      />
    </div>
  );
};
