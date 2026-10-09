import { readFile, writeFile } from 'node:fs/promises';

// Keep the original PNGs intact, with the framework above the existing results.
const assetRoot = new URL('../assets/publications/', import.meta.url);
const panels = [
  { file: 'steer-framework.png', width: 1877, height: 935 },
  { file: 'steer.png', width: 1905, height: 687 },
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
  <title id="title">STEER framework and skill evolution results</title>
  <desc id="description">The STEER skill initialization and iterative refinement workflow above the existing Bio Rush, Siege Timing, and Air Tech results.</desc>
  <rect width="${width}" height="${height}" fill="white"/>
${images.join('\n')}
</svg>
`;
await writeFile(new URL('steer-composite.svg', assetRoot), svg);
console.log(`Created steer-composite.svg (${width} x ${height}); both source PNGs embedded unchanged.`);
