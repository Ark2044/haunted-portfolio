import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpooky } from '../../context/SpookyContext';

export function Lightning() {
  const [flash, setFlash] = useState(false);
  const [intensity, setIntensity] = useState(0.3);
  const { reducedMotion } = useSpooky();

  useEffect(() => {
    if (reducedMotion) return;

    const triggerLightning = () => {
      const delay = Math.random() * 12000 + 8000; // 8-20 seconds
      setTimeout(() => {
        // Random intensity
        setIntensity(0.2 + Math.random() * 0.3);
        
        // First flash
        setFlash(true);
        setTimeout(() => setFlash(false), 100);
        
        // Second flash (double strike)
        setTimeout(() => {
          setFlash(true);
          setTimeout(() => setFlash(false), 80);
        }, 150);
        
        // Sometimes a third flash
        if (Math.random() > 0.5) {
          setTimeout(() => {
            setFlash(true);
            setTimeout(() => setFlash(false), 50);
          }, 300);
        }
        
        triggerLightning();
      }, delay);
    };

    triggerLightning();
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {flash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: intensity }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.03 }}
          className="pointer-events-none fixed inset-0 z-50"
          style={{
            background: 'linear-gradient(to bottom, rgba(200,200,255,0.8), rgba(255,255,255,0.6))',
          }}
        />
      )}
    </AnimatePresence>
  );
}
