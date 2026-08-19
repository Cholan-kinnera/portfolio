import React, { useState, useEffect, useCallback } from 'react';
import { SoundProvider } from './audio/SoundContext';
import { CursorProvider } from './context/CursorContext';
import { CustomCursor } from './components/CustomCursor';
import { Scene3D } from './3d/Scene3D';
import { HUDNavigation } from './components/HUDNavigation';
import { BlackOpening } from './sections/BlackOpening';
import { HeroManifesto } from './sections/HeroManifesto';
import { CRLabsAkesis } from './sections/CRLabsAkesis';

export const AppContent: React.FC = () => {
  const [isIntroComplete, setIsIntroComplete] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mouse, setMouse] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Smooth mouse tracking for 3D and interactive layers
  const handleMouseMove = useCallback((e: MouseEvent) => {
    const normX = (e.clientX / window.innerWidth - 0.5) * 2;
    const normY = -(e.clientY / window.innerHeight - 0.5) * 2;
    setMouse({ x: normX, y: normY });
  }, []);

  // Scroll progress calculation
  const handleScroll = useCallback(() => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = window.scrollY / totalHeight;
      setScrollProgress(progress);
    }
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [handleMouseMove, handleScroll]);

  return (
    <div className="relative min-h-screen bg-black text-[#F5F5F5] selection:bg-indigo-500/30 selection:text-white">
      {/* Custom Precision Cursor */}
      <CustomCursor />

      {/* Persistent 3D Three.js Canvas */}
      <Scene3D
        scrollProgress={scrollProgress}
        mouse={mouse}
        isIntroComplete={isIntroComplete}
      />

      {/* Prologue Black Opening */}
      <BlackOpening onComplete={() => setIsIntroComplete(true)} />

      {/* Floating HUD Navigation */}
      {isIntroComplete && (
        <HUDNavigation scrollProgress={scrollProgress} />
      )}

      {/* Main Content Stream */}
      {isIntroComplete && (
        <main className="relative z-10 w-full overflow-hidden">
          <HeroManifesto scrollProgress={scrollProgress} />
          <CRLabsAkesis />
        </main>
      )}
    </div>
  );
};

export function App() {
  return (
    <SoundProvider>
      <CursorProvider>
        <AppContent />
      </CursorProvider>
    </SoundProvider>
  );
}

export default App;
