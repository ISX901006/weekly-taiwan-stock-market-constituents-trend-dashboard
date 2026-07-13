import "./styles/theme.css";
import { weeklyData } from "./data/index.js";
import { renderHeadline } from "./components/headline.js";
import { renderDivergingBarChart } from "./components/divergingBarChart.js";
import { renderSectorDetails } from "./components/sectorDetail.js";
import { renderThemeToggle } from "./components/themeToggle.js";

const { meta, headline, sectors } = weeklyData;

document.querySelector("h1").textContent = meta.title;
document.getElementById("date-range").textContent = meta.dateRangeLabel;
document.getElementById("baseline").textContent = meta.baselineLabel;
document.getElementById("holiday-note").textContent = meta.holidayNote;
document.getElementById("chart-note").textContent = meta.chartNote;
document.getElementById("source-note").innerHTML = `
  ${meta.sourceNote}<br>
  完整週報另存於同專案的 <code>${meta.reportFile}</code>（若隨附）。<br>
  ${meta.updateCadence}
`;

renderThemeToggle(document.getElementById("theme-toggle"));
renderHeadline(document.getElementById("headline"), headline);
renderDivergingBarChart(document.getElementById("chart"), sectors, meta.scaleMax);
renderSectorDetails(document.getElementById("sectors"), sectors);
