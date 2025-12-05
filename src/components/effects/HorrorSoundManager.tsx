import { useEffect, useRef } from 'react';
import { Howl, Howler } from 'howler';
import { useSpooky } from '../../context/SpookyContext';

// Free horror sound effects - all from Mixkit and Pixabay (royalty-free)
const SOUNDS = {
  // Ambient horror drone
  ambient: 'https://assets.mixkit.co/active_storage/sfx/212/212-preview.mp3',
  // Creepy whispers
  whisper: 'https://assets.mixkit.co/active_storage/sfx/2817/2817-preview.mp3',
  // Heartbeat
  heartbeat: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
  // Door creak
  creak: 'https://assets.mixkit.co/active_storage/sfx/2461/2461-preview.mp3',
  // Thunder
  thunder: 'https://assets.mixkit.co/active_storage/sfx/1282/1282-preview.mp3',
  // Horror sting
  sting: 'https://assets.mixkit.co/active_storage/sfx/2797/2797-preview.mp3',
  // Eerie wind
  wind: 'https://assets.mixkit.co/active_storage/sfx/2462/2462-preview.mp3',
  // Scary laugh
  laugh: 'https://assets.mixkit.co/active_storage/sfx/2815/2815-preview.mp3',
  // Ghost moan
  ghost: 'https://assets.mixkit.co/active_storage/sfx/2816/2816-preview.mp3',
  // Clock ticking (tension)
  tick: 'https://assets.mixkit.co/active_storage/sfx/2017/2017-preview.mp3',
};

export function HorrorSoundManager() {
  const { soundEnabled } = useSpooky();
  const soundsRef = useRef<Map<string, Howl>>(new Map());
  const ambientRef = useRef<Howl | null>(null);
  const heartbeatRef = useRef<Howl | null>(null);

  // Initialize all sounds
  useEffect(() => {
    // Set global volume
    Howler.volume(0.5);

    // Create all sound instances
    Object.entries(SOUNDS).forEach(([name, url]) => {
      const isLooping = name === 'ambient' || name === 'heartbeat' || name === 'wind';
      const volume = name === 'ambient' ? 0.2 : name === 'heartbeat' ? 0.15 : 0.3;
      
      const sound = new Howl({
        src: [url],
        volume,
        loop: isLooping,
        preload: true,
        html5: true, // Better for longer sounds
      });
      
      soundsRef.current.set(name, sound);
    });

    return () => {
      soundsRef.current.forEach((sound) => {
        sound.stop();
        sound.unload();
      });
      soundsRef.current.clear();
    };
  }, []);

  // Handle ambient sounds when sound is enabled/disabled
  useEffect(() => {
    const ambient = soundsRef.current.get('ambient');
    const heartbeat = soundsRef.current.get('heartbeat');
    const wind = soundsRef.current.get('wind');

    if (soundEnabled) {
      // Start ambient sounds
      if (ambient && !ambient.playing()) {
        ambient.play();
        ambientRef.current = ambient;
      }
      
      // Start subtle heartbeat after delay
      setTimeout(() => {
        if (heartbeat && soundEnabled && !heartbeat.playing()) {
          heartbeat.volume(0.1);
          heartbeat.play();
          heartbeatRef.current = heartbeat;
        }
      }, 5000);

      // Occasional wind
      setTimeout(() => {
        if (wind && soundEnabled) {
          wind.volume(0.15);
          wind.play();
        }
      }, 10000);

    } else {
      // Stop all sounds
      soundsRef.current.forEach((sound) => sound.stop());
    }
  }, [soundEnabled]);

  // Random scary sounds
  useEffect(() => {
    if (!soundEnabled) return;

    const playRandomSound = () => {
      const randomSounds = ['whisper', 'creak', 'ghost', 'laugh', 'sting'];
      const randomSound = randomSounds[Math.floor(Math.random() * randomSounds.length)];
      const sound = soundsRef.current.get(randomSound);
      
      if (sound) {
        // Random volume for variety
        sound.volume(0.1 + Math.random() * 0.2);
        sound.play();
      }
    };

    // Play random sound every 20-40 seconds
    const interval = setInterval(() => {
      if (Math.random() > 0.5) {
        playRandomSound();
      }
    }, 20000 + Math.random() * 20000);

    // Also play thunder occasionally
    const thunderInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        const thunder = soundsRef.current.get('thunder');
        if (thunder) {
          thunder.volume(0.3 + Math.random() * 0.2);
          thunder.play();
        }
      }
    }, 30000 + Math.random() * 30000);

    return () => {
      clearInterval(interval);
      clearInterval(thunderInterval);
    };
  }, [soundEnabled]);

  // Play sound on scroll (subtle creaks)
  useEffect(() => {
    if (!soundEnabled) return;

    let lastScrollY = window.scrollY;
    let scrollTimeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const scrollDelta = Math.abs(window.scrollY - lastScrollY);
        if (scrollDelta > 200 && Math.random() > 0.7) {
          const creak = soundsRef.current.get('creak');
          if (creak) {
            creak.volume(0.1);
            creak.play();
          }
        }
        lastScrollY = window.scrollY;
      }, 150);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [soundEnabled]);

  return null;
}

// Export hook for other components to play sounds
export function useHorrorSound() {
  const { soundEnabled } = useSpooky();
  
  const playSound = (soundName: keyof typeof SOUNDS, volume = 0.3) => {
    if (!soundEnabled) return;
    
    const sound = new Howl({
      src: [SOUNDS[soundName]],
      volume,
      html5: true,
    });
    sound.play();
  };

  return { playSound };
}
