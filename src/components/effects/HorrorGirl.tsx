import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSpooky } from '../../context/SpookyContext';

export function HorrorGirl() {
  const [isVisible, setIsVisible] = useState(false);
  const [position, setPosition] = useState<'left' | 'right' | 'center'>('right');
  const { reducedMotion, jumpScaresEnabled } = useSpooky();

  useEffect(() => {
    if (reducedMotion || !jumpScaresEnabled) return;

    const showGirl = () => {
      const delay = Math.random() * 60000 + 40000; // 40-100 seconds
      setTimeout(() => {
        setPosition(['left', 'right', 'center'][Math.floor(Math.random() * 3)] as 'left' | 'right' | 'center');
        setIsVisible(true);
        setTimeout(() => setIsVisible(false), 3000 + Math.random() * 2000);
        showGirl();
      }, delay);
    };

    showGirl();
  }, [reducedMotion, jumpScaresEnabled]);

  const positionClasses = {
    left: 'left-0 bottom-0',
    right: 'right-0 bottom-0',
    center: 'left-1/2 -translate-x-1/2 bottom-0',
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className={`pointer-events-none fixed z-30 ${positionClasses[position]}`}
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          {/* Japanese Horror Girl - Sadako/Kayako inspired */}
          <svg width="120" height="280" viewBox="0 0 120 280" className="sm:h-[350px] sm:w-[150px]">
            {/* Long black hair covering face */}
            <defs>
              <linearGradient id="hairGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#0a0a0a" />
                <stop offset="100%" stopColor="#000" />
              </linearGradient>
            </defs>
            
            {/* White dress/gown */}
            <path
              d="M40 100 Q30 150 25 200 Q20 250 15 280 L105 280 Q100 250 95 200 Q90 150 80 100 Z"
              fill="#e8e4d9"
              opacity="0.9"
            />
            <path
              d="M35 100 L30 280 M50 100 L48 280 M70 100 L72 280 M85 100 L90 280"
              stroke="#ccc"
              strokeWidth="0.5"
              opacity="0.3"
            />
            
            {/* Pale neck */}
            <rect x="50" y="85" width="20" height="20" fill="#d4d0c8" />
            
            {/* Face - barely visible through hair */}
            <ellipse cx="60" cy="60" rx="25" ry="30" fill="#c8c4bc" />
            
            {/* Hair - long, stringy, covering face */}
            <g fill="url(#hairGradient)">
              {/* Main hair mass */}
              <path d="M35 20 Q20 60 15 120 Q10 180 5 280 L25 280 Q30 200 35 140 Q40 80 45 40 Z" />
              <path d="M45 15 Q35 50 30 100 Q25 160 20 280 L40 280 Q42 180 45 120 Q48 60 50 30 Z" />
              <path d="M55 10 Q50 40 48 80 Q45 140 42 280 L58 280 Q55 160 55 100 Q55 50 58 20 Z" />
              <path d="M65 10 Q70 40 72 80 Q75 140 78 280 L62 280 Q65 160 65 100 Q65 50 62 20 Z" />
              <path d="M75 15 Q85 50 90 100 Q95 160 100 280 L80 280 Q78 180 75 120 Q72 60 70 30 Z" />
              <path d="M85 20 Q100 60 105 120 Q110 180 115 280 L95 280 Q90 200 85 140 Q80 80 75 40 Z" />
              
              {/* Stringy strands */}
              <motion.path
                d="M25 100 Q22 150 20 200 Q18 240 15 280"
                stroke="#0a0a0a"
                strokeWidth="2"
                fill="none"
                animate={{ d: [
                  "M25 100 Q22 150 20 200 Q18 240 15 280",
                  "M25 100 Q20 150 22 200 Q20 240 18 280",
                  "M25 100 Q22 150 20 200 Q18 240 15 280",
                ]}}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <motion.path
                d="M95 100 Q98 150 100 200 Q102 240 105 280"
                stroke="#0a0a0a"
                strokeWidth="2"
                fill="none"
                animate={{ d: [
                  "M95 100 Q98 150 100 200 Q102 240 105 280",
                  "M95 100 Q100 150 98 200 Q100 240 102 280",
                  "M95 100 Q98 150 100 200 Q102 240 105 280",
                ]}}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
              />
            </g>
            
            {/* One eye peeking through hair */}
            <motion.g
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3, times: [0, 0.3, 0.7, 1] }}
            >
              <circle cx="52" cy="55" r="8" fill="#000" />
              <circle cx="52" cy="55" r="5" fill="#1a0000" />
              <motion.circle
                cx="52" cy="55" r="2"
                fill="#ff0000"
                animate={{ r: [2, 3, 2], fill: ['#ff0000', '#ff3300', '#ff0000'] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
            </motion.g>
            
            {/* Creepy hands */}
            <g fill="#c8c4bc" stroke="#999" strokeWidth="0.5">
              <path d="M25 180 L15 200 L18 200 L20 185 L22 205 L25 205 L25 188 L28 208 L31 208 L30 190 L33 210 L36 210 L35 195 Z" />
              <path d="M95 180 L105 200 L102 200 L100 185 L98 205 L95 205 L95 188 L92 208 L89 208 L90 190 L87 210 L84 210 L85 195 Z" />
            </g>
            
            {/* Blood stains */}
            <circle cx="70" cy="150" r="3" fill="#8B0000" opacity="0.6" />
            <ellipse cx="45" cy="200" rx="4" ry="6" fill="#8B0000" opacity="0.4" />
            <path d="M80 220 Q82 230 80 240" stroke="#8B0000" strokeWidth="2" fill="none" opacity="0.5" />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
