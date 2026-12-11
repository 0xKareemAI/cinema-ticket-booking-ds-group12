/* ============================================================================
 * Group 12 — Cinema & Event Ticket Booking System ("Cinema DS Quest")
 * File: hub/playgrounds-linear.js (Bright Light-Theme Colorful Game UI)
 * Playgrounds 1..6:
 *   1. seats-2d  (Saif Ebrahim)     — 2D Seat Matrix (Hall::seats[5][6])
 *   2. sll       (Ziad Shouq DS)    — Singly Linked List (Movie Catalog)
 *   3. dll       (Ziad Hosny)       — Doubly Linked List (Movie Schedules)
 *   4. cll       (Abu Bakr)         — Circular Linked List (Repeating Schedules)
 *   5. stack     (Abdullah Mousa)   — BookingStack (LIFO History & Undo)
 *   6. queue     (Mohamed Al-Halisi) — WaitlistQueue (FIFO Sold-Out Waitlist)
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
  // Scoped Bright Light-Theme Tactile Game Styles
  // --------------------------------------------------------------------------
  function injectStyles() {
    if (document.getElementById("pg-linear-styles")) return;
    const style = document.createElement("style");
    style.id = "pg-linear-styles";
    style.textContent = `
      .pgl-wrap { display: grid; gap: 14px; color: #0F172A; }
      .pgl-mine-banner {
        display: flex; flex-wrap: wrap; justify-content: space-between;
        align-items: center; gap: 10px; padding: 10px 14px;
        background: #FFFBEB; border: 2px solid #F59E0B;
        border-radius: 14px; font-size: 13px; font-weight: 800; color: #92400E;
      }

      /* 2-Column Desktop Card Layout (60% Main Stage / 40% Side Panel) */
      .pgl-grid-2col {
        display: grid;
        grid-template-columns: minmax(0, 1.5fr) minmax(300px, 1fr);
        gap: 16px;
        align-items: start;
      }
      @media (max-width: 960px) {
        .pgl-grid-2col { grid-template-columns: 1fr; }
      }

      .pgl-stage {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 16px;
        display: grid;
        gap: 14px;
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
      }

      .pgl-side {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 14px;
        display: grid;
        gap: 12px;
        box-shadow: 0 4px 16px rgba(15, 23, 42, 0.05);
      }

      /* Tactile Sub-Tabs inside Side Panel */
      .pgl-tabs {
        display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
        background: #F8FAFC; padding: 5px; border-radius: 12px;
        border: 1px solid #E2E8F0;
      }
      .pgl-tab-btn {
        padding: 8px 10px; border-radius: 9px; border: 1px solid transparent;
        background: transparent; color: #475569; font-weight: 800;
        font-size: 13px; cursor: pointer; transition: all 0.12s ease;
      }
      .pgl-tab-btn.active {
        background: #FFFFFF; color: #0284C7; border-color: #BAE6FD;
        box-shadow: 0 2px 6px rgba(14, 165, 233, 0.14);
      }

      /* Controls & 3D Tactile Buttons */
      .pgl-controls {
        display: flex; flex-wrap: wrap; gap: 8px; align-items: center;
      }
      .pgl-input {
        padding: 8px 11px; border-radius: 11px;
        border: 2px solid #CBD5E1; background: #FFFFFF; color: #0F172A;
        font-size: 13px; font-weight: 600; min-width: 96px;
        outline: none; transition: border-color 0.15s ease;
      }
      .pgl-input:focus { border-color: #0EA5E9; }
      .pgl-input.sm { width: 72px; min-width: 72px; }

      .pgl-btn {
        padding: 9px 14px; border-radius: 14px;
        border: 1px solid #0284C7; border-bottom: 4px solid #0369A1;
        font-size: 13px; font-weight: 800; cursor: pointer;
        background: #0EA5E9; color: #FFFFFF;
        transition: transform 0.08s ease, border-bottom-width 0.08s ease, filter 0.12s ease;
      }
      .pgl-btn:hover:not(:disabled) { filter: brightness(1.05); }
      .pgl-btn:active:not(:disabled) { transform: translateY(3px); border-bottom-width: 1px; }
      .pgl-btn:disabled { opacity: 0.5; cursor: not-allowed; }

      .pgl-btn.secondary {
        background: #FFFFFF; color: #0F172A;
        border-color: #CBD5E1; border-bottom-color: #94A3B8;
      }
      .pgl-btn.success {
        background: #22C55E; color: #FFFFFF;
        border-color: #16A34A; border-bottom-color: #15803D;
      }
      .pgl-btn.warn {
        background: #F59E0B; color: #FFFFFF;
        border-color: #D97706; border-bottom-color: #B45309;
      }
      .pgl-btn.danger {
        background: #F43F5E; color: #FFFFFF;
        border-color: #E11D48; border-bottom-color: #BE123C;
      }
      .pgl-btn.violet {
        background: #8B5CF6; color: #FFFFFF;
        border-color: #7C3AED; border-bottom-color: #6D28D9;
      }

      /* Narration Banner */
      .pgl-narration {
        padding: 11px 14px; border-radius: 12px;
        background: #EFF6FF; border: 1px solid #BFDBFE;
        color: #1E3A8A; font-size: 13.5px; font-weight: 600; line-height: 1.55;
      }
      .pgl-narration.warn { background: #FFFBEB; border-color: #FDE68A; color: #92400E; }
      .pgl-narration.success { background: #ECFDF5; border-color: #A7F3D0; color: #065F46; }
      .pgl-narration.danger { background: #FFF1F2; border-color: #FECDD3; color: #9F1239; }

      /* 2D Seat Matrix */
      .pgl-seat-layout {
        display: grid; grid-template-columns: minmax(270px, 1.35fr) minmax(220px, 1fr);
        gap: 14px; align-items: start;
      }
      @media (max-width: 780px) { .pgl-seat-layout { grid-template-columns: 1fr; } }
      .pgl-screen-bar {
        text-align: center; padding: 7px; margin-bottom: 10px; border-radius: 10px;
        background: linear-gradient(90deg, #F8FAFC, #E0F2FE, #F8FAFC);
        border: 1px solid #BAE6FD; font-size: 12px; font-weight: 800;
        letter-spacing: 0.8px; color: #0369A1;
      }
      .pgl-seat-grid {
        display: grid; grid-template-columns: 30px repeat(6, minmax(40px, 1fr));
        gap: 6px; align-items: center; direction: ltr;
        background: #F8FAFC; padding: 10px; border-radius: 14px;
        border: 1px solid #E2E8F0;
      }
      .pgl-grid-hdr {
        text-align: center; font-size: 12px; font-weight: 800;
        color: #64748B; font-family: Consolas, ui-monospace, monospace;
      }
      .pgl-seat-cell {
        height: 44px; border-radius: 10px;
        border: 1px solid #4ADE80; border-bottom: 3px solid #16A34A;
        background: #ECFDF5; color: #15803D;
        font-family: Consolas, ui-monospace, monospace; font-weight: 800; font-size: 13px;
        cursor: pointer; display: flex; flex-direction: column;
        align-items: center; justify-content: center; line-height: 1.1;
        transition: transform 0.1s ease, background 0.15s ease;
      }
      .pgl-seat-cell:hover { transform: translateY(-1px); background: #D1FAE5; }
      .pgl-seat-cell.booked {
        background: #FFF1F2; border-color: #FB7185; border-bottom-color: #E11D48;
        color: #BE123C;
      }
      .pgl-seat-cell.booked:hover { background: #FFE4E6; }
      .pgl-seat-cell.inspected {
        box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.45);
      }
      .pgl-seat-sub { font-size: 10px; opacity: 0.85; font-weight: 600; }

      .pgl-inspector {
        background: #F8FAFC; border: 1px solid #E2E8F0;
        border-radius: 14px; padding: 13px; display: grid; gap: 8px;
        font-size: 13px; color: #0F172A;
      }
      .pgl-kv {
        display: flex; justify-content: space-between; gap: 8px;
        border-bottom: 1px dashed #CBD5E1; padding-bottom: 5px;
      }
      .pgl-mono { font-family: Consolas, ui-monospace, monospace; direction: ltr; unicode-bidi: embed; }

      /* Linked List Chains (SLL, DLL, Queue) */
      .pgl-chain-scroll {
        overflow-x: auto; padding: 16px 12px;
        background: #F8FAFC; border: 1px solid #E2E8F0;
        border-radius: 14px; direction: ltr;
      }
      .pgl-chain {
        display: inline-flex; align-items: center; gap: 7px; min-height: 98px;
      }
      .pgl-ptr-tag {
        padding: 5px 10px; border-radius: 10px; font-family: Consolas, monospace;
        font-size: 12px; font-weight: 800;
        background: #EFF6FF; color: #0369A1;
        border: 2px solid #38BDF8; white-space: nowrap;
      }
      .pgl-ptr-tag.tail {
        background: #FFFBEB; color: #B45309; border-color: #F59E0B;
      }
      .pgl-ptr-tag.front {
        background: #ECFDF5; color: #15803D; border-color: #22C55E;
      }
      .pgl-ptr-tag.rear {
        background: #F5F3FF; color: #6D28D9; border-color: #8B5CF6;
      }
      .pgl-nullptr {
        padding: 6px 10px; border-radius: 10px; font-family: Consolas, monospace;
        font-size: 12px; font-weight: 800; color: #64748B;
        background: #FFFFFF; border: 2px dashed #CBD5E1;
      }
      .pgl-node {
        min-width: 150px; max-width: 180px; border-radius: 14px;
        background: #FFFFFF; border: 2px solid #CBD5E1;
        border-bottom: 4px solid #94A3B8;
        overflow: hidden; transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
      }
      .pgl-node.visiting {
        border-color: #F59E0B; border-bottom-color: #D97706; background: #FFFBEB;
        box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.25); transform: translateY(-3px);
      }
      .pgl-node.match {
        border-color: #22C55E; border-bottom-color: #15803D; background: #ECFDF5;
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.25); transform: translateY(-4px);
      }
      .pgl-node.rewire {
        border-color: #0EA5E9; border-bottom-color: #0284C7; background: #EFF6FF;
        box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.25);
      }
      .pgl-node.deleting {
        border-color: #F43F5E; border-bottom-color: #BE123C; background: #FFF1F2;
        box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.25);
      }
      .pgl-node-top {
        padding: 5px 9px; font-size: 11px; font-weight: 800;
        background: #EFF6FF; color: #0369A1;
        display: flex; justify-content: space-between;
        font-family: Consolas, monospace;
        border-bottom: 1px solid #E2E8F0;
      }
      .pgl-node-top.violet { background: #F5F3FF; color: #6D28D9; }
      .pgl-node-top.emerald { background: #ECFDF5; color: #15803D; }
      .pgl-node-body { padding: 8px 10px; font-size: 12.5px; color: #0F172A; display: grid; gap: 3px; }
      .pgl-node-ptrs {
        display: flex; justify-content: space-between; gap: 4px;
        padding: 4px 9px; font-size: 10.5px; font-family: Consolas, monospace;
        background: #F8FAFC; border-top: 1px solid #E2E8F0; color: #475569; font-weight: 700;
      }
      .pgl-arrow {
        font-family: Consolas, monospace; font-weight: 900; font-size: 18px;
        color: #0F172A; padding: 0 2px; user-select: none;
      }
      .pgl-arrow.rewire { color: #D97706; transform: scale(1.22); }

      /* Stack vertical view */
      .pgl-stack-stage {
        display: grid; grid-template-columns: minmax(250px, 1.1fr) minmax(210px, 0.9fr);
        gap: 14px; align-items: start;
      }
      @media (max-width: 720px) { .pgl-stack-stage { grid-template-columns: 1fr; } }
      .pgl-stack-well {
        background: #F8FAFC;
        border: 2px solid #CBD5E1; border-top: none;
        border-radius: 0 0 16px 16px;
        padding: 14px; min-height: 220px;
        display: flex; flex-direction: column; gap: 8px; align-items: center;
        direction: ltr;
      }
      .pgl-stack-item {
        width: 100%; max-width: 320px; padding: 10px 12px; border-radius: 12px;
        background: #FFFFFF; border: 2px solid #CBD5E1; border-bottom: 4px solid #94A3B8;
        color: #0F172A; font-size: 12.5px; transition: all 0.18s ease;
      }
      .pgl-stack-item.top {
        background: #EFF6FF; border-color: #0EA5E9; border-bottom-color: #0284C7;
        box-shadow: 0 4px 12px rgba(14, 165, 233, 0.18);
      }
      .pgl-stack-item.peek {
        background: #ECFDF5; border-color: #22C55E; border-bottom-color: #15803D;
      }
      .pgl-stack-item.popping {
        background: #FFF1F2; border-color: #F43F5E; border-bottom-color: #BE123C;
        transform: translateY(-6px); opacity: 0.78;
      }

      /* Decision Pastel Blocks & Light Code Frame */
      .pgl-why-list { display: grid; gap: 10px; }
      .pgl-why-box {
        padding: 11px 13px; border-radius: 12px; font-size: 13px; line-height: 1.55;
        border: 1px solid #E2E8F0; color: #0F172A;
      }
      .pgl-why-box.sky { background: #EFF6FF; border-color: #BFDBFE; }
      .pgl-why-box.rose { background: #FFF1F2; border-color: #FECDD3; }
      .pgl-why-box.emerald { background: #ECFDF5; border-color: #A7F3D0; }

      .pgl-code-frame {
        border: 1px solid #E2E8F0; border-radius: 12px; overflow: hidden;
        background: #F8FAFC;
      }
      .pgl-code-bar {
        padding: 7px 12px; background: #EFF6FF; border-bottom: 1px solid #E2E8F0;
        font-family: Consolas, ui-monospace, monospace; font-size: 12px;
        font-weight: 800; color: #0369A1; direction: ltr; text-align: left;
      }
      .pgl-code {
        margin: 0; padding: 12px; overflow-x: auto;
        background: #F8FAFC; color: #0F172A; border: none;
        font-family: Consolas, ui-monospace, monospace; font-size: 12px;
        line-height: 1.55; direction: ltr; text-align: left;
      }

      .pgl-svg-box {
        background: #F8FAFC; border: 1px solid #E2E8F0;
        border-radius: 14px; padding: 10px; display: flex; justify-content: center;
      }
      .pgl-xp-cta {
        display: grid; gap: 8px; padding-top: 8px; border-top: 1px dashed #E2E8F0;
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
    if (!state.sideTab) state.sideTab = "why";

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
        const shortFile = meta.file.split("&").pop().trim();

        const sideBodyHtml = state.sideTab === "why"
          ? `
            <div class="pgl-why-list">
              <div class="pgl-why-box sky">
                <strong>🎯 ${esc(t("المشكلة في السينما:", "Cinema Problem:"))}</strong><br>
                ${esc(t(whyCard.problemAr, whyCard.problemEn))}
              </div>
              <div class="pgl-why-box rose">
                <strong>🚫 ${esc(t("البديل المرفوض:", "Rejected Alternative:"))}</strong><br>
                ${esc(t(whyCard.altAr, whyCard.altEn))}
              </div>
              <div class="pgl-why-box emerald">
                <strong>🎓 ${esc(t("نقطة الدكتور في المناقشة:", "Professor Defense Key:"))}</strong><br>
                ${esc(t(whyCard.defenseAr, whyCard.defenseEn))}
              </div>
            </div>
          `
          : `
            <div style="font-size:12.5px;color:#475569;font-weight:600;">
              ${esc(t(codeData.noteAr, codeData.noteEn))}
            </div>
            <div class="pgl-code-frame">
              <div class="pgl-code-bar">${esc(shortFile)}</div>
              <pre class="pgl-code"><code>${esc(codeData.snippet)}</code></pre>
            </div>
          `;

        container.innerHTML = `
          <div class="pgl-wrap">
            ${isMine ? `
              <div class="pgl-mine-banner">
                <span>⭐ ${esc(t("مستواك في المناقشة الفردية! جرّب الأزرار وراجع إجابة الدكتور.", "YOUR Individual Defense Level! Experiment below & review the defense key."))}</span>
                <span class="pgl-mono">${esc(meta.ownerName)}</span>
              </div>
            ` : ""}

            <div class="pgl-grid-2col">
              <div class="pgl-stage" data-stage></div>

              <aside class="pgl-side">
                <div class="pgl-tabs" role="tablist">
                  <button type="button" class="pgl-tab-btn ${state.sideTab === "why" ? "active" : ""}" data-sidetab="why">
                    💡 ${esc(t("ليه الهيكل ده؟", "Why?"))}
                  </button>
                  <button type="button" class="pgl-tab-btn ${state.sideTab === "code" ? "active" : ""}" data-sidetab="code">
                    💻 ${esc(t("الكود الحقيقي", "C++ Code"))}
                  </button>
                </div>

                <div>${sideBodyHtml}</div>

                <div class="pgl-xp-cta">
                  <button type="button" class="pgl-btn ${isDone ? "secondary" : "success"}" data-xp-btn ${isDone ? "disabled" : ""} style="width:100%;">
                    ${isDone
                      ? esc(t("✓ تم إكمال المستوى (+100 XP)", "✓ Level Complete (+100 XP)"))
                      : esc(t("أنهيت المستوى! (+100 XP)", "Mark Level Complete (+100 XP)"))}
                  </button>
                </div>
              </aside>
            </div>
          </div>
        `;

        const stageEl = container.querySelector("[data-stage]");
        buildStageFn(stageEl, container, rerender);

        container.querySelectorAll("[data-sidetab]").forEach(function (tabBtn) {
          tabBtn.addEventListener("click", function () {
            state.sideTab = tabBtn.getAttribute("data-sidetab");
            rerender();
          });
        });

        const xpBtn = container.querySelector("[data-xp-btn]");
        if (xpBtn) {
          xpBtn.addEventListener("click", function () {
            if (understoodSet[meta.id] || (typeof Hub.hasBadge === "function" && Hub.hasBadge(meta.id))) return;
            understoodSet[meta.id] = true;
            if (typeof Hub.awardXP === "function") {
              Hub.awardXP(100, meta.id, meta.titleAr, meta.titleEn);
            }
            if (typeof Hub.celebrate === "function") {
              Hub.celebrate();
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
      for (let r = 0; r < MAX_ROWS; r++) g.push([0, 0, 0, 0, 0, 0]);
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
        for (let c = 0; c < MAX_COLS; c++) if (state.seats[r][c] === 1) booked++;
      }
      return booked;
    }

    function buildStage(stageEl, _container, rerender) {
      const booked = countBooked();
      const total = MAX_ROWS * MAX_COLS;
      const avail = total - booked;
      const full = avail === 0;
      const sel = state.selected;
      const selVal = state.seats[sel.r][sel.c];

      let gridHtml = `<div class="pgl-grid-hdr">r\\c</div>`;
      for (let c = 0; c < MAX_COLS; c++) gridHtml += `<div class="pgl-grid-hdr">${c}</div>`;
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
            ${esc(t("قاعة A التجريبية", "Sample Hall A"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="clear">
            ${esc(t("تصفير initSeats()", "Reset All"))}
          </button>
          <span class="pgl-mono" style="font-size:12.5px;margin-inline-start:auto;color:#0F172A;">
            ${esc(t("متاح:", "Avail:"))} <strong>${avail}/${total}</strong> |
            hasAvailableSeat() = <strong style="color:${full ? "#E11D48" : "#15803D"};">${full ? "false" : "true"}</strong>
          </span>
        </div>

        <div class="pgl-seat-layout">
          <div>
            <div class="pgl-screen-bar">${esc(t("شاشة العرض — Hall A (IMAX)", "CINEMA SCREEN — Hall A (IMAX)"))}</div>
            <div class="pgl-seat-grid">${gridHtml}</div>
          </div>

          <div class="pgl-inspector">
            <div style="font-weight:800;color:#0284C7;">
              ${esc(t("فاحص الإحداثيات seats[r][c]", "Inspector: seats[r][c]"))}
            </div>
            <div class="pgl-kv">
              <span>${esc(t("المؤشر", "Index"))}</span>
              <span class="pgl-mono"><strong>seats[${sel.r}][${sel.c}]</strong></span>
            </div>
            <div class="pgl-kv">
              <span>${esc(t("القيمة", "Value"))}</span>
              <span class="pgl-mono">${selVal} (${selVal === 1 ? "[X] Booked" : "[O] Free"})</span>
            </div>
            <div class="pgl-kv">
              <span>${esc(t("الترتيب الخطي", "Row-Major"))}</span>
              <span class="pgl-mono">${sel.r}*6 + ${sel.c} = #${sel.r * MAX_COLS + sel.c}</span>
            </div>
            <div class="pgl-controls" style="margin-top:4px;">
              <input class="pgl-input sm" type="number" data-test-r value="5" aria-label="row">
              <input class="pgl-input sm" type="number" data-test-c value="0" aria-label="col">
              <button type="button" class="pgl-btn secondary" data-act="bounds">
                ${esc(t("اختبر الحدود", "Test Bounds"))}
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
          if (countBooked() === MAX_ROWS * MAX_COLS) {
            state.narrationType = "warn";
            state.narrationAr = "القاعة امتلأت بالكامل (30/30)! hasAvailableSeat() رجّعت false ← تحويل العميل التالي إلى WaitlistQueue.";
            state.narrationEn = "Hall is 100% full (30/30)! hasAvailableSeat() == false -> routing next guest to WaitlistQueue.";
          }
          rerender();
        });
      });

      stageEl.querySelector("[data-act='fill-all']").addEventListener("click", function () {
        for (let r = 0; r < MAX_ROWS; r++) for (let c = 0; c < MAX_COLS; c++) state.seats[r][c] = 1;
        state.narrationType = "warn";
        state.narrationAr = "تم ملء جميع الـ 30 مقعداً! hasAvailableSeat() == false → تفعيل WaitlistQueue::enqueue().";
        state.narrationEn = "All 30 seats filled! hasAvailableSeat() == false -> WaitlistQueue::enqueue() triggered.";
        rerender();
      });

      stageEl.querySelector("[data-act='sample']").addEventListener("click", function () {
        state.seats = createInitialGrid();
        state.selected = { r: 1, c: 2 };
        state.narrationType = "info";
        state.narrationAr = "تمت استعادة قاعة A التجريبية: المقعدان (1,2) و (1,3) محجوزان.";
        state.narrationEn = "Restored Sample Hall A: seats (1,2) and (1,3) booked.";
        rerender();
      });

      stageEl.querySelector("[data-act='clear']").addEventListener("click", function () {
        for (let r = 0; r < MAX_ROWS; r++) for (let c = 0; c < MAX_COLS; c++) state.seats[r][c] = 0;
        state.narrationType = "info";
        state.narrationAr = "initSeats(): كل المقاعد رجعت 0 ([O]).";
        state.narrationEn = "initSeats(): All seats reset to 0 ([O]).";
        rerender();
      });

      stageEl.querySelector("[data-act='bounds']").addEventListener("click", function () {
        const r = parseInt(stageEl.querySelector("[data-test-r]").value, 10);
        const c = parseInt(stageEl.querySelector("[data-test-c]").value, 10);
        if (isNaN(r) || isNaN(c) || r < 0 || r >= MAX_ROWS || c < 0 || c >= MAX_COLS) {
          state.narrationType = "danger";
          state.narrationAr = `حماية الحدود: Invalid seat (${isNaN(r) ? "?" : r}, ${isNaN(c) ? "?" : c}) — الدالة ترجع false بأمان.`;
          state.narrationEn = `Bounds check: Invalid seat (${isNaN(r) ? "?" : r}, ${isNaN(c) ? "?" : c}) — returns false safely!`;
        } else {
          state.selected = { r: r, c: c };
          state.narrationType = "success";
          state.narrationAr = `الإحداثي (${r}, ${c}) صالح داخل [5][6]، القيمة = ${state.seats[r][c]}.`;
          state.narrationEn = `Coordinates (${r}, ${c}) are valid inside [5][6], value = ${state.seats[r][c]}.`;
        }
        rerender();
      });
    }

    const whyCard = {
      problemAr: "كل قاعة سينما أبعادها ثابتة (5 صفوف × 6 أعمدة) وتحتاج حجز وإلغاء فوري بـ (row, col).",
      problemEn: "Each cinema hall has a fixed 5x6 grid needing instant booking & cancellation by (row, col).",
      altAr: "الـ Linked List تحتاج مشي O(R×C) للوصول لمقعد وتستهلك ذاكرة مؤشرات إضافية.",
      altEn: "A Linked List needs O(R×C) traversal to reach a seat and wastes memory on pointers.",
      defenseAr: "المصفوفة 2D تعطي وصولاً مباشراً O(1) عبر seats[r][c] مع فحص حدود، و hasAvailableSeat() تربطنا بالـ Queue عند الامتلاء.",
      defenseEn: "2D Array gives O(1) direct indexing via seats[r][c] with bounds checks, and hasAvailableSeat() triggers WaitlistQueue when full."
    };

    const codeData = {
      noteAr: "فحص الحدود ثم تحديث seats[r][c] في O(1):",
      noteEn: "Bounds check then O(1) update on seats[r][c]:",
      snippet:
`const int MAX_ROWS = 5, MAX_COLS = 6;
int seats[MAX_ROWS][MAX_COLS]; // 0 = [O], 1 = [X]

bool Hall::bookSeat(int r, int c) {
    if (r < 0 || r >= effectiveRows || c < 0 || c >= effectiveCols)
        return false; // Bounds check
    if (seats[r][c] == 1) return false;
    seats[r][c] = 1;  // O(1) direct indexing
    return true;
}

bool Hall::hasAvailableSeat() const {
    for (int i = 0; i < effectiveRows; ++i)
        for (int j = 0; j < effectiveCols; ++j)
            if (seats[i][j] == 0) return true;
    return false; // Full -> WaitlistQueue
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
      narrationAr: "كل Movie في SLLNode بمؤشر next واحد. جرّب الإضافة أو الحذف أو البحث وشاهد إعادة ربط المؤشرات.",
      narrationEn: "Each Movie lives in an SLLNode with one next pointer. Try Insert, Delete by ID, or Search by Title.",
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
        chainHtml += `<span class="pgl-nullptr">nullptr (isEmpty)</span>`;
      } else {
        state.nodes.forEach(function (m, idx) {
          const cls = [
            "pgl-node",
            state.visitingIdx === idx ? "visiting" : "",
            state.matchIdx === idx ? "match" : "",
            state.rewireIdx === idx ? "rewire" : "",
            state.deletingIdx === idx ? "deleting" : ""
          ].filter(Boolean).join(" ");
          const nextLabel = idx === state.nodes.length - 1 ? "nullptr" : "→ #" + state.nodes[idx + 1].id;
          chainHtml += `
            <div class="${cls}">
              <div class="pgl-node-top">
                <span>ID: ${m.id}</span>
                <span>★ ${m.rating}</span>
              </div>
              <div class="pgl-node-body">
                <strong>${esc(m.title)}</strong>
                <span style="color:#64748B;font-size:11px;font-weight:600;">${esc(m.genre)}</span>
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
            ${esc(t("+ إضافة فيلم", "+ Insert Movie"))}
          </button>
        </div>

        <div class="pgl-controls">
          <input class="pgl-input sm" type="number" data-del-id value="${state.nodes.length > 1 ? state.nodes[1].id : 101}" placeholder="ID">
          <button type="button" class="pgl-btn danger" data-act="delete" ${state.busy ? "disabled" : ""}>
            ${esc(t("حذف بالـ ID", "Delete by ID"))}
          </button>
          <input class="pgl-input" type="text" data-search-title value="interstellar" placeholder="${esc(t("بحث بالعنوان", "Search Title"))}">
          <button type="button" class="pgl-btn success" data-act="search" ${state.busy ? "disabled" : ""}>
            ${esc(t("بحث بالعنوان", "Search by Title"))}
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

        const dupIdx = state.nodes.findIndex(function (m) { return m.id === id; });
        if (dupIdx !== -1) {
          clearHighlights();
          state.deletingIdx = dupIdx;
          state.narrationType = "danger";
          state.narrationAr = `searchById(${id}) != nullptr — الفيلم موجود بالفعل! insertMovie ترفض التكرار.`;
          state.narrationEn = `searchById(${id}) != nullptr — Movie ID ${id} already exists! Duplicate rejected.`;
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
          state.narrationAr = `head == nullptr → head = newNode (${id}).`;
          state.narrationEn = `head == nullptr -> head = newNode (${id}).`;
          rerender();
          return;
        }

        let step = 0;
        function walk() {
          state.visitingIdx = step;
          state.narrationType = "info";
          state.narrationAr = `insertMovie: curr عند #${state.nodes[step].id} — نفحص curr->next != nullptr...`;
          state.narrationEn = `insertMovie: curr at #${state.nodes[step].id} — checking curr->next != nullptr...`;
          rerender();

          if (step < state.nodes.length - 1) {
            step++;
            schedule(state, container, walk, 300);
          } else {
            schedule(state, container, function () {
              state.visitingIdx = -1;
              state.rewireIdx = state.nodes.length - 1;
              state.nodes.push(newMovie);
              state.matchIdx = state.nodes.length - 1;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = `تم الربط عند النهاية: curr->next = newNode (${id}: ${title}); count++;`;
              state.narrationEn = `Appended at tail: curr->next = newNode (${id}: ${title}); count++;`;
              rerender();
            }, 320);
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
          state.narrationAr = "isEmpty() == true — القائمة فارغة.";
          state.narrationEn = "isEmpty() == true — list is empty.";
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
              ? `حذف head (#${targetId}): head = curr->next; delete curr;`
              : `إعادة الربط (#${targetId}): prev(${state.nodes[idx - 1].id})->next = curr->next; delete curr;`;
            state.narrationEn = idx === 0
              ? `Deleting head (#${targetId}): head = curr->next; delete curr;`
              : `Pointer rewire (#${targetId}): prev(${state.nodes[idx - 1].id})->next = curr->next; delete curr;`;
            rerender();

            schedule(state, container, function () {
              state.nodes.splice(idx, 1);
              clearHighlights();
              if (idx > 0 && state.nodes[idx - 1]) state.rewireIdx = idx - 1;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = `تم حذف العقدة ${targetId} وتحرير الذاكرة بـ delete curr.`;
              state.narrationEn = `Deleted node ${targetId} and freed memory via delete curr.`;
              rerender();
            }, 600);
            return;
          }

          state.narrationType = "info";
          state.narrationAr = `فحص ID=${curr.id} != ${targetId} → prev = curr; curr = curr->next;`;
          state.narrationEn = `Checking ID=${curr.id} != ${targetId} -> prev = curr; curr = curr->next;`;
          rerender();

          if (idx < state.nodes.length - 1) {
            idx++;
            schedule(state, container, walkDel, 320);
          } else {
            schedule(state, container, function () {
              clearHighlights();
              state.busy = false;
              state.narrationType = "danger";
              state.narrationAr = `curr == nullptr — الفيلم ID=${targetId} غير موجود.`;
              state.narrationEn = `curr == nullptr — Movie ID=${targetId} not found.`;
              rerender();
            }, 320);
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
            state.narrationAr = `تم العثور على "${m.title}" (ID=${m.id}) بعد ${idx + 1} خطوة!`;
            state.narrationEn = `Found "${m.title}" (ID=${m.id}) in ${idx + 1} step(s)!`;
            rerender();
            return;
          }
          state.visitingIdx = idx;
          state.narrationType = "info";
          state.narrationAr = `مقارنة "${m.title}" مع "${query}" → ننتقل لـ p->next...`;
          state.narrationEn = `Comparing "${m.title}" vs "${query}" -> moving to p->next...`;
          rerender();

          if (idx < state.nodes.length - 1) {
            idx++;
            schedule(state, container, stepSearch, 340);
          } else {
            schedule(state, container, function () {
              clearHighlights();
              state.busy = false;
              state.narrationType = "danger";
              state.narrationAr = `وصلنا إلى nullptr — "${query}" غير موجود.`;
              state.narrationEn = `Reached nullptr — "${query}" not found.`;
              rerender();
            }, 340);
          }
        }
        stepSearch();
      });
    }

    const whyCard = {
      problemAr: "كتالوج الأفلام يزيد وينقص ديناميكياً، فنحتاج إضافة وحذف بدون حد أقصى ثابت.",
      problemEn: "The movie catalog grows/shrinks dynamically without a fixed array limit.",
      altAr: "المصفوفة الثابتة تحتاج إزاحة O(n) عند الحذف، والـ DLL تهدر مؤشر prev غير مطلوب للكتالوج.",
      altEn: "A fixed array caps size and shifts on delete; a DLL wastes an extra prev pointer for 1-way catalog scans.",
      defenseAr: "SLL تستهلك مؤشراً واحداً فقط لكل فيلم، وتفك الذاكرة في ~SinglyLinkedList()، وتصدر مصفوفة عبر toArray() للفرز.",
      defenseEn: "SLL uses 1 pointer per node, frees everything in ~SinglyLinkedList(), and exports via toArray() for SearchSort."
    };

    const codeData = {
      noteAr: "حذف عقدة وإعادة ربط prev->next من src/SinglyLinkedList.cpp:",
      noteEn: "Pointer rewiring during deleteMovieById in src/SinglyLinkedList.cpp:",
      snippet:
`bool SinglyLinkedList::deleteMovieById(int movieId) {
    SLLNode* prev = nullptr;
    SLLNode* curr = head;
    while (curr != nullptr && curr->data.id != movieId) {
        prev = curr;
        curr = curr->next;
    }
    if (curr == nullptr) return false;
    if (prev == nullptr) head = curr->next;      // Head case
    else                 prev->next = curr->next; // Bypass node
    delete curr; count--;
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
      narrationAr: "كل DLLNode بها prev و next مع head و tail. جرّب التصفح للأمام (head→next) وللخلف (tail→prev)!",
      narrationEn: "Each DLLNode has prev & next pointers plus head & tail. Try Forward and Backward walks!",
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
              <div class="pgl-node-top violet">
                <span>Sched #${s.scheduleId}</span>
                <span>${esc(s.showTime)}</span>
              </div>
              <div class="pgl-node-body">
                <span>Movie #${s.movieId} | Hall ${s.hallId}</span>
                <span style="color:#B45309;font-weight:800;">${s.price} EGP</span>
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
            ${esc(t("▶ تصفح للأمام displayForward()", "▶ Walk Forward"))}
          </button>
          <button type="button" class="pgl-btn warn" data-act="bwd" ${state.busy ? "disabled" : ""}>
            ${esc(t("◀ تصفح للخلف displayBackward()", "◀ Walk Backward"))}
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
            ${esc(t("+ إضافة عند tail", "+ Insert at Tail"))}
          </button>
          <input class="pgl-input sm" type="number" data-dll-del value="${state.nodes.length ? state.nodes[0].scheduleId : 201}" placeholder="Del ID">
          <button type="button" class="pgl-btn danger" data-act="delete" ${state.busy ? "disabled" : ""}>
            ${esc(t("حذف موعد", "Delete Schedule"))}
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
          state.narrationEn = "isEmpty() == true — No schedules to walk.";
          rerender();
          return;
        }
        state.busy = true;
        let idx = dir === "fwd" ? 0 : state.nodes.length - 1;

        function step() {
          state.activeIdx = idx;
          const s = state.nodes[idx];
          state.narrationType = "info";
          state.narrationAr = dir === "fwd"
            ? `displayForward(): موعد #${s.scheduleId} (${s.showTime}) ← current = current->next`
            : `displayBackward(): موعد #${s.scheduleId} (${s.showTime}) ← current = current->prev`;
          state.narrationEn = dir === "fwd"
            ? `displayForward(): #${s.scheduleId} (${s.showTime}) -> current = current->next`
            : `displayBackward(): #${s.scheduleId} (${s.showTime}) -> current = current->prev`;
          rerender();

          const nextIdx = dir === "fwd" ? idx + 1 : idx - 1;
          if (nextIdx >= 0 && nextIdx < state.nodes.length) {
            idx = nextIdx;
            schedule(state, container, step, 400);
          } else {
            schedule(state, container, function () {
              state.activeIdx = -1;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = dir === "fwd"
                ? "وصلنا إلى nullptr بعد tail — انتهى التصفح للأمام!"
                : "وصلنا إلى nullptr قبل head — انتهى التصفح للخلف!";
              state.narrationEn = dir === "fwd"
                ? "Reached nullptr after tail — Forward walk done!"
                : "Reached nullptr before head — Backward walk done!";
              rerender();
            }, 400);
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
          ? "القائمة كانت فارغة: head = newnode; tail = newnode; (O(1))"
          : "إضافة فورية عند tail في O(1): tail->next = newnode; newnode->prev = tail; tail = newnode;";
        state.narrationEn = wasEmpty
          ? "Empty list: head = newnode; tail = newnode; (O(1))"
          : "O(1) tail insert: tail->next = newnode; newnode->prev = tail; tail = newnode;";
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

        let caseAr = "", caseEn = "";
        if (state.nodes.length === 1) {
          caseAr = "حالة 1 (عقدة وحيدة): head = nullptr; tail = nullptr;";
          caseEn = "Case 1 (only node): head = nullptr; tail = nullptr;";
        } else if (idx === 0) {
          caseAr = "حالة 2 (حذف head): head = head->next; head->prev = nullptr;";
          caseEn = "Case 2 (head): head = head->next; head->prev = nullptr;";
        } else if (idx === state.nodes.length - 1) {
          caseAr = "حالة 3 (حذف tail): tail = tail->prev; tail->next = nullptr;";
          caseEn = "Case 3 (tail): tail = tail->prev; tail->next = nullptr;";
        } else {
          caseAr = "حالة 4 (وسط): target->prev->next = target->next; target->next->prev = target->prev;";
          caseEn = "Case 4 (middle): target->prev->next = target->next; target->next->prev = target->prev;";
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
          state.narrationAr = `تم حذف الموعد #${delId} وتحديث مؤشري prev و next بأمان.`;
          state.narrationEn = `Deleted schedule #${delId}; prev/next and head/tail updated.`;
          rerender();
        }, 650);
      });
    }

    const whyCard = {
      problemAr: "المستخدم يحتاج تصفح مواعيد الأفلام للأمام (العرض التالي) وللخلف (العرض السابق).",
      problemEn: "Users browse movie showtimes both forward (later) and backward (earlier).",
      altAr: "الـ Singly Linked List ليس لها مؤشر prev، فالتصفح للخلف غير مدعوم مباشرة.",
      altEn: "A Singly Linked List lacks prev pointers, making backward browsing impractical.",
      defenseAr: "DLL تجمع بين prev/next و head/tail: الإدخال عند tail في O(1) والحذف يعالج 4 حالات بوضوح.",
      defenseEn: "DLL combines prev/next with head/tail: O(1) tail insert and clean 4-case deletion."
    };

    const codeData = {
      noteAr: "الحالات الـ 4 لحذف عقدة في src/DoublyLinkedList.cpp:",
      noteEn: "All 4 delete cases in src/DoublyLinkedList.cpp:",
      snippet:
`if (head == target && tail == target) {
    head = nullptr; tail = nullptr;        // Case 1: single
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
      narrationAr: "الشرط الذهبي: tail->next == head. جرّب تشغيل دورتين أو فك الدائرة في الـ Destructor!",
      narrationEn: "Golden invariant: tail->next == head. Try 'Run 2 Cycles' or 'Break Cycle & Destroy'!",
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
      const H = 300;
      const cx = W / 2;
      const cy = H / 2;
      const R = 98;
      const n = state.nodes.length;

      if (n === 0) {
        return `
          <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:460px;height:auto;">
            <circle cx="${cx}" cy="${cy}" r="72" fill="#FFFFFF" stroke="#CBD5E1" stroke-dasharray="6 6" stroke-width="2.5"/>
            <text x="${cx}" y="${cy - 6}" text-anchor="middle" fill="#475569" font-size="14" font-weight="bold" font-family="Consolas,monospace">head = nullptr</text>
            <text x="${cx}" y="${cy + 16}" text-anchor="middle" fill="#64748B" font-size="13" font-family="Consolas,monospace">tail = nullptr (count = 0)</text>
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
          const p = pts[i];
          const nx = p.x + 42 * Math.cos(p.ang + 0.55);
          const ny = p.y + 42 * Math.sin(p.ang + 0.55);
          edgesSvg += `
            <line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}"
              stroke="#E11D48" stroke-width="3" stroke-dasharray="5 4"/>
            <text x="${nx.toFixed(1)}" y="${(ny - 8).toFixed(1)}" text-anchor="middle" fill="#BE123C"
              font-size="11" font-weight="bold" font-family="Consolas,monospace">tail->next = nullptr</text>
          `;
          continue;
        }
        const j = (i + 1) % n;
        if (n === 1) {
          edgesSvg += `
            <path d="M ${(pts[0].x + 26).toFixed(1)} ${(pts[0].y - 12).toFixed(1)} C ${(pts[0].x + 76).toFixed(1)} ${(pts[0].y - 52).toFixed(1)}, ${(pts[0].x + 76).toFixed(1)} ${(pts[0].y + 52).toFixed(1)}, ${(pts[0].x + 28).toFixed(1)} ${(pts[0].y + 12).toFixed(1)}"
              fill="none" stroke="#D97706" stroke-width="2.8" marker-end="url(#cll-arr-wrap)"/>
          `;
        } else {
          const a = pts[i], b = pts[j];
          const dx = b.x - a.x, dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len, uy = dy / len;
          const pad = 31;
          const x1 = a.x + ux * pad, y1 = a.y + uy * pad;
          const x2 = b.x - ux * (pad + 5), y2 = b.y - uy * (pad + 5);
          const mx = (x1 + x2) / 2 + (uy * 14);
          const my = (y1 + y2) / 2 - (ux * 14);
          const stroke = isWrap ? "#D97706" : "#0284C7";
          const marker = isWrap ? "url(#cll-arr-wrap)" : "url(#cll-arr)";
          edgesSvg += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}"
            fill="none" stroke="${stroke}" stroke-width="${isWrap ? "3.2" : "2.4"}" ${isWrap ? 'stroke-dasharray="6 3"' : ""} marker-end="${marker}"/>`;
          if (isWrap) {
            edgesSvg += `<text x="${(mx - 10).toFixed(1)}" y="${(my - 8).toFixed(1)}" text-anchor="middle" fill="#B45309" font-size="11" font-weight="bold" font-family="Consolas,monospace">tail->next == head</text>`;
          }
        }
      }

      let nodesSvg = "";
      state.nodes.forEach(function (s, i) {
        const p = pts[i];
        const isActive = state.walkerIdx === i;
        const isDel = state.deletingIdx === i;
        const fill = isDel ? "#FFF1F2" : isActive ? "#ECFDF5" : i === 0 ? "#EFF6FF" : "#FFFFFF";
        const stroke = isDel ? "#E11D48" : isActive ? "#16A34A" : i === 0 ? "#0EA5E9" : "#8B5CF6";
        nodesSvg += `
          <g>
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="29" fill="${fill}" stroke="${stroke}" stroke-width="${isActive || isDel ? 3.5 : 2.5}"/>
            <text x="${p.x.toFixed(1)}" y="${(p.y - 3).toFixed(1)}" text-anchor="middle" fill="#0F172A" font-size="12" font-weight="bold" font-family="Consolas,monospace">#${s.scheduleId}</text>
            <text x="${p.x.toFixed(1)}" y="${(p.y + 13).toFixed(1)}" text-anchor="middle" fill="#0369A1" font-size="11" font-weight="bold" font-family="Consolas,monospace">${esc(s.showTime)}</text>
          </g>
        `;
        if (i === 0) {
          nodesSvg += `<text x="${p.x.toFixed(1)}" y="${(p.y - 36).toFixed(1)}" text-anchor="middle" fill="#0284C7" font-size="11" font-weight="bold" font-family="Consolas,monospace">HEAD</text>`;
        }
        if (i === n - 1) {
          nodesSvg += `<text x="${(p.x - (n === 1 ? 0 : 42)).toFixed(1)}" y="${(p.y + (n === 1 ? 44 : 4)).toFixed(1)}" text-anchor="middle" fill="#B45309" font-size="11" font-weight="bold" font-family="Consolas,monospace">TAIL</text>`;
        }
      });

      return `
        <svg viewBox="0 0 ${W} ${H}" width="100%" style="max-width:460px;height:auto;">
          <defs>
            <marker id="cll-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#0284C7"/>
            </marker>
            <marker id="cll-arr-wrap" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#D97706"/>
            </marker>
          </defs>
          <text x="${cx}" y="${cy}" text-anchor="middle" fill="#475569" font-size="13" font-weight="bold" font-family="Consolas,monospace">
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
            ${esc(t("↻ تشغيل دورتين (displayCycle(2))", "↻ Run 2 Cycles"))}
          </button>
          <button type="button" class="pgl-btn danger" data-act="destroy" ${state.busy ? "disabled" : ""}>
            ${esc(t("✂ فك الدائرة وتدمير القائمة", "✂ Break Cycle (tail->next = nullptr) & Destroy"))}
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
        state.nodes.push({ scheduleId: nextId, showTime: times[state.nodes.length % times.length], hallId: 3 });
        state.walkerIdx = state.nodes.length - 1;
        state.narrationType = "success";
        state.narrationAr = `insertSchedule(#${nextId}): tail->next = newNode; newNode->next = head; tail = newNode;`;
        state.narrationEn = `insertSchedule(#${nextId}): tail->next = newNode; newNode->next = head; tail = newNode;`;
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
            : `Cycle ${r}/2: عند #${s.scheduleId} (${s.showTime}) — الحلقة مقيدة بـ count=${n}.`;
          state.narrationEn = wrapped
            ? `Crossed tail->next == head bridge! Starting Cycle 2 at #${s.scheduleId} (${s.showTime}).`
            : `Cycle ${r}/2: at #${s.scheduleId} (${s.showTime}) — bounded by count=${n}.`;
          rerender();

          step++;
          if (step < totalSteps) {
            schedule(state, container, tick, 400);
          } else {
            schedule(state, container, function () {
              state.walkerIdx = -1;
              state.cycleNum = 0;
              state.busy = false;
              state.narrationType = "success";
              state.narrationAr = "انتهت الدورتان بنجاح (displayCycle(2)) بدون Infinite Loop!";
              state.narrationEn = "Completed 2 full cycles (displayCycle(2)) cleanly!";
              rerender();
            }, 400);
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
        state.cycleBroken = true;
        state.narrationType = "warn";
        state.narrationAr = "خطوة 1 في ~CircularLinkedList(): tail->next = nullptr; (فك الدائرة قبل الحذف!)";
        state.narrationEn = "Step 1 in ~CircularLinkedList(): tail->next = nullptr; (break circle before deleting!)";
        rerender();

        function deleteNext() {
          if (state.nodes.length === 0) {
            state.deletingIdx = -1;
            state.cycleBroken = false;
            state.busy = false;
            state.narrationType = "success";
            state.narrationAr = "تم تحرير جميع العقد! head = nullptr; tail = nullptr; count = 0;";
            state.narrationEn = "All nodes freed! head = nullptr; tail = nullptr; count = 0;";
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
            schedule(state, container, deleteNext, 250);
          }, 300);
        }

        schedule(state, container, deleteNext, 700);
      });
    }

    const whyCard = {
      problemAr: "العروض المتكررة يومياً/أسبوعياً تعود من آخر عرض إلى أول عرض تلقائياً.",
      problemEn: "Daily/weekly repeating schedules wrap naturally from the last show back to the first.",
      altAr: "القائمة الخطية تنتهي عند nullptr وتحتاج إعادة ضبط يدوية من الخارج.",
      altEn: "A linear list ends at nullptr and needs external reset logic to wrap.",
      defenseAr: "في ~CircularLinkedList() لازم نفك الدائرة أولاً بـ tail->next = nullptr قبل الحذف، والعمليات تعد بـ count لتجنب Infinite Loop.",
      defenseEn: "~CircularLinkedList() sets tail->next = nullptr before deleting, and operations bound loops by count."
    };

    const codeData = {
      noteAr: "الـ Destructor فكّاك الدائرة من src/CircularLinkedList.cpp:",
      noteEn: "Cycle-breaking destructor in src/CircularLinkedList.cpp:",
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
      highlight: "",
      busy: false,
      narrationType: "info",
      narrationAr: "topNode يشير دائماً لأحدث عملية (LIFO). الإضافة والحذف والقراءة كلها في O(1).",
      narrationEn: "topNode always points to the latest action (LIFO). Push, Pop (Undo), and Peek are all O(1).",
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
      let stackHtml = "";
      if (state.items.length === 0) {
        stackHtml = `<div class="pgl-nullptr" style="margin:auto;">topNode == nullptr (isEmpty)</div>`;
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
              <div style="display:flex;justify-content:space-between;font-weight:800;">
                <span style="color:${isTop ? "#0369A1" : "#0F172A"};">${isTop ? "topNode → " : ""}[${esc(it.action)}] #${it.ticketId}</span>
                <span class="pgl-mono">(${it.row},${it.col})</span>
              </div>
              <div style="color:#475569;font-size:12px;font-weight:600;">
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
            ${esc(t("⬆ تراجع pop() [Undo]", "⬆ Pop (Undo)"))}
          </button>
          <button type="button" class="pgl-btn success" data-act="peek" ${state.busy ? "disabled" : ""}>
            ${esc(t("👁 فحص peek()", "👁 Peek"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="reset">
            ${esc(t("إعادة ضبط", "Reset"))}
          </button>
        </div>

        <div class="pgl-stack-stage">
          <div>
            <div class="pgl-mono" style="font-size:12px;margin-bottom:6px;color:#0284C7;font-weight:800;">
              ${esc(t("▲ قمة المكدس (topNode) — O(1)", "▲ Stack Top (topNode) — O(1)"))}
            </div>
            <div class="pgl-stack-well">${stackHtml}</div>
          </div>

          <div class="pgl-inspector">
            <div style="font-weight:800;color:#0284C7;">
              ${esc(t("حالة الـ BookingStack", "BookingStack State"))}
            </div>
            <div class="pgl-kv">
              <span>size()</span>
              <span class="pgl-mono"><strong>${state.items.length}</strong></span>
            </div>
            <div class="pgl-kv">
              <span>isEmpty()</span>
              <span class="pgl-mono">${state.items.length === 0 ? "true" : "false"}</span>
            </div>
            <div class="pgl-kv">
              <span>topNode</span>
              <span class="pgl-mono">${state.items.length ? "#" + state.items[state.items.length - 1].ticketId : "nullptr"}</span>
            </div>
            <div style="margin-top:4px;font-size:12.5px;">
              <strong>${esc(t("آخر عملية تم التراجع عنها:", "Last Undone Action:"))}</strong>
              <div class="pgl-mono" style="color:#B45309;font-weight:800;margin-top:4px;">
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
        state.items.push({ action: action, ticketId: tid, customer: customer, row: tid % 5, col: tid % 6 });
        state.highlight = "push";
        state.narrationType = "success";
        state.narrationAr = `push(#${tid}): newNode->next = topNode; topNode = newNode; count++; (O(1))`;
        state.narrationEn = `push(#${tid}): newNode->next = topNode; topNode = newNode; count++; (O(1))`;
        rerender();
      });

      stageEl.querySelector("[data-act='peek']").addEventListener("click", function () {
        if (state.busy) return;
        if (state.items.length === 0) {
          state.narrationType = "danger";
          state.narrationAr = "peek(): isEmpty() == true → ترجع false بأمان.";
          state.narrationEn = "peek(): isEmpty() == true -> returns false safely.";
          rerender();
          return;
        }
        const top = state.items[state.items.length - 1];
        state.highlight = "peek";
        state.narrationType = "info";
        state.narrationAr = `peek(): القمة [${top.action}] #${top.ticketId} (${top.customer}) — بدون حذف.`;
        state.narrationEn = `peek(): Top is [${top.action}] #${top.ticketId} (${top.customer}) — count unchanged.`;
        rerender();
      });

      stageEl.querySelector("[data-act='pop']").addEventListener("click", function () {
        if (state.busy) return;
        if (state.items.length === 0) {
          state.narrationType = "danger";
          state.narrationAr = "pop(): المكدس فارغ! isEmpty() تمنع الـ Crash.";
          state.narrationEn = "pop(): Stack is empty! isEmpty() returns false safely.";
          rerender();
          return;
        }
        clearTimers(state);
        state.busy = true;
        state.highlight = "pop";
        const top = state.items[state.items.length - 1];
        state.narrationType = "warn";
        state.narrationAr = `pop() Undo: قراءة #${top.ticketId} ثم topNode = topNode->next; delete temp;`;
        state.narrationEn = `pop() Undo: reading #${top.ticketId}, then topNode = topNode->next; delete temp;`;
        rerender();

        schedule(state, container, function () {
          state.lastUndone = state.items.pop();
          state.highlight = "";
          state.busy = false;
          state.narrationType = "success";
          state.narrationAr = `تم التراجع عن تذكرة #${top.ticketId} (${top.customer}) في O(1).`;
          state.narrationEn = `Undid ticket #${top.ticketId} (${top.customer}) in O(1).`;
          rerender();
        }, 400);
      });

      stageEl.querySelector("[data-act='reset']").addEventListener("click", function () {
        clearTimers(state);
        state.busy = false;
        state.highlight = "";
        state.lastUndone = null;
        state.items = initialStack();
        state.narrationType = "info";
        state.narrationAr = "تمت استعادة 3 عمليات حجز في المكدس.";
        state.narrationEn = "Restored 3 sample booking actions.";
        rerender();
      });
    }

    const whyCard = {
      problemAr: "ميزة التراجع Undo (Option 11) لازم تلغي أحدث حجز أو إلغاء حصل فوراً.",
      problemEn: "Undo (Option 11) must always revert the most recent booking or cancellation first.",
      altAr: "الـ Queue يخرج أقدم عنصر (FIFO) وده عكس Undo، والبحث الخطي يأخذ O(n).",
      altEn: "A Queue removes the oldest item (FIFO), breaking Undo, while list scans take O(n).",
      defenseAr: "الـ Stack (LIFO) يحدث topNode فقط في O(1) لكل من push و pop و peek مع حماية isEmpty().",
      defenseEn: "Linked Stack updates topNode in strict O(1) for push/pop/peek with isEmpty() safety guards."
    };

    const codeData = {
      noteAr: "push و pop في O(1) من src/Stack.cpp:",
      noteEn: "O(1) push and safe pop in src/Stack.cpp:",
      snippet:
`void BookingStack::push(const BookingAction& action) {
    StackNode* newNode = new StackNode(action);
    newNode->next = topNode;
    topNode = newNode;
    count++;
}

bool BookingStack::pop(BookingAction& outAction) {
    if (isEmpty()) return false;
    outAction = topNode->data;
    StackNode* temp = topNode;
    topNode = topNode->next;
    delete temp; count--;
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
      highlightKind: "",
      lastServed: null,
      busy: false,
      narrationType: "info",
      narrationAr: "الخروج من frontNode والدخول من rearNode (FIFO) — الأول في الوصول يحصل على المقعد المتاح أولاً!",
      narrationEn: "Serve from frontNode, join at rearNode (FIFO) — First-In, First-Out guarantees fairness!",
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
          <span class="pgl-ptr-tag front">frontNode = nullptr</span>
          <span class="pgl-nullptr">No one is waiting (count = 0)</span>
          <span class="pgl-ptr-tag rear">rearNode = nullptr</span>
        `;
      } else {
        lineHtml = `<span class="pgl-ptr-tag front">frontNode (Exit)</span><span class="pgl-arrow">→</span>`;
        state.items.forEach(function (q, idx) {
          const cls = [
            "pgl-node",
            state.highlightIdx === idx ? state.highlightKind : ""
          ].filter(Boolean).join(" ");
          const initials = esc((q.customerName || "G").slice(0, 2).toUpperCase());
          lineHtml += `
            <div class="${cls}">
              <div class="pgl-node-top emerald">
                <span>🎟️ #${idx + 1} Wait</span>
                <span>Sched ${q.scheduleId}</span>
              </div>
              <div class="pgl-node-body">
                <div style="display:flex;align-items:center;gap:6px;">
                  <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:999px;background:#EFF6FF;border:1px solid #93C5FD;color:#0369A1;font-size:10px;font-weight:800;">${initials}</span>
                  <strong>${esc(q.customerName)}</strong>
                </div>
                <span class="pgl-mono" style="font-size:11px;color:#64748B;">${esc(q.phone)}</span>
              </div>
              <div class="pgl-node-ptrs">
                <span>${idx === 0 ? "FRONT" : idx === state.items.length - 1 ? "REAR" : "WAIT"}</span>
                <span>next:${idx === state.items.length - 1 ? "nullptr" : "→"}</span>
              </div>
            </div>
            <span class="pgl-arrow">→</span>
          `;
        });
        lineHtml += `<span class="pgl-nullptr">nullptr</span><span class="pgl-arrow">←</span><span class="pgl-ptr-tag rear">rearNode (Join)</span>`;
      }

      stageEl.innerHTML = `
        <div class="pgl-controls">
          <input class="pgl-input" type="text" data-q-name value="Hana Sherif" placeholder="${esc(t("اسم العميل", "Customer Name"))}">
          <input class="pgl-input" type="text" data-q-phone value="0109-333-4422" placeholder="${esc(t("الموبايل", "Phone"))}">
          <button type="button" class="pgl-btn violet" data-act="enqueue" ${state.busy ? "disabled" : ""}>
            ${esc(t("+ انضمام enqueue()", "+ Enqueue (Rear)"))}
          </button>
          <button type="button" class="pgl-btn success" data-act="dequeue" ${state.busy ? "disabled" : ""}>
            ${esc(t("✓ فضّى مقعد! dequeue()", "✓ Dequeue Front"))}
          </button>
          <button type="button" class="pgl-btn warn" data-act="fairness" ${state.busy ? "disabled" : ""}>
            ${esc(t("تجربة العدالة", "Fairness Demo"))}
          </button>
          <button type="button" class="pgl-btn secondary" data-act="reset">
            ${esc(t("إعادة ضبط", "Reset"))}
          </button>
        </div>

        <div class="pgl-chain-scroll">
          <div class="pgl-chain">${lineHtml}</div>
        </div>

        <div class="pgl-controls" style="justify-content:space-between;font-size:13px;color:#0F172A;">
          <span class="pgl-mono">
            size() = <strong>${state.items.length}</strong> |
            front = <strong>${state.items.length ? esc(state.items[0].customerName) : "nullptr"}</strong> |
            rear = <strong>${state.items.length ? esc(state.items[state.items.length - 1].customerName) : "nullptr"}</strong>
          </span>
          <span class="pgl-mono" style="color:#15803D;font-weight:800;">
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
          ? `enqueue("${name}"): الطابور كان فاضي ← frontNode = rearNode = newNode;`
          : `enqueue("${name}"): rearNode->next = newNode; rearNode = newNode; count++; (O(1))`;
        state.narrationEn = wasEmpty
          ? `enqueue("${name}"): Queue was empty -> frontNode = rearNode = newNode;`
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
        state.narrationAr = `تقديم المقعد لـ frontNode (${front.customerName})! frontNode = frontNode->next; delete temp;`;
        state.narrationEn = `Serving frontNode (${front.customerName})! frontNode = frontNode->next; delete temp;`;
        rerender();

        schedule(state, container, function () {
          state.lastServed = state.items.shift();
          state.highlightIdx = -1;
          state.highlightKind = "";
          state.busy = false;
          if (state.items.length === 0) {
            state.narrationType = "warn";
            state.narrationAr = `خدمنا ${front.customerName}! count == 0 ← مهم: rearNode = nullptr; لمنع dangling pointer!`;
            state.narrationEn = `Served ${front.customerName}! count == 0 -> Critical: rearNode = nullptr; prevents dangling pointer!`;
          } else {
            state.narrationType = "success";
            state.narrationAr = `خدمنا ${front.customerName} بعدالة FIFO! frontNode الآن: ${state.items[0].customerName}.`;
            state.narrationEn = `Served ${front.customerName} fairly (FIFO)! frontNode is now ${state.items[0].customerName}.`;
          }
          rerender();
          if (cb) cb();
        }, 460);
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
        state.narrationAr = "تجربة العدالة: الوافد الجديد ينضم عند rearNode، والأولوية تظل لأقدم عميل عند frontNode...";
        state.narrationEn = "Fairness Demo: Latecomer joins rearNode while longest-waiting guest at frontNode is served first...";
        state.items.push({ scheduleId: 201, customerName: "VIP Latecomer", phone: "0155-999-1111" });
        state.highlightIdx = state.items.length - 1;
        state.highlightKind = "rewire";
        rerender();

        schedule(state, container, function () {
          state.busy = false;
          doDequeue();
        }, 680);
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
        state.narrationEn = "Reset WaitlistQueue to 3 waiting customers.";
        rerender();
      });
    }

    const whyCard = {
      problemAr: "عند امتلاء القاعة (hasAvailableSeat() == false)، ينتظر العملاء بعدالة حتى يتاح مقعد.",
      problemEn: "When a show sells out, customers wait fairly in arrival order until a seat opens.",
      altAr: "الـ Stack يظلم الأول ويخدم الأخير (LIFO)، والمصفوفة تحتاج إزاحة O(n) عند كل dequeue.",
      altEn: "A Stack (LIFO) would unfairly serve the latest arrival first; an array shifts O(n) on dequeue.",
      defenseAr: "مؤشرا frontNode و rearNode يعطيان O(1) للـ enqueue/dequeue، ومع إفراغ آخر عنصر (count==0) نضبط rearNode = nullptr.",
      defenseEn: "Maintaining frontNode and rearNode gives O(1) enqueue/dequeue; when count==0, reset rearNode = nullptr."
    };

    const codeData = {
      noteAr: "الإضافة والحذف وحالة count == 0 من src/Queue.cpp:",
      noteEn: "O(1) enqueue/dequeue & count == 0 rearNode reset in src/Queue.cpp:",
      snippet:
`void WaitlistQueue::enqueue(const WaitlistEntry& entry) {
    QueueNode* newNode = new QueueNode(entry);
    if (rearNode == nullptr) frontNode = rearNode = newNode;
    else { rearNode->next = newNode; rearNode = newNode; }
    count++;
}

bool WaitlistQueue::dequeue(WaitlistEntry& outEntry) {
    if (isEmpty()) return false;
    outEntry = frontNode->data;
    QueueNode* temp = frontNode;
    frontNode = frontNode->next;
    delete temp; count--;
    if (count == 0) rearNode = nullptr; // Crucial edge case!
    return true;
}`
    };

    Hub.registerPlayground(Object.assign({}, meta, {
      render: mountPlayground(meta, state, buildStage, whyCard, codeData)
    }));
  })();
})();
