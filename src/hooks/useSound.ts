import { useCallback, useRef, useEffect } from 'react';
import { Howl } from 'howler';
import { useSpooky } from '../context/SpookyContext';

// Sound URLs (using free sound effects - replace with actual URLs in production)
const SOUNDS = {
  thunder: 'https://assets.mixkit.co/active_storage/sfx/2515/2515-preview.mp3',
  ghost: 'https://assets.mixkit.co/active_storage/sfx/2462/2462-preview.mp3',
  creak: 'https://assets.mixkit.co/active_storage/sfx/2461/2461-preview.mp3',
  whisper: 'https://assets.mixkit.co/active_storage/sfx/1028/1028-preview.mp3',
} as const;

type SoundName = keyof typeof SOUNDS;

export function useSound() {
  const { soundEnabled } = useSpooky();
  const soundsRef = useRef<Map<SoundName, Howl>>(new Map());

  useEffect(() => {
    // Preload sounds
    Object.entries(SOUNDS).forEach(([name, url]) => {
      const sound = new Howl({
        src: [url],
        volume: 0.3,
        preload: true,
      });
      soundsRef.current.set(name as SoundName, sound);
    });

    return () => {
      soundsRef.current.forEach((sound) => sound.unload());
      soundsRef.current.clear();
    };
  }, []);

  const play = useCallback(
    (name: SoundName) => {
      if (!soundEnabled) return;
      const sound = soundsRef.current.get(name);
      if (sound) {
        sound.play();
      }
    },
    [soundEnabled]
  );

  const stop = useCallback((name: SoundName) => {
    const sound = soundsRef.current.get(name);
    if (sound) {
      sound.stop();
    }
  }, []);

  return { play, stop };
}
