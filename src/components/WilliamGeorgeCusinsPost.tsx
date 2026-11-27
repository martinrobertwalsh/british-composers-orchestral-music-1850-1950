import React, { useState } from 'react';
import { Volume2, ArrowUp, ZoomIn, X, ArrowLeft, BookOpen, PenLine } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { HolePunchMargin } from './HolePunchMargin';
import { ListenToItAllLink } from './ListenToItAllLink';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const CUSINS_YT_VIDEO_ID = 'pvvFYxvHnJk';

interface WilliamGeorgeCusinsPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const WilliamGeorgeCusinsPost: React.FC<WilliamGeorgeCusinsPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const travailleursPlayer = useYouTubeWorkPlayer(CUSINS_YT_VIDEO_ID);
  const cusinsPortrait = `${import.meta.env.BASE_URL}assets/aistudio/cusins_portrait_bw.webp?v=4`;

  const seekAudio = (seconds: number) => {
    travailleursPlayer.seekWithFade(seconds);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      id="william-george-cusins-post"
      className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8 selection:bg-amber-200 selection:text-stone-900"
    >
      <div className="max-w-4xl mx-auto">
        {isFeatured && (
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-stone-600 uppercase">
              FEATURED POST
            </span>
          </div>
        )}

        {/* Post Title & Subtitle */}
        <header className="text-center mb-8 pb-6 border-b border-stone-200">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 text-balance">
            William George Cusins (1833–1893)
          </h1>
        </header>

        {/* Section 1: Biography */}
        <section id="cusins-bio">
          {/* Portrait on Left & Compact Work Selector + Opening Paragraph on Right */}
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() => setActiveImageModal(cusinsPortrait)}
                title="Click to enlarge Sir William George Cusins portrait"
              >
                <img
                  src={cusinsPortrait}
                  alt="Sir William George Cusins (1833–1893)"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-stone-900/90 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-sans">
                    <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                  </span>
                </div>
              </div>
              <figcaption className="mt-2.5 font-serif font-bold text-stone-900 text-sm sm:text-base tracking-wide">
                William George Cusins
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="cusins-audio-selector"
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
                    onClick={() => scrollToSection('cusins-travailleurs-section')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Les Travailleurs de la mer (1869)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Cusins had an impressive curriculum vitae. Born in London, he entered the Chapel Royal in his tenth year and studied music in Brussels under François-Joseph Fétis and later at the RAM in London, under Cipriani Potter, William Sterndale Bennett, and Charles Lucas.
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              He toured widely, in England, Leipzig, Berlin and other places, as a concert pianist and as a composer. He was appointed organist to Queen Victoria&rsquo;s private chapel. He also played the violin in various orchestras in London. In 1851 he became assistant professor at the RAM, and later full professor. In 1867 he succeeded Sterndale Bennett as conductor of the Philharmonic Society and remained in this post until 1883.
            </p>

            <p>
              He was appointed Master of the Queen&rsquo;s Musick by Queen Victoria in 1870, succeeding George Frederick Anderson, who had retired. He was knighted on 5 August 1892 (the only Master to be knighted during his term of office).
            </p>

            <p>
              He was not a prolific orchestral composer but he left a symphony and a few other orchestral works.
            </p>

            <p>
              The two concert overtures <em>Les Travailleurs de la mer</em> (1869) and <em>Love&rsquo;s Labour&rsquo;s Lost</em> (1875) were published together as a pair.
            </p>
          </div>
        </section>

        {/* Section 2: Work Spotlight — Les Travailleurs de la mer (1869) */}
        <section
          id="cusins-travailleurs-section"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              Les Travailleurs de la mer (1869)
            </h2>

            {/* Framed Archival YouTube Player */}
            <FramedYouTubePlayer
              player={travailleursPlayer}
              iframeId="cusins-travailleurs-youtube-player"
              title="William George Cusins - Les Travailleurs de la mer (1869)"
              caption={
                <>
                  William George Cusins — <em>Les Travailleurs de la mer</em> (Concert Overture after Victor Hugo, 1869)
                </>
              }
            />
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              <em>Les Travailleurs de la mer</em> (after the novel by Victor Hugo) is set on the Isle of Guernsey, where Hugo lived in exile during its writing. The rugged landscape and the sea&rsquo;s unpredictable nature play a significant role in the story, representing both beauty and danger.
            </p>

            <p>
              It tells the story of Gilliatt, a solitary fisherman on the Isle of Guernsey, who falls in love with Deruchette, the niece of wealthy shipowner Lethierry. When Lethierry&rsquo;s steamship, the <em>Durande</em>, is wrecked, Deruchette promises to marry whoever can salvage the ship&rsquo;s engine. Gilliatt, driven by his love for her, undertakes the dangerous task, battling the sea and his own inner demons, only to discover that Deruchette&rsquo;s affections have unknowingly shifted to the new rector, Caudray. Despite this, Gilliatt selflessly ensures their happiness, ultimately sacrificing himself to the sea.
            </p>

            {/* Section Heading: Some notes in passing ... */}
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

              {/* Vertical Brown Margin Line */}
              <div
                className="absolute left-8 sm:left-10 -top-1 -bottom-1 w-[1.5px] bg-amber-800/40 pointer-events-none"
                aria-hidden="true"
              />

              <p className="text-left m-0">
                A barren, lifeless landscape is revealed{' '}
                <button
                  type="button"
                  onClick={() => travailleursPlayer.playFromStart()}
                  className="whitespace-nowrap font-['Arial',sans-serif] text-[0.78em] font-bold text-amber-900 hover:text-amber-700 transition-colors cursor-pointer align-baseline"
                  title="Jump to 00:00 in Les Travailleurs de la mer audio"
                >
                  (00:00)
                </button>
                . But the wild beauty of the island is heard in a gorgeous duet between the violins and cellos{' '}
                <button
                  type="button"
                  onClick={() => seekAudio(85)}
                  className="whitespace-nowrap font-['Arial',sans-serif] text-[0.78em] font-bold text-amber-900 hover:text-amber-700 transition-colors cursor-pointer align-baseline"
                  title="Jump to 01:25 in Les Travailleurs de la mer audio"
                >
                  (01:25)
                </button>
                . The storm takes shape with full brass and the upper woodwind shaping flecks of spray{' '}
                <button
                  type="button"
                  onClick={() => seekAudio(380)}
                  className="whitespace-nowrap font-['Arial',sans-serif] text-[0.78em] font-bold text-amber-900 hover:text-amber-700 transition-colors cursor-pointer align-baseline"
                  title="Jump to 06:20 in Les Travailleurs de la mer audio"
                >
                  (06:20)
                </button>
                .
              </p>

              <ListenToItAllLink
                targetId="cusins-travailleurs-section"
                onPlayFromStart={travailleursPlayer.playFromStart}
                isPlaying={travailleursPlayer.isPlaying}
              />
            </div>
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
            <span>Return to top</span>
          </button>
          {onBack && !isFeatured && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-100 rounded-lg font-serif text-sm font-semibold shadow-2xs transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-amber-300" />
              <span>Back to To Follow Cards</span>
            </button>
          )}
        </div>

        {/* Image Modal */}
        {activeImageModal && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setActiveImageModal(null)}
          >
            <div
              className="bg-white border-2 border-[#765B37] rounded-lg max-w-2xl w-full p-4 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-stone-200">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Sir William George Cusins (1833–1893)
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveImageModal(null)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="overflow-hidden rounded border border-stone-200 bg-stone-100">
                <img
                  src={activeImageModal}
                  alt="Sir William George Cusins (1833–1893)"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
