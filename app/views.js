// views.js — one renderer per page of the site. Each returns the HTML for
// its route; main.js places it and then calls the matching mount function
// for the controls that page carries (metric switcher, sortable table,
// province explorer), so every control on a page is wired by name here.

import {
  HEADLINES, POPULATION_SERIES, PYRAMID, GROWTH_SERIES, INFLATION_SERIES,
  POVERTY_SERIES, UNEMPLOYMENT_SERIES, GDP_SECTORS, ECONOMY_FACTS,
  SOCIETY_FACTS, RELIGIONS, COUNTRY_FACTS, PROVINCES, ISLANDS,
} from './data.js';
import { lineChart, barChart, donutChart, pyramidChart, SERIES_TEAL, SERIES_RED, SERIES_SAND } from './charts.js';
import { number, millions, density, shareOfTotal, esc } from './format.js';

const NATIONAL_POPULATION = 284.4; // million, BPS projection 2025

function sourceLine(source, year) {
  return `<p class="source">Source: ${esc(source)}, ${year}</p>`;
}

function statCard(h) {
  return `<article class="stat-card">
    <p class="stat-label">${esc(h.label)}</p>
    <p class="stat-value">${number(h.value, h.decimals ?? (h.value < 10 ? 2 : h.value < 100 ? 1 : 0))}<span class="stat-unit"> ${esc(h.unit)}</span></p>
    <p class="stat-note">${esc(h.note)}</p>
    ${sourceLine(h.source, h.year)}
  </article>`;
}

function factRows(facts) {
  return facts.map((f) => `<div class="fact-row"><span>${esc(f.label)}</span><b>${esc(f.value)}</b></div>`).join('');
}

function sourcedRows(facts) {
  return facts.map((f) => `<div class="fact-row"><span>${esc(f.label)}</span><b>${esc(f.value)}</b><small>${esc(f.source)}, ${f.year}</small></div>`).join('');
}

// ---------------------------------------------------------------- Overview
export function overviewView() {
  const topProvinces = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 8)
    .map((p) => ({ label: p.name, value: p.population, display: millions(p.population) }));
  return `
  <section class="hero">
    <p class="hero-kicker">NusaData · National statistics of Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="hero-lede">The official figures for the world’s largest archipelago — its people, its
    economy and its 38 provinces — each with the source and year it was published, and every
    chart drawn from the same numbers the tables show.</p>
  </section>
  <section class="stat-grid">${HEADLINES.map(statCard).join('')}</section>
  <section class="panel">
    <h2>Population growth, 1971–2025</h2>
    <p class="panel-lede">Census counts and official estimates, in millions. Indonesia passed
    200 million people in 2000 and adds roughly 2.8 million more each year.</p>
    ${lineChart(POPULATION_SERIES, { unit: ' M', color: SERIES_TEAL })}
    ${sourceLine('BPS censuses 1971–2020 and population projections', 2025)}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Largest provinces</h2>
      ${barChart(topProvinces, { color: SERIES_TEAL })}
      ${sourceLine('BPS mid-year population estimates', 2024)}
      <p><a class="text-link" href="#/regions">Explore all 38 provinces →</a></p>
    </section>
    <section class="panel">
      <h2>Indonesia at a glance</h2>
      ${factRows(COUNTRY_FACTS)}
    </section>
  </div>`;
}

// --------------------------------------------------------------- Population
export function populationView() {
  return `
  <section class="page-head">
    <h1>Population</h1>
    <p class="hero-lede">284.4 million people in 2025 — more than half of them on Java, which
    holds 56% of the population on 7% of the land. The median Indonesian is 30.5 years old.</p>
  </section>
  <section class="panel">
    <h2>Age pyramid, 2025</h2>
    <p class="panel-lede">Share of the population in each five-year band, by sex. The wide base
    is narrowing: the 0–4 band is smaller than the 10–14 band, the mark of a fertility rate
    that has fallen to 2.1 children per woman.</p>
    ${pyramidChart(PYRAMID)}
    ${sourceLine('BPS population projection, age structure', 2025)}
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>How fast it grows</h2>
      ${lineChart(POPULATION_SERIES, { unit: ' M', color: SERIES_TEAL })}
      ${sourceLine('BPS censuses and projections', 2025)}
    </section>
    <section class="panel">
      <h2>People facts</h2>
      ${sourcedRows([
        { label: 'Population density, national average', value: '149 people per km²', source: 'BPS (population ÷ land area)', year: 2025 },
        { label: 'Densest province', value: 'Jakarta — 15,900 people per km²', source: 'BPS provincial estimates', year: 2024 },
        { label: 'Least dense province', value: 'North Kalimantan — 10 people per km²', source: 'BPS provincial estimates', year: 2024 },
        { label: 'Share living on Java', value: '56% of the population', source: 'BPS provincial estimates', year: 2024 },
        { label: 'Urban population share', value: '58.6%', source: 'World Bank', year: 2024 },
        { label: 'Births a year', value: 'About 4.5 million', source: 'BPS vital statistics', year: 2024 },
      ])}
    </section>
  </div>`;
}

