import {PlayerHeading} from './PlayerHeading';
import React,{useEffect,useRef,useState} from 'react';
import {pauseOtherAudios} from '../utils/audioFade';
import {registerNavigationPlayer} from '../utils/navigationAudioFade';
import {ComposerShareLink} from './ComposerShareLink';

/** Direct Internet Archive audio, with native controls and the site's exit fade. */
export function ArchiveAudioPlayer({className='',title,src,movements=[],showBack=false,sample=false,audioRef,id,waveform,waveformPulse}:{className?:string;title:string;src:string;movements?:Array<{label:string;time:number}>;showBack?:boolean;sample?:boolean;audioRef?:React.RefObject<HTMLAudioElement|null>;id?:string;waveform?:readonly number[];waveformPulse?:string}){
 const ownAudio=useRef<HTMLAudioElement>(null);const audio=audioRef??ownAudio;
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{const article=root.current?.closest('article');const layout=sample?'sample-recording-layout':'full-recording-layout';article?.classList.add(layout);return()=>article?.classList.remove(layout);},[sample]);
 const [loading,setLoading]=useState(false),[error,setError]=useState('');
 const [playback,setPlayback]=useState({time:0,duration:0,playing:false,muted:false});
 const updatePlayback=(event:React.SyntheticEvent<HTMLAudioElement>)=>{
  if(!waveform)return;
  const {currentTime,duration,paused,ended,muted}=event.currentTarget;
  setPlayback({time:currentTime,duration:Number.isFinite(duration)?duration:0,playing:!paused&&!ended,muted});
 };
 const progress=playback.duration>0?Math.min(1,playback.time/playback.duration):0;
 const formatTime=(time:number)=>Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0');
 useEffect(()=>{if(!loading)return;const timer=window.setTimeout(()=>{audio.current?.pause();setLoading(false);setError('Loading is taking too long. Please try again.');},20000);return()=>window.clearTimeout(timer);},[loading]);
 useEffect(()=>registerNavigationPlayer(()=>({
  isPlaying:!!audio.current&&!audio.current.paused,
  isBuffering:false,isMuted:audio.current?.muted??false,
  volume:(audio.current?.volume??1)*100,
  pause:()=>audio.current?.pause(),
  setUserVolume:value=>{if(audio.current)audio.current.volume=Math.max(0,Math.min(1,value/100));}
 })),[]);
 const start=()=>{
  const element=audio.current;if(!element)return;
  setError('');setLoading(true);pauseOtherAudios(element);
  if(element.error)element.load();
  element.play().catch(()=>{setLoading(false);setError('Playback could not start. Please try again.');});
 };
 const toggle=()=>{
  const element=audio.current;
  if(!element)return;
  if(element.paused)start();else element.pause();
 };
 return <div ref={root} id={id} className={`archive-audio-player w-full max-w-md text-left ${className}`}>
  {showBack&&<><button type="button" aria-label="Composer index" className="player-composer-return inline-flex items-center gap-3 font-serif text-black cursor-pointer" onClick={()=>window.dispatchEvent(new CustomEvent('fc-composer-index'))}><span aria-hidden="true" className="composer-index-symbol">𝄞 <span className="composer-index-arrow">←</span></span><span>Composer index</span></button><ComposerShareLink/></>}
  <PlayerHeading title={title} source={src}/>
  <div onClick={event=>{
        if(!waveform && event.target instanceof Element && !event.target.closest('audio, button, a, input, select, textarea, label, [role="button"], [role="slider"]')){
          toggle();
        }
      }} className={waveform?'max-w-[520px] rounded-md border border-[#c2a878] bg-[#faf8f3] px-[18px] pt-4 pb-3.5 text-[#2b2825]':'cursor-pointer rounded-lg border border-[#b08a36] bg-white p-3'}>
   {waveform&&<>
    <div className="relative mb-2 rounded-sm bg-linear-to-b from-[#b0b0b0] via-[#ededed] to-[#f5f5f5] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#8c6d3f]">
     <div aria-hidden="true" className="relative flex h-[76px] items-center justify-between gap-px px-1">
      {waveform.map((height,index)=>{
       const played=Math.max(0,Math.min(1,progress*waveform.length-index))*100;
       const sampleIndex=Math.floor(playback.time*4)+(index%7)-3;
       const level=playback.playing&&waveformPulse?parseInt(waveformPulse[sampleIndex]??'0',36)/35:0;
       return <span key={index} className="w-[2px] min-w-0 shrink rounded-full transition-transform duration-200 motion-reduce:transition-none" style={{transform:level?`scaleY(${1+level*0.8})`:undefined,height:Math.max(3,Math.round(Math.pow(height/38,2)*(playback.playing&&waveformPulse?43:60))),backgroundImage:`linear-gradient(to right,#856736 ${played}%,#24282d ${played}%)`}}/>;
      })}
      <span data-waveform-playhead="" className="absolute inset-y-0 w-[1.5px] bg-[#8c6d3f]" style={{left:`${progress*100}%`}}/>
     </div>
     <input type="range" aria-label="Seek through recording" aria-valuetext={formatTime(playback.time)} min={0} max={playback.duration||1} step={0.1} value={playback.time} disabled={!playback.duration} className="absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0" onChange={event=>{if(audio.current)audio.current.currentTime=event.currentTarget.valueAsNumber;}}/>
     <button type="button" aria-label={playback.playing?'Pause':'Play'} onClick={toggle} className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#26282b]/55 text-xl text-white hover:bg-[#26282b]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#26282b]"><span aria-hidden="true">{playback.playing?'❚❚':'▶'}</span></button>
    </div>
    <div className="flex items-center gap-3.5 font-[Georgia,serif]">
     <span className="text-[13px] tracking-[.02em] text-[#5e5850] tabular-nums">{formatTime(playback.time)} / {formatTime(playback.duration)}</span>
     <button type="button" aria-label={playback.muted?'Unmute':'Mute'} onClick={()=>{if(audio.current)audio.current.muted=!audio.current.muted;}} className="ml-auto inline-flex min-h-7 min-w-7 cursor-pointer items-center justify-center p-1 text-[15px] hover:opacity-65">{playback.muted?'🔇':'🔊'}</button>
    </div>
   </>}
   <audio ref={audio} src={src} preload="metadata" controls={!waveform} aria-label={title} className={waveform?'hidden':'block w-full h-[42px]'} onTimeUpdate={waveform?updatePlayback:undefined} onSeeking={waveform?updatePlayback:undefined} onLoadedMetadata={waveform?updatePlayback:undefined} onVolumeChange={waveform?updatePlayback:undefined} onPlay={event=>{updatePlayback(event);pauseOtherAudios(audio.current);}} onPlaying={()=>setLoading(false)} onWaiting={()=>setLoading(true)} onPause={event=>{updatePlayback(event);setLoading(false);}} onEnded={event=>{updatePlayback(event);setLoading(false);}} onError={()=>{setLoading(false);setError('Recording unavailable. Please try again shortly.');}}/>
   {loading&&<p role="status" className="mt-2 text-xs text-amber-900">Loading audio…</p>}
   {error&&<p role="alert" className="mt-2 text-sm text-amber-900">{error} <button type="button" onClick={start} className="underline cursor-pointer">Retry</button></p>}
  </div>
  {movements.length>0&&<div className="mt-4 flex flex-wrap gap-2">{movements.map(movement=><button key={movement.label} type="button" className="border border-stone-300 rounded bg-white px-3 py-1.5 font-serif text-sm cursor-pointer hover:bg-amber-50" onClick={()=>{if(audio.current){audio.current.currentTime=movement.time;start();}}}>{movement.label}</button>)}</div>}
 </div>;
}
