import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingText, setLoadingText] = useState('The darkness awakens');
  const [showScaryFace, setShowScaryFace] = useState(false);

  useEffect(() => {
    const texts = [
      'The darkness awakens',
      'Something stirs...',
      'It sees you',
      'There is no escape',
      'ENTER',
    ];

    let index = 0;
    const textInterval = setInterval(() => {
      index = (index + 1) % texts.length;
      setLoadingText(texts[index]);
    }, 600);

    // Flash scary face briefly
    setTimeout(() => {
      setShowScaryFace(true);
      setTimeout(() => setShowScaryFace(false), 200);
    }, 1800);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => {
      clearTimeout(timer);
      clearInterval(textInterval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#050505]"
        >
          {/* Blood dripping from top */}
          <div className="absolute left-0 right-0 top-0 flex justify-around">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-b-full bg-gradient-to-b from-[#8B0000] to-[#4a0000]"
                initial={{ height: 0 }}
                animate={{ height: [0, 50 + Math.random() * 100, 50 + Math.random() * 50] }}
                transition={{ duration: 2, delay: i * 0.2, ease: 'easeOut' }}
              />
            ))}
          </div>

          {/* Scary Ghost SVG */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              y: [0, -10, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="relative mb-6"
          >
            {/* Glow behind ghost */}
            <motion.div
              className="absolute inset-0 -z-10"
              animate={{
                boxShadow: [
                  '0 0 60px 30px rgba(139, 0, 0, 0.3)',
                  '0 0 100px 50px rgba(139, 0, 0, 0.5)',
                  '0 0 60px 30px rgba(139, 0, 0, 0.3)',
                ],
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{ borderRadius: '50%' }}
            />
            
            {/* Terrifying Ghost */}
            <svg width="150" height="180" viewBox="0 0 100 120" className="drop-shadow-[0_0_30px_rgba(139,0,0,0.8)]">
              {/* Ghost body - tattered and scary */}
              <path
                d="M50 5 C25 5 10 25 10 50 C10 70 10 90 10 105 
                   L15 95 L20 108 L28 92 L35 110 L42 90 L50 115 
                   L58 90 L65 110 L72 92 L80 108 L85 95 L90 105
                   C90 90 90 70 90 50 C90 25 75 5 50 5Z"
                fill="#1a1a1a"
                stroke="#2a2a2a"
                strokeWidth="1"
              />
              
              {/* Hollow eye sockets */}
              <ellipse cx="35" cy="45" rx="12" ry="15" fill="#050505" />
              <ellipse cx="65" cy="45" rx="12" ry="15" fill="#050505" />
              
              {/* Glowing red eyes */}
              <motion.ellipse
                cx="35" cy="48" rx="6" ry="8"
                fill="#8B0000"
                animate={{
                  fill: ['#8B0000', '#ff0000', '#8B0000'],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
              <motion.ellipse
                cx="65" cy="48" rx="6" ry="8"
                fill="#8B0000"
                animate={{
                  fill: ['#8B0000', '#ff0000', '#8B0000'],
                  opacity: [0.8, 1, 0.8],
                }}
                transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
              />
              
              {/* Evil pupils */}
              <circle cx="35" cy="50" r="2" fill="#000" />
              <circle cx="65" cy="50" r="2" fill="#000" />
              
              {/* Screaming mouth */}
              <path
                d="M35 70 Q50 90 65 70 Q50 75 35 70"
                fill="#050505"
                stroke="#2a2a2a"
                strokeWidth="1"
              />
              
              {/* Teeth */}
              <path d="M38 70 L40 78 L42 70" fill="#E8E4D9" />
              <path d="M46 71 L48 80 L50 71" fill="#E8E4D9" />
              <path d="M54 71 L56 80 L58 71" fill="#E8E4D9" />
              <path d="M62 70 L64 78 L66 70" fill="#E8E4D9" />
              
              {/* Cracks/wounds */}
              <path d="M25 30 L30 40 L25 50" stroke="#3a3a3a" strokeWidth="1" fill="none" />
              <path d="M75 25 L70 35 L78 45" stroke="#3a3a3a" strokeWidth="1" fill="none" />
            </svg>
          </motion.div>

          {/* Scary flash face */}
          <AnimatePresence>
            {showScaryFace && (
              <motion.div
                initial={{ opacity: 0, scale: 2 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-50 flex items-center justify-center bg-black"
              >
                <span className="text-[15rem] grayscale invert">💀</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Loading Text */}
          <motion.p
            key={loadingText}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-nosifer text-lg text-[#8B0000] sm:text-xl md:text-2xl"
            style={{ textShadow: '0 0 20px rgba(139, 0, 0, 0.8)' }}
          >
            {loadingText}
          </motion.p>

          {/* Heartbeat line */}
          <div className="mt-8 h-12 w-48 overflow-hidden">
            <motion.svg
              viewBox="0 0 200 50"
              className="h-full w-full"
              initial={{ x: 200 }}
              animate={{ x: -200 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            >
              <path
                d="M0 25 L40 25 L50 25 L55 10 L60 40 L65 5 L70 45 L75 25 L85 25 L200 25"
                stroke="#8B0000"
                strokeWidth="2"
                fill="none"
              />
            </motion.svg>
          </div>

          {/* Flickering effect */}
          <motion.div
            className="pointer-events-none absolute inset-0 bg-black"
            animate={{
              opacity: [0, 0, 0.3, 0, 0, 0, 0.1, 0],
            }}
            transition={{ duration: 0.5, repeat: Infinity }}
          />

          {/* Vignette */}
          <div 
            className="pointer-events-none absolute inset-0"
            style={{
              background: 'radial-gradient(circle, transparent 30%, rgba(0,0,0,0.8) 100%)',
            }}
          />

          {/* Scratches overlay */}
          <div className="pointer-events-none absolute inset-0 opacity-10">
            <div className="absolute left-[20%] top-[10%] h-[200px] w-[2px] rotate-[15deg] bg-white" />
            <div className="absolute left-[25%] top-[15%] h-[150px] w-[1px] rotate-[20deg] bg-white" />
            <div className="absolute right-[30%] top-[20%] h-[180px] w-[2px] rotate-[-10deg] bg-white" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
