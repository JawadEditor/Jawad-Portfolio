
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 relative bg-black">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          {/* Left: Cinematic Card */}
          <motion.div 
            className="relative group"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative z-10 glass p-3 rounded-[50px] overflow-hidden border border-white/10">
              <div className="relative rounded-[40px] overflow-hidden aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1493119508027-2b584f234d6c?auto=format&fit=crop&q=80&w=800&h=1000" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  alt="The Struggle and Success"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
                
                {/* Overlay Text - Matching Screenshot Layout */}
                <div className="absolute bottom-12 left-10 right-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-[2px] bg-cyan-400" />
                    <span className="text-cyan-400 uppercase tracking-[0.3em] text-[10px] font-bold">Since 2020</span>
                  </div>
                  <h3 className="text-4xl font-bold text-white mb-1 tracking-tight">Cinematic Storyteller</h3>
                  <p className="text-white/50 text-xs tracking-[0.2em] uppercase font-medium">Video Editor & Visual Architect</p>
                </div>
              </div>
            </div>
            
            {/* Background Atmosphere */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-cyan-500/5 blur-[120px] rounded-full z-0 pointer-events-none" />
          </motion.div>

          {/* Right: Identity Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10"
          >
            <span className="text-purple-500 font-bold tracking-[0.4em] text-[11px] uppercase mb-6 block">Identity</span>
            <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-[1.1] tracking-tight text-white">
              Capturing Essence,<br/>
              <span className="text-white/40 italic font-light">Defining Aesthetics.</span>
            </h2>
            
            <div className="space-y-8 text-white/60 text-lg font-light leading-relaxed max-w-xl">
              <p>
                Professional experience since 2020. I transform stories into emotions through powerful visuals. My mission is to bridge the gap between raw footage and cinematic immersion, ensuring every frame contributes to a larger narrative.
              </p>
              <p>
                From YouTube long-form to high-impact advertisements and soul-stirring Islamic content, I approach every project with a creative agency mindset—prioritizing clarity, rhythm, and emotional resonance.
              </p>
            </div>
            
            {/* Stats - Matching Screenshot Style */}
            <div className="mt-16 pt-12 border-t border-white/5 grid grid-cols-2 md:grid-cols-3 gap-10">
              <div className="group">
                <span className="text-4xl font-bold text-white block mb-1 group-hover:text-cyan-400 transition-colors">6+</span>
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">Years Exp.</span>
              </div>
              <div className="group">
                <span className="text-4xl font-bold text-white block mb-1 group-hover:text-purple-400 transition-colors">500+</span>
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">Masterpieces</span>
              </div>
              <div className="group">
                <span className="text-4xl font-bold text-white block mb-1 group-hover:text-cyan-400 transition-colors">100%</span>
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold">Success Rate</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Subtle Sidebar Indicator from Screenshot */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-20 bg-gradient-to-b from-transparent via-cyan-400/50 to-transparent hidden xl:block" />
      <div className="absolute left-0 top-1/2 -translate-y-1/2 translate-x-4 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] hidden xl:block" />
    </section>
  );
};

export default About;
