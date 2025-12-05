import { motion } from 'framer-motion';
import { useState } from 'react';
import { Tombstone } from '../ui/Tombstone';
import { ProjectModal } from '../ui/ProjectModal';
import { GlitchText } from '../effects/GlitchText';
import { projects } from '../../data/portfolio';
import type { Project } from '../../data/portfolio';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#050505] via-[#0a0a15] to-[#050505] px-4 py-16 sm:py-20">
      {/* Fog at ground level */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#1a1a2e]/60 to-transparent" />
      
      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#1a0a0a] to-transparent" />

      {/* Grass/Dead plants */}
      <div className="absolute bottom-0 left-0 right-0 hidden justify-around sm:flex">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="h-6 w-0.5 origin-bottom rounded-t-full bg-[#2a1a1a] md:h-8"
            animate={{ rotate: [-3, 3, -3] }}
            transition={{ duration: 2 + Math.random(), repeat: Infinity }}
          />
        ))}
      </div>

      <div className="container relative z-10">
        {/* Section Title */}
        <motion.div
          className="mb-12 text-center sm:mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="font-creepster text-sm tracking-widest text-[#8B0000] sm:text-base">
            CREATIONS THAT REFUSE TO DIE
          </span>
          <h2 className="font-nosifer mt-2 text-3xl text-[#E8E4D9] sm:text-4xl md:text-5xl">
            <GlitchText text="The Graveyard" glitchIntensity="low" />
          </h2>
          <p className="mt-3 text-sm text-gray-600">
            Each tombstone marks a project. Click to unearth its secrets.
          </p>
          <p className="mt-1 text-xs text-[#8B0000]/60">
            ⚠️ Some things are better left buried...
          </p>
        </motion.div>

        {/* Tombstones Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-6">
          {projects.map((project, index) => (
            <Tombstone
              key={project.id}
              project={project}
              index={index}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>

        {/* Decorative skulls */}
        <div className="mt-12 flex items-center justify-center gap-4 sm:mt-16">
          <motion.span
            className="text-2xl opacity-40 sm:text-3xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💀
          </motion.span>
          <span className="font-creepster text-xs text-gray-700 sm:text-sm">
            {projects.length} souls collected
          </span>
          <motion.span
            className="text-2xl opacity-40 sm:text-3xl"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            💀
          </motion.span>
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
