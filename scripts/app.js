import {
  PROFILE,
  EXPERIENCE,
  SKILL_GROUPS,
  PROJECTS,
  EDUCATION,
  ACHIEVEMENTS
} from "../data/resume.js";
import { renderMarkdown } from "./markdown.js";
import { initPipelineStudio } from "./pipeline-studio.js";
import { initAgentEvalSim } from "./agent-eval-sim.js";
import { initCommandPalette } from "./command-palette.js";
import { initGames } from "./games.js";

const WRITING_INDEX_FALLBACK = [
  {
    slug: "ml-pipeline-builder-and-mcp",
    title: "From 16 Weeks to 1 Day: Visual ML Pipeline Builders & MCP Servers",
    category: "Architecture · AI Infra",
    date: "Amazon · ML Pipeline Builder Platform",
    readTime: "4 min read",
    tags: ["ai-infra", "aws"],
    excerpt:
      "How turning a drag-and-drop pipeline topology into deterministic CloudFormation stacks, Airflow DAGs, and an MCP server delivered a 7x replication speedup.",
    file: "./content/writing/ml-pipeline-builder-and-mcp.md"
  },
  {
    slug: "multi-agent-llm-judge-annotation",
    title: "Cutting Annotation Cost by ~99% with Multi-Agent LLM Judges",
    category: "AI Evaluation · Bedrock",
    date: "Amazon · Substitution Model Aggregation",
    readTime: "5 min read",
    tags: ["ai-infra", "aws", "distributed-systems"],
    excerpt:
      "Benchmarking 9 open-source rerankers against 10 upstream models, validating an 81.2%-aligned Claude Bedrock judge, and labeling 15,000 pairs in 2 days.",
    file: "./content/writing/multi-agent-llm-judge-annotation.md"
  },
  {
    slug: "detail-page-personalization-prime-day",
    title: "Tailoring Amazon Detail Pages Across 24+ Marketplaces at Prime Day Scale",
    category: "Distributed Systems · Retail",
    date: "Amazon · Customer-Facing Retail Systems",
    readTime: "4 min read",
    tags: ["distributed-systems"],
    excerpt:
      "Designing a signal-driven page-rendering layer that lifted CTR and conversion by 25%+ annually while surviving 3+ years of Prime Day traffic.",
    file: "./content/writing/detail-page-personalization-prime-day.md"
  },
  {
    slug: "security-automation-python-tooling",
    title: "Engineering Network Security & Scraping Tooling in Python",
    category: "Security Automation",
    date: "Security Brigade · 2020–2021",
    readTime: "3 min read",
    tags: ["security"],
    excerpt:
      "Building reusable Python libraries around Requests, BeautifulSoup, Scrapy, and Scapy to automate vulnerability monitoring and data collection.",
    file: "./content/writing/security-automation-python-tooling.md"
  }
];

function createToast() {
  const el = document.getElementById("toast");
  let timer = null;
  return (msg) => {
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(timer);
    timer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  };
}

function initTheme() {
  const btn = document.getElementById("theme-toggle-btn");
  const label = document.getElementById("theme-toggle-label");

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("an-theme", theme);
    } catch (_) {}
    if (label) label.textContent = theme === "dark" ? "Light" : "Dark";
  }

  function toggleTheme() {
    const curr = document.documentElement.getAttribute("data-theme") || "light";
    setTheme(curr === "dark" ? "light" : "dark");
  }

  setTheme(document.documentElement.getAttribute("data-theme") || "light");
  btn?.addEventListener("click", toggleTheme);

  return { setTheme, toggleTheme };
}

async function loadArticlesIndex() {
  try {
    const res = await fetch("./content/writing/index.json");
    if (!res.ok) throw new Error("Failed index fetch");
    return await res.json();
  } catch {
    return WRITING_INDEX_FALLBACK;
  }
}

function renderExperience(activeSkill) {
  const container = document.getElementById("experience-timeline");
  const clearBtn = document.getElementById("clear-skill-filter");
  if (!container) return;

  if (clearBtn) {
    clearBtn.hidden = !activeSkill;
    clearBtn.textContent = activeSkill ? `Clear filter: ${activeSkill}` : "";
  }

  container.innerHTML = EXPERIENCE.map((role) => {
    const streamsHtml = role.streams
      .map((stream) => {
        const matches = !activeSkill || stream.skills.includes(activeSkill);
        const cls = activeSkill
          ? matches
            ? "is-highlighted"
            : "is-dimmed"
          : "";
        return `
        <div class="exp-stream ${cls}">
          <div class="exp-stream-head">
            <h4 class="exp-stream-title">${stream.title}</h4>
            <button class="project-link" type="button" data-open-article="${stream.articleSlug}">
              Read deep-dive →
            </button>
          </div>
          <ul class="exp-bullets">
            ${stream.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          <div class="tag-row">
            ${stream.skills.map((s) => `<span class="tech-tag">${s}</span>`).join("")}
          </div>
        </div>`;
      })
      .join("");

    return `
      <article class="exp-card">
        <div class="exp-header">
          <div>
            <h3 class="exp-company">${role.company}</h3>
            <div class="exp-role">${role.role}</div>
          </div>
          <div class="exp-meta">
            <div>${role.period}</div>
            <div>${role.location}</div>
          </div>
        </div>
        <div class="exp-body">${streamsHtml}</div>
      </article>`;
  }).join("");
}

