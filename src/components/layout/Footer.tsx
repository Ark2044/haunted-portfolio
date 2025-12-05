import { motion } from 'framer-motion';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0D0D0D] px-4 py-10 sm:py-12">
      {/* Decorative Top Border */}
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B0000] to-transparent" />

      <div className="container">
        <div className="flex flex-col items-center gap-4 sm:gap-6">
          {/* Spooky Divider */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="h-px w-12 bg-[#2D2D2D] sm:w-16" />
            <motion.span
              className="text-xl sm:text-2xl"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              🎃
            </motion.span>
            <div className="h-px w-12 bg-[#2D2D2D] sm:w-16" />
          </div>

          {/* Quote */}
          <p className="font-creepster text-center text-sm text-[#4B0082] sm:text-base md:text-lg">
            "The code you write today haunts the developers of tomorrow"
          </p>

          {/* Copyright */}
          <p className="text-xs text-gray-600 sm:text-sm">
            © {currentYear} Haunted Portfolio. All spirits reserved.
          </p>

          {/* Built with */}
          <p className="text-[10px] text-gray-700 sm:text-xs">
            Conjured with React, TypeScript & Dark Magic 🖤
          </p>

          {/* Kiroween Badge */}
          <motion.div
            className="mt-2 rounded-lg border border-[#FF6600]/30 bg-[#FF6600]/10 px-3 py-1.5 sm:mt-4 sm:px-4 sm:py-2"
            whileHover={{ scale: 1.05 }}
          >
            <span className="font-creepster text-xs text-[#FF6600] sm:text-sm">
              🎃 Built for Kiroween 2025 👻
            </span>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
