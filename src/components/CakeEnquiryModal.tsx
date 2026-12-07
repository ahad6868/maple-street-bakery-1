import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import {
  BAKERY_INFO,
  WHATSAPP_CONFIG,
  buildWhatsAppEnquiryUrl,
  sanitizeWhatsAppDigits,
} from '../config/bakery';

interface CakeEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
  configuredNumber: string;
  onUpdateNumber: (digits: string) => void;
}

export function CakeEnquiryModal({
  isOpen,
  onClose,
  initialTopic,
  configuredNumber,
  onUpdateNumber,
}: CakeEnquiryModalProps) {
  const shouldReduceMotion = useReducedMotion();
  const [phoneInput, setPhoneInput] = useState(configuredNumber);
  const [message, setMessage] = useState<string>(WHATSAPP_CONFIG.defaultMessage);

  useEffect(() => {
    setPhoneInput(configuredNumber);
  }, [configuredNumber]);

  useEffect(() => {
    if (initialTopic) {
      setMessage(
        `Hello ${BAKERY_INFO.name}, I would like to enquire about ordering a ${initialTopic}.`
      );
    } else {
      setMessage(WHATSAPP_CONFIG.defaultMessage);
    }
  }, [initialTopic, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const cleanDigits = sanitizeWhatsAppDigits(phoneInput);
  const isNumberReady = cleanDigits.length >= 7;
  const whatsappUrl = isNumberReady ? buildWhatsAppEnquiryUrl(cleanDigits, message) : '#';

  const handlePhoneChange = (value: string) => {
    setPhoneInput(value);
    onUpdateNumber(sanitizeWhatsAppDigits(value));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cake-enquiry-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#211711]/80"
            aria-hidden="true"
          />

          {/* Modal / Bottom Sheet Panel */}
          <motion.div
            initial={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 32 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24 }
            }
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full md:max-w-lg bg-[#FBF8F3] text-[#211711] border-t md:border border-[#211711]/15 p-6 sm:p-8 max-h-[90svh] overflow-y-auto"
          >
            {/* Mobile Drag Indicator */}
            <div
              className="mx-auto mb-5 h-1 w-10 bg-[#211711]/20 md:hidden"
              aria-hidden="true"
            />

            <div className="flex items-start justify-between gap-4 border-b border-[#211711]/12 pb-5">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#A66336]">
                  {BAKERY_INFO.name} · {BAKERY_INFO.location}
                </p>
                <h2
                  id="cake-enquiry-title"
                  className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#211711]"
                >
                  Cake-Order Enquiry
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center text-[#3E2B20] hover:text-[#211711] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336]"
                aria-label="Close cake enquiry"
              >
                <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* Configurable Placeholder WhatsApp Number Input */}
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="whatsapp-number-input"
                    className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#211711]"
                  >
                    Bakery WhatsApp Number
                  </label>
                  <span className="text-[11px] text-[#6B5B50]">
                    Configurable placeholder
                  </span>
                </div>
                <input
                  id="whatsapp-number-input"
                  type="tel"
                  inputMode="tel"
                  value={phoneInput}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder={WHATSAPP_CONFIG.placeholderLabel}
                  className="mt-2 w-full min-h-[46px] border border-[#211711]/20 bg-[#F3EDE2]/60 px-4 py-2.5 text-sm tabular-nums text-[#211711] placeholder:text-[#6B5B50]/80 focus:border-[#A66336] focus:bg-[#FBF8F3] focus:outline-none"
                />
                <p className="mt-2 text-xs leading-relaxed text-[#6B5B50]">
                  {isNumberReady
                    ? `Ready to message +${cleanDigits} on WhatsApp.`
                    : 'Enter a WhatsApp number in international format (for example, country code followed by digits) or configure WHATSAPP_CONFIG.configuredPhoneNumber in src/config/bakery.ts.'}
                </p>
              </div>

              {/* Prefilled Enquiry Message */}
              <div>
                <label
                  htmlFor="cake-enquiry-message"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#211711]"
                >
                  Prefilled Enquiry Message
                </label>
                <textarea
                  id="cake-enquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-2 w-full border border-[#211711]/20 bg-[#F3EDE2]/60 px-4 py-3 text-sm leading-relaxed text-[#211711] focus:border-[#A66336] focus:bg-[#FBF8F3] focus:outline-none"
                />
              </div>

              {/* Action Footer */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                {isNumberReady ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-[#211711] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#FBF8F3] transition-colors hover:bg-[#A66336] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66336]"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    <span>Open WhatsApp Enquiry</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="flex min-h-[48px] flex-1 items-center justify-center gap-2.5 bg-[#211711]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#211711]/70 cursor-not-allowed"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                    <span>Configure WhatsApp Number Above</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="flex min-h-[48px] items-center justify-center border border-[#211711]/20 px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#3E2B20] transition-colors hover:border-[#211711] hover:text-[#211711]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
