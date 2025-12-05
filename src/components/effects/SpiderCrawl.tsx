import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function SpiderCrawl() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  // Don't render on mobile for performance
  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {/* Left Spider */}
      <motion.div
        className="absolute left-0"
        initial={{ top: '15%' }}
        animate={{
          top: ['15%', '25%', '40%', '55%', '70%', '55%', '40%', '25%', '15%'],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <span className="text-xl opacity-50 sm:text-2xl">🕷️</span>
        {/* Web Thread */}
        <motion.div
          className="absolute left-1/2 top-0 w-px origin-top bg-gradient-to-b from-gray-400/50 to-transparent"
          initial={{ height: 0 }}
          animate={{ height: [0, 60, 30, 50, 0] }}
          transition={{ duration: 40, repeat: Infinity }}
        />
      </motion.div>

      {/* Right Spider */}
      <motion.div
        className="absolute right-0"
        initial={{ top: '25%' }}
        animate={{
          top: ['25%', '35%', '50%', '65%', '50%', '35%', '25%'],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        <span className="text-xl opacity-50 sm:text-2xl">🕷️</span>
      </motion.div>
    </div>
  );
}
