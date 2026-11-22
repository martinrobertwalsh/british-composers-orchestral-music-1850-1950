import React, { useState } from 'react';
import { Volume2, ArrowUp, ArrowLeft, ZoomIn, X } from 'lucide-react';
import { QuaversIcon } from './QuaversIcon';

interface HintonWork {
  id: string;
  title: string;
  date: string;
  targetSectionId?: string;
}

const HINTON_ORCHESTRAL_WORKS: HintonWork[] = [
  {
    id: 'romance-d-major',
    title: 'Romance in D major',
    date: '1889',
  },
  {
    id: 'lancelot-and-guinevere',
    title: 'Lancelot and Guinevere',
    date: '1892',
    targetSectionId: 'hinton-lancelot-section',
  },
  {
    id: 'symphony-1-bb-major',
    title: 'Symphony No. 1 in B-flat major',
    date: '1894',
  },
  {
    id: 'symphony-2-c-minor',
    title: 'Symphony No. 2 in C minor',
    date: '1901',
  },
  {
    id: 'six-sketches-endymion',
    title: 'Six Sketches from Endymion',
    date: '1907',
  },
  {
    id: 'piano-concerto-d-minor',
    title: 'Piano Concerto in D minor',
    date: '1920',
  },
];

interface ArthurHintonPostProps {
  onBack?: () => void;
  isFeatured?: boolean;
}

