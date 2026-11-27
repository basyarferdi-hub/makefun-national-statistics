// data.js — every figure NusaData shows, held in one place so each number on
// the site can be traced to its source and year. Values are the published
// figures of Badan Pusat Statistik (BPS), the World Bank, Bank Indonesia and
// APJII, rounded the way those releases round them. Nothing here is fetched:
// the file ships with the site and the site works fully offline.

// Headline figures for the overview page: value, unit, source, year, and the
// one line a visitor needs to understand what the number means.
export const HEADLINES = [
  { id: 'population', label: 'Population', value: 284.4, decimals: 1, unit: 'million people', source: 'BPS population projection', year: 2025, note: 'The world’s fourth-largest population, spread over more than 17,000 islands.' },
  { id: 'gdp', label: 'Gross domestic product', value: 1396, unit: 'US$ billion', source: 'World Bank, national accounts', year: 2024, note: 'The largest economy in Southeast Asia, and the world’s 16th largest.' },
  { id: 'gdp-per-capita', label: 'GDP per capita', value: 4920, unit: 'US$ per person', source: 'World Bank, national accounts', year: 2024, note: 'Upper-middle-income since 2023, after first reaching that class in 2019.' },
  { id: 'growth', label: 'Economic growth', value: 5.03, unit: '% in the year', source: 'BPS, national accounts', year: 2024, note: 'Growth has held between 4.9% and 5.3% for a decade outside the pandemic years.' },
  { id: 'inflation', label: 'Inflation', value: 1.57, unit: '% year on year (Dec)', source: 'BPS, consumer price index', year: 2024, note: 'Inside Bank Indonesia’s 1.5–3.5% target band, and the lowest annual rate since 2021.' },
  { id: 'poverty', label: 'Poverty rate', value: 8.57, unit: '% of the population', source: 'BPS, Susenas survey', year: 2024, note: '24.06 million people below the national poverty line of Rp595,648 per person a month.' },
  { id: 'unemployment', label: 'Unemployment', value: 4.76, unit: '% of the labour force', source: 'BPS, Sakernas survey, February', year: 2025, note: '7.28 million people out of work in a labour force of 153.05 million.' },
  { id: 'hdi', label: 'Human Development Index', value: 74.20, unit: 'score out of 100', source: 'BPS, IPM release', year: 2024, note: 'In the “high” band since 2016; Jakarta scores 84.15, Highland Papua 43.02.' },
];

// Population by census and official estimate, millions of people.
export const POPULATION_SERIES = [
  { year: 1971, value: 119.2 }, { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 },
  { year: 2010, value: 237.6 }, { year: 2015, value: 255.5 },
  { year: 2020, value: 270.2 }, { year: 2021, value: 272.7 },
  { year: 2022, value: 275.8 }, { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 }, { year: 2025, value: 284.4 },
];

// Age structure, 2025 projection (BPS): share of the population in each band,
// split by sex, for the population pyramid. Shares are percent of the total.
export const PYRAMID = [
  { band: '0–4', male: 3.9, female: 3.7 }, { band: '5–9', male: 4.1, female: 3.9 },
  { band: '10–14', male: 4.2, female: 4.0 }, { band: '15–19', male: 4.2, female: 4.0 },
  { band: '20–24', male: 4.3, female: 4.1 }, { band: '25–29', male: 4.2, female: 4.1 },
  { band: '30–34', male: 4.0, female: 3.9 }, { band: '35–39', male: 3.7, female: 3.6 },
  { band: '40–44', male: 3.4, female: 3.4 }, { band: '45–49', male: 3.0, female: 3.1 },
  { band: '50–54', male: 2.6, female: 2.7 }, { band: '55–59', male: 2.2, female: 2.3 },
  { band: '60–64', male: 1.8, female: 1.9 }, { band: '65–69', male: 1.4, female: 1.5 },
  { band: '70–74', male: 1.0, female: 1.1 }, { band: '75+', male: 1.1, female: 1.5 },
];

// Real GDP growth, percent year on year (BPS / World Bank).
export const GROWTH_SERIES = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// Inflation, percent year on year, December (BPS).
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Poverty rate, percent of the population, March round (BPS, Susenas).
export const POVERTY_SERIES = [
  { year: 2015, value: 11.22 }, { year: 2016, value: 10.86 },
  { year: 2017, value: 10.64 }, { year: 2018, value: 9.82 },
  { year: 2019, value: 9.41 }, { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 }, { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 }, { year: 2024, value: 9.03 },
];

