import { useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../config/bakery';
import { EditorialImage } from './EditorialImage';

interface EditorialMenuProps {
  onOpenEnquiry: (preselectedTopic?: string) => void;
}

type PresentationMode = 'slider' | 'spreads';

const menuSlideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 56 : -56,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -56 : 56,
    opacity: 0,
  }),
};

const CATEGORY_LABEL: Record<MenuItem['id'], string> = {
  sourdough: 'Freshly Baked Bread',
  'cinnamon-bun': 'Freshly Baked Pastry',
  'carrot-cake': 'Freshly Baked Cake',
};

export function EditorialMenu({ onOpenEnquiry }: EditorialMenuProps) {
  const [mode, setMode] = useState<PresentationMode>('slider');
  const [[activeIndex, direction], setSlideState] = useState<[number, number]>([0, 1]);
  const [hoveredId, setHoveredId] = useState<MenuItem['id'] | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const goToSlide = useCallback((nextIndex: number) => {
    setSlideState(([prev]) => {
      const wrapped = (nextIndex + MENU_ITEMS.length) % MENU_ITEMS.length;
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

  const activeItem = MENU_ITEMS[activeIndex];
  const isDarkSlide = activeItem.id === 'cinnamon-bun';

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#FBF8F3] border-t border-[#211711]/10 pt-16 md:pt-24"
    >
      {/* Menu Section Header + View Mode Selector */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-10 md:pb-14">
        <div className="grid grid-cols-12 gap-y-6 items-end">
          <div className="col-span-12 lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A66336]">
              03 · The Good Stuff
            </p>
            <h2
              id="menu-heading"
              className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-[4.25rem] font-medium leading-[0.95] tracking-[-0.025em] text-[#211711]"
            >
              From the counter, <span className="italic font-normal text-[#A66336]">daily.</span>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:flex lg:justify-end">
            <div
              role="tablist"
              aria-label="Menu presentation style"
              className="inline-flex items-center gap-1.5 border border-[#211711]/14 bg-[#F3EDE2]/80 p-1.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'slider'}
                onClick={() => setMode('slider')}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-200 ${
                  mode === 'slider'
                    ? 'bg-[#211711] text-[#FBF8F3]'
                    : 'text-[#3E2B20] hover:text-[#211711]'
                }`}
              >
                Menu Slider
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'spreads'}
                onClick={() => setMode('spreads')}
                className={`min-h-[40px] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-200 ${
                  mode === 'spreads'
                    ? 'bg-[#211711] text-[#FBF8F3]'
                    : 'text-[#3E2B20] hover:text-[#211711]'
                }`}
              >
                All Three Spreads
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================
          MODE 1: INTERACTIVE ANIMATED MENU SLIDER (Touch-Swipe + GPU Slide)
          =================================================================== */}
      {mode === 'slider' ? (
        <div
          aria-roledescription="carousel"
          aria-label="Maple Street Bakery menu slider"
          className={`transition-colors duration-500 border-y border-[#211711]/10 py-12 md:py-20 ${
            isDarkSlide ? 'bg-[#211711] text-[#FBF8F3]' : 'bg-[#FBF8F3] text-[#211711]'
          }`}
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            {/* Active Slide Stage */}
            <div className="overflow-hidden touch-pan-y">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.article
                  key={activeItem.id}
                  custom={direction}
                  variants={shouldReduceMotion ? undefined : menuSlideVariants}
                  initial={shouldReduceMotion ? { opacity: 1 } : 'enter'}
                  animate="center"
                  exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                  transition={{
                    x: { type: 'spring', stiffness: 300, damping: 32 },
                    opacity: { duration: 0.22 },
                  }}
                  drag={shouldReduceMotion ? false : 'x'}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.16}
                  onDragEnd={handleDragEnd}
                  className="grid grid-cols-12 gap-y-8 md:gap-x-10 lg:gap-x-14 items-center cursor-grab active:cursor-grabbing transform-gpu"
                >
                  {/* Large Editorial Product Image */}
                  <div
                    className={`col-span-12 md:col-span-7 ${
                      activeItem.id === 'cinnamon-bun' ? 'md:order-2' : ''
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7DDD0]/30">
                      <img
                        src={activeItem.image}
                        alt={activeItem.imageAlt}
                        decoding="async"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover select-none"
                      />
                    </div>
                  </div>

                  {/* Asymmetric Product Name & Prominent Price */}
                  <div
                    className={`col-span-12 md:col-span-5 flex flex-col justify-between ${
                      activeItem.id === 'cinnamon-bun' ? 'md:order-1 md:pr-4' : 'md:pl-4'
                    }`}
                  >
                    <div
                      className={`flex items-center justify-between border-b pb-4 ${
                        isDarkSlide ? 'border-[#FBF8F3]/14' : 'border-[#211711]/12'
                      }`}
                    >
                      <span
                        className={`text-xs font-medium tabular-nums tracking-[0.22em] ${
                          isDarkSlide ? 'text-[#C59449]' : 'text-[#A66336]'
                        }`}
                      >
                        NO. {activeItem.index} / 03
                      </span>
                      <span
                        className={`text-[11px] uppercase tracking-[0.22em] ${
                          isDarkSlide ? 'text-[#E7DDD0]/75' : 'text-[#6B5B50]'
                        }`}
                      >
                        {CATEGORY_LABEL[activeItem.id]}
                      </span>
                    </div>

                    <div className="py-8 md:py-12">
                      <h3 className="font-editorial text-5xl sm:text-6xl lg:text-[4.75rem] font-medium leading-[0.94] tracking-[-0.025em]">
                        {activeItem.name}
                      </h3>
                      <div className="mt-6 flex items-baseline gap-4">
                        <span
                          className={`font-editorial italic text-4xl sm:text-5xl tabular-nums ${
                            isDarkSlide ? 'text-[#C59449]' : 'text-[#A66336]'
                          }`}
                        >
                          {activeItem.price}
                        </span>
                      </div>

                      {activeItem.id === 'carrot-cake' && (
                        <div className="mt-8 pt-6 border-t border-[#211711]/12">
                          <button
                            type="button"
                            onClick={() => onOpenEnquiry('Carrot Cake')}
                            className="group inline-flex min-h-[44px] items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#211711] transition-colors hover:text-[#A66336]"
                          >
                            <span>Enquire about a cake order</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Slide Arrows */}
                    <div
                      className={`border-t pt-5 flex items-center justify-between ${
                        isDarkSlide ? 'border-[#FBF8F3]/14' : 'border-[#211711]/12'
                      }`}
                    >
                      <span
                        className={`text-xs ${
                          isDarkSlide ? 'text-[#E7DDD0]/75' : 'text-[#6B5B50]'
                        }`}
                      >
                        Swipe or select below
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => goToSlide(activeIndex - 1)}
                          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center border transition-colors ${
                            isDarkSlide
                              ? 'border-[#FBF8F3]/25 text-[#FBF8F3] hover:bg-[#FBF8F3] hover:text-[#211711]'
                              : 'border-[#211711]/20 text-[#211711] hover:bg-[#211711] hover:text-[#FBF8F3]'
                          }`}
                          aria-label="Previous menu item"
                        >
                          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => goToSlide(activeIndex + 1)}
                          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center border transition-colors ${
                            isDarkSlide
                              ? 'border-[#FBF8F3]/25 text-[#FBF8F3] hover:bg-[#FBF8F3] hover:text-[#211711]'
                              : 'border-[#211711]/20 text-[#211711] hover:bg-[#211711] hover:text-[#FBF8F3]'
                          }`}
                          aria-label="Next menu item"
                        >
                          <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* Always-Visible Complete 3-Item Editorial Index Strip */}
            <div
              role="tablist"
              aria-label="Select menu item slide"
              className={`mt-10 grid grid-cols-1 sm:grid-cols-3 border-t ${
                isDarkSlide ? 'border-[#FBF8F3]/14' : 'border-[#211711]/12'
              }`}
            >
              {MENU_ITEMS.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => goToSlide(idx)}
                    className={`group flex min-h-[64px] items-baseline justify-between gap-4 border-b sm:border-b-0 sm:border-r last:border-r-0 px-4 py-4 text-left transition-colors ${
                      isDarkSlide
                        ? `border-[#FBF8F3]/14 ${
                            isSelected ? 'bg-[#FBF8F3]/10' : 'hover:bg-[#FBF8F3]/5'
                          }`
                        : `border-[#211711]/12 ${
                            isSelected ? 'bg-[#F3EDE2]' : 'hover:bg-[#F3EDE2]/50'
                          }`
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`text-[11px] font-medium tabular-nums tracking-[0.2em] ${
                          isDarkSlide ? 'text-[#C59449]' : 'text-[#A66336]'
                        }`}
                      >
                        {item.index}
                      </span>
                      <span
                        className={`font-editorial text-2xl sm:text-[1.65rem] ${
                          isSelected ? 'italic font-medium' : 'font-normal'
                        }`}
                      >
                        {item.name}
                      </span>
                    </div>
                    <span
                      className={`font-editorial italic text-xl tabular-nums ${
                        isDarkSlide ? 'text-[#C59449]' : 'text-[#A66336]'
                      }`}
                    >
                      {item.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* ===================================================================
           MODE 2: ALL THREE ASYMMETRIC EDITORIAL SPREADS
           =================================================================== */
        <div>
          {MENU_ITEMS.map((item) => {
            const isHovered = hoveredId === item.id;

            if (item.id === 'sourdough') {
              return (
                <article
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="border-t border-[#211711]/12 py-12 md:py-20 lg:py-24"
                >
                  <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-12 gap-y-8 md:gap-x-10 lg:gap-x-14 items-center">
                      <div className="col-span-12 md:col-span-7">
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <EditorialImage
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-full w-full"
                            imgClassName={`transition-transform duration-500 ease-out ${
                              isHovered ? 'scale-[1.03]' : 'scale-100'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="col-span-12 md:col-span-5 flex flex-col justify-between md:pl-4">
                        <div className="flex items-center justify-between border-b border-[#211711]/12 pb-4">
                          <span className="text-xs font-medium tabular-nums tracking-[0.22em] text-[#A66336]">
                            NO. {item.index}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.22em] text-[#6B5B50]">
                            Freshly Baked Bread
                          </span>
                        </div>

                        <div className="py-8 md:py-12">
                          <h3 className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[0.95] tracking-[-0.02em] text-[#211711]">
                            {item.name}
                          </h3>
                          <div className="mt-6">
                            <span className="font-editorial italic text-4xl sm:text-5xl tabular-nums text-[#A66336]">
                              {item.price}
                            </span>
                          </div>
                        </div>

                        <div className="border-t border-[#211711]/12 pt-4 flex items-center justify-between text-xs text-[#6B5B50]">
                          <span>Maple Street Bakery</span>
                          <span>Manchester, UK</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            if (item.id === 'cinnamon-bun') {
              return (
                <article
                  key={item.id}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="bg-[#211711] text-[#FBF8F3] py-14 md:py-24 lg:py-28"
                >
                  <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                    <div className="grid grid-cols-12 gap-y-8 md:gap-x-10 lg:gap-x-14 items-center">
                      <div className="col-span-12 md:col-span-7 md:order-2">
                        <div className="aspect-[4/3] w-full overflow-hidden">
                          <EditorialImage
                            src={item.image}
                            alt={item.imageAlt}
                            className="h-full w-full bg-[#3E2B20]"
                            imgClassName={`transition-transform duration-500 ease-out ${
                              isHovered ? 'scale-[1.03]' : 'scale-100'
                            }`}
                          />
                        </div>
                      </div>

                      <div className="col-span-12 md:col-span-5 md:order-1 md:pr-4">
                        <div className="flex items-center justify-between border-b border-[#FBF8F3]/14 pb-4">
                          <span className="text-xs font-medium tabular-nums tracking-[0.22em] text-[#C59449]">
                            NO. {item.index}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.22em] text-[#E7DDD0]/70">
                            Freshly Baked Pastry
                          </span>
                        </div>

                        <div className="py-8 md:py-12">
                          <h3 className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[0.95] tracking-[-0.02em] text-[#FBF8F3]">
                            {item.name}
                          </h3>
                          <div className="mt-6">
                            <span className="font-editorial italic text-4xl sm:text-5xl tabular-nums text-[#C59449]">
                              {item.price}
                            </span>
                          </div>
                        </div>

                        <div className="border-t border-[#FBF8F3]/14 pt-4 flex items-center justify-between text-xs text-[#E7DDD0]/75">
                          <span>Maple Street Bakery</span>
                          <span>Manchester, UK</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="bg-[#FBF8F3] border-b border-[#211711]/10 py-14 md:py-24 lg:py-28"
              >
                <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
                  <div className="grid grid-cols-12 gap-y-8 md:gap-x-10 lg:gap-x-14 items-end">
                    <div className="col-span-12 md:col-span-7 lg:col-span-6 lg:col-start-2">
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <EditorialImage
                          src={item.image}
                          alt={item.imageAlt}
                          className="h-full w-full"
                          imgClassName={`transition-transform duration-500 ease-out ${
                            isHovered ? 'scale-[1.03]' : 'scale-100'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-9 flex flex-col justify-between">
                      <div className="flex items-center justify-between border-b border-[#211711]/12 pb-4">
                        <span className="text-xs font-medium tabular-nums tracking-[0.22em] text-[#A66336]">
                          NO. {item.index}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#6B5B50]">
                          Freshly Baked Cake
                        </span>
                      </div>

                      <div className="py-8 md:py-10">
                        <h3 className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[0.95] tracking-[-0.02em] text-[#211711]">
                          {item.name}
                        </h3>
                        <div className="mt-6">
                          <span className="font-editorial italic text-4xl sm:text-5xl tabular-nums text-[#A66336]">
                            {item.price}
                          </span>
                        </div>

                        <div className="mt-8 pt-6 border-t border-[#211711]/12">
                          <button
                            type="button"
                            onClick={() => onOpenEnquiry('Carrot Cake')}
                            className="group inline-flex min-h-[44px] items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#211711] transition-colors hover:text-[#A66336]"
                          >
                            <span>Enquire about a cake order</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.6}
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
