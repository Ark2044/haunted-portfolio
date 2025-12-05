import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';

interface Trail {
  id: number;
  x: number;
  y: number;
}

export function GhostCursor() {
  const { x, y } = useMousePosition();
  const [trails, setTrails] = useState<Trail[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile/touch device
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const newTrail: Trail = { id: Date.now(), x, y };
    setTrails((prev) => [...prev.slice(-6), newTrail]);
  }, [x, y, isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const cleanup = setInterval(() => {
      setTrails((prev) => prev.slice(1));
    }, 100);
    return () => clearInterval(cleanup);
  }, [isMobile]);

  // Don't render on mobile
  if (isMobile) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]">
      <AnimatePresence>
        {trails.map((trail, index) => (
          <motion.div
            key={trail.id}
            initial={{ opacity: 0.5, scale: 0.4 }}
            animate={{ opacity: 0, scale: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute"
            style={{ left: trail.x - 8, top: trail.y - 8 }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2C8 2 5 5 5 9c0 2 0 8 0 11 0 1 1 2 2 1l1-2 1 2c.5 1 1.5 1 2 0l1-2 1 2c.5 1 1.5 1 2 0l1-2 1 2c1 1 2 0 2-1 0-3 0-9 0-11 0-4-3-7-7-7z"
                fill={`rgba(248, 248, 255, ${0.1 + index * 0.05})`}
              />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>
      
      <motion.div
        className="absolute"
        animate={{ x: x - 12, y: y - 12 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
      >
        <svg width="24" height="28" viewBox="0 0 24 28" fill="none" className="drop-shadow-[0_0_8px_rgba(248,248,255,0.5)]">
          <path
            d="M12 2C8 2 5 5 5 9c0 2 0 10 0 13 0 1.5 1.5 2.5 2.5 1.5l1.5-2.5 1.5 2.5c.7 1.2 2.3 1.2 3 0l1.5-2.5 1.5 2.5c1 1 2.5 0 2.5-1.5 0-3 0-11 0-13 0-4-3-7-7-7z"
            fill="#F8F8FF"
            stroke="#E8E4D9"
            strokeWidth="0.5"
          />
          <circle cx="9" cy="10" r="1.5" fill="#0D0D0D" />
          <circle cx="15" cy="10" r="1.5" fill="#0D0D0D" />
          <ellipse cx="12" cy="14" rx="1.5" ry="1" fill="#0D0D0D" />
        </svg>
      </motion.div>
    </div>
  );
}
