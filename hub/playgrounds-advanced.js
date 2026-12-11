/* ============================================================================
 * Group 12 — Cinema DS Quest: Advanced Playgrounds (7..10)
 * Owner: advanced-builder (Playgrounds 7, 8, 9, 10)
 * Pure Vanilla JS + Inline SVG (Zero external CDNs)
 * Modules covered:
 *   7. AVLTree (include/AVLTree.h & src/AVLTree.cpp) — Ali Ebrahim DS
 *   8. HashTable (include/HashTable.h & src/HashTable.cpp) — Ali Ebrahim DS
 *   9. Graph (include/Graph.h & src/Graph.cpp) — Kareem
 *  10. SearchSort, InputUtils & SampleData — Abdullah, Ahmed Sameh & Amr
 * ============================================================================ */
(function () {
  'use strict';

  var app = window.HubApp;
  if (!app || typeof app.registerPlayground !== 'function') {
    return;
  }

  function t(ar, en) {
    return app.t ? app.t(ar, en) : en;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isBadgeEarned(pgId) {
    if (typeof app.hasBadge === 'function') {
      return app.hasBadge(pgId);
    }
    try {
      var raw = localStorage.getItem('group12_ds_quest_v1');
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.badges)) {
        return parsed.badges.indexOf(pgId) !== -1 || parsed.badges.indexOf('pg-' + pgId) !== -1;
      }
      if (parsed && parsed.badges && typeof parsed.badges === 'object') {
        return Boolean(parsed.badges[pgId] || parsed.badges['pg-' + pgId]);
      }
    } catch (e) {
      // ignore storage errors
    }
    return false;
  }

  var understoodLocal = {};

  function injectStyles() {
    if (document.getElementById('pg-advanced-styles')) return;
    var style = document.createElement('style');
    style.id = 'pg-advanced-styles';
    style.textContent = [
      '.pga-wrap{display:flex;flex-direction:column;gap:16px;color:var(--text,#eef2ff);}',
      '.pga-card{background:var(--card,#121a2f);border:1px solid var(--border,rgba(148,163,184,0.22));border-radius:14px;padding:16px;}',
      '.pga-subcard{background:var(--card2,#0f1628);border:1px solid var(--border,rgba(148,163,184,0.22));border-radius:10px;padding:12px;}',
      '.pga-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;border-bottom:1px solid var(--border,rgba(148,163,184,0.22));padding-bottom:12px;}',
      '.pga-title{margin:0;font-size:1.22rem;color:var(--accent,#38bdf8);}',
      '.pga-meta{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}',
      '.pga-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:rgba(56,189,248,0.14);color:var(--accent,#38bdf8);border:1px solid rgba(56,189,248,0.35);}',
      '.pga-pill.ok{background:rgba(52,211,153,0.14);color:var(--success,#34d399);border-color:rgba(52,211,153,0.35);}',
      '.pga-pill.warn{background:rgba(251,191,36,0.14);color:var(--warn,#fbbf24);border-color:rgba(251,191,36,0.35);}',
      '.pga-pill.bad{background:rgba(248,113,113,0.14);color:var(--danger,#f87171);border-color:rgba(248,113,113,0.35);}',
      '.pga-why{border-inline-start:4px solid var(--accent,#38bdf8);background:linear-gradient(135deg,rgba(56,189,248,0.10),rgba(15,23,42,0.4));border-radius:10px;padding:12px 14px;}',
      '.pga-why h4{margin:0 0 6px;font-size:0.98rem;color:var(--accent,#38bdf8);}',
      '.pga-why p{margin:0;font-size:0.92rem;line-height:1.6;}',
      '.pga-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}',
      '.pga-input{background:var(--card2,#0f1628);color:var(--text,#eef2ff);border:1px solid var(--border,rgba(148,163,184,0.3));border-radius:8px;padding:7px 10px;font-size:13px;min-width:110px;}',
      '.pga-btn{background:var(--card2,#0f1628);color:var(--text,#eef2ff);border:1px solid var(--border,rgba(148,163,184,0.3));border-radius:8px;padding:7px 12px;font-size:13px;font-weight:600;cursor:pointer;transition:transform .12s,border-color .15s,background .15s;}',
      '.pga-btn:hover{border-color:var(--accent,#38bdf8);transform:translateY(-1px);}',
      '.pga-btn.primary{background:var(--accent,#38bdf8);color:#061224;border-color:var(--accent,#38bdf8);font-weight:700;}',
      '.pga-btn.success{background:var(--success,#34d399);color:#052014;border-color:var(--success,#34d399);font-weight:700;}',
      '.pga-btn.warn{background:rgba(251,191,36,0.18);color:var(--warn,#fbbf24);border-color:rgba(251,191,36,0.45);}',
      '.pga-btn.danger{background:rgba(248,113,113,0.18);color:var(--danger,#f87171);border-color:rgba(248,113,113,0.45);}',
      '.pga-btn.active{background:var(--accent,#38bdf8);color:#061224;border-color:var(--accent,#38bdf8);}',
      '.pga-btn:disabled{opacity:0.45;cursor:not-allowed;transform:none;}',
      '.pga-grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;}',
      '.pga-svg-box{background:#090f1d;border:1px solid var(--border,rgba(148,163,184,0.22));border-radius:12px;padding:8px;overflow:auto;direction:ltr;}',
      '.pga-log{background:#090f1d;border:1px solid var(--border,rgba(148,163,184,0.22));border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.55;max-height:165px;overflow-y:auto;}',
      '.pga-code-wrap{background:#090f1d;border:1px solid var(--border,rgba(148,163,184,0.22));border-radius:10px;overflow:hidden;direction:ltr;text-align:left;}',
      '.pga-code-head{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:rgba(148,163,184,0.08);border-bottom:1px solid var(--border,rgba(148,163,184,0.18));font-family:Consolas,monospace;font-size:12px;color:var(--muted,#94a3b8);}',
      '.pga-code-pre{margin:0;padding:12px;font-family:Consolas,"Courier New",monospace;font-size:12.5px;line-height:1.5;overflow-x:auto;color:#e2e8f0;}',
      '.pga-code-ann{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;padding:10px 12px;border-top:1px solid var(--border,rgba(148,163,184,0.18));background:rgba(56,189,248,0.04);font-size:12px;}',
      '.pga-footer{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-top:8px;border-top:1px solid var(--border,rgba(148,163,184,0.22));}',
      '.pga-buckets{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;direction:ltr;}',
      '.pga-bucket{background:#090f1d;border:1px solid var(--border,rgba(148,163,184,0.22));border-radius:9px;padding:7px;font-size:12px;transition:border-color .15s,box-shadow .15s;}',
      '.pga-bucket.hit{border-color:var(--accent,#38bdf8);box-shadow:0 0 0 2px rgba(56,189,248,0.25);}',
      '.pga-bucket.collision{border-color:var(--warn,#fbbf24);box-shadow:0 0 0 2px rgba(251,191,36,0.25);}',
      '.pga-chain{display:flex;flex-direction:column;gap:4px;margin-top:5px;}',
      '.pga-hnode{background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.4);border-radius:6px;padding:4px 6px;font-family:Consolas,monospace;font-size:11px;display:flex;justify-content:space-between;align-items:center;}',
      '.pga-hnode.found{background:rgba(52,211,153,0.25);border-color:var(--success,#34d399);}',
      '.pga-table{width:100%;border-collapse:collapse;font-size:12.5px;}',
      '.pga-table th,.pga-table td{padding:7px 9px;border-bottom:1px solid var(--border,rgba(148,163,184,0.18));text-align:start;}',
      '.pga-table th{color:var(--muted,#94a3b8);font-weight:700;}',
      '.pga-table tr.active-row{background:rgba(56,189,248,0.14);}',
      '.pga-tabs{display:flex;flex-wrap:wrap;gap:8px;}',
      '.pga-arr{display:flex;flex-wrap:wrap;gap:8px;direction:ltr;justify-content:center;padding:10px 4px;}',
      '.pga-cell{min-width:86px;padding:8px 6px;border-radius:10px;border:1px solid var(--border,rgba(148,163,184,0.28));background:#090f1d;text-align:center;font-size:12px;transition:transform .15s,border-color .15s;}',
      '.pga-cell.cur{border-color:var(--accent,#38bdf8);background:rgba(56,189,248,0.16);transform:translateY(-3px);}',
      '.pga-cell.cmp{border-color:var(--warn,#fbbf24);background:rgba(251,191,36,0.16);}',
      '.pga-cell.found{border-color:var(--success,#34d399);background:rgba(52,211,153,0.22);transform:scale(1.04);}',
      '.pga-cell.dim{opacity:0.35;}',
      '.pga-cell.sorted{border-color:rgba(52,211,153,0.5);}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function isOwnerSelected(pgId, ownerId) {
    if (typeof app.getSelectedMember !== 'function') return false;
    var sel = app.getSelectedMember();
    if (!sel) return false;
    if (sel === ownerId) return true;
    if (pgId === 'search-sort-input' && (sel === 'ahmed' || sel === 'amr' || sel === 'abdullah')) return true;
    return false;
  }

  function renderHeaderAndWhy(opts) {
    var mine = isOwnerSelected(opts.pgId, opts.ownerId);
    var html = '';
    html += '<div class="pga-header">';
    html += '  <div>';
    html += '    <h3 class="pga-title">' + esc(t(opts.titleAr, opts.titleEn)) + '</h3>';
    html += '    <div style="font-size:12.5px;color:var(--muted,#94a3b8);margin-top:3px;">';
    html += esc(t('المسؤول: ', 'Owner: ')) + '<strong>' + esc(opts.ownerName) + '</strong> · <code dir="ltr">' + esc(opts.file) + '</code>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="pga-meta">';
    if (mine) {
      html += '    <span class="pga-pill warn">⭐ ' + esc(t('موديولك الأساسي', 'Your Module')) + '</span>';
    }
    html += '    <span class="pga-pill">' + esc(opts.dsTag) + '</span>';
    html += '    <span class="pga-pill ok" dir="ltr">' + esc(opts.complexity) + '</span>';
    html += '  </div>';
    html += '</div>';
    html += '<div class="pga-why">';
    html += '  <h4>' + esc(t('لماذا اخترنا هذا الهيكل / الخوارزمية؟ (Why this DS?)', 'Why this Data Structure / Algorithm?')) + '</h4>';
    html += '  <p>' + esc(t(opts.whyAr, opts.whyEn)) + '</p>';
    html += '</div>';
    return html;
  }

  function renderCodeCard(fileLabel, code, annotations) {
    var html = '<div class="pga-code-wrap">';
    html += '  <div class="pga-code-head"><span>' + esc(fileLabel) + '</span><span>C++11 (No STL Containers)</span></div>';
    html += '  <pre class="pga-code-pre"><code>' + esc(code) + '</code></pre>';
    if (annotations && annotations.length) {
      html += '  <div class="pga-code-ann" dir="' + (app.lang === 'ar' ? 'rtl' : 'ltr') + '" style="text-align:' + (app.lang === 'ar' ? 'right' : 'left') + ';">';
      annotations.forEach(function (a) {
        html += '<div><strong style="color:var(--accent,#38bdf8);" dir="ltr">' + esc(a.tag) + ':</strong> ' + esc(t(a.ar, a.en)) + '</div>';
      });
      html += '  </div>';
    }
    html += '</div>';
    return html;
  }

  function renderFooter(pgId, labelAr, labelEn) {
    var done = Boolean(understoodLocal[pgId] || isBadgeEarned(pgId));
    var html = '<div class="pga-footer">';
    html += '  <div style="font-size:12.5px;color:var(--muted,#94a3b8);">';
    html += esc(t('جرّب المحاكاة التفاعلية بالأعلى ثم اضغط الزر لتسجيل الفهم (+100 XP).', 'Experiment with the interactive simulation above, then mark understood for +100 XP.'));
    html += '  </div>';
    html += '  <button type="button" class="pga-btn ' + (done ? 'success' : 'primary') + '" data-understand-btn="' + esc(pgId) + '"' + (done ? ' disabled' : '') + '>';
    html += done
      ? esc(t('تم الفهم! (+100 XP مكتسبة)', 'Understood! (+100 XP Earned)'))
      : esc(t('تأكيد الفهم (+100 XP)', 'Mark Understood (+100 XP)'));
    html += '  </button>';
    html += '</div>';
    return html;
  }

  function wireUnderstandButton(container, pgId, labelAr, labelEn) {
    var btn = container.querySelector('[data-understand-btn="' + pgId + '"]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (understoodLocal[pgId]) return;
      understoodLocal[pgId] = true;
      if (typeof app.awardXP === 'function') {
        app.awardXP(100, pgId, labelAr, labelEn);
      }
      btn.className = 'pga-btn success';
      btn.disabled = true;
      btn.textContent = t('تم الفهم! (+100 XP مكتسبة)', 'Understood! (+100 XP Earned)');
    });
  }

  function registerLangSync(pgId, container, drawFn) {
    if (typeof app.onLangChange === 'function') {
      app.onLangChange(function () {
        if (container && container.isConnected) {
          drawFn();
        }
      });
    }
  }

  /* ==========================================================================
   * PLAYGROUND 7: AVLTree (Ali Ebrahim DS)
   * ========================================================================== */
  var SAMPLE_MOVIES_MAP = {
    101: 'Inception',
    102: 'Interstellar',
    103: 'The Dark Knight',
    104: 'Dune: Part Two',
    105: 'Oppenheimer',
    106: 'The Prestige',
    107: 'Gladiator',
    108: 'The Matrix',
    109: 'Parasite',
    110: 'Joker',
    111: 'Endgame',
    112: 'Spider-Verse',
    113: 'The Godfather',
    114: 'Pulp Fiction',
    115: 'Forrest Gump'
  };

  var avlState = {
    ids: [104, 102, 106, 101, 103, 105, 107],
    compareBST: true,
    searchId: null,
    searchPathAVL: [],
    searchPathBST: [],
    logs: []
  };

  function avlHeight(n) {
    return n ? n.height : 0;
  }
  function avlBalance(n) {
    return n ? avlHeight(n.left) - avlHeight(n.right) : 0;
  }
  function avlUpdateHeight(n) {
    n.height = 1 + Math.max(avlHeight(n.left), avlHeight(n.right));
  }
  function avlRightRotate(y) {
    var x = y.left;
    var T2 = x.right;
    x.right = y;
    y.left = T2;
    avlUpdateHeight(y);
    avlUpdateHeight(x);
    return x;
  }
  function avlLeftRotate(x) {
    var y = x.right;
    var T2 = y.left;
    y.left = x;
    x.right = T2;
    avlUpdateHeight(x);
    avlUpdateHeight(y);
    return y;
  }
  function avlInsertNode(node, id, rotations) {
    if (!node) {
      return { id: id, title: SAMPLE_MOVIES_MAP[id] || ('Movie #' + id), left: null, right: null, height: 1 };
    }
    if (id < node.id) {
      node.left = avlInsertNode(node.left, id, rotations);
    } else if (id > node.id) {
      node.right = avlInsertNode(node.right, id, rotations);
    } else {
      return node;
    }
    avlUpdateHeight(node);
    var bf = avlBalance(node);
    if (bf > 1 && id < node.left.id) {
      rotations.push({ type: 'LL', at: node.id, inserted: id });
      return avlRightRotate(node);
    }
    if (bf < -1 && id > node.right.id) {
      rotations.push({ type: 'RR', at: node.id, inserted: id });
      return avlLeftRotate(node);
    }
    if (bf > 1 && id > node.left.id) {
      rotations.push({ type: 'LR', at: node.id, inserted: id });
      node.left = avlLeftRotate(node.left);
      return avlRightRotate(node);
    }
    if (bf < -1 && id < node.right.id) {
      rotations.push({ type: 'RL', at: node.id, inserted: id });
      node.right = avlRightRotate(node.right);
      return avlLeftRotate(node);
    }
    return node;
  }

  function bstInsertNode(node, id) {
    if (!node) {
      return { id: id, title: SAMPLE_MOVIES_MAP[id] || ('Movie #' + id), left: null, right: null, height: 1 };
    }
    if (id < node.id) node.left = bstInsertNode(node.left, id);
    else if (id > node.id) node.right = bstInsertNode(node.right, id);
    avlUpdateHeight(node);
    return node;
  }

  function buildTreesFromIds(ids) {
    var avlRoot = null;
    var bstRoot = null;
    var allRotations = [];
    ids.forEach(function (id) {
      var rots = [];
      avlRoot = avlInsertNode(avlRoot, id, rots);
      bstRoot = bstInsertNode(bstRoot, id);
      rots.forEach(function (r) { allRotations.push(r); });
    });
    return { avl: avlRoot, bst: bstRoot, rotations: allRotations };
  }

  function traceTreeSearch(root, target) {
    var path = [];
    var curr = root;
    var found = false;
    while (curr) {
      path.push(curr.id);
      if (target === curr.id) {
        found = true;
        break;
      }
      curr = target < curr.id ? curr.left : curr.right;
    }
    return { path: path, found: found };
  }

  function countNodes(node) {
    if (!node) return 0;
    return 1 + countNodes(node.left) + countNodes(node.right);
  }

  function layoutTreeSVG(root, opts) {
    if (!root) {
      return '<svg viewBox="0 0 420 160" width="100%" height="160"><text x="210" y="85" text-anchor="middle" fill="#94a3b8" font-size="14">Tree is empty (root == nullptr)</text></svg>';
    }
    var positions = [];
    var inOrderIdx = 0;
    var maxDepth = 0;
    function assign(node, depth) {
      if (!node) return;
      if (depth > maxDepth) maxDepth = depth;
      assign(node.left, depth + 1);
      node._xIdx = inOrderIdx++;
      node._depth = depth;
      positions.push(node);
      assign(node.right, depth + 1);
    }
    assign(root, 0);

    var nCount = positions.length;
    var padX = 36;
    var stepX = Math.max(46, Math.min(72, (480 - padX * 2) / Math.max(1, nCount - 1)));
    var width = Math.max(380, padX * 2 + (nCount - 1) * stepX);
    var stepY = 62;
    var height = Math.max(210, 48 + maxDepth * stepY + 52);

    positions.forEach(function (n) {
      n._cx = nCount === 1 ? width / 2 : padX + n._xIdx * stepX;
      n._cy = 34 + n._depth * stepY;
    });

    var edgesSvg = '';
    var nodesSvg = '';
    positions.forEach(function (n) {
      [n.left, n.right].forEach(function (child) {
        if (!child) return;
        var inPath = opts.pathSet[n.id] && opts.pathSet[child.id];
        edgesSvg += '<line x1="' + n._cx + '" y1="' + n._cy + '" x2="' + child._cx + '" y2="' + child._cy + '" stroke="' + (inPath ? '#fbbf24' : '#475569') + '" stroke-width="' + (inPath ? '3' : '2') + '" />';
      });
    });

    positions.forEach(function (n) {
      var bf = avlBalance(n);
      var isTarget = opts.targetId === n.id;
      var onPath = opts.pathSet[n.id];
      var isSkew = Math.abs(bf) > 1;
      var fill = isTarget ? '#059669' : (onPath ? '#b45309' : (isSkew ? '#7f1d1d' : '#1e293b'));
      var stroke = isTarget ? '#34d399' : (onPath ? '#fbbf24' : (isSkew ? '#f87171' : '#38bdf8'));

      nodesSvg += '<g>';
      nodesSvg += '<title>' + esc(n.title) + ' (ID ' + n.id + ', h=' + n.height + ', bf=' + bf + ')</title>';
      nodesSvg += '<circle cx="' + n._cx + '" cy="' + n._cy + '" r="19" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5" />';
      nodesSvg += '<text x="' + n._cx + '" y="' + (n._cy + 4) + '" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700" font-family="Consolas,monospace">' + n.id + '</text>';
      nodesSvg += '<rect x="' + (n._cx - 26) + '" y="' + (n._cy + 22) + '" width="52" height="16" rx="4" fill="#0f172a" stroke="' + (isSkew ? '#f87171' : 'rgba(148,163,184,0.35)') + '" />';
      nodesSvg += '<text x="' + n._cx + '" y="' + (n._cy + 33) + '" text-anchor="middle" fill="' + (isSkew ? '#fca5a5' : '#93c5fd') + '" font-size="9.5" font-family="Consolas,monospace">h:' + n.height + ' bf:' + (bf > 0 ? '+' + bf : bf) + '</text>';
      nodesSvg += '</g>';
    });

    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="max-height:360px;">' + edgesSvg + nodesSvg + '</svg>';
  }

  function renderAVLPlayground(container) {
    injectStyles();

    function draw() {
      var built = buildTreesFromIds(avlState.ids);
      var avlH = avlHeight(built.avl);
      var bstH = avlHeight(built.bst);
      var avlPathSet = {};
      var bstPathSet = {};
      avlState.searchPathAVL.forEach(function (id) { avlPathSet[id] = true; });
      avlState.searchPathBST.forEach(function (id) { bstPathSet[id] = true; });

      var html = '<div class="pga-wrap">';
      html += renderHeaderAndWhy({
        pgId: 'avl',
        ownerId: 'ali',
        titleAr: 'شجرة AVL المتوازنة (فهرسة الأفلام)',
        titleEn: 'AVL Tree (Movie ID Index & Rotations)',
        ownerName: 'Ali Ebrahim DS',
        file: 'include/AVLTree.h & src/AVLTree.cpp',
        dsTag: 'AVL Tree (LL / RR / LR / RL)',
        complexity: 'Search / Insert: O(log n)',
        whyAr: 'في SampleData يتم إدخال الأفلام بترتيب تصاعدي (101 إلى 120). لو استخدمنا BST عادية ستنحرف الشجرة إلى سلسلة مستقيمة بارتفاع n ويصبح البحث O(n)! شجرة AVL تطبق دورانات LL و RR و LR و RL تلقائياً لتبقى متوازنة بارتفاع O(log n).',
        whyEn: 'SampleData inserts movie IDs 101–120 in sorted ascending order. A plain BST degenerates into a skewed O(n) chain! AVL automatically applies LL, RR, LR, and RL rotations whenever |bf| > 1, rescuing search back to O(log n).'
      });

      // Controls card
      html += '<div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
      html += '  <div class="pga-controls">';
      html += '    <input type="number" id="avlInputId" class="pga-input" placeholder="' + esc(t('أدخل Movie ID (مثلاً 108)', 'Enter Movie ID (e.g. 108)')) + '" value="108" min="1" max="999" />';
      html += '    <button type="button" id="avlInsertBtn" class="pga-btn primary">' + esc(t('إدراج في الشجرة (Insert)', 'Insert ID')) + '</button>';
      html += '    <button type="button" id="avlSearchBtn" class="pga-btn">' + esc(t('بحث عن ID (Search)', 'Search ID')) + '</button>';
      html += '    <button type="button" id="avlSeqBtn" class="pga-btn warn">' + esc(t('إدراج تسلسلي 101..107', 'Quick-Insert 101..107')) + '</button>';
      html += '    <button type="button" id="avlCompareBtn" class="pga-btn ' + (avlState.compareBST ? 'active' : '') + '">' + esc(t('مقارنة BST العادية vs AVL', 'Compare Plain BST vs AVL')) + '</button>';
      html += '    <button type="button" id="avlClearBtn" class="pga-btn danger">' + esc(t('تفريغ الشجرة', 'Clear')) + '</button>';
      html += '  </div>';

      // Rotation showcase buttons
      html += '  <div class="pga-controls" style="font-size:12px;">';
      html += '    <span style="color:var(--muted,#94a3b8);font-weight:700;">' + esc(t('تجربة الدورانات الأربعة:', 'Trigger Rotation Showcase:')) + '</span>';
      html += '    <button type="button" class="pga-btn" data-rot-preset="LL">LL (103→102→101)</button>';
      html += '    <button type="button" class="pga-btn" data-rot-preset="RR">RR (101→102→103)</button>';
      html += '    <button type="button" class="pga-btn" data-rot-preset="LR">LR (103→101→102)</button>';
      html += '    <button type="button" class="pga-btn" data-rot-preset="RL">RL (101→103→102)</button>';
      html += '  </div>';

      // Metrics strip
      html += '  <div class="pga-controls">';
      html += '    <span class="pga-pill">' + esc(t('عدد العقد: ', 'Nodes: ')) + countNodes(built.avl) + '</span>';
      html += '    <span class="pga-pill ok">' + esc(t('ارتفاع AVL: ', 'AVL Height: ')) + avlH + ' (O(log n))</span>';
      if (avlState.compareBST) {
        html += '    <span class="pga-pill ' + (bstH > avlH ? 'bad' : 'ok') + '">' + esc(t('ارتفاع BST العادية: ', 'Plain BST Height: ')) + bstH + (bstH > avlH ? ' (Skewed!)' : '') + '</span>';
      }
      html += '    <span class="pga-pill warn">' + esc(t('الدورانات المنفذة: ', 'Rotations Triggered: ')) + built.rotations.length + '</span>';
      html += '  </div>';

      // Tree SVGs
      html += '  <div class="' + (avlState.compareBST ? 'pga-grid2' : '') + '">';
      html += '    <div class="pga-subcard">';
      html += '      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
      html += '        <strong style="color:var(--success,#34d399);">' + esc(t('شجرة AVL (متوازنة دائماً)', 'AVL Tree (Self-Balanced)')) + '</strong>';
      html += '        <span style="font-size:12px;color:var(--muted,#94a3b8);">|bf| ≤ 1</span>';
      html += '      </div>';
      html += '      <div class="pga-svg-box">' + layoutTreeSVG(built.avl, { pathSet: avlPathSet, targetId: avlState.searchId }) + '</div>';
      html += '    </div>';

      if (avlState.compareBST) {
        html += '    <div class="pga-subcard">';
        html += '      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">';
        html += '        <strong style="color:var(--danger,#f87171);">' + esc(t('BST عادية بدون موازنة', 'Plain Unbalanced BST')) + '</strong>';
        html += '        <span style="font-size:12px;color:var(--muted,#94a3b8);">' + esc(t('عُرضة للانحراف O(n)', 'Skews to O(n)')) + '</span>';
        html += '      </div>';
        html += '      <div class="pga-svg-box">' + layoutTreeSVG(built.bst, { pathSet: bstPathSet, targetId: avlState.searchId }) + '</div>';
        html += '    </div>';
      }
      html += '  </div>';

      // Rotation & Search Log
      html += '  <div class="pga-log">';
      if (avlState.searchId != null) {
        html += '<div><strong style="color:var(--accent,#38bdf8);">' + esc(t('نتيجة البحث عن ', 'Search Result for ')) + avlState.searchId + ':</strong> ';
        html += esc(t('خطوات AVL = ', 'AVL comparisons = ')) + avlState.searchPathAVL.length + ' (' + avlState.searchPathAVL.join(' → ') + ')';
        if (avlState.compareBST) {
          html += ' | ' + esc(t('خطوات BST = ', 'Plain BST comparisons = ')) + avlState.searchPathBST.length + ' (' + avlState.searchPathBST.join(' → ') + ')';
        }
        html += '</div>';
      }
      if (built.rotations.length) {
        html += '<div><strong>' + esc(t('سجل الدورانات (LL/RR/LR/RL): ', 'Rotation History: ')) + '</strong>';
        html += built.rotations.map(function (r) {
          return '<span class="pga-pill warn" style="margin:2px;">' + esc(r.type) + ' @ ' + r.at + ' (on ' + r.inserted + ')</span>';
        }).join(' ');
        html += '</div>';
      } else {
        html += '<div style="color:var(--muted,#94a3b8);">' + esc(t('لا توجد دورانات بعد — جرّب "إدراج تسلسلي 101..107" أو أزرار الدورانات الأربعة!', 'No rotations yet — try "Quick-Insert 101..107" or the 4 rotation presets!')) + '</div>';
      }
      if (avlState.logs.length) {
        html += '<div style="margin-top:6px;color:var(--muted,#cbd5e1);">' + esc(avlState.logs[avlState.logs.length - 1]) + '</div>';
      }
      html += '  </div>';
      html += '</div>';

      // Real C++ Code Snippet from src/AVLTree.cpp
      html += renderCodeCard('src/AVLTree.cpp (lines 12–73)', [
        'int AVLTree::getBalance(AVLNode* node) const {',
        '    if (node == nullptr) return 0;',
        '    return getHeight(node->left) - getHeight(node->right);',
        '}',
        '',
        'AVLNode* AVLTree::insertNode(AVLNode* node, const Movie& movie) {',
        '    if (node == nullptr) return new AVLNode(movie);',
        '    if (movie.id < node->data.id) node->left = insertNode(node->left, movie);',
        '    else if (movie.id > node->data.id) node->right = insertNode(node->right, movie);',
        '    else return node; // Duplicate IDs not allowed',
        '',
        '    node->height = 1 + max(getHeight(node->left), getHeight(node->right));',
        '    int balance = getBalance(node);',
        '',
        '    if (balance > 1 && movie.id < node->left->data.id) return rightRotate(node);   // LL',
        '    if (balance < -1 && movie.id > node->right->data.id) return leftRotate(node); // RR',
        '    if (balance > 1 && movie.id > node->left->data.id) {                          // LR',
        '        node->left = leftRotate(node->left); return rightRotate(node);',
        '    }',
        '    if (balance < -1 && movie.id < node->right->data.id) {                        // RL',
        '        node->right = rightRotate(node->right); return leftRotate(node);',
        '    }',
        '    return node;',
        '}'
      ].join('\n'), [
        { tag: 'getBalance()', ar: 'يحسب فرق الطول (يسار - يمين)؛ إذا خرج عن [-1, 1] يتدخل التوازن.', en: 'Computes height(left) - height(right); triggers rotation if outside [-1, 1].' },
        { tag: 'LL / RR', ar: 'دوران مفرد (rightRotate / leftRotate) عند الميل في اتجاه واحد.', en: 'Single rotation (rightRotate / leftRotate) for straight-line skew.' },
        { tag: 'LR / RL', ar: 'دوران مزدوج يصلح الانحناء المتعرج (zig-zag) ويعيد الشجرة لـ O(log n).', en: 'Double rotation fixes zig-zag imbalance back to O(log n).' },
        { tag: '~AVLTree()', ar: 'يدمر الشجرة بـ post-order (destroyTree) لمنع أي تسرب للذاكرة.', en: 'Post-order destroyTree(root) frees every AVLNode* with zero leaks.' }
      ]);

      html += renderFooter('avl', 'إتقان شجرة AVL المتوازنة', 'Mastered AVL Tree & Rotations');
      html += '</div>';

      container.innerHTML = html;

      // Wire events
      var inputEl = container.querySelector('#avlInputId');
      container.querySelector('#avlInsertBtn').addEventListener('click', function () {
        var val = parseInt(inputEl.value, 10);
        if (isNaN(val) || val < 1 || val > 9999) return;
        avlState.searchId = null;
        avlState.searchPathAVL = [];
        avlState.searchPathBST = [];
        if (avlState.ids.indexOf(val) === -1) {
          avlState.ids.push(val);
          avlState.logs.push(t('تم إدراج الفيلم ID = ' + val, 'Inserted Movie ID = ' + val));
        } else {
          avlState.logs.push(t('ID مكرر (' + val + ') — تجاهله insertNode كما في C++', 'Duplicate ID (' + val + ') ignored as in AVLTree.cpp'));
        }
        draw();
      });

      container.querySelector('#avlSearchBtn').addEventListener('click', function () {
        var val = parseInt(inputEl.value, 10);
        if (isNaN(val)) return;
        var tNow = buildTreesFromIds(avlState.ids);
        var rAvl = traceTreeSearch(tNow.avl, val);
        var rBst = traceTreeSearch(tNow.bst, val);
        avlState.searchId = val;
        avlState.searchPathAVL = rAvl.path;
        avlState.searchPathBST = rBst.path;
        avlState.logs.push(rAvl.found
          ? t('تم العثور على ID ' + val + ' خلال ' + rAvl.path.length + ' مقارنات في AVL!', 'Found ID ' + val + ' in ' + rAvl.path.length + ' AVL comparisons!')
          : t('ID ' + val + ' غير موجود (' + rAvl.path.length + ' مقارنات).', 'ID ' + val + ' not found (' + rAvl.path.length + ' comparisons).'));
        draw();
      });

      container.querySelector('#avlSeqBtn').addEventListener('click', function () {
        avlState.ids = [101, 102, 103, 104, 105, 106, 107];
        avlState.compareBST = true;
        avlState.searchId = 107;
        var tNow = buildTreesFromIds(avlState.ids);
        avlState.searchPathAVL = traceTreeSearch(tNow.avl, 107).path;
        avlState.searchPathBST = traceTreeSearch(tNow.bst, 107).path;
        avlState.logs.push(t('تم إدراج 101..107 بالترتيب: لاحظ كيف انحرفت BST العادية لـ 7 مستويات بينما بقيت AVL بارتفاع 3!', 'Inserted 101..107 sequentially: Plain BST skewed to height 7 (O(n)), while AVL rescued height to 3 (O(log n))!'));
        draw();
      });

      container.querySelector('#avlCompareBtn').addEventListener('click', function () {
        avlState.compareBST = !avlState.compareBST;
        draw();
      });

      container.querySelector('#avlClearBtn').addEventListener('click', function () {
        avlState.ids = [];
        avlState.searchId = null;
        avlState.searchPathAVL = [];
        avlState.searchPathBST = [];
        avlState.logs = [t('تم تفريغ الشجرة.', 'Tree cleared.')];
        draw();
      });

      container.querySelectorAll('[data-rot-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var kind = btn.getAttribute('data-rot-preset');
          if (kind === 'LL') avlState.ids = [103, 102, 101];
          if (kind === 'RR') avlState.ids = [101, 102, 103];
          if (kind === 'LR') avlState.ids = [103, 101, 102];
          if (kind === 'RL') avlState.ids = [101, 103, 102];
          avlState.searchId = null;
          avlState.searchPathAVL = [];
          avlState.searchPathBST = [];
          avlState.logs.push(t('تم تشغيل حالة دوران ' + kind + ' بنجاح!', 'Triggered ' + kind + ' rotation showcase!'));
          draw();
        });
      });

      wireUnderstandButton(container, 'avl', 'إتقان شجرة AVL المتوازنة', 'Mastered AVL Tree & Rotations');
    }

    registerLangSync('avl', container, draw);
    draw();
  }

  /* ==========================================================================
   * PLAYGROUND 8: HashTable (Ali Ebrahim DS)
   * ========================================================================== */
  var TABLE_SIZE = 31;
  var hashState = {
    buckets: null,
    lastTicketId: 5001,
    lastBucket: 10,
    foundTicketId: null,
    lastActionMsg: ''
  };

  function hashFn(ticketId) {
    var idx = ticketId % TABLE_SIZE;
    if (idx < 0) idx += TABLE_SIZE;
    return idx;
  }

  function initHashBuckets() {
    var b = [];
    for (var i = 0; i < TABLE_SIZE; i++) b.push([]);
    var seeds = [
      { id: 5001, name: 'Ahmed Ali', sched: 201, seat: 'R1C2' },
      { id: 5002, name: 'Sara Mahmoud', sched: 201, seat: 'R1C3' },
      { id: 5003, name: 'Omar Hassan', sched: 203, seat: 'R0C1' },
      { id: 5004, name: 'Mona Adel', sched: 205, seat: 'R2C2' },
      { id: 5005, name: 'Youssef Tarek', sched: 206, seat: 'R3C4' },
      { id: 5006, name: 'Nour El-Din', sched: 208, seat: 'R1C1' }
    ];
    seeds.forEach(function (s) {
      var idx = hashFn(s.id);
      b[idx].unshift(s); // matches newNode->next = buckets[index]; buckets[index] = newNode;
    });
    hashState.buckets = b;
  }
  initHashBuckets();

  function countHashItems() {
    var total = 0;
    hashState.buckets.forEach(function (ch) { total += ch.length; });
    return total;
  }

  function renderHashPlayground(container) {
    injectStyles();

    function draw() {
      var total = countHashItems();
      var loadFactor = (total / TABLE_SIZE).toFixed(2);
      var collisions = 0;
      hashState.buckets.forEach(function (ch) { if (ch.length > 1) collisions += (ch.length - 1); });

      var html = '<div class="pga-wrap">';
      html += renderHeaderAndWhy({
        pgId: 'hashtable',
        ownerId: 'ali',
        titleAr: 'جدول التجزئة (التحقق السريع من التذاكر O(1))',
        titleEn: 'Hash Table (O(1) Ticket Lookup & Separate Chaining)',
        ownerName: 'Ali Ebrahim DS',
        file: 'include/HashTable.h & src/HashTable.cpp',
        dsTag: 'Hash Table (TABLE_SIZE = 31)',
        complexity: 'Avg Search / Insert / Remove: O(1)',
        whyAr: 'عند بوابة السينما نحتاج التحقق من التذكرة فوراً عبر ticketId. البحث في قائمة مترابطة يستغرق O(n)، أما Hash Table فيحسب ticketId % 31 (عدد أولي يقلل التصادمات) ليصل للمكان مباشرة في O(1)، وعند التصادم (مثل 5001 و 5032 في bucket 10) يحله بسلسلة HashNode* (Separate Chaining).',
        whyEn: 'Gate ticket verification needs instant lookup by ticketId. A Linked List takes O(n), whereas HashTable computes ticketId % 31 (a prime TABLE_SIZE that reduces clustering) to jump directly to the bucket in O(1) average time, resolving collisions like 5001 & 5032 via HashNode* Separate Chaining.'
      });

      html += '<div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
      html += '  <div class="pga-controls">';
      html += '    <input type="number" id="htTicketId" class="pga-input" value="' + esc(hashState.lastTicketId) + '" placeholder="ticketId (e.g. 5032)" />';
      html += '    <input type="text" id="htName" class="pga-input" placeholder="' + esc(t('اسم العميل (اختياري)', 'Customer Name (opt)')) + '" value="VIP Guest" />';
      html += '    <button type="button" id="htInsertBtn" class="pga-btn primary">' + esc(t('إدراج تذكرة (Insert)', 'Insert Ticket')) + '</button>';
      html += '    <button type="button" id="htSearchBtn" class="pga-btn">' + esc(t('بحث (Search)', 'Search')) + '</button>';
      html += '    <button type="button" id="htRemoveBtn" class="pga-btn danger">' + esc(t('حذف (Remove)', 'Remove')) + '</button>';
      html += '    <button type="button" id="htCollisionBtn" class="pga-btn warn">' + esc(t('تصادم: 5001 & 5032 → Bucket 10', 'Collision Pair: 5001 & 5032 → Bucket 10')) + '</button>';
      html += '    <button type="button" id="htResetBtn" class="pga-btn">' + esc(t('إعادة ضبط', 'Reset')) + '</button>';
      html += '  </div>';

      // Formula + Metrics
      var previewId = parseInt(hashState.lastTicketId, 10);
      if (isNaN(previewId)) previewId = 5001;
      var previewBucket = hashFn(previewId);

      html += '  <div class="pga-subcard" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">';
      html += '    <div dir="ltr" style="font-family:Consolas,monospace;font-size:13.5px;">';
      html += '      <span style="color:var(--muted,#94a3b8);">hashFunction(</span><strong style="color:var(--accent,#38bdf8);">' + previewId + '</strong><span style="color:var(--muted,#94a3b8);">) = </span>';
      html += '      <strong>' + previewId + ' % 31</strong> = <span class="pga-pill ok">buckets[' + previewBucket + ']</span>';
      html += '    </div>';
      html += '    <div class="pga-controls">';
      html += '      <span class="pga-pill">' + esc(t('عدد التذاكر: ', 'Tickets (count): ')) + total + '</span>';
      html += '      <span class="pga-pill">' + esc(t('معامل التحميل: ', 'Load Factor: ')) + loadFactor + '</span>';
      html += '      <span class="pga-pill ' + (collisions > 0 ? 'warn' : 'ok') + '">' + esc(t('التصادمات: ', 'Collisions: ')) + collisions + '</span>';
      html += '    </div>';
      html += '  </div>';

      if (hashState.lastActionMsg) {
        html += '  <div class="pga-log">' + esc(hashState.lastActionMsg) + '</div>';
      }

      // 31-bucket grid
      html += '  <div class="pga-buckets">';
      for (var i = 0; i < TABLE_SIZE; i++) {
        var chain = hashState.buckets[i];
        var cls = 'pga-bucket';
        if (chain.length > 1) cls += ' collision';
        else if (hashState.lastBucket === i) cls += ' hit';
        html += '<div class="' + cls + '">';
        html += '  <div style="display:flex;justify-content:space-between;align-items:center;font-family:Consolas,monospace;">';
        html += '    <strong style="color:' + (chain.length > 1 ? 'var(--warn,#fbbf24)' : 'var(--accent,#38bdf8)') + ';">[' + i + ']</strong>';
        html += '    <span style="color:var(--muted,#94a3b8);font-size:10.5px;">' + (chain.length ? (chain.length + ' node' + (chain.length > 1 ? 's' : '')) : 'nullptr') + '</span>';
        html += '  </div>';
        if (chain.length) {
          html += '  <div class="pga-chain">';
          chain.forEach(function (node, idx) {
            var isFound = hashState.foundTicketId === node.id;
            html += '<div class="pga-hnode' + (isFound ? ' found' : '') + '" title="' + esc(node.name) + ' (' + esc(node.seat) + ')">';
            html += '  <span>#' + node.id + '</span>';
            html += '  <span style="color:var(--muted,#94a3b8);font-size:10px;">' + esc(node.name.split(' ')[0]) + (idx < chain.length - 1 ? ' →' : '') + '</span>';
            html += '</div>';
          });
          html += '  </div>';
        }
        html += '</div>';
      }
      html += '  </div>';
      html += '</div>';

      html += renderCodeCard('src/HashTable.cpp (hashFunction, insertTicket, searchTicket)', [
        'int HashTable::hashFunction(int ticketId) const {',
        '    int index = ticketId % TABLE_SIZE; // TABLE_SIZE = 31',
        '    if (index < 0) index += TABLE_SIZE; // Ensure non-negative index',
        '    return index;',
        '}',
        '',
        'void HashTable::insertTicket(const Ticket& ticket) {',
        '    int index = hashFunction(ticket.ticketId);',
        '    HashNode* current = buckets[index];',
        '    while (current != nullptr) {',
        '        if (current->key == ticket.ticketId) { current->value = ticket; return; }',
        '        current = current->next;',
        '    }',
        '    HashNode* newNode = new HashNode(ticket.ticketId, ticket);',
        '    newNode->next = buckets[index]; // Separate Chaining head insert',
        '    buckets[index] = newNode;',
        '    count++;',
        '}'
      ].join('\n'), [
        { tag: 'TABLE_SIZE = 31', ar: 'عدد أولي يوزع المفاتيح بشكل أفضل ويقلل التصادمات.', en: 'Prime table size spreads keys more uniformly.' },
        { tag: '5001 % 31 == 5032 % 31', ar: 'كلاهما يعطي bucket 10، فتتكون سلسلة: buckets[10] -> 5032 -> 5001 -> nullptr.', en: 'Both map to bucket 10, forming buckets[10] -> 5032 -> 5001 -> nullptr.' },
        { tag: 'Head Insertion', ar: 'إضافة العقدة الجديدة في بداية السلسلة تتم في O(1) مباشرة.', en: 'Prepending HashNode* to buckets[index] runs in O(1).' },
        { tag: '~HashTable()', ar: 'يمر على الـ 31 bucket ويمسح كل HashNode* لمنع تسرب الذاكرة.', en: 'Loops through all 31 buckets deleting every HashNode* chain.' }
      ]);

      html += renderFooter('hashtable', 'إتقان جدول التجزئة (Hash Table)', 'Mastered Hash Table & Chaining');
      html += '</div>';

      container.innerHTML = html;

      var idInput = container.querySelector('#htTicketId');
      var nameInput = container.querySelector('#htName');

      container.querySelector('#htInsertBtn').addEventListener('click', function () {
        var tid = parseInt(idInput.value, 10);
        if (isNaN(tid)) return;
        var cname = (nameInput.value || 'Guest').trim();
        var bIdx = hashFn(tid);
        var chain = hashState.buckets[bIdx];
        var updated = false;
        for (var k = 0; k < chain.length; k++) {
          if (chain[k].id === tid) {
            chain[k].name = cname;
            updated = true;
            break;
          }
        }
        if (!updated) {
          chain.unshift({ id: tid, name: cname, sched: 201, seat: 'R0C0' });
        }
        hashState.lastTicketId = tid;
        hashState.lastBucket = bIdx;
        hashState.foundTicketId = tid;
        hashState.lastActionMsg = updated
          ? t('تم تحديث التذكرة #' + tid + ' في bucket [' + bIdx + '].', 'Updated existing Ticket #' + tid + ' in bucket [' + bIdx + '].')
          : t('تم إدراج التذكرة #' + tid + ' (' + tid + ' % 31 = ' + bIdx + ') في بداية سلسلة bucket [' + bIdx + ']' + (chain.length > 1 ? ' — حدث تصادم وتم حله بـ Separate Chaining!' : '.'), 'Inserted Ticket #' + tid + ' (' + tid + ' % 31 = ' + bIdx + ') at head of bucket [' + bIdx + ']' + (chain.length > 1 ? ' — Collision resolved via Separate Chaining!' : '.'));
        draw();
      });

      container.querySelector('#htSearchBtn').addEventListener('click', function () {
        var tid = parseInt(idInput.value, 10);
        if (isNaN(tid)) return;
        var bIdx = hashFn(tid);
        var chain = hashState.buckets[bIdx];
        var steps = 0;
        var found = null;
        for (var k = 0; k < chain.length; k++) {
          steps++;
          if (chain[k].id === tid) { found = chain[k]; break; }
        }
        hashState.lastTicketId = tid;
        hashState.lastBucket = bIdx;
        hashState.foundTicketId = found ? tid : null;
        hashState.lastActionMsg = found
          ? t('تم العثور على #' + tid + ' (' + found.name + ') في bucket [' + bIdx + '] خلال ' + steps + ' خطوة (O(1) avg)!', 'Found Ticket #' + tid + ' (' + found.name + ') in bucket [' + bIdx + '] in ' + steps + ' step(s) (O(1) avg)!')
          : t('التذكرة #' + tid + ' غير موجودة في bucket [' + bIdx + '] (فُحصت ' + steps + ' عقد).', 'Ticket #' + tid + ' not found in bucket [' + bIdx + '] (checked ' + steps + ' node(s)).');
        draw();
      });

      container.querySelector('#htRemoveBtn').addEventListener('click', function () {
        var tid = parseInt(idInput.value, 10);
        if (isNaN(tid)) return;
        var bIdx = hashFn(tid);
        var chain = hashState.buckets[bIdx];
        var idxFound = -1;
        for (var k = 0; k < chain.length; k++) {
          if (chain[k].id === tid) { idxFound = k; break; }
        }
        hashState.lastTicketId = tid;
        hashState.lastBucket = bIdx;
        hashState.foundTicketId = null;
        if (idxFound !== -1) {
          chain.splice(idxFound, 1);
          hashState.lastActionMsg = t('تم حذف التذكرة #' + tid + ' من bucket [' + bIdx + '] وتحديث مؤشرات السلسلة.', 'Removed Ticket #' + tid + ' from bucket [' + bIdx + '] and re-linked pointers.');
        } else {
          hashState.lastActionMsg = t('التذكرة #' + tid + ' غير موجودة للحذف.', 'Ticket #' + tid + ' not found to remove.');
        }
        draw();
      });

      container.querySelector('#htCollisionBtn').addEventListener('click', function () {
        var bIdx = hashFn(5032); // 10
        var chain = hashState.buckets[bIdx];
        if (!chain.some(function (x) { return x.id === 5001; })) {
          chain.unshift({ id: 5001, name: 'Ahmed Ali', sched: 201, seat: 'R1C2' });
        }
        if (!chain.some(function (x) { return x.id === 5032; })) {
          chain.unshift({ id: 5032, name: 'Collision Demo', sched: 202, seat: 'R2C1' });
        }
        hashState.lastTicketId = 5032;
        hashState.lastBucket = bIdx;
        hashState.foundTicketId = 5032;
        hashState.lastActionMsg = t('تصادم مقصود: 5001 % 31 = 10 و 5032 % 31 = 10! انظر إلى bucket [10]: السلسلة تحتوي العقدتين معاً بدون فقدان بيانات.', 'Collision Demo: 5001 % 31 = 10 AND 5032 % 31 = 10! Bucket [10] chains both HashNode* entries cleanly.');
        draw();
      });

      container.querySelector('#htResetBtn').addEventListener('click', function () {
        initHashBuckets();
        hashState.lastTicketId = 5001;
        hashState.lastBucket = 10;
        hashState.foundTicketId = null;
        hashState.lastActionMsg = t('تمت إعادة التذاكر الافتراضية (5001..5006).', 'Reset to default 6 SampleData tickets (5001..5006).');
        draw();
      });

      wireUnderstandButton(container, 'hashtable', 'إتقان جدول التجزئة (Hash Table)', 'Mastered Hash Table & Chaining');
    }

    registerLangSync('hashtable', container, draw);
    draw();
  }

  /* ==========================================================================
   * PLAYGROUND 9: Graph (Kareem)
   * ========================================================================== */
  var GRAPH_DATA = {
    vertices: [
      { key: 'MOVIE:101', id: 101, type: 'MOVIE', label: 'Inception', x: 110, y: 70 },
      { key: 'MOVIE:102', id: 102, type: 'MOVIE', label: 'Interstellar', x: 110, y: 150 },
      { key: 'MOVIE:103', id: 103, type: 'MOVIE', label: 'Dark Knight', x: 110, y: 230 },
      { key: 'MOVIE:106', id: 106, type: 'MOVIE', label: 'The Prestige', x: 110, y: 310 },
      { key: 'HALL:1', id: 1, type: 'HALL', label: 'Hall A (IMAX)', x: 310, y: 95 },
      { key: 'HALL:2', id: 2, type: 'HALL', label: 'Hall B (VIP)', x: 310, y: 195 },
      { key: 'HALL:3', id: 3, type: 'HALL', label: 'Hall C (Std)', x: 310, y: 295 },
      { key: 'SCHEDULE:201', id: 201, type: 'SCHEDULE', label: '#201 14:00', x: 510, y: 65 },
      { key: 'SCHEDULE:202', id: 202, type: 'SCHEDULE', label: '#202 18:00', x: 510, y: 145 },
      { key: 'SCHEDULE:203', id: 203, type: 'SCHEDULE', label: '#203 15:30', x: 510, y: 225 },
      { key: 'SCHEDULE:206', id: 206, type: 'SCHEDULE', label: '#206 13:00', x: 510, y: 305 }
    ],
    edges: [
      // Sched 201: Movie 101, Hall 1
      { a: 'MOVIE:101', b: 'HALL:1', rel: 'SCREENED_IN' },
      { a: 'MOVIE:101', b: 'SCHEDULE:201', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:1', b: 'SCHEDULE:201', rel: 'HOSTS_SHOW' },
      // Sched 202: Movie 102, Hall 1
      { a: 'MOVIE:102', b: 'HALL:1', rel: 'SCREENED_IN' },
      { a: 'MOVIE:102', b: 'SCHEDULE:202', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:1', b: 'SCHEDULE:202', rel: 'HOSTS_SHOW' },
      // Sched 203: Movie 103, Hall 2
      { a: 'MOVIE:103', b: 'HALL:2', rel: 'SCREENED_IN' },
      { a: 'MOVIE:103', b: 'SCHEDULE:203', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:2', b: 'SCHEDULE:203', rel: 'HOSTS_SHOW' },
      // Sched 206: Movie 106, Hall 3
      { a: 'MOVIE:106', b: 'HALL:3', rel: 'SCREENED_IN' },
      { a: 'MOVIE:106', b: 'SCHEDULE:206', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:3', b: 'SCHEDULE:206', rel: 'HOSTS_SHOW' }
    ]
  };

  var REL_COLORS = {
    SCREENED_IN: '#38bdf8',
    HAS_SCHEDULE: '#34d399',
    HOSTS_SHOW: '#fbbf24'
  };

  var graphState = {
    selectedKey: 'HALL:1',
    relFilter: 'ALL',
    showMatrixCompare: false
  };

  function getAdjList(key) {
    var list = [];
    GRAPH_DATA.edges.forEach(function (e) {
      if (e.a === key) list.push({ dest: e.b, rel: e.rel });
      else if (e.b === key) list.push({ dest: e.a, rel: e.rel });
    });
    return list;
  }

  function findVertexByKey(key) {
    for (var i = 0; i < GRAPH_DATA.vertices.length; i++) {
      if (GRAPH_DATA.vertices[i].key === key) return GRAPH_DATA.vertices[i];
    }
    return null;
  }

  function renderGraphPlayground(container) {
    injectStyles();

    function draw() {
      var V = GRAPH_DATA.vertices.length;
      var E = GRAPH_DATA.edges.length;
      var selV = findVertexByKey(graphState.selectedKey) || GRAPH_DATA.vertices[0];
      var selAdj = getAdjList(selV.key);
      var neighborKeys = {};
      neighborKeys[selV.key] = true;
      selAdj.forEach(function (item) {
        if (graphState.relFilter === 'ALL' || item.rel === graphState.relFilter) {
          neighborKeys[item.dest] = true;
        }
      });

      var html = '<div class="pga-wrap">';
      html += renderHeaderAndWhy({
        pgId: 'graph',
        ownerId: 'kareem',
        titleAr: 'الرسم البياني للعلاقات (الأفلام والقاعات والمواعيد)',
        titleEn: 'Cinema Relationship Graph (Adjacency List Network)',
        ownerName: 'Kareem',
        file: 'include/Graph.h & src/Graph.cpp',
        dsTag: 'Adjacency List Graph (MAX_VERTICES = 100)',
        complexity: 'Space: O(V + E) vs Matrix O(V²)',
        whyAr: 'العلاقات بين الأفلام والقاعات والمواعيد متناثرة (Sparse Graph). مصفوفة الجوار بحجم 100×100 تحجز 10,000 خانة أغلبها أصفار! بينما قائمة الجوار (GraphVertex[100] + AdjNode*) تحجز ذاكرة فقط للروابط الفعلية O(V + E) وتسمح بعرض ارتباطات أي فيلم أو قاعة فوراً.',
        whyEn: 'Cinema links between Movies, Halls, and Schedules are sparse (E << V²). A 100×100 Adjacency Matrix wastes 10,000 cells mostly filled with zeros! Our Adjacency List (GraphVertex[100] + AdjNode* chains) uses only O(V + E) memory.'
      });

      html += '<div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
      html += '  <div class="pga-controls">';
      html += '    <span style="font-size:12.5px;color:var(--muted,#94a3b8);font-weight:700;">' + esc(t('تصفية نوع العلاقة:', 'Filter Relation:')) + '</span>';
      ['ALL', 'SCREENED_IN', 'HAS_SCHEDULE', 'HOSTS_SHOW'].forEach(function (rf) {
        html += '<button type="button" class="pga-btn ' + (graphState.relFilter === rf ? 'active' : '') + '" data-rel-filter="' + rf + '">' + rf + '</button>';
      });
      html += '    <button type="button" id="grMatrixBtn" class="pga-btn ' + (graphState.showMatrixCompare ? 'warn' : '') + '">' + esc(t('مقارنة List O(V+E) vs Matrix O(V²)', 'Compare List O(V+E) vs Matrix O(V²)')) + '</button>';
      html += '  </div>';

      // Side-by-side SVG + Adjacency List
      html += '  <div class="pga-grid2">';
      // SVG Network
      html += '    <div class="pga-subcard">';
      html += '      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
      html += '        <strong>' + esc(t('شبكة Graph (اضغط على أي عقدة)', 'Interactive Graph (Click any node)')) + '</strong>';
      html += '        <span style="font-size:11.5px;color:var(--muted,#94a3b8);">MOVIE · HALL · SCHEDULE</span>';
      html += '      </div>';
      html += '      <div class="pga-svg-box">';

      var svg = '<svg viewBox="0 0 620 360" width="100%" style="max-height:360px;">';
      svg += '<text x="110" y="24" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="700">MOVIE</text>';
      svg += '<text x="310" y="24" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">HALL</text>';
      svg += '<text x="510" y="24" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">SCHEDULE</text>';

      GRAPH_DATA.edges.forEach(function (e) {
        if (graphState.relFilter !== 'ALL' && e.rel !== graphState.relFilter) return;
        var va = findVertexByKey(e.a);
        var vb = findVertexByKey(e.b);
        if (!va || !vb) return;
        var isTouch = (e.a === selV.key || e.b === selV.key);
        var col = REL_COLORS[e.rel] || '#94a3b8';
        var midX = (va.x + vb.x) / 2;
        var midY = (va.y + vb.y) / 2;
        var curveOffset = (e.rel === 'HAS_SCHEDULE') ? -24 : 0;
        svg += '<path d="M ' + va.x + ' ' + va.y + ' Q ' + midX + ' ' + (midY + curveOffset) + ' ' + vb.x + ' ' + vb.y + '" fill="none" stroke="' + col + '" stroke-width="' + (isTouch ? '3' : '1.4') + '" opacity="' + (isTouch ? '0.95' : '0.22') + '" />';
        if (isTouch) {
          svg += '<text x="' + midX + '" y="' + (midY + curveOffset - 4) + '" text-anchor="middle" fill="' + col + '" font-size="9.5" font-weight="700" font-family="Consolas,monospace">' + e.rel + '</text>';
        }
      });

      GRAPH_DATA.vertices.forEach(function (v) {
        var isSel = v.key === selV.key;
        var isNeighbor = Boolean(neighborKeys[v.key]);
        var badgeCol = v.type === 'MOVIE' ? '#38bdf8' : (v.type === 'HALL' ? '#fbbf24' : '#34d399');
        svg += '<g data-graph-node="' + esc(v.key) + '" style="cursor:pointer;" opacity="' + (isNeighbor ? '1' : '0.35') + '">';
        svg += '<rect x="' + (v.x - 66) + '" y="' + (v.y - 18) + '" width="132" height="36" rx="10" fill="' + (isSel ? '#1e293b' : '#0f172a') + '" stroke="' + badgeCol + '" stroke-width="' + (isSel ? '3' : '1.6') + '" />';
        svg += '<text x="' + v.x + '" y="' + (v.y - 2) + '" text-anchor="middle" fill="' + badgeCol + '" font-size="9.5" font-weight="700" font-family="Consolas,monospace">' + v.type + ' #' + v.id + '</text>';
        svg += '<text x="' + v.x + '" y="' + (v.y + 11) + '" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="600">' + esc(v.label) + '</text>';
        svg += '</g>';
      });
      svg += '</svg>';
      html += svg;
      html += '      </div>';
      html += '    </div>';

      // Live Adjacency List Table
      html += '    <div class="pga-subcard" style="overflow-x:auto;">';
      html += '      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
      html += '        <strong>' + esc(t('جدول قائمة الجوار (vertices[i].head → AdjNode*)', 'Live Adjacency List (vertices[i].head → AdjNode*)')) + '</strong>';
      html += '        <span class="pga-pill ok" dir="ltr">V=' + V + ', 2E=' + (E * 2) + ' nodes</span>';
      html += '      </div>';
      html += '      <table class="pga-table" dir="ltr">';
      html += '        <thead><tr><th>Vertex</th><th>AdjNode* Chain (head → ... → nullptr)</th></tr></thead>';
      html += '        <tbody>';
      GRAPH_DATA.vertices.forEach(function (v) {
        var adj = getAdjList(v.key).filter(function (item) {
          return graphState.relFilter === 'ALL' || item.rel === graphState.relFilter;
        });
        var isSel = v.key === selV.key;
        html += '<tr class="' + (isSel ? 'active-row' : '') + '" data-graph-row="' + esc(v.key) + '" style="cursor:pointer;">';
        html += '  <td style="white-space:nowrap;font-family:Consolas,monospace;"><strong>' + esc(v.type) + ' #' + v.id + '</strong><div style="font-size:11px;color:var(--muted,#94a3b8);">' + esc(v.label) + '</div></td>';
        html += '  <td style="font-family:Consolas,monospace;font-size:11.5px;">';
        if (!adj.length) {
          html += '<span style="color:var(--muted,#94a3b8);">nullptr</span>';
        } else {
          html += adj.map(function (item) {
            var dv = findVertexByKey(item.dest);
            var col = REL_COLORS[item.rel] || '#94a3b8';
            return '<span style="display:inline-block;margin:2px;padding:2px 6px;border-radius:6px;background:rgba(15,23,42,0.9);border:1px solid ' + col + ';color:' + col + ';">[' + esc(item.rel) + ' → ' + esc(dv.type) + ' #' + dv.id + ']</span>';
          }).join(' → ') + ' → <span style="color:var(--muted,#94a3b8);">nullptr</span>';
        }
        html += '  </td>';
        html += '</tr>';
      });
      html += '        </tbody>';
      html += '      </table>';
      html += '    </div>';
      html += '  </div>';

      // displayConnectionsFor output
      html += '  <div class="pga-log" dir="ltr">';
      html += '    <strong style="color:var(--accent,#38bdf8);">displayConnectionsFor(' + selV.id + ', "' + esc(selV.type) + '"):</strong><br>';
      selAdj.forEach(function (item) {
        var dv = findVertexByKey(item.dest);
        html += '&nbsp;&nbsp;--[' + esc(item.rel) + ']--&gt; ' + esc(dv.type) + ' #' + dv.id + ' (' + esc(dv.label) + ')<br>';
      });
      html += '  </div>';

      // Optional List vs Matrix comparison
      if (graphState.showMatrixCompare) {
        var matrixCells = V * V;
        var listCells = V + E * 2;
        var filledPct = Math.round(((E * 2) / matrixCells) * 100);
        html += '  <div class="pga-subcard">';
        html += '    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-bottom:8px;">';
        html += '      <strong>' + esc(t('مقارنة الذاكرة: Adjacency List vs Adjacency Matrix', 'Memory Comparison: Adjacency List vs Adjacency Matrix')) + '</strong>';
        html += '      <span class="pga-pill ok" dir="ltr">List: ' + listCells + ' units vs Matrix: ' + matrixCells + ' cells (' + filledPct + '% non-zero!)</span>';
        html += '    </div>';
        html += '    <div style="font-size:12.5px;color:var(--muted,#94a3b8);margin-bottom:8px;">';
        html += esc(t('لأقصى عدد عقد MAX_VERTICES = 100: المصفوفة تحتاج 10,000 خانة حتى لو كان لدينا 12 جدولاً فقط! قائمة الجوار تخزن فقط ' + listCells + ' وحدة.', 'At MAX_VERTICES = 100: Matrix allocates 10,000 cells even with just 12 schedules! Adjacency List stores only existing connections: O(V + E).'));
        html += '    </div>';
        html += '    <div style="overflow-x:auto;" dir="ltr">';
        html += '      <table class="pga-table" style="font-family:Consolas,monospace;font-size:11px;text-align:center;">';
        html += '        <thead><tr><th>Matrix[V][V]</th>' + GRAPH_DATA.vertices.map(function (v) { return '<th>' + v.type[0] + v.id + '</th>'; }).join('') + '</tr></thead><tbody>';
        GRAPH_DATA.vertices.forEach(function (vr) {
          html += '<tr><th>' + vr.type[0] + vr.id + '</th>';
          GRAPH_DATA.vertices.forEach(function (vc) {
            var connected = GRAPH_DATA.edges.some(function (e) {
              return (e.a === vr.key && e.b === vc.key) || (e.b === vr.key && e.a === vc.key);
            });
            html += '<td style="color:' + (connected ? '#34d399;font-weight:700;' : '#475569;') + '">' + (connected ? '1' : '0') + '</td>';
          });
          html += '</tr>';
        });
        html += '        </tbody></table>';
        html += '    </div>';
        html += '  </div>';
      }

      html += '</div>';

      html += renderCodeCard('src/Graph.cpp (addEdge & ~Graph)', [
        'bool Graph::addEdge(int id1, const std::string& type1,',
        '                    int id2, const std::string& type2, const std::string& relation) {',
        '    int idx1 = findVertexIndex(id1, type1);',
        '    int idx2 = findVertexIndex(id2, type2);',
        '    if (idx1 == -1 || idx2 == -1) return false;',
        '',
        '    AdjNode* node1 = new AdjNode(idx2, relation); // idx1 -> idx2',
        '    node1->next = vertices[idx1].head;',
        '    vertices[idx1].head = node1;',
        '',
        '    AdjNode* node2 = new AdjNode(idx1, relation); // bidirectional reverse edge',
        '    node2->next = vertices[idx2].head;',
        '    vertices[idx2].head = node2;',
        '    return true;',
        '}'
      ].join('\n'), [
        { tag: '3 Edge Types', ar: 'كل جدول يضيف SCREENED_IN (فيلم↔قاعة) و HAS_SCHEDULE (فيلم↔موعد) و HOSTS_SHOW (قاعة↔موعد).', en: 'Each schedule adds SCREENED_IN, HAS_SCHEDULE, and HOSTS_SHOW edges.' },
        { tag: 'Bidirectional', ar: 'إضافة عقدتين (node1 و node2) تمكّنك من البحث من ناحية الفيلم أو القاعة في O(degree).', en: 'Adding both directions allows lookup from Movie, Hall, or Schedule.' },
        { tag: '~Graph()', ar: 'يحذف كل قوائم AdjNode* لجميع العقد في المصفوفة الثابتة vertices[100].', en: 'Frees every AdjNode* chain across all vertices[0..vertexCount-1].' }
      ]);

      html += renderFooter('graph', 'إتقان الرسم البياني (Graph Adjacency List)', 'Mastered Graph Adjacency List');
      html += '</div>';

      container.innerHTML = html;

      container.querySelectorAll('[data-graph-node]').forEach(function (el) {
        el.addEventListener('click', function () {
          graphState.selectedKey = el.getAttribute('data-graph-node');
          draw();
        });
      });
      container.querySelectorAll('[data-graph-row]').forEach(function (el) {
        el.addEventListener('click', function () {
          graphState.selectedKey = el.getAttribute('data-graph-row');
          draw();
        });
      });
      container.querySelectorAll('[data-rel-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          graphState.relFilter = btn.getAttribute('data-rel-filter');
          draw();
        });
      });
      container.querySelector('#grMatrixBtn').addEventListener('click', function () {
        graphState.showMatrixCompare = !graphState.showMatrixCompare;
        draw();
      });

      wireUnderstandButton(container, 'graph', 'إتقان الرسم البياني (Graph Adjacency List)', 'Mastered Graph Adjacency List');
    }

    registerLangSync('graph', container, draw);
    draw();
  }

  /* ==========================================================================
   * PLAYGROUND 10: SearchSort, InputUtils & SampleData
   * ========================================================================== */
  var BASE_ARRAY_MOVIES = [
    { id: 105, title: 'Oppenheimer', genre: 'Drama', rating: 8.4 },
    { id: 101, title: 'Inception', genre: 'Sci-Fi', rating: 8.8 },
    { id: 108, title: 'The Matrix', genre: 'Sci-Fi', rating: 8.7 },
    { id: 103, title: 'Dark Knight', genre: 'Action', rating: 9.0 },
    { id: 107, title: 'Gladiator', genre: 'Action', rating: 8.5 },
    { id: 102, title: 'Interstellar', genre: 'Sci-Fi', rating: 8.7 },
    { id: 106, title: 'The Prestige', genre: 'Mystery', rating: 8.5 },
    { id: 104, title: 'Dune: Part Two', genre: 'Sci-Fi', rating: 8.6 }
  ];

  var SAMPLE_20_MOVIES = [
    [101, 'Inception', 'Sci-Fi', 148, 8.8],
    [102, 'Interstellar', 'Sci-Fi', 169, 8.7],
    [103, 'The Dark Knight', 'Action', 152, 9.0],
    [104, 'Dune: Part Two', 'Sci-Fi', 166, 8.6],
    [105, 'Oppenheimer', 'Drama', 180, 8.4],
    [106, 'The Prestige', 'Mystery', 130, 8.5],
    [107, 'Gladiator', 'Action', 155, 8.5],
    [108, 'The Matrix', 'Sci-Fi', 136, 8.7],
    [109, 'Parasite', 'Thriller', 132, 8.5],
    [110, 'Joker', 'Drama', 122, 8.4],
    [111, 'Avengers: Endgame', 'Action', 181, 8.4],
    [112, 'Spider-Verse', 'Animation', 140, 8.6],
    [113, 'The Godfather', 'Crime', 175, 9.2],
    [114, 'Pulp Fiction', 'Crime', 154, 8.9],
    [115, 'Forrest Gump', 'Drama', 142, 8.8],
    [116, 'Fight Club', 'Drama', 139, 8.8],
    [117, 'Shawshank', 'Drama', 142, 9.3],
    [118, 'Whiplash', 'Music', 106, 8.5],
    [119, 'Mad Max: Fury Road', 'Action', 120, 8.1],
    [120, 'Blade Runner 2049', 'Sci-Fi', 164, 8.0]
  ];

  function cloneArray(arr) {
    return arr.map(function (m) { return { id: m.id, title: m.title, genre: m.genre, rating: m.rating }; });
  }

  function isArraySortedById(arr) {
    for (var i = 1; i < arr.length; i++) {
      if (arr[i - 1].id > arr[i].id) return false;
    }
    return true;
  }

  function buildLinearFrames(arr, targetTitle) {
    var frames = [];
    var q = targetTitle.trim();
    for (var i = 0; i < arr.length; i++) {
      var match = arr[i].title.toLowerCase() === q.toLowerCase();
      frames.push({
        arr: cloneArray(arr),
        cur: i,
        foundIdx: match ? i : -1,
        msgAr: match
          ? ('i = ' + i + ': تطابق العنوان "' + arr[i].title + '"! (أرجع ' + i + ')')
          : ('i = ' + i + ': فحص "' + arr[i].title + '" != "' + q + '" → أكمل'),
        msgEn: match
          ? ('i = ' + i + ': Matched "' + arr[i].title + '"! Return index ' + i)
          : ('i = ' + i + ': Checked "' + arr[i].title + '" != "' + q + '" -> next')
      });
      if (match) return frames;
    }
    frames.push({
      arr: cloneArray(arr),
      cur: -1,
      foundIdx: -1,
      msgAr: 'انتهت المصفوفة بدون تطابق → أرجع -1 (O(n))',
      msgEn: 'Reached end of array without match -> return -1 (O(n))'
    });
    return frames;
  }

  function buildInsertionFrames(startArr) {
    var arr = cloneArray(startArr);
    var frames = [{
      arr: cloneArray(arr),
      sortedUpTo: 0,
      cur: 0,
      cmp: -1,
      msgAr: 'البداية: العنصر الأول (ID ' + arr[0].id + ') يعتبر مرتباً.',
      msgEn: 'Start: First element (ID ' + arr[0].id + ') is trivially sorted.'
    }];
    for (var i = 1; i < arr.length; i++) {
      var key = arr[i];
      var j = i - 1;
      frames.push({
        arr: cloneArray(arr),
        sortedUpTo: i - 1,
        cur: i,
        cmp: j,
        msgAr: 'i = ' + i + ': نختار key = ID ' + key.id + ' لإدراجه في مكانه الصحيح.',
        msgEn: 'i = ' + i + ': Pick key = ID ' + key.id + ' to insert into sorted prefix.'
      });
      while (j >= 0 && arr[j].id > key.id) {
        arr[j + 1] = arr[j];
        arr[j] = key;
        frames.push({
          arr: cloneArray(arr),
          sortedUpTo: i,
          cur: j,
          cmp: j + 1,
          msgAr: 'إزاحة: ' + arr[j + 1].id + ' > ' + key.id + ' ← نُزيح لليمين (--j)',
          msgEn: 'Shift: ' + arr[j + 1].id + ' > ' + key.id + ' -> shift right (--j)'
        });
        j--;
      }
      arr[j + 1] = key;
      frames.push({
        arr: cloneArray(arr),
        sortedUpTo: i,
        cur: j + 1,
        cmp: -1,
        msgAr: 'تم وضع key (' + key.id + ') في الموضع [' + (j + 1) + '].',
        msgEn: 'Placed key (' + key.id + ') at index [' + (j + 1) + '].'
      });
    }
    frames.push({
      arr: cloneArray(arr),
      sortedUpTo: arr.length - 1,
      cur: -1,
      cmp: -1,
      msgAr: 'اكتمل Insertion Sort! المصفوفة جاهزة الآن للبحث الثنائي Binary Search.',
      msgEn: 'Insertion Sort complete! Array is now sorted and ready for Binary Search.'
    });
    return frames;
  }

  function buildBinaryFrames(arr, targetId) {
    var frames = [];
    var left = 0;
    var right = arr.length - 1;
    while (left <= right) {
      var mid = left + Math.floor((right - left) / 2);
      var midId = arr[mid].id;
      if (midId === targetId) {
        frames.push({
          arr: cloneArray(arr),
          left: left, mid: mid, right: right, foundIdx: mid,
          msgAr: 'left=' + left + ', mid=' + mid + ', right=' + right + ': وجدنا ID ' + targetId + ' في [' + mid + ']!',
          msgEn: 'left=' + left + ', mid=' + mid + ', right=' + right + ': Found ID ' + targetId + ' at index ' + mid + '!'
        });
        return frames;
      } else if (midId < targetId) {
        frames.push({
          arr: cloneArray(arr),
          left: left, mid: mid, right: right, foundIdx: -1,
          msgAr: 'left=' + left + ', mid=' + mid + ' (ID ' + midId + ' < ' + targetId + '), right=' + right + ' → نبحث في النصف الأيمن (left = mid + 1)',
          msgEn: 'left=' + left + ', mid=' + mid + ' (ID ' + midId + ' < ' + targetId + '), right=' + right + ' -> search right half (left = mid + 1)'
        });
        left = mid + 1;
      } else {
        frames.push({
          arr: cloneArray(arr),
          left: left, mid: mid, right: right, foundIdx: -1,
          msgAr: 'left=' + left + ', mid=' + mid + ' (ID ' + midId + ' > ' + targetId + '), right=' + right + ' → نبحث في النصف الأيسر (right = mid - 1)',
          msgEn: 'left=' + left + ', mid=' + mid + ' (ID ' + midId + ' > ' + targetId + '), right=' + right + ' -> search left half (right = mid - 1)'
        });
        right = mid - 1;
      }
    }
    frames.push({
      arr: cloneArray(arr),
      left: left, mid: -1, right: right, foundIdx: -1,
      msgAr: 'left (' + left + ') > right (' + right + ') → ID ' + targetId + ' غير موجود (-1)',
      msgEn: 'left (' + left + ') > right (' + right + ') -> ID ' + targetId + ' not found (-1)'
    });
    return frames;
  }

  function simulateCinInput(rawInput, minVal, maxVal) {
    var s = String(rawInput == null ? '' : rawInput);
    var trimmed = s.replace(/^\s+/, '');
    if (!trimmed.length) {
      return {
        status: 'FAILBIT',
        streamState: 'eof / empty',
        peekChar: 'EOF',
        action: 'cin.clear() + cin.ignore(max, "\\n")',
        msgAr: 'إدخال فارغ: يظل في حلقة while(true) بأمان بدون تعطل.',
        msgEn: 'Empty input: safely stays in while(true) loop without crashing.'
      };
    }
    var m = trimmed.match(/^([+-]?\d+)(.*)$/);
    if (!m) {
      return {
        status: 'FAILBIT',
        streamState: 'std::cin.fail() == true',
        peekChar: "'" + trimmed[0] + "'",
        action: 'clearInputBuffer(): std::cin.clear(); std::cin.ignore(max, "\\n");',
        msgAr: 'فشل std::cin >> value لأن "' + s + '" نص غير رقمي! لولا cin.clear() + cin.ignore() لدخل البرنامج في Infinite Loop. دالة InputUtils تمسح علم الخطأ وتفرغ الباقي وتعيد الطلب.',
        msgEn: 'std::cin >> value FAILED on non-numeric "' + s + '"! Without cin.clear() + cin.ignore(), the menu would infinite-loop. InputUtils resets failbit, flushes buffer up to \\n, and re-prompts.'
      };
    }
    var val = parseInt(m[1], 10);
    var rest = m[2];
    if (rest && rest.length > 0) {
      return {
        status: 'PEEK_REJECT',
        streamState: 'cin >> value read ' + val + ', peek() saw "' + rest[0] + '"',
        peekChar: "'" + rest[0] + "' (not \\n)",
        action: 'clearInputBuffer(): flush trailing "' + rest + '"',
        msgAr: 'فحص std::cin.peek() اكتشف أحرفاً زائدة "' + rest + '" بعد الرقم ' + val + ' (مثل 12abc)! يتم تفريغ السطر ورفضه.',
        msgEn: 'std::cin.peek() caught trailing characters "' + rest + '" after ' + val + ' (like 12abc)! Buffer flushed and rejected.'
      };
    }
    if (val < minVal || val > maxVal) {
      return {
        status: 'OUT_OF_RANGE',
        streamState: 'good(), value = ' + val + ' outside [' + minVal + '..' + maxVal + ']',
        peekChar: "'\\n'",
        action: 'std::cin.ignore(...) then print Out of range',
        msgAr: 'الرقم ' + val + ' صحيح الصيغة لكنه خارج النطاق المسموح (' + minVal + ' - ' + maxVal + '). يطبع رسالة واضحة ويعيد الطلب بدون تعطل.',
        msgEn: 'Integer ' + val + ' parsed cleanly, but is outside [' + minVal + ' - ' + maxVal + ']. Prints range error and re-prompts safely.'
      };
    }
    return {
      status: 'ACCEPTED',
      streamState: 'good(), returned ' + val,
      peekChar: "'\\n'",
      action: 'return ' + val + ';',
      msgAr: 'إدخال صحيح! تم قبول الرقم ' + val + ' وتنظيف نهاية السطر بأمان.',
      msgEn: 'Valid input! Returned ' + val + ' after flushing newline cleanly.'
    };
  }

  var ssState = {
    subTab: 'algo', // 'algo' | 'cin' | 'sample'
    algoMode: 'insertion', // 'linear' | 'insertion' | 'binary'
    arr: cloneArray(BASE_ARRAY_MOVIES),
    frames: [],
    stepIdx: 0,
    titleQuery: 'Gladiator',
    idQuery: 106,
    cinInput: 'abc',
    sampleFilter: ''
  };

  function ensureFrames() {
    if (!ssState.frames.length) {
      if (ssState.algoMode === 'linear') ssState.frames = buildLinearFrames(ssState.arr, ssState.titleQuery);
      else if (ssState.algoMode === 'insertion') ssState.frames = buildInsertionFrames(ssState.arr);
      else ssState.frames = buildBinaryFrames(ssState.arr, ssState.idQuery);
      ssState.stepIdx = 0;
    }
  }
  ensureFrames();

  function renderSearchSortPlayground(container) {
    injectStyles();
    var autoTimer = null;

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function draw() {
      ensureFrames();
      var frame = ssState.frames[Math.min(ssState.stepIdx, ssState.frames.length - 1)] || { arr: ssState.arr };
      var displayArr = frame.arr || ssState.arr;
      var sortedNow = isArraySortedById(ssState.arr);

      var html = '<div class="pga-wrap">';
      html += renderHeaderAndWhy({
        pgId: 'search-sort-input',
        ownerId: 'abdullah',
        titleAr: 'البحث والترتيب، حماية الإدخال وبيانات البداية',
        titleEn: 'Search & Sort, std::cin Crash Guard & SampleData',
        ownerName: 'Abdullah, Ahmed Sameh & Amr',
        file: 'src/SearchSort.cpp, src/InputUtils.cpp & src/SampleData.cpp',
        dsTag: 'Linear O(n) | Insertion O(n²) | Binary O(log n) | InputUtils',
        complexity: 'Linear O(n) / Sort O(n²) / Binary O(log n)',
        whyAr: 'الأفلام غير مرتبة حسب العنوان لذلك نستخدم Linear Search O(n) للبحث بالاسم، ونستخدم Insertion Sort O(n²) لترتيبها حسب ID حتى يعمل Binary Search في O(log n) باستخدام left + (right - left)/2 لمنع overflow. كما تحمي InputUtils البرنامج من تعطل std::cin عند إدخال حروف مثل "abc"، وتحمل SampleData 20 فيلماً تلقائياً.',
        whyEn: 'Movie titles are unsorted, so Linear Search (O(n)) scans by title. Insertion Sort (O(n²)) orders records by ID so Binary Search runs in O(log n) using left + (right - left)/2 to avoid overflow. InputUtils guards std::cin against "abc" crashes, and SampleData preloads 20 movies + 4 halls + 12 schedules + 6 tickets.'
      });

      // Sub-tabs
      html += '<div class="pga-tabs">';
      html += '  <button type="button" class="pga-btn ' + (ssState.subTab === 'algo' ? 'active' : '') + '" data-ss-tab="algo">' + esc(t('1. خوارزميات البحث والترتيب (SearchSort.cpp)', '1. Search & Sort Animator (SearchSort.cpp)')) + '</button>';
      html += '  <button type="button" class="pga-btn ' + (ssState.subTab === 'cin' ? 'active' : '') + '" data-ss-tab="cin">' + esc(t('2. مختبر تعطل std::cin (InputUtils.cpp)', '2. std::cin Crash Tester (InputUtils.cpp)')) + '</button>';
      html += '  <button type="button" class="pga-btn ' + (ssState.subTab === 'sample' ? 'active' : '') + '" data-ss-tab="sample">' + esc(t('3. ملخص 20 فيلماً (SampleData.cpp)', '3. SampleData 20-Record Summary')) + '</button>';
      html += '</div>';

      if (ssState.subTab === 'algo') {
        html += '<div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
        html += '  <div class="pga-controls">';
        html += '    <button type="button" class="pga-btn ' + (ssState.algoMode === 'linear' ? 'active' : '') + '" data-algo-mode="linear">' + esc(t('Linear Search (بالعنوان)', 'Linear Search (Title)')) + '</button>';
        html += '    <button type="button" class="pga-btn ' + (ssState.algoMode === 'insertion' ? 'active' : '') + '" data-algo-mode="insertion">' + esc(t('Insertion Sort (ترتيب ID)', 'Insertion Sort (by ID)')) + '</button>';
        html += '    <button type="button" class="pga-btn ' + (ssState.algoMode === 'binary' ? 'active' : '') + '" data-algo-mode="binary">' + esc(t('Binary Search (left/mid/right)', 'Binary Search (ID)')) + '</button>';
        html += '    <button type="button" id="ssShuffleBtn" class="pga-btn warn">' + esc(t('بعثرة المصفوفة (Shuffle)', 'Shuffle Array')) + '</button>';
        html += '  </div>';

        // Mode inputs
        html += '  <div class="pga-controls">';
        if (ssState.algoMode === 'linear') {
          html += '    <input type="text" id="ssTitleInput" class="pga-input" value="' + esc(ssState.titleQuery) + '" placeholder="Title e.g. Gladiator" />';
          html += '    <button type="button" id="ssRunModeBtn" class="pga-btn primary">' + esc(t('تجهيز الخطوات', 'Prepare Steps')) + '</button>';
        } else if (ssState.algoMode === 'binary') {
          html += '    <input type="number" id="ssIdInput" class="pga-input" value="' + esc(ssState.idQuery) + '" placeholder="Target ID e.g. 106" />';
          html += '    <button type="button" id="ssRunModeBtn" class="pga-btn primary">' + esc(t('تجهيز Binary Search', 'Prepare Binary Search')) + '</button>';
          if (!sortedNow) {
            html += '    <span class="pga-pill bad">' + esc(t('تحذير: المصفوفة غير مرتبة! شغّل Insertion Sort أولاً', 'Warning: Unsorted array! Sort first for valid Binary Search')) + '</span>';
            html += '    <button type="button" id="ssQuickSortBtn" class="pga-btn success">' + esc(t('ترتيب فوري بـ Insertion Sort', 'Sort via Insertion Sort')) + '</button>';
          }
        } else {
          html += '    <button type="button" id="ssApplySortBtn" class="pga-btn success">' + esc(t('تطبيق الترتيب على المصفوفة', 'Commit Sorted Array')) + '</button>';
        }
        html += '  </div>';

        // Step controls
        html += '  <div class="pga-controls">';
        html += '    <button type="button" id="ssPrevBtn" class="pga-btn"' + (ssState.stepIdx <= 0 ? ' disabled' : '') + '>' + esc(t('الخطوة السابقة', 'Prev Step')) + '</button>';
        html += '    <button type="button" id="ssNextBtn" class="pga-btn primary"' + (ssState.stepIdx >= ssState.frames.length - 1 ? ' disabled' : '') + '>' + esc(t('الخطوة التالية', 'Next Step')) + '</button>';
        html += '    <button type="button" id="ssPlayBtn" class="pga-btn">' + esc(t('تشغيل تلقائي ▶', 'Auto-Play ▶')) + '</button>';
        html += '    <button type="button" id="ssResetStepBtn" class="pga-btn">' + esc(t('من البداية', 'Restart')) + '</button>';
        html += '    <span class="pga-pill">' + esc(t('الخطوة: ', 'Step: ')) + (ssState.stepIdx + 1) + ' / ' + ssState.frames.length + '</span>';
        html += '  </div>';

        // Array visualization
        html += '  <div class="pga-arr">';
        displayArr.forEach(function (m, idx) {
          var cls = 'pga-cell';
          var tags = [];
          if (ssState.algoMode === 'linear') {
            if (frame.foundIdx === idx) cls += ' found';
            else if (frame.cur === idx) cls += ' cur';
            if (frame.cur === idx) tags.push('i=' + idx);
          } else if (ssState.algoMode === 'insertion') {
            if (frame.sortedUpTo != null && idx <= frame.sortedUpTo) cls += ' sorted';
            if (frame.cur === idx) { cls += ' cur'; tags.push('key'); }
            else if (frame.cmp === idx) { cls += ' cmp'; tags.push('shift'); }
          } else {
            if (frame.foundIdx === idx) cls += ' found';
            else if (frame.mid === idx) cls += ' cur';
            else if (frame.left != null && (idx < frame.left || idx > frame.right)) cls += ' dim';
            if (frame.left === idx) tags.push('L');
            if (frame.mid === idx) tags.push('M');
            if (frame.right === idx) tags.push('R');
          }
          html += '<div class="' + cls + '">';
          html += '  <div style="font-size:10px;color:var(--muted,#94a3b8);">[' + idx + ']</div>';
          html += '  <div style="font-weight:700;font-size:14px;color:var(--accent,#38bdf8);">#' + m.id + '</div>';
          html += '  <div style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:84px;">' + esc(m.title) + '</div>';
          if (tags.length) {
            html += '  <div style="margin-top:3px;"><span class="pga-pill warn" style="padding:1px 6px;font-size:10px;">' + esc(tags.join(' ')) + '</span></div>';
          }
          html += '</div>';
        });
        html += '  </div>';

        html += '  <div class="pga-log">' + esc(t(frame.msgAr || '', frame.msgEn || '')) + '</div>';
        html += '</div>';

        html += renderCodeCard('src/SearchSort.cpp', [
          'int linearSearchByTitle(const Movie* movies, int count, const std::string& title) {',
          '    for (int i = 0; i < count; ++i)',
          '        if (movies[i].title == title) return i;',
          '    return -1;',
          '}',
          'void sortMoviesById(Movie* movies, int count) { // Insertion Sort',
          '    for (int i = 1; i < count; ++i) {',
          '        Movie key = movies[i]; int j = i - 1;',
          '        while (j >= 0 && movies[j].id > key.id) { movies[j + 1] = movies[j]; --j; }',
          '        movies[j + 1] = key;',
          '    }',
          '}',
          'int binarySearchById(const Movie* movies, int count, int targetId) {',
          '    int left = 0, right = count - 1;',
          '    while (left <= right) {',
          '        int mid = left + (right - left) / 2; // prevents (left+right) overflow',
          '        if (movies[mid].id == targetId) return mid;',
          '        else if (movies[mid].id < targetId) left = mid + 1;',
          '        else right = mid - 1;',
          '    }',
          '    return -1;',
          '}'
        ].join('\n'), [
          { tag: 'left + (right-left)/2', ar: 'يمنع overflow عند الأعداد الكبيرة بدلاً من (left + right)/2.', en: 'Prevents integer overflow compared to (left + right)/2.' },
          { tag: 'Insertion Sort', ar: 'O(n²) في المتوسط، وممتاز جداً عندما تكون المصفوفة شبه مرتبة O(n).', en: 'O(n²) worst case, nearly O(n) when almost sorted.' }
        ]);
      } else if (ssState.subTab === 'cin') {
        var res = simulateCinInput(ssState.cinInput, 1, 15);
        html += '<div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
        html += '  <div class="pga-controls">';
        html += '    <span style="font-weight:700;font-size:13px;">readInt("Menu Choice", 1, 15):</span>';
        html += '    <input type="text" id="cinTestInput" class="pga-input" value="' + esc(ssState.cinInput) + '" placeholder="Try: abc, 99, 12abc, 7" />';
        html += '    <button type="button" id="cinRunBtn" class="pga-btn primary">' + esc(t('اختبر الإدخال', 'Test std::cin')) + '</button>';
        html += '    <button type="button" class="pga-btn danger" data-cin-preset="abc">\'abc\'</button>';
        html += '    <button type="button" class="pga-btn warn" data-cin-preset="99">\'99\'</button>';
        html += '    <button type="button" class="pga-btn warn" data-cin-preset="12abc">\'12abc\'</button>';
        html += '    <button type="button" class="pga-btn success" data-cin-preset="7">\'7\'</button>';
        html += '  </div>';

        html += '  <div class="pga-grid2">';
        html += '    <div class="pga-subcard">';
        html += '      <div style="margin-bottom:6px;font-weight:700;color:var(--danger,#f87171);">' + esc(t('بدون InputUtils (كود عادي غير محمي)', 'Without InputUtils (Unprotected cin >> val)')) + '</div>';
        html += '      <div class="pga-log" dir="ltr">';
        if (res.status === 'FAILBIT') {
          html += '<span style="color:#f87171;">CRASH / INFINITE LOOP!</span><br>std::cin failbit stays TRUE forever; "' + esc(ssState.cinInput) + '" remains stuck in buffer!';
        } else if (res.status === 'PEEK_REJECT') {
          html += '<span style="color:#fbbf24;">BUG!</span><br>cin reads 12 and leaves "abc" in buffer to corrupt the NEXT prompt!';
        } else if (res.status === 'OUT_OF_RANGE') {
          html += '<span style="color:#fbbf24;">OUT OF BOUNDS!</span><br>Accepted 99 for a 1–15 menu → invalid switch case!';
        } else {
          html += '<span style="color:#34d399;">OK for "7"</span>, but any typo like "abc" would break the loop.';
        }
        html += '      </div>';
        html += '    </div>';

        html += '    <div class="pga-subcard">';
        html += '      <div style="margin-bottom:6px;font-weight:700;color:var(--success,#34d399);">' + esc(t('مع InputUtils (Rule 5 Safe Guard)', 'With InputUtils (cin.clear + cin.ignore + peek)')) + '</div>';
        html += '      <div style="font-size:12.5px;margin-bottom:6px;" dir="ltr">';
        html += '        <span class="pga-pill ' + (res.status === 'ACCEPTED' ? 'ok' : 'warn') + '">' + esc(res.status) + '</span> ';
        html += '        <code>' + esc(res.streamState) + '</code>';
        html += '      </div>';
        html += '      <div style="font-size:12px;color:var(--accent,#38bdf8);margin-bottom:6px;" dir="ltr">Action: <code>' + esc(res.action) + '</code></div>';
        html += '      <div class="pga-log">' + esc(t(res.msgAr, res.msgEn)) + '</div>';
        html += '    </div>';
        html += '  </div>';
        html += '</div>';

        html += renderCodeCard('src/InputUtils.cpp (clearInputBuffer & readInt)', [
          'static void clearInputBuffer() {',
          '    std::cin.clear(); // Reset failbit / eofbit flags',
          '    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), \'\\n\');',
          '}',
          '',
          'if (std::cin >> value) {',
          '    char nextChar = static_cast<char>(std::cin.peek());',
          '    if (nextChar == \'\\n\' || nextChar == \'\\r\' || nextChar == EOF) {',
          '        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), \'\\n\');',
          '        if (minVal > maxVal || (value >= minVal && value <= maxVal)) return value;',
          '        std::cout << "Out of range...\\n";',
          '    } else { clearInputBuffer(); std::cout << "Invalid input...\\n"; }',
          '} else { clearInputBuffer(); std::cout << "Invalid input...\\n"; }'
        ].join('\n'), [
          { tag: 'cin.clear()', ar: 'يزيل حالة الخطأ failbit بعد فشل قراءة نص مثل "abc" كرقم.', en: 'Clears std::cin error flags after non-numeric input like "abc".' },
          { tag: 'cin.ignore(..., \\n)', ar: 'يمسح باقي السطر الفاسد من الـ buffer حتى لا يتكرر الخطأ.', en: 'Discards leftover bad characters up to newline.' },
          { tag: 'cin.peek()', ar: 'يرفض الإدخال المختلط مثل "12abc" قبل قبوله كرقم 12.', en: 'Rejects mixed tokens like "12abc" before returning.' }
        ]);
      } else {
        var q = ssState.sampleFilter.trim().toLowerCase();
        var filtered = SAMPLE_20_MOVIES.filter(function (row) {
          return !q || String(row[0]).includes(q) || row[1].toLowerCase().includes(q) || row[2].toLowerCase().includes(q);
        });
        html += '<div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
        html += '  <div class="pga-controls">';
        html += '    <span class="pga-pill ok">20 Movies (101–120)</span>';
        html += '    <span class="pga-pill">4 Halls (Hall A–D)</span>';
        html += '    <span class="pga-pill">12 Schedules (201–212)</span>';
        html += '    <span class="pga-pill warn">6 Tickets (5001–5006)</span>';
        html += '    <input type="search" id="sdFilterInput" class="pga-input" value="' + esc(ssState.sampleFilter) + '" placeholder="' + esc(t('بحث في الـ 20 فيلماً...', 'Filter 20 sample movies...')) + '" />';
        html += '  </div>';
        html += '  <div style="max-height:280px;overflow:auto;" class="pga-subcard">';
        html += '    <table class="pga-table"><thead><tr><th>ID</th><th>Title</th><th>Genre</th><th>Mins</th><th>Rating</th><th>Loaded Into</th></tr></thead><tbody>';
        filtered.forEach(function (r) {
          html += '<tr><td dir="ltr"><strong>' + r[0] + '</strong></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td><td dir="ltr" style="font-size:11px;color:var(--accent,#38bdf8);">SLL + AVL + Graph</td></tr>';
        });
        html += '    </tbody></table>';
        html += '  </div>';
        html += '</div>';

        html += renderCodeCard('src/SampleData.cpp (loadAllSampleData)', [
          'for (int i = 0; i < 20; ++i) {',
          '    Movie m(seeds[i].id, seeds[i].title, seeds[i].genre, seeds[i].durationMins, seeds[i].rating);',
          '    movieList.insertMovie(m);                   // SinglyLinkedList',
          '    movieIndex.insert(m);                       // AVLTree (O(log n))',
          '    cinemaGraph.addVertex(m.id, "MOVIE", ...);  // Graph',
          '}'
        ].join('\n'), [
          { tag: 'Rule 7 (20+ Records)', ar: 'يحمل 20 فيلماً و4 قاعات و12 جدولاً و6 تذاكر فور بدء التشغيل في جميع الهياكل.', en: 'Preloads 20 movies, 4 halls, 12 schedules, and 6 tickets at startup across all DSs.' }
        ]);
      }

      html += renderFooter('search-sort-input', 'إتقان البحث والترتيب وحماية الإدخال', 'Mastered SearchSort, InputUtils & SampleData');
      html += '</div>';

      container.innerHTML = html;

      container.querySelectorAll('[data-ss-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stopAuto();
          ssState.subTab = btn.getAttribute('data-ss-tab');
          draw();
        });
      });

      if (ssState.subTab === 'algo') {
        container.querySelectorAll('[data-algo-mode]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            stopAuto();
            ssState.algoMode = btn.getAttribute('data-algo-mode');
            ssState.frames = [];
            ensureFrames();
            draw();
          });
        });

        container.querySelector('#ssShuffleBtn').addEventListener('click', function () {
          stopAuto();
          for (var i = ssState.arr.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = ssState.arr[i];
            ssState.arr[i] = ssState.arr[j];
            ssState.arr[j] = tmp;
          }
          ssState.frames = [];
          ensureFrames();
          draw();
        });

        var runBtn = container.querySelector('#ssRunModeBtn');
        if (runBtn) {
          runBtn.addEventListener('click', function () {
            stopAuto();
            var ti = container.querySelector('#ssTitleInput');
            var ii = container.querySelector('#ssIdInput');
            if (ti) ssState.titleQuery = ti.value;
            if (ii) ssState.idQuery = parseInt(ii.value, 10) || 106;
            ssState.frames = [];
            ensureFrames();
            draw();
          });
        }

        var quickSortBtn = container.querySelector('#ssQuickSortBtn');
        if (quickSortBtn) {
          quickSortBtn.addEventListener('click', function () {
            stopAuto();
            ssState.arr.sort(function (a, b) { return a.id - b.id; });
            ssState.frames = [];
            ensureFrames();
            draw();
          });
        }

        var applySortBtn = container.querySelector('#ssApplySortBtn');
        if (applySortBtn) {
          applySortBtn.addEventListener('click', function () {
            stopAuto();
            ssState.arr.sort(function (a, b) { return a.id - b.id; });
            ssState.frames = [];
            ensureFrames();
            ssState.stepIdx = ssState.frames.length - 1;
            draw();
          });
        }

        container.querySelector('#ssPrevBtn').addEventListener('click', function () {
          stopAuto();
          if (ssState.stepIdx > 0) { ssState.stepIdx--; draw(); }
        });
        container.querySelector('#ssNextBtn').addEventListener('click', function () {
          stopAuto();
          if (ssState.stepIdx < ssState.frames.length - 1) { ssState.stepIdx++; draw(); }
        });
        container.querySelector('#ssResetStepBtn').addEventListener('click', function () {
          stopAuto();
          ssState.stepIdx = 0;
          draw();
        });
        container.querySelector('#ssPlayBtn').addEventListener('click', function () {
          if (autoTimer) { stopAuto(); return; }
          if (ssState.stepIdx >= ssState.frames.length - 1) ssState.stepIdx = 0;
          autoTimer = setInterval(function () {
            if (!container.isConnected) { stopAuto(); return; }
            if (ssState.stepIdx < ssState.frames.length - 1) {
              ssState.stepIdx++;
              draw();
            } else {
              stopAuto();
            }
          }, 650);
        });
      } else if (ssState.subTab === 'cin') {
        var cinIn = container.querySelector('#cinTestInput');
        container.querySelector('#cinRunBtn').addEventListener('click', function () {
          ssState.cinInput = cinIn.value;
          draw();
        });
        container.querySelectorAll('[data-cin-preset]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            ssState.cinInput = btn.getAttribute('data-cin-preset');
            draw();
          });
        });
      } else {
        var sdIn = container.querySelector('#sdFilterInput');
        sdIn.addEventListener('input', function () {
          ssState.sampleFilter = sdIn.value;
          draw();
          var again = container.querySelector('#sdFilterInput');
          if (again) {
            again.focus();
            again.setSelectionRange(again.value.length, again.value.length);
          }
        });
      }

      wireUnderstandButton(container, 'search-sort-input', 'إتقان البحث والترتيب وحماية الإدخال', 'Mastered SearchSort, InputUtils & SampleData');
    }

    registerLangSync('search-sort-input', container, draw);
    draw();
  }

  /* ==========================================================================
   * REGISTER PLAYGROUNDS 7..10
   * ========================================================================== */
  app.registerPlayground({
    id: 'avl',
    order: 7,
    ownerId: 'ali',
    ownerName: 'Ali Ebrahim DS',
    file: 'include/AVLTree.h & src/AVLTree.cpp',
    titleAr: '7. شجرة AVL المتوازنة',
    titleEn: '7. AVL Tree (ID Index)',
    dsTag: 'AVL Tree',
    complexity: 'O(log n)',
    render: renderAVLPlayground
  });

  app.registerPlayground({
    id: 'hashtable',
    order: 8,
    ownerId: 'ali',
    ownerName: 'Ali Ebrahim DS',
    file: 'include/HashTable.h & src/HashTable.cpp',
    titleAr: '8. جدول التجزئة (Hash Table)',
    titleEn: '8. Hash Table (Tickets)',
    dsTag: 'Hash Table (31)',
    complexity: 'O(1) avg',
    render: renderHashPlayground
  });

  app.registerPlayground({
    id: 'graph',
    order: 9,
    ownerId: 'kareem',
    ownerName: 'Kareem',
    file: 'include/Graph.h & src/Graph.cpp',
    titleAr: '9. الرسم البياني للعلاقات (Graph)',
    titleEn: '9. Cinema Graph (Adj List)',
    dsTag: 'Graph (Adj List)',
    complexity: 'O(V + E)',
    render: renderGraphPlayground
  });

  app.registerPlayground({
    id: 'search-sort-input',
    order: 10,
    ownerId: 'abdullah',
    ownerName: 'Abdullah, Ahmed Sameh & Amr',
    file: 'SearchSort.cpp, InputUtils.cpp & SampleData.cpp',
    titleAr: '10. البحث والترتيب + InputUtils',
    titleEn: '10. Search, Sort & Input Guard',
    dsTag: 'Algorithms & Utils',
    complexity: 'O(n) / O(n²) / O(log n)',
    render: renderSearchSortPlayground
  });
})();
