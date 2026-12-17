import { dataStart, dayKey, readCount } from "./visits.js";

const buttons = [...document.querySelectorAll("#totals button")];
const ranges = [...document.querySelectorAll("#ranges button")];
const refresh = document.getElementById("refresh");
const chart = document.getElementById("chart");
const status = document.getElementById("status");
const note = document.getElementById("note");
const period = document.getElementById("period");
const older = document.getElementById("older");
const newer = document.getElementById("newer");
const number = new Intl.NumberFormat("zh-CN");
const clock = new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", timeStyle: "medium" });
const dayMs = 86400000;
const pageSize = 90;
const cache = new Map();
let selected = buttons[0];
let range = ranges[0];
let offset = 0;
let version = 0;
let sampleTime;

function daily(metric, day) {
  const key = metric + day;
  if (!cache.has(key)) cache.set(key, readCount(metric, day).catch(() => null));
  return cache.get(key);
}

async function showTrend() {
  const request = ++version;
  for (const b of buttons) b.setAttribute("aria-pressed", String(b === selected));
  for (const b of ranges) b.setAttribute("aria-pressed", String(b === range));
  document.getElementById("metric").textContent = selected.firstChild.textContent;
  const today = dayKey(sampleTime);
  const available = Math.max(0, 1 + (Date.parse(today) - Date.parse(dataStart)) / dayMs);
  const limit = Number(range.dataset.days) || available;
  const count = Math.min(pageSize, limit, available - offset);
  document.getElementById("history").hidden = limit <= pageSize;
  older.disabled = offset + count >= available;
  newer.disabled = offset === 0;
  chart.replaceChildren();
  note.textContent = "统计始于 " + dataStart + "，仅显示已接入的日期。";
  if (!count) {
    period.textContent = "尚无统计数据";
    return;
  }
  const days = Array.from({ length: count }, (_, i) => dayKey(sampleTime - (offset + count - 1 - i) * dayMs));
  const dates = days[0] + (count > 1 ? " 至 " + days[count - 1] : "") + " · 北京时间";
  period.textContent = dates;
  chart.textContent = "正在读取趋势…";

  // Count API has one key per day. Limit concurrent reads and retire stale requests.
  const values = [];
  let next = 0;
  async function loadDays() {
    while (request === version && next < count) {
      const i = next++;
      values[i] = await daily(selected.dataset.key, days[i]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(count, 4) }, loadDays));
  if (request !== version) return;
  const max = Math.max(1, ...values.filter(Number.isFinite));
  if (values.includes(null)) {
    note.textContent = "— 表示读取失败，请稍后刷新。";
  } else {
    period.textContent = dates + " · 本页合计 " + number.format(values.reduce((a, b) => a + b, 0)) + " 次";
  }
  chart.replaceChildren();
  days.forEach((day, i) => {
    const value = values[i];
    const column = document.createElement("div");
    column.className = day === today ? "day today" : "day";
    column.title = day;
    const block = document.createElement("div");
    block.textContent = value === null ? "—" : number.format(value);
    const bar = document.createElement("i");
    bar.style.height = (value || 0) * 130 / max + "px";
    block.append(bar);
    column.append(block, day === today ? "今天" : day.slice(5).replace("-", "/"));
    chart.append(column);
  });
  chart.scrollLeft = chart.scrollWidth;
  if (chart.scrollWidth > chart.clientWidth) note.textContent += " 可左右滑动查看每日数据。";
}

async function update() {
  sampleTime = Date.now();
  cache.clear();
  refresh.disabled = true;
  status.textContent = "正在读取数据…";
  const trend = showTrend();
  const totals = await Promise.allSettled(buttons.map(async button => {
    const label = button.querySelector("b");
    label.textContent = "—";
    label.textContent = number.format(await readCount(button.dataset.key));
  }));
  await trend;
  const ok = totals.every(t => t.status === "fulfilled");
  status.textContent = ok ? "累计次数 · " + clock.format(sampleTime) + " 更新" : "部分数据不可用，请稍后刷新或检查拦截设置。";
  refresh.disabled = false;
}
for (const b of buttons) b.addEventListener("click", () => {
  selected = b;
  showTrend();
});
for (const b of ranges) b.addEventListener("click", () => {
  range = b;
  offset = 0;
  showTrend();
});
older.addEventListener("click", () => { offset += pageSize; showTrend(); });
newer.addEventListener("click", () => { offset -= pageSize; showTrend(); });
refresh.addEventListener("click", update);
update();
