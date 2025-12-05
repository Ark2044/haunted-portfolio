import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Drip {
  id: number;
  left: number;
  delay: number;
  duration: number;
}

export function BloodDrip() {
  const [drips, setDrips] = useState<Drip[]>([]);

  useEffect(() => {
    // Fewer drips on mobile
    const count = window.innerWidth < 640 ? 4 : 6;
    const initialDrips: Drip[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 3 + Math.random() * 2,
    }));
    setDrips(initialDrips);
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 top-0 z-30 h-screen w-full overflow-hidden">
      {drips.map((drip) => (
        <motion.div
          key={drip.id}
          className="absolute top-0 w-0.5 rounded-b-full bg-gradient-to-b from-[#8B0000] to-[#4a0000] sm:w-1"
          style={{ left: `${drip.left}%` }}
          initial={{ height: 0, opacity: 0 }}
          animate={{
            height: [0, 60, 80, 80],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: drip.duration,
            delay: drip.delay,
            repeat: Infinity,
            repeatDelay: 10,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
