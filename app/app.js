// Nippon Numbers — the site itself: hash routing, every view, every control.
// Views: overview, population, economy (tabbed), prefectures (searchable and
// sortable table), trade, sources. All figures come from data.js; all charts
// from charts.js. Nothing here fetches anything: the site is fully static.

import {
  SOURCES, HEADLINES, POPULATION_SERIES, AGE_STRUCTURE, VITAL,
  GDP_SERIES, ECONOMY_ROWS, LABOUR, CPI_SERIES, TRADE,
  TRADE_DESTINATIONS, PREFECTURES, NATIONAL_POPULATION_THOUSANDS,
} from './data.js';
import { drawBars, drawLine, drawDonut, drawHbars, redrawAll, RED, TEAL, AMBER } from './charts.js';

const view = document.getElementById('view');
const navLinks = Array.from(document.querySelectorAll('[data-route]'));
let chartDrawers = [];

function fmt(n) { return n.toLocaleString('en-US'); }
function sourceLine(text) { return '<p class="source">Source: ' + text + '</p>'; }

function kpiCards() {
  return '<section class="kpis">' + HEADLINES.map((h) =>
    '<article class="kpi"><p class="kpi-label">' + h.label + '</p>' +
    '<p class="kpi-value">' + h.value + '</p>' +
    '<p class="kpi-note">' + h.note + '</p>' +
    '<p class="kpi-source">' + h.source + '</p></article>',
  ).join('') + '</section>';
}

function chartCard(id, title, note) {
  return '<section class="card"><h2>' + title + '</h2>' +
    '<canvas id="' + id + '" role="img" aria-label="' + title + '"></canvas>' +
    (note ? '<p class="card-note">' + note + '</p>' : '') + '</section>';
}

function drawInto(id, draw) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  const run = () => draw(canvas);
  chartDrawers.push(run);
  run();
}

function renderOverview() {
  view.innerHTML =
    '<h1>Japan in numbers</h1>' +
    '<p class="lede">The country at a glance: how many people live here, how the economy is doing, ' +
    'and where they live — every figure with its source and year.</p>' +
    kpiCards() +
    '<div class="grid-2">' +
    chartCard('chart-pop', 'Population is shrinking', 'Total population, millions. ' + SOURCES.populationSeries + '.') +
    chartCard('chart-age', 'Nearly 3 in 10 people are 65 or older', 'Share of the population by age group, 1 Oct 2024. ' + SOURCES.ageStructure + '.') +
    '</div>' +
    '<div class="grid-2">' +
    chartCard('chart-top5', 'Five prefectures hold 38% of everyone', 'Population, millions, 1 Oct 2024. ' + SOURCES.prefectures + '.') +
    '<section class="card"><h2>Start exploring</h2><ul class="explore">' +
    '<li><a href="#/population">Population &amp; age</a> — the shrinking, ageing nation, year by year.</li>' +
    '<li><a href="#/economy">Economy, work &amp; prices</a> — GDP, jobs and inflation.</li>' +
    '<li><a href="#/prefectures">All 47 prefectures</a> — search, sort and compare them.</li>' +
    '<li><a href="#/trade">Trade</a> — what Japan sells, and to whom.</li>' +
    '<li><a href="#/sources">Sources &amp; notes</a> — where every number comes from.</li>' +
    '</ul><p class="card-note">Figures checked November 2026. Population counts include foreign residents.</p></section>' +
    '</div>';
  drawInto('chart-pop', (c) => drawBars(c, POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { highlightIndex: 9 }));
  drawInto('chart-age', (c) => drawDonut(c, AGE_STRUCTURE.map((a, i) => ({ label: a.group, value: a.share, color: [RED, TEAL, AMBER][i] })), { center: ['123.8m', 'people (2024)'] }));
  drawInto('chart-top5', (c) => drawHbars(c, PREFECTURES.slice(0, 5).map((p) => ({ label: p.name, value: p.pop / 1000 }))));
}

