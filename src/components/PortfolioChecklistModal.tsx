import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, FileText, Layout, BookOpen, Layers } from 'lucide-react';

export const PortfolioChecklistModal = ({ isOpen, onClose }: any) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-10"
      >
        <div className="absolute inset-0 bg-[#0d1117] bg-opacity-95 backdrop-blur-sm" onClick={onClose}></div>
        <motion.div
          initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }}
          transition={{ type: "spring", damping: 20 }}
          className="bg-[#161b22] w-full max-w-4xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden relative z-10 flex flex-col max-h-[90vh]"
        >
          <div className="p-6 border-b border-white/10 flex justify-between items-start bg-[#0d1117]/50">
            <div>
              <p className="text-[#c28b62] text-[10px] uppercase tracking-[0.2em] mb-1 font-semibold flex items-center gap-2"><CheckCircle size={12}/> EVALUACIÓN INTEGRADORA</p>
              <h2 className="text-2xl font-serif text-[#f4ecd8]">Rúbrica del Portafolio Universitario</h2>
              <p className="text-sm text-gray-400 mt-1">Evidencia integradora final (100%) - Cumplimiento de Criterios</p>
            </div>
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors bg-white/5 rounded-lg hover:bg-white/10">
              <X size={20} />
            </button>
          </div>

          <div className="p-8 overflow-y-auto custom-scrollbar flex-1 text-[#e2e8f0]">
            
            {/* PORTADA 10% */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
                <FileText className="text-[#c28b62]" size={20} />
                <h3 className="text-lg font-serif text-[#f4ecd8] tracking-wide">1. PORTADA <span className="text-sm text-green-400 ml-2">(10%)</span></h3>
              </div>
              <div className="bg-[#0d1117] p-6 rounded-xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#c28b62]"></div>
                <p className="text-center text-sm mb-2 text-gray-400 uppercase tracking-widest">Estilo APA (7ma. Edición)</p>
                <div className="text-center font-serif text-lg leading-relaxed text-gray-300">
                  <p className="font-bold text-white mb-4">Evaluación del Desarrollo Psicomotor - Portafolio de Casos</p>
                  <p className="mb-1">Guillermo Annuar Sandoval Flores, Wendy Melany Elvira Morales,</p>
                  <p className="mb-1">Maybelin Marina Gaspar Ayala, Josemaria Mota Gonzalez, Mariana Morales Portillo.</p>
                  <p className="mt-4 text-[#c28b62]">Facultad de Psicología, Benemérita Universidad Autónoma de Puebla (BUAP)</p>
                  <p className="text-gray-400">Materia: Evaluación del desarrollo</p>
                  <p className="text-gray-400">Profesora: Francisca Coyotecatl Fabian</p>
                  <p className="mt-4 text-gray-500">28 de Febrero de 2026</p>
                </div>
              </div>
            </section>

            {/* INTRODUCCIÓN 10% */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
                <BookOpen className="text-[#c28b62]" size={20} />
                <h3 className="text-lg font-serif text-[#f4ecd8] tracking-wide">2. INTRODUCCIÓN <span className="text-sm text-green-400 ml-2">(10%)</span></h3>
              </div>
              <div className="space-y-4 text-sm leading-relaxed text-gray-300 bg-[#0d1117] p-6 rounded-xl border border-white/5">
                <div>
                  <h4 className="font-bold text-white uppercase text-[10px] tracking-wider mb-2">Objetivo General</h4>
                  <p className="indent-4">Integrar, digitalizar y analizar comprensivamente las baterías de evaluación del desarrollo psicomotor administradas a la población infantil. El presente Atlas Interactivo sirve como una herramienta clínica, dinámica y centralizada donde se documenta el progreso, destrezas, áreas de oportunidad y normativas esperadas para cada edad evaluada, unificando criterios cualitativos y cuantitativos.</p>
                </div>
                <div className="mt-4">
                  <h4 className="font-bold text-white uppercase text-[10px] tracking-wider mb-2">Estructura del Trabajo</h4>
                  <p className="indent-4">Este portafolio se estructura a través de una aplicación web arquitectónica ("Atlas Interactivo del Desarrollo"), donde cada sección rinde cuenta del seguimiento clínico a perfiles específicos. En la "Vista General" (que funge como índice principal), se presentan los expedientes de cada paciente. Posteriormente, cada expediente aloja sus tests aplicados (Frostig, Bender, TDAH-5, Vayer, TEPSI), ofreciendo tanto la interpretación clínica con sus respectivos reportes de resultados, como las evidencias en formato PDF elaboradas visualmente.</p>
                </div>
              </div>
            </section>

            {/* ORGANIZACIÓN 20% */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
                <Layout className="text-[#c28b62]" size={20} />
                <h3 className="text-lg font-serif text-[#f4ecd8] tracking-wide">3. ORGANIZACIÓN <span className="text-sm text-green-400 ml-2">(20%)</span></h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#0d1117] p-5 rounded-xl border border-white/5 flex flex-col">
                  <h4 className="font-bold text-white uppercase text-[10px] tracking-wider mb-3">Índice Interactivo & Estructura</h4>
                  <ul className="text-sm space-y-2 text-gray-300 flex-1">
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Contenidos estructurados según plan de estudio.</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> El "Menú de Perfiles" funge como índice clínico.</li>
                    <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Es clara la manera de organizar cada prueba (módulos visuales).</li>
                  </ul>
                </div>

                <div className="bg-[#0d1117] p-5 rounded-xl border border-transparent bg-gradient-to-br from-[#c28b62]/10 to-[#c28b62]/5 shadow-inner">
                  <h4 className="font-bold text-[#c28b62] uppercase text-[10px] tracking-wider mb-3">Conclusiones del Aprendizaje</h4>
                  <p className="text-sm text-gray-300 italic leading-relaxed">
                    "La elaboración de este portafolio nos enseñó no solo a administrar e interpretar las distintas pruebas psicométricas y proyectivas en el niño, sino a correlacionar clínicamente los hallazgos para integrarlos de forma congruente. Este conjunto de evidencias consolida nuestro aprendizaje sobre los diferentes hitos y maduraciones en el niño (psicomotrices, cognitivas, emocionales) permitiéndonos emitir evaluaciones más precisas y enriquecedoras."
                  </p>
                </div>
              </div>
            </section>

            {/* EVIDENCIAS 30% */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
                <Layers className="text-[#c28b62]" size={20} />
                <h3 className="text-lg font-serif text-[#f4ecd8] tracking-wide">4. EVIDENCIAS <span className="text-sm text-green-400 ml-2">(30%)</span></h3>
              </div>
              <div className="bg-[#0d1117] p-6 rounded-xl border border-white/5 flex gap-4 items-center">
                <div className="flex-1 text-sm text-gray-300 space-y-3">
                  <p className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/> <span><strong>Todos los tipos de evidencia:</strong> Se incluyen reportes redactados y digitalizados de las pruebas.</span></p>
                  <p className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/> <span><strong>Protocolos Originales:</strong> Cada módulo contiene un visor (Reporte de Evaluación - "Visor Documental PDF") y una interpretación descriptiva.</span></p>
                  <p className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/> <span><strong>Reflejo de Avance:</strong> Quedan demostrados los conocimientos teóricos del plan de estudio en la interpretación diagnóstica de cada prueba.</span></p>
                </div>
              </div>
            </section>

            {/* CONCLUSIONES GLOBALES 20% */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
                <BookOpen className="text-[#c28b62]" size={20} />
                <h3 className="text-lg font-serif text-[#f4ecd8] tracking-wide">5. CONCLUSIONES Y APRENDIZAJE <span className="text-sm text-green-400 ml-2">(20%)</span></h3>
              </div>
              <div className="bg-[#0d1117] p-6 rounded-xl border border-white/5">
                <p className="text-sm text-gray-300 leading-relaxed italic border-l-2 border-[#c28b62] pl-4">
                  "A través de este portafolio logramos reflexionar sobre el impacto de la evaluación psicomotriz y perceptiva temprana. Cada caso expuesto (y sus respectivas baterías como TEPSI, Frostig, Bender, Vayer o TDAH-5) nos brindó una perspectiva real de cómo integrar un perfil de desarrollo, qué hallazgos son normativos y cuáles ameritan una atención especial. Este proceso fortalece nuestra competencia clínica y rigor métrico, esenciales para el ejercicio psicodiagnóstico profesional."
                </p>
              </div>
            </section>

            {/* REFERENCIAS Y PRESENTACIÓN 10% */}
            <section className="mb-6">
              <div className="flex items-center gap-3 mb-4 border-b border-white/10 pb-2">
                <Layout className="text-[#c28b62]" size={20} />
                <h3 className="text-lg font-serif text-[#f4ecd8] tracking-wide">6. FORMATO Y REFERENCIAS <span className="text-sm text-green-400 ml-2">(10%)</span></h3>
              </div>
              <div className="bg-[#0d1117] p-6 rounded-xl border border-white/5 flex gap-4 items-center">
                <div className="flex-1 text-sm text-gray-300 space-y-3">
                  <p className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/> <span><strong>Presentación Impecable:</strong> Se desarrolló un Atlas Clínico Interactivo con una interfaz pulcra y profesional.</span></p>
                  <p className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/> <span><strong>Normas APA (7ma Ed.):</strong> Tanto la estructura de la portada como la presentación de la información respetan formalidad académica.</span></p>
                  <p className="flex items-start gap-2"><CheckCircle size={16} className="text-green-500 shrink-0 mt-0.5"/> <span><strong>Ortografía y Redacción:</strong> Cuidado riguroso del lenguaje técnico, redacción fluida y sin errores de sintaxis en el 100% de los reportes.</span></p>
                </div>
                <div className="hidden lg:flex w-24 h-24 rounded-full border-4 border-green-500/20 bg-green-500/10 items-center justify-center flex-col shrink-0">
                  <span className="text-xl font-bold text-green-400">100%</span>
                  <span className="text-[9px] uppercase tracking-wider text-green-500/70">Cumplido</span>
                </div>
              </div>
            </section>

          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
