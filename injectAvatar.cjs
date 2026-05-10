const fs = require('fs');

let content = fs.readFileSync('src/components/Visualizers.tsx', 'utf8');

// Replace standard render with PremiumAvatarCore included
content = content.replace(
  /<div className="relative w-full max-w-\[340px\] aspect-\[4\/5\] mx-auto z-0 flex items-center justify-center">/g,
  '<div className="relative w-full max-w-[340px] aspect-[4/5] mx-auto z-0 flex items-center justify-center">\n      <PremiumAvatarCore mode="vayer" />'
);

content = content.replace(
  /<div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center perspective-\[1000px\]">/g,
  '<div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center perspective-[1000px]">\n      <PremiumAvatarCore mode="gestalt" />'
);

content = content.replace(
  /export const CognitiveNetworkVisualizer = \(\{ patient, activeAreaKey, areas, onNodeClick \}: any\) => \{\n  return \(\n    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">/g,
  'export const CognitiveNetworkVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {\n  return (\n    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">\n      <PremiumAvatarCore mode="wisc" />'
);

content = content.replace(
  /export const ExecutiveNoiseVisualizer = \(\{ patient, activeAreaKey, areas, onNodeClick \}: any\) => \{\n  return \(\n    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">/g,
  'export const ExecutiveNoiseVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {\n  return (\n    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">\n      <PremiumAvatarCore mode="conners" />'
);

content = content.replace(
  /export const ProjectiveInkVisualizer = \(\{ patient, activeAreaKey, areas, onNodeClick \}: any\) => \{\n  return \(\n    <div className="relative w-full max-w-md aspect-\[4\/5\] mx-auto z-0 flex items-center justify-center filter drop-shadow-2xl">/g,
  'export const ProjectiveInkVisualizer = ({ patient, activeAreaKey, areas, onNodeClick }: any) => {\n  return (\n    <div className="relative w-full max-w-md aspect-[4/5] mx-auto z-0 flex items-center justify-center filter drop-shadow-2xl">\n      <PremiumAvatarCore mode="human_figure" />'
);

content = content.replace(
  /export const DefaultVisualizer = \(\{ patient, activeAreaKey, areas, onNodeClick, mode \}: any\) => \{\n  return \(\n    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">/g,
  'export const DefaultVisualizer = ({ patient, activeAreaKey, areas, onNodeClick, mode }: any) => {\n  return (\n    <div className="relative w-full max-w-md aspect-square mx-auto z-0 flex items-center justify-center">\n      <PremiumAvatarCore mode={mode || "default"} />'
);

fs.writeFileSync('src/components/Visualizers.tsx', content);
console.log("Injected PremiumAvatarCore into all visualizers.");
