// Renders the 8-sector diverging bar chart (red = up, green = down —
// follows Taiwan market convention, the opposite of US charts).
export function renderDivergingBarChart(container, sectors, scaleMax) {
  container.innerHTML = "";
  sectors.forEach((sector) => {
    const row = document.createElement("div");
    row.className = "row";
    const clamped = Math.max(-scaleMax, Math.min(scaleMax, sector.avg));
    const half = (Math.abs(clamped) / scaleMax) * 50; // % of track width from center
    const isUp = sector.avg >= 0;
    row.innerHTML = `
      <div class="label">${sector.name}</div>
      <div class="track">
        <div class="baseline"></div>
        <div class="bar ${isUp ? "up" : "down"}" style="left:${isUp ? 50 : 50 - half}%; width:${half}%;"></div>
      </div>
      <div class="val ${isUp ? "up" : "down"}">${sector.avg > 0 ? "+" : ""}${sector.avg.toFixed(2)}%</div>
    `;
    container.appendChild(row);
  });
}
