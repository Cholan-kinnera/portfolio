import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { soundEngine } from './SoundEngine';

interface SoundContextType {
  isUnlocked: boolean;
  isMuted: boolean;
  toggleMute: () => void;
  unlockAudio: () => Promise<boolean>;
  playHover: () => void;
  playChapter: () => void;
  playClick: () => void;
  playCRLabs: () => void;
  playPipelineStep: (step: number) => void;
  playResolution: () => void;
}

const SoundContext = createContext<SoundContextType | null>(null);

export const SoundProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => soundEngine.getMuted());

  useEffect(() => {
    setIsUnlocked(soundEngine.getUnlocked());
  }, []);

  const toggleMute = useCallback(() => {
    const nextState = !isMuted;
    soundEngine.setMuted(nextState);
    setIsMuted(nextState);
  }, [isMuted]);

  const unlockAudio = useCallback(async () => {
    const success = await soundEngine.unlock();
    if (success) {
      setIsUnlocked(true);
    }
    return success;
  }, []);

  const playHover = useCallback(() => {
    soundEngine.playHoverTone();
  }, []);

  const playChapter = useCallback(() => {
    soundEngine.playCRLabsTransition();
  }, []);

  const playClick = useCallback(() => {
    soundEngine.playClickTone();
  }, []);

  const playCRLabs = useCallback(() => {
    soundEngine.playCRLabsTransition();
  }, []);

  const playPipelineStep = useCallback((step: number) => {
    soundEngine.playPipelineStep(step);
  }, []);

  const playResolution = useCallback(() => {
    soundEngine.playResolutionChord();
  }, []);

  return (
    <SoundContext.Provider
      value={{
        isUnlocked,
        isMuted,
        toggleMute,
        unlockAudio,
        playHover,
        playChapter,
        playClick,
        playCRLabs,
        playPipelineStep,
        playResolution,
      }}
    >
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = (): SoundContextType => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSound must be used within a SoundProvider');
  }
  return context;
};
