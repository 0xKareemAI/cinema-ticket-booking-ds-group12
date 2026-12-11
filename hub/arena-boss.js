(function () {
  'use strict';

  // =========================================================================
  // Group 12 — Cinema DS Quest: World 3 (Decision Arena) & World 4 (Boss Fight)
  // Pure Vanilla JS, Zero External CDNs, Bilingual (AR default RTL / EN LTR)
  // =========================================================================

  var STYLE_ID = 'arena-boss-scoped-styles';

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '.ab-wrap { display: grid; gap: 18px; }',
      '.ab-card { background: var(--card, #121a2f); border: 1px solid var(--border, rgba(148,163,184,0.22)); border-radius: 14px; padding: 20px; color: var(--text, #eef2ff); }',
      '.ab-subcard { background: var(--card-2, #0c1324); border: 1px solid var(--border, rgba(148,163,184,0.22)); border-radius: 12px; padding: 16px; }',
      '.ab-header-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }',
      '.ab-title { margin: 0; font-size: 1.35rem; font-weight: 800; color: var(--text, #eef4ff); display: flex; align-items: center; gap: 8px; }',
      '.ab-muted { color: var(--muted, #9fb0d3); font-size: 0.92rem; margin: 4px 0 0; line-height: 1.55; }',
      '.ab-stats-row { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }',
      '.ab-stat-pill { background: var(--card-2, #0c1324); border: 1px solid var(--border, rgba(148,163,184,0.25)); border-radius: 999px; padding: 6px 13px; font-size: 0.85rem; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; }',
      '.ab-stat-pill.accent { border-color: var(--cyan, #38bdf8); color: var(--cyan, #38bdf8); }',
      '.ab-stat-pill.gold { border-color: var(--gold, #fbbf24); color: var(--gold, #fbbf24); }',
      '.ab-stat-pill.success { border-color: var(--emerald, #34d399); color: var(--emerald, #34d399); }',
      '.ab-stat-pill.danger { border-color: var(--rose, #fb7185); color: var(--rose, #fb7185); }',
      '.ab-progress-track { width: 100%; height: 10px; background: rgba(148,163,184,0.16); border-radius: 999px; overflow: hidden; margin: 10px 0 14px; }',
      '.ab-progress-fill { height: 100%; background: linear-gradient(90deg, var(--cyan, #38bdf8), var(--emerald, #34d399)); border-radius: 999px; transition: width 0.35s ease; }',
      '.ab-hp-track { width: 100%; height: 16px; background: rgba(248,113,113,0.16); border: 1px solid rgba(248,113,113,0.4); border-radius: 999px; overflow: hidden; position: relative; }',
      '.ab-hp-fill { height: 100%; background: linear-gradient(90deg, #ef4444, #f97316); border-radius: 999px; transition: width 0.4s ease; }',
      '.ab-dot-nav { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }',
      '.ab-dot-btn { min-width: 34px; height: 32px; padding: 0 9px; border-radius: 8px; border: 1px solid var(--border, rgba(148,163,184,0.25)); background: var(--card-2, #0c1324); color: var(--text, #eef4ff); font-weight: 700; font-size: 0.82rem; cursor: pointer; transition: all 0.15s ease; }',
      '.ab-dot-btn:hover { border-color: var(--cyan, #38bdf8); }',
      '.ab-dot-btn.active { background: var(--cyan, #38bdf8); color: #061224; border-color: var(--cyan, #38bdf8); }',
      '.ab-dot-btn.solved { background: rgba(52,211,153,0.18); border-color: var(--emerald, #34d399); color: var(--emerald, #34d399); }',
      '.ab-dot-btn.wrong { background: rgba(248,113,113,0.18); border-color: var(--rose, #fb7185); color: var(--rose, #fb7185); }',
      '.ab-scenario-box { background: linear-gradient(135deg, rgba(56,189,248,0.08), rgba(168,85,247,0.07)); border: 1px solid rgba(56,189,248,0.28); border-radius: 12px; padding: 18px; margin-bottom: 16px; }',
      '.ab-badge { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 0.76rem; font-weight: 800; background: rgba(56,189,248,0.16); color: var(--cyan, #38bdf8); border: 1px solid rgba(56,189,248,0.35); }',
      '.ab-choices-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-bottom: 16px; }',
      '.ab-choice-btn { text-align: start; padding: 15px 16px; border-radius: 12px; border: 2px solid var(--border, rgba(148,163,184,0.25)); background: var(--card-2, #0c1324); color: var(--text, #eef4ff); cursor: pointer; transition: all 0.18s ease; display: flex; flex-direction: column; gap: 6px; font-family: inherit; }',
      '.ab-choice-btn:hover:not(:disabled) { border-color: var(--cyan, #38bdf8); transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,0.25); }',
      '.ab-choice-btn:disabled { cursor: default; opacity: 0.92; }',
      '.ab-choice-btn.correct { border-color: var(--emerald, #34d399); background: rgba(52,211,153,0.13); }',
      '.ab-choice-btn.incorrect { border-color: var(--rose, #fb7185); background: rgba(248,113,113,0.13); }',
      '.ab-choice-title { font-weight: 800; font-size: 1.02rem; }',
      '.ab-choice-sub { font-size: 0.85rem; color: var(--muted, #9fb0d3); }',
      '.ab-feedback { border-radius: 12px; padding: 15px 16px; margin-bottom: 14px; border: 1px solid; line-height: 1.6; }',
      '.ab-feedback.ok { background: rgba(52,211,153,0.10); border-color: rgba(52,211,153,0.45); }',
      '.ab-feedback.bad { background: rgba(248,113,113,0.10); border-color: rgba(248,113,113,0.45); }',
      '.ab-btn-row { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; }',
      '.ab-btn { padding: 9px 16px; border-radius: 10px; border: 1px solid var(--border, rgba(148,163,184,0.28)); background: var(--card-2, #0c1324); color: var(--text, #eef4ff); font-weight: 700; font-size: 0.9rem; cursor: pointer; font-family: inherit; transition: all 0.15s ease; }',
      '.ab-btn:hover:not(:disabled) { border-color: var(--cyan, #38bdf8); color: var(--cyan, #38bdf8); }',
      '.ab-btn.primary { background: var(--cyan, #38bdf8); color: #061224; border-color: var(--cyan, #38bdf8); }',
      '.ab-btn.primary:hover:not(:disabled) { filter: brightness(1.08); color: #061224; }',
      '.ab-btn.success-btn { background: #10b981; color: #041d15; border-color: #10b981; }',
      '.ab-btn.success-btn:hover:not(:disabled) { filter: brightness(1.08); color: #041d15; }',
      '.ab-btn:disabled { opacity: 0.45; cursor: not-allowed; }',
      '.ab-tabs { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.ab-tab { padding: 8px 14px; border-radius: 10px; border: 1px solid var(--border, rgba(148,163,184,0.25)); background: var(--card-2, #0c1324); color: var(--text, #eef4ff); font-weight: 700; font-size: 0.88rem; cursor: pointer; font-family: inherit; }',
      '.ab-tab.active { background: var(--cyan, #38bdf8); color: #061224; border-color: var(--cyan, #38bdf8); }',
      '.ab-member-strip { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px; }',
      '.ab-chip { padding: 5px 11px; border-radius: 999px; border: 1px solid var(--border, rgba(148,163,184,0.25)); background: var(--card-2, #0c1324); color: var(--muted, #cbd5e1); font-size: 0.82rem; font-weight: 700; cursor: pointer; font-family: inherit; }',
      '.ab-chip:hover { border-color: var(--cyan, #38bdf8); color: var(--text, #eef4ff); }',
      '.ab-chip.active { background: rgba(56,189,248,0.2); border-color: var(--cyan, #38bdf8); color: var(--cyan, #38bdf8); }',
      '.ab-boss-banner { display: grid; grid-template-columns: auto 1fr auto; gap: 16px; align-items: center; background: linear-gradient(135deg, rgba(239,68,68,0.10), rgba(249,115,22,0.08)); border: 1px solid rgba(248,113,113,0.35); border-radius: 12px; padding: 16px; margin-bottom: 16px; }',
      '.ab-boss-avatar { width: 58px; height: 58px; border-radius: 14px; background: rgba(239,68,68,0.18); border: 1px solid rgba(248,113,113,0.45); display: flex; align-items: center; justify-content: center; font-size: 1.8rem; }',
      '.ab-qa-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 12px; margin-top: 12px; }',
      '.ab-flashcard { background: var(--card-2, #0c1324); border: 1px solid var(--border, rgba(148,163,184,0.25)); border-radius: 12px; padding: 14px; cursor: pointer; transition: border-color 0.15s ease; }',
      '.ab-flashcard:hover { border-color: var(--cyan, #38bdf8); }',
      '.ab-code { font-family: var(--font-mono, Consolas, "Courier New", monospace); background: rgba(2,6,23,0.55); padding: 2px 6px; border-radius: 5px; border: 1px solid rgba(148,163,184,0.22); font-size: 0.88em; direction: ltr; unicode-bidi: embed; }',
      '.ab-deck-grid { display: grid; gap: 14px; }',
      '.ab-pitch-box { background: rgba(56,189,248,0.06); border: 1px solid rgba(56,189,248,0.22); border-radius: 10px; padding: 13px; line-height: 1.65; }',
      '@media (max-width: 680px) { .ab-boss-banner { grid-template-columns: 1fr; text-align: center; } .ab-boss-avatar { margin: 0 auto; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  function app() {
    return window.HubApp || {};
  }

  function t(ar, en) {
    var h = app();
    if (typeof h.t === 'function') return h.t(ar, en);
    return h.lang === 'en' ? en : ar;
  }

  function isAr() {
    var h = app();
    return h.lang !== 'en';
  }

  function hasBadge(badgeId) {
    var h = app();
    if (typeof h.hasBadge === 'function') return h.hasBadge(badgeId);
    return false;
  }

  function setCombo(val) {
    var h = app();
    if (typeof h.setCombo === 'function') h.setCombo(val);
  }

  function awardXP(amount, badgeId, labelAr, labelEn) {
    var h = app();
    if (typeof h.awardXP === 'function') {
      return h.awardXP(amount, badgeId, labelAr, labelEn);
    }
    return false;
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function codeFmt(text) {
    return esc(text).replace(/`([^`]+)`/g, '<code class="ab-code">$1</code>');
  }

  // =========================================================================
  // WORLD 3 DATA: 10 Decision Arena Scenarios
  // =========================================================================
  var ARENA_SCENARIOS = [
    {
      id: 'sold-out-line',
      tag: 'WaitlistQueue • O(1)',
      titleAr: '1. طابور انتظار العرض الممتلئ (Sold-Out Line)',
      titleEn: '1. Sold-Out Show Waiting Line',
      promptAr: 'القاعة امتلأت تماماً (`hasAvailableSeat() == false`) وعملاء جدد يريدون التسجيل في قائمة الانتظار ليحصل أول من سجّل على أول تذكرة تُلغى. أي هيكل تختار؟',
      promptEn: 'The hall is 100% full (`hasAvailableSeat() == false`), and new customers want to wait so the first person in line gets the next cancelled ticket. Which DS do you choose?',
      options: [
        {
          id: 'stack',
          labelAr: 'Stack (مبدأ LIFO — آخر من يدخل يخرج أولاً)',
          labelEn: 'Stack (LIFO — Last-In, First-Out)',
          subAr: 'يُخرج أحدث عميل وصل في القمة `topNode`',
          subEn: 'Serves the newest arrival at `topNode` first'
        },
        {
          id: 'queue',
          labelAr: 'Queue (مبدأ FIFO — أول من يدخل يخرج أولاً)',
          labelEn: 'Queue (FIFO — First-In, First-Out)',
          subAr: 'يضيف عند `rearNode` ويسحب من `frontNode`',
          subEn: 'Enqueues at `rearNode`, dequeues from `frontNode`'
        }
      ],
      correct: 'queue',
      explainAr: 'الإجابة الصحيحة: **Queue (`WaitlistQueue`)**! العدالة في قائمة الانتظار تتطلب FIFO (أول من يصل يُخدم أولاً). استخدام `frontNode` و `rearNode` يجعل `enqueue` و `dequeue` في زمن ثابت `O(1)`. لو استخدمنا Stack سيُظلم العملاء الأوائل!',
      explainEn: 'Correct: **Queue (`WaitlistQueue`)**! Waiting-list fairness requires FIFO (First-In, First-Out). Using `frontNode` and `rearNode` gives `O(1)` `enqueue` and `dequeue`. A Stack would unfairly serve the latest arrival first!'
    },
    {
      id: 'sequential-ids',
      tag: 'AVLTree • O(log n)',
      titleAr: '2. أرقام أفلام متسلسلة 101–120 (Sequential IDs)',
      titleEn: '2. Sequential Movie IDs 101–120',
      promptAr: 'ملف `SampleData.cpp` يُحمّل 20 فيلماً بأرقام متسلسلة تصاعدياً `101, 102, ..., 120`. نريد البحث عن الفيلم بالـ ID بأسرع وقت مضمون. ماذا نختار؟',
      promptEn: '`SampleData.cpp` preloads 20 movies with strictly increasing IDs `101, 102, ..., 120`. We need guaranteed fast lookup by ID. Which tree do you choose?',
      options: [
        {
          id: 'bst',
          labelAr: 'Plain BST (شجرة بحث ثنائية عادية بدون توازن)',
          labelEn: 'Plain Unbalanced BST',
          subAr: 'تُضيف كل عنصر أكبر في الفرع الأيمن فقط',
          subEn: 'Inserts every larger ID straight down the right child'
        },
        {
          id: 'avl',
          labelAr: 'AVL Tree (شجرة متوازنة تلقائياً بالدورانات)',
          labelEn: 'AVL Tree (Self-Balancing Rotations)',
          subAr: 'تحافظ على عامل التوازن `{-1, 0, 1}` بدورانات LL/RR/LR/RL',
          subEn: 'Maintains balance factor `{-1, 0, 1}` via LL/RR/LR/RL'
        }
      ],
      correct: 'avl',
      explainAr: 'الإجابة الصحيحة: **AVL Tree (`AVLTree`)**! إدخال `101..120` بالترتيب في BST عادية يحوّلها إلى سلسلة مائلة (Linked List) بارتفاع `O(n)`. شجرة AVL تطبق دورانات `leftRotate` / `rightRotate` فتُبقي الارتفاع `O(log n)` دائماً.',
      explainEn: 'Correct: **AVL Tree (`AVLTree`)**! Inserting sorted IDs `101..120` into a plain BST skews it into an `O(n)` chain. AVL performs `leftRotate` / `rightRotate` (LL/RR/LR/RL) to guarantee `O(log n)` search height.'
    },
    {
      id: 'gate-ticket-check',
      tag: 'HashTable • O(1) avg',
      titleAr: '3. فحص التذكرة على بوابة السينما (Gate Ticket Check)',
      titleEn: '3. Gate Ticket Verification by ID',
      promptAr: 'الموظف على البوابة يمسح رقم التذكرة `ticketId` (مثل `5001`) ويريد التحقق الفوري من صحتها وسط مئات التذاكر. ما الأنسب؟',
      promptEn: 'At the cinema entrance, staff scan `ticketId` (e.g., `5001`) and need instant verification among hundreds of issued tickets. Which DS wins?',
      options: [
        {
          id: 'll',
          labelAr: 'Linked List (قائمة مترابطة بالبحث الخطي)',
          labelEn: 'Linked List (Sequential Traversal)',
          subAr: 'تمشي عقدة بعقدة من `head` حتى تجد التذكرة `O(n)`',
          subEn: 'Walks node-by-node from `head` in `O(n)`'
        },
        {
          id: 'hash',
          labelAr: 'Hash Table (`TABLE_SIZE = 31` + Separate Chaining)',
          labelEn: 'Hash Table (`TABLE_SIZE = 31` + Separate Chaining)',
          subAr: 'تحسب `ticketId % 31` للوصول المباشر للخانة في `O(1)`',
          subEn: 'Hashes `ticketId % 31` for `O(1)` average bucket access'
        }
      ],
      correct: 'hash',
      explainAr: 'الإجابة الصحيحة: **Hash Table (`HashTable`)**! دالة الهاش `ticketId % 31` تحول رقم التذكرة مباشرة إلى فهرس في مصفوفة من 31 خانة أولية (Prime) مع Separate Chaining (`HashNode*`) لحل التصادمات، مما يعطي `O(1)` في المتوسط بدل `O(n)`.',
      explainEn: 'Correct: **Hash Table (`HashTable`)**! `ticketId % 31` jumps straight to one of 31 prime buckets with Separate Chaining (`HashNode*`) for collisions, achieving `O(1)` average lookup instead of `O(n)` scanning.'
    },
    {
      id: 'sparse-cinema-links',
      tag: 'Graph • O(V+E)',
      titleAr: '4. ربط الأفلام بالقاعات والمواعيد (Cinema Links)',
      titleEn: '4. Sparse Movie–Hall–Schedule Links',
      promptAr: 'لدينا حتى 100 رأس (`MAX_VERTICES = 100`) تمثل الأفلام والقاعات والمواعيد، وكل فيلم يُعرض في قاعات قليلة فقط (علاقات متفرقة Sparse). كيف نمثل الشبكة؟',
      promptEn: 'We have up to `MAX_VERTICES = 100` vertices (Movies, Halls, Schedules), where each movie connects to only a few halls/times (sparse graph). Which representation is better?',
      options: [
        {
          id: 'matrix',
          labelAr: 'Adjacency Matrix (مصفوفة `100 × 100`)',
          labelEn: 'Adjacency Matrix (`100 × 100` 2D Grid)',
          subAr: 'تحجز `O(V²)` = 10,000 خانة أغلبها أصفار فارغة',
          subEn: 'Allocates `O(V²)` = 10,000 cells, mostly wasted zeros'
        },
        {
          id: 'list',
          labelAr: 'Adjacency List (`GraphVertex` + `AdjNode*`)',
          labelEn: 'Adjacency List (`GraphVertex` + `AdjNode*`)',
          subAr: 'تخزن الروابط الفعلية فقط بحجم `O(V + E)` مع اسم العلاقة',
          subEn: 'Stores only existing edges in `O(V + E)` with relation tags'
        }
      ],
      correct: 'list',
      explainAr: 'الإجابة الصحيحة: **Adjacency List (`Graph`)**! لأن علاقات السينما متفرقة (Sparse)، قائمة الجوار تستخدم ذاكرة `O(V + E)` فقط وتخزن نوع العلاقة (`SCREENED_IN`, `HAS_SCHEDULE`) داخل `AdjNode` بدلاً من إهدار `O(V²)` في مصفوفة مليئة بالأصفار.',
      explainEn: 'Correct: **Adjacency List (`Graph`)**! Because cinema connections are sparse, an Adjacency List uses only `O(V + E)` memory and neatly stores edge labels (`SCREENED_IN`, `HAS_SCHEDULE`) in `AdjNode` instead of wasting `O(V²)` zeros.'
    },
    {
      id: 'repeating-schedules',
      tag: 'CircularLinkedList • tail->next = head',
      titleAr: '5. جدول الحفلات اليومية المتكررة (Repeating Schedules)',
      titleEn: '5. Repeating Daily/Weekly Showtimes',
      promptAr: 'الخيار رقم 8 في القائمة يعرض دورة المواعيد المتكررة لعدة جولات (`displayCycle(rounds)`) بحيث بعد آخر موعد نعود تلقائياً لأول موعد. أي قائمة نستخدم؟',
      promptEn: 'Menu Option 8 loops through repeating showtime rounds (`displayCycle(rounds)`), wrapping cleanly from the last schedule back to the first. Which list fits naturally?',
      options: [
        {
          id: 'dll',
          labelAr: 'Doubly Linked List (`tail->next == nullptr`)',
          labelEn: 'Doubly Linked List (`tail->next == nullptr`)',
          subAr: 'تنتهي بـ `nullptr` وتحتاج إعادة الضبط يدوياً عند النهاية',
          subEn: 'Ends at `nullptr` and needs manual reset to `head` every round'
        },
        {
          id: 'cll',
          labelAr: 'Circular Linked List (`tail->next == head`)',
          labelEn: 'Circular Linked List (`tail->next == head`)',
          subAr: 'حلقة متصلة طبيعياً مع فك `tail->next = nullptr` في الـ Destructor',
          subEn: 'Natural closed loop; destructor breaks `tail->next = nullptr`'
        }
      ],
      correct: 'cll',
      explainAr: 'الإجابة الصحيحة: **Circular Linked List (`CircularLinkedList`)**! ربط `tail->next = head` يجعل الدوران المستمر عبر الجولات سلساً بدون `nullptr` في المنتصف، بشرط كسر الدائرة في `~CircularLinkedList()` قبل حذف العُقد لمنع التكرار اللانهائي.',
      explainEn: 'Correct: **Circular Linked List (`CircularLinkedList`)**! Linking `tail->next = head` models cyclic schedules directly, as long as `~CircularLinkedList()` sets `tail->next = nullptr` before freeing nodes to prevent an infinite loop.'
    },
    {
      id: 'undo-action',
      tag: 'BookingStack • O(1)',
      titleAr: '6. التراجع عن آخر حجز (Undo Last Booking)',
      titleEn: '6. Undo Most Recent Reservation',
      promptAr: 'أخطأ الموظف وحجز مقعداً خاطئاً للتو (الخيار 10)، ويريد الضغط على الخيار 11 للتراجع فوراً عن **أحدث** عملية حجز تمت. ما الهيكل الصحيح؟',
      promptEn: 'Staff accidentally booked the wrong seat (Option 10) and press Option 11 to immediately undo the **most recent** reservation. Which DS matches Undo?',
      options: [
        {
          id: 'queue',
          labelAr: 'Queue (FIFO — أول حجز في التاريخ)',
          labelEn: 'Queue (FIFO — Oldest Booking First)',
          subAr: 'سيلغي أقدم تذكرة محجوزة بدلاً من التذكرة الأخيرة!',
          subEn: 'Would cancel the oldest ticket in history instead of the latest!'
        },
        {
          id: 'stack',
          labelAr: 'Stack (LIFO — `BookingStack::pop`)',
          labelEn: 'Stack (LIFO — `BookingStack::pop`)',
          subAr: 'يسحب آخر `BookingAction` من `topNode` في `O(1)`',
          subEn: 'Pops the latest `BookingAction` from `topNode` in `O(1)`'
        }
      ],
      correct: 'stack',
      explainAr: 'الإجابة الصحيحة: **Stack (`BookingStack`)**! التراجع (Undo) دائماً يعكس أحدث عملية تمت أولاً (LIFO). عمليات `push` و `pop` عند `topNode` تعمل في زمن `O(1)` مع فحص `isEmpty()` بأمان.',
      explainEn: 'Correct: **Stack (`BookingStack`)**! Undo always reverts the latest action first (LIFO). Both `push` and `pop` update `topNode` in `O(1)` time with an `isEmpty()` safety check.'
    },
    {
      id: 'unsorted-title',
      tag: 'SearchSort • O(n)',
      titleAr: '7. البحث عن فيلم بالعنوان غير المرتب (Title Lookup)',
      titleEn: '7. Searching Unsorted Movie Titles',
      promptAr: 'الأفلام مُرتبة أو مُخزنة حسب وقت الإضافة أو ID، وليست مرتبة أبجدياً حسب `title`. العميل سأل عن فيلم `"Inception"`. أي خوارزمية بحث تعمل هنا؟',
      promptEn: 'Movies are not sorted alphabetically by `title` (they are indexed by `id`). A customer asks for `"Inception"`. Which search algorithm is valid on unsorted titles?',
      options: [
        {
          id: 'binary',
          labelAr: 'Binary Search مباشرة على العناوين',
          labelEn: 'Binary Search Directly on Titles',
          subAr: 'يفشل لأن Binary Search يشترط مصفوفة مرتبة مسبقاً!',
          subEn: 'Fails because Binary Search strictly requires sorted order!'
        },
        {
          id: 'linear',
          labelAr: 'Linear Search (`linearSearchByTitle`)',
          labelEn: 'Linear Search (`linearSearchByTitle`)',
          subAr: 'يمر على العناصر بالتسلسل في `O(n)` دون اشتراط الترتيب',
          subEn: 'Scans sequentially in `O(n)` with no sorting prerequisite'
        }
      ],
      correct: 'linear',
      explainAr: 'الإجابة الصحيحة: **Linear Search (`SearchSort::linearSearchByTitle`)**! البحث الثنائي Binary Search يعطي نتائج خاطئة إذا لم تكن البيانات مرتبة حسب مفتاح البحث. لذلك البحث بالعنوان غير المرتب يستخدم Linear Search في `O(n)`، بينما البحث بالـ ID يستخدم Binary Search بعد `sortMoviesById`.',
      explainEn: 'Correct: **Linear Search (`SearchSort::linearSearchByTitle`)**! Binary Search only works on sorted keys. Since titles are unsorted, `linearSearchByTitle` scans `O(n)` safely, while ID search uses Insertion Sort + Binary Search `O(log n)`.'
    },
    {
      id: 'fixed-hall-grid',
      tag: 'Hall 2D Array • O(1)',
      titleAr: '8. خريطة مقاعد القاعة الثابتة (5×6 Seat Grid)',
      titleEn: '8. Fixed Hall Seat Grid (5 Rows × 6 Cols)',
      promptAr: 'كل قاعة سينما لها أبعاد ثابتة (`MAX_ROWS = 5`, `MAX_COLS = 6`) ونريد فحص أو حجز المقعد `(row, col)` فوراً وعرضه كجدول `[O]` / `[X]`. ما الأنسب؟',
      promptEn: 'Every hall has a fixed grid (`MAX_ROWS = 5`, `MAX_COLS = 6`), and we need instant seat status checks and `[O]`/`[X]` grid display. Which structure fits best?',
      options: [
        {
          id: 'll-seats',
          labelAr: 'Linked List من 30 عقدة متتالية',
          labelEn: 'Linked List of 30 Sequential Nodes',
          subAr: 'يحتاج عبور العُقد للوصول للصف والعمود المطلوب `O(r*c)`',
          subEn: 'Requires pointer traversal `O(r*c)` just to reach `(row, col)`'
        },
        {
          id: 'array2d',
          labelAr: '2D Array (`int seats[5][6]` داخل `struct Hall`)',
          labelEn: '2D Array (`int seats[5][6]` in `struct Hall`)',
          subAr: 'وصول مباشر في `O(1)` عبر `seats[r][c]` وتخطيط شبكة واضح',
          subEn: 'Direct `O(1)` indexing via `seats[r][c]` and natural grid layout'
        }
      ],
      correct: 'array2d',
      explainAr: 'الإجابة الصحيحة: **2D Array (`Hall::seats[5][6]`)**! لأن عدد المقاعد ثابت ومنتظم على شكل صفوف وأعمدة، المصفوفة ثنائية الأبعاد تمنح وصولاً مباشراً `O(1)` عبر `seats[r][c]` بدون أي هدر ذاكرة للمؤشرات.',
      explainEn: 'Correct: **2D Array (`Hall::seats[5][6]`)**! A fixed rectangular seating map gives instant `O(1)` random access via `seats[r][c]` for `bookSeat` and `cancelSeat` with zero pointer overhead.'
    },
    {
      id: 'dynamic-movies',
      tag: 'SinglyLinkedList • Dynamic',
      titleAr: '9. كتالوج الأفلام المتغير باستمرار (Dynamic Movies)',
      titleEn: '9. Dynamic Movie Catalog (Add & Delete)',
      promptAr: 'المدير يضيف أفلاماً جديدة ويحذف أفلاماً قديمة طوال الوقت ولا نعرف العدد النهائي مسبقاً (وممنوع استخدام `std::vector`). ما الهيكل الأساسي للكتالوج؟',
      promptEn: 'Admins continuously add new movies and delete old ones with no fixed size limit (and `std::vector` is banned). What stores the primary catalog?',
      options: [
        {
          id: 'fixed-arr',
          labelAr: 'Fixed Static Array (مصفوفة ثابتة الحجم)',
          labelEn: 'Fixed Static Array',
          subAr: 'يمتلئ عند الحد الأقصى أو يهدر ذاكرة ويصعب الحذف من المنتصف',
          subEn: 'Hits hard capacity limit or wastes unused slots; costly shifts'
        },
        {
          id: 'sll',
          labelAr: 'Singly Linked List (`SinglyLinkedList`)',
          labelEn: 'Singly Linked List (`SinglyLinkedList`)',
          subAr: 'ينمو ديناميكياً بـ `new SLLNode` ويحذف بتعديل مؤشر `next`',
          subEn: 'Grows dynamically with `new SLLNode` and rewires `next` on delete'
        }
      ],
      correct: 'sll',
      explainAr: 'الإجابة الصحيحة: **Singly Linked List (`SinglyLinkedList`)**! تسمح بإضافة وحذف الأفلام ديناميكياً بدون حد أقصى ثابت، وتوفر دالة `toArray()` لتصدير نسخة مؤقتة عند الحاجة للفرز أو البحث الثنائي.',
      explainEn: 'Correct: **Singly Linked List (`SinglyLinkedList`)**! It grows and shrinks dynamically via `new`/`delete` with no pre-allocated capacity cap, and provides `toArray()` when `SearchSort` needs a contiguous array.'
    },
    {
      id: 'browse-showtimes',
      tag: 'DoublyLinkedList • prev ↔ next',
      titleAr: '10. تصفح المواعيد للأمام وللخلف (Next & Prev Showtimes)',
      titleEn: '10. Browsing Showtimes Forward & Backward',
      promptAr: 'في الخيار 7، المستخدم يتصفح جدول المواعيد تصاعدياً من الصباح للمساء ثم يتراجع عكسياً من المساء للصباح (`displayForward` و `displayBackward`). أي قائمة نختار؟',
      promptEn: 'In Option 7, users browse showtimes forward (morning → night) and backward (night → morning) via `displayForward` and `displayBackward`. Which list enables this?',
      options: [
        {
          id: 'sll-only',
          labelAr: 'Singly Linked List (مؤشر `next` فقط)',
          labelEn: 'Singly Linked List (`next` pointer only)',
          subAr: 'لا يوجد مؤشر للخلف؛ العرض العكسي يحتاج `O(n²)` أو Stack إضافي',
          subEn: 'No backward pointer; reversing requires extra Stack or `O(n²)`'
        },
        {
          id: 'dll-bi',
          labelAr: 'Doubly Linked List (`prev` و `next` + `head`/`tail`)',
          labelEn: 'Doubly Linked List (`prev` & `next` + `head`/`tail`)',
          subAr: 'مؤشر `tail` مع `prev` يطبع المواعيد عكسياً في مرور واحد `O(n)`',
          subEn: '`tail` + `prev` traverses backward cleanly in one `O(n)` pass'
        }
      ],
      correct: 'dll-bi',
      explainAr: 'الإجابة الصحيحة: **Doubly Linked List (`DoublyLinkedList`)**! وجود مؤشري `prev` و `next` مع `head` و `tail` يسمح بالتنقل ثنائي الاتجاه بسلاسة وحذف الموعد بربط `node->prev->next` و `node->next->prev`.',
      explainEn: 'Correct: **Doubly Linked List (`DoublyLinkedList`)**! Having `prev`/`next` pointers plus `head` and `tail` enables clean `O(n)` forward and backward traversal and direct node unlinking on delete.'
    }
  ];

  // =========================================================================
  // WORLD 4 DATA: 11 Members + Scripts + 30 Bilingual Professor Questions
  // =========================================================================
  var MEMBERS = [
    {
      id: 'kareem',
      num: 1,
      nameAr: 'كريم (القائد)',
      nameEn: 'Kareem (Leader)',
      file: 'Graph.h / Graph.cpp & main.cpp',
      dsAr: 'Graph (قائمة الجوار) + الدمج الكامل',
      dsEn: 'Adjacency List Graph + System Integration',
      scriptEn: 'I implemented the Graph class using an Adjacency List (an array of GraphVertex headers up to MAX_VERTICES=100 where each vertex has a linked list of AdjNode* edges). It connects Movies, Halls, and Schedules with relation labels like SCREENED_IN and HAS_SCHEDULE. I also integrated all 11 modules into the 15-option menu in main.cpp.',
      scriptAr: 'نفذت كلاس الـ Graph باستخدام قائمة الجوار (مصفوفة رؤوس حتى 100 رأس، لكل رأس قائمة مترابطة من الحواف AdjNode*) لربط الأفلام بالقاعات والمواعيد بعلاقات مثل SCREENED_IN و HAS_SCHEDULE، ودمجت كل الـ 11 وحدة في القائمة الرئيسية ذات الـ 15 خياراً في main.cpp.',
      topQA: [
        {
          qAr: 'لماذا استخدمت Adjacency List بدلاً من Matrix؟',
          qEn: 'Why Adjacency List instead of Adjacency Matrix?',
          aAr: 'علاقات السينما متفرقة (Sparse)؛ قائمة الجوار تستخدم O(V+E) ذاكرة بدلاً من O(V²) مع سهولة تخزين اسم العلاقة.',
          aEn: 'Cinema relationships are sparse; Adjacency List uses O(V+E) memory instead of O(V²) and stores relation labels cleanly.'
        },
        {
          qAr: 'كيف تمنع تسريب الذاكرة في Graph؟',
          qEn: 'How do you prevent memory leaks in Graph?',
          aAr: 'الـ Destructor ~Graph() يمر على كل vertex من 0 إلى vertexCount-1 ويحذف كل عقدة AdjNode* في قائمته.',
          aEn: '~Graph() iterates over every vertex from 0 to vertexCount-1 and deletes every AdjNode* in its chain.'
        }
      ]
    },
    {
      id: 'ali',
      num: 2,
      nameAr: 'علي إبراهيم DS',
      nameEn: 'Ali Ebrahim DS',
      file: 'AVLTree.h/.cpp & HashTable.h/.cpp',
      dsAr: 'AVL Tree + Hash Table (Chaining)',
      dsEn: 'AVL Tree & Hash Table',
      scriptEn: 'I implemented the AVL Tree indexing movies by ID using LL, RR, LR, and RL rotations so search stays O(log n) even when IDs 101-120 are inserted in sorted order, and the Hash Table (TABLE_SIZE = 31, Separate Chaining) for O(1) average ticket lookup via ticketId % 31.',
      scriptAr: 'نفذت شجرة AVL لفهرسة الأفلام بالـ ID مع الدورانات الأربعة (LL, RR, LR, RL) للحفاظ على سرعة البحث O(log n) حتى لو أُدخلت الأرقام 101-120 بالترتيب، كما نفذت Hash Table بحجم أولي 31 مع Separate Chaining للبحث عن التذاكر في O(1) في المتوسط.',
      topQA: [
        {
          qAr: 'لماذا AVL وليس BST عادية؟',
          qEn: 'Why AVL instead of plain BST?',
          aAr: 'إدخال أرقام مرتبة 101-120 يجعل BST العادية مائلة بزمن O(n)، بينما AVL تحافظ على التوازن O(log n).',
          aEn: 'Sorted IDs 101-120 skew a plain BST to O(n); AVL rotations keep height and search at O(log n).'
        },
        {
          qAr: 'كيف تعالج التصادمات (Collisions) في HashTable؟',
          qEn: 'How are collisions handled in HashTable?',
          aAr: 'بواسطة Separate Chaining عبر قائمة مترابطة HashNode* في كل خانة من الـ 31 خانة.',
          aEn: 'Using Separate Chaining with a HashNode* linked list at each of the 31 buckets.'
        }
      ]
    },
    {
      id: 'ziad-shouq',
      num: 3,
      nameAr: 'زياد شوق DS',
      nameEn: 'Ziad Shouq DS',
      file: 'SinglyLinkedList.h/.cpp',
      dsAr: 'Singly Linked List (قائمة أحادية)',
      dsEn: 'Singly Linked List',
      scriptEn: 'I implemented SinglyLinkedList for the dynamic Movie catalog supporting insertMovie, deleteMovieById, searchById, searchByTitle (case-insensitive), displayAll, and toArray() export for sorting and binary search.',
      scriptAr: 'نفذت SinglyLinkedList لكتالوج الأفلام الديناميكي لدعم الإضافة، الحذف بالـ ID، البحث بالـ ID أو العنوان، العرض، ودالة toArray() لتصدير الأفلام إلى مصفوفة وقت الفرز والبحث الثنائي.',
      topQA: [
        {
          qAr: 'لماذا SLL بدلاً من مصفوفة ثابتة؟',
          qEn: 'Why Singly Linked List instead of a fixed array?',
          aAr: 'تسمح بحجم ديناميكي ينمو ويقل بحرية بدون حجز حد أقصى ثابت مسبقاً.',
          aEn: 'Dynamic sizing via new/delete without pre-allocating a fixed upper limit.'
        },
        {
          qAr: 'ما تعقيد دالة deleteMovieById؟',
          qEn: 'What is the complexity of deleteMovieById?',
          aAr: 'O(n) في أسوأ حالة لأننا نبحث من head باستخدام مؤشري curr و prev.',
          aEn: 'O(n) worst case while traversing from head with curr and prev pointers.'
        }
      ]
    },
    {
      id: 'ziad-hosny',
      num: 4,
      nameAr: 'زياد حسني',
      nameEn: 'Ziad Hosny',
      file: 'DoublyLinkedList.h/.cpp',
      dsAr: 'Doubly Linked List (قائمة مزدوجة)',
      dsEn: 'Doubly Linked List',
      scriptEn: 'I implemented DoublyLinkedList for Movie Schedules with prev and next pointers plus head and tail so users can browse showtimes forward (displayForward) and backward (displayBackward), and cleanly delete schedules by ID.',
      scriptAr: 'نفذت DoublyLinkedList لمواعيد الأفلام بمؤشري prev و next مع head و tail حتى يستطيع المستخدم تصفح المواعيد للأمام وللخلف وحذف أي موعد بالـ ID بأمان.',
      topQA: [
        {
          qAr: 'لماذا Doubly Linked List للمواعيد؟',
          qEn: 'Why Doubly Linked List for schedules?',
          aAr: 'لأنها تدعم التصفح في الاتجاهين (displayForward من head و displayBackward من tail).',
          aEn: 'It supports bidirectional traversal (displayForward from head and displayBackward from tail).'
        },
        {
          qAr: 'ما حالات الحذف الحدية (Edge cases)؟',
          qEn: 'What are the delete edge cases?',
          aAr: 'قائمة فارغة، عقدة واحدة، حذف head، حذف tail، أو حذف عقدة في المنتصف.',
          aEn: 'Empty list, single node, deleting head, deleting tail, and deleting a middle node.'
        }
      ]
    },
    {
      id: 'abdullah-mousa',
      num: 5,
      nameAr: 'عبدالله موسى',
      nameEn: 'Abdullah Mousa',
      file: 'Stack.h/.cpp',
      dsAr: 'BookingStack (LIFO — التراجع)',
      dsEn: 'Stack (LIFO Undo)',
      scriptEn: 'I implemented BookingStack (LIFO) updating topNode in O(1). Option 10 pushes each BookingAction upon reservation; Option 11 pops the latest action to Undo the booking, while Option 14 displays recent history.',
      scriptAr: 'نفذت BookingStack بمبدأ LIFO عند topNode في زمن O(1). الخيار 10 يدفع كل عملية حجز (push)، والخيار 11 يسحب أحدث عملية (pop) للتراجع Undo، والخيار 14 يعرض السجل.',
      topQA: [
        {
          qAr: 'لماذا Stack لعملية Undo؟',
          qEn: 'Why Stack for Undo?',
          aAr: 'لأن التراجع يلغي دائماً آخر حجز تم أولاً (LIFO) في زمن ثابت O(1).',
          aEn: 'Undo always reverts the most recent booking first (LIFO) in constant O(1) time.'
        },
        {
          qAr: 'ماذا يحدث عند pop من Stack فارغة؟',
          qEn: 'What happens if you pop an empty stack?',
          aAr: 'تفحص الدالة isEmpty() وترجع false بأمان بدون أي خطأ أو كراش.',
          aEn: 'isEmpty() is checked first and returns false safely without dereferencing nullptr.'
        }
      ]
    },
    {
      id: 'mohamed',
      num: 6,
      nameAr: 'محمد الحليسي',
      nameEn: 'Mohamed Al-Halisi',
      file: 'Queue.h/.cpp',
      dsAr: 'WaitlistQueue (FIFO — الانتظار)',
      dsEn: 'Queue (FIFO Waitlist)',
      scriptEn: 'I implemented WaitlistQueue (FIFO) using frontNode and rearNode pointers in O(1) so customers waiting for sold-out shows are served fairly in exact arrival order.',
      scriptAr: 'نفذت WaitlistQueue بمبدأ FIFO باستخدام مؤشري frontNode و rearNode في O(1) حتى يُخدم عملاء قائمة الانتظار للعرض الممتلئ بعدالة حسب ترتيب وصولهم.',
      topQA: [
        {
          qAr: 'لماذا Queue بدلاً من Stack لقائمة الانتظار؟',
          qEn: 'Why Queue instead of Stack for waitlist?',
          aAr: 'قائمة الانتظار تتطلب العدالة: من يأتي أولاً يُخدم أولاً (FIFO).',
          aEn: 'Waiting lists must be fair: First-In, First-Out (FIFO).'
        },
        {
          qAr: 'ماذا يحدث لـ rearNode عند سحب آخر عنصر؟',
          qEn: 'What happens to rearNode when the last element is dequeued?',
          aAr: 'عندما تصبح frontNode == nullptr يجب تصفير rearNode = nullptr حتى لا يصبح dangling pointer.',
          aEn: 'When frontNode becomes nullptr, rearNode must also be reset to nullptr.'
        }
      ]
    },
    {
      id: 'ahmed',
      num: 7,
      nameAr: 'أحمد سامح',
      nameEn: 'Ahmed Sameh',
      file: 'InputUtils.h/.cpp',
      dsAr: 'التحقق من المدخلات (Input Validation)',
      dsEn: 'Input Validation & Safety',
      scriptEn: 'I implemented InputUtils (readInt, readDouble, readNonEmptyString, pauseScreen) using cin.clear(), cin.ignore(), and cin.peek() so invalid text like "abc", mixed input like "12abc", or out-of-range numbers never crash std::cin.',
      scriptAr: 'نفذت InputUtils (readInt, readDouble, readNonEmptyString, pauseScreen) لحماية البرنامج من المدخلات الخاطئة مثل "abc" أو "12abc" أو الأرقام خارج النطاق ومنع تعليق std::cin نهائياً.',
      topQA: [
        {
          qAr: 'كيف تعالج إدخال نص "abc" مكان رقم؟',
          qEn: 'How do you handle "abc" when expecting an integer?',
          aAr: 'نستدعي std::cin.clear() لمسح حالة الخطأ ثم std::cin.ignore() لتفريغ السطر ونطلب الإدخال مجدداً.',
          aEn: 'Call std::cin.clear() + std::cin.ignore(max, "\\n") to flush the bad buffer and re-prompt.'
        },
        {
          qAr: 'ما فائدة فحص std::cin.peek()؟',
          qEn: 'Why use std::cin.peek()?',
          aAr: 'لرفض المدخلات المختلطة مثل "12abc" حيث يقرأ cin الرقم 12 وتبقى "abc" في الـ buffer.',
          aEn: 'To reject mixed inputs like "12abc" where cin reads 12 and leaves trailing non-newline chars.'
        }
      ]
    },
    {
      id: 'abdullah',
      num: 8,
      nameAr: 'عبدالله',
      nameEn: 'Abdullah',
      file: 'SearchSort.h/.cpp',
      dsAr: 'البحث والفرز (Linear, Insertion, Binary)',
      dsEn: 'Linear Search, Insertion Sort & Binary Search',
      scriptEn: 'I implemented Linear Search by title O(n), Insertion Sort by Movie ID O(n²), and Binary Search on sorted movies O(log n) manually with zero STL sort or find.',
      scriptAr: 'نفذت خوارزميات البحث والفرز يدوياً بدون STL: البحث الخطي بالعنوان O(n)، الترتيب بالإدراج حسب الـ ID بزمن O(n²)، والبحث الثنائي على المصفوفة المرتبة O(log n).',
      topQA: [
        {
          qAr: 'لماذا نستخدم Linear Search للعناوين؟',
          qEn: 'Why Linear Search for titles?',
          aAr: 'لأن الأفلام غير مرتبة أبجدياً بالعنوان، و Binary Search يشترط الترتيب المسبق.',
          aEn: 'Titles are unsorted; Binary Search only works on data sorted by the search key.'
        },
        {
          qAr: 'لماذا نكتب left + (right - left) / 2 في Binary Search؟',
          qEn: 'Why compute mid = left + (right - left) / 2?',
          aAr: 'لتجنب حدوث Integer Overflow إذا كان left + right أكبر من حد int.',
          aEn: 'To prevent signed integer overflow when left + right exceeds INT_MAX.'
        }
      ]
    },
    {
      id: 'saif',
      num: 9,
      nameAr: 'سيف إبراهيم',
      nameEn: 'Saif Ebrahim',
      file: 'Entities.h & Entities.cpp',
      dsAr: 'مصفوفة المقاعد 2D (Hall Seat Matrix)',
      dsEn: '2D Seat Matrix (struct Hall)',
      scriptEn: 'I implemented Hall\'s 2D seat matrix methods in Entities.cpp: displaySeats ([O]/[X]), bookSeat, cancelSeat with bounds checks against MAX_ROWS=5 and MAX_COLS=6, and hasAvailableSeat.',
      scriptAr: 'نفذت دوال مصفوفة المقاعد ثنائية الأبعاد (5×6) في Entities.cpp: عرض الخريطة [O]/[X]، حجز مقعد وإلغاؤه مع التحقق من الحدود، وفحص توافر المقاعد hasAvailableSeat.',
      topQA: [
        {
          qAr: 'ما تعقيد حجز أو إلغاء مقعد؟',
          qEn: 'What is the complexity of bookSeat / cancelSeat?',
          aAr: 'O(1) لأننا نصل مباشرة عبر الفهرس seats[r][c].',
          aEn: 'O(1) via direct 2D array indexing seats[r][c].'
        },
        {
          qAr: 'ماذا يحدث عندما تكون القاعة ممتلئة؟',
          qEn: 'What happens when the hall has no available seats?',
          aAr: 'ترجع hasAvailableSeat() قيمة false فيحوّل النظام العميل تلقائياً إلى WaitlistQueue.',
          aEn: 'hasAvailableSeat() returns false, routing the customer to WaitlistQueue.'
        }
      ]
    },
    {
      id: 'amr',
      num: 10,
      nameAr: 'عمرو',
      nameEn: 'Amr',
      file: 'SampleData.h/.cpp',
      dsAr: 'البيانات التجريبية (20+ سجل)',
      dsEn: 'Sample Data Preloader (20+ Records)',
      scriptEn: 'I implemented SampleData::loadAllSampleData() preloading 20 movies (IDs 101-120), 4 halls (IMAX, VIP, Standard, 3D), 12 schedules (201-212), Graph edges, and 6 tickets (5001-5006) at startup.',
      scriptAr: 'نفذت دالة SampleData::loadAllSampleData() لتحميل 20 فيلماً (101-120)، 4 قاعات، 12 موعداً (201-212)، روابط الـ Graph، و6 تذاكر (5001-5006) تلقائياً فور بدء التشغيل.',
      topQA: [
        {
          qAr: 'لماذا 20+ سجل على الأقل؟',
          qEn: 'Why preload 20+ records?',
          aAr: 'تنفيذاً للقاعدة الإلزامية رقم 7 ولإثبات كفاءة الهياكل مثل دورانات AVL وتصادمات HashTable فوراً.',
          aEn: 'Mandatory Rule 7 requires >= 20 records so AVL rotations, search/sort, and hash collisions can be demoed immediately.'
        },
        {
          qAr: 'أين يتم إدخال كل فيلم عند التحميل؟',
          qEn: 'Where is each preloaded movie inserted?',
          aAr: 'في SinglyLinkedList للكتالوج، و AVLTree للفهرسة بالـ ID، و Graph كرأس MOVIE.',
          aEn: 'Into SinglyLinkedList, AVLTree, and as a MOVIE vertex in Graph.'
        }
      ]
    },
    {
      id: 'abubakr',
      num: 11,
      nameAr: 'أبو بكر',
      nameEn: 'Abu Bakr',
      file: 'CircularLinkedList.h/.cpp',
      dsAr: 'Circular Linked List (قائمة دائرية)',
      dsEn: 'Circular Linked List',
      scriptEn: 'I implemented CircularLinkedList for repeating schedules where tail->next == head. Crucially, the destructor breaks the cycle (tail->next = nullptr) before deleting nodes so cleanup never infinite-loops.',
      scriptAr: 'نفذت CircularLinkedList للمواعيد المتكررة حيث tail->next == head. والأهم أن الـ Destructor يفك الدائرة أولاً (tail->next = nullptr) قبل حذف العُقد لمنع التكرار اللانهائي.',
      topQA: [
        {
          qAr: 'لماذا نفك tail->next = nullptr في الـ Destructor؟',
          qEn: 'Why break tail->next = nullptr in ~CircularLinkedList()?',
          aAr: 'بدون كسر الحلقة، حلقة while (current != nullptr) لن تصل أبداً إلى nullptr وستعلق في حلقة لا نهائية أو تحذف ذاكرة محررة.',
          aEn: 'Without breaking the cycle, while (current != nullptr) would loop forever and cause use-after-free crashes.'
        },
        {
          qAr: 'كيف تتجنب deleteScheduleById الدوران اللانهائي؟',
          qEn: 'How does deleteScheduleById avoid infinite loops?',
          aAr: 'تتوقف الحلقة عند العودة إلى head أو بعد count خطوة كحد أقصى.',
          aEn: 'The traversal loop stops when returning to head (or at most count iterations).'
        }
      ]
    }
  ];

  // 30 Bilingual Professor Oral-Exam Questions covering Whole System + all 11 members
  var BOSS_QUESTIONS = [
    // Whole System (4)
    {
      id: 'sys-1',
      owner: 'all',
      tag: 'No-STL Compliance',
      qAr: 'ما موقف المشروع من مكتبة STL (مثل `std::vector` أو `std::stack` أو `std::unordered_map`)؟',
      qEn: 'How does Group 12 comply with the No-STL rule?',
      options: [
        { ar: 'استخدمنا std::vector للمقاعد فقط والباقي يدوي', en: 'Used std::vector for seats only; rest manual' },
        { ar: 'لم نستخدم أي حاوية STL مطلقاً؛ كل الهياكل مبنية بـ struct و pointers و new/delete', en: 'Zero STL containers used; all structures use custom structs, raw pointers, and new/delete' },
        { ar: 'استخدمنا std::map لفهرسة الأفلام بدلاً من الشجرة', en: 'Used std::map to index movies instead of a tree' },
        { ar: 'استخدمنا std::sort في ملف SearchSort.cpp', en: 'Used std::sort inside SearchSort.cpp' }
      ],
      correct: 1,
      expAr: 'ممتاز! جميع الهياكل التسعة وخوارزميات البحث والفرز مكتوبة يدوياً بالكامل بدون `vector` أو `list` أو `stack` أو `queue` أو `map` أو `sort`.',
      expEn: 'Correct! All data structures and search/sort algorithms are built manually from scratch using custom `struct` nodes, raw pointers, and `new`/`delete`.'
    },
    {
      id: 'sys-2',
      owner: 'all',
      tag: 'Memory Safety',
      qAr: 'لماذا تحتوي كلاساتنا (`SinglyLinkedList`, `AVLTree`, `HashTable`, `Graph`...) على Destructors مخصصة (`~ClassName`)؟',
      qEn: 'Why does every dynamic data structure class implement a custom destructor (`~ClassName`)?',
      options: [
        { ar: 'لإغلاق نافذة الكونسول تلقائياً', en: 'To close the console window automatically' },
        { ar: 'لتحرير كل الذاكرة المحجوزة بـ `new` عبر `delete` ومنع Memory Leaks', en: 'To free every dynamically allocated node (`new`) via `delete` and prevent memory leaks' },
        { ar: 'لتسريع دالة main()', en: 'To speed up main() startup' },
        { ar: 'لأن C++ لا يسمح بإنشاء struct بدون Destructor', en: 'Because C++ forbids structs without destructors' }
      ],
      correct: 1,
      expAr: 'صحيح! كل عقدة تُحجز بـ `new` على الـ Heap لا تتحرر تلقائياً؛ الـ Destructor يحرر كل العُقد عند انتهاء عمر الكائن.',
      expEn: 'Spot on! Heap-allocated nodes created with `new` are not freed automatically; custom destructors traverse and `delete` every node.'
    },
    {
      id: 'sys-3',
      owner: 'all',
      tag: 'System Architecture',
      qAr: 'ما الفكرة الأساسية وراء عدم استخدام هيكل بيانات واحد لكل شيء في نظام السينما؟',
      qEn: 'Why didn\'t Group 12 use a single data structure for everything in the cinema system?',
      options: [
        { ar: 'لكل عملية نمط وصول مختلف (O(1) للتذاكر بالهاش، O(log n) للأفلام بـ AVL، LIFO للتراجع، FIFO للانتظار)', en: 'Each task has a distinct access pattern (O(1) Hash for tickets, O(log n) AVL for IDs, LIFO Undo, FIFO Waitlist)' },
        { ar: 'لأن ملف main.cpp يرفض استدعاء كلاس واحد مرتين', en: 'Because main.cpp cannot instantiate one class twice' },
        { ar: 'لزيادة عدد أسطر الكود فقط', en: 'Only to increase lines of code' },
        { ar: 'لأن المصفوفات لا تعمل في C++17', en: 'Because arrays do not work in C++17' }
      ],
      correct: 0,
      expAr: 'دقيق جداً! اختيار الهيكل حسب نمط الاستخدام (Access Pattern) هو جوهر هندسة هياكل البيانات.',
      expEn: 'Exactly! Matching each operation\'s access pattern to the optimal DS gives optimal time and space efficiency.'
    },
    {
      id: 'sys-4',
      owner: 'all',
      tag: 'Preloaded Constants',
      qAr: 'ما الأعداد التجريبية المحمّلة مسبقاً في النظام عند التشغيل؟',
      qEn: 'What sample dataset counts are preloaded at startup?',
      options: [
        { ar: '5 أفلام، قاعتان، جدولان', en: '5 movies, 2 halls, 2 schedules' },
        { ar: '20 فيلماً (101–120)، 4 قاعات (5×6)، 12 موعداً (201–212)، 6 تذاكر (5001–5006)', en: '20 movies (101–120), 4 halls (5×6), 12 schedules (201–212), 6 tickets (5001–5006)' },
        { ar: '100 فيلم في مصفوفة ثابتة', en: '100 movies in a static array' },
        { ar: 'لا يتم تحميل أي بيانات؛ المستخدم يبدأ من الصفر', en: 'Nothing is preloaded; starts empty' }
      ],
      correct: 1,
      expAr: 'صحيح! 20 فيلماً (101–120)، 4 قاعات (IMAX, VIP, Standard, 3D)، 12 موعداً، و6 تذاكر مبدئية عبر `SampleData::loadAllSampleData()`.',
      expEn: 'Correct! 20 movies (101–120), 4 halls (5×6), 12 schedules (201–212), and 6 initial tickets (5001–5006).'
    },

    // Kareem (3)
    {
      id: 'kar-1',
      owner: 'kareem',
      tag: 'Graph • Adjacency List',
      qAr: 'كيف مثّل كريم علاقات الأفلام والقاعات والمواعيد في `Graph.h` بدون `std::vector`؟',
      qEn: 'How did Kareem represent the Cinema Graph in `Graph.h` without `std::vector`?',
      options: [
        { ar: 'مصفوفة `GraphVertex vertices[100]`، وكل رأس يشير إلى Linked List من `AdjNode*`', en: 'Fixed array `GraphVertex vertices[100]` where each vertex has an `AdjNode*` linked list' },
        { ar: 'مصفوفة ثنائية `int matrix[100][100]` فقط', en: 'A 2D matrix `int matrix[100][100]` only' },
        { ar: 'شجرة AVL ثنائية', en: 'A binary AVL tree' },
        { ar: 'قائمة انتظار Queue واحدة', en: 'A single WaitlistQueue' }
      ],
      correct: 0,
      expAr: 'ممتاز! `GraphVertex vertices[MAX_VERTICES]` (`MAX_VERTICES = 100`) مع قائمة `AdjNode* head` لكل رأس، وتحمل كل حافة اسم العلاقة (`SCREENED_IN`, `HAS_SCHEDULE`).',
      expEn: 'Correct! `GraphVertex vertices[100]` where each vertex holds a linked list `AdjNode* head` storing `destIndex` and `relation`.'
    },
    {
      id: 'kar-2',
      owner: 'kareem',
      tag: 'Graph • Complexity',
      qAr: 'ما تعقيد الذاكرة لقائمة الجوار `Adjacency List` مقارنة بـ `Adjacency Matrix`؟',
      qEn: 'What is the space complexity of Adjacency List compared to Adjacency Matrix?',
      options: [
        { ar: 'O(V²) للقائمة و O(V+E) للمصفوفة', en: 'O(V²) for List vs O(V+E) for Matrix' },
        { ar: 'O(V + E) للقائمة بدلاً من O(V²) للمصفوفة، وهي مثالية للرسوم المتفرقة Sparse', en: 'O(V + E) for List vs O(V²) for Matrix — ideal for sparse cinema graphs' },
        { ar: 'كلاهما O(1)', en: 'Both are O(1)' },
        { ar: 'O(log V) للقائمة', en: 'O(log V) for List' }
      ],
      correct: 1,
      expAr: 'بالضبط! لأن كل فيلم لا يُعرض في كل القاعات والمواعيد، الرسم متفرق (Sparse)، فـ `O(V + E)` توفر مساحة كبيرة.',
      expEn: 'Exactly! Since cinema links are sparse, `O(V + E)` avoids allocating `V²` mostly-empty cells.'
    },
    {
      id: 'kar-3',
      owner: 'kareem',
      tag: 'Graph • Destructor',
      qAr: 'كيف يقوم `~Graph()` بتحرير الذاكرة في `src/Graph.cpp`؟',
      qEn: 'How does `~Graph()` release memory in `src/Graph.cpp`?',
      options: [
        { ar: 'يستدعي delete[] vertices فقط', en: 'Calls delete[] vertices only' },
        { ar: 'يمر على كل vertex من 0 إلى vertexCount-1 ويحذف كل عقدة `AdjNode*` في قائمته', en: 'Loops over vertices 0..vertexCount-1 and deletes every `AdjNode*` in each adjacency chain' },
        { ar: 'يتركها لنظام التشغيل', en: 'Leaves them for the OS' },
        { ar: 'يضبط vertexCount = 0 بدون delete', en: 'Sets vertexCount = 0 without calling delete' }
      ],
      correct: 1,
      expAr: 'صحيح! مصفوفة `vertices` ثابتة داخل الكائن، لكن كل `AdjNode` حُجز بـ `new`، لذلك يمر `~Graph()` على كل قائمة ويحذفها عقدة بعقدة.',
      expEn: 'Right! While `vertices` is a member array, every `AdjNode` is heap-allocated with `new`, so `~Graph()` walks and deletes each chain.'
    },

    // Ali Ebrahim DS (4)
    {
      id: 'ali-1',
      owner: 'ali',
      tag: 'AVLTree • Rotations',
      qAr: 'ماذا يحدث لو خزّنا الأفلام 101–120 بالترتيب في BST عادية بدلاً من `AVLTree`؟',
      qEn: 'What happens if sequential movie IDs 101–120 are inserted into a plain BST instead of `AVLTree`?',
      options: [
        { ar: 'تميل الشجرة لليمين وتصبح كـ Linked List بزمن بحث O(n)', en: 'It degenerates into a right-skewed chain with O(n) search' },
        { ar: 'تبقى متوازنة تلقائياً في O(1)', en: 'It stays balanced automatically in O(1)' },
        { ar: 'ترفض الإدخال بعد العنصر العاشر', en: 'It rejects insertions after 10 items' },
        { ar: 'تتحول إلى Hash Table', en: 'It converts into a Hash Table' }
      ],
      correct: 0,
      expAr: 'صحيح! شجرة AVL تحسب `getBalance(node)` وتطبق الدورانات LL و RR و LR و RL لإبقاء الارتفاع `O(log n)`.',
      expEn: 'Correct! AVL checks `getBalance(node)` and performs LL/RR/LR/RL rotations to keep height `O(log n)`.'
    },
    {
      id: 'ali-2',
      owner: 'ali',
      tag: 'AVLTree • Destructor',
      qAr: 'أي ترتيب يمشي عليه `AVLTree::destroyTree(AVLNode* node)` عند الحذف في `~AVLTree()`؟',
      qEn: 'Which traversal order does `AVLTree::destroyTree(AVLNode* node)` use in `~AVLTree()`?',
      options: [
        { ar: 'Pre-order (يحذف الأب قبل الأبناء!)', en: 'Pre-order (deletes parent before children!)' },
        { ar: 'Post-order: يحذف `left` ثم `right` ثم `delete node`', en: 'Post-order: destroys `left`, then `right`, then `delete node`' },
        { ar: 'In-order فقط بدون حذف الجذر', en: 'In-order without deleting root' },
        { ar: 'يحذف root فقط', en: 'Deletes root only' }
      ],
      correct: 1,
      expAr: 'ممتاز! الحذف يجب أن يكون Post-order حتى لا نفقد مؤشري `node->left` و `node->right` قبل تحريرهما.',
      expEn: 'Correct! Post-order guarantees child subtrees are freed before `delete node` invalidates `node->left` and `node->right`.'
    },
    {
      id: 'ali-3',
      owner: 'ali',
      tag: 'HashTable • Hashing',
      qAr: 'لماذا اختار علي `TABLE_SIZE = 31` في `HashTable` (`ticketId % 31`)؟',
      qEn: 'Why did Ali choose `TABLE_SIZE = 31` in `HashTable` (`ticketId % 31`)?',
      options: [
        { ar: 'لأنه عدد أولي (Prime) يقلل التصادمات ويوزع التذاكر بشكل أفضل على الخانات', en: '31 is a prime number that reduces clustering and distributes ticket IDs evenly' },
        { ar: 'لأن القاعة تحتوي على 31 صفاً', en: 'Because halls have 31 rows' },
        { ar: 'لأن C++ يمنع أي حجم فوق 31', en: 'Because C++ forbids arrays larger than 31' },
        { ar: 'لتعطيل دالة القسمة %', en: 'To disable modulo hashing' }
      ],
      correct: 0,
      expAr: 'دقيق! الأعداد الأولية تقلل التكتل (Clustering) مع دالة `%` وتحافظ على سلاسل تصادم قصيرة لزمن `O(1)` في المتوسط.',
      expEn: 'Spot on! Prime bucket counts reduce modulo clustering, keeping Separate Chaining lists short for `O(1)` average lookup.'
    },
    {
      id: 'ali-4',
      owner: 'ali',
      tag: 'HashTable • Collisions',
      qAr: 'إذا أدخلنا التذكرتين `5001` و `5032`، كلاهما يعطي `ticketId % 31 == 10`. كيف يتعامل `HashTable` مع ذلك؟',
      qEn: 'Tickets `5001` and `5032` both hash to `5001 % 31 == 10` and `5032 % 31 == 10`. How does `HashTable` handle this?',
      options: [
        { ar: 'التذكرة 5032 تمسح التذكرة 5001', en: 'Ticket 5032 overwrites Ticket 5001' },
        { ar: 'Separate Chaining: تُربط العُقد `HashNode*` في قائمة مترابطة داخل `buckets[10]`', en: 'Separate Chaining: links both `HashNode*` nodes in a chain at `buckets[10]`' },
        { ar: 'يُوقف البرنامج بخطأ Overflow', en: 'Crashes with an overflow error' },
        { ar: 'يرسل التذكرة إلى WaitlistQueue', en: 'Sends the ticket to WaitlistQueue' }
      ],
      correct: 1,
      expAr: 'صحيح! Separate Chaining يخزن كل المتصادمين في قائمة مترابطة داخل `buckets[10]`، و`~HashTable()` يمر على الـ 31 خانة ويحذف كل سلسلة.',
      expEn: 'Correct! Separate Chaining chains colliding `HashNode*` entries under `buckets[10]`, and `~HashTable()` frees all 31 chains.'
    },

    // Ziad Shouq DS (2)
    {
      id: 'zs-1',
      owner: 'ziad-shouq',
      tag: 'SinglyLinkedList • Operations',
      qAr: 'ما التعقيد الزمني لدالة `SinglyLinkedList::deleteMovieById(int movieId)`؟',
      qEn: 'What is the time complexity of `SinglyLinkedList::deleteMovieById(int movieId)`?',
      options: [
        { ar: 'O(1) دائماً حتى لو كان الفيلم في النهاية', en: 'Always O(1) even at the end' },
        { ar: 'O(n) في أسوأ حالة لأننا نبحث تسلسلياً من `head` مع تحديث `prev->next`', en: 'O(n) worst case because it traverses from `head` and updates `prev->next`' },
        { ar: 'O(log n) باستخدام Binary Search', en: 'O(log n) via Binary Search' },
        { ar: 'O(n²)', en: 'O(n²)' }
      ],
      correct: 1,
      expAr: 'صحيح! في القائمة الأحادية نحتاج العثور على العقدة وسابقتها `prev` من `head` مما يأخذ `O(n)` ثم `delete curr`.',
      expEn: 'Correct! Locating the target and its `prev` node from `head` takes `O(n)` worst-case time before unlinking and `delete curr`.'
    },
    {
      id: 'zs-2',
      owner: 'ziad-shouq',
      tag: 'SinglyLinkedList • Bridge',
      qAr: 'ما وظيفة دالة `SinglyLinkedList::toArray(Movie* outArray, int maxSize)` في المشروع؟',
      qEn: 'What is the purpose of `SinglyLinkedList::toArray(Movie* outArray, int maxSize)`?',
      options: [
        { ar: 'تحذف كل الأفلام من القائمة', en: 'Deletes all movies from the list' },
        { ar: 'تنسخ الأفلام إلى مصفوفة متجاورة مؤقتة ليعمل عليها `SearchSort` (الفرز والبحث الثنائي)', en: 'Exports movies into a contiguous array so `SearchSort` can run Insertion Sort & Binary Search' },
        { ar: 'تحفظ الملف على القرص الصلب', en: 'Saves records to disk' },
        { ar: 'تربط الأفلام بالـ HashTable', en: 'Connects movies to HashTable' }
      ],
      correct: 1,
      expAr: 'ممتاز! لأن Binary Search و Insertion Sort يحتاجان فهرسة عشوائية `movies[i]`، تقوم `toArray()` بتصدير القائمة بأمان ثم يتحرر المؤقت بـ `delete[]`.',
      expEn: 'Spot on! Insertion Sort and Binary Search need indexed `movies[i]` access, so `toArray()` exports a temporary array safely.'
    },

    // Ziad Hosny (2)
    {
      id: 'zh-1',
      owner: 'ziad-hosny',
      tag: 'DoublyLinkedList • Traversal',
      qAr: 'كيف تدعم `DoublyLinkedList` التصفح العكسي `displayBackward()` في زمن `O(n)`؟',
      qEn: 'How does `DoublyLinkedList::displayBackward()` traverse in `O(n)`?',
      options: [
        { ar: 'تبدأ من `tail` وتتحرك عبر مؤشر `current = current->prev` حتى `nullptr`', en: 'Starts at `tail` and steps via `current = current->prev` until `nullptr`' },
        { ar: 'تنسخ العُقد في Stack أولاً', en: 'Copies all nodes into a Stack first' },
        { ar: 'تستخدم Binary Search من المنتصف', en: 'Uses Binary Search from the middle' },
        { ar: 'لا تدعم التصفح العكسي', en: 'It does not support backward traversal' }
      ],
      correct: 0,
      expAr: 'صحيح! وجود المؤشرين `tail` و `prev` يلغي الحاجة لأي هيكل مساعد أو تكرار `O(n²)`.',
      expEn: 'Correct! Keeping `tail` and `prev` pointers enables single-pass `O(n)` backward traversal.'
    },
    {
      id: 'zh-2',
      owner: 'ziad-hosny',
      tag: 'DoublyLinkedList • Edge Cases',
      qAr: 'عند حذف عقدة من منتصف `DoublyLinkedList`، أي مؤشرات يجب تعديلها قبل `delete target`؟',
      qEn: 'When deleting a middle node in `DoublyLinkedList`, which links must be rewired before `delete target`?',
      options: [
        { ar: '`head = nullptr` فقط', en: 'Only `head = nullptr`' },
        { ar: '`target->prev->next = target->next` و `target->next->prev = target->prev`', en: '`target->prev->next = target->next` and `target->next->prev = target->prev`' },
        { ar: '`tail->next = head`', en: '`tail->next = head`' },
        { ar: 'لا نعدل أي مؤشر', en: 'No pointers need updating' }
      ],
      correct: 1,
      expAr: 'ممتاز! مع تغطية الحالات الحدية: القائمة الفارغة، عقدة وحيدة، حذف `head` (تحديث `head->prev = nullptr`)، وحذف `tail` (تحديث `tail->next = nullptr`).',
      expEn: 'Correct! Alongside edge cases: empty list, single node, deleting `head` (`head->prev = nullptr`), and deleting `tail` (`tail->next = nullptr`).'
    },

    // Abdullah Mousa (2)
    {
      id: 'am-1',
      owner: 'abdullah-mousa',
      tag: 'BookingStack • O(1)',
      qAr: 'ما التعقيد الزمني لعمليات `push` و `pop` و `peek` في `BookingStack`؟',
      qEn: 'What is the time complexity of `push`, `pop`, and `peek` in `BookingStack`?',
      options: [
        { ar: 'O(n) لأنها تمر حتى نهاية القائمة', en: 'O(n) because it walks to the bottom' },
        { ar: 'O(1) لأنها تعدّل `topNode` مباشرة فقط', en: 'O(1) because all three operate directly on `topNode`' },
        { ar: 'O(log n)', en: 'O(log n)' },
        { ar: 'O(n²)', en: 'O(n²)' }
      ],
      correct: 1,
      expAr: 'صحيح! الإضافة والسحب والقراءة كلها عند `topNode` فقط بدون أي حلقات تكرار، لذا كلها `O(1)`.',
      expEn: 'Spot on! Pushing, popping, and peeking only touch `topNode` with zero traversal, so all run in `O(1)`.'
    },
    {
      id: 'am-2',
      owner: 'abdullah-mousa',
      tag: 'BookingStack • Safety',
      qAr: 'كيف تحمي `BookingStack::pop` و `peek` البرنامج إذا ضغط المستخدم "تراجع" والـ Stack فارغة؟',
      qEn: 'How do `BookingStack::pop` and `peek` prevent crashes when the stack is empty?',
      options: [
        { ar: 'تفحص `isEmpty()` (أي `topNode == nullptr`) وترجع `false` بأمان', en: 'Check `isEmpty()` (`topNode == nullptr`) and return `false` safely' },
        { ar: 'تحذف `nullptr` مباشرة', en: 'Directly call `delete nullptr`' },
        { ar: 'تغلق البرنامج بـ `exit(1)`', en: 'Terminate with `exit(1)`' },
        { ar: 'تنشئ عقدة وهمية', en: 'Create a dummy node' }
      ],
      correct: 0,
      expAr: 'ممتاز! فحص `isEmpty()` قبل لمس `topNode->data` يمنع Segmentation Fault ويجعل الخيار 11 آمنًا تماماً.',
      expEn: 'Correct! Guarding with `isEmpty()` before dereferencing `topNode` prevents null-pointer crashes.'
    },

    // Mohamed Al-Halisi (2)
    {
      id: 'mh-1',
      owner: 'mohamed',
      tag: 'WaitlistQueue • FIFO',
      qAr: 'في `WaitlistQueue`، ماذا يحدث لمؤشر `rearNode` عندما نقوم بـ `dequeue` لآخر عميل في الطابور؟',
      qEn: 'In `WaitlistQueue`, what must happen to `rearNode` when the very last customer is dequeued?',
      options: [
        { ar: 'يُترك يشير إلى العقدة المحذوفة', en: 'Leave it pointing to the deleted node' },
        { ar: 'عندما تصبح `frontNode == nullptr` يجب ضبط `rearNode = nullptr` لمنع Dangling Pointer', en: 'When `frontNode == nullptr`, reset `rearNode = nullptr` to avoid a dangling pointer' },
        { ar: 'يشير إلى `frontNode->next`', en: 'Point it to `frontNode->next`' },
        { ar: 'نستدعي `~WaitlistQueue()`', en: 'Call `~WaitlistQueue()`' }
      ],
      correct: 1,
      expAr: 'إجابة احترافية! إذا أُفرغ الطابور وبقي `rearNode` يشير للعقدة المحذوفة سيحدث عطل عند أول `enqueue` تالٍ.',
      expEn: 'Great answer! Resetting `rearNode = nullptr` when `frontNode` becomes `nullptr` prevents dangling-pointer corruption on the next `enqueue`.'
    },
    {
      id: 'mh-2',
      owner: 'mohamed',
      tag: 'WaitlistQueue • Complexity',
      qAr: 'لماذا نحتفظ بمؤشر `rearNode` في `WaitlistQueue` بدلاً من الاكتفاء بـ `frontNode` فقط؟',
      qEn: 'Why does `WaitlistQueue` maintain a `rearNode` pointer instead of only `frontNode`?',
      options: [
        { ar: 'لتصبح عملية `enqueue` في O(1) بدلاً من المشي O(n) لنهاية الطابور', en: 'So `enqueue` runs in O(1) instead of walking O(n) to the end every time' },
        { ar: 'لدعم الحذف العكسي', en: 'To support backward deletion' },
        { ar: 'لتقليل استهلاك الرام للنصف', en: 'To cut memory usage in half' },
        { ar: 'لتحويل Queue إلى Stack', en: 'To turn the Queue into a Stack' }
      ],
      correct: 0,
      expAr: 'صحيح! بدون `rearNode` سيستغرق كل `enqueue` زمناً `O(n)` للوصول للذيل؛ مع `rearNode` يصبح `O(1)`.',
      expEn: 'Correct! Without `rearNode`, every `enqueue` would traverse `O(n)` from `frontNode`; `rearNode` makes it `O(1)`.'
    },

    // Ahmed Sameh (2)
    {
      id: 'as-1',
      owner: 'ahmed',
      tag: 'InputUtils • Recovery',
      qAr: 'إذا أدخل المستخدم `"abc"` عندما يطلب البرنامج رقم الخيار (1–15)، كيف يمنع `InputUtils::readInt` الحلقة اللانهائية؟',
      qEn: 'If a user enters `"abc"` when asked for menu option 1–15, how does `InputUtils::readInt` prevent an infinite loop?',
      options: [
        { ar: 'يستدعي `std::cin.clear()` لمسح علم الخطأ ثم `std::cin.ignore(max, \'\\n\')` لتنظيف المخزن', en: 'Calls `std::cin.clear()` to reset failbit and `std::cin.ignore(max, \'\\n\')` to flush the buffer' },
        { ar: 'يحوّل `"abc"` إلى رقم 0', en: 'Converts `"abc"` to 0' },
        { ar: 'يوقف البرنامج فوراً', en: 'Exits the program' },
        { ar: 'يستخدم `gets()`', en: 'Uses `gets()`' }
      ],
      correct: 0,
      expAr: 'ممتاز! بدون `clear()` و `ignore()` يبقى `std::cin` في حالة فشل وتدور حلقة `while` بلا نهاية.',
      expEn: 'Spot on! Without `clear()` + `ignore()`, `std::cin` stays in fail state and loops infinitely.'
    },
    {
      id: 'as-2',
      owner: 'ahmed',
      tag: 'InputUtils • cin.peek()',
      qAr: 'لماذا يستخدم `InputUtils` دالة `std::cin.peek()` بعد قراءة الرقم؟',
      qEn: 'Why does `InputUtils` check `std::cin.peek()` after reading a number?',
      options: [
        { ar: 'لرفض المدخلات المختلطة مثل `"12abc"` حيث يقرأ cin الرقم 12 وتبقى حروف زائدة قبل `\\n`', en: 'To reject mixed input like `"12abc"` where `cin` reads 12 and leaves trailing junk before `\\n`' },
        { ar: 'لتلوين النص في الكونسول', en: 'To color console output' },
        { ar: 'لقراءة كلمة مرور مخفية', en: 'To read a hidden password' },
        { ar: 'لتسريع القراءة من الملفات', en: 'To speed up file I/O' }
      ],
      correct: 0,
      expAr: 'دقيق جداً! فحص `peek()` يتأكد أن الحرف التالي هو نهاية السطر أو مسافة فقط وليس أحرفاً مثل `abc`.',
      expEn: 'Exact! Checking `peek()` rejects trailing characters like `"12abc"` so only clean numbers pass.'
    },

    // Abdullah (3)
    {
      id: 'abd-1',
      owner: 'abdullah',
      tag: 'SearchSort • Insertion Sort',
      qAr: 'ما التعقيد الزمني لـ `SearchSort::sortMoviesById` (Insertion Sort) في أسوأ وأفضل حالة؟',
      qEn: 'What are the worst-case and best-case time complexities of `SearchSort::sortMoviesById` (Insertion Sort)?',
      options: [
        { ar: 'أسوأ حالة O(n²) عندما تكون معكوسة، وأفضل حالة O(n) عندما تكون مرتبة بالفعل', en: 'Worst case O(n²) when reverse-sorted; best case O(n) when already sorted' },
        { ar: 'O(log n) دائماً', en: 'Always O(log n)' },
        { ar: 'O(1) دائماً', en: 'Always O(1)' },
        { ar: 'O(n³) في أسوأ حالة', en: 'O(n³) worst case' }
      ],
      correct: 0,
      expAr: 'صحيح! لأن عينة الأفلام غالباً شبه مرتبة (`101..120`)، يكون Insertion Sort عملياً قريباً جداً من `O(n)` مع أسوأ حالة نظرية `O(n²)`.',
      expEn: 'Correct! On nearly-sorted IDs `101..120`, Insertion Sort runs near `O(n)`, with theoretical worst-case `O(n²)`.'
    },
    {
      id: 'abd-2',
      owner: 'abdullah',
      tag: 'SearchSort • Binary Search',
      qAr: 'في `binarySearchById`، لماذا نكتب `int mid = left + (right - left) / 2` بدلاً من `(left + right) / 2`؟',
      qEn: 'In `binarySearchById`, why write `int mid = left + (right - left) / 2` instead of `(left + right) / 2`?',
      options: [
        { ar: 'لتجنب حدوث Integer Overflow إذا كان `left + right` أكبر من قيمة `INT_MAX`', en: 'To prevent signed integer overflow if `left + right` exceeds `INT_MAX`' },
        { ar: 'لتحويل الناتج إلى double', en: 'To cast the result to double' },
        { ar: 'لأن القسمة لا تعمل مع الأقواس', en: 'Because division fails with parentheses' },
        { ar: 'لجعل البحث O(1)', en: 'To make search O(1)' }
      ],
      correct: 0,
      expAr: 'إجابة متقنة! هذه قاعدة هندسية شهيرة في Binary Search تمنع Overflow في الأرقام الكبيرة.',
      expEn: 'Clean engineering! Avoiding `left + right` prevents overflow for large indices.'
    },
    {
      id: 'abd-3',
      owner: 'abdullah',
      tag: 'SearchSort • Linear vs Binary',
      qAr: 'لماذا استُخدم Linear Search للبحث بالعنوان بينما Binary Search للبحث بالـ ID؟',
      qEn: 'Why is Linear Search used for movie titles while Binary Search is used for movie IDs?',
      options: [
        { ar: 'العناوين غير مرتبة أبجدياً فالبحث الخطي O(n) هو الصحيح، أما الـ IDs فيتم ترتيبها بـ Insertion Sort قبل Binary Search O(log n)', en: 'Titles are unsorted so Linear Search O(n) is valid; IDs are sorted via Insertion Sort before Binary Search O(log n)' },
        { ar: 'Binary Search لا يعمل مع الأرقام', en: 'Binary Search cannot search integers' },
        { ar: 'Linear Search أسرع من Binary Search', en: 'Linear Search is faster than Binary Search' },
        { ar: 'الـ IDs حروف وليست أرقاماً', en: 'Movie IDs are strings' }
      ],
      correct: 0,
      expAr: 'ممتاز! شرط Binary Search هو أن يكون العنصر الذي نبحث به مرتباً.',
      expEn: 'Spot on! Binary Search requires the array to be sorted by the search key.'
    },

    // Saif Ebrahim (2)
    {
      id: 'sf-1',
      owner: 'saif',
      tag: 'Entities • 2D Array',
      qAr: 'ما أبعاد مصفوفة المقاعد في `struct Hall` وما تعقيد `bookSeat(row, col)`؟',
      qEn: 'What are the dimensions of `Hall::seats` and the complexity of `bookSeat(row, col)`?',
      options: [
        { ar: 'ثابتة `MAX_ROWS = 5` × `MAX_COLS = 6` (30 مقعداً)، والحجز في `O(1)` مع فحص الحدود', en: 'Fixed `MAX_ROWS = 5` × `MAX_COLS = 6` (30 seats), with `O(1)` direct indexing and bounds checks' },
        { ar: 'ديناميكية تتغير بدون حد أقصى في `O(n)`', en: 'Dynamic unbounded size in `O(n)`' },
        { ar: '10 × 10 في `O(log n)`', en: '10 × 10 in `O(log n)`' },
        { ar: '3 × 3 في `O(n²)`', en: '3 × 3 in `O(n²)`' }
      ],
      correct: 0,
      expAr: 'صحيح! `seats[r][c]` تمنح وصولاً فورياً `O(1)` و`Entities.cpp` يتحقق من أن `row` و `col` داخل النطاق وأن المقعد غير محجوز مسبقاً.',
      expEn: 'Correct! `seats[r][c]` gives `O(1)` access, and `Entities.cpp` validates row/col bounds and prevents double-booking.'
    },
    {
      id: 'sf-2',
      owner: 'saif',
      tag: 'Entities • Waitlist Trigger',
      qAr: 'ما الدور التكاملي لدالة `Hall::hasAvailableSeat()` عند الحجز في الخيار 10؟',
      qEn: 'What integration role does `Hall::hasAvailableSeat()` play during Option 10 booking?',
      options: [
        { ar: 'إذا أرجعت `false` (القاعة ممتلئة)، يُحوّل `main.cpp` العميل تلقائياً إلى `WaitlistQueue`', en: 'When it returns `false` (hall full), `main.cpp` routes the customer to `WaitlistQueue`' },
        { ar: 'تمسح كل التذاكر من HashTable', en: 'Clears all tickets from HashTable' },
        { ar: 'تزيد صفوف القاعة تلقائياً', en: 'Expands hall rows automatically' },
        { ar: 'تعيد ترتيب الأفلام في AVL', en: 'Re-sorts movies in AVLTree' }
      ],
      correct: 0,
      expAr: 'دقيق! هذا يربط وحدة Saif (`Hall`) بوحدة Mohamed (`WaitlistQueue`) بسلاسة.',
      expEn: 'Exact! That cleanly bridges Saif\'s `Hall` module with Mohamed\'s `WaitlistQueue`.'
    },

    // Amr (2)
    {
      id: 'amr-1',
      owner: 'amr',
      tag: 'SampleData • Sync',
      qAr: 'عندما يُحمّل `SampleData::loadAllSampleData()` الـ 20 فيلماً، أين يتم إدخال كل فيلم؟',
      qEn: 'When `SampleData::loadAllSampleData()` loads the 20 movies, which structures receive each movie?',
      options: [
        { ar: 'في `SinglyLinkedList` فقط', en: 'Only `SinglyLinkedList`' },
        { ar: 'في `SinglyLinkedList` و `AVLTree` و `Graph` (كرأس `"MOVIE"`) معاً لضمان تزامن النظام', en: 'All three: `SinglyLinkedList`, `AVLTree`, and `Graph` (as `"MOVIE"` vertices) to keep the system synchronized' },
        { ar: 'في `BookingStack` فقط', en: 'Only `BookingStack`' },
        { ar: 'في `WaitlistQueue` فقط', en: 'Only `WaitlistQueue`' }
      ],
      correct: 1,
      expAr: 'صحيح! إدخال كل فيلم في الهياكل الثلاثة يجعل العرض والبحث بالـ ID وعرض شبكة العلاقات كلها تعمل فوراً عند تشغيل البرنامج.',
      expEn: 'Correct! Populating all three keeps the catalog, AVL ID index, and relationship graph synchronized from startup.'
    },
    {
      id: 'amr-2',
      owner: 'amr',
      tag: 'SampleData • Verification',
      qAr: 'كيف تساعد التذاكر الـ 6 المبدئية (`5001–5006`) والمواعيد الـ 12 (`201–212`) أثناء تقييم الدكتور؟',
      qEn: 'How do the 6 initial tickets (`5001–5006`) and 12 schedules (`201–212`) help during live grading?',
      options: [
        { ar: 'تسمح باختبار خيارات البحث في HashTable و DLL و CLL و Graph فوراً من أول ثانية', en: 'Allow instant testing of HashTable lookup, DLL, CLL cycles, and Graph edges without manual setup' },
        { ar: 'تُعطّل خيار الحجز الجديد', en: 'Disable new bookings' },
        { ar: 'تملأ كل القاعات الأربع بنسبة 100%', en: 'Fill all 4 halls 100%' },
        { ar: 'مجرد تعليقات غير مُنفذة', en: 'Just comments, not executed' }
      ],
      correct: 0,
      expAr: 'ممتاز! كما تحجز المقاعد المقابلة للتذاكر الـ 6 داخل القاعات لتطابق حالة `Hall::seats` مع `HashTable`.',
      expEn: 'Spot on! It even marks the corresponding seats in `Hall` so `HashTable` and `Hall::seats` match.'
    },

    // Abu Bakr (2)
    {
      id: 'ab-1',
      owner: 'abubakr',
      tag: 'CircularLinkedList • Destructor',
      qAr: 'ما الخطأ الكارثي الذي سيحدث إذا نسينا سطر `tail->next = nullptr;` داخل `~CircularLinkedList()`؟',
      qEn: 'What catastrophic bug happens if `tail->next = nullptr;` is omitted inside `~CircularLinkedList()`?',
      options: [
        { ar: 'لن تصل حلقة `while (current != nullptr)` إلى `nullptr` أبداً، فتدور بلا نهاية وتُسبب Use-After-Free Crash', en: '`while (current != nullptr)` never reaches `nullptr`, causing an infinite loop and use-after-free crash' },
        { ar: 'ستبقى البيانات سليمة بدون تسريب', en: 'Memory frees cleanly with no leak' },
        { ar: 'ستتحول القائمة إلى Doubly Linked List', en: 'It turns into a Doubly Linked List' },
        { ar: 'سيتوقف `cout` عن الطباعة فقط', en: 'Only `cout` stops printing' }
      ],
      correct: 0,
      expAr: 'إجابة ممتازة! كسر الدائرة (`if (tail != nullptr) tail->next = nullptr;`) يحوّلها لقائمة خطية عادية قبل الحذف بأمان.',
      expEn: 'Exactly! Breaking the cycle (`if (tail != nullptr) tail->next = nullptr;`) turns it into a linear chain so deletion terminates cleanly.'
    },
    {
      id: 'ab-2',
      owner: 'abubakr',
      tag: 'CircularLinkedList • Delete',
      qAr: 'كيف تضمن دالة `CircularLinkedList::deleteScheduleById` عدم الدوران اللانهائي إذا لم يكن الـ ID موجوداً؟',
      qEn: 'How does `CircularLinkedList::deleteScheduleById` avoid an infinite loop if the `scheduleId` is not found?',
      options: [
        { ar: 'تتوقف الحلقة عند العودة إلى `head` (`do { ... } while (curr != head)`) أو بعد `count` دورة', en: 'The loop stops upon wrapping back to `head` (or after at most `count` steps)' },
        { ar: 'تنتظر 5 ثوانٍ ثم تخرج', en: 'Waits 5 seconds then exits' },
        { ar: 'تبحث باستخدام `prev` في الاتجاه المعاكس', en: 'Walks backward with `prev`' },
        { ar: 'تفترض وجود العنصر دائماً', en: 'Assumes the ID always exists' }
      ],
      correct: 0,
      expAr: 'صحيح! بالإضافة لمعالجة حالة العقدة الوحيدة (`head == tail`) بتعيين `head = nullptr; tail = nullptr;`.',
      expEn: 'Correct! And if deleting the only node (`head == tail`), it resets both `head` and `tail` to `nullptr`.'
    }
  ];

  // =========================================================================
  // WORLD 3 RENDERER: Decision Arena (state hoisted across tab switches)
  // =========================================================================
  var world3State = {
    idx: 0,
    answers: {}, // scenarioId -> { chosen, isCorrect, xpEarned }
    combo: 0,
    bestCombo: 0,
    totalArenaXP: 0
  };

  function registerWorld3(container) {
    injectStyles();
    var state = world3State;

    function render() {
      var ar = isAr();
      var sc = ARENA_SCENARIOS[state.idx];
      var answeredKeys = Object.keys(state.answers);
      var solvedCount = answeredKeys.length;
      var correctCount = answeredKeys.filter(function (k) { return state.answers[k].isCorrect; }).length;
      var accuracy = solvedCount ? Math.round((correctCount / solvedCount) * 100) : 0;
      var pct = Math.round((solvedCount / ARENA_SCENARIOS.length) * 100);
      var currentAns = state.answers[sc.id] || null;

      var html = '';
      html += '<div class="ab-wrap">';

      // Top Arena HUD card
      html += '<div class="ab-card">';
      html += '<div class="ab-header-row">';
      html += '<div>';
      html += '<h2 class="ab-title">⚔️ ' + esc(t('ساحة القرارات الهندسية (Decision Arena)', 'Decision Arena — Why Each Data Structure?')) + '</h2>';
      html += '<p class="ab-muted">' + esc(t(
        'اختبر فهمك في 10 مواقف حقيقية من نظام السينما: لماذا اخترنا هذا الهيكل دون غيره؟ كوّن سلسلة إجابات صحيحة لزيادة الـ Combo والـ XP!',
        'Test yourself across 10 real Cinema DS scenarios: why was each structure chosen over its alternative? Build a combo streak for bonus XP!'
      )) + '</p>';
      html += '</div>';
      html += '<div class="ab-stats-row">';
      html += '<span class="ab-stat-pill accent">' + esc(t('التقدم', 'Progress')) + ': ' + solvedCount + '/10</span>';
      html += '<span class="ab-stat-pill gold">🔥 ' + esc(t('سلسلة', 'Combo')) + ' x' + state.combo + ' (' + esc(t('أفضل', 'Best')) + ' ' + state.bestCombo + ')</span>';
      html += '<span class="ab-stat-pill success">' + esc(t('الدقة', 'Accuracy')) + ': ' + accuracy + '%</span>';
      html += '<span class="ab-stat-pill gold">+' + state.totalArenaXP + ' XP</span>';
      html += '</div>';
      html += '</div>';

      // Progress bar
      html += '<div class="ab-progress-track"><div class="ab-progress-fill" style="width:' + pct + '%"></div></div>';

      // Scenario dot navigator
      html += '<div class="ab-dot-nav">';
      ARENA_SCENARIOS.forEach(function (item, i) {
        var a = state.answers[item.id];
        var cls = 'ab-dot-btn';
        if (i === state.idx) cls += ' active';
        else if (a && a.isCorrect) cls += ' solved';
        else if (a && !a.isCorrect) cls += ' wrong';
        html += '<button type="button" class="' + cls + '" data-jump="' + i + '">' + (i + 1) + '</button>';
      });
      html += '</div>';

      // Active scenario card
      html += '<div class="ab-scenario-box">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">';
      html += '<span class="ab-badge">' + esc(sc.tag) + '</span>';
      html += '<span style="font-size:0.84rem;color:var(--muted,#94a3b8);font-weight:700;">' + esc(t('سيناريو ' + (state.idx + 1) + ' من 10', 'Scenario ' + (state.idx + 1) + ' of 10')) + '</span>';
      html += '</div>';
      html += '<h3 style="margin:0 0 8px;font-size:1.15rem;">' + esc(ar ? sc.titleAr : sc.titleEn) + '</h3>';
      html += '<p style="margin:0;font-size:1rem;line-height:1.65;">' + codeFmt(ar ? sc.promptAr : sc.promptEn) + '</p>';
      html += '</div>';

      // Two competing DS choice cards
      html += '<div class="ab-choices-grid">';
      sc.options.forEach(function (opt) {
        var cls = 'ab-choice-btn';
        if (currentAns) {
          if (opt.id === sc.correct) cls += ' correct';
          else if (opt.id === currentAns.chosen && !currentAns.isCorrect) cls += ' incorrect';
        }
        html += '<button type="button" class="' + cls + '" data-choice="' + esc(opt.id) + '" ' + (currentAns ? 'disabled' : '') + '>';
        html += '<span class="ab-choice-title">' + codeFmt(ar ? opt.labelAr : opt.labelEn) + '</span>';
        html += '<span class="ab-choice-sub">' + codeFmt(ar ? opt.subAr : opt.subEn) + '</span>';
        html += '</button>';
      });
      html += '</div>';

      // Bilingual feedback after answering
      if (currentAns) {
        html += '<div class="ab-feedback ' + (currentAns.isCorrect ? 'ok' : 'bad') + '">';
        html += '<div style="font-weight:800;margin-bottom:6px;">';
        if (currentAns.isCorrect) {
          html += '✅ ' + esc(t('قرار هندسي صحيح!', 'Right Architectural Choice!')) + ' <span style="color:#fbbf24;">(+' + currentAns.xpEarned + ' XP)</span>';
        } else {
          html += '❌ ' + esc(t('اختيار غير مناسب لهذه الحالة', 'Suboptimal Choice for This Case'));
        }
        html += '</div>';
        html += '<div style="margin-bottom:8px;">' + codeFmt(ar ? sc.explainAr : sc.explainEn) + '</div>';
        html += '<div style="font-size:0.86rem;color:var(--muted,#94a3b8);border-top:1px solid rgba(148,163,184,0.2);padding-top:8px;">' + codeFmt(ar ? sc.explainEn : sc.explainAr) + '</div>';
        html += '</div>';
      }

      // Navigation & Reset
      html += '<div class="ab-btn-row">';
      html += '<div style="display:flex;gap:8px;flex-wrap:wrap;">';
      html += '<button type="button" class="ab-btn" id="ab-prev-sc" ' + (state.idx === 0 ? 'disabled' : '') + '>' + esc(t('← السابق', '← Previous')) + '</button>';
      html += '<button type="button" class="ab-btn primary" id="ab-next-sc" ' + (state.idx === ARENA_SCENARIOS.length - 1 ? 'disabled' : '') + '>' + esc(t('السيناريو التالي →', 'Next Scenario →')) + '</button>';
      html += '</div>';
      html += '<button type="button" class="ab-btn" id="ab-reset-arena">🔄 ' + esc(t('إعادة الساحة', 'Reset Arena')) + '</button>';
      html += '</div>';

      // Completion banner when all 10 answered
      if (solvedCount === ARENA_SCENARIOS.length) {
        html += '<div class="ab-subcard" style="margin-top:14px;border-color:#34d399;text-align:center;">';
        html += '<div style="font-size:1.15rem;font-weight:800;color:#34d399;margin-bottom:4px;">🏆 ' + esc(t('أتممت ساحة القرارات العشرة!', 'All 10 Decision Scenarios Completed!')) + '</div>';
        html += '<div style="color:var(--muted,#94a3b8);">' + esc(t(
          'النتيجة: ' + correctCount + ' / 10 صحيحة (' + accuracy + '%) — أعلى سلسلة Combo: ' + state.bestCombo,
          'Score: ' + correctCount + ' / 10 correct (' + accuracy + '%) — Best Combo Streak: ' + state.bestCombo
        )) + '</div>';
        html += '</div>';
      }

      html += '</div></div>';
      container.innerHTML = html;

      // Wire events
      var jumpBtns = container.querySelectorAll('[data-jump]');
      for (var i = 0; i < jumpBtns.length; i++) {
        jumpBtns[i].addEventListener('click', function () {
          state.idx = parseInt(this.getAttribute('data-jump'), 10);
          render();
        });
      }

      var choiceBtns = container.querySelectorAll('[data-choice]');
      for (var j = 0; j < choiceBtns.length; j++) {
        choiceBtns[j].addEventListener('click', function () {
          if (state.answers[sc.id]) return;
          var chosen = this.getAttribute('data-choice');
          var ok = chosen === sc.correct;
          var xp = 0;
          if (ok) {
            state.combo += 1;
            if (state.combo > state.bestCombo) state.bestCombo = state.combo;
            setCombo(state.combo);
            xp = 30 + Math.min(state.combo - 1, 5) * 10;
            var scBadge = 'arena-' + sc.id;
            if (!hasBadge(scBadge)) {
              state.totalArenaXP += xp;
              awardXP(xp, scBadge, 'ساحة القرارات: ' + sc.titleAr, 'Decision Arena: ' + sc.titleEn);
            }
            if (state.combo >= 5 && !hasBadge('arena-combo-5')) {
              awardXP(50, 'arena-combo-5', 'سلسلة 5 إجابات متتالية في الساحة!', '5-Streak Decision Arena Master!');
            }
          } else {
            state.combo = 0;
            setCombo(0);
          }
          state.answers[sc.id] = { chosen: chosen, isCorrect: ok, xpEarned: xp };

          var allNow = Object.keys(state.answers);
          if (allNow.length === ARENA_SCENARIOS.length) {
            var allRight = allNow.every(function (k) { return state.answers[k].isCorrect; });
            if (allRight && !hasBadge('arena-perfect-10')) {
              awardXP(100, 'arena-perfect-10', 'بطل ساحة القرارات 10/10!', 'Decision Arena 10/10 Champion!');
            }
          }
          render();
        });
      }

      var prevBtn = container.querySelector('#ab-prev-sc');
      var nextBtn = container.querySelector('#ab-next-sc');
      var resetBtn = container.querySelector('#ab-reset-arena');
      if (prevBtn) prevBtn.addEventListener('click', function () { if (state.idx > 0) { state.idx -= 1; render(); } });
      if (nextBtn) nextBtn.addEventListener('click', function () { if (state.idx < ARENA_SCENARIOS.length - 1) { state.idx += 1; render(); } });
      if (resetBtn) resetBtn.addEventListener('click', function () {
        state.idx = 0;
        state.answers = {};
        state.combo = 0;
        setCombo(0);
        state.totalArenaXP = 0;
        render();
      });
    }

    render();
    if (typeof app().onLangChange === 'function') {
      app().onLangChange(function () {
        if (container.isConnected) render();
      });
    }
  }

  // =========================================================================
  // WORLD 4 RENDERER: Professor Boss Fight & 11-Member Defense Deck
  // =========================================================================
  var world4State = {
    memberFilter: 'all',
    lastHudMember: null,
    mode: 'boss',
    includeSystemInMember: true,
    qIndex: 0,
    answers: {},
    revealedCards: {}
  };

  function registerWorld4(container) {
    injectStyles();

    var hudMember = typeof app().getSelectedMember === 'function' ? app().getSelectedMember() : null;
    if (hudMember !== world4State.lastHudMember) {
      world4State.lastHudMember = hudMember;
      world4State.memberFilter = (hudMember && MEMBERS.some(function (m) { return m.id === hudMember; })) ? hudMember : 'all';
      world4State.qIndex = 0;
    }

    var state = world4State;

    function getFilteredQuestions() {
      if (state.memberFilter === 'all') return BOSS_QUESTIONS;
      var specific = BOSS_QUESTIONS.filter(function (q) { return q.owner === state.memberFilter; });
      if (state.includeSystemInMember) {
        var sys = BOSS_QUESTIONS.filter(function (q) { return q.owner === 'all'; });
        return specific.concat(sys);
      }
      return specific;
    }

    function getMemberObj(id) {
      for (var i = 0; i < MEMBERS.length; i++) {
        if (MEMBERS[i].id === id) return MEMBERS[i];
      }
      return null;
    }

    function render() {
      var ar = isAr();
      var qs = getFilteredQuestions();
      if (state.qIndex >= qs.length) state.qIndex = 0;
      var activeMember = getMemberObj(state.memberFilter);

      // Compute Boss HP and Readiness across the active filtered deck
      var totalQ = qs.length;
      var answeredInFilter = 0;
      var correctInFilter = 0;
      qs.forEach(function (q) {
        if (state.answers[q.id]) {
          answeredInFilter += 1;
          if (state.answers[q.id].isCorrect) correctInFilter += 1;
        }
      });
      var bossHpPct = totalQ ? Math.max(0, Math.round(((totalQ - correctInFilter) / totalQ) * 100)) : 0;
      var readinessPct = totalQ ? Math.round((correctInFilter / totalQ) * 100) : 0;

      var html = '';
      html += '<div class="ab-wrap">';

      // Top Filter + Mode Bar
      html += '<div class="ab-card">';
      html += '<div class="ab-header-row">';
      html += '<div>';
      html += '<h2 class="ab-title">🎓 ' + esc(t('مواجهة الدكتور وبطاقات الدفاع للـ 11 عضو', 'Professor Boss Fight & 11-Member Defense Deck')) + '</h2>';
      html += '<p class="ab-muted">' + esc(t(
        'اختبر نفسك أمام أسئلة المناقشة الشفوية (30 سؤالاً ثنائي اللغة) أو راجع عرض الـ 60 ثانية بالعربي والإنجليزي لكل عضو.',
        'Battle 30 bilingual oral-defense questions or review the 60-second English + Arabic pitch & Q&A flashcards for all 11 members.'
      )) + '</p>';
      html += '</div>';
      html += '<div class="ab-tabs">';
      html += '<button type="button" class="ab-tab ' + (state.mode === 'boss' ? 'active' : '') + '" data-mode="boss">🐉 ' + esc(t('اختبار الدكتور (Boss Fight)', 'Professor Boss Fight')) + '</button>';
      html += '<button type="button" class="ab-tab ' + (state.mode === 'deck' ? 'active' : '') + '" data-mode="deck">🃏 ' + esc(t('بطاقات الـ 60 ثانية (Flashcards)', '60s Script & Flashcards')) + '</button>';
      html += '</div>';
      html += '</div>';

      // 11-Member + Whole System Filter Strip
      html += '<div style="font-size:0.85rem;font-weight:700;color:var(--muted,#94a3b8);">' + esc(t('تصفية حسب العضو أو النظام الكامل:', 'Filter by Whole System or Member:')) + '</div>';
      html += '<div class="ab-member-strip">';
      html += '<button type="button" class="ab-chip ' + (state.memberFilter === 'all' ? 'active' : '') + '" data-mfilter="all">🌐 ' + esc(t('النظام بالكامل (11 عضو)', 'Whole System (All 11)')) + '</button>';
      MEMBERS.forEach(function (m) {
        html += '<button type="button" class="ab-chip ' + (state.memberFilter === m.id ? 'active' : '') + '" data-mfilter="' + m.id + '">' + m.num + '. ' + esc(ar ? m.nameAr : m.nameEn) + '</button>';
      });
      html += '</div>';
      html += '</div>';

      // MODE 1: BOSS FIGHT QUIZ
      if (state.mode === 'boss') {
        var q = qs[state.qIndex];
        var qAns = state.answers[q.id] || null;
        var qOwnerObj = q.owner === 'all' ? null : getMemberObj(q.owner);

        html += '<div class="ab-card">';

        // Boss HP Banner
        html += '<div class="ab-boss-banner">';
        html += '<div class="ab-boss-avatar">' + (bossHpPct === 0 ? '🏳️' : '👨‍🏫') + '</div>';
        html += '<div>';
        html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">';
        html += '<strong style="font-size:1.05rem;">' + esc(t('دكتور المناقشة الشفوية — ', 'Oral Exam Examiner — ')) + (activeMember ? esc(ar ? activeMember.nameAr : activeMember.nameEn) : esc(t('النظام الكامل', 'Whole System'))) + '</strong>';
        html += '<span style="font-weight:800;color:' + (bossHpPct === 0 ? '#34d399' : '#f87171') + ';">HP: ' + bossHpPct + '%</span>';
        html += '</div>';
        html += '<div class="ab-hp-track"><div class="ab-hp-fill" style="width:' + bossHpPct + '%"></div></div>';
        html += '<div style="display:flex;justify-content:space-between;font-size:0.82rem;color:var(--muted,#94a3b8);margin-top:6px;">';
        html += '<span>' + esc(t('الجاهزية للامتحان', 'Exam Readiness')) + ': <strong style="color:#34d399;">' + readinessPct + '%</strong> (' + correctInFilter + '/' + totalQ + ')</span>';
        html += '<span>' + esc(t('الأسئلة المجابة', 'Answered')) + ': ' + answeredInFilter + '/' + totalQ + '</span>';
        html += '</div>';
        html += '</div>';

        // Toggle whole-system Qs when filtering a single member
        if (state.memberFilter !== 'all') {
          html += '<button type="button" class="ab-btn" id="ab-toggle-sys" style="font-size:0.8rem;">' + esc(state.includeSystemInMember ? t('عرض أسئلة العضو فقط', 'Member-Only Qs') : t('+ دمج أسئلة النظام', '+ Include System Qs')) + '</button>';
        }
        html += '</div>';

        // Question dots
        html += '<div class="ab-dot-nav">';
        qs.forEach(function (item, i) {
          var a = state.answers[item.id];
          var cls = 'ab-dot-btn';
          if (i === state.qIndex) cls += ' active';
          else if (a && a.isCorrect) cls += ' solved';
          else if (a && !a.isCorrect) cls += ' wrong';
          html += '<button type="button" class="' + cls + '" data-qjump="' + i + '">' + (i + 1) + '</button>';
        });
        html += '</div>';

        // Active Question
        html += '<div class="ab-scenario-box">';
        html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">';
        html += '<div style="display:flex;gap:6px;flex-wrap:wrap;">';
        html += '<span class="ab-badge">' + esc(q.tag) + '</span>';
        html += '<span class="ab-badge" style="background:rgba(168,85,247,0.16);border-color:rgba(168,85,247,0.35);color:#c084fc;">' + esc(qOwnerObj ? (ar ? qOwnerObj.nameAr : qOwnerObj.nameEn) : t('النظام بالكامل', 'Whole System')) + '</span>';
        html += '</div>';
        html += '<span style="font-size:0.84rem;color:var(--muted,#94a3b8);font-weight:700;">' + esc(t('سؤال ' + (state.qIndex + 1) + ' من ' + totalQ, 'Question ' + (state.qIndex + 1) + ' of ' + totalQ)) + '</span>';
        html += '</div>';
        html += '<h3 style="margin:0;font-size:1.12rem;line-height:1.55;">' + codeFmt(ar ? q.qAr : q.qEn) + '</h3>';
        html += '</div>';

        // Options
        html += '<div class="ab-choices-grid">';
        q.options.forEach(function (opt, idx) {
          var cls = 'ab-choice-btn';
          if (qAns) {
            if (idx === q.correct) cls += ' correct';
            else if (idx === qAns.chosenIdx && !qAns.isCorrect) cls += ' incorrect';
          }
          html += '<button type="button" class="' + cls + '" data-qopt="' + idx + '" ' + (qAns ? 'disabled' : '') + '>';
          html += '<span class="ab-choice-title">' + codeFmt(ar ? opt.ar : opt.en) + '</span>';
          html += '</button>';
        });
        html += '</div>';

        // Feedback
        if (qAns) {
          html += '<div class="ab-feedback ' + (qAns.isCorrect ? 'ok' : 'bad') + '">';
          html += '<div style="font-weight:800;margin-bottom:6px;">' + (qAns.isCorrect ? '💥 ' + esc(t('ضربة قوية للدكتور! (+35 XP)', 'Direct Hit on the Boss! (+35 XP)')) : '🛡️ ' + esc(t('راجع هذه النقطة قبل المناقشة', 'Review This Before the Oral Exam'))) + '</div>';
          html += '<div style="margin-bottom:6px;">' + codeFmt(ar ? q.expAr : q.expEn) + '</div>';
          html += '<div style="font-size:0.85rem;color:var(--muted,#94a3b8);border-top:1px solid rgba(148,163,184,0.2);padding-top:6px;">' + codeFmt(ar ? q.expEn : q.expAr) + '</div>';
          html += '</div>';
        }

        // Boss Defeated Banner
        if (bossHpPct === 0 && totalQ > 0) {
          html += '<div class="ab-subcard" style="border-color:#34d399;text-align:center;margin-bottom:14px;">';
          html += '<div style="font-size:1.2rem;font-weight:800;color:#34d399;">🏆 ' + esc(t('تم هزيمة الدكتور! جاهزية 100% للمناقشة!', 'Professor Boss Defeated! 100% Oral Defense Ready!')) + '</div>';
          html += '</div>';
        }

        // Nav row
        html += '<div class="ab-btn-row">';
        html += '<div style="display:flex;gap:8px;flex-wrap:wrap;">';
        html += '<button type="button" class="ab-btn" id="ab-boss-prev" ' + (state.qIndex === 0 ? 'disabled' : '') + '>' + esc(t('← السابق', '← Previous')) + '</button>';
        html += '<button type="button" class="ab-btn primary" id="ab-boss-next" ' + (state.qIndex >= totalQ - 1 ? 'disabled' : '') + '>' + esc(t('السؤال التالي →', 'Next Question →')) + '</button>';
        html += '</div>';
        html += '<button type="button" class="ab-btn" id="ab-boss-reset">🔄 ' + esc(t('إعادة الاختبار', 'Reset Boss Fight')) + '</button>';
        html += '</div>';

        html += '</div>'; // end boss card
      } else {
        // MODE 2: 60-SECOND SCRIPT & FLASHCARD DECK
        html += '<div class="ab-deck-grid">';

        // Always show Shared 30-Second System Overview when Whole System is selected
        if (state.memberFilter === 'all') {
          html += '<div class="ab-card">';
          html += '<div class="ab-header-row" style="margin-bottom:10px;">';
          html += '<h3 style="margin:0;color:var(--accent,#38bdf8);">📢 ' + esc(t('الملخص الموحد للنظام في 30 ثانية (إلزامي على الجميع)', 'Shared 30-Second System Overview (Everyone Must Know)')) + '</h3>';
          html += '<span class="ab-badge">Group 12 Architecture</span>';
          html += '</div>';
          html += '<div class="ab-pitch-box" dir="rtl" style="margin-bottom:10px;"><strong>بالعربي:</strong> المشروع هو نظام حجز تذاكر سينما بلغة C++ بدون استخدام STL، محمّل بـ 20+ فيلم و4 قاعات و12 جدول و6 تذاكر تجريبية. الأفلام متخزنة في Singly Linked List ومفهرسة في AVL Tree، الجداول في Doubly و Circular Linked List، المقاعد في 2D Array، التذاكر في Hash Table، سجل التراجع Undo في Stack، قائمة الانتظار في Queue، والعلاقات بين الأفلام والقاعات والمواعيد في Graph.</div>';
          html += '<div class="ab-pitch-box" dir="ltr"><strong>In English:</strong> "Our project is a menu-driven C++ Cinema &amp; Event Ticket Booking System built manually without STL containers (<code>vector</code>, <code>list</code>, <code>stack</code>, <code>queue</code>, <code>map</code>, <code>unordered_map</code>). It preloads 20+ sample movies, 4 halls, 12 schedules, and 6 sample tickets. Movies live in a Singly Linked List and are indexed by ID in an AVL Tree for O(log n) lookup. Schedules use a Doubly Linked List (forward/backward) and a Circular Linked List (repeating cycles). Each hall uses a 2D Array seat map. Tickets are hashed in a Hash Table for O(1) lookup and pushed onto a Stack for Undo, while sold-out shows enqueue customers in a Queue waitlist. A Graph (adjacency list) links Movies, Halls, and Schedules."</div>';
          html += '</div>';
        }

        var visibleMembers = state.memberFilter === 'all' ? MEMBERS : [activeMember];
        visibleMembers.forEach(function (m) {
          if (!m) return;
          html += '<div class="ab-card">';
          html += '<div class="ab-header-row" style="border-bottom:1px solid var(--border,rgba(148,163,184,0.2));padding-bottom:12px;">';
          html += '<div>';
          html += '<div style="font-size:1.15rem;font-weight:800;">' + m.num + '. ' + esc(ar ? m.nameAr : m.nameEn) + '</div>';
          html += '<div class="ab-code" style="margin-top:4px;display:inline-block;">' + esc(m.file) + '</div>';
          html += '</div>';
          html += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">';
          html += '<span class="ab-badge">' + esc(ar ? m.dsAr : m.dsEn) + '</span>';
          var deckMastered = hasBadge('deck-' + m.id);
          html += '<button type="button" class="ab-btn success-btn" data-practice="' + m.id + '">' + (deckMastered ? '🌟 ' + esc(t('تم الإتقان (+50 XP)', 'Mastered (+50 XP)')) : '✅ ' + esc(t('تمت المراجعة (+50 XP)', 'Mark Practiced (+50 XP)'))) + '</button>';
          html += '</div>';
          html += '</div>';

          // 60-second pitches (both AR and EN visible for instant oral prep)
          html += '<div class="ab-pitch-box" dir="rtl" style="margin-bottom:10px;"><strong>🎙️ شرح الـ 60 ثانية بالعربي:</strong> ' + codeFmt(m.scriptAr) + '</div>';
          html += '<div class="ab-pitch-box" dir="ltr" style="margin-bottom:12px;"><strong>🎙️ 60-Second English Pitch:</strong> ' + codeFmt(m.scriptEn) + '</div>';

          // Interactive Flashcards (click to flip/reveal answer)
          html += '<div style="font-size:0.86rem;font-weight:700;color:var(--muted,#94a3b8);margin-bottom:6px;">' + esc(t('بطاقات أسئلة الدكتور (اضغط على البطاقة لإظهار/إخفاء الإجابة):', 'Professor Q&A Flashcards (Click card to reveal/hide answer):')) + '</div>';
          html += '<div class="ab-qa-grid">';
          m.topQA.forEach(function (qa, qi) {
            var key = m.id + '-' + qi;
            var open = !!state.revealedCards[key];
            html += '<div class="ab-flashcard" data-flash="' + key + '">';
            html += '<div style="font-weight:800;color:var(--accent,#38bdf8);margin-bottom:6px;">❓ ' + codeFmt(ar ? qa.qAr : qa.qEn) + '</div>';
            if (open) {
              html += '<div style="line-height:1.6;"><strong>' + esc(t('الإجابة:', 'Answer:')) + '</strong> ' + codeFmt(ar ? qa.aAr : qa.aEn) + '</div>';
              html += '<div style="font-size:0.82rem;color:var(--muted,#94a3b8);margin-top:6px;border-top:1px solid rgba(148,163,184,0.2);padding-top:5px;">' + codeFmt(ar ? qa.aEn : qa.aAr) + '</div>';
            } else {
              html += '<div style="font-size:0.84rem;color:var(--muted,#94a3b8);">👆 ' + esc(t('اضغط لاختبار نفسك وإظهار الإجابة', 'Click to test yourself & reveal answer')) + '</div>';
            }
            html += '</div>';
          });
          html += '</div>';

          html += '</div>';
        });

        html += '</div>';
      }

      html += '</div>';
      container.innerHTML = html;

      // Wire mode tabs
      var modeBtns = container.querySelectorAll('[data-mode]');
      for (var i = 0; i < modeBtns.length; i++) {
        modeBtns[i].addEventListener('click', function () {
          state.mode = this.getAttribute('data-mode');
          render();
        });
      }

      // Wire member filter chips
      var filterBtns = container.querySelectorAll('[data-mfilter]');
      for (var j = 0; j < filterBtns.length; j++) {
        filterBtns[j].addEventListener('click', function () {
          state.memberFilter = this.getAttribute('data-mfilter');
          state.qIndex = 0;
          render();
        });
      }

      // Wire boss controls
      var toggleSysBtn = container.querySelector('#ab-toggle-sys');
      if (toggleSysBtn) {
        toggleSysBtn.addEventListener('click', function () {
          state.includeSystemInMember = !state.includeSystemInMember;
          state.qIndex = 0;
          render();
        });
      }

      var qJumps = container.querySelectorAll('[data-qjump]');
      for (var k = 0; k < qJumps.length; k++) {
        qJumps[k].addEventListener('click', function () {
          state.qIndex = parseInt(this.getAttribute('data-qjump'), 10);
          render();
        });
      }

      var qOpts = container.querySelectorAll('[data-qopt]');
      for (var l = 0; l < qOpts.length; l++) {
        qOpts[l].addEventListener('click', function () {
          var activeQs = getFilteredQuestions();
          var curQ = activeQs[state.qIndex];
          if (!curQ || state.answers[curQ.id]) return;
          var chosenIdx = parseInt(this.getAttribute('data-qopt'), 10);
          var ok = chosenIdx === curQ.correct;
          state.answers[curQ.id] = { chosenIdx: chosenIdx, isCorrect: ok };
          if (ok) {
            if (!hasBadge('boss-' + curQ.id)) {
              awardXP(35, 'boss-' + curQ.id, 'مواجهة الدكتور: ' + curQ.tag, 'Boss Hit: ' + curQ.tag);
            }
            var allCleared = activeQs.every(function (item) {
              return state.answers[item.id] && state.answers[item.id].isCorrect;
            });
            if (allCleared && !hasBadge('boss-win-' + state.memberFilter)) {
              awardXP(120, 'boss-win-' + state.memberFilter, 'هزيمة دكتور المناقشة (' + state.memberFilter + ')', 'Defeated Professor Boss (' + state.memberFilter + ')');
            }
          }
          render();
        });
      }

      var bPrev = container.querySelector('#ab-boss-prev');
      var bNext = container.querySelector('#ab-boss-next');
      var bReset = container.querySelector('#ab-boss-reset');
      if (bPrev) bPrev.addEventListener('click', function () { if (state.qIndex > 0) { state.qIndex -= 1; render(); } });
      if (bNext) bNext.addEventListener('click', function () { if (state.qIndex < getFilteredQuestions().length - 1) { state.qIndex += 1; render(); } });
      if (bReset) bReset.addEventListener('click', function () {
        getFilteredQuestions().forEach(function (item) { delete state.answers[item.id]; });
        state.qIndex = 0;
        render();
      });

      // Wire flashcards & practice buttons
      var flashCards = container.querySelectorAll('[data-flash]');
      for (var f = 0; f < flashCards.length; f++) {
        flashCards[f].addEventListener('click', function () {
          var key = this.getAttribute('data-flash');
          state.revealedCards[key] = !state.revealedCards[key];
          render();
        });
      }

      var practiceBtns = container.querySelectorAll('[data-practice]');
      for (var p = 0; p < practiceBtns.length; p++) {
        practiceBtns[p].addEventListener('click', function () {
          var mid = this.getAttribute('data-practice');
          var mem = getMemberObj(mid);
          awardXP(50, 'deck-' + mid, 'إتقان بطاقة: ' + (mem ? mem.nameAr : mid), 'Mastered Deck: ' + (mem ? mem.nameEn : mid));
          this.textContent = '🌟 ' + t('تم تسجيل النقاط!', 'XP Awarded!');
        });
      }
    }

    render();

    if (typeof app().onLangChange === 'function') {
      app().onLangChange(function () {
        if (container.isConnected) render();
      });
    }

    if (typeof app().onMemberChange === 'function') {
      app().onMemberChange(function (newMemberId) {
        state.lastHudMember = newMemberId;
        if (newMemberId && MEMBERS.some(function (m) { return m.id === newMemberId; })) {
          state.memberFilter = newMemberId;
        } else {
          state.memberFilter = 'all';
        }
        state.qIndex = 0;
        if (container.isConnected) render();
      });
    }
  }

  // Register World 3 & World 4 with window.HubApp
  var hub = window.HubApp;
  if (hub) {
    if (typeof hub.registerWorld3 === 'function') hub.registerWorld3(registerWorld3);
    if (typeof hub.registerWorld4 === 'function') hub.registerWorld4(registerWorld4);
  }
})();
