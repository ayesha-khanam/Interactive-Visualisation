const censusData = [
  {
    region: "India",
    records: [
      { year: 2000, total: 1059000000, male: 548000000, female: 511000000, growth: 1.9, urban: 28, rural: 72, ages: { "0-14": 34, "15-24": 19, "25-54": 36, "55-64": 6, "65+": 5 } },
      { year: 2005, total: 1148000000, male: 594000000, female: 554000000, growth: 1.7, urban: 30, rural: 70, ages: { "0-14": 31, "15-24": 19, "25-54": 38, "55-64": 7, "65+": 5 } },
      { year: 2010, total: 1234000000, male: 638000000, female: 596000000, growth: 1.5, urban: 32, rural: 68, ages: { "0-14": 29, "15-24": 18, "25-54": 40, "55-64": 7, "65+": 6 } },
      { year: 2015, total: 1311000000, male: 676000000, female: 635000000, growth: 1.2, urban: 34, rural: 66, ages: { "0-14": 27, "15-24": 18, "25-54": 41, "55-64": 8, "65+": 6 } },
      { year: 2020, total: 1380000000, male: 710000000, female: 670000000, growth: 1.0, urban: 35, rural: 65, ages: { "0-14": 26, "15-24": 17, "25-54": 42, "55-64": 8, "65+": 7 } },
      { year: 2025, total: 1451000000, male: 744000000, female: 707000000, growth: 0.9, urban: 37, rural: 63, ages: { "0-14": 24, "15-24": 17, "25-54": 43, "55-64": 9, "65+": 7 } }
    ]
  },
  {
    region: "China",
    records: [
      { year: 2000, total: 1262000000, male: 650000000, female: 612000000, growth: 0.8, urban: 36, rural: 64, ages: { "0-14": 25, "15-24": 16, "25-54": 45, "55-64": 8, "65+": 6 } },
      { year: 2005, total: 1304000000, male: 671000000, female: 633000000, growth: 0.6, urban: 43, rural: 57, ages: { "0-14": 21, "15-24": 16, "25-54": 48, "55-64": 8, "65+": 7 } },
      { year: 2010, total: 1341000000, male: 690000000, female: 651000000, growth: 0.5, urban: 50, rural: 50, ages: { "0-14": 18, "15-24": 15, "25-54": 50, "55-64": 9, "65+": 8 } },
      { year: 2015, total: 1379000000, male: 708000000, female: 671000000, growth: 0.4, urban: 56, rural: 44, ages: { "0-14": 17, "15-24": 13, "25-54": 50, "55-64": 10, "65+": 10 } },
      { year: 2020, total: 1412000000, male: 723000000, female: 689000000, growth: 0.2, urban: 61, rural: 39, ages: { "0-14": 17, "15-24": 12, "25-54": 49, "55-64": 10, "65+": 12 } },
      { year: 2025, total: 1408000000, male: 719000000, female: 689000000, growth: -0.1, urban: 65, rural: 35, ages: { "0-14": 16, "15-24": 11, "25-54": 48, "55-64": 11, "65+": 14 } }
    ]
  },
  {
    region: "United States",
    records: [
      { year: 2000, total: 282000000, male: 138000000, female: 144000000, growth: 1.1, urban: 79, rural: 21, ages: { "0-14": 21, "15-24": 14, "25-54": 42, "55-64": 10, "65+": 13 } },
      { year: 2005, total: 296000000, male: 145000000, female: 151000000, growth: 0.9, urban: 80, rural: 20, ages: { "0-14": 20, "15-24": 14, "25-54": 41, "55-64": 11, "65+": 14 } },
      { year: 2010, total: 309000000, male: 152000000, female: 157000000, growth: 0.8, urban: 81, rural: 19, ages: { "0-14": 20, "15-24": 14, "25-54": 40, "55-64": 12, "65+": 14 } },
      { year: 2015, total: 321000000, male: 158000000, female: 163000000, growth: 0.7, urban: 82, rural: 18, ages: { "0-14": 19, "15-24": 13, "25-54": 40, "55-64": 12, "65+": 16 } },
      { year: 2020, total: 331000000, male: 164000000, female: 167000000, growth: 0.5, urban: 83, rural: 17, ages: { "0-14": 18, "15-24": 13, "25-54": 39, "55-64": 12, "65+": 18 } },
      { year: 2025, total: 342000000, male: 169000000, female: 173000000, growth: 0.6, urban: 84, rural: 16, ages: { "0-14": 18, "15-24": 12, "25-54": 39, "55-64": 12, "65+": 19 } }
    ]
  },
  {
    region: "Brazil",
    records: [
      { year: 2000, total: 174000000, male: 86000000, female: 88000000, growth: 1.4, urban: 81, rural: 19, ages: { "0-14": 30, "15-24": 18, "25-54": 39, "55-64": 7, "65+": 6 } },
      { year: 2005, total: 186000000, male: 92000000, female: 94000000, growth: 1.2, urban: 83, rural: 17, ages: { "0-14": 27, "15-24": 18, "25-54": 41, "55-64": 8, "65+": 6 } },
      { year: 2010, total: 196000000, male: 97000000, female: 99000000, growth: 1.0, urban: 84, rural: 16, ages: { "0-14": 25, "15-24": 17, "25-54": 42, "55-64": 9, "65+": 7 } },
      { year: 2015, total: 205000000, male: 101000000, female: 104000000, growth: 0.8, urban: 86, rural: 14, ages: { "0-14": 22, "15-24": 16, "25-54": 44, "55-64": 10, "65+": 8 } },
      { year: 2020, total: 213000000, male: 105000000, female: 108000000, growth: 0.7, urban: 87, rural: 13, ages: { "0-14": 21, "15-24": 15, "25-54": 44, "55-64": 10, "65+": 10 } },
      { year: 2025, total: 218000000, male: 107000000, female: 111000000, growth: 0.5, urban: 88, rural: 12, ages: { "0-14": 20, "15-24": 14, "25-54": 44, "55-64": 11, "65+": 11 } }
    ]
  },
  {
    region: "Nigeria",
    records: [
      { year: 2000, total: 122000000, male: 61000000, female: 61000000, growth: 2.6, urban: 35, rural: 65, ages: { "0-14": 44, "15-24": 19, "25-54": 30, "55-64": 4, "65+": 3 } },
      { year: 2005, total: 139000000, male: 70000000, female: 69000000, growth: 2.7, urban: 38, rural: 62, ages: { "0-14": 43, "15-24": 20, "25-54": 30, "55-64": 4, "65+": 3 } },
      { year: 2010, total: 159000000, male: 80000000, female: 79000000, growth: 2.8, urban: 41, rural: 59, ages: { "0-14": 43, "15-24": 20, "25-54": 30, "55-64": 4, "65+": 3 } },
      { year: 2015, total: 183000000, male: 92000000, female: 91000000, growth: 2.7, urban: 45, rural: 55, ages: { "0-14": 42, "15-24": 20, "25-54": 31, "55-64": 4, "65+": 3 } },
      { year: 2020, total: 206000000, male: 104000000, female: 102000000, growth: 2.6, urban: 49, rural: 51, ages: { "0-14": 42, "15-24": 20, "25-54": 31, "55-64": 4, "65+": 3 } },
      { year: 2025, total: 232000000, male: 117000000, female: 115000000, growth: 2.5, urban: 53, rural: 47, ages: { "0-14": 41, "15-24": 20, "25-54": 32, "55-64": 4, "65+": 3 } }
    ]
  },
  {
    region: "Germany",
    records: [
      { year: 2000, total: 82000000, male: 40000000, female: 42000000, growth: 0.1, urban: 73, rural: 27, ages: { "0-14": 15, "15-24": 11, "25-54": 45, "55-64": 12, "65+": 17 } },
      { year: 2005, total: 82400000, male: 40200000, female: 42200000, growth: 0.0, urban: 74, rural: 26, ages: { "0-14": 14, "15-24": 11, "25-54": 44, "55-64": 12, "65+": 19 } },
      { year: 2010, total: 81700000, male: 39900000, female: 41800000, growth: -0.1, urban: 75, rural: 25, ages: { "0-14": 13, "15-24": 10, "25-54": 43, "55-64": 13, "65+": 21 } },
      { year: 2015, total: 81600000, male: 39900000, female: 41700000, growth: 0.0, urban: 76, rural: 24, ages: { "0-14": 13, "15-24": 10, "25-54": 42, "55-64": 13, "65+": 22 } },
      { year: 2020, total: 83200000, male: 41000000, female: 42200000, growth: 0.2, urban: 77, rural: 23, ages: { "0-14": 14, "15-24": 9, "25-54": 41, "55-64": 14, "65+": 22 } },
      { year: 2025, total: 84500000, male: 41700000, female: 42800000, growth: 0.2, urban: 78, rural: 22, ages: { "0-14": 14, "15-24": 9, "25-54": 40, "55-64": 14, "65+": 23 } }
    ]
  },
  {
    region: "Australia",
    records: [
      { year: 2000, total: 19000000, male: 9400000, female: 9600000, growth: 1.2, urban: 84, rural: 16, ages: { "0-14": 21, "15-24": 14, "25-54": 42, "55-64": 10, "65+": 13 } },
      { year: 2005, total: 20300000, male: 10000000, female: 10300000, growth: 1.3, urban: 85, rural: 15, ages: { "0-14": 20, "15-24": 14, "25-54": 42, "55-64": 10, "65+": 14 } },
      { year: 2010, total: 22000000, male: 10900000, female: 11100000, growth: 1.5, urban: 86, rural: 14, ages: { "0-14": 19, "15-24": 14, "25-54": 42, "55-64": 11, "65+": 14 } },
      { year: 2015, total: 23800000, male: 11800000, female: 12000000, growth: 1.5, urban: 86, rural: 14, ages: { "0-14": 19, "15-24": 13, "25-54": 42, "55-64": 11, "65+": 15 } },
      { year: 2020, total: 25600000, male: 12700000, female: 12900000, growth: 1.3, urban: 87, rural: 13, ages: { "0-14": 19, "15-24": 12, "25-54": 41, "55-64": 12, "65+": 16 } },
      { year: 2025, total: 27000000, male: 13400000, female: 13600000, growth: 1.1, urban: 88, rural: 12, ages: { "0-14": 18, "15-24": 12, "25-54": 41, "55-64": 12, "65+": 17 } }
    ]
  }
];

