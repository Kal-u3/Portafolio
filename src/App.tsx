import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, Activity, Heart, Star, Brain, MessageSquare, Users, User,
  Hexagon, Layers, Link as LinkIcon, ArrowLeft, Square, Triangle, Maximize2, X, Search, Zap, Crosshair, Map as MapIcon, Compass, Target as TargetIcon, FileText, Layout, Home
} from 'lucide-react';
import { NeuromotorVisualizer, GestaltVisualizer, CognitiveNetworkVisualizer, DefaultVisualizer, ExecutiveNoiseVisualizer, ProjectiveInkVisualizer } from './components/Visualizers';
import { AvatarChild } from './components/AvatarChild';
import { NormativeMarker } from './components/NormativeMarker';
import { ReportModal } from './components/ReportModal';
import { PortfolioChecklistModal } from './components/PortfolioChecklistModal';
import { LandingView } from './components/LandingView';
import { CoverView, IntroView, OrganizationView, ConclusionView, ReferencesView } from './components/DocumentViews';

// ============================================================================
// CONFIGURACIÓN VISUAL Y DE ÁREAS
// ==============================================================================

const PALETTE = {
  copper: "text-[#c28b62]",
  copperBg: "bg-[#c28b62]/10",
  copperBorder: "border-[#c28b62]/30",
  ivory: "text-[#f4ecd8]",
  muted: "text-[#8b949e]",
};

const DOMAINS: Record<string, any> = {
  percepcion: { label: "Percepción Visual", icon: Eye, color: PALETTE.copper },
  motricidad: { label: "Motricidad", icon: Activity, color: "text-emerald-600" },
  emocional: { label: "Regulación Emocional", icon: Heart, color: "text-rose-700/80" },
  atencion: { label: "Atención", icon: Star, color: "text-amber-500" },
  cognitivo: { label: "Cognitivo", icon: Brain, color: "text-blue-500" },
  lenguaje: { label: "Lenguaje", icon: MessageSquare, color: "text-indigo-400" },
  social: { label: "Social", icon: Users, color: "text-violet-500" },
  corporal: { label: "Esquema Corporal", icon: User, color: "text-teal-500" }
};

// ============================================================================
// Tipos y Estructuras de Datos
// ============================================================================

type Trait = { label: string; value: string; type: 'positive' | 'warning' | 'neutral'; description?: string };
type Metric = { l: string; v: number; e: number };
type EvidenceContent = { header: string; sections: { title: string; text: string; }[] };
type Evidence = { id: string; title: string; type: string; thumb: string; pdfUrl?: string; content?: EvidenceContent };
type ClinicalFindings = {
  mainFinding: string;
  interpretation: string;
  functionalImpact: string;
  recommendation: string;
  observedBehavior: string;
};

type ClinicalArea = { label?: string; icon?: React.ElementType; color?: string; score: number; metrics: Metric[]; findings: ClinicalFindings; evidences?: Evidence[] };
type Evaluation = { testId: string; testName: string; visualMode: 'gestalt' | 'wisc' | 'vayer' | 'human_figure' | 'conners' | 'tepsi' | 'frostig' | 'tdah-5'; icon: React.ElementType; description: string; areas: Record<string, ClinicalArea> };
type ClinicalProfile = { id: string; name: string; age: string; gender: 'male' | 'female'; avatarStyle: string; traits: Trait[]; summary: string; evaluations: Evaluation[] };

// ============================================================================
// BASE DE DATOS CLÍNICA (PORTAFOLIO)
// ============================================================================

