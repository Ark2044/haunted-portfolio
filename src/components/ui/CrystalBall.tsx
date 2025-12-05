import { motion } from 'framer-motion';
import { useState } from 'react';

interface CrystalBallProps {
  text: string;
}

export function CrystalBall({ text }: CrystalBallProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
    >
      {/* Crystal Ball */}
      <div className="crystal-ball relative mx-auto flex h-48 w-48 items-center justify-center overflow-hidden sm:h-56 sm:w-56 md:h-64 md:w-64">
        {/* Swirling Mist */}
        <motion.div
          className="absolute inset-0 opacity-40"
          animate={{
            background: [
              'radial-gradient(circle at 30% 30%, rgba(75, 0, 130, 0.6), transparent 60%)',
              'radial-gradient(circle at 70% 70%, rgba(75, 0, 130, 0.6), transparent 60%)',
              'radial-gradient(circle at 30% 70%, rgba(75, 0, 130, 0.6), transparent 60%)',
              'radial-gradient(circle at 70% 30%, rgba(75, 0, 130, 0.6), transparent 60%)',
              'radial-gradient(circle at 30% 30%, rgba(75, 0, 130, 0.6), transparent 60%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Text Reveal */}
        <motion.p
          className="relative z-10 px-4 text-center text-xs leading-relaxed text-[#E8E4D9] sm:px-6 sm:text-sm md:px-8"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: isHovered ? 1 : 0.3 }}
          transition={{ duration: 0.5 }}
        >
          {text}
        </motion.p>

        {/* Sparkles */}
        {isHovered && (
          <>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute h-1 w-1 rounded-full bg-white"
                initial={{
                  x: Math.random() * 150 - 75,
                  y: Math.random() * 150 - 75,
                  opacity: 0,
                }}
                animate={{
                  opacity: [0, 1, 0],
                  scale: [0, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              />
            ))}
          </>
        )}
      </div>

      {/* Base */}
      <div className="mx-auto h-6 w-24 rounded-b-lg bg-gradient-to-b from-[#4a4a4a] to-[#2d2d2d] sm:h-8 sm:w-28 md:w-32" />
      <div className="mx-auto h-3 w-28 rounded-b-lg bg-gradient-to-b from-[#3d3d3d] to-[#1a1a1a] sm:h-4 sm:w-32 md:w-40" />

      {/* Glow */}
      <motion.div
        className="absolute left-1/2 top-1/2 -z-10 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#4B0082] sm:h-64 sm:w-64 md:h-72 md:w-72"
        animate={{
          opacity: isHovered ? 0.3 : 0.1,
          scale: isHovered ? 1.1 : 1,
        }}
        transition={{ duration: 0.5 }}
        style={{ filter: 'blur(40px)' }}
      />

      {/* Tap hint on mobile */}
      <p className="mt-4 text-center text-xs text-gray-600 sm:hidden">
        Tap to reveal
      </p>
    </motion.div>
  );
}
