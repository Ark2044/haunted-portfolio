import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Skill } from '../../data/portfolio';

interface TarotCardProps {
  skill: Skill;
  index: number;
}

export function TarotCard({ skill, index }: TarotCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleInteraction = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <motion.div
      className="perspective-1000 relative h-40 w-24 sm:h-44 sm:w-28 md:h-48 md:w-32"
      initial={{ opacity: 0, rotateY: 180 }}
      whileInView={{ opacity: 1, rotateY: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={handleInteraction}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <motion.div
        className="absolute inset-0 cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Card Back */}
        <div
          className="absolute inset-0 flex items-center justify-center rounded-lg border-2 border-[#4B0082] bg-gradient-to-br from-[#1a1a2e] to-[#0D0D0D]"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="text-center">
            <div className="font-nosifer text-2xl text-[#4B0082] sm:text-3xl">?</div>
            <div className="mt-2 h-px w-12 bg-[#4B0082] sm:w-16" />
            <div className="font-creepster mt-2 text-xs text-[#4B0082] sm:text-sm">
              Reveal
            </div>
          </div>
          {/* Decorative Border */}
          <div className="absolute inset-1.5 rounded border border-[#4B0082] opacity-30 sm:inset-2" />
          <div className="absolute inset-3 rounded border border-[#4B0082] opacity-20 sm:inset-4" />
        </div>

        {/* Card Front */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-lg border-2 border-[#FF6600] bg-gradient-to-br from-[#2D2D2D] to-[#1a1a1a]"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="text-3xl sm:text-4xl">{skill.icon}</div>
          <h4 className="font-creepster mt-1 text-sm text-[#FF6600] sm:mt-2 sm:text-base md:text-lg">
            {skill.name}
          </h4>
          <p className="mt-1 px-2 text-center text-[9px] text-gray-400 sm:text-[10px] md:text-xs">
            {skill.description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