const state = {
  region: "India",
  compareRegion: "United States",
  year: 2025,
  gender: "Total",
  age: "All",
  tablePage: 1,
  tableSearch: "",
  sortKey: "total",
  sortDirection: "desc",
  areaTrend: false
};

const pageSize = 8;
const charts = {};

// Cache shared DOM nodes so filter changes can redraw quickly.
const els = {
  loader: document.getElementById("loader"),
  countrySelect: document.getElementById("countrySelect"),
  compareSelect: document.getElementById("compareSelect"),
  yearRange: document.getElementById("yearRange"),
  yearOutput: document.getElementById("yearOutput"),
  ageFilter: document.getElementById("ageFilter"),
  globalSearch: document.getElementById("globalSearch"),
  tableSearch: document.getElementById("tableSearch"),
  dataTable: document.getElementById("dataTable"),
  pageInfo: document.getElementById("pageInfo"),
  prevPage: document.getElementById("prevPage"),
  nextPage: document.getElementById("nextPage"),
  themeToggle: document.getElementById("themeToggle"),
  totalPopulationCounter: document.getElementById("totalPopulationCounter"),
  totalPopulationMeta: document.getElementById("totalPopulationMeta"),
  growthCounter: document.getElementById("growthCounter"),
  urbanCounter: document.getElementById("urbanCounter"),
  insightsList: document.getElementById("insightsList"),
  mapTooltip: document.getElementById("mapTooltip"),
  comparisonLabel: document.getElementById("comparisonLabel"),
  trendViewToggle: document.getElementById("trendViewToggle"),
  downloadBtn: document.getElementById("downloadBtn")
};

