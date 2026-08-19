import React from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Sparkles, Terminal, Briefcase } from 'lucide-react';
import { useSound } from '../audio/SoundContext';
import { useCursor } from '../context/CursorContext';

interface HUDNavigationProps {
  scrollProgress: number;
  onOpenAI?: () => void;
  onOpenTerminal?: () => void;
  onOpenRecruiter?: () => void;
}

export const HUDNavigation: React.FC<HUDNavigationProps> = ({
  scrollProgress,
  onOpenAI,
  onOpenTerminal,
  onOpenRecruiter,
}) => {
  const { isMuted, toggleMute, playHover, playClick } = useSound();
  const { setCursorMode, resetCursor } = useCursor();

  return (
    <>
      {/* Top Thin Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-white/5 z-40 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-indigo-300 transition-all duration-150 ease-out"
          style={{ width: `${Math.min(Math.max(scrollProgress * 100, 0), 100)}%` }}
        />
      </div>

      {/* Main Floating Glass HUD */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="fixed top-5 left-0 right-0 z-40 px-5 sm:px-10 flex items-center justify-between pointer-events-none"
      >
        {/* Left Mark */}
        <div
          onMouseEnter={() => {
            playHover();
            setCursorMode('pointer', 'HOME');
          }}
          onMouseLeave={resetCursor}
          onClick={() => {
            playClick();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="pointer-events-auto flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-2 h-2 bg-indigo-500 rounded-full group-hover:scale-125 transition-transform" />
          <div className="flex flex-col">
            <span className="text-xs font-syne font-bold tracking-widest text-neutral-200 uppercase">
              CHOLAN
            </span>
            <span className="text-[9px] font-mono-tech tracking-wider text-neutral-500 group-hover:text-indigo-400 transition-colors">
              CRLABS AI
            </span>
          </div>
        </div>

        {/* Right HUD Controls */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
          {/* Recruiter Mode Trigger */}
          {onOpenRecruiter && (
            <button
              onClick={() => {
                playClick();
                onOpenRecruiter();
              }}
              onMouseEnter={() => {
                playHover();
                setCursorMode('pointer', 'RECRUITER');
              }}
              onMouseLeave={resetCursor}
              className="glass-panel text-neutral-300 hover:text-white px-3 py-1.5 rounded-full text-[10px] font-mono-tech tracking-wider uppercase flex items-center gap-1.5 hover:border-indigo-500/40 transition-all cursor-pointer"
            >
              <Briefcase className="w-3 h-3 text-indigo-400" />
              <span className="hidden sm:inline">RECRUITER</span>
            </button>
          )}

          {/* Terminal Mode Trigger */}
          {onOpenTerminal && (
            <button
              onClick={() => {
                playClick();
                onOpenTerminal();
              }}
              onMouseEnter={() => {
                playHover();
                setCursorMode('pointer', 'CLI');
              }}
              onMouseLeave={resetCursor}
              className="glass-panel text-neutral-300 hover:text-white px-3 py-1.5 rounded-full text-[10px] font-mono-tech tracking-wider uppercase flex items-center gap-1.5 hover:border-indigo-500/40 transition-all cursor-pointer"
            >
              <Terminal className="w-3 h-3 text-indigo-400" />
              <span className="hidden sm:inline">CLI</span>
            </button>
          )}

          {/* AI Assistant Trigger */}
          {onOpenAI && (
            <button
              onClick={() => {
                playClick();
                onOpenAI();
              }}
              onMouseEnter={() => {
                playHover();
                setCursorMode('pointer', 'AI');
              }}
              onMouseLeave={resetCursor}
              className="glass-panel bg-indigo-950/40 border-indigo-500/30 text-indigo-200 hover:text-white px-3.5 py-1.5 rounded-full text-[10px] font-mono-tech tracking-wider uppercase flex items-center gap-1.5 hover:border-indigo-400 transition-all cursor-pointer shadow-lg shadow-indigo-950/50"
            >
              <Sparkles className="w-3 h-3 text-indigo-300 animate-pulse" />
              <span>✦ ASK CHOLAN</span>
            </button>
          )}

          {/* Audio Toggle */}
          <button
            onClick={() => {
              playClick();
              toggleMute();
            }}
            onMouseEnter={() => {
              playHover();
              setCursorMode('pointer', isMuted ? 'UNMUTE' : 'MUTE');
            }}
            onMouseLeave={resetCursor}
            className="glass-panel text-neutral-400 hover:text-neutral-200 p-2 sm:px-3 sm:py-1.5 rounded-full text-[10px] font-mono-tech tracking-wider uppercase flex items-center gap-1.5 hover:border-white/20 transition-all cursor-pointer"
            title={isMuted ? 'Sound Off' : 'Sound On'}
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-indigo-400" />
            )}
            <span className="hidden md:inline">
              {isMuted ? 'SOUND OFF' : 'SOUND ON'}
            </span>
          </button>
        </div>
      </motion.header>
    </>
  );
};