function renderSkills(activeSkill, onSelectSkill) {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  grid.innerHTML = SKILL_GROUPS.map(
    (g) => `
    <div class="skill-group">
      <h3 class="skill-group-title">${g.group}</h3>
      <div class="skill-pills">
        ${g.items
          .map(
            (item) => `<button type="button" class="skill-pill ${activeSkill === item ? "is-active" : ""}" data-skill="${item}">${item}</button>`
          )
          .join("")}
      </div>
    </div>`
  ).join("");

  grid.onclick = (e) => {
    const btn = e.target.closest("[data-skill]");
    if (!btn) return;
    const skill = btn.dataset.skill;
    onSelectSkill(activeSkill === skill ? null : skill);
  };
}

function renderProjects(repoStatsMap = {}) {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((proj) => {
    const stats = repoStatsMap[proj.name];
    const starsLabel =
      stats && typeof stats.stargazers_count === "number"
        ? `★ ${stats.stargazers_count}`
        : "GitHub";

    return `
      <article class="project-card ${proj.featured ? "is-featured" : ""}">
        <div>
          <div class="project-top">
            <span>${proj.language}</span>
            <span>${starsLabel}</span>
          </div>
          <h3 class="project-title">${proj.displayName}</h3>
          <p class="project-desc">${proj.description}</p>
        </div>
        <div class="project-links">
          <a class="project-link" href="${proj.repoUrl}" target="_blank" rel="noopener">Source ↗</a>
          ${
            proj.liveUrl
              ? `<a class="project-link" href="${proj.liveUrl}" target="_blank" rel="noopener">Play Live ↗</a>`
              : ""
          }
        </div>
      </article>`;
  }).join("");
}

function renderAchievementsAndEducation() {
  const achGrid = document.getElementById("achievements-grid");
  if (achGrid) {
    achGrid.innerHTML = ACHIEVEMENTS.map(
      (a) => `
      <article class="achievement-card">
        <div class="achievement-media">
          <img
            src="${a.image}"
            alt="${a.imageAlt}"
            class="achievement-img"
            loading="lazy"
          />
        </div>
        <div class="achievement-body">
          <div class="achievement-top">
            <span class="article-badge">${a.badge}</span>
            <span class="achievement-year">${a.year}</span>
          </div>
          <h3 class="achievement-title">${a.title}</h3>
          <p class="achievement-desc">${a.detail}</p>
        </div>
      </article>`
    ).join("");
  }

  const eduGrid = document.getElementById("education-grid");
  if (eduGrid) {
    eduGrid.innerHTML = `
      <div class="cred-card">
        <ul class="cred-list" style="margin-top: 0;">
          ${EDUCATION.map(
            (e) => `
            <li class="cred-item">
              <div class="cred-title">${e.degree}</div>
              <div class="cred-sub">${e.institution}</div>
              <div class="cred-sub" style="font-family: var(--font-mono); font-size: 0.78rem; margin-top: 6px;">
                ${e.detail} · ${e.period} · ${e.location}
              </div>
            </li>`
          ).join("")}
        </ul>
      </div>
    `;
  }
}

function initLabTabs() {
  const tabPipeline = document.getElementById("tab-pipeline");
  const tabEval = document.getElementById("tab-eval");
  const panelPipeline = document.getElementById("panel-pipeline");
  const panelEval = document.getElementById("panel-eval");

  function selectTab(which) {
    const isPipeline = which === "pipeline";
    tabPipeline?.classList.toggle("is-active", isPipeline);
    tabEval?.classList.toggle("is-active", !isPipeline);
    tabPipeline?.setAttribute("aria-selected", String(isPipeline));
    tabEval?.setAttribute("aria-selected", String(!isPipeline));
    if (panelPipeline) panelPipeline.hidden = !isPipeline;
    if (panelEval) panelEval.hidden = isPipeline;
  }

  tabPipeline?.addEventListener("click", () => selectTab("pipeline"));
  tabEval?.addEventListener("click", () => selectTab("eval"));

  return selectTab;
}

function initScrollSpy() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = links
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          links.forEach((l) =>
            l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
          );
        }
      }
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

