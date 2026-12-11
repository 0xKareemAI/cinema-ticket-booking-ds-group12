/* ============================================================================
 * Group 12 — Cinema & Event Ticket Booking System ("Cinema DS Quest")
 * File: hub/playgrounds-linear.js
 * Playgrounds 1..6:
 *   1. seats-2d  (Saif Ebrahim)    — 2D Seat Matrix (Hall::seats[5][6])
 *   2. sll       (Ziad Shouq DS)   — Singly Linked List (Movie Catalog)
 *   3. dll       (Ziad Hosny)      — Doubly Linked List (Movie Schedules)
 *   4. cll       (Abu Bakr)        — Circular Linked List (Repeating Schedules)
 *   5. stack     (Abdullah Mousa)  — BookingStack (LIFO History & Undo)
 *   6. queue     (Mohamed Al-Halisi)— WaitlistQueue (FIFO Sold-Out Waitlist)
 * Pure Vanilla JS + inline SVG, zero external CDNs.
 * ========================================================================== */
(function () {
  "use strict";

  const Hub = window.HubApp;
  if (!Hub || typeof Hub.registerPlayground !== "function") {
    console.error("[playgrounds-linear] window.HubApp is not initialized.");
    return;
  }

  // --------------------------------------------------------------------------
  // Scoped styles (uses Hub CSS custom properties with dark-mode fallbacks)
  // --------------------------------------------------------------------------
  function injectStyles() {
    if (document.getElementById("pg-linear-styles")) return;
    const style = document.createElement("style");
    style.id = "pg-linear-styles";
    style.textContent = `
      .pgl-wrap { display: grid; gap: 14px; }
      .pgl-mine-banner {
        display: flex; flex-wrap: wrap; justify-content: space-between;
        align-items: center; gap: 10px; padding: 10px 14px;
        background: rgba(52,211,153,0.12);
        border: 1px solid rgba(52,211,153,0.42);
        border-radius: 10px; font-size: 13px; font-weight: 700;
        color: var(--emerald, #34d399);
      }
      .pgl-stage {
        background: var(--card-2, #0c1324);
        border: 1px solid var(--border, rgba(148,163,184,0.22));
        border-radius: 12px; padding: 16px; display: grid; gap: 14px;
      }
      .pgl-controls {
        display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
      }
      .pgl-input {
        padding: 7px 10px; border-radius: 8px;
        border: 1px solid var(--border, rgba(148,163,184,0.25));
        background: var(--card, #121a2f); color: var(--text, #eef2ff);
        font-size: 13px; min-width: 90px;
      }
      .pgl-input.sm { width: 72px; min-width: 72px; }
      .pgl-btn {
        padding: 8px 13px; border-radius: 8px; border: 1px solid transparent;
        font-size: 13px; font-weight: 700; cursor: pointer;
        background: var(--accent, #38bdf8); color: #061224;
        transition: transform 0.12s ease, opacity 0.15s ease, filter 0.15s ease;
      }
      .pgl-btn:hover { filter: brightness(1.08); transform: translateY(-1px); }
      .pgl-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
      .pgl-btn.secondary {
        background: var(--card, #121a2f); color: var(--text, #eef2ff);
        border-color: var(--border, rgba(148,163,184,0.3));
      }
      .pgl-btn.success { background: var(--success, #34d399); color: #052014; }
      .pgl-btn.warn { background: var(--warn, #fbbf24); color: #241703; }
      .pgl-btn.danger { background: var(--danger, #f87171); color: #2a0606; }

      .pgl-narration {
        padding: 10px 14px; border-radius: 10px;
        background: rgba(56,189,248,0.09);
        border: 1px solid rgba(56,189,248,0.28);
        font-size: 13.5px; line-height: 1.55;
      }
      .pgl-narration.warn {
        background: rgba(251,191,36,0.12); border-color: rgba(251,191,36,0.4);
      }
      .pgl-narration.success {
        background: rgba(52,211,153,0.12); border-color: rgba(52,211,153,0.4);
      }
      .pgl-narration.danger {
        background: rgba(248,113,113,0.12); border-color: rgba(248,113,113,0.4);
      }

      /* 2D Seat Matrix */
      .pgl-seat-layout {
        display: grid; grid-template-columns: minmax(280px, 1.4fr) minmax(240px, 1fr);
        gap: 16px; align-items: start;
      }
      @media (max-width: 820px) {
        .pgl-seat-layout { grid-template-columns: 1fr; }
      }
      .pgl-screen-bar {
        text-align: center; padding: 6px; margin-bottom: 10px; border-radius: 6px;
        background: linear-gradient(90deg, transparent, rgba(56,189,248,0.35), transparent);
        font-size: 12px; font-weight: 700; letter-spacing: 1px; color: var(--accent, #38bdf8);
      }
      .pgl-seat-grid {
        display: grid; grid-template-columns: 32px repeat(6, minmax(42px, 1fr));
        gap: 6px; align-items: center; direction: ltr;
      }
      .pgl-grid-hdr {
        text-align: center; font-size: 12px; font-weight: 700;
        color: var(--muted, #a5b4d4); font-family: Consolas, monospace;
      }
      .pgl-seat-cell {
        height: 44px; border-radius: 8px; border: 1px solid rgba(52,211,153,0.45);
        background: rgba(52,211,153,0.13); color: var(--success, #34d399);
        font-family: Consolas, monospace; font-weight: 700; font-size: 13px;
        cursor: pointer; display: flex; flex-direction: column;
        align-items: center; justify-content: center; line-height: 1.1;
        transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease;
      }
      .pgl-seat-cell:hover { transform: scale(1.05); }
      .pgl-seat-cell.booked {
        background: rgba(248,113,113,0.18); border-color: rgba(248,113,113,0.55);
        color: var(--danger, #f87171);
      }
      .pgl-seat-cell.inspected {
        box-shadow: 0 0 0 2px var(--accent, #38bdf8);
      }
      .pgl-seat-sub { font-size: 10px; opacity: 0.78; font-weight: 500; }
      .pgl-inspector {
        background: var(--card, #121a2f); border: 1px solid var(--border, rgba(148,163,184,0.22));
        border-radius: 10px; padding: 14px; display: grid; gap: 8px; font-size: 13px;
      }
      .pgl-kv {
        display: flex; justify-content: space-between; gap: 8px;
        border-bottom: 1px dashed var(--border, rgba(148,163,184,0.18));
        padding-bottom: 5px;
      }
      .pgl-mono { font-family: Consolas, ui-monospace, monospace; direction: ltr; unicode-bidi: embed; }

      /* Linked List Chains (SLL, DLL, Queue) */
      .pgl-chain-scroll {
        overflow-x: auto; padding: 14px 10px;
        background: var(--card, #121a2f);
        border: 1px solid var(--border, rgba(148,163,184,0.2));
        border-radius: 10px; direction: ltr;
      }
      .pgl-chain {
        display: inline-flex; align-items: center; gap: 6px; min-height: 92px;
      }
      .pgl-ptr-tag {
        padding: 4px 9px; border-radius: 7px; font-family: Consolas, monospace;
        font-size: 12px; font-weight: 700;
        background: rgba(56,189,248,0.18); color: var(--accent, #38bdf8);
        border: 1px solid rgba(56,189,248,0.4); white-space: nowrap;
      }
      .pgl-ptr-tag.tail {
        background: rgba(251,191,36,0.16); color: var(--warn, #fbbf24);
        border-color: rgba(251,191,36,0.4);
      }
      .pgl-nullptr {
        padding: 6px 10px; border-radius: 8px; font-family: Consolas, monospace;
        font-size: 12px; font-weight: 700; color: var(--muted, #a5b4d4);
        border: 1px dashed var(--border, rgba(148,163,184,0.35));
      }
      .pgl-node {
        min-width: 148px; max-width: 178px; border-radius: 10px;
        background: var(--card2, #0f1628);
        border: 2px solid var(--border, rgba(148,163,184,0.3));
        overflow: hidden; transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        position: relative;
      }
      .pgl-node.visiting {
        border-color: var(--warn, #fbbf24);
        box-shadow: 0 0 0 3px rgba(251,191,36,0.25); transform: translateY(-3px);
      }
      .pgl-node.match {
        border-color: var(--success, #34d399);
        box-shadow: 0 0 0 3px rgba(52,211,153,0.28); transform: translateY(-4px);
      }
      .pgl-node.rewire {
        border-color: var(--accent, #38bdf8);
        box-shadow: 0 0 0 3px rgba(56,189,248,0.3);
      }
      .pgl-node.deleting {
        border-color: var(--danger, #f87171);
        background: rgba(248,113,113,0.14);
        box-shadow: 0 0 0 3px rgba(248,113,113,0.28);
      }
      .pgl-node-top {
        padding: 4px 8px; font-size: 11px; font-weight: 700;
        background: rgba(148,163,184,0.12); display: flex; justify-content: space-between;
        font-family: Consolas, monospace;
      }
      .pgl-node-body { padding: 7px 9px; font-size: 12px; display: grid; gap: 2px; }
      .pgl-node-ptrs {
        display: flex; justify-content: space-between; gap: 4px;
        padding: 4px 8px; font-size: 10px; font-family: Consolas, monospace;
        border-top: 1px solid var(--border, rgba(148,163,184,0.18));
        color: var(--muted, #a5b4d4);
      }
      .pgl-arrow {
        font-family: Consolas, monospace; font-weight: 900; font-size: 16px;
        color: var(--accent, #38bdf8); padding: 0 2px; user-select: none;
      }
      .pgl-arrow.rewire { color: var(--warn, #fbbf24); transform: scale(1.2); }

      /* Stack vertical view */
      .pgl-stack-stage {
        display: grid; grid-template-columns: minmax(260px, 1fr) minmax(220px, 1fr);
        gap: 16px; align-items: start;
      }
      @media (max-width: 760px) { .pgl-stack-stage { grid-template-columns: 1fr; } }
      .pgl-stack-well {
        background: var(--card, #121a2f);
        border: 2px solid var(--border, rgba(148,163,184,0.28));
        border-top: none; border-radius: 0 0 14px 14px;
        padding: 14px; min-height: 220px;
        display: flex; flex-direction: column; gap: 6px; align-items: center;
        direction: ltr;
      }
      .pgl-stack-item {
        width: 100%; max-width: 310px; padding: 9px 12px; border-radius: 10px;
        background: var(--card2, #0f1628);
        border: 2px solid var(--border, rgba(148,163,184,0.3));
        font-size: 12.5px; transition: all 0.2s ease;
      }
      .pgl-stack-item.top {
        border-color: var(--accent, #38bdf8);
        box-shadow: 0 0 0 3px rgba(56,189,248,0.2);
      }
      .pgl-stack-item.peek {
        border-color: var(--success, #34d399);
        box-shadow: 0 0 0 3px rgba(52,211,153,0.28);
      }
      .pgl-stack-item.popping {
        border-color: var(--danger, #f87171); opacity: 0.7; transform: translateY(-6px);
      }

      /* Decision & Code Cards */
      .pgl-bottom-grid {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 14px;
      }
      .pgl-card {
        background: var(--card2, #0f1628);
        border: 1px solid var(--border, rgba(148,163,184,0.22));
        border-radius: 12px; padding: 15px; display: grid; gap: 10px;
      }
      .pgl-card h4 {
        margin: 0; font-size: 15px; color: var(--accent, #38bdf8);
      }
      .pgl-code {
        margin: 0; padding: 12px; border-radius: 10px; overflow-x: auto;
        background: #070b16; color: #e2e8f0;
        border: 1px solid rgba(148,163,184,0.22);
        font-family: Consolas, ui-monospace, monospace; font-size: 12px;
        line-height: 1.5; direction: ltr; text-align: left;
      }
      .pgl-xp-row {
        display: flex; flex-wrap: wrap; justify-content: space-between;
        align-items: center; gap: 10px;
      }
      .pgl-svg-box {
        background: var(--card, #121a2f);
        border: 1px solid var(--border, rgba(148,163,184,0.22));
        border-radius: 12px; padding: 10px; display: flex; justify-content: center;
      }
    `;
    document.head.appendChild(style);
  }

  // --------------------------------------------------------------------------
  // Shared Helpers
  // --------------------------------------------------------------------------
  function t(ar, en) {
    return typeof Hub.t === "function" ? Hub.t(ar, en) : ar;
  }

  function esc(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function clearTimers(state) {
    if (!state || !state.timers) return;
    while (state.timers.length) {
      clearTimeout(state.timers.pop());
    }
  }

  function schedule(state, container, fn, delayMs) {
    const id = setTimeout(function () {
      if (!container.isConnected) return;
      fn();
    }, delayMs);
    state.timers.push(id);
    return id;
  }

  const understoodSet = {};

  function mountPlayground(meta, state, buildStageFn, whyCard, codeData) {
    injectStyles();

    return function render(container) {
      clearTimers(state);
      let lastRenderedLang = null;
      let lastRenderedMember = null;

      function rerender() {
        if (!container) return;
        const selected = typeof Hub.getSelectedMember === "function" ? Hub.getSelectedMember() : "";
        lastRenderedLang = Hub.lang;
        lastRenderedMember = selected;
        const isMine = selected === meta.ownerId;
        const isDone = (typeof Hub.hasBadge === "function" && Hub.hasBadge(meta.id)) || !!understoodSet[meta.id];

        container.innerHTML = `
          <div class="pgl-wrap">
            ${isMine ? `
              <div class="pgl-mine-banner">
                <span>${esc(t("★ هذه وحدتك في المناقشة الفردية! جرّب العمليات وراجع سؤال الدكتور تحت.", "★ This is YOUR individual defense module! Experiment above and review the defense key below."))}</span>
                <span class="pgl-mono">${esc(meta.ownerName)}</span>
              </div>
            ` : ""}

            <div class="pgl-stage" data-stage></div>

            <div class="pgl-bottom-grid">
              <div class="pgl-card">
                <h4>${esc(t("ليه اختارنا الـ DS دي؟ (قرار التصميم)", "Why this DS? (Design Decision)"))}</h4>
                <div style="font-size:13.5px;line-height:1.6;">
                  <strong>${esc(t("المشكلة في السينما:", "Cinema Problem:"))}</strong>
                  ${esc(t(whyCard.problemAr, whyCard.problemEn))}
                </div>
                <div style="font-size:13.5px;line-height:1.6;">
                  <strong>${esc(t("البديل المرفوض:", "Rejected Alternative:"))}</strong>
                  ${esc(t(whyCard.altAr, whyCard.altEn))}
                </div>
                <div style="font-size:13.5px;line-height:1.6;color:var(--emerald,#34d399);">
                  <strong>${esc(t("نقطة الدكتور في المناقشة:", "Professor Defense Key:"))}</strong>
                  ${esc(t(whyCard.defenseAr, whyCard.defenseEn))}
                </div>
              </div>

              <div class="pgl-card">
                <h4>${esc(t("الكود الحقيقي المشروح من المشروع", "Annotated Real C++ Code"))}</h4>
                <div style="font-size:12.5px;color:var(--muted,#9fb0d3);">
                  ${esc(t(codeData.noteAr, codeData.noteEn))}
                </div>
                <pre class="pgl-code"><code>${esc(codeData.snippet)}</code></pre>
              </div>
            </div>

            <div class="pgl-card">
              <div class="pgl-xp-row">
                <div style="font-size:13.5px;color:var(--muted,#9fb0d3);">
                  ${esc(t("جرّب كل الأزرار فوق وشوف المؤشرات وهي بتتغير، وبعدين علّم إنك فهمت الوحدة:", "Experiment with the controls above to watch pointers update, then mark this module understood:"))}
                </div>
                <button type="button" class="pgl-btn ${isDone ? "secondary" : "success"}" data-xp-btn ${isDone ? "disabled" : ""}>
                  ${isDone
                    ? esc(t("✓ تم الفهم (+100 XP)", "✓ Understood (+100 XP)"))
                    : esc(t("فهمتها! (+100 XP)", "Mark Understood (+100 XP)"))}
                </button>
              </div>
            </div>
          </div>
        `;

        const stageEl = container.querySelector("[data-stage]");
        buildStageFn(stageEl, container, rerender);

        const xpBtn = container.querySelector("[data-xp-btn]");
        if (xpBtn) {
          xpBtn.addEventListener("click", function () {
            if (understoodSet[meta.id] || (typeof Hub.hasBadge === "function" && Hub.hasBadge(meta.id))) return;
            understoodSet[meta.id] = true;
            if (typeof Hub.awardXP === "function") {
              Hub.awardXP(100, meta.id, meta.titleAr, meta.titleEn);
            }
            rerender();
          });
        }
      }

      if (typeof Hub.onLangChange === "function") {
        Hub.onLangChange(function () {
          if (container.isConnected && lastRenderedLang !== Hub.lang) {
            rerender();
          }
        });
      }
      if (typeof Hub.onMemberChange === "function") {
        Hub.onMemberChange(function () {
          const cur = typeof Hub.getSelectedMember === "function" ? Hub.getSelectedMember() : "";
          if (container.isConnected && lastRenderedMember !== cur) {
            rerender();
          }
        });
      }

      rerender();
    };
  }

  // ==========================================================================
  // 1. 2D Seat Matrix (Hall::seats[5][6]) — Saif Ebrahim
  // ==========================================================================
  (function registerSeats2D() {
    const MAX_ROWS = 5;
    const MAX_COLS = 6;

    function createInitialGrid() {
      const g = [];
      for (let r = 0; r < MAX_ROWS; r++) {
        g.push([0, 0, 0, 0, 0, 0]);
      }
      // SampleData.cpp tickets #5001 (1,2) and #5002 (1,3) in Hall A
      g[1][2] = 1;
      g[1][3] = 1;
      return g;
    }

    const state = {
      seats: createInitialGrid(),
      selected: { r: 1, c: 2 },
      narrationType: "info",
      narrationAr: "اضغط على أي مقعد [O] لحجزه أو [X] لإلغاء الحجز، وتابع إحداثيات seats[r][c] في الفاحص.",
      narrationEn: "Click any [O] seat to book or [X] to cancel, and inspect seats[r][c] coordinates live.",
      queueTriggered: false,
      timers: []
    };

    const meta = {
      id: "seats-2d",
      order: 1,
      ownerId: "saif",
      ownerName: "Saif Ebrahim",
      file: "include/Entities.h & src/Entities.cpp",
      titleAr: "1. مصفوفة المقاعد ثنائية الأبعاد (2D Seat Matrix)",
      titleEn: "1. 2D Seat Matrix (Hall::seats[5][6])",
      dsTag: "2D Array [5][6]",
      complexity: "O(1) book / O(R×C) scan"
    };

    function countBooked() {
      let booked = 0;
      for (let r = 0; r < MAX_ROWS; r++) {
        for (let c = 0; c < MAX_COLS; c++) {
          if (state.seats[r][c] === 1) booked++;
        }
      }
      return booked;
    }

    function hasAvailable() {
      return countBooked() < MAX_ROWS * MAX_COLS;
    }

    function buildStage(stageEl, _container, rerender) {
      const booked = countBooked();
      const total = MAX_ROWS * MAX_COLS;
      const avail = total - booked;
      const full = avail === 0;
      const sel = state.selected;
      const selVal = state.seats[sel.r][sel.c];
      const linearOffset = sel.r * MAX_COLS + sel.c;

      let gridHtml = `<div class="pgl-grid-hdr">r\\c</div>`;
      for (let c = 0; c < MAX_COLS; c++) {
        gridHtml += `<div class="pgl-grid-hdr">${c}</div>`;
      }
      for (let r = 0; r < MAX_ROWS; r++) {
        gridHtml += `<div class="pgl-grid-hdr">${r}</div>`;
        for (let c = 0; c < MAX_COLS; c++) {
          const isBooked = state.seats[r][c] === 1;
          const isInsp = sel.r === r && sel.c === c;
          gridHtml += `
            <button type="button" class="pgl-seat-cell ${isBooked ? "booked" : ""} ${isInsp ? "inspected" : ""}"
              data-r="${r}" data-c="${c}" title="seats[${r}][${c}] = ${state.seats[r][c]}">
              <span>${isBooked ? "[X]" : "[O]"}</span>
              <span class="pgl-seat-sub">${r},${c}</span>
            </button>
          `;
        }
      }

      stageEl.innerHTML = `
        <div class="pgl-controls">
          <button type="button" class="pgl-btn warn" data-act="fill-all">
            ${esc(t("املأ كل المقاعد ← تفعيل الـ Queue", "Fill All Seats -> Trigger Queue"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="sample">
            ${esc(t("استعادة قاعة A التجريبية", "Load Sample Hall A"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="clear">
            ${esc(t("تصفير القاعة initSeats()", "Reset All (initSeats)"))}
          </button>
          <span class="pgl-mono" style="font-size:12.5px;margin-inline-start:auto;">
            ${esc(t("متاح:", "Avail:"))} <strong>${avail}/${total}</strong> |
            hasAvailableSeat() = <strong style="color:${full ? "var(--danger,#f87171)" : "var(--success,#34d399)"};">${full ? "false" : "true"}</strong>
          </span>
        </div>

        <div class="pgl-seat-layout">
          <div>
            <div class="pgl-screen-bar">${esc(t("شاشة العرض — Hall A (IMAX)", "CINEMA SCREEN — Hall A (IMAX)"))}</div>
            <div class="pgl-seat-grid">${gridHtml}</div>
          </div>

          <div class="pgl-inspector">
            <div style="font-weight:800;color:var(--accent,#38bdf8);">
              ${esc(t("فاحص الإحداثيات seats[r][c]", "Coordinate Inspector: seats[r][c]"))}
            </div>
            <div class="pgl-kv">
              <span>${esc(t("المقعد المحدد", "Selected Index"))}</span>
              <span class="pgl-mono">seats[${sel.r}][${sel.c}]</span>
            </div>
            <div class="pgl-kv">
              <span>${esc(t("القيمة في الذاكرة", "Stored Value"))}</span>
              <span class="pgl-mono">${selVal} (${selVal === 1 ? "[X] Booked" : "[O] Available"})</span>
            </div>
            <div class="pgl-kv">
              <span>${esc(t("الترتيب الخطي (Row-Major)", "Row-Major Offset"))}</span>
              <span class="pgl-mono">${sel.r} * ${MAX_COLS} + ${sel.c} = #${linearOffset}</span>
            </div>
            <div class="pgl-kv">
              <span>${esc(t("فحص الحدود", "Bounds Check"))}</span>
              <span class="pgl-mono">0 <= r < 5 && 0 <= c < 6 (OK)</span>
            </div>
            <div class="pgl-controls" style="margin-top:4px;">
              <input class="pgl-input sm" type="number" data-test-r value="5" aria-label="row">
              <input class="pgl-input sm" type="number" data-test-c value="0" aria-label="col">
              <button type="button" class="pgl-btn secondary" data-act="bounds">
                ${esc(t("اختبر الحدود bookSeat(r,c)", "Test Bounds"))}
              </button>
            </div>
          </div>
        </div>

        <div class="pgl-narration ${state.narrationType}">
          ${esc(t(state.narrationAr, state.narrationEn))}
        </div>
      `;

      stageEl.querySelectorAll(".pgl-seat-cell").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const r = parseInt(btn.getAttribute("data-r"), 10);
          const c = parseInt(btn.getAttribute("data-c"), 10);
          state.selected = { r: r, c: c };
          state.queueTriggered = false;
          if (state.seats[r][c] === 0) {
            state.seats[r][c] = 1;
            state.narrationType = "success";
            state.narrationAr = `bookSeat(${r}, ${c}): تم الحجز في O(1)! seats[${r}][${c}] = 1 ([X]).`;
            state.narrationEn = `bookSeat(${r}, ${c}): Booked in O(1)! seats[${r}][${c}] = 1 ([X]).`;
          } else {
            state.seats[r][c] = 0;
            state.narrationType = "info";
            state.narrationAr = `cancelSeat(${r}, ${c}): تم إلغاء الحجز في O(1)! seats[${r}][${c}] = 0 ([O]).`;
            state.narrationEn = `cancelSeat(${r}, ${c}): Cancelled in O(1)! seats[${r}][${c}] = 0 ([O]).`;
          }
          if (!hasAvailable()) {
            state.queueTriggered = true;
            state.narrationType = "warn";
            state.narrationAr = "القاعة امتلأت بالكامل (30/30)! hasAvailableSeat() رجّعت false ← يتم تحويل العميل التالي إلى WaitlistQueue.";
            state.narrationEn = "Hall is 100% full (30/30)! hasAvailableSeat() returned false -> routing next customer to WaitlistQueue.";
          }
          rerender();
        });
      });

      stageEl.querySelector("[data-act='fill-all']").addEventListener("click", function () {
        for (let r = 0; r < MAX_ROWS; r++) {
          for (let c = 0; c < MAX_COLS; c++) {
            state.seats[r][c] = 1;
          }
        }
        state.queueTriggered = true;
        state.narrationType = "warn";
        state.narrationAr = "تم ملء جميع الـ 30 مقعداً! hasAvailableSeat() == false → استدعاء WaitlistQueue::enqueue() لحفظ أولوية الانتظار.";
        state.narrationEn = "All 30 seats filled! hasAvailableSeat() == false -> main.cpp triggers WaitlistQueue::enqueue() for sold-out waitlist.";
        rerender();
      });

      stageEl.querySelector("[data-act='sample']").addEventListener("click", function () {
        state.seats = createInitialGrid();
        state.selected = { r: 1, c: 2 };
        state.queueTriggered = false;
        state.narrationType = "info";
        state.narrationAr = "تمت استعادة قاعة A التجريبية: المقعدان (1,2) و (1,3) محجوزان من SampleData.";
        state.narrationEn = "Restored Sample Hall A: seats (1,2) and (1,3) booked from SampleData.";
        rerender();
      });

      stageEl.querySelector("[data-act='clear']").addEventListener("click", function () {
        for (let r = 0; r < MAX_ROWS; r++) {
          for (let c = 0; c < MAX_COLS; c++) {
            state.seats[r][c] = 0;
          }
        }
        state.queueTriggered = false;
        state.narrationType = "info";
        state.narrationAr = "initSeats(): كل العناصر seats[0..4][0..5] رجعت 0 ([O]).";
        state.narrationEn = "initSeats(): All seats[0..4][0..5] reset to 0 ([O]).";
        rerender();
      });

      stageEl.querySelector("[data-act='bounds']").addEventListener("click", function () {
        const r = parseInt(stageEl.querySelector("[data-test-r]").value, 10);
        const c = parseInt(stageEl.querySelector("[data-test-c]").value, 10);
        if (isNaN(r) || isNaN(c) || r < 0 || r >= MAX_ROWS || c < 0 || c >= MAX_COLS) {
          state.narrationType = "danger";
          state.narrationAr = `حماية الحدود: Invalid seat (${isNaN(r) ? "?" : r}, ${isNaN(c) ? "?" : c}). الدالة ترجع false وتمنع الخروج عن المصفوفة!`;
          state.narrationEn = `Bounds check caught: Invalid seat (${isNaN(r) ? "?" : r}, ${isNaN(c) ? "?" : c}). Returns false safely without out-of-bounds access!`;
        } else {
          state.selected = { r: r, c: c };
          state.narrationType = "success";
          state.narrationAr = `الإحداثي (${r}, ${c}) داخل الحدود (0<=r<5, 0<=c<6). القيمة الحالية = ${state.seats[r][c]}.`;
          state.narrationEn = `Coordinates (${r}, ${c}) are valid (0<=r<5, 0<=c<6). Current value = ${state.seats[r][c]}.`;
        }
        rerender();
      });
    }

    const whyCard = {
      problemAr: "كل قاعة سينما ليها عدد صفوف وأعمدة ثابت (5 صفوف × 6 أعمدة = 30 مقعد)، ومحتاجين نحجز ونلغي أي مقعد برقم الصف والعمود فوراً.",
      problemEn: "Each hall has a fixed grid (MAX_ROWS=5, MAX_COLS=6 = 30 seats) and needs instant booking/cancellation by (row, col).",
      altAr: "لو استخدمنا Linked List للمقاعد، هنحتاج نمشي O(R×C) عشان نوصل لمقعد (3,4) وهنستهلك ذاكرة زيادة للمؤشرات.",
      altEn: "A Linked List would require O(R×C) traversal to reach seat (3,4) and waste memory on node pointers.",
      defenseAr: "المصفوفة 2D بتدي وصول مباشر O(1) عبر seats[r][c] مع فحص حدود قبل الكتابة، ودالة hasAvailableSeat() بتوصلنا بالـ Queue لو القاعة اتملت.",
      defenseEn: "2D Array gives O(1) direct indexing via seats[r][c] with strict bounds checking, and hasAvailableSeat() bridges directly to WaitlistQueue when full."
    };

    const codeData = {
      noteAr: "من include/Entities.h و src/Entities.cpp — فحص الحدود ثم تعديل seats[r][c] في O(1):",
      noteEn: "From include/Entities.h & src/Entities.cpp — bounds check then O(1) update on seats[r][c]:",
      snippet:
`const int MAX_ROWS = 5, MAX_COLS = 6;
int seats[MAX_ROWS][MAX_COLS]; // 0 = [O] Available, 1 = [X] Booked

bool Hall::bookSeat(int r, int c) {
    if (r < 0 || r >= effectiveRows || c < 0 || c >= effectiveCols)
        return false; // Prevents out-of-bounds crash
    if (seats[r][c] == 1)
        return false; // Already booked
    seats[r][c] = 1;  // O(1) direct array indexing
    return true;
}

bool Hall::hasAvailableSeat() const {
    for (int i = 0; i < effectiveRows; ++i)
        for (int j = 0; j < effectiveCols; ++j)
            if (seats[i][j] == 0) return true;
    return false; // Full -> main.cpp routes user to WaitlistQueue
}`
    };

    Hub.registerPlayground(Object.assign({}, meta, {
      render: mountPlayground(meta, state, buildStage, whyCard, codeData)
    }));
  })();

  // ==========================================================================
  // 2. Singly Linked List (Movie Catalog) — Ziad Shouq DS
  // ==========================================================================
  (function registerSLL() {
    function initialMovies() {
      return [
        { id: 101, title: "Inception", genre: "Sci-Fi", rating: 8.8 },
        { id: 102, title: "Interstellar", genre: "Sci-Fi", rating: 8.7 },
        { id: 103, title: "The Dark Knight", genre: "Action", rating: 9.0 },
        { id: 104, title: "Dune: Part Two", genre: "Sci-Fi", rating: 8.6 }
      ];
    }

    const state = {
      nodes: initialMovies(),
      visitingIdx: -1,
      matchIdx: -1,
      rewireIdx: -1,
      deletingIdx: -1,
      busy: false,
      narrationType: "info",
      narrationAr: "كل Movie متخزن في SLLNode بمؤشر next واحد فقط. جرّب الإضافة أو الحذف أو البحث وشوف تحرك المؤشرات.",
      narrationEn: "Each Movie lives in an SLLNode with a single next pointer. Try Insert, Delete by ID, or Search by Title.",
      timers: []
    };

    const meta = {
      id: "sll",
      order: 2,
      ownerId: "ziad-shouq",
      ownerName: "Ziad Shouq DS",
      file: "include/SinglyLinkedList.h & src/SinglyLinkedList.cpp",
      titleAr: "2. القائمة المتصلة الأحادية (Singly Linked List)",
      titleEn: "2. Singly Linked List — Movie Catalog",
      dsTag: "Singly Linked List",
      complexity: "O(n) insert / delete / search"
    };

    function nextSuggestedId() {
      let maxId = 100;
      state.nodes.forEach(function (m) { if (m.id > maxId) maxId = m.id; });
      return maxId + 1;
    }

    function clearHighlights() {
      state.visitingIdx = -1;
      state.matchIdx = -1;
      state.rewireIdx = -1;
      state.deletingIdx = -1;
    }

    function buildStage(stageEl, container, rerender) {
      let chainHtml = `<span class="pgl-ptr-tag">head</span><span class="pgl-arrow">→</span>`;
      if (state.nodes.length === 0) {
        chainHtml += `<span class="pgl-nullptr">nullptr (isEmpty() == true)</span>`;
      } else {
        state.nodes.forEach(function (m, idx) {
          const cls = [
            "pgl-node",
            state.visitingIdx === idx ? "visiting" : "",
            state.matchIdx === idx ? "match" : "",
            state.rewireIdx === idx ? "rewire" : "",
            state.deletingIdx === idx ? "deleting" : ""
          ].filter(Boolean).join(" ");
          const nextLabel = idx === state.nodes.length - 1 ? "nullptr" : "→ node#" + state.nodes[idx + 1].id;
          chainHtml += `
            <div class="${cls}">
              <div class="pgl-node-top">
                <span>ID: ${m.id}</span>
                <span>★ ${m.rating}</span>
              </div>
              <div class="pgl-node-body">
                <strong style="font-size:12.5px;">${esc(m.title)}</strong>
                <span style="color:var(--muted,#a5b4d4);font-size:11px;">${esc(m.genre)}</span>
              </div>
              <div class="pgl-node-ptrs">
                <span>next:</span>
                <span>${esc(nextLabel)}</span>
              </div>
            </div>
            <span class="pgl-arrow ${state.rewireIdx === idx ? "rewire" : ""}">→</span>
          `;
        });
        chainHtml += `<span class="pgl-nullptr">nullptr</span>`;
      }

      stageEl.innerHTML = `
        <div class="pgl-controls">
          <input class="pgl-input sm" type="number" data-sll-id value="${nextSuggestedId()}" placeholder="ID">
          <input class="pgl-input" type="text" data-sll-title value="Oppenheimer" placeholder="${esc(t("اسم الفيلم", "Movie Title"))}">
          <input class="pgl-input sm" type="text" data-sll-genre value="Drama" placeholder="Genre">
          <button type="button" class="pgl-btn" data-act="insert" ${state.busy ? "disabled" : ""}>
            ${esc(t("+ إضافة فيلم (insertMovie)", "+ Insert Movie"))}
          </button>
        </div>

        <div class="pgl-controls">
          <input class="pgl-input sm" type="number" data-del-id value="${state.nodes.length > 1 ? state.nodes[1].id : 101}" placeholder="ID">
          <button type="button" class="pgl-btn danger" data-act="delete" ${state.busy ? "disabled" : ""}>
            ${esc(t("حذف بالـ ID (deleteMovieById)", "Delete by ID"))}
          </button>
          <input class="pgl-input" type="text" data-search-title value="interstellar" placeholder="${esc(t("بحث بالعنوان", "Search Title"))}">
          <button type="button" class="pgl-btn success" data-act="search" ${state.busy ? "disabled" : ""}>
            ${esc(t("بحث بالعنوان (searchByTitle)", "Search by Title"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="reset">
            ${esc(t("إعادة ضبط", "Reset"))}
          </button>
          <span class="pgl-mono" style="font-size:12.5px;margin-inline-start:auto;">
            size() = <strong>${state.nodes.length}</strong>
          </span>
        </div>

        <div class="pgl-chain-scroll">
          <div class="pgl-chain">${chainHtml}</div>
        </div>

        <div class="pgl-narration ${state.narrationType}">
          ${esc(t(state.narrationAr, state.narrationEn))}
        </div>
      `;

      stageEl.querySelector("[data-act='reset']").addEventListener("click", function () {
        clearTimers(state);
        state.busy = false;
        clearHighlights();
        state.nodes = initialMovies();
        state.narrationType = "info";
        state.narrationAr = "تمت إعادة تحميل 4 أفلام من كتالوج SampleData.";
        state.narrationEn = "Reset SLL to 4 sample movies from SampleData.";
        rerender();
      });

      stageEl.querySelector("[data-act='insert']").addEventListener("click", function () {
        if (state.busy) return;
        const id = parseInt(stageEl.querySelector("[data-sll-id]").value, 10);
        const title = stageEl.querySelector("[data-sll-title]").value.trim() || "New Movie";
        const genre = stageEl.querySelector("[data-sll-genre]").value.trim() || "Drama";
        if (isNaN(id)) return;

        // Duplicate check matching SinglyLinkedList::insertMovie
        const dupIdx = state.nodes.findIndex(function (m) { return m.id === id; });
        if (dupIdx !== -1) {
          clearHighlights();
          state.deletingIdx = dupIdx;
          state.narrationType = "danger";
          state.narrationAr = `searchById(${id}) != nullptr — الفيلم موجود بالفعل! insertMovie ترفض التكرار.`;
          state.narrationEn = `searchById(${id}) != nullptr — Movie with ID ${id} already exists! Duplicate rejected.`;
          rerender();
          return;
        }

        clearTimers(state);
        clearHighlights();
        state.busy = true;
        const newMovie = { id: id, title: title, genre: genre, rating: 8.5 };

        if (state.nodes.length === 0) {
          state.nodes.push(newMovie);
          state.matchIdx = 0;
          state.busy = false;
          state.narrationType = "success";
          state.narrationAr = `head == nullptr → head = newNode (${id}) مباشرة في O(1).`;
          state.narrationEn = `head == nullptr -> head = newNode (${id}) directly.`;
          rerender();
          return;
        }

        let step = 0;
        function walk() {
          state.visitingIdx = step;
          state.narrationType = "info";
          state.narrationAr = `insertMovie: curr عند العقدة #${state.nodes[step].id} — نفحص curr->next != nullptr...`;
          state.narrationEn = `insertMovie: curr at node #${state.nodes[step].id} — checking curr->next != nullptr...`;
          rerender();

          if (step < state.nodes.length - 1) {
            step++;
            schedule(state, container, walk, 320);
          } else {
            schedule(state, container, function () {
              state.visitingIdx = -1;
              state.rewireIdx = state.nodes.length - 1;
              state.nodes.push(newMovie);
              state.matchIdx = state.nodes.length - 1;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = `وصلنا لنهاية القائمة! تم ربط curr->next = newNode (${id}: ${title}) وزاد count.`;
              state.narrationEn = `Reached tail! Executed curr->next = newNode (${id}: ${title}); count++.`;
              rerender();
            }, 340);
          }
        }
        walk();
      });

      stageEl.querySelector("[data-act='delete']").addEventListener("click", function () {
        if (state.busy) return;
        const targetId = parseInt(stageEl.querySelector("[data-del-id]").value, 10);
        if (isNaN(targetId)) return;
        if (state.nodes.length === 0) {
          state.narrationType = "warn";
          state.narrationAr = "isEmpty() == true — لا يوجد أفلام للحذف.";
          state.narrationEn = "isEmpty() == true — nothing to delete.";
          rerender();
          return;
        }

        clearTimers(state);
        clearHighlights();
        state.busy = true;
        let idx = 0;

        function walkDel() {
          state.visitingIdx = idx;
          const curr = state.nodes[idx];
          if (curr.id === targetId) {
            state.visitingIdx = -1;
            state.deletingIdx = idx;
            if (idx > 0) state.rewireIdx = idx - 1;
            state.narrationType = "warn";
            state.narrationAr = idx === 0
              ? `لقينا ID=${targetId} في head! إعادة الربط: head = curr->next; delete curr;`
              : `لقينا ID=${targetId}! إعادة ربط المؤشر: prev(${state.nodes[idx - 1].id})->next = curr->next; ثم delete curr;`;
            state.narrationEn = idx === 0
              ? `Found ID=${targetId} at head! Pointer rewire: head = curr->next; delete curr;`
              : `Found ID=${targetId}! Pointer rewire: prev(${state.nodes[idx - 1].id})->next = curr->next; delete curr;`;
            rerender();

            schedule(state, container, function () {
              state.nodes.splice(idx, 1);
              clearHighlights();
              if (idx > 0 && state.nodes[idx - 1]) state.rewireIdx = idx - 1;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = `تم حذف العقدة ${targetId} وتحرير الذاكرة بـ delete curr، مع الحفاظ على ترابط باقي القائمة.`;
              state.narrationEn = `Deleted node ${targetId} and freed memory (delete curr); remaining links intact.`;
              rerender();
            }, 650);
            return;
          }

          state.narrationType = "info";
          state.narrationAr = `فحص ID=${curr.id} != ${targetId} → نتحرك: prev = curr; curr = curr->next;`;
          state.narrationEn = `Checking ID=${curr.id} != ${targetId} -> advancing prev = curr; curr = curr->next;`;
          rerender();

          if (idx < state.nodes.length - 1) {
            idx++;
            schedule(state, container, walkDel, 350);
          } else {
            schedule(state, container, function () {
              clearHighlights();
              state.busy = false;
              state.narrationType = "danger";
              state.narrationAr = `curr == nullptr — الفيلم ID=${targetId} غير موجود (رجعت false).`;
              state.narrationEn = `curr == nullptr — Movie ID=${targetId} not found (returned false).`;
              rerender();
            }, 350);
          }
        }
        walkDel();
      });

      stageEl.querySelector("[data-act='search']").addEventListener("click", function () {
        if (state.busy) return;
        const query = stageEl.querySelector("[data-search-title]").value.trim().toLowerCase();
        if (!query) return;

        clearTimers(state);
        clearHighlights();
        if (state.nodes.length === 0) {
          state.narrationType = "warn";
          state.narrationAr = "القائمة فارغة (head == nullptr).";
          state.narrationEn = "List is empty (head == nullptr).";
          rerender();
          return;
        }

        state.busy = true;
        let idx = 0;

        function stepSearch() {
          const m = state.nodes[idx];
          if (m.title.toLowerCase() === query) {
            state.visitingIdx = -1;
            state.matchIdx = idx;
            state.busy = false;
            state.narrationType = "success";
            state.narrationAr = `equalsIgnoreCase("${m.title}", "${query}") == true! تم العثور على الفيلم (ID=${m.id}) بعد ${idx + 1} خطوة.`;
            state.narrationEn = `equalsIgnoreCase("${m.title}", "${query}") == true! Found movie ID=${m.id} in ${idx + 1} step(s).`;
            rerender();
            return;
          }
          state.visitingIdx = idx;
          state.narrationType = "info";
          state.narrationAr = `مقارنة "${m.title}" مع "${query}" → غير متطابق، ننتقل إلى p->next...`;
          state.narrationEn = `Comparing "${m.title}" vs "${query}" -> no match, moving to p->next...`;
          rerender();

          if (idx < state.nodes.length - 1) {
            idx++;
            schedule(state, container, stepSearch, 360);
          } else {
            schedule(state, container, function () {
              clearHighlights();
              state.busy = false;
              state.narrationType = "danger";
              state.narrationAr = `وصلنا إلى nullptr — لم يتم العثور على "${query}".`;
              state.narrationEn = `Reached nullptr — "${query}" not found.`;
              rerender();
            }, 360);
          }
        }
        stepSearch();
      });
    }

    const whyCard = {
      problemAr: "كتالوج الأفلام بيتغير باستمرار (إضافة أفلام جديدة وحذف أفلام قديمة) ومينفعش نحجز مصفوفة ثابتة الحجم أو ننقل العناصر عند كل حذف.",
      problemEn: "The movie catalog grows and shrinks dynamically (insert/delete) without pre-allocating a fixed capacity or shifting elements.",
      altAr: "المصفوفة الثابتة بتحتاج إزاحة O(n) عند الحذف وليها حد أقصى، والـ Doubly Linked List بتزود مؤشر prev غير مطلوب في الكتالوج.",
      altEn: "A fixed array caps capacity and requires shifting on delete; a Doubly Linked List wastes an extra prev pointer since catalog traversal is one-way.",
      defenseAr: "SinglyLinkedList بتدي ذاكرة ديناميكية بمؤشر next واحد فقط وبتفك الذاكرة في ~SinglyLinkedList()، وكمان بتوفر toArray() عشان الفرز والبحث الثنائي.",
      defenseEn: "SLL allocates dynamically with minimal 1-pointer overhead, frees all nodes in ~SinglyLinkedList(), and provides toArray() to bridge to SearchSort."
    };

    const codeData = {
      noteAr: "من src/SinglyLinkedList.cpp — حذف عقدة وإعادة ربط prev->next:",
      noteEn: "From src/SinglyLinkedList.cpp — pointer rewiring during deleteMovieById:",
      snippet:
`bool SinglyLinkedList::deleteMovieById(int movieId) {
    SLLNode* prev = nullptr;
    SLLNode* curr = head;
    while (curr != nullptr && curr->data.id != movieId) {
        prev = curr;
        curr = curr->next;
    }
    if (curr == nullptr) return false;
    if (prev == nullptr) head = curr->next;      // Deleting head
    else                 prev->next = curr->next; // Rewire bypass
    delete curr;
    count--;
    return true;
}`
    };

    Hub.registerPlayground(Object.assign({}, meta, {
      render: mountPlayground(meta, state, buildStage, whyCard, codeData)
    }));
  })();

  // ==========================================================================
  // 3. Doubly Linked List (Movie Schedules) — Ziad Hosny
  // ==========================================================================
  (function registerDLL() {
    function initialSchedules() {
      return [
        { scheduleId: 201, movieId: 101, hallId: 1, showTime: "14:00", price: 150 },
        { scheduleId: 202, movieId: 102, hallId: 1, showTime: "18:00", price: 160 },
        { scheduleId: 203, movieId: 103, hallId: 2, showTime: "15:30", price: 220 },
        { scheduleId: 204, movieId: 104, hallId: 1, showTime: "21:30", price: 170 }
      ];
    }

    const state = {
      nodes: initialSchedules(),
      activeIdx: -1,
      rewireIdx: -1,
      deletingIdx: -1,
      busy: false,
      narrationType: "info",
      narrationAr: "كل DLLNode فيها مؤشرين (prev و next) مع head و tail. جرّب المشي للأمام (head→next) وللخلف (tail→prev)!",
      narrationEn: "Each DLLNode stores both prev & next pointers plus head and tail. Try Forward and Backward walks!",
      timers: []
    };

    const meta = {
      id: "dll",
      order: 3,
      ownerId: "ziad-hosny",
      ownerName: "Ziad Hosny",
      file: "include/DoublyLinkedList.h & src/DoublyLinkedList.cpp",
      titleAr: "3. القائمة المتصلة المزدوجة (Doubly Linked List)",
      titleEn: "3. Doubly Linked List — Movie Schedules",
      dsTag: "Doubly Linked List",
      complexity: "O(1) tail insert / O(n) delete"
    };

    function nextSchedId() {
      let m = 200;
      state.nodes.forEach(function (s) { if (s.scheduleId > m) m = s.scheduleId; });
      return m + 1;
    }

    function clearHighlights() {
      state.activeIdx = -1;
      state.rewireIdx = -1;
      state.deletingIdx = -1;
    }

    function buildStage(stageEl, container, rerender) {
      let chainHtml = `<span class="pgl-ptr-tag">head</span><span class="pgl-arrow">→</span><span class="pgl-nullptr">nullptr</span>`;
      if (state.nodes.length > 0) {
        chainHtml = `<span class="pgl-ptr-tag">head</span><span class="pgl-arrow">→</span>`;
        state.nodes.forEach(function (s, idx) {
          const cls = [
            "pgl-node",
            state.activeIdx === idx ? "match" : "",
            state.rewireIdx === idx ? "rewire" : "",
            state.deletingIdx === idx ? "deleting" : ""
          ].filter(Boolean).join(" ");
          const prevTxt = idx === 0 ? "nullptr" : "#" + state.nodes[idx - 1].scheduleId;
          const nextTxt = idx === state.nodes.length - 1 ? "nullptr" : "#" + state.nodes[idx + 1].scheduleId;
          chainHtml += `
            <div class="${cls}">
              <div class="pgl-node-top">
                <span>Sched #${s.scheduleId}</span>
                <span>${esc(s.showTime)}</span>
              </div>
              <div class="pgl-node-body">
                <span>Movie #${s.movieId} | Hall ${s.hallId}</span>
                <span style="color:var(--warn,#fbbf24);font-weight:700;">${s.price} EGP</span>
              </div>
              <div class="pgl-node-ptrs">
                <span>prev:${esc(prevTxt)}</span>
                <span>next:${esc(nextTxt)}</span>
              </div>
            </div>
            ${idx < state.nodes.length - 1 ? `<span class="pgl-arrow">⇄</span>` : `<span class="pgl-arrow">→</span>`}
          `;
        });
        chainHtml += `<span class="pgl-nullptr">nullptr</span><span class="pgl-arrow">←</span><span class="pgl-ptr-tag tail">tail</span>`;
      } else {
        chainHtml += `<span class="pgl-arrow">←</span><span class="pgl-ptr-tag tail">tail</span>`;
      }

      stageEl.innerHTML = `
        <div class="pgl-controls">
          <button type="button" class="pgl-btn" data-act="fwd" ${state.busy ? "disabled" : ""}>
            ${esc(t("▶ تصفح للأمام displayForward()", "▶ Walk Forward (head -> next)"))}
          </button>
          <button type="button" class="pgl-btn warn" data-act="bwd" ${state.busy ? "disabled" : ""}>
            ${esc(t("◀ تصفح للخلف displayBackward()", "◀ Walk Backward (tail -> prev)"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="reset">
            ${esc(t("إعادة ضبط", "Reset"))}
          </button>
          <span class="pgl-mono" style="font-size:12.5px;margin-inline-start:auto;">
            size() = <strong>${state.nodes.length}</strong>
          </span>
        </div>

        <div class="pgl-controls">
          <input class="pgl-input sm" type="number" data-dll-id value="${nextSchedId()}" placeholder="ID">
          <input class="pgl-input sm" type="text" data-dll-time value="23:00" placeholder="Time">
          <input class="pgl-input sm" type="number" data-dll-price value="180" placeholder="Price">
          <button type="button" class="pgl-btn success" data-act="insert" ${state.busy ? "disabled" : ""}>
            ${esc(t("+ إضافة موعد عند tail (O(1))", "+ Insert at Tail (O(1))"))}
          </button>
          <input class="pgl-input sm" type="number" data-dll-del value="${state.nodes.length ? state.nodes[0].scheduleId : 201}" placeholder="Del ID">
          <button type="button" class="pgl-btn danger" data-act="delete" ${state.busy ? "disabled" : ""}>
            ${esc(t("حذف موعد (4 حالات)", "Delete Schedule"))}
          </button>
        </div>

        <div class="pgl-chain-scroll">
          <div class="pgl-chain">${chainHtml}</div>
        </div>

        <div class="pgl-narration ${state.narrationType}">
          ${esc(t(state.narrationAr, state.narrationEn))}
        </div>
      `;

      function walk(dir) {
        if (state.busy) return;
        clearTimers(state);
        clearHighlights();
        if (state.nodes.length === 0) {
          state.narrationType = "warn";
          state.narrationAr = "isEmpty() == true — لا توجد مواعيد للتصفح.";
          state.narrationEn = "isEmpty() == true — No schedules to traverse.";
          rerender();
          return;
        }
        state.busy = true;
        let idx = dir === "fwd" ? 0 : state.nodes.length - 1;

        function step() {
          state.activeIdx = idx;
          const s = state.nodes[idx];
          state.narrationType = "info";
          if (dir === "fwd") {
            state.narrationAr = `displayForward(): نعرض #${s.scheduleId} (${s.showTime}) ثم ننتقل عبر current = current->next`;
            state.narrationEn = `displayForward(): visiting #${s.scheduleId} (${s.showTime}), advancing current = current->next`;
          } else {
            state.narrationAr = `displayBackward(): نعرض #${s.scheduleId} (${s.showTime}) ثم نرجع عبر current = current->prev`;
            state.narrationEn = `displayBackward(): visiting #${s.scheduleId} (${s.showTime}), stepping back via current = current->prev`;
          }
          rerender();

          const nextIdx = dir === "fwd" ? idx + 1 : idx - 1;
          if (nextIdx >= 0 && nextIdx < state.nodes.length) {
            idx = nextIdx;
            schedule(state, container, step, 420);
          } else {
            schedule(state, container, function () {
              state.activeIdx = -1;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = dir === "fwd"
                ? "وصلنا إلى nullptr بعد tail! انتهى التصفح للأمام."
                : "وصلنا إلى nullptr قبل head! انتهى التصفح للخلف.";
              state.narrationEn = dir === "fwd"
                ? "Reached nullptr after tail! Forward traversal complete."
                : "Reached nullptr before head! Backward traversal complete.";
              rerender();
            }, 420);
          }
        }
        step();
      }

      stageEl.querySelector("[data-act='fwd']").addEventListener("click", function () { walk("fwd"); });
      stageEl.querySelector("[data-act='bwd']").addEventListener("click", function () { walk("bwd"); });

      stageEl.querySelector("[data-act='reset']").addEventListener("click", function () {
        clearTimers(state);
        state.busy = false;
        clearHighlights();
        state.nodes = initialSchedules();
        state.narrationType = "info";
        state.narrationAr = "تمت استعادة 4 مواعيد في DoublyLinkedList.";
        state.narrationEn = "Reset DoublyLinkedList to 4 sample schedules.";
        rerender();
      });

      stageEl.querySelector("[data-act='insert']").addEventListener("click", function () {
        if (state.busy) return;
        const scheduleId = parseInt(stageEl.querySelector("[data-dll-id]").value, 10);
        const showTime = stageEl.querySelector("[data-dll-time]").value.trim() || "22:00";
        const price = parseFloat(stageEl.querySelector("[data-dll-price]").value) || 150;
        if (isNaN(scheduleId)) return;

        clearHighlights();
        const wasEmpty = state.nodes.length === 0;
        state.nodes.push({ scheduleId: scheduleId, movieId: 105, hallId: 2, showTime: showTime, price: price });
        state.rewireIdx = state.nodes.length - 1;
        state.narrationType = "success";
        state.narrationAr = wasEmpty
          ? `القائمة كانت فارغة: head = newnode; tail = newnode; (O(1))`
          : `إضافة فورية عند tail في O(1): tail->next = newnode; newnode->prev = tail; tail = newnode;`;
        state.narrationEn = wasEmpty
          ? `List was empty: head = newnode; tail = newnode; (O(1))`
          : `O(1) tail insert: tail->next = newnode; newnode->prev = tail; tail = newnode;`;
        rerender();
      });

      stageEl.querySelector("[data-act='delete']").addEventListener("click", function () {
        if (state.busy) return;
        const delId = parseInt(stageEl.querySelector("[data-dll-del]").value, 10);
        const idx = state.nodes.findIndex(function (s) { return s.scheduleId === delId; });
        if (idx === -1) {
          state.narrationType = "danger";
          state.narrationAr = `searchById(${delId}) == nullptr — الموعد غير موجود.`;
          state.narrationEn = `searchById(${delId}) == nullptr — Schedule not found.`;
          rerender();
          return;
        }
        clearTimers(state);
        clearHighlights();
        state.busy = true;
        state.deletingIdx = idx;

        let caseAr = "";
        let caseEn = "";
        if (state.nodes.length === 1) {
          caseAr = "حالة 1 (عقدة وحيدة): head == target && tail == target → head = nullptr; tail = nullptr;";
          caseEn = "Case 1 (single node): head == target && tail == target -> head = nullptr; tail = nullptr;";
        } else if (idx === 0) {
          caseAr = "حالة 2 (حذف head): head = head->next; head->prev = nullptr;";
          caseEn = "Case 2 (delete head): head = head->next; head->prev = nullptr;";
        } else if (idx === state.nodes.length - 1) {
          caseAr = "حالة 3 (حذف tail): tail = tail->prev; tail->next = nullptr;";
          caseEn = "Case 3 (delete tail): tail = tail->prev; tail->next = nullptr;";
        } else {
          caseAr = "حالة 4 (عقدة بالوسط): target->prev->next = target->next; target->next->prev = target->prev;";
          caseEn = "Case 4 (middle node): target->prev->next = target->next; target->next->prev = target->prev;";
        }
        state.narrationType = "warn";
        state.narrationAr = caseAr;
        state.narrationEn = caseEn;
        rerender();

        schedule(state, container, function () {
          state.nodes.splice(idx, 1);
          clearHighlights();
          state.busy = false;
          state.narrationType = "success";
          state.narrationAr = `تم حذف الموعد #${delId} وتحديث مؤشري prev/next و head/tail بأمان.`;
          state.narrationEn = `Deleted schedule #${delId}; prev/next and head/tail pointers updated cleanly.`;
          rerender();
        }, 700);
      });
    }

    const whyCard = {
      problemAr: "المستخدم في شاشة مواعيد السينما بيحتاج يتنقل للموعد التالي وللموعد السابق ذهاباً وإياباً.",
      problemEn: "Cinema users browse showtimes both forward (later shows) and backward (earlier shows).",
      altAr: "في Singly Linked List مفيش مؤشر prev، فالتصفح للخلف مستحيل إلا بإعادة المشي من head بتكلفة O(n²) للعرض الكامل.",
      altEn: "A Singly Linked List has no prev pointer, making backward browsing impossible without restarting from head.",
      defenseAr: "DLL بتخزن head و tail و prev/next: إدخال المواعيد الجديدة عند tail بيتم في O(1)، والحذف بيغطي 4 حالات بوضوح تام.",
      defenseEn: "DLL maintains head, tail, prev, and next: appending schedules at tail takes O(1), and deletion cleanly handles all 4 boundary cases."
    };

    const codeData = {
      noteAr: "من src/DoublyLinkedList.cpp — حالات الحذف الـ 4 والتصفح للخلف:",
      noteEn: "From src/DoublyLinkedList.cpp — all 4 delete edge cases & backward walk:",
      snippet:
`if (head == target && tail == target) {
    head = nullptr; tail = nullptr;        // Case 1: only node
} else if (target == head) {
    head = head->next; head->prev = nullptr; // Case 2: head
} else if (target == tail) {
    tail = tail->prev; tail->next = nullptr; // Case 3: tail
} else {
    target->prev->next = target->next;       // Case 4: middle
    target->next->prev = target->prev;
}
delete target; count--;`
    };

    Hub.registerPlayground(Object.assign({}, meta, {
      render: mountPlayground(meta, state, buildStage, whyCard, codeData)
    }));
  })();

  // ==========================================================================
  // 4. Circular Linked List (Repeating Schedules) — Abu Bakr
  // ==========================================================================
  (function registerCLL() {
    function initialRing() {
      return [
        { scheduleId: 201, showTime: "14:00", hallId: 1 },
        { scheduleId: 202, showTime: "18:00", hallId: 1 },
        { scheduleId: 203, showTime: "15:30", hallId: 2 },
        { scheduleId: 204, showTime: "21:30", hallId: 1 }
      ];
    }

    const state = {
      nodes: initialRing(),
      walkerIdx: -1,
      cycleNum: 0,
      cycleBroken: false,
      deletingIdx: -1,
      busy: false,
      narrationType: "info",
      narrationAr: "الشرط الأساسي (Invariant): في القائمة غير الفارغة دائماً tail->next == head. جرّب تشغيل دورتين أو فك الدائرة!",
      narrationEn: "Key Invariant: when non-empty, tail->next == head. Try 'Run 2 Cycles' or 'Break Cycle & Destroy'!",
      timers: []
    };

    const meta = {
      id: "cll",
      order: 4,
      ownerId: "abubakr",
      ownerName: "Abu Bakr",
      file: "include/CircularLinkedList.h & src/CircularLinkedList.cpp",
      titleAr: "4. القائمة الدائرية (Circular Linked List)",
      titleEn: "4. Circular Linked List — Repeating Schedules",
      dsTag: "Circular Linked List",
      complexity: "O(1) tail->next==head"
    };

    function renderRingSvg() {
      const W = 460;
      const H = 310;
      const cx = W / 2;
      const cy = H / 2;
      const R = 102;
      const n = state.nodes.length;

      if (n === 0) {
        return `
          <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:460px;height:auto;">
            <circle cx="${cx}" cy="${cy}" r="74" fill="none" stroke="rgba(148,163,184,0.28)" stroke-dasharray="6 6" stroke-width="2"/>
            <text x="${cx}" y="${cy - 6}" text-anchor="middle" fill="#94a3b8" font-size="14" font-family="Consolas,monospace">head = nullptr</text>
            <text x="${cx}" y="${cy + 16}" text-anchor="middle" fill="#94a3b8" font-size="14" font-family="Consolas,monospace">tail = nullptr (count = 0)</text>
          </svg>
        `;
      }

      const pts = state.nodes.map(function (_, i) {
        const ang = (-Math.PI / 2) + (2 * Math.PI * i) / n;
        return { x: cx + R * Math.cos(ang), y: cy + R * Math.sin(ang), ang: ang };
      });

      let edgesSvg = "";
      for (let i = 0; i < n; i++) {
        const isWrap = i === n - 1;
        if (isWrap && state.cycleBroken) {
          // Draw broken link ending at nullptr
          const p = pts[i];
          const nx = p.x + 42 * Math.cos(p.ang + 0.55);
          const ny = p.y + 42 * Math.sin(p.ang + 0.55);
          edgesSvg += `
            <line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"
              stroke="#f87171" stroke-width="2.5" stroke-dasharray="5 4"/>
            <text x="${nx.toFixed(1)}" y="${(ny - 6).toFixed(1)}" text-anchor="middle" fill="#f87171"
              font-size="11" font-weight="bold" font-family="Consolas,monospace">tail->next = nullptr</text>
          `;
          continue;
        }
        const j = (i + 1) % n;
        if (n === 1) {
          edgesSvg += `
            <path d="M ${(pts[0].x + 26).toFixed(1)} ${(pts[0].y - 12).toFixed(1)} C ${(pts[0].x + 76).toFixed(1)} ${(pts[0].y - 52).toFixed(1)}, ${(pts[0].x + 76).toFixed(1)} ${(pts[0].y + 52).toFixed(1)}, ${(pts[0].x + 28).toFixed(1)} ${(pts[0].y + 12).toFixed(1)}"
              fill="none" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#cll-arr-wrap)"/>
          `;
        } else {
          const a = pts[i];
          const b = pts[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          const pad = 31;
          const x1 = a.x + ux * pad;
          const y1 = a.y + uy * pad;
          const x2 = b.x - ux * (pad + 4);
          const y2 = b.y - uy * (pad + 4);
          // slight outward curve
          const mx = (x1 + x2) / 2 + (uy * 14);
          const my = (y1 + y2) / 2 - (ux * 14);
          const stroke = isWrap ? "#fbbf24" : "#38bdf8";
          const marker = isWrap ? "url(#cll-arr-wrap)" : "url(#cll-arr)";
          edgesSvg += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"
            fill="none" stroke="${stroke}" stroke-width="${isWrap ? "3" : "2.2"}" ${isWrap ? 'stroke-dasharray="6 3"' : ""} marker-end="${marker}"/>`;
          if (isWrap) {
            edgesSvg += `<text x="${(mx - 10).toFixed(1)}" y="${(my - 8).toFixed(1)}" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="bold" font-family="Consolas,monospace">tail->next == head</text>`;
          }
        }
      }

      let nodesSvg = "";
      state.nodes.forEach(function (s, i) {
        const p = pts[i];
        const isActive = state.walkerIdx === i;
        const isDel = state.deletingIdx === i;
        const fill = isDel ? "#451a1a" : isActive ? "#064e3b" : "#0f172a";
        const stroke = isDel ? "#f87171" : isActive ? "#34d399" : i === 0 ? "#38bdf8" : "#64748b";
        nodesSvg += `
          <g>
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="29" fill="${fill}" stroke="${stroke}" stroke-width="${isActive || isDel ? 3.5 : 2}"/>
            <text x="${p.x.toFixed(1)}" y="${(p.y - 3).toFixed(1)}" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold" font-family="Consolas,monospace">#${s.scheduleId}</text>
            <text x="${p.x.toFixed(1)}" y="${(p.y + 13).toFixed(1)}" text-anchor="middle" fill="#93c5fd" font-size="11" font-family="Consolas,monospace">${esc(s.showTime)}</text>
          </g>
        `;
        if (i === 0) {
          nodesSvg += `<text x="${p.x.toFixed(1)}" y="${(p.y - 36).toFixed(1)}" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="bold" font-family="Consolas,monospace">HEAD</text>`;
        }
        if (i === n - 1) {
          nodesSvg += `<text x="${(p.x - (n === 1 ? 0 : 42)).toFixed(1)}" y="${(p.y + (n === 1 ? 44 : 4)).toFixed(1)}" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="bold" font-family="Consolas,monospace">TAIL</text>`;
        }
      });

      return `
        <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:460px;height:auto;">
          <defs>
            <marker id="cll-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8"/>
            </marker>
            <marker id="cll-arr-wrap" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#fbbf24"/>
            </marker>
          </defs>
          <text x="${cx}" y="${cy}" text-anchor="middle" fill="#94a3b8" font-size="12" font-family="Consolas,monospace">
            ${state.cycleNum > 0 ? `Cycle ${state.cycleNum}/2` : `count = ${n}`}
          </text>
          ${edgesSvg}
          ${nodesSvg}
        </svg>
      `;
    }

    function buildStage(stageEl, container, rerender) {
      stageEl.innerHTML = `
        <div class="pgl-controls">
          <button type="button" class="pgl-btn" data-act="cycles" ${state.busy ? "disabled" : ""}>
            ${esc(t("↻ تشغيل دورتين (displayCycle(2))", "↻ Run 2 Cycles (displayCycle(2))"))}
          </button>
          <button type="button" class="pgl-btn danger" data-act="destroy" ${state.busy ? "disabled" : ""}>
            ${esc(t("✂ فك الدائرة وتدمير القائمة (~CLL)", "✂ Break Cycle (tail->next = nullptr) & Destroy"))}
          </button>
          <button type="button" class="pgl-btn success" data-act="add" ${state.busy ? "disabled" : ""}>
            ${esc(t("+ إضافة عرض متكرر", "+ Insert Repeating Show"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="restore">
            ${esc(t("استعادة الحلقة", "Restore Ring"))}
          </button>
        </div>

        <div class="pgl-svg-box">${renderRingSvg()}</div>

        <div class="pgl-narration ${state.narrationType}">
          ${esc(t(state.narrationAr, state.narrationEn))}
        </div>
      `;

      stageEl.querySelector("[data-act='restore']").addEventListener("click", function () {
        clearTimers(state);
        state.busy = false;
        state.walkerIdx = -1;
        state.cycleNum = 0;
        state.cycleBroken = false;
        state.deletingIdx = -1;
        state.nodes = initialRing();
        state.narrationType = "info";
        state.narrationAr = "تمت استعادة الحلقة الدائرية (tail->next == head).";
        state.narrationEn = "Restored Circular Linked List ring (tail->next == head).";
        rerender();
      });

      stageEl.querySelector("[data-act='add']").addEventListener("click", function () {
        if (state.busy) return;
        if (state.cycleBroken) state.cycleBroken = false;
        let maxId = 200;
        state.nodes.forEach(function (s) { if (s.scheduleId > maxId) maxId = s.scheduleId; });
        const nextId = maxId + 1;
        const times = ["11:00", "16:30", "20:00", "23:45"];
        const showTime = times[state.nodes.length % times.length];
        state.nodes.push({ scheduleId: nextId, showTime: showTime, hallId: 3 });
        state.walkerIdx = state.nodes.length - 1;
        state.narrationType = "success";
        state.narrationAr = `insertSchedule(#${nextId}): tail->next = newNode; newNode->next = head; tail = newNode; الدائرة ما زالت مغلقة!`;
        state.narrationEn = `insertSchedule(#${nextId}): tail->next = newNode; newNode->next = head; tail = newNode; Ring invariant preserved!`;
        rerender();
      });

      stageEl.querySelector("[data-act='cycles']").addEventListener("click", function () {
        if (state.busy) return;
        if (state.nodes.length === 0) {
          state.narrationType = "warn";
          state.narrationAr = "القائمة فارغة — اضغط 'استعادة الحلقة' أولاً.";
          state.narrationEn = "List is empty — click 'Restore Ring' first.";
          rerender();
          return;
        }
        clearTimers(state);
        state.busy = true;
        state.cycleBroken = false;
        state.deletingIdx = -1;
        const n = state.nodes.length;
        const totalSteps = n * 2;
        let step = 0;

        function tick() {
          const idx = step % n;
          const r = Math.floor(step / n) + 1;
          state.walkerIdx = idx;
          state.cycleNum = r;
          const s = state.nodes[idx];
          const wrapped = step === n;
          state.narrationType = wrapped ? "warn" : "info";
          state.narrationAr = wrapped
            ? `عبور جسر tail->next == head! بداية الدورة 2 من #${s.scheduleId} (${s.showTime}).`
            : `Cycle ${r}/2: عند #${s.scheduleId} (${s.showTime}) — الحلقات مقيدة بـ count=${n} لمنع التكرار اللانهائي.`;
          state.narrationEn = wrapped
            ? `Crossed tail->next == head bridge! Starting Cycle 2 at #${s.scheduleId} (${s.showTime}).`
            : `Cycle ${r}/2: at #${s.scheduleId} (${s.showTime}) — bounded by count=${n} to avoid infinite loop.`;
          rerender();

          step++;
          if (step < totalSteps) {
            schedule(state, container, tick, 420);
          } else {
            schedule(state, container, function () {
              state.walkerIdx = -1;
              state.cycleNum = 0;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = "انتهت الدورتان بنجاح (displayCycle(2)) بفضل الحلقة المقيدة بـ count.";
              state.narrationEn = "Completed 2 full cycles (displayCycle(2)) cleanly without infinite loop.";
              rerender();
            }, 420);
          }
        }
        tick();
      });

      stageEl.querySelector("[data-act='destroy']").addEventListener("click", function () {
        if (state.busy) return;
        if (state.nodes.length === 0) {
          state.narrationType = "warn";
          state.narrationAr = "القائمة مدمرة بالفعل (head == nullptr).";
          state.narrationEn = "List already destroyed (head == nullptr).";
          rerender();
          return;
        }
        clearTimers(state);
        state.busy = true;
        state.walkerIdx = -1;
        state.cycleNum = 0;
        // Step 1: Break the cycle
        state.cycleBroken = true;
        state.narrationType = "warn";
        state.narrationAr = "خطوة 1 في ~CircularLinkedList(): tail->next = nullptr; (فك الدائرة حتى لا يدخل while في حلقة لا نهائية!)";
        state.narrationEn = "Step 1 in ~CircularLinkedList(): tail->next = nullptr; (breaks circle so while(current != nullptr) terminates!)";
        rerender();

        function deleteNext() {
          if (state.nodes.length === 0) {
            state.deletingIdx = -1;
            state.cycleBroken = false;
            state.busy = false;
            state.narrationType = "success";
            state.narrationAr = "تم تحرير جميع العقد! head = nullptr; tail = nullptr; count = 0; (صفر تسريب ذاكرة).";
            state.narrationEn = "All nodes deleted! head = nullptr; tail = nullptr; count = 0; (0 memory leaks).";
            rerender();
            return;
          }
          state.deletingIdx = 0;
          const gone = state.nodes[0];
          state.narrationType = "danger";
          state.narrationAr = `delete current (#${gone.scheduleId}); current = nextNode;`;
          state.narrationEn = `delete current (#${gone.scheduleId}); current = nextNode;`;
          rerender();

          schedule(state, container, function () {
            state.nodes.shift();
            state.deletingIdx = -1;
            schedule(state, container, deleteNext, 260);
          }, 320);
        }

        schedule(state, container, deleteNext, 750);
      });
    }

    const whyCard = {
      problemAr: "بعض عروض السينما يومية/أسبوعية متكررة (بعد آخر حفلة بالليل بنرجع لأول حفلة في اليوم التالي تلقائياً).",
      problemEn: "Daily/weekly repeating schedules wrap naturally from the last showtime back to the first.",
      altAr: "في القائمة الخطية العادية، لما نوصل لـ tail بنوصل لـ nullptr ونضطر نرجع لـ head يدوياً من بره.",
      altEn: "A standard linear list ends at nullptr, requiring external reset logic to loop back to head.",
      defenseAr: "في ~CircularLinkedList() لازم نفك الدائرة الأول بـ tail->next = nullptr قبل حلقة while(current != nullptr)، وفي display/delete بنعد بـ count عشان مانلفش للأبد.",
      defenseEn: "Crucial defense point: ~CircularLinkedList() sets tail->next = nullptr before deleting nodes, and operations bound loops by count to prevent infinite loops."
    };

    const codeData = {
      noteAr: "من src/CircularLinkedList.cpp — الـ Destructor فكّاك الدائرة:",
      noteEn: "From src/CircularLinkedList.cpp — cycle-breaking destructor:",
      snippet:
`CircularLinkedList::~CircularLinkedList() {
    if (tail != nullptr) {
        tail->next = nullptr; // Break the circle first!
    }
    CLLNode* current = head;
    while (current != nullptr) {
        CLLNode* nextNode = current->next;
        delete current;
        current = nextNode;
    }
    head = nullptr; tail = nullptr; count = 0;
}`
    };

    Hub.registerPlayground(Object.assign({}, meta, {
      render: mountPlayground(meta, state, buildStage, whyCard, codeData)
    }));
  })();

  // ==========================================================================
  // 5. BookingStack (LIFO History & Undo) — Abdullah Mousa
  // ==========================================================================
  (function registerStack() {
    function initialStack() {
      // Stored bottom -> top in JS array so index length-1 is topNode
      return [
        { action: "BOOK", ticketId: 5001, customer: "Ahmed Ali", row: 1, col: 2 },
        { action: "BOOK", ticketId: 5002, customer: "Sara Mahmoud", row: 1, col: 3 },
        { action: "BOOK", ticketId: 5003, customer: "Omar Hassan", row: 0, col: 1 }
      ];
    }

    const state = {
      items: initialStack(),
      nextTicket: 5007,
      lastUndone: null,
      highlight: "", // "peek" | "pop" | "push" | ""
      busy: false,
      narrationType: "info",
      narrationAr: "topNode يشير دائماً لأحدث عملية (LIFO). الإضافة والحذف والقراءة كلها في O(1).",
      narrationEn: "topNode always points to the most recent action (LIFO). Push, Pop (Undo), and Peek all run in O(1).",
      timers: []
    };

    const meta = {
      id: "stack",
      order: 5,
      ownerId: "abdullah-mousa",
      ownerName: "Abdullah Mousa",
      file: "include/Stack.h & src/Stack.cpp",
      titleAr: "5. المكدس (Stack LIFO) — سجل الحجز والتراجع",
      titleEn: "5. BookingStack (LIFO) — History & Undo",
      dsTag: "Stack (LIFO)",
      complexity: "O(1) push / pop / peek"
    };

    function buildStage(stageEl, container, rerender) {
      // Render from top (length-1) down to bottom (0)
      let stackHtml = "";
      if (state.items.length === 0) {
        stackHtml = `<div class="pgl-nullptr" style="margin:auto;">topNode == nullptr (isEmpty() == true)</div>`;
      } else {
        for (let i = state.items.length - 1; i >= 0; i--) {
          const it = state.items[i];
          const isTop = i === state.items.length - 1;
          const cls = [
            "pgl-stack-item",
            isTop ? "top" : "",
            isTop && state.highlight === "peek" ? "peek" : "",
            isTop && state.highlight === "pop" ? "popping" : ""
          ].filter(Boolean).join(" ");
          stackHtml += `
            <div class="${cls}">
              <div style="display:flex;justify-content:space-between;font-weight:700;">
                <span>${isTop ? "topNode → " : ""}[${esc(it.action)}] #${it.ticketId}</span>
                <span class="pgl-mono">(${it.row},${it.col})</span>
              </div>
              <div style="color:var(--muted,#a5b4d4);font-size:12px;">
                ${esc(it.customer)} | next → ${i > 0 ? "#" + state.items[i - 1].ticketId : "nullptr"}
              </div>
            </div>
          `;
        }
      }

      stageEl.innerHTML = `
        <div class="pgl-controls">
          <select class="pgl-input sm" data-stk-type>
            <option value="BOOK">BOOK</option>
            <option value="CANCEL">CANCEL</option>
          </select>
          <input class="pgl-input" type="text" data-stk-name value="Mona Adel" placeholder="${esc(t("اسم العميل", "Customer Name"))}">
          <button type="button" class="pgl-btn" data-act="push" ${state.busy ? "disabled" : ""}>
            ${esc(t("⬇ دفع عملية push()", "⬇ Push Booking"))}
          </button>
          <button type="button" class="pgl-btn danger" data-act="pop" ${state.busy ? "disabled" : ""}>
            ${esc(t("⬆ تراجع pop() [Undo]", "⬆ Pop (Undo Latest)"))}
          </button>
          <button type="button" class="pgl-btn success" data-act="peek" ${state.busy ? "disabled" : ""}>
            ${esc(t("👁 فحص القمة peek()", "👁 Peek Top"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="reset">
            ${esc(t("إعادة ضبط", "Reset"))}
          </button>
        </div>

        <div class="pgl-stack-stage">
          <div>
            <div class="pgl-mono" style="font-size:12px;margin-bottom:6px;color:var(--accent,#38bdf8);">
              ${esc(t("▲ قمة المكدس (topNode) — الدخول والخروج من هنا فقط", "▲ Stack Top (topNode) — All O(1) ops happen here"))}
            </div>
            <div class="pgl-stack-well">${stackHtml}</div>
          </div>

          <div class="pgl-inspector">
            <div style="font-weight:800;color:var(--accent,#38bdf8);">
              ${esc(t("حالة الـ BookingStack", "BookingStack State"))}
            </div>
            <div class="pgl-kv">
              <span>size()</span>
              <span class="pgl-mono">${state.items.length}</span>
            </div>
            <div class="pgl-kv">
              <span>isEmpty()</span>
              <span class="pgl-mono">${state.items.length === 0 ? "true" : "false"}</span>
            </div>
            <div class="pgl-kv">
              <span>topNode</span>
              <span class="pgl-mono">${state.items.length ? "#" + state.items[state.items.length - 1].ticketId : "nullptr"}</span>
            </div>
            <div style="margin-top:6px;font-size:12.5px;">
              <strong>${esc(t("آخر عملية تم التراجع عنها:", "Last Undone Action:"))}</strong>
              <div class="pgl-mono" style="color:var(--warn,#fbbf24);margin-top:4px;">
                ${state.lastUndone ? `[${esc(state.lastUndone.action)}] #${state.lastUndone.ticketId} (${esc(state.lastUndone.customer)})` : "—"}
              </div>
            </div>
          </div>
        </div>

        <div class="pgl-narration ${state.narrationType}">
          ${esc(t(state.narrationAr, state.narrationEn))}
        </div>
      `;

      stageEl.querySelector("[data-act='push']").addEventListener("click", function () {
        if (state.busy) return;
        const action = stageEl.querySelector("[data-stk-type]").value;
        const customer = stageEl.querySelector("[data-stk-name]").value.trim() || "Guest";
        const tid = state.nextTicket++;
        const r = tid % 5;
        const c = tid % 6;
        state.items.push({ action: action, ticketId: tid, customer: customer, row: r, col: c });
        state.highlight = "push";
        state.narrationType = "success";
        state.narrationAr = `push(#${tid}): newNode->next = topNode; topNode = newNode; count++; (تم في O(1))`;
        state.narrationEn = `push(#${tid}): newNode->next = topNode; topNode = newNode; count++; (O(1))`;
        rerender();
      });

      stageEl.querySelector("[data-act='peek']").addEventListener("click", function () {
        if (state.busy) return;
        if (state.items.length === 0) {
          state.narrationType = "danger";
          state.narrationAr = "peek(): isEmpty() == true → ترجع false بأمان بدون قراءة nullptr!";
          state.narrationEn = "peek(): isEmpty() == true -> returns false safely without dereferencing nullptr!";
          rerender();
          return;
        }
        const top = state.items[state.items.length - 1];
        state.highlight = "peek";
        state.narrationType = "info";
        state.narrationAr = `peek(): القمة هي [${top.action}] تذكرة #${top.ticketId} (${top.customer}) — بدون حذف من المكدس.`;
        state.narrationEn = `peek(): Top is [${top.action}] Ticket #${top.ticketId} (${top.customer}) — count unchanged.`;
        rerender();
      });

      stageEl.querySelector("[data-act='pop']").addEventListener("click", function () {
        if (state.busy) return;
        if (state.items.length === 0) {
          state.narrationType = "danger";
          state.narrationAr = "pop(): المكدس فارغ! isEmpty() ترجع false وتمنع أي Crash.";
          state.narrationEn = "pop(): Stack is empty! isEmpty() returns false safely without crashing.";
          rerender();
          return;
        }
        clearTimers(state);
        state.busy = true;
        state.highlight = "pop";
        const top = state.items[state.items.length - 1];
        state.narrationType = "warn";
        state.narrationAr = `pop() Undo: قراءة #${top.ticketId}، ثم topNode = topNode->next; delete temp;`;
        state.narrationEn = `pop() Undo: reading #${top.ticketId}, then topNode = topNode->next; delete temp;`;
        rerender();

        schedule(state, container, function () {
          state.lastUndone = state.items.pop();
          state.highlight = "";
          state.busy = false;
          state.narrationType = "success";
          state.narrationAr = `تم التراجع عن تذكرة #${top.ticketId} (${top.customer}) وتحرير الذاكرة في O(1).`;
          state.narrationEn = `Undid ticket #${top.ticketId} (${top.customer}) and freed node in O(1).`;
          rerender();
        }, 420);
      });

      stageEl.querySelector("[data-act='reset']").addEventListener("click", function () {
        clearTimers(state);
        state.busy = false;
        state.highlight = "";
        state.lastUndone = null;
        state.items = initialStack();
        state.narrationType = "info";
        state.narrationAr = "تمت استعادة 3 عمليات حجز في المكدس.";
        state.narrationEn = "Restored 3 sample booking actions onto BookingStack.";
        rerender();
      });
    }

    const whyCard = {
      problemAr: "في خيار Undo بالنظام (Option 11)، لازم نتراجع عن أحدث حجز أو إلغاء حصل فوراً.",
      problemEn: "Option 11 (Undo Last Action) must always revert the most recent booking or cancellation first.",
      altAr: "الـ Queue بيطلع أقدم عنصر (FIFO) وده غلط لـ Undo، والبحث في قائمة كاملة عشان آخر عنصر بياخد O(n).",
      altEn: "A Queue removes the oldest item (FIFO) which breaks Undo semantics, while scanning a list takes O(n).",
      defenseAr: "الـ Stack (LIFO) بيحدث topNode فقط في O(1) لـ push و pop و peek، وبيحمي ضد pop على مكدس فاضي بـ isEmpty().",
      defenseEn: "Linked Stack updates topNode in strict O(1) for push/pop/peek, with isEmpty() guards preventing nullptr dereference."
    };

    const codeData = {
      noteAr: "من src/Stack.cpp — push و pop في O(1) مع حماية isEmpty():",
      noteEn: "From src/Stack.cpp — O(1) push and safe pop with isEmpty() check:",
      snippet:
`void BookingStack::push(const BookingAction& action) {
    StackNode* newNode = new StackNode(action);
    newNode->next = topNode;
    topNode = newNode;
    count++;
}

bool BookingStack::pop(BookingAction& outAction) {
    if (isEmpty()) return false; // Safe on empty stack
    outAction = topNode->data;
    StackNode* temp = topNode;
    topNode = topNode->next;
    delete temp;
    count--;
    return true;
}`
    };

    Hub.registerPlayground(Object.assign({}, meta, {
      render: mountPlayground(meta, state, buildStage, whyCard, codeData)
    }));
  })();

  // ==========================================================================
  // 6. WaitlistQueue (FIFO Sold-Out Waitlist) — Mohamed Al-Halisi
  // ==========================================================================
  (function registerQueue() {
    function initialQueue() {
      return [
        { scheduleId: 201, customerName: "Karim Adel", phone: "0101-234-5678" },
        { scheduleId: 201, customerName: "Layla Samir", phone: "0112-987-6543" },
        { scheduleId: 201, customerName: "Tarek Nabil", phone: "0120-555-0199" }
      ];
    }

    const state = {
      items: initialQueue(),
      highlightIdx: -1,
      highlightKind: "", // "match" | "deleting" | "rewire" | ""
      lastServed: null,
      busy: false,
      narrationType: "info",
      narrationAr: "الخروج من frontNode والدخول من rearNode (FIFO) — الأول في الوصول هو الأول في الحصول على المقعد المتاح!",
      narrationEn: "Serve from frontNode, join at rearNode (FIFO) — First-In, First-Out guarantees waitlist fairness!",
      timers: []
    };

    const meta = {
      id: "queue",
      order: 6,
      ownerId: "mohamed",
      ownerName: "Mohamed Al-Halisi",
      file: "include/Queue.h & src/Queue.cpp",
      titleAr: "6. الطابور (Queue FIFO) — قائمة الانتظار",
      titleEn: "6. WaitlistQueue (FIFO) — Sold-Out Waitlist",
      dsTag: "Queue (FIFO)",
      complexity: "O(1) enqueue / dequeue"
    };

    function buildStage(stageEl, container, rerender) {
      let lineHtml = "";
      if (state.items.length === 0) {
        lineHtml = `
          <span class="pgl-ptr-tag">frontNode = nullptr</span>
          <span class="pgl-nullptr">No one is waiting (count = 0)</span>
          <span class="pgl-ptr-tag tail">rearNode = nullptr</span>
        `;
      } else {
        lineHtml = `<span class="pgl-ptr-tag">frontNode (Exit)</span><span class="pgl-arrow">→</span>`;
        state.items.forEach(function (q, idx) {
          const cls = [
            "pgl-node",
            state.highlightIdx === idx ? state.highlightKind : ""
          ].filter(Boolean).join(" ");
          lineHtml += `
            <div class="${cls}">
              <div class="pgl-node-top">
                <span>#${idx + 1} Wait</span>
                <span>Sched ${q.scheduleId}</span>
              </div>
              <div class="pgl-node-body">
                <strong>${esc(q.customerName)}</strong>
                <span class="pgl-mono" style="font-size:11px;color:var(--muted,#a5b4d4);">${esc(q.phone)}</span>
              </div>
              <div class="pgl-node-ptrs">
                <span>${idx === 0 ? "FRONT" : idx === state.items.length - 1 ? "REAR" : "WAIT"}</span>
                <span>next:${idx === state.items.length - 1 ? "nullptr" : "→"}</span>
              </div>
            </div>
            <span class="pgl-arrow">→</span>
          `;
        });
        lineHtml += `<span class="pgl-nullptr">nullptr</span><span class="pgl-arrow">←</span><span class="pgl-ptr-tag tail">rearNode (Join)</span>`;
      }

      stageEl.innerHTML = `
        <div class="pgl-controls">
          <input class="pgl-input" type="text" data-q-name value="Hana Sherif" placeholder="${esc(t("اسم العميل", "Customer Name"))}">
          <input class="pgl-input" type="text" data-q-phone value="0109-333-4422" placeholder="${esc(t("الموبايل", "Phone"))}">
          <button type="button" class="pgl-btn" data-act="enqueue" ${state.busy ? "disabled" : ""}>
            ${esc(t("+ انضمام للطابور enqueue()", "+ Enqueue (Join Rear)"))}
          </button>
          <button type="button" class="pgl-btn success" data-act="dequeue" ${state.busy ? "disabled" : ""}>
            ${esc(t("✓ فضّى مقعد! dequeue()", "✓ Seat Freed! Dequeue Front"))}
          </button>
          <button type="button" class="pgl-btn warn" data-act="fairness" ${state.busy ? "disabled" : ""}>
            ${esc(t("تجربة العدالة (Fairness Demo)", "Fairness Demo"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="reset">
            ${esc(t("إعادة ضبط", "Reset"))}
          </button>
        </div>

        <div class="pgl-chain-scroll">
          <div class="pgl-chain">${lineHtml}</div>
        </div>

        <div class="pgl-controls" style="justify-content:space-between;font-size:13px;">
          <span class="pgl-mono">
            size() = <strong>${state.items.length}</strong> |
            frontNode = <strong>${state.items.length ? esc(state.items[0].customerName) : "nullptr"}</strong> |
            rearNode = <strong>${state.items.length ? esc(state.items[state.items.length - 1].customerName) : "nullptr"}</strong>
          </span>
          <span class="pgl-mono" style="color:var(--success,#34d399);">
            ${esc(t("آخر عميل تمت خدمته:", "Last Served:"))} ${state.lastServed ? esc(state.lastServed.customerName) : "—"}
          </span>
        </div>

        <div class="pgl-narration ${state.narrationType}">
          ${esc(t(state.narrationAr, state.narrationEn))}
        </div>
      `;

      stageEl.querySelector("[data-act='enqueue']").addEventListener("click", function () {
        if (state.busy) return;
        const name = stageEl.querySelector("[data-q-name]").value.trim() || "New Guest";
        const phone = stageEl.querySelector("[data-q-phone]").value.trim() || "0100-000-0000";
        const wasEmpty = state.items.length === 0;
        state.items.push({ scheduleId: 201, customerName: name, phone: phone });
        state.highlightIdx = state.items.length - 1;
        state.highlightKind = "rewire";
        state.narrationType = "success";
        state.narrationAr = wasEmpty
          ? `enqueue("${name}"): الطابور كان فاضي ← frontNode = newNode; rearNode = newNode;`
          : `enqueue("${name}"): rearNode->next = newNode; rearNode = newNode; count++; (في O(1))`;
        state.narrationEn = wasEmpty
          ? `enqueue("${name}"): Queue was empty -> frontNode = newNode; rearNode = newNode;`
          : `enqueue("${name}"): rearNode->next = newNode; rearNode = newNode; count++; (O(1))`;
        rerender();
      });

      function doDequeue(cb) {
        if (state.items.length === 0) {
          state.narrationType = "danger";
          state.narrationAr = "dequeue(): الطابور فارغ! isEmpty() ترجع false بأمان.";
          state.narrationEn = "dequeue(): Queue is empty! isEmpty() returns false safely.";
          rerender();
          if (cb) cb();
          return;
        }
        state.busy = true;
        state.highlightIdx = 0;
        state.highlightKind = "deleting";
        const front = state.items[0];
        state.narrationType = "warn";
        state.narrationAr = `تقديم المقعد لـ frontNode (${front.customerName})! تحريك frontNode = frontNode->next; delete temp;`;
        state.narrationEn = `Serving frontNode (${front.customerName})! Advancing frontNode = frontNode->next; delete temp;`;
        rerender();

        schedule(state, container, function () {
          state.lastServed = state.items.shift();
          state.highlightIdx = -1;
          state.highlightKind = "";
          state.busy = false;
          if (state.items.length === 0) {
            state.narrationType = "warn";
            state.narrationAr = `خدمنا ${front.customerName}! count وصل 0 ← مهم جداً: rearNode = nullptr; لمنع dangling pointer!`;
            state.narrationEn = `Served ${front.customerName}! count == 0 -> Critical edge case: rearNode = nullptr; prevents dangling pointer!`;
          } else {
            state.narrationType = "success";
            state.narrationAr = `خدمنا ${front.customerName} بعدالة FIFO! frontNode الآن يشير إلى ${state.items[0].customerName}.`;
            state.narrationEn = `Served ${front.customerName} fairly (FIFO)! frontNode is now ${state.items[0].customerName}.`;
          }
          rerender();
          if (cb) cb();
        }, 480);
      }

      stageEl.querySelector("[data-act='dequeue']").addEventListener("click", function () {
        if (state.busy) return;
        clearTimers(state);
        doDequeue();
      });

      stageEl.querySelector("[data-act='fairness']").addEventListener("click", function () {
        if (state.busy) return;
        clearTimers(state);
        state.busy = true;
        state.narrationType = "info";
        state.narrationAr = "تجربة العدالة: العميل الجديد ينضم عند rearNode، بينما الأولوية تظل لأقدم شخص في frontNode...";
        state.narrationEn = "Fairness Demo: New arrival joins rearNode, while the longest-waiting guest at frontNode is served first...";
        state.items.push({ scheduleId: 201, customerName: "VIP Latecomer", phone: "0155-999-1111" });
        state.highlightIdx = state.items.length - 1;
        state.highlightKind = "rewire";
        rerender();

        schedule(state, container, function () {
          state.busy = false;
          doDequeue();
        }, 700);
      });

      stageEl.querySelector("[data-act='reset']").addEventListener("click", function () {
        clearTimers(state);
        state.busy = false;
        state.highlightIdx = -1;
        state.highlightKind = "";
        state.lastServed = null;
        state.items = initialQueue();
        state.narrationType = "info";
        state.narrationAr = "تمت استعادة طابور الانتظار (3 عملاء بترتيب الوصول).";
        state.narrationEn = "Reset WaitlistQueue to 3 waiting customers in arrival order.";
        rerender();
      });
    }

    const whyCard = {
      problemAr: "لما عرض سينما يتملي بالكامل (hasAvailableSeat() == false)، بنحط العملاء في قائمة انتظار عادلة لحد ما يتلغي حجز.",
      problemEn: "When a show sells out (hasAvailableSeat() == false), customers wait fairly until a seat opens.",
      altAr: "الـ Stack هيظلم أول واحد جه وهيخدم آخر واحد (LIFO)! والمصفوفة العادية هتحتاج إزاحة O(n) عند كل dequeue.",
      altEn: "A Stack (LIFO) would unfairly serve the latest arrival first, while a plain array requires O(n) shifting on dequeue.",
      defenseAr: "وجود frontNode و rearNode بيخلي enqueue و dequeue الاتنين في O(1)، وأهم حالة خاصة: لما count يوصل 0 لازم نخلي rearNode = nullptr.",
      defenseEn: "Maintaining both frontNode and rearNode gives O(1) enqueue & dequeue; critical edge case: reset rearNode = nullptr when count reaches 0."
    };

    const codeData = {
      noteAr: "من src/Queue.cpp — الإضافة في O(1) وحالة إفراغ آخر عنصر:",
      noteEn: "From src/Queue.cpp — O(1) enqueue/dequeue & last-element rearNode reset:",
      snippet:
`void WaitlistQueue::enqueue(const WaitlistEntry& entry) {
    QueueNode* newNode = new QueueNode(entry);
    if (rearNode == nullptr) { frontNode = rearNode = newNode; }
    else { rearNode->next = newNode; rearNode = newNode; }
    count++;
}

bool WaitlistQueue::dequeue(WaitlistEntry& outEntry) {
    if (isEmpty()) return false;
    outEntry = frontNode->data;
    QueueNode* temp = frontNode;
    frontNode = frontNode->next;
    delete temp;
    count--;
    if (count == 0) rearNode = nullptr; // Crucial edge case!
    return true;
}`
    };

    Hub.registerPlayground(Object.assign({}, meta, {
      render: mountPlayground(meta, state, buildStage, whyCard, codeData)
    }));
  })();
})();
