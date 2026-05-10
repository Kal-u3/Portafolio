const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

content = content.replace(
  `const TraitItem = ({ trait }: { trait: Trait }) => {`,
  `const TraitItem: React.FC<{ trait: Trait }> = ({ trait }) => {`
);

content = content.replace(
  `const HomeView = ({ onSelectPatient }: { onSelectPatient: (p: ClinicalProfile) => void }) => {`,
  `const HomeView: React.FC<{ onSelectPatient: (p: ClinicalProfile) => void }> = ({ onSelectPatient }) => {`
);

content = content.replace(
  `const ProfileView = ({ patient, onBack }: { patient: ClinicalProfile, onBack: () => void }) => {`,
  `const ProfileView: React.FC<{ patient: ClinicalProfile, onBack: () => void }> = ({ patient, onBack }) => {`
);

fs.writeFileSync('src/App.tsx', content);

let marker = fs.readFileSync('src/components/NormativeMarker.tsx', 'utf8');
marker = marker.replace(
  `export const NormativeMarker = ({ label, value }: { label: string, value: number }) => {`,
  `export const NormativeMarker: React.FC<{ label: string, value: number }> = ({ label, value }) => {`
);
fs.writeFileSync('src/components/NormativeMarker.tsx', marker);

console.log('Fixed FC types');
