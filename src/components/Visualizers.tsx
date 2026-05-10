import React from 'react';
import { motion } from 'motion/react';
import { Square, Triangle, Eye, Heart, Activity, User } from 'lucide-react';
import { Hexagon } from 'lucide-react';
import { AvatarChild } from './AvatarChild';


export const PremiumAvatarCore = ({ mode, patient }: { mode: string, patient?: any }) => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0" style={{ perspective: '1200px' }}>
       {/* Plataforma holográfica circular / Iluminación desde abajo */}
       <div className="absolute top-[60%] w-[220px] h-[220px] rounded-full sm:w-[260px] sm:h-[260px]" style={{ transform: 'translateY(-50%) rotateX(70deg)' }}>
          {/* Base glow */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-[#c28b62]/40 via-[#00f0ff]/10 to-transparent blur-2xl" />
          
          {/* Anillos holográficos rotativos */}
          <motion.div 
            animate={{ rotateZ: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-[#161b22] border-t-[#c28b62]/50 border-r-[#00f0ff]/30 shadow-[0_0_30px_rgba(194,139,98,0.2)]"
          />
          <motion.div 
            animate={{ rotateZ: -360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-4 rounded-full border border-dashed border-[#00f0ff]/20"
          />
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-10 rounded-full border border-[#c28b62]/30"
          />
       </div>

       {/* Núcleo visual: Silueta Infantil Estilizada Activa */}
       <motion.div 
         animate={{ y: [0, -8, 0] }}
         transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
         className="absolute w-[200px] h-[300px] flex items-center justify-center opacity-90 filter contrast-125 sepia-[20%] pt-8"
       >
          <div className="w-[180px] h-auto">
            <AvatarChild gender={patient?.gender || 'female'} />
          </div>
       </motion.div>
    </div>
  );
};

export const NeuromotorVisualizer = ({ patient, activeAreaKey, areas, onNodeClick, mode }: any) => {
  return (
    <div className="relative w-full max-w-[340px] aspect-[4/5] mx-auto z-0 flex items-center justify-center">
      <PremiumAvatarCore patient={patient} mode="vayer" />
      
      {/* Telemetry Rings */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute w-[60%] aspect-square border border-[#c28b62]/10 rounded-full border-dashed"
      />
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[80%] aspect-square border border-[#c28b62]/5 rounded-full"
      />

      {areas.map((area: any, index: number) => {
        let x = 50, y = 50; 
        if (area.key === 'percepcion') { x = 50; y = 15; }
        else if (area.key === 'corporal' || area.key === 'espacio') { x = 80; y = 50; }
        else if (area.key === 'motricidad' || area.key === 'coordinacion') { x = 20; y = 50; }
        else if (area.key === 'tiempo') { x = 50; y = 85; }
        else {
          const angle = (index / areas.length) * Math.PI * 2 - Math.PI / 2;
          x = 50 + 40 * Math.cos(angle); y = 60 + 40 * Math.sin(angle);
        }

        const isActive = activeAreaKey === area.key;
        const AreaIcon = area.icon || Hexagon;

        return (
          <motion.div
            key={area.key}
            initial={{ scale: 0 }}
            animate={{ scale: isActive ? 1.1 : 1, opacity: activeAreaKey && !isActive ? 0.4 : 1 }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <button onClick={() => onNodeClick(area.key)} className="relative group p-3">
               <div className={`absolute inset-0 rounded-full border border-[#c28b62] transition-all duration-500 scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-30 ${isActive ? '!scale-125 !opacity-50 blur-sm' : ''}`} />
               <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-black/60 border backdrop-blur-md backdrop-saturate-150 transition-all ${isActive ? 'border-[#c28b62] text-[#c28b62] shadow-[0_0_15px_#c28b6240]' : 'border-white/10 text-white/50 hover:text-white hover:border-white/30'}`}>
                 <AreaIcon size={16} />
               </div>
            </button>
          </motion.div>
        );
      })}
    </div>
  );
};

export const GestaltVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {
  const getNodeColor = (key: string) => {
    switch(key) {
      case 'maduracion': return 'text-[#569cd6] border-[#569cd6]'; // Blue
      case 'emocional': return 'text-[#c586c0] border-[#c586c0]'; // Purple
      default: return 'text-[#c28b62] border-[#c28b62]';
    }
  };

  const getPosition = (key: string) => {
    switch(key) {
      case 'maduracion': return { x: 20, y: 50 };
      case 'emocional': return { x: 80, y: 50 };
      default: return { x: 50, y: 50 };
    }
  };

  return (
    <div className="relative w-full max-w-[650px] aspect-square mx-auto z-0 flex items-center justify-center font-sans mt-4">
       {/* Background Grid */}
       <div className="absolute inset-x-0 inset-y-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%">
            <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#252d3a" strokeWidth="1" strokeDasharray="1 3" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#gridPattern)" />
          </svg>
       </div>

       {/* Top Header inside Visualizer */}
       <div className="absolute top-[-3rem] text-center w-full z-20 pointer-events-none">
         <h4 className="text-[10px] uppercase tracking-[0.4em] text-[#c28b62] mb-3 font-semibold drop-shadow-md">Cartografía Diagnóstica</h4>
         <h2 className="text-3xl font-serif text-[#f4ecd8] tracking-widest drop-shadow-xl">{patient?.evaluations?.find((e: any) => e.visualMode === 'gestalt')?.testName || "Test Gestáltico de Bender"}</h2>
       </div>

       {/* Circuit Lines */}
       <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
          {areas.some((a: any) => a.key === 'maduracion') && (
            <>
              <path d="M 23% 50% L 35% 50% L 40% 55%" fill="none" stroke="#569cd6" strokeWidth="1" />
              <circle cx="35%" cy="50%" r="2" fill="#569cd6" />
            </>
          )}
          {areas.some((a: any) => a.key === 'emocional') && (
            <>
              <path d="M 77% 50% L 65% 50% L 60% 55%" fill="none" stroke="#c586c0" strokeWidth="1" />
              <circle cx="65%" cy="50%" r="2" fill="#c586c0" />
            </>
          )}
       </svg>

       {/* Floor Platform */}
       <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[420px] h-[420px] pointer-events-none" style={{ transform: 'rotateX(75deg)' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border border-[#569cd6]/20" />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} className="absolute inset-4 rounded-full border border-[#8b949e]/20 border-dashed" />
          <div className="absolute inset-10 rounded-full border border-[#c586c0]/30 shadow-[0_0_30px_rgba(197,134,192,0.15)]" />
          <div className="absolute inset-20 rounded-full border border-[#ce9178]/20" />
       </div>

       {/* 3D Avatar Image */}
       <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 w-48 h-[300px] z-10 flex flex-col items-center justify-end pointer-events-none opacity-[0.85] filter contrast-125 sepia-[20%]">
           <AvatarChild gender={patient?.gender || 'male'} />
           <div className="absolute inset-0 bg-gradient-to-t from-[#161b22] via-transparent to-[#161b22]/40 rounded-[120px]"></div>
           <div className="absolute inset-0 bg-[#569cd6]/10 mix-blend-color-burn rounded-[120px]"></div>
       </div>

       {/* Drop shadow on platform */}
       <div className="absolute bottom-[16%] left-1/2 -translate-x-1/2 w-32 h-6 bg-black/80 rounded-[100%] blur-md z-0" />

       {/* Nodes */}
       {areas.map((area: any) => {
         const pos = getPosition(area.key);
         const isActive = activeAreaKey === area.key;
         const colorClass = getNodeColor(area.key);
         const AreaIcon = area.icon || Square;

         return (
            <div 
              key={area.key} 
              className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 z-20" 
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            >
               <button 
                 onClick={() => onNodeClick(area.key)} 
                 className={`relative group p-4 rounded-3xl border ${colorClass} ${isActive ? 'bg-[#161b22] shadow-[0_0_25px_currentColor]' : 'bg-[#161b22]/90 hover:bg-[#161b22]'} backdrop-blur-md transition-all duration-300 transform ${isActive ? 'scale-110' : 'hover:scale-105'}`}
               >
                 <AreaIcon size={isActive ? 22 : 20} strokeWidth={isActive ? 2 : 1.5} />
                 {isActive && (
                   <motion.div layoutId="glowRing" className="absolute inset-0 rounded-3xl border border-current animate-pulse opacity-60" />
                 )}
               </button>
               
               <div className="text-center w-36 mt-1 drop-shadow-md">
                 <p className={`text-[9px] font-sans tracking-[0.1em] uppercase leading-relaxed ${isActive ? colorClass.replace('border-', 'text-').split(' ')[0] : 'text-[#8b949e]'}`}>
                   {area.label.split(' ').map((word: string, i: number) => (
                     <span key={i} className="block">{word}</span>
                   ))}
                 </p>
               </div>
            </div>
         );
       })}

       {/* Bottom Floating Panels */}
       <div className="absolute bottom-[-1rem] left-0 p-4 rounded-xl bg-[#161b22]/80 border border-white/5 backdrop-blur-md w-56 shadow-2xl">
         <p className="text-[9px] uppercase tracking-widest text-[#8b949e] mb-3">Escala Visual</p>
         <div className="flex gap-1.5 justify-between">
           <div className="flex-1 h-[4px] rounded-full bg-[#c586c0]/40" />
           <div className="flex-1 h-[4px] rounded-full bg-[#569cd6]/60" />
           <div className="flex-1 h-[4px] rounded-full bg-[#4ec9b0]/80" />
           <div className="flex-1 h-[4px] rounded-full bg-[#ce9178]" />
           <div className="flex-1 h-[4px] rounded-full bg-[#c28b62]" />
         </div>
       </div>

       <div className="absolute bottom-[-1rem] right-0 p-4 rounded-xl bg-[#161b22]/80 border border-white/5 backdrop-blur-md w-64 shadow-2xl">
         <p className="text-[9px] uppercase tracking-widest text-[#8b949e] mb-2 drop-shadow-md">Conducta durante la prueba</p>
         <p className="text-[11px] text-[#d0d6e0] font-sans leading-relaxed">Colaboradora, atenta y persistente.</p>
         <div className="mt-3 opacity-50 flex items-center justify-end">
           <svg width="40" height="15" viewBox="0 0 40 15">
             <path d="M 0 10 L 10 10 L 15 2 L 20 13 L 25 5 L 30 10 L 40 10" fill="none" stroke="#8b949e" strokeWidth="1" />
           </svg>
         </div>
       </div>
    </div>
  );
}

export const ExecutiveNoiseVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">
      <PremiumAvatarCore patient={patient} mode="conners" />
       <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full opacity-20">
         <filter id="noise">
           <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch"/>
         </filter>
         <rect width="100%" height="100%" filter="url(#noise)" />
       </svg>
       
       <motion.div 
         animate={{ opacity: [0.1, 0.4, 0.1, 0.8, 0.2] }}
         transition={{ duration: 2, repeat: Infinity, ease: 'steps(5)' }}
         className="absolute inset-0 rounded-full border border-[#c28b62]/10 bg-[#c28b62]/[0.02]"
       />

       {areas.map((area: any, index: number) => {
         const angle = (index / areas.length) * Math.PI * 2 - Math.PI / 2;
         const distance = 35 + (index % 2 === 0 ? 5 : -5); // irregular positioning
         const x = 50 + distance * Math.cos(angle); 
         const y = 50 + distance * Math.sin(angle);
         const isActive = activeAreaKey === area.key;
         const AreaIcon = area.icon || Hexagon;
         return (
            <motion.div 
              key={area.key} 
              className="absolute -translate-x-1/2 -translate-y-1/2" 
              style={{ left: `${x}%`, top: `${y}%` }}
              animate={{ 
                x: isActive ? [0, -2, 2, -1, 1, 0] : 0, 
                y: isActive ? [0, 1, -1, 2, -2, 0] : 0 
              }}
              transition={{ repeat: isActive ? Infinity : 0, duration: 0.5 }}
            >
               <button onClick={() => onNodeClick(area.key)} className="relative group p-2">
                 {isActive && <div className="absolute inset-0 rounded bg-red-500/10 blur-md" />}
                 <div className={`w-12 h-12 flex items-center justify-center border backdrop-blur-md transition-all ${isActive ? 'rotate-3 border-red-500/50 text-red-400 bg-red-950/40' : 'border-[#c28b62]/20 text-[#c28b62]/60 hover:text-[#c28b62] bg-[#0d1117]/60'}`}>
                   <AreaIcon size={20} />
                 </div>
               </button>
            </motion.div>
         );
       })}
       
       {/* Central Glitch Line */}
       <motion.div 
         className="absolute h-px w-[80%] bg-white/10"
         animate={{ y: [-50, 50, -30, 40] }}
         transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
       />
    </div>
  );
};
export const ProjectiveInkVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {
  return (
    <div className="relative w-full max-w-md aspect-[4/5] mx-auto z-0 flex items-center justify-center filter drop-shadow-2xl">
      <PremiumAvatarCore patient={patient} mode="human_figure" />
       <svg viewBox="0 0 100 120" className="absolute inset-0 w-full h-full opacity-60">
         <defs>
           <filter id="ink" x="-20%" y="-20%" width="140%" height="140%">
             <feGaussianBlur stdDeviation="3" result="blur" />
             <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
             <feComposite in="SourceGraphic" in2="goo" operator="atop" />
           </filter>
         </defs>

         <g filter="url(#ink)" fill="none" stroke="#2D3748" strokeWidth="2">
            <motion.circle cx="50" cy="40" r="15" fill="#1A202C" />
            <motion.path d="M 50 60 Q 30 80 20 100" strokeWidth="6" strokeLinecap="round" />
            <motion.path d="M 50 60 Q 70 80 80 100" strokeWidth="6" strokeLinecap="round" />
            <motion.path d="M 35 45 Q 20 50 10 70" strokeWidth="4" strokeLinecap="round" />
            <motion.path d="M 65 45 Q 80 50 90 70" strokeWidth="4" strokeLinecap="round" />
         </g>

         {/* Animating ink splatters */}
         <g fill="#1A202C">
           <motion.circle 
             cx="30" cy="20" r="3" 
             animate={{ r: [2, 4, 3], opacity: [0.3, 0.8, 0.3] }} transition={{ duration: 6, repeat: Infinity }} 
           />
           <motion.circle 
             cx="70" cy="80" r="4" 
             animate={{ r: [3, 5, 3], opacity: [0.2, 0.7, 0.2] }} transition={{ duration: 5, repeat: Infinity, delay: 1 }} 
           />
           <motion.circle 
             cx="20" cy="70" r="2" 
             animate={{ r: [1, 3, 2], opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 7, repeat: Infinity, delay: 2 }} 
           />
         </g>
       </svg>

       {areas.map((area: any, index: number) => {
         const yPositions = [30, 60, 90, 110];
         const distance = 40;
         const angle = (index / areas.length) * Math.PI * 2 - Math.PI / 2;
         const x = 50 + distance * Math.cos(angle); 
         const y = 60 + distance * Math.sin(angle);
         
         const isActive = activeAreaKey === area.key;
         const AreaIcon = area.icon || Hexagon;

         return (
            <motion.div 
              key={area.key} 
              className="absolute -translate-x-1/2 -translate-y-1/2" 
              style={{ left: `${x}%`, top: `${y}%` }}
              animate={{ opacity: isActive ? 1 : 0.6, scale: isActive ? 1.1 : 1 }}
            >
               <button onClick={() => onNodeClick(area.key)} className="relative group p-2">
                 <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${isActive ? 'bg-[#c28b62]/20 border border-[#c28b62]/50 text-[#c28b62] shadow-[0_0_20px_#c28b6240]' : 'border border-white/10 text-slate-400 bg-black/40 hover:bg-black/60'}`}>
                   <AreaIcon size={24} />
                 </div>
               </button>
            </motion.div>
         );
       })}
    </div>
  );
};

export const DefaultVisualizer = ({ patient, activeAreaKey, areas, onNodeClick, mode }: any) => {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">
      <PremiumAvatarCore patient={patient} mode={mode || "default"} />
       <div className="absolute inset-0 rounded-full border border-white/5 bg-gradient-to-tr from-white/[0.02] to-transparent" />
       {areas.map((area: any, index: number) => {
         const angle = (index / areas.length) * Math.PI * 2 - Math.PI / 2;
         const x = 50 + 35 * Math.cos(angle); 
         const y = 50 + 35 * Math.sin(angle);
         const isActive = activeAreaKey === area.key;
         const AreaIcon = area.icon || Hexagon;
         return (
            <div key={area.key} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
               <button onClick={() => onNodeClick(area.key)} className={`w-12 h-12 rounded-full flex items-center justify-center border backdrop-blur-md transition-all ${isActive ? 'bg-[#c28b62]/10 border-[#c28b62] text-[#c28b62]' : 'bg-black/50 border-white/10 text-slate-400 hover:text-white'}`}>
                 <AreaIcon size={20} />
               </button>
            </div>
         );
       })}
    </div>
  );
};


export const CognitiveNetworkVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">
      <PremiumAvatarCore patient={patient} mode="wisc" />
      <motion.div 
        animate={{ rotateZ: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 z-10"
      >
        <svg viewBox="0 0 100 100" className="w-full h-full opacity-30 pointer-events-none">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#2D3748" strokeWidth="0.5" strokeDasharray="4 2" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#2D3748" strokeWidth="0.5" strokeDasharray="2 4" />
          <path d="M 10 50 L 90 50 M 50 10 L 50 90" stroke="#2D3748" strokeWidth="0.2" />
        </svg>
      </motion.div>

      {areas.map((area: any, index: number) => {
         const yPositions = [20, 50, 80];
         const distance = 45;
         const angle = (index / areas.length) * Math.PI * 2 - Math.PI / 2;
         const x = 50 + distance * Math.cos(angle); 
         const y = 50 + distance * Math.sin(angle);
         
         const isActive = activeAreaKey === area.key;
         const AreaIcon = area.icon;

         return (
            <motion.div 
              key={area.key} 
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20" 
              style={{ left: `${x}%`, top: `${y}%` }}
            >
               <button onClick={() => onNodeClick(area.key)} className="relative group p-2">
                 <div className={`w-12 h-12 rounded-lg rotate-45 flex items-center justify-center transition-all ${isActive ? 'bg-[#c28b62]/20 border border-[#c28b62]/50 text-[#c28b62]' : 'bg-black/60 border border-white/10 text-slate-400 hover:text-white'}`}>
                   <div className="-rotate-45">
                     <AreaIcon size={20} />
                   </div>
                 </div>
               </button>
            </motion.div>
         );
       })}
    </div>
  );
};