function formatPopulation(value) {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(2)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  return value.toLocaleString();
}

function regionData(regionName = state.region) {
  return censusData.find(item => item.region === regionName);
}

function recordFor(regionName = state.region, year = state.year) {
  return regionData(regionName).records.find(record => record.year === Number(year));
}

function latestRecord(regionName) {
  const records = regionData(regionName).records;
  return records[records.length - 1];
}

function filteredValue(record) {
  if (state.age !== "All") return Math.round(record.total * (record.ages[state.age] / 100));
  if (state.gender === "Male") return record.male;
  if (state.gender === "Female") return record.female;
  return record.total;
}

function getThemeColors() {
  const styles = getComputedStyle(document.body);
  return {
    text: styles.getPropertyValue("--text").trim(),
    muted: styles.getPropertyValue("--muted").trim(),
    line: styles.getPropertyValue("--line").trim(),
    accent: styles.getPropertyValue("--accent").trim(),
    accent2: styles.getPropertyValue("--accent-2").trim(),
    accent3: styles.getPropertyValue("--accent-3").trim()
  };
}

function baseChartOptions(extra = {}) {
  const colors = getThemeColors();
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 800, easing: "easeOutQuart" },
    plugins: {
      legend: { labels: { color: colors.muted, usePointStyle: true, boxWidth: 8 } },
      tooltip: {
        backgroundColor: "rgba(10, 18, 26, 0.92)",
        padding: 12,
        callbacks: {
          label: context => `${context.dataset.label || context.label}: ${typeof context.parsed === "object" ? formatPopulation(context.parsed.y) : context.formattedValue}`
        }
      }
    },
    scales: {
      x: { ticks: { color: colors.muted }, grid: { color: colors.line } },
      y: { ticks: { color: colors.muted, callback: value => formatPopulation(value) }, grid: { color: colors.line } }
    },
    ...extra
  };
}

