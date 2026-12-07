import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowRight, Layers } from 'lucide-react';
import { BAKERY_INFO, GALLERY_IMAGES } from '../config/bakery';
import { EditorialImage } from './EditorialImage';
import type { SectionId } from './NavigationHeader';

interface OpeningScreenProps {
  onNavigate: (id: SectionId) => void;
  isSlideMode: boolean;
  onToggleSlideMode: () => void;
}

export function OpeningScreen({
  onNavigate,
  isSlideMode,
  onToggleSlideMode,
}: OpeningScreenProps) {
  const shouldReduceMotion = useReducedMotion();

  const textInitial = shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 };
  const textAnimate = { opacity: 1, y: 0 };

  return (
    <section
      id="impression"
      aria-label="Maple Street Bakery opening screen"
      className="relative overflow-hidden"
    >
      {/* ============================================================
          MOBILE EXPERIENCE: Full-screen photographic vertical editorial
          ============================================================ */}
      <div className="md:hidden relative min-h-[88svh] flex flex-col justify-between bg-[#211711] text-[#FBF8F3]">
        <div className="absolute inset-0">
          <EditorialImage
            src={GALLERY_IMAGES.hero.src}
            alt={GALLERY_IMAGES.hero.alt}
            priority
            className="h-full w-full"
            imgClassName="object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#211711] via-[#211711]/55 to-[#211711]/35"
            aria-hidden="true"
          />
        </div>

        {/* Top Editorial Masthead Lockup */}
        <motion.div
          initial={textInitial}
          animate={textAnimate}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex items-center justify-between px-5 pt-6 text-[11px] uppercase tracking-[0.22em] text-[#E7DDD0]"
        >
          <span>{BAKERY_INFO.conceptTitle}</span>
          <span aria-hidden="true">·</span>
          <span>{BAKERY_INFO.location}</span>
        </motion.div>

        {/* Bottom Asymmetric Typographic Anchor */}
        <div className="relative z-10 px-5 pb-8 pt-20">
          <motion.p
            initial={textInitial}
            animate={textAnimate}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 text-[11px] font-medium uppercase tracking-[0.24em] text-[#C59449]"
          >
            01 · The First Impression
          </motion.p>

          <motion.h1
            initial={textInitial}
            animate={textAnimate}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-[2.75rem] leading-[0.95] tracking-[-0.02em] text-[#FBF8F3]"
          >
            GOOD THINGS <br />
            TAKE <span className="italic font-normal text-[#E7DDD0]">A LITTLE TIME.</span>
          </motion.h1>

          <motion.p
            initial={textInitial}
            animate={textAnimate}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-[#E7DDD0]/95"
          >
            {BAKERY_INFO.supportingLine}
          </motion.p>

          <motion.div
            initial={textInitial}
            animate={textAnimate}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col gap-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="flex min-h-[48px] w-full items-center justify-between bg-[#FBF8F3] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#211711] transition-transform active:scale-[0.99]"
            >
              <span>Explore the Menu</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('story')}
                className="flex min-h-[48px] items-center justify-between border border-[#FBF8F3]/40 bg-[#211711]/75 px-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#FBF8F3] transition-colors active:bg-[#FBF8F3]/10"
              >
                <span>Our Story</span>
                <ArrowDownRight className="h-3.5 w-3.5 text-[#C59449]" strokeWidth={1.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onToggleSlideMode}
                className="flex min-h-[48px] items-center justify-between border border-[#C59449]/60 bg-[#211711]/85 px-4 text-[11px] font-medium uppercase tracking-[0.15em] text-[#C59449] transition-colors active:bg-[#C59449]/15"
              >
                <span>{isSlideMode ? 'Scroll View' : 'Page Slides'}</span>
                <Layers className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ============================================================
          DESKTOP EXPERIENCE: Asymmetric Magazine Cover Composition
          ============================================================ */}
      <div className="hidden md:block mx-auto max-w-[1440px] px-8 lg:px-12 pt-5 pb-14 lg:pb-20">
        {/* Top Publication Rule */}
        <motion.div
          initial={textInitial}
          animate={textAnimate}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-between border-b border-[#211711]/12 pb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#6B5B50]"
        >
          <span>{BAKERY_INFO.conceptTitle}</span>
          <div className="flex items-center gap-4">
            <span>{BAKERY_INFO.location}</span>
            <span aria-hidden="true">·</span>
            <span>Tue–Sun 8am–4pm</span>
          </div>
        </motion.div>

        {/* Asymmetric 12-Column Stage */}
        <div className="relative mt-8 lg:mt-10 grid grid-cols-12 items-stretch gap-y-8">
          {/* Left Typography Composition */}
          <div className="col-span-12 lg:col-span-5 z-10 flex flex-col justify-between pr-0 lg:pr-8 py-2 lg:py-4">
            <div>
              <motion.p
                initial={textInitial}
                animate={textAnimate}
                transition={{ duration: 0.5, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A66336]"
              >
                01 · The First Impression
              </motion.p>

              <motion.h1
                initial={textInitial}
                animate={textAnimate}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 font-editorial text-[clamp(3.25rem,5.3vw,5.5rem)] font-medium leading-[0.93] tracking-[-0.025em] text-[#211711] lg:w-[116%]"
              >
                <span className="inline-block bg-[#FBF8F3] lg:pr-5">GOOD THINGS</span>
                <br />
                <span className="inline-block bg-[#FBF8F3] lg:pr-5">
                  TAKE <span className="italic font-normal text-[#A66336]">A LITTLE</span>
                </span>
                <br />
                <span className="inline-block bg-[#FBF8F3] lg:pr-5 italic font-normal text-[#A66336]">
                  TIME.
                </span>
              </motion.h1>
            </div>

            <motion.div
              initial={textInitial}
              animate={textAnimate}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 lg:mt-14 max-w-[40ch]"
            >
              <p className="text-base lg:text-[17px] leading-[1.65] text-[#3E2B20]">
                {BAKERY_INFO.supportingLine}
              </p>

              {/* Editorial Dual Actions + Page Slide Deck Toggle */}
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="group inline-flex items-center gap-3 bg-[#211711] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FBF8F3] transition-colors duration-200 hover:bg-[#A66336] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FBF8F3]"
                >
                  <span>Explore the Menu</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('story')}
                  className="group inline-flex items-center gap-2 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#211711] border-b border-[#211711]/30 transition-colors duration-200 hover:border-[#A66336] hover:text-[#A66336] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336]"
                >
                  <span>Discover Our Story</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="mt-6 pt-5 border-t border-[#211711]/10">
                <button
                  type="button"
                  onClick={onToggleSlideMode}
                  className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#A66336] hover:text-[#211711] transition-colors"
                >
                  <Layers className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span>{isSlideMode ? 'Switch to Scroll Edition' : 'Open Animated Page Slides'}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Oversized Photographic Stage */}
          <div className="col-span-12 lg:col-span-7 relative">
            <div className="relative h-[480px] lg:h-[72vh] lg:min-h-[520px] lg:max-h-[720px] w-full">
              <EditorialImage
                src={GALLERY_IMAGES.hero.src}
                alt={GALLERY_IMAGES.hero.alt}
                priority
                className="h-full w-full"
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs text-[#6B5B50]">
              <span className="font-editorial italic text-sm text-[#3E2B20]">
                {BAKERY_INFO.name} — {BAKERY_INFO.location}
              </span>
              <span className="uppercase tracking-[0.18em] text-[11px]">
                Bread · Cakes · Pastries
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
