import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSpooky } from '../../context/SpookyContext';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { soundEnabled, setSoundEnabled } = useSpooky();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'The Séance', href: '#about' },
    { name: 'The Graveyard', href: '#projects' },
    { name: 'Contact Spirit', href: '#contact' },
  ];

  return (
    <motion.header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#0D0D0D]/95 backdrop-blur-sm' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <nav className="container flex items-center justify-between py-3 sm:py-4">
        {/* Logo */}
        <a href="#" className="font-nosifer text-lg text-[#8B0000] transition-all hover:text-glow-red sm:text-xl">
          👻 HP
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-6 md:flex lg:gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="font-creepster text-base text-[#E8E4D9] transition-all hover:text-[#FF6600] hover:text-glow-orange lg:text-lg"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Sound Toggle */}
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="text-lg transition-transform hover:scale-110 sm:text-xl"
            aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-xl text-[#E8E4D9] md:hidden sm:text-2xl"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden bg-[#0D0D0D]/95 backdrop-blur-sm md:hidden"
          >
            <ul className="container flex flex-col gap-4 py-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-creepster block text-lg text-[#E8E4D9] transition-all hover:text-[#FF6600] sm:text-xl"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
