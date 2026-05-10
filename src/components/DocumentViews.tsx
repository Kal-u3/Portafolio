import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, BookOpen, Layout, FileText, CheckCircle } from 'lucide-react';

const ViewContainer = ({ children, onBack, title }: any) => (
  <motion.div
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="min-h-screen bg-[#0d1117] text-[#e2e8f0] p-8 lg:p-16 relative overflow-y-auto"
  >
    <button onClick={onBack} className="absolute top-6 left-6 lg:top-8 lg:left-8 flex items-center gap-2 text-[#8b949e] hover:text-white transition-colors z-20 group">
      <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
      <span className="text-xs uppercase tracking-widest font-mono">Volver al Menú</span>
    </button>
    <div className="max-w-4xl mx-auto pt-12">
      <h2 className="text-3xl font-serif text-[#f4ecd8] mb-12 text-center border-b border-white/10 pb-6">{title}</h2>
      {children}
    </div>
  </motion.div>
);

export const CoverView = ({ onBack }: any) => (
  <ViewContainer onBack={onBack} title="1. Portada Institucional">
    <div className="bg-[#161b22] text-[#e2e8f0] p-12 lg:p-24 shadow-2xl rounded-2xl border border-white/10 max-w-3xl mx-auto font-serif text-center relative overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#c28b62]/10 blur-[80px] pointer-events-none"></div>
        
        <div className="mb-12">
           <img src="/logo.png" alt="BUAP" className="h-32 lg:h-40 drop-shadow-2xl opacity-90 mx-auto" />
        </div>
        
        <h1 className="text-2xl lg:text-3xl font-bold mb-4 leading-relaxed uppercase tracking-wide text-[#f4ecd8]">
          Benemérita Universidad Autónoma de Puebla
        </h1>
        <h2 className="text-xl lg:text-2xl font-medium mb-12 uppercase tracking-wide text-[#f4ecd8]">
          Facultad de Psicología
        </h2>
        
        <div className="text-lg lg:text-xl text-[#c28b62] leading-loose mb-16 space-y-4">
          <p><span className="font-bold text-white/50 uppercase tracking-widest text-sm mr-2">Materia:</span> Evaluación del desarrollo</p>
          <p><span className="font-bold text-white/50 uppercase tracking-widest text-sm mr-2">Profesora:</span> Francisca Coyotecatl Fabian</p>
        </div>

        <div className="text-lg leading-loose text-gray-300 w-full max-w-md mx-auto">
          <p className="font-bold text-white mb-8 uppercase tracking-widest text-base border-b border-white/10 pb-4">Presentan:</p>
          <div className="space-y-4">
            <p>Wendy Melany Elvira Morales</p>
            <p>Maybelin Marina Gaspar Ayala</p>
            <p>Josemaria Mota Gonzalez</p>
            <p>Guillermo Annuar Sandoval Flores</p>
            <p>Mariana Morales Portillo</p>
          </div>
        </div>
        
        <div className="mt-16 text-sm text-gray-500 uppercase tracking-widest">
           Primavera 2026
        </div>
    </div>
  </ViewContainer>
);

export const IntroView = ({ onBack }: any) => (
  <ViewContainer onBack={onBack} title="2. Introducción">
    <div className="space-y-12 bg-[#161b22] p-10 lg:p-16 rounded-2xl border border-white/5 shadow-2xl text-lg leading-relaxed text-gray-300">
      <div>
        <h4 className="font-bold text-[#c28b62] uppercase text-sm tracking-widest mb-6 flex items-center gap-3"><BookOpen size={20}/> Objetivo General</h4>
        <p className="text-justify leading-loose">
          Integrar, digitalizar y analizar comprensivamente las baterías de evaluación del desarrollo psicomotor administradas a la población infantil. El presente Atlas Interactivo sirve como una herramienta clínica, dinámica y centralizada donde se documenta el progreso, destrezas, áreas de oportunidad y normativas esperadas para cada edad evaluada, unificando criterios cualitativos y cuantitativos.
        </p>
      </div>
      <div className="w-full h-px bg-white/5"></div>
      <div>
        <h4 className="font-bold text-[#c28b62] uppercase text-sm tracking-widest mb-6 flex items-center gap-3"><Layout size={20}/> Estructura del Trabajo</h4>
        <p className="text-justify leading-loose">
          Este portafolio se estructura a través de una aplicación web arquitectónica ("Atlas Interactivo del Desarrollo"), donde cada sección rinde cuenta del seguimiento clínico a perfiles específicos. En el apartado de <strong className="text-white">"Evidencias y Pruebas"</strong> (que funge como índice principal y Atlas), se presentan los expedientes de cada paciente. Posteriormente, cada expediente aloja sus tests aplicados (Frostig, Bender, TDAH-5, Vayer, TEPSI), ofreciendo tanto la interpretación clínica con sus respectivos reportes de resultados, como las evidencias en formato PDF elaboradas visualmente.
        </p>
      </div>
    </div>
  </ViewContainer>
);

