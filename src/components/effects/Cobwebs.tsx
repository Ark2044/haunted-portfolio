import { motion } from 'framer-motion';

export function Cobwebs() {
  return (
    <>
      {/* Top Left Cobweb */}
      <motion.svg
        className="pointer-events-none fixed left-0 top-0 z-40 h-24 w-24 opacity-20 sm:h-32 sm:w-32 sm:opacity-30 md:h-40 md:w-40"
        viewBox="0 0 100 100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2 }}
      >
        <path d="M0 0 Q50 20 100 0" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
        <path d="M0 0 Q20 50 0 100" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
        <path d="M0 0 L60 60" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
        <path d="M0 0 L40 70" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
        <path d="M0 0 L70 40" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
        <path d="M10 30 Q30 35 50 25" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
        <path d="M30 10 Q35 30 25 50" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
      </motion.svg>

      {/* Top Right Cobweb */}
      <motion.svg
        className="pointer-events-none fixed right-0 top-0 z-40 h-24 w-24 opacity-20 sm:h-32 sm:w-32 sm:opacity-30 md:h-40 md:w-40"
        viewBox="0 0 100 100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ duration: 2, delay: 0.5 }}
        style={{ transform: 'scaleX(-1)' }}
      >
        <path d="M0 0 Q50 20 100 0" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
        <path d="M0 0 Q20 50 0 100" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
        <path d="M0 0 L60 60" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
        <path d="M0 0 L40 70" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
        <path d="M0 0 L70 40" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
      </motion.svg>
    </>
  );
}
