import { motion } from 'framer-motion';

export function Fog() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute bottom-0 left-0 h-64 w-[200%] opacity-40"
        style={{
          background: 'linear-gradient(to top, rgba(26, 26, 46, 0.9), transparent)',
        }}
        animate={{ x: [0, -500, 0] }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-48 w-[200%] opacity-30"
        style={{
          background: 'linear-gradient(to top, rgba(45, 45, 45, 0.8), transparent)',
        }}
        animate={{ x: [-200, -700, -200] }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute bottom-0 left-0 h-32 w-[200%] opacity-50"
        style={{
          background: 'linear-gradient(to top, rgba(13, 13, 13, 0.95), transparent)',
        }}
        animate={{ x: [-100, -400, -100] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}
