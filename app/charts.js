// charts.js — the site's charts, drawn as inline SVG by hand (no chart
// library): a smaller first load, and every chart is labelled in the page so
// it stays readable when a screenshot shrinks it. Each function returns an
// SVG string for the views to place; colours come from the palette in
// style.css via currentColor-friendly explicit fills defined here.

const INK = '#17323b';
const FAINT = '#7d929c';
const GRID = '#dbe5e8';
export const SERIES_TEAL = '#0e7c86';
export const SERIES_RED = '#c8402a';
export const SERIES_SAND = '#d9a441';
export const SERIES_GREEN = '#3d8b4f';

// A labelled line chart for a yearly series. Points carry their year and
// value as a <title>, so hovering a point in a browser reads the figure.
export function lineChart(series, { width = 640, height = 300, color = SERIES_TEAL, unit = '', minZero = true } = {}) {
  const pad = { left: 44, right: 14, top: 14, bottom: 28 };
  const values = series.map((p) => p.value);
  let min = Math.min(...values);
  const max = Math.max(...values);
  if (minZero && min > 0) min = 0;
  const span = max - min || 1;
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const x = (i) => pad.left + (i / (series.length - 1)) * innerW;
  const y = (v) => pad.top + innerH - ((v - min) / span) * innerH;
  const points = series.map((p, i) => `${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  const gridLines = [0, 0.5, 1].map((f) => {
    const v = min + span * f;
    const gy = y(v);
    return `<line x1="${pad.left}" y1="${gy}" x2="${width - pad.right}" y2="${gy}" stroke="${GRID}"/>` +
      `<text x="${pad.left - 6}" y="${gy + 4}" text-anchor="end" class="chart-tick">${v.toFixed(Math.abs(span) < 10 ? 1 : 0)}</text>`;
  }).join('');
  const dots = series.map((p, i) =>
    `<circle cx="${x(i)}" cy="${y(p.value)}" r="3" fill="${color}"><title>${p.year}: ${p.value}${unit}</title></circle>`).join('');
  const first = series[0];
  const last = series[series.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Line chart from ${first.year} to ${last.year}">` +
    gridLines +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>` +
    dots +
    `<text x="${x(0)}" y="${height - 8}" text-anchor="middle" class="chart-tick">${first.year}</text>` +
    `<text x="${x(series.length - 1)}" y="${height - 8}" text-anchor="middle" class="chart-tick">${last.year}</text>` +
    `<text x="${x(series.length - 1)}" y="${y(last.value) - 10}" text-anchor="end" class="chart-last" fill="${color}">${last.value}${unit}</text>` +
    '</svg>';
}

// Horizontal bars for ranked values (provinces, sectors): label left, bar,
// value at the end of the bar. Bars are drawn longest-first by the caller.
export function barChart(rows, { width = 640, color = SERIES_TEAL, unit = '' } = {}) {
  const rowH = 26;
  const labelW = 168;
  const height = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r.value)) || 1;
  const bars = rows.map((r, i) => {
    const y0 = i * rowH + 4;
    const w = Math.max(2, ((width - labelW - 74) * r.value) / max);
    return `<text x="0" y="${y0 + 14}" class="chart-label">${r.label}</text>` +
      `<rect x="${labelW}" y="${y0 + 3}" width="${w}" height="13" rx="3" fill="${color}"/>` +
      `<text x="${labelW + w + 7}" y="${y0 + 14}" class="chart-value">${r.display ?? r.value}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="chart" role="img" aria-label="Bar chart">${bars}</svg>`;
}

// A donut of shares that sum to about 100: slices drawn as stroked arcs.
export function donutChart(parts, { size = 260, colors = [SERIES_TEAL, SERIES_RED, SERIES_SAND, SERIES_GREEN, '#5b7fa6', '#8a6bbf', '#b0578a'] } = {}) {
  const r = size / 2 - 14;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const slices = parts.map((p, i) => {
    const frac = p.share / 100;
    const dash = `${(frac * c).toFixed(1)} ${c.toFixed(1)}`;
    const el = `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="26" stroke-dasharray="${dash}" stroke-dashoffset="${(-offset * c).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"><title>${p.label}: ${p.share}%</title></circle>`;
    offset += frac;
    return el;
  }).join('');
  const legend = parts.map((p, i) =>
    `<div class="legend-row"><span class="legend-dot" style="background:${colors[i % colors.length]}"></span>${p.label}<b>${p.share}%</b></div>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="Donut chart">${slices}</svg><div class="legend">${legend}</div></div>`;
}

// The population pyramid: male bars left, female bars right, one row a band.
export function pyramidChart(bands, { width = 640 } = {}) {
  const rowH = 21;
  const mid = width / 2;
  const maxShare = 4.6;
  const scale = (mid - 118) / maxShare;
  const rows = bands.map((b, i) => {
    const y0 = i * rowH + 3;
    const mw = b.male * scale;
    const fw = b.female * scale;
    return `<rect x="${(mid - mw).toFixed(1)}" y="${y0}" width="${mw.toFixed(1)}" height="13" rx="2" fill="${SERIES_TEAL}"><title>Age ${b.band}, male: ${b.male}%</title></rect>` +
      `<rect x="${mid}" y="${y0}" width="${fw.toFixed(1)}" height="13" rx="2" fill="${SERIES_RED}"><title>Age ${b.band}, female: ${b.female}%</title></rect>` +
      `<text x="${mid - 8}" y="${y0 + 11}" text-anchor="end" class="chart-value">${b.male}</text>` +
      `<text x="${mid + fw + 7}" y="${y0 + 11}" class="chart-value">${b.female}</text>`;
  }).join('');
  const labels = bands.map((b, i) => {
    const y0 = i * rowH + 3;
    return `<text x="${mid}" y="${y0 + 11}" text-anchor="middle" class="chart-band">${b.band}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${bands.length * rowH + 24}" class="chart" role="img" aria-label="Population pyramid by age band and sex">` +
    `<text x="${mid - 60}" y="12" text-anchor="end" class="chart-head" fill="${SERIES_TEAL}">Male %</text>` +
    `<text x="${mid + 60}" y="12" class="chart-head" fill="${SERIES_RED}">Female %</text>` +
    `<g transform="translate(0,16)">${rows}${labels}</g></svg>`;
}