function createGradient(ctx, colorA, colorB) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 320);
  gradient.addColorStop(0, colorA);
  gradient.addColorStop(1, colorB);
  return gradient;
}

function initSelectors() {
  const options = censusData.map(item => `<option value="${item.region}">${item.region}</option>`).join("");
  els.countrySelect.innerHTML = options;
  els.compareSelect.innerHTML = options;
  els.countrySelect.value = state.region;
  els.compareSelect.value = state.compareRegion;
}

function initCharts() {
  const colors = getThemeColors();
  const lineCtx = document.getElementById("lineChart").getContext("2d");
  const barCtx = document.getElementById("barChart").getContext("2d");
  const doughnutCtx = document.getElementById("doughnutChart").getContext("2d");
  const stackedCtx = document.getElementById("stackedChart").getContext("2d");
  const areaCtx = document.getElementById("areaChart").getContext("2d");

  charts.line = new Chart(lineCtx, { type: "line", data: { labels: [], datasets: [] }, options: baseChartOptions() });
  charts.bar = new Chart(barCtx, { type: "bar", data: { labels: [], datasets: [] }, options: baseChartOptions({ indexAxis: "y" }) });
  charts.doughnut = new Chart(doughnutCtx, {
    type: "doughnut",
    data: { labels: [], datasets: [] },
    options: baseChartOptions({ cutout: "68%", scales: {}, plugins: { legend: { position: "bottom", labels: { color: colors.muted, usePointStyle: true } } } })
  });
  charts.stacked = new Chart(stackedCtx, { type: "bar", data: { labels: [], datasets: [] }, options: baseChartOptions({ scales: { x: { stacked: true, ticks: { color: colors.muted }, grid: { color: colors.line } }, y: { stacked: true, ticks: { color: colors.muted, callback: value => formatPopulation(value) }, grid: { color: colors.line } } } }) });
  charts.area = new Chart(areaCtx, { type: "line", data: { labels: [], datasets: [] }, options: baseChartOptions() });
}

