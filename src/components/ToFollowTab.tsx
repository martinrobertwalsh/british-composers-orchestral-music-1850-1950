import React,{useState} from 'react';
import {CompactSamplePost} from './CompactSamplePost';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
export interface ToFollowArticle {
  id: string;
  name: string;
  dates: string;
  image: string;
  quote: string;
  notableWork: string;
  tags: string[];
}

const ALL_TO_FOLLOW_ARTICLES: ToFollowArticle[] = [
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


export const TO_FOLLOW_ARTICLES = ALL_TO_FOLLOW_ARTICLES.filter(article=>['oneill','hervey','morris','godfrey'].includes(article.id)).map(article=>({...article,quote:'',notableWork:article.id==='hervey'?'Summer (1907)':article.id==='morris'?'Sinfonia in C major — 2nd movement (1928)':article.notableWork}));

export interface ToFollowTabProps {initialArticleId?:string|null;}
const SAMPLE_WORKS:Record<string,{work:string;workDate:string;videoId:string}>={
 oneill:{work:'In Autumn',workDate:'1901',videoId:'8WcHupPBhRI'},
 hervey:{work:'Summer',workDate:'1907',videoId:'FsE7nqA5dT8'},
 morris:{work:'Sinfonia in C major — 2nd movement',workDate:'1928',videoId:'VW4pC2-k5tw'},
 godfrey:{work:'Coronation Prize March',workDate:'1902',videoId:'m3VZtszG4z0'}
};
export const ToFollowTab:React.FC<ToFollowTabProps>=({initialArticleId=null})=>{
 const [selectedId,setSelectedId]=useState<string|null>(initialArticleId);
 const selected=TO_FOLLOW_ARTICLES.find(article=>article.id===selectedId);
 const selectedWork=selectedId?SAMPLE_WORKS[selectedId]:undefined;
 if(selected&&selectedWork)return <CompactSamplePost name={selected.name} dates={selected.dates} {...selectedWork} onBack={()=>{setSelectedId(null);window.scrollTo({top:380,behavior:'smooth'});}}/>;
 const cards:CarouselCard[]=TO_FOLLOW_ARTICLES.map(article=>({...article,category:'to-follow'}));
 return <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8"><div className="border-b border-stone-200/80 pb-4 text-center"><h2 className="font-serif text-xl sm:text-2xl font-bold tracking-wide text-amber-900">SAMPLES <span className="font-normal text-stone-500 text-lg sm:text-xl">– for future completion</span></h2></div><CardsCarousel cards={cards} centerControls={true} onSelectCard={id=>{if(SAMPLE_WORKS[id]){setSelectedId(id);window.scrollTo({top:380,behavior:'smooth'});}}}/></div>;
};
