import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, X, Download } from 'lucide-react';

export const ReportModal = ({ isOpen, onClose, activeTest, patient }: any) => {
  if (!isOpen) return null;

  const isBender = activeTest?.testId === 'bender';
  const isTdah = activeTest?.testId === 'tdah-5';
  const isVayer = activeTest?.testId === 'vayer';
  const isTepsi = activeTest?.testId === 'tepsi';
  const isFrostig = !isBender && !isTdah && !isVayer && !isTepsi;

  const titleText = isBender ? 'Evaluación del Desarrollo Test Guestáltico Visomotor de Bender' : isTdah ? 'Test TDAH-5' : isVayer ? 'REPORTE DE EVALUACIÓN PSICOMOTORA' : isTepsi ? 'Test TEPSI' : 'Evaluación del Desarrollo Método de Percepción Visual de Frostig (DTVP-3)';
  const dateText = isBender ? '28 de febrero de 2026' : isTdah ? '4 de Mayo de 2026' : isVayer ? '22 de abril de 2026' : isTepsi ? '28 de febrero de 2026' : '29 de marzo de 2026';
  const pdfName = isBender ? 'BENDER_KOPPITZ_EXP2026.pdf' : isTdah ? 'TDAH5_EXP2026.pdf' : isVayer ? 'VAYER_EXP2026.pdf' : isTepsi ? 'TEPSI_EXP2026.pdf' : 'DTVP3_FROSTIG_EXP2026.pdf';
  const mainTitle = isBender ? 'TEST GUESTÁLTICO VISOMOTOR DE BENDER (SISTEMA DE KOPPITZ)' : isTdah ? '(EVALUACIÓN MULTIDIMENSIONAL TDAH-5)' : isVayer ? 'TEST DE PIERRE VAYER (FORMATO ADAPTADO)' : isTepsi ? '(TEST DE DESARROLLO PSICOMOTOR 2-5 AÑOS - TEPSI)' : 'MÉTODO DE EVALUACIÓN DE LA PERCEPCIÓN VISUAL DE FROSTIG, 3RA EDICIÓN (DTVP-3)';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ y: 50, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 20, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#f8f9fa] text-[#24292f] rounded-xl shadow-2xl flex flex-col overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="font-serif text-lg font-semibold text-gray-900">Reporte Original APA 7</h3>
                <p className="text-xs text-gray-500 font-mono">{pdfName}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-2 text-sm font-medium">
                <Download size={16} />
                <span className="hidden sm:inline">Exportar PDF</span>
              </button>
              <button onClick={onClose} className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Document Content - APA Style */}
          <div className="flex-1 overflow-y-auto p-8 sm:p-12 font-serif text-base leading-relaxed bg-white selection:bg-blue-200">
            <div className="max-w-2xl mx-auto">
              
              {/* Cover Page Elements */}
              <div className="text-center mb-16">
                <p className="mb-8">{titleText}</p>
                <div className="mb-8">
                  <p>Alumnos:</p>
                  <p>Wendy Melany Elvira Morales</p>
                  <p>Maybelin Marina Gaspar Ayala</p>
                  <p>Josemaria Mota Gonzalez</p>
                  <p>Guillermo Annuar Sandoval Flores</p>
                  <p>Mariana Morales Portillo</p>
                </div>
                <div className="mb-8">
                  <p>Facultad de Psicología, BUAP</p>
                  <p>Materia: Evaluación del desarrollo</p>
                  <p>Profesora: Francisca Coyotecatl Fabian</p>
                  <p>{dateText}</p>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-center font-bold mb-8">REPORTE DE RESULTADOS<br/>{mainTitle}</h1>

              {/* ID Data */}
              {isBender ? (
                <>
                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">DATOS DE IDENTIFICACIÓN</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-8 ml-4">
                    <p><strong>Nombre:</strong> {patient?.name}</p>
                    <p><strong>Edad:</strong> {patient?.age}</p>
                    <p><strong>Fecha de aplicación:</strong> 10 de marzo de 2026</p>
                    <p><strong>Ocupación:</strong> Estudiante</p>
                    <p><strong>Escolaridad:</strong> Primaria</p>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">DATOS DE LOS PADRES</h2>
                  <div className="mb-8 ml-4 space-y-4">
                    <div>
                      <p><strong>Nombre del padre:</strong> Fernando Pérez</p>
                      <p>Edad: 32 años | Ocupación: Asesor Comercial | Escolaridad: Licenciatura</p>
                    </div>
                    <div>
                      <p><strong>Nombre de la madre:</strong> Carmen Cecilia Morales</p>
                      <p>Edad: 38 años | Ocupación: Maestra | Escolaridad: Licenciatura</p>
                    </div>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">MOTIVO DE CONSULTA</h2>
                  <p className="mb-8 ml-4 indent-8">Evaluación de exploración del desarrollo con fines académicos.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">INSTRUMENTO</h2>
                  <p className="mb-8 ml-4 indent-8">
                    <strong>Ficha técnica y descripción de la prueba:</strong> Se aplicó el Test Guestáltico Visomotor de Bender, utilizando el Sistema de Puntuación de Elizabeth Münsterberg Koppitz (1964). Esta prueba consiste en 9 tarjetas de estímulo con diseños geométricos que el evaluado debe copiar. De acuerdo con el manual, la prueba tiene como objetivo evaluar la función guestáltica visomotora en niños. Mediante este sistema se puede detectar: madurez para el aprendizaje, problemas en la lectura, nivel de desarrollo de la percepción visual y coordinación motriz, así como la presencia de posibles dificultades emocionales o indicadores de disfunción neurológica. La escala de maduración abarca edades desde los 5 hasta los 10 años 11 meses e incluye 30 categorías de distorsión evaluables (distorsión de forma, rotación, integración, etc.), además de contar con una escala independiente de Indicadores Emocionales.
                  </p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">PROCEDIMIENTO</h2>
                  <p className="mb-8 ml-4 indent-8">
                    <strong>Tipo de Aplicación:</strong> Individual. <strong>Ambiente:</strong> Tranquilo, bien iluminado y sin distracciones. <strong>Materiales:</strong> 9 tarjetas estímulo del Test de Bender, hojas de papel en blanco tamaño carta, lápiz del No. 2 y una goma de borrar.
                  </p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">RESULTADOS</h2>
                  <p className="mb-8 ml-4 indent-8">
                    A continuación, se presentan los resultados obtenidos divididos en las dos escalas principales que evalúa el sistema de Koppitz: la Escala de Maduración Visomotora y los Indicadores Emocionales.
                  </p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">ANÁLISIS CUANTITATIVO</h2>
                  <div className="overflow-x-auto mb-8 ml-4">
                    <table className="w-full border-collapse border border-gray-300 text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left">ÁREA EVALUADA</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">PUNTAJE OBTENIDO</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">RANGO ESPERADO</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">INTERPRETACIÓN</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Escala de Maduración Visomotora</td>
                          <td className="border border-gray-300 px-4 py-3">2 errores</td>
                          <td className="border border-gray-300 px-4 py-3">1.6 ± 1.69<br/><span className="text-xs text-gray-500">(0 a 3.3)</span></td>
                          <td className="border border-gray-300 px-4 py-3">Nivel acorde. Edad equiv: 9a 0m - 9a 11m.</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Indicadores Emocionales</td>
                          <td className="border border-gray-300 px-4 py-3">2 indicadores</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">-</td>
                          <td className="border border-gray-300 px-4 py-3">Sin significación clínica grave. Rasgos impulsividad compensados.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">ANÁLISIS CUALITATIVO</h2>
                  <p className="mb-8 ml-4 indent-8">
                    <strong>Observaciones del infante ante la prueba:</strong> Al inicio de la evaluación se mostró un poco ansiosa al creer que se trataba de un examen; sin embargo, al explicarle que no había respuestas ni buenas ni malas y que solo tenía que dibujar, logró relajarse. Empezó la prueba con seguridad y se mostró emocionada por dibujar rápido, pero tratando de ser lo más exacta que podía. Llegó a utilizar la goma de borrar un par de veces para corregir sus dibujos sin llegar a desesperarse. Adicionalmente, se mostró muy curiosa y motivada por querer saber sus resultados. Durante toda la aplicación evidenció un adecuado nivel de concentración y control sobre la tarea, mostrando confianza en sí misma, analizando antes de copiar y mostrándose satisfecha con el resultado final. Tiempo de ejecución: 6 minutos (dentro del límite normal de 4 a 8 minutos para su edad).
                  </p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">INTERPRETACIÓN DE LOS RESULTADOS</h2>
                  <div className="mb-8 ml-4 space-y-4">
                    <p className="indent-8">
                      <strong>1. Nivel de Maduración Visomotriz:</strong> La evaluada obtuvo un puntaje directo de 2 errores (Figura A: Desproporción; Figura 7: Integración). Este resultado se encuentra perfectamente dentro del intervalo normativo esperado para su grupo de edad cronológica (de 0 a 3.3 errores). Su desempeño refleja una edad visomotora equivalente de entre 9 años y 0 meses a 9 años y 11 meses, ubicándose en el percentil 40. Esto indica que Andrea cuenta con una percepción visual, integración visomotriz y coordinación motora fina maduras y completamente acordes a su etapa de desarrollo. No existen indicadores de retraso madurativo ni de disfunción neurológica.
                    </p>
                    <p className="indent-8">
                      <strong>2. Indicadores Emocionales:</strong> En la evaluación se identificó la presencia de 2 indicadores emocionales:
                    </p>
                    <ol className="list-decimal pl-8 ml-8 space-y-2">
                      <li><strong>Gran tamaño (Macro grafismo):</strong> Asociado comúnmente con tendencias de "acting out" (descarga de impulsos hacia afuera).</li>
                      <li><strong>Repaso del dibujo o de los trazos:</strong> Relacionado con impulsividad y agresividad.</li>
                    </ol>
                    <p className="indent-8 mt-4">
                      De acuerdo con el sistema de Koppitz, se requiere la presencia de 3 o más indicadores para que exista una significación estadística de desajuste emocional. Al presentar únicamente 2 indicadores, se infiere que, si bien Andrea puede llegar a experimentar cierta impulsividad o reactividad (lo cual es congruente con la ansiedad inicial reportada antes de la prueba), cuenta con excelentes recursos de afrontamiento. Las observaciones conductuales denotan que logra compensar y controlar estos impulsos de manera efectiva mediante la concentración, el autoanálisis y la corrección de sus propios errores, resultando en una niña bien adaptada a su entorno.
                    </p>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">RECOMENDACIONES</h2>
                  <ul className="list-disc pl-8 mb-8 ml-4 space-y-3">
                    <li>Dado que el desarrollo visomotor es óptimo y maduro, no se requiere ningún tipo de intervención de tipo rehabilitatoria o de regularización académica en las áreas visoperceptuales.</li>
                    <li>Para apoyar en el manejo de la impulsividad leve (reflejada en los trazos remarcados y el tamaño de las figuras) y su ansiedad inicial ante las "evaluaciones", se sugiere continuar brindando un ambiente seguro donde se valide el proceso de aprendizaje por encima de la "perfección" o el resultado.</li>
                    <li>Considerando que en su anamnesis se reporta que el área que menos domina es el deporte, sería beneficioso fomentar actividades físicas o deportivas recreativas (sin enfoque competitivo estricto) para canalizar positivamente su energía e impulsividad (tendencias de acting out), fortaleciendo además su motricidad gruesa y confianza corporal.</li>
                  </ul>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">CONCLUSIÓN</h2>
                  <p className="mb-8 ml-4 indent-8">
                    Andrea presenta un desarrollo visomotor completamente normativo y maduro, correspondiendo exactamente a lo esperado para una niña de 9 años y 7 meses de edad. Sus habilidades de percepción y coordinación visomotriz se encuentran consolidadas, proporcionando una base sólida para su rendimiento escolar (lo cual concuerda con el reporte de su buen rendimiento en materias como español y matemáticas). A nivel emocional, es una niña bien adaptada que, aunque puede presentar rasgos sutiles de impulsividad, los regula de manera favorable a través de un adecuado control cognitivo, atención sostenida y capacidad de autocorrección.
                  </p>
                </>
              ) : isTdah ? (
                <>
                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">DATOS DE IDENTIFICACIÓN</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-8 ml-4">
                    <p><strong>Nombre:</strong> {patient?.name}</p>
                    <p><strong>Edad:</strong> {patient?.age}</p>
                    <p><strong>Fecha de aplicación:</strong> 15 de mayo de 2024</p>
                    <p><strong>Ocupación:</strong> Estudiante</p>
                    <p><strong>Escolaridad:</strong> 1º de Secundaria</p>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">DATOS DE LOS PADRES</h2>
                  <div className="mb-8 ml-4 space-y-4">
                    <div>
                      <p><strong>Nombre del padre:</strong> Juan Carlos García Pérez</p>
                      <p>Edad: 42 años | Ocupación: Empleado administrativo | Escolaridad: Licenciatura</p>
                    </div>
                    <div>
                      <p><strong>Nombre de la madre:</strong> Elena Ponce López</p>
                      <p>Edad: 39 años | Ocupación: Docente | Escolaridad: Licenciatura</p>
                    </div>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">MOTIVO DE CONSULTA</h2>
                  <p className="mb-8 ml-4 indent-8">Fernando es derivado a evaluación por motivos académicos. Se reporta un rendimiento escolar inconsistente durante el primer año de secundaria. Tanto docentes como padres buscan comprender si existe un perfil atencional subyacente que explique las dificultades para completar tareas y los errores frecuentes por omisión que se han acentuado con la transición de nivel educativo.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">INSTRUMENTO</h2>
                  <p className="mb-8 ml-4 indent-8">
                    <strong>Ficha técnica:</strong> Se aplicó la prueba TDAH-5, un instrumento estandarizado que evalúa síntomas de inatención, hiperactividad e impulsividad según los criterios del DSM-5. Se recolectó información de dos informantes clave (padres y maestros) para realizar un análisis comparativo de la conducta en diferentes contextos.
                  </p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">PROCEDIMIENTO</h2>
                  <p className="mb-8 ml-4 indent-8">La evaluación incluyó una sesión individual con el menor y la aplicación de escalas de observación para la escuela y el hogar.</p>
                  <p className="mb-8 ml-4 indent-8"><strong>Observaciones generales:</strong> Fernando se mostró colaborador y dispuesto al trabajo, aunque su rendimiento fluctuó notablemente a lo largo de la sesión de evaluación debido a la fatiga cognitiva.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">RESULTADOS</h2>
                  <p className="mb-8 ml-4 indent-8">Se presenta la comparación de los resultados obtenidos a partir de las observaciones en el hogar y en la escuela, integrando los datos cuantitativos recolectados de la gráfica.</p>
                  
                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">Análisis Cuantitativo Comparativo</h2>
                  <div className="overflow-x-auto mb-8 ml-4">
                    <table className="w-full border-collapse border border-gray-300 text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left">Índice Evaluado</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Puntaje Escuela</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Puntaje Casa</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Interpretación Conjunta</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Índice de TDAH (Global)</td>
                          <td className="border border-gray-300 px-4 py-3">85</td>
                          <td className="border border-gray-300 px-4 py-3">92</td>
                          <td className="border border-gray-300 px-4 py-3">Discrepancia Situacional</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Índice de Inatención</td>
                          <td className="border border-gray-300 px-4 py-3">80</td>
                          <td className="border border-gray-300 px-4 py-3">90</td>
                          <td className="border border-gray-300 px-4 py-3">Déficit marcado en escuela</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Índice de Hip./Impulsividad</td>
                          <td className="border border-gray-300 px-4 py-3">95</td>
                          <td className="border border-gray-300 px-4 py-3">100</td>
                          <td className="border border-gray-300 px-4 py-3">Rango Promedio</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">Análisis Cualitativo Integrado</h2>
                  <p className="mb-8 ml-4 indent-8">Los resultados muestran una diferencia situacional significativa. En la escuela, los síntomas de inatención son más severos (Puntaje: 80), ubicándose en un nivel bajo. Esto indica que el entorno del aula, con mayor carga de distractores y demandas de atención dividida, exacerba su dificultad. En el hogar, el rendimiento atencional mejora (Puntaje: 90), ubicándose en el límite inferior del rango promedio.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">CONTEXTO SOCIO-CULTURAL</h2>
                  <ul className="list-disc pl-8 mb-8 ml-4 space-y-3">
                    <li><strong>Entorno Familiar y Expectativas:</strong> Fernando se desenvuelve en un ambiente urbano de clase media-alta, donde ambos padres poseen formación universitaria. Existe una cultura familiar que otorga un valor prioritario al éxito académico y a la estabilidad (representada en el promedio histórico de 8.0). Esta presión cultural puede generar una carga de ansiedad adicional ante la percepción de "no cumplir" con el estándar familiar.</li>
                    <li><strong>Transición a la Secundaria:</strong> Socialmente, el paso a la secundaria implica un cambio de paradigma: Fernando ha pasado de tener un docente guía a múltiples profesores con estilos diversos. Culturalmente, se espera del adolescente una autonomía que sus funciones ejecutivas actuales no logran sustentar, lo que genera una brecha entre lo que la sociedad escolar demanda y su capacidad de respuesta.</li>
                    <li><strong>Uso de Tecnologías y Estímulos:</strong> Como nativo digital, Fernando tiene un acceso fluido a dispositivos electrónicos. Se identifica que el estilo de consumo de información (inmediato y fragmentado) compite con la demanda de lectura profunda y análisis prolongado que requiere la escuela, actuando como un factor ambiental que intensifica la dispersión atencional.</li>
                    <li><strong>Red de Apoyo Social:</strong> Fernando posee una red social sana, sin embargo, el grupo de pares a esta edad tiende a valorar la rapidez y la agilidad social, lo que en ocasiones puede inhibir a Fernando cuando se siente rezagado en tareas grupales debido a su inatención.</li>
                  </ul>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">INTERPRETACIÓN DE LOS RESULTADOS</h2>
                  <p className="mb-8 ml-4 indent-8">El perfil de Fernando indica que su principal desafío es la atención sostenida en contextos académicos. La estabilidad de las puntuaciones de hiperactividad en ambos contextos confirma que no presenta problemas de conducta motora o impulsividad conductual. La discrepancia sugiere un agotamiento de recursos ejecutivos ante la complejidad y autonomía requerida en las materias de secundaria.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">RECOMENDACIONES</h2>
                  <h3 className="font-semibold mb-2 ml-4">En la Escuela</h3>
                  <ul className="list-disc pl-8 mb-4 ml-4 space-y-2">
                    <li><strong>Ubicación preferencial:</strong> Posicionar al alumno en las primeras filas, minimizando la cercanía a ventanas o pasillos.</li>
                    <li><strong>Segmentación de instrucciones:</strong> Descomponer indicaciones complejas en pasos breves y numerados.</li>
                    <li><strong>Adecuación de tiempo:</strong> Brindar un incremento del 25% en el tiempo para evaluaciones escritas.</li>
                  </ul>
                  <h3 className="font-semibold mb-2 ml-4">En el Hogar</h3>
                  <ul className="list-disc pl-8 mb-8 ml-4 space-y-2">
                    <li><strong>Ambiente de estudio estructurado:</strong> Designar un espacio físico exclusivo, libre de dispositivos electrónicos innecesarios.</li>
                    <li><strong>Gestión de la fatiga:</strong> Aplicar técnicas de manejo de tiempo (ej. técnica Pomodoro).</li>
                    <li><strong>Refuerzo positivo contingente:</strong> Valorar el esfuerzo por la finalización de metas intermedias.</li>
                  </ul>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">CONCLUSIÓN</h2>
                  <p className="mb-8 ml-4 indent-8">Fernando presenta un perfil de predominio Inatento. Sus dificultades no derivan de una falta de capacidad, sino de una vulnerabilidad en los mecanismos de filtrado atencional exacerbada por factores contextuales y la transición evolutiva propia de su edad.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">ANEXOS</h2>
                  <div className="mb-16 ml-4 space-y-4">
                    <div>
                      <h3 className="font-semibold">ANEXO A: ANAMNESIS CLÍNICA</h3>
                      <p className="mt-2"><strong>Historia Escolar y Rendimiento:</strong> Fernando ha cursado la educación primaria manteniendo de manera sostenida un promedio general de 8.0. Se describe como un alumno que "logra cumplir, pero con un esfuerzo atencional mayor al de sus pares". Actualmente, en 1º de Secundaria, se observa una fluctuación en su desempeño debido a la demanda de autonomía que supera sus recursos actuales de compensación.</p>
                    </div>
                    <div className="mt-4">
                      <h3 className="font-semibold">ANEXO B: OBSERVACIONES CLÍNICAS DURANTE LA EVALUACIÓN</h3>
                      <ul className="list-disc pl-8 mt-2 space-y-1">
                        <li><strong>Esfera Atencional:</strong> Latencia de respuesta incrementada ante tareas visuales complejas.</li>
                        <li><strong>Procesamiento Cognitivo:</strong> Estilo cauteloso en tareas nuevas; impulsividad cognitiva ante la fatiga.</li>
                        <li><strong>Conducta Motora:</strong> Ausencia de inquietud motora severa. Logró permanecer sentado toda la sesión.</li>
                      </ul>
                    </div>
                  </div>
                </>
              ) : isVayer ? (
                <>
                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">I. DATOS DE IDENTIFICACIÓN</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-8 ml-4">
                    <p><strong>Nombre del evaluado:</strong> {patient?.name}</p>
                    <p><strong>Edad cronológica:</strong> {patient?.age}</p>
                    <p><strong>Fecha de evaluación:</strong> 22 de abril de 2026</p>
                    <p><strong>Evaluador:</strong> Wendy Melany Elvira Morales</p>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">II. MOTIVO DE EVALUACIÓN</h2>
                  <p className="mb-8 ml-4 indent-8">El presente informe tiene como objetivo principal determinar el nivel de desarrollo psicomotor global del menor, a través de la exploración cualitativa y cuantitativa de sus conductas neuromotrices básicas. Basado en los principios teóricos de Pierre Vayer —quien postula la indivisibilidad entre la madurez del cuerpo y la mente—, la evaluación busca analizar la estrecha relación entre su estructuración espacial, temporal, perceptiva y su coordinación motriz para determinar su Edad Psicomotora (EPM) real y su armonía evolutiva.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">III. OBSERVACIONES DE LA CONDUCTA</h2>
                  <p className="mb-8 ml-4 indent-8">Durante la aplicación de la prueba, el menor presentó una actitud sumamente favorable. Al inicio se mostró intrigado, participativo y con entusiasmo; mientras iba realizando los ejercicios y evaluaciones, mostró interés, energía y felicidad. Hizo algunas preguntas sobre la realización de ejercicios, pero con mucha tranquilidad terminó cada actividad. Se mantuvo con una buena energía y actitud durante todo el desarrollo de la prueba.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">IV. RESULTADOS CUANTITATIVOS</h2>
                  <div className="mb-4 ml-4 flex gap-4 text-sm bg-gray-50 p-2 rounded justify-center items-center">
                    <span><strong className="text-green-600">✓ (2 pts)</strong> = Lo logra adecuadamente</span>
                    <span><strong className="text-orange-500">⚠ (1 pt)</strong> = Lo logra con dificultad</span>
                    <span><strong className="text-red-600">✗ (0 pts)</strong> = No lo logra</span>
                  </div>
                  <p className="mb-4 ml-4"><strong>Edad: 4 – 5 años (Nivel Base Consolidado)</strong></p>
                  <p className="mb-8 ml-4 text-gray-600 italic">* Bloque NO APLICADO. Se asume consolidación basal debido al óptimo rendimiento de Mateo en estadios superiores.</p>

                  <h3 className="font-semibold mb-2 ml-4">Edad: 6 – 7 años (Nivel de Edad Cronológica)</h3>
                  <div className="overflow-x-auto mb-8 ml-4">
                    <table className="w-full border-collapse border border-gray-300 text-sm">
                      <thead className="bg-[#e2e8f0]">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left">Área</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Indicador</th>
                          <th className="border border-gray-300 px-4 py-2 text-center">Ejecución</th>
                          <th className="border border-gray-300 px-4 py-2 text-center">Puntaje</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Coordinación</td>
                          <td className="border border-gray-300 px-4 py-3">Corre y se detiene con control</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-600 font-bold">✓</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">2</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Espacio</td>
                          <td className="border border-gray-300 px-4 py-3">Se ubica (arriba/abajo, cerca/lejos)</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-600 font-bold">✓</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">2</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Tiempo</td>
                          <td className="border border-gray-300 px-4 py-3">Sigue ritmos simples</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-600 font-bold">✓</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">2</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Percepción</td>
                          <td className="border border-gray-300 px-4 py-3">Copia figuras complejas</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-600 font-bold">✓</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">2</td>
                        </tr>
                        <tr className="bg-gray-50 font-bold">
                          <td colSpan={3} className="border border-gray-300 px-4 py-3 text-right">Subtotal Alcanzado</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-700">8 / 8</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="font-semibold mb-2 ml-4">Edad: 8 – 9 años (Zona de Desarrollo Superior)</h3>
                  <div className="overflow-x-auto mb-8 ml-4">
                    <table className="w-full border-collapse border border-gray-300 text-sm">
                      <thead className="bg-[#e2e8f0]">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left">Área</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">Indicador</th>
                          <th className="border border-gray-300 px-4 py-2 text-center">Ejecución</th>
                          <th className="border border-gray-300 px-4 py-2 text-center">Puntaje</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Coordinación</td>
                          <td className="border border-gray-300 px-4 py-3">Control corporal preciso</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-orange-500 font-bold">⚠</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">1</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Espacio</td>
                          <td className="border border-gray-300 px-4 py-3">Maneja derecha/izquierda en otros</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-600 font-bold">✓</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">2</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Tiempo</td>
                          <td className="border border-gray-300 px-4 py-3">Ordena secuencias correctamente</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-orange-500 font-bold">⚠</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">1</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3">Percepción</td>
                          <td className="border border-gray-300 px-4 py-3">Organización visoespacial adecuada</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-600 font-bold">✓</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">2</td>
                        </tr>
                        <tr className="bg-gray-50 font-bold">
                          <td colSpan={3} className="border border-gray-300 px-4 py-3 text-right">Subtotal Alcanzado</td>
                          <td className="border border-gray-300 px-4 py-3 text-center text-green-700">6 / 8</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">V. INTERPRETACIÓN DE RESULTADOS</h2>
                  <div className="bg-[#f0f9ed] p-4 rounded-lg mb-6 ml-4 border border-[#c6e5b9]">
                    <p><strong>Edad Cronológica (EC):</strong> 6 años</p>
                    <p><strong>Edad Psicomotora (EPM):</strong> 8-9 años</p>
                    <p className="mt-2 text-green-800"><strong>Resultado:</strong> Desarrollo Psicomotor Avanzado (Precocidad)</p>
                  </div>
                  <h3 className="font-semibold mb-2 ml-4">Justificación Clínica y Funcional:</h3>
                  <p className="mb-4 ml-4 indent-8">A partir del análisis cuantitativo, se evidencia que Mateo posee un perfil psicomotor sobresaliente en relación a su edad cronológica. No fue necesario evaluar el bloque basal (4-5 años) dada la obvia madurez inicial que presentó para las tareas. Al evaluar su nivel cronológico correspondiente (6 a 7 años), el menor superó las pruebas con un éxito rotundo (obteniendo 8/8 puntos), demostrando un absoluto dominio de la coordinación, espacio, ritmo perceptivo y copia de figuras complejas que se espera para un niño de 6 años.</p>
                  <p className="mb-8 ml-4 indent-8">Lo verdaderamente destacable de su perfil es su incursión en el bloque superior de 8 a 9 años. En este nivel, Mateo logró consolidar el 75% de las tareas (6 de 8 puntos posibles), destacando excepcionalmente en su capacidad de "Organización visoespacial" y en "Manejar la derecha/izquierda en otros", competencias cognitivo-motoras que suelen madurar de forma más tardía. Las ligeras dudas presentadas en el control corporal preciso y las secuencias temporales son áreas de oportunidad mínimas y normales para su edad. Esta ejecución tan eficiente y estructurada eleva su Edad Psicomotora (EPM) global a la franja de los 8 años, lo que indica un franco adelanto evolutivo.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">VI. CONCLUSIONES Y PLAN DE ACCIÓN</h2>
                  <h3 className="font-semibold mb-2 ml-4">Conclusión General:</h3>
                  <p className="mb-6 ml-4">Mateo presenta una precocidad psicomotriz excepcional. Este adelanto en su estructura motora y perceptiva está fuertemente impulsado por su excelente actitud actitudinal: su tolerancia a la frustración (que sabe manejar y superar para alcanzar el logro), su gran motivación y su disposición participativa. Estos recursos psicoafectivos le han permitido integrar precozmente aprendizajes que le auguran un gran éxito en la adquisición de procesos académicos y cognitivos complejos.</p>

                  <h3 className="font-semibold mb-2 ml-4">Recomendaciones Clínicas y Educativas (Enfoque de Enriquecimiento):</h3>
                  <ul className="list-disc pl-8 mb-8 ml-4 space-y-3">
                    <li><strong>Actividades de Enriquecimiento Cognitivo-Motor:</strong> Aprovechando su avanzada organización visoespacial, se sugiere introducir a Mateo a actividades de ensamblaje tridimensional complejo (mecanos, construcción con planos, origamis o robótica infantil básica).</li>
                    <li><strong>Retos de Coordinación Temporal:</strong> Para consolidar las leves dudas presentadas en el nivel de 8-9 años, puede beneficiarse de actividades artísticas que requieran seguir secuencias temporales estrictas, como aprender a tocar un instrumento musical de percusión o juegos de ritmos estructurados.</li>
                    <li><strong>Deportes de Precisión:</strong> Para afinar el "control corporal preciso" (donde obtuvo 1 punto en el nivel superior), los deportes que requieren control segmentario fino y equilibrio (como las artes marciales infantiles, gimnasia o natación) serían estímulos excelentes para él.</li>
                    <li><strong>Retos Estimulantes:</strong> Es fundamental que tanto en casa como en el aula se le sigan presentando desafíos acordes a su capacidad real y no solo a su edad cronológica. Esto evitará que pierda el interés y ayudará a canalizar de forma positiva su gran energía y perseverancia.</li>
                  </ul>
                </>
              ) : isTepsi ? (
                <>
                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">DATOS DE IDENTIFICACIÓN</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-8 ml-4">
                    <p><strong>Nombre:</strong> {patient?.name}</p>
                    <p><strong>Edad:</strong> 5 años meses: 8 (y 16 días)</p>
                    <p><strong>Fecha de aplicación:</strong> 28 de febrero de 2026</p>
                    <p><strong>Ocupación:</strong> Estudiante</p>
                    <p><strong>Escolaridad:</strong> 3° de Preescolar (Turno matutino) - Instituto Cristina Lomelí</p>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">DATOS DE LOS PADRES</h2>
                  <div className="mb-8 ml-4 space-y-4">
                    <div>
                      <p><strong>Nombre del padre:</strong> No aplica (Figura paterna no presente / Familia disgregada)</p>
                      <p>Edad: N/A | Ocupación: N/A | Escolaridad: N/A</p>
                    </div>
                    <div>
                      <p><strong>Nombre de la madre:</strong> Wendy Monserrath Ayala Ayala</p>
                      <p>Edad: 23 años (aprox.) | Ocupación: Técnico Superior | Escolaridad: Superior Técnico</p>
                    </div>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">MOTIVO DE CONSULTA</h2>
                  <p className="mb-8 ml-4 indent-8">Evaluación integral del desarrollo psicomotor solicitada para monitorear el nivel de madurez en las áreas de coordinación, lenguaje y motricidad. Se integra la exploración de antecedentes clínicos perinatales y del entorno familiar como parte del seguimiento preventivo previo a su ingreso a la educación primaria.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">INSTRUMENTO</h2>
                  <p className="mb-4 ml-4"><strong>Ficha técnica:</strong> Test de Desarrollo Psicomotor 2-5 años (TEPSI).</p>
                  <ul className="list-disc pl-8 mb-8 ml-4 space-y-2">
                    <li><strong>Autoras:</strong> I.M. Haeussler y T. Marchant.</li>
                    <li><strong>Descripción de la prueba:</strong> Es un instrumento de tamizaje ("screening") diseñado para evaluar el desarrollo psicomotor de niños entre 2 y 5 años de edad. Mide el rendimiento a través de la observación directa de conductas frente a situaciones propuestas en tres áreas fundamentales: Coordinación (motricidad fina, manipulación y grafomotricidad), Lenguaje (comprensivo y expresivo) y Motricidad (gruesa, equilibrio y control corporal). <br/><span className="text-gray-600 text-sm italic">(Nota: Debido a la edad de 5 años y 8 meses del paciente, se utilizó el baremo máximo del test - G6 - como referencia clínica).</span></li>
                  </ul>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">PROCEDIMIENTO</h2>
                  <ul className="mb-8 ml-4 space-y-2">
                    <li><strong>Aplicación:</strong> Individual.</li>
                    <li><strong>Ambiente:</strong> Tranquilo, bien iluminado y sin distractores.</li>
                    <li><strong>Materiales:</strong> Batería estandarizada del TEPSI.</li>
                    <li><strong>Observaciones del comportamiento del niño:</strong> Durante la sesión, Dominick mostró una excelente disposición, atención sostenida y motivación frente a las tareas. Interactuó de forma adecuada con el evaluador, mostrándose como un niño accesible, obediente y alegre. Su nivel de atención e inhibición de impulsos durante la prueba clínica fue óptimo, sin presentar signos de fatiga.</li>
                  </ul>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">RESULTADOS</h2>
                  <p className="mb-8 ml-4 indent-8">A continuación, se presentan los resultados obtenidos por área evaluada, incluyendo la puntuación estandarizada (Puntaje T), el rango esperado y la interpretación diagnóstica:</p>
                  
                  <h3 className="font-semibold mb-2 ml-4 uppercase text-sm tracking-wider">ANÁLISIS CUANTITATIVO</h3>
                  <div className="overflow-x-auto mb-8 ml-4">
                    <table className="w-full border-collapse border border-gray-300 text-sm">
                      <thead className="bg-[#e2e8f0]">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left">ÁREA EVALUADA</th>
                          <th className="border border-gray-300 px-4 py-2 text-center">PUNTAJE OBTENIDO</th>
                          <th className="border border-gray-300 px-4 py-2 text-center">RANGO ESPERADO</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">INTERPRETACIÓN</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Subtest Coordinación</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">T = 62 (PB: 15/16)</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">Puntaje T ≥ 40 puntos</td>
                          <td className="border border-gray-300 px-4 py-3">Normalidad (Rendimiento superior al promedio)</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Subtest Lenguaje</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">T = 50 (PB: 20/24)</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">Puntaje T ≥ 40 puntos</td>
                          <td className="border border-gray-300 px-4 py-3">Normalidad (Rendimiento en el promedio normativo)</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Subtest Motricidad</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">T = 64 (PB: 12/12)</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">Puntaje T ≥ 40 puntos</td>
                          <td className="border border-gray-300 px-4 py-3">Normalidad (Rendimiento muy superior al promedio)</td>
                        </tr>
                        <tr className="bg-gray-50">
                          <td className="border border-gray-300 px-4 py-3 font-bold">TEST TOTAL</td>
                          <td className="border border-gray-300 px-4 py-3 font-bold text-center text-blue-600">T = 59 (PB: 47/52)</td>
                          <td className="border border-gray-300 px-4 py-3 font-bold text-center">Puntaje T ≥ 40 puntos</td>
                          <td className="border border-gray-300 px-4 py-3 font-bold text-green-700">NORMALIDAD GLOBAL</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h3 className="font-semibold mb-2 ml-4 uppercase text-sm tracking-wider">ANÁLISIS CUALITATIVO</h3>
                  <p className="mb-8 ml-4 indent-8"><strong>Observaciones del niño ante la prueba:</strong> Dominick abordó la prueba con seguridad y precisión. En las actividades manipulativas y de grafomotricidad, demostró un manejo fluido del material, logrando las figuras geométricas y la figura humana con gran exactitud. Físicamente, sus movimientos son coordinados y ágiles, logrando un puntaje perfecto en motricidad. En el área verbal, aunque fue su puntaje comparativo más bajo, comprendió todas las consignas sin requerir repeticiones y estructuró sus respuestas de manera coherente, concordando con sus antecedentes de desarrollo del lenguaje a edades normativas.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">INTERPRETACIÓN DE LOS RESULTADOS</h2>
                  <p className="mb-4 ml-4 indent-8">Los puntajes cuantitativos y la observación clínica indican que el desarrollo psicomotor de Dominick se encuentra dentro de los parámetros de normalidad, logrando compensar satisfactoriamente factores de riesgo perinatales leves reportados en su historia clínica (parto por cesárea y llanto retardado).</p>
                  <ul className="list-disc pl-8 mb-8 ml-4 space-y-2">
                    <li><strong>Identificación de Fortalezas:</strong> Dominick se desempeña significativamente por encima del rango esperado en las áreas de <strong>Motricidad Gruesa</strong> y <strong>Coordinación Visomotora</strong>. Posee un control postural, equilibrio y destreza fina excepcionales. Cognitivamente es capaz de organizar secuencias y comprender conceptos abstractos. A nivel afectivo, cuenta con una sólida base de apoyo por parte de su madre, hermano y abuelos maternos, lo cual fomenta su estabilidad emocional.</li>
                    <li><strong>Identificación de Áreas de Atención:</strong> A pesar de que el <strong>Lenguaje</strong> se encuentra en un nivel normativo adecuado, es el área donde tiene menor puntaje relativo, por lo que requiere estimulación continua. Además, de la anamnesis se extrae que presenta una <strong>dependencia parcial en hábitos de autocuidado</strong> (vestido) y <strong>tendencia a la pasividad/rol dirigido</strong> en su socialización con pares, aspectos que requieren atención pedagógica y familiar antes de su ingreso a primaria.</li>
                  </ul>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">RECOMENDACIONES</h2>
                  <ol className="list-decimal pl-8 mb-8 ml-4 space-y-3">
                    <li><strong>Fomento de la Autonomía Personal (Autovalimiento):</strong> Se recomienda entrenar progresivamente la secuencia del vestido (abotonar, subir cierres, ponerse los zapatos). A pesar de poseer una motricidad fina excelente, requiere motivación para realizar estas tareas por sí mismo antes de ser asistido por sus cuidadores.</li>
                    <li><strong>Desarrollo de Habilidades Sociales y Asertividad:</strong> Propiciar mayor interacción en juegos no estructurados con niños de su edad. Incentivarlo a proponer reglas de juego y asumir roles de liderazgo paulatino para disminuir su pasividad e inhibición social en grupos.</li>
                    <li><strong>Actividades de Estimulación Cognitiva y de Lenguaje:</strong> Utilizar sus fuertes intereses (dinosaurios, rompecabezas, carros y trenes) como herramientas para la lectura compartida, categorización y ampliación de vocabulario, fortaleciendo así su área de lenguaje.</li>
                    <li><strong>Seguimiento Médico:</strong> Mantener el control pediátrico regular y su esquema de vacunación vigente.</li>
                  </ol>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">CONCLUSIÓN</h2>
                  <p className="mb-8 ml-4 indent-8"><strong>Síntesis:</strong> Dominick Ayala Ayala, de 5 años y 8 meses, presenta un <strong>desarrollo psicomotor global Normal</strong> (Puntaje T=59), destacando como fortalezas primordiales su excelente motricidad gruesa y coordinación fina. Posee un lenguaje acorde a su edad y un entorno familiar protector. Las áreas principales a trabajar a corto plazo son el fomento de su independencia en el autocuidado diario y el impulso de su iniciativa y asertividad social, lo cual garantizará una transición muy exitosa a la educación primaria.</p>
                </>
              ) : (
                <>
                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">1. DATOS DE IDENTIFICACIÓN</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2 mb-8 ml-4">
                    <p><strong>Nombre:</strong> {patient?.name}</p>
                    <p><strong>Edad:</strong> {patient?.age}</p>
                    <p><strong>Fecha de nacimiento:</strong> 19 de abril de 2017</p>
                    <p><strong>Escolaridad:</strong> Primaria</p>
                    <p><strong>Fecha de evaluación:</strong> 29 de marzo de 2026</p>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">2. MOTIVO DE CONSULTA</h2>
                  <p className="mb-8 ml-4 indent-8">Evaluación del desarrollo de la percepción visual y la integración visomotriz con fines de exploración clínica y práctica académica.</p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">3. INSTRUMENTO</h2>
                  <p className="mb-8 ml-4 indent-8">
                    <strong>Método de evaluación de la percepción visual de Frostig, 3ra edición (DTVP-3):</strong> Evaluar las capacidades de percepción visual y la coordinación visomotora en niños de 4 a 12 años.
                  </p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">4. OBSERVACIONES CONDUCTUALES</h2>
                  <p className="mb-8 ml-4 indent-8">
                    Durante la sesión, la evaluada mostró una disposición tranquila, cooperativa y motivada. Comprendió las instrucciones con facilidad y mantuvo un contacto visual adecuado. No obstante, se detectó un cambio postural significativo y un aumento notable en el tiempo de latencia de respuesta al pasar de tareas visomotoras a tareas de percepción visual pura. Presentó signos de fatiga cognitiva, aunque mantuvo una adecuada tolerancia a la frustración.
                  </p>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">5. RESULTADOS CUANTITATIVOS</h2>
                  <div className="overflow-x-auto mb-8 ml-4">
                    <table className="w-full border-collapse border border-gray-300 text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="border border-gray-300 px-4 py-2 text-left">ÁREA EVALUADA</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">P. ESCALAR</th>
                          <th className="border border-gray-300 px-4 py-2 text-left">RANGO DESCRIPTIVO</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Coordinación Ojo-Mano</td>
                          <td className="border border-gray-300 px-4 py-3">8</td>
                          <td className="border border-gray-300 px-4 py-3 text-[#c28b62]">Promedio</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Copia</td>
                          <td className="border border-gray-300 px-4 py-3">16</td>
                          <td className="border border-gray-300 px-4 py-3 text-emerald-600">Superior</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Figura-Fondo</td>
                          <td className="border border-gray-300 px-4 py-3">4</td>
                          <td className="border border-gray-300 px-4 py-3 text-rose-600">Pobre</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Cierre Visual</td>
                          <td className="border border-gray-300 px-4 py-3">10</td>
                          <td className="border border-gray-300 px-4 py-3 text-[#c28b62]">Promedio</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 px-4 py-3 font-medium">Constancia de Forma</td>
                          <td className="border border-gray-300 px-4 py-3">2</td>
                          <td className="border border-gray-300 px-4 py-3 text-rose-600 font-bold">Muy Pobre</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">6. ANÁLISIS E INTERPRETACIÓN CLÍNICA</h2>
                  <div className="mb-8 ml-4 space-y-4">
                    <p className="indent-8">
                      El perfil de Fátima revela una discrepancia significativa entre su capacidad de ejecución motora y su procesamiento visual puro:
                    </p>
                    <p className="indent-8">
                      <strong>Fortaleza en Integración Visomotora (Nivel Superior):</strong> Demuestra una habilidad excepcional para traducir información visual en acciones motoras precisas. Su rendimiento en Copia indica que utiliza el movimiento como anclaje.
                    </p>
                    <p className="indent-8">
                      <strong>Debilidad en Percepción Visual Pura (Nivel Pobre/Muy Pobre):</strong> El rendimiento desciende drásticamente cuando se elimina el apoyo del lápiz (Figura-Fondo y Constancia de Forma). Los estímulos irrelevantes actúan como distractores que dificultan la localización.
                    </p>
                  </div>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">7. RECOMENDACIONES TÉCNICAS</h2>
                  <ul className="list-disc pl-8 mb-8 ml-4 space-y-3">
                    <li><strong>Control de la Carga Cognitiva:</strong> Simplificar el material de estudio (hojas con pocos estímulos). Usar "ventanas de lectura" para aislar el renglón.</li>
                    <li><strong>Uso de Claves Cromáticas:</strong> Resaltar con colores específicos palabras clave, permitiendo que la información relevante destaque de forma automática.</li>
                    <li><strong>Entrenamiento de Rastreo Visual:</strong> Juegos de búsqueda de objetos ("Lince" o "Spot it!") para fortalecer atención sostenida.</li>
                    <li><strong>Ejercicios de Invarianza:</strong> Actividades de clasificación de objetos reales desde diferentes ángulos para consolidar el reconocimiento de formas.</li>
                  </ul>

                  <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">8. CONCLUSIÓN</h2>
                  <p className="mb-8 ml-4 indent-8">
                    Fátima es una niña con un potencial motor sobresaliente que actúa como su principal herramienta de compensación. Su perfil indica que sus dificultades académicas ocasionales no se deben a falta de capacidad intelectual, sino a un reto específico en el procesamiento visual puro. Con los apoyos visuales y el andamiaje recomendados, tiene un pronóstico favorable para un desempeño escolar exitoso. Se sugiere seguimiento en 6 meses.
                  </p>

                </>
              )}

              <h2 className="font-bold mb-4 uppercase text-sm tracking-wider">ANEXOS</h2>
              <ul className="list-decimal pl-8 mb-16 ml-4 space-y-2 text-gray-600">
                <li>Anamnesis <span className="text-gray-400 text-sm">(Adjunto)</span></li>
                <li>Consentimiento informado <span className="text-gray-400 text-sm">(Adjunto)</span></li>
                <li>Protocolo de Registro de la prueba evaluado. <span className="text-gray-400 text-sm">(Adjunto)</span></li>
                <li>Material gráfico: Fotocopias o escaneos de las hojas dibujadas por el paciente. <span className="text-gray-400 text-sm">(Adjunto)</span></li>
              </ul>
              
              <div className="border-t border-gray-300 pt-8 mt-16 text-center text-sm text-gray-500">
                <p>— Fin del Reporte —</p>
              </div>

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

