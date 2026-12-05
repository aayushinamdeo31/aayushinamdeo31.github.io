const SAMPLE_PAIRS = [
  {
    source: "65W USB-C GaN Laptop Charger (PD 3.0, Foldable Plug)",
    candidate: "65W USB-C PD Wall Adapter (Compact GaN, Braided Cable)",
    annotatorA: "Relevant Substitute — wattage (65W) and PD 3.0 protocol match.",
    annotatorB: "Relevant Substitute — form factor equivalent; minor cable bonus.",
    judgeVerdict: "PASS · Valid Substitution (Consensus 2/2)",
    rationale: "Functional specs (65W USB-C PD) and connector interface match."
  },
  {
    source: "27-inch 4K IPS Monitor (USB-C 90W DisplayPort)",
    candidate: "27-inch 1080p TN Gaming Monitor (HDMI Only)",
    annotatorA: "Poor Substitute — resolution drops from 4K to 1080p.",
    annotatorB: "Poor Substitute — missing USB-C 90W power delivery.",
    judgeVerdict: "REJECT · Spec Downgrade (Consensus 2/2)",
    rationale: "Resolution and panel/port mismatch violate customer intent."
  },
  {
    source: "Noise-Cancelling Over-Ear Headphones (30h Battery, ANC)",
    candidate: "Studio ANC Wireless Headphones (35h Battery, Multipoint)",
    annotatorA: "Relevant Substitute — same category, ANC + over-ear fit.",
    annotatorB: "Relevant Substitute — slightly higher battery (35h vs 30h).",
    judgeVerdict: "PASS · Valid Upgrade Substitute (Consensus 2/2)",
    rationale: "Preserves core ANC and over-ear attributes without regression."
  }
];

const BENCHMARKS = [
  { label: "Claude on Amazon Bedrock (LLM Judge vs Human)", value: 81.2, style: "" },
  { label: "MiniLM L6/L12 Open-Source Reranker Baseline", value: 62.9, style: "is-muted" },
  { label: "Annual Cost Reduction (Multi-Agent vs 4-Person Team)", value: 99, suffix: "% cut", style: "is-amber" }
];

export function initAgentEvalSim() {
  const pairCard = document.getElementById("eval-pair-card");
  const traceLog = document.getElementById("eval-trace-log");
  const benchmarkChart = document.getElementById("eval-benchmark-chart");
  const runBtn = document.getElementById("run-eval-btn");
  const pairBtns = Array.from(document.querySelectorAll("[data-pair]"));

  if (!pairCard || !traceLog || !benchmarkChart) return;

  let activeIndex = 0;
  let timers = [];

  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }

  function renderBenchmarks() {
    benchmarkChart.innerHTML = BENCHMARKS.map(
      (b) => `
      <div class="bar-row">
        <div class="bar-meta">
          <span>${b.label}</span>
          <strong>${b.value}${b.suffix || "%"}</strong>
        </div>
        <div class="bar-track">
          <div class="bar-fill ${b.style}" style="width: ${b.value}%"></div>
        </div>
      </div>`
    ).join("");
  }

  function renderPair() {
    const pair = SAMPLE_PAIRS[activeIndex];
    pairCard.innerHTML = `
      <div class="pair-row">
        <span class="pair-label">anchor</span>
        <span>${pair.source}</span>
      </div>
      <div class="pair-row">
        <span class="pair-label">candidate</span>
        <span>${pair.candidate}</span>
      </div>
    `;
  }

  function runTrace(animated = true) {
    clearTimers();
    const pair = SAMPLE_PAIRS[activeIndex];
    const lines = [
      `<div class="trace-line"><span class="trace-muted">[airflow.dag]</span> dispatching batch shard (illustrative pair #${activeIndex + 1})</div>`,
      `<div class="trace-line"><span class="trace-agent">[annotator-agent-1]</span> ${pair.annotatorA}</div>`,
      `<div class="trace-line"><span class="trace-agent">[annotator-agent-2]</span> ${pair.annotatorB}</div>`,
      `<div class="trace-line"><span class="trace-judge">[claude-bedrock-judge]</span> ${pair.judgeVerdict} — ${pair.rationale}</div>`
    ];

    if (!animated) {
      traceLog.innerHTML = lines.join("");
      return;
    }

    traceLog.innerHTML = `<div class="trace-line"><span class="trace-muted">[airflow.dag]</span> dispatching batch shard...</div>`;
    lines.slice(1).forEach((html, idx) => {
      const t = setTimeout(() => {
        traceLog.insertAdjacentHTML("beforeend", html);
      }, (idx + 1) * 260);
      timers.push(t);
    });
  }

  pairBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeIndex = Number(btn.dataset.pair);
      pairBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPair();
      runTrace(true);
    });
  });

  runBtn?.addEventListener("click", () => runTrace(true));

  renderPair();
  renderBenchmarks();
  runTrace(false);
}
