import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface SpookyContextType {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  jumpScaresEnabled: boolean;
  setJumpScaresEnabled: (enabled: boolean) => void;
  reducedMotion: boolean;
}

const SpookyContext = createContext<SpookyContextType | undefined>(undefined);

interface SpookyProviderProps {
  children: ReactNode;
}

export function SpookyProvider({ children }: SpookyProviderProps) {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [jumpScaresEnabled, setJumpScaresEnabled] = useState(false);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <SpookyContext.Provider
      value={{
        soundEnabled,
        setSoundEnabled,
        jumpScaresEnabled,
        setJumpScaresEnabled,
        reducedMotion,
      }}
    >
      {children}
    </SpookyContext.Provider>
  );
}

export function useSpooky() {
  const context = useContext(SpookyContext);
  if (context === undefined) {
    throw new Error('useSpooky must be used within a SpookyProvider');
  }
  return context;
}
