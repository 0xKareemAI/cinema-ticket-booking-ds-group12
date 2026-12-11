/* ============================================================================
   Group 12 — Cinema DS Quest | app-core.js (Bright Light-Theme Tactile UI)
   Owns window.HubApp, state persistence, Compact Sticky HUD, Hero World Ribbon,
   World 1 (Level Map + Light Live Simulator + Crash Course), World 2 Top
   Level Stepper, World 3/4 hosts, and CSS Confetti celebrations.
   ============================================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "group12_ds_quest_v1";

  var CONSTANTS = {
    MAX_ROWS: 5,
    MAX_COLS: 6,
    TABLE_SIZE: 31,
    MAX_VERTICES: 100,
    HALL_COUNT: 4
  };

  var MEMBERS = [
    { id: "kareem", nameEn: "1. Kareem (Leader)", nameAr: "1. كريم (القائد)", dsTag: "Graph (Adj List) + main.cpp", file: "include/Graph.h & src/Graph.cpp & src/main.cpp" },
    { id: "ali", nameEn: "2. Ali Ebrahim DS", nameAr: "2. علي إبراهيم", dsTag: "AVL Tree & Hash Table (31)", file: "src/AVLTree.cpp & src/HashTable.cpp" },
    { id: "ziad-shouq", nameEn: "3. Ziad Shouq DS", nameAr: "3. زياد شوقي", dsTag: "Singly Linked List", file: "include/SinglyLinkedList.h & src/SinglyLinkedList.cpp" },
    { id: "ziad-hosny", nameEn: "4. Ziad Hosny", nameAr: "4. زياد حسني", dsTag: "Doubly Linked List", file: "include/DoublyLinkedList.h & src/DoublyLinkedList.cpp" },
    { id: "abdullah-mousa", nameEn: "5. Abdullah Mousa", nameAr: "5. عبد الله موسى", dsTag: "Stack (LIFO Undo)", file: "include/Stack.h & src/Stack.cpp" },
    { id: "mohamed", nameEn: "6. Mohamed Al-Halisi", nameAr: "6. محمد الحليسي", dsTag: "Queue (FIFO Waitlist)", file: "include/Queue.h & src/Queue.cpp" },
    { id: "ahmed", nameEn: "7. Ahmed Sameh", nameAr: "7. أحمد سامح", dsTag: "Input Validation (InputUtils)", file: "include/InputUtils.h & src/InputUtils.cpp" },
    { id: "abdullah", nameEn: "8. Abdullah", nameAr: "8. عبد الله", dsTag: "Linear/Binary Search & Insertion Sort", file: "include/SearchSort.h & src/SearchSort.cpp" },
    { id: "saif", nameEn: "9. Saif Ebrahim", nameAr: "9. سيف إبراهيم", dsTag: "2D Seat Matrix (5x6)", file: "include/Entities.h & src/Entities.cpp" },
    { id: "amr", nameEn: "10. Amr", nameAr: "10. عمرو", dsTag: "SampleData (20 Movies, 4 Halls, 12 Schedules)", file: "include/SampleData.h & src/SampleData.cpp" },
    { id: "abubakr", nameEn: "11. Abu Bakr", nameAr: "11. أبو بكر", dsTag: "Circular Linked List", file: "include/CircularLinkedList.h & src/CircularLinkedList.cpp" }
  ];

  var HALL_SEEDS = [
    { hallId: 1, name: "Hall A - IMAX" },
    { hallId: 2, name: "Hall B - VIP" },
    { hallId: 3, name: "Hall C - Standard" },
    { hallId: 4, name: "Hall D - 3D" }
  ];

  var MOVIE_SEEDS = [
    { id: 101, title: "Inception", genre: "Sci-Fi", duration: 148, rating: 8.8 },
    { id: 102, title: "Interstellar", genre: "Sci-Fi", duration: 169, rating: 8.7 },
    { id: 103, title: "The Dark Knight", genre: "Action", duration: 152, rating: 9.0 },
    { id: 104, title: "Dune: Part Two", genre: "Sci-Fi", duration: 166, rating: 8.6 },
    { id: 105, title: "Oppenheimer", genre: "Drama", duration: 180, rating: 8.4 },
    { id: 106, title: "The Prestige", genre: "Mystery", duration: 130, rating: 8.5 },
    { id: 107, title: "Gladiator", genre: "Action", duration: 155, rating: 8.5 },
    { id: 108, title: "The Matrix", genre: "Sci-Fi", duration: 136, rating: 8.7 },
    { id: 109, title: "Parasite", genre: "Thriller", duration: 132, rating: 8.5 },
    { id: 110, title: "Joker", genre: "Drama", duration: 122, rating: 8.4 },
    { id: 111, title: "Avengers: Endgame", genre: "Action", duration: 181, rating: 8.4 },
    { id: 112, title: "Spider-Man: Across the Spider-Verse", genre: "Animation", duration: 140, rating: 8.6 },
    { id: 113, title: "The Godfather", genre: "Crime", duration: 175, rating: 9.2 },
    { id: 114, title: "Pulp Fiction", genre: "Crime", duration: 154, rating: 8.9 },
    { id: 115, title: "Forrest Gump", genre: "Drama", duration: 142, rating: 8.8 },
    { id: 116, title: "Fight Club", genre: "Drama", duration: 139, rating: 8.8 },
    { id: 117, title: "The Shawshank Redemption", genre: "Drama", duration: 142, rating: 9.3 },
    { id: 118, title: "Whiplash", genre: "Music", duration: 106, rating: 8.5 },
    { id: 119, title: "Mad Max: Fury Road", genre: "Action", duration: 120, rating: 8.1 },
    { id: 120, title: "Blade Runner 2049", genre: "Sci-Fi", duration: 164, rating: 8.0 }
  ];

  var SCHEDULE_SEEDS = [
    { scheduleId: 201, movieId: 101, hallId: 1, showTime: "14:00", date: "2026-12-11", price: 150.0 },
    { scheduleId: 202, movieId: 102, hallId: 1, showTime: "18:00", date: "2026-12-11", price: 160.0 },
    { scheduleId: 203, movieId: 103, hallId: 2, showTime: "15:30", date: "2026-12-11", price: 220.0 },
    { scheduleId: 204, movieId: 104, hallId: 1, showTime: "21:30", date: "2026-12-11", price: 170.0 },
    { scheduleId: 205, movieId: 105, hallId: 2, showTime: "20:00", date: "2026-12-11", price: 230.0 },
    { scheduleId: 206, movieId: 106, hallId: 3, showTime: "13:00", date: "2026-12-12", price: 110.0 },
    { scheduleId: 207, movieId: 107, hallId: 3, showTime: "16:30", date: "2026-12-12", price: 110.0 },
    { scheduleId: 208, movieId: 108, hallId: 4, showTime: "14:30", date: "2026-12-12", price: 100.0 },
    { scheduleId: 209, movieId: 109, hallId: 4, showTime: "18:30", date: "2026-12-12", price: 100.0 },
    { scheduleId: 210, movieId: 110, hallId: 3, showTime: "21:00", date: "2026-12-12", price: 120.0 },
    { scheduleId: 211, movieId: 111, hallId: 1, showTime: "17:00", date: "2026-12-13", price: 165.0 },
    { scheduleId: 212, movieId: 112, hallId: 2, showTime: "19:00", date: "2026-12-13", price: 210.0 }
  ];

  var TICKET_SEEDS = [
    { ticketId: 5001, scheduleId: 201, movieId: 101, hallId: 1, row: 1, col: 2, customerName: "Ahmed Ali" },
    { ticketId: 5002, scheduleId: 201, movieId: 101, hallId: 1, row: 1, col: 3, customerName: "Sara Mahmoud" },
    { ticketId: 5003, scheduleId: 203, movieId: 103, hallId: 2, row: 0, col: 1, customerName: "Omar Hassan" },
    { ticketId: 5004, scheduleId: 205, movieId: 105, hallId: 2, row: 2, col: 2, customerName: "Mona Adel" },
    { ticketId: 5005, scheduleId: 206, movieId: 106, hallId: 3, row: 3, col: 4, customerName: "Youssef Tarek" },
    { ticketId: 5006, scheduleId: 208, movieId: 108, hallId: 4, row: 1, col: 1, customerName: "Nour El-Din" }
  ];

  var LEVEL_CHAPTERS = [
    {
      id: "ch1",
      titleAr: "الفصل 1: الأساسات الخطية والمقاعد",
      titleEn: "Chapter 1: Linear Foundations & Seats",
      pillBg: "#EFF6FF",
      pillColor: "#0369A1",
      colsClass: "",
      levels: [
        { lvl: "L1", pgId: "seats-2d", world: 2, icon: "🪑", theme: "theme-gold", titleAr: "مصفوفة المقاعد 2D", titleEn: "2D Seat Matrix", owners: ["saif"], ownerLabel: "Saif Ebrahim" },
        { lvl: "L2", pgId: "sll", world: 2, icon: "🎞️", theme: "theme-sky", titleAr: "القائمة الأحادية (الأفلام)", titleEn: "Singly Linked List", owners: ["ziad-shouq"], ownerLabel: "Ziad Shouq DS" },
        { lvl: "L3", pgId: "dll", world: 2, icon: "🔀", theme: "theme-violet", titleAr: "القائمة المزدوجة (المواعيد)", titleEn: "Doubly Linked List", owners: ["ziad-hosny"], ownerLabel: "Ziad Hosny" },
        { lvl: "L4", pgId: "cll", world: 2, icon: "🔄", theme: "theme-coral", titleAr: "القائمة الدائرية", titleEn: "Circular Linked List", owners: ["abubakr"], ownerLabel: "Abu Bakr" }
      ]
    },
    {
      id: "ch2",
      titleAr: "الفصل 2: أنظمة الدور والانضباط",
      titleEn: "Chapter 2: Access Discipline (LIFO & FIFO)",
      pillBg: "#FFF1F2",
      pillColor: "#BE185D",
      colsClass: "cols-2",
      levels: [
        { lvl: "L5", pgId: "stack", world: 2, icon: "🥞", theme: "theme-rose", titleAr: "المكدس للتراجع (Stack Undo)", titleEn: "Stack (LIFO Undo)", owners: ["abdullah-mousa"], ownerLabel: "Abdullah Mousa" },
        { lvl: "L6", pgId: "queue", world: 2, icon: "🚶", theme: "theme-violet", titleAr: "طابور الانتظار (Queue FIFO)", titleEn: "Queue (FIFO Waitlist)", owners: ["mohamed"], ownerLabel: "Mohamed Al-Halisi" }
      ]
    },
    {
      id: "ch3",
      titleAr: "الفصل 3: الفهرسة السريعة والشبكات والبحث",
      titleEn: "Chapter 3: Fast Indexing, Networks & Search",
      pillBg: "#ECFDF5",
      pillColor: "#15803D",
      colsClass: "",
      levels: [
        { lvl: "L7", pgId: "avl", world: 2, icon: "🌲", theme: "theme-emerald", titleAr: "شجرة AVL المتوازنة", titleEn: "AVL Tree", owners: ["ali"], ownerLabel: "Ali Ebrahim DS" },
        { lvl: "L8", pgId: "hashtable", world: 2, icon: "#️⃣", theme: "theme-gold", titleAr: "جدول التجزئة (Hash 31)", titleEn: "Hash Table (31)", owners: ["ali"], ownerLabel: "Ali Ebrahim DS" },
        { lvl: "L9", pgId: "graph", world: 2, icon: "🕸️", theme: "theme-sky", titleAr: "مخطط العلاقات (Graph)", titleEn: "Graph (Adj List)", owners: ["kareem"], ownerLabel: "Kareem (Leader)" },
        { lvl: "L10", pgId: "search-sort-input", world: 2, icon: "🔍", theme: "theme-coral", titleAr: "البحث والفرز وحماية cin", titleEn: "Search, Sort & Guard", owners: ["abdullah", "ahmed", "amr"], ownerLabel: "Abdullah, Ahmed & Amr" }
      ]
    },
    {
      id: "finale",
      titleAr: "النهائي: حلبة القرارات وقلعة الدكتور",
      titleEn: "Finale: Decision Arena & Professor Boss Castle",
      pillBg: "#FFFBEB",
      pillColor: "#B45309",
      colsClass: "cols-2",
      levels: [
        { lvl: "⚔️", pgId: "arena", world: 3, icon: "⚔️", theme: "theme-gold", titleAr: "حلبة القرارات الهندسية (10 تحديات)", titleEn: "Decision Arena (10 Battles)", owners: [], ownerLabel: "All 11 Members" },
        { lvl: "👑", pgId: "boss", world: 4, icon: "🐉", theme: "theme-violet", titleAr: "قلعة مواجهة الدكتور والبطاقات", titleEn: "Professor Boss Castle & 11-Member Deck", owners: [], ownerLabel: "Final Defense Prep" }
      ]
    }
  ];

  var VALID_MEMBER_IDS = MEMBERS.map(function (m) { return m.id; });

  function computeLevel(xp) {
    return Math.floor(Math.max(0, xp) / 250) + 1;
  }

  function loadState() {
    var fallback = {
      xp: 0,
      level: 1,
      combo: 0,
      badges: [],
      selectedMember: "kareem",
      lang: "ar"
    };
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallback;
      var xp = Number(parsed.xp) || 0;
      var combo = Number(parsed.combo) || 0;
      var badges = Array.isArray(parsed.badges) ? parsed.badges.filter(function (b) { return typeof b === "string"; }) : [];
      var selectedMember = VALID_MEMBER_IDS.indexOf(parsed.selectedMember) !== -1 ? parsed.selectedMember : "kareem";
      var lang = parsed.lang === "en" ? "en" : "ar";
      return {
        xp: xp,
        level: computeLevel(xp),
        combo: combo,
        badges: badges,
        selectedMember: selectedMember,
        lang: lang
      };
    } catch (e) {
      return fallback;
    }
  }

  function saveState(st) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        xp: st.xp,
        level: st.level,
        combo: st.combo,
        badges: st.badges,
        selectedMember: st.selectedMember,
        lang: st.lang
      }));
    } catch (e) {
      // Ignore storage restrictions
    }
  }

  var state = loadState();
  var playgrounds = [];
  var world3RenderFn = null;
  var world4RenderFn = null;

  var activeWorld = 1;
  var world1SubTab = "map"; // 'map' | 'sim' | 'crash'
  var activePlaygroundId = null;
  var booted = false;

  var currentRenderScope = "global";
  var langListeners = [];
  var memberListeners = [];

  function registerScopedListener(list, cb) {
    if (typeof cb !== "function") return;
    list.push({ scope: currentRenderScope, fn: cb });
  }

  function clearScopeListeners(scope) {
    langListeners = langListeners.filter(function (item) { return item.scope !== scope; });
    memberListeners = memberListeners.filter(function (item) { return item.scope !== scope; });
  }

  function notifyListeners(list, arg) {
    list.slice().forEach(function (item) {
      try { item.fn(arg); } catch (e) { /* keep UI alive */ }
    });
  }

  function t(arText, enText) {
    return HubApp.lang === "ar" ? arText : enText;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg, icon) {
    var stack = document.getElementById("toastStack");
    if (!stack) return;
    var el = document.createElement("div");
    el.className = "xp-toast";
    el.innerHTML = "<span>" + (icon || "✨") + "</span><span>" + escapeHtml(msg) + "</span>";
    stack.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2800);
  }

  function celebrate() {
    var old = document.getElementById("confettiLayer");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var layer = document.createElement("div");
    layer.id = "confettiLayer";
    layer.className = "confetti-layer";
    var colors = ["#0EA5E9", "#22C55E", "#F59E0B", "#8B5CF6", "#F97316", "#EC4899"];
    for (var i = 0; i < 36; i++) {
      var piece = document.createElement("div");
      piece.className = "confetti-piece";
      piece.style.left = (Math.random() * 98) + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.35).toFixed(2) + "s";
      piece.style.animationDuration = (1.35 + Math.random() * 0.75).toFixed(2) + "s";
      layer.appendChild(piece);
    }
    document.body.appendChild(layer);
    setTimeout(function () {
      if (layer.parentNode) layer.parentNode.removeChild(layer);
    }, 2400);
  }

  // --- Simulator State (World 1) ---
  function createInitialSimState() {
    var halls = HALL_SEEDS.map(function (h) {
      var grid = [];
      for (var r = 0; r < CONSTANTS.MAX_ROWS; r++) {
        var row = [];
        for (var c = 0; c < CONSTANTS.MAX_COLS; c++) row.push(0);
        grid.push(row);
      }
      return { hallId: h.hallId, name: h.name, seats: grid, bookedCount: 0 };
    });

    var tickets = [];
    TICKET_SEEDS.forEach(function (tk) {
      var h = halls[tk.hallId - 1];
      if (h && h.seats[tk.row][tk.col] === 0) {
        h.seats[tk.row][tk.col] = 1;
        h.bookedCount++;
      }
      tickets.push({
        ticketId: tk.ticketId,
        scheduleId: tk.scheduleId,
        movieId: tk.movieId,
        hallId: tk.hallId,
        row: tk.row,
        col: tk.col,
        customerName: tk.customerName,
        bucket: tk.ticketId % CONSTANTS.TABLE_SIZE
      });
    });

    return {
      halls: halls,
      tickets: tickets,
      nextTicketId: 5007,
      stack: [],
      waitlist: [],
      selectedScheduleId: 201,
      searchMovieId: 101,
      activeNodes: ["sll", "avl", "dll", "cll", "array2d", "hash", "graph"],
      activeEdges: ["sll-avl", "movies-graph", "sched-graph"],
      narration: [
        {
          type: "info",
          ar: "تم تشغيل SampleData::loadAllSampleData(): تحميل 20 فيلم (101–120)، 4 قاعات، 12 جدول (201–212)، 6 تذاكر (5001–5006)، وربطهم في Graph.",
          en: "SampleData::loadAllSampleData() booted: 20 movies (101–120), 4 halls, 12 schedules (201–212), 6 tickets (5001–5006), and Graph links.",
          cpp: "SampleData::loadAllSampleData(movieList, movieIndex, scheduleList, repeatingSchedules, ticketTable, cinemaGraph, halls, 4);"
        }
      ]
    };
  }

  var sim = createInitialSimState();

  function addNarration(type, ar, en, cpp) {
    sim.narration.unshift({ type: type, ar: ar, en: en, cpp: cpp });
    if (sim.narration.length > 10) sim.narration.pop();
  }

  function findFirstFreeSeat(hall) {
    for (var r = 0; r < CONSTANTS.MAX_ROWS; r++) {
      for (var c = 0; c < CONSTANTS.MAX_COLS; c++) {
        if (hall.seats[r][c] === 0) return { r: r, c: c };
      }
    }
    return null;
  }

  function simBookTicket(customerNameInput) {
    var sched = SCHEDULE_SEEDS.filter(function (s) { return s.scheduleId === sim.selectedScheduleId; })[0] || SCHEDULE_SEEDS[0];
    var hall = sim.halls[sched.hallId - 1];
    var custName = (customerNameInput || "").trim() || ("Guest #" + (sim.nextTicketId - 5000));
    var freeSeat = findFirstFreeSeat(hall);

    if (!freeSeat) {
      sim.waitlist.push({ scheduleId: sched.scheduleId, customerName: custName, phone: "010-XXXX-" + (10 + sim.waitlist.length) });
      sim.activeNodes = ["array2d", "queue", "dll"];
      sim.activeEdges = ["array2d-queue", "sched-graph"];
      addNarration(
        "warn",
        "القاعة (" + hall.name + ") ممتلئة (30/30)! تم تحويل " + custName + " إلى قائمة الانتظار (Queue FIFO).",
        hall.name + " is SOLD OUT (30/30)! Routed " + custName + " into WaitlistQueue (FIFO).",
        "if (!halls[hIdx].hasAvailableSeat()) waitlist.enqueue(WaitlistEntry(" + sched.scheduleId + ", \"" + custName + "\"));"
      );
      renderWorld1();
      return;
    }

    hall.seats[freeSeat.r][freeSeat.c] = 1;
    hall.bookedCount++;
    var tId = sim.nextTicketId++;
    var bucket = tId % CONSTANTS.TABLE_SIZE;
    var ticket = {
      ticketId: tId,
      scheduleId: sched.scheduleId,
      movieId: sched.movieId,
      hallId: hall.hallId,
      row: freeSeat.r,
      col: freeSeat.c,
      customerName: custName,
      bucket: bucket
    };
    sim.tickets.push(ticket);
    sim.stack.push({ actionType: "BOOK", ticket: ticket });
    sim.activeNodes = ["dll", "array2d", "hash", "stack", "graph"];
    sim.activeEdges = ["array2d-hash", "hash-stack", "sched-graph"];

    addNarration(
      "info",
      "تم حجز المقعد [" + freeSeat.r + "][" + freeSeat.c + "] في " + hall.name + " للعميل " + custName + ". التذكرة #" + tId + " اتخزنت في Hash Table (Bucket " + bucket + ") واتحطت في الـ Stack للـ Undo.",
      "Booked seat [" + freeSeat.r + "][" + freeSeat.c + "] in " + hall.name + " for " + custName + ". Ticket #" + tId + " hashed to Bucket " + bucket + " and pushed onto BookingStack.",
      "halls[" + (hall.hallId - 1) + "].bookSeat(" + freeSeat.r + "," + freeSeat.c + "); ticketTable.insertTicket(t); // bucket=" + bucket
    );
    HubApp.awardXP(15, null, "محاكاة حجز تذكرة", "Simulated Ticket Booking");
    renderWorld1();
  }

  function simFillHallAndWaitlist() {
    var sched = SCHEDULE_SEEDS.filter(function (s) { return s.scheduleId === sim.selectedScheduleId; })[0] || SCHEDULE_SEEDS[0];
    var hall = sim.halls[sched.hallId - 1];
    var filledNow = 0;
    for (var r = 0; r < CONSTANTS.MAX_ROWS; r++) {
      for (var c = 0; c < CONSTANTS.MAX_COLS; c++) {
        if (hall.seats[r][c] === 0) {
          hall.seats[r][c] = 1;
          hall.bookedCount++;
          filledNow++;
        }
      }
    }
    var waitGuest = "VIP Waiter #" + (sim.waitlist.length + 1);
    sim.waitlist.push({ scheduleId: sched.scheduleId, customerName: waitGuest, phone: "011-555-0" + (10 + sim.waitlist.length) });
    sim.activeNodes = ["array2d", "queue"];
    sim.activeEdges = ["array2d-queue"];

    addNarration(
      "warn",
      "تم حجز باقي المقاعد (" + filledNow + " مقعد) في " + hall.name + " لتصل لـ 30/30! الدالة hasAvailableSeat() رجعت false، فتم إدخال " + waitGuest + " في طابور الانتظار (Queue).",
      "Filled " + filledNow + " remaining seats in " + hall.name + " (30/30 FULL). hasAvailableSeat() returned false -> enqueued " + waitGuest + " in FIFO WaitlistQueue.",
      "halls[" + (hall.hallId - 1) + "].hasAvailableSeat() == false -> waitlist.enqueue(\"" + waitGuest + "\");"
    );
    HubApp.awardXP(20, null, "اختبار قائمة الانتظار", "Tested Waitlist Queue");
    renderWorld1();
  }

  function simUndoBooking() {
    if (sim.stack.length === 0) {
      sim.activeNodes = ["stack"];
      sim.activeEdges = [];
      addNarration(
        "undo",
        "الـ Stack فاضي! مفيش عمليات حجز حديثة للتراجع عنها (bookingHistory.pop() رجعت false بأمان بدون Crash).",
        "BookingStack is empty! No recent bookings to undo (pop() safely returns false).",
        "if (!bookingHistory.pop(lastAction)) cout << \"No recent booking actions to undo.\";"
      );
      renderWorld1();
      return;
    }

    var action = sim.stack.pop();
    var tk = action.ticket;
    var hall = sim.halls[tk.hallId - 1];
    if (hall && hall.seats[tk.row][tk.col] === 1) {
      hall.seats[tk.row][tk.col] = 0;
      hall.bookedCount = Math.max(0, hall.bookedCount - 1);
    }
    sim.tickets = sim.tickets.filter(function (x) { return x.ticketId !== tk.ticketId; });

    var dequeued = null;
    if (sim.waitlist.length > 0) {
      dequeued = sim.waitlist.shift();
      sim.activeNodes = ["stack", "array2d", "hash", "queue"];
      sim.activeEdges = ["hash-stack", "array2d-hash", "array2d-queue"];
    } else {
      sim.activeNodes = ["stack", "array2d", "hash"];
      sim.activeEdges = ["hash-stack", "array2d-hash"];
    }

    addNarration(
      "undo",
      "تم التراجع عن التذكرة #" + tk.ticketId + " (LIFO Pop): تحرير المقعد [" + tk.row + "][" + tk.col + "] وحذف التذكرة من Hash Table" +
        (dequeued ? " + إشعار العميل التالي في طابور الانتظار: " + dequeued.customerName + "!" : "."),
      "Undid Ticket #" + tk.ticketId + " (LIFO Pop): freed seat [" + tk.row + "][" + tk.col + "] & removed from HashTable" +
        (dequeued ? " + dequeued next waiter: " + dequeued.customerName + "!" : "."),
      "bookingHistory.pop(a); halls[hIdx].cancelSeat(" + tk.row + "," + tk.col + "); ticketTable.removeTicket(" + tk.ticketId + ");" +
        (dequeued ? " waitlist.dequeue(next);" : "")
    );
    HubApp.awardXP(15, null, "تجربة التراجع Stack Undo", "Tested Stack Undo");
    renderWorld1();
  }

  function simSearchMovie(movieId) {
    var mId = Number(movieId) || 101;
    var movie = MOVIE_SEEDS.filter(function (m) { return m.id === mId; })[0];
    if (!movie) {
      sim.activeNodes = ["avl", "sll"];
      sim.activeEdges = ["sll-avl"];
      addNarration(
        "search",
        "الفيلم ID " + mId + " غير موجود في AVL Tree (المتاح من 101 إلى 120).",
        "Movie ID " + mId + " not found in AVL Tree (valid seed IDs: 101–120).",
        "AVLNode* found = movieIndex.search(" + mId + "); // nullptr"
      );
      renderWorld1();
      return;
    }

    var linkedSchedules = SCHEDULE_SEEDS.filter(function (s) { return s.movieId === mId; });
    var linksText = linkedSchedules.length
      ? linkedSchedules.map(function (s) { return "Schedule #" + s.scheduleId + " (" + s.showTime + " @ Hall " + s.hallId + ")"; }).join(", ")
      : "No active schedule slot yet";

    sim.searchMovieId = mId;
    sim.activeNodes = ["sll", "avl", "graph", "dll"];
    sim.activeEdges = ["sll-avl", "movies-graph", "sched-graph"];

    addNarration(
      "search",
      "بحث AVL Tree O(log n) عن #" + mId + " (" + movie.title + " - " + movie.genre + " ⭐" + movie.rating + "): تم العثور عليه في ≤5 خطوات! روابط الـ Graph: " + linksText,
      "AVL Tree O(log n) search for #" + mId + " (" + movie.title + " - " + movie.genre + " ⭐" + movie.rating + "): found in ≤5 comparisons! Graph links: " + linksText,
      "movieIndex.search(" + mId + "); cinemaGraph.displayConnectionsFor(" + mId + ", \"MOVIE\");"
    );
    HubApp.awardXP(10, null, "بحث شجرة AVL و Graph", "AVL & Graph Search");
    renderWorld1();
  }

  // --- Compact Single-Row HUD + Non-Sticky 4-World Hero Ribbon ---
  function renderHUD() {
    var hud = document.getElementById("hudBar");
    var ribbon = document.getElementById("worldRibbon");
    if (!hud) return;

    var xpInLevel = state.xp % 250;
    var pct = Math.min(100, Math.round((xpInLevel / 250) * 100));

    var memberOptions = MEMBERS.map(function (m) {
      var label = HubApp.lang === "ar" ? (m.nameAr + " — " + m.dsTag) : (m.nameEn + " — " + m.dsTag);
      var sel = m.id === state.selectedMember ? " selected" : "";
      return "<option value=\"" + m.id + "\"" + sel + ">" + escapeHtml(label) + "</option>";
    }).join("");

    hud.innerHTML =
      "<div class=\"hud-brand\">" +
        "<div class=\"hud-logo\">🎬</div>" +
        "<h1 class=\"hud-title\">" + t("رحلة هياكل السينما", "Cinema DS Quest") + "</h1>" +
      "</div>" +
      "<div class=\"hud-stats\">" +
        "<div class=\"stat-pill xp\">⚡ <span>" + state.xp + " XP</span>" +
          "<div class=\"xp-mini-track\" title=\"" + xpInLevel + "/250 XP\"><div class=\"xp-mini-fill\" style=\"width:" + pct + "%\"></div></div>" +
        "</div>" +
        "<div class=\"stat-pill level\">🏆 <span>" + t("م", "Lv") + " " + state.level + "</span></div>" +
        "<div class=\"stat-pill badges\">⭐ <span>" + state.badges.length + "</span></div>" +
        "<div class=\"stat-pill combo\">🔥 <span>x" + state.combo + "</span></div>" +
      "</div>" +
      "<div class=\"hud-controls\">" +
        "<select id=\"hudMemberSelect\" class=\"member-select\" aria-label=\"Select Member\">" + memberOptions + "</select>" +
        "<button id=\"hudLangBtn\" type=\"button\" class=\"lang-btn\">" +
          (HubApp.lang === "ar" ? "🌐 EN" : "🌐 AR") +
        "</button>" +
      "</div>";

    if (ribbon) {
      var worldTabs = [
        { id: 1, ar: "🗺️ العالم 1: خريطة الرحلة", en: "🗺️ World 1: Quest Map" },
        { id: 2, ar: "🧪 العالم 2: المعامل (" + playgrounds.length + ")", en: "🧪 World 2: Labs (" + playgrounds.length + ")" },
        { id: 3, ar: "⚔️ العالم 3: حلبة القرارات", en: "⚔️ World 3: Decision Arena" },
        { id: 4, ar: "👑 العالم 4: قلعة الدكتور", en: "👑 World 4: Boss Castle" }
      ];
      ribbon.innerHTML = worldTabs.map(function (w) {
        return "<button type=\"button\" class=\"world-tab" + (activeWorld === w.id ? " active" : "") + "\" data-world=\"" + w.id + "\">" +
          escapeHtml(t(w.ar, w.en)) +
        "</button>";
      }).join("");

      var tabBtns = ribbon.querySelectorAll(".world-tab");
      for (var i = 0; i < tabBtns.length; i++) {
        tabBtns[i].addEventListener("click", function () {
          switchWorld(Number(this.getAttribute("data-world")));
        });
      }
    }

    document.getElementById("hudMemberSelect").addEventListener("change", function (e) {
      state.selectedMember = e.target.value;
      saveState(state);
      notifyListeners(memberListeners, state.selectedMember);
      if (activeWorld === 1 && world1SubTab === "map") renderWorld1();
      if (activeWorld === 2) renderWorld2();
    });

    document.getElementById("hudLangBtn").addEventListener("click", function () {
      HubApp.lang = HubApp.lang === "ar" ? "en" : "ar";
      state.lang = HubApp.lang;
      saveState(state);
      applyDocumentDirection();
      renderHUD();
      renderActiveWorld();
      notifyListeners(langListeners, HubApp.lang);
    });
  }

  function applyDocumentDirection() {
    document.documentElement.dir = HubApp.lang === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = HubApp.lang;
  }

  function switchWorld(wId, targetPgId) {
    activeWorld = wId;
    if (targetPgId) activePlaygroundId = targetPgId;
    renderHUD();
    renderActiveWorld();
  }

  function openPlayground(pgId) {
    switchWorld(2, pgId);
  }

  // --- World 1 Sub-Views ---
  function renderWorld1MapHtml() {
    var selMember = state.selectedMember;
    var activeMemberObj = MEMBERS.filter(function (m) { return m.id === selMember; })[0];
    var memberTitle = activeMemberObj ? (HubApp.lang === "ar" ? activeMemberObj.nameAr : activeMemberObj.nameEn) : "";

    var html =
      "<div class=\"card\" style=\"background:linear-gradient(135deg,#EFF6FF,#F5F3FF); border-color:#BAE6FD; margin-bottom:16px;\">" +
        "<div style=\"display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;\">" +
          "<div>" +
            "<h2 class=\"section-title\" style=\"margin-bottom:4px;\">" + t("🗺️ خريطة مستويات مشروع السينما (Group 12)", "🗺️ Cinema DS Quest — Snaking Level Map") + "</h2>" +
            "<p class=\"section-desc\" style=\"margin-bottom:0;\">" + t("اضغط على أي مستوى لفتح المعمل التفاعلي الخاص به. المستويات المميزة بنجمة ذهبية هي مهمتك الحالية: ", "Click any level tile to jump right into its interactive lab. Your highlighted level for ") + "<strong>" + escapeHtml(memberTitle) + "</strong></p>" +
          "</div>" +
          "<span class=\"badge-tag gold\">⭐ " + state.badges.length + " / 11 " + t("مستوى مكتمل", "Badges Unlocked") + "</span>" +
        "</div>" +
      "</div>" +
      "<div class=\"chapters-stack\">";

    LEVEL_CHAPTERS.forEach(function (ch) {
      html +=
        "<section class=\"chapter-card\">" +
          "<div class=\"chapter-header\">" +
            "<span class=\"chapter-pill\" style=\"background:" + ch.pillBg + "; color:" + ch.pillColor + ";\">" +
              escapeHtml(HubApp.lang === "ar" ? ch.titleAr : ch.titleEn) +
            "</span>" +
          "</div>" +
          "<div class=\"snake-grid " + ch.colsClass + "\">";

      ch.levels.forEach(function (lv) {
        var isMine = lv.owners.indexOf(selMember) !== -1;
        var done = HubApp.hasBadge(lv.pgId);
        html +=
          "<button type=\"button\" class=\"level-tile " + lv.theme + (isMine ? " is-mine" : "") + "\" data-level-world=\"" + lv.world + "\" data-level-pg=\"" + escapeHtml(lv.pgId) + "\">" +
            "<div class=\"level-tile-top\">" +
              "<span class=\"level-num\">" + escapeHtml(lv.lvl) + "</span>" +
              "<span style=\"display:inline-flex; align-items:center; gap:6px;\">" +
                (isMine ? "<span class=\"mine-pulse\">⭐ " + t("مستواك", "YOUR LEVEL") + "</span>" : "") +
                (done ? "<span class=\"level-check\" title=\"Completed\">✓</span>" : "") +
              "</span>" +
            "</div>" +
            "<div class=\"level-icon\">" + lv.icon + "</div>" +
            "<div class=\"level-title\">" + escapeHtml(HubApp.lang === "ar" ? lv.titleAr : lv.titleEn) + "</div>" +
            "<div class=\"level-owner\">👤 " + escapeHtml(lv.ownerLabel) + "</div>" +
          "</button>";
      });

      html += "</div></section>";
    });

    html += "</div>";
    return html;
  }

  function renderWorld1SimHtml() {
    var totalSeatsBooked = sim.halls.reduce(function (sum, h) { return sum + h.bookedCount; }, 0);
    var totalSeatsCap = CONSTANTS.HALL_COUNT * CONSTANTS.MAX_ROWS * CONSTANTS.MAX_COLS;

    function nodeClass(id) {
      return "ds-node-rect" + (sim.activeNodes.indexOf(id) !== -1 ? " ds-node-active" : "");
    }
    function edgeClass(id) {
      return "ds-edge-line" + (sim.activeEdges.indexOf(id) !== -1 ? " ds-edge-active" : "");
    }

    var schedOptions = SCHEDULE_SEEDS.map(function (s) {
      var mv = MOVIE_SEEDS.filter(function (m) { return m.id === s.movieId; })[0];
      var hall = sim.halls[s.hallId - 1];
      var fullTag = hall.bookedCount >= 30 ? t(" [ممتلئة]", " [FULL]") : (" (" + hall.bookedCount + "/30)");
      var sel = s.scheduleId === sim.selectedScheduleId ? " selected" : "";
      return "<option value=\"" + s.scheduleId + "\"" + sel + ">#" + s.scheduleId + " — " + (mv ? mv.title : "") + " @ " + s.showTime + " (Hall " + s.hallId + fullTag + ")</option>";
    }).join("");

    var movieOptions = MOVIE_SEEDS.map(function (m) {
      var sel = m.id === sim.searchMovieId ? " selected" : "";
      return "<option value=\"" + m.id + "\"" + sel + ">#" + m.id + " — " + m.title + " (" + m.genre + ")</option>";
    }).join("");

    var currentSched = SCHEDULE_SEEDS.filter(function (s) { return s.scheduleId === sim.selectedScheduleId; })[0] || SCHEDULE_SEEDS[0];
    var activeHall = sim.halls[currentSched.hallId - 1];

    return "<div class=\"card\">" +
      "<div style=\"display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px; margin-bottom:10px;\">" +
        "<div>" +
          "<h2 class=\"section-title\">" + t("🎬 محاكي السينما الحي — كيف تتصل الـ 9 هياكل ببعضها؟", "🎬 Live Connected Cinema Simulator — How All Data Structures Connect") + "</h2>" +
          "<p class=\"section-desc\" style=\"margin-bottom:0;\">" + t("جرّب الحجز أو ملء القاعة أو التراجع أو البحث وشاهد المعمارية المضيئة بالبيانات الحقيقية. اضغط على أي عقدة لفتح معملها!", "Book tickets, trigger sold-out waitlists, Undo with Stack, or search AVL + Graph. Click any node to open its lab!") + "</p>" +
        "</div>" +
        "<button id=\"simResetBtn\" type=\"button\" class=\"btn\">↺ " + t("إعادة ضبط", "Reset State") + "</button>" +
      "</div>" +

      "<div class=\"sim-controls-bar\">" +
        "<select id=\"simSchedSelect\" class=\"sim-select\" aria-label=\"Schedule\">" + schedOptions + "</select>" +
        "<input id=\"simCustInput\" class=\"sim-input\" type=\"text\" placeholder=\"" + t("اسم العميل (اختياري)", "Customer name (optional)") + "\" />" +
        "<button id=\"simBookBtn\" type=\"button\" class=\"btn btn-primary\">🎟️ " + t("حجز تذكرة", "Book Ticket") + "</button>" +
        "<button id=\"simFillBtn\" type=\"button\" class=\"btn btn-warn\">🚨 " + t("ملء القاعة ← قائمة الانتظار", "Fill Hall -> Waitlist") + "</button>" +
        "<button id=\"simUndoBtn\" type=\"button\" class=\"btn btn-danger\">↩️ " + t("تراجع (Stack Undo)", "Undo Booking") + "</button>" +
        "<select id=\"simMovieSelect\" class=\"sim-select\" aria-label=\"Movie\">" + movieOptions + "</select>" +
        "<button id=\"simSearchBtn\" type=\"button\" class=\"btn btn-success\">🔍 " + t("بحث فيلم (AVL + Graph)", "Search Movie") + "</button>" +
      "</div>" +

      "<div class=\"sim-layout\">" +
        "<div>" +
          "<div class=\"sim-svg-wrap\" dir=\"ltr\">" +
            "<svg viewBox=\"0 0 820 400\" role=\"img\" aria-label=\"Cinema Data Structures Map\">" +
              "<line class=\"" + edgeClass("sll-avl") + "\" x1=\"195\" y1=\"62\" x2=\"295\" y2=\"62\" />" +
              "<line class=\"" + edgeClass("movies-graph") + "\" x1=\"385\" y1=\"100\" x2=\"385\" y2=\"160\" />" +
              "<line class=\"" + edgeClass("sched-graph") + "\" x1=\"575\" y1=\"82\" x2=\"470\" y2=\"165\" />" +
              "<line class=\"" + edgeClass("sched-graph") + "\" x1=\"620\" y1=\"100\" x2=\"620\" y2=\"160\" />" +
              "<line class=\"" + edgeClass("array2d-hash") + "\" x1=\"210\" y1=\"250\" x2=\"210\" y2=\"295\" />" +
              "<line class=\"" + edgeClass("hash-stack") + "\" x1=\"295\" y1=\"335\" x2=\"390\" y2=\"335\" />" +
              "<line class=\"" + edgeClass("array2d-queue") + "\" x1=\"295\" y1=\"215\" x2=\"540\" y2=\"295\" />" +

              "<g data-jump=\"sll\">" +
                "<rect class=\"" + nodeClass("sll") + "\" x=\"20\" y=\"24\" width=\"175\" height=\"76\" rx=\"14\" fill=\"#EFF6FF\" stroke=\"#0EA5E9\" stroke-width=\"2\" />" +
                "<text x=\"107\" y=\"48\" text-anchor=\"middle\" fill=\"#0369A1\" font-size=\"13\" font-weight=\"800\">Singly Linked List</text>" +
                "<text x=\"107\" y=\"67\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">20 Movies (101–120)</text>" +
                "<text x=\"107\" y=\"85\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Ziad Shouq • O(n)</text>" +
              "</g>" +

              "<g data-jump=\"avl\">" +
                "<rect class=\"" + nodeClass("avl") + "\" x=\"295\" y=\"24\" width=\"180\" height=\"76\" rx=\"14\" fill=\"#ECFDF5\" stroke=\"#22C55E\" stroke-width=\"2\" />" +
                "<text x=\"385\" y=\"48\" text-anchor=\"middle\" fill=\"#15803D\" font-size=\"13\" font-weight=\"800\">AVL Tree Index</text>" +
                "<text x=\"385\" y=\"67\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">20 Nodes • Height 5</text>" +
                "<text x=\"385\" y=\"85\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Ali Ebrahim • O(log n)</text>" +
              "</g>" +

              "<g data-jump=\"dll\">" +
                "<rect class=\"" + nodeClass("dll") + "\" x=\"535\" y=\"24\" width=\"190\" height=\"76\" rx=\"14\" fill=\"#F5F3FF\" stroke=\"#8B5CF6\" stroke-width=\"2\" />" +
                "<text x=\"630\" y=\"48\" text-anchor=\"middle\" fill=\"#6D28D9\" font-size=\"13\" font-weight=\"800\">Doubly Linked List</text>" +
                "<text x=\"630\" y=\"67\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">12 Schedules (201–212)</text>" +
                "<text x=\"630\" y=\"85\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Ziad Hosny • Prev/Next</text>" +
              "</g>" +

              "<g data-jump=\"seats-2d\">" +
                "<rect class=\"" + nodeClass("array2d") + "\" x=\"20\" y=\"165\" width=\"245\" height=\"86\" rx=\"14\" fill=\"#FFFBEB\" stroke=\"#F59E0B\" stroke-width=\"2\" />" +
                "<text x=\"142\" y=\"190\" text-anchor=\"middle\" fill=\"#B45309\" font-size=\"13\" font-weight=\"800\">2D Seat Matrix (5x6)</text>" +
                "<text x=\"142\" y=\"211\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">" + activeHall.name + ": " + activeHall.bookedCount + "/30 | Total: " + totalSeatsBooked + "/" + totalSeatsCap + "</text>" +
                "<text x=\"142\" y=\"231\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Saif Ebrahim • O(1) seats[r][c]</text>" +
              "</g>" +

              "<g data-jump=\"graph\">" +
                "<rect class=\"" + nodeClass("graph") + "\" x=\"300\" y=\"160\" width=\"210\" height=\"92\" rx=\"14\" fill=\"#FFFFFF\" stroke=\"#0EA5E9\" stroke-width=\"2\" />" +
                "<text x=\"405\" y=\"185\" text-anchor=\"middle\" fill=\"#0369A1\" font-size=\"13\" font-weight=\"800\">Graph (Adj List)</text>" +
                "<text x=\"405\" y=\"206\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">36 Vertices • 36 Edges</text>" +
                "<text x=\"405\" y=\"225\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">MAX_VERTICES=100 • Kareem</text>" +
                "<text x=\"405\" y=\"241\" text-anchor=\"middle\" fill=\"#15803D\" font-size=\"10\" font-weight=\"700\">SCREENED_IN • HAS_SCHEDULE</text>" +
              "</g>" +

              "<g data-jump=\"cll\">" +
                "<rect class=\"" + nodeClass("cll") + "\" x=\"540\" y=\"165\" width=\"190\" height=\"86\" rx=\"14\" fill=\"#FFF7ED\" stroke=\"#F97316\" stroke-width=\"2\" />" +
                "<text x=\"635\" y=\"190\" text-anchor=\"middle\" fill=\"#C2410C\" font-size=\"13\" font-weight=\"800\">Circular Linked List</text>" +
                "<text x=\"635\" y=\"211\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">12 Repeating Cycles</text>" +
                "<text x=\"635\" y=\"231\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Abu Bakr • tail-&gt;next==head</text>" +
              "</g>" +

              "<g data-jump=\"hashtable\">" +
                "<rect class=\"" + nodeClass("hash") + "\" x=\"20\" y=\"295\" width=\"275\" height=\"84\" rx=\"14\" fill=\"#ECFDF5\" stroke=\"#22C55E\" stroke-width=\"2\" />" +
                "<text x=\"157\" y=\"320\" text-anchor=\"middle\" fill=\"#15803D\" font-size=\"13\" font-weight=\"800\">Hash Table (TABLE_SIZE = 31)</text>" +
                "<text x=\"157\" y=\"341\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">Tickets: " + sim.tickets.length + " (5001–" + (sim.nextTicketId - 1) + ")</text>" +
                "<text x=\"157\" y=\"360\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Ali Ebrahim • O(1) avg Chaining</text>" +
              "</g>" +

              "<g data-jump=\"stack\">" +
                "<rect class=\"" + nodeClass("stack") + "\" x=\"330\" y=\"295\" width=\"200\" height=\"84\" rx=\"14\" fill=\"#FFF1F2\" stroke=\"#EC4899\" stroke-width=\"2\" />" +
                "<text x=\"430\" y=\"320\" text-anchor=\"middle\" fill=\"#BE185D\" font-size=\"13\" font-weight=\"800\">BookingStack (LIFO)</text>" +
                "<text x=\"430\" y=\"341\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">Undo Depth: " + sim.stack.length + "</text>" +
                "<text x=\"430\" y=\"360\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Abdullah Mousa • O(1)</text>" +
              "</g>" +

              "<g data-jump=\"queue\">" +
                "<rect class=\"" + nodeClass("queue") + "\" x=\"560\" y=\"295\" width=\"235\" height=\"84\" rx=\"14\" fill=\"#F5F3FF\" stroke=\"#8B5CF6\" stroke-width=\"2\" />" +
                "<text x=\"677\" y=\"320\" text-anchor=\"middle\" fill=\"#6D28D9\" font-size=\"13\" font-weight=\"800\">WaitlistQueue (FIFO)</text>" +
                "<text x=\"677\" y=\"341\" text-anchor=\"middle\" fill=\"#0F172A\" font-size=\"12\" font-weight=\"600\">Waiting: " + sim.waitlist.length + "</text>" +
                "<text x=\"677\" y=\"360\" text-anchor=\"middle\" fill=\"#64748B\" font-size=\"11\">Mohamed Al-Halisi • O(1)</text>" +
              "</g>" +
            "</svg>" +
          "</div>" +

          "<div class=\"sim-counters-grid\">" +
            "<div class=\"mini-counter\"><div class=\"val\">" + totalSeatsBooked + " / " + totalSeatsCap + "</div><div class=\"lbl\">" + t("إجمالي المقاعد المحجوزة", "Booked Seats (4 Halls)") + "</div></div>" +
            "<div class=\"mini-counter\"><div class=\"val\">" + sim.tickets.length + "</div><div class=\"lbl\">" + t("التذاكر في Hash Table", "Hash Table Tickets") + "</div></div>" +
            "<div class=\"mini-counter\"><div class=\"val\">" + sim.stack.length + " | " + sim.waitlist.length + "</div><div class=\"lbl\">" + t("سجل Stack | انتظار Queue", "Stack Undo | Queue Wait") + "</div></div>" +
          "</div>" +
        "</div>" +

        "<div class=\"card-subtle\">" +
          "<h3 style=\"margin:0 0 10px; font-size:1rem; color:#0369A1;\">" + t("📡 السجل الحي للعمليات (Bilingual Narration)", "📡 Live C++ Execution Narration") + "</h3>" +
          "<div class=\"narration-feed\">" +
            sim.narration.map(function (n) {
              return "<div class=\"narration-item " + n.type + "\">" +
                "<div>" + escapeHtml(HubApp.lang === "ar" ? n.ar : n.en) + "</div>" +
                "<div class=\"narration-cpp\">" + escapeHtml(n.cpp) + "</div>" +
              "</div>";
            }).join("") +
          "</div>" +
        "</div>" +
      "</div>" +
    "</div>";
  }

  function renderWorld1CrashHtml() {
    var crashCards = [
      {
        tint: "tint-sky",
        tag: "struct",
        file: "include/Entities.h",
        titleAr: "1. ما هو الـ struct؟ (القالب)",
        titleEn: "1. What is a struct?",
        bodyAr: "بدل متغيرات متفرقة لكل فيلم أو تذكرة، الـ struct يجمع البيانات المرتبطة في سجل واحد متماسك مثل Movie و Hall و Ticket.",
        bodyEn: "Instead of loose variables, a struct bundles related fields into one clean record: Movie, Hall, Schedule, Ticket.",
        code: "struct Movie {\n  int id;\n  std::string title;\n  double rating;\n};"
      },
      {
        tint: "tint-violet",
        tag: "*  ->  nullptr",
        file: "src/SinglyLinkedList.cpp",
        titleAr: "2. المؤشرات (Pointers)",
        titleEn: "2. Pointers (*, ->, nullptr)",
        bodyAr: "المؤشر * يحفظ عنوان عقدة في الذاكرة. نستخدم -> للوصول لحقول العقدة، و nullptr تعني نهاية السلسلة بأمان.",
        bodyEn: "A pointer (*) stores a memory address. Use -> to reach node fields through a pointer, and nullptr marks chain ends.",
        code: "MovieNode* cur = head;\nwhile (cur != nullptr) {\n  cout << cur->data.title;\n  cur = cur->next;\n}"
      },
      {
        tint: "tint-emerald",
        tag: "new / delete / ~",
        file: "src/CircularLinkedList.cpp",
        titleAr: "3. الذاكرة والـ Destructor",
        titleEn: "3. new / delete & Destructors",
        bodyAr: "كل new لازم يقابله delete في الـ Destructor (~Class) لمنع تسريب الذاكرة. وفي CircularLL نفك الدائرة tail->next = nullptr أولاً!",
        bodyEn: "Every new must be freed with delete inside ~Destructor to avoid memory leaks. CircularLL breaks tail->next = nullptr first!",
        code: "~CircularLinkedList() {\n  if (tail) tail->next = nullptr;\n  while (head) { /* delete */ }\n}"
      },
      {
        tint: "tint-gold",
        tag: "NO STL",
        file: "Project Rule #1",
        titleAr: "4. لماذا الـ STL ممنوع؟",
        titleEn: "4. Why is STL Banned?",
        bodyAr: "استخدام vector أو stack أو map الجاهزة يخفي تفاصيل المؤشرات والذاكرة. الهدف بناء كل هيكل بيانات يدوياً من الصفر.",
        bodyEn: "Prebuilt STL containers (vector, list, stack, queue, map) hide pointer mechanics. Manual nodes prove deep understanding.",
        code: "// BANNED: std::vector, std::stack\n// MANUAL: Node* head, topNode,\n// frontNode, HashNode* buckets[31];"
      },
      {
        tint: "tint-coral",
        tag: "Big-O",
        file: "Complexity Cheat Sheet",
        titleAr: "5. تحليل السرعة Big-O",
        titleEn: "5. Big-O Speed Guide",
        bodyAr: "O(1) فوري (Hash, Stack, Queue) • O(log n) لوغاريتمي (AVL, Binary Search) • O(n) خطي (SLL, Linear) • O(n²) تربيعي (Insertion Sort).",
        bodyEn: "O(1) instant (Hash, Stack, Queue) • O(log n) fast halving (AVL, Binary) • O(n) scan (SLL, Linear) • O(n²) nested (Insertion Sort).",
        code: "O(1) < O(log n) < O(n) < O(n^2)\n20 items: log2(20)~=5 vs 400 ops"
      }
    ];

    return "<div class=\"card\">" +
      "<div style=\"display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:10px;\">" +
        "<div>" +
          "<h2 class=\"section-title\">" + t("📖 أساسيات C++ وهياكل البيانات من الصفر", "📖 Zero-Experience Crash Course") + "</h2>" +
          "<p class=\"section-desc\" style=\"margin-bottom:0;\">" + t("5 بطاقات بصرية سريعة تشرح كل مصطلح في المشروع بأمثلة من كود السينما.", "5 bite-sized visual cards explaining every C++ concept used across Group 12's repo.") + "</p>" +
        "</div>" +
        "<button id=\"crashMasterBtn\" type=\"button\" class=\"btn btn-success\">" +
          (HubApp.hasBadge("crash-course") ? t("✓ تم إتقان الأساسيات (+50 XP)", "✓ Crash Course Mastered (+50 XP)") : t("🎓 أتممت قراءة الأساسيات (+50 XP)", "🎓 Complete Crash Course (+50 XP)")) +
        "</button>" +
      "</div>" +
      "<div class=\"crash-grid\">" +
        crashCards.map(function (c) {
          return "<div class=\"crash-card " + c.tint + "\">" +
            "<h4><span>" + escapeHtml(HubApp.lang === "ar" ? c.titleAr : c.titleEn) + "</span><span class=\"badge-tag mono\">" + escapeHtml(c.tag) + "</span></h4>" +
            "<p>" + escapeHtml(HubApp.lang === "ar" ? c.bodyAr : c.bodyEn) + "</p>" +
            "<div class=\"code-frame\">" +
              "<div class=\"code-frame-header\"><span>" + escapeHtml(c.file) + "</span><span>C++17</span></div>" +
              "<pre><code>" + escapeHtml(c.code) + "</code></pre>" +
            "</div>" +
          "</div>";
        }).join("") +
      "</div>" +
    "</div>";
  }

  // --- World 1 Main Host ---
  function renderWorld1() {
    var root = document.getElementById("worldStage");
    if (!root || activeWorld !== 1) return;

    var subTabs = [
      { id: "map", ar: "🗺️ خريطة المستويات (Level Map)", en: "🗺️ Level Map (10 Labs + Finale)" },
      { id: "sim", ar: "🎬 محاكي السينما الحي (Simulator)", en: "🎬 Live Cinema Simulator" },
      { id: "crash", ar: "📖 أساسيات من الصفر (Crash Course)", en: "📖 Zero-Experience Crash Course" }
    ];

    var subBar =
      "<div class=\"subtab-bar\">" +
        subTabs.map(function (st) {
          return "<button type=\"button\" class=\"subtab-btn" + (world1SubTab === st.id ? " active" : "") + "\" data-w1sub=\"" + st.id + "\">" +
            escapeHtml(t(st.ar, st.en)) +
          "</button>";
        }).join("") +
      "</div>";

    var bodyHtml = "";
    if (world1SubTab === "map") bodyHtml = renderWorld1MapHtml();
    else if (world1SubTab === "sim") bodyHtml = renderWorld1SimHtml();
    else bodyHtml = renderWorld1CrashHtml();

    root.innerHTML = "<div style=\"display:flex; flex-direction:column; gap:14px;\">" + subBar + bodyHtml + "</div>";

    var subBtns = root.querySelectorAll("[data-w1sub]");
    for (var i = 0; i < subBtns.length; i++) {
      subBtns[i].addEventListener("click", function () {
        world1SubTab = this.getAttribute("data-w1sub");
        renderWorld1();
      });
    }

    if (world1SubTab === "map") {
      var tiles = root.querySelectorAll("[data-level-world]");
      for (var j = 0; j < tiles.length; j++) {
        tiles[j].addEventListener("click", function () {
          var w = Number(this.getAttribute("data-level-world"));
          var pg = this.getAttribute("data-level-pg");
          if (w === 2) openPlayground(pg);
          else switchWorld(w);
        });
      }
    } else if (world1SubTab === "sim") {
      document.getElementById("simSchedSelect").addEventListener("change", function (e) {
        sim.selectedScheduleId = Number(e.target.value);
        renderWorld1();
      });
      document.getElementById("simMovieSelect").addEventListener("change", function (e) {
        sim.searchMovieId = Number(e.target.value);
      });
      document.getElementById("simBookBtn").addEventListener("click", function () {
        simBookTicket(document.getElementById("simCustInput").value);
      });
      document.getElementById("simFillBtn").addEventListener("click", simFillHallAndWaitlist);
      document.getElementById("simUndoBtn").addEventListener("click", simUndoBooking);
      document.getElementById("simSearchBtn").addEventListener("click", function () {
        simSearchMovie(document.getElementById("simMovieSelect").value);
      });
      document.getElementById("simResetBtn").addEventListener("click", function () {
        sim = createInitialSimState();
        renderWorld1();
      });
      var jumpNodes = root.querySelectorAll("[data-jump]");
      for (var k = 0; k < jumpNodes.length; k++) {
        jumpNodes[k].addEventListener("click", function () {
          var pgId = this.getAttribute("data-jump");
          if (pgId) openPlayground(pgId);
        });
      }
    } else if (world1SubTab === "crash") {
      document.getElementById("crashMasterBtn").addEventListener("click", function () {
        var added = HubApp.awardXP(50, "crash-course", "إتقان دورة الأساسيات", "Crash Course Mastered");
        if (added) celebrate();
        renderWorld1();
      });
    }
  }

  // --- World 2: Top Level Stepper Ribbon + Full-Width Stage ---
  function renderWorld2() {
    var root = document.getElementById("worldStage");
    if (!root || activeWorld !== 2) return;

    var sorted = playgrounds.slice().sort(function (a, b) {
      return (a.order || 99) - (b.order || 99);
    });

    if (sorted.length === 0) {
      root.innerHTML = "<div class=\"card\"><h3>" + t("جاري تحميل معامل الهياكل...", "Loading DS Playgrounds...") + "</h3></div>";
      return;
    }

    if (!activePlaygroundId || !sorted.some(function (p) { return p.id === activePlaygroundId; })) {
      activePlaygroundId = sorted[0].id;
    }
    var activeIdx = 0;
    for (var i = 0; i < sorted.length; i++) {
      if (sorted[i].id === activePlaygroundId) { activeIdx = i; break; }
    }
    var activePg = sorted[activeIdx];
    var prevPg = activeIdx > 0 ? sorted[activeIdx - 1] : null;
    var nextPg = activeIdx < sorted.length - 1 ? sorted[activeIdx + 1] : null;

    root.innerHTML =
      "<div class=\"world2-shell\">" +
        "<div class=\"stepper-bar\">" +
          "<div class=\"stepper-pills\">" +
            sorted.map(function (pg) {
              var isMine = pg.ownerId === state.selectedMember || ((state.selectedMember === "ahmed" || state.selectedMember === "amr") && pg.id === "search-sort-input");
              var mastered = HubApp.hasBadge(pg.id);
              var cls = "stepper-pill" + (pg.id === activePg.id ? " active" : "") + (mastered ? " done" : "") + (isMine ? " mine" : "");
              return "<button type=\"button\" class=\"" + cls + "\" data-pg=\"" + escapeHtml(pg.id) + "\" title=\"" + escapeHtml(HubApp.lang === "ar" ? pg.titleAr : pg.titleEn) + "\">" +
                "<span>L" + pg.order + "</span>" +
                "<span>" + escapeHtml(pg.dsTag || "") + "</span>" +
                (mastered ? "<span>✓</span>" : "") +
                (isMine ? "<span>⭐</span>" : "") +
              "</button>";
            }).join("") +
          "</div>" +
          "<div class=\"stepper-nav\">" +
            "<button id=\"pgPrevBtn\" type=\"button\" class=\"btn\" " + (prevPg ? "" : "disabled") + ">" + t("← السابق", "← Prev Level") + "</button>" +
            "<button id=\"pgNextBtn\" type=\"button\" class=\"btn btn-primary\" " + (nextPg ? "" : "disabled") + ">" + t("التالي →", "Next Level →") + "</button>" +
          "</div>" +
        "</div>" +

        "<section class=\"pg-stage\">" +
          "<div id=\"pgMount\"></div>" +
        "</section>" +
      "</div>";

    var stepBtns = root.querySelectorAll(".stepper-pill");
    for (var j = 0; j < stepBtns.length; j++) {
      stepBtns[j].addEventListener("click", function () {
        activePlaygroundId = this.getAttribute("data-pg");
        renderWorld2();
      });
    }

    if (prevPg) {
      document.getElementById("pgPrevBtn").addEventListener("click", function () {
        activePlaygroundId = prevPg.id;
        renderWorld2();
      });
    }
    if (nextPg) {
      document.getElementById("pgNextBtn").addEventListener("click", function () {
        activePlaygroundId = nextPg.id;
        renderWorld2();
      });
    }

    var mount = document.getElementById("pgMount");
    clearScopeListeners("world2");
    currentRenderScope = "world2";
    try {
      if (typeof activePg.render === "function") {
        activePg.render(mount);
      }
    } finally {
      currentRenderScope = "global";
    }
  }

  // --- World 3 & World 4 Hosts ---
  function renderWorld3() {
    var root = document.getElementById("worldStage");
    if (!root || activeWorld !== 3) return;
    root.innerHTML = "<div id=\"world3Root\"></div>";
    var target = document.getElementById("world3Root");
    clearScopeListeners("world3");
    currentRenderScope = "world3";
    try {
      if (typeof world3RenderFn === "function") {
        world3RenderFn(target);
      } else {
        target.innerHTML = "<div class=\"card\"><h3>" + t("حلبة القرارات غير محملة بعد.", "Decision Arena module not loaded yet.") + "</h3></div>";
      }
    } finally {
      currentRenderScope = "global";
    }
  }

  function renderWorld4() {
    var root = document.getElementById("worldStage");
    if (!root || activeWorld !== 4) return;
    root.innerHTML = "<div id=\"world4Root\"></div>";
    var target = document.getElementById("world4Root");
    clearScopeListeners("world4");
    currentRenderScope = "world4";
    try {
      if (typeof world4RenderFn === "function") {
        world4RenderFn(target);
      } else {
        target.innerHTML = "<div class=\"card\"><h3>" + t("قلعة الدكتور غير محملة بعد.", "Boss Castle module not loaded yet.") + "</h3></div>";
      }
    } finally {
      currentRenderScope = "global";
    }
  }

  function renderActiveWorld() {
    if (!booted) return;
    if (activeWorld === 1) renderWorld1();
    else if (activeWorld === 2) renderWorld2();
    else if (activeWorld === 3) renderWorld3();
    else if (activeWorld === 4) renderWorld4();
  }

  // --- Public window.HubApp API ---
  var HubApp = {
    lang: state.lang,
    CONSTANTS: CONSTANTS,
    MEMBERS: MEMBERS,
    SAMPLE_DATA: {
      halls: HALL_SEEDS,
      movies: MOVIE_SEEDS,
      schedules: SCHEDULE_SEEDS,
      tickets: TICKET_SEEDS
    },
    t: t,
    onLangChange: function (cb) {
      registerScopedListener(langListeners, cb);
    },
    hasBadge: function (badgeId) {
      return !!badgeId && state.badges.indexOf(badgeId) !== -1;
    },
    celebrate: celebrate,
    awardXP: function (amount, badgeId, labelAr, labelEn) {
      var pts = Number(amount) || 0;
      if (badgeId && state.badges.indexOf(badgeId) !== -1) {
        showToast(t("تم تحصيل هذا الإنجاز مسبقاً!", "Already mastered!"), "🏅");
        return false;
      }
      if (badgeId) {
        state.badges.push(badgeId);
      }
      state.xp += pts;
      state.level = computeLevel(state.xp);
      saveState(state);
      renderHUD();
      var label = HubApp.lang === "ar" ? (labelAr || labelEn || "XP") : (labelEn || labelAr || "XP");
      showToast("+" + pts + " XP — " + label, badgeId ? "🏅" : "⚡");
      if (booted && activeWorld === 2 && badgeId) {
        var stepPill = document.querySelector('.stepper-pill[data-pg="' + badgeId + '"]');
        if (stepPill) {
          stepPill.classList.add("done");
          if (stepPill.textContent.indexOf("✓") === -1) {
            var chk = document.createElement("span");
            chk.textContent = "✓";
            stepPill.appendChild(chk);
          }
        }
      }
      return true;
    },
    setCombo: function (val) {
      state.combo = Math.max(0, Number(val) || 0);
      saveState(state);
      renderHUD();
    },
    getState: function () {
      return {
        xp: state.xp,
        level: state.level,
        combo: state.combo,
        badges: state.badges.slice(),
        selectedMember: state.selectedMember,
        lang: HubApp.lang
      };
    },
    getSelectedMember: function () {
      return state.selectedMember;
    },
    onMemberChange: function (cb) {
      registerScopedListener(memberListeners, cb);
    },
    registerPlayground: function (pgObj) {
      if (!pgObj || !pgObj.id) return;
      var idx = -1;
      for (var i = 0; i < playgrounds.length; i++) {
        if (playgrounds[i].id === pgObj.id) { idx = i; break; }
      }
      if (idx !== -1) playgrounds[idx] = pgObj;
      else playgrounds.push(pgObj);
      if (booted) {
        renderHUD();
        if (activeWorld === 2) renderWorld2();
      }
    },
    registerWorld3: function (renderFn) {
      world3RenderFn = renderFn;
      if (booted && activeWorld === 3) renderWorld3();
    },
    registerWorld4: function (renderFn) {
      world4RenderFn = renderFn;
      if (booted && activeWorld === 4) renderWorld4();
    },
    switchWorld: switchWorld,
    openPlayground: openPlayground
  };

  window.HubApp = HubApp;

  function boot() {
    if (booted) return;
    booted = true;
    applyDocumentDirection();
    renderHUD();
    renderActiveWorld();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
