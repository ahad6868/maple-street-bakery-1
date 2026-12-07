/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, Layers, ScrollText } from 'lucide-react';
import {
  GALLERY_IMAGES,
  MENU_ITEMS,
  WHATSAPP_CONFIG,
  sanitizeWhatsAppDigits,
} from './config/bakery';
import { NavigationHeader, type SectionId } from './components/NavigationHeader';
import { OpeningScreen } from './components/OpeningScreen';
import { OvenShowcase } from './components/OvenShowcase';
import { EditorialMenu } from './components/EditorialMenu';
import { StorySection } from './components/StorySection';
import { VisitSection } from './components/VisitSection';
import { CakeEnquiryModal } from './components/CakeEnquiryModal';

const CHAPTERS: { id: SectionId; num: string; label: string }[] = [
  { id: 'impression', num: '01', label: 'First Impression' },
  { id: 'oven', num: '02', label: 'Fresh From The Oven' },
  { id: 'menu', num: '03', label: 'The Good Stuff' },
  { id: 'story', num: '04', label: 'A Little About Us' },
  { id: 'visit', num: '05', label: 'Come Find Us' },
];

const pageSlideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? '4%' : '-4%',
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir > 0 ? '-4%' : '4%',
    opacity: 0,
  }),
};

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState<SectionId>('impression');
  const [isSlideMode, setIsSlideMode] = useState(false);
  const [slideDirection, setSlideDirection] = useState(1);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState<string | undefined>(undefined);
  const [whatsAppNumber, setWhatsAppNumber] = useState<string>(() =>
    sanitizeWhatsAppDigits(WHATSAPP_CONFIG.configuredPhoneNumber)
  );

  // Pre-warm generated images in browser cache for instant lag-free slide transitions
  useEffect(() => {
    const urls = [
      GALLERY_IMAGES.hero.src,
      GALLERY_IMAGES.oven.src,
      GALLERY_IMAGES.story.src,
      ...MENU_ITEMS.map((item) => item.image),
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  const currentChapterIndex = CHAPTERS.findIndex((c) => c.id === activeSection);

  const handleNavigate = useCallback(
    (id: SectionId) => {
      if (isSlideMode) {
        const nextIndex = CHAPTERS.findIndex((c) => c.id === id);
        setSlideDirection(nextIndex >= currentChapterIndex ? 1 : -1);
        setActiveSection(id);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
      setActiveSection(id);
    },
    [currentChapterIndex, isSlideMode, shouldReduceMotion]
  );

  const stepPageSlide = useCallback(
    (delta: number) => {
      const nextIndex =
        (currentChapterIndex + delta + CHAPTERS.length) % CHAPTERS.length;
      setSlideDirection(delta >= 0 ? 1 : -1);
      setActiveSection(CHAPTERS[nextIndex].id);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [currentChapterIndex]
  );

  const handleToggleSlideMode = useCallback(() => {
    setIsSlideMode((prev) => {
      const next = !prev;
      window.scrollTo({ top: 0, behavior: 'auto' });
      return next;
    });
  }, []);

  const handleOpenEnquiry = useCallback((topic?: string) => {
    setEnquiryTopic(topic);
    setEnquiryOpen(true);
  }, []);

  // Keyboard arrow navigation when in Page Slides mode
  useEffect(() => {
    if (!isSlideMode || enquiryOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') stepPageSlide(1);
      if (e.key === 'ArrowLeft') stepPageSlide(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [enquiryOpen, isSlideMode, stepPageSlide]);

  // Scroll spy only active in Scroll Edition
  useEffect(() => {
    if (isSlideMode) return;

    const elements = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.3],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSlideMode]);

  const currentChapter = CHAPTERS[currentChapterIndex] ?? CHAPTERS[0];

  return (
    <div className="min-h-screen bg-[#FBF8F3] text-[#211711]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#211711] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#FBF8F3]"
      >
        Skip to content
      </a>

      <NavigationHeader
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {isSlideMode ? (
        /* ===================================================================
           ANIMATED PAGE SLIDES MODE (GPU-Composited Magazine Chapter Slides)
           =================================================================== */
        <div className="pb-14">
          <main id="main-content" className="overflow-x-clip">
            <AnimatePresence initial={false} custom={slideDirection} mode="wait">
              <motion.div
                key={activeSection}
                custom={slideDirection}
                variants={shouldReduceMotion ? undefined : pageSlideVariants}
                initial={shouldReduceMotion ? { opacity: 1 } : 'enter'}
                animate="center"
                exit={shouldReduceMotion ? { opacity: 0 } : 'exit'}
                transition={{
                  duration: 0.34,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="transform-gpu"
              >
                {activeSection === 'impression' && (
                  <OpeningScreen
                    onNavigate={handleNavigate}
                    isSlideMode={isSlideMode}
                    onToggleSlideMode={handleToggleSlideMode}
                  />
                )}
                {activeSection === 'oven' && <OvenShowcase />}
                {activeSection === 'menu' && (
                  <EditorialMenu onOpenEnquiry={handleOpenEnquiry} />
                )}
                {activeSection === 'story' && <StorySection />}
                {activeSection === 'visit' && (
                  <VisitSection
                    configuredWhatsAppNumber={whatsAppNumber}
                    onOpenEnquiry={() => handleOpenEnquiry()}
                    onNavigate={handleNavigate}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </main>

          {/* Compact Fixed Chapter Slide Bar (48px height, keeps sticky total under 15%) */}
          <div className="fixed bottom-0 inset-x-0 z-30 h-12 bg-[#211711] text-[#FBF8F3] border-t border-[#FBF8F3]/12">
            <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-12">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[11px] font-medium tabular-nums tracking-[0.2em] text-[#C59449] shrink-0">
                  {currentChapter.num} / 05
                </span>
                <span className="font-editorial italic text-base truncate text-[#FBF8F3]">
                  {currentChapter.label}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => stepPageSlide(-1)}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#FBF8F3]/20 text-[#FBF8F3] hover:bg-[#FBF8F3] hover:text-[#211711] transition-colors"
                  aria-label="Previous page slide"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => stepPageSlide(1)}
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#FBF8F3]/20 text-[#FBF8F3] hover:bg-[#FBF8F3] hover:text-[#211711] transition-colors"
                  aria-label="Next page slide"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleToggleSlideMode}
                  className="ml-1 inline-flex h-9 items-center gap-1.5 bg-[#FBF8F3] px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#211711] hover:bg-[#C59449] transition-colors whitespace-nowrap"
                >
                  <ScrollText className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                  <span className="hidden sm:inline">Scroll View</span>
                  <span className="sm:hidden">Scroll</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ===================================================================
           LAG-FREE EDITORIAL SCROLL EDITION (With Inline Sliders)
           =================================================================== */
        <>
          <main id="main-content">
            <OpeningScreen
              onNavigate={handleNavigate}
              isSlideMode={isSlideMode}
              onToggleSlideMode={handleToggleSlideMode}
            />
            <OvenShowcase />
            <EditorialMenu onOpenEnquiry={handleOpenEnquiry} />
            <StorySection />
          </main>

          <VisitSection
            configuredWhatsAppNumber={whatsAppNumber}
            onOpenEnquiry={() => handleOpenEnquiry()}
            onNavigate={handleNavigate}
          />

          {/* Subtle Desktop-Only Quick Switch to Page Slides */}
          <button
            type="button"
            onClick={handleToggleSlideMode}
            className="hidden lg:inline-flex fixed bottom-6 right-6 z-30 items-center gap-2.5 border border-[#211711]/15 bg-[#FBF8F3] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#211711] shadow-sm transition-colors hover:bg-[#211711] hover:text-[#FBF8F3]"
          >
            <Layers className="h-3.5 w-3.5 text-[#A66336]" strokeWidth={1.6} aria-hidden="true" />
            <span>Page Slides</span>
          </button>
        </>
      )}

      <CakeEnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        initialTopic={enquiryTopic}
        configuredNumber={whatsAppNumber}
        onUpdateNumber={setWhatsAppNumber}
      />
    </div>
  );
}
