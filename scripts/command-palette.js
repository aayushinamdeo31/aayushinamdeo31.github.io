import { GAMES } from "./games.js";

export function initCommandPalette({
  games,
  articles,
  onOpenArticle,
  onToggleTheme,
  onSetTheme,
  onCopyEmail,
  onSelectLabTab
}) {
  const backdrop = document.getElementById("cmd-backdrop");
  const openBtn = document.getElementById("open-cmd-btn");
  const input = document.getElementById("cmd-input");
  const list = document.getElementById("cmd-list");
  const termOut = document.getElementById("cmd-terminal-out");

  if (!backdrop || !input || !list) return;

  const baseCommands = [
    { id: "nav-writing", title: "Go to Writing & Case Studies", sub: "#writing", run: () => jump("#writing") },
    { id: "nav-pipeline", title: "Open Interactive ML Pipeline → IaC Studio", sub: "workbench", run: () => { jump("#workbench"); onSelectLabTab("pipeline"); } },
    { id: "nav-eval", title: "Open Multi-Agent LLM Judge Simulator", sub: "workbench", run: () => { jump("#workbench"); onSelectLabTab("eval"); } },
    { id: "nav-exp", title: "Go to Work History", sub: "#experience", run: () => jump("#experience") },
    { id: "nav-skills", title: "Go to Interactive Skill Matrix", sub: "#skills", run: () => jump("#skills") },
    { id: "nav-projects", title: "Go to GitHub Projects (Kitty Come Home, Security, ML)", sub: "#projects", run: () => jump("#projects") },
    { id: "nav-achievements", title: "Go to Hackathon Achievements", sub: "#achievements", run: () => jump("#achievements") },
    { id: "act-theme", title: "Toggle Light / Dark Theme", sub: "theme", run: () => onToggleTheme() },
    { id: "act-email", title: "Copy Email (aayushi.namdeo.3112@gmail.com)", sub: "clipboard", run: () => onCopyEmail() },
    { id: "act-print", title: "Print / Save Resume as PDF", sub: "window.print()", run: () => window.print() }
  ];

  const gameCommands = [
    { id: "games-open", title: "Open Games library", sub: "games", run: () => games.open() },
    ...GAMES.map((g) => ({ id: `game-${g.id}`, title: `Play: ${g.title}`, sub: "game", run: () => games.play(g.id) }))
  ];

  const articleCommands = articles.map((a) => ({
    id: `article-${a.slug}`,
    title: `Read: ${a.title}`,
    sub: a.readTime,
    run: () => onOpenArticle(a.slug)
  }));

  const cliCommands = [
    { id: "cli-whoami", title: "cli: whoami", sub: "CLI", cli: "whoami" },
    { id: "cli-skills", title: "cli: skills", sub: "CLI", cli: "skills" },
    { id: "cli-impact", title: "cli: impact", sub: "CLI", cli: "impact" },
    { id: "cli-kitty", title: "cli: kitty (open live game)", sub: "CLI", cli: "kitty" },
    { id: "cli-help", title: "cli: help", sub: "CLI", cli: "help" }
  ];

  const allCommands = [...baseCommands, ...gameCommands, ...articleCommands, ...cliCommands];
  let selectedIdx = 0;

  function jump(hash) {
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  function open() {
    backdrop.hidden = false;
    input.value = "";
    termOut.hidden = true;
    selectedIdx = 0;
    renderList("");
    requestAnimationFrame(() => input.focus());
  }

  function close() {
    backdrop.hidden = true;
  }

  function runCliIfMatched(raw) {
    const cmd = raw.trim().toLowerCase();
    const responses = {
      help: "CLI commands: whoami | skills | impact | theme light | theme dark | kitty | email",
      whoami: "Aayushi Namdeo — SDE II @ Amazon (Bangalore) · 6+ yrs · Distributed Systems & AI/ML Infra",
      skills: "Java, Python, TypeScript, React, Spring Boot, AWS (Bedrock, SageMaker, Glue, Lambda, S3, CDK, CFN), Airflow, Docker",
      impact: "8-16w -> 1-2d ML pipelines (7x) | ~99% annotation cost cut ($900 vs $200k) | 81.2% Claude Bedrock judge alignment | +25% CTR/conv",
      email: "Copied/available: aayushi.namdeo.3112@gmail.com"
    };

    if (cmd === "theme light") {
      onSetTheme("light");
      return "Theme switched to light (Editorial Paper).";
    }
    if (cmd === "theme dark") {
      onSetTheme("dark");
      return "Theme switched to dark (Obsidian Console).";
    }
    if (cmd === "kitty") {
      window.open("https://aayushinamdeo31.github.io/kitty-come-home/", "_blank", "noopener");
      return "Opening Kitty Come Home (https://aayushinamdeo31.github.io/kitty-come-home/)...";
    }
    return responses[cmd] || null;
  }

  function getFiltered(query) {
    const q = query.trim().toLowerCase();
    if (!q) return allCommands;
    return allCommands.filter(
      (c) => c.title.toLowerCase().includes(q) || c.sub.toLowerCase().includes(q)
    );
  }

  function renderList(query) {
    const items = getFiltered(query);
    if (selectedIdx >= items.length) selectedIdx = 0;
    list.innerHTML = items.length
      ? items
          .map(
            (item, idx) => `<button type="button" class="cmd-item ${idx === selectedIdx ? "is-selected" : ""}" data-cmd-idx="${idx}">
              <span>${item.title}</span>
              <span class="cmd-item-sub">${item.sub}</span>
            </button>`
          )
          .join("")
      : `<div class="cmd-item"><span class="sys-k">No matching shortcut. Press Enter to evaluate as CLI command (try: help).</span></div>`;
  }

  openBtn?.addEventListener("click", open);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });

  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cmd-idx]");
    if (!btn) return;
    const items = getFiltered(input.value);
    const item = items[Number(btn.dataset.cmdIdx)];
    if (!item) return;
    if (item.cli) {
      const out = runCliIfMatched(item.cli);
      if (out) {
        termOut.textContent = out;
        termOut.hidden = false;
      }
      return;
    }
    close();
    item.run();
  });

  input.addEventListener("input", () => {
    selectedIdx = 0;
    termOut.hidden = true;
    renderList(input.value);
  });

  input.addEventListener("keydown", (e) => {
    const items = getFiltered(input.value);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (items.length) selectedIdx = (selectedIdx + 1) % items.length;
      renderList(input.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (items.length) selectedIdx = (selectedIdx - 1 + items.length) % items.length;
      renderList(input.value);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cliOutput = runCliIfMatched(input.value);
      if (cliOutput) {
        termOut.textContent = cliOutput;
        termOut.hidden = false;
        return;
      }
      if (items[selectedIdx]) {
        const item = items[selectedIdx];
        if (item.cli) {
          const out = runCliIfMatched(item.cli);
          if (out) {
            termOut.textContent = out;
            termOut.hidden = false;
          }
          return;
        }
        close();
        item.run();
      }
    } else if (e.key === "Escape") {
      close();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (backdrop.hidden) open();
      else close();
    } else if (e.key === "Escape" && !backdrop.hidden) {
      close();
    }
  });
}