async function hydrateGitHubStats() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${PROFILE.githubHandle}/repos?per_page=30`
    );
    if (!res.ok) return;
    const repos = await res.json();
    const map = {};
    for (const r of repos) {
      map[r.name] = r;
    }
    renderProjects(map);
  } catch {
    // Graceful fallback: static projects are already rendered
  }
}

async function main() {
  const showToast = createToast();
  const { setTheme, toggleTheme } = initTheme();
  const selectLabTab = initLabTabs();

  initPipelineStudio(showToast);
  initAgentEvalSim();
  renderProjects();
  renderAchievementsAndEducation();
  initScrollSpy();
  hydrateGitHubStats();

  // Articles & Reader Drawer
  const articles = await loadArticlesIndex();
  const writingGrid = document.getElementById("writing-grid");
  const filterGroup = document.getElementById("writing-filters");
  const readerBackdrop = document.getElementById("reader-backdrop");
  const readerContent = document.getElementById("reader-content");
  const readerBreadcrumb = document.getElementById("reader-breadcrumb");
  const closeReaderBtn = document.getElementById("close-reader-btn");

  let activeTag = "all";

  function renderWritingCards() {
    if (!writingGrid) return;
    const filtered =
      activeTag === "all"
        ? articles
        : articles.filter((a) => a.tags.includes(activeTag));

    writingGrid.innerHTML = filtered
      .map(
        (a) => `
        <button type="button" class="article-card" data-article-slug="${a.slug}">
          <div>
            <div class="article-meta">
              <span class="article-badge">${a.category}</span>
              <span>${a.date}</span>
              <span>· ${a.readTime}</span>
            </div>
            <h3 class="article-title">${a.title}</h3>
            <p class="article-excerpt">${a.excerpt}</p>
          </div>
          <div class="article-footer">
            <span>${a.tags.map((t) => `#${t}`).join("  ")}</span>
            <span class="read-more">Read note →</span>
          </div>
        </button>`
      )
      .join("");
  }

  async function openArticle(slug) {
    const meta = articles.find((a) => a.slug === slug);
    if (!meta || !readerBackdrop || !readerContent) return;

    readerBreadcrumb.textContent = `content/writing/${slug}.md`;
    readerContent.innerHTML = `<p class="sys-k">Loading ${slug}.md...</p>`;
    readerBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    history.replaceState(null, "", `#writing/${slug}`);

    try {
      const res = await fetch(meta.file);
      if (!res.ok) throw new Error("Fetch failed");
      const md = await res.text();
      readerContent.innerHTML = `
        <div class="article-meta" style="margin-bottom: 14px;">
          <span class="article-badge">${meta.category}</span>
          <span>${meta.date}</span>
          <span>· ${meta.readTime}</span>
        </div>
        ${renderMarkdown(md)}
      `;
    } catch {
      readerContent.innerHTML = `
        <h1 id="reader-doc-title">${meta.title}</h1>
        <p>${meta.excerpt}</p>
        <p class="sys-k">Serve over HTTP (e.g., GitHub Pages or <code>python3 -m http.server</code>) to load full Markdown files.</p>
      `;
    }
  }

  function closeArticle() {
    if (!readerBackdrop) return;
    readerBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (location.hash.startsWith("#writing/")) {
      history.replaceState(null, "", "#writing");
    }
  }

  filterGroup?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tag]");
    if (!btn) return;
    activeTag = btn.dataset.tag;
    filterGroup.querySelectorAll("[data-tag]").forEach((b) =>
      b.classList.toggle("is-active", b === btn)
    );
    renderWritingCards();
  });

  writingGrid?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-article-slug]");
    if (card) openArticle(card.dataset.articleSlug);
  });

  closeReaderBtn?.addEventListener("click", closeArticle);
  readerBackdrop?.addEventListener("click", (e) => {
    if (e.target === readerBackdrop) closeArticle();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && readerBackdrop && !readerBackdrop.hidden) {
      closeArticle();
    }
  });

  renderWritingCards();

  // Skill highlight & experience cross-linking
  let activeSkill = null;
  function updateSkillSelection(skill) {
    activeSkill = skill;
    renderSkills(activeSkill, updateSkillSelection);
    renderExperience(activeSkill);
    if (skill) {
      showToast(`Highlighted work streams using ${skill}`);
    }
  }

  updateSkillSelection(null);

  document.getElementById("clear-skill-filter")?.addEventListener("click", () => {
    updateSkillSelection(null);
  });

  document.getElementById("experience-timeline")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-open-article]");
    if (btn) openArticle(btn.dataset.openArticle);
  });

  // Hero actions
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      showToast(PROFILE.email);
    }
  }

  document.getElementById("copy-email-btn")?.addEventListener("click", copyEmail);
  document.getElementById("print-resume-btn")?.addEventListener("click", () => window.print());

  const games = initGames();

  // Command palette
  initCommandPalette({
    games,
    articles,
    onOpenArticle: openArticle,
    onToggleTheme: toggleTheme,
    onSetTheme: setTheme,
    onCopyEmail: copyEmail,
    onSelectLabTab: selectLabTab
  });

  // Support deep link #writing/<slug>
  if (location.hash.startsWith("#writing/")) {
    const slug = location.hash.replace("#writing/", "").trim();
    if (slug) openArticle(slug);
  }
}

main();
