const fs = require('fs');

// 1. Update Visualizers.tsx
let visContent = fs.readFileSync('src/components/Visualizers.tsx', 'utf8');

const newGestalt = `export const GestaltVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {
  const getNodeColor = (key: string) => {
    switch(key) {
      case 'integracion': return 'text-[#569cd6] border-[#569cd6]'; // Blue
      case 'percepcion': return 'text-[#c586c0] border-[#c586c0]'; // Purple
      case 'coordinacion': return 'text-[#4ec9b0] border-[#4ec9b0]'; // Green
      case 'maduracion': return 'text-[#ce9178] border-[#ce9178]'; // Orange/Yellow
      case 'control': return 'text-[#569cd6] border-[#569cd6]'; // Light blue
      default: return 'text-[#c28b62] border-[#c28b62]';
    }
  };

  const getPosition = (key: string) => {
    switch(key) {
      case 'integracion': return { x: 50, y: 15 };
      case 'percepcion': return { x: 15, y: 40 };
      case 'coordinacion': return { x: 85, y: 40 };
      case 'maduracion': return { x: 20, y: 70 };
      case 'control': return { x: 80, y: 70 };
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
         <h2 className="text-3xl font-serif text-[#f4ecd8] tracking-widest drop-shadow-xl">Test Gestáltico de Bender</h2>
       </div>

       {/* Circuit Lines */}
       <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
          <path d="M 50% 15% L 50% 35%" fill="none" stroke="#569cd6" strokeWidth="1" />
          
          <path d="M 23% 40% L 35% 40% L 35% 45% L 40% 45%" fill="none" stroke="#c586c0" strokeWidth="1" />
          <path d="M 77% 40% L 65% 40% L 65% 45% L 60% 45%" fill="none" stroke="#4ec9b0" strokeWidth="1" />
          
          <path d="M 23% 70% L 35% 70% L 35% 65% L 40% 65%" fill="none" stroke="#ce9178" strokeWidth="1" />
          <path d="M 77% 70% L 65% 70% L 65% 65% L 60% 65%" fill="none" stroke="#569cd6" strokeWidth="1" />

          {/* Dots on corners */}
          <circle cx="35%" cy="40%" r="2" fill="#c586c0" />
          <circle cx="65%" cy="40%" r="2" fill="#4ec9b0" />
          <circle cx="35%" cy="70%" r="2" fill="#ce9178" />
          <circle cx="65%" cy="70%" r="2" fill="#569cd6" />
       </svg>

       {/* Floor Platform */}
       <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[420px] h-[420px] pointer-events-none" style={{ transform: 'rotateX(75deg)' }}>
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} className="absolute inset-0 rounded-full border border-[#569cd6]/20" />
          <motion.div animate={{ rotate: -360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} className="absolute inset-4 rounded-full border border-[#8b949e]/20 border-dashed" />
          <div className="absolute inset-10 rounded-full border border-[#c586c0]/30 shadow-[0_0_30px_rgba(197,134,192,0.15)]" />
          <div className="absolute inset-20 rounded-full border border-[#ce9178]/20" />
       </div>

       {/* 3D Avatar Image */}
       <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 w-52 h-[340px] z-10 flex flex-col items-center justify-end pointer-events-none">
           <img src="https://images.unsplash.com/photo-1606820849318-6202422201b1?q=80&w=400&fit=crop&auto=format" 
                className="absolute inset-0 w-full h-full object-cover object-top rounded-[120px] opacity-[0.85] filter contrast-125 saturate-50 sepia-[20%] brightness-[0.85]" />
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
              style={{ left: \`\${pos.x}%\`, top: \`\${pos.y}%\` }}
            >
               <button 
                 onClick={() => onNodeClick(area.key)} 
                 className={\`relative group p-4 rounded-3xl border \${colorClass} \${isActive ? 'bg-[#161b22] shadow-[0_0_25px_currentColor]' : 'bg-[#161b22]/90 hover:bg-[#161b22]'} backdrop-blur-md transition-all duration-300 transform \${isActive ? 'scale-110' : 'hover:scale-105'}\`}
               >
                 <AreaIcon size={isActive ? 22 : 20} strokeWidth={isActive ? 2 : 1.5} />
                 {isActive && (
                   <motion.div layoutId="glowRing" className="absolute inset-0 rounded-3xl border border-current animate-pulse opacity-60" />
                 )}
               </button>
               
               <div className="text-center w-36 mt-1 drop-shadow-md">
                 <p className={\`text-[9px] font-sans tracking-[0.1em] uppercase leading-relaxed \${isActive ? colorClass.replace('border-', 'text-').split(' ')[0] : 'text-[#8b949e]'}\`}>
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
}`;

