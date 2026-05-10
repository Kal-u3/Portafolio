import React from 'react';
import { motion } from 'motion/react';
import { Brain, ArrowRight, BookOpen, Layers, CheckCircle, FileText, ChevronRight } from 'lucide-react';

const ParticleBackground = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#05070a]">
    {/* Deep space gradient */}
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0d1117]/80 to-[#05070a]"></div>
    
    {/* Animated gradient orbs */}
    <motion.div 
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: [0.1, 0.2, 0.1],
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[10%] left-[20%] w-[600px] h-[600px] bg-[#c28b62] rounded-full blur-[150px] mix-blend-screen"
    ></motion.div>
    <motion.div 
      animate={{ 
        scale: [1, 1.3, 1],
        opacity: [0.05, 0.15, 0.05],
      }}
      transition={{ duration: 10, delay: 2, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-[20%] right-[10%] w-[800px] h-[800px] bg-[#00f0ff] rounded-full blur-[150px] mix-blend-screen"
    ></motion.div>

    {/* Floating particles */}
    {Array.from({ length: 50 }).map((_, i) => {
      const size = Math.random() * 2 + 1;
      const moveY = -(Math.random() * 200 + 100);
      const moveX = (Math.random() - 0.5) * 100;
      return (
        <motion.div
          key={`particle-${i}`}
          className="absolute rounded-full bg-white"
          style={{
            width: size,
            height: size,
            left: `${Math.random() * 100}%`,
            top: `${100 + Math.random() * 20}%`, // Start slightly below screen
            opacity: 0,
            boxShadow: Math.random() > 0.5 ? `0 0 ${size * 3}px rgba(194, 139, 98, 0.8)` : `0 0 ${size * 2}px rgba(255,255,255,0.8)`,
          }}
          animate={{
            y: [0, moveY],
            x: [0, moveX],
            opacity: [0, Math.random() * 0.6 + 0.2, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 15 + 15,
            repeat: Infinity,
            delay: Math.random() * 20,
            ease: "linear",
          }}
        />
      );
    })}

    {Array.from({ length: 30 }).map((_, i) => {
      const size = Math.random() * 1.5 + 0.5;
      return (
        <motion.div
          key={`ambient-${i}`}
          className="absolute rounded-full bg-[#c28b62]"
          style={{
            width: size,
            height: size,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: 0,
          }}
          animate={{
            opacity: [0, Math.random() * 0.4 + 0.1, 0],
            scale: [0.5, 1.5, 0.5]
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      );
    })}
    
    {/* Texture overlay */}
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-[0.15] mix-blend-overlay"></div>
    
    {/* Vignette */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
  </div>
);

export const LandingView: React.FC<{ onNavigate: (view: any) => void }> = ({ onNavigate }) => {

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen bg-[#05070a] text-[#e2e8f0] flex flex-col items-center justify-center p-6 lg:p-12 relative overflow-hidden font-sans"
    >
      <ParticleBackground />

      <div className="relative z-10 w-full max-w-[1200px] grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-20 items-center">
        {/* Text Section */}
        <div className="space-y-10 lg:pr-8">
          <div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
              <img src="/logo.png" alt="Psicólogos BUAP" className="h-28 lg:h-36 object-contain drop-shadow-2xl" />
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="text-4xl lg:text-6xl font-serif text-[#f4ecd8] tracking-wide font-light leading-tight mb-6"
            >
              Portafolio de <br/>Casos Clínicos
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, scaleX: 0 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 0.3 }}
              className="w-24 h-[2px] bg-[#c28b62] mb-8 origin-left"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <p className="text-[#8b949e] font-sans leading-relaxed text-base lg:text-lg">
                Proyecto Integrador Final: <strong className="text-white">Evaluación del Desarrollo Psicomotor</strong>.
              </p>
              <p className="text-[#8b949e] font-sans leading-relaxed text-sm lg:text-base">
                Un ecosistema digital diseñado para centralizar, diagnosticar y visualizar de manera comprehensiva las baterías clínicas reales.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Visual/Information Section - MENÚ COTEJO */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
          className="bg-[#161b22]/90 backdrop-blur-md border border-white/5 rounded-2xl p-6 lg:p-8 shadow-2xl flex flex-col h-full justify-center"
        >
          <div className="mb-8 flex justify-between items-end border-b border-white/5 pb-6">
             <div>
               <h3 className="text-xs uppercase tracking-[0.2em] text-[#c28b62] mb-2 font-bold flex items-center gap-2"><BookOpen size={14}/> Menú del Portafolio</h3>
               <p className="text-xs text-[#8b949e]">Cumplimiento de Rúbrica Integradora</p>
             </div>
             <div className="text-right flex flex-col items-end">
                <span className="text-3xl font-serif text-green-400 leading-none mb-1">100%</span>
                <span className="text-[9px] uppercase tracking-widest text-green-500/70">Completado</span>
             </div>
          </div>

          <div className="space-y-3 mb-6">
            <MenuButton num="1" title="Portada Institucional" percentage="10%" onClick={() => onNavigate('cover')} delay={0.7} />
            <MenuButton num="2" title="Introducción" percentage="10%" onClick={() => onNavigate('intro')} delay={0.8} />
            <MenuButton num="3" title="Organización e Índice" percentage="20%" onClick={() => onNavigate('organization')} delay={0.9} />
            
            <motion.button 
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}
              onClick={() => onNavigate('atlas')}
              className="w-full bg-[#c28b62]/10 hover:bg-[#c28b62]/20 p-4 rounded-xl border border-[#c28b62]/30 flex items-center justify-between group transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
               <div className="flex items-center gap-4 relative z-10">
                 <div className="w-8 h-8 rounded-full bg-[#c28b62]/20 text-[#c28b62] flex items-center justify-center font-bold text-sm">4</div>
                 <div className="text-left">
                   <span className="block text-base font-bold text-[#f4ecd8] tracking-wide">Evidencias y Pruebas</span>
                   <span className="text-[10px] text-[#c28b62] uppercase tracking-widest">Atlas Interactivo Principal</span>
                 </div>
               </div>
               <div className="flex items-center gap-3 relative z-10">
                 <span className="text-xs text-[#c28b62] font-mono font-bold">30%</span>
                 <ArrowRight size={18} className="text-[#c28b62] group-hover:translate-x-1 transition-transform" />
               </div>
            </motion.button>

            <MenuButton num="5" title="Conclusión General" percentage="20%" onClick={() => onNavigate('conclusion')} delay={1.1} />
            <MenuButton num="6" title="Formato y Referencias" percentage="10%" onClick={() => onNavigate('references')} delay={1.2} />
          </div>
          
        </motion.div>
      </div>
      
      {/* Footer */}
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}
        className="absolute bottom-6 text-center text-[#8b949e] text-[10px] uppercase tracking-widest font-mono w-full"
      >
        <div className="flex justify-center items-center gap-4">
          <p>BUAP - Facultad de Psicología</p>
          <span className="opacity-30">|</span>
          <p>Evaluación Final Integrativa</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const MenuButton = ({ num, title, percentage, onClick, delay }: any) => (
  <motion.button 
    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay }}
    onClick={onClick}
    className="w-full bg-[#0d1117] hover:bg-[#161b22] px-4 py-3 rounded-lg border border-white/5 hover:border-white/20 flex items-center justify-between group transition-all"
  >
     <div className="flex items-center gap-4">
       <CheckCircle size={16} className="text-green-500 opacity-80" />
       <div className="text-left flex items-center gap-2">
         <span className="text-sm text-gray-500 font-mono">{num}.</span>
         <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{title}</span>
       </div>
     </div>
     <div className="flex items-center gap-4">
       <span className="text-[11px] text-gray-500 font-mono w-8 text-right">{percentage}</span>
       <ChevronRight size={14} className="text-gray-600 group-hover:text-white group-hover:translate-x-1 transition-all" />
     </div>
  </motion.button>
);

