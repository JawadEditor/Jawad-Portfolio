
import React from 'react';

const Tools: React.FC = () => {
  const tools = [
    { name: 'Premiere Pro', icon: 'Pr' },
    { name: 'After Effects', icon: 'Ae' },
    { name: 'Photoshop', icon: 'Ps' }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center">
          <p className="text-white/30 uppercase tracking-[0.5em] text-[10px] mb-12">Industry Standards Only</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
            {tools.map(tool => (
              <div key={tool.name} className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-xl glass flex items-center justify-center text-2xl font-bold border border-white/5 hover:border-cyan-400/50 transition-colors">
                  {tool.icon}
                </div>
                <span className="text-[10px] uppercase tracking-widest text-white/50">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tools;
