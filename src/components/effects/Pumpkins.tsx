import { motion } from 'framer-motion';

export function Pumpkins() {
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-20 hidden items-end justify-between px-2 sm:flex sm:px-4">
      {/* Left Pumpkin */}
      <motion.div
        className="relative"
        animate={{ rotate: [-2, 2, -2] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <span className="text-4xl drop-shadow-[0_0_15px_rgba(255,102,0,0.5)] sm:text-5xl md:text-6xl">🎃</span>
        <motion.div
          className="absolute inset-0 rounded-full bg-[#FF6600]"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ filter: 'blur(15px)', zIndex: -1 }}
        />
      </motion.div>

      {/* Right Pumpkin */}
      <motion.div
        className="relative"
        animate={{ rotate: [2, -2, 2] }}
        transition={{ duration: 3.5, repeat: Infinity }}
      >
        <span className="text-4xl drop-shadow-[0_0_15px_rgba(255,102,0,0.5)] sm:text-5xl md:text-6xl">🎃</span>
        <motion.div
          className="absolute inset-0 rounded-full bg-[#FF6600]"
          animate={{ opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          style={{ filter: 'blur(15px)', zIndex: -1 }}
        />
      </motion.div>
    </div>
  );
}