const searchReg = /export const GestaltVisualizer = \(\{[\s\S]*?className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center perspective-\[1000px\]"[\s\S]*?<\/div>\n    <\/div>\n  \);\n\};/m;

visContent = visContent.replace(searchReg, newGestalt);

if(!visContent.includes("Square,")) {
  visContent = visContent.replace("import { motion } from 'motion/react';", "import { motion } from 'motion/react';\nimport { Square, Triangle, Eye, Heart, Activity, User } from 'lucide-react';");
}

fs.writeFileSync('src/components/Visualizers.tsx', visContent);

// 2. Update App.tsx Bender definition
let appContent = fs.readFileSync('src/App.tsx', 'utf8');

const newBender = `testId: "bender",
        testName: "Test Gestáltico de Bender",
        visualMode: "gestalt",
        icon: Eye,
        description: "Evaluación de la maduración visomotora y perceptiva.",
        areas: {
          integracion: {
            label: "Integración Visomotora", icon: Eye, score: 75,
            metrics: [{ l: "Precisión", v: 70, e: 100 }, { l: "Velocidad", v: 80, e: 100 }],
            findings: { mainFinding: "Madurez visual", interpretation: "Adecuada", functionalImpact: "Normal", recommendation: "Ninguna", observedBehavior: "Atenta" }
          },
          percepcion: {
            label: "Organización Perceptual", icon: Square, score: 80,
            metrics: [{ l: "Rotación", v: 85, e: 100 }, { l: "Distorsión", v: 90, e: 100 }],
            findings: { mainFinding: "Buen reconocimiento", interpretation: "Adecuada", functionalImpact: "Normal", recommendation: "Ninguna", observedBehavior: "Colaboradora" }
          },
          coordinacion: {
            label: "Coordinación Visual", icon: Triangle, score: 85,
            metrics: [{ l: "Trazos", v: 80, e: 100 }, { l: "Dirección", v: 90, e: 100 }],
            findings: { mainFinding: "Trazos firmes", interpretation: "Adecuada", functionalImpact: "Normal", recommendation: "Ninguna", observedBehavior: "Tranquila" }
          },
          maduracion: {
            label: "Maduración Neurológica", icon: Heart, score: 70,
            metrics: [{ l: "Edad equivalente", v: 75, e: 100 }, { l: "Desarrollo", v: 70, e: 100 }],
            findings: { mainFinding: "Desarrollo esperado", interpretation: "Adecuada", functionalImpact: "Normal", recommendation: "Ninguna", observedBehavior: "Persistente" }
          },
          control: {
            label: "Control Motor", icon: Activity, score: 65,
            metrics: [{ l: "Estabilidad", v: 60, e: 100 }, { l: "Presión", v: 70, e: 100 }],
            findings: { mainFinding: "Presión estable", interpretation: "Adecuada", functionalImpact: "Normal", recommendation: "Ninguna", observedBehavior: "Tranquila" }
          }
        }`;

appContent = appContent.replace(/testId: "bender",[\s\S]*?testId: "pierrevayer",/m, newBender + " },\n      {\n        testId: \"pierrevayer\",");

// 3. Instead of removing header from App.tsx globally which might break other tests, 
//    we just hide it if activeTest.visualMode === 'gestalt'

appContent = appContent.replace(
  /<div className="absolute top-6 lg:top-8 text-center px-4 w-full z-10 pointer-events-none">/g,
  '<div className={`absolute top-6 lg:top-8 text-center px-4 w-full z-10 pointer-events-none ${activeTest.visualMode === "gestalt" ? "hidden" : ""}`}>'
);

appContent = appContent.replace(
  /<div className="absolute bottom-6 w-full max-w-sm px-6">/g,
  '<div className={`absolute bottom-6 w-full max-w-sm px-6 ${activeTest.visualMode === "gestalt" ? "hidden" : ""}`}>'
);

fs.writeFileSync('src/App.tsx', appContent);

console.log("Updated Gestalt Visualizer to match image!");
