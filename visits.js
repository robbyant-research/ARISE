// Shared by the public page and its read-only report. Use fixed names only.
const dataStart = "2026-12-17";
const dayKey = (ms = Date.now()) => new Date(ms + 8 * 3600000).toISOString().slice(0, 10);
const options = { credentials: "omit", referrerPolicy: "no-referrer", cache: "no-store" };

function counterURL(metric, day, write) {
  // Count API keys are global and public. No visitor IDs or page URLs.
  const key = "robbyant_arise_261224235_" + metric + (day ? "_" + day.replaceAll("-", "") : "");
  return `https://countapi.mileshilliard.com/api/v1/${write ? "hit" : "get"}/${key}`;
}

async function readCount(metric, day) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const response = await fetch(counterURL(metric, day, false), { ...options, signal: ctrl.signal });
    const data = await response.json();
    // Unused counters do not exist until the first hit.
    if (response.status === 404 && data.error === "Key not found") return 0;
    if (!response.ok || !/^\d+$/.test(String(data.value))) throw new Error("Counter unavailable");
    return Number(data.value);
  } finally {
    clearTimeout(timer);
  }
}

function record(metric) {
  // Send once without retrying. A lost response may still have incremented the count.
  for (const day of [null, dayKey()]) {
    fetch(counterURL(metric, day, true), { ...options, keepalive: true }).catch(() => {});
  }
}

function trackPage() {
  if (location.origin !== "https://robbyant-research.github.io" ||
      !["/ARISE/", "/ARISE/index.html"].includes(location.pathname) ||
      navigator.doNotTrack === "1" || navigator.globalPrivacyControl) return;

  record("views");
  for (const link of document.querySelectorAll(".hero-actions [data-count]")) {
    link.addEventListener("click", () => record(link.dataset.count));
    link.addEventListener("auxclick", event => {
      if (event.button === 1) record(link.dataset.count);
    });
  }
  document.getElementById("heroDemoVideo")?.addEventListener("playing", () => record("demo"), { once: true });
}

export { dataStart, dayKey, readCount, trackPage };