function refreshChartOptions() {
  const colors = getThemeColors();
  charts.line.options = baseChartOptions();
  charts.bar.options = baseChartOptions({ indexAxis: "y" });
  charts.doughnut.options = baseChartOptions({
    cutout: "68%",
    scales: {},
    plugins: {
      legend: { position: "bottom", labels: { color: colors.muted, usePointStyle: true } },
      tooltip: baseChartOptions().plugins.tooltip
    }
  });
  charts.stacked.options = baseChartOptions({
    scales: {
      x: { stacked: true, ticks: { color: colors.muted }, grid: { color: colors.line } },
      y: { stacked: true, ticks: { color: colors.muted, callback: value => formatPopulation(value) }, grid: { color: colors.line } }
    }
  });
  charts.area.options = baseChartOptions();
}

function updateCharts() {
  const colors = getThemeColors();
  const selected = regionData();
  const compare = regionData(state.compareRegion);
  const selectedRecord = recordFor();
  const lineCanvas = document.getElementById("lineChart");
  const areaCanvas = document.getElementById("areaChart");

  refreshChartOptions();

  charts.line.data.labels = selected.records.map(record => record.year);
  charts.line.data.datasets = [
    {
      label: state.region,
      data: selected.records.map(filteredValue),
      borderColor: colors.accent,
      backgroundColor: state.areaTrend ? createGradient(lineCanvas.getContext("2d"), "rgba(18, 164, 217, 0.34)", "rgba(18, 164, 217, 0.02)") : "transparent",
      fill: state.areaTrend,
      tension: 0.42,
      pointRadius: 4
    },
    {
      label: state.compareRegion,
      data: compare.records.map(record => state.age !== "All" ? Math.round(record.total * (record.ages[state.age] / 100)) : record.total),
      borderColor: colors.accent2,
      backgroundColor: state.areaTrend ? createGradient(lineCanvas.getContext("2d"), "rgba(35, 196, 131, 0.28)", "rgba(35, 196, 131, 0.02)") : "transparent",
      fill: state.areaTrend,
      tension: 0.42,
      pointRadius: 4
    }
  ];
  charts.line.update();

  const ranked = censusData
    .map(item => ({ region: item.region, value: filteredValue(recordFor(item.region)) }))
    .sort((a, b) => b.value - a.value);

  charts.bar.data.labels = ranked.map(item => item.region);
  charts.bar.data.datasets = [{
    label: `${state.gender}${state.age !== "All" ? `, age ${state.age}` : ""}`,
    data: ranked.map(item => item.value),
    backgroundColor: ranked.map(item => item.region === state.region ? colors.accent2 : "rgba(18, 164, 217, 0.45)"),
    borderRadius: 8
  }];
  charts.bar.update();

  charts.doughnut.data.labels = Object.keys(selectedRecord.ages);
  charts.doughnut.data.datasets = [{
    label: "Age share",
    data: Object.values(selectedRecord.ages),
    backgroundColor: [colors.accent, colors.accent2, "#6c63ff", colors.accent3, "#f6c85f"],
    borderWidth: 0
  }];
  charts.doughnut.update();

  charts.stacked.data.labels = selected.records.map(record => record.year);
  charts.stacked.data.datasets = [
    { label: "Male", data: selected.records.map(record => record.male), backgroundColor: colors.accent, borderRadius: 8 },
    { label: "Female", data: selected.records.map(record => record.female), backgroundColor: colors.accent3, borderRadius: 8 }
  ];
  charts.stacked.update();

  charts.area.data.labels = selected.records.map(record => record.year);
  charts.area.data.datasets = [
    {
      label: "Urban",
      data: selected.records.map(record => Math.round(record.total * record.urban / 100)),
      borderColor: colors.accent2,
      backgroundColor: createGradient(areaCanvas.getContext("2d"), "rgba(35, 196, 131, 0.34)", "rgba(35, 196, 131, 0.02)"),
      fill: true,
      tension: 0.42
    },
    {
      label: "Rural",
      data: selected.records.map(record => Math.round(record.total * record.rural / 100)),
      borderColor: colors.accent3,
      backgroundColor: createGradient(areaCanvas.getContext("2d"), "rgba(240, 93, 94, 0.28)", "rgba(240, 93, 94, 0.02)"),
      fill: true,
      tension: 0.42
    }
  ];
  charts.area.update();
}

