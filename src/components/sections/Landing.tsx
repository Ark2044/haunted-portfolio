import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FloatingSpirits } from '../effects/FloatingSpirits';
import { Fog } from '../effects/Fog';
import { GlitchText } from '../effects/GlitchText';
import { bio, storyFragments } from '../../data/portfolio';

export function Landing() {
  const [currentFragment, setCurrentFragment] = useState(0);
  const [showWarning, setShowWarning] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFragment((prev) => (prev + 1) % storyFragments.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setShowWarning(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#050505] via-[#0a0a15] to-[#050505] px-4">
      {/* Initial Warning */}
      {showWarning && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ delay: 3, duration: 1 }}
        >
          <motion.p
            className="font-nosifer text-center text-lg text-[#8B0000] sm:text-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 3, times: [0, 0.2, 0.8, 1] }}
          >
            ENTER AT YOUR OWN RISK
          </motion.p>
        </motion.div>
      )}

      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Blood Moon */}
        <motion.div
          className="absolute right-[10%] top-[8%] h-20 w-20 rounded-full sm:right-[15%] sm:top-[10%] sm:h-28 sm:w-28 md:h-32 md:w-32"
          style={{
            background: 'radial-gradient(circle, #8B0000 0%, #4a0000 50%, #1a0000 100%)',
          }}
          animate={{
            boxShadow: [
              '0 0 60px rgba(139, 0, 0, 0.5)',
              '0 0 100px rgba(139, 0, 0, 0.8)',
              '0 0 60px rgba(139, 0, 0, 0.5)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Dead Trees Silhouette */}
        <svg className="absolute bottom-0 left-0 h-48 w-full opacity-80 sm:h-64" preserveAspectRatio="none" viewBox="0 0 400 200">
          <path
            d="M0 200 L0 150 L10 140 L5 100 L15 110 L10 60 L20 80 L15 40 L25 70 L20 120 L30 130 L25 150 L40 200 Z"
            fill="#0a0a0a"
          />
          <path
            d="M60 200 L60 160 L70 150 L65 120 L75 130 L70 90 L80 100 L75 60 L85 80 L80 110 L90 120 L85 140 L95 150 L90 170 L100 200 Z"
            fill="#0a0a0a"
          />
          <path
            d="M300 200 L300 140 L310 130 L305 80 L315 100 L310 50 L320 70 L315 30 L325 60 L320 90 L330 100 L325 130 L340 200 Z"
            fill="#0a0a0a"
          />
          <path
            d="M360 200 L360 160 L370 150 L365 110 L375 120 L370 80 L380 90 L375 50 L385 70 L380 100 L390 110 L385 140 L400 200 Z"
            fill="#0a0a0a"
          />
          {/* Ground */}
          <rect x="0" y="180" width="400" height="20" fill="#0a0a0a" />
        </svg>

        {/* Gravestones */}
        <div className="absolute bottom-16 left-[15%] h-12 w-8 rounded-t-full bg-[#1a1a1a] sm:bottom-24 sm:h-16 sm:w-10" />
        <div className="absolute bottom-16 left-[30%] h-10 w-6 rounded-t-full bg-[#1a1a1a] sm:bottom-24 sm:h-14 sm:w-8" />
        <div className="absolute bottom-16 right-[25%] h-14 w-8 rounded-t-full bg-[#1a1a1a] sm:bottom-24 sm:h-18 sm:w-10" />

        {/* Crows */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-xl sm:text-2xl"
            initial={{ x: -50, y: 60 + i * 30 }}
            animate={{
              x: ['-5%', '105%'],
              y: [60 + i * 20, 40 + i * 20, 80 + i * 20, 60 + i * 20],
            }}
            transition={{
              duration: 20 + i * 3,
              repeat: Infinity,
              delay: i * 5,
              ease: 'linear',
            }}
          >
            🐦‍⬛
          </motion.div>
        ))}
      </div>

      <FloatingSpirits />
      <Fog />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-4xl text-center">
        {/* Story Fragment */}
        <motion.div
          key={currentFragment}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          exit={{ opacity: 0 }}
          className="mb-6 h-6"
        >
          <span className="font-creepster text-sm italic text-[#666] sm:text-base">
            "{storyFragments[currentFragment]}"
          </span>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="mb-3 sm:mb-4"
        >
          <span className="font-creepster text-xs tracking-[0.2em] text-[#8B0000] sm:text-sm md:text-base">
            YOU HAVE ENTERED THE DOMAIN OF
          </span>
        </motion.div>

        <div className="mb-4 flex justify-center sm:mb-6">
          <h1 className="font-nosifer text-3xl sm:text-5xl md:text-6xl lg:text-7xl">
            <GlitchText 
              text={bio.name} 
              className="text-[#E8E4D9]"
              glitchIntensity="high"
            />
          </h1>
        </div>

        <motion.div
          className="mb-6 sm:mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <p className="font-creepster text-xl text-[#8B0000] sm:text-2xl md:text-3xl">
            <GlitchText text={bio.title} glitchIntensity="medium" />
          </p>
        </motion.div>

        <motion.p
          className="mx-auto mb-8 max-w-md px-4 text-sm text-gray-500 sm:mb-10 sm:text-base"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          {bio.tagline}
        </motion.p>

        {/* Stats - Horror Game Style */}
        <motion.div
          className="mb-8 flex justify-center gap-6 sm:gap-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.8 }}
        >
          <div className="text-center">
            <div className="font-nosifer text-2xl text-[#8B0000] sm:text-3xl">{bio.yearsHaunting}</div>
            <div className="font-creepster text-xs text-gray-600 sm:text-sm">Years Haunting</div>
          </div>
          <div className="text-center">
            <div className="font-nosifer text-2xl text-[#8B0000] sm:text-3xl">{bio.soulsCollected}</div>
            <div className="font-creepster text-xs text-gray-600 sm:text-sm">Commits Made</div>
          </div>
          <div className="text-center">
            <div className="font-nosifer text-2xl text-[#8B0000] sm:text-3xl">{bio.cursesDeployed}</div>
            <div className="font-creepster text-xs text-gray-600 sm:text-sm">Projects Deployed</div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
        >
          <a href="#projects" className="spooky-btn w-full max-w-[220px] text-center sm:w-auto">
            View My Creations
          </a>
          <a
            href="#contact"
            className="font-creepster w-full max-w-[220px] rounded border-2 border-[#4B0082] bg-transparent px-6 py-3 text-base tracking-wider text-[#E8E4D9] transition-all hover:bg-[#4B0082]/20 hover:shadow-[0_0_20px_rgba(75,0,130,0.5)] sm:w-auto sm:px-8"
          >
            Summon Me
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 sm:bottom-4"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="flex flex-col items-center text-gray-600">
            <span className="font-creepster mb-2 text-xs sm:text-sm">Descend deeper...</span>
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              ☠️
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
