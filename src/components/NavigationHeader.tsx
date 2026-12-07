import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BAKERY_INFO } from '../config/bakery';

export type SectionId = 'impression' | 'oven' | 'menu' | 'story' | 'visit';

interface NavigationHeaderProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenEnquiry: () => void;
}

const DESKTOP_LINKS: { id: SectionId; label: string }[] = [
  { id: 'oven', label: 'The Oven' },
  { id: 'menu', label: 'The Menu' },
  { id: 'story', label: 'Our Story' },
  { id: 'visit', label: 'Find Us' },
];

const MOBILE_CHAPTERS: { id: SectionId; num: string; title: string }[] = [
  { id: 'impression', num: '01', title: 'First Impression' },
  { id: 'oven', num: '02', title: 'Fresh From The Oven' },
  { id: 'menu', num: '03', title: 'The Good Stuff' },
  { id: 'story', num: '04', title: 'A Little About Us' },
  { id: 'visit', num: '05', title: 'Come Find Us' },
];

const CHAPTER_PROGRESS: Record<SectionId, number> = {
  impression: 0.2,
  oven: 0.4,
  menu: 0.6,
  story: 0.8,
  visit: 1,
};

export function NavigationHeader({
  activeSection,
  onNavigate,
  onOpenEnquiry,
}: NavigationHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleMobileJump = (id: SectionId) => {
    setMobileOpen(false);
    setTimeout(() => onNavigate(id), 120);
  };

  return (
    <>
      {/* Crisp opaque-warm-cream header without heavy backdrop-blur for 60/120fps scroll performance */}
      <header className="sticky top-0 z-40 bg-[#FBF8F3]/[0.97] border-b border-[#211711]/10 transform-gpu">
        <div className="mx-auto flex h-14 md:h-[4.25rem] max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('impression')}
            className="group flex items-baseline gap-1.5 whitespace-nowrap shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FBF8F3]"
            aria-label="Maple Street Bakery — Return to top"
          >
            <span className="font-editorial text-xl md:text-2xl font-semibold tracking-[0.06em] text-[#211711]">
              {BAKERY_INFO.wordmarkMain}
            </span>
            <span className="text-[10px] md:text-[11px] font-medium uppercase tracking-[0.24em] text-[#A66336] transition-colors group-hover:text-[#211711]">
              {BAKERY_INFO.wordmarkSub}
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Editorial Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-[0.04em] text-[#3E2B20]"
          >
            {DESKTOP_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336] ${
                    isActive ? 'text-[#211711]' : 'text-[#6B5B50] hover:text-[#211711]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-x-0 bottom-0.5 h-[1.5px] bg-[#A66336]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action (Desktop) / Compact Menu Trigger (Mobile) */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="hidden md:inline-flex items-center gap-2 whitespace-nowrap shrink-0 border border-[#211711] bg-[#211711] px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase text-[#FBF8F3] transition-colors duration-200 hover:bg-[#3E2B20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336] focus-visible:ring-offset-2"
            >
              <span>Cake Enquiry</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-2 pl-3 text-xs font-medium uppercase tracking-[0.18em] text-[#211711] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336]"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <span>Menu</span>
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* GPU-Only Chapter Progress Line */}
        <div className="h-[1.5px] w-full bg-[#211711]/5 overflow-hidden" aria-hidden="true">
          <motion.div
            animate={{ scaleX: CHAPTER_PROGRESS[activeSection] }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: '0% 50%' }}
            className="h-full w-full bg-[#A66336] transform-gpu"
          />
        </div>
      </header>

      {/* Full-Screen Animated Mobile Editorial Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile editorial navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#211711] text-[#FBF8F3] px-6 py-4 overflow-y-auto transform-gpu"
          >
            {/* Mobile Overlay Top Bar */}
            <div className="flex h-12 items-center justify-between border-b border-[#FBF8F3]/12 pb-3">
              <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                <span className="font-editorial text-xl font-semibold tracking-[0.06em] text-[#FBF8F3]">
                  {BAKERY_INFO.wordmarkMain}
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#C59449]">
                  {BAKERY_INFO.wordmarkSub}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-end gap-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FBF8F3]/80 hover:text-[#FBF8F3]"
                aria-label="Close navigation menu"
              >
                <span>Close</span>
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            {/* Staggered Editorial Chapter Index */}
            <nav aria-label="Mobile chapters" className="my-auto py-8">
              <p className="mb-5 text-[11px] uppercase tracking-[0.24em] text-[#C59449]">
                Maple Street — Made with Warmth
              </p>
              <ul className="divide-y divide-[#FBF8F3]/12 border-y border-[#FBF8F3]/12">
                {MOBILE_CHAPTERS.map((chapter, idx) => {
                  const isCurrent = activeSection === chapter.id;
                  return (
                    <motion.li
                      key={chapter.id}
                      initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 + idx * 0.035,
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleMobileJump(chapter.id)}
                        className="flex w-full min-h-[56px] items-baseline justify-between py-3.5 text-left transition-colors active:bg-[#FBF8F3]/5"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="text-xs font-medium tabular-nums tracking-[0.16em] text-[#C59449]">
                            {chapter.num}
                          </span>
                          <span
                            className={`font-editorial text-3xl tracking-[-0.01em] ${
                              isCurrent ? 'italic text-[#FBF8F3]' : 'text-[#FBF8F3]/90'
                            }`}
                          >
                            {chapter.title}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-[#C59449]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </button>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            {/* Mobile Overlay Footer Info & Cake Enquiry Action */}
            <div className="space-y-5 border-t border-[#FBF8F3]/12 pt-5 pb-3">
              <div className="flex flex-col gap-1 text-xs text-[#E7DDD0]/80">
                <p className="font-medium text-[#FBF8F3]">{BAKERY_INFO.location}</p>
                <p>Tuesday to Sunday: 8am–4pm · Monday: Closed</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setTimeout(() => onOpenEnquiry(), 140);
                }}
                className="flex h-12 w-full items-center justify-center gap-2 bg-[#FBF8F3] px-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#211711] transition-transform active:scale-[0.98]"
              >
                <span>Cake-Order Enquiry</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
