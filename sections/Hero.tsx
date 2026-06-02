
import React, { useRef, useMemo } from 'react';
import { motion, useSpring, useMotionValue, useTransform } from 'framer-motion';
import GlassButton from '../components/GlassButton';

const InteractiveCharacter: React.FC<{ char: string; mouseX: any; mouseY: any; isGradient?: boolean }> = ({ char, mouseX, mouseY, isGradient }) => {
  const ref = useRef<HTMLSpanElement>(null);
  
  const springConfig = { stiffness: 450, damping: 25, mass: 0.2 };
  
  const scale = useSpring(1, springConfig);
  const translateY = useSpring(0, springConfig);
  const glowOpacity = useSpring(0, springConfig);

  React.useEffect(() => {
    const updateMotion = () => {
      if (!ref.current) return;
      
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distance = Math.sqrt(
        Math.pow(mouseX.get() - centerX, 2) + 
        Math.pow(mouseY.get() - centerY, 2)
      );

      const radius = 100;
      
      if (distance < radius) {
        const proximity = 1 - (distance / radius);
        const sharpProximity = Math.pow(proximity, 1.5);
        
        scale.set(1 + sharpProximity * 0.5);
        translateY.set(sharpProximity * -15);
        glowOpacity.set(sharpProximity);
      } else {
        scale.set(1);
        translateY.set(0);
        glowOpacity.set(0);
      }
    };

    const unsubscribeX = mouseX.on('change', updateMotion);
    const unsubscribeY = mouseY.on('change', updateMotion);

    return () => {
      unsubscribeX();
      unsubscribeY();
    };
  }, [mouseX, mouseY, scale, translateY, glowOpacity]);

  const charColor = useTransform(
    glowOpacity,
    [0, 1],
    ['rgba(255, 255, 255, 0.15)', 'rgba(34, 211, 238, 1)']
  );

  const filter = useTransform(
    glowOpacity, 
    [0, 0.5, 1], 
    [
      'drop-shadow(0 0 0px rgba(0,243,255,0)) brightness(0.8)', 
      'drop-shadow(0 0 10px rgba(34,211,238,0.4)) brightness(1.2)',
      'drop-shadow(0 0 35px rgba(34,211,238,0.8)) brightness(1.5)'
    ]
  );

  return (
    <motion.span
      ref={ref}
      style={{ 
        display: 'inline-block',
        scale,
        y: translateY,
        filter,
        color: isGradient ? undefined : charColor,
        whiteSpace: char === ' ' ? 'pre' : 'normal',
      }}
      className={`select-none ${isGradient ? 'text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-white' : ''}`}
    >
      {char}
    </motion.span>
  );
};

const InteractiveHeading: React.FC<{ text: string; className?: string; isGradient?: boolean }> = ({ text, className, isGradient }) => {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  const handleMouseLeave = () => {
    mouseX.set(-1000);
    mouseY.set(-1000);
  };

  const characters = useMemo(() => text.split(''), [text]);

  return (
    <div 
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {characters.map((char, i) => (
        <InteractiveCharacter key={i} char={char} mouseX={mouseX} mouseY={mouseY} isGradient={isGradient} />
      ))}
    </div>
  );
};

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/85 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&q=80&w=2000" 
          className="w-full h-full object-cover scale-110 animate-[pulse_10s_ease-in-out_infinite]"
          alt="Cinematic background"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 1 }}
          className="cursor-default"
        >
          <span className="text-cyan-400 font-bold tracking-[0.4em] text-[10px] md:text-xs uppercase mb-10 block">
            Cinematic Storyteller & Video Editor
          </span>
          
          <div className="mb-14">
            <InteractiveHeading 
              text="TRANSFORMING STORIES" 
              className="text-4xl md:text-8xl font-black tracking-tighter mb-2"
            />
            <InteractiveHeading 
              text="INTO EMOTIONS" 
              isGradient={true}
              className="text-4xl md:text-8xl font-black tracking-tighter italic"
            />
          </div>

          <p className="max-w-3xl mx-auto text-white/70 text-base md:text-xl font-light leading-relaxed mb-12">
            "I transform stories into emotions through powerful visuals." <br className="hidden md:block" />
            <span className="text-white/30 text-xs mt-4 block tracking-[0.3em] uppercase">Professional experience since 2020</span>
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <GlassButton variant="primary" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>
              View Portfolio
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </GlassButton>
            <GlassButton variant="secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Start a Conversation
            </GlassButton>
          </div>
        </motion.div>
      </div>

      {/* Floating Glass Elements */}
      <motion.div 
        className="absolute bottom-20 left-10 w-24 h-24 glass rounded-3xl blur-sm hidden lg:block border-white/5"
        animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-40 right-20 w-32 h-32 glass rounded-full blur-md hidden lg:block border-white/5"
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="text-[10px] tracking-widest text-white/30 uppercase font-bold">Scroll to Discover</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-400 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
      </motion.div>
    </section>
  );
};

export default Hero;
