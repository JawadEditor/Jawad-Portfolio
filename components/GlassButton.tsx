
import React from 'react';
import { motion } from 'framer-motion';

// Fix: Omit standard HTML animation and drag event handlers that conflict with framer-motion's internal definitions for those properties.
interface GlassButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onAnimationEnd' | 'onAnimationIteration' | 'onDrag' | 'onDragEnd' | 'onDragEnter' | 'onDragExit' | 'onDragLeave' | 'onDragOver' | 'onDragStart'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const GlassButton: React.FC<GlassButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  className = '', 
  type = 'button',
  ...props 
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      type={type}
      className={`
        relative px-8 py-4 rounded-full font-medium transition-all duration-500 overflow-hidden liquid-ripple
        ${variant === 'primary' 
          ? 'bg-white text-black shadow-[0_10px_30px_rgba(255,255,255,0.1)] hover:shadow-[0_20px_50px_rgba(255,255,255,0.3)]' 
          : 'glass text-white border border-white/20 hover:border-cyan-400/50 hover:bg-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_50px_rgba(34,211,238,0.2)]'}
        ${className}
      `}
      {...props}
    >
      <div className="relative z-10 flex items-center gap-3">
        {children}
      </div>
      
      {/* Liquid Glow Overlay */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        initial={false}
      />
      
      {/* Secondary Pulse Glow */}
      <motion.div
        className="absolute -inset-1 bg-gradient-to-r from-cyan-400/0 via-cyan-400/20 to-purple-500/0 blur-xl opacity-0 hover:opacity-100 transition-opacity duration-700 pointer-events-none"
      />
    </motion.button>
  );
};

export default GlassButton;
