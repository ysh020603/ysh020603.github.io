import { readFile, writeFile } from 'node:fs/promises';

// Embed the original PNGs unchanged; SVG only controls their layout and scale.
const assetRoot = new URL('../assets/publications/', import.meta.url);
const overview = { file: 'sodearena.png', width: 2567, height: 918 };
const charts = [
  { file: 'sodearena-behavior.png', width: 1110, height: 1091 },
  { file: 'sodearena-heatmap.png', width: 1068, height: 896 },
  { file: 'sodearena-radar.png', width: 1082, height: 1073 },
];
const padding = 24;
const gap = 24;
const rowGap = 32;
const chartWidth = (overview.width - gap * 2) / 3;
const rowHeight = Math.ceil(Math.max(...charts.map(chart => chartWidth * chart.height / chart.width)));
const width = overview.width + padding * 2;
const height = overview.height + rowHeight + rowGap + padding * 2;

async function image(panel, x, y, displayedWidth, displayedHeight) {
  const data = await readFile(new URL(panel.file, assetRoot));
  return `  <image x="${x}" y="${y}" width="${displayedWidth}" height="${displayedHeight}" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,${data.toString('base64')}"/>`;
}

const panels = [await image(overview, padding, padding, overview.width, overview.height)];
for (const [index, chart] of charts.entries()) {
  const chartHeight = chartWidth * chart.height / chart.width;
  panels.push(await image(chart, padding + index * (chartWidth + gap), padding + overview.height + rowGap + (rowHeight - chartHeight) / 2, chartWidth, chartHeight));
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title description">
  <title id="title">SoDeArena overview and evaluation results</title>
  <desc id="description">Framework overview above three original charts: social behavior, pairwise competitive performance, and performance across games.</desc>
  <rect width="${width}" height="${height}" fill="white"/>
${panels.join('\n')}
</svg>
`;
await writeFile(new URL('sodearena-composite.svg', assetRoot), svg);
console.log(`Created sodearena-composite.svg (${width} x ${height}); four source PNGs embedded unchanged.`);
