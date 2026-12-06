// Interactive PrairieLearn Engine for ECE-GY 6143 Mock Final Exam (E2)
(function () {
  "use strict";

  const STORAGE_KEY = "ece6143_mock_e2_state_v1";
  const AUTH_KEY = "ece6143_mock_e2_auth_v1";
  const ACCESS_PASSWORD = "123";

  const QUESTIONS = window.MOCK_QUESTIONS || [];
  let liveBackendAvailable = false;
  let currentQId = null;
  let timerInterval = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      answers: {},
      results: {},
      notes: {},
      globalZh: false,
      timerSeconds: 120 * 60,
      timerRunning: false
    };
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // =========================================================================
  // KaTeX Math Rendering ($...$ and $$...$$)
  // =========================================================================
  function renderMathInHtml(container) {
    if (!window.katex || !container) return;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        const tag = parent.tagName;
        if (["SCRIPT", "STYLE", "TEXTAREA", "CODE", "PRE", "OPTION"].includes(tag)) {
          return NodeFilter.FILTER_REJECT;
        }
        return node.nodeValue.includes("$") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    for (const node of textNodes) {
      const txt = node.nodeValue;
      const parts = txt.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
      if (parts.length <= 1) continue;
      const frag = document.createDocumentFragment();
      for (const p of parts) {
        if (p.startsWith("$$") && p.endsWith("$$") && p.length > 4) {
          const span = document.createElement("div");
          try {
            window.katex.render(p.slice(2, -2), span, { displayMode: true, throwOnError: false });
          } catch (_) { span.textContent = p; }
          frag.appendChild(span);
        } else if (p.startsWith("$") && p.endsWith("$") && p.length > 2) {
          const span = document.createElement("span");
          try {
            window.katex.render(p.slice(1, -1), span, { displayMode: false, throwOnError: false });
          } catch (_) { span.textContent = p; }
          frag.appendChild(span);
        } else if (p) {
          frag.appendChild(document.createTextNode(p));
        }
      }
      node.parentNode.replaceChild(frag, node);
    }
  }

  // =========================================================================
  // Password Gate ("123")
  // =========================================================================
  const authOverlay = document.getElementById("auth-overlay");
  const authForm = document.getElementById("auth-form");
  const authInput = document.getElementById("auth-input");
  const authErr = document.getElementById("auth-err");

  function checkAuth() {
    if (localStorage.getItem(AUTH_KEY) === "unlocked") {
      authOverlay.hidden = true;
    } else {
      authOverlay.hidden = false;
      setTimeout(() => authInput && authInput.focus(), 50);
    }
  }

  authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (authInput.value.trim() === ACCESS_PASSWORD) {
      localStorage.setItem(AUTH_KEY, "unlocked");
      authErr.hidden = true;
      authInput.value = "";
      authOverlay.hidden = true;
    } else {
      authErr.hidden = false;
      authInput.select();
    }
  });

  document.getElementById("lock-btn").addEventListener("click", () => {
    localStorage.removeItem(AUTH_KEY);
    checkAuth();
  });

  // =========================================================================
  // Timer (120:00)
  // =========================================================================
  const timerDisplay = document.getElementById("timer-display");
  const timerToggleBtn = document.getElementById("timer-toggle-btn");

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    timerDisplay.textContent = formatTime(state.timerSeconds);
    timerToggleBtn.textContent = state.timerRunning ? "Pause" : "Start";
  }

  function startTimerLoop() {
    clearInterval(timerInterval);
    if (!state.timerRunning) return;
    timerInterval = setInterval(() => {
      if (state.timerSeconds > 0) {
        state.timerSeconds -= 1;
        saveState();
        updateTimerUI();
      } else {
        state.timerRunning = false;
        saveState();
        updateTimerUI();
        clearInterval(timerInterval);
        alert("120 minutes elapsed! (You may continue practicing freely.)");
      }
    }, 1000);
  }

  timerToggleBtn.addEventListener("click", () => {
    state.timerRunning = !state.timerRunning;
    saveState();
    updateTimerUI();
    startTimerLoop();
  });

  document.getElementById("timer-reset-btn").addEventListener("click", () => {
    state.timerRunning = false;
    state.timerSeconds = 120 * 60;
    saveState();
    updateTimerUI();
    clearInterval(timerInterval);
  });

  // =========================================================================
  // Q1 Reference Modal
  // =========================================================================
  const refModal = document.getElementById("ref-modal");
  const refIframe = document.getElementById("ref-iframe");
  function openRefModal() {
    if (refIframe.getAttribute("src") === "about:blank") {
      refIframe.setAttribute("src", "../reference-site/index.html");
    }
    refModal.hidden = false;
  }
  function closeRefModal() {
    refModal.hidden = true;
  }
  document.getElementById("nav-ref-btn").addEventListener("click", openRefModal);
  document.getElementById("close-ref-modal").addEventListener("click", closeRefModal);
  document.getElementById("ref-modal-backdrop").addEventListener("click", closeRefModal);

  // =========================================================================
  // 4-Page Final Exam Cheat Sheet Modal & Question Pointer Map
  // =========================================================================
  const CHEAT_SHEET_MAP = {
    1:  { page: 3, box: "C1 / D6", note: "第 3–4 页 · C1 编程保命铁律 & D6 报错急救表" },
    2:  { page: 2, box: "B5", note: "第 2 页 · B5 超参数复杂度方向总表 + One-SE 三步铁律" },
    3:  { page: 3, box: "C1 + C2", note: "第 3 页 · C1 编程铁律 + C2 PyTorch 二分类完整模板" },
    4:  { page: 1, box: "A5 + A3", note: "第 1 页 · A5 神经网络前向 ReLU 截断 + A3 Sigmoid 公式" },
    5:  { page: 1, box: "A2 + A3", note: "第 1 页 · A2 一步梯度下降五步表格法（截距 w₀ 不加正则！）" },
    6:  { page: 1, box: "A4", note: "第 1 页 · A4 分类阈值 τ 调优方向 + 公平性准则速查" },
    7:  { page: 2, box: "B6", note: "第 2 页 · B6 GroupKFold 实体分组 + 折内标准化/选特征/ADASYN 零泄漏" },
    8:  { page: 2, box: "B1–B3", note: "第 2 页 · B1 KNN量纲条纹 / B3 RBF γ 孤岛过拟合 / B2 单层树桩欠拟合" },
    9:  { page: 2, box: "B2 + B4 + A1", note: "第 2 页 · B2 树外推死穴与尺度不变 + B4 自编码器 + 第 1 页 A1 LASSO" },
    10: { page: 1, box: "A6", note: "第 1 页 · A6 Early stopping + 数据增广/Dropout + Shortcut 伪相关捷径" },
    11: { page: 2, box: "B5 + B3", note: "第 2 页 · B5 超参数增大→更简单 vs 更复杂方向总表（含课件 K vs sklearn C）" },
    12: { page: 2, box: "B3", note: "第 2 页 · B3 单侧几何间隔 γ、完整间隔带 2γ 与松弛变量 εᵢ/ξᵢ 分区图" },
    13: { page: 1, box: "A6", note: "第 1 页 · A6 CNN 空间输出尺寸公式 + Conv2d / BatchNorm2d 可训练参数公式" },
    14: { page: 2, box: "B2", note: "第 2 页 · B2 信息增益加权熵、RF 去相关降 ρ、Gradient Boosting 伪残差回归树" },
    15: { page: 1, box: "A3 + A5 + A6", note: "第 1 页 · A3 线性可分 MLE vs MAP + A5 Sigmoid配平方损失不约分 + A6 冻结BN调.eval()" },
    16: { page: 2, box: "B4", note: "第 2 页 · B4 PCA 中心化正交特征向量、K-means 局部极小、Word2Vec 自监督、GAN" },
    17: { page: 4, box: "D1 – D4", note: "第 4 页 · D1→D2→D3→D4 压轴大题四步满分骨架" }
  };

  const csModal = document.getElementById("cs-modal");
  const csPageImg = document.getElementById("cs-page-img");
  const csPointerHint = document.getElementById("cs-pointer-hint");
  const csViewer = document.getElementById("cs-viewer");

  function setCheatSheetPage(pageNum, hintText) {
    const p = Math.min(4, Math.max(1, Number(pageNum) || 1));
    csPageImg.setAttribute("src", `./assets/cheatsheet/page-${p}.png`);
    document.querySelectorAll("#cs-tabs .cs-tab").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.page) === p);
    });
    if (hintText !== undefined) csPointerHint.textContent = hintText || "";
    if (csViewer) csViewer.scrollTop = 0;
  }

  function openCheatSheetModal(pageNum, hintText) {
    setCheatSheetPage(pageNum || 1, hintText || "");
    csModal.hidden = false;
  }
  function closeCheatSheetModal() {
    csModal.hidden = true;
  }

  document.getElementById("nav-cs-btn").addEventListener("click", () => {
    const map = currentQId ? CHEAT_SHEET_MAP[currentQId] : null;
    openCheatSheetModal(map ? map.page : 1, map ? `当前 Q${currentQId} 定位：${map.note}` : "");
  });
  document.getElementById("close-cs-modal").addEventListener("click", closeCheatSheetModal);
  document.getElementById("cs-modal-backdrop").addEventListener("click", closeCheatSheetModal);
  document.querySelectorAll("#cs-tabs .cs-tab").forEach((btn) => {
    btn.addEventListener("click", () => setCheatSheetPage(Number(btn.dataset.page)));
  });

  // =========================================================================
  // Built-in Scientific Calculator
  // =========================================================================
  const calcInput = document.getElementById("calc-input");
  const calcOutput = document.getElementById("calc-output");
  function evalCalc() {
    const raw = (calcInput.value || "").trim();
    if (!raw) return;
    try {
      if (!/^[0-9+\-*/().,\s^a-zA-Z_]+$/.test(raw)) throw new Error("Invalid characters");
      const expr = raw
        .replace(/\^/g, "**")
        .replace(/\b(exp|log|log2|log10|sqrt|abs|sin|cos|tan|max|min|pow)\b/g, "Math.$1")
        .replace(/\bln\b/g, "Math.log")
        .replace(/\bpi\b/gi, "Math.PI")
        .replace(/\be\b/g, "Math.E");
      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${expr});`)();
      if (typeof val !== "number" || Number.isNaN(val)) throw new Error("NaN");
      calcOutput.textContent = `Result: ${Number(val.toPrecision(8))}`;
    } catch (_) {
      calcOutput.textContent = "Syntax error (try e.g. 1/(1+exp(-1)))";
    }
  }
  document.getElementById("calc-eval-btn").addEventListener("click", evalCalc);
  calcInput.addEventListener("keydown", (e) => { if (e.key === "Enter") evalCalc(); });

  // =========================================================================
  // Overview Rendering
  // =========================================================================
  function fmtPts(n) {
    return Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/\.?0+$/, "");
  }

  function statusBadgeHtml(q) {
    if (q.points === 0) return `<span class="badge badge-unanswered">reference</span>`;
    const r = state.results[q.id];
    if (!r) return `<span class="badge badge-unanswered">unanswered</span>`;
    if (r.earned >= q.points - 1e-6) return `<span class="badge badge-complete">complete</span>`;
    if (r.earned > 0) return `<span class="badge badge-partial">partial</span>`;
    return `<span class="badge badge-incorrect">incorrect</span>`;
  }

  function renderOverview() {
    const tbody = document.getElementById("overview-tbody");
    tbody.innerHTML = "";
    let lastSection = "";
    let totalEarned = 0;

    for (const q of QUESTIONS) {
      if (q.section !== lastSection) {
        lastSection = q.section;
        const secTr = document.createElement("tr");
        secTr.className = "pl-section-row";
        secTr.innerHTML = `<td colspan="4">${q.section}</td>`;
        tbody.appendChild(secTr);
      }
      const r = state.results[q.id];
      const earned = r ? r.earned : 0;
      totalEarned += earned;

      const tr = document.createElement("tr");
      const ptsCell = q.points === 0
        ? "—"
        : (r ? `<strong>${fmtPts(earned)}</strong> / ${q.points}` : `— / ${q.points}`);
      tr.innerHTML = `
        <td><button type="button" class="q-link-btn" data-qid="${q.id}">Question ${q.id}</button></td>
        <td>${q.topic}</td>
        <td>${statusBadgeHtml(q)}</td>
        <td style="text-align:right">${ptsCell}</td>
      `;
      tbody.appendChild(tr);
    }

    tbody.querySelectorAll(".q-link-btn").forEach((btn) => {
      btn.addEventListener("click", () => navigateToQuestion(Number(btn.dataset.qid)));
    });

    const pct = Math.min(100, Math.round(totalEarned));
    document.getElementById("total-score-text").textContent = `${fmtPts(totalEarned)} / 100`;
    const bar = document.getElementById("total-progress-bar");
    bar.style.width = `${Math.max(pct, totalEarned > 0 ? 4 : 0)}%`;
    bar.textContent = `${pct}%`;
  }

  // =========================================================================
  // Question Rendering & Inputs
  // =========================================================================
  function getQuestion(qid) {
    return QUESTIONS.find((x) => x.id === qid);
  }

  function buildInputsHtml(q) {
    const saved = state.answers[q.id] || {};
    if (q.type === "reference") {
      return `
        <div class="subq-block">
          <button type="button" class="btn btn-primary" id="q1-open-ref-btn">Open Reference Workspace</button>
          <a href="../reference-site/index.html" target="_blank" rel="noopener" class="btn btn-outline" style="text-decoration:none; margin-left:8px">Open Full Page in New Tab ↗</a>
        </div>
      `;
    }

    if (q.type === "multi_radio") {
      return q.subquestions.map((sq) => {
        const cur = saved[sq.id] || "";
        const opts = sq.options.map((opt) => `
          <label class="choice-label">
            <input type="radio" name="sq_${sq.id}" value="${opt}" ${cur === opt ? "checked" : ""} />
            <span>${opt}</span>
          </label>
        `).join("");
        return `<div class="subq-block"><div class="subq-title">${sq.prompt}</div>${opts}</div>`;
      }).join("");
    }

    if (q.type === "multi_numeric") {
      return q.fields.map((f) => {
        const cur = saved[f.id] !== undefined ? saved[f.id] : "";
        return `
          <div class="subq-block num-row">
            <label for="num_${f.id}" class="subq-title" style="margin:0">${f.label}</label>
            <input type="text" id="num_${f.id}" data-fid="${f.id}" value="${cur}" placeholder="Enter numeric value..." />
          </div>
        `;
      }).join("");
    }

    if (q.type === "matching") {
      return `<div class="subq-block" style="padding:4px 10px">` + q.items.map((it) => {
        const cur = saved[it.id] || "";
        const opts = `<option value="">-- Select choice --</option>` + q.choices.map((c) =>
          `<option value="${c.value}" ${cur === c.value ? "selected" : ""}>${c.label}</option>`
        ).join("");
        return `
          <div class="match-row">
            <select data-mid="${it.id}">${opts}</select>
            <div>${it.text}</div>
          </div>
        `;
      }).join("") + `</div>`;
    }

    if (q.type === "checkbox") {
      const curArr = Array.isArray(saved.checked) ? saved.checked : [];
      return `<div class="subq-block">` + q.options.map((o) => `
        <label class="choice-label">
          <input type="checkbox" data-cid="${o.id}" ${curArr.includes(o.id) ? "checked" : ""} />
          <span>${o.text}</span>
        </label>
      `).join("") + `</div>`;
    }

    if (q.type === "composite") {
      return q.parts.map((pt) => {
        if (pt.kind === "checkbox") {
          const curArr = Array.isArray(saved[pt.id]) ? saved[pt.id] : [];
          const opts = pt.options.map((o) => `
            <label class="choice-label">
              <input type="checkbox" data-part="${pt.id}" data-cid="${o.id}" ${curArr.includes(o.id) ? "checked" : ""} />
              <span>${o.text}</span>
            </label>
          `).join("");
          return `<div class="subq-block"><div class="subq-title">${pt.prompt}</div>${opts}</div>`;
        }
        const cur = saved[pt.id] || "";
        const opts = pt.options.map((o) => `
          <label class="choice-label">
            <input type="radio" name="comp_${pt.id}" value="${o.id}" ${cur === o.id ? "checked" : ""} />
            <span>${o.text}</span>
          </label>
        `).join("");
        return `<div class="subq-block"><div class="subq-title">${pt.prompt}</div>${opts}</div>`;
      }).join("");
    }

    if (q.type === "coding") {
      const dlLinks = [
        `<a href="${q.notebookPath}" download class="btn btn-outline btn-sm" style="text-decoration:none">⬇ Download Workbook.ipynb</a>`,
        ...q.csvPaths.map((p) => `<a href="${p}" download class="btn btn-outline btn-sm" style="text-decoration:none">⬇ ${p.split("/").pop()}</a>`)
      ].join(" ");
      const cellsHtml = q.starterCells.map((cell) => {
        const val = saved[cell.id] !== undefined ? saved[cell.id] : cell.code;
        return `
          <div class="code-cell-card">
            <div class="code-cell-head"><span>${cell.title}</span><span>Python 3</span></div>
            <textarea class="code-editor" data-cellid="${cell.id}" spellcheck="false">${val}</textarea>
          </div>
        `;
      }).join("");
      return `
        <div style="margin-bottom:12px; display:flex; gap:8px; flex-wrap:wrap; align-items:center">
          ${dlLinks}
          <span style="font-size:12.5px; color:#6c757d">Write your solution directly below (or in JupyterLab and paste into the <code>#grade</code> cells).</span>
        </div>
        <div class="code-cell-card">
          <div class="code-cell-head"><span>Read-only Setup Cell (pre-executed before #grade)</span><span>Setup</span></div>
          <div class="code-readonly">${q.readonlySetup}</div>
        </div>
        ${cellsHtml}
      `;
    }
    return "";
  }

  function collectCurrentAnswers(q) {
    const container = document.getElementById("q-inputs");
    if (q.type === "reference") return {};
    if (q.type === "multi_radio") {
      const out = {};
      for (const sq of q.subquestions) {
        const el = container.querySelector(`input[name="sq_${sq.id}"]:checked`);
        if (el) out[sq.id] = el.value;
      }
      return out;
    }
    if (q.type === "multi_numeric") {
      const out = {};
      container.querySelectorAll("input[data-fid]").forEach((inp) => {
        out[inp.dataset.fid] = inp.value.trim();
      });
      return out;
    }
    if (q.type === "matching") {
      const out = {};
      container.querySelectorAll("select[data-mid]").forEach((sel) => {
        out[sel.dataset.mid] = sel.value;
      });
      return out;
    }
    if (q.type === "checkbox") {
      const checked = [];
      container.querySelectorAll("input[type='checkbox'][data-cid]:checked").forEach((cb) => {
        checked.push(cb.dataset.cid);
      });
      return { checked };
    }
    if (q.type === "composite") {
      const out = {};
      for (const pt of q.parts) {
        if (pt.kind === "checkbox") {
          const arr = [];
          container.querySelectorAll(`input[data-part="${pt.id}"]:checked`).forEach((cb) => arr.push(cb.dataset.cid));
          out[pt.id] = arr;
        } else {
          const r = container.querySelector(`input[name="comp_${pt.id}"]:checked`);
          if (r) out[pt.id] = r.value;
        }
      }
      return out;
    }
    if (q.type === "coding") {
      const out = {};
      container.querySelectorAll(".code-editor").forEach((ta) => {
        out[ta.dataset.cellid] = ta.value;
      });
      return out;
    }
    return {};
  }

  // =========================================================================
  // Grading Logic (Client-side + Optional Live Python Server for Q3/Q17)
  // =========================================================================
  function gradeCheckboxSet(selectedArr, correctArr, totalChoices, maxPts) {
    const sel = new Set(selectedArr || []);
    const cor = new Set(correctArr);
    let rightChoices = 0;
    for (const opt of ["A", "B", "C", "D", "E", "F"].slice(0, totalChoices)) {
      if (sel.has(opt) === cor.has(opt)) rightChoices += 1;
    }
    if (sel.size === 0) return 0;
    if (rightChoices === totalChoices) return maxPts;
    // PrairieLearn net-correct style partial credit
    const frac = Math.max(0, (2 * rightChoices - totalChoices) / totalChoices);
    return Math.round(maxPts * frac * 100) / 100;
  }

  async function gradeQuestion(q) {
    const ans = collectCurrentAnswers(q);
    state.answers[q.id] = ans;
    let earned = 0;
    let messages = [];

    if (q.type === "multi_radio") {
      for (const sq of q.subquestions) {
        const ok = ans[sq.id] === sq.answer;
        if (ok) earned += sq.points;
        messages.push(`${ok ? "✅" : "❌"} <strong>${sq.id === "best" ? "(a)" : "(b)"}</strong>: ${ans[sq.id] ? `You selected <code>${ans[sq.id]}</code>` : "No option selected"} ${ok ? `(+${sq.points} pts)` : "(0 pts)"}`);
      }
    } else if (q.type === "multi_numeric") {
      for (const f of q.fields) {
        const raw = ans[f.id];
        const v = Number(raw);
        const ok = raw !== "" && !Number.isNaN(v) && Math.abs(v - f.answer) <= f.tol;
        if (ok) earned += f.points;
        messages.push(`${ok ? "✅" : "❌"} <strong>${f.id}</strong>: ${raw === "" ? "Blank" : `<code>${raw}</code>`} ${ok ? `matches target (+${f.points} pts)` : "(incorrect — check sign / rounding)"}`);
      }
    } else if (q.type === "matching") {
      const perItem = q.points / q.items.length;
      for (const it of q.items) {
        const ok = ans[it.id] === it.answer;
        if (ok) earned += perItem;
        messages.push(`${ok ? "✅" : "❌"} ${it.text.slice(0, 48)}... → ${ans[it.id] ? `<code>${ans[it.id]}</code>` : "unselected"}`);
      }
      earned = Math.round(earned * 100) / 100;
    } else if (q.type === "checkbox") {
      earned = gradeCheckboxSet(ans.checked, q.answers, q.options.length, q.points);
      messages.push(`Selected: <code>${(ans.checked && ans.checked.length) ? ans.checked.join(", ") : "None"}</code> → <strong>${fmtPts(earned)} / ${q.points} pts</strong>`);
    } else if (q.type === "composite") {
      for (const pt of q.parts) {
        if (pt.kind === "checkbox") {
          const pScore = gradeCheckboxSet(ans[pt.id], pt.answers, pt.options.length, pt.points);
          earned += pScore;
          messages.push(`${pScore === pt.points ? "✅" : pScore > 0 ? "🟦" : "❌"} Part (a): <strong>${fmtPts(pScore)} / ${pt.points} pts</strong>`);
        } else {
          const ok = ans[pt.id] === pt.answer;
          if (ok) earned += pt.points;
          messages.push(`${ok ? "✅" : "❌"} Part (b): <strong>${ok ? pt.points : 0} / ${pt.points} pts</strong>`);
        }
      }
    } else if (q.type === "coding") {
      if (liveBackendAvailable) {
        try {
          const resp = await fetch("/api/grade", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ codingId: q.codingId, cells: ans })
          });
          if (resp.ok) {
            const data = await resp.json();
            earned = data.earned;
            messages = data.messages;
          } else {
            throw new Error("Backend error");
          }
        } catch (_) {
          liveBackendAvailable = false;
        }
      }
      if (!liveBackendAvailable) {
        const combined = q.starterCells.map((c) => ans[c.id] || "").join("\n");
        for (const chk of q.rubricChecks) {
          const passMust = chk.mustMatch ? chk.mustMatch.test(combined) : true;
          const passNot = chk.mustNotMatch ? !chk.mustNotMatch.test(combined) : true;
          const ok = passMust && passNot;
          if (ok) earned += chk.pts;
          messages.push(`${ok ? "✅" : "❌"} [${ok ? chk.pts : 0}/${chk.pts}] ${chk.label}`);
        }
        earned = Math.round(earned * 100) / 100;
        messages.unshift(`<em>Static Rubric Check (run <code>python3 mock-final-exam/serve.py</code> locally for live PyTorch/sklearn execution):</em>`);
      }
    }

    state.results[q.id] = { earned, messages };
    saveState();
    renderFeedback(q);
    updateSidebar(q);
  }

  function renderFeedback(q) {
    const fb = document.getElementById("q-feedback");
    const r = state.results[q.id];
    if (!r || q.points === 0) {
      fb.hidden = true;
      return;
    }
    fb.hidden = false;
    fb.className = "q-feedback " + (r.earned >= q.points - 1e-6 ? "ok" : r.earned > 0 ? "partial" : "bad");
    fb.innerHTML = `
      <div style="font-weight:700; margin-bottom:6px">Score: ${fmtPts(r.earned)} / ${q.points} points</div>
      <ul style="margin:0; padding-left:20px">${r.messages.map((m) => `<li>${m}</li>`).join("")}</ul>
    `;
  }

  function updateSidebar(q) {
    const r = state.results[q.id];
    document.getElementById("sb-status").outerHTML = statusBadgeHtml(q).replace('class="badge', 'id="sb-status" class="badge');
    document.getElementById("sb-points").textContent = q.points === 0 ? "—" : `${r ? fmtPts(r.earned) : 0} / ${q.points}`;
    document.getElementById("sb-week").textContent = q.week;
  }

  // =========================================================================
  // View Navigation
  // =========================================================================
  function showOverview() {
    currentQId = null;
    window.location.hash = "#overview";
    document.getElementById("overview-view").hidden = false;
    document.getElementById("question-view").hidden = true;
    renderOverview();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateToQuestion(qid) {
    const q = getQuestion(qid);
    if (!q) return showOverview();
    currentQId = qid;
    window.location.hash = `#q${qid}`;

    document.getElementById("overview-view").hidden = true;
    document.getElementById("question-view").hidden = false;

    document.getElementById("q-header-title").textContent = `Question ${q.id} · ${q.section}`;
    document.getElementById("q-header-pts").textContent = q.points === 0 ? "Reference" : `${q.points} points`;

    const promptEl = document.getElementById("q-prompt");
    promptEl.innerHTML = q.promptHtml;
    renderMathInHtml(promptEl);

    const inputsEl = document.getElementById("q-inputs");
    inputsEl.innerHTML = buildInputsHtml(q);
    renderMathInHtml(inputsEl);

    // Tab support in code editors + auto-save on change
    inputsEl.querySelectorAll(".code-editor").forEach((ta) => {
      ta.addEventListener("keydown", (e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          const start = ta.selectionStart;
          const end = ta.selectionEnd;
          ta.value = ta.value.slice(0, start) + "    " + ta.value.slice(end);
          ta.selectionStart = ta.selectionEnd = start + 4;
        }
      });
      ta.addEventListener("input", () => {
        state.answers[q.id] = collectCurrentAnswers(q);
        saveState();
      });
    });
    inputsEl.addEventListener("change", () => {
      state.answers[q.id] = collectCurrentAnswers(q);
      saveState();
    });

    const q1Btn = document.getElementById("q1-open-ref-btn");
    if (q1Btn) q1Btn.addEventListener("click", openRefModal);

    // Cheat sheet pointer button
    const qCsBtn = document.getElementById("open-q-cs-btn");
    const csMap = CHEAT_SHEET_MAP[q.id] || { page: 1, box: "A1", note: "查看 4 页 Cheat Sheet" };
    if (qCsBtn) {
      qCsBtn.textContent = `📋 对照 Cheat Sheet (第${csMap.page}页 · ${csMap.box})`;
      qCsBtn.title = csMap.note;
      qCsBtn.onclick = () => openCheatSheetModal(csMap.page, `本题 Q${q.id} 定位：${csMap.note}`);
    }

    // Study panels
    const zhPanel = document.getElementById("zh-panel");
    const conceptPanel = document.getElementById("concept-panel");
    const solPanel = document.getElementById("sol-panel");
    zhPanel.innerHTML = q.zhHtml;
    conceptPanel.innerHTML = q.conceptHtml;
    solPanel.innerHTML = q.solutionHtml;
    renderMathInHtml(zhPanel);
    renderMathInHtml(conceptPanel);
    renderMathInHtml(solPanel);

    zhPanel.hidden = !state.globalZh;
    conceptPanel.hidden = true;
    solPanel.hidden = true;

    document.getElementById("q-actions").hidden = q.points === 0;
    renderFeedback(q);
    updateSidebar(q);

    // Scratch notes
    const notesEl = document.getElementById("scratch-notes");
    notesEl.value = state.notes[q.id] || "";
    notesEl.oninput = () => {
      state.notes[q.id] = notesEl.value;
      saveState();
    };

    document.getElementById("prev-q-btn").disabled = q.id <= 1;
    document.getElementById("next-q-btn").disabled = q.id >= QUESTIONS.length;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Toolbar & Nav Listeners
  document.getElementById("toggle-zh-btn").addEventListener("click", () => {
    const el = document.getElementById("zh-panel");
    el.hidden = !el.hidden;
  });
  document.getElementById("toggle-concept-btn").addEventListener("click", () => {
    const el = document.getElementById("concept-panel");
    el.hidden = !el.hidden;
  });
  document.getElementById("toggle-sol-btn").addEventListener("click", () => {
    const el = document.getElementById("sol-panel");
    el.hidden = !el.hidden;
  });

  const globalZhToggle = document.getElementById("global-zh-toggle");
  globalZhToggle.checked = !!state.globalZh;
  globalZhToggle.addEventListener("change", () => {
    state.globalZh = globalZhToggle.checked;
    saveState();
    if (currentQId) document.getElementById("zh-panel").hidden = !state.globalZh;
  });

  document.getElementById("save-grade-btn").addEventListener("click", () => {
    const q = getQuestion(currentQId);
    if (q) gradeQuestion(q);
  });

  document.getElementById("clear-q-btn").addEventListener("click", () => {
    if (!currentQId) return;
    delete state.answers[currentQId];
    delete state.results[currentQId];
    saveState();
    navigateToQuestion(currentQId);
  });

  document.getElementById("reset-all-btn").addEventListener("click", () => {
    if (!confirm("Clear all saved answers and scores across all 17 questions?")) return;
    state.answers = {};
    state.results = {};
    saveState();
    if (currentQId) navigateToQuestion(currentQId);
    else renderOverview();
  });

  document.getElementById("prev-q-btn").addEventListener("click", () => {
    if (currentQId > 1) navigateToQuestion(currentQId - 1);
  });
  document.getElementById("next-q-btn").addEventListener("click", () => {
    if (currentQId < QUESTIONS.length) navigateToQuestion(currentQId + 1);
  });
  document.getElementById("back-overview-btn").addEventListener("click", showOverview);
  document.getElementById("nav-overview-btn").addEventListener("click", showOverview);
  document.getElementById("nav-home").addEventListener("click", showOverview);

  window.addEventListener("hashchange", () => {
    const h = window.location.hash;
    const m = h.match(/^#q(\d+)$/);
    if (m) {
      const id = Number(m[1]);
      if (id !== currentQId) navigateToQuestion(id);
    } else if (currentQId !== null) {
      showOverview();
    }
  });

  // Detect optional local Python grading server
  fetch("/api/ping", { method: "GET" })
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => {
      if (d && d.ok) {
        liveBackendAvailable = true;
        const badge = document.getElementById("backend-badge");
        badge.textContent = "Live Python Grader Active";
        badge.classList.add("live");
      }
    })
    .catch(() => {});

  // Boot
  checkAuth();
  updateTimerUI();
  startTimerLoop();
  const initMatch = window.location.hash.match(/^#q(\d+)$/);
  if (initMatch) navigateToQuestion(Number(initMatch[1]));
  else showOverview();
})();