function renderPopulation() {
  const years = POPULATION_SERIES.map((p) => p.year);
  view.innerHTML =
    '<h1>Population &amp; age</h1>' +
    '<p class="lede">Japan has been shrinking since 2008. Pick a year to see the figure for it; ' +
    'the chart shows the whole series.</p>' +
    '<section class="card"><h2>Population by year</h2>' +
    '<label class="field">Year <select id="year-select">' +
    years.map((y) => '<option value="' + y + '"' + (y === 2024 ? ' selected' : '') + '>' + y + '</option>').join('') +
    '</select></label>' +
    '<p id="year-detail" class="year-detail"></p>' +
    '<canvas id="chart-population" role="img" aria-label="Population by year, 2015 to 2024"></canvas>' +
    sourceLine(SOURCES.populationSeries + '. Values in millions.') +
    '</section>' +
    '<div class="grid-2">' +
    chartCard('chart-age2', 'Age structure, 2024', 'Millions of people and share of the population. ' + SOURCES.ageStructure + '.') +
    '<section class="card"><h2>Births, deaths &amp; how long people live</h2>' +
    '<table class="data"><tbody>' +
    VITAL.map((v) => '<tr><th scope="row">' + v.label + '</th><td>' + v.value + '</td><td class="muted">' + v.note + '</td></tr>').join('') +
    '</tbody></table>' + sourceLine(SOURCES.vital + '; ' + SOURCES.lifeExpectancy + '.') + '</section>' +
    '</div>';
  const select = document.getElementById('year-select');
  const detail = document.getElementById('year-detail');
  const showYear = () => {
    const year = Number(select.value);
    const idx = POPULATION_SERIES.findIndex((p) => p.year === year);
    const row = POPULATION_SERIES[idx];
    const prev = idx > 0 ? POPULATION_SERIES[idx - 1].value : null;
    const delta = prev === null ? '' : ' — ' + (row.value - prev < 0 ? 'down ' : 'up ') + Math.abs(row.value - prev).toFixed(2) + 'm on ' + (year - 1);
    detail.textContent = 'In ' + year + ', Japan had ' + row.value.toFixed(2) + ' million people' + delta + '.';
    drawBars(document.getElementById('chart-population'), POPULATION_SERIES.map((p) => ({ label: String(p.year), value: p.value })), { highlightIndex: idx });
  };
  select.addEventListener('change', showYear);
  showYear();
  drawInto('chart-age2', (c) => drawDonut(c, AGE_STRUCTURE.map((a, i) => ({ label: a.group, value: a.share, color: [RED, TEAL, AMBER][i] })), { center: ['123.8m', 'people (2024)'] }));
}

