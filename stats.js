import { dataStart, dayKey, readCount } from "./visits.js";

const buttons = [...document.querySelectorAll("#totals button")];
const refresh = document.getElementById("refresh");
const chart = document.getElementById("chart");
const status = document.getElementById("status");
const note = document.getElementById("note");
const number = new Intl.NumberFormat("zh-CN");
const clock = new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", timeStyle: "medium" });
let selected = buttons[0];
let version = 0;
let sampleTime;
const cache = new Map();

function daily(metric, day) {
  const key = metric + day;
  if (!cache.has(key)) cache.set(key, readCount(metric, day).catch(() => null));
  return cache.get(key);
}

async function showTrend(button) {
  const request = ++version;
  selected = button;
  for (const b of buttons) b.setAttribute("aria-pressed", String(b === selected));
  document.getElementById("metric").textContent = button.firstChild.textContent;
  chart.textContent = "正在读取趋势…";
  note.textContent = "";
  const days = Array.from({ length: 7 }, (_, i) => dayKey(sampleTime - (6 - i) * 86400000));
  const values = await Promise.all(days.map(day => day < dataStart ? undefined : daily(button.dataset.key, day)));
  if (request !== version) return;
  const max = Math.max(1, ...values.filter(Number.isFinite));
  chart.replaceChildren();
  days.forEach((day, i) => {
    const value = values[i];
    const column = document.createElement("div");
    column.className = "day";
    const block = document.createElement("div");
    block.textContent = value === undefined ? "·" : value === null ? "—" : number.format(value);
    const bar = document.createElement("i");
    bar.style.height = (value || 0) * 130 / max + "px";
    block.append(bar);
    column.append(block, i === 6 ? "今天" : day.slice(5).replace("-", "/"));
    chart.append(column);
  });
  note.textContent = values.includes(null)
    ? "— 表示读取失败，请稍后刷新。· 表示尚未接入。"
    : "统计始于 " + dataStart + "。· 表示尚未接入。";
}

async function update() {
  sampleTime = Date.now();
  cache.clear();
  refresh.disabled = true;
  status.textContent = "正在读取数据…";
  const trend = showTrend(selected);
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
for (const b of buttons) b.addEventListener("click", () => showTrend(b));
refresh.addEventListener("click", update);
update();
