import React,{useState} from 'react';
import {CompactRecordingPage} from './CompactRecordingPage';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ArchivalImageModal} from './ArchivalImageModal';
const asset=(file:string)=>import.meta.env.BASE_URL+'assets/aistudio/'+file;
export function EbenezerProutPost(){const [snippet,setSnippet]=useState(false);return <CompactRecordingPage><article id="ebenezer-prout-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
<h1 className="font-serif text-3xl">Ebenezer Prout (1835–1909)</h1>
<section className="font-serif text-lg leading-relaxed space-y-4">
<p>Ebenezer Prout was an English composer, organist, teacher and writer on music. Born in Oundle, Northamptonshire, he graduated from London University in 1854 and initially worked as a schoolteacher. Apart from piano lessons with Charles Salaman, his musical education was largely self-directed.</p>
<p>He served as organist at Union Chapel, Islington, and taught at the Crystal Palace School of Art, the National Training School for Music, the Royal Academy of Music and the Guildhall School of Music. In 1894 he became professor of music at Dublin University. Alongside teaching, he conducted the Borough of Hackney Choral Association and worked as a music critic and editor.</p>
<p>His books on harmony, counterpoint, fugue, musical form and orchestration became standard teaching texts. His compositions include symphonies, cantatas, chamber music and organ works. Prout died in Hackney in December 1909; his extensive music library was acquired by Trinity College Dublin.</p>
<p className="text-sm">Biographical source: <a href="https://en.wikisource.org/wiki/Dictionary_of_National_Biography,_1912_supplement/Prout,_Ebenezer" target="_blank" rel="noreferrer">Dictionary of National Biography</a>.</p>
</section>
<ArchiveAudioPlayer title="Ebenezer Prout - Symphony No. 3 (1885)" src="https://archive.org/download/prout-symphony-no-3/Prout%20Symphony%20No%203.mp3" movements={[{"label":"1st mov","time":0},{"label":"2nd mov","time":776.8555},{"label":"3rd mov","time":1337.10375},{"label":"4th mov","time":1646.7855}]} showBack/>
<section data-work-about={0} data-work-context-title="Symphony No. 3 in F major (1885)" data-work-movements={["Sostenuto assai","Larghetto espressivo","Intermezzo à la Espagnol: Poco allegretto, quasi Andantino","Finale: Allegro vivace e con fuoco"]} className="font-serif text-lg leading-relaxed space-y-4">
<h2>Symphony No. 3 (1885)</h2>
<button type="button" onClick={()=>setSnippet(true)}>♫ Score snippets</button>
<p><strong>Symphony No. 3</strong>, in F major, was written for the Birmingham Musical Festival of 1885 and first performed there that year. Novello published the score in 1885. The orchestra comprises paired woodwind, four horns, two trumpets, three trombones, timpani and strings.</p>
<p>The four movements are headed Sostenuto assai; Larghetto espressivo; Intermezzo à la Espagnol (Poco allegretto, quasi Andantino); and Finale (Allegro vivace e con fuoco). The Spanish-style intermezzo provides a contrast to the slow movement and energetic finale. The complete realisation is presented here with separate movement buttons.</p>
<p className="text-sm">Score and work details: <a href="https://imslp.org/wiki/Symphony_No.3,_Op.22_(Prout,_Ebenezer)" target="_blank" rel="noreferrer">IMSLP catalogue and published score</a>.</p>
</section>
{snippet&&<ArchivalImageModal src={asset('prout-score-a.webp')} title="Symphony No. 3 — score snippets" alt="Excerpt from Prout’s symphony" onClose={()=>setSnippet(false)}><img src={asset('prout-score-b.webp')} alt="Further score excerpt" className="w-full mt-5"/><img src={asset('prout-score-c.webp')} alt="Further score excerpt" className="w-full mt-5"/></ArchivalImageModal>}
</article></CompactRecordingPage>;}