const CLINICAL_DB: ClinicalProfile[] = [
  {
    id: "EXP-2026-103A",
    name: "Andrea Pérez Morales",
    age: "9 años, 7 meses",
    gender: "female",
    avatarStyle: "bg-gradient-to-br from-[#1C3B8B] via-[#DF1C24] to-[#F1B112]",
    traits: [
      { label: "Visomotor", value: "Normativo", type: "positive", description: "Desarrollo visomotor y coordinación maduros y acordes." },
      { label: "Impulsividad", value: "Compensada", type: "neutral", description: "Muestra ligera ansiedad e impulsividad, pero las regula mediante autocontrol cognitivo." }
    ],
    summary: "Desarrollo visomotor completamente normativo. Bien adaptada con recursos efectivos de control y afrontamiento.",
    evaluations: [
      {
        testId: "bender",
        testName: "Test Gestáltico de Bender (Koppitz)",
        visualMode: "gestalt",
        icon: Eye,
        description: "Evaluación de la maduración visomotora e indicadores emocionales.",
        areas: {
          maduracion: {
            label: "Maduración Visomotora", icon: Eye, score: 95,
            metrics: [{ l: "Errores", v: 10, e: 100 }, { l: "Edad Equivalente", v: 95, e: 100 }],
            findings: { 
              mainFinding: "2 Errores (normativo)", 
              interpretation: "Nivel de maduración acorde. Edad equivalente entre 9a 0m a 9a 11m.", 
              functionalImpact: "Percepción visual y coordinación motora fina maduras.", 
              recommendation: "Sin necesidad de intervención rehabilitatoria.", 
              observedBehavior: "Atenta, analizaba antes de copiar y corrigió sus propios errores." 
            }
          },
          emocional: {
            label: "Indicadores Emocionales", icon: Heart, score: 85,
            metrics: [{ l: "Macro grafismo", v: 80, e: 100 }, { l: "Repaso de trazos", v: 80, e: 100 }],
            findings: { 
              mainFinding: "2 Indicadores presentes", 
              interpretation: "Sin significación estadística de desajuste grave. Rasgos de impulsividad compensados.", 
              functionalImpact: "No afecta su adaptación escolar o entorno.", 
              recommendation: "Fomentar actividades físicas o deportivas para canalizar energía.", 
              observedBehavior: "Ansiedad inicial que evolucionó a seguridad y curiosidad." 
            }
          }
        } 
      }
    ]
  },
  {
    id: "EXP-2026-F19A",
    name: "Fátima Ponce Beristain",
    age: "8 años, 11 meses",
    gender: "female",
    avatarStyle: "bg-gradient-to-br from-[#c28b62] via-[#241B1B] to-[#F0C9A8]",
    traits: [
      { label: "Visomotor", value: "Superior", type: "positive", description: "Habilidad excepcional para traducir la información visual en acciones motoras precisas." },
      { label: "Motriz Pura", value: "Excelente", type: "positive", description: "Potencial motor sobresaliente. Su cerebro utiliza el movimiento como anclaje." },
      { label: "Visual Pura", value: "Pobre", type: "warning", description: "Fatiga cognitiva y déficit en el reconocimiento de invarianza y atención selectiva sin apoyo motor." },
      { label: "Actitud", value: "Motivada", type: "neutral", description: "Tranquila, cooperativa, con buena tolerancia a la frustración." }
    ],
    summary: "Niña con potencial motor sobresaliente. Dificultades académicas derivadas de retos en el procesamiento visual puro.",
    evaluations: [
      {
        testId: "dtvp-3",
        testName: "Método Frostig (DTVP-3)",
        visualMode: "frostig",
        icon: Eye,
        description: "Evaluación del desarrollo de la percepción visual y la integración visomotriz.",
        areas: {
          copia: {
            label: "Copia", icon: Square, score: 80,
            metrics: [{ l: "Puntuación Escalar", v: 16, e: 20 }, { l: "Rango", v: 80, e: 100 }],
            findings: { 
              mainFinding: "Nivel Superior", 
              interpretation: "Cerebro utiliza el movimiento como un anclaje para organizar la percepción.", 
              functionalImpact: "Caligrafía fluida y excelente manejo del espacio gráfico.", 
              recommendation: "Aprovechar su fortaleza motriz para compensar debilidades.", 
              observedBehavior: "Seguridad, trazo continuo y preciso." 
            }
          },
          cierre_visual: {
            label: "Cierre Visual", icon: Triangle, score: 50,
            metrics: [{ l: "Puntuación Escalar", v: 10, e: 20 }, { l: "Rango", v: 50, e: 100 }],
            findings: { 
              mainFinding: "Nivel Promedio", 
              interpretation: "Capaz de percibir un todo visual al disponer de información parcial.", 
              functionalImpact: "Habilidad esperada para su edad en tareas de integración fragmentada.", 
              recommendation: "Continuar estímulo lúdico de acertijos visuales.", 
              observedBehavior: "Velocidad de procesamiento adecuada." 
            }
          },
          ojo_mano: {
            label: "Coordinación Ojo-Mano", icon: TargetIcon, score: 40,
            metrics: [{ l: "Puntuación Escalar", v: 8, e: 20 }, { l: "Rango", v: 40, e: 100 }],
            findings: { 
              mainFinding: "Nivel Promedio", 
              interpretation: "Buen control motor fino guiado visualmente sin salirse de los límites.", 
              functionalImpact: "Capacidad normotípica para seguir trayectorias visuales con su mano.", 
              recommendation: "Retos de precisión motora más complejos.", 
              observedBehavior: "Prensión madura adecuada, presión firme." 
            }
          },
          figura_fondo: {
            label: "Figura-Fondo", icon: Layers, score: 20,
            metrics: [{ l: "Puntuación Escalar", v: 4, e: 20 }, { l: "Rango", v: 20, e: 100 }],
            findings: { 
              mainFinding: "Nivel Pobre", 
              interpretation: "Dificultades en la atención selectiva visual; los estímulos irrelevantes actúan como distractores.", 
              functionalImpact: "Pierde el foco en textos con mucho contenido o con hojas conglomeradas.", 
              recommendation: "Uso de claves cromáticas para resaltar información. Simplificar material de estudio.", 
              observedBehavior: "Aumento de la latencia de respuesta, intento de uso del dedo para seguir contornos." 
            }
          },
          constancia_forma: {
            label: "Constancia de Forma", icon: Maximize2, score: 10,
            metrics: [{ l: "Puntuación Escalar", v: 2, e: 20 }, { l: "Rango", v: 10, e: 100 }],
            findings: { 
              mainFinding: "Nivel Muy Pobre", 
              interpretation: "Déficit crítico en reconocimiento de invarianza. Cambios menores en rotación o escala se procesan como estímulos nuevos.", 
              functionalImpact: "Carga cognitiva agotadora en tareas puramente observacionales.", 
              recommendation: "Ejercicios de invarianza perceptual (clasificar objetos desde distintos ángulos).", 
              observedBehavior: "Inclinación postural hacia el estímulo, fatiga cognitiva, se frotó los ojos." 
            }
          }
        }
      }
    ]
  },
  {
    id: "EXP-2026-F20D",
    name: "Fernando G. P.",
    age: "12 años, 3 meses",
    gender: "male",
    avatarStyle: "bg-gradient-to-br from-[#1A2639] via-[#0E1520] to-[#263D5C]",
    traits: [
      { label: "Inatención", value: "Baja", type: "warning", description: "Dificultad de filtrado atencional en contextos escolares." },
      { label: "Hiperactividad", value: "Promedio", type: "positive", description: "Ausencia de inquietud motora severa." }
    ],
    summary: "Rendimiento escolar inconsistente debido a déficit marcado en inatención escolar. Fuerte discrepancia situacional.",
    evaluations: [
      {
        testId: "tdah-5",
        testName: "Test TDAH-5",
        visualMode: "tdah-5",
        icon: Brain,
        description: "Evaluación multidimensional de síntomas de inatención e hiperactividad (DSM-5).",
        areas: {
          inatencion_escuela: {
            label: "Inatención (Escuela)", icon: Layout, score: 80,
            metrics: [{ l: "Puntaje Escalar", v: 80, e: 100 }, { l: "Rango", v: 80, e: 100 }],
            findings: { 
              mainFinding: "Déficit Marcado", 
              interpretation: "El entorno del aula, con mayores distractores y demandas, exacerba su dificultad.", 
              functionalImpact: "Errores por omisión y dificultad para sostener la atención en clases largas.", 
              recommendation: "Ubicación preferencial y adecuación de tiempo (25% extra) en exámenes.", 
              observedBehavior: "Latencia de respuesta incrementada ante tareas complejas." 
            }
          },
          inatencion_casa: {
            label: "Inatención (Casa)", icon: Home, score: 90,
            metrics: [{ l: "Puntaje Escalar", v: 90, e: 100 }, { l: "Rango", v: 90, e: 100 }],
            findings: { 
              mainFinding: "Límite Inf. Promedio", 
              interpretation: "El entorno con menos distractores mejora el rendimiento atencional sustancialmente.", 
              functionalImpact: "Mejoría en el tiempo de atención cuando el ambiente está estructurado.", 
              recommendation: "Manejo de la fatiga con pausas (Pomodoro) y área sin distracciones electrónicas.", 
              observedBehavior: "Estilo cauteloso en tareas nuevas y fatiga cognitiva notable." 
            }
          },
          hiperactividad: {
            label: "Hip./Impuls. (Global)", icon: Activity, score: 97,
            metrics: [{ l: "Escuela", v: 95, e: 100 }, { l: "Casa", v: 100, e: 100 }],
            findings: { 
              mainFinding: "Rango Promedio", 
              interpretation: "No presenta problemas de conducta motora o impulsividad conductual exacerbada.", 
              functionalImpact: "Adecuada autorregulación motora.", 
              recommendation: "Refuerzo positivo continuo como reconocimiento al buen comportamiento motor.", 
              observedBehavior: "Logró permanecer sentado y concentrado físicamente en la sesión." 
            }
          }
        }
      }
    ]
  },
  {
    id: "EXP-2026-D05T",
    name: "Dominick Ayala Ayala",
    age: "5 años, 8 meses",
    gender: "male",
    avatarStyle: "bg-gradient-to-br from-[#1E3A8A] via-[#1E40AF] to-[#2563EB]",
    traits: [
      { label: "Motricidad Gruesa", value: "Superior", type: "positive", description: "Control postural, equilibrio y destreza excepcionales." },
      { label: "Coordinación", value: "Superior", type: "positive", description: "Demostró un manejo fluido del material y destreza fina excepcional." },
      { label: "Autonomía", value: "Dependencia", type: "warning", description: "Presenta dependencia parcial en hábitos de autocuidado y pasividad." }
    ],
    summary: "Desarrollo psicomotor global normal (T=59). Destaca primordialmente su excelente motricidad y coordinación, requiere trabajar mayor autonomía personal.",
    evaluations: [
      {
        testId: "tepsi",
        testName: "Test TEPSI",
        visualMode: "tepsi",
        icon: Hexagon,
        description: "Evaluación del desarrollo psicomotor en áreas de coordinación, lenguaje y motricidad en niños de 2 a 5 años.",
        areas: {
          coordinacion: {
            label: "Coordinación", icon: TargetIcon, score: 90,
            metrics: [{ l: "Puntaje Bruto", v: 15, e: 16 }, { l: "Puntaje T", v: 62, e: 80 }],
            findings: { 
              mainFinding: "Normalidad Superior", 
              interpretation: "Manejo fluido del material en actividades manipulativas y de grafomotricidad, logrando figuras geométricas y humana con exactitud.", 
              functionalImpact: "Destreza fina muy bien adaptada.", 
              recommendation: "Entrenar progresivamente la secuencia de vestido (abotonar, subir cierres) para autonomía.", 
              observedBehavior: "Seguridad y precisión al manejar los materiales." 
            }
          },
          lenguaje: {
            label: "Lenguaje", icon: MessageSquare, score: 75,
            metrics: [{ l: "Puntaje Bruto", v: 20, e: 24 }, { l: "Puntaje T", v: 50, e: 80 }],
            findings: { 
              mainFinding: "Promedio Normativo", 
              interpretation: "Comprendió todas las consignas sin requerir repeticiones estructurando respuestas coherentes.", 
              functionalImpact: "Área con menor puntaje relativo; requiere estimulación continua.", 
              recommendation: "Utilizar sus intereses (dinosaurios, rompecabezas, carros) para la lectura compartida y categorización.", 
              observedBehavior: "Obediente y alegre con adecuada estructuración, pero algo de pasividad social." 
            }
          },
          motricidad: {
            label: "Motricidad", icon: Activity, score: 95,
            metrics: [{ l: "Puntaje Bruto", v: 12, e: 12 }, { l: "Puntaje T", v: 64, e: 80 }],
            findings: { 
              mainFinding: "Rendimiento Muy Superior", 
              interpretation: "Movimientos coordinados y ágiles, logrando un puntaje perfecto en motricidad, con buen control postural y equilibrio.", 
              functionalImpact: "Habilidades motoras y físicas adelantadas o excepcionales.", 
              recommendation: "Propiciar mayor interacción en juegos no estructurados con pares donde pueda proponer reglas.", 
              observedBehavior: "Total control y agilidad física." 
            }
          }
        }
      }
    ]
  },
  {
    id: "EXP-2026-M06V",
    name: "Mateo Avila Amaro",
    age: "6 años",
    gender: "male",
    avatarStyle: "bg-gradient-to-br from-[#2E8B57] via-[#0E2F1D] to-[#3CB371]",
    traits: [
      { label: "Psicomotricidad", value: "Avanzada", type: "positive", description: "Precocidad psicomotriz excepcional impulsada por excelente actitud." },
      { label: "Visoespacial", value: "Superior", type: "positive", description: "Avanzada organización visoespacial para su edad cronológica." }
    ],
    summary: "Perfil psicomotor sobresaliente con franco adelanto evolutivo (EPM: 8-9 años). Actitud sumamente favorable.",
    evaluations: [
      {
        testId: "vayer",
        testName: "Test de Pierre Vayer",
        visualMode: "vayer",
        icon: Activity,
        description: "Evaluación del desarrollo psicomotor global.",
        areas: {
          coordinacion: {
            label: "Coordinación", icon: Activity, score: 75,
            metrics: [{ l: "Nivel 6-7", v: 2, e: 2 }, { l: "Nivel 8-9", v: 1, e: 2 }],
            findings: { 
              mainFinding: "Dominio Base Consolidado", 
              interpretation: "Superó pruebas de control corporal con algunas dudas esperadas en el nivel superior de 8-9 años.", 
              functionalImpact: "Excelente ejecución de movimientos dinámicos.", 
              recommendation: "Deportes de precisión (artes marciales, natación).", 
              observedBehavior: "Energía, felicidad y entusiasmo durante la ejecución." 
            }
          },
          espacio: {
            label: "Estructuración Espacial", icon: Compass, score: 100,
            metrics: [{ l: "Nivel 6-7", v: 2, e: 2 }, { l: "Nivel 8-9", v: 2, e: 2 }],
            findings: { 
              mainFinding: "Competencia Superior", 
              interpretation: "Excepcional manejo de derecha/izquierda en otros, que suele madurar de forma más tardía.", 
              functionalImpact: "Adelanto en competencias cognitivo-motoras espaciales.", 
              recommendation: "Actividades de ensamblaje tridimensional complejo (mecanos, robótica).", 
              observedBehavior: "Intrigado y participativo." 
            }
          },
          tiempo: {
            label: "Estructuración Temporal", icon: Hexagon, score: 75,
            metrics: [{ l: "Nivel 6-7", v: 2, e: 2 }, { l: "Nivel 8-9", v: 1, e: 2 }],
            findings: { 
              mainFinding: "Ritmo y Secuencia", 
              interpretation: "Sigue ritmos simples con facilidad, presentando ligeras dudas en ordenar secuencias complejas del nivel superior.", 
              functionalImpact: "Buen nivel de adaptación a ritmos externos.", 
              recommendation: "Aprender a tocar un instrumento musical de percusión.", 
              observedBehavior: "Tranquilidad y buena disposición." 
            }
          },
          percepcion: {
            label: "Organización Perceptiva", icon: Eye, score: 100,
            metrics: [{ l: "Nivel 6-7", v: 2, e: 2 }, { l: "Nivel 8-9", v: 2, e: 2 }],
            findings: { 
              mainFinding: "Copia Avanzada", 
              interpretation: "Absoluto dominio en la copia de figuras complejas para su edad.", 
              functionalImpact: "Augura un gran éxito en la adquisición de procesos académicos.", 
              recommendation: "Presentarle desafíos acordes a su capacidad real y no solo a su edad.", 
              observedBehavior: "Mantuvo buena energía y perseverancia." 
            }
          }
        }
      }
    ]
  }
];

