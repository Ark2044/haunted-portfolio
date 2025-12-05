import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface GlitchTextProps {
  text: string;
  className?: string;
  glitchIntensity?: 'low' | 'medium' | 'high';
}

const CREEPY_CHARS = '̷̸̵̶̴̡̢̧̨̛̖̗̘̙̜̝̞̟̠̣̤̥̦̩̪̫̬̭̮̯̰̱̲̳̹̺̻̼͇͈͉͍͎̀́̂̃̄̅̆̇̈̉̊̋̌̍̎̏̐̑̒̓̔̽̾̿̀́͂̓̈́͆͊͋͌̕̚ͅ͏͓͔͕͖͙͚͐͑͒͗͛ͣͤͥͦͧͨͩͪͫͬͭͮͯ͘͜͟͢͝͞͠͡';

export function GlitchText({ text, className = '', glitchIntensity = 'medium' }: GlitchTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);

  const intensityConfig = {
    low: { interval: 5000, duration: 100, probability: 0.3 },
    medium: { interval: 3000, duration: 200, probability: 0.5 },
    high: { interval: 1500, duration: 300, probability: 0.7 },
  };

  const config = intensityConfig[glitchIntensity];

  useEffect(() => {
    const glitch = () => {
      if (Math.random() < config.probability) {
        setIsGlitching(true);
        
        // Create glitched text
        const glitchedText = text.split('').map(char => {
          if (Math.random() > 0.7) {
            const zalgo = CREEPY_CHARS[Math.floor(Math.random() * CREEPY_CHARS.length)];
            return char + zalgo;
          }
          return char;
        }).join('');
        
        setDisplayText(glitchedText);
        
        setTimeout(() => {
          setDisplayText(text);
          setIsGlitching(false);
        }, config.duration);
      }
    };

    const interval = setInterval(glitch, config.interval);
    return () => clearInterval(interval);
  }, [text, config]);

  return (
    <motion.span
      className={`relative inline-block ${className}`}
      animate={isGlitching ? {
        x: [0, -2, 2, -1, 1, 0],
        textShadow: [
          '0 0 0 transparent',
          '-2px 0 #ff0000, 2px 0 #00ffff',
          '2px 0 #ff0000, -2px 0 #00ffff',
          '0 0 0 transparent',
        ],
      } : {}}
      transition={{ duration: 0.1 }}
    >
      {displayText}
      
      {/* Glitch layers */}
      {isGlitching && (
        <>
          <motion.span
            className="absolute left-0 top-0 text-[#ff0000] opacity-70"
            style={{ clipPath: 'inset(10% 0 60% 0)' }}
            animate={{ x: [-2, 2, -2] }}
            transition={{ duration: 0.1, repeat: 2 }}
          >
            {text}
          </motion.span>
          <motion.span
            className="absolute left-0 top-0 text-[#00ffff] opacity-70"
            style={{ clipPath: 'inset(60% 0 10% 0)' }}
            animate={{ x: [2, -2, 2] }}
            transition={{ duration: 0.1, repeat: 2 }}
          >
            {text}
          </motion.span>
        </>
      )}
    </motion.span>
  );
}
