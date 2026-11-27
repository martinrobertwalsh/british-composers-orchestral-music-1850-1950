import React, { useState } from 'react';
import { Volume2, ArrowUp, ZoomIn, X, ArrowLeft, BookOpen, PenLine, ExternalLink, Newspaper, Mail, Music } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';
import { HolePunchMargin } from './HolePunchMargin';
import { ListenToItAllLink } from './ListenToItAllLink';
import { FramedYouTubePlayer } from './FramedYouTubePlayer';
import { useYouTubeWorkPlayer } from '../utils/youtubePlayer';

const ONEILL_YT_VIDEO_ID = 'GjSFZTRtagU';

interface NormanONeillPostProps {
  onBack?: () => void;
}

export const NormanONeillPost: React.FC<NormanONeillPostProps> = ({ onBack }) => {
  const [activeImageModal, setActiveImageModal] = useState<{ src: string; title: string } | null>(null);
  const [isDeliusLetterTextOpen, setIsDeliusLetterTextOpen] = useState<boolean>(false);
  const [showDeliusPopup, setShowDeliusPopup] = useState<boolean>(false);
  const [showReviewsPopup, setShowReviewsPopup] = useState<boolean>(false);
  const inAutumnPlayer = useYouTubeWorkPlayer(ONEILL_YT_VIDEO_ID);

  const seekAudio = (seconds: number) => {
    inAutumnPlayer.seekWithFade(seconds);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article id="norman-oneill-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8 selection:bg-amber-200 selection:text-stone-900">
      <div className="max-w-4xl mx-auto">

        {/* Post Title & Subtitle */}
        <header className="text-center mb-8 pb-6 border-b border-stone-200">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900">
            Norman O’Neill (1875–1934)
          </h1>
        </header>

        {/* Section 1: Biography */}
        <section id="oneill-bio">
          {/* Norman O'Neill Photo on Left & Compact Audio Realisations + Opening Paragraph on Right */}
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() =>
                  setActiveImageModal({
                    src: `${import.meta.env.BASE_URL}assets/aistudio/norman_oneill_portrait.webp?v=4`,
                    title: 'Norman O’Neill (1875–1934)',
                  })
                }
                title="Click to enlarge Norman O'Neill portrait"
              >
                <img
                  src={`${import.meta.env.BASE_URL}assets/aistudio/norman_oneill_portrait.webp?v=4`}
                  alt="Norman O'Neill (1875–1934)"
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
                Norman O’Neill
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisations Work-Page Selector */}
              <div
                id="oneill-audio-selector"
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
                    onClick={() => scrollToSection('oneill-autumn-workpage')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      In Autumn (Tone Poem)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Norman O’Neill was born in Kensington, London, the son of Irish artist G. B. O’Neill. He studied theory and composition with Arthur Somervell and from 1893, on the advice of the violinist Joachim, he continued his studies at the Hoch Conservatorium, Frankfurt. Here he joined a number of students who together became known as the Frankfurt Group – Percy Grainger, Cyril Scott, Roger Quilter and Balfour Gardiner – destined to have considerable influence on the development of English music.
              </p>
            </div>
          </div>

          {/* Narrative & Career */}
          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-6 text-left">
            <p>
              In 1908 he became musical director at the Haymarket Theatre, establishing himself as England’s pre-eminent composer of theatrical incidental music, most famously for J. M. Barrie’s <em>Mary Rose</em> (1920) and Maeterlinck’s <em>The Blue Bird</em> (1910). He was elected Treasurer of the Royal Philharmonic Society in 1918, serving with distinction until his death in 1934. He joined the faculty of the Royal Academy of Music in 1924 as professor of composition.
            </p>

            <div className="my-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowDeliusPopup(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Mail className="w-4 h-4 shrink-0 text-amber-800" />
                <span>Friendship with Delius</span>
              </button>
            </div>
          </div>
        </section>

        {/* Section 3: Work Page — In Autumn (Tone Poem) */}
        <section id="oneill-autumn-workpage" className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20">
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-4">
              In Autumn (Tone Poem)
            </h2>

            <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left mb-6 first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
              Composed in 1901 and dedicated to Henry Wood, <em>In Autumn</em> was O’Neill’s first major orchestral breakthrough. Having recently returned from Frankfurt, O’Neill brought a distinctly continental refinement and delicate orchestral palette to British concert life. The work was premiered at Queen’s Hall on 26th October 1901 at a Henry Wood Promenade Concert, conducted by Wood himself.
            </p>

            {/* Framed Archival YouTube Player */}
            <FramedYouTubePlayer
              player={inAutumnPlayer}
              iframeId="oneill-autumn-youtube-player"
              title="Norman O’Neill - In Autumn (Tone Poem)"
              caption={
                <>
                  Norman O’Neill — <em>In Autumn</em> (Tone Poem)
                </>
              }
            />

            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={() =>
                  setActiveImageModal({
                    src: `${import.meta.env.BASE_URL}assets/aistudio/SAMPLE_PAGE_7b255674.jpg`,
                    title: 'Score Snippet — Overture “In Autumn”',
                  })
                }
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Music className="w-4 h-4 text-amber-900 shrink-0" />
                <span>SCORE SNIPPET</span>
              </button>
            </div>
          </div>

          {/* Musical Analysis */}
          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-6 text-left">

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
                <em>In Autumn</em> is on the whole a gentle, wistful piece in a broad ABA shape. The first of the two main themes{' '}
                <button
                  type="button"
                  onClick={() => seekAudio(59)}
                  className="whitespace-nowrap font-['Arial',sans-serif] text-[0.78em] font-bold text-amber-900 hover:text-amber-700 transition-colors cursor-pointer align-baseline"
                  title="Jump to 00:59 in In Autumn audio"
                >
                  (00:59)
                </button>{' '}
                runs along happily in a twisting strand of melody. The second is slower and more expressive{' '}
                <button
                  type="button"
                  onClick={() => seekAudio(182)}
                  className="whitespace-nowrap font-['Arial',sans-serif] text-[0.78em] font-bold text-amber-900 hover:text-amber-700 transition-colors cursor-pointer align-baseline"
                  title="Jump to 03:02 in In Autumn audio"
                >
                  (03:02)
                </button>{' '}
                and is developed into more passionate moments. One noticeable feature is the delicate writing for solo woodwind and horns{' '}
                <button
                  type="button"
                  onClick={() => seekAudio(263)}
                  className="whitespace-nowrap font-['Arial',sans-serif] text-[0.78em] font-bold text-amber-900 hover:text-amber-700 transition-colors cursor-pointer align-baseline"
                  title="Jump to 04:23 in In Autumn audio"
                >
                  (04:23)
                </button>
                . Full tutti passages are kept to a minimum but when they do occur{' '}
                <button
                  type="button"
                  onClick={() => seekAudio(345)}
                  className="whitespace-nowrap font-['Arial',sans-serif] text-[0.78em] font-bold text-amber-900 hover:text-amber-700 transition-colors cursor-pointer align-baseline"
                  title="Jump to 05:45 in In Autumn audio"
                >
                  (05:45)
                </button>{' '}
                they are all the more impressive given the generally thin texture of the piece. As a sign to the onset of winter the music dies to nothing.
              </p>

              <ListenToItAllLink
                targetId="oneill-autumn-workpage"
                onPlayFromStart={inAutumnPlayer.playFromStart}
                isPlaying={inAutumnPlayer.isPlaying}
              />
            </div>

            {/* Contemporary Reviews Pop-up Button */}
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setShowReviewsPopup(true)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-amber-50/80 text-amber-900 hover:text-amber-950 border border-stone-300 hover:border-amber-800/60 rounded-md font-serif text-sm sm:text-base font-semibold shadow-2xs transition-colors cursor-pointer no-underline"
              >
                <Newspaper className="w-4 h-4 text-amber-900 shrink-0" />
                <span>Contemporary reviews</span>
              </button>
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
          {onBack && (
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

        {/* Acknowledgement */}
        <p className="mt-8 pt-6 border-t border-stone-200/80 text-sm sm:text-base font-serif italic text-stone-700 leading-relaxed text-center">
          I am grateful to <strong className="font-bold text-stone-900">Katherine Jessel</strong>, Norman O’Neill’s granddaughter, for permission to create and share realisations of his music.
        </p>

        {/* Friendship with Delius Pop-up */}
        {showDeliusPopup && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setShowDeliusPopup(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="oneill-delius-modal-title"
          >
            <div
              className="bg-[#FAF8F5] border-2 border-[#765B37] rounded-lg max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl relative cursor-default overflow-hidden text-left"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-stone-200 shrink-0 gap-3">
                <h3
                  id="oneill-delius-modal-title"
                  className="font-serif text-xl sm:text-2xl font-bold text-stone-900"
                >
                  Friendship with Delius
                </h3>
                <button
                  type="button"
                  onClick={() => setShowDeliusPopup(false)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6 font-serif text-stone-800 text-base sm:text-lg leading-relaxed">
                <div className="flex flex-col sm:flex-row gap-6 sm:gap-7 items-center sm:items-start">
                  <div className="w-52 sm:w-56 md:w-60 shrink-0 mx-auto sm:mx-0 flex flex-col gap-2.5">
                    <figure className="w-full p-2 bg-white border-2 border-stone-300 rounded shadow-md text-center">
                      <div
                        className="overflow-hidden rounded border border-stone-200 bg-amber-50/40 cursor-pointer group relative"
                        onClick={() =>
                          setActiveImageModal({
                            src: `${import.meta.env.BASE_URL}assets/aistudio/letter_delius_6ea40573.webp`,
                            title: 'Letter from Frederick Delius to Norman O’Neill',
                          })
                        }
                        title="Click to enlarge letter from Frederick Delius"
                      >
                        <img
                          src={`${import.meta.env.BASE_URL}assets/aistudio/letter_delius_6ea40573.webp`}
                          alt="Handwritten letter from Frederick Delius to Norman O'Neill mentioning Eventyr"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto block group-hover:scale-102 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-stone-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="bg-stone-900/90 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1 font-sans">
                            <ZoomIn className="w-3.5 h-3.5" /> Enlarge
                          </span>
                        </div>
                      </div>
                      <figcaption className="mt-2 font-serif italic text-stone-700 text-xs sm:text-sm leading-snug">
                        Letter from Frederick Delius
                      </figcaption>
                    </figure>

                    <button
                      type="button"
                      onClick={() => setIsDeliusLetterTextOpen(true)}
                      className="w-full px-3.5 py-2 bg-white hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md shadow-2xs font-serif text-sm font-semibold text-amber-900 hover:text-amber-950 text-center transition-colors cursor-pointer no-underline"
                    >
                      Text from letter
                    </button>
                  </div>

                  <div className="flex-1 min-w-0 space-y-4">
                    <p>
                      In the same year, 1908, he played a significant role in the formation of the short-lived Musical League of which he became secretary. Elgar was president, and the vice-president was Delius whom Norman first met in 1907, becoming one of the composer&rsquo;s closest friends. Delius dedicated his <em>Dance Rhapsody No. 2</em> to O&apos;Neill.
                    </p>
                    <p>
                      Delius was usually a visitor to O&apos;Neill&apos;s home, Pembroke Villas, on his occasional trips to England, and in December 1907 Norman made the first of his visits to Delius&rsquo;s home at Grez-sur-Loing. When Delius came again in June 1909 for the first complete performance of <em>A Mass of Life</em> he stayed with the O&rsquo;Neills, and in July Norman went on a walking holiday with Delius in the Black Forest. Much later it was O&rsquo;Neill who persuaded Delius to allow James Gunn to paint him, resulting in the familiar portrait of the blind and paralysed composer in his last years.
                    </p>
                    <p className="pt-1 text-base sm:text-lg">
                      <a
                        href="https://www.normanoneill.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-amber-900 hover:text-amber-950 no-underline font-medium transition-colors"
                      >
                        <span>See very comprehensive website on O&rsquo;Neill</span>
                        <ExternalLink className="w-4 h-4 shrink-0" />
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Image Modal */}
        {activeImageModal && (
          <div
            className="fixed inset-0 z-[60] bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setActiveImageModal(null)}
          >
            <div
              className="bg-white border-2 border-[#765B37] rounded-lg max-w-4xl w-auto min-w-[min(90vw,22rem)] max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-stone-200 shrink-0 gap-3">
                <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900 text-left">
                  {activeImageModal.title}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveImageModal(null)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="overflow-y-auto p-3">
                <div className="overflow-hidden rounded border border-stone-200 bg-stone-100 flex justify-center">
                  <img
                    src={activeImageModal.src}
                    alt={activeImageModal.title}
                    referrerPolicy="no-referrer"
                    className="max-w-full w-auto h-auto max-h-[78vh] object-contain mx-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Delius Letter Transcription Modal */}
        {isDeliusLetterTextOpen && (
          <div
            className="fixed inset-0 z-[60] bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setIsDeliusLetterTextOpen(false)}
          >
            <div
              className="bg-white border-2 border-[#765B37] rounded-lg max-w-md w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl relative cursor-default"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between px-5 sm:px-6 py-4 bg-white border-b border-stone-200 gap-3 shrink-0">
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-stone-900">
                    Text from letter
                  </h3>
                  <p className="font-serif italic text-xs sm:text-sm text-stone-600 mt-0.5">
                    Frederick Delius to Norman O&rsquo;Neill
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDeliusLetterTextOpen(false)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="overflow-y-auto p-5 sm:p-6">
                <div className="bg-[#FAF8F5] border border-stone-200 rounded p-5 sm:p-6 font-serif text-stone-800 text-base sm:text-lg leading-relaxed text-left">
                  <p>
                    &hellip;&hellip; keep our house warm, as we only
                    <br />
                    have wood to burn &mdash; I have
                    <br />
                    just finished a new work
                    <br />
                    <em>Eventyr</em> after Asbj&oslash;rnsen&rsquo;s
                    <br />
                    fairy tales for Orchestra &amp;
                    <br />
                    have rather tired my eyes.
                    <br />
                    I am just longing for a
                    <br />
                    change &amp; <span className="underline underline-offset-4">Music</span>.
                  </p>
                  <p className="mt-4">
                    Good bye &amp; au revoir
                    <br />
                    I hope soon
                  </p>
                  <p className="mt-4 italic text-stone-900">
                    ever your friend
                    <br />
                    <span className="font-semibold not-italic">Frederick Delius</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contemporary Reviews Popup Dialog */}
        {showReviewsPopup && (
          <div
            className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-pointer"
            onClick={() => setShowReviewsPopup(false)}
          >
            <div
              className="bg-[#FAF8F5] border-2 border-[#765B37] rounded-lg max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl relative cursor-default overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-white border-b border-stone-200 shrink-0">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  Contemporary reviews
                </h3>
                <button
                  type="button"
                  onClick={() => setShowReviewsPopup(false)}
                  className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer shrink-0"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-5 sm:p-6 text-left space-y-5 font-serif text-stone-800 text-base sm:text-lg leading-relaxed">
                <div className="p-4 sm:p-5 bg-white border border-stone-300 rounded-md shadow-xs space-y-2 text-stone-900">
                  <p>
                    First performed at the Queens Hall Promenade Concert Oct 1901 (H. J. Wood)
                  </p>
                  <p>
                    Bournemouth Orchestra. Dec 1901. (Dan Godfrey)
                  </p>
                  <p>
                    Manchester at &ldquo;Gentlemens Concerts&rdquo; Jan 1902. (Hans Richter)
                  </p>
                  <p>
                    Birmingham (The Halford Concerts Society) Feb 1903. (conducted O&apos;Neill)
                  </p>
                </div>

                <p>
                  The reception at Queen’s Hall was warmly enthusiastic, with reviewers noting the composer’s command of the modern orchestra:
                </p>

                <blockquote className="p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-3">
                  <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                    &ldquo;Mr. Norman O’Neill’s concert overture &lsquo;In Autumn&rsquo;, performed under Mr. Henry J. Wood at the Queen’s Hall Promenade Concerts, is a work of conspicuous merit and individuality. The composer handles the orchestral forces with a lightness and imaginative colour that show both fine training and genuine poetical feeling... It was received with warm and well-merited applause.&rdquo;
                  </p>
                  <footer className="pt-3 border-t border-stone-200 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                    — The Musical Times (1901)
                  </footer>
                </blockquote>

                <blockquote className="p-5 sm:p-6 bg-white border-l-4 border-amber-800 border-y border-r border-stone-200 rounded-r shadow-xs space-y-3">
                  <p className="font-serif italic text-base sm:text-lg text-stone-800 leading-relaxed">
                    &ldquo;The concert concluded with the first performance of a new concert overture by Mr. Norman O’Neill entitled &lsquo;In Autumn.&rsquo; It is a picturesque and delightfully orchestrated piece of tone-painting, full of melodic charm and orchestral resource. The composer was summoned to the platform to acknowledge prolonged applause.&rdquo;
                  </p>
                  <footer className="pt-3 border-t border-stone-200 text-xs font-mono uppercase tracking-widest text-amber-900 font-semibold">
                    — The Times (October 1901)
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
