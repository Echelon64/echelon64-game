(function() {
  var disc = 'rus';
  var turn = 'w', sel = null, board = [], timerInt = null, sec = 15, activeMatch = null;

  var CHESS_SVG = {
    wK: '<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/></g></svg>',
    wQ: '<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/></g></svg>',
    wR: '<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/></g></svg>',
    wB: '<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/></g></svg>',
    wN: '<svg viewBox="0 0 45 45"><g fill="#fff" stroke="#1e293b" stroke-width="1.8" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></g></svg>',
    wP: '<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#1e293b" stroke-width="1.8"/></svg>',
    bK: '<svg viewBox="0 0 45 45"><g fill="#1e293b" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6M20 8h5"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z"/></g></svg>',
    bQ: '<svg viewBox="0 0 45 45"><g fill="#1e293b" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round"><circle cx="6" cy="12" r="2.2"/><circle cx="14" cy="9" r="2.2"/><circle cx="22.5" cy="8" r="2.2"/><circle cx="31" cy="9" r="2.2"/><circle cx="39" cy="12" r="2.2"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-14V25L7 14l2 12z"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/></g></svg>',
    bR: '<svg viewBox="0 0 45 45"><g fill="#1e293b" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/></g></svg>',
    bB: '<svg viewBox="0 0 45 45"><g fill="#1e293b" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><circle cx="22.5" cy="8" r="2.5"/></g></svg>',
    bN: '<svg viewBox="0 0 45 45"><g fill="#1e293b" stroke="#f59e0b" stroke-width="1.6" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/></g></svg>',
    bP: '<svg viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#1e293b" stroke="#f59e0b" stroke-width="1.6"/></svg>'
  };

  function fixBetGrid() {
    var grid = document.getElementById('bet-grid');
    if (!grid || grid.children.length > 0) return;
    var st = {};
    try { st = JSON.parse(localStorage.getItem('echelon_v3') || '{}'); } catch(e) {}
    var cur = st.cur || 'DEMO', bet = st.bet || 25;
    grid.innerHTML = [10, 25, 50, 100, 250, 500].map(function(b) {
      var act = bet === b;
      return '<button type="button" data-bet="' + b + '" style="padding:8px;border-radius:9px;border:1px solid ' + (act?'#f59e0b':'#334155') + ';background:' + (act?'rgba(245,158,11,.2)':'#0f172a') + ';color:#fff;font-weight:700;">' + b + ' ' + cur + '</button>';
    }).join('');
    grid.querySelectorAll('[data-bet]').forEach(function(btn) {
      btn.onclick = function() {
        st.bet = Number(btn.getAttribute('data-bet'));
        try { localStorage.setItem('echelon_v3', JSON.stringify(st)); } catch(e) {}
        grid.innerHTML = '';
        fixBetGrid();
        var sbtn = document.getElementById('pvp-start-btn');
        if (sbtn) sbtn.textContent = '⚔️ НАЙТИ СОПЕРНИКА (' + st.bet + ' ' + (st.cur || 'DEMO') + ')';
      };
    });
  }

  function bindDisciplineButtons() {
    document.querySelectorAll('#scr-arena button, #scr-arena .disc-btn, #scr-arena [data-disc]').forEach(function(b) {
      if (b.dataset.pvpDisc) return;
      var t = b.textContent.toLowerCase();
      var code = null;
      if (t.indexOf('международ') !== -1 || t.indexOf('international') !== -1) code = 'int';
      else if (t.indexOf('русские') !== -1 || t.indexOf('russian') !== -1) code = 'rus';
      else if (t.indexOf('поддавки') !== -1 || t.indexOf('giveaway') !== -1) code = 'giv';
      else if (t.indexOf('шахматы') !== -1 || t.indexOf('chess') !== -1) code = 'chs';
      if (code) {
        b.dataset.pvpDisc = code;
        b.addEventListener('click', function() {
          disc = code;
          document.querySelectorAll('[data-pvp-disc]').forEach(function(x) {
            x.style.borderColor = x.dataset.pvpDisc === disc ? '#f59e0b' : '#334155';
          });
        }, true);
      }
    });
  }

  function initBoardData() {
    board = [];
    for (var r = 0; r < 8; r++) {
      board[r] = [];
      for (var c = 0; c < 8; c++) {
        if (disc === 'chs') {
          var back = ['R','N','B','Q','K','B','N','R'];
          if (r === 0) board[r][c] = 'b' + back[c];
          else if (r === 1) board[r][c] = 'bP';
          else if (r === 6) board[r][c] = 'wP';
          else if (r === 7) board[r][c] = 'w' + back[c];
          else board[r][c] = null;
        } else {
          if ((r + c) % 2 === 1 && r < 3) board[r][c] = 'b';
          else if ((r + c) % 2 === 1 && r > 4) board[r][c] = 'w';
          else board[r][c] = null;
        }
      }
    }
  }

  function resetMoveTimer(tc) {
    clearInterval(timerInt);
    sec = tc === '3 мин' ? 180 : (tc === '30с/ход' ? 30 : 15);
    updateTimerUI();
    timerInt = setInterval(function() {
      if (!activeMatch) { clearInterval(timerInt); return; }
      sec--;
      if (sec <= 0) {
        clearInterval(timerInt);
        finishMatch(turn === 'w' ? 'lose' : 'win', 'Время вышло');
      }
      updateTimerUI();
    }, 1000);
  }

  function updateTimerUI() {
    var m = Math.floor(sec / 60), s = sec % 60;
    var str = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    document.querySelectorAll('#g-timer, #timer, .timer-pill').forEach(function(el) { el.textContent = str; });
  }

  function finishMatch(res, reason) {
    activeMatch = null;
    clearInterval(timerInt);
    alert((res === 'win' ? '🏆 ПОБЕДА! ' : 'Поражение. ') + (reason || ''));
  }

  function renderMatchBoard() {
    var el = document.getElementById('board') || document.getElementById('arena-board');
    if (!el) return;
    el.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);width:100%;aspect-ratio:1/1;border:3px solid #f59e0b;border-radius:12px;overflow:hidden;';
    el.innerHTML = '';
    var wCnt = 0, bCnt = 0;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement('div');
        var dark = (r + c) % 2 === 1;
        var isSel = sel && sel.r === r && sel.c === c;
        sq.style.cssText = 'display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;position:relative;background:' +
          (isSel ? '#f59e0b' : (dark ? '#1e3a8a' : '#dbeafe')) + ';';
        var p = board[r][c];
        if (p) {
          if (p[0] === 'w') wCnt++; else bCnt++;
          if (disc === 'chs') {
            sq.innerHTML = '<div style="width:84%;height:84%;">' + (CHESS_SVG[p] || '') + '</div>';
          } else {
            var isW = p[0] === 'w';
            var isK = p.length > 1;
            sq.innerHTML = '<div style="width:78%;height:78%;border-radius:50%;background:' +
              (isW ? 'radial-gradient(circle at 30% 30%,#fff,#cbd5e1)' : 'radial-gradient(circle at 30% 30%,#475569,#0f172a)') +
              ';border:2px solid ' + (isK ? '#f59e0b' : (isW ? '#94a3b8' : '#334155')) +
              ';box-shadow:0 4px 6px rgba(0,0,0,.55),inset 0 0 0 4px rgba(255,255,255,.15);display:flex;align-items:center;justify-content:center;color:#f59e0b;font-weight:900;font-size:14px;">' +
              (isK ? '♛' : '') + '</div>';
          }
        }
        (function(rr, cc) {
          sq.onclick = function() { onCellClick(rr, cc); };
        })(r, c);
        el.appendChild(sq);
      }
    }
    var sc = document.getElementById('score-lbl') || document.getElementById('g-score');
    if (sc) sc.textContent = wCnt + ' : ' + bCnt;
  }

  function onCellClick(r, c) {
    if (!activeMatch || turn !== 'w') return;
    var p = board[r][c];
    if (p && p[0] === 'w') { sel = { r: r, c: c }; renderMatchBoard(); return; }
    if (sel) {
      var dr = r - sel.r, dc = c - sel.c;
      var ok = false;
      if (disc === 'chs') {
        if (!p || p[0] === 'b') ok = true;
      } else {
        if (!p && Math.abs(dr) === 1 && Math.abs(dc) === 1 && (dr < 0 || board[sel.r][sel.c].length > 1)) ok = true;
        if (!p && Math.abs(dr) === 2 && Math.abs(dc) === 2) {
          var mr = (r + sel.r) / 2, mc = (c + sel.c) / 2;
          if (board[mr][mc] && board[mr][mc][0] === 'b') { board[mr][mc] = null; ok = true; }
        }
      }
      if (ok) {
        board[r][c] = board[sel.r][sel.c];
        if (disc !== 'chs' && r === 0) board[r][c] = 'wK';
        board[sel.r][sel.c] = null;
        sel = null;
        turn = 'b';
        if (activeMatch.tc !== '3 мин') resetMoveTimer(activeMatch.tc);
        renderMatchBoard();
        setTimeout(oppReply, 700);
      }
    }
  }

  function oppReply() {
    if (!activeMatch) return;
    var moves = [];
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      if (board[r][c] && board[r][c][0] === 'b') {
        var dirs = disc === 'chs' ? [[1,0],[1,1],[1,-1],[0,1],[0,-1]] : [[1,-1],[1,1],[2,-2],[2,2]];
        dirs.forEach(function(d) {
          var nr = r + d[0], nc = c + d[1];
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && !board[nr][nc]) {
            if (Math.abs(d[0]) === 2 && disc !== 'chs') {
              var mid = board[r + d[0]/2][c + d[1]/2];
              if (mid && mid[0] === 'w') moves.push({ fr: r, fc: c, tr: nr, tc: nc, cap: [r + d[0]/2, c + d[1]/2] });
            } else if (Math.abs(d[0]) === 1 || disc === 'chs') {
              moves.push({ fr: r, fc: c, tr: nr, tc: nc });
            }
          }
        });
      }
    }
    if (moves.length) {
      var m = moves[Math.floor(Math.random() * moves.length)];
      if (m.cap) board[m.cap[0]][m.cap[1]] = null;
      board[m.tr][m.tc] = board[m.fr][m.fc];
      if (disc !== 'chs' && m.tr === 7) board[m.tr][m.tc] = 'bK';
      board[m.fr][m.fc] = null;
    }
    turn = 'w';
    if (activeMatch.tc !== '3 мин') resetMoveTimer(activeMatch.tc);
    renderMatchBoard();
  }

  window.startPvPMatch = function(st) {
    var cur = st.cur || 'DEMO', bet = st.bet || 25;
    if (cur === 'DEMO' && st.demo < bet) { alert('Недостаточно DEMO на счёте'); return; }
    if (cur === 'USDT' && st.usdt < bet) { alert('Пополните баланс USDT в Кассе'); return; }
    activeMatch = { cur: cur, bet: bet, tc: st.timeCtrl || '15с/ход' };
    turn = 'w'; sel = null;
    initBoardData();
    document.querySelectorAll('.scr').forEach(function(s) { s.classList.add('hide'); s.style.display = 'none'; });
    var gScr = document.getElementById('scr-game') || document.getElementById('scr-play');
    if (gScr) { gScr.classList.remove('hide'); gScr.style.display = 'block'; }
    var opp = document.getElementById('opp-name') || document.querySelector('#scr-game .opp-name');
    if (opp) opp.textContent = '🌐 Игрок #' + Math.floor(1000 + Math.random()*8999) + ' (' + bet + ' ' + cur + ')';
    renderMatchBoard();
    resetMoveTimer(activeMatch.tc);
  };

  setInterval(function() {
    bindDisciplineButtons();
    fixBetGrid();
  }, 400);
})();
