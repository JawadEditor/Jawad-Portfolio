
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Cursor: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === 'pointer');
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden md:block">
      {/* Glow Halo */}
      <motion.div
        className="absolute w-24 h-24 rounded-full bg-cyan-400/20 blur-2xl"
        animate={{
          x: mousePos.x - 48,
          y: mousePos.y - 48,
          scale: isPointer ? 1.5 : 1,
        }}
        transition={{ type: 'spring', stiffness: 100, damping: 20, mass: 0.5 }}
      />
      
      {/* Core Dot */}
      <motion.div
        className="absolute w-3 h-3 rounded-full bg-white mix-blend-difference"
        animate={{
          x: mousePos.x - 6,
          y: mousePos.y - 6,
          scale: isPointer ? 2 : 1,
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 30, mass: 0.1 }}
      />
    </div>
  );
};

export default Cursor;
