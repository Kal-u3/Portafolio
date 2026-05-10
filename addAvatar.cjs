const fs = require('fs');

let content = fs.readFileSync('src/components/Visualizers.tsx', 'utf8');

const avatarCoreStr = `
export const PremiumAvatarCore = ({ mode }: { mode: string }) => {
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

       {/* Núcleo visual: Silueta Infantil Estilizada Cinematográfica (Medical Sci-Fi Mesh) */}
       <motion.div 
         animate={{ y: [0, -8, 0] }}
         transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
         className="absolute w-[200px] h-[300px] flex items-center justify-center opacity-90"
       >
           <svg viewBox="0 0 100 200" className="h-[95%] w-auto filter drop-shadow-[0_10px_20px_rgba(0,240,255,0.15)]">
               <defs>
                 <linearGradient id="body-grad" x1="0" y1="1" x2="0" y2="0">
                   <stop offset="0%" stopColor="#c28b62" stopOpacity="0.8"/>
                   <stop offset="30%" stopColor="#00f0ff" stopOpacity="0.4"/>
                   <stop offset="80%" stopColor="#00f0ff" stopOpacity="0.1"/>
                   <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2"/>
                 </linearGradient>
                 <filter id="glow">
                   <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                   <feMerge>
                     <feMergeNode in="coloredBlur"/>
                     <feMergeNode in="SourceGraphic"/>
                   </feMerge>
                 </filter>
               </defs>

               {/* Cabeza inteligente y tranquila */}
               <path d="M 50 15 C 36 15 28 28 30 45 C 32 60 42 65 50 68 C 58 65 68 60 70 45 C 72 28 64 15 50 15 Z" fill="rgba(13,17,23,0.8)" stroke="url(#body-grad)" strokeWidth="1.5" filter="url(#glow)" />
               <path d="M 50 20 C 40 20 34 30 35 43 C 36 52 44 58 50 60 C 56 58 64 52 65 43 C 66 30 60 20 50 20 Z" fill="none" stroke="rgba(0,240,255,0.3)" strokeWidth="0.5" strokeDasharray="3 3" />
               
               {/* Conexión neurofuncional (Cuello) */}
               <path d="M 45 68 L 45 78 C 45 80 55 80 55 78 L 55 68 Z" fill="rgba(194,139,98,0.4)" />

               {/* Torso Premium (Armadura / Traje de sensores diagnósticos) */}
               <path d="M 50 75 C 35 75 25 85 25 95 C 25 105 30 140 33 160 C 35 175 42 185 50 185 C 58 185 65 175 67 160 C 70 140 75 105 75 95 C 75 85 65 75 50 75 Z" fill="rgba(13,17,23,0.6)" stroke="url(#body-grad)" strokeWidth="1.2" />
               
               {/* Telemetría biométrica sobre el cuerpo */}
               <path d="M 50 75 L 50 185 M 35 95 L 65 95 M 32 120 L 68 120 M 33 145 L 67 145" stroke="rgba(0,240,255,0.2)" strokeWidth="0.5" strokeDasharray="2 3" />
               
               {/* Nodos vitales (según el test brillan más ciertos nodos) */}
               <circle cx="50" cy="45" r="3" fill="#00f0ff" className={mode === 'gestalt' ? 'animate-pulse' : 'opacity-40'} filter="url(#glow)"/>
               <circle cx="50" cy="110" r="4" fill="#c28b62" className={mode === 'vayer' ? 'animate-pulse' : 'opacity-40'} filter="url(#glow)"/>
               <circle cx="35" cy="45" r="1.5" fill="#ffffff" className={mode === 'wisc' ? 'animate-ping' : 'opacity-30'} />
               <circle cx="65" cy="45" r="1.5" fill="#ffffff" className={mode === 'wisc' ? 'animate-ping' : 'opacity-30'} />
               <circle cx="50" cy="95" r="6" fill="rgba(194,139,98,0.8)" className={mode === 'human_figure' ? 'animate-pulse' : 'opacity-0'} filter="url(#glow)"/>
               
               {/* Líneas cerebrales cognitivas (solo en wisc) */}
               {mode === 'wisc' && (
                 <path d="M 40 30 Q 50 25 60 30 M 45 35 Q 50 32 55 35" fill="none" stroke="#00f0ff" strokeWidth="0.5" strokeDasharray="1 1" className="animate-pulse" />
               )}
           </svg>
       </motion.div>
       
       {/* Partículas envolventes abstractas flotando hacia arriba */}
       <motion.div 
         animate={{ y: [0, -100], opacity: [0, 0.8, 0] }}
         transition={{ duration: 4, repeat: Infinity, ease: 'easeOut' }}
         className="absolute w-1 h-1 rounded-full bg-[#00f0ff] blur-[1px] left-[35%] bottom-[30%]"
       />
       <motion.div 
         animate={{ y: [0, -120], opacity: [0, 0.6, 0] }}
         transition={{ duration: 5, repeat: Infinity, ease: 'easeOut', delay: 1 }}
         className="absolute w-[3px] h-[3px] rounded-full bg-[#c28b62] blur-[1px] right-[30%] bottom-[20%]"
       />
    </div>
  );
};
`
content = content.replace("export const NeuromotorVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {", avatarCoreStr + "\nexport const NeuromotorVisualizer = ({ patient, activeAreaKey, areas, onNodeClick, mode }: any) => {");

fs.writeFileSync('src/components/Visualizers.tsx', content);
console.log("AvatarCore added to Visualizers.tsx!");
