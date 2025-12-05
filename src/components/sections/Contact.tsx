import { motion } from 'framer-motion';
import { useState } from 'react';
import { OuijaBoard } from '../ui/OuijaBoard';
import { GlitchText } from '../effects/GlitchText';
import { bio } from '../../data/portfolio';

export function Contact() {
  const [ritualComplete, setRitualComplete] = useState(false);

  return (
    <section id="contact" className="relative min-h-screen bg-[#050505] px-4 py-16 sm:py-20">
      {/* Pentagram Background */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.svg 
          width="100%" 
          height="100%" 
          viewBox="0 0 100 100" 
          className="max-h-[500px] max-w-[500px] opacity-[0.03] sm:max-h-[600px] sm:max-w-[600px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
        >
          <circle cx="50" cy="50" r="45" stroke="#8B0000" strokeWidth="0.5" fill="none" />
          <path
            d="M50 5 L61.8 38.2 L97.5 38.2 L68.9 61.8 L80.9 95 L50 73.6 L19.1 95 L31.1 61.8 L2.5 38.2 L38.2 38.2 Z"
            stroke="#8B0000"
            strokeWidth="0.5"
            fill="none"
          />
          {/* Inner circle */}
          <circle cx="50" cy="50" r="25" stroke="#8B0000" strokeWidth="0.3" fill="none" />
          {/* Runes */}
          <text x="50" y="52" textAnchor="middle" fill="#8B0000" fontSize="4" opacity="0.5">
            ᚠᚢᚦᚨᚱᚲ
          </text>
        </motion.svg>
      </div>

      {/* Candles around the ritual */}
      <div className="absolute inset-0 hidden items-center justify-center lg:flex">
        {[0, 72, 144, 216, 288].map((angle, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              transform: `rotate(${angle}deg) translateY(-250px)`,
            }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          >
            <span className="text-2xl">🕯️</span>
          </motion.div>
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
          <span className="font-creepster text-sm tracking-widest text-[#00FF41] sm:text-base">
            PERFORM THE RITUAL
          </span>
          <h2 className="font-nosifer mt-2 text-3xl text-[#E8E4D9] sm:text-4xl md:text-5xl">
            <GlitchText text="Summon Me" glitchIntensity="medium" />
          </h2>
          <p className="mt-3 text-sm text-gray-600">
            Use the ancient board to send your message across the veil
          </p>
          <p className="mt-1 text-xs text-[#4B0082]/80">
            The spirits are listening...
          </p>
        </motion.div>

        {/* Ouija Board Contact Form */}
        <OuijaBoard onSubmit={() => setRitualComplete(true)} />

        {/* Ritual Complete Message */}
        {ritualComplete && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8 text-center"
          >
            <p className="font-nosifer text-lg text-[#00FF41]">
              THE RITUAL IS COMPLETE
            </p>
            <p className="mt-2 text-sm text-gray-500">
              I have received your message from beyond...
            </p>
          </motion.div>
        )}

        {/* Social Links - Ritual Symbols */}
        <motion.div
          className="mt-12 sm:mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="mb-6 text-center font-creepster text-sm text-gray-600">
            Or find me in other realms...
          </p>
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            <SocialLink
              href={bio.github}
              icon="👻"
              label="GitHub"
              description="Where my code haunts"
            />
            <SocialLink
              href={bio.linkedin}
              icon="🔮"
              label="LinkedIn"
              description="Professional séances"
            />
            <SocialLink
              href={`mailto:${bio.email}`}
              icon="📜"
              label="Email"
              description="Ancient scrolls"
            />
          </div>
        </motion.div>

        {/* Warning */}
        <motion.p
          className="mt-12 text-center text-xs text-[#8B0000]/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          ⚠️ Response time: When the moon is full and the code compiles
        </motion.p>
      </div>
    </section>
  );
}

interface SocialLinkProps {
  href: string;
  icon: string;
  label: string;
  description: string;
}

function SocialLink({ href, icon, label, description }: SocialLinkProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center gap-2 text-gray-500 transition-colors hover:text-[#E8E4D9]"
      whileHover={{ scale: 1.1, y: -5 }}
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#2D2D2D] bg-[#0a0a0a] text-2xl transition-all group-hover:border-[#8B0000] group-hover:shadow-[0_0_20px_rgba(139,0,0,0.3)]">
        {icon}
      </div>
      <span className="font-creepster text-sm">{label}</span>
      <span className="text-[10px] text-gray-700">{description}</span>
    </motion.a>
  );
}