// ============================================================================
// COMPONENTES UI COMPARTIDOS
// ============================================================================

// ============================================================================
// VISTA: SELECCIÓN DE COHORTE (ROSTER TIPO RPG)
// ============================================================================

const HomeView: React.FC<{ onSelectPatient: (p: ClinicalProfile) => void, onBack: () => void }> = ({ onSelectPatient, onBack }) => {
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen bg-[#0d1117] flex flex-col items-center p-8 lg:p-16 relative overflow-hidden"
    >
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#c28b62]/5 rounded-full blur-[120px]"></div>
      </div>

      <button onClick={onBack} className="absolute top-6 left-6 lg:top-8 lg:left-8 flex items-center gap-2 text-[#8b949e] hover:text-white transition-colors z-20 group">
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs uppercase tracking-widest font-mono">Volver a Portada</span>
      </button>

      <header className="w-full max-w-6xl text-center mb-16 relative z-10 mt-8 mt-12">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-[#c28b62] text-xs font-sans uppercase tracking-[0.3em] mb-4">Atlas Interactivo del Desarrollo</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-4xl lg:text-5xl font-serif text-[#f4ecd8] tracking-wide font-light mb-6">Perfiles de Desarrollo</motion.h1>
        
        <motion.button 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          onClick={() => setIsChecklistOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#161b22] border border-[#c28b62]/30 text-[#c28b62] hover:bg-[#c28b62]/10 hover:border-[#c28b62]/60 transition-all font-mono text-[10px] uppercase tracking-widest shadow-lg"
        >
          <FileText size={14} />
          <span>Ver Rúbrica Integradora (100%)</span>
        </motion.button>
        
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#c28b62]/50 to-transparent mx-auto mt-8"></div>
      </header>

      <PortfolioChecklistModal isOpen={isChecklistOpen} onClose={() => setIsChecklistOpen(false)} />

      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
        {CLINICAL_DB.map((patient, idx) => (
          <motion.button 
            key={patient.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, duration: 0.6 }}
            onClick={() => onSelectPatient(patient)}
            className="group relative text-left bg-[#161b22]/60 backdrop-blur-xl border border-white/10 hover:border-[#c28b62]/50 hover:bg-[#1c222b]/80 rounded-2xl p-7 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] hover:-translate-y-1.5 overflow-hidden ring-1 ring-white/5"
          >
            {/* Background Decorative Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute -top-6 -right-6 text-[#c28b62] opacity-[0.03] group-hover:opacity-[0.08] transition-all duration-700 group-hover:scale-110 group-hover:-rotate-6">
              <LinkIcon size={140} strokeWidth={1} />
            </div>
            
            <div className="flex items-center gap-5 mb-5 relative z-10">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center border-2 border-white/10 ${patient.avatarStyle} shadow-xl ring-2 ring-black/50`}>
                <div className="w-11 h-11 -ml-1 mr-[-5px] overflow-hidden opacity-90 drop-shadow-2xl">
                  <AvatarChild gender={patient.gender} />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-[22px] font-serif text-[#f4ecd8] tracking-wide mb-1 leading-tight group-hover:text-white transition-colors">{patient.name}</h2>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-widest text-[#8b949e] opacity-80 uppercase">{patient.id}</span>
                  <span className="w-1 h-1 rounded-full bg-white/20"></span>
                  <span className="text-[10px] font-mono tracking-widest text-[#8b949e] opacity-80 uppercase">{patient.age}</span>
                </div>
              </div>
            </div>

            <p className="text-[14px] text-[#A0ABC0] font-sans leading-relaxed mb-6 h-[4.5rem] overflow-hidden italic relative z-10 font-light group-hover:text-[#cbd5e1] transition-colors">
              "{patient.summary}"
            </p>

            <div className="border-t border-white/10 pt-5 relative z-10">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#c28b62] font-semibold mb-3">Módulos de Evaluación</p>
              <div className="flex gap-2 flex-wrap">
                {patient.evaluations.map((evalData, i) => {
                  const EvalIcon = evalData.icon || Hexagon;
                  return (
                    <span key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/50 border border-white/5 text-[11px] font-medium text-[#e2e8f0] shadow-inner group-hover:bg-[#0d1117]/80 group-hover:border-white/10 transition-all duration-300 hover:scale-105">
                      <EvalIcon size={12} className="text-[#c28b62]" strokeWidth={2.5} />
                      {evalData.testName}
                    </span>
                  );
                })}
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

// ============================================================================
// VISTA: PERFIL CLÍNICO (CHARACTER SHEET RESPONSIVA)
// ============================================================================

const TraitItem: React.FC<{ trait: Trait }> = ({ trait }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div 
      className="flex flex-col bg-[#161b22]/30 rounded border border-white/5 cursor-pointer hover:border-white/20 transition-colors overflow-hidden"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center text-xs p-2">
        <span className="text-[#8b949e] uppercase tracking-wider text-[10px]">{trait.label}</span>
        <span className={`font-medium ${trait.type === 'warning' ? 'text-rose-400' : trait.type === 'positive' ? 'text-emerald-400' : 'text-[#c28b62]'}`}>
          {trait.value}
        </span>
      </div>
      <AnimatePresence>
        {isOpen && trait.description && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-2 pb-2 text-[10px] text-slate-400 leading-relaxed border-t border-white/5 pt-1.5"
          >
            {trait.description}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProfileView: React.FC<{ patient: ClinicalProfile, onBack: () => void }> = ({ patient, onBack }) => {
  const [activeTestIdx, setActiveTestIdx] = useState(0);
  const [activeAreaKey, setActiveAreaKey] = useState<string | null>(null);
  const [evidence, setEvidence] = useState<Evidence | null>(null);
  const [isReportOpen, setIsReportOpen] = useState(false);

  const activeTest = patient.evaluations?.[activeTestIdx];
  const areas = activeTest ? Object.entries(activeTest.areas || {}).map(([k, v]) => ({ key: k, ...(v as any) })) : [];
  const activeArea = activeTest && activeAreaKey && activeTest.areas ? activeTest.areas[activeAreaKey] : null;

  useEffect(() => { setActiveAreaKey(null); }, [activeTestIdx]);

  const ActiveAreaIcon = activeArea ? (activeArea.icon || Hexagon) : null;

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen bg-[#0d1117] text-slate-300 font-sans flex flex-col relative overflow-hidden"
    >
      {/* HEADER NAV */}
      <header className="h-20 border-b flex-shrink-0 border-white/5 flex items-center px-4 lg:px-12 relative z-20 bg-[#0d1117]/80 backdrop-blur-md">
        <button onClick={onBack} className="flex items-center gap-2 text-[#8b949e] hover:text-[#f4ecd8] transition-colors uppercase tracking-widest text-xs">
          <ArrowLeft size={16} /> <span className="hidden sm:inline">Volver</span>
        </button>
        <div className="mx-auto flex flex-row items-center gap-4">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center border border-white/10 ${patient.avatarStyle} overflow-hidden shadow-[0_0_15px_rgba(255,255,255,0.05)]`}>
            <div className="w-8 h-8 -ml-1 mr-[-5px]">
               <AvatarChild gender={patient.gender} />
            </div>
          </div>
          <div className="flex flex-col items-start lg:items-center">
            <h1 className="text-xl font-serif text-[#f4ecd8] leading-none">{patient.name}</h1>
            <p className="text-[10px] font-mono text-[#c28b62] tracking-widest hidden sm:block mt-1">{patient.id} • {patient.age}</p>
          </div>
        </div>
        <div className="w-[80px]"></div> {/* Spacer */}
      </header>

      <main className="flex-1 flex flex-col lg:flex-row relative z-10 w-full overflow-y-auto lg:overflow-hidden lg:h-[calc(100vh-80px)]">
        
        {/* LEFT PANEL */}
        <aside className="w-full lg:w-80 flex-shrink-0 p-6 lg:border-r border-white/5 flex flex-col gap-8 bg-[#0d1117]/50 lg:overflow-y-auto overflow-x-hidden">
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-4 border-b border-white/5 pb-2">Módulos Administrados</h3>
            <div className="space-y-3">
              {patient.evaluations.length === 0 && (
                <div className="text-xs text-[#8b949e] italic px-2">Pendiente de reportes de evaluación.</div>
              )}
              {patient.evaluations.map((test, idx) => {
                const isSelected = activeTestIdx === idx;
                const TestIcon = test.icon || Hexagon;
                return (
                  <button 
                    key={idx} onClick={() => setActiveTestIdx(idx)}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-300 flex flex-col ${
                      isSelected ? 'bg-[#c28b62]/10 border-[#c28b62]/30 shadow-[0_0_20px_rgba(194,139,98,0.05)]' : 'bg-[#161b22]/50 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-4 w-full">
                      <div className={`p-2 rounded ${isSelected ? 'bg-[#0d1117] text-[#c28b62]' : 'bg-[#0d1117] text-[#8b949e]'}`}>
                        <TestIcon size={18} />
                      </div>
                      <div>
                        <div className={`text-sm font-serif ${isSelected ? 'text-[#f4ecd8]' : 'text-[#8b949e]'}`}>{test.testName}</div>
                        <div className="text-[9px] uppercase tracking-wider text-slate-500 mt-1">{Object.keys(test.areas).length} Dimensiones</div>
                      </div>
                    </div>
                    
                    <AnimatePresence>
                      {isSelected && test.description && (
                        <motion.div
                          initial={{ height: 0, opacity: 0, marginTop: 0 }}
                          animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                          exit={{ height: 0, opacity: 0, marginTop: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="text-[10px] text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                            {test.description}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-4 border-b border-white/5 pb-2">Rasgos Clínicos</h3>
            <div className="space-y-2">
              {patient.traits.map((trait, i) => (
                <TraitItem key={i} trait={trait} />
              ))}
            </div>
          </div>
          
          {activeTest && (
            <div className="mt-8 pt-6 border-t border-white/5 pb-8">
              <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-4 pb-2 flex items-center gap-2"><FileText size={12}/> Documentación Base</h3>
              <a 
                href="#" 
                onClick={(e) => { e.preventDefault(); setIsReportOpen(true); }}
                className="block p-4 rounded-lg bg-[#161b22]/50 border border-white/5 hover:border-[#c28b62]/50 transition-colors text-left group relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-1 h-full bg-[#c28b62]/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-[11px] text-[#A0ABC0] font-serif leading-relaxed group-hover:text-[#f4ecd8] transition-colors">
                  {activeTest.testId === 'dtvp-3' 
                    ? `Elvira Morales, W. M., Gaspar Ayala, M. M., Mota González, J., Sandoval Flores, G. A., & Morales Portillo, M. (2026). Reporte de resultados de evaluación psicológica: ${activeTest.testName}. Facultad de Psicología, BUAP.` 
                    : `Elvira Morales, W. M., Gaspar Ayala, M. M., Mota González, J., Sandoval Flores, G. A., & Morales Portillo, M. (2026). Reporte de resultados: ${activeTest.testName}. Facultad de Psicología, BUAP.`}
                </p>
                <div className="mt-3 flex items-center gap-2 text-[#c28b62] text-[10px] uppercase tracking-widest font-mono">
                  <span>Ver Informe Completo</span>
                  <div className="w-4 h-[1px] bg-[#c28b62] group-hover:w-8 transition-all"></div>
                </div>
              </a>
            </div>
          )}
        </aside>

        {/* CENTER VISUALIZER CANVAS (Responsive Percentages) */}
        <div className="flex-1 min-h-[400px] lg:h-full relative flex flex-col items-center justify-center border-y lg:border-y-0 lg:border-r border-white/5 bg-[radial-gradient(ellipse_at_center,rgba(22,27,34,0.6)_0%,rgba(13,17,23,1)_100%)] overflow-hidden">
          
          {/* Center visualizer canvas */}

          {activeTest && (
            <div className={`absolute top-6 lg:top-8 text-center px-4 w-full z-10 pointer-events-none ${activeTest.visualMode === "gestalt" ? "hidden" : ""}`}>
               <p className="text-[10px] uppercase tracking-[0.3em] text-[#c28b62] mb-1 lg:mb-2 font-mono">Cartografía Diagnóstica</p>
               <h2 className="text-xl lg:text-2xl font-serif text-[#f4ecd8] tracking-wider drop-shadow-md">{activeTest.testName}</h2>
            </div>
          )}

          <div className="w-full mt-10">
            {activeTest && activeTest.visualMode === 'vayer' && <NeuromotorVisualizer patient={patient} activeAreaKey={activeAreaKey} areas={areas} onNodeClick={setActiveAreaKey} />}
            {activeTest && activeTest.visualMode === 'gestalt' && <GestaltVisualizer patient={patient} activeAreaKey={activeAreaKey} areas={areas} onNodeClick={setActiveAreaKey} />}
            {activeTest && activeTest.visualMode === 'wisc' && <CognitiveNetworkVisualizer patient={patient} activeAreaKey={activeAreaKey} areas={areas} onNodeClick={setActiveAreaKey} />}
            {activeTest && activeTest.visualMode === 'conners' && <ExecutiveNoiseVisualizer patient={patient} activeAreaKey={activeAreaKey} areas={areas} onNodeClick={setActiveAreaKey} />}
            {activeTest && activeTest.visualMode === 'human_figure' && <ProjectiveInkVisualizer patient={patient} activeAreaKey={activeAreaKey} areas={areas} onNodeClick={setActiveAreaKey} />}
            {activeTest && ['frostig', 'tepsi', 'dtvp-3', 'tdah-5'].includes(activeTest.visualMode) && <DefaultVisualizer patient={patient} activeAreaKey={activeAreaKey} areas={areas} onNodeClick={setActiveAreaKey} mode={activeTest.visualMode} />}
            
            {!activeTest && (
              <div className="h-[400px] flex items-center justify-center flex-col gap-4 text-[#8b949e]">
                <Hexagon size={48} className="opacity-20" />
                <p className="text-sm font-mono tracking-widest uppercase">Sin evaluaciones registradas</p>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Clinical Inspector */}
        <div className="w-full lg:w-[400px] flex-shrink-0 p-6 lg:p-8 flex flex-col bg-[#0b0e14] border-l border-white/5 z-20 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeArea && activeAreaKey ? (
              <motion.div 
                key={activeAreaKey} 
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}
                className="flex flex-col flex-1"
              >
                <div className="mb-6 relative pb-6 border-b border-white/5">
                  <div className="absolute -left-6 lg:-left-8 top-0 w-1 h-12 bg-[#c28b62] rounded-r"></div>
                  <div className="flex items-center gap-3 mb-2">
                    {ActiveAreaIcon && <ActiveAreaIcon size={20} className="text-[#c28b62]" />}
                    <h2 className="text-xl lg:text-2xl font-serif text-[#f4ecd8] tracking-wide">{activeArea.label}</h2>
                  </div>
                  <p className="text-[13px] text-[#c28b62] font-mono tracking-widest uppercase mt-3">{"{ Hallazgo Principal }"}</p>
                  <p className="text-sm text-white/90 font-sans mt-2 leading-relaxed">{activeArea.findings.mainFinding}</p>
                </div>

                <div className="flex-1 space-y-6 pb-10 lg:pb-0">
                  
                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-4 flex items-center gap-2"><TargetIcon size={12}/> Indicadores Normativos</h3>
                    <div className="space-y-4 bg-[#0d1117] p-4 rounded-xl border border-white/5">
                      {activeArea.metrics.map((m: any, i: number) => (
                        <NormativeMarker key={i} label={m.l} value={m.v} expected={m.e} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-2 flex items-center gap-2"><Brain size={12}/> Interpretación Clínica</h3>
                    <div className="p-4 rounded-lg bg-white/[0.02] border border-white/5">
                      <p className="text-sm text-[#A0ABC0] font-sans leading-relaxed font-light">
                        {activeArea.findings.interpretation}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-2 flex items-center gap-2"><Activity size={12}/> Impacto Funcional</h3>
                    <p className="text-[13px] text-white/70 font-sans leading-relaxed pl-2 border-l border-white/10">
                      {activeArea.findings.functionalImpact}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-2 flex items-center gap-2"><Crosshair size={12}/> Conducta Observada</h3>
                    <p className="text-[13px] text-white/70 font-sans leading-relaxed pl-2 border-l border-white/10">
                      {activeArea.findings.observedBehavior}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-2 flex items-center gap-2"><Star size={12}/> Recomendación Terapéutica</h3>
                    <div className="bg-[#c28b62]/10 border border-[#c28b62]/20 p-4 rounded-lg">
                      <p className="text-[13px] text-[#e2e8f0] font-sans leading-relaxed">
                        {activeArea.findings.recommendation}
                      </p>
                    </div>
                  </div>

                  {activeArea.evidences && activeArea.evidences.length > 0 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="pt-4 border-t border-white/5">
                      <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#8b949e] mb-4">Archivo Documental</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {activeArea.evidences.map((ev: any, i: number) => (
                          <button key={i} onClick={() => setEvidence(ev)} className="group relative rounded border border-white/10 overflow-hidden aspect-video bg-[#161b22] hover:border-[#c28b62]/50 transition-colors">
                            <img src={ev.thumb} alt={ev.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-transparent to-transparent"></div>
                            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                               <span className="text-[9px] font-sans uppercase tracking-widest text-[#f4ecd8] truncate pr-2">{ev.title}</span>
                               <Maximize2 size={12} className="text-[#c28b62] opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div 
                key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center text-center opacity-40 min-h-[300px]"
              >
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center mb-6">
                   <TargetIcon />
                </div>
                <p className="text-sm font-serif text-[#f4ecd8] mb-2 tracking-wide">Telemetría en Espera</p>
                <p className="text-xs text-[#8b949e] font-sans max-w-[200px] leading-relaxed">Seleccione un nodo en el visor central para desplegar el análisis neurocognitivo.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <ReportModal isOpen={isReportOpen} onClose={() => setIsReportOpen(false)} patient={patient} activeTest={activeTest} />

      {/* MODAL EVIDENCIA */}
      <AnimatePresence>
        {evidence && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8 bg-[#0d1117]/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="bg-[#161b22] border border-white/10 shadow-2xl rounded-xl w-full max-w-5xl h-full max-h-[85vh] flex flex-col overflow-hidden"
            >
              <div className="flex justify-between items-center p-4 lg:p-5 border-b border-white/5 bg-[#0d1117]">
                <div className="flex items-center gap-3 lg:gap-4 overflow-hidden">
                  <Search size={20} className="text-[#c28b62] flex-shrink-0" />
                  <div className="truncate">
                    <h3 className="text-[#f4ecd8] font-serif text-base lg:text-lg truncate">{evidence.title}</h3>
                    <p className="text-[10px] text-[#8b949e] uppercase tracking-[0.2em] font-mono hidden sm:block">ID: {evidence.id}</p>
                  </div>
                </div>
                <button onClick={() => setEvidence(null)} className="p-2 text-[#8b949e] hover:text-[#f4ecd8] border border-transparent hover:border-white/10 rounded transition-colors bg-[#1a202c]">
                  <X size={20} />
                </button>
              </div>
              
              <div className="flex-1 w-full relative overflow-y-auto bg-[#090c10]">
                 {evidence.pdfUrl && !evidence.content ? (
                   <iframe src={evidence.pdfUrl} className="w-full h-full border-none bg-white" title={evidence.title} />
                 ) : evidence.content ? (
                   <div className="p-6 lg:p-16">
                     <div className="bg-white text-black p-8 lg:p-12 max-w-3xl lg:max-w-4xl mx-auto shadow-2xl min-h-full font-serif text-sm leading-relaxed" style={{fontFamily: "'Times New Roman', Times, serif"}}>
                       <h2 className="text-lg lg:text-xl font-bold text-center mb-8 lg:mb-10 pb-4 border-b border-gray-300 whitespace-pre-wrap">{evidence.content.header}</h2>
                       {evidence.content.sections.map((sec, idx) => (
                          <div key={idx} className="mb-8">
                             <h3 className="font-bold text-base mb-3 text-gray-900">{sec.title}</h3>
                             <p className="whitespace-pre-wrap leading-loose text-gray-800">{sec.text}</p>
                          </div>
                       ))}
                     </div>
                   </div>
                 ) : (
                   <div className="flex items-center justify-center p-8 h-full">
                     <img src={evidence.thumb} alt={evidence.title} className="max-w-full max-h-full object-contain rounded border border-white/10" />
                   </div>
                 )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

type ViewState = 'landing' | 'cover' | 'intro' | 'organization' | 'atlas' | 'conclusion' | 'references' | 'patient';

export default function App() {
  const [viewState, setViewState] = useState<ViewState>('landing');
  const [activePatient, setActivePatient] = useState<ClinicalProfile | null>(null);

  const handleNavigate = (view: ViewState) => setViewState(view);
  const handleSelectPatient = (p: ClinicalProfile) => {
    setActivePatient(p);
    setViewState('patient');
  };
  const handleBackToLanding = () => {
    setActivePatient(null);
    setViewState('landing');
  };
  const handleBackToAtlas = () => {
    setActivePatient(null);
    setViewState('atlas');
  };

  return (
    <AnimatePresence mode="wait">
      {viewState === 'landing' && (
        <LandingView key="landing" onNavigate={handleNavigate} />
      )}
      {viewState === 'cover' && <CoverView key="cover" onBack={handleBackToLanding} />}
      {viewState === 'intro' && <IntroView key="intro" onBack={handleBackToLanding} />}
      {viewState === 'organization' && <OrganizationView key="organization" onBack={handleBackToLanding} />}
      {viewState === 'conclusion' && <ConclusionView key="conclusion" onBack={handleBackToLanding} />}
      {viewState === 'references' && <ReferencesView key="references" onBack={handleBackToLanding} />}
      
      {viewState === 'atlas' && (
        <HomeView key="atlas" onSelectPatient={handleSelectPatient} onBack={handleBackToLanding} />
      )}
      {viewState === 'patient' && activePatient && (
        <ProfileView key="profile" patient={activePatient} onBack={handleBackToAtlas} />
      )}
    </AnimatePresence>
  );
}