function animateCounter(element, endValue, formatter) {
  const startValue = Number(element.dataset.value || 0);
  const duration = 700;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = startValue + (endValue - startValue) * eased;
    element.textContent = formatter(value);
    if (progress < 1) requestAnimationFrame(tick);
    else element.dataset.value = endValue;
  }

  requestAnimationFrame(tick);
}

function updateMetricsAndInsights() {
  const record = recordFor();
  const previous = regionData().records.find(item => item.year === state.year - 5) || record;
  const delta = ((record.total - previous.total) / previous.total) * 100;
  const genderNote = state.gender === "Total" ? "total population" : `${state.gender.toLowerCase()} population`;

  animateCounter(els.totalPopulationCounter, filteredValue(record), value => formatPopulation(Math.round(value)));
  animateCounter(els.growthCounter, record.growth, value => `${value.toFixed(1)}%`);
  animateCounter(els.urbanCounter, record.urban, value => `${Math.round(value)}%`);

  els.totalPopulationMeta.textContent = `${state.region}, ${state.year}`;
  els.comparisonLabel.textContent = `${state.region} vs ${state.compareRegion}`;

  els.insightsList.innerHTML = [
    {
      title: `${state.region} changed ${delta >= 0 ? "upward" : "downward"} by ${Math.abs(delta).toFixed(1)}%`,
      copy: `From ${previous.year} to ${record.year}, the selected ${genderNote} moved from ${formatPopulation(previous.total)} to ${formatPopulation(record.total)}.`
    },
    {
      title: `${record.urban}% urban share`,
      copy: `${state.region} has a ${record.urban - record.rural >= 0 ? "more urban" : "more rural"} settlement pattern in ${state.year}.`
    },
    {
      title: `Largest age cohort: ${largestAgeCohort(record)}`,
      copy: `The age distribution filter can isolate population estimates for a specific cohort across every chart.`
    }
  ].map(item => `<div class="insight"><strong>${item.title}</strong><p>${item.copy}</p></div>`).join("");
}

function largestAgeCohort(record) {
  return Object.entries(record.ages).sort((a, b) => b[1] - a[1])[0][0];
}

function updateMap() {
  document.querySelectorAll(".region").forEach(path => {
    path.classList.toggle("active", path.dataset.region === state.region);
  });
}

function getTableRows() {
  const query = `${state.tableSearch} ${els.globalSearch.value}`.trim().toLowerCase();
  return censusData
    .flatMap(item => item.records.map(record => ({ region: item.region, ...record })))
    .filter(row => row.year <= state.year)
    .filter(row => !query || Object.values(row).join(" ").toLowerCase().includes(query))
    .sort((a, b) => {
      const aValue = a[state.sortKey];
      const bValue = b[state.sortKey];
      const direction = state.sortDirection === "asc" ? 1 : -1;
      if (typeof aValue === "string") return aValue.localeCompare(bValue) * direction;
      return (aValue - bValue) * direction;
    });
}

function renderTable() {
  const rows = getTableRows();
  const maxPage = Math.max(1, Math.ceil(rows.length / pageSize));
  state.tablePage = Math.min(state.tablePage, maxPage);
  const start = (state.tablePage - 1) * pageSize;
  const pageRows = rows.slice(start, start + pageSize);

  els.dataTable.innerHTML = pageRows.map(row => `
    <tr>
      <td>${row.region}</td>
      <td>${row.year}</td>
      <td>${formatPopulation(row.total)}</td>
      <td>${formatPopulation(row.male)}</td>
      <td>${formatPopulation(row.female)}</td>
      <td>${row.growth.toFixed(1)}%</td>
    </tr>
  `).join("");

  els.pageInfo.textContent = `Page ${state.tablePage} of ${maxPage}`;
  els.prevPage.disabled = state.tablePage === 1;
  els.nextPage.disabled = state.tablePage === maxPage;
}

