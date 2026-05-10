const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

const wiscEvaluationStr = `{
        testId: "wiscV",
        testName: "WISC-V: Arquitectura Cognitiva",
        visualMode: "wisc",
        icon: Brain,
        description: "Análisis de inteligencia estratégica. Visualización de redes neuronales, nodos y circuitos cognitivos.",
        areas: {
          comprension: {
            label: "Comprensión Verbal", icon: MessageSquare, score: 95,
            metrics: [{ l: "Vocabulario", v: 92, e: 100 }, { l: "Semejanzas", v: 96, e: 100 }],
            findings: {
              mainFinding: "Alto desempeño verbal",
              interpretation: "Capacidad superior para formation conceptual y razonamiento verbal.",
              functionalImpact: "Facilidad para expresarse y comprender conceptos abstractos escolares.",
              recommendation: "Estimular con lecturas críticas y debates guiados.",
              observedBehavior: "Articulación clara y riqueza de vocabulario durante las tareas."
            }
          },
          visuespacial: {
            label: "Visoespacial", icon: Layers, score: 85,
            metrics: [{ l: "Cubos", v: 88, e: 100 }, { l: "Puzles", v: 82, e: 100 }],
            findings: {
              mainFinding: "Rendimiento promedio esperado",
              interpretation: "Adecuada capacidad para analizar y sintetizar estímulos visuales abstractos.",
              functionalImpact: "Normal desarrollo en tareas geométricas y de construcción.",
              recommendation: "Ejercicios de rotación mental y rompecabezas 3D.",
              observedBehavior: "Mantenía atención sostenida en construcción."
            }
          },
          razonamiento: {
            label: "Razonamiento Fluido", icon: Activity, score: 105,
            metrics: [{ l: "Matrices", v: 108, e: 100 }, { l: "Pesos", v: 102, e: 100 }],
            findings: {
              mainFinding: "Habilidad analítica destacada",
              interpretation: "Excelente capacidad para operar con información abstracta y resolver problemas novedosos.",
              functionalImpact: "Sobresaliente en matemáticas lógicas y deducción.",
              recommendation: "Proveer retos lógicos y juegos de estrategia avanzados.",
              observedBehavior: "Buscaba patrones y verbalizaba sus hipótesis de solución."
            }
          }
        }
      }`;

const humanFigureEvaluationStr = `{
        testId: "figura_humana",
        testName: "Test Figura Humana",
        visualMode: "human_figure",
        icon: Eye,
        description: "Análisis proyectivo y simbólico. Evaluación del esquema corporal emocional.",
        areas: {
          emocional: {
            label: "Simbolismo Emocional", icon: Heart, score: 70,
            metrics: [{ l: "Autoimagen", v: 65, e: 100 }, { l: "Angustia", v: 75, e: 100 }],
            findings: {
              mainFinding: "Indicadores de ansiedad y retraimiento.",
              interpretation: "Trazos débiles y omisiones que sugieren inseguridad.",
              functionalImpact: "Dificultades ocasionales para la interacción social espontánea.",
              recommendation: "Terapia de juego para fortalecimiento de autoeficacia.",
              observedBehavior: "Dudaba mucho antes de trazar, borraba frecuentemente."
            }
          }
        }
      }`;

const frostigEvaluationStr = `{
        testId: "frostig",
        testName: "Método Frostig",
        visualMode: "frostig",
        icon: Eye,
        description: "Evaluación de la percepción visual y coordinación visomotora.",
        areas: {
          coordinacion_visomotora: {
            label: "Coordinación Visomotora", icon: Eye, score: 75,
            metrics: [{ l: "Precisión", v: 70, e: 100 }, { l: "Trazos", v: 80, e: 100 }],
            findings: { mainFinding: "Trazos adecuados", interpretation: "Dentro del rango esperado.", functionalImpact: "Normal", recommendation: "Ninguna", observedBehavior: "Atenta" }
          },
          discriminacion_visual: {
            label: "Discriminación Visual", icon: Square, score: 85,
            metrics: [{ l: "Formas", v: 85, e: 100 }, { l: "Orientación", v: 85, e: 100 }],
            findings: { mainFinding: "Buena discriminación", interpretation: "Superior al promedio.", functionalImpact: "Facilita lectura.", recommendation: "Ninguna", observedBehavior: "Colaboradora" }
          }
        }
      }`;

