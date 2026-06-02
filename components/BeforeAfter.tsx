
import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface BeforeAfterProps {
  beforeUrl: string;
  afterUrl: string;
}

const BeforeAfter: React.FC<BeforeAfterProps> = ( { beforeUrl, afterUrl } ) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMouseMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = 'touches' in e ? (e as React.TouchEvent).touches[0].clientX : (e as React.MouseEvent).clientX;
    const pos = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(100, Math.max(0, pos)));
  };

  return (
    <div 
      className="relative w-full aspect-video rounded-[32px] overflow-hidden glass cursor-col-resize group shadow-2xl"
      onMouseMove={handleMouseMove}
      onTouchMove={handleMouseMove}
    >
      {/* After Image (Background - The Final Grade) */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ backgroundImage: `url(${afterUrl})` }} 
      />
      
      {/* Before Image (Overlay - The RAW LOG footage) */}
      <div 
        className="absolute inset-0 bg-cover bg-center" 
        style={{ 
          backgroundImage: `url(${beforeUrl})`,
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)` 
        }} 
      />

      {/* Slider Line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white/50 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.5)] z-20"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 backdrop-blur-xl border border-white/30 flex items-center justify-center shadow-2xl group-active:scale-90 transition-transform">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-white rounded-full" />
            <div className="w-1 h-3 bg-white rounded-full" />
          </div>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-8 left-8 flex flex-col gap-2">
           <div className="glass px-4 py-2 rounded-full text-[10px] text-white/70 uppercase tracking-[0.3em] font-bold">Raw Log Footage</div>
           <div className="h-1 bg-white/20 w-12 rounded-full" />
        </div>
        <div className="absolute bottom-8 right-8 flex flex-col items-end gap-2 text-right">
           <div className="bg-cyan-400/20 backdrop-blur-md border border-cyan-400/30 px-4 py-2 rounded-full text-[10px] text-cyan-400 uppercase tracking-[0.3em] font-bold">Jawad Grade V4</div>
           <div className="h-1 bg-cyan-400 w-12 rounded-full" />
        </div>
      </div>
    </div>
  );
};

export default BeforeAfter;