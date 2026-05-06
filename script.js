const revenueData = [
  { label: "Website", value: 189430, color: "#55c884" },
  { label: "Masterminds", value: 184960, color: "#dca54a" },
  { label: "Style System", value: 142610, color: "#45c7d8" },
  { label: "Mission Fragrances", value: 96280, color: "#e4bd5a" },
  { label: "YouTube", value: 71840, color: "#6b8cff" },
];

const canvas = document.querySelector("#revenueChart");
const ctx = canvas.getContext("2d");
const revealButton = document.querySelector("#revealMastermind");
const mastermindValue = document.querySelector("#mastermindValue");

function currency(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function drawRevenueChart() {
  const ratio = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = Math.max(320, Math.floor(rect.width * ratio));
  canvas.height = Math.max(240, Math.floor(rect.height * ratio));
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const width = rect.width;
  const height = rect.height;
  const padding = { top: 24, right: 24, bottom: 54, left: 82 };
  const chartWidth = width - padding.left - padding.right;
  const chartHeight = height - padding.top - padding.bottom;
  const max = Math.max(...revenueData.map((item) => item.value)) * 1.16;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#0d131c";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  ctx.font = "12px Inter, system-ui, sans-serif";
  ctx.fillStyle = "#8f9daf";

  for (let i = 0; i <= 4; i += 1) {
    const y = padding.top + (chartHeight / 4) * i;
    const value = max - (max / 4) * i;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillText(`$${Math.round(value / 1000)}K`, 18, y + 4);
  }

  const barGap = 18;
  const barWidth = (chartWidth - barGap * (revenueData.length - 1)) / revenueData.length;

  revenueData.forEach((item, index) => {
    const x = padding.left + index * (barWidth + barGap);
    const barHeight = (item.value / max) * chartHeight;
    const y = padding.top + chartHeight - barHeight;

    const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
    gradient.addColorStop(0, item.color);
    gradient.addColorStop(1, "rgba(255,255,255,0.14)");

    ctx.fillStyle = gradient;
    roundRect(ctx, x, y, barWidth, barHeight, 8);
    ctx.fill();

    ctx.fillStyle = "#edf2f7";
    ctx.font = "700 13px Inter, system-ui, sans-serif";
    ctx.fillText(currency(item.value), x, y - 8);

    ctx.fillStyle = "#8f9daf";
    ctx.font = "12px Inter, system-ui, sans-serif";
    wrapLabel(item.label, x, height - 30, barWidth);
  });
}

function roundRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function wrapLabel(label, x, y, maxWidth) {
  const words = label.split(" ");
  let line = "";
  let offset = 0;

  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + offset);
      line = word;
      offset += 15;
    } else {
      line = test;
    }
  });

  ctx.fillText(line, x, y + offset);
}

revealButton.addEventListener("click", () => {
  const revealed = mastermindValue.classList.toggle("revealed");
  revealButton.textContent = revealed ? "Hide" : "Show";

  if (revealed) {
    mastermindValue.innerHTML = `
      <p class="label">Revenue from Masterminds</p>
      <strong>${currency(184960)}</strong>
      <p class="muted">Mock private coaching and mastermind revenue for April.</p>
    `;
  } else {
    mastermindValue.innerHTML = `
      <span class="lock-line"></span>
      <span class="lock-line short"></span>
      <p>Click show to reveal revenue</p>
    `;
  }
});

window.addEventListener("resize", drawRevenueChart);
drawRevenueChart();