// ----------------------------------------------------------------- Economy
const METRICS = {
  growth: { label: 'GDP growth (%)', series: GROWTH_SERIES, color: SERIES_TEAL, unit: '%', source: 'BPS / World Bank national accounts, 2015–2024', text: 'Growth has held near 5% for a decade. The 2020 dip to −2.07% is the pandemic; the 2022 rebound to 5.31% is the recovery.' },
  inflation: { label: 'Inflation (%)', series: INFLATION_SERIES, color: SERIES_RED, unit: '%', source: 'BPS consumer price index, December year-on-year', text: 'The 2022 spike to 5.51% followed the subsidised fuel price rise; by December 2024 inflation was 1.57%, the lowest annual reading since 2021.' },
  poverty: { label: 'Poverty rate (%)', series: POVERTY_SERIES, color: SERIES_SAND, unit: '%', source: 'BPS Susenas survey, March round', text: 'Poverty fell from 11.22% in 2015 to 9.03% in March 2024 — the September 2024 reading was 8.57%, the first below 9%.' },
  unemployment: { label: 'Unemployment (%)', series: UNEMPLOYMENT_SERIES, color: SERIES_TEAL, unit: '%', source: 'BPS Sakernas survey, August round', text: 'Unemployment peaked at 7.07% in August 2020 and has fallen every year since, reaching 4.91% in August 2024.' },
};

export function economyView() {
  const m = METRICS.growth;
  return `
  <section class="page-head">
    <h1>Economy</h1>
    <p class="hero-lede">A US$1.40 trillion economy growing at about 5% a year. Pick an
    indicator below — the chart, its reading and its source all change together.</p>
  </section>
  <section class="panel">
    <div class="metric-bar" role="group" aria-label="Choose an indicator">
      ${Object.entries(METRICS).map(([key, v]) => `<button class="metric-btn${key === 'growth' ? ' active' : ''}" data-metric="${key}">${v.label}</button>`).join('')}
    </div>
    <div id="metric-chart">${lineChart(m.series, { unit: m.unit, color: m.color })}</div>
    <p id="metric-text" class="panel-lede">${m.text}</p>
    <p id="metric-source" class="source">Source: ${m.source}</p>
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Where GDP comes from, 2024</h2>
      ${barChart(GDP_SECTORS.map((s) => ({ label: s.label, value: s.share, display: `${s.share}%` })), { color: SERIES_SAND })}
      ${sourceLine('BPS, GDP by industry', 2024)}
    </section>
    <section class="panel">
      <h2>Trade, work and prices</h2>
      ${sourcedRows(ECONOMY_FACTS)}
    </section>
  </div>`;
}

export function mountEconomy(root) {
  root.querySelectorAll('.metric-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = METRICS[btn.dataset.metric];
      root.querySelectorAll('.metric-btn').forEach((b) => b.classList.toggle('active', b === btn));
      root.querySelector('#metric-chart').innerHTML = lineChart(m.series, { unit: m.unit, color: m.color });
      root.querySelector('#metric-text').textContent = m.text;
      root.querySelector('#metric-source').textContent = `Source: ${m.source}`;
    });
  });
}

// ----------------------------------------------------------------- Society
export function societyView() {
  return `
  <section class="page-head">
    <h1>Society</h1>
    <p class="hero-lede">How Indonesians live: how long, how schooled, how healthy, and what
    they believe. Human development has risen every year since 2010 outside the pandemic.</p>
  </section>
  <div class="two-col">
    <section class="panel">
      <h2>Health, schooling and living standards</h2>
      ${sourcedRows(SOCIETY_FACTS)}
    </section>
    <section class="panel">
      <h2>Religions, 2024</h2>
      <p class="panel-lede">Shares of the population in the civil registry. Indonesia
      recognises six religions; Bali is majority Hindu, most of Papua majority Christian,
      and North Sumatra has large Christian minorities.</p>
      ${donutChart(RELIGIONS)}
      ${sourceLine('Ministry of Home Affairs, civil registry', 2024)}
    </section>
  </div>
  <section class="panel">
    <h2>Poverty and jobs, ten years</h2>
    <div class="two-col">
      <div>${lineChart(POVERTY_SERIES, { unit: '%', color: SERIES_SAND })}${sourceLine('BPS Susenas, March poverty rate', 2024)}</div>
      <div>${lineChart(UNEMPLOYMENT_SERIES, { unit: '%', color: SERIES_TEAL })}${sourceLine('BPS Sakernas, August unemployment rate', 2024)}</div>
    </div>
  </section>`;
}

