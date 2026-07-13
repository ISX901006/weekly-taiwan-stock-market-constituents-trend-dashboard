// Renders the "strongest sector / weakest sector" callout tiles.
export function renderHeadline(container, { strong, weak }) {
  container.innerHTML = `
    <div class="tile strong">
      <div class="tag">${strong.tag}</div>
      <div class="name">${strong.name}</div>
      <div class="val">${fmtPct(strong.value)}</div>
      <div class="sub">${strong.blurb}</div>
    </div>
    <div class="tile weak">
      <div class="tag">${weak.tag}</div>
      <div class="name">${weak.name}</div>
      <div class="val">${fmtPct(weak.value)}</div>
      <div class="sub">${weak.blurb}</div>
    </div>
  `;
}

function fmtPct(v) {
  return `${v > 0 ? "+" : ""}${v.toFixed(2)}%`;
}