export const ArthurHintonPost: React.FC<ArthurHintonPostProps> = ({
  onBack,
  isFeatured = false,
}) => {
  const [activeImageModal, setActiveImageModal] = useState<string | null>(null);
  const hintonPortrait = `${import.meta.env.BASE_URL}assets/aistudio/photo_fbef27ce.webp?v=4`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article
      id="arthur-hinton-post"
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
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-stone-900 mb-3 text-balance">
            Arthur Hinton (1869–1941)
          </h1>

          <p className="font-times italic text-xl sm:text-2xl text-amber-950 max-w-2xl mx-auto leading-relaxed mt-3">
            &ldquo;A forgotten voice of British Romanticism.&rdquo;
          </p>
        </header>

        {/* Section 1: Biography */}
        <section id="hinton-bio">
          {/* Portrait on Left & Work Selector + Opening Paragraph on Right */}
          <div className="mt-8 mb-4 flex flex-col sm:flex-row gap-6 sm:gap-8 items-center sm:items-start">
            <figure className="w-40 sm:w-44 md:w-48 shrink-0 mx-auto sm:mx-0 p-2.5 bg-white border-2 border-stone-300 rounded shadow-md text-center">
              <div
                className="overflow-hidden rounded border border-stone-300 bg-stone-100 aspect-3/4 cursor-pointer group relative"
                onClick={() => setActiveImageModal(hintonPortrait)}
                title="Click to enlarge Arthur Hinton portrait"
              >
                <img
                  src={hintonPortrait}
                  alt="Arthur Hinton (1869–1941)"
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
                Arthur Hinton
              </figcaption>
            </figure>

            <div className="flex-1 min-w-0 w-full flex flex-col gap-5">
              {/* Audio Realisation Work-Page Selector */}
              <div
                id="hinton-audio-selector"
                className="w-full sm:w-3/4 lg:w-2/3 scroll-mt-24"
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
                    onClick={() => scrollToSection('hinton-lancelot-section')}
                    className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-[#FAF8F5] hover:bg-amber-50/70 border border-stone-300 hover:border-amber-800/60 rounded-md text-left transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0 font-serif text-sm sm:text-base font-bold text-stone-900 group-hover:text-amber-950 leading-snug">
                      Lancelot and Guinevere (1892)
                    </div>
                    <Volume2 className="w-4 h-4 text-amber-900 shrink-0 transition-transform group-hover:scale-110" />
                  </button>
                </div>
              </div>

              <p className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed text-left first-letter:text-5xl first-letter:font-bold first-letter:text-stone-900 first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                Hinton was an English composer, violinist and conductor whose music belongs to the late Romantic tradition. Born in Beckenham, Kent, on 20 November 1869, he attended Shrewsbury School before studying violin and composition at the Royal Academy of Music. Further composition studies with Josef Rheinberger in Munich broadened his musical training. He later taught at the Academy and worked as an examiner for the Associated Board.{' '}
                <span className="text-sm sm:text-base italic text-stone-600">
                  (Royal College of Music archive biography)
                </span>
              </p>
            </div>
          </div>

          <div className="font-serif text-stone-800 text-lg sm:text-xl leading-relaxed space-y-6 mt-4 text-left">
            <p>
              Hinton&rsquo;s orchestral ambitions emerged early. His surviving works include a <em>Romance for Violin and Orchestra</em>, two symphonies, and <em>Lancelot and Guinevere</em>, a three-movement orchestral work completed in 1892. The Arthurian subject places it within the nineteenth-century fascination with medieval legend, while its substantial orchestral forces reflect the scale of his ambitions. His Second Symphony was completed in 1901.{' '}
              <span className="text-sm sm:text-base italic text-stone-600">
                (Michael Jones, British Music Society study)
              </span>
            </p>

            <p>
              His wife, the celebrated pianist Katharine Goodson, became an important advocate for his music. Alongside his orchestral compositions, he produced chamber works, songs and piano music, including a <em>Piano Trio</em>, <em>Piano Quintet</em> and <em>Rhapsody</em>. Their musical partnership brought his compositions before audiences in Britain and abroad.
            </p>

            <p>
              Hinton died at Rottingdean, Sussex, on 11 August 1941. Although much of his music subsequently slipped from the repertoire, surviving manuscripts preserve a substantial body of work deserving renewed attention. <em>Lancelot and Guinevere</em>, in particular, offers an opportunity to explore his orchestral imagination beyond the better-known names of his generation.
            </p>
          </div>
        </section>

        {/* Section 2: Orchestral Work List */}
        <section id="hinton-works-table" className="mt-10 pt-6 border-t-2 border-stone-300/70">
          <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 leading-tight">
              Orchestral work list
            </h2>
            <p className="font-serif italic text-stone-700 text-lg sm:text-xl sm:text-right">
              Showing only surviving scores MS or published
            </p>
          </div>

          {/* Works Table */}
          <div className="bg-white border-2 border-stone-300 rounded-lg shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#2A2621] text-stone-200 font-serif text-sm tracking-wider uppercase border-b border-stone-300">
                    <th className="py-2.5 px-4 sm:px-6 font-semibold">Work</th>
                    <th className="py-2.5 px-4 sm:px-6 font-semibold text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 text-sm font-sans">
                  {HINTON_ORCHESTRAL_WORKS.map((work) => (
                    <tr key={work.id} className="hover:bg-amber-50/60 transition-colors">
                      <td className="py-2.5 px-4 sm:px-6">
                        {work.targetSectionId ? (
                          <button
                            type="button"
                            onClick={() => scrollToSection(work.targetSectionId!)}
                            className="inline-flex items-center gap-2 text-left font-serif text-base sm:text-lg text-black hover:text-amber-950 font-bold transition-all cursor-pointer group"
                            title={`Jump to ${work.title}`}
                          >
                            <span>{work.title}</span>
                            <Volume2 className="w-4 h-4 text-amber-900 shrink-0 group-hover:scale-110 transition-transform" />
                          </button>
                        ) : (
                          <span className="font-serif text-base sm:text-lg text-stone-900 font-semibold">
                            {work.title}
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 sm:px-6 font-serif text-base sm:text-lg text-stone-700 text-right tabular-nums whitespace-nowrap align-top">
                        {work.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Missing Scores Note Under Table */}
          <p className="mt-5 sm:mt-6 text-base sm:text-lg font-serif text-stone-800 leading-relaxed">
            <span className="font-mono font-bold uppercase tracking-wider text-xs sm:text-sm text-stone-900 mr-2">
              MISSING SCORES:
            </span>
            Porphyria&rsquo;s Lover (1909)
          </p>
        </section>

        {/* Section 3: Work Page — Lancelot and Guinevere (1892) */}
        <section
          id="hinton-lancelot-section"
          className="mt-14 pt-8 border-t-2 border-stone-300/70 scroll-mt-20"
        >
          <div className="text-center mb-8 pb-6 border-b border-stone-200">
            <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 mb-2">
              Lancelot and Guinevere (1892)
            </h2>
            <p className="font-serif italic text-base sm:text-lg text-stone-700">
              Three-movement orchestral work &middot; Audio realisation and notes to follow
            </p>

            <div className="pt-4 flex items-center justify-center gap-6 text-center">
              <button
                type="button"
                onClick={() => scrollToSection('hinton-audio-selector')}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-stone-500 hover:text-amber-900 uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Work Choice</span>
              </button>
              <span className="text-stone-300" aria-hidden="true">&middot;</span>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-stone-500 hover:text-amber-900 uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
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
              <span>{isFeatured ? 'Back to Home' : 'Back to To Follow Cards'}</span>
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
              className="bg-white border-2 border-[#765B37] rounded-lg max-w-xl w-full p-4 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-stone-200">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Arthur Hinton (1869–1941)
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
                  alt="Arthur Hinton (1869–1941)"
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