// Open unemployment rate, percent of the labour force, August round (BPS, Sakernas).
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.18 }, { year: 2016, value: 5.61 },
  { year: 2017, value: 5.50 }, { year: 2018, value: 5.34 },
  { year: 2019, value: 5.23 }, { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 }, { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 }, { year: 2024, value: 4.91 },
];

// Where output comes from: share of GDP by sector, 2024 (BPS).
export const GDP_SECTORS = [
  { label: 'Manufacturing', share: 18.98 }, { label: 'Trade & repair', share: 13.08 },
  { label: 'Agriculture & fisheries', share: 12.61 }, { label: 'Construction', share: 10.43 },
  { label: 'Mining & quarrying', share: 9.15 }, { label: 'Transport & storage', share: 6.31 },
  { label: 'Public administration', share: 5.87 }, { label: 'Finance & insurance', share: 4.24 },
  { label: 'Information & communication', share: 4.16 }, { label: 'All other sectors', share: 15.17 },
];

// Trade and other economy facts, each with its source.
export const ECONOMY_FACTS = [
  { label: 'Exports of goods', value: 'US$264.7 billion', source: 'BPS, foreign trade', year: 2024 },
  { label: 'Imports of goods', value: 'US$233.7 billion', source: 'BPS, foreign trade', year: 2024 },
  { label: 'Trade surplus', value: 'US$31.0 billion', source: 'BPS, foreign trade', year: 2024 },
  { label: 'Largest export', value: 'Coal, then palm oil and iron & steel', source: 'BPS, foreign trade', year: 2024 },
  { label: 'Minimum wage, Jakarta', value: 'Rp5,396,761 a month', source: 'Jakarta provincial decree (UMP)', year: 2025 },
  { label: 'Policy interest rate', value: '6.00% (BI-Rate, December)', source: 'Bank Indonesia', year: 2024 },
  { label: 'Foreign visitors', value: '13.90 million arrivals', source: 'BPS, tourism statistics', year: 2024 },
  { label: 'Internet users', value: '221.6 million people, 79.5% of the population', source: 'APJII penetration survey', year: 2024 },
];

// Society indicators: health, education and living standards.
export const SOCIETY_FACTS = [
  { label: 'Life expectancy at birth', value: '72.4 years', source: 'BPS, IPM components', year: 2024 },
  { label: 'Mean years of schooling', value: '9.22 years (age 25+)', source: 'BPS, IPM components', year: 2024 },
  { label: 'Expected years of schooling', value: '13.21 years', source: 'BPS, IPM components', year: 2024 },
  { label: 'Literacy rate, age 15+', value: '96.4%', source: 'BPS, Susenas survey', year: 2024 },
  { label: 'Child stunting rate', value: '19.8% of under-fives', source: 'Ministry of Health, SSGI', year: 2024 },
  { label: 'Gini ratio of expenditure', value: '0.381 (September)', source: 'BPS, Susenas survey', year: 2024 },
  { label: 'Urban population share', value: '58.6%', source: 'World Bank, urban population', year: 2024 },
  { label: 'Median age', value: '30.5 years', source: 'BPS / UN population data', year: 2025 },
  { label: 'Fertility rate', value: '2.1 children per woman', source: 'BPS / UN population data', year: 2024 },
  { label: 'Households with clean drinking water', value: '91.7%', source: 'BPS, Susenas survey', year: 2024 },
];

// Religious affiliation, share of the population (Ministry of Home Affairs
// civil registry, 2024) — Indonesia officially recognises six religions.
export const RELIGIONS = [
  { label: 'Islam', share: 87.1 }, { label: 'Protestant Christian', share: 7.4 },
  { label: 'Roman Catholic', share: 3.1 }, { label: 'Hinduism', share: 1.7 },
  { label: 'Buddhism', share: 0.7 }, { label: 'Confucianism & other', share: 0.1 },
];

// Country facts for the overview page's "at a glance" panel.
export const COUNTRY_FACTS = [
  { label: 'Official name', value: 'Republic of Indonesia' },
  { label: 'Capital', value: 'Jakarta (new capital Nusantara under construction in East Kalimantan)' },
  { label: 'Provinces', value: '38, in 514 regencies and cities' },
  { label: 'Land area', value: '1,904,569 km² — the world’s largest archipelago state' },
  { label: 'Islands', value: 'More than 17,000, about 6,000 of them inhabited' },
  { label: 'Languages', value: 'Bahasa Indonesia officially; more than 700 living local languages' },
  { label: 'Currency', value: 'Rupiah (IDR) — about Rp16,200 to US$1 in late 2024' },
  { label: 'Time zones', value: 'Three: WIB (UTC+7), WITA (UTC+8), WIT (UTC+9)' },
];

