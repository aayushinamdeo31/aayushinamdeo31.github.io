import { GAMES } from "../data/games.js";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function initGames() {
  const backdrop = document.getElementById("games-backdrop");
  const grid = document.getElementById("games-grid");
  const player = document.getElementById("game-player");
  const frame = document.getElementById("game-frame");
  const playerTitle = document.getElementById("game-player-title");
  const playerNewTab = document.getElementById("game-player-newtab");
  const openBtn = document.getElementById("open-games-btn");
  if (!backdrop || !grid || !player || !frame) return { open() {}, play() {} };

  const countEl = document.getElementById("games-count");
  if (countEl) countEl.textContent = String(GAMES.length);

  grid.innerHTML = GAMES.map(
    (g) => `
    <article class="game-card">
      <div class="game-emoji" aria-hidden="true">${esc(g.emoji || "🎮")}</div>
      <div class="game-meta">
        <h3 class="game-title">${esc(g.title)}</h3>
        <p class="game-tagline">${esc(g.tagline)}</p>
        <div class="tag-row">${(g.tags || []).map((t) => `<span class="tech-tag">${esc(t)}</span>`).join("")}</div>
      </div>
      <div class="game-actions">
        <button class="btn btn-primary" type="button" data-play="${esc(g.id)}">▶ Play</button>
        <a class="btn btn-secondary" href="${esc(g.url)}" target="_blank" rel="noopener">New tab</a>
      </div>
    </article>`
  ).join("");

  function open() {
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAll() {
    stop();
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function stop() {
    player.hidden = true;
    frame.src = "about:blank";
  }

  function play(id) {
    const g = GAMES.find((x) => x.id === id);
    if (!g) return;
    if (g.embed === false) {
      window.open(g.url, "_blank", "noopener");
      return;
    }
    open();
    playerTitle.textContent = g.title;
    playerNewTab.href = g.url;
    frame.src = g.url;
    player.hidden = false;
  }

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-play]");
    if (btn) play(btn.dataset.play);
  });
  openBtn?.addEventListener("click", open);
  document.getElementById("games-close")?.addEventListener("click", closeAll);
  document.getElementById("game-player-back")?.addEventListener("click", stop);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeAll();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || backdrop.hidden) return;
    if (!player.hidden) stop();
    else closeAll();
  });

  return { open, play };
}

export { GAMES };
