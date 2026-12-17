// ARISE Project Page — Interactive Controllers & Crisp SVG Visualizers
(function () {
  "use strict";
  const D = window.ARISE_DATA;

  // ── 1. Mobile Nav & Scroll Spy ─────────────────────────────────────────────
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => navLinks.classList.remove("open"))
    );
  }

  const spySections = Array.from(document.querySelectorAll("section[id]"));
  const navMap = new Map();
  document.querySelectorAll(".nav-links a[href^='#']").forEach((a) => {
    navMap.set(a.getAttribute("href").slice(1), a);
  });
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navMap.forEach((el) => el.classList.remove("active"));
          const hit = navMap.get(entry.target.id);
          if (hit) hit.classList.add("active");
        }
      });
    },
    { rootMargin: "-30% 0px -55% 0px" }
  );
  spySections.forEach((s) => spyObserver.observe(s));

  // ── 2. Hero Full Demo Video + Chapter Jump Bar ─────────────────────────────
  const heroVideo = document.getElementById("heroDemoVideo");
  const chapterBar = document.getElementById("chapterBar");
  if (heroVideo && chapterBar) {
    D.demoChapters.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.className = "chapter-btn" + (idx === 0 ? " active" : "");
      btn.dataset.id = ch.id;
      btn.innerHTML = `<span class="chapter-num">${ch.num}</span><span>${ch.label}</span>`;
      btn.addEventListener("click", () => {
        heroVideo.currentTime = ch.time;
        heroVideo.play().catch(() => {});
        updateActiveChapter(ch.time);
      });
      chapterBar.appendChild(btn);
    });

    function updateActiveChapter(t) {
      let curId = D.demoChapters[0].id;
      for (const ch of D.demoChapters) {
        if (t >= ch.time - 0.15) curId = ch.id;
      }
      chapterBar.querySelectorAll(".chapter-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.id === curId);
      });
    }

    heroVideo.addEventListener("timeupdate", () => updateActiveChapter(heroVideo.currentTime));
  }

  // ── 3. Interactive Rehearsal Walkthrough ───────────────────────────────────
  const stageRibbon = document.getElementById("stageRibbon");
  const wtTurnTitle = document.getElementById("wtTurnTitle");
  const wtArmBadge = document.getElementById("wtArmBadge");
  const wtDecisionPill = document.getElementById("wtDecisionPill");
  const wtSceneImg = document.getElementById("wtSceneImg");
  const wtSummaryBar = document.getElementById("wtSummaryBar");
  const wtSummaryText = document.getElementById("wtSummaryText");
  const wtStepTabs = document.getElementById("wtStepTabs");
  const wtAutoplayBtn = document.getElementById("wtAutoplayBtn");
  const wt2dImg = document.getElementById("wt2dImg");
  const wtStepNote = document.getElementById("wtStepNote");
  const wtSkillCheck = document.getElementById("wtSkillCheck");
  const wtSkillEdit = document.getElementById("wtSkillEdit");
  const wtSkillDone = document.getElementById("wtSkillDone");
  const wtReasonObs = document.getElementById("wtReasonObs");
  const wtReasonReh = document.getElementById("wtReasonReh");
  const wtReasonDec = document.getElementById("wtReasonDec");

  let activeTurnNum = 3;
  let activeStepIdx = 2; // Default to full decision view; user can step 1->2->3
  let autoTimer = null;

  function stopAutoStep() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
      wtAutoplayBtn.textContent = "▶ Step Animation";
    }
  }

  function renderStageRibbon() {
    stageRibbon.innerHTML = "";
    D.walkthrough.stages.forEach((st, i) => {
      if (i > 0) {
        const arr = document.createElement("span");
        arr.className = "stage-arrow";
        arr.textContent = "→";
        stageRibbon.appendChild(arr);
      }
      const node = document.createElement("div");
      const isFocus = st.focusTurn !== null;
      const isActive = st.focusTurn === activeTurnNum;
      node.className =
        "stage-node" +
        (isFocus ? ` clickable role-${st.role}` : "") +
        (isActive ? " active" : "");
      node.innerHTML = `
        <div class="stage-node-name">${st.name}</div>
        <div class="stage-node-turn">${st.turns}${st.role === "edit" ? " · Edit" : st.role === "continue" ? " · Pass" : ""}</div>
      `;
      if (isFocus) {
        node.addEventListener("click", () => {
          stopAutoStep();
          activeTurnNum = st.focusTurn;
          activeStepIdx = 2;
          renderWalkthrough();
        });
      }
      stageRibbon.appendChild(node);
    });
  }

  function renderWalkthrough() {
    const tObj = D.walkthrough.turns.find((x) => x.turn === activeTurnNum) || D.walkthrough.turns[0];
    renderStageRibbon();

    wtTurnTitle.textContent = tObj.title;
    wtArmBadge.textContent = tObj.arm;
    wtDecisionPill.textContent = tObj.decisionLabel;
    wtDecisionPill.className = `decision-pill ${tObj.decision}`;
    wtSceneImg.src = tObj.sceneImg;
    wtSummaryBar.className = `wt-summary-bar ${tObj.decision}`;
    wtSummaryText.textContent = tObj.summary;

    // Stepper tabs
    wtStepTabs.innerHTML = "";
    tObj.steps.forEach((s, idx) => {
      const btn = document.createElement("button");
      const extraCls = idx === 2 ? ` step-decision-${tObj.decision}` : "";
      btn.className = "step-tab" + (idx === activeStepIdx ? ` active${extraCls}` : "");
      btn.textContent = `${idx + 1}. ${s.label}`;
      btn.addEventListener("click", () => {
        stopAutoStep();
        activeStepIdx = idx;
        renderWalkthrough();
      });
      wtStepTabs.appendChild(btn);
    });

    const curStep = tObj.steps[activeStepIdx] || tObj.steps[2];
    wt2dImg.src = curStep.img;
    wtStepNote.innerHTML = `<strong>${curStep.badge} · ${curStep.label}:</strong> ${curStep.note}`;

    wtSkillCheck.textContent = tObj.skill.check;
    wtSkillEdit.textContent = tObj.skill.edit;
    wtSkillDone.textContent = tObj.skill.done;
    wtReasonObs.textContent = tObj.reasoning.observation;
    wtReasonReh.textContent = tObj.reasoning.rehearsal;
    wtReasonDec.textContent = tObj.reasoning.decision;
  }

  wtAutoplayBtn.addEventListener("click", () => {
    if (autoTimer) {
      stopAutoStep();
      return;
    }
    activeStepIdx = 0;
    renderWalkthrough();
    wtAutoplayBtn.textContent = "■ Stop";
    autoTimer = setInterval(() => {
      activeStepIdx = (activeStepIdx + 1) % 3;
      renderWalkthrough();
    }, 1500);
  });

  renderWalkthrough();

  // ── 4. Simulation Rollout Gallery + Lightbox ───────────────────────────────
  const simGrid = document.getElementById("simGrid");
  const simFilterTabs = document.getElementById("simFilterTabs");
  const lightbox = document.getElementById("lightbox");
  const lightboxContent = document.getElementById("lightboxContent");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  function openLightbox(html, caption) {
    lightboxContent.innerHTML = html;
    lightboxCaption.textContent = caption || "";
    lightbox.classList.add("open");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxContent.innerHTML = "";
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  const fig1Img = document.getElementById("fig1Img");
  if (fig1Img) {
    fig1Img.addEventListener("click", () =>
      openLightbox(`<img src="${fig1Img.src}" alt="ARISE Overview" />`, "Figure 1 · ARISE Framework Overview")
    );
  }

  const videoAutoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const v = entry.target;
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      });
    },
    { threshold: 0.25 }
  );

  function observeAutoplayVideos() {
    document.querySelectorAll("video.autoplay-video").forEach((v) => videoAutoObserver.observe(v));
  }

  function renderSimGallery(filter) {
    simGrid.innerHTML = "";
    const items = D.simGallery.filter((x) => filter === "all" || x.benchmark === filter);
    items.forEach((item) => {
      const card = document.createElement("div");
      card.className = "sim-card";
      card.innerHTML = `
        <div class="sim-media" title="Click to expand">
          <video class="autoplay-video" muted loop playsinline preload="metadata">
            <source src="${item.video}" type="video/mp4" />
          </video>
        </div>
        <div class="sim-body">
          <div class="sim-top">
            <span class="bench-chip ${item.benchmark}">${item.benchLabel}</span>
            <span class="sim-policy">${item.policy}</span>
          </div>
          <h3 class="sim-title">${item.title}</h3>
          <div class="sim-stages">${item.stages}</div>
        </div>
      `;
      card.querySelector(".sim-media").addEventListener("click", () => {
        openLightbox(
          `<video src="${item.video}" controls autoplay loop playsinline></video>`,
          `${item.title} — ${item.benchLabel} (${item.policy})`
        );
      });
      simGrid.appendChild(card);
    });
    observeAutoplayVideos();
  }

  simFilterTabs.querySelectorAll(".pill-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      simFilterTabs.querySelectorAll(".pill-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderSimGallery(btn.dataset.filter);
    });
  });

  renderSimGallery("all");
  observeAutoplayVideos();

  // ── 5. Interactive Skill Tree Explorer ─────────────────────────────────────
  const treeCats = document.getElementById("treeCats");
  const treeTasks = document.getElementById("treeTasks");
  const treeTaskNote = document.getElementById("treeTaskNote");
  const treeModules = document.getElementById("treeModules");
  const modulePreview = document.getElementById("modulePreview");

  let activeTaskId = "hanging_mug";
  let activeModuleId = "insert";

  function renderSkillTree() {
    const task = D.skillTree.tasks.find((t) => t.id === activeTaskId) || D.skillTree.tasks[0];
    if (!task.modules.includes(activeModuleId)) {
      activeModuleId = task.modules[0];
    }

    treeCats.innerHTML = "";
    D.skillTree.categories.forEach((c) => {
      const el = document.createElement("span");
      el.className = "tree-chip" + (c.id === task.cat ? " highlighted" : " dimmed");
      el.textContent = `${c.name} (${c.count})`;
      treeCats.appendChild(el);
    });

    treeTasks.innerHTML = "";
    D.skillTree.tasks.forEach((t) => {
      const btn = document.createElement("button");
      btn.className = "tree-chip mono interactive" + (t.id === activeTaskId ? " active" : "");
      btn.textContent = t.name;
      btn.addEventListener("click", () => {
        activeTaskId = t.id;
        renderSkillTree();
      });
      treeTasks.appendChild(btn);
    });
    treeTaskNote.innerHTML = `<strong style="color:var(--teal);">${task.bench}:</strong> ${task.note}`;

    treeModules.innerHTML = "";
    D.skillTree.modules.forEach((m) => {
      const used = task.modules.includes(m.id);
      const isCur = m.id === activeModuleId;
      const btn = document.createElement("button");
      btn.className =
        "tree-chip mono interactive" +
        (isCur ? " active" : used ? " highlighted" : " dimmed");
      btn.textContent = m.name;
      btn.addEventListener("click", () => {
        activeModuleId = m.id;
        renderSkillTree();
      });
      treeModules.appendChild(btn);
    });

    const mod = D.skillTree.modules.find((m) => m.id === activeModuleId) || D.skillTree.modules[0];
    modulePreview.innerHTML = `
      <div class="module-preview-head">
        <span class="module-preview-title">stage_module: ${mod.name}</span>
        <span class="module-preview-count">Reused in ${mod.sharedCount}</span>
      </div>
      <div class="rule-row"><b>Check:</b> ${mod.check}</div>
      <div class="rule-row"><b>Edit:</b> ${mod.edit}</div>
      <div class="rule-row"><b>Done:</b> ${mod.done}</div>
    `;
  }

  renderSkillTree();

  // ── 6. Dual Evolution Curve SVGs (T1 -> T3) ────────────────────────────────
  function renderEvoCurve(containerId, title, badge, series, color, yMin, yMax, yTicks) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const W = 430, H = 152;
    const pl = 42, pr = 22, pt = 28, pb = 28;
    const pw = W - pl - pr, ph = H - pt - pb;

    const xOf = (i) => pl + (pw * i) / (series.length - 1);
    const yOf = (v) => pt + ph * (1 - (v - yMin) / (yMax - yMin));

    let grid = "";
    yTicks.forEach((tv) => {
      const y = yOf(tv);
      grid += `<line x1="${pl}" y1="${y}" x2="${W - pr}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3,3" />`;
      grid += `<text x="${pl - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748b">${tv}%</text>`;
    });

    const baseY = yOf(series[0].val);
    const pts = series.map((d, i) => `${xOf(i)},${yOf(d.val)}`).join(" ");
    const areaPts = `${xOf(0)},${H - pb} ${pts} ${xOf(series.length - 1)},${H - pb}`;

    let dots = "";
    series.forEach((d, i) => {
      const cx = xOf(i), cy = yOf(d.val);
      const isLast = i === series.length - 1;
      dots += `<circle cx="${cx}" cy="${cy}" r="${isLast ? 5.5 : 4}" fill="${isLast ? color : "#fff"}" stroke="${color}" stroke-width="2.5" />`;
      dots += `<text x="${cx}" y="${cy - 10}" text-anchor="middle" font-size="${isLast ? 11.5 : 10.5}" font-weight="${isLast ? 800 : 600}" fill="${isLast ? color : "#334155"}">${d.val.toFixed(1)}%</text>`;
      dots += `<text x="${cx}" y="${H - 8}" text-anchor="middle" font-size="11" font-weight="600" fill="#475569">${d.iter}</text>`;
    });

    el.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
        <strong style="font-size:0.9rem; color:#0f172a;">${title}</strong>
        <span style="font-size:0.76rem; font-weight:700; color:${color}; background:#fff; padding:2px 8px; border-radius:999px; border:1px solid #e2e8f0;">${badge}</span>
      </div>
      <svg viewBox="0 0 ${W} ${H}" width="100%">
        ${grid}
        <line x1="${pl}" y1="${baseY}" x2="${W - pr}" y2="${baseY}" stroke="#94a3b8" stroke-dasharray="5,4" stroke-width="1.3" />
        <polygon points="${areaPts}" fill="${color}" fill-opacity="0.09" />
        <polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
        ${dots}
      </svg>
    `;
  }

  renderEvoCurve(
    "evoChartRT",
    "RoboTwin 2.0 Hard (π₀.₅)",
    "+17.4 pp · LingBot 96.0%",
    D.evolution.robotwin,
    "#A31F34",
    68, 102, [70, 80, 90, 100]
  );
  renderEvoCurve(
    "evoChartRD",
    "RoboDojo (InternW0-Δ)",
    "+34.1 pp · +2 modules",
    D.evolution.robodojo,
    "#0F766E",
    16, 68, [20, 35, 50, 65]
  );

  // ── 7. Main Benchmark Interactive Vertical Column Chart & Table ────────────
  const benchTabs = document.getElementById("benchTabs");
  const benchTitle = document.getElementById("benchTitle");
  const benchSub = document.getElementById("benchSub");
  const benchBarChart = document.getElementById("benchBarChart");
  const benchTable = document.getElementById("benchTable");

  function renderBenchmark(key) {
    const b = D.benchmarks[key];
    benchTitle.textContent = b.title;
    benchSub.innerHTML = `<span style="color:${b.accent}; font-weight:500;">${b.subtitle}</span>`;

    const W = 640, H = 262;
    const pl = 44, pr = 18, pt = 44, pb = 42;
    const pw = W - pl - pr, ph = H - pt - pb;
    const yOf = (v) => pt + ph * (1 - (v - b.yMin) / (b.yMax - b.yMin));

    let grid = "";
    b.ticks.forEach((tv) => {
      const y = yOf(tv);
      grid += `<line x1="${pl}" y1="${y}" x2="${W - pr}" y2="${y}" stroke="#e2e8f0" />`;
      grid += `<text x="${pl - 8}" y="${y + 4}" text-anchor="end" font-size="11.5" fill="#64748b">${tv}%</text>`;
    });
    grid += `<line x1="${pl}" y1="${H - pb}" x2="${W - pr}" y2="${H - pb}" stroke="#cbd5e1" stroke-width="1.6" />`;

    const n = b.items.length;
    const slotW = pw / n;
    const barW = Math.min(62, slotW * 0.56);

    let bars = "";
    const centers = [];
    b.items.forEach((it, i) => {
      const cx = pl + slotW * (i + 0.5);
      centers.push(cx);
      const topY = yOf(it.success);
      const bh = Math.max(4, H - pb - topY);
      const fill = it.ours ? b.accent : it.base ? "#94a3b8" : "#cbd5e1";
      bars += `<rect x="${cx - barW / 2}" y="${topY}" width="${barW}" height="${bh}" rx="7" fill="${fill}" />`;
      bars += `<text x="${cx}" y="${topY - 8}" text-anchor="middle" font-size="${it.ours ? 13.5 : 12}" font-weight="${it.ours ? 800 : 600}" fill="${it.ours ? b.accent : "#334155"}">${it.success.toFixed(1)}%</text>`;
      bars += `<text x="${cx}" y="${H - pb + 20}" text-anchor="middle" font-size="11.8" font-weight="${it.ours ? 800 : 500}" fill="${it.ours ? b.accent : "#475569"}">${it.short}</text>`;
    });

    // Reference dashed line from base policy to ARISE + gain badge
    const baseY = yOf(b.items[b.baseIdx].success);
    const oursCx = centers[n - 1];
    const oursTopY = yOf(b.items[n - 1].success);
    const refLine = `
      <line x1="${centers[b.baseIdx] + barW / 2 + 4}" y1="${baseY}" x2="${oursCx - barW / 2 - 8}" y2="${baseY}" stroke="${b.accent}" stroke-width="1.8" stroke-dasharray="5,4" />
      <line x1="${oursCx - barW / 2 - 12}" y1="${baseY}" x2="${oursCx - barW / 2 - 12}" y2="${oursTopY + 8}" stroke="${b.accent}" stroke-width="2.4" />
      <polygon points="${oursCx - barW / 2 - 12},${oursTopY + 2} ${oursCx - barW / 2 - 17},${oursTopY + 11} ${oursCx - barW / 2 - 7},${oursTopY + 11}" fill="${b.accent}" />
      <rect x="${oursCx - 36}" y="${Math.max(4, oursTopY - 48)}" width="72" height="22" rx="6" fill="${b.accent}" />
      <text x="${oursCx}" y="${Math.max(4, oursTopY - 48) + 15}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${b.gainLabel}</text>
    `;

    benchBarChart.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%">${grid}${bars}${refLine}</svg>`;

    const extraHead = key === "robotwin" ? "Min / ep" : "Benchmark Score";
    let rows = `<thead><tr><th>Method</th><th>Type</th><th>Success (%)</th><th>${extraHead}</th></tr></thead><tbody>`;
    b.items.forEach((it) => {
      rows += `<tr class="${it.ours ? "is-ours" : ""}"><td>${it.name}</td><td>${it.type}</td><td>${it.success.toFixed(1)}%</td><td>${it.extra}</td></tr>`;
    });
    rows += "</tbody>";
    benchTable.innerHTML = rows;
  }

  benchTabs.querySelectorAll(".pill-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      benchTabs.querySelectorAll(".pill-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderBenchmark(btn.dataset.bench);
    });
  });

  renderBenchmark("robotwin");

  // ── 8. Interactive 2D Pareto Efficiency Frontier SVGs (Table 2) ────────────
  function renderParetoSvg(containerId, kind) {
    const el = document.getElementById(containerId);
    if (!el) return;
    const W = 390, H = 268;
    const pl = 44, pr = 16, pt = 14, pb = 42;
    const pw = W - pl - pr, ph = H - pt - pb;

    const isPath = kind === "path";
    const xMin = isPath ? 19.5 : 7.6;
    const xMax = isPath ? 39.8 : 14.9;
    const yMin = 70.0, yMax = 96.8;
    const xTicks = isPath ? [22, 26, 30, 34, 38] : [8, 10, 12, 14];
    const yTicks = [72, 78, 84, 90];
    const xLabel = isPath ? "Joint Path (rad)" : "VLM Turns";

    const xOf = (v) => pl + pw * ((v - xMin) / (xMax - xMin));
    const yOf = (v) => pt + ph * (1 - (v - yMin) / (yMax - yMin));

    let svg = "";
    // Pareto optimal shaded box
    const optX = xOf(xMin + (xMax - xMin) * 0.02);
    const optW = pw * 0.44;
    const optY = yOf(yMax - 0.3);
    const optH = ph * 0.33;
    svg += `<rect x="${optX}" y="${optY}" width="${optW}" height="${optH}" rx="8" fill="#ecfdf5" stroke="#a7f3d0" stroke-width="1.4" stroke-dasharray="4,3" />`;
    svg += `<text x="${optX + 8}" y="${optY + 16}" font-size="11" font-weight="700" fill="#0f766e">↖ Pareto Optimal</text>`;

    // Grid & axes
    yTicks.forEach((tv) => {
      const y = yOf(tv);
      svg += `<line x1="${pl}" y1="${y}" x2="${W - pr}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="2,3" />`;
      svg += `<text x="${pl - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#64748b">${tv}</text>`;
    });
    xTicks.forEach((tv) => {
      const x = xOf(tv);
      svg += `<line x1="${x}" y1="${pt}" x2="${x}" y2="${H - pb}" stroke="#e2e8f0" stroke-dasharray="2,3" />`;
      svg += `<text x="${x}" y="${H - pb + 16}" text-anchor="middle" font-size="11" fill="#64748b">${tv}</text>`;
    });
    svg += `<line x1="${pl}" y1="${pt}" x2="${pl}" y2="${H - pb}" stroke="#cbd5e1" stroke-width="1.4" />`;
    svg += `<line x1="${pl}" y1="${H - pb}" x2="${W - pr}" y2="${H - pb}" stroke="#cbd5e1" stroke-width="1.4" />`;
    svg += `<text x="${pl + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">${xLabel}</text>`;
    svg += `<text x="14" y="${pt + ph / 2}" text-anchor="middle" font-size="12" font-weight="700" fill="#334155" transform="rotate(-90 14 ${pt + ph / 2})">Success (%)</text>`;

    // Highlight dashed box around w/o VLA & w/o Rehearsal
    const rx0 = xOf(isPath ? 35.0 : 12.1), rx1 = xOf(isPath ? 38.1 : 13.6);
    const ry0 = yOf(isPath ? 79.7 : 79.4), ry1 = yOf(isPath ? 73.2 : 74.15);
    svg += `<rect x="${rx0}" y="${ry0}" width="${rx1 - rx0}" height="${ry1 - ry0}" rx="8" fill="#fef2f2" fill-opacity="0.72" stroke="#a31f34" stroke-width="1.6" stroke-dasharray="5,4" />`;

    // Arrowhead markers
    const uid = `arr-${kind}`;
    svg = `
      <defs>
        <marker id="${uid}-vla" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5" />
        </marker>
        <marker id="${uid}-reh" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#a31f34" />
        </marker>
      </defs>
    ` + svg;

    // Curved degradation arrows ARISE -> w/o VLA & w/o Rehearsal
    const pFull = D.ablations[0];
    const pVla = D.ablations[2];
    const pReh = D.ablations[3];
    const ax0 = xOf(isPath ? pFull.path : pFull.turns), ay0 = yOf(pFull.success);

    function drawArc(target, arch, col, markerId) {
      const tx = xOf(isPath ? target.path : target.turns), ty = yOf(target.success);
      const dx = tx - ax0, dy = ty - ay0, dist = Math.hypot(dx, dy);
      const sx = ax0 + (dx / dist) * 11, sy = ay0 + (dy / dist) * 11;
      const ex = tx - (dx / dist) * 11, ey = ty - (dy / dist) * 11;
      const mx = (sx + ex) / 2 + (dy / dist) * (-arch);
      const my = (sy + ey) / 2 - (dx / dist) * (arch);
      svg += `<path d="M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}" fill="none" stroke="${col}" stroke-width="1.9" stroke-dasharray="6,4" marker-end="url(#${markerId})" />`;
    }
    drawArc(pVla, isPath ? 24 : 20, "#4f46e5", `${uid}-vla`);
    drawArc(pReh, isPath ? 8 : 6, "#a31f34", `${uid}-reh`);

    // Points & clean non-overlapping labels
    const labelPos = isPath
      ? {
          full:   [xOf(22.9) + 12, yOf(90.4), "start"],
          skill:  [xOf(27.5),      yOf(80.3), "end"],
          vla:    [xOf(36.55),     yOf(81.2), "middle"],
          reh:    [xOf(36.55),     yOf(71.5), "middle"],
          locate: [xOf(26.8),      yOf(73.9), "end"],
        }
      : {
          full:   [xOf(8.94) + 12, yOf(90.4), "start"],
          skill:  [xOf(9.72),      yOf(80.3), "end"],
          vla:    [xOf(11.95),     yOf(78.2), "end"],
          reh:    [xOf(11.95),     yOf(75.0), "end"],
          locate: [xOf(12.6),      yOf(71.5), "end"],
        };

    D.ablations.forEach((a) => {
      const cx = xOf(isPath ? a.path : a.turns);
      const cy = yOf(a.success);
      const r = a.role === "ours" ? 7.5 : a.role === "other" ? 5 : 6.5;
      if (a.role === "ours") {
        svg += `<circle cx="${cx}" cy="${cy}" r="12" fill="#ccfbf1" />`;
      }
      svg += `<g><title>${a.name}: ${a.success.toFixed(1)}% success, ${a.path} rad path, ${a.turns} turns</title>`;
      svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${a.color}" stroke="#ffffff" stroke-width="2" />`;
      const [lx, ly, anchor] = labelPos[a.id];
      const fw = a.role === "other" ? 500 : 800;
      const fs = a.role === "ours" ? 12 : a.role === "other" ? 10.5 : 11.2;
      svg += `<text x="${lx}" y="${ly + 3.5}" text-anchor="${anchor}" font-size="${fs}" font-weight="${fw}" fill="${a.role === "other" ? "#64748b" : a.color}">${a.short}</text>`;
      svg += `</g>`;
    });

    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%">${svg}</svg>`;
  }

  renderParetoSvg("paretoPathSvg", "path");
  renderParetoSvg("paretoTurnsSvg", "turns");

  // ── 9. BibTeX Populate & Copy ──────────────────────────────────────────────
  const bibCode = document.getElementById("bibtexCode");
  const copyBibBtn = document.getElementById("copyBibBtn");
  if (bibCode) bibCode.textContent = D.bibtex;
  if (copyBibBtn) {
    copyBibBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(D.bibtex);
        copyBibBtn.textContent = "Copied ✓";
        setTimeout(() => (copyBibBtn.textContent = "Copy BibTeX"), 1800);
      } catch {
        copyBibBtn.textContent = "Copy failed";
      }
    });
  }
})();
