import { motion, useReducedMotion } from 'motion/react';
import { BAKERY_INFO, GALLERY_IMAGES } from '../config/bakery';
import { EditorialImage } from './EditorialImage';

export function StorySection() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="bg-[#F3EDE2] py-16 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-10 lg:gap-x-16 items-center">
          {/* Left Editorial Narrative Column */}
          <motion.div
            {...reveal}
            className="col-span-12 md:col-span-6 lg:col-span-5 lg:col-start-2 order-2 md:order-1"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#A66336]">
              04 · A Little About Us
            </p>

            <h2
              id="story-heading"
              className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.02] tracking-[-0.02em] text-[#211711]"
            >
              A family-owned bakery, <span className="italic font-normal text-[#A66336]">made with warmth.</span>
            </h2>

            <div className="mt-8 border-t border-[#211711]/12 pt-8 max-w-[54ch]">
              <p className="text-base sm:text-[17px] leading-[1.8] text-[#3E2B20] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-editorial first-letter:text-5xl first-letter:font-medium first-letter:leading-[0.85] first-letter:text-[#211711]">
                {BAKERY_INFO.aboutDescription} Everything on our counter in {BAKERY_INFO.location} is shaped and baked with care, giving dough and batter the quiet time they ask for.
              </p>
            </div>

            {/* Clean Editorial Fact Strip — Strictly Verified Details */}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-[#211711]/12 pt-6 text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#6B5B50]">
                  Home
                </dt>
                <dd className="mt-1.5 font-editorial text-2xl text-[#211711]">
                  {BAKERY_INFO.location}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#6B5B50]">
                  Craft
                </dt>
                <dd className="mt-1.5 font-editorial text-2xl text-[#211711]">
                  Bread, cakes &amp; pastries
                </dd>
              </div>
            </dl>
          </motion.div>

          {/* Right Documentary Vertical Photography */}
          <div className="col-span-12 md:col-span-6 lg:col-span-5 lg:col-start-8 order-1 md:order-2">
            <div className="aspect-[3/4] w-full">
              <EditorialImage
                src={GALLERY_IMAGES.story.src}
                alt={GALLERY_IMAGES.story.alt}
                className="h-full w-full"
              />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-[#6B5B50]">
              <span className="font-editorial italic text-sm text-[#3E2B20]">
                {BAKERY_INFO.name}
              </span>
              <span className="uppercase tracking-[0.18em] text-[10px]">
                Made with Warmth
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
