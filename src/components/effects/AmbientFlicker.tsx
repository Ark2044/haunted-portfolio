import { motion } from 'framer-motion';
import { useSpooky } from '../../context/SpookyContext';

export function AmbientFlicker() {
  const { reducedMotion } = useSpooky();

  if (reducedMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed inset-0 z-40 bg-black"
      animate={{
        opacity: [0, 0, 0, 0.05, 0, 0, 0, 0.03, 0, 0, 0, 0, 0.08, 0, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'linear',
      }}
    />
  );
}
