import { readFile, writeFile } from 'node:fs/promises';

// Embed each original PNG unchanged; SVG only controls layout and scale.
const assetRoot = new URL('../assets/publications/', import.meta.url);
const overview = { file: 'ideationflow.png', width: 2196, height: 989 };
const charts = [
  { file: 'ideationflow-divergence.png', width: 1069, height: 674 },
  { file: 'ideationflow-preference.png', width: 1081, height: 762 },
];
const padding = 24;
const gap = 24;
const rowGap = 32;
const chartWidth = (overview.width - gap * (charts.length - 1)) / charts.length;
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
  <title id="title">IdeationFlow framework and evaluation results</title>
  <desc id="description">The brainstorming framework above two original charts: divergence across brainstorming rounds and correlations between process metrics and human preference.</desc>
  <rect width="${width}" height="${height}" fill="white"/>
${panels.join('\n')}
</svg>
`;
await writeFile(new URL('ideationflow-composite.svg', assetRoot), svg);
console.log(`Created ideationflow-composite.svg (${width} x ${height}); three source PNGs embedded unchanged.`);
