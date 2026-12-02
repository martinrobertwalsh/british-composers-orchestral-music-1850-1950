import React,{useEffect,useRef,useState} from 'react';
import {X} from 'lucide-react';
import {FramedYouTubePlayer} from './FramedYouTubePlayer';
import {useYouTubeWorkPlayer,type YouTubeWorkPlayerController} from '../utils/youtubePlayer';
import {CardPopupContext} from '../utils/CardPopupContext';

type Recording={videoId:string;title:string;date:string;snippet?:string;movements?:number[]};
const recordings:Record<string,Recording[]>={
 'percy-pitt':[{videoId:'-6HZxgXJLDI',title:'Coronation March',date:'1896',snippet:'snippet_c9d6eaeb.jpg'}],
 matthay:[{videoId:'40F3rR1Oa3g',title:'In May',date:'1883',snippet:'image_39994c25.png'}],
 'cunningham-woods':[{videoId:'ycqz2UDNdq0',title:'The Gressenhall Suite for strings',date:'1915',snippet:'snippet_a12f8c09.jpg',movements:[0,124,305,533]}],
 fenney:[{videoId:'rEgbrM6bUms',title:'Pastoral for Small Orchestra',date:'1916',snippet:'snippet_42e65931.jpg'}],
 speer:[{videoId:'YaoSnd5XOdY',title:'Rhapsody in E flat',date:'1898'},{videoId:'oLGJG2fb7fw',title:'Nocturne for strings',date:'1907',snippet:'snippet_acdcb2b8.jpg'}],
};
const pages:Record<string,React.LazyExoticComponent<React.ComponentType<any>>>={
 'percy-pitt':React.lazy(()=>import('./PercyPittPost').then(m=>({default:m.PercyPittPost}))),
 matthay:React.lazy(()=>import('./TobiasMatthayPost').then(m=>({default:m.TobiasMatthayPost}))),
 'cunningham-woods':React.lazy(()=>import('./CunninghamWoodsPost').then(m=>({default:m.CunninghamWoodsPost}))),
 fenney:React.lazy(()=>import('./WilliamFenneyPost').then(m=>({default:m.WilliamFenneyPost}))),
 speer:React.lazy(()=>import('./WilliamSpeerPost').then(m=>({default:m.WilliamSpeerPost}))),
};
function PhotoRecording({recording,image,name,register}:{recording:Recording;image:string;name:string;register:(id:string,player:YouTubeWorkPlayerController)=>void}){
 const player=useYouTubeWorkPlayer(recording.videoId);
 useEffect(()=>register(recording.videoId,player),[player,recording.videoId,register]);
 return <><FramedYouTubePlayer player={player} iframeId={'card-photo-'+recording.videoId} title={name+' — '+recording.title} caption={null} showNavigation={false} className="w-full mt-0" cover={<div className="relative w-full h-full overflow-hidden bg-[#211c16]"><img src={image} alt={name} className="absolute inset-0 w-full h-full object-contain"/><div className="absolute inset-0 flex flex-col items-center justify-center px-4 font-serif text-center text-[#e5c16b]" style={{opacity:player.isPlaying?1:0,transition:'opacity 3s ease',background:'rgba(0,0,0,.35)',textShadow:'0 2px 4px #000'}}><div className="text-2xl leading-tight">{recording.title}</div><div className="mt-2 text-lg">{recording.date}</div></div></div>}/>{recording.movements&&<div className="flex flex-wrap gap-2 px-3 py-3">{recording.movements.map((time,index)=><button key={time} type="button" onClick={()=>time===0?player.playFromStart():player.seekWithFade(time)} className="border border-stone-300 rounded px-2 py-1 font-serif text-xs bg-white hover:bg-amber-50 cursor-pointer">{['1st','2nd','3rd','4th'][index]} mov</button>)}</div>}</>;
}
function BritishCompleteCardContent({id,name,dates,image}:{id:string;name:string;dates:string;image:string}){
 const [mode,setMode]=useState<string|null>(null);const dialog=useRef<HTMLDialogElement>(null);const oldOverflow=useRef('');const playerRegistry=useRef<Record<string,YouTubeWorkPlayerController>>({});
 const [,setRevision]=useState(0);
 const register=React.useCallback((key:string,player:YouTubeWorkPlayerController)=>{const previous=playerRegistry.current[key];playerRegistry.current[key]=player;if(!previous||previous.isPlaying!==player.isPlaying||previous.currentTime!==player.currentTime||previous.isBuffering!==player.isBuffering||previous.isLoading!==player.isLoading||previous.playbackError!==player.playbackError)setRevision(value=>value+1);},[]);
 const close=()=>{dialog.current?.close();setMode(null);document.body.style.overflow=oldOverflow.current;};
 const open=(next:string)=>{oldOverflow.current=document.body.style.overflow;document.body.style.overflow='hidden';setMode(next);dialog.current?.showModal();};
 useEffect(()=>()=>{if(dialog.current?.open)document.body.style.overflow=oldOverflow.current;},[]);
 const Page=pages[id];const works=recordings[id];
 return <div className="w-full" onClick={e=>e.stopPropagation()} onMouseDown={e=>e.stopPropagation()} onTouchStart={e=>e.stopPropagation()}><div className="px-5 pt-4 pb-3"><h3 className="font-serif text-xl sm:text-2xl font-bold text-black leading-snug">{name}</h3><p className="font-serif text-sm sm:text-base text-stone-600 mt-0.5">({dates})</p>{works.map(work=><p key={work.videoId} className="mt-2 font-serif text-base sm:text-lg text-stone-800 leading-snug">{work.title} ({work.date})</p>)}</div><div className="space-y-4">{works.map(work=><PhotoRecording key={work.videoId} recording={work} image={image} name={name} register={register}/>)}</div><div className="px-3 py-4 flex flex-wrap gap-x-4 gap-y-2"><button type="button" onClick={()=>open('page')} className="font-serif text-base text-amber-900 underline underline-offset-4 cursor-pointer">Brief biography</button>{works.filter(work=>work.snippet).map(work=><button key={work.videoId} type="button" onClick={()=>open(work.snippet!)} className="font-serif text-base text-amber-900 underline underline-offset-4 cursor-pointer">Score snippet{works.filter(w=>w.snippet).length>1?' — '+work.title:''}</button>)}</div><dialog ref={dialog} aria-labelledby={'popup-title-'+id} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}} className="w-[calc(100%-2rem)] max-w-4xl max-h-[85dvh] overflow-y-auto overscroll-contain rounded-lg border border-[#bda77e] bg-[#FAF8F5] text-stone-900 backdrop:bg-black/70"><div className="sticky top-0 z-40 p-4 bg-[#FAF8F5] border-b border-stone-200 flex justify-between gap-4"><h2 id={'popup-title-'+id} className="font-serif text-2xl text-amber-900">{mode==='page'?name:'Score snippet'}</h2><button type="button" aria-label="Close composer popup" onClick={close} className="cursor-pointer"><X className="w-7 h-7"/></button></div>{mode==='page'?<CardPopupContext.Provider value={{players:playerRegistry.current}}><React.Suspense fallback={<p className="p-6 font-serif">Loading…</p>}><Page/></React.Suspense></CardPopupContext.Provider>:mode?<img src={import.meta.env.BASE_URL+'assets/aistudio/'+mode} alt={name+' score snippet'} className="block w-full h-auto p-4"/>:null}</dialog></div>;
}

export function BritishCompleteCard(props:{id:string;name:string;dates:string;image:string}){
 const root=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(false);
 useEffect(()=>{const element=root.current;if(!element)return;if(!('IntersectionObserver' in window)){setVisible(true);return;}const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){setVisible(true);observer.disconnect();}},{rootMargin:'100px'});observer.observe(element);return()=>observer.disconnect();},[]);
 return <div ref={root} className="min-h-[360px]">{visible&&<BritishCompleteCardContent {...props}/>}</div>;
}
