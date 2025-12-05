import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../data/portfolio';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: 'spring', damping: 25 }}
          className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-lg border border-[#8B0000]/50 bg-[#0a0a0a] sm:max-w-lg"
          onClick={(e) => e.stopPropagation()}
          style={{
            boxShadow: '0 0 50px rgba(139, 0, 0, 0.3), inset 0 0 50px rgba(0,0,0,0.5)',
          }}
        >
          {/* Cobweb Corners */}
          <svg className="absolute left-0 top-0 h-12 w-12 opacity-30 sm:h-16 sm:w-16" viewBox="0 0 50 50">
            <path d="M0 0 Q25 10 50 0" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
            <path d="M0 0 Q10 25 0 50" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
            <path d="M0 0 L30 30" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
          </svg>
          <svg className="absolute right-0 top-0 h-12 w-12 -scale-x-100 opacity-30 sm:h-16 sm:w-16" viewBox="0 0 50 50">
            <path d="M0 0 Q25 10 50 0" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
            <path d="M0 0 Q10 25 0 50" stroke="#E8E4D9" strokeWidth="0.5" fill="none" />
            <path d="M0 0 L30 30" stroke="#E8E4D9" strokeWidth="0.3" fill="none" />
          </svg>

          {/* Header */}
          <div className="border-b border-[#8B0000]/30 bg-gradient-to-r from-[#8B0000]/10 to-transparent p-4 sm:p-6">
            {/* Cursed Level */}
            <div className="mb-2 flex items-center gap-2">
              <span className="text-[10px] text-gray-600 sm:text-xs">CURSE LEVEL:</span>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    className={`text-sm ${i < project.cursedLevel ? 'opacity-100' : 'opacity-20'}`}
                    animate={i < project.cursedLevel ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                  >
                    💀
                  </motion.span>
                ))}
              </div>
            </div>
            
            <div className="font-nosifer mb-1 text-xs text-[#8B0000] sm:text-sm">
              PROJECT UNEARTHED
            </div>
            <h2 className="font-creepster text-2xl text-[#E8E4D9] sm:text-3xl">
              {project.name}
            </h2>
            <p className="mt-1 text-xs italic text-gray-500 sm:text-sm">
              Buried: {project.deathDate}
            </p>
          </div>

          {/* Content */}
          <div className="p-4 sm:p-6">
            {/* Epitaph */}
            <div className="mb-4 rounded border border-[#2D2D2D] bg-[#0D0D0D] p-3">
              <p className="text-center text-sm italic text-[#8B0000]">
                "{project.epitaph}"
              </p>
            </div>

            {/* Description */}
            <p className="mb-6 text-sm leading-relaxed text-gray-400 sm:text-base">
              {project.description}
            </p>

            {/* Technologies - Dark Arts */}
            <div className="mb-6">
              <h4 className="font-creepster mb-3 text-base text-[#4B0082] sm:text-lg">
                🔮 Dark Arts Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-[#4B0082]/50 bg-[#4B0082]/10 px-2 py-1 text-xs text-[#E8E4D9] sm:px-3 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Warning */}
            <div className="mb-6 rounded bg-[#8B0000]/10 p-2 text-center">
              <p className="text-[10px] text-[#8B0000] sm:text-xs">
                ⚠️ Interacting with this project may cause unexpected side effects
              </p>
            </div>

            {/* Links */}
            <div className="flex gap-3 sm:gap-4">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="spooky-btn flex-1 py-2 text-center text-xs sm:py-3 sm:text-sm"
              >
                👁️ View Live
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded border border-[#2D2D2D] bg-transparent px-3 py-2 text-center text-xs text-[#E8E4D9] transition-all hover:border-[#4B0082] hover:bg-[#4B0082]/10 sm:px-4 sm:py-3 sm:text-sm"
              >
                📜 Source Code
              </a>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-[#2D2D2D] text-lg text-gray-500 transition-all hover:border-[#8B0000] hover:text-[#8B0000] sm:right-4 sm:top-4"
            aria-label="Close modal"
          >
            ×
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