function updateAll() {
  els.yearOutput.textContent = state.year;
  updateCharts();
  updateMetricsAndInsights();
  updateMap();
  renderTable();
}

function exportCsv() {
  const rows = getTableRows();
  const headers = ["Region", "Year", "Total Population", "Male", "Female", "Growth Rate"];
  const csvRows = rows.map(row => [row.region, row.year, row.total, row.male, row.female, `${row.growth}%`]);
  const csv = [headers, ...csvRows].map(row => row.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `census-report-${state.region}-${state.year}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function bindEvents() {
  els.countrySelect.addEventListener("change", event => {
    state.region = event.target.value;
    if (state.compareRegion === state.region) {
      state.compareRegion = censusData.find(item => item.region !== state.region).region;
      els.compareSelect.value = state.compareRegion;
    }
    updateAll();
  });

  els.compareSelect.addEventListener("change", event => {
    state.compareRegion = event.target.value;
    updateAll();
  });

  els.yearRange.addEventListener("input", event => {
    state.year = Number(event.target.value);
    state.tablePage = 1;
    updateAll();
  });

  els.ageFilter.addEventListener("change", event => {
    state.age = event.target.value;
    updateAll();
  });

  document.querySelectorAll(".segmented button").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".segmented button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      state.gender = button.dataset.gender;
      updateAll();
    });
  });

  els.tableSearch.addEventListener("input", event => {
    state.tableSearch = event.target.value;
    state.tablePage = 1;
    renderTable();
  });

  els.globalSearch.addEventListener("input", () => {
    state.tablePage = 1;
    renderTable();
  });

  document.querySelectorAll("th[data-sort]").forEach(th => {
    th.addEventListener("click", () => {
      const key = th.dataset.sort;
      state.sortDirection = state.sortKey === key && state.sortDirection === "desc" ? "asc" : "desc";
      state.sortKey = key;
      renderTable();
    });
  });

  els.prevPage.addEventListener("click", () => {
    state.tablePage -= 1;
    renderTable();
  });

  els.nextPage.addEventListener("click", () => {
    state.tablePage += 1;
    renderTable();
  });

  els.themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    updateCharts();
  });

  els.trendViewToggle.addEventListener("click", () => {
    state.areaTrend = !state.areaTrend;
    els.trendViewToggle.textContent = state.areaTrend ? "Line view" : "Area view";
    updateCharts();
  });

  els.downloadBtn.addEventListener("click", exportCsv);

  document.querySelectorAll(".region").forEach(path => {
    path.addEventListener("mousemove", event => {
      const latest = latestRecord(path.dataset.region);
      const bounds = event.currentTarget.closest(".map-wrap").getBoundingClientRect();
      els.mapTooltip.innerHTML = `<strong>${path.dataset.region}</strong><br>${formatPopulation(latest.total)} people<br>${latest.growth.toFixed(1)}% growth`;
      els.mapTooltip.style.left = `${event.clientX - bounds.left}px`;
      els.mapTooltip.style.top = `${event.clientY - bounds.top}px`;
      els.mapTooltip.classList.add("visible");
    });

    path.addEventListener("mouseleave", () => {
      els.mapTooltip.classList.remove("visible");
    });

    path.addEventListener("click", () => {
      state.region = path.dataset.region;
      els.countrySelect.value = state.region;
      updateAll();
    });
  });
}

function init() {
  initSelectors();
  initCharts();
  bindEvents();
  updateAll();
  window.setTimeout(() => els.loader.classList.add("hidden"), 650);
}

document.addEventListener("DOMContentLoaded", init);
