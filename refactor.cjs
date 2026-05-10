const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  `type ClinicalArea = { label?: string; icon?: React.ElementType; color?: string; score: number; desc: string; metrics: Metric[]; insights: string; evidences?: Evidence[] };`,
  `type ClinicalFindings = {
  mainFinding: string;
  interpretation: string;
  functionalImpact: string;
  recommendation: string;
  observedBehavior: string;
};

type ClinicalArea = { label?: string; icon?: React.ElementType; color?: string; score: number; metrics: Metric[]; findings: ClinicalFindings; evidences?: Evidence[] };`
);

content = content.replace(
  `type Evaluation = { testId: string; testName: string; type: 'geometric' | 'depth' | 'anatomical' | 'pulse'; icon: React.ElementType; description: string; areas: Record<string, ClinicalArea> };`,
  `type Evaluation = { testId: string; testName: string; visualMode: 'gestalt' | 'wisc' | 'vayer' | 'human_figure' | 'conners' | 'tepsi' | 'frostig'; icon: React.ElementType; description: string; areas: Record<string, ClinicalArea> };`
);

content = content.replace(/desc:\s*(["`].*?["`]),\s*metrics:\s*(\[[\s\S]*?\]),\s*insights:\s*(["`][\s\S]*?["`])/g, (match, desc, metrics, insights) => {
  return `metrics: ${metrics},
            findings: {
              mainFinding: "Rendimiento observado",
              interpretation: ${insights},
              functionalImpact: "Impacto en actividades diarias y escolares.",
              recommendation: "Ejercicios terapéuticos específicos.",
              observedBehavior: "La conducta del paciente fue adecuada frente al estímulo, " + ${desc} + " reportado."
            }`;
});

content = content.replace(/type:\s*['"]geometric['"]/g, `visualMode: 'gestalt'`);
content = content.replace(/type:\s*['"]depth['"]/g, `visualMode: 'frostig'`);
content = content.replace(/type:\s*['"]anatomical['"]/g, `visualMode: 'vayer'`);
content = content.replace(/type:\s*['"]pulse['"]/g, `visualMode: 'tepsi'`);

fs.writeFileSync('src/App.tsx', content);
console.log("Refactored types and data in App.tsx!");
