import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Wheat } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  revealDelay?: number;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  revealDelay = 0,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className={`relative overflow-hidden bg-[#E7DDD0]/50 transform-gpu ${className}`}
    >
      {hasError ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3EDE2] via-[#E7DDD0] to-[#D9CBB8] p-6 text-center text-[#3E2B20]"
        >
          <Wheat className="h-7 w-7 text-[#A66336]" strokeWidth={1.3} aria-hidden="true" />
          <p className="font-editorial text-lg italic text-[#211711]">{alt}</p>
        </div>
      ) : (
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 0, y: priority ? 0 : 12 }
          }
          animate={priority ? { opacity: 1, y: 0 } : undefined}
          whileInView={!priority ? { opacity: 1, y: 0 } : undefined}
          viewport={{ once: true, amount: 0.08 }}
          transition={{
            duration: 0.55,
            delay: revealDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-full w-full transform-gpu"
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            draggable={false}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`h-full w-full object-cover select-none ${imgClassName}`}
          />
        </motion.div>
      )}
    </div>
  );
}
