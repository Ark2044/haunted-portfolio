import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
  className?: string;
}

export function SkeletonLoader({ className = '' }: SkeletonLoaderProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Skeleton Bone Shape */}
      <div className="flex items-center justify-center gap-2">
        {/* Left Bone End */}
        <div className="h-4 w-4 rounded-full bg-[#E8E4D9]/20" />
        <div className="h-2 w-16 rounded-full bg-[#E8E4D9]/20" />
        <div className="h-4 w-4 rounded-full bg-[#E8E4D9]/20" />
      </div>
      
      {/* Shimmer Effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-[#E8E4D9]/10 to-transparent"
        animate={{ x: ['-100%', '100%'] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-lg border border-[#2D2D2D] bg-[#1a1a1a] p-6">
      <SkeletonLoader className="mb-4 h-6 w-3/4" />
      <SkeletonLoader className="mb-2 h-4 w-full" />
      <SkeletonLoader className="mb-2 h-4 w-5/6" />
      <SkeletonLoader className="h-4 w-2/3" />
      
      {/* Skull decoration */}
      <div className="mt-4 flex justify-center">
        <motion.span
          className="text-2xl opacity-30"
          animate={{ opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          💀
        </motion.span>
      </div>
    </div>
  );
}