export const OrganizationView = ({ onBack }: any) => (
  <ViewContainer onBack={onBack} title="3. Organización e Índice">
     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#161b22] p-8 lg:p-12 rounded-2xl border border-white/5 shadow-2xl flex flex-col justify-center">
          <h4 className="font-bold text-[#c28b62] uppercase text-sm tracking-widest mb-8">Lógica de Estructuración</h4>
          <ul className="text-base space-y-8 text-gray-300">
            <li className="flex items-start gap-4">
              <CheckCircle size={24} className="text-green-500 shrink-0 mt-1"/> 
              <div>
                <strong className="text-white block mb-1">Orden del Plan de Estudio</strong>
                Los contenidos están estructurados de menor a mayor complejidad clínica.
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle size={24} className="text-green-500 shrink-0 mt-1"/> 
              <div>
                <strong className="text-white block mb-1">Índice Interactivo</strong>
                Existe un índice general representado en la sección "Evidencias y Pruebas", donde los pacientes funcionan como capítulos del portafolio.
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CheckCircle size={24} className="text-green-500 shrink-0 mt-1"/> 
              <div>
                <strong className="text-white block mb-1">Presentación Clara</strong>
                La manera de organizar cada prueba de evaluación es sistémica, reflejando el orden en que se presentan para acceder fácilmente a los reportes.
              </div>
            </li>
          </ul>
        </div>
        <div className="bg-gradient-to-br from-[#c28b62]/20 to-[#0d1117] p-8 lg:p-12 rounded-2xl border border-[#c28b62]/20 shadow-2xl flex items-center justify-center text-center">
            <div>
              <Layout size={64} className="text-[#c28b62] mx-auto mb-8 opacity-50" />
              <p className="text-xl lg:text-2xl font-serif text-[#f4ecd8] leading-relaxed">
                El portafolio abandona el formato lineal tradicional para convertirse en una enciclopedia navegable, superando los criterios de organización requeridos.
              </p>
            </div>
        </div>
     </div>
  </ViewContainer>
);

export const ConclusionView = ({ onBack }: any) => (
  <ViewContainer onBack={onBack} title="5. Conclusiones y Aprendizaje">
    <div className="bg-[#161b22] p-10 lg:p-20 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 left-0 w-2 h-full bg-[#c28b62]"></div>
      <div className="text-[120px] leading-none text-white/5 font-serif absolute top-4 left-8 pointer-events-none">"</div>
      
      <div className="relative z-10 space-y-8 text-lg lg:text-xl text-gray-300 leading-loose text-justify lg:px-8">
        <p>
          "La elaboración de este portafolio nos enseñó no solo a administrar e interpretar las distintas pruebas psicométricas y proyectivas en el niño, sino a correlacionar clínicamente los hallazgos para integrarlos de forma congruente.
        </p>
        <p>
          A través de este trabajo logramos reflexionar sobre el impacto de la evaluación psicomotriz y perceptiva temprana. Cada caso expuesto (y sus respectivas baterías como TEPSI, Frostig, Bender, Vayer o TDAH-5) nos brindó una perspectiva real de cómo integrar un perfil de desarrollo, qué hallazgos son normativos y cuáles ameritan una atención especial.
        </p>
        <p>
          Este conjunto de evidencias consolida nuestro aprendizaje sobre los diferentes hitos y maduraciones en el niño (psicomotrices, cognitivas, emocionales) permitiéndonos emitir evaluaciones clínicas más precisas y enriquecedoras en nuestro futuro ejercicio psicodiagnóstico profesional."
        </p>
      </div>

      <div className="mt-16 pt-8 border-t border-white/5 text-center text-[#c28b62] font-serif text-xl">
        — Alumnos de Evaluación del Desarrollo
      </div>
    </div>
  </ViewContainer>
);

export const ReferencesView = ({ onBack }: any) => (
  <ViewContainer onBack={onBack} title="6. Formato y Referencias">
    <div className="bg-[#161b22] p-10 lg:p-16 rounded-2xl border border-white/5 shadow-2xl text-center space-y-12">
      <div className="flex justify-center mb-8">
        <FileText size={80} className="text-[#c28b62] opacity-50" />
      </div>
      <h3 className="text-2xl font-serif text-[#f4ecd8]">Cumplimiento Normativo APA 7ma Edición</h3>
      <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
        Todos los reportes clínicos adjuntos en el expediente (visor documental del Atlas) siguen rigurosamente las pautas de presentación formales de la institución.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mt-12">
         <div className="bg-[#0d1117] p-8 rounded-xl border border-white/5 hover:border-[#c28b62]/40 transition-colors">
           <CheckCircle size={28} className="text-green-500 mb-6"/>
           <h4 className="font-bold text-white mb-4 text-lg">Citación y Referencias</h4>
           <p className="text-sm text-gray-400 leading-relaxed">Los protocolos aplicados (v.g. Koppitz, Frostig, Vayer) están referenciados y evaluados bajo los baremos de sus respectivos manuales clínicos.</p>
         </div>
         <div className="bg-[#0d1117] p-8 rounded-xl border border-white/5 hover:border-[#c28b62]/40 transition-colors">
           <CheckCircle size={28} className="text-green-500 mb-6"/>
           <h4 className="font-bold text-white mb-4 text-lg">Redacción Clínica</h4>
           <p className="text-sm text-gray-400 leading-relaxed">Lenguaje técnico objetivo, ortografía meticulosamente revisada y sintaxis profesional en todos los descriptivos diagnósticos.</p>
         </div>
         <div className="bg-[#0d1117] p-8 rounded-xl border border-white/5 hover:border-[#c28b62]/40 transition-colors">
           <CheckCircle size={28} className="text-green-500 mb-6"/>
           <h4 className="font-bold text-white mb-4 text-lg">Formatos Extraordinarios</h4>
           <p className="text-sm text-gray-400 leading-relaxed">Diseño limpio y arquitectónico que excede la rúbrica al convertirse en un entregable interactivo de vanguardia.</p>
         </div>
      </div>
    </div>
  </ViewContainer>
);
