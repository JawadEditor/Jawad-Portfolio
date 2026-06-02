
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import LiquidParticles from './components/LiquidParticles';
import Hero from './sections/Hero';
import Portfolio from './sections/Portfolio';
import About from './sections/About';
import Services from './sections/Services';
import Testimonials from './sections/Testimonials';
import Tools from './sections/Tools';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen liquid-gradient overflow-hidden">
      <Cursor />
      
      {/* Global Interactive Background */}
      <LiquidParticles />
      
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 z-[100] origin-left"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[1000] bg-black flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } }}
          >
            <div className="flex flex-col items-center gap-4">
              <motion.div 
                className="w-16 h-16 border-t-2 border-cyan-400 rounded-full animate-spin"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <motion.span 
                className="text-white/50 font-light tracking-widest text-sm uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                Directing the Scene...
              </motion.span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Portfolio />
        <About />
        <Services />
        <Tools />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
      
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-[-1]">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-500/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  );
};

export default App;
