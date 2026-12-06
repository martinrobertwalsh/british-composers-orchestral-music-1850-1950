import React,{useId,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {X} from 'lucide-react';
const CompactSamplePost=React.lazy(()=>import('./CompactSamplePost').then(module=>({default:module.CompactSamplePost})));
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
    notableWork: 'Sinfonia (A Little Symphony) (1928)',
    tags: ['R. O. Morris', 'Reginald Owen Morris', 'Sinfonia in C major', 'A Little Symphony', 'Arthur Bliss', 'Adrian Boult', 'Howard Ferguson', 'Gerald Finzi', 'Counterpoint']
  },
  {
    id: 'percy-sherwood',
    name: 'Percy Sherwood',
    dates: '1866–1939',
    image: `${import.meta.env.BASE_URL}assets/aistudio/photo2_199f64f0.webp`,
    quote: '“A tale of two cities and three symphonies”',
    notableWork: 'Symphony No. 2 (1905)',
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


export const TO_FOLLOW_ARTICLES = ALL_TO_FOLLOW_ARTICLES.filter(article=>['morris','godfrey'].includes(article.id)).map(article=>({...article,quote:'',notableWork:article.id==='morris'?'Sinfonia — 2nd movement (1928)':article.notableWork}));

export interface ToFollowTabProps {initialArticleId?:string|null;}
const SAMPLE_WORKS:Record<string,{work:string;workDate:string;videoId:string;movements?:readonly string[]}>={
 morris:{work:'Sinfonia in C major — 2nd movement',workDate:'1928',videoId:'VW4pC2-k5tw',movements:["Allegro","Andante mosso","Tempo di Gavotto, con anima","Ciacona: Maestoso assai"]},
 godfrey:{work:'Coronation Prize March',workDate:'1902',videoId:'m3VZtszG4z0'}
};
function GodfreyArchivePopup({title,children,inline=false,icon}:{title:string;children:React.ReactNode;inline?:boolean;icon?:string}) {
 const dialog=useRef<HTMLDialogElement>(null);
 const titleId=useId();
 const buttonClass=inline?'cursor-pointer font-semibold text-amber-900 underline underline-offset-2':'cursor-pointer rounded-md border border-stone-300 bg-white px-4 py-2 font-serif text-base font-semibold text-amber-900 hover:bg-amber-50';
 return <span className={inline?undefined:'my-6 block text-center'}>
  <button type="button" aria-haspopup="dialog" className={buttonClass} onClick={()=>dialog.current?.showModal()}>{icon&&<span aria-hidden="true">{icon} </span>}{title}</button>
  {createPortal(<dialog ref={dialog} aria-modal="true" aria-labelledby={titleId} className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-3xl space-y-4 overflow-y-auto rounded-lg border border-[#bda77e] bg-[#FAF8F5] p-4 text-left font-serif shadow-2xl backdrop:bg-stone-950/75 sm:p-6" onClick={event=>event.stopPropagation()}>
   <header className="flex items-start justify-between gap-4">
    <h3 id={titleId} className="font-serif text-lg font-bold text-amber-900">{title}</h3>
    <button type="button" autoFocus aria-label="Close" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded hover:bg-stone-100" onClick={()=>dialog.current?.close()}><X aria-hidden="true" className="size-9"/></button>
   </header>
   {children}
  </dialog>,document.body)}
 </span>;
}
const sampleReading:Record<string,{biography:React.ReactNode;workNotes:React.ReactNode}> = {
 godfrey:{biography:<>
  <p>Godfrey began his studies at the University of Durham and then at the Royal Academy of Music, where his teachers included Sir George Macfarren and Ebenezer Prout. The Dutch violinist and composer Berthold Tours, who became a close friend, was also an important early influence.</p>
  <p>After graduating he became a schoolmaster in Bengeo, Hertford before being appointed music-master and organist at{' '}
   <GodfreyArchivePopup title="The King’s School, Canterbury" inline><img src={import.meta.env.BASE_URL + 'assets/aistudio/1910_Common_Room_df2c1dc6.webp'} alt="The King’s School, Canterbury, common room photograph, 1910" loading="lazy" className="mx-auto mt-4 h-auto max-w-full"/></GodfreyArchivePopup>, a position he occupied for over 25 years. He conducted the East Kent Orchestra.</p>
  <p>In 1900 he claimed the Lesley Alexander Prize with his Piano Quintet in E flat, judged by a panel of London critics. And two years later he won a nationwide competition for a grand Coronation March to celebrate the crowning of King Edward VII instigated by The Worshipful Company of Musicians.</p>
  <p>Orchestral music was continuously being produced alongside his school duties and local conducting, resulting in a substantial catalogue of work, including four symphonies.</p>
  <p>Sadly most of his compositions are now lost and apart from the Coronation March only his 4th Symphony and a ballet suite survive.</p>
  <p>His later years saw a slide into obscurity. His fame was short lived and despite still avidly composing he never seemed to regain the recognition that he strived for. We have documentation which goes to show a rather wistful figure still living in a bygone age.</p>
  <GodfreyArchivePopup title="Recollections of John Searle" icon="❞">
   <blockquote className="mt-4 border-l-2 border-amber-800 pl-4 text-left italic">
    <p>&ldquo;One summer Sunday afternoon, as I sat practising at my turn-of-the-century, eight-foot Erard grand piano in our drawing room, a tall, imposing, elderly gentleman, wearing a panama and flannels rang the doorbell. He introduced himself as Percy Godfrey, a composer of whom I had vaguely heard, who had also recently left the Kent coast and was now living with his sister, Ethel Weir, at Sunningdale, No. 25 Spencer Road. He said he had heard me playing when passing the house on his way to watch the cricket at Molesey Cricket Club.&rdquo;</p>
    <p>&ldquo;My mother invited Mr. Godfrey in for a cup of tea and a chat with me and with my father, who had been a professional violinist and played with the Plymouth Symphony Orchestra in his youth and from then on, it became a regular arrangement that he would call in on Sunday afternoons for an hour or so in order to discuss music, comment upon my pianistic progress (or lack of) and show me his latest compositions, which I was expected to sight read, without preparation, from his hand-written manuscript! These visits continued for a number of years, during which I had the benefit of his expertise and learned about his life in general.&rdquo;</p>
    <p>&ldquo;Percy Godfrey had been Master of Music at King’s School, Canterbury for many years before retirement and had won a prize in a competition to write a March for the Coronation of Edward VII. The music was actually used during the ceremony itself and some forty years later he played me his piano arrangement of the work and gave me a copy. Percy composed prolifically and wrote for the piano, voice, choral and instrumental groups, as well as for full orchestra and he once did me the honour of copying, by hand, two piano compositions for me to play, the signed manuscripts of which I still have.&rdquo;</p>
    <p>&ldquo;Apparently, during the 1920s, Percy Godfrey was often confused with the, then, conductor of the Bournemouth Concert Orchestra, Sir Dan Godfrey, of the prominent musical family, who would sometimes include Percy’s compositions in his concerts with Percy himself conducting them. Percy didn’t seem to mind being associated with the better-known Dan, although they were not related in any way and it seems he was almost absorbed into the family!&rdquo;</p>
    <p>&ldquo;After a few years of very rewarding meetings and musical advice from Percy Godfrey and as WWII entered its final year, I had a telephone call from his sister, in February 1945, telling me that he had passed away suddenly in the house in Spencer Road. She asked me to call in to collect some items that he had wanted me to have, including some unpublished, signed and dated, manuscripts, which I still have in my possession.&rdquo;</p>
    <footer>John Edward Searle</footer>
   </blockquote>
  </GodfreyArchivePopup>
  <p>Seven years before his death he left some of his scores to the keeping of The Worshipful Company of Musicians, the very same, who ran the competition back in 1902. A letter from Percy is below &mdash; the final paragraph makes for heartbreaking reading.</p>
  <GodfreyArchivePopup title="Letter from Percy Godfrey (2nd March 1938)" icon="✉">
   <figure className="mx-auto my-4 max-w-lg">
    <img src={import.meta.env.BASE_URL + 'assets/aistudio/godfrey_letter.webp'} alt="Percy Godfrey’s handwritten letter to Colonel Newton, dated 2 March 1938" loading="lazy" className="h-auto w-full"/>
   </figure>
   <blockquote className="text-left">
    <p>32, Bouverie Square, Folkestone<br/>2nd March, 1938</p>
    <p>Dear Colonel Newton</p>
    <p>I am most grateful to the Musicians’ Company for giving a harbourage to my works. You will see by enclosed notices that I have some excuse for my unwillingness to destroy them. The Overture and one opera has had several performances, with good notices (I am keeping that work for the present on the chance of more performances).</p>
    <p>I am, more or less, laid by, owing to bronchitis nowadays, which makes it impossible to come to London, for instance, and make personal efforts for a hearing. Moreover, there is no chance of a hearing without substantial financial backing, and though a small income makes me independent to a certain extent, it is not enough to allow finding a fairly large sum for a hearing, even were I disposed to this. Some years ago I did get into touch with influential quarters in the theatrical world, only to be turned down without even a glance at the work after eighteen months. The piano and vocal scores are in one parcel, the orchestral score is in the white case, should anyone ever be anxious to look at them. I am asking you to accept the libretto of the Opera Bouffe for yourself as a curio or record of [handwritten words unclear]. I wonder if you will spot the hero. Both these works were written twenty years ago. It may interest you to learn that for the past fifteen years, if I make an average of £10 a year, I consider myself fortunate.</p>
    <p>Please convey my appreciative thanks to the Company. Possibly it would be more commonsensical to destroy them, but I haven’t the heart to do it myself, so I leave this to the future and the Company.</p>
    <p>Yours very sincerely,<br/>Percy Godfrey</p>
   </blockquote>
  </GodfreyArchivePopup>
 </>,workNotes:<>
  <p>Godfrey&apos;s definitive public triumph came in 1902 when The Worshipful Company of Musicians announced a nationwide competition for a grand Coronation March to celebrate the crowning of King Edward VII. No fewer than 189 composers submitted anonymous scores. The adjudicators, Sir Walter Parratt (Master of the King’s Musick), Sir Hubert Parry, and Sir Frederick Bridge, unanimously awarded the first prize and Gold Medal to Godfrey for his <em>Coronation Prize-March in C</em>.</p>
  <GodfreyArchivePopup title="Newspaper cutting &amp; silk score replica">
   <figure className="mx-auto my-4 max-w-lg">
    <img src={import.meta.env.BASE_URL + 'assets/aistudio/godfrey_march_newspaper.webp'} alt="Contemporary newspaper cutting about Percy Godfrey’s Coronation Prize-March" loading="lazy" className="h-auto w-full"/>
    <figcaption>Contemporary newspaper cutting</figcaption>
   </figure>
   <figure className="mx-auto my-4 max-w-lg">
    <img src={import.meta.env.BASE_URL + 'assets/aistudio/godfrey_march_silk.webp'} alt="Silk score replica of Percy Godfrey’s Coronation Prize-March" loading="lazy" className="h-auto w-full"/>
    <figcaption>Silk score replica</figcaption>
   </figure>
  </GodfreyArchivePopup>
  <p>The march was played at the coronation in Westminster Abbey in August 1902. The Company record shows that sales of the sheet music raised £866 for the King Edward VII Hospital Fund.</p>
  <blockquote className="relative my-5 overflow-hidden rounded-md border border-stone-300 bg-white py-5 pr-5 pl-12 shadow-sm before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-8 before:border-r before:border-amber-800/40 before:bg-[radial-gradient(circle_at_center,_white_5px,_#d6d3d1_6px,_transparent_7px)] before:bg-[length:100%_3rem]">
   <p>Like most works in this genre the music is in an ABA shape. The principal march material is stately and memorable.</p>
   <p>The slow middle section <strong className="text-amber-900">(01:48)</strong> follows on with a simple but memorable legato theme.</p>
   <p>The recap appears with a longer than expected coda <strong className="text-amber-900">(04:20)</strong>, perfectly balanced and suitably dramatic.</p>
   <p>The overall feel in this 5 minute offering is one of happiness and joy. Its melodic construction was sufficiently straightforward and cheerful to be readily appreciated by a large audience.</p>
  </blockquote>
  <h3>Contemporary reviews</h3>
  <blockquote>
   <p>&ldquo;The award in the Coronation March competition instituted by the Worshipful Company of Musicians has been made to Mr. Percy Godfrey, of The King’s School, Canterbury. There were 189 competitors, and the judges were Sir Walter Parratt, Sir Hubert Parry, and Sir Frederick Bridge. Mr. Godfrey’s march is a vigorous, scholarly, and spirited composition, admirably calculated for ceremonial display, with a trio theme of striking breadth and dignity.&rdquo;</p>
   <p><cite>The Musical Times</cite> (1902)</p>
  </blockquote>
  <blockquote>
   <p>&ldquo;Mr. Godfrey has captured the exact martial and regal temper demanded by the national celebration. The march is scored with exceptional brilliance and surety of hand, and its central melody possesses that infectious, uplifting nobility that belongs to our finest English ceremonial music.&rdquo;</p>
   <p><cite>The Times</cite> (1902)</p>
  </blockquote>
 </>},
 morris:{biography:<p>Reginald Owen Morris (1886–1948) was a British composer, music scholar and teacher. He taught composition and counterpoint at the Royal College of Music and wrote textbooks including Contrapuntal Technique in the Sixteenth Century. His own music includes chamber works and orchestral scores.</p>,workNotes:<p>Morris drafted this four-movement Sinfonia in 1928–29. Manuscripts are preserved at the Royal College of Music and New College, Oxford, under several titles, including A Little Symphony and Sinfonietta. This sample is the second movement, Andante mosso. The concluding ciacona uses a variation form rooted in earlier music.</p>},
};
export const ToFollowTab:React.FC<ToFollowTabProps>=({initialArticleId=null})=>{
 const [selectedId,setSelectedId]=useState<string|null>(initialArticleId);
 const selected=TO_FOLLOW_ARTICLES.find(article=>article.id===selectedId);
 const selectedWork=selectedId?SAMPLE_WORKS[selectedId]:undefined;
 if(selected&&selectedWork)return <CompactSamplePost name={selected.name} dates={selected.dates} {...selectedWork} {...sampleReading[selected.id]} onBack={()=>{setSelectedId(null);window.scrollTo({top:380,behavior:'smooth'});}}/>;
 const cards:CarouselCard[]=TO_FOLLOW_ARTICLES.map(article=>({...article,category:'to-follow'}));
 return <div className="w-full min-w-0"><CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" showAlphaIndex cards={cards} centerControls={true} onSelectCard={id=>{if(SAMPLE_WORKS[id]){setSelectedId(id);window.scrollTo({top:380,behavior:'smooth'});}}}/></div>;
};