// The 38 provinces: mid-2024 population estimates (millions) and land area
// (km²), both BPS / Ministry of Home Affairs figures, rounded. Density and
// population rank are worked out by the site itself, so the table, the chart
// and the province explorer can never disagree with each other.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', island: 'Sumatra', population: 5.55, area: 57956 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', population: 15.59, area: 72981 },
  { name: 'West Sumatra', capital: 'Padang', island: 'Sumatra', population: 5.84, area: 42013 },
  { name: 'Riau', capital: 'Pekanbaru', island: 'Sumatra', population: 6.73, area: 87024 },
  { name: 'Jambi', capital: 'Jambi City', island: 'Sumatra', population: 3.72, area: 50058 },
  { name: 'South Sumatra', capital: 'Palembang', island: 'Sumatra', population: 8.84, area: 91592 },
  { name: 'Bengkulu', capital: 'Bengkulu City', island: 'Sumatra', population: 2.11, area: 19919 },
  { name: 'Lampung', capital: 'Bandar Lampung', island: 'Sumatra', population: 9.42, area: 34624 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', island: 'Sumatra', population: 1.53, area: 16424 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', island: 'Sumatra', population: 2.18, area: 8202 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', population: 10.56, area: 664 },
  { name: 'West Java', capital: 'Bandung', island: 'Java', population: 50.49, area: 35378 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', population: 38.28, area: 32801 },
  { name: 'Yogyakarta', capital: 'Yogyakarta City', island: 'Java', population: 3.76, area: 3133 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', population: 41.81, area: 47800 },
  { name: 'Banten', capital: 'Serang', island: 'Java', population: 12.43, area: 9663 },
  { name: 'Bali', capital: 'Denpasar', island: 'Bali & Nusa Tenggara', population: 4.31, area: 5780 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', island: 'Bali & Nusa Tenggara', population: 5.65, area: 18572 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', island: 'Bali & Nusa Tenggara', population: 5.66, area: 48718 },
  { name: 'West Kalimantan', capital: 'Pontianak', island: 'Kalimantan', population: 5.87, area: 147307 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', island: 'Kalimantan', population: 2.81, area: 153564 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', island: 'Kalimantan', population: 4.27, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', island: 'Kalimantan', population: 3.96, area: 127347 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', island: 'Kalimantan', population: 0.72, area: 75468 },
  { name: 'North Sulawesi', capital: 'Manado', island: 'Sulawesi', population: 2.75, area: 13892 },
  { name: 'Central Sulawesi', capital: 'Palu', island: 'Sulawesi', population: 3.12, area: 61841 },
  { name: 'South Sulawesi', capital: 'Makassar', island: 'Sulawesi', population: 9.46, area: 46717 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', island: 'Sulawesi', population: 2.85, area: 38140 },
  { name: 'Gorontalo', capital: 'Gorontalo City', island: 'Sulawesi', population: 1.23, area: 11257 },
  { name: 'West Sulawesi', capital: 'Mamuju', island: 'Sulawesi', population: 1.53, area: 16787 },
  { name: 'Maluku', capital: 'Ambon', island: 'Maluku & Papua', population: 1.95, area: 46914 },
  { name: 'North Maluku', capital: 'Sofifi', island: 'Maluku & Papua', population: 1.37, area: 31983 },
  { name: 'West Papua', capital: 'Manokwari', island: 'Maluku & Papua', population: 1.06, area: 64125 },
  { name: 'Southwest Papua', capital: 'Sorong', island: 'Maluku & Papua', population: 0.62, area: 39123 },
  { name: 'Papua', capital: 'Jayapura', island: 'Maluku & Papua', population: 1.09, area: 82681 },
  { name: 'Central Papua', capital: 'Nabire', island: 'Maluku & Papua', population: 1.36, area: 66049 },
  { name: 'Highland Papua', capital: 'Wamena', island: 'Maluku & Papua', population: 1.43, area: 51171 },
  { name: 'South Papua', capital: 'Merauke', island: 'Maluku & Papua', population: 0.54, area: 117849 },
];

// Island groups for the explorer's filter, in west-to-east order.
export const ISLANDS = ['Sumatra', 'Java', 'Bali & Nusa Tenggara', 'Kalimantan', 'Sulawesi', 'Maluku & Papua'];
