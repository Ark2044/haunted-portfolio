import { motion } from 'framer-motion';
import { useState } from 'react';
import type { Project } from '../../data/portfolio';

interface TombstoneProps {
  project: Project;
  index: number;
  onClick: () => void;
}

export function Tombstone({ project, index, onClick }: TombstoneProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative"
      initial={{ y: 100, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
    >
      {/* Zombie Hand */}
      <motion.div
        className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 sm:-bottom-4"
        initial={{ y: 20, opacity: 0 }}
        animate={isHovered ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <svg width="32" height="40" viewBox="0 0 40 50" fill="none" className="sm:h-[50px] sm:w-[40px]">
          <path
            d="M20 50 L20 30 M15 30 L15 20 M20 30 L20 15 M25 30 L25 18 M30 30 L30 22"
            stroke="#3a4a3a"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="15" cy="18" r="3" fill="#3a4a3a" />
          <circle cx="20" cy="13" r="3" fill="#3a4a3a" />
          <circle cx="25" cy="16" r="3" fill="#3a4a3a" />
          <circle cx="30" cy="20" r="3" fill="#3a4a3a" />
        </svg>
      </motion.div>

      {/* Tombstone */}
      <motion.div
        className="tombstone relative mx-auto flex h-56 w-40 cursor-pointer flex-col items-center px-3 pt-5 sm:h-64 sm:w-48 sm:px-4 sm:pt-6 md:h-72 md:w-52"
        whileHover={{ scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {/* Cursed Level - Skulls */}
        <div className="mb-1 flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-xs ${i < project.cursedLevel ? 'opacity-100' : 'opacity-20'}`}
            >
              💀
            </span>
          ))}
        </div>

        {/* RIP Header */}
        <div className="font-nosifer mb-1 text-lg tracking-wider text-[#8B0000] sm:text-xl">
          R.I.P
        </div>

        {/* Project Name */}
        <h3 className="font-creepster mb-1 text-center text-sm text-[#E8E4D9] sm:text-base md:text-lg">
          {project.name}
        </h3>

        {/* Death Date */}
        <div className="mb-2 text-[10px] text-gray-500 sm:text-xs">
          † {project.deathDate}
        </div>

        {/* Epitaph */}
        <p className="line-clamp-2 text-center text-[9px] italic text-gray-600 sm:text-[10px]">
          "{project.epitaph}"
        </p>

        {/* Crack Effect */}
        <svg
          className="absolute right-2 top-10 h-14 w-5 opacity-30 sm:right-3 sm:top-14 sm:h-18 sm:w-6"
          viewBox="0 0 20 50"
        >
          <path
            d="M10 0 L8 10 L12 15 L7 25 L11 30 L8 40 L10 50"
            stroke="#1a1a1a"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        {/* Blood stain */}
        <motion.div
          className="absolute bottom-8 right-4 h-3 w-3 rounded-full bg-[#4a0000] opacity-40"
          animate={isHovered ? { scale: [1, 1.5, 1] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        />

        {/* Moss */}
        <div className="absolute bottom-0 left-0 right-0 h-6 rounded-b-none bg-gradient-to-t from-[#1a2a1a] to-transparent opacity-50 sm:h-8" />
      </motion.div>

      {/* Ground/Dirt */}
      <div className="mx-auto h-3 w-44 rounded-t-full bg-gradient-to-b from-[#2a1a1a] to-[#1a0a0a] sm:h-4 sm:w-52 md:w-60" />
      
      {/* Dirt mound */}
      <div className="mx-auto -mt-1 h-2 w-36 rounded-b-full bg-[#1a0a0a] sm:w-44" />
    </motion.div>
  );
}
