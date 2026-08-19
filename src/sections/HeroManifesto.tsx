import React from 'react';
import { motion } from 'framer-motion';
import { portfolioIdentity } from '../data/portfolioData';
import { useCursor } from '../context/CursorContext';
import { useSound } from '../audio/SoundContext';
import { ArrowDown } from 'lucide-react';

interface HeroManifestoProps {
  scrollProgress: number;
}

export const HeroManifesto: React.FC<HeroManifestoProps> = () => {
  const { setCursorMode, resetCursor } = useCursor();
  const { playHover, playClick } = useSound();

  const handleScrollToWork = () => {
    playClick();
    const crlabsEl = document.getElementById('crlabs-section');
    if (crlabsEl) {
      crlabsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] w-full flex flex-col justify-between pt-28 sm:pt-36 pb-16 px-6 sm:px-12 md:px-20 max-w-7xl mx-auto">
      {/* Top Editorial Metadata Line */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between border-b border-white/5 pb-6 text-[11px] font-mono-tech uppercase tracking-[0.2em] text-neutral-400"
      >
        <div className="flex items-center gap-2">
          <span>{portfolioIdentity.name}</span>
          <span className="text-neutral-700">/</span>
          <span>{portfolioIdentity.year}</span>
        </div>

        <div className="flex items-center gap-2 text-neutral-300">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          <span>{portfolioIdentity.positioning}</span>
        </div>
      </motion.div>

      {/* Main Confident Hero Typography */}
      <div className="my-auto py-12 sm:py-20 space-y-8 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          onMouseEnter={() => {
            playHover();
            setCursorMode('explore', 'CHOLAN');
          }}
          onMouseLeave={resetCursor}
          className="space-y-4"
        >
          <span className="text-xs font-mono-tech tracking-[0.3em] text-neutral-400 uppercase">
            {portfolioIdentity.founderRole}
          </span>

          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-heading font-extrabold tracking-tight text-white leading-[1.02] uppercase">
            I BUILD WHAT<br />COMES NEXT.
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-4 items-start"
        >
          <div className="md:col-span-8">
            <p className="text-base sm:text-xl font-sans-editorial text-neutral-300 font-normal leading-relaxed">
              AI-focused full stack developer and founder exploring autonomous developer platforms, intelligent CI/CD systems, and cloud architecture.
            </p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <button
              onClick={handleScrollToWork}
              onMouseEnter={() => {
                playHover();
                setCursorMode('pointer', 'EXPLORE');
              }}
              onMouseLeave={resetCursor}
              className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-neutral-400 hover:text-white transition-colors cursor-pointer py-2"
            >
              <span>EXPLORE WORK</span>
              <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Minimal Marker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex items-center justify-between text-[10px] font-mono-tech uppercase tracking-[0.25em] text-neutral-400 pt-6 border-t border-white/5"
      >
        <span>SCROLL TO PROGRESS</span>
        <span>01 / INTRODUCTION</span>
      </motion.div>
    </section>
  );
};