const connersEvaluationStr = `{
        testId: "conners",
        testName: "Conners / ADHD",
        visualMode: "conners",
        icon: Zap,
        description: "Regulación ejecutiva y variabilidad atencional. Monitorización de fluctuaciones cognitivas.",
        areas: {
          atencion: {
            label: "Atención Sostenida", icon: TargetIcon, score: 60,
            metrics: [{ l: "Focalización", v: 55, e: 100 }, { l: "Tolerancia", v: 65, e: 100 }],
            findings: {
              mainFinding: "Fluctuaciones atencionales",
              interpretation: "Dificultad para mantener el foco en tareas monótonas sin recompensa inmediata.",
              functionalImpact: "Divagación en el aula y errores por descuido.",
              recommendation: "Fraccionar tareas y usar técnica Pomodoro adaptada.",
              observedBehavior: "Constantes interrupciones y cambios de postura durante evaluación."
            }
          },
          hiperactividad: {
            label: "Hiperactividad", icon: Activity, score: 85,
            metrics: [{ l: "Inquietud Motora", v: 90, e: 100 }, { l: "Verborrea", v: 80, e: 100 }],
            findings: {
              mainFinding: "Alta activación basal",
              interpretation: "Necesidad de movimiento constante para autorregular su nivel de alerta.",
              functionalImpact: "Dificultad para permanecer sentado, interrumpe a compañeros.",
              recommendation: "Permitir pausas activas y canalizar energía motriz.",
              observedBehavior: "Movimiento constante de pies y manos, necesidad de hablar."
            }
          },
          impulsividad: {
            label: "Impulsividad", icon: Zap, score: 75,
            metrics: [{ l: "Control Inhibitorio", v: 65, e: 100 }, { l: "Demora Recompensa", v: 70, e: 100 }],
            findings: {
              mainFinding: "Dificultades en control inhibitorio",
              interpretation: "Respuestas precipitadas antes de completar el procesamiento de la instrucción.",
              functionalImpact: "Conflictos sociales leves por no respetar turnos.",
              recommendation: "Entrenamiento en autoinstrucciones e inhibición.",
              observedBehavior: "Respondía sin escuchar el final de la instrucción."
            }
          }
        }
      }`;


const targetStr1 = `          }
        }
      }
    ]
  },
  {
    id: "EXP-2026-0228D",`;

const replacement1 = `          }
        }
      },
      ${wiscEvaluationStr},
      ${humanFigureEvaluationStr},
      ${frostigEvaluationStr}
    ]
  },
  {
    id: "EXP-2026-0228D",`;

content = content.replace(targetStr1, replacement1);


// now for Dominick, finding the end of his Tepsi test.
const targetStr2 = `              recommendation: "Estimulación mediante canciones y narrativas interactivas.",
              observedBehavior: "La conducta del paciente fue adecuada frente al estímulo, Dominio vocabulario de reconocimiento reportado."
            }, 
          }
        }
      }
    ]
  }
];`;

const replacement2 = `              recommendation: "Estimulación mediante canciones y narrativas interactivas.",
              observedBehavior: "La conducta del paciente fue adecuada frente al estímulo, Dominio vocabulario de reconocimiento reportado."
            }, 
          }
        }
      },
      ${connersEvaluationStr}
    ]
  }
];`;

// let's grab the actual string by looking at App.tsx
// wait, I can just replace the ']\n  }\n];' at the end of the file/DB.

const finalStr = `]
  }
];`;
content = content.replace(finalStr, `,
      ${connersEvaluationStr}
    ]
  }
];`);

// Also fix the avatarStyle typo for Dom
content = content.replace('avatarStyle: "bg-gradient-to-br from-[#0f172a,] to-[#1e293b]",', 'avatarStyle: "bg-gradient-to-br from-[#0f172a] to-[#1e293b]",');

fs.writeFileSync('src/App.tsx', content);
