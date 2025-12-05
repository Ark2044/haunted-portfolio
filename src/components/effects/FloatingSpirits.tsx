import { motion } from 'framer-motion';
import { useMemo, useEffect, useState } from 'react';

interface Spirit {
  id: number;
  size: number;
  initialX: number;
  initialY: number;
  duration: number;
}

export function FloatingSpirits() {
  const [count, setCount] = useState(4);

  useEffect(() => {
    // Fewer spirits on mobile for performance
    setCount(window.innerWidth < 640 ? 3 : 5);
  }, []);

  const spirits = useMemo<Spirit[]>(() => 
    Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 15 + Math.random() * 20,
      initialX: Math.random() * 100,
      initialY: Math.random() * 100,
      duration: 15 + Math.random() * 10,
    })), [count]
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {spirits.map((spirit) => (
        <motion.div
          key={spirit.id}
          className="absolute opacity-15 sm:opacity-20"
          style={{
            left: `${spirit.initialX}%`,
            top: `${spirit.initialY}%`,
          }}
          animate={{
            x: [0, 80, -40, 60, 0],
            y: [0, -60, -100, -50, 0],
            opacity: [0.1, 0.25, 0.15, 0.25, 0.1],
          }}
          transition={{
            duration: spirit.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg
            width={spirit.size}
            height={spirit.size * 1.2}
            viewBox="0 0 24 28"
            fill="none"
          >
            <path
              d="M12 2C8 2 5 5 5 9c0 2 0 10 0 13 0 1.5 1.5 2.5 2.5 1.5l1.5-2.5 1.5 2.5c.7 1.2 2.3 1.2 3 0l1.5-2.5 1.5 2.5c1 1 2.5 0 2.5-1.5 0-3 0-11 0-13 0-4-3-7-7-7z"
              fill="#F8F8FF"
              opacity="0.5"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
