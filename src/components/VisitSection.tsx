import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BAKERY_INFO, WHATSAPP_CONFIG } from '../config/bakery';
import type { SectionId } from './NavigationHeader';

interface VisitSectionProps {
  configuredWhatsAppNumber: string;
  onOpenEnquiry: () => void;
  onNavigate: (id: SectionId) => void;
}

export function VisitSection({
  configuredWhatsAppNumber,
  onOpenEnquiry,
  onNavigate,
}: VisitSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const fadeIn = {
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.18 },
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <footer
      id="visit"
      aria-labelledby="visit-heading"
      className="bg-[#211711] text-[#FBF8F3] pt-16 md:pt-28 pb-10 md:pb-14"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Asymmetric Top Composition */}
        <div className="grid grid-cols-12 gap-y-12 md:gap-x-10 lg:gap-x-16 border-b border-[#FBF8F3]/14 pb-14 md:pb-20">
          {/* Left: Location & Cake-Order WhatsApp Enquiry */}
          <motion.div {...fadeIn} className="col-span-12 lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C59449]">
              05 · Come Find Us
            </p>
            <h2
              id="visit-heading"
              className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-[4rem] font-medium leading-[0.96] tracking-[-0.02em] text-[#FBF8F3]"
            >
              Visit us in <br />
              <span className="italic font-normal text-[#C59449]">{BAKERY_INFO.location}</span>
            </h2>

            <p className="mt-6 max-w-[44ch] text-base leading-relaxed text-[#E7DDD0]/85">
              {BAKERY_INFO.aboutDescription}
            </p>

            {/* Cake-Order WhatsApp Enquiry Block */}
            <div className="mt-10 border-t border-[#FBF8F3]/14 pt-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#C59449]">
                    Cake-Order Enquiry
                  </p>
                  <p className="mt-1.5 text-xs text-[#E7DDD0]/75 tabular-nums">
                    WhatsApp:{' '}
                    {configuredWhatsAppNumber
                      ? `+${configuredWhatsAppNumber}`
                      : WHATSAPP_CONFIG.placeholderLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#FBF8F3] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#211711] transition-all duration-200 hover:bg-[#C59449] hover:text-[#211711] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59449]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  <span>Cake Enquiry via WhatsApp</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right: Opening Hours Ledger */}
          <motion.div
            {...fadeIn}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-12 lg:col-span-5 lg:col-start-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#C59449]">
                Opening Hours
              </p>

              <dl className="mt-6 divide-y divide-[#FBF8F3]/14 border-y border-[#FBF8F3]/14">
                {BAKERY_INFO.hours.map((row) => (
                  <div
                    key={row.days}
                    className="flex items-baseline justify-between gap-4 py-6"
                  >
                    <dt className="font-editorial text-2xl sm:text-3xl text-[#FBF8F3]">
                      {row.days}
                    </dt>
                    <dd
                      className={`text-sm sm:text-base font-medium tabular-nums tracking-[0.06em] ${
                        row.isClosed ? 'text-[#E7DDD0]/60 italic font-editorial text-xl' : 'text-[#C59449]'
                      }`}
                    >
                      {row.time}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-10 flex items-center justify-between text-xs text-[#E7DDD0]/70">
              <span>{BAKERY_INFO.name}</span>
              <span>{BAKERY_INFO.location}</span>
            </div>
          </motion.div>
        </div>

        {/* Quiet Publication Footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E7DDD0]/70">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-editorial text-base tracking-[0.06em] text-[#FBF8F3]">
              {BAKERY_INFO.name}
            </span>
            <span aria-hidden="true">·</span>
            <span>Made with Warmth</span>
            <span aria-hidden="true">·</span>
            <span>{BAKERY_INFO.location}</span>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('impression')}
              className="py-1 hover:text-[#FBF8F3] transition-colors"
            >
              Top
            </button>
            <button
              type="button"
              onClick={() => onNavigate('oven')}
              className="py-1 hover:text-[#FBF8F3] transition-colors"
            >
              The Oven
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="py-1 hover:text-[#FBF8F3] transition-colors"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('story')}
              className="py-1 hover:text-[#FBF8F3] transition-colors"
            >
              Story
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
