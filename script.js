/* ============================================================
   Site data & interactions
   To change a project's repository link, edit `repo` below.
   ============================================================ */

const PROFILE_URL = "https://github.com/7195T";

const PROJECTS = [
  {
    title: "SpongeMem",
    cn: "基于大语言模型的 Agent 记忆机制探索",
    kind: "LLM · Agent",
    status: "In Progress",
    description:
      "Exploring context management and long-term memory for LLM-based Agents in multi-turn interactions. Designing storage, retrieval, and update mechanisms for memory items and evaluating how memory modules coordinate with reasoning and task execution.",
    highlight: "Focus: context continuity · memory retrieval · Agent reasoning",
    stack: ["Python", "LLM", "Agent", "Memory"],
    repo: "https://github.com/7195T/SpongeMem",
    repoName: "7195T/SpongeMem"
  },
  {
    title: "Flight Fare Prediction",
    cn: "航班票价预测系统 · 课程设计",
    kind: "Machine Learning",
    status: "",
    description:
      "End-to-end fare prediction pipeline: a custom crawler collected ~200,000 Google Flights records, followed by feature engineering and a Stacking ensemble regression model with XGBoost, AdaBoost, and Random Forest (XGBoost as meta-learner).",
    highlight: "Result: test-set MAPE < 10% on ~200k records",
    stack: ["Python", "XGBoost", "AdaBoost", "Random Forest", "Stacking"],
    repo: "https://github.com/7195T/FlightFarePrediction",
    repoName: "7195T/FlightFarePrediction"
  },
  {
    title: "Real-Time Fitness Motion Scoring",
    cn: "智能健身动作实时评分系统",
    kind: "Computer Vision",
    status: "",
    description:
      "A webcam-based fitness assistant built with Python and PyQt5, integrating MediaPipe pose estimation with OpenCV real-time processing for standardity analysis, repetition counting, and posture anomaly alerts on pull-ups and squats.",
    highlight: "Features: live pose analysis · rep counting · anomaly alerts",
    stack: ["Python", "MediaPipe", "OpenCV", "PyQt5"],
    repo: "https://github.com/7195T/FitnessScoringSystem",
    repoName: "7195T/FitnessScoringSystem"
  },
  {
    title: "Interactive Two-Player Game Engine",
    cn: "互动式双人闯关游戏引擎",
    kind: "Game Systems · Java",
    status: "",
    description:
      "A side-scrolling framework supporting real-time two-player cooperation and competition. Implements a 2D physics engine with pixel-level collision detection, save/load, dynamic audio, and a custom rendering pipeline for smooth performance on integrated graphics.",
    highlight: "Engineering: pixel-level collision · custom rendering pipeline",
    stack: ["Java", "Physics Engine", "Collision Detection", "Rendering"],
    repo: "https://github.com/7195T/TwoPlayerGameEngine",
    repoName: "7195T/TwoPlayerGameEngine"
  }
];

const GITHUB_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>';

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="card project-card reveal">
      <div class="project-top">
        <div class="project-meta">
          <span class="project-kind">${escapeHtml(p.kind)}</span>
          ${p.status ? `<span class="project-status">${escapeHtml(p.status)}</span>` : ""}
        </div>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="project-cn">${escapeHtml(p.cn)}</p>
        <p class="project-desc">${escapeHtml(p.description)}</p>
        <p class="project-highlight">${escapeHtml(p.highlight)}</p>
      </div>
      <div class="project-body">
        <div class="chip-list">${p.stack.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}</div>
        <div class="project-footer">
          <a class="repo-link" href="${escapeHtml(p.repo)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(p.title)} repository on GitHub">
            ${GITHUB_ICON}<span>View Repository</span><span aria-hidden="true">↗</span>
          </a>
          <span class="repo-name">${escapeHtml(p.repoName)}</span>
        </div>
      </div>
    </article>
  `).join("");
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
  items.forEach((el) => observer.observe(el));
}

function setupNeuralCanvas() {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, nodes = [], raf = null, visible = true;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.max(18, Math.min(34, Math.round((width * height) / 11000)));
    nodes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * (reducedMotion ? 0 : 0.22),
      vy: (Math.random() - 0.5) * (reducedMotion ? 0 : 0.22),
      r: i % 5 === 0 ? 3.2 : 1.9,
      accent: i % 4 === 0
    }));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const maxDist = Math.min(135, width * 0.32);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.28;
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    for (const n of nodes) {
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.accent ? "rgba(129, 140, 248, 0.9)" : "rgba(125, 211, 252, 0.85)";
      ctx.fill();
      if (n.accent) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(129, 140, 248, 0.1)";
        ctx.fill();
      }
    }
  }

  function tick() {
    if (!visible || reducedMotion) { raf = null; return; }
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
      n.x = Math.max(0, Math.min(width, n.x));
      n.y = Math.max(0, Math.min(height, n.y));
    }
    draw();
    raf = requestAnimationFrame(tick);
  }

  resize();
  if (!reducedMotion) {
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !raf) raf = requestAnimationFrame(tick);
      }, { threshold: 0.05 }).observe(canvas);
    }
    raf = requestAnimationFrame(tick);
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 140);
  });
}

function setupNavActive() {
  const links = [...document.querySelectorAll(".nav a")];
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window) || !sections.length) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((s) => observer.observe(s));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  setupReveal();
  setupNeuralCanvas();
  setupNavActive();
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});
