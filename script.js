/* ============================================================
   Project data & lightweight interactions
   Update `repo` / `repoNote` below when code is pushed to GitHub.
   ============================================================ */

const PROJECTS = [
  {
    title: "SpongeMem",
    cn: "基于大语言模型的 Agent 记忆机制探索",
    kind: "LLM · Agent",
    status: "In Progress",
    description:
      "Exploring context management and long-term memory for LLM-based Agents in multi-turn interactions: how memory is stored, retrieved, and updated, and how it coordinates with reasoning and task execution.",
    detail:
      "面向多轮交互场景下 Agent 的上下文管理与长期记忆需求，基于大语言模型构建 Agent 基础架构，围绕记忆信息的存储、检索与更新机制开展设计与实践，探索记忆模块与 Agent 推理、任务执行流程的协同方式，并通过多轮交互任务评估记忆机制对上下文连续性及任务执行效果的影响。",
    stack: "Python · LLM · Agent Architecture · Memory",
    repo: "https://github.com/7195T/SpongeMem",
    repoName: "7195T/SpongeMem",
    repoNote: "Documentation only · implementation in progress"
  },
  {
    title: "Flight Fare Prediction System",
    cn: "航班票价预测系统（课程设计）",
    kind: "Machine Learning",
    status: "",
    description:
      "A Stacking ensemble regression pipeline built on ~200,000 Google Flights records collected with a custom crawler, combining XGBoost, AdaBoost, and Random Forest with XGBoost as the meta-learner.",
    detail:
      "基于机器学习构建航班票价预测系统：开发定制化爬虫定向采集 Google Flights 航班信息约 20 万条；基于 XGBoost、AdaBoost 和 Random Forest 构建 Stacking 集成回归模型，以 XGBoost 作为元学习器，并通过特征工程与参数调优优化预测性能。简历记录的测试集 MAPE 控制在 10% 以内。",
    stack: "Python · XGBoost · AdaBoost · Random Forest · Stacking",
    repo: "https://github.com/7195T/FlightFarePrediction",
    repoName: "7195T/FlightFarePrediction",
    repoNote: "Documentation only · source code to be published"
  },
  {
    title: "Real-Time Fitness Motion Scoring",
    cn: "智能健身动作实时评分系统",
    kind: "Computer Vision",
    status: "",
    description:
      "A Python and PyQt5 desktop application integrating MediaPipe pose estimation and OpenCV for real-time motion standardity analysis, repetition counting, and posture alerts on pull-ups and squats.",
    detail:
      "基于计算机视觉的健身辅助系统，采用 Python 开发并结合 PyQt5 实现跨平台图形界面，集成 MediaPipe 人体姿态识别引擎与 OpenCV 实时图像处理技术。通过摄像头实时捕捉用户动作，实现健身动作标准度分析、运动计数、姿态异常预警，支持引体向上与深蹲等常见运动的智能评估。",
    stack: "Python · OpenCV · MediaPipe · PyQt5",
    repo: "https://github.com/7195T/FitnessScoringSystem",
    repoName: "7195T/FitnessScoringSystem",
    repoNote: "Documentation only · source code to be published"
  },
  {
    title: "Interactive Two-Player Game Engine",
    cn: "互动式双人闯关游戏引擎",
    kind: "Game Systems · Java",
    status: "",
    description:
      "A side-scrolling framework supporting real-time two-player cooperation and competition, with a 2D physics engine, pixel-level collision detection, save/load, and a custom rendering pipeline.",
    detail:
      "设计并实现了一套高互动性的横版闯关游戏框架，支持双人实时协作与竞技模式。系统集成物理引擎与碰撞检测算法，实现角色跳跃、攻击、道具交互等行为，支持游戏进度实时存档/加载与音效动态适配；通过自定义渲染管线优化图形性能，在集成显卡设备上保持流畅运行，角色碰撞检测精度达像素级。",
    stack: "Java · 2D Physics · Collision Detection · Rendering",
    repo: "https://github.com/7195T/TwoPlayerGameEngine",
    repoName: "7195T/TwoPlayerGameEngine",
    repoNote: "Documentation only · source code to be published"
  }
];

function esc(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function renderProjects() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="project-card">
      <div class="project-top">
        <span class="project-index">${String(i + 1).padStart(2, "0")}</span>
        <span class="project-kind">${esc(p.kind)}</span>
        ${p.status ? `<span class="project-status">${esc(p.status)}</span>` : ""}
      </div>
      <h3>${esc(p.title)}</h3>
      <p class="project-stack">${esc(p.stack)}</p>
      <p class="project-cn">${esc(p.cn)}</p>
      <p class="project-desc">${esc(p.description)}</p>
      <div class="project-actions">
        <button type="button" class="project-link" data-project="${i}">View details</button>
        <a class="project-link project-link--quiet" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </div>
    </article>
  `).join("");
}

function setupDialog() {
  const dialog = document.getElementById("project-dialog");
  if (!dialog || !dialog.showModal) return;

  const fields = {
    kicker: document.getElementById("dialog-kicker"),
    title: document.getElementById("dialog-title"),
    cn: document.getElementById("dialog-cn"),
    desc: document.getElementById("dialog-desc"),
    status: document.getElementById("dialog-status"),
    stack: document.getElementById("dialog-stack"),
    repoText: document.getElementById("dialog-repo-text"),
    repo: document.getElementById("dialog-repo")
  };

  document.getElementById("project-grid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project]");
    if (!btn) return;
    const p = PROJECTS[Number(btn.dataset.project)];
    if (!p) return;
    fields.kicker.textContent = p.kind;
    fields.title.textContent = p.title;
    fields.cn.textContent = p.cn;
    fields.desc.textContent = p.detail;
    fields.status.textContent = p.status ? p.status : "Completed coursework / personal project";
    fields.stack.textContent = p.stack;
    fields.repoText.textContent = p.repoName + " — " + p.repoNote;
    fields.repo.href = p.repo;
    dialog.showModal();
  });

  document.getElementById("dialog-close").addEventListener("click", () => dialog.close());
  document.getElementById("dialog-dismiss").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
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
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((s) => observer.observe(s));
}

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  setupDialog();
  setupNavActive();
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});