function renderEconomy() {
  view.innerHTML =
    '<h1>Economy, work &amp; prices</h1>' +
    '<p class="lede">Output, jobs and the cost of living, with the source and year on every line.</p>' +
    '<div class="tabs" role="tablist">' +
    '<button class="tab active" data-tab="output" role="tab" aria-selected="true">Output</button>' +
    '<button class="tab" data-tab="labour" role="tab" aria-selected="false">Work</button>' +
    '<button class="tab" data-tab="prices" role="tab" aria-selected="false">Prices</button>' +
    '</div>' +
    '<section class="card tab-panel" id="panel-output">' +
    '<h2>GDP: $4.19 trillion in 2024</h2>' +
    '<canvas id="chart-gdp" role="img" aria-label="Nominal GDP, 2019 to 2024"></canvas>' +
    sourceLine(SOURCES.gdp + '.') +
    '<table class="data"><thead><tr><th>Indicator</th><th>Value</th><th>Year</th><th>Source</th></tr></thead><tbody>' +
    ECONOMY_ROWS.map((r) => '<tr><td>' + r.indicator + '</td><td><strong>' + r.value + '</strong></td><td>' + r.year + '</td><td class="muted">' + r.source + '</td></tr>').join('') +
    '</tbody></table></section>' +
    '<section class="card tab-panel" id="panel-labour" hidden>' +
    '<h2>Work: 69.44 million people in the labour force</h2>' +
    '<div class="kpis">' + LABOUR.map((l) =>
      '<article class="kpi"><p class="kpi-label">' + l.label + '</p><p class="kpi-value">' + l.value + '</p><p class="kpi-note">' + l.note + '</p></article>',
    ).join('') + '</div>' + sourceLine(SOURCES.labour + '.') + '</section>' +
    '<section class="card tab-panel" id="panel-prices" hidden>' +
    '<h2>Prices: inflation ran at 2.7% in 2024</h2>' +
    '<canvas id="chart-cpi" role="img" aria-label="Consumer price index, 2019 to 2024"></canvas>' +
    '<table class="data"><thead><tr><th>Year</th><th>CPI (2020 = 100)</th><th>Change</th></tr></thead><tbody>' +
    CPI_SERIES.map((r) => '<tr><td>' + r.year + '</td><td>' + r.index.toFixed(1) + '</td><td>' + (r.change > 0 ? '+' : '') + r.change.toFixed(1) + '%</td></tr>').join('') +
    '</tbody></table>' + sourceLine(SOURCES.cpi + '.') + '</section>';
  const tabs = Array.from(view.querySelectorAll('.tab'));
  const showTab = (name) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      document.getElementById('panel-' + t.dataset.tab).hidden = !on;
    });
    if (name === 'prices') drawLine(document.getElementById('chart-cpi'), CPI_SERIES.map((r) => ({ label: String(r.year), value: r.index })));
    if (name === 'output') drawLine(document.getElementById('chart-gdp'), GDP_SERIES.map((g) => ({ label: String(g.year), value: g.gdp })));
  };
  tabs.forEach((t) => t.addEventListener('click', () => showTab(t.dataset.tab)));
  drawInto('chart-gdp', (c) => drawLine(c, GDP_SERIES.map((g) => ({ label: String(g.year), value: g.gdp }))));
}

function prefectureRows(list) {
  return list.map((p) => {
    const share = ((p.pop / NATIONAL_POPULATION_THOUSANDS) * 100).toFixed(1);
    const change = p.change > 0 ? '+' + fmt(p.change) : fmt(p.change);
    return '<tr><td>' + p.name + '</td><td>' + p.capital + '</td><td>' + p.region + '</td>' +
      '<td class="num">' + fmt(p.pop * 1000) + '</td>' +
      '<td class="num">' + change + '</td><td class="num">' + share + '%</td></tr>';
  }).join('');
}

