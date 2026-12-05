import { GAMES } from "../data/games.js";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function initGames() {
  const backdrop = document.getElementById("games-backdrop");
  const grid = document.getElementById("games-grid");
  const openBtn = document.getElementById("open-games-btn");
  if (!backdrop || !grid) return { open() {}, play() {} };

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
        <a class="btn btn-primary" href="${esc(g.url)}" target="_blank" rel="noopener">Play in new tab ↗</a>
      </div>
    </article>`
  ).join("");

  function open() {
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function close() {
    backdrop.hidden = true;
    document.body.style.overflow = "";
  }

  function play(id) {
    const g = GAMES.find((x) => x.id === id);
    if (g) window.open(g.url, "_blank", "noopener");
  }

  openBtn?.addEventListener("click", open);
  document.getElementById("games-close")?.addEventListener("click", close);
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !backdrop.hidden) close();
  });

  return { open, play };
}

export { GAMES };
