import React, { useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'motion/react';

const CustomCursor: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  // Instant values for the main crosshair to match actual cursor speed
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Spring values for the trailing ring to keep a subtle high-tech feel
  const springConfig = { damping: 30, stiffness: 400 }; // Much more responsive than before
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('button') !== null ||
        target.closest('a') !== null
      );
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Main Crosshair (Instant Response) */}
      <motion.div
        className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[9999] flex items-center justify-center"
        style={{ x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%' }}
      >
        <div className="relative w-full h-full">
          {/* Crosshair lines - Brighter with glow */}
          <div className="absolute top-0 left-1/2 w-[2px] h-3 bg-white shadow-[0_0_10px_#06b6d4] -translate-x-1/2" />
          <div className="absolute bottom-0 left-1/2 w-[2px] h-3 bg-white shadow-[0_0_10px_#06b6d4] -translate-x-1/2" />
          <div className="absolute left-0 top-1/2 w-3 h-[2px] bg-white shadow-[0_0_10px_#06b6d4] -translate-y-1/2" />
          <div className="absolute right-0 top-1/2 w-3 h-[2px] bg-white shadow-[0_0_10px_#06b6d4] -translate-y-1/2" />
          
          {/* Center dot - White core for maximum visibility */}
          <motion.div 
            animate={{ scale: isPointer ? 1.8 : 1 }}
            className="absolute top-1/2 left-1/2 w-2 h-2 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_#06b6d4,0_0_5px_#fff]" 
          />
        </div>
      </motion.div>

      {/* Trailing Ring - More opaque */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 border-2 border-white/40 rounded-full pointer-events-none z-[9998]"
        style={{ 
          x: ringX, 
          y: ringY, 
          translateX: '-50%', 
          translateY: '-50%',
        }}
        animate={{
          scale: isPointer ? 1.4 : 1,
          borderColor: isPointer ? 'rgba(6, 182, 212, 0.8)' : 'rgba(255, 255, 255, 0.3)',
          borderWidth: isPointer ? 3 : 2
        }}
      />

      {/* Coordinate Display (Instant Response) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9997] ml-6 mt-6 font-mono text-[8px] text-cyber-accent/40 uppercase tracking-widest"
        style={{ x: cursorX, y: cursorY }}
      >
        X:{Math.round(mousePos.x)} Y:{Math.round(mousePos.y)}
      </motion.div>
    </>
  );
};

export default CustomCursor;
