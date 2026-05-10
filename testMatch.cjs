const fs = require('fs');
let visContent = fs.readFileSync('src/components/Visualizers.tsx', 'utf8');
const searchReg = /export const GestaltVisualizer = \(\{[\s\S]*?className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center perspective-\[1000px\]"[\s\S]*?<\/div>\n    <\/div>\n  \);\n\};/m;

const match = visContent.match(searchReg);
if(match) {
  console.log("MATCHED");
} else {
  console.log("NOT MATCHED");
  console.log(visContent.substring(visContent.indexOf('GestaltVisualizer')));
}
