import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

export const CustomCursor: React.FC = () => {
  const { mode, text } = useCursor();
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const rawMouseX = useMotionValue(-100);
  const rawMouseY = useMotionValue(-100);

  const springConfig = { damping: 30, stiffness: 320, mass: 0.4 };
  const smoothX = useSpring(rawMouseX, springConfig);
  const smoothY = useSpring(rawMouseY, springConfig);

  useEffect(() => {
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;
    setIsTouchDevice(isTouch);

    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      rawMouseX.set(e.clientX);
      rawMouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible, rawMouseX, rawMouseY]);

  if (isTouchDevice || mode === 'hidden' || !isVisible) {
    return null;
  }

  const isExpanded = mode !== 'default';

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Central Precision Dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white/90 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
        style={{
          x: rawMouseX,
          y: rawMouseY,
        }}
        animate={{
          scale: isExpanded ? 0 : 1,
          opacity: isExpanded ? 0 : 1,
        }}
        transition={{ duration: 0.15 }}
      />

      {/* Inertia-based Outer Ring & Context Label */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none flex items-center justify-center -translate-x-1/2 -translate-y-1/2 border"
        style={{
          x: smoothX,
          y: smoothY,
        }}
        animate={{
          width: isExpanded ? 90 : 26,
          height: isExpanded ? 90 : 26,
          borderColor: isExpanded ? 'rgba(255, 255, 255, 0.35)' : 'rgba(255, 255, 255, 0.15)',
          backgroundColor: isExpanded ? 'rgba(5, 5, 5, 0.85)' : 'rgba(255, 255, 255, 0.01)',
          backdropFilter: isExpanded ? 'blur(10px)' : 'none',
        }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
      >
        {isExpanded && (
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="text-[9px] tracking-[0.25em] uppercase font-mono-tech text-neutral-300 font-medium select-none px-2 text-center"
          >
            {text || mode}
          </motion.span>
        )}
      </motion.div>
    </div>
  );
};
