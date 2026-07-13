// Renders one expandable <details> block per sector, each containing a
// table of that sector's constituent stocks (code / close / change / %).
export function renderSectorDetails(container, sectors) {
  container.innerHTML = "";
  sectors.forEach((sector) => {
    const details = document.createElement("details");
    details.className = "sector";
    const isUp = sector.avg >= 0;

    const rows = sector.stocks
      .map(([name, code, close, chg, pct]) => {
        const up = pct >= 0;
        return `<tr>
          <td>${name}</td>
          <td class="num" style="color:var(--text-muted)">${code}</td>
          <td class="num">${close.toLocaleString()}</td>
          <td class="num chg ${up ? "up" : "down"}">${chg > 0 ? "+" : ""}${chg.toFixed(2)}</td>
          <td class="num chg ${up ? "up" : "down"}">${pct > 0 ? "+" : ""}${pct.toFixed(2)}%</td>
        </tr>`;
      })
      .join("");

    details.innerHTML = `
      <summary>
        <span class="chev">▶</span>
        <span class="sname">${sector.name}</span>
        <span class="savg" style="color:${isUp ? "var(--up)" : "var(--down)"}">${sector.avg > 0 ? "+" : ""}${sector.avg.toFixed(2)}%</span>
      </summary>
      <div class="table-wrap">
        <table class="stock-table">
          <thead>
            <tr><th>股票</th><th class="num">代號</th><th class="num">收盤</th><th class="num">漲跌</th><th class="num">漲跌%</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
    container.appendChild(details);
  });
}