// ----------------------------------------------------------------- Regions
export function regionsView() {
  return `
  <section class="page-head">
    <h1>Provinces</h1>
    <p class="hero-lede">All 38 provinces, from West Java’s 50.49 million people to South
    Papua’s 0.54 million. Pick a province to see its card, filter by island group, or sort
    the full table.</p>
  </section>
  <section class="panel">
    <h2>Province explorer</h2>
    <div class="explorer-bar">
      <label>Island group
        <select id="island-filter">
          <option value="">All of Indonesia</option>
          ${ISLANDS.map((i) => `<option value="${esc(i)}">${esc(i)}</option>`).join('')}
        </select>
      </label>
      <label>Province
        <select id="province-select"></select>
      </label>
    </div>
    <div id="province-card"></div>
  </section>
  <section class="panel">
    <h2>All provinces — click a heading to sort</h2>
    <div class="table-wrap">
      <table id="province-table">
        <thead><tr>
          <th data-key="name">Province</th><th data-key="capital">Capital</th>
          <th data-key="population" class="num">Population</th>
          <th data-key="area" class="num">Area (km²)</th>
          <th data-key="density" class="num">People per km²</th>
          <th data-key="share" class="num">Share of Indonesia</th>
        </tr></thead>
        <tbody></tbody>
      </table>
    </div>
    ${sourceLine('BPS mid-year population estimates; areas, Ministry of Home Affairs', 2024)}
  </section>`;
}

function provinceCard(p) {
  const rank = [...PROVINCES].sort((a, b) => b.population - a.population).indexOf(p) + 1;
  return `<div class="province-card">
    <div><p class="stat-label">Province</p><p class="province-name">${esc(p.name)}</p>
    <p class="stat-note">Capital: ${esc(p.capital)} · Island group: ${esc(p.island)}</p></div>
    <div><p class="stat-label">Population, 2024</p><p class="province-figure">${millions(p.population)}</p>
    <p class="stat-note">Rank ${rank} of 38 · ${shareOfTotal(p.population, NATIONAL_POPULATION)} of Indonesia</p></div>
    <div><p class="stat-label">Land area</p><p class="province-figure">${number(p.area)} km²</p>
    <p class="stat-note">${number(density(p))} people per km²</p></div>
  </div>`;
}

export function mountRegions(root) {
  const islandFilter = root.querySelector('#island-filter');
  const select = root.querySelector('#province-select');
  const card = root.querySelector('#province-card');
  const tbody = root.querySelector('#province-table tbody');
  let sortKey = 'population';
  let sortDir = -1;

  const rowsFor = () => {
    const list = PROVINCES.filter((p) => !islandFilter.value || p.island === islandFilter.value)
      .map((p) => ({ ...p, density: density(p), share: (p.population / NATIONAL_POPULATION) * 100 }));
    list.sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : a[sortKey] < b[sortKey] ? -1 : 0) * sortDir);
    return list;
  };
  const renderTable = () => {
    tbody.innerHTML = rowsFor().map((p) => `<tr>
      <td>${esc(p.name)}</td><td>${esc(p.capital)}</td>
      <td class="num">${millions(p.population)}</td><td class="num">${number(p.area)}</td>
      <td class="num">${number(p.density)}</td><td class="num">${number(p.share, 1)}%</td></tr>`).join('');
  };
  const renderSelect = () => {
    const list = PROVINCES.filter((p) => !islandFilter.value || p.island === islandFilter.value);
    select.innerHTML = list.map((p) => `<option value="${esc(p.name)}">${esc(p.name)}</option>`).join('');
    card.innerHTML = provinceCard(list[0]);
  };
  islandFilter.addEventListener('change', () => { renderSelect(); renderTable(); });
  select.addEventListener('change', () => {
    card.innerHTML = provinceCard(PROVINCES.find((p) => p.name === select.value));
  });
  root.querySelectorAll('#province-table th').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      if (sortKey === key) sortDir *= -1; else { sortKey = key; sortDir = key === 'name' || key === 'capital' ? 1 : -1; }
      renderTable();
    });
  });
  renderSelect();
  renderTable();
}

// ----------------------------------------------------------------- Sources
export function sourcesView() {
  const all = [
    ...HEADLINES.map((h) => ({ label: h.label, value: `${number(h.value, h.decimals ?? (h.value < 10 ? 2 : 0))} ${h.unit}`, source: h.source, year: h.year })),
    ...ECONOMY_FACTS, ...SOCIETY_FACTS,
  ];
  return `
  <section class="page-head">
    <h1>Sources and method</h1>
    <p class="hero-lede">Every figure on NusaData comes from a published official release.
    This page lists them, so any number on the site can be checked against its source.</p>
  </section>
  <section class="panel">
    <h2>Where the numbers come from</h2>
    ${sourcedRows(all)}
  </section>
  <section class="panel">
    <h2>How to read this site</h2>
    <p class="panel-lede">BPS (Badan Pusat Statistik) is Indonesia’s national statistics
    office: it runs the census, the Susenas household survey and the Sakernas labour survey,
    and publishes the national accounts. Provincial populations are BPS mid-year estimates;
    densities and shares on this site are arithmetic on those published figures, worked out
    by the site itself so its pages cannot disagree. Figures are rounded as their releases
    round them; a rounded table may not sum to exactly 100%.</p>
    <p class="panel-lede">NusaData is an independent explainer built from those public
    releases; it is not a BPS website. For the underlying tables, visit bps.go.id.</p>
  </section>`;
}
