
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-20 relative">
      <div className="container mx-auto px-6 border-t border-white/5 pt-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center font-bold">J</div>
            <span className="font-bold tracking-tighter text-xl uppercase">JAWAD</span>
          </div>

          <p className="text-white/20 text-xs uppercase tracking-widest">
            © 2025 JAWAD STUDIO. ALL SCENES RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
