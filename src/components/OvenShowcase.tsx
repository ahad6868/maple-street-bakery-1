import { useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BAKERY_INFO, GALLERY_IMAGES, MENU_ITEMS } from '../config/bakery';
import { EditorialImage } from './EditorialImage';

interface OvenSlide {
  id: string;
  plate: string;
  caption: string;
  sublabel: string;
  src: string;
  alt: string;
}

const OVEN_SLIDES: OvenSlide[] = [
  {
    id: 'rack',
    plate: '01',
    caption: 'Cooling on the baker\u2019s rack',
    sublabel: 'Freshly baked bread & pastries',
    src: GALLERY_IMAGES.oven.src,
    alt: GALLERY_IMAGES.oven.alt,
  },
  {
    id: 'crumb',
    plate: '02',
    caption: 'Warm crust from the morning bake',
    sublabel: 'Bread · Cakes · Pastries',
    src: MENU_ITEMS[0].image,
    alt: MENU_ITEMS[0].imageAlt,
  },
  {
    id: 'glaze',
    plate: '03',
    caption: 'Morning pastry counter',
    sublabel: 'Made with warmth',
    src: MENU_ITEMS[1].image,
    alt: MENU_ITEMS[1].imageAlt,
  },
  {
    id: 'table',
    plate: '04',
    caption: 'The workbench at dawn',
    sublabel: BAKERY_INFO.location,
    src: GALLERY_IMAGES.hero.src,
    alt: GALLERY_IMAGES.hero.alt,
  },
];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -48 : 48,
    opacity: 0,
  }),
};

export function OvenShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([0, 1]);

  const goToSlide = useCallback((nextIndex: number) => {
    setSlideState(([prev]) => {
      const wrapped = (nextIndex + OVEN_SLIDES.length) % OVEN_SLIDES.length;
      const dir = nextIndex >= prev ? 1 : -1;
      return [wrapped, dir];
    });
  }, []);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goToSlide(activeIndex + 1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goToSlide(activeIndex - 1);
    }
  };

  const currentSlide = OVEN_SLIDES[activeIndex];

  return (
    <section
      id="oven"
      aria-labelledby="oven-heading"
      className="bg-[#F3EDE2] border-t border-[#211711]/10 py-16 md:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Section Header */}
        <div className="grid grid-cols-12 gap-y-6 items-end border-b border-[#211711]/12 pb-8 md:pb-12">
          <div className="col-span-12 md:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A66336]">
              02 · Fresh From The Oven
            </p>
            <h2
              id="oven-heading"
              className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-medium leading-[0.98] tracking-[-0.02em] text-[#211711]"
            >
              Warm crusts, <span className="italic font-normal text-[#A66336]">quiet mornings.</span>
            </h2>
          </div>

          <div className="col-span-12 md:col-span-5 md:text-right">
            <p className="text-sm sm:text-base leading-relaxed text-[#3E2B20] md:ml-auto md:max-w-[34ch]">
              {BAKERY_INFO.supportingLine}
            </p>
          </div>
        </div>

        {/* Asymmetric Multi-Proportion Composition + Interactive Touch-Swipe Slider */}
        <div className="mt-10 md:mt-16 grid grid-cols-12 gap-y-10 md:gap-x-8 lg:gap-x-12 items-start">
          {/* Tall Primary Vertical Portrait (Left-Offset) */}
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <div className="aspect-[3/4] w-full">
              <EditorialImage
                src={GALLERY_IMAGES.oven.src}
                alt={GALLERY_IMAGES.oven.alt}
                className="h-full w-full"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#6B5B50]">
              <span className="font-editorial italic text-sm text-[#3E2B20]">
                {BAKERY_INFO.name}
              </span>
              <span className="uppercase tracking-[0.18em] text-[10px]">
                {BAKERY_INFO.location}
              </span>
            </div>
          </div>

          {/* Right Asymmetric Column: Quote + Interactive Editorial Lookbook Slider */}
          <div className="col-span-12 md:col-span-6 lg:col-span-6 lg:col-start-7 flex flex-col justify-between gap-10 md:pt-8 lg:pt-12">
            <blockquote className="border-y border-[#211711]/12 py-6 md:py-8">
              <p className="font-editorial text-2xl sm:text-3xl lg:text-[2.25rem] italic leading-[1.22] text-[#211711]">
                &ldquo;Bread, cakes and pastries — baked slowly, served warm.&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#6B5B50]">
                <span>{BAKERY_INFO.name}</span>
                <span aria-hidden="true">·</span>
                <span>{BAKERY_INFO.location}</span>
              </footer>
            </blockquote>

            {/* Touch-Swipeable Photographic Slider */}
            <div aria-roledescription="carousel" aria-label="Fresh from the oven gallery">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A66336] tabular-nums">
                  Slide {currentSlide.plate} / 0{OVEN_SLIDES.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToSlide(activeIndex - 1)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#211711]/20 text-[#211711] transition-colors hover:bg-[#211711] hover:text-[#FBF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336]"
                    aria-label="Previous oven slide"
                  >
                    <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeIndex + 1)}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#211711]/20 text-[#211711] transition-colors hover:bg-[#211711] hover:text-[#FBF8F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336]"
                    aria-label="Next oven slide"
                  >
                    <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7DDD0]/70 touch-pan-y">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    custom={direction}
                    variants={shouldReduceMotion ? undefined : slideVariants}
                    initial={shouldReduceMotion ? { opacity: 1 } : 'enter'}
                    animate="center"
                    exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                    transition={{
                      x: { type: 'spring', stiffness: 320, damping: 32 },
                      opacity: { duration: 0.24 },
                    }}
                    drag={shouldReduceMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={handleDragEnd}
                    className="h-full w-full cursor-grab active:cursor-grabbing transform-gpu"
                  >
                    <img
                      src={currentSlide.src}
                      alt={currentSlide.alt}
                      decoding="async"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover select-none"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slide Metadata & Direct Plate Index */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#211711]/12 pb-3">
                <div>
                  <p className="font-editorial italic text-base text-[#211711]">
                    {currentSlide.caption}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B5B50]">
                    {currentSlide.sublabel}
                  </p>
                </div>

                <div className="flex items-center gap-1.5" role="tablist" aria-label="Select gallery slide">
                  {OVEN_SLIDES.map((slide, idx) => {
                    const active = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => goToSlide(idx)}
                        className={`min-h-[36px] min-w-[36px] px-2 text-xs tabular-nums transition-colors ${
                          active
                            ? 'bg-[#211711] text-[#FBF8F3] font-semibold'
                            : 'text-[#6B5B50] hover:text-[#211711]'
                        }`}
                      >
                        {slide.plate}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
