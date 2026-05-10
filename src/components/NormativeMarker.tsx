import React from 'react';
import { motion } from 'motion/react';

export const NormativeMarker: React.FC<{ label: string, value: number, expected?: number }> = ({ label, value, expected }) => {
  const maxVal = expected || 100;
  const percent = Math.min(Math.max((value / maxVal) * 100, 0), 100);
  const unit = label.toLowerCase().includes('puntaje t') || label.toLowerCase().includes('escalar') ? 'PT' :
               label.toLowerCase().includes('bruto') ? 'PB' :
               label.toLowerCase().includes('nivel') ? 'NIV' : 'Pts';

  const displayValue = expected ? `${value}/${expected} ${unit}` : `${value} ${unit}`;

  return (
    <div className="mb-6 pt-4">
      <div className="flex justify-between items-end mb-3">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#8b949e]">{label}</span>
        <span className="text-[10px] whitespace-nowrap font-mono text-[#c28b62] bg-[#c28b62]/10 px-1.5 py-0.5 rounded border border-[#c28b62]/20">{displayValue}</span>
      </div>
      <div className="relative">
         {/* Labels */}
         <div className="absolute w-full -top-4 flex text-[8px] uppercase tracking-widest text-[#4A5568]">
            <div className="flex-1 text-center border-l border-white/5 pb-1">Bajo</div>
            <div className="flex-1 text-center border-l border-white/5 pb-1">Medio</div>
            <div className="flex-1 text-center border-l border-white/5 pb-1 text-[#c28b62]/70">Normativo</div>
            <div className="flex-1 text-center border-l border-r border-white/5 pb-1 text-[#c28b62]">Alto</div>
         </div>
         {/* Track */}
         <div className="h-1 bg-[#161b22] rounded-full w-full relative overflow-hidden border border-white/5">
            <div className="absolute left-1/2 w-1/4 h-full bg-[#c28b62]/10"></div>
            <div className="absolute right-0 w-1/4 h-full bg-[#c28b62]/20"></div>
         </div>
         
         {/* The Marker */}
         <motion.div 
           initial={{ left: 0 }} 
           animate={{ left: `${percent}%` }}
           transition={{ type: 'spring', damping: 20, stiffness: 100, delay: 0.2 }}
           className="absolute top-1/2 -translate-y-1/2 -ml-1.5 w-3 h-3 rounded-full bg-[#c28b62] shadow-[0_0_10px_#c28b62] ring-2 ring-[#0d1117] ring-offset-1 ring-offset-[#c28b62]/30"
         />
      </div>
    </div>
  );
};
