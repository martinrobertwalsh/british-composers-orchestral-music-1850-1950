import React, { useState } from 'react';
import { X, BookOpen, Mail, Newspaper, ArrowUp, ArrowLeft, Volume2, ZoomIn, PenLine, Music } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { HolePunchMargin } from './HolePunchMargin';
import { ListenToItAllLink } from './ListenToItAllLink';
import { FramedYouTubePlayer, scrollToYouTubePlayer } from './FramedYouTubePlayer';
import { ArchivalImageModal } from './ArchivalImageModal';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const PITT_YT_VIDEO_ID = '-6HZxgXJLDI';

interface PercyPittPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const PercyPittPost: React.FC<PercyPittPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeContentModal, setActiveContentModal] = useState<'letters' | 'reviews' | null>(null);
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const coronationPlayer = useYouTubeWorkPlayer(PITT_YT_VIDEO_ID);

  const seekAudio = (seconds: number) => {
    coronationPlayer.seekWithFade(seconds);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article id="percy-pitt-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8 selection:bg-amber-200 selection:text-stone-900">
      <div className="max-w-4xl mx-auto">
        {isFeatured && (
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-stone-600 uppercase">
              FEATURED POST
            </span>
          </div>
        )}

        {/* Post Title */}
        <header className="text-center mb-8 pb-6 border-b border-stone-200">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900">
            Percy Pitt (1869-1932)
          </h1>
        </header>

        {/* Percy Pitt Photo on Left & Compact Audio Realisations + Opening Paragraph on Right */}
        <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
          <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
            <div
              className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
              onClick={() => setActiveImageModal(`${import.meta.env.BASE_URL}assets/aistudio/percy_pitt_sharp.webp?v=4`)}
              title="Click to enlarge Percy Pitt portrait"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/aistudio/percy_pitt_sharp.webp?v=4`}
                alt="Percy Pitt (1869–1932) - English composer, conductor, Director of Music at Covent Garden and the BBC"
                className="w-full h-full object-cover object-top filter contrast-105 group-hover:scale-102 transition-transform duration-200"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="bg-stone-900/90 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-sans">
                  <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                </span>
              </div>
            </div>
            <figcaption className="mt-2.5 font-serif font-bold text-stone-900 text-sm sm:text-base tracking-wide">
              Percy Pitt
            </figcaption>
          </figure>

          <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
            {/* Audio Realisations Work-Page Selector */}
            <div
              id="pitt-audio-selector"
              className="w-full sm:w-1/2 scroll-mt-24"
            >
              <div className="w-full bg-white border border-stone-300 rounded-lg px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-2xs text-left">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-serif text-base sm:text-lg font-bold tracking-wider text-amber-900 uppercase">
                    Audio Realisation
                  </span>
                  <QuaversIcon ascending className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                </div>

                <button
                  type="button"
                  onClick={() => scrollToYouTubePlayer('pitt-coronation-march-youtube-player')}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                >
                  <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                    Coronation March
                  </div>
                  <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                </button>
              </div>
            </div>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Percy Pitt, born in London in 1869, trained in Leipzig with Reinecke and Jadassohn and continued his studies with Rheinberger in Munich. Returning to London in 1893, he became closely associated with Queen’s Hall, working as pianist, organist and accompanist.
            </p>
          </div>
        </div>

        {/* Biographical Narrative Continued */}
        <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
          <p>
            His conducting career began in earnest when he was appointed in late 1902 as Music Advisor at the Royal Opera House, Covent Garden (where André Messager was Musical Director), also acting as musical coach and assistant stage conductor. He was assistant to Hans Richter in 1903, preparing the chorus and orchestra for a complete &lsquo;Ring&rsquo; cycle (given twice) under Richter&apos;s baton. Pitt became Director of Music at Covent Garden in 1907 after Messager&apos;s departure. In 1908, he was again Richter&apos;s assistant in a highly regarded production of Wagner&apos;s Ring of the Nibelung sung in English.
          </p>

          <p>
            As a conductor one critic described his technique thus:
          </p>

          {/* Critic conducting technique review */}
          <blockquote className="my-8 p-6 sm:p-8 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs">
            <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
              &ldquo;His conducting methods were a trifle peculiar. He had a habit of burying his head in the score and waving his arms over his head like a gesticulating stag-beetle... This habit rather detracted from the personal magnetism which great conductors exercise, owing to the orphaned orchestra seeing nothing less abstract than a baton.&rdquo;
            </p>
          </blockquote>

          <p>
            From May 1923 he was Musical Director of the British Broadcasting Company becoming full-time Director of Music in November 1924, remaining there through its 1927 transition from the commercial to public sector, as the British Broadcasting Corporation, and until he was succeeded by Adrian Boult in 1930. Pitt died in London in 1932.
          </p>

          <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
            Behind this public career Pitt amassed a substantial body of compositions. Much of his orchestral music was heard at the Proms and was repeated in following seasons. He was a close, life-long friend of both Henry Wood and Edward Elgar. The latter he corresponded with on a regular basis, both friends sharing the ups and downs of life as a composer in Edwardian England.
          </p>

          <p>
            A letter dated from 1902 indicates the mutual fun their friendship was providing. Pitt horribly distorts the tune which was making Elgar famous throughout the land, and accompanies the final note with a whole array of percussion. Alongside it, Elgar affirms their warm bond with his own witty reply.
          </p>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setActiveContentModal('letters')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
            >
              <Mail className="w-4 h-4 text-amber-900 shrink-0" />
              <span>Letters between Percy Pitt &amp; Edward Elgar (1902)</span>
            </button>
          </div>
        </div>

        {/* Section 3: Work Page — Coronation March */}
        <section id="pitt-coronation-march" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-6">
              Coronation March
            </h2>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left mb-6">
              Despite being given the title &ldquo;Coronation March&rdquo; this work was written specifically for Queen Victoria’s Diamond Jubilee in 1897. Bizarrely it was first performed in the previous year, 1896, in a Prom concert at the Queens Hall under Henry Wood. It was Pitt&apos;s first work for a full orchestra written at the age of twenty-six.
            </p>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={coronationPlayer}
              iframeId="pitt-coronation-march-youtube-player"
              title="Percy Pitt - Coronation March"
              caption={
                <>
                  Percy Pitt — <em>Coronation March</em> (1896)
                </>
              }
            />

            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() => setActiveImageModal(`${import.meta.env.BASE_URL}assets/aistudio/snippet_c9d6eaeb.jpg`)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Music className="w-4 h-4 text-amber-900 shrink-0" />
                <span>SCORE SNIPPET</span>
              </button>
            </div>
          </div>

          {/* Narrative & Musical Analysis */}
          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 my-8 text-left">

            {/* Section Heading above Brown Accent Line */}
            <div className="flex items-center gap-2.5 pt-2">
              <h3 className="font-serif italic text-xl sm:text-2xl font-bold text-amber-950 tracking-tight">
                Some notes in passing ...
              </h3>
              <span className="inline-flex items-center text-amber-900" aria-label="Book with pen">
                <BookOpen className="w-5 h-5 text-amber-900" />
                <PenLine className="w-4 h-4 text-amber-800 -ml-1" />
              </span>
            </div>

            {/* Notes on White Paper with Hole-Punched Left Margin */}
            <div className="my-5 relative bg-white border border-stone-300 rounded-md shadow-sm font-serif font-normal text-stone-900 text-lg sm:text-xl leading-relaxed pl-12 sm:pl-16 pr-5 sm:pr-7 py-5 sm:py-6 space-y-4 text-left overflow-hidden">
              {/* Hole Punches in Left Margin */}
              <HolePunchMargin />

              {/* Vertical Brown Margin Line - feinter and reaching all the way to top & bottom */}
              <div
                className="absolute left-8 sm:left-10 -top-1 -bottom-1 w-[1.5px] bg-amber-800/40 pointer-events-none"
                aria-hidden="true"
              />

              <p className="text-left m-0">
                Pitt&apos;s Coronation March is not in the classic, clearly defined ABA shape of marches such as Elgar&apos;s Pomp and Circumstance where a brisk, lively opening is followed by a contrasting slower part with a sustained legato melody and then a da capo of the opening.
              </p>

              <p className="text-left m-0">
                It&apos;s as if he has chosen to focus less on the ceremonial pomp and more on the regal serenity.
              </p>

              <p className="text-center m-0 text-black tracking-widest text-sm select-none" aria-hidden="true">
                ********************
              </p>

              <p className="text-left m-0">
                He starts with a short repeated motif which recurs throughout the piece
              </p>

              <div className="flex items-baseline gap-2">
                <button
                  type="button"
                  onClick={() => seekAudio(77)}
                  className="shrink-0 font-mono text-[0.78em] text-amber-900 hover:text-amber-950 font-semibold transition-colors cursor-pointer align-baseline"
                  title="Jump to 01:17 in Coronation March audio"
                >
                  (01:17)
                </button>
                <p className="m-0">
                  &ndash; the first main theme, a fanfare like idea announced in a controlled stately fashion on the brass
                </p>
              </div>

              <div className="flex items-baseline gap-2">
                <button
                  type="button"
                  onClick={() => seekAudio(133)}
                  className="shrink-0 font-mono text-[0.78em] text-amber-900 hover:text-amber-950 font-semibold transition-colors cursor-pointer align-baseline"
                  title="Jump to 02:13 in Coronation March audio"
                >
                  (02:13)
                </button>
                <p className="m-0">
                  &ndash; a repeat of the fanfare but now fortissimo
                </p>
              </div>

              <div className="flex items-baseline gap-2">
                <button
                  type="button"
                  onClick={() => seekAudio(170)}
                  className="shrink-0 font-mono text-[0.78em] text-amber-900 hover:text-amber-950 font-semibold transition-colors cursor-pointer align-baseline"
                  title="Jump to 02:50 in Coronation March audio"
                >
                  (02:50)
                </button>
                <p className="m-0">
                  &ndash; the first of the legato melodies introduced by the cor anglais and violas
                </p>
              </div>

              <div className="flex items-baseline gap-2">
                <button
                  type="button"
                  onClick={() => seekAudio(273)}
                  className="shrink-0 font-mono text-[0.78em] text-amber-900 hover:text-amber-950 font-semibold transition-colors cursor-pointer align-baseline"
                  title="Jump to 04:33 in Coronation March audio"
                >
                  (04:33)
                </button>
                <p className="m-0">
                  &ndash; the second legato melody, serene and regal starting on a solo oboe and then taken up by the violins
                </p>
              </div>

              <p className="text-left">
                All the ideas now introduced they are repeated in different guises.
              </p>

              <div className="flex items-baseline gap-2">
                <button
                  type="button"
                  onClick={() => seekAudio(512)}
                  className="shrink-0 font-mono text-[0.78em] text-amber-900 hover:text-amber-950 font-semibold transition-colors cursor-pointer align-baseline"
                  title="Jump to 08:32 in Coronation March audio"
                >
                  (08:32)
                </button>
                <p className="m-0">
                  &ndash; the start of a long drawn out crescendo to the second legato theme set for the whole string section
                </p>
              </div>

              <div className="flex items-baseline gap-2">
                <button
                  type="button"
                  onClick={() => seekAudio(596)}
                  className="shrink-0 font-mono text-[0.78em] text-amber-900 hover:text-amber-950 font-semibold transition-colors cursor-pointer align-baseline"
                  title="Jump to 09:56 in Coronation March audio"
                >
                  (09:56)
                </button>
                <p className="m-0">
                  &ndash; we reach a brilliant coda
                </p>
              </div>

              <ListenToItAllLink
                targetId="pitt-coronation-march"
                onPlayFromStart={coronationPlayer.playFromStart}
                isPlaying={coronationPlayer.isPlaying}
              />
            </div>

            {/* Contemporary Reviews Pop-up Button */}
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setActiveContentModal('reviews')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Newspaper className="w-4 h-4 text-amber-900 shrink-0" />
                <span>Contemporary reviews</span>
              </button>
            </div>

            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Maybe Pitt was trying to be too innovative for the time and the occasion? Despite the criticism the Coronation March received, it would seem that Henry Wood, for one, certainly appreciated the piece and Pitt&apos;s mastery of the orchestra as he repeated the work the following year. And there followed two further performances in 1900 and 1919, all at Queens Hall prom concerts.
            </p>

            {/* Queen's Hall Orchestra Archival Photograph - Half Size */}
            <figure className="my-8 max-w-md mx-auto bg-white border border-stone-200/90 rounded-lg p-2.5 sm:p-3 shadow-xs">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-950 relative group cursor-pointer"
                onClick={() => setActiveImageModal(`${import.meta.env.BASE_URL}assets/aistudio/hall_slight_plus_89dff31e.webp`)}
                title="Click to enlarge photograph"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/hall_slight_plus_89dff31e.webp`}
                  alt="Henry Wood and the Queen's Hall Orchestra on stage at Queen's Hall"
                  className="w-full h-auto object-cover filter contrast-105 group-hover:scale-[1.01] transition-transform duration-300"
                />
                <div className="absolute bottom-2 right-2 bg-stone-900/80 hover:bg-stone-900 text-white p-1.5 rounded text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span className="font-sans text-[11px]">Enlarge</span>
                </div>
              </div>
              <figcaption className="mt-2.5 text-center font-serif text-xs sm:text-sm text-stone-600 italic">
                Henry Wood&apos;s Queen&apos;s Hall Orchestra, which he founded in 1895.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Bottom Navigation Buttons */}
        <div className="mt-14 pt-8 border-t border-stone-300 flex flex-wrap items-center justify-center gap-3 text-center">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 350, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 rounded-lg font-serif text-sm font-semibold shadow-2xs hover:shadow-xs transition-all cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-amber-900" />
            <span>Return to top of Percy Pitt post</span>
          </button>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded-lg font-serif text-sm font-semibold shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>{isFeatured ? 'Back to Home' : 'Back to Archive Cards'}</span>
            </button>
          )}
        </div>

        {/* Content Pop-up Modal (Letters / Contemporary Reviews) */}
        {activeContentModal && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setActiveContentModal(null)}
          >
            <div
              className={`bg-[#FAF8F5] border-2 border-[#765B37] rounded-lg w-full max-h-[88vh] flex flex-col shadow-2xl relative cursor-default overflow-hidden ${
                activeContentModal === 'letters' ? 'max-w-4xl' : 'max-w-3xl'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-stone-200 shrink-0">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  {activeContentModal === 'letters'
                    ? 'Letters between Percy Pitt & Edward Elgar (1902)'
                    : 'Contemporary reviews'}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveContentModal(null)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6 text-left">
                {activeContentModal === 'letters' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
                    {/* Letter 1: Percy Pitt to Edward Elgar */}
                    <div className="bg-gradient-to-b from-[#FAF6EB] via-[#F5EEDC] to-[#EFE7D2] border border-[#DCD3BD] rounded-xs shadow-[0_8px_20px_rgba(45,36,22,0.14),0_2px_6px_rgba(45,36,22,0.08)] p-4 sm:p-5 flex flex-col justify-between relative font-serif text-sm sm:text-base">
                      <div>
                        <div className="text-stone-900 leading-relaxed space-y-2.5 pt-0.5 text-sm sm:text-base">
                          <p className="font-bold text-amber-950">My dear Elgarmusdock</p>
                          <p className="italic text-stone-700">Greetings</p>
                          <p className="text-stone-900 leading-relaxed">
                            I shall have great pleasure in joining yr. friend &amp; you, O Great Pundit, at Abendbrod [supper] on Tuesday at seven of the clock although I may, later, be obliged to go down to the theatre.
                          </p>

                          {/* Autograph Musical Joke Excerpt */}
                          <div className="my-3 max-w-[270px] sm:max-w-[310px] mx-auto select-none cursor-default">
                            <div className="p-1 bg-[#F5ECDB] border border-[#D5CABB] rounded-xs shadow-2xs">
                              <img
                                src={`${import.meta.env.BASE_URL}assets/aistudio/elgar_joke_old_paper.webp`}
                                alt="Autograph musical joke quotation from Percy Pitt to Edward Elgar"
                                className="w-full h-auto rounded-xs filter contrast-105 mix-blend-multiply pointer-events-none"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                          </div>

                          <p className="italic text-stone-800">
                            Don&apos;t order a brass band
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 text-left border-t border-[#E1D7BF]/60 mt-3 text-sm sm:text-base">
                        <p className="text-stone-700 italic">Yours always</p>
                        <p className="font-bold text-stone-900 tracking-wide">Percy P.</p>
                      </div>
                    </div>

                    {/* Letter 2: Edward Elgar to Percy Pitt */}
                    <div className="bg-gradient-to-b from-[#FAF6EB] via-[#F5EEDC] to-[#EFE7D2] border border-[#DCD3BD] rounded-xs shadow-[0_8px_20px_rgba(45,36,22,0.14),0_2px_6px_rgba(45,36,22,0.08)] p-4 sm:p-5 flex flex-col justify-between relative overflow-visible font-serif text-sm sm:text-base">
                      <div>
                        <div className="text-stone-900 leading-relaxed space-y-2.5 pt-0.5 text-sm sm:text-base">
                          <p className="font-bold text-amber-950">Dear old Pitt.</p>
                          <p className="text-stone-900 leading-relaxed mt-2">
                            I choose this sheet because there&apos;s a woful blot on the back &amp; I cannot use it except to a familiar spirit.
                          </p>
                          <p className="text-stone-900 leading-relaxed">
                            Best wishes for the New Year &amp; we thank you very much for yours.
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 text-left border-t border-[#E1D7BF]/60 mt-3 relative z-10 text-sm sm:text-base">
                        <p className="text-stone-700 italic">Yr affecte</p>
                        <p className="font-bold text-stone-900 tracking-wide">Edward Elgar</p>
                      </div>

                      {/* Authentic Ink Splatter ("Woful Blot") */}
                      <div
                        className="absolute bottom-8 right-10 sm:bottom-10 sm:right-14 pointer-events-none select-none z-20"
                        title="Elgar's 'woful blot'"
                        aria-hidden="true"
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}assets/aistudio/elgar_blot_clean.png`}
                          alt="Elgar's woful blot"
                          className="w-18 h-18 sm:w-20 sm:h-20 object-contain mix-blend-multiply opacity-90 pointer-events-none transform -rotate-6"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {activeContentModal === 'reviews' && (
                  <div className="space-y-5 font-serif text-stone-800 text-base sm:text-lg leading-relaxed">
                    <p>
                      The premiere took place on the night of 23rd September. The concert clearly began with a rousing outpouring of patriotic fervour:
                    </p>

                    {/* Queen's Hall Advert on Left & The Times Quote on Right */}
                    <div className="flex flex-col md:flex-row gap-5 items-start">
                      <figure className="w-full max-w-xs md:w-64 shrink-0 mx-auto md:mx-0 p-2 bg-white border border-stone-300 rounded shadow-xs text-center">
                        <div
                          className="overflow-hidden rounded-xs border border-stone-200 bg-stone-50 cursor-pointer group relative"
                          onClick={() => setActiveImageModal(`${import.meta.env.BASE_URL}assets/aistudio/advert_79d54eef.webp`)}
                          title="Click to enlarge Queen's Hall Promenade Concerts advertisement"
                        >
                          <img
                            src={`${import.meta.env.BASE_URL}assets/aistudio/advert_79d54eef.webp`}
                            alt="Queen's Hall Promenade Concerts advertisement listing Percy Pitt's Coronation March"
                            className="w-full h-auto object-contain block group-hover:scale-101 transition-transform duration-200"
                          />
                          <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <span className="bg-stone-900/90 text-white text-xs px-2.5 py-1 rounded flex items-center gap-1 font-sans">
                              <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                            </span>
                          </div>
                        </div>
                        <figcaption className="mt-2 font-serif text-xs text-stone-600 italic leading-snug">
                          <span className="block">St James&apos;s Gazette</span>
                          <span className="block">Monday, 21 September 1896</span>
                        </figcaption>
                      </figure>

                      <blockquote className="flex-1 min-w-0 p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-3">
                        <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                          &ldquo;Never since it was opened has Queen&apos;s Hall been so thronged as it was last night on the occasion of the special programme given at the Promenade Concerts in celebration of the longest reign in the history of England. Not only was every seat occupied, but even standing room was at a discount, and hundreds had to be turned away who could not obtain admission.&rdquo;
                        </p>
                      </blockquote>
                    </div>

                    <p>
                      Pitt&apos;s Coronation March however, received a less rapturous reception in the eyes of the reviewer:
                    </p>

                    {/* Review 2: The Times - Pitt's Coronation March */}
                    <blockquote className="p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-3">
                      <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                        &ldquo;Music written for celebrations of this description is very rarely of permanent value, and it is to be hoped that Mr. Pitt may have an opportunity before long of producing a work in which his talent may find better means of displaying itself. His march is laid out on elaborate lines, and scored with some pretension, but throughout the whole work the influence of Wagner is so strong that it is difficult to detect either in the themes or their treatment any individuality, or even a gleam of the national spirit which the subject might have been expected to have inspired.&rdquo;
                      </p>
                      <footer className="pt-3 border-t border-stone-200 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                        — The Times (24th September 1896)
                      </footer>
                    </blockquote>

                    {/* Review: Globe */}
                    <blockquote className="p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-3">
                      <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                        &ldquo;This is obviously the work of a young musician, whose individuality has not yet fully asserted itself. It is ambitious in design, but both the scoring and the treatment of the themes show that Mr. Pitt is at present strongly under the influence of modern Germany, and (though to a less degree) of modern France. It had a rather solemn and religious character : almost too solemn, and insufficiently festive.&rdquo;
                      </p>
                      <footer className="pt-3 border-t border-stone-200 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                        — Globe (24th September 1896)
                      </footer>
                    </blockquote>

                    {/* Review: The Referee */}
                    <blockquote className="p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-3">
                      <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                        &ldquo;The &lsquo;Coronation March&rsquo; by Mr. Percy Pitt, a young composer from whom, as he is only twenty-six years old, much may be expected. Judging from his present piece he knows Wagner&rsquo;s marches intimately, but small blame to him for that. He has penned a well-rounded march, melodious, not too noisily scored, and brilliant, with just a suggestion of gravity. Its melodic flow is undeniably agreeable, while the scoring is well studied and brilliant from beginning to end.&rdquo;
                      </p>
                      <footer className="pt-3 border-t border-stone-200 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                        — The Referee (27th September 1896)
                      </footer>
                    </blockquote>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Image Modal for Enlarged Archival Document */}
        {activeImageModal && (
          <ArchivalImageModal
            src={activeImageModal}
            title={
              activeImageModal.includes('snippet_c9d6eaeb')
                ? 'Score Snippet — Coronation March (1896)'
                : activeImageModal.includes('percy_pitt_sharp')
                ? 'Percy Pitt (1869–1932)'
                : activeImageModal.includes('hall_slight_plus')
                ? "Henry Wood's Queen's Hall Orchestra"
                : activeImageModal.includes('advert_79d54eef')
                ? "St James's Gazette — Queen's Hall Promenade Concerts (1896)"
                : ''
            }
            alt={
              activeImageModal.includes('snippet_c9d6eaeb')
                ? 'Score snippet from Coronation March (1896) by Percy Pitt'
                : 'Enlarged autograph document excerpt'
            }
            onClose={() => setActiveImageModal(null)}
          />
        )}
      </div>
    </article>
  );
};

