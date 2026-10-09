import { readFile, writeFile } from 'node:fs/promises';

// Preserve both original PNGs; only position and scale them in the SVG.
const assetRoot = new URL('../assets/publications/', import.meta.url);
const panels = [
  { file: 'mrcom.png', width: 2192, height: 757 },
  { file: 'mrcom-comparison.png', width: 1662, height: 590 },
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
  <title id="title">MrCoM framework and world-model comparison</title>
  <desc id="description">The MrCoM framework above a comparison of the latent-state structures in CaDM, DreamerV3, and MrCoM.</desc>
  <rect width="${width}" height="${height}" fill="white"/>
${images.join('\n')}
</svg>
`;
await writeFile(new URL('mrcom-composite.svg', assetRoot), svg);
console.log(`Created mrcom-composite.svg (${width} x ${height}); both source PNGs embedded unchanged.`);
