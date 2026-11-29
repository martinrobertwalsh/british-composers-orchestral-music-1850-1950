import React, { useState } from 'react';
import { ZoomIn, X, ArrowLeft, ArrowUp, BookOpen, PenLine, Volume2, Newspaper, Quote, Music } from 'lucide-react';
import { HolePunchMargin } from './HolePunchMargin';
import { QuaversIcon } from './QuaversIcon';
import { ListenToItAllLink } from './ListenToItAllLink';
import { FramedYouTubePlayer, scrollToYouTubePlayer } from './FramedYouTubePlayer';
import { ArchivalImageModal } from './ArchivalImageModal';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const FENNEY_YT_VIDEO_ID = 'rEgbrM6bUms';

interface WilliamFenneyPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const WilliamFenneyPost: React.FC<WilliamFenneyPostProps> = ({ onBack, isFeatured = false }) => {
  const [activeImageModal, setActiveImageModal] = useState<{ src: string; title: string } | null>(null);
  const [showHolbrookePopup, setShowHolbrookePopup] = useState<boolean>(false);
  const pastoralPlayer = useYouTubeWorkPlayer(FENNEY_YT_VIDEO_ID);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article id="william-fenney-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8 selection:bg-amber-200 selection:text-stone-900">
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
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900">
            William Fenney (1891–1957)
          </h1>
        </header>

