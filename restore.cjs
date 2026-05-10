const fs = require('fs');

let visContent = fs.readFileSync('src/components/Visualizers.tsx', 'utf8');

const wiscVisualizer = `
export const CognitiveNetworkVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {
  return (
    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">
      <PremiumAvatarCore mode="wisc" />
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
              style={{ left: \`\${x}%\`, top: \`\${y}%\` }}
            >
               <button onClick={() => onNodeClick(area.key)} className="relative group p-2">
                 <div className={\`w-12 h-12 rounded-lg rotate-45 flex items-center justify-center transition-all \${isActive ? 'bg-[#c28b62]/20 border border-[#c28b62]/50 text-[#c28b62]' : 'bg-black/60 border border-white/10 text-slate-400 hover:text-white'}\`}>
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
`;

// Insert it right after GestaltVisualizer
visContent = visContent.replace(/(export const GestaltVisualizer = [\s\S]*?\}\);?\n\})/m, "$1\n" + wiscVisualizer);

fs.writeFileSync('src/components/Visualizers.tsx', visContent);

let appContent = fs.readFileSync('src/App.tsx', 'utf8');
appContent = appContent.replace("Hexagon, Layers, Link as LinkIcon, ArrowLeft", "Hexagon, Layers, Link as LinkIcon, ArrowLeft, Square, Triangle");
fs.writeFileSync('src/App.tsx', appContent);

console.log("Restored WISC and added imports in App");
