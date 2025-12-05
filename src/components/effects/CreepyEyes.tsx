import { motion } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';
import { useEffect, useState } from 'react';

interface Eye {
  id: number;
  x: number;
  y: number;
  size: number;
  blinkDelay: number;
}

export function CreepyEyes() {
  const { x: mouseX, y: mouseY } = useMousePosition();
  const [eyes, setEyes] = useState<Eye[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    
    // Generate random eye positions
    const count = window.innerWidth < 768 ? 4 : 8;
    const newEyes: Eye[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 15 + Math.random() * 25,
      blinkDelay: Math.random() * 5,
    }));
    setEyes(newEyes);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      {eyes.map((eye) => (
        <WatchingEye
          key={eye.id}
          eye={eye}
          mouseX={mouseX}
          mouseY={mouseY}
          isMobile={isMobile}
        />
      ))}
    </div>
  );
}

interface WatchingEyeProps {
  eye: Eye;
  mouseX: number;
  mouseY: number;
  isMobile: boolean;
}

function WatchingEye({ eye, mouseX, mouseY, isMobile }: WatchingEyeProps) {
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const blink = () => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.7) blink();
    }, 3000 + eye.blinkDelay * 1000);

    return () => clearInterval(interval);
  }, [eye.blinkDelay]);

  // Calculate pupil position based on mouse
  const eyeRect = {
    x: (eye.x / 100) * (typeof window !== 'undefined' ? window.innerWidth : 1000),
    y: (eye.y / 100) * (typeof window !== 'undefined' ? window.innerHeight : 1000),
  };
  
  const angle = Math.atan2(mouseY - eyeRect.y, mouseX - eyeRect.x);
  const distance = Math.min(eye.size * 0.2, 8);
  const pupilX = isMobile ? 0 : Math.cos(angle) * distance;
  const pupilY = isMobile ? 0 : Math.sin(angle) * distance;

  return (
    <motion.div
      className="absolute"
      style={{ left: `${eye.x}%`, top: `${eye.y}%` }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 0.6, scale: 1 }}
      transition={{ delay: eye.blinkDelay, duration: 1 }}
    >
      <svg width={eye.size} height={eye.size * 0.6} viewBox="0 0 50 30">
        {/* Eye white/sclera - bloodshot */}
        <ellipse
          cx="25"
          cy="15"
          rx="24"
          ry="14"
          fill="#1a0a0a"
          stroke="#300"
          strokeWidth="1"
        />
        
        {/* Blood vessels */}
        <path d="M5 15 Q15 12 20 15" stroke="#500" strokeWidth="0.5" fill="none" opacity="0.5" />
        <path d="M45 15 Q35 18 30 15" stroke="#500" strokeWidth="0.5" fill="none" opacity="0.5" />
        <path d="M10 8 Q18 12 22 13" stroke="#500" strokeWidth="0.3" fill="none" opacity="0.4" />
        
        {/* Iris */}
        <motion.circle
          cx={25 + pupilX}
          cy={15 + pupilY}
          r="10"
          fill="#1a0505"
          animate={{ r: isBlinking ? 0 : 10 }}
          transition={{ duration: 0.1 }}
        />
        
        {/* Pupil - slit like a demon */}
        <motion.ellipse
          cx={25 + pupilX}
          cy={15 + pupilY}
          rx="2"
          ry={isBlinking ? 0 : 8}
          fill="#000"
          animate={{
            fill: ['#000', '#200', '#000'],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Glowing effect */}
        <motion.circle
          cx={25 + pupilX}
          cy={15 + pupilY}
          r="10"
          fill="none"
          stroke="#f00"
          strokeWidth="1"
          opacity="0.3"
          animate={{
            opacity: [0.2, 0.5, 0.2],
            strokeWidth: [1, 2, 1],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Eyelids for blink */}
        <motion.path
          d="M1 15 Q25 -5 49 15"
          fill="#0a0a0a"
          animate={{ d: isBlinking ? "M1 15 Q25 15 49 15" : "M1 15 Q25 -5 49 15" }}
          transition={{ duration: 0.1 }}
        />
        <motion.path
          d="M1 15 Q25 35 49 15"
          fill="#0a0a0a"
          animate={{ d: isBlinking ? "M1 15 Q25 15 49 15" : "M1 15 Q25 35 49 15" }}
          transition={{ duration: 0.1 }}
        />
      </svg>
    </motion.div>
  );
}
