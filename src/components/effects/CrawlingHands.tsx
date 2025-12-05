import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Hand {
  id: number;
  side: 'left' | 'right' | 'bottom';
  position: number;
  delay: number;
}

export function CrawlingHands() {
  const [hands, setHands] = useState<Hand[]>([]);

  useEffect(() => {
    const count = window.innerWidth < 768 ? 3 : 6;
    const newHands: Hand[] = Array.from({ length: count }, (_, i) => ({
      id: i,
      side: ['left', 'right', 'bottom'][i % 3] as 'left' | 'right' | 'bottom',
      position: 20 + (i * 15) % 60,
      delay: i * 2,
    }));
    setHands(newHands);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {hands.map((hand) => (
        <CrawlingHand key={hand.id} hand={hand} />
      ))}
    </div>
  );
}

function CrawlingHand({ hand }: { hand: Hand }) {
  const [isReaching, setIsReaching] = useState(false);

  useEffect(() => {
    const reach = () => {
      const delay = Math.random() * 15000 + 10000;
      setTimeout(() => {
        setIsReaching(true);
        setTimeout(() => setIsReaching(false), 3000);
        reach();
      }, delay);
    };
    
    setTimeout(reach, hand.delay * 1000);
  }, [hand.delay]);

  const getPosition = () => {
    switch (hand.side) {
      case 'left':
        return { left: 0, top: `${hand.position}%`, rotate: 0 };
      case 'right':
        return { right: 0, top: `${hand.position}%`, rotate: 180 };
      case 'bottom':
        return { bottom: 0, left: `${hand.position}%`, rotate: -90 };
    }
  };

  const pos = getPosition();

  return (
    <motion.div
      className="absolute"
      style={{
        ...pos,
        transformOrigin: hand.side === 'left' ? 'left center' : hand.side === 'right' ? 'right center' : 'center bottom',
      }}
      initial={{ x: hand.side === 'left' ? -100 : hand.side === 'right' ? 100 : 0, y: hand.side === 'bottom' ? 100 : 0 }}
      animate={isReaching ? {
        x: hand.side === 'left' ? 30 : hand.side === 'right' ? -30 : 0,
        y: hand.side === 'bottom' ? -30 : 0,
      } : {
        x: hand.side === 'left' ? -100 : hand.side === 'right' ? 100 : 0,
        y: hand.side === 'bottom' ? 100 : 0,
      }}
      transition={{ duration: 1.5, ease: 'easeInOut' }}
    >
      <svg 
        width="80" 
        height="120" 
        viewBox="0 0 80 120"
        style={{ transform: `rotate(${pos.rotate}deg)` }}
        className="opacity-60"
      >
        {/* Decayed zombie hand */}
        <defs>
          <linearGradient id={`handGrad${hand.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3a4a3a" />
            <stop offset="100%" stopColor="#2a3a2a" />
          </linearGradient>
        </defs>
        
        {/* Arm */}
        <path
          d="M0 60 L30 60 L30 50 L0 50 Z"
          fill={`url(#handGrad${hand.id})`}
        />
        
        {/* Palm */}
        <path
          d="M25 40 Q40 35 50 45 Q55 55 50 70 Q40 80 25 75 Z"
          fill={`url(#handGrad${hand.id})`}
          stroke="#1a2a1a"
          strokeWidth="1"
        />
        
        {/* Fingers */}
        <motion.g
          animate={isReaching ? { 
            d: "M45 45 Q55 30 50 15 Q48 10 45 15 Q42 25 45 45"
          } : {}}
        >
          {/* Index */}
          <path d="M45 42 Q52 25 48 10" stroke={`url(#handGrad${hand.id})`} strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Middle */}
          <path d="M50 45 Q58 22 55 5" stroke={`url(#handGrad${hand.id})`} strokeWidth="8" strokeLinecap="round" fill="none" />
          {/* Ring */}
          <path d="M52 50 Q62 30 58 12" stroke={`url(#handGrad${hand.id})`} strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Pinky */}
          <path d="M52 58 Q65 45 60 25" stroke={`url(#handGrad${hand.id})`} strokeWidth="6" strokeLinecap="round" fill="none" />
          {/* Thumb */}
          <path d="M30 50 Q20 45 15 55" stroke={`url(#handGrad${hand.id})`} strokeWidth="8" strokeLinecap="round" fill="none" />
        </motion.g>
        
        {/* Nails - long and dirty */}
        <path d="M48 8 L50 2 L52 8" fill="#2a2a1a" />
        <path d="M55 3 L57 -3 L59 3" fill="#2a2a1a" />
        <path d="M58 10 L61 4 L63 10" fill="#2a2a1a" />
        <path d="M60 23 L64 18 L65 24" fill="#2a2a1a" />
        
        {/* Decay/wounds */}
        <circle cx="35" cy="55" r="3" fill="#1a0a0a" opacity="0.5" />
        <circle cx="45" cy="65" r="2" fill="#1a0a0a" opacity="0.4" />
        <path d="M40 48 L42 52 L38 50" fill="#4a1a1a" opacity="0.6" />
      </svg>
    </motion.div>
  );
}
