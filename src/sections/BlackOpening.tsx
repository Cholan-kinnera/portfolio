import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSound } from '../audio/SoundContext';
import { useCursor } from '../context/CursorContext';

interface BlackOpeningProps {
  onComplete: () => void;
}

export const BlackOpening: React.FC<BlackOpeningProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'idle' | 'initializing' | 'complete'>('idle');
  const { unlockAudio } = useSound();
  const { setCursorMode, resetCursor } = useCursor();

  useEffect(() => {
    const handleInteraction = async () => {
      if (phase !== 'idle') return;

      setPhase('initializing');
      await unlockAudio();

      setTimeout(() => {
        setPhase('complete');
        onComplete();
      }, 1600);
    };

    const handlePointerDown = () => handleInteraction();
    const handleWheel = () => handleInteraction();
    const handleKeyDown = () => handleInteraction();
    const handleTouchStart = () => handleInteraction();

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, [phase, unlockAudio, onComplete]);

  if (phase === 'complete') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="black-opening-overlay"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setCursorMode('interact', 'ENTER')}
        onMouseLeave={resetCursor}
        className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-between p-8 sm:p-14 cursor-pointer select-none"
      >
        {/* Top Minimal Identity Mark */}
        <div className="w-full flex justify-between items-center text-[11px] tracking-[0.25em] text-neutral-500 font-mono-tech uppercase">
          <span>PORTFOLIO</span>
          <span>CHOLAN KINNERA / 2026</span>
        </div>

        {/* Center Transition Status */}
        <div className="flex flex-col items-center justify-center space-y-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="space-y-3"
          >
            <h1 className="text-2xl sm:text-3xl tracking-[0.3em] font-syne font-light text-neutral-200 uppercase">
              CHOLAN KINNERA
            </h1>
            <p className="text-xs tracking-[0.2em] font-mono-tech text-neutral-500 uppercase">
              AI × FULL STACK × CLOUD
            </p>
          </motion.div>

          <div className="h-8 flex items-center justify-center">
            {phase === 'idle' ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="text-[11px] tracking-[0.25em] font-mono-tech text-neutral-500 uppercase flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                [ CLICK OR SCROLL TO ENTER ]
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs tracking-[0.3em] font-mono-tech text-indigo-400 uppercase flex items-center gap-2"
              >
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  className="inline-block w-2.5 h-2.5 border-t border-indigo-400 rounded-full"
                />
                INITIALIZING SYSTEM
              </motion.div>
            )}
          </div>
        </div>

        {/* Bottom Coordinates & Architecture Status */}
        <div className="w-full flex justify-between items-center text-[10px] tracking-[0.2em] text-neutral-600 font-mono-tech uppercase">
          <span>FOUNDER — CRLABS AI</span>
          <span>AUDIO READY</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
