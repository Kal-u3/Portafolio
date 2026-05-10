const fs = require('fs');

let content = fs.readFileSync('src/App.tsx', 'utf8');

// I need to find where the screw up started. 
// From: avatarStyle: "bg-gradient-to-br from-[#1C3B8B,
// up to: the second closing brace of frostig.

// Actually, I can just replace everything from "avatarStyle: "bg-gradient..." all the way to "const CLINICAL_DB" with a clean version?
// No, the easiest is to read the file, split by newlines, find the problems and fix.

// Let's just fix it by replacing the broken section.

// We need to restore:
const restoredTraitsAndSummary = `] via-[#DF1C24] to-[#F1B112]",
    traits: [
      { label: "Visomotor", value: "Normativo", type: "positive", description: "El desarrollo de la coordinación ojo-mano y copia de formas geométricas está dentro del promedio esperado para su edad." },
      { label: "Impulsividad", value: "Compensada", type: "neutral", description: "Se observan tendencias impulsivas inicialmente, que la paciente logra regular activamente empleando esfuerzo cognitivo a lo largo de la tarea." }
    ],
    summary: "Desarrollo visomotor normativo. Rasgos de impulsividad regulados mediante control cognitivo y atención sostenida.",
    evaluations: [`;

// Find where "avatarStyle: "bg-gradient-to-br from-[#1C3B8B," is.
const brokenIdx = content.indexOf('avatarStyle: "bg-gradient-to-br from-[#1C3B8B,');

// The end of Frostig is:
const frostigEndStr = `findings: { mainFinding: "Buena discriminación", interpretation: "Superior al promedio.", functionalImpact: "Facilita lectura.", recommendation: "Ninguna", observedBehavior: "Colaboradora" }
          }
        }
      },`;
const frostigEndIdx = content.indexOf(frostigEndStr) + frostigEndStr.length;

// Wait, the frostig string in the code ends with just `}` not `},` because I wrote:
const actualFrostigStr = `findings: { mainFinding: "Buena discriminación", interpretation: "Superior al promedio.", functionalImpact: "Facilita lectura.", recommendation: "Ninguna", observedBehavior: "Colaboradora" }
          }
        }
      }
    `;

// Let's find exactly what to remove.
const frostigPartEnd = content.indexOf('] via-[#DF1C24]');

if (brokenIdx > -1 && frostigPartEnd > -1) {
  content = content.substring(0, brokenIdx + 45) + content.substring(frostigPartEnd);
}

// Same for Dominick
const domBrokenIdx = content.indexOf('avatarStyle: "bg-gradient-to-br from-[#0f172a,');

const connersPartEnd = content.indexOf('] to-[#1e293b]"');

if (domBrokenIdx > -1 && connersPartEnd > -1) {
  content = content.substring(0, domBrokenIdx + 46) + content.substring(connersPartEnd);
}

fs.writeFileSync('src/App.tsx.fixed', content);