        {/* Section 1: Biography */}
        <section id="fenney-bio">
          {/* Portrait on Left & Compact Audio Realisations + Opening Paragraph on Right */}
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: `${import.meta.env.BASE_URL}assets/aistudio/william_fenney_portrait.webp?v=4`,
                    title: 'William Fenney (1891–1957)',
                  })
                }
                title="Click to enlarge William Fenney portrait"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/william_fenney_portrait.webp?v=4`}
                  alt="William Fenney (1891–1957)"
                  className="w-full h-full object-cover object-top group-hover:scale-102 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-stone-900/90 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-sans">
                    <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                  </span>
                </div>
              </div>
              <figcaption className="mt-2.5 font-serif font-bold text-stone-900 text-sm sm:text-base tracking-wide">
                William Fenney*
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisations Work-Page Selector */}
              <div
                id="fenney-audio-selector"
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
                    onClick={() => scrollToYouTubePlayer('fenney-pastoral-youtube-player')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Pastoral for Small Orchestra (1916)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                William Fenney was born in Handsworth, Birmingham. Despite having a very keen interest in music early on he went into the insurance business as a clerk at the age of 20. In his spare time he worked hard at composition, completely self taught. He was soon fortunate enough to then study composition with Granville Bantock at the Midland Institute School of Music.
              </p>
            </div>
          </div>

          {/* Fenney's Personal Reflection Quotation */}
          <blockquote className="my-8 p-6 sm:p-8 bg-white border border-stone-200 rounded shadow-xs space-y-4">
            <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
              &ldquo;From early years I studied the great masters, &ndash; Beethoven and Chopin were my first teachers; I liked Wagner only on the stage. I have never liked the modernist school; my own style owes to Elgar.&rdquo;
            </p>
            <footer className="mt-4 pt-3 border-t border-stone-200 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 not-italic">
              <span className="text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                &mdash; From a short written note by William Fenney
              </span>
              <span className="text-xs sm:text-sm font-serif italic text-stone-600">
                *Photograph not confirmed to date
              </span>
            </footer>
          </blockquote>

          {/* Financial Difficulty & Copyist Context + Joseph Holbrooke Critique Pop-up */}
          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-6 text-left">
            <p>
              His early career combined musical promise with financial difficulty. In August 1915, writing to Bantock as &ldquo;Master&rdquo;, Fenney asked for help paying a publishing fee connected with <em>Flower Fairies</em>. The same letter reveals his fascination with Scriabin. He also worked as a copyist: Birmingham&rsquo;s Bantock collection preserves a full score of the <em>Hebridean Symphony</em> copied by Fenney in 1916.
            </p>

            {/* Joseph Holbrooke Quote Pop-up Button */}
            <div className="pt-1 flex justify-center">
              <button
                type="button"
                onClick={() => setShowHolbrookePopup(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Quote className="w-4 h-4 text-amber-900 shrink-0" />
                <span>Joseph Holbrooke — Contemporary British Composers (1925)</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Feature on Pastoral for Small Orchestra */}
        <section id="fenney-pastoral-section" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-5">
              Pastoral for Small Orchestra (1916)
            </h2>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Fenney&rsquo;s <em>Pastoral</em> is described as for small orchestra. In fact all the surviving single movement works are labelled such except for &ldquo;Dawn&rdquo; which is for just orchestra. It was first performed as part of a Bournemouth Municipal Orchestra Concert given at the Bournemouth Winter Gardens on 10 January 1918. This was Fenney&rsquo;s first appearance at these concerts; it was also to be his last.
            </p>

            {/* Embedded YouTube Recording */}
            <FramedYouTubePlayer
              player={pastoralPlayer}
              iframeId="fenney-pastoral-youtube-player"
              title="William Fenney - Pastoral for Small Orchestra (Op. 5)"
              caption={
                <>
                  William Fenney — <em>Pastoral for Small Orchestra</em> (Op. 5)
                </>
              }
            />

            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  setActiveImageModal({
                    src: `${import.meta.env.BASE_URL}assets/aistudio/snippet_42e65931.jpg`,
                    title: 'Score Snippet — Pastoral for Small Orchestra (1916)',
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Music className="w-4 h-4 text-amber-900 shrink-0" />
                <span>SCORE SNIPPET</span>
              </button>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 text-left">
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

              {/* Vertical Brown Margin Line */}
              <div
                className="absolute left-8 sm:left-10 -top-1 -bottom-1 w-[1.5px] bg-amber-800/40 pointer-events-none"
                aria-hidden="true"
              />

              <p className="text-left m-0 text-amber-900 pb-1">
                These notes were signed &ldquo;Anon&rdquo; but are assumed to be by the composer.
              </p>

              <p className="text-left m-0 italic">
                &ldquo;This work expresses the feeling with which one looks on a quiet countryside. It does not echo the songs of rustic folk or the music of the shepherd&rsquo;s pipe and is essentially modern English. Even on the brightest day our country scenery has at least a hint of melancholy for us, and the music, composed in autumn, is bright in colour and sad in feeling.
              </p>

              <p className="text-left m-0 italic">
                It begins with one note on the horn, followed by bright chromatic harmonies in the strings <button type="button" onClick={() => pastoralPlayer.seekWithFade(38)} className="inline-flex items-center px-1.5 py-0.5 border border-amber-900/40 rounded-sm font-mono text-xs not-italic font-semibold text-amber-900 hover:bg-amber-50 cursor-pointer align-baseline" title="Play from 00:38">(00:38)</button>; several fragmentary themes appear. The episode is more flowing, beginning in the woodwind instruments <button type="button" onClick={() => pastoralPlayer.seekWithFade(114)} className="inline-flex items-center px-1.5 py-0.5 border border-amber-900/40 rounded-sm font-mono text-xs not-italic font-semibold text-amber-900 hover:bg-amber-50 cursor-pointer align-baseline" title="Play from 01:54">(01:54)</button> and leading to a brief climax <button type="button" onClick={() => pastoralPlayer.seekWithFade(192)} className="inline-flex items-center px-1.5 py-0.5 border border-amber-900/40 rounded-sm font-mono text-xs not-italic font-semibold text-amber-900 hover:bg-amber-50 cursor-pointer align-baseline" title="Play from 03:12">(03:12)</button>. The work ends with various references to the opening themes.&rdquo;
              </p>

              <ListenToItAllLink
                targetId="fenney-pastoral-section"
                onPlayFromStart={pastoralPlayer.playFromStart}
                isPlaying={pastoralPlayer.isPlaying}
              />
            </div>

            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  setActiveImageModal({
                    src: `${import.meta.env.BASE_URL}assets/aistudio/pastoral_review_2col.webp`,
                    title: 'The Bournemouth Guardian — Review of Pastoral and Nineveh (January 1918)',
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Newspaper className="w-4 h-4 text-amber-900 shrink-0" />
                <span>Contemporary review</span>
              </button>
            </div>
          </div>

        </section>

        {/* Section 4: Obituary */}
        <section id="fenney-obituary" className="mt-14 pt-8 border-t border-stone-300/80 scroll-mt-20">
          <div className="text-left mb-4">
            <h2 className="font-serif text-lg sm:text-xl font-bold tracking-wider text-amber-900 uppercase">
              OBITUARY
            </h2>
          </div>

          <div className="bg-white border border-stone-300 rounded-md shadow-xs p-6 sm:p-8 font-serif text-stone-800 text-base sm:text-lg leading-relaxed space-y-5 text-left">
            <p>
              Accounts of Fenney&rsquo;s death conflict. Hughes and Stradling, in <em>The English Musical Renaissance, 1840&ndash;1940</em> (2001, p. xvii), describe him dying alone in an Epsom bedsitter, his body undiscovered for several days. However, his obituary in <em>The Times</em> (25 June 1957, p. 14) states that he died in hospital in Epsom.
            </p>
          </div>
        </section>

        {/* Acknowledgement */}
        <p className="mt-8 pt-6 border-t border-stone-200/80 text-base sm:text-lg font-serif italic text-stone-700 leading-relaxed">
          With thanks to John France, whose article{' '}
          <a
            href="https://landofllostcontent.blogspot.com/2022/03/some-fugitive-notes-on-william-john.html?m=1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-900 hover:text-amber-950 no-underline transition-colors"
          >
            &ldquo;Some Fugitive Notes on William John Fenney, Composer (1891&ndash;1957)&rdquo;
          </a>
          , published on <em>The Land of Lost Content</em> on 11 March 2022, provided valuable biographical research for this account.
        </p>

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
          <ArchivalImageModal
            src={activeImageModal.src}
            title={activeImageModal.title}
            alt={activeImageModal.title}
            onClose={() => setActiveImageModal(null)}
          />
        )}

        {/* Joseph Holbrooke Quote Pop-up Modal */}
        {showHolbrookePopup && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setShowHolbrookePopup(false)}
          >
            <div
              className="bg-[#FAF8F5] border-2 border-[#765B37] rounded-lg max-w-2xl w-full max-h-[88vh] flex flex-col shadow-2xl relative cursor-default overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-stone-200 shrink-0">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  Joseph Holbrooke on William Fenney
                </h3>
                <button
                  type="button"
                  onClick={() => setShowHolbrookePopup(false)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6 space-y-4 text-left font-serif text-stone-800 text-base sm:text-lg leading-relaxed">
                <p>
                  Joseph Holbrooke&apos;s book, <em>Contemporary British Composers</em>, mentions Fenney as follows:
                </p>

                <blockquote className="p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-4">
                  <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                    &ldquo;Of the real youngsters we have yet to make acquaintance with &ndash; there is the introspective gift of W. J. FENNEY of Birmingham. His Trio alone will place him in high estimation among musicians. Already he has a personality in music which cannot be acquired, neither can it be bought. It is there; or it is not. Our British music is not overflowing with personalities. Fenney&apos;s music is intrepid, malleable and interwoven in a charming way. There is much of his chamber music to which I am very susceptible, and a few small orchestral works which deserve every encouragement. I understand this composer is desperately poor in this world&rsquo;s goods and health. A pity such things can be in our days of millionaires.&rdquo;
                  </p>
                  <footer className="pt-3 border-t border-stone-200 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                    &mdash; Joseph Holbrooke, Contemporary British Composers (1925)
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
