import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Howl } from 'howler';
import { useSpooky } from '../../context/SpookyContext';

const SCARE_SOUND = 'https://assets.mixkit.co/active_storage/sfx/2797/2797-preview.mp3';

export function JumpScare() {
  const [isActive, setIsActive] = useState(false);
  const { jumpScaresEnabled, reducedMotion, soundEnabled } = useSpooky();

  useEffect(() => {
    if (!jumpScaresEnabled || reducedMotion) return;

    const triggerScare = () => {
      const delay = Math.random() * 45000 + 30000; // 30-75 seconds
      setTimeout(() => {
        setIsActive(true);
        
        // Play scary sound
        if (soundEnabled) {
          const scareSound = new Howl({
            src: [SCARE_SOUND],
            volume: 0.5,
          });
          scareSound.play();
        }
        
        setTimeout(() => setIsActive(false), 400);
        triggerScare();
      }, delay);
    };

    triggerScare();
  }, [jumpScaresEnabled, reducedMotion, soundEnabled]);

  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.05 }}
          className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-black"
        >
          {/* Terrifying Face */}
          <motion.svg
            width="80%"
            height="80%"
            viewBox="0 0 200 250"
            initial={{ scale: 0.5, rotate: -10 }}
            animate={{ scale: [0.5, 1.2, 1], rotate: [-10, 5, 0] }}
            transition={{ duration: 0.3 }}
            className="max-h-[80vh] max-w-[80vw]"
            style={{ filter: 'drop-shadow(0 0 50px rgba(139, 0, 0, 1))' }}
          >
            {/* Distorted face shape */}
            <path
              d="M100 10 C40 10 10 60 10 120 C10 180 40 240 100 240 C160 240 190 180 190 120 C190 60 160 10 100 10"
              fill="#1a1a1a"
              stroke="#2a2a2a"
              strokeWidth="2"
            />
            
            {/* Hollow eye sockets */}
            <ellipse cx="60" cy="100" rx="30" ry="40" fill="#000" />
            <ellipse cx="140" cy="100" rx="30" ry="40" fill="#000" />
            
            {/* Glowing demonic eyes */}
            <motion.ellipse
              cx="60" cy="105" rx="15" ry="20"
              fill="#ff0000"
              animate={{ fill: ['#8B0000', '#ff0000', '#ff3300', '#ff0000', '#8B0000'] }}
              transition={{ duration: 0.2, repeat: Infinity }}
            />
            <motion.ellipse
              cx="140" cy="105" rx="15" ry="20"
              fill="#ff0000"
              animate={{ fill: ['#8B0000', '#ff0000', '#ff3300', '#ff0000', '#8B0000'] }}
              transition={{ duration: 0.2, repeat: Infinity, delay: 0.05 }}
            />
            
            {/* Slit pupils */}
            <ellipse cx="60" cy="105" rx="3" ry="15" fill="#000" />
            <ellipse cx="140" cy="105" rx="3" ry="15" fill="#000" />
            
            {/* Screaming mouth */}
            <path
              d="M50 170 Q100 230 150 170 Q100 200 50 170"
              fill="#000"
            />
            
            {/* Sharp teeth */}
            <path d="M55 170 L60 190 L65 170" fill="#E8E4D9" />
            <path d="M75 172 L80 195 L85 172" fill="#E8E4D9" />
            <path d="M95 173 L100 200 L105 173" fill="#E8E4D9" />
            <path d="M115 172 L120 195 L125 172" fill="#E8E4D9" />
            <path d="M135 170 L140 190 L145 170" fill="#E8E4D9" />
            
            {/* Cracks and decay */}
            <path d="M30 50 L45 80 L35 110" stroke="#3a3a3a" strokeWidth="2" fill="none" />
            <path d="M170 40 L155 75 L165 100" stroke="#3a3a3a" strokeWidth="2" fill="none" />
            <path d="M80 30 L85 50 L75 70" stroke="#3a3a3a" strokeWidth="1" fill="none" />
          </motion.svg>
          
          {/* Screen shake effect via CSS */}
          <motion.div
            className="absolute inset-0"
            animate={{
              x: [0, -5, 5, -5, 5, 0],
              y: [0, 5, -5, 5, -5, 0],
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
