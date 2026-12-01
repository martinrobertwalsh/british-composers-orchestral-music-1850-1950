import React,{useEffect,useRef,useState} from 'react';
const samplePortraits:Record<string,string>={"Arthur Hervey":"assets/aistudio/arthur_hervey_portrait.webp?v=4","Norman O’Neill":"assets/aistudio/norman_oneill_portrait.webp?v=4","Percy Godfrey":"assets/aistudio/percy_godfrey_portrait.webp?v=2","R. O. Morris":"assets/aistudio/ro_morris_portrait.webp?v=2","Percy Sherwood":"assets/aistudio/photo2_199f64f0.webp","Sam Hartley Braithwaite":"assets/aistudio/sam_hartley_braithwaite_portrait.webp","William George Cusins":"assets/aistudio/cusins_portrait_bw.webp?v=4","Ernest Austin":"assets/aistudio/ernest_austin_portrait.webp?v=5","Emanuel Moór":"assets/aistudio/emanuel_moor_portrait.webp?v=4","Mary Anderson Lucas":"assets/aistudio/photo_8de8d51a.webp","Arthur Hinton":"assets/aistudio/photo_fbef27ce.webp?v=4","William “Billy” Reed":"assets/aistudio/photo_4693fd63.webp"};
interface CoverDetails{composerName?:string;dates?:string;portraitSrc?:string;workTitle?:string;workSubtitle?:string;}
export function FullRecordingCover({title,details,sample=false}:{title:string;details?:CoverDetails;sample?:boolean}){
 const root=useRef<HTMLDivElement>(null);
 const [discovered,setDiscovered]=useState<CoverDetails>({});
 useEffect(()=>{
  const article=root.current?.closest('article');
  const heading=article?.querySelector('h1')?.textContent?.trim()||'';
  const dateMatch=heading.match(/\(?([12]\d{3}\s*[–—-]\s*[12]\d{3})\)?/);
  const name=heading.replace(/\s*\(?[12]\d{3}\s*[–—-]\s*[12]\d{3}\)?/,'').trim();
  const parts=title.split(/\s+[—–-]\s+/);
  const portrait=article?.querySelector<HTMLImageElement>('figure img');
  setDiscovered({composerName:name||parts[0],dates:dateMatch?.[1]||'',portraitSrc:portrait?.src||(samplePortraits[name]?import.meta.env.BASE_URL+samplePortraits[name]:undefined),workTitle:sample?(article?.querySelector('h2')?.textContent?.trim()||parts.slice(1).join(' — ')):(parts.length>1?parts.slice(1).join(' — '):title)});
 },[title,sample]);
 const cover={...discovered,...details};
 const work=[cover.workTitle,cover.workSubtitle].filter(Boolean).join(' — ');
 const plainWork=work
  .replace(/\bOp(?:us)?\.?\s*\d+[a-z]?(?:\s*[,;]?\s*No\.?\s*\d+)?/gi,'')
  .replace(/\([^)]*\b(?:18|19|20)\d{2}[^)]*\)/g,'')
  .replace(/\b(?:18|19|20)\d{2}(?:\s*[–—-]\s*\d{2,4})?\b/g,'')
  .replace(/\s*[,;–—-]\s*(?=$)/g,'').replace(/\s*[,;]\s*(?=[–—-])/g,'')
  .replace(/\s*[–—-]\s*$/,'').replace(/\s{2,}/g,' ').trim();
 return <div ref={root} className="relative w-full h-full bg-white text-stone-900 flex flex-col items-center justify-center px-[8%] text-center" style={{containerType:'inline-size',fontFamily:"'Cormorant Garamond', Georgia, serif"}}>
  <div className={sample?'absolute top-[25%] left-[8%] w-[84%] h-[38%] flex flex-col justify-center items-center':''}>
   <div style={{fontSize:plainWork.length>65?'4.5cqw':'6.2cqw',lineHeight:1.15}}>{plainWork}</div>
   <div style={{fontSize:'4.3cqw',lineHeight:1.12,marginTop:'3cqw'}}>{cover.composerName}</div>
  </div>
  {sample&&<div className="absolute bottom-[9%] left-[8%] w-[84%]" style={{fontSize:'3.7cqw',fontWeight:700,letterSpacing:'0.06em'}}>SAMPLE ONLY</div>}
 </div>;
}
