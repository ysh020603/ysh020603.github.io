import { readFile, writeFile } from 'node:fs/promises';

// Keep the original PNGs intact, with the framework above the main evaluation results.
const assetRoot = new URL('../assets/publications/', import.meta.url);
const panels = [
  { file: 'k2dagent-framework.png', width: 2182, height: 1117 },
  { file: 'k2dagent-results.png', width: 2181, height: 560 },
];
const padding = 24;
const gap = 32;
const contentWidth = panels[0].width;
const width = contentWidth + padding * 2;
let y = padding;
const images = [];
for (const panel of panels) {
  const height = panel.height * contentWidth / panel.width;
  const data = await readFile(new URL(panel.file, assetRoot));
  images.push(`  <image x="${padding}" y="${y}" width="${contentWidth}" height="${height}" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,${data.toString('base64')}"/>`);
  y += height + gap;
}
const height = Math.ceil(y - gap + padding);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description">
  <title id="title">K2DAgent framework and main evaluation results</title>
  <desc id="description">Overview of K2DAgent in StarCraft II above the main evaluation weighted scores comparing Naive and K2DAgent across 15 language models and fine-tuned small language models.</desc>
  <rect width="${width}" height="${height}" fill="white"/>
${images.join('\n')}
</svg>
`;
await writeFile(new URL('k2dagent-composite.svg', assetRoot), svg);
console.log(`Created k2dagent-composite.svg (${width} x ${height}); both source PNGs embedded unchanged.`);
