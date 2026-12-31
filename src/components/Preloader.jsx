import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 w-full h-screen bg-[#0A0A0C] z-[100000] flex flex-col items-center justify-center border-b-2 border-[#C8A253]"
        >
          {/* Subtle Gold Radial Aura */}
          <div className="absolute w-96 h-96 rounded-full bg-[#C8A253]/10 blur-[120px] pointer-events-none" />

          {/* Pillar Emblem */}
          <motion.svg
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="w-12 h-12 mb-4 text-[#C8A253]"
            viewBox="0 0 64 64"
            fill="none"
          >
            <path
              d="M14 16H50M18 20H46M22 20V44M32 20V44M42 20V44M16 44H48M12 49H52"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </motion.svg>

          {/* Water-Fill Brand Reveal */}
          <motion.div
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="relative font-display text-4xl sm:text-6xl md:text-7xl font-bold tracking-wider uppercase text-center"
          >
            {/* Empty state */}
            <div className="text-[#C8A253]/20 select-none">
              SLC &amp; Associates<span className="text-[#C8A253]/30">.</span>
            </div>

            {/* Water-fill state */}
            <motion.div
              className="absolute top-0 left-0 w-full text-gold-gradient overflow-hidden whitespace-nowrap"
              initial={{ clipPath: 'inset(100% 0 0 0)' }}
              animate={{ clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.4, ease: 'easeInOut', delay: 0.2 }}
            >
              SLC &amp; Associates<span>.</span>
            </motion.div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-4 text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#C8A253]/70 font-medium"
          >
            Shafiq Law Chamber • Est. Legacy 1988
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
