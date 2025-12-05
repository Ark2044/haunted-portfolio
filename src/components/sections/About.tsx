import { motion } from 'framer-motion';
import { CrystalBall } from '../ui/CrystalBall';
import { TarotCard } from '../ui/TarotCard';
import { GlitchText } from '../effects/GlitchText';
import { bio, skills } from '../../data/portfolio';

export function About() {
  return (
    <section id="about" className="relative min-h-screen bg-[#050505] px-4 py-16 sm:py-20">
      {/* Candles */}
      <div className="absolute left-4 top-20 hidden xl:left-8 xl:block">
        <Candle />
      </div>
      <div className="absolute right-4 top-20 hidden xl:right-8 xl:block">
        <Candle />
      </div>

      {/* Pentagram watermark */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02]">
        <svg width="600" height="600" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" stroke="#8B0000" strokeWidth="0.5" fill="none" />
          <path
            d="M50 5 L61.8 38.2 L97.5 38.2 L68.9 61.8 L80.9 95 L50 73.6 L19.1 95 L31.1 61.8 L2.5 38.2 L38.2 38.2 Z"
            stroke="#8B0000"
            strokeWidth="0.5"
            fill="none"
          />
        </svg>
      </div>

      <div className="container relative z-10">
        {/* Section Title */}
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="font-creepster text-sm tracking-widest text-[#4B0082] sm:text-base">
            PEER INTO THE ABYSS
          </span>
          <h2 className="font-nosifer mt-2 text-3xl text-[#E8E4D9] sm:text-4xl md:text-5xl">
            <GlitchText text="The Séance" glitchIntensity="low" />
          </h2>
          <p className="mt-3 text-sm text-gray-600">
            The crystal ball reveals all... if you dare to look
          </p>
        </motion.div>

        {/* Crystal Ball with Bio */}
        <div className="mb-16 flex justify-center sm:mb-20">
          <CrystalBall text={bio.about} />
        </div>

        {/* Skills as Tarot Cards */}
        <motion.div
          className="mb-6 text-center sm:mb-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-creepster text-xl text-[#8B0000] sm:text-2xl">
            Dark Arts Mastered
          </h3>
          <p className="mt-2 text-xs text-gray-600 sm:text-sm">
            Each card holds forbidden knowledge. Reveal them if you dare.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {skills.map((skill, index) => (
            <TarotCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Warning Text */}
        <motion.div
          className="mt-12 text-center sm:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="font-creepster text-xs text-[#4B0082]/60 sm:text-sm">
            ⚠️ Warning: Prolonged exposure to these skills may cause mass refactoring
          </p>
        </motion.div>

        {/* Mystical Divider */}
        <div className="mt-12 flex items-center justify-center gap-4 sm:mt-16">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#8B0000] sm:w-20" />
          <motion.span 
            className="text-xl sm:text-2xl"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            ☠️
          </motion.span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#8B0000] sm:w-20" />
        </div>
      </div>
    </section>
  );
}

function Candle() {
  return (
    <div className="relative">
      {/* Flame */}
      <motion.div
        className="absolute -top-10 left-1/2 -translate-x-1/2"
        animate={{
          scale: [1, 1.1, 0.9, 1.05, 1],
          rotate: [-2, 2, -2],
        }}
        transition={{ duration: 0.5, repeat: Infinity }}
      >
        <div className="h-10 w-5 rounded-full bg-gradient-to-t from-[#8B0000] via-[#FF6600] to-[#FFD700]" />
        <div className="absolute inset-0 rounded-full bg-[#FF6600] opacity-50 blur-lg" />
      </motion.div>

      {/* Candle Body */}
      <div className="relative h-24 w-8 rounded-t-sm bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a]">
        {/* Dripping wax - blood red */}
        <div className="absolute -left-1 top-4 h-10 w-2 rounded-b-full bg-[#4a0000]" />
        <div className="absolute -right-1 top-8 h-8 w-2 rounded-b-full bg-[#4a0000]" />
      </div>

      {/* Holder - skull */}
      <div className="flex justify-center text-2xl">💀</div>

      {/* Glow */}
      <div className="absolute -top-4 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-[#8B0000] opacity-20 blur-xl" />
    </div>
  );
}
