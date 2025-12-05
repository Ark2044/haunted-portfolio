import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useSpooky } from '../../context/SpookyContext';

export function SettingsPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const { soundEnabled, setSoundEnabled, jumpScaresEnabled, setJumpScaresEnabled } = useSpooky();

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-3 right-3 z-50 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#4B0082] bg-[#1a1a1a] text-lg transition-all hover:shadow-[0_0_20px_rgba(75,0,130,0.5)] sm:bottom-4 sm:right-4 sm:h-12 sm:w-12 sm:text-xl"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Settings"
      >
        ⚙️
      </motion.button>

      {/* Settings Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-16 right-3 z-50 w-56 rounded-lg border border-[#2D2D2D] bg-[#1a1a1a] p-3 shadow-xl sm:bottom-20 sm:right-4 sm:w-64 sm:p-4"
          >
            <h3 className="font-creepster mb-3 text-base text-[#E8E4D9] sm:mb-4 sm:text-lg">
              🎃 Spooky Settings
            </h3>

            <div className="space-y-3 sm:space-y-4">
              {/* Sound Toggle */}
              <label className="flex items-center justify-between">
                <span className="text-xs text-gray-400 sm:text-sm">Sound Effects</span>
                <button
                  onClick={() => setSoundEnabled(!soundEnabled)}
                  className={`h-5 w-10 rounded-full transition-colors sm:h-6 sm:w-12 ${
                    soundEnabled ? 'bg-[#00FF41]' : 'bg-[#2D2D2D]'
                  }`}
                >
                  <motion.div
                    className="h-4 w-4 rounded-full bg-white sm:h-5 sm:w-5"
                    animate={{ x: soundEnabled ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </label>

              {/* Jump Scares Toggle */}
              <label className="flex items-center justify-between">
                <span className="text-xs text-gray-400 sm:text-sm">Jump Scares</span>
                <button
                  onClick={() => setJumpScaresEnabled(!jumpScaresEnabled)}
                  className={`h-5 w-10 rounded-full transition-colors sm:h-6 sm:w-12 ${
                    jumpScaresEnabled ? 'bg-[#8B0000]' : 'bg-[#2D2D2D]'
                  }`}
                >
                  <motion.div
                    className="h-4 w-4 rounded-full bg-white sm:h-5 sm:w-5"
                    animate={{ x: jumpScaresEnabled ? 22 : 2 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                </button>
              </label>

              {/* Warning */}
              {jumpScaresEnabled && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[10px] text-[#8B0000] sm:text-xs"
                >
                  ⚠️ Beware... unexpected frights await!
                </motion.p>
              )}
            </div>

            {/* Accessibility Note */}
            <p className="mt-3 text-[9px] text-gray-600 sm:mt-4 sm:text-xs">
              Respects prefers-reduced-motion
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