function renderPrefectures() {
  const regions = ['All regions', 'Hokkaido', 'Tohoku', 'Kanto', 'Chubu', 'Kansai', 'Chugoku', 'Shikoku', 'Kyushu'];
  view.innerHTML =
    '<h1>All 47 prefectures</h1>' +
    '<p class="lede">Every prefecture, ranked by population. Search by name, filter by region, ' +
    'or click a column heading to sort. In 2024 only Tokyo and Saitama grew at all — Saitama by just 1,000 people.</p>' +
    '<div class="grid-2">' +
    chartCard('chart-pref', 'The ten largest prefectures', 'Population, millions, 1 Oct 2024. ' + SOURCES.prefectures + '.') +
    '<section class="card"><h2>Where the people are</h2>' +
    '<p>Tokyo alone holds 11.5% of Japan. The top five prefectures — Tokyo, Kanagawa, Osaka, Aichi and Saitama — ' +
    'hold 37.9% of the country. At the other end, Tottori has 531,000 people, fewer than a single Tokyo ward. ' +
    'In 2024 only Tokyo and Saitama grew at all; every other prefecture shrank.</p>' +
    '<p class="card-note">Populations as of 1 October 2024, including foreign residents. ' + SOURCES.prefectures + '.</p></section>' +
    '</div>' +
    '<section class="card"><h2>Prefecture table</h2>' +
    '<div class="controls">' +
    '<label class="field">Search <input id="pref-search" type="search" placeholder="Type a prefecture, capital or region…" aria-label="Search prefectures"></label>' +
    '<label class="field">Region <select id="pref-region">' + regions.map((r) => '<option>' + r + '</option>').join('') + '</select></label>' +
    '<button id="pref-csv" class="button" type="button">Download table as CSV</button>' +
    '</div>' +
    '<p id="pref-count" class="card-note"></p>' +
    '<div class="table-wrap"><table class="data sortable"><thead><tr>' +
    '<th data-key="name">Prefecture ↕</th><th data-key="capital">Capital ↕</th><th data-key="region">Region ↕</th>' +
    '<th data-key="pop" class="num">Population 2024 ↕</th><th data-key="change" class="num">Change vs 2023 ↕</th><th data-key="share" class="num">Share ↕</th>' +
    '</tr></thead><tbody id="pref-body"></tbody></table></div>' +
    sourceLine(SOURCES.prefectures + '. Population in people; change in people vs 1 Oct 2023.') +
    '</section>';
  drawInto('chart-pref', (c) => drawHbars(c, PREFECTURES.slice(0, 10).map((p) => ({ label: p.name, value: p.pop / 1000 }))));
  const body = document.getElementById('pref-body');
  const count = document.getElementById('pref-count');
  const search = document.getElementById('pref-search');
  const region = document.getElementById('pref-region');
  let sortKey = 'pop';
  let sortDir = -1;
  const apply = () => {
    const q = search.value.trim().toLowerCase();
    const reg = region.value;
    let list = PREFECTURES.filter((p) =>
      (reg === 'All regions' || p.region === reg) &&
      (q === '' || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q) || p.region.toLowerCase().includes(q)));
    const key = sortKey;
    list = list.slice().sort((a, b) => {
      const av = key === 'share' ? a.pop : a[key];
      const bv = key === 'share' ? b.pop : b[key];
      if (av < bv) return -sortDir;
      if (av > bv) return sortDir;
      return 0;
    });
    body.innerHTML = prefectureRows(list);
    count.textContent = 'Showing ' + list.length + ' of 47 prefectures.';
  };
  view.querySelectorAll('th[data-key]').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.key;
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === 'pop' || key === 'share' ? -1 : 1; }
      apply();
    });
  });
  search.addEventListener('input', apply);
  region.addEventListener('change', apply);
  document.getElementById('pref-csv').addEventListener('click', () => {
    const head = 'Prefecture,Capital,Region,Population 2024,Change vs 2023,Share of Japan %\n';
    const lines = PREFECTURES.map((p) => [p.name, p.capital, p.region, p.pop * 1000, p.change * 1000, ((p.pop / NATIONAL_POPULATION_THOUSANDS) * 100).toFixed(1)].join(',')).join('\n');
    const blob = new Blob([head + lines + '\n'], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'japan-prefectures-2024.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  });
  apply();
}

function renderTrade() {
  view.innerHTML =
    '<h1>Trade</h1>' +
    '<p class="lede">Japan sells cars, machinery and electronics to the world — and buys in energy, food and raw materials.</p>' +
    '<section class="card"><h2>Goods &amp; services, 2024</h2>' +
    '<div class="kpis">' +
    '<article class="kpi"><p class="kpi-label">Exports</p><p class="kpi-value">$' + TRADE.exports.toFixed(1) + 'bn</p><p class="kpi-note">goods and services, 2024</p></article>' +
    '<article class="kpi"><p class="kpi-label">Imports</p><p class="kpi-value">$' + TRADE.imports.toFixed(1) + 'bn</p><p class="kpi-note">goods and services, 2024</p></article>' +
    '<article class="kpi"><p class="kpi-label">Balance</p><p class="kpi-value">−$' + Math.abs(TRADE.balance).toFixed(1) + 'bn</p><p class="kpi-note">a deficit: imports ran ahead of exports</p></article>' +
    '</div>' + sourceLine(SOURCES.trade + '.') + '</section>' +
    '<div class="grid-2">' +
    chartCard('chart-dest', 'Where Japan’s exports go', 'Share of goods exports, %. ' + SOURCES.tradeDest + '.') +
    '<section class="card"><h2>Top export destinations, 2024</h2>' +
    '<table class="data"><thead><tr><th>Country</th><th class="num">Share of goods exports</th></tr></thead><tbody>' +
    TRADE_DESTINATIONS.map((d) => '<tr><td>' + d.country + '</td><td class="num">' + d.share.toFixed(1) + '%</td></tr>').join('') +
    '</tbody></table>' + sourceLine(SOURCES.tradeDest + '. Shares are of goods exports; services are excluded.') + '</section>' +
    '</div>';
  drawInto('chart-dest', (c) => drawHbars(c, TRADE_DESTINATIONS.map((d) => ({ label: d.country, value: d.share })), { height: 260, suffix: '%', decimals: 1 }));
}

function renderSources() {
  const entries = [
    ['Population, prefectures, age structure', SOURCES.population, 'Population Estimates as of 1 October 2024. Total population 123,802 thousand, including 3,506 thousand foreign residents. Census years (every five years) are counts; other years are estimates.'],
    ['Population series 2015–2024', SOURCES.populationSeries, 'Total population, World Bank indicator SP.POP.TOTL. Values shown in millions.'],
    ['Births, deaths, fertility', SOURCES.vital, 'Monthly Vital Statistics, final annual figures for 2024.'],
    ['Life expectancy', SOURCES.lifeExpectancy, 'Abridged life tables for 2024.'],
    ['GDP and growth', SOURCES.gdp + '; ' + SOURCES.gdpGrowth, 'Nominal GDP in current US dollars; real growth in constant local currency.'],
    ['Government debt', SOURCES.debt, 'General government gross debt as a share of GDP.'],
    ['Labour market', SOURCES.labour, 'Annual averages for 2024. Unemployment is the share of the labour force without work but seeking it.'],
    ['Prices', SOURCES.cpi, 'All-items CPI, 2020 = 100, annual averages.'],
    ['Trade totals', SOURCES.trade, 'Exports and imports of goods and services, current US dollars.'],
    ['Trade destinations', SOURCES.tradeDest, 'Shares of goods exports by destination country.'],
  ];
  view.innerHTML =
    '<h1>Sources &amp; notes</h1>' +
    '<p class="lede">Every figure on this site comes from one of the sources below. ' +
    'Where a figure is an estimate, the source says so; where two sources disagree slightly ' +
    '(the Statistics Bureau’s 1 October estimate puts the population at 123.80 million, the World Bank at 123.98 million), ' +
    'the site uses each source for its own series and says which is which.</p>' +
    '<section class="card"><h2>Sources</h2><dl class="sources">' +
    entries.map((e) => '<div><dt>' + e[0] + '</dt><dd><strong>' + e[1] + '.</strong> ' + e[2] + '</dd></div>').join('') +
    '</dl></section>' +
    '<section class="card"><h2>Notes</h2><ul class="notes">' +
    '<li>Populations include foreign residents living in Japan.</li>' +
    '<li>Prefecture populations are as of 1 October 2024; the “change” column is the change on 1 October 2023, in people.</li>' +
    '<li>GDP in US dollars moves with the yen: the fall from $5.03 trillion (2021) to $4.26 trillion (2022) is mostly the yen’s slide, not a smaller economy.</li>' +
    '<li>This site is an independent project. It is not affiliated with the Statistics Bureau of Japan, the World Bank, the IMF, or any government body.</li>' +
    '</ul></section>';
}

const ROUTES = {
  '': renderOverview,
  population: renderPopulation,
  economy: renderEconomy,
  prefectures: renderPrefectures,
  trade: renderTrade,
  sources: renderSources,
};

function route() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  const name = hash.split('/')[0];
  chartDrawers = [];
  (ROUTES[name] || renderOverview)();
  navLinks.forEach((a) => {
    const on = a.dataset.route === (name || '');
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
let resizeTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => redrawAll(chartDrawers), 150);
});
route();
