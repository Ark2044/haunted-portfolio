import { motion } from 'framer-motion';
import { useState } from 'react';

const LETTERS_ROW1 = 'ABCDEFGHIJKLM'.split('');
const LETTERS_ROW2 = 'NOPQRSTUVWXYZ'.split('');
const NUMBERS = '1234567890'.split('');

interface OuijaBoardProps {
  onSubmit?: () => void;
}

export function OuijaBoard({ onSubmit }: OuijaBoardProps) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [planchettePos, setPlanchettePos] = useState({ x: 50, y: 50 });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeField, setActiveField] = useState<string | null>(null);

  const movePlanchette = (letter: string) => {
    const allLetters = LETTERS_ROW1.join('') + LETTERS_ROW2.join('');
    const index = allLetters.indexOf(letter.toUpperCase());
    if (index !== -1) {
      if (index < 13) {
        setPlanchettePos({ x: 12 + index * 6, y: 38 });
      } else {
        setPlanchettePos({ x: 12 + (index - 13) * 6, y: 50 });
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (value.length > 0) {
      movePlanchette(value[value.length - 1]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setPlanchettePos({ x: 50, y: 82 });
    onSubmit?.();
  };

  return (
    <div className="relative mx-auto max-w-xl">
      {/* Ouija Board */}
      <div className="ouija-board relative overflow-hidden p-4 sm:p-6 md:p-8">
        {/* Header Decorations */}
        <div className="mb-3 flex justify-between sm:mb-4">
          <div className="text-lg sm:text-2xl">☽</div>
          <h3 className="font-nosifer text-lg text-[#E8E4D9] sm:text-xl md:text-2xl">OUIJA</h3>
          <div className="text-lg sm:text-2xl">☀</div>
        </div>

        {/* YES / NO */}
        <div className="mb-4 flex justify-between px-4 sm:mb-6 sm:px-8">
          <span className="font-creepster text-base text-[#E8E4D9] sm:text-lg md:text-xl">YES</span>
          <span className="font-creepster text-base text-[#E8E4D9] sm:text-lg md:text-xl">NO</span>
        </div>

        {/* Letters Row 1 */}
        <div className="mb-1 flex flex-wrap justify-center gap-0.5 sm:mb-2 sm:gap-1">
          {LETTERS_ROW1.map((letter) => (
            <span
              key={letter}
              className="font-creepster w-4 text-center text-sm text-[#E8E4D9] sm:w-5 sm:text-base md:w-6 md:text-lg"
            >
              {letter}
            </span>
          ))}
        </div>
        
        {/* Letters Row 2 */}
        <div className="mb-3 flex flex-wrap justify-center gap-0.5 sm:mb-4 sm:gap-1">
          {LETTERS_ROW2.map((letter) => (
            <span
              key={letter}
              className="font-creepster w-4 text-center text-sm text-[#E8E4D9] sm:w-5 sm:text-base md:w-6 md:text-lg"
            >
              {letter}
            </span>
          ))}
        </div>

        {/* Numbers */}
        <div className="mb-4 flex justify-center gap-1 sm:mb-6 sm:gap-2">
          {NUMBERS.map((num) => (
            <span
              key={num}
              className="font-creepster text-sm text-[#E8E4D9] sm:text-base md:text-lg"
            >
              {num}
            </span>
          ))}
        </div>

        {/* GOODBYE */}
        <div className="text-center">
          <span className="font-nosifer text-base tracking-widest text-[#E8E4D9] sm:text-lg md:text-xl">
            GOODBYE
          </span>
        </div>

        {/* Planchette */}
        <motion.div
          className="pointer-events-none absolute"
          animate={{ left: `${planchettePos.x}%`, top: `${planchettePos.y}%` }}
          transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <svg width="40" height="55" viewBox="0 0 60 80" className="sm:h-[70px] sm:w-[50px] md:h-[80px] md:w-[60px]">
            <path
              d="M30 5 L55 70 Q30 80 5 70 Z"
              fill="rgba(139, 69, 19, 0.9)"
              stroke="#2d1810"
              strokeWidth="2"
            />
            <circle cx="30" cy="40" r="10" fill="transparent" stroke="#E8E4D9" strokeWidth="2" />
            <circle cx="30" cy="40" r="6" fill="rgba(255,255,255,0.1)" />
          </svg>
        </motion.div>
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
        <div>
          <input
            type="text"
            placeholder="Your Name (The Summoner)"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            onFocus={() => setActiveField('name')}
            onBlur={() => setActiveField(null)}
            className={`w-full rounded border-2 bg-[#1a1a1a] px-3 py-2.5 text-sm text-[#E8E4D9] transition-all placeholder:text-gray-600 focus:outline-none sm:px-4 sm:py-3 sm:text-base ${
              activeField === 'name'
                ? 'border-[#00FF41] shadow-[0_0_15px_rgba(0,255,65,0.3)]'
                : 'border-[#2D2D2D]'
            }`}
            required
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Your Email (Spirit Contact)"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            onFocus={() => setActiveField('email')}
            onBlur={() => setActiveField(null)}
            className={`w-full rounded border-2 bg-[#1a1a1a] px-3 py-2.5 text-sm text-[#E8E4D9] transition-all placeholder:text-gray-600 focus:outline-none sm:px-4 sm:py-3 sm:text-base ${
              activeField === 'email'
                ? 'border-[#00FF41] shadow-[0_0_15px_rgba(0,255,65,0.3)]'
                : 'border-[#2D2D2D]'
            }`}
            required
          />
        </div>
        <div>
          <textarea
            placeholder="Your Message (Speak to the Beyond)"
            value={formData.message}
            onChange={(e) => handleInputChange('message', e.target.value)}
            onFocus={() => setActiveField('message')}
            onBlur={() => setActiveField(null)}
            rows={3}
            className={`w-full resize-none rounded border-2 bg-[#1a1a1a] px-3 py-2.5 text-sm text-[#E8E4D9] transition-all placeholder:text-gray-600 focus:outline-none sm:px-4 sm:py-3 sm:text-base ${
              activeField === 'message'
                ? 'border-[#00FF41] shadow-[0_0_15px_rgba(0,255,65,0.3)]'
                : 'border-[#2D2D2D]'
            }`}
            required
          />
        </div>
        <motion.button
          type="submit"
          className="spooky-btn w-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={isSubmitted}
        >
          {isSubmitted ? '✓ Spirit Contacted' : 'Summon Response'}
        </motion.button>
      </form>

      {/* Success Message */}
      {isSubmitted && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-center sm:mt-6"
        >
          <p className="font-creepster text-lg text-[#00FF41] sm:text-xl">
            The spirits have received your message...
          </p>
          <p className="mt-2 text-xs text-gray-400 sm:text-sm">
            They will respond when the veil is thin.
          </p>
        </motion.div>
      )}
    </div>
  );
}
