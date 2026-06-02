
import React from 'react';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const navItems = ['Work', 'About', 'Services', 'Contact'];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 1.5 }}
    >
      <div className="glass px-8 py-4 rounded-full flex items-center justify-between shadow-2xl border-white/5">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2 group"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-400 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_0_15px_rgba(34,211,238,0.3)]">
            <span className="text-white font-bold text-lg">J</span>
          </div>
          <span className="text-white font-medium tracking-tight hidden sm:block uppercase group-hover:text-cyan-400 transition-colors">Jawad</span>
        </button>

        <div className="flex items-center">
          <ul className="flex items-center gap-8 lg:gap-12">
            {navItems.map((item) => (
              <li key={item}>
                <button 
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-white/70 hover:text-white text-sm font-medium transition-all duration-300 relative group uppercase tracking-widest hover:text-glow"
                >
                  <span className="relative z-10">{item}</span>
                  <motion.span 
                    className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-500 group-hover:w-full" 
                  />
                  {/* Subtle Background Glow on Hover */}
                  <span className="absolute inset-0 bg-white/5 blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
