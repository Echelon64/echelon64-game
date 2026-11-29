(function() {
  if (window.__ECHELON_RELEASE_FIX__) return;
  window.__ECHELON_RELEASE_FIX__ = true;

  // 1. Clean corrupted DEMO balance and ELO object
  function fixStorage() {
    try {
      var raw = localStorage.getItem('echelon64_state');
      var st = raw ? JSON.parse(raw) : {};
      if (typeof st.demo !== 'number' || isNaN(st.demo) || st.demo >= 1500) {
        st.demo = 100;
      }
      if (!st.elo || typeof st.elo !== 'object') {
        var base = typeof st.elo === 'number' ? st.elo : 1200;
        st.elo = { total: base, int: base, rus: base, chs: base };
      } else {
        st.elo.total = Number(st.elo.total) || 1200;
        st.elo.int = Number(st.elo.int) || 1200;
        st.elo.rus = Number(st.elo.rus) || 1200;
        st.elo.chs = Number(st.elo.chs) || 1200;
      }
      if (!st.flag || st.flag === 'undefined') st.flag = '🇷🇺';
      if (!st.name || st.name === 'undefined') st.name = 'Игрок';
      localStorage.setItem('echelon64_state', JSON.stringify(st));
    } catch (e) {}
  }
  fixStorage();

  // Fix [object Object] in header/arena player card
  setInterval(function() {
    document.querySelectorAll('*').forEach(function(el) {
      if (el.children.length === 0 && el.textContent && el.textContent.indexOf('[object Object]') !== -1) {
        try {
          var st = JSON.parse(localStorage.getItem('echelon64_state') || '{}');
          var eloVal = (st.elo && typeof st.elo === 'object') ? (st.elo.total || 1200) : (st.elo || 1200);
          el.textContent = el.textContent.replace(/\[object Object\]/g, String(eloVal));
        } catch (e) {
          el.textContent = el.textContent.replace(/\[object Object\]/g, '1200');
        }
      }
    });
  }, 500);

  // 2. High-quality vector SVG Chess Pieces
  var CHESS_SVG = {
    K: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.65))"><g fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" fill="none" stroke="#eab308" stroke-width="1.3"/></g></svg>',
    Q: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.65))"><g fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2" fill="#eab308"/><circle cx="14" cy="9" r="2.2" fill="#eab308"/><circle cx="22.5" cy="8" r="2.2" fill="#eab308"/><circle cx="31" cy="9" r="2.2" fill="#eab308"/><circle cx="39" cy="12" r="2.2" fill="#eab308"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none" stroke="#eab308" stroke-width="1.3"/></g></svg>',
    R: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.65))"><g fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none" stroke="#eab308" stroke-width="1.3"/></g></svg>',
    B: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.65))"><g fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.3" fill="#eab308"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" fill="none" stroke="#eab308" stroke-width="1.5"/></g></svg>',
    N: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.65))"><g fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="15.5" r="1.2" fill="#eab308"/></g></svg>',
    P: '<svg viewBox="0 0 45 45" style="width:80%;height:80%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.65))"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#f8fafc" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/></svg>',
    k: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.75))"><g fill="#1e293b" stroke="#eab308" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#0f172a"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/><path d="M11.5 30c5.5-3 15.5-3 21 0M11.5 33.5c5.5-3 15.5-3 21 0M11.5 37c5.5-3 15.5-3 21 0" fill="none"/></g></svg>',
    q: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.75))"><g fill="#1e293b" stroke="#eab308" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2" fill="#eab308"/><circle cx="14" cy="9" r="2.2" fill="#eab308"/><circle cx="22.5" cy="8" r="2.2" fill="#eab308"/><circle cx="31" cy="9" r="2.2" fill="#eab308"/><circle cx="39" cy="12" r="2.2" fill="#eab308"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/></g></svg>',
    r: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.75))"><g fill="#1e293b" stroke="#eab308" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path d="M11 14h23" fill="none"/></g></svg>',
    b: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.75))"><g fill="#1e293b" stroke="#eab308" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.3" fill="#eab308"/><path d="M17.5 26h10M15 30h15M22.5 15.5v5M20 18h5" fill="none"/></g></svg>',
    n: '<svg viewBox="0 0 45 45" style="width:82%;height:82%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.75))"><g fill="#1e293b" stroke="#eab308" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><circle cx="15" cy="15.5" r="1.2" fill="#eab308"/></g></svg>',
    p: '<svg viewBox="0 0 45 45" style="width:80%;height:80%;filter:drop-shadow(0 3px 3px rgba(0,0,0,0.75))"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1e293b" stroke="#eab308" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };

  // 3. Strict discipline & time control selector + per-move timer reset
  var selectedDisc = 'int'; // 'int', 'rus', 'pod', 'chs'
  var selectedTime = 15;    // 15, 30, 180
  var perMoveMode = true;   // true for 15s / 30s per move, false for 3 min game

  document.addEventListener('click', function(e) {
    var btn = e.target.closest('button, .opt, .chip, .card-btn');
    if (!btn) return;
    var txt = (btn.textContent || '').toLowerCase();

    if (txt.indexOf('международ') !== -1 || txt.indexOf('international') !== -1) {
      selectedDisc = 'int';
    } else if (txt.indexOf('русск') !== -1 || txt.indexOf('russian') !== -1) {
      selectedDisc = 'rus';
    } else if (txt.indexOf('поддав') !== -1 || txt.indexOf('giveaway') !== -1) {
      selectedDisc = 'pod';
    } else if (txt.indexOf('шахмат') !== -1 || txt.indexOf('chess') !== -1) {
      selectedDisc = 'chs';
    }

    if (txt.indexOf('15с') !== -1 || txt.indexOf('15s') !== -1) {
      selectedTime = 15;
      perMoveMode = true;
    } else if (txt.indexOf('30с') !== -1 || txt.indexOf('30s') !== -1) {
      selectedTime = 30;
      perMoveMode = true;
    } else if (txt.indexOf('3 мин') !== -1 || txt.indexOf('3 min') !== -1) {
      selectedTime = 180;
      perMoveMode = false;
    }
  }, true);

  // Clean unified board engine
  var bState = [];
  var bTurn = 'w';
  var bSel = null;
  var bMoves = [];
  var bTimeLeft = 15;
  var bTimerId = null;

  function initMatchBoard() {
    bState = [];
    for (var r = 0; r < 8; r++) {
      bState[r] = [null, null, null, null, null, null, null, null];
    }
    if (selectedDisc === 'chs') {
      var backB = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
      var backW = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
      for (var c = 0; c < 8; c++) {
        bState[0][c] = backB[c];
        bState[1][c] = 'p';
        bState[6][c] = 'P';
        bState[7][c] = backW[c];
      }
    } else {
      for (var r2 = 0; r2 < 8; r2++) {
        for (var c2 = 0; c2 < 8; c2++) {
          if ((r2 + c2) % 2 === 1) {
            if (r2 < 3) bState[r2][c2] = 'b';
            else if (r2 > 4) bState[r2][c2] = 'w';
          }
        }
      }
    }
    bTurn = 'w';
    bSel = null;
    bMoves = [];
    resetMoveTimer();
    renderMatchBoard();
  }

  function resetMoveTimer() {
    if (!perMoveMode && bTimerId) return;
    bTimeLeft = selectedTime;
    updateTimerDisplay();
    if (bTimerId) clearInterval(bTimerId);
    bTimerId = setInterval(function() {
      var arenaScr = document.getElementById('scr-arena') || document.getElementById('arena-game');
      if (arenaScr && arenaScr.classList.contains('hide')) return;
      if (bTimeLeft > 0) {
        bTimeLeft--;
        updateTimerDisplay();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    var m = Math.floor(bTimeLeft / 60);
    var s = bTimeLeft % 60;
    var str = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    var tEl = document.getElementById('g-timer') || document.getElementById('timer');
    if (tEl) tEl.textContent = str;
    document.querySelectorAll('span, div, button').forEach(function(el) {
      if (el.children.length === 0 && /^\d{2}:\d{2}$/.test(el.textContent.trim())) {
        el.textContent = str;
      }
    });
  }

  function isWhitePiece(p) {
    if (!p) return false;
    return p === 'w' || p === 'W' || (p >= 'A' && p <= 'Z');
  }

  function getPieceMoves(r, c) {
    var p = bState[r][c];
    if (!p) return [];
    var w = isWhitePiece(p);
    var res = [];
    if (selectedDisc === 'chs') {
      var t = p.toUpperCase();
      var add = function(nr, nc) {
        if (nr < 0 || nr > 7 || nc < 0 || nc > 7) return false;
        var dst = bState[nr][nc];
        if (!dst) { res.push({ r: nr, c: nc }); return true; }
        if (isWhitePiece(dst) !== w) { res.push({ r: nr, c: nc, cap: true }); }
        return false;
      };
      if (t === 'P') {
        var dir = w ? -1 : 1;
        var startR = w ? 6 : 1;
        if (r + dir >= 0 && r + dir <= 7 && !bState[r + dir][c]) {
          res.push({ r: r + dir, c: c });
          if (r === startR && !bState[r + 2 * dir][c]) res.push({ r: r + 2 * dir, c: c });
        }
        [-1, 1].forEach(function(dc) {
          var nr = r + dir, nc = c + dc;
          if (nr >= 0 && nr <= 7 && nc >= 0 && nc <= 7 && bState[nr][nc] && isWhitePiece(bState[nr][nc]) !== w) {
            res.push({ r: nr, c: nc, cap: true });
          }
        });
      } else if (t === 'N') {
        [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(function(d) { add(r + d[0], c + d[1]); });
      } else if (t === 'K') {
        for (var dr = -1; dr <= 1; dr++) for (var dc2 = -1; dc2 <= 1; dc2++) if (dr || dc2) add(r + dr, c + dc2);
      } else {
        var dirs = [];
        if (t === 'R' || t === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
        if (t === 'B' || t === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
        dirs.forEach(function(d) {
          for (var k = 1; k < 8; k++) if (!add(r + d[0]*k, c + d[1]*k)) break;
        });
      }
    } else {
      var isKing = (p === 'W' || p === 'B');
      var stepDirs = [[-1,-1],[-1,1],[1,-1],[1,1]];
      stepDirs.forEach(function(d) {
        if (isKing && selectedDisc === 'int') {
          var jumped = null;
          for (var k = 1; k < 8; k++) {
            var nr = r + d[0]*k, nc = c + d[1]*k;
            if (nr < 0 || nr > 7 || nc < 0 || nc > 7) break;
            var cell = bState[nr][nc];
            if (!cell) {
              if (!jumped) res.push({ r: nr, c: nc });
              else res.push({ r: nr, c: nc, cap: jumped });
            } else if (isWhitePiece(cell) === w) {
              break;
            } else {
              if (jumped) break;
              jumped = { r: nr, c: nc };
            }
          }
        } else {
          var nr2 = r + d[0], nc2 = c + d[1];
          if (nr2 >= 0 && nr2 <= 7 && nc2 >= 0 && nc2 <= 7) {
            if (!bState[nr2][nc2]) {
              if (isKing || (w && d[0] === -1) || (!w && d[0] === 1)) {
                res.push({ r: nr2, c: nc2 });
              }
            } else if (isWhitePiece(bState[nr2][nc2]) !== w) {
              var jr = nr2 + d[0], jc = nc2 + d[1];
              if (jr >= 0 && jr <= 7 && jc >= 0 && jc <= 7 && !bState[jr][jc]) {
                res.push({ r: jr, c: jc, cap: { r: nr2, c: nc2 } });
              }
            }
          }
        }
      });
    }
    return res;
  }

  function renderMatchBoard() {
    var board = document.getElementById('board') || document.getElementById('arena-board');
    if (!board) return;
    board.innerHTML = '';
    board.style.display = 'grid';
    board.style.gridTemplateColumns = 'repeat(8, 1fr)';
    board.style.gridTemplateRows = 'repeat(8, 1fr)';
    board.style.aspectRatio = '1 / 1';

    var wCnt = 0, bCnt = 0;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement('div');
        var dark = (r + c) % 2 === 1;
        sq.style.background = dark ? '#1e3a8a' : '#dbeafe';
        sq.style.display = 'flex';
        sq.style.alignItems = 'center';
        sq.style.justifyContent = 'center';
        sq.style.position = 'relative';
        sq.style.cursor = 'pointer';

        if (bSel && bSel.r === r && bSel.c === c) {
          sq.style.boxShadow = 'inset 0 0 0 3px #facc15';
        }
        var mv = bMoves.find(function(m) { return m.r === r && m.c === c; });
        if (mv) {
          var dot = document.createElement('div');
          dot.style.width = mv.cap ? '70%' : '32%';
          dot.style.height = mv.cap ? '70%' : '32%';
          dot.style.borderRadius = '50%';
          dot.style.background = mv.cap ? 'rgba(239,68,68,0.45)' : 'rgba(250,204,21,0.85)';
          dot.style.position = 'absolute';
          dot.style.pointerEvents = 'none';
          sq.appendChild(dot);
        }

        var p = bState[r][c];
        if (p) {
          if (isWhitePiece(p)) wCnt++; else bCnt++;
          if (selectedDisc === 'chs') {
            var wrap = document.createElement('div');
            wrap.style.width = '100%';
            wrap.style.height = '100%';
            wrap.style.display = 'flex';
            wrap.style.alignItems = 'center';
            wrap.style.justifyContent = 'center';
            wrap.innerHTML = CHESS_SVG[p] || '';
            sq.appendChild(wrap);
          } else {
            var pc = document.createElement('div');
            var isW = (p === 'w' || p === 'W');
            var isK = (p === 'W' || p === 'B');
            pc.style.width = '78%';
            pc.style.height = '78%';
            pc.style.borderRadius = '50%';
            pc.style.background = isW
              ? 'radial-gradient(circle at 32% 28%, #ffffff, #e2e8f0 55%, #94a3b8)'
              : 'radial-gradient(circle at 32% 28%, #475569, #1e293b 55%, #090d16)';
            pc.style.boxShadow = '0 4px 8px rgba(0,0,0,0.6), inset 0 0 0 3px ' + (isK ? '#facc15' : (isW ? '#cbd5e1' : '#334155')) + ', inset 0 0 0 6px rgba(0,0,0,0.12)';
            pc.style.display = 'flex';
            pc.style.alignItems = 'center';
            pc.style.justifyContent = 'center';
            if (isK) {
              pc.innerHTML = '<span style="color:#facc15;font-size:16px;text-shadow:0 1px 3px #000">♛</span>';
            }
            sq.appendChild(pc);
          }
        }

        (function(rr, cc) {
          sq.onclick = function(ev) {
            ev.stopPropagation();
            handleSquareClick(rr, cc);
          };
        })(r, c);

        board.appendChild(sq);
      }
    }

    var scoreEl = document.getElementById('g-score');
    if (scoreEl) scoreEl.textContent = wCnt + ' : ' + bCnt;
    var statusEl = document.getElementById('g-status');
    if (statusEl) {
      var names = { int: 'Межд. шашки', rus: 'Русские шашки', pod: 'Поддавки', chs: 'Шахматы FIDE' };
      statusEl.textContent = (bTurn === 'w' ? 'Ваш ход (Белые' : 'Ход ИИ (Чёрные') + ' · ' + names[selectedDisc] + ')';
    }
  }

  function handleSquareClick(r, c) {
    if (bTurn !== 'w') return;
    var mv = bMoves.find(function(m) { return m.r === r && m.c === c; });
    if (mv && bSel) {
      applyMove(bSel.r, bSel.c, mv);
      bSel = null;
      bMoves = [];
      bTurn = 'b';
      if (perMoveMode) resetMoveTimer();
      renderMatchBoard();
      setTimeout(botMove, 600);
      return;
    }
    var p = bState[r][c];
    if (p && isWhitePiece(p)) {
      bSel = { r: r, c: c };
      bMoves = getPieceMoves(r, c);
      renderMatchBoard();
    }
  }

  function applyMove(fr, fc, mv) {
    var p = bState[fr][fc];
    bState[fr][fc] = null;
    if (mv.cap && typeof mv.cap === 'object') {
      bState[mv.cap.r][mv.cap.c] = null;
    }
    if (selectedDisc === 'chs') {
      if (p === 'P' && mv.r === 0) p = 'Q';
      if (p === 'p' && mv.r === 7) p = 'q';
    } else {
      if (p === 'w' && mv.r === 0) p = 'W';
      if (p === 'b' && mv.r === 7) p = 'B';
    }
    bState[mv.r][mv.c] = p;
  }

  function botMove() {
    var all = [];
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var p = bState[r][c];
        if (p && !isWhitePiece(p)) {
          var mvs = getPieceMoves(r, c);
          mvs.forEach(function(m) { all.push({ fr: r, fc: c, mv: m }); });
        }
      }
    }
    if (all.length > 0) {
      var caps = all.filter(function(x) { return x.mv.cap; });
      var pick = caps.length > 0 ? caps[Math.floor(Math.random() * caps.length)] : all[Math.floor(Math.random() * all.length)];
      applyMove(pick.fr, pick.fc, pick.mv);
    }
    bTurn = 'w';
    if (perMoveMode) resetMoveTimer();
    renderMatchBoard();
  }

  // Intercept "В БОЙ НА АРЕНУ" cleanly without "Шахматный модуль загружается"
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var t = (btn.textContent || '').toUpperCase();
    if (t.indexOf('В БОЙ') !== -1 || t.indexOf('BATTLE') !== -1 || t.indexOf('РЕВАНШ') !== -1) {
      e.stopImmediatePropagation();
      var setup = document.getElementById('arena-setup');
      var game = document.getElementById('arena-game');
      if (setup) setup.classList.add('hide');
      if (game) game.classList.remove('hide');
      setTimeout(initMatchBoard, 30);
    }
  }, true);

  // 4. Real Tactical Puzzles
  var PUZZLES = [
    {
      title: 'Задача #1 (Шашки): Ударный ход за Белых с прорывом в дамки! (+25 DEMO)',
      grid: [
        [0,0,0,0,0,0,0,0],
        [0,0,'b',0,'b',0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,'b',0,0,0,0,0],
        [0,'w',0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0]
      ],
      sol: { fr: 4, fc: 1, tr: 2, tc: 3 }
    },
    {
      title: 'Задача #2 (Шахматы): Мат чёрному королю в 1 ход ферзём! (+25 DEMO)',
      grid: [
        [0,0,0,0,'k',0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,'K',0,0,0],
        [0,0,0,0,0,0,0,'Q'],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0]
      ],
      sol: { fr: 3, fc: 7, tr: 1, tc: 4 }
    },
    {
      title: 'Задача #3 (Шашки): Двойной удар белой шашкой! (+25 DEMO)',
      grid: [
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,'b',0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,'b',0,0,0,0],
        [0,0,'w',0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0]
      ],
      sol: { fr: 5, fc: 2, tr: 3, tc: 4 }
    }
  ];
  var pIdx = 0;
  var pSel = null;
  var pSolved = false;

  function renderPuzzleBoard() {
    var pb = document.getElementById('puz-board');
    if (!pb) return;
    var puz = PUZZLES[pIdx % PUZZLES.length];
    var desc = document.getElementById('puz-desc') || pb.previousElementSibling;
    if (desc) desc.textContent = puz.title;

    pb.innerHTML = '';
    pb.style.display = 'grid';
    pb.style.gridTemplateColumns = 'repeat(8, 1fr)';
    pb.style.gridTemplateRows = 'repeat(8, 1fr)';

    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement('div');
        sq.style.background = (r + c) % 2 === 1 ? '#1e3a8a' : '#dbeafe';
        sq.style.display = 'flex';
        sq.style.alignItems = 'center';
        sq.style.justifyContent = 'center';
        sq.style.cursor = 'pointer';
        if (pSel && pSel.r === r && pSel.c === c) {
          sq.style.boxShadow = 'inset 0 0 0 3px #facc15';
        }
        var val = puz.grid[r][c];
        if (val) {
          if (CHESS_SVG[val]) {
            sq.innerHTML = CHESS_SVG[val];
          } else {
            var disc = document.createElement('div');
            disc.style.width = '76%';
            disc.style.height = '76%';
            disc.style.borderRadius = '50%';
            disc.style.background = val === 'w'
              ? 'radial-gradient(circle at 32% 28%, #ffffff, #cbd5e1)'
              : 'radial-gradient(circle at 32% 28%, #475569, #0f172a)';
            disc.style.boxShadow = '0 3px 6px rgba(0,0,0,0.6)';
            sq.appendChild(disc);
          }
        }
        (function(rr, cc) {
          sq.onclick = function() {
            if (pSolved) return;
            var cur = puz.grid[rr][cc];
            if (cur && (cur === 'w' || cur === 'Q' || cur === 'K')) {
              pSel = { r: rr, c: cc };
              renderPuzzleBoard();
            } else if (pSel) {
              if (pSel.r === puz.sol.fr && pSel.c === puz.sol.fc && rr === puz.sol.tr && cc === puz.sol.tc) {
                pSolved = true;
                if (desc) desc.textContent = '✅ Верно! Комбинация решена! +25 DEMO начислено!';
                try {
                  var st = JSON.parse(localStorage.getItem('echelon64_state') || '{}');
                  st.demo = (Number(st.demo) || 100) + 25;
                  localStorage.setItem('echelon64_state', JSON.stringify(st));
                } catch (e) {}
              } else {
                if (desc) desc.textContent = '❌ Неточный ход! Попробуйте найти лучший удар за Белых.';
              }
              pSel = null;
              renderPuzzleBoard();
            }
          };
        })(r, c);
        pb.appendChild(sq);
      }
    }
  }

  document.addEventListener('click', function(e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var t = (btn.textContent || '').toLowerCase();
    if (t.indexOf('задач') !== -1 || t.indexOf('puzzle') !== -1) {
      setTimeout(renderPuzzleBoard, 50);
    }
    if (t.indexOf('следующая задача') !== -1 || t.indexOf('next puzzle') !== -1) {
      e.stopImmediatePropagation();
      pIdx++;
      pSel = null;
      pSolved = false;
      renderPuzzleBoard();
    }
  }, true);

  // 5. Honest Invite System (Native Share + No infinite DEMO farming)
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('button');
    if (!btn) return;
    var t = (btn.textContent || '').toLowerCase();
    if (t.indexOf('пригласить друга') !== -1 || t.indexOf('invite friend') !== -1) {
      e.stopImmediatePropagation();
      e.preventDefault();
      var uid = 'EC' + Math.floor(1000 + Math.random() * 9000);
      try {
        var st = JSON.parse(localStorage.getItem('echelon64_state') || '{}');
        if (!st.uid) { st.uid = uid; localStorage.setItem('echelon64_state', JSON.stringify(st)); }
        else uid = st.uid;
      } catch (err) {}
      var link = 'https://echelon64.github.io/echelon64-game/?ref=' + uid;
      if (navigator.share) {
        navigator.share({
          title: 'ECHELON 64 — Шашки и Шахматы',
          text: 'Сыграй со мной в шашки и шахматы в клубе ECHELON 64! Бонус +50 DEMO по ссылке:',
          url: link
        }).catch(function() {});
      } else {
        if (navigator.clipboard) navigator.clipboard.writeText(link).catch(function() {});
        alert('Ваша персональная ссылка-приглашение скопирована:\n\n' + link + '\n\nОтправьте её другу в Telegram или WhatsApp! Бонус +50 DEMO начисляется, когда друг перейдёт по ссылке.');
      }
    }
  }, true);
})();
