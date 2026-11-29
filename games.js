/* ECHELON 64 PRO - games.js (Checkers, Giveaway, Chess FIDE, Minimax AI, Puzzles) */
(function(global) {
  'use strict';

  var COLS = 'abcdefgh';

  function cloneBoard(b) {
    var nb = [];
    for (var r = 0; r < 8; r++) {
      nb[r] = [];
      for (var c = 0; c < 8; c++) {
        nb[r][c] = b[r][c] ? { s: b[r][c].s, k: b[r][c].k } : null;
      }
    }
    return nb;
  }

  function createCheckersBoard() {
    var b = [];
    for (var r = 0; r < 8; r++) {
      b[r] = [];
      for (var c = 0; c < 8; c++) {
        if ((r + c) % 2 === 1 && r < 3) b[r][c] = { s: 'b', k: false };
        else if ((r + c) % 2 === 1 && r > 4) b[r][c] = { s: 'w', k: false };
        else b[r][c] = null;
      }
    }
    return b;
  }

  function getPieceMoves(b, r, c, mode) {
    var p = b[r][c];
    if (!p) return [];
    var caps = [];
    var steps = [];
    var drs = [-1, -1, 1, 1];
    var dcs = [-1, 1, -1, 1];
    var flying = p.k && (mode === 'int' || mode === 'rus' || mode === 'giv');

    for (var i = 0; i < 4; i++) {
      var dr = drs[i];
      var dc = dcs[i];
      if (flying) {
        var nr = r + dr;
        var nc = c + dc;
        var met = null;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          var cell = b[nr][nc];
          if (!cell) {
            if (!met) {
              steps.push({ r: nr, c: nc, cap: null });
            } else {
              caps.push({ r: nr, c: nc, cap: { r: met.r, c: met.c } });
            }
          } else if (cell.s !== p.s && !met) {
            met = { r: nr, c: nc };
          } else {
            break;
          }
          nr += dr;
          nc += dc;
        }
      } else {
        var r1 = r + dr;
        var c1 = c + dc;
        if (r1 >= 0 && r1 < 8 && c1 >= 0 && c1 < 8) {
          if (!b[r1][c1]) {
            if (p.k || (p.s === 'w' && dr < 0) || (p.s === 'b' && dr > 0)) {
              steps.push({ r: r1, c: c1, cap: null });
            }
          } else if (b[r1][c1].s !== p.s) {
            var r2 = r1 + dr;
            var c2 = c1 + dc;
            if (r2 >= 0 && r2 < 8 && c2 >= 0 && c2 < 8 && !b[r2][c2]) {
              caps.push({ r: r2, c: c2, cap: { r: r1, c: c1 } });
            }
          }
        }
      }
    }
    return caps.length > 0 ? caps : steps;
  }

  function getAllCheckersMoves(b, side, mode) {
    var all = [];
    var hasCap = false;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        if (b[r][c] && b[r][c].s === side) {
          var pm = getPieceMoves(b, r, c, mode);
          for (var j = 0; j < pm.length; j++) {
            if (pm[j].cap) hasCap = true;
            all.push({ fr: r, fc: c, to: pm[j] });
          }
        }
      }
    }
    if (hasCap) {
      return all.filter(function(m) { return !!m.to.cap; });
    }
    return all;
  }

  function applyCheckersMove(b, fr, fc, mv, mode) {
    var nb = cloneBoard(b);
    var p = nb[fr][fc];
    nb[mv.r][mv.c] = p;
    nb[fr][fc] = null;
    if (mv.cap) {
      nb[mv.cap.r][mv.cap.c] = null;
    }
    var promoted = false;
    if (!p.k) {
      if ((p.s === 'w' && mv.r === 0) || (p.s === 'b' && mv.r === 7)) {
        p.k = true;
        promoted = true;
      }
    }
    var nextCaps = [];
    if (mv.cap) {
      if (!promoted || mode === 'rus' || mode === 'int' || mode === 'giv') {
        nextCaps = getPieceMoves(nb, mv.r, mv.c, mode).filter(function(x) { return !!x.cap; });
      }
    }
    return { board: nb, nextCaps: nextCaps, promoted: promoted };
  }

  function evalCheckers(b, mode) {
    var score = 0;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var p = b[r][c];
        if (!p) continue;
        var val = p.k ? 35 : 10;
        var posBonus = (c >= 2 && c <= 5 && r >= 2 && r <= 5) ? 2 : 0;
        if (p.s === 'w') score += (val + posBonus);
        else score -= (val + posBonus);
      }
    }
    return mode === 'giv' ? -score : score;
  }

  function minimaxCheckers(b, depth, alpha, beta, maximizing, mode) {
    var side = maximizing ? 'w' : 'b';
    var moves = getAllCheckersMoves(b, side, mode);
    if (depth === 0 || moves.length === 0) {
      if (moves.length === 0) {
        var winVal = maximizing ? -999 : 999;
        return { score: mode === 'giv' ? -winVal : winVal, move: null };
      }
      return { score: evalCheckers(b, mode), move: null };
    }

    var bestMove = moves[0];
    if (maximizing) {
      var maxEval = -9999;
      for (var i = 0; i < moves.length; i++) {
        var m = moves[i];
        var res = applyCheckersMove(b, m.fr, m.fc, m.to, mode);
        var nextMax = res.nextCaps.length > 0 ? true : false;
        var ev = minimaxCheckers(res.board, depth - 1, alpha, beta, nextMax, mode).score;
        if (ev > maxEval) {
          maxEval = ev;
          bestMove = m;
        }
        if (ev > alpha) alpha = ev;
        if (beta <= alpha) break;
      }
      return { score: maxEval, move: bestMove };
    } else {
      var minEval = 9999;
      for (var j = 0; j < moves.length; j++) {
        var m2 = moves[j];
        var res2 = applyCheckersMove(b, m2.fr, m2.fc, m2.to, mode);
        var nextMax2 = res2.nextCaps.length > 0 ? false : true;
        var ev2 = minimaxCheckers(res2.board, depth - 1, alpha, beta, nextMax2, mode).score;
        if (ev2 < minEval) {
          minEval = ev2;
          bestMove = m2;
        }
        if (ev2 < beta) beta = ev2;
        if (beta <= alpha) break;
      }
      return { score: minEval, move: bestMove };
    }
  }

  function chooseCheckersBot(b, side, mode, lvl) {
    var moves = getAllCheckersMoves(b, side, mode);
    if (!moves.length) return null;
    if (lvl === 1) {
      return moves[Math.floor(Math.random() * moves.length)];
    }
    var depth = lvl === 2 ? 2 : (lvl === 3 ? 3 : 4);
    var res = minimaxCheckers(b, depth, -9999, 9999, side === 'w', mode);
    return res.move || moves[0];
  }

  function evalChess(chs) {
    if (!chs) return 0;
    var vals = { p: 10, n: 32, b: 33, r: 50, q: 90, k: 900 };
    var bd = chs.board();
    var total = 0;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var cp = bd[r][c];
        if (!cp) continue;
        var v = vals[cp.type] || 0;
        var center = (r >= 2 && r <= 5 && c >= 2 && c <= 5) ? 2 : 0;
        if (cp.color === 'w') total += (v + center);
        else total -= (v + center);
      }
    }
    return total;
  }

  function chooseChessBot(chs, lvl) {
    if (!chs) return null;
    var moves = chs.moves({ verbose: true });
    if (!moves.length) return null;
    if (lvl === 1) {
      return moves[Math.floor(Math.random() * moves.length)];
    }
    var best = moves[0];
    var bestScore = 9999;
    for (var i = 0; i < moves.length; i++) {
      var m = moves[i];
      chs.move(m);
      var sc = evalChess(chs);
      if (chs.in_checkmate()) sc = -9000;
      else if (chs.in_check()) sc -= 8;
      if (lvl >= 3) {
        var replies = chs.moves({ verbose: true });
        var maxReply = -9999;
        for (var j = 0; j < Math.min(replies.length, 14); j++) {
          chs.move(replies[j]);
          var rSc = evalChess(chs);
          if (rSc > maxReply) maxReply = rSc;
          chs.undo();
        }
        if (replies.length > 0) sc = (sc + maxReply) / 2;
      }
      chs.undo();
      sc += (Math.random() * 2 - 1);
      if (sc < bestScore) {
        bestScore = sc;
        best = m;
      }
    }
    return best;
  }

  var PUZZLES = [
    {
      id: 1,
      title: 'Двойной удар белой шашкой',
      hint: 'Срубите две чёрные шашки одним ходом в центр.',
      setup: [
        { r: 4, c: 3, s: 'w', k: false },
        { r: 3, c: 4, s: 'b', k: false },
        { r: 1, c: 4, s: 'b', k: false }
      ],
      solFrom: { r: 4, c: 3 },
      solTo: { r: 2, c: 5 }
    },
    {
      id: 2,
      title: 'Прорыв в дамки',
      hint: 'Пожертвуйте шашку или пройдите на 8-ю горизонталь.',
      setup: [
        { r: 1, c: 2, s: 'w', k: false },
        { r: 2, c: 5, s: 'b', k: false },
        { r: 5, c: 2, s: 'w', k: false }
      ],
      solFrom: { r: 1, c: 2 },
      solTo: { r: 0, c: 1 }
    },
    {
      id: 3,
      title: 'Удар летающей дамки',
      hint: 'Используйте диагональ дамки для взятия фигуры соперника.',
      setup: [
        { r: 6, c: 1, s: 'w', k: true },
        { r: 3, c: 4, s: 'b', k: false },
        { r: 1, c: 2, s: 'b', k: false }
      ],
      solFrom: { r: 6, c: 1 },
      solTo: { r: 2, c: 5 }
    },
    {
      id: 4,
      title: 'Комбинация с боем назад',
      hint: 'В русских и международных шашках можно рубить назад!',
      setup: [
        { r: 3, c: 4, s: 'w', k: false },
        { r: 4, c: 3, s: 'b', k: false },
        { r: 6, c: 3, s: 'b', k: false }
      ],
      solFrom: { r: 3, c: 4 },
      solTo: { r: 5, c: 2 }
    },
    {
      id: 5,
      title: 'Финальный капкан',
      hint: 'Заприте последнюю чёрную шашку на краю доски.',
      setup: [
        { r: 2, c: 1, s: 'w', k: true },
        { r: 0, c: 7, s: 'b', k: false },
        { r: 3, c: 6, s: 'w', k: false }
      ],
      solFrom: { r: 3, c: 6 },
      solTo: { r: 2, c: 5 }
    }
  ];

  function buildPuzzleBoard(idx) {
    var pz = PUZZLES[idx % PUZZLES.length];
    var b = [];
    for (var r = 0; r < 8; r++) {
      b[r] = [];
      for (var c = 0; c < 8; c++) b[r][c] = null;
    }
    for (var i = 0; i < pz.setup.length; i++) {
      var item = pz.setup[i];
      b[item.r][item.c] = { s: item.s, k: item.k };
    }
    return { puzzle: pz, board: b };
  }

  global.EchelonGames = {
    COLS: COLS,
    createCheckersBoard: createCheckersBoard,
    getPieceMoves: getPieceMoves,
    getAllCheckersMoves: getAllCheckersMoves,
    applyCheckersMove: applyCheckersMove,
    evalCheckers: evalCheckers,
    chooseCheckersBot: chooseCheckersBot,
    evalChess: evalChess,
    chooseChessBot: chooseChessBot,
    PUZZLES: PUZZLES,
    buildPuzzleBoard: buildPuzzleBoard
  };
})(window);
