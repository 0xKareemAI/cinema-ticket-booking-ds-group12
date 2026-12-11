/* ============================================================================
 * Group 12 — Cinema DS Quest: Advanced Playgrounds (7..10)
 * Bright Light-Theme Colorful Tactile Game UI + 2-Column Stage/Panel Layout
 * Owner: advanced-builder (Playgrounds 7, 8, 9, 10)
 * Pure Vanilla JS + Inline SVG (Zero external CDNs)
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
        return parsed.badges.indexOf(pgId) !== -1;
      }
    } catch (e) {
      // ignore storage errors
    }
    return false;
  }

  var understoodLocal = {};
  var sideTabState = {
    avl: 'why',
    hashtable: 'why',
    graph: 'why',
    'search-sort-input': 'why'
  };

  function injectStyles() {
    if (document.getElementById('pg-advanced-styles')) return;
    var style = document.createElement('style');
    style.id = 'pg-advanced-styles';
    style.textContent = [
      '.pga-wrap{display:flex;flex-direction:column;gap:14px;color:#0F172A;}',
      '.pga-2col{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(300px,1fr);gap:16px;align-items:start;}',
      '@media (max-width:980px){.pga-2col{grid-template-columns:1fr;}}',
      '.pga-card{background:#FFFFFF;border:2px solid #E2E8F0;border-radius:18px;padding:16px;box-shadow:0 4px 14px rgba(15,23,42,0.05);}',
      '.pga-subcard{background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:14px;padding:12px;}',
      '.pga-header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-bottom:12px;border-bottom:2px solid #F1F5F9;}',
      '.pga-title{margin:0;font-size:1.18rem;font-weight:800;color:#0F172A;}',
      '.pga-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;}',
      '.pga-pill{display:inline-flex;align-items:center;gap:5px;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700;background:#EFF6FF;color:#0284C7;border:1.5px solid #BAE6FD;}',
      '.pga-pill.ok{background:#ECFDF5;color:#15803D;border-color:#86EFAC;}',
      '.pga-pill.warn{background:#FFFBEB;color:#B45309;border-color:#FDE68A;}',
      '.pga-pill.bad{background:#FFF1F2;color:#BE123C;border-color:#FECDD3;}',
      '.pga-pill.violet{background:#F5F3FF;color:#6D28D9;border-color:#DDD6FE;}',
      '.pga-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;}',
      '.pga-input{background:#FFFFFF;color:#0F172A;border:2px solid #CBD5E1;border-radius:12px;padding:7px 11px;font-size:13px;font-weight:600;min-width:110px;outline:none;transition:border-color .15s;}',
      '.pga-input:focus{border-color:#0EA5E9;}',
      '.pga-btn{background:#FFFFFF;color:#0F172A;border:2px solid #CBD5E1;border-bottom:4px solid #94A3B8;border-radius:14px;padding:7px 13px;font-size:13px;font-weight:700;cursor:pointer;transition:transform .08s,border-color .15s,background .15s;}',
      '.pga-btn:hover{background:#F8FAFC;border-color:#0EA5E9;}',
      '.pga-btn:active{transform:translateY(3px);border-bottom-width:1px;}',
      '.pga-btn.primary{background:#0EA5E9;color:#FFFFFF;border-color:#0284C7;border-bottom-color:#0369A1;}',
      '.pga-btn.primary:hover{background:#0284C7;}',
      '.pga-btn.success{background:#22C55E;color:#FFFFFF;border-color:#16A34A;border-bottom-color:#15803D;}',
      '.pga-btn.success:hover{background:#16A34A;}',
      '.pga-btn.warn{background:#F59E0B;color:#FFFFFF;border-color:#D97706;border-bottom-color:#B45309;}',
      '.pga-btn.warn:hover{background:#D97706;}',
      '.pga-btn.violet{background:#8B5CF6;color:#FFFFFF;border-color:#7C3AED;border-bottom-color:#6D28D9;}',
      '.pga-btn.danger{background:#FFF1F2;color:#BE123C;border-color:#FDA4AF;border-bottom-color:#E11D48;}',
      '.pga-btn.active{background:#0EA5E9;color:#FFFFFF;border-color:#0284C7;border-bottom-color:#0369A1;}',
      '.pga-btn:disabled{opacity:0.55;cursor:not-allowed;transform:none;}',
      '.pga-grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;}',
      '.pga-svg-box{background:#F8FAFC;border:2px solid #E2E8F0;border-radius:14px;padding:8px;overflow:auto;direction:ltr;}',
      '.pga-log{background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.55;color:#0F172A;max-height:175px;overflow-y:auto;}',
      '.pga-side-tabs{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px;}',
      '.pga-why{border-inline-start:5px solid #0EA5E9;background:linear-gradient(135deg,#EFF6FF,#F8FAFC);border-radius:12px;padding:12px 14px;}',
      '.pga-why h4{margin:0 0 6px;font-size:0.98rem;color:#0369A1;}',
      '.pga-why p{margin:0;font-size:0.92rem;line-height:1.65;color:#334155;}',
      '.pga-code-wrap{background:#F8FAFC;border:2px solid #E2E8F0;border-radius:14px;overflow:hidden;direction:ltr;text-align:left;}',
      '.pga-code-head{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:#EFF6FF;border-bottom:1.5px solid #BAE6FD;font-family:Consolas,monospace;font-size:12px;font-weight:700;color:#0369A1;}',
      '.pga-code-pre{margin:0;padding:12px;font-family:Consolas,"Courier New",monospace;font-size:12px;line-height:1.52;overflow-x:auto;color:#0F172A;background:#F8FAFC;}',
      '.pga-code-ann{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-top:1.5px solid #E2E8F0;background:#FFFFFF;font-size:12px;color:#334155;}',
      '.pga-footer{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-top:12px;margin-top:12px;border-top:2px solid #F1F5F9;}',
      '.pga-buckets{display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:8px;direction:ltr;}',
      '.pga-bucket{background:#FFFFFF;border:1.5px solid #E2E8F0;border-radius:12px;padding:7px;font-size:12px;transition:border-color .15s,box-shadow .15s;}',
      '.pga-bucket.occupied{background:#F5F3FF;border-color:#A78BFA;}',
      '.pga-bucket.hit{background:#ECFDF5;border-color:#22C55E;box-shadow:0 0 0 3px rgba(34,197,94,0.18);}',
      '.pga-bucket.collision{background:#FFFBEB;border-color:#F59E0B;box-shadow:0 0 0 3px rgba(245,158,11,0.20);}',
      '.pga-chain{display:flex;flex-direction:column;gap:4px;margin-top:5px;}',
      '.pga-hnode{background:#FFFFFF;border:1.5px solid #8B5CF6;color:#4C1D95;border-radius:8px;padding:4px 6px;font-family:Consolas,monospace;font-size:11px;font-weight:700;display:flex;justify-content:space-between;align-items:center;}',
      '.pga-bucket.collision .pga-hnode{border-color:#F59E0B;color:#92400E;background:#FEF3C7;}',
      '.pga-hnode.found{background:#DCFCE7 !important;border-color:#16A34A !important;color:#14532D !important;}',
      '.pga-table{width:100%;border-collapse:collapse;font-size:12.5px;color:#0F172A;}',
      '.pga-table th,.pga-table td{padding:7px 9px;border-bottom:1.5px solid #E2E8F0;text-align:start;}',
      '.pga-table th{color:#475569;font-weight:800;background:#F8FAFC;}',
      '.pga-table tr.active-row{background:#EFF6FF;}',
      '.pga-tabs{display:flex;flex-wrap:wrap;gap:8px;}',
      '.pga-arr{display:flex;flex-wrap:wrap;gap:8px;direction:ltr;justify-content:center;padding:10px 4px;background:#F8FAFC;border:1.5px solid #E2E8F0;border-radius:14px;}',
      '.pga-cell{min-width:84px;padding:8px 6px;border-radius:12px;border:2px solid #CBD5E1;background:#FFFFFF;text-align:center;font-size:12px;color:#0F172A;transition:transform .15s,border-color .15s;}',
      '.pga-cell.cur{border-color:#0EA5E9;background:#E0F2FE;transform:translateY(-3px);}',
      '.pga-cell.cmp{border-color:#F59E0B;background:#FEF3C7;}',
      '.pga-cell.found{border-color:#22C55E;background:#DCFCE7;transform:scale(1.04);}',
      '.pga-cell.dim{opacity:0.4;background:#F1F5F9;}',
      '.pga-cell.sorted{border-color:#86EFAC;background:#ECFDF5;}'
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

  function renderTopBar(opts) {
    var mine = isOwnerSelected(opts.pgId, opts.ownerId);
    var html = '<div class="pga-header">';
    html += '  <div>';
    html += '    <h3 class="pga-title">' + esc(t(opts.titleAr, opts.titleEn)) + '</h3>';
    html += '    <div style="font-size:12.5px;color:#64748B;margin-top:3px;">';
    html += esc(t('المسؤول: ', 'Owner: ')) + '<strong style="color:#0F172A;">' + esc(opts.ownerName) + '</strong> · <code dir="ltr" style="background:#F1F5F9;color:#0369A1;border-color:#CBD5E1;">' + esc(opts.file) + '</code>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="pga-meta">';
    if (mine) {
      html += '    <span class="pga-pill warn">⭐ ' + esc(t('مستواك الأساسي', 'Your Level')) + '</span>';
    }
    html += '    <span class="pga-pill">' + esc(opts.dsTag) + '</span>';
    html += '    <span class="pga-pill ok" dir="ltr">' + esc(opts.complexity) + '</span>';
    html += '  </div>';
    html += '</div>';
    return html;
  }

  function renderSidePanel(pgId, whyOpts, codeOpts) {
    var activeTab = sideTabState[pgId] || 'why';
    var html = '<div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
    html += '  <div class="pga-side-tabs">';
    html += '    <button type="button" class="pga-btn ' + (activeTab === 'why' ? 'active' : '') + '" data-side-tab="why">💡 ' + esc(t('ليه الهيكل ده؟', 'Why this DS?')) + '</button>';
    html += '    <button type="button" class="pga-btn ' + (activeTab === 'code' ? 'active' : '') + '" data-side-tab="code">💻 ' + esc(t('الكود الحقيقي', 'C++ Code')) + '</button>';
    html += '  </div>';

    if (activeTab === 'why') {
      html += '  <div class="pga-why">';
      html += '    <h4>' + esc(t(whyOpts.headingAr, whyOpts.headingEn)) + '</h4>';
      html += '    <p>' + esc(t(whyOpts.bodyAr, whyOpts.bodyEn)) + '</p>';
      html += '  </div>';
      if (whyOpts.bullets && whyOpts.bullets.length) {
        html += '  <div style="display:flex;flex-direction:column;gap:8px;">';
        whyOpts.bullets.forEach(function (b) {
          html += '    <div class="pga-subcard" style="padding:9px 11px;font-size:12.5px;">';
          html += '      <strong style="color:#0284C7;">' + esc(b.tag) + ':</strong> ' + esc(t(b.ar, b.en));
          html += '    </div>';
        });
        html += '  </div>';
      }
    } else {
      html += '  <div class="pga-code-wrap">';
      html += '    <div class="pga-code-head"><span>' + esc(codeOpts.fileLabel) + '</span><span>C++11 (No STL)</span></div>';
      html += '    <pre class="pga-code-pre"><code>' + esc(codeOpts.code) + '</code></pre>';
      if (codeOpts.annotations && codeOpts.annotations.length) {
        html += '    <div class="pga-code-ann" dir="' + (app.lang === 'ar' ? 'rtl' : 'ltr') + '" style="text-align:' + (app.lang === 'ar' ? 'right' : 'left') + ';">';
        codeOpts.annotations.forEach(function (a) {
          html += '      <div><strong style="color:#0284C7;" dir="ltr">' + esc(a.tag) + ':</strong> ' + esc(t(a.ar, a.en)) + '</div>';
        });
        html += '    </div>';
      }
      html += '  </div>';
    }

    // Mark Level Complete (+100 XP) button inside right panel footer
    var done = Boolean(understoodLocal[pgId] || isBadgeEarned(pgId));
    html += '  <div class="pga-footer">';
    html += '    <span style="font-size:12px;color:#64748B;">' + esc(t('جرّب المحاكي ثم أكمل المستوى', 'Test the stage then complete level')) + '</span>';
    html += '    <button type="button" class="pga-btn ' + (done ? 'success' : 'primary') + '" data-understand-btn="' + esc(pgId) + '"' + (done ? ' disabled' : '') + '>';
    html += done
      ? esc(t('✓ المستوى مكتمل (+100 XP)', '✓ Level Complete (+100 XP)'))
      : esc(t('إتمام المستوى (+100 XP)', 'Mark Level Complete (+100 XP)'));
    html += '    </button>';
    html += '  </div>';
    html += '</div>';
    return html;
  }

  function wireSideAndComplete(container, pgId, labelAr, labelEn, drawFn) {
    container.querySelectorAll('[data-side-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sideTabState[pgId] = btn.getAttribute('data-side-tab');
        drawFn();
      });
    });

    var btn = container.querySelector('[data-understand-btn="' + pgId + '"]');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (understoodLocal[pgId]) return;
      understoodLocal[pgId] = true;
      if (typeof app.awardXP === 'function') {
        app.awardXP(100, pgId, labelAr, labelEn);
      }
      if (typeof app.celebrate === 'function') {
        app.celebrate();
      }
      btn.className = 'pga-btn success';
      btn.disabled = true;
      btn.textContent = t('✓ المستوى مكتمل (+100 XP)', '✓ Level Complete (+100 XP)');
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
    101: 'Inception', 102: 'Interstellar', 103: 'Dark Knight', 104: 'Dune 2',
    105: 'Oppenheimer', 106: 'Prestige', 107: 'Gladiator', 108: 'Matrix',
    109: 'Parasite', 110: 'Joker', 111: 'Endgame', 112: 'Spider-Verse'
  };

  var avlState = {
    ids: [104, 102, 106, 101, 103, 105, 107],
    compareBST: true,
    searchId: null,
    searchPathAVL: [],
    searchPathBST: [],
    logs: []
  };

  function avlHeight(n) { return n ? n.height : 0; }
  function avlBalance(n) { return n ? avlHeight(n.left) - avlHeight(n.right) : 0; }
  function avlUpdateHeight(n) { n.height = 1 + Math.max(avlHeight(n.left), avlHeight(n.right)); }

  function avlRightRotate(y) {
    var x = y.left, T2 = x.right;
    x.right = y; y.left = T2;
    avlUpdateHeight(y); avlUpdateHeight(x);
    return x;
  }
  function avlLeftRotate(x) {
    var y = x.right, T2 = y.left;
    y.left = x; x.right = T2;
    avlUpdateHeight(x); avlUpdateHeight(y);
    return y;
  }
  function avlInsertNode(node, id, rotations) {
    if (!node) return { id: id, title: SAMPLE_MOVIES_MAP[id] || ('Movie #' + id), left: null, right: null, height: 1 };
    if (id < node.id) node.left = avlInsertNode(node.left, id, rotations);
    else if (id > node.id) node.right = avlInsertNode(node.right, id, rotations);
    else return node;
    avlUpdateHeight(node);
    var bf = avlBalance(node);
    if (bf > 1 && id < node.left.id) { rotations.push({ type: 'LL', at: node.id, inserted: id }); return avlRightRotate(node); }
    if (bf < -1 && id > node.right.id) { rotations.push({ type: 'RR', at: node.id, inserted: id }); return avlLeftRotate(node); }
    if (bf > 1 && id > node.left.id) { rotations.push({ type: 'LR', at: node.id, inserted: id }); node.left = avlLeftRotate(node.left); return avlRightRotate(node); }
    if (bf < -1 && id < node.right.id) { rotations.push({ type: 'RL', at: node.id, inserted: id }); node.right = avlRightRotate(node.right); return avlLeftRotate(node); }
    return node;
  }
  function bstInsertNode(node, id) {
    if (!node) return { id: id, title: SAMPLE_MOVIES_MAP[id] || ('Movie #' + id), left: null, right: null, height: 1 };
    if (id < node.id) node.left = bstInsertNode(node.left, id);
    else if (id > node.id) node.right = bstInsertNode(node.right, id);
    avlUpdateHeight(node);
    return node;
  }
  function buildTreesFromIds(ids) {
    var avlRoot = null, bstRoot = null, allRotations = [];
    ids.forEach(function (id) {
      var rots = [];
      avlRoot = avlInsertNode(avlRoot, id, rots);
      bstRoot = bstInsertNode(bstRoot, id);
      rots.forEach(function (r) { allRotations.push(r); });
    });
    return { avl: avlRoot, bst: bstRoot, rotations: allRotations };
  }
  function traceTreeSearch(root, target) {
    var path = [], curr = root, found = false;
    while (curr) {
      path.push(curr.id);
      if (target === curr.id) { found = true; break; }
      curr = target < curr.id ? curr.left : curr.right;
    }
    return { path: path, found: found };
  }
  function countNodes(node) { return node ? (1 + countNodes(node.left) + countNodes(node.right)) : 0; }

  function layoutTreeSVG(root, opts) {
    if (!root) {
      return '<svg viewBox="0 0 420 150" width="100%" height="150"><text x="210" y="80" text-anchor="middle" fill="#64748B" font-size="14" font-weight="600">Tree is empty (root == nullptr)</text></svg>';
    }
    var positions = [], inOrderIdx = 0, maxDepth = 0;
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
    var nCount = positions.length, padX = 38;
    var stepX = Math.max(46, Math.min(72, (460 - padX * 2) / Math.max(1, nCount - 1)));
    var width = Math.max(360, padX * 2 + (nCount - 1) * stepX);
    var stepY = 64;
    var height = Math.max(200, 46 + maxDepth * stepY + 52);
    positions.forEach(function (n) {
      n._cx = nCount === 1 ? width / 2 : padX + n._xIdx * stepX;
      n._cy = 32 + n._depth * stepY;
    });

    var edgesSvg = '', nodesSvg = '';
    positions.forEach(function (n) {
      [n.left, n.right].forEach(function (child) {
        if (!child) return;
        var inPath = opts.pathSet[n.id] && opts.pathSet[child.id];
        edgesSvg += '<line x1="' + n._cx + '" y1="' + n._cy + '" x2="' + child._cx + '" y2="' + child._cy + '" stroke="' + (inPath ? '#F59E0B' : '#CBD5E1') + '" stroke-width="' + (inPath ? '3.5' : '2.2') + '" />';
      });
    });

    positions.forEach(function (n) {
      var bf = avlBalance(n);
      var isTarget = opts.targetId === n.id;
      var onPath = opts.pathSet[n.id];
      var isSkew = Math.abs(bf) > 1;
      var fill = isTarget ? '#DCFCE7' : (onPath ? '#FEF3C7' : (isSkew ? '#FFE4E6' : (opts.isAvl ? '#E0F2FE' : '#EEF2FF')));
      var stroke = isTarget ? '#16A34A' : (onPath ? '#D97706' : (isSkew ? '#E11D48' : (opts.isAvl ? '#0284C7' : '#6366F1')));
      var txtCol = isTarget ? '#14532D' : (onPath ? '#92400E' : (isSkew ? '#9F1239' : '#0F172A'));

      nodesSvg += '<g>';
      nodesSvg += '<title>' + esc(n.title) + ' (ID ' + n.id + ', h=' + n.height + ', bf=' + bf + ')</title>';
      nodesSvg += '<circle cx="' + n._cx + '" cy="' + n._cy + '" r="19" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.8" />';
      nodesSvg += '<text x="' + n._cx + '" y="' + (n._cy + 4) + '" text-anchor="middle" fill="' + txtCol + '" font-size="12" font-weight="800" font-family="Consolas,monospace">' + n.id + '</text>';
      nodesSvg += '<rect x="' + (n._cx - 27) + '" y="' + (n._cy + 21) + '" width="54" height="16" rx="5" fill="#FFFFFF" stroke="' + (isSkew ? '#FDA4AF' : '#CBD5E1') + '" />';
      nodesSvg += '<text x="' + n._cx + '" y="' + (n._cy + 32) + '" text-anchor="middle" fill="' + (isSkew ? '#BE123C' : '#334155') + '" font-size="9.5" font-weight="700" font-family="Consolas,monospace">h:' + n.height + ' bf:' + (bf > 0 ? '+' + bf : bf) + '</text>';
      nodesSvg += '</g>';
    });
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" style="max-height:340px;">' + edgesSvg + nodesSvg + '</svg>';
  }

  function renderAVLPlayground(container) {
    injectStyles();

    function draw() {
      var built = buildTreesFromIds(avlState.ids);
      var avlH = avlHeight(built.avl);
      var bstH = avlHeight(built.bst);
      var avlPathSet = {}, bstPathSet = {};
      avlState.searchPathAVL.forEach(function (id) { avlPathSet[id] = true; });
      avlState.searchPathBST.forEach(function (id) { bstPathSet[id] = true; });

      var html = '<div class="pga-wrap">';
      html += renderTopBar({
        pgId: 'avl',
        ownerId: 'ali',
        titleAr: '7. شجرة AVL المتوازنة (فهرسة الأفلام)',
        titleEn: '7. AVL Tree (Movie ID Index & Rotations)',
        ownerName: 'Ali Ebrahim DS',
        file: 'include/AVLTree.h & src/AVLTree.cpp',
        dsTag: 'AVL Tree (LL/RR/LR/RL)',
        complexity: 'O(log n)'
      });

      html += '<div class="pga-2col">';
      // Left 60% Stage
      html += '  <div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
      html += '    <div class="pga-controls">';
      html += '      <input type="number" id="avlInputId" class="pga-input" placeholder="' + esc(t('Movie ID (مثلاً 108)', 'Movie ID (e.g. 108)')) + '" value="108" min="1" max="999" />';
      html += '      <button type="button" id="avlInsertBtn" class="pga-btn primary">' + esc(t('إدراج (Insert)', 'Insert ID')) + '</button>';
      html += '      <button type="button" id="avlSearchBtn" class="pga-btn">' + esc(t('بحث (Search)', 'Search ID')) + '</button>';
      html += '      <button type="button" id="avlSeqBtn" class="pga-btn warn">' + esc(t('تسلسلي 101..107', 'Quick-Insert 101..107')) + '</button>';
      html += '      <button type="button" id="avlCompareBtn" class="pga-btn ' + (avlState.compareBST ? 'violet' : '') + '">' + esc(t('مقارنة BST vs AVL', 'Compare Plain BST vs AVL')) + '</button>';
      html += '      <button type="button" id="avlClearBtn" class="pga-btn danger">' + esc(t('تفريغ', 'Clear')) + '</button>';
      html += '    </div>';

      html += '    <div class="pga-controls" style="font-size:12px;">';
      html += '      <span style="color:#64748B;font-weight:800;">' + esc(t('الدورانات:', 'Rotations:')) + '</span>';
      html += '      <button type="button" class="pga-btn" data-rot-preset="LL">LL (103→102→101)</button>';
      html += '      <button type="button" class="pga-btn" data-rot-preset="RR">RR (101→102→103)</button>';
      html += '      <button type="button" class="pga-btn" data-rot-preset="LR">LR (103→101→102)</button>';
      html += '      <button type="button" class="pga-btn" data-rot-preset="RL">RL (101→103→102)</button>';
      html += '    </div>';

      html += '    <div class="pga-controls">';
      html += '      <span class="pga-pill">' + esc(t('العقد: ', 'Nodes: ')) + countNodes(built.avl) + '</span>';
      html += '      <span class="pga-pill ok">' + esc(t('ارتفاع AVL: ', 'AVL Height: ')) + avlH + ' (O(log n))</span>';
      if (avlState.compareBST) {
        html += '      <span class="pga-pill ' + (bstH > avlH ? 'bad' : 'ok') + '">' + esc(t('ارتفاع BST: ', 'Plain BST Height: ')) + bstH + (bstH > avlH ? ' (Skewed!)' : '') + '</span>';
      }
      html += '      <span class="pga-pill warn">' + esc(t('الدورانات: ', 'Rotations: ')) + built.rotations.length + '</span>';
      html += '    </div>';

      html += '    <div class="' + (avlState.compareBST ? 'pga-grid2' : '') + '">';
      html += '      <div class="pga-subcard">';
      html += '        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
      html += '          <strong style="color:#15803D;">' + esc(t('شجرة AVL (متوازنة)', 'AVL Tree (Balanced)')) + '</strong>';
      html += '          <span class="pga-pill ok" style="font-size:11px;">|bf| ≤ 1</span>';
      html += '        </div>';
      html += '        <div class="pga-svg-box">' + layoutTreeSVG(built.avl, { pathSet: avlPathSet, targetId: avlState.searchId, isAvl: true }) + '</div>';
      html += '      </div>';

      if (avlState.compareBST) {
        html += '      <div class="pga-subcard">';
        html += '        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
        html += '          <strong style="color:#BE123C;">' + esc(t('BST عادية (بدون توازن)', 'Plain Unbalanced BST')) + '</strong>';
        html += '          <span class="pga-pill bad" style="font-size:11px;">O(n) Skew Risk</span>';
        html += '        </div>';
        html += '        <div class="pga-svg-box">' + layoutTreeSVG(built.bst, { pathSet: bstPathSet, targetId: avlState.searchId, isAvl: false }) + '</div>';
        html += '      </div>';
      }
      html += '    </div>';

      html += '    <div class="pga-log">';
      if (avlState.searchId != null) {
        html += '<div><strong style="color:#0284C7;">' + esc(t('البحث عن ', 'Search ')) + avlState.searchId + ':</strong> ';
        html += 'AVL = ' + avlState.searchPathAVL.length + ' (' + avlState.searchPathAVL.join(' → ') + ')';
        if (avlState.compareBST) html += ' | BST = ' + avlState.searchPathBST.length + ' (' + avlState.searchPathBST.join(' → ') + ')';
        html += '</div>';
      }
      if (built.rotations.length) {
        html += '<div style="margin-top:4px;"><strong>' + esc(t('الدورانات المنفذة: ', 'Rotations: ')) + '</strong>';
        html += built.rotations.map(function (r) {
          return '<span class="pga-pill warn" style="margin:2px;">' + esc(r.type) + ' @ ' + r.at + '</span>';
        }).join(' ');
        html += '</div>';
      }
      if (avlState.logs.length) {
        html += '<div style="margin-top:4px;color:#334155;">' + esc(avlState.logs[avlState.logs.length - 1]) + '</div>';
      }
      html += '    </div>';
      html += '  </div>';

      // Right 40% Side Panel
      html += renderSidePanel('avl', {
        headingAr: 'لماذا شجرة AVL وليس BST عادية؟',
        headingEn: 'Why AVL Tree instead of Plain BST?',
        bodyAr: 'في SampleData يتم إدخال الأفلام بأرقام متتالية (101 إلى 120). لو استخدمنا BST عادية ستنحرف الشجرة إلى سلسلة طويلة بارتفاع n ويصبح البحث O(n)! شجرة AVL تطبق دورانات LL و RR و LR و RL تلقائياً لتبقى متوازنة دائماً في O(log n).',
        bodyEn: 'SampleData inserts movies 101–120 in sorted ascending order. A plain BST degenerates into a skewed O(n) chain! AVL detects |bf| > 1 and triggers LL, RR, LR, or RL rotations to rescue search back to O(log n).',
        bullets: [
          { tag: 'Balance Factor', ar: 'bf = getHeight(left) - getHeight(right) ويجب أن يبقى في {-1, 0, +1}.', en: 'bf = getHeight(left) - getHeight(right), always kept in {-1, 0, +1}.' },
          { tag: 'Destructor', ar: '~AVLTree() يستدعي destroyTree(root) لحذف كل عقدة بأمان.', en: '~AVLTree() runs post-order destroyTree(root) with zero leaks.' }
        ]
      }, {
        fileLabel: 'src/AVLTree.cpp (lines 12–73)',
        code: [
          'int AVLTree::getBalance(AVLNode* node) const {',
          '    if (node == nullptr) return 0;',
          '    return getHeight(node->left) - getHeight(node->right);',
          '}',
          'AVLNode* AVLTree::insertNode(AVLNode* node, const Movie& movie) {',
          '    if (node == nullptr) return new AVLNode(movie);',
          '    if (movie.id < node->data.id) node->left = insertNode(node->left, movie);',
          '    else if (movie.id > node->data.id) node->right = insertNode(node->right, movie);',
          '    else return node;',
          '    node->height = 1 + max(getHeight(node->left), getHeight(node->right));',
          '    int balance = getBalance(node);',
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
        ].join('\n'),
        annotations: [
          { tag: 'LL / RR', ar: 'دوران مفرد (rightRotate / leftRotate) عند الانحراف في اتجاه واحد.', en: 'Single rotation when skewed straight left or straight right.' },
          { tag: 'LR / RL', ar: 'دوران مزدوج لإصلاح الانحناء المتعرج (zig-zag).', en: 'Double rotation fixes zig-zag imbalance.' }
        ]
      });

      html += '</div></div>';
      container.innerHTML = html;

      var inputEl = container.querySelector('#avlInputId');
      container.querySelector('#avlInsertBtn').addEventListener('click', function () {
        var val = parseInt(inputEl.value, 10);
        if (isNaN(val) || val < 1 || val > 9999) return;
        avlState.searchId = null; avlState.searchPathAVL = []; avlState.searchPathBST = [];
        if (avlState.ids.indexOf(val) === -1) {
          avlState.ids.push(val);
          avlState.logs.push(t('تم إدراج ID = ' + val, 'Inserted ID = ' + val));
        } else {
          avlState.logs.push(t('ID مكرر (' + val + ') تم تجاهله.', 'Duplicate ID (' + val + ') ignored.'));
        }
        draw();
      });

      container.querySelector('#avlSearchBtn').addEventListener('click', function () {
        var val = parseInt(inputEl.value, 10);
        if (isNaN(val)) return;
        var tNow = buildTreesFromIds(avlState.ids);
        var rAvl = traceTreeSearch(tNow.avl, val);
        var rBst = traceTreeSearch(tNow.bst, val);
        avlState.searchId = val; avlState.searchPathAVL = rAvl.path; avlState.searchPathBST = rBst.path;
        avlState.logs.push(rAvl.found
          ? t('تم إيجاد ' + val + ' خلال ' + rAvl.path.length + ' مقارنات في AVL!', 'Found ' + val + ' in ' + rAvl.path.length + ' AVL comparisons!')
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
        avlState.logs.push(t('إدراج 101..107: BST انحرفت إلى ارتفاع 7 بينما AVL بقيت بارتفاع 3!', 'Inserted 101..107: Plain BST skewed to height 7, AVL stayed height 3!'));
        draw();
      });

      container.querySelector('#avlCompareBtn').addEventListener('click', function () {
        avlState.compareBST = !avlState.compareBST; draw();
      });

      container.querySelector('#avlClearBtn').addEventListener('click', function () {
        avlState.ids = []; avlState.searchId = null; avlState.searchPathAVL = []; avlState.searchPathBST = [];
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
          avlState.searchId = null; avlState.searchPathAVL = []; avlState.searchPathBST = [];
          avlState.logs.push(t('تم عرض دوران ' + kind + ' بنجاح!', 'Triggered ' + kind + ' rotation showcase!'));
          draw();
        });
      });

      wireSideAndComplete(container, 'avl', 'إتقان شجرة AVL المتوازنة', 'Mastered AVL Tree & Rotations', draw);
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
    [
      { id: 5001, name: 'Ahmed Ali', sched: 201, seat: 'R1C2' },
      { id: 5002, name: 'Sara Mahmoud', sched: 201, seat: 'R1C3' },
      { id: 5003, name: 'Omar Hassan', sched: 203, seat: 'R0C1' },
      { id: 5004, name: 'Mona Adel', sched: 205, seat: 'R2C2' },
      { id: 5005, name: 'Youssef Tarek', sched: 206, seat: 'R3C4' },
      { id: 5006, name: 'Nour El-Din', sched: 208, seat: 'R1C1' }
    ].forEach(function (s) {
      b[hashFn(s.id)].unshift(s);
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

      var previewId = parseInt(hashState.lastTicketId, 10);
      if (isNaN(previewId)) previewId = 5001;
      var previewBucket = hashFn(previewId);

      var html = '<div class="pga-wrap">';
      html += renderTopBar({
        pgId: 'hashtable',
        ownerId: 'ali',
        titleAr: '8. جدول التجزئة (التحقق السريع من التذاكر)',
        titleEn: '8. Hash Table (Ticket Lookup & Separate Chaining)',
        ownerName: 'Ali Ebrahim DS',
        file: 'include/HashTable.h & src/HashTable.cpp',
        dsTag: 'Hash Table (TABLE_SIZE = 31)',
        complexity: 'O(1) avg'
      });

      html += '<div class="pga-2col">';
      // Left 60% Stage
      html += '  <div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
      html += '    <div class="pga-controls">';
      html += '      <input type="number" id="htTicketId" class="pga-input" value="' + esc(hashState.lastTicketId) + '" placeholder="ticketId (e.g. 5032)" />';
      html += '      <input type="text" id="htName" class="pga-input" placeholder="' + esc(t('اسم العميل', 'Customer Name')) + '" value="VIP Guest" />';
      html += '      <button type="button" id="htInsertBtn" class="pga-btn primary">' + esc(t('إدراج (Insert)', 'Insert')) + '</button>';
      html += '      <button type="button" id="htSearchBtn" class="pga-btn">' + esc(t('بحث (Search)', 'Search')) + '</button>';
      html += '      <button type="button" id="htRemoveBtn" class="pga-btn danger">' + esc(t('حذف', 'Remove')) + '</button>';
      html += '      <button type="button" id="htCollisionBtn" class="pga-btn warn">' + esc(t('تصادم: 5001 & 5032 → Bucket 10', 'Collision: 5001 & 5032 → Bucket 10')) + '</button>';
      html += '      <button type="button" id="htResetBtn" class="pga-btn">' + esc(t('إعادة ضبط', 'Reset')) + '</button>';
      html += '    </div>';

      html += '    <div class="pga-subcard" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">';
      html += '      <div dir="ltr" style="font-family:Consolas,monospace;font-size:13px;">';
      html += '        <span style="color:#64748B;">hashFunction(</span><strong style="color:#0284C7;">' + previewId + '</strong><span style="color:#64748B;">) = </span>';
      html += '        <strong>' + previewId + ' % 31</strong> = <span class="pga-pill ok">buckets[' + previewBucket + ']</span>';
      html += '      </div>';
      html += '      <div class="pga-controls">';
      html += '        <span class="pga-pill violet">' + esc(t('التذاكر: ', 'Count: ')) + total + '</span>';
      html += '        <span class="pga-pill">' + esc(t('التحميل: ', 'Load: ')) + loadFactor + '</span>';
      html += '        <span class="pga-pill ' + (collisions > 0 ? 'warn' : 'ok') + '">' + esc(t('التصادمات: ', 'Collisions: ')) + collisions + '</span>';
      html += '      </div>';
      html += '    </div>';

      if (hashState.lastActionMsg) {
        html += '    <div class="pga-log">' + esc(hashState.lastActionMsg) + '</div>';
      }

      html += '    <div class="pga-buckets">';
      for (var i = 0; i < TABLE_SIZE; i++) {
        var chain = hashState.buckets[i];
        var cls = 'pga-bucket';
        if (chain.length > 1) cls += ' collision';
        else if (hashState.lastBucket === i) cls += ' hit';
        else if (chain.length === 1) cls += ' occupied';

        html += '<div class="' + cls + '">';
        html += '  <div style="display:flex;justify-content:space-between;align-items:center;font-family:Consolas,monospace;">';
        html += '    <strong style="color:' + (chain.length > 1 ? '#B45309' : (chain.length ? '#6D28D9' : '#475569')) + ';">[' + i + ']</strong>';
        html += '    <span style="color:#64748B;font-size:10.5px;">' + (chain.length ? (chain.length + ' node' + (chain.length > 1 ? 's' : '')) : 'nullptr') + '</span>';
        html += '  </div>';
        if (chain.length) {
          html += '  <div class="pga-chain">';
          chain.forEach(function (node, idx) {
            var isFound = hashState.foundTicketId === node.id;
            html += '<div class="pga-hnode' + (isFound ? ' found' : '') + '" title="' + esc(node.name) + '">';
            html += '  <span>#' + node.id + '</span>';
            html += '  <span style="font-size:10px;opacity:0.85;">' + esc(node.name.split(' ')[0]) + (idx < chain.length - 1 ? ' →' : '') + '</span>';
            html += '</div>';
          });
          html += '  </div>';
        }
        html += '</div>';
      }
      html += '    </div>';
      html += '  </div>';

      // Right 40% Side Panel
      html += renderSidePanel('hashtable', {
        headingAr: 'لماذا Hash Table للتحقق من التذاكر؟',
        headingEn: 'Why Hash Table for Gate Ticket Lookup?',
        bodyAr: 'عند بوابة السينما نحتاج فحص التذكرة عبر ticketId فوراً. القائمة المترابطة تحتاج O(n)، أما جدول التجزئة فيحسب ticketId % 31 (عدد أولي يقلل التكتل) ليقفز مباشرة إلى الـ bucket في O(1)، ويحل التصادمات مثل 5001 و 5032 بسلسلة HashNode*.',
        bodyEn: 'Gate scanning requires instant lookup by ticketId. A Linked List scans O(n), whereas ticketId % 31 (prime TABLE_SIZE) jumps straight to the bucket in O(1) average time, resolving collisions like 5001 & 5032 cleanly with HashNode* Separate Chaining.',
        bullets: [
          { tag: '5001 & 5032', ar: 'كلاهما % 31 = 10، فتتكون سلسلة: buckets[10] → 5032 → 5001 → nullptr.', en: 'Both modulo 31 equal 10: buckets[10] -> 5032 -> 5001 -> nullptr.' },
          { tag: '~HashTable()', ar: 'يمر على الـ 31 bucket لحذف كل HashNode* ومنع تسرب الذاكرة.', en: 'Iterates all 31 buckets freeing every HashNode* chain.' }
        ]
      }, {
        fileLabel: 'src/HashTable.cpp (lines 21–87)',
        code: [
          'int HashTable::hashFunction(int ticketId) const {',
          '    int index = ticketId % TABLE_SIZE; // TABLE_SIZE = 31',
          '    if (index < 0) index += TABLE_SIZE;',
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
        ].join('\n'),
        annotations: [
          { tag: 'TABLE_SIZE = 31', ar: 'عدد أولي يوزع أرقام التذاكر بانتظام.', en: 'Prime modulus reduces clustering.' },
          { tag: 'Head Insert', ar: 'الإضافة في بداية السلسلة تتم دائماً في O(1).', en: 'Prepending HashNode* to buckets[index] runs in O(1).' }
        ]
      });

      html += '</div></div>';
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
          if (chain[k].id === tid) { chain[k].name = cname; updated = true; break; }
        }
        if (!updated) chain.unshift({ id: tid, name: cname, sched: 201, seat: 'R0C0' });
        hashState.lastTicketId = tid; hashState.lastBucket = bIdx; hashState.foundTicketId = tid;
        hashState.lastActionMsg = updated
          ? t('تم تحديث التذكرة #' + tid + ' في bucket [' + bIdx + '].', 'Updated Ticket #' + tid + ' in bucket [' + bIdx + '].')
          : t('تم إدراج #' + tid + ' في bucket [' + bIdx + ']' + (chain.length > 1 ? ' (تصادم ← Separate Chaining!)' : '.'), 'Inserted #' + tid + ' into bucket [' + bIdx + ']' + (chain.length > 1 ? ' (Collision -> Separate Chaining!)' : '.'));
        draw();
      });

      container.querySelector('#htSearchBtn').addEventListener('click', function () {
        var tid = parseInt(idInput.value, 10);
        if (isNaN(tid)) return;
        var bIdx = hashFn(tid), chain = hashState.buckets[bIdx], steps = 0, found = null;
        for (var k = 0; k < chain.length; k++) { steps++; if (chain[k].id === tid) { found = chain[k]; break; } }
        hashState.lastTicketId = tid; hashState.lastBucket = bIdx; hashState.foundTicketId = found ? tid : null;
        hashState.lastActionMsg = found
          ? t('تم العثور على #' + tid + ' (' + found.name + ') في bucket [' + bIdx + '] خلال ' + steps + ' خطوة!', 'Found #' + tid + ' (' + found.name + ') in bucket [' + bIdx + '] in ' + steps + ' step(s)!')
          : t('#' + tid + ' غير موجود في bucket [' + bIdx + '].', '#' + tid + ' not found in bucket [' + bIdx + '].');
        draw();
      });

      container.querySelector('#htRemoveBtn').addEventListener('click', function () {
        var tid = parseInt(idInput.value, 10);
        if (isNaN(tid)) return;
        var bIdx = hashFn(tid), chain = hashState.buckets[bIdx], idxFound = -1;
        for (var k = 0; k < chain.length; k++) { if (chain[k].id === tid) { idxFound = k; break; } }
        hashState.lastTicketId = tid; hashState.lastBucket = bIdx; hashState.foundTicketId = null;
        if (idxFound !== -1) {
          chain.splice(idxFound, 1);
          hashState.lastActionMsg = t('تم حذف #' + tid + ' من bucket [' + bIdx + '].', 'Removed #' + tid + ' from bucket [' + bIdx + '].');
        } else {
          hashState.lastActionMsg = t('#' + tid + ' غير موجود للحذف.', '#' + tid + ' not found.');
        }
        draw();
      });

      container.querySelector('#htCollisionBtn').addEventListener('click', function () {
        var bIdx = hashFn(5032), chain = hashState.buckets[bIdx];
        if (!chain.some(function (x) { return x.id === 5001; })) chain.unshift({ id: 5001, name: 'Ahmed Ali', sched: 201, seat: 'R1C2' });
        if (!chain.some(function (x) { return x.id === 5032; })) chain.unshift({ id: 5032, name: 'Collision Demo', sched: 202, seat: 'R2C1' });
        hashState.lastTicketId = 5032; hashState.lastBucket = bIdx; hashState.foundTicketId = 5032;
        hashState.lastActionMsg = t('تصادم: 5001 % 31 = 10 و 5032 % 31 = 10! كلاهما متصلان في bucket [10] بـ Separate Chaining.', 'Collision: 5001 % 31 = 10 & 5032 % 31 = 10! Both chained in bucket [10].');
        draw();
      });

      container.querySelector('#htResetBtn').addEventListener('click', function () {
        initHashBuckets(); hashState.lastTicketId = 5001; hashState.lastBucket = 10; hashState.foundTicketId = null;
        hashState.lastActionMsg = t('تمت إعادة التذاكر الافتراضية (5001..5006).', 'Reset to 6 SampleData tickets.');
        draw();
      });

      wireSideAndComplete(container, 'hashtable', 'إتقان جدول التجزئة (Hash Table)', 'Mastered Hash Table & Chaining', draw);
    }

    registerLangSync('hashtable', container, draw);
    draw();
  }

  /* ==========================================================================
   * PLAYGROUND 9: Graph (Kareem)
   * ========================================================================== */
  var GRAPH_DATA = {
    vertices: [
      { key: 'MOVIE:101', id: 101, type: 'MOVIE', label: 'Inception', x: 105, y: 70 },
      { key: 'MOVIE:102', id: 102, type: 'MOVIE', label: 'Interstellar', x: 105, y: 150 },
      { key: 'MOVIE:103', id: 103, type: 'MOVIE', label: 'Dark Knight', x: 105, y: 230 },
      { key: 'MOVIE:106', id: 106, type: 'MOVIE', label: 'The Prestige', x: 105, y: 310 },
      { key: 'HALL:1', id: 1, type: 'HALL', label: 'Hall A (IMAX)', x: 310, y: 95 },
      { key: 'HALL:2', id: 2, type: 'HALL', label: 'Hall B (VIP)', x: 310, y: 195 },
      { key: 'HALL:3', id: 3, type: 'HALL', label: 'Hall C (Std)', x: 310, y: 295 },
      { key: 'SCHEDULE:201', id: 201, type: 'SCHEDULE', label: '#201 14:00', x: 515, y: 65 },
      { key: 'SCHEDULE:202', id: 202, type: 'SCHEDULE', label: '#202 18:00', x: 515, y: 145 },
      { key: 'SCHEDULE:203', id: 203, type: 'SCHEDULE', label: '#203 15:30', x: 515, y: 225 },
      { key: 'SCHEDULE:206', id: 206, type: 'SCHEDULE', label: '#206 13:00', x: 515, y: 305 }
    ],
    edges: [
      { a: 'MOVIE:101', b: 'HALL:1', rel: 'SCREENED_IN' },
      { a: 'MOVIE:101', b: 'SCHEDULE:201', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:1', b: 'SCHEDULE:201', rel: 'HOSTS_SHOW' },
      { a: 'MOVIE:102', b: 'HALL:1', rel: 'SCREENED_IN' },
      { a: 'MOVIE:102', b: 'SCHEDULE:202', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:1', b: 'SCHEDULE:202', rel: 'HOSTS_SHOW' },
      { a: 'MOVIE:103', b: 'HALL:2', rel: 'SCREENED_IN' },
      { a: 'MOVIE:103', b: 'SCHEDULE:203', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:2', b: 'SCHEDULE:203', rel: 'HOSTS_SHOW' },
      { a: 'MOVIE:106', b: 'HALL:3', rel: 'SCREENED_IN' },
      { a: 'MOVIE:106', b: 'SCHEDULE:206', rel: 'HAS_SCHEDULE' },
      { a: 'HALL:3', b: 'SCHEDULE:206', rel: 'HOSTS_SHOW' }
    ]
  };

  var REL_STYLES = {
    SCREENED_IN: { stroke: '#0284C7', bg: '#EFF6FF', border: '#7DD3FC', text: '#0369A1' },
    HAS_SCHEDULE: { stroke: '#16A34A', bg: '#ECFDF5', border: '#86EFAC', text: '#15803D' },
    HOSTS_SHOW: { stroke: '#D97706', bg: '#FFFBEB', border: '#FDE68A', text: '#B45309' }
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
        if (graphState.relFilter === 'ALL' || item.rel === graphState.relFilter) neighborKeys[item.dest] = true;
      });

      var html = '<div class="pga-wrap">';
      html += renderTopBar({
        pgId: 'graph',
        ownerId: 'kareem',
        titleAr: '9. الرسم البياني للعلاقات (الأفلام والقاعات والمواعيد)',
        titleEn: '9. Cinema Relationship Graph (Adjacency List)',
        ownerName: 'Kareem',
        file: 'include/Graph.h & src/Graph.cpp',
        dsTag: 'Graph (MAX_VERTICES = 100)',
        complexity: 'O(V + E)'
      });

      html += '<div class="pga-2col">';
      // Left 60% Stage
      html += '  <div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
      html += '    <div class="pga-controls">';
      ['ALL', 'SCREENED_IN', 'HAS_SCHEDULE', 'HOSTS_SHOW'].forEach(function (rf) {
        html += '<button type="button" class="pga-btn ' + (graphState.relFilter === rf ? 'active' : '') + '" data-rel-filter="' + rf + '">' + rf + '</button>';
      });
      html += '      <button type="button" id="grMatrixBtn" class="pga-btn ' + (graphState.showMatrixCompare ? 'warn' : '') + '">' + esc(t('مقارنة List O(V+E) vs Matrix O(V²)', 'List O(V+E) vs Matrix O(V²)')) + '</button>';
      html += '    </div>';

      html += '    <div class="pga-grid2">';
      // Bright SVG Network
      html += '      <div class="pga-subcard">';
      html += '        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
      html += '          <strong>' + esc(t('اضغط على أي عقدة', 'Click any Node')) + '</strong>';
      html += '          <span style="font-size:11px;color:#64748B;font-weight:700;">MOVIE · HALL · SCHEDULE</span>';
      html += '        </div>';
      html += '        <div class="pga-svg-box">';

      var svg = '<svg viewBox="0 0 620 355" width="100%" style="max-height:345px;">';
      svg += '<text x="105" y="22" text-anchor="middle" fill="#0284C7" font-size="11" font-weight="800">MOVIE</text>';
      svg += '<text x="310" y="22" text-anchor="middle" fill="#15803D" font-size="11" font-weight="800">HALL</text>';
      svg += '<text x="515" y="22" text-anchor="middle" fill="#B45309" font-size="11" font-weight="800">SCHEDULE</text>';

      GRAPH_DATA.edges.forEach(function (e) {
        if (graphState.relFilter !== 'ALL' && e.rel !== graphState.relFilter) return;
        var va = findVertexByKey(e.a), vb = findVertexByKey(e.b);
        if (!va || !vb) return;
        var isTouch = (e.a === selV.key || e.b === selV.key);
        var st = REL_STYLES[e.rel] || REL_STYLES.SCREENED_IN;
        var midX = (va.x + vb.x) / 2, midY = (va.y + vb.y) / 2;
        var curveOffset = (e.rel === 'HAS_SCHEDULE') ? -24 : 0;
        svg += '<path d="M ' + va.x + ' ' + va.y + ' Q ' + midX + ' ' + (midY + curveOffset) + ' ' + vb.x + ' ' + vb.y + '" fill="none" stroke="' + st.stroke + '" stroke-width="' + (isTouch ? '3' : '1.5') + '" opacity="' + (isTouch ? '1' : '0.22') + '" />';
        if (isTouch) {
          svg += '<rect x="' + (midX - 42) + '" y="' + (midY + curveOffset - 13) + '" width="84" height="14" rx="4" fill="#FFFFFF" stroke="' + st.border + '" />';
          svg += '<text x="' + midX + '" y="' + (midY + curveOffset - 3) + '" text-anchor="middle" fill="' + st.text + '" font-size="9" font-weight="800" font-family="Consolas,monospace">' + e.rel + '</text>';
        }
      });

      GRAPH_DATA.vertices.forEach(function (v) {
        var isSel = v.key === selV.key;
        var isNeighbor = Boolean(neighborKeys[v.key]);
        var fill = v.type === 'MOVIE' ? '#E0F2FE' : (v.type === 'HALL' ? '#DCFCE7' : '#FEF3C7');
        var stroke = v.type === 'MOVIE' ? '#0EA5E9' : (v.type === 'HALL' ? '#22C55E' : '#F59E0B');
        var tagCol = v.type === 'MOVIE' ? '#0369A1' : (v.type === 'HALL' ? '#15803D' : '#B45309');
        svg += '<g data-graph-node="' + esc(v.key) + '" style="cursor:pointer;" opacity="' + (isNeighbor ? '1' : '0.35') + '">';
        svg += '<rect x="' + (v.x - 66) + '" y="' + (v.y - 18) + '" width="132" height="36" rx="11" fill="' + (isSel ? '#FFFFFF' : fill) + '" stroke="' + stroke + '" stroke-width="' + (isSel ? '3.5' : '2') + '" />';
        svg += '<text x="' + v.x + '" y="' + (v.y - 2) + '" text-anchor="middle" fill="' + tagCol + '" font-size="9.5" font-weight="800" font-family="Consolas,monospace">' + v.type + ' #' + v.id + '</text>';
        svg += '<text x="' + v.x + '" y="' + (v.y + 12) + '" text-anchor="middle" fill="#0F172A" font-size="11" font-weight="700">' + esc(v.label) + '</text>';
        svg += '</g>';
      });
      svg += '</svg>';
      html += svg;
      html += '        </div>';
      html += '      </div>';

      // Crisp Light Adjacency List Table
      html += '      <div class="pga-subcard" style="overflow:auto;max-height:395px;">';
      html += '        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">';
      html += '          <strong>' + esc(t('جدول قائمة الجوار (AdjNode*)', 'Adjacency List Table')) + '</strong>';
      html += '          <span class="pga-pill ok" dir="ltr">V=' + V + ', 2E=' + (E * 2) + '</span>';
      html += '        </div>';
      html += '        <table class="pga-table" dir="ltr">';
      html += '          <thead><tr><th>Vertex</th><th>AdjNode* Chain</th></tr></thead><tbody>';
      GRAPH_DATA.vertices.forEach(function (v) {
        var adj = getAdjList(v.key).filter(function (item) {
          return graphState.relFilter === 'ALL' || item.rel === graphState.relFilter;
        });
        var isSel = v.key === selV.key;
        html += '<tr class="' + (isSel ? 'active-row' : '') + '" data-graph-row="' + esc(v.key) + '" style="cursor:pointer;">';
        html += '  <td style="white-space:nowrap;font-family:Consolas,monospace;"><strong>' + esc(v.type[0]) + '#' + v.id + '</strong><div style="font-size:10.5px;color:#64748B;">' + esc(v.label) + '</div></td>';
        html += '  <td style="font-family:Consolas,monospace;font-size:11px;">';
        if (!adj.length) {
          html += '<span style="color:#94A3B8;">nullptr</span>';
        } else {
          html += adj.map(function (item) {
            var dv = findVertexByKey(item.dest);
            var st = REL_STYLES[item.rel] || REL_STYLES.SCREENED_IN;
            return '<span style="display:inline-block;margin:2px;padding:2px 6px;border-radius:6px;background:' + st.bg + ';border:1.5px solid ' + st.border + ';color:' + st.text + ';font-weight:700;">' + esc(item.rel) + ' → ' + esc(dv.type[0]) + '#' + dv.id + '</span>';
          }).join(' ');
        }
        html += '  </td>';
        html += '</tr>';
      });
      html += '          </tbody></table>';
      html += '      </div>';
      html += '    </div>';

      html += '    <div class="pga-log" dir="ltr">';
      html += '      <strong style="color:#0284C7;">displayConnectionsFor(' + selV.id + ', "' + esc(selV.type) + '"):</strong><br>';
      selAdj.forEach(function (item) {
        var dv = findVertexByKey(item.dest);
        html += '&nbsp;&nbsp;--[' + esc(item.rel) + ']--&gt; ' + esc(dv.type) + ' #' + dv.id + ' (' + esc(dv.label) + ')<br>';
      });
      html += '    </div>';

      if (graphState.showMatrixCompare) {
        var matrixCells = V * V, listCells = V + E * 2;
        var filledPct = Math.round(((E * 2) / matrixCells) * 100);
        html += '    <div class="pga-subcard">';
        html += '      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;margin-bottom:6px;">';
        html += '        <strong>' + esc(t('مقارنة List vs Matrix', 'List O(V+E) vs Matrix O(V²)')) + '</strong>';
        html += '        <span class="pga-pill ok" dir="ltr">List: ' + listCells + ' units vs Matrix: ' + matrixCells + ' cells (' + filledPct + '% used)</span>';
        html += '      </div>';
        html += '      <div style="overflow-x:auto;" dir="ltr"><table class="pga-table" style="font-family:Consolas,monospace;font-size:10.5px;text-align:center;">';
        html += '        <thead><tr><th>V\\V</th>' + GRAPH_DATA.vertices.map(function (v) { return '<th>' + v.type[0] + v.id + '</th>'; }).join('') + '</tr></thead><tbody>';
        GRAPH_DATA.vertices.forEach(function (vr) {
          html += '<tr><th>' + vr.type[0] + vr.id + '</th>';
          GRAPH_DATA.vertices.forEach(function (vc) {
            var conn = GRAPH_DATA.edges.some(function (e) { return (e.a === vr.key && e.b === vc.key) || (e.b === vr.key && e.a === vc.key); });
            html += '<td style="background:' + (conn ? '#DCFCE7' : '#FFFFFF') + ';color:' + (conn ? '#15803D;font-weight:800;' : '#94A3B8;') + '">' + (conn ? '1' : '0') + '</td>';
          });
          html += '</tr>';
        });
        html += '      </tbody></table></div>';
        html += '    </div>';
      }
      html += '  </div>';

      // Right 40% Side Panel
      html += renderSidePanel('graph', {
        headingAr: 'لماذا Adjacency List بدل Matrix؟',
        headingEn: 'Why Adjacency List instead of Matrix?',
        bodyAr: 'علاقات السينما بين الأفلام والقاعات والمواعيد متناثرة (Sparse). مصفوفة بحجم MAX_VERTICES = 100 تحجز 10,000 خانة أغلبها أصفار! بينما قائمة الجوار (GraphVertex[100] + AdjNode*) تحجز فقط للروابط الموجودة في O(V + E).',
        bodyEn: 'Cinema relationships are sparse (E << V²). A 100×100 Adjacency Matrix wastes 10,000 mostly-zero cells, while our Adjacency List (GraphVertex[100] + AdjNode*) allocates only actual edges in O(V + E).',
        bullets: [
          { tag: '3 Relations', ar: 'SCREENED_IN (فيلم↔قاعة)، HAS_SCHEDULE (فيلم↔موعد)، HOSTS_SHOW (قاعة↔موعد).', en: 'SCREENED_IN, HAS_SCHEDULE, and HOSTS_SHOW bidirectional edges.' },
          { tag: '~Graph()', ar: 'يحذف كل قوائم AdjNode* في المصفوفة الثابتة لمنع تسرب الذاكرة.', en: 'Deletes every AdjNode* chain across vertices[0..vertexCount-1].' }
        ]
      }, {
        fileLabel: 'src/Graph.cpp (lines 48–66)',
        code: [
          'bool Graph::addEdge(int id1, const std::string& type1,',
          '                    int id2, const std::string& type2,',
          '                    const std::string& relation) {',
          '    int idx1 = findVertexIndex(id1, type1);',
          '    int idx2 = findVertexIndex(id2, type2);',
          '    if (idx1 == -1 || idx2 == -1) return false;',
          '',
          '    AdjNode* node1 = new AdjNode(idx2, relation);',
          '    node1->next = vertices[idx1].head;',
          '    vertices[idx1].head = node1;',
          '',
          '    AdjNode* node2 = new AdjNode(idx1, relation);',
          '    node2->next = vertices[idx2].head;',
          '    vertices[idx2].head = node2;',
          '    return true;',
          '}'
        ].join('\n'),
        annotations: [
          { tag: 'Bidirectional', ar: 'إضافة node1 و node2 يتيح الاستعلام من الفيلم أو القاعة أو الموعد.', en: 'Both directions let you query from Movie, Hall, or Schedule.' },
          { tag: 'No STL', ar: 'مصفوفة ثابتة vertices[100] وقوائم AdjNode* يدوية بدون vector.', en: 'Fixed GraphVertex[100] + manual AdjNode* linked lists.' }
        ]
      });

      html += '</div></div>';
      container.innerHTML = html;

      container.querySelectorAll('[data-graph-node]').forEach(function (el) {
        el.addEventListener('click', function () { graphState.selectedKey = el.getAttribute('data-graph-node'); draw(); });
      });
      container.querySelectorAll('[data-graph-row]').forEach(function (el) {
        el.addEventListener('click', function () { graphState.selectedKey = el.getAttribute('data-graph-row'); draw(); });
      });
      container.querySelectorAll('[data-rel-filter]').forEach(function (btn) {
        btn.addEventListener('click', function () { graphState.relFilter = btn.getAttribute('data-rel-filter'); draw(); });
      });
      container.querySelector('#grMatrixBtn').addEventListener('click', function () {
        graphState.showMatrixCompare = !graphState.showMatrixCompare; draw();
      });

      wireSideAndComplete(container, 'graph', 'إتقان الرسم البياني (Graph Adjacency List)', 'Mastered Graph Adjacency List', draw);
    }

    registerLangSync('graph', container, draw);
    draw();
  }

  /* ==========================================================================
   * PLAYGROUND 10: SearchSort, InputUtils & SampleData
   * ========================================================================== */
  var BASE_ARRAY_MOVIES = [
    { id: 105, title: 'Oppenheimer' }, { id: 101, title: 'Inception' },
    { id: 108, title: 'The Matrix' }, { id: 103, title: 'Dark Knight' },
    { id: 107, title: 'Gladiator' }, { id: 102, title: 'Interstellar' },
    { id: 106, title: 'The Prestige' }, { id: 104, title: 'Dune 2' }
  ];

  var SAMPLE_20_MOVIES = [
    [101, 'Inception', 'Sci-Fi', 148, 8.8], [102, 'Interstellar', 'Sci-Fi', 169, 8.7],
    [103, 'The Dark Knight', 'Action', 152, 9.0], [104, 'Dune: Part Two', 'Sci-Fi', 166, 8.6],
    [105, 'Oppenheimer', 'Drama', 180, 8.4], [106, 'The Prestige', 'Mystery', 130, 8.5],
    [107, 'Gladiator', 'Action', 155, 8.5], [108, 'The Matrix', 'Sci-Fi', 136, 8.7],
    [109, 'Parasite', 'Thriller', 132, 8.5], [110, 'Joker', 'Drama', 122, 8.4],
    [111, 'Avengers: Endgame', 'Action', 181, 8.4], [112, 'Spider-Verse', 'Animation', 140, 8.6],
    [113, 'The Godfather', 'Crime', 175, 9.2], [114, 'Pulp Fiction', 'Crime', 154, 8.9],
    [115, 'Forrest Gump', 'Drama', 142, 8.8], [116, 'Fight Club', 'Drama', 139, 8.8],
    [117, 'Shawshank', 'Drama', 142, 9.3], [118, 'Whiplash', 'Music', 106, 8.5],
    [119, 'Mad Max: Fury Road', 'Action', 120, 8.1], [120, 'Blade Runner 2049', 'Sci-Fi', 164, 8.0]
  ];

  function cloneArray(arr) { return arr.map(function (m) { return { id: m.id, title: m.title }; }); }
  function isArraySortedById(arr) {
    for (var i = 1; i < arr.length; i++) if (arr[i - 1].id > arr[i].id) return false;
    return true;
  }

  function buildLinearFrames(arr, targetTitle) {
    var frames = [], q = targetTitle.trim();
    for (var i = 0; i < arr.length; i++) {
      var match = arr[i].title.toLowerCase() === q.toLowerCase();
      frames.push({
        arr: cloneArray(arr), cur: i, foundIdx: match ? i : -1,
        msgAr: match ? ('i = ' + i + ': تطابق العنوان "' + arr[i].title + '"!') : ('i = ' + i + ': "' + arr[i].title + '" != "' + q + '" → التالي'),
        msgEn: match ? ('i = ' + i + ': Matched "' + arr[i].title + '"!') : ('i = ' + i + ': "' + arr[i].title + '" != "' + q + '" -> next')
      });
      if (match) return frames;
    }
    frames.push({ arr: cloneArray(arr), cur: -1, foundIdx: -1, msgAr: 'غير موجود → -1 (O(n))', msgEn: 'Not found -> return -1 (O(n))' });
    return frames;
  }

  function buildInsertionFrames(startArr) {
    var arr = cloneArray(startArr);
    var frames = [{ arr: cloneArray(arr), sortedUpTo: 0, cur: 0, cmp: -1, msgAr: 'البداية: أول عنصر مرتب.', msgEn: 'Start: First item sorted.' }];
    for (var i = 1; i < arr.length; i++) {
      var key = arr[i], j = i - 1;
      frames.push({ arr: cloneArray(arr), sortedUpTo: i - 1, cur: i, cmp: j, msgAr: 'i=' + i + ': key = #' + key.id, msgEn: 'i=' + i + ': Pick key = #' + key.id });
      while (j >= 0 && arr[j].id > key.id) {
        arr[j + 1] = arr[j]; arr[j] = key;
        frames.push({ arr: cloneArray(arr), sortedUpTo: i, cur: j, cmp: j + 1, msgAr: 'إزاحة #' + arr[j + 1].id + ' لليمين (--j)', msgEn: 'Shift #' + arr[j + 1].id + ' right (--j)' });
        j--;
      }
      arr[j + 1] = key;
      frames.push({ arr: cloneArray(arr), sortedUpTo: i, cur: j + 1, cmp: -1, msgAr: 'تم وضع key #' + key.id + ' في [' + (j + 1) + '].', msgEn: 'Placed #' + key.id + ' at [' + (j + 1) + '].' });
    }
    frames.push({ arr: cloneArray(arr), sortedUpTo: arr.length - 1, cur: -1, cmp: -1, msgAr: 'اكتمل الترتيب! جاهز للبحث الثنائي.', msgEn: 'Sorted! Ready for Binary Search.' });
    return frames;
  }

  function buildBinaryFrames(arr, targetId) {
    var frames = [], left = 0, right = arr.length - 1;
    while (left <= right) {
      var mid = left + Math.floor((right - left) / 2), midId = arr[mid].id;
      if (midId === targetId) {
        frames.push({ arr: cloneArray(arr), left: left, mid: mid, right: right, foundIdx: mid, msgAr: 'L=' + left + ', M=' + mid + ', R=' + right + ': وجدنا #' + targetId + '!', msgEn: 'L=' + left + ', M=' + mid + ', R=' + right + ': Found #' + targetId + '!' });
        return frames;
      } else if (midId < targetId) {
        frames.push({ arr: cloneArray(arr), left: left, mid: mid, right: right, foundIdx: -1, msgAr: 'L=' + left + ', M=' + mid + ' (#' + midId + ' < ' + targetId + '), R=' + right + ' → left = mid + 1', msgEn: 'L=' + left + ', M=' + mid + ' (#' + midId + ' < ' + targetId + '), R=' + right + ' -> left = mid + 1' });
        left = mid + 1;
      } else {
        frames.push({ arr: cloneArray(arr), left: left, mid: mid, right: right, foundIdx: -1, msgAr: 'L=' + left + ', M=' + mid + ' (#' + midId + ' > ' + targetId + '), R=' + right + ' → right = mid - 1', msgEn: 'L=' + left + ', M=' + mid + ' (#' + midId + ' > ' + targetId + '), R=' + right + ' -> right = mid - 1' });
        right = mid - 1;
      }
    }
    frames.push({ arr: cloneArray(arr), left: left, mid: -1, right: right, foundIdx: -1, msgAr: 'left > right → غير موجود (-1)', msgEn: 'left > right -> not found (-1)' });
    return frames;
  }

  function simulateCinInput(rawInput, minVal, maxVal) {
    var s = String(rawInput == null ? '' : rawInput), trimmed = s.replace(/^\s+/, '');
    if (!trimmed.length) return { status: 'FAILBIT', streamState: 'empty / EOF', action: 'cin.clear() + cin.ignore()', msgAr: 'إدخال فارغ: يعيد الطلب بأمان.', msgEn: 'Empty input: re-prompts safely.' };
    var m = trimmed.match(/^([+-]?\d+)(.*)$/);
    if (!m) {
      return {
        status: 'FAILBIT', streamState: 'std::cin.fail() == true',
        action: 'std::cin.clear(); std::cin.ignore(max, "\\n");',
        msgAr: 'فشل std::cin >> value على "' + s + '"! لولا cin.clear() + cin.ignore() لدخل البرنامج في Infinite Loop.',
        msgEn: 'std::cin >> value FAILED on "' + s + '"! InputUtils clears failbit, flushes buffer, and re-prompts safely.'
      };
    }
    var val = parseInt(m[1], 10), rest = m[2];
    if (rest && rest.length > 0) {
      return {
        status: 'PEEK_REJECT', streamState: 'read ' + val + ', cin.peek() saw "' + rest[0] + '"',
        action: 'clearInputBuffer() — reject trailing "' + rest + '"',
        msgAr: 'std::cin.peek() اكتشف أحرفاً زائدة "' + rest + '" (مثل 12abc) ورفضها!',
        msgEn: 'std::cin.peek() caught trailing "' + rest + '" after ' + val + ' and flushed it!'
      };
    }
    if (val < minVal || val > maxVal) {
      return {
        status: 'OUT_OF_RANGE', streamState: 'good(), value=' + val + ' outside [' + minVal + '..' + maxVal + ']',
        action: 'Print Out of range & re-prompt',
        msgAr: 'الرقم ' + val + ' خارج النطاق (' + minVal + ' - ' + maxVal + '). يرفضه بأمان ويعيد الطلب.',
        msgEn: val + ' is outside [' + minVal + '..' + maxVal + ']. Rejected cleanly without crashing.'
      };
    }
    return { status: 'ACCEPTED', streamState: 'good(), returned ' + val, action: 'return ' + val + ';', msgAr: 'إدخال سليم! تم قبول ' + val + '.', msgEn: 'Valid input! Returned ' + val + ' cleanly.' };
  }

  var ssState = {
    subTab: 'algo',
    algoMode: 'insertion',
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
    function stopAuto() { if (autoTimer) { clearInterval(autoTimer); autoTimer = null; } }

    function draw() {
      ensureFrames();
      var frame = ssState.frames[Math.min(ssState.stepIdx, ssState.frames.length - 1)] || { arr: ssState.arr };
      var displayArr = frame.arr || ssState.arr;
      var sortedNow = isArraySortedById(ssState.arr);

      var html = '<div class="pga-wrap">';
      html += renderTopBar({
        pgId: 'search-sort-input',
        ownerId: 'abdullah',
        titleAr: '10. البحث والترتيب، حماية الإدخال وبيانات البداية',
        titleEn: '10. Search, Sort, std::cin Guard & SampleData',
        ownerName: 'Abdullah, Ahmed Sameh & Amr',
        file: 'SearchSort.cpp, InputUtils.cpp & SampleData.cpp',
        dsTag: 'Algorithms + Input Guard + Data',
        complexity: 'O(n) / O(n²) / O(log n)'
      });

      html += '<div class="pga-2col">';
      // Left 60% Stage
      html += '  <div class="pga-card" style="display:flex;flex-direction:column;gap:12px;">';
      html += '    <div class="pga-tabs">';
      html += '      <button type="button" class="pga-btn ' + (ssState.subTab === 'algo' ? 'active' : '') + '" data-ss-tab="algo">1. ' + esc(t('البحث والترتيب', 'Search & Sort')) + '</button>';
      html += '      <button type="button" class="pga-btn ' + (ssState.subTab === 'cin' ? 'active' : '') + '" data-ss-tab="cin">2. ' + esc(t('درع std::cin', 'std::cin Crash Shield')) + '</button>';
      html += '      <button type="button" class="pga-btn ' + (ssState.subTab === 'sample' ? 'active' : '') + '" data-ss-tab="sample">3. ' + esc(t('20 فيلم SampleData', '20 SampleData Movies')) + '</button>';
      html += '    </div>';

      if (ssState.subTab === 'algo') {
        html += '    <div class="pga-controls">';
        html += '      <button type="button" class="pga-btn ' + (ssState.algoMode === 'linear' ? 'active' : '') + '" data-algo-mode="linear">Linear Search</button>';
        html += '      <button type="button" class="pga-btn ' + (ssState.algoMode === 'insertion' ? 'active' : '') + '" data-algo-mode="insertion">Insertion Sort</button>';
        html += '      <button type="button" class="pga-btn ' + (ssState.algoMode === 'binary' ? 'active' : '') + '" data-algo-mode="binary">Binary Search</button>';
        html += '      <button type="button" id="ssShuffleBtn" class="pga-btn warn">' + esc(t('بعثرة', 'Shuffle')) + '</button>';
        html += '    </div>';

        html += '    <div class="pga-controls">';
        if (ssState.algoMode === 'linear') {
          html += '      <input type="text" id="ssTitleInput" class="pga-input" value="' + esc(ssState.titleQuery) + '" placeholder="Title e.g. Gladiator" />';
          html += '      <button type="button" id="ssRunModeBtn" class="pga-btn primary">' + esc(t('تجهيز', 'Run')) + '</button>';
        } else if (ssState.algoMode === 'binary') {
          html += '      <input type="number" id="ssIdInput" class="pga-input" value="' + esc(ssState.idQuery) + '" placeholder="ID e.g. 106" />';
          html += '      <button type="button" id="ssRunModeBtn" class="pga-btn primary">' + esc(t('تجهيز', 'Run')) + '</button>';
          if (!sortedNow) {
            html += '      <span class="pga-pill bad">' + esc(t('المصفوفة غير مرتبة!', 'Unsorted!')) + '</span>';
            html += '      <button type="button" id="ssQuickSortBtn" class="pga-btn success">' + esc(t('رتّب أولاً', 'Sort First')) + '</button>';
          }
        } else {
          html += '      <button type="button" id="ssApplySortBtn" class="pga-btn success">' + esc(t('تطبيق الترتيب', 'Commit Sorted')) + '</button>';
        }
        html += '    </div>';

        html += '    <div class="pga-controls">';
        html += '      <button type="button" id="ssPrevBtn" class="pga-btn"' + (ssState.stepIdx <= 0 ? ' disabled' : '') + '>' + esc(t('السابق', 'Prev')) + '</button>';
        html += '      <button type="button" id="ssNextBtn" class="pga-btn primary"' + (ssState.stepIdx >= ssState.frames.length - 1 ? ' disabled' : '') + '>' + esc(t('التالي', 'Next')) + '</button>';
        html += '      <button type="button" id="ssPlayBtn" class="pga-btn violet">' + esc(t('تشغيل ▶', 'Play ▶')) + '</button>';
        html += '      <button type="button" id="ssResetStepBtn" class="pga-btn">' + esc(t('إعادة', 'Reset')) + '</button>';
        html += '      <span class="pga-pill">' + (ssState.stepIdx + 1) + ' / ' + ssState.frames.length + '</span>';
        html += '    </div>';

        html += '    <div class="pga-arr">';
        displayArr.forEach(function (m, idx) {
          var cls = 'pga-cell', badges = [];
          if (ssState.algoMode === 'linear') {
            if (frame.foundIdx === idx) cls += ' found';
            else if (frame.cur === idx) cls += ' cur';
            if (frame.cur === idx) badges.push('<span class="pga-pill" style="padding:1px 6px;font-size:10px;">i=' + idx + '</span>');
          } else if (ssState.algoMode === 'insertion') {
            if (frame.sortedUpTo != null && idx <= frame.sortedUpTo) cls += ' sorted';
            if (frame.cur === idx) { cls += ' cur'; badges.push('<span class="pga-pill" style="padding:1px 6px;font-size:10px;">key</span>'); }
            else if (frame.cmp === idx) { cls += ' cmp'; badges.push('<span class="pga-pill warn" style="padding:1px 6px;font-size:10px;">shift</span>'); }
          } else {
            if (frame.foundIdx === idx) cls += ' found';
            else if (frame.mid === idx) cls += ' cur';
            else if (frame.left != null && (idx < frame.left || idx > frame.right)) cls += ' dim';
            if (frame.left === idx) badges.push('<span class="pga-pill" style="padding:1px 5px;font-size:10px;">L</span>');
            if (frame.mid === idx) badges.push('<span class="pga-pill violet" style="padding:1px 5px;font-size:10px;">M</span>');
            if (frame.right === idx) badges.push('<span class="pga-pill bad" style="padding:1px 5px;font-size:10px;">R</span>');
          }
          html += '<div class="' + cls + '">';
          html += '  <div style="font-size:10px;color:#64748B;">[' + idx + ']</div>';
          html += '  <div style="font-weight:800;font-size:14px;color:#0284C7;">#' + m.id + '</div>';
          html += '  <div style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:82px;font-weight:600;">' + esc(m.title) + '</div>';
          if (badges.length) html += '<div style="margin-top:4px;display:flex;gap:2px;justify-content:center;">' + badges.join('') + '</div>';
          html += '</div>';
        });
        html += '    </div>';
        html += '    <div class="pga-log">' + esc(t(frame.msgAr || '', frame.msgEn || '')) + '</div>';
      } else if (ssState.subTab === 'cin') {
        var res = simulateCinInput(ssState.cinInput, 1, 15);
        html += '    <div class="pga-controls">';
        html += '      <span style="font-weight:800;font-size:13px;">readInt("Choice", 1, 15):</span>';
        html += '      <input type="text" id="cinTestInput" class="pga-input" value="' + esc(ssState.cinInput) + '" placeholder="abc, 99, 12abc, 7" />';
        html += '      <button type="button" id="cinRunBtn" class="pga-btn primary">' + esc(t('اختبار', 'Test')) + '</button>';
        html += '      <button type="button" class="pga-btn danger" data-cin-preset="abc">\'abc\'</button>';
        html += '      <button type="button" class="pga-btn warn" data-cin-preset="99">\'99\'</button>';
        html += '      <button type="button" class="pga-btn warn" data-cin-preset="12abc">\'12abc\'</button>';
        html += '      <button type="button" class="pga-btn success" data-cin-preset="7">\'7\'</button>';
        html += '    </div>';

        html += '    <div class="pga-grid2">';
        html += '      <div class="pga-subcard" style="background:#FFF1F2;border-color:#FECDD3;">';
        html += '        <div style="font-weight:800;color:#BE123C;margin-bottom:6px;">' + esc(t('بدون InputUtils (تعطل!)', 'Without InputUtils (Crash!)')) + '</div>';
        html += '        <div style="font-size:12.5px;color:#881337;" dir="ltr">';
        if (res.status === 'FAILBIT') html += '<strong>INFINITE LOOP!</strong> std::cin failbit stays true forever on "' + esc(ssState.cinInput) + '".';
        else if (res.status === 'PEEK_REJECT') html += '<strong>CORRUPTED NEXT READ!</strong> Reads 12 and leaves "abc" in buffer.';
        else if (res.status === 'OUT_OF_RANGE') html += '<strong>OUT OF BOUNDS!</strong> Accepted 99 for a 1–15 menu.';
        else html += 'Works for "7", but any typo like "abc" breaks the program.';
        html += '        </div>';
        html += '      </div>';

        html += '      <div class="pga-subcard" style="background:#ECFDF5;border-color:#A7F3D0;">';
        html += '        <div style="font-weight:800;color:#15803D;margin-bottom:6px;">' + esc(t('مع درع InputUtils (آمن)', 'With InputUtils Shield (Safe)')) + '</div>';
        html += '        <div style="margin-bottom:6px;" dir="ltr"><span class="pga-pill ' + (res.status === 'ACCEPTED' ? 'ok' : 'warn') + '">' + esc(res.status) + '</span> <code style="background:#FFFFFF;color:#0F172A;border-color:#CBD5E1;">' + esc(res.streamState) + '</code></div>';
        html += '        <div style="font-size:12px;color:#0F172A;">' + esc(t(res.msgAr, res.msgEn)) + '</div>';
        html += '      </div>';
        html += '    </div>';
      } else {
        var q = ssState.sampleFilter.trim().toLowerCase();
        var filtered = SAMPLE_20_MOVIES.filter(function (row) {
          return !q || String(row[0]).includes(q) || row[1].toLowerCase().includes(q) || row[2].toLowerCase().includes(q);
        });
        html += '    <div class="pga-controls">';
        html += '      <span class="pga-pill ok">20 Movies (101–120)</span>';
        html += '      <span class="pga-pill">4 Halls</span>';
        html += '      <span class="pga-pill violet">12 Schedules</span>';
        html += '      <span class="pga-pill warn">6 Tickets</span>';
        html += '      <input type="search" id="sdFilterInput" class="pga-input" value="' + esc(ssState.sampleFilter) + '" placeholder="' + esc(t('بحث في الـ 20 فيلماً...', 'Filter 20 movies...')) + '" />';
        html += '    </div>';
        html += '    <div style="max-height:270px;overflow:auto;border:1.5px solid #E2E8F0;border-radius:12px;">';
        html += '      <table class="pga-table"><thead><tr><th>ID</th><th>Title</th><th>Genre</th><th>Mins</th><th>Rating</th><th>Loaded Into</th></tr></thead><tbody>';
        filtered.forEach(function (r) {
          html += '<tr><td dir="ltr"><strong>' + r[0] + '</strong></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + r[3] + '</td><td>' + r[4] + '</td><td dir="ltr" style="font-size:11px;color:#0284C7;font-weight:700;">SLL + AVL + Graph</td></tr>';
        });
        html += '      </tbody></table>';
        html += '    </div>';
      }
      html += '  </div>';

      // Right 40% Side Panel
      html += renderSidePanel('search-sort-input', {
        headingAr: 'لماذا 3 خوارزميات + درع الإدخال؟',
        headingEn: 'Why these Algorithms & Input Guard?',
        bodyAr: 'الأفلام غير مرتبة بالاسم لذا نبحث بالعنوان عبر Linear Search O(n)، ونرتبها بالرقم عبر Insertion Sort O(n²) لكي يعمل Binary Search O(log n). ودوال InputUtils تمنع تعطل std::cin في أي إدخال خاطئ (Rule 5).',
        bodyEn: 'Movie titles are unsorted, requiring Linear Search O(n). Insertion Sort O(n²) sorts by ID so Binary Search runs in O(log n) with overflow-safe mid calculation. InputUtils enforces Rule 5 crash-proof input.',
        bullets: [
          { tag: 'Binary Search', ar: 'mid = left + (right - left) / 2 يمنع overflow.', en: 'mid = left + (right - left) / 2 prevents integer overflow.' },
          { tag: 'cin.clear + ignore', ar: 'يمسح failbit ويفرغ السطر حتى لا يتعطل البرنامج عند إدخال "abc".', en: 'Resets failbit and flushes newline so "abc" never loops infinitely.' }
        ]
      }, {
        fileLabel: ssState.subTab === 'cin' ? 'src/InputUtils.cpp' : (ssState.subTab === 'sample' ? 'src/SampleData.cpp' : 'src/SearchSort.cpp'),
        code: ssState.subTab === 'cin' ? [
          'static void clearInputBuffer() {',
          '    std::cin.clear();',
          '    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), \'\\n\');',
          '}',
          'if (std::cin >> value) {',
          '    char nextChar = static_cast<char>(std::cin.peek());',
          '    if (nextChar == \'\\n\' || nextChar == \'\\r\' || nextChar == EOF) {',
          '        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), \'\\n\');',
          '        if (minVal > maxVal || (value >= minVal && value <= maxVal)) return value;',
          '    } else clearInputBuffer();',
          '} else clearInputBuffer();'
        ].join('\n') : (ssState.subTab === 'sample' ? [
          'for (int i = 0; i < 20; ++i) {',
          '    Movie m(seeds[i].id, seeds[i].title, seeds[i].genre,',
          '            seeds[i].durationMins, seeds[i].rating);',
          '    movieList.insertMovie(m);',
          '    movieIndex.insert(m);',
          '    cinemaGraph.addVertex(m.id, "MOVIE", seeds[i].title);',
          '}'
        ].join('\n') : [
          'int linearSearchByTitle(const Movie* movies, int count, const std::string& title) {',
          '    for (int i = 0; i < count; ++i)',
          '        if (movies[i].title == title) return i;',
          '    return -1;',
          '}',
          'int binarySearchById(const Movie* movies, int count, int targetId) {',
          '    int left = 0, right = count - 1;',
          '    while (left <= right) {',
          '        int mid = left + (right - left) / 2;',
          '        if (movies[mid].id == targetId) return mid;',
          '        else if (movies[mid].id < targetId) left = mid + 1;',
          '        else right = mid - 1;',
          '    }',
          '    return -1;',
          '}'
        ].join('\n')),
        annotations: [
          { tag: 'Rule 5 & Rule 7', ar: 'لا تعطل في std::cin + 20 سجل جاهز عند التشغيل.', en: 'Zero input crashes + 20 preloaded records on startup.' }
        ]
      });

      html += '</div></div>';
      container.innerHTML = html;

      container.querySelectorAll('[data-ss-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () { stopAuto(); ssState.subTab = btn.getAttribute('data-ss-tab'); draw(); });
      });

      if (ssState.subTab === 'algo') {
        container.querySelectorAll('[data-algo-mode]').forEach(function (btn) {
          btn.addEventListener('click', function () { stopAuto(); ssState.algoMode = btn.getAttribute('data-algo-mode'); ssState.frames = []; ensureFrames(); draw(); });
        });
        container.querySelector('#ssShuffleBtn').addEventListener('click', function () {
          stopAuto();
          for (var i = ssState.arr.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1)), tmp = ssState.arr[i];
            ssState.arr[i] = ssState.arr[j]; ssState.arr[j] = tmp;
          }
          ssState.frames = []; ensureFrames(); draw();
        });
        var runBtn = container.querySelector('#ssRunModeBtn');
        if (runBtn) {
          runBtn.addEventListener('click', function () {
            stopAuto();
            var ti = container.querySelector('#ssTitleInput'), ii = container.querySelector('#ssIdInput');
            if (ti) ssState.titleQuery = ti.value;
            if (ii) ssState.idQuery = parseInt(ii.value, 10) || 106;
            ssState.frames = []; ensureFrames(); draw();
          });
        }
        var quickSortBtn = container.querySelector('#ssQuickSortBtn');
        if (quickSortBtn) {
          quickSortBtn.addEventListener('click', function () { stopAuto(); ssState.arr.sort(function (a, b) { return a.id - b.id; }); ssState.frames = []; ensureFrames(); draw(); });
        }
        var applySortBtn = container.querySelector('#ssApplySortBtn');
        if (applySortBtn) {
          applySortBtn.addEventListener('click', function () { stopAuto(); ssState.arr.sort(function (a, b) { return a.id - b.id; }); ssState.frames = []; ensureFrames(); ssState.stepIdx = ssState.frames.length - 1; draw(); });
        }
        container.querySelector('#ssPrevBtn').addEventListener('click', function () { stopAuto(); if (ssState.stepIdx > 0) { ssState.stepIdx--; draw(); } });
        container.querySelector('#ssNextBtn').addEventListener('click', function () { stopAuto(); if (ssState.stepIdx < ssState.frames.length - 1) { ssState.stepIdx++; draw(); } });
        container.querySelector('#ssResetStepBtn').addEventListener('click', function () { stopAuto(); ssState.stepIdx = 0; draw(); });
        container.querySelector('#ssPlayBtn').addEventListener('click', function () {
          if (autoTimer) { stopAuto(); return; }
          if (ssState.stepIdx >= ssState.frames.length - 1) ssState.stepIdx = 0;
          autoTimer = setInterval(function () {
            if (!container.isConnected) { stopAuto(); return; }
            if (ssState.stepIdx < ssState.frames.length - 1) { ssState.stepIdx++; draw(); }
            else stopAuto();
          }, 650);
        });
      } else if (ssState.subTab === 'cin') {
        var cinIn = container.querySelector('#cinTestInput');
        container.querySelector('#cinRunBtn').addEventListener('click', function () { ssState.cinInput = cinIn.value; draw(); });
        container.querySelectorAll('[data-cin-preset]').forEach(function (btn) {
          btn.addEventListener('click', function () { ssState.cinInput = btn.getAttribute('data-cin-preset'); draw(); });
        });
      } else {
        var sdIn = container.querySelector('#sdFilterInput');
        sdIn.addEventListener('input', function () {
          ssState.sampleFilter = sdIn.value; draw();
          var again = container.querySelector('#sdFilterInput');
          if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
        });
      }

      wireSideAndComplete(container, 'search-sort-input', 'إتقان البحث والترتيب وحماية الإدخال', 'Mastered SearchSort, InputUtils & SampleData', draw);
    }

    registerLangSync('search-sort-input', container, draw);
    draw();
  }

  /* ==========================================================================
   * REGISTER PLAYGROUNDS 7..10
   * ========================================================================== */
  app.registerPlayground({
    id: 'avl', order: 7, ownerId: 'ali', ownerName: 'Ali Ebrahim DS',
    file: 'include/AVLTree.h & src/AVLTree.cpp',
    titleAr: '7. شجرة AVL المتوازنة', titleEn: '7. AVL Tree (ID Index)',
    dsTag: 'AVL Tree', complexity: 'O(log n)', render: renderAVLPlayground
  });

  app.registerPlayground({
    id: 'hashtable', order: 8, ownerId: 'ali', ownerName: 'Ali Ebrahim DS',
    file: 'include/HashTable.h & src/HashTable.cpp',
    titleAr: '8. جدول التجزئة (Hash Table)', titleEn: '8. Hash Table (Tickets)',
    dsTag: 'Hash Table (31)', complexity: 'O(1) avg', render: renderHashPlayground
  });

  app.registerPlayground({
    id: 'graph', order: 9, ownerId: 'kareem', ownerName: 'Kareem',
    file: 'include/Graph.h & src/Graph.cpp',
    titleAr: '9. الرسم البياني للعلاقات (Graph)', titleEn: '9. Cinema Graph (Adj List)',
    dsTag: 'Graph (Adj List)', complexity: 'O(V + E)', render: renderGraphPlayground
  });

  app.registerPlayground({
    id: 'search-sort-input', order: 10, ownerId: 'abdullah', ownerName: 'Abdullah, Ahmed Sameh & Amr',
    file: 'SearchSort.cpp, InputUtils.cpp & SampleData.cpp',
    titleAr: '10. البحث والترتيب + InputUtils', titleEn: '10. Search, Sort & Input Guard',
    dsTag: 'Algorithms & Utils', complexity: 'O(n) / O(n²) / O(log n)', render: renderSearchSortPlayground
  });
})();
