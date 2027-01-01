(function () {
  "use strict";

  const QUESTIONS = window.QUESTION_BANK || [];
  const STORAGE_KEY = "py_qbank_state_v1";

  const TYPE_META = {
    FIX: {
      label: "FIX — اكتشف وصحح الأخطاء",
      instruction: "اكتشف الأخطاء وصححها (رقم السطر، نوع الخطأ، والسطر بعد التصحيح) للوصول للناتج المتوقع:"
    },
    COMPLETE: {
      label: "COMPLETE — أكمل الكود",
      instruction: "اكتب ما يحل محل ______ (سطراً كاملاً أو جزءاً من سطر) مع مراعاة الإزاحة:"
    },
    CHANGE: {
      label: "CHANGE — عدّل سطراً واحداً",
      instruction: "عدّل سطراً واحداً فقط في الكود للحصول على الناتج المطلوب بدلاً من الناتج الحالي:"
    },
    ORDER: {
      label: "ORDER — رتّب الأسطر",
      instruction: "رتّب حروف الأسطر التالية بالترتيب الصحيح بحيث يطبع البرنامج الناتج المطلوب (الإزاحة صحيحة كما هي):"
    },
    MCQ: {
      label: "MCQ — اختيار من متعدد",
      instruction: "اختر إجابة واحدة صحيحة (الرمز | في الاختيارات يعني سطراً جديداً في الناتج):"
    }
  };

  // Persistent state
  let saved = loadState();

  // Ephemeral UI state (answers are ALWAYS hidden by default!)
  const ui = {
    part: "all",
    type: "all",
    topic: "all",
    status: "all",
    search: "",
    shuffled: false,
    shuffledOrder: [],
    viewMode: saved.viewMode || "focus", // 'focus' | 'list'
    currentIndex: 0,
    revealedIds: new Set(),
    selectedMcq: {} // qId -> 'A' | 'B' | 'C' | 'D'
  };

  // DOM refs
  const els = {
    progressCount: document.getElementById("progressCount"),
    progressBarFill: document.getElementById("progressBarFill"),
    viewModeBtn: document.getElementById("viewModeBtn"),
    viewModeIcon: document.getElementById("viewModeIcon"),
    viewModeText: document.getElementById("viewModeText"),
    gridModalBtn: document.getElementById("gridModalBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    sidebar: document.getElementById("sidebar"),
    mobileFilterBtn: document.getElementById("mobileFilterBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    partFilters: document.getElementById("partFilters"),
    typeFilters: document.getElementById("typeFilters"),
    topicFilters: document.getElementById("topicFilters"),
    statusFilters: document.getElementById("statusFilters"),
    shuffleBtn: document.getElementById("shuffleBtn"),
    clearProgressBtn: document.getElementById("clearProgressBtn"),
    filterSummary: document.getElementById("filterSummary"),
    shortcutHint: document.getElementById("shortcutHint"),
    focusStage: document.getElementById("focusStage"),
    focusCardContainer: document.getElementById("focusCardContainer"),
    focusNav: document.getElementById("focusNav"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    focusCounterText: document.getElementById("focusCounterText"),
    listStage: document.getElementById("listStage"),
    emptyState: document.getElementById("emptyState"),
    gridModal: document.getElementById("gridModal"),
    gridModalBackdrop: document.getElementById("gridModalBackdrop"),
    closeGridModalBtn: document.getElementById("closeGridModalBtn"),
    gridTotalCount: document.getElementById("gridTotalCount"),
    questionGrid: document.getElementById("questionGrid")
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          solved: parsed.solved || {},
          flagged: parsed.flagged || {},
          theme: parsed.theme || "light",
          viewMode: parsed.viewMode || "focus"
        };
      }
    } catch (e) {}
    return { solved: {}, flagged: {}, theme: "light", viewMode: "focus" };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch (e) {}
  }

  function applyTheme() {
    if (saved.theme === "dark") {
      document.body.classList.add("dark");
      els.themeToggleBtn.textContent = "☀️";
    } else {
      document.body.classList.remove("dark");
      els.themeToggleBtn.textContent = "🌙";
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Lightweight Python syntax highlighter
  function highlightPythonLine(line) {
    // Handle placeholder ______ first by splitting around it
    const parts = line.split(/(__________)/g);
    return parts
      .map((part) => {
        if (part === "__________") {
          return '<span class="blank-token">__________</span>';
        }
        return tokenizePythonSegment(part);
      })
      .join("");
  }

  function tokenizePythonSegment(text) {
    const tokenRe = /(#.*$)|([rfbRFB]?"(?:\\.|[^"\\])*"|[rfbRFB]?'(?:\\.|[^'\\])*')|\b(if|elif|else|while|for|in|and|or|not|break|continue|pass|True|False|None|def|return|print|input|int|float|str|bool|len|range|round|type|sum|min|max|sorted|enumerate|zip)\b|\b(\d+(?:\.\d+)?)\b/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = tokenRe.exec(text)) !== null) {
      if (m.index > last) {
        out += escapeHtml(text.slice(last, m.index));
      }
      if (m[1]) {
        out += `<span class="tok-com">${escapeHtml(m[1])}</span>`;
      } else if (m[2]) {
        out += `<span class="tok-str">${escapeHtml(m[2])}</span>`;
      } else if (m[3]) {
        const kw = m[3];
        const isBuiltin = /^(print|input|int|float|str|bool|len|range|round|type|sum|min|max|sorted|enumerate|zip)$/.test(kw);
        out += `<span class="${isBuiltin ? "tok-fn" : "tok-kw"}">${escapeHtml(kw)}</span>`;
      } else if (m[4]) {
        out += `<span class="tok-num">${escapeHtml(m[4])}</span>`;
      }
      last = tokenRe.lastIndex;
    }
    if (last < text.length) {
      out += escapeHtml(text.slice(last));
    }
    return out;
  }

  function renderCodeBlock(code, showLineNumbers = true) {
    if (!code) return "";
    const lines = code.split("\n");
    const rows = lines
      .map((line, idx) => {
        const lnumHtml = showLineNumbers
          ? `<td class="code-lnum">${idx + 1}</td>`
          : "";
        return `<tr>${lnumHtml}<td class="code-line">${highlightPythonLine(line)}</td></tr>`;
      })
      .join("");
    return `<div class="code-box"><table class="code-table">${rows}</table></div>`;
  }

  function getFilteredQuestions() {
    let list = QUESTIONS.filter((q) => {
      if (ui.part !== "all" && String(q.part) !== ui.part) return false;
      if (ui.type !== "all" && q.type !== ui.type) return false;
      if (ui.topic !== "all" && q.topic !== ui.topic) return false;

      const isSolved = Boolean(saved.solved[q.id]);
      const isFlagged = Boolean(saved.flagged[q.id]);
      if (ui.status === "solved" && !isSolved) return false;
      if (ui.status === "flagged" && !isFlagged) return false;
      if (ui.status === "unsolved" && isSolved) return false;

      if (ui.search.trim() !== "") {
        const term = ui.search.trim().toLowerCase();
        const qNumMatch = term.replace(/^q/, "");
        if (/^\d+$/.test(qNumMatch) && String(q.id) === qNumMatch) {
          return true;
        }
        const hay = [
          `q${q.id}`,
          q.topicLabel || "",
          q.prompt || "",
          q.code || "",
          q.question_en || "",
          q.question_ar || "",
          q.lines ? q.lines.join(" ") : "",
          q.options ? Object.values(q.options).join(" ") : ""
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(term)) return false;
      }

      return true;
    });

    if (ui.shuffled && ui.shuffledOrder.length === QUESTIONS.length) {
      const rank = new Map(ui.shuffledOrder.map((id, i) => [id, i]));
      list = [...list].sort((a, b) => rank.get(a.id) - rank.get(b.id));
    }

    return list;
  }

  function renderQuestionCard(q) {
    const isRevealed = ui.revealedIds.has(q.id);
    const isSolved = Boolean(saved.solved[q.id]);
    const isFlagged = Boolean(saved.flagged[q.id]);
    const meta = TYPE_META[q.type];

    const errorBadge =
      q.type === "FIX" && q.errorsCount
        ? `<span class="error-count-pill">${q.errorsCount === 1 ? "خطأ واحد (1 error)" : `${q.errorsCount} أخطاء (${q.errorsCount} errors)`}</span>`
        : "";

    const statusTags = `
      ${isSolved ? '<span class="status-tag solved">فهمتها ✓</span>' : ""}
      ${isFlagged ? '<span class="status-tag flagged">للمراجعة ⚑</span>' : ""}
    `;

    let bodyHtml = `<div class="q-instruction">${meta.instruction}</div>`;

    // Prompt
    if (q.type === "MCQ") {
      bodyHtml += `
        <div class="q-prompt-box">
          <div class="q-en">${escapeHtml(q.question_en)}</div>
          <div class="q-ar">${escapeHtml(q.question_ar)}</div>
        </div>
      `;
    } else if (q.prompt) {
      bodyHtml += `
        <div class="q-prompt-box">
          <div class="q-en">${escapeHtml(q.prompt)}</div>
        </div>
      `;
    }

    // Code or Order lines
    if (q.type === "ORDER") {
      const linesHtml = q.lines
        .map((line) => {
          const letter = line.slice(0, 2);
          const rest = line.slice(2);
          return `<div class="order-line-item"><span class="order-letter">${escapeHtml(letter)}</span>${highlightPythonLine(rest)}</div>`;
        })
        .join("");
      bodyHtml += `<div class="order-lines">${linesHtml}</div>`;
    } else if (q.code) {
      const showNums = q.type === "FIX" || q.type === "CHANGE";
      bodyHtml += renderCodeBlock(q.code, showNums);
    }

    // Expected / Current outputs (Part 1)
    if (q.part === 1) {
      if (q.type === "CHANGE") {
        bodyHtml += `
          <div class="outputs-grid">
            <div class="output-panel current">
              <div class="output-title">Current output (الناتج الحالي)</div>
              <pre class="output-pre">${escapeHtml(q.current)}</pre>
            </div>
            <div class="output-panel">
              <div class="output-title">Required output (الناتج المطلوب)</div>
              <pre class="output-pre">${escapeHtml(q.expected)}</pre>
            </div>
          </div>
        `;
      } else {
        bodyHtml += `
          <div class="outputs-grid">
            <div class="output-panel">
              <div class="output-title">Expected output (الناتج المتوقع)</div>
              <pre class="output-pre">${escapeHtml(q.expected)}</pre>
            </div>
          </div>
        `;
      }
    }

    // MCQ Options
    if (q.type === "MCQ") {
      const chosen = ui.selectedMcq[q.id];
      const optsHtml = ["A", "B", "C", "D"]
        .map((key) => {
          let cls = "mcq-option";
          if (!isRevealed && chosen === key) cls += " selected";
          if (isRevealed) {
            if (key === q.correct) cls += " correct-reveal";
            else if (chosen === key && chosen !== q.correct) cls += " wrong-reveal";
          }
          return `
            <button type="button" class="${cls}" data-action="select-mcq" data-qid="${q.id}" data-opt="${key}">
              <span class="opt-key">${key}</span>
              <span class="opt-text">${escapeHtml(q.options[key])}</span>
            </button>
          `;
        })
        .join("");
      bodyHtml += `<div class="mcq-options">${optsHtml}</div>`;
    }

    // Reveal Button + Self-Assessment
    bodyHtml += `
      <div class="reveal-bar">
        <button type="button" class="btn ${isRevealed ? "btn-secondary" : "btn-primary"} btn-reveal" data-action="toggle-reveal" data-qid="${q.id}">
          ${isRevealed ? "🙈 إخفاء الحل" : "👁️ إظهار الحل والشرح"}
        </button>
        ${
          isRevealed
            ? `<div class="self-assess-btns">
                <button type="button" class="btn btn-mark-solved ${isSolved ? "active" : ""}" data-action="toggle-solved" data-qid="${q.id}">
                  ${isSolved ? "✓ تم الفهم" : "✓ حليتها صح / فهمتها"}
                </button>
                <button type="button" class="btn btn-mark-flag ${isFlagged ? "active" : ""}" data-action="toggle-flag" data-qid="${q.id}">
                  ${isFlagged ? "⚑ في قائمة المراجعة" : "⚑ علّمها للمراجعة"}
                </button>
              </div>`
            : ""
        }
      </div>
    `;

    // Answer Box (ONLY rendered when isRevealed === true)
    if (isRevealed) {
      bodyHtml += renderAnswerBox(q);
    }

    return `
      <article class="q-card" data-qid="${q.id}">
        <div class="q-header">
          <div class="q-badges">
            <span class="q-num">Q${q.id}</span>
            <span class="type-pill type-${q.type}">${meta.label}</span>
            <span class="topic-pill">${escapeHtml(q.topicLabel)}</span>
            ${errorBadge}
          </div>
          <div class="q-status-icons">${statusTags}</div>
        </div>
        ${bodyHtml}
      </article>
    `;
  }

  function renderAnswerBox(q) {
    let inner = "";
    if (q.type === "MCQ") {
      inner += `<div class="answer-main">Correct Answer: <strong>${q.correct}) ${escapeHtml(q.options[q.correct])}</strong></div>`;
      inner += `<p class="explanation-ar"><strong>الشرح:</strong> ${escapeHtml(q.explanation_ar)}</p>`;
      inner += `<p class="explanation-en">${escapeHtml(q.explanation_en)}</p>`;
    } else if (q.type === "FIX") {
      const detailsHtml = (q.answer.details || [])
        .map(
          (d) => `
          <div class="fix-detail-item">
            <div class="fix-detail-meta">
              <span class="fix-line-tag">Line ${d.line}</span>
              <span class="fix-type-tag">${escapeHtml(d.errorType)}</span>
            </div>
            <code>${escapeHtml(d.fixed)}</code>
          </div>
        `
        )
        .join("");
      inner += detailsHtml;
      inner += `<p class="explanation-ar"><strong>الشرح:</strong> ${escapeHtml(q.answer.explanation_ar)}</p>`;
      inner += `<p class="explanation-en">${escapeHtml(q.answer.explanation_en)}</p>`;
    } else if (q.type === "ORDER") {
      inner += `<div class="answer-main">Correct Order: <strong>${escapeHtml(q.answer.summary)}</strong></div>`;
      if (q.answer.assembled) {
        inner += renderCodeBlock(q.answer.assembled, false);
      }
      inner += `<p class="explanation-ar"><strong>الشرح:</strong> ${escapeHtml(q.answer.explanation_ar)}</p>`;
      inner += `<p class="explanation-en">${escapeHtml(q.answer.explanation_en)}</p>`;
    } else {
      // COMPLETE or CHANGE
      inner += `<div class="answer-main">${escapeHtml(q.answer.summary)}</div>`;
      inner += `<p class="explanation-ar"><strong>الشرح:</strong> ${escapeHtml(q.answer.explanation_ar)}</p>`;
      inner += `<p class="explanation-en">${escapeHtml(q.answer.explanation_en)}</p>`;
    }

    return `
      <div class="answer-box">
        <div class="answer-title">✅ الإجابة النموذجية والشرح</div>
        ${inner}
      </div>
    `;
  }

  function updateProgressUI() {
    const solvedCount = Object.keys(saved.solved).filter((k) => saved.solved[k]).length;
    els.progressCount.textContent = `${solvedCount} / ${QUESTIONS.length}`;
    const pct = Math.round((solvedCount / QUESTIONS.length) * 100);
    els.progressBarFill.style.width = `${pct}%`;
  }

  function render() {
    updateProgressUI();

    const filtered = getFilteredQuestions();
    els.filterSummary.textContent = `عرض ${filtered.length} سؤالاً من أصل ${QUESTIONS.length}`;

    if (ui.viewMode === "focus") {
      els.viewModeIcon.textContent = "📋";
      els.viewModeText.textContent = "عرض القائمة";
      els.shortcutHint.classList.remove("hidden");
    } else {
      els.viewModeIcon.textContent = "🎯";
      els.viewModeText.textContent = "عرض سؤال بسؤال";
      els.shortcutHint.classList.add("hidden");
    }

    if (filtered.length === 0) {
      els.focusStage.classList.add("hidden");
      els.listStage.classList.add("hidden");
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    if (ui.currentIndex >= filtered.length) {
      ui.currentIndex = Math.max(0, filtered.length - 1);
    }

    if (ui.viewMode === "focus") {
      els.focusStage.classList.remove("hidden");
      els.listStage.classList.add("hidden");
      const currentQ = filtered[ui.currentIndex];
      els.focusCardContainer.innerHTML = renderQuestionCard(currentQ);
      els.focusCounterText.textContent = `سؤال ${ui.currentIndex + 1} من ${filtered.length} (Q${currentQ.id})`;
      els.prevBtn.disabled = ui.currentIndex === 0;
      els.nextBtn.disabled = ui.currentIndex === filtered.length - 1;
    } else {
      els.focusStage.classList.add("hidden");
      els.listStage.classList.remove("hidden");
      els.listStage.innerHTML = filtered.map(renderQuestionCard).join("");
    }
  }

  function openGridModal() {
    const filtered = getFilteredQuestions();
    els.gridTotalCount.textContent = filtered.length;
    const currentQ = filtered[ui.currentIndex];
    els.questionGrid.innerHTML = filtered
      .map((q, idx) => {
        const cls = ["grid-item"];
        if (saved.solved[q.id]) cls.push("solved");
        else if (saved.flagged[q.id]) cls.push("flagged");
        if (currentQ && currentQ.id === q.id && ui.viewMode === "focus") cls.push("current");
        return `<button type="button" class="${cls.join(" ")}" data-grid-idx="${idx}">Q${q.id}</button>`;
      })
      .join("");
    els.gridModal.classList.remove("hidden");
  }

  function closeGridModal() {
    els.gridModal.classList.add("hidden");
  }

  function setActiveChip(container, attr, val) {
    container.querySelectorAll(".chip").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset[attr] === val);
    });
  }

  function resetAllFilters() {
    ui.part = "all";
    ui.type = "all";
    ui.topic = "all";
    ui.status = "all";
    ui.search = "";
    ui.currentIndex = 0;
    els.searchInput.value = "";
    els.clearSearchBtn.classList.add("hidden");
    setActiveChip(els.partFilters, "part", "all");
    setActiveChip(els.typeFilters, "type", "all");
    setActiveChip(els.topicFilters, "topic", "all");
    setActiveChip(els.statusFilters, "status", "all");
    render();
  }

  // Event delegation for question cards
  function handleStageClick(e) {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const action = target.dataset.action;
    const qid = Number(target.dataset.qid);

    if (action === "toggle-reveal") {
      if (ui.revealedIds.has(qid)) ui.revealedIds.delete(qid);
      else ui.revealedIds.add(qid);
      render();
    } else if (action === "select-mcq") {
      // Clicking an option only selects your mental choice; answer remains hidden until Reveal!
      if (!ui.revealedIds.has(qid)) {
        ui.selectedMcq[qid] = target.dataset.opt;
        render();
      }
    } else if (action === "toggle-solved") {
      if (saved.solved[qid]) delete saved.solved[qid];
      else {
        saved.solved[qid] = true;
        delete saved.flagged[qid];
      }
      saveState();
      render();
    } else if (action === "toggle-flag") {
      if (saved.flagged[qid]) delete saved.flagged[qid];
      else saved.flagged[qid] = true;
      saveState();
      render();
    }
  }

  els.focusCardContainer.addEventListener("click", handleStageClick);
  els.listStage.addEventListener("click", handleStageClick);

  // Filter click listeners
  els.partFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    ui.part = btn.dataset.part;
    ui.currentIndex = 0;
    setActiveChip(els.partFilters, "part", ui.part);
    render();
  });

  els.typeFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    ui.type = btn.dataset.type;
    ui.currentIndex = 0;
    setActiveChip(els.typeFilters, "type", ui.type);
    render();
  });

  els.topicFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    ui.topic = btn.dataset.topic;
    ui.currentIndex = 0;
    setActiveChip(els.topicFilters, "topic", ui.topic);
    render();
  });

  els.statusFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    ui.status = btn.dataset.status;
    ui.currentIndex = 0;
    setActiveChip(els.statusFilters, "status", ui.status);
    render();
  });

  // Search
  els.searchInput.addEventListener("input", (e) => {
    ui.search = e.target.value;
    ui.currentIndex = 0;
    els.clearSearchBtn.classList.toggle("hidden", ui.search.length === 0);
    render();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    ui.search = "";
    els.searchInput.value = "";
    els.clearSearchBtn.classList.add("hidden");
    ui.currentIndex = 0;
    render();
  });

  // Navigation
  els.prevBtn.addEventListener("click", () => {
    if (ui.currentIndex > 0) {
      ui.currentIndex--;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  els.nextBtn.addEventListener("click", () => {
    const filtered = getFilteredQuestions();
    if (ui.currentIndex < filtered.length - 1) {
      ui.currentIndex++;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // View mode toggle
  els.viewModeBtn.addEventListener("click", () => {
    ui.viewMode = ui.viewMode === "focus" ? "list" : "focus";
    saved.viewMode = ui.viewMode;
    saveState();
    render();
  });

  // Theme toggle
  els.themeToggleBtn.addEventListener("click", () => {
    saved.theme = saved.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  // Shuffle toggle
  els.shuffleBtn.addEventListener("click", () => {
    ui.shuffled = !ui.shuffled;
    if (ui.shuffled) {
      const ids = QUESTIONS.map((q) => q.id);
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
      ui.shuffledOrder = ids;
      els.shuffleBtn.classList.add("active");
      els.shuffleBtn.textContent = "🔀 الترتيب العشوائي مفعّل (إلغاء)";
    } else {
      ui.shuffledOrder = [];
      els.shuffleBtn.classList.remove("active");
      els.shuffleBtn.textContent = "🔀 ترتيب عشوائي للأسئلة";
    }
    ui.currentIndex = 0;
    render();
  });

  // Clear progress
  els.clearProgressBtn.addEventListener("click", () => {
    if (confirm("هل أنت متأكد من مسح كل علامات التقدم والمراجعة؟")) {
      saved.solved = {};
      saved.flagged = {};
      ui.revealedIds.clear();
      ui.selectedMcq = {};
      saveState();
      render();
    }
  });

  // Reset buttons
  els.resetFiltersBtn.addEventListener("click", resetAllFilters);
  els.emptyResetBtn.addEventListener("click", resetAllFilters);

  // Mobile sidebar toggle
  els.mobileFilterBtn.addEventListener("click", () => {
    els.sidebar.classList.toggle("open");
  });
  if (els.closeSidebarBtn) {
    els.closeSidebarBtn.addEventListener("click", () => {
      els.sidebar.classList.remove("open");
    });
  }
  els.sidebar.addEventListener("click", (e) => {
    if (window.innerWidth <= 960 && e.target.closest(".chip")) {
      els.sidebar.classList.remove("open");
    }
  });

  // Grid modal
  els.gridModalBtn.addEventListener("click", openGridModal);
  els.closeGridModalBtn.addEventListener("click", closeGridModal);
  els.gridModalBackdrop.addEventListener("click", closeGridModal);
  els.questionGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-grid-idx]");
    if (!btn) return;
    ui.currentIndex = Number(btn.dataset.gridIdx);
    ui.viewMode = "focus";
    saved.viewMode = "focus";
    saveState();
    closeGridModal();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Keyboard shortcuts in Focus Mode
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (!els.gridModal.classList.contains("hidden")) {
      if (e.key === "Escape") closeGridModal();
      return;
    }
    if (ui.viewMode !== "focus") return;

    const filtered = getFilteredQuestions();
    if (filtered.length === 0) return;

    if (e.code === "Space") {
      e.preventDefault();
      const qid = filtered[ui.currentIndex].id;
      if (ui.revealedIds.has(qid)) ui.revealedIds.delete(qid);
      else ui.revealedIds.add(qid);
      render();
    } else if (e.key === "ArrowLeft") {
      // RTL: Next is ArrowLeft
      if (ui.currentIndex < filtered.length - 1) {
        ui.currentIndex++;
        render();
      }
    } else if (e.key === "ArrowRight") {
      // RTL: Prev is ArrowRight
      if (ui.currentIndex > 0) {
        ui.currentIndex--;
        render();
      }
    }
  });

  applyTheme();
  render();
})();
