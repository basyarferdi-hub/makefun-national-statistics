// format.js — the site's number and text formatting, in one place so every
// page writes figures the same way: thousands grouped with commas, decimals
// trimmed, units spelled the way the source releases spell them.

// 1396 -> "1,396"; 284.4 -> "284.4"; 5.03 -> "5.03".
export function number(value, decimals = 0) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

// Population of a province: millions with two decimals, e.g. "50.49 million".
export function millions(value) {
  return `${number(value, 2)} million`;
}

// Density in people per km², rounded to a whole person.
export function density(province) {
  return Math.round((province.population * 1_000_000) / province.area);
}

// A share of the national population, as a percent with one decimal.
export function shareOfTotal(part, total) {
  return `${number((part / total) * 100, 1)}%`;
}

// Escape a string for safe insertion into HTML built from data.
export function esc(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
