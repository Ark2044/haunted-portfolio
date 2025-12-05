import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSpooky } from '../../context/SpookyContext';

const MESSAGES = [
  'I see you...',
  'Don\'t look behind you',
  'You shouldn\'t be here',
  'It\'s watching',
  'Run.',
  'Help me',
  'GET OUT',
  'You\'re not alone',
  'Can you hear it?',
  'It\'s too late',
  '私を見て', // "Look at me" in Japanese
  '逃げられない', // "You can't escape" in Japanese
];

export function CreepyMessages() {
  const [message, setMessage] = useState<string | null>(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const { reducedMotion } = useSpooky();

  useEffect(() => {
    if (reducedMotion) return;

    const showMessage = () => {
      const delay = Math.random() * 25000 + 15000; // 15-40 seconds
      setTimeout(() => {
        setPosition({
          x: 10 + Math.random() * 80,
          y: 10 + Math.random() * 80,
        });
        setMessage(MESSAGES[Math.floor(Math.random() * MESSAGES.length)]);
        setTimeout(() => setMessage(null), 2000 + Math.random() * 1500);
        showMessage();
      }, delay);
    };

    showMessage();
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="pointer-events-none fixed z-[80]"
          style={{ left: `${position.x}%`, top: `${position.y}%` }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1, 1, 0.8] }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2, times: [0, 0.1, 0.8, 1] }}
        >
          <span 
            className="font-nosifer text-lg text-[#8B0000] sm:text-xl md:text-2xl"
            style={{
              textShadow: '0 0 10px #8B0000, 0 0 20px #8B0000, 0 0 30px #8B0000',
              filter: 'blur(0.5px)',
            }}
          >
            {message}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
