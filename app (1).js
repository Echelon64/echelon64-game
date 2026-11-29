(function() {
  "use strict";

  function createDefaultState() {
    var s = {};
    s.nick = "Игрок";
    s.flag = "🇷🇺";
    s.elo = 1200;
    s.demo = 150;
    s.wins = 0;
    s.streak = 0;
    s.games = 0;
    s.puzzlesSolved = [];
    s.theme = "cls";
    s.skin = "cls";
    s.ownedThemes = ["cls", "wood"];
    s.ownedSkins = ["cls"];
    s.tourStep = 1;
    s.claimedQuests = [];
    s.hist = [];
    s.spinDate = "";
    s.sound = true;
    s.club = [
      "👑 GM_Volkov: Добро пожаловать в элитный клуб ECHELON 64!",
      "⚡ BlitzKing: Кто готов сыграть партию в международные шашки?"
    ];
    return s;
  }

  function loadState() {
    var def = createDefaultState();
    try {
      var raw = localStorage.getItem("ech64_pro_v2");
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      for (var k in def) {
        if (parsed[k] === undefined) parsed[k] = def[k];
      }
      return parsed;
    } catch (e) {
      return def;
    }
  }

  var ST = loadState();
  var game = "int";
  var mode = "bot";
  var tc = 15;
  var lvl = 2;
  var spd = 1;

  var board = [];
  var turn = "w";
  var sel = null;
  var moves = [];
  var chs = null;
  var over = false;
  var tourRun = false;
  var tmr = null;
  var sec = 15;
  var pendingPromo = null;
  var hintSq = null;

  var pzIdx = 0;
  var pzBoard = [];
  var pzSel = null;
  var pzMoves = [];

  var THEMES = {};
  THEMES.cls = { name: "Классика", cost: 0, l: "#e2e8f0", d: "#334155" };
  THEMES.wood = { name: "Дерево", cost: 0, l: "#deb887", d: "#8b4513" };
  THEMES.emr = { name: "Изумруд", cost: 80, l: "#a7f3d0", d: "#065f46" };
  THEMES.gld = { name: "Золото", cost: 120, l: "#fef08a", d: "#78350f" };
  THEMES.obs = { name: "Обсидиан", cost: 150, l: "#94a3b8", d: "#0f172a" };
  THEMES.roy = { name: "Аметист", cost: 200, l: "#e9d5ff", d: "#4c1d95" };

  var SKINS = {};
  SKINS.cls = { name: "Мрамор", cost: 0, w1: "#ffffff", w2: "#cbd5e1", wb: "#64748b", b1: "#334155", b2: "#0f172a", bb: "#94a3b8" };
  SKINS.gld = { name: "Золото", cost: 100, w1: "#fef08a", w2: "#eab308", wb: "#a16207", b1: "#451a03", b2: "#1c1917", bb: "#d97706" };
  SKINS.cyn = { name: "Неон", cost: 140, w1: "#bae6fd", w2: "#0284c7", wb: "#38bdf8", b1: "#1e1b4b", b2: "#090d16", bb: "#6366f1" };
  SKINS.rb = { name: "Рубин", cost: 180, w1: "#fecdd3", w2: "#e11d48", wb: "#fb7185", b1: "#4c0519", b2: "#1f040b", bb: "#f43f5e" };

  function getRank(elo) {
    if (elo >= 1600) return "Гроссмейстер";
    if (elo >= 1400) return "Мастер";
    if (elo >= 1250) return "Кандидат";
    return "Новичок";
  }

  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.innerText = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(function() {
      el.classList.remove("show");
    }, 2400);
  }

  function saveState() {
    try {
      localStorage.setItem("ech64_pro_v2", JSON.stringify(ST));
    } catch (e) {}
    updateUI();
  }

  function applyLook() {
    var r = document.documentElement.style;
    var th = THEMES[ST.theme] || THEMES.cls;
    r.setProperty("--sqL", th.l);
    r.setProperty("--sqD", th.d);
    var sk = SKINS[ST.skin] || SKINS.cls;
    r.setProperty("--pW1", sk.w1);
    r.setProperty("--pW2", sk.w2);
    r.setProperty("--pWB", sk.wb);
    r.setProperty("--pB1", sk.b1);
    r.setProperty("--pB2", sk.b2);
    r.setProperty("--pBB", sk.bb);
  }

  function updateUI() {
    var topElo = document.getElementById("top-elo");
    var topBal = document.getElementById("top-bal");
    var hNick = document.getElementById("home-nick");
    var hStat = document.getElementById("home-stat");
    if (topElo) topElo.innerText = ST.elo + " ELO";
    if (topBal) topBal.innerText = ST.demo + " DEMO";
    if (hNick) hNick.innerText = ST.nick + " " + ST.flag;
    if (hStat) {
      hStat.innerText = "Побед: " + ST.wins + " • Серия: " + ST.streak + " • " + getRank(ST.elo);
    }

    var inNick = document.getElementById("in-nick");
    var inFlag = document.getElementById("in-flag");
    if (inNick && document.activeElement !== inNick) inNick.value = ST.nick;
    if (inFlag) inFlag.value = ST.flag;

    var sndBtn = document.getElementById("btn-sound");
    if (sndBtn) sndBtn.innerText = ST.sound ? "🔊 Звук: ВКЛ" : "🔇 Звук: ВЫКЛ";

    for (var i = 1; i <= 3; i++) {
      var tr = document.getElementById("tr-" + i);
      if (tr) tr.classList.toggle("on", i === ST.tourStep);
    }

    renderSkins();
    renderTop();
    renderAchievements();
    renderClub();
    renderHistory();
  }

  function renderSkins() {
    var thBox = document.getElementById("theme-grid");
    if (thBox) {
      var tKeys = Object.keys(THEMES);
      thBox.innerHTML = tKeys.map(function(k) {
        var t = THEMES[k];
        var owned = ST.ownedThemes.indexOf(k) !== -1;
        var act = ST.theme === k;
        var sub = act ? "Выбрано" : (owned ? "Доступно" : t.cost + " DEMO");
        return '<button type="button" class="opt-btn ' + (act ? "on" : "") + '" data-act="buyTheme" data-arg="' + k + '">' +
          '<span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:' + t.d + ';border:1px solid ' + t.l + ';margin-right:5px;vertical-align:middle"></span>' +
          t.name + '<small>' + sub + '</small></button>';
      }).join("");
    }

    var skBox = document.getElementById("skin-grid");
    if (skBox) {
      var sKeys = Object.keys(SKINS);
      skBox.innerHTML = sKeys.map(function(k) {
        var s = SKINS[k];
        var owned = ST.ownedSkins.indexOf(k) !== -1;
        var act = ST.skin === k;
        var sub = act ? "Выбрано" : (owned ? "Доступно" : s.cost + " DEMO");
        return '<button type="button" class="opt-btn ' + (act ? "on" : "") + '" data-act="buySkin" data-arg="' + k + '">' +
          '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:' + s.w2 + ';border:1px solid ' + s.wb + ';margin-right:5px;vertical-align:middle"></span>' +
          s.name + '<small>' + sub + '</small></button>';
      }).join("");
    }
  }

  function renderTop() {
    var box = document.getElementById("top-list");
    if (!box) return;
    var list = [
      { n: "🇷🇺 GM_Volkov", e: 1850 },
      { n: "🇺🇸 BlitzKing", e: 1720 },
      { n: "🇩🇪 BerlinWall", e: 1640 },
      { n: "🇰🇿 SteppeWolf", e: 1520 },
      { n: "🇧🇾 MinskTact", e: 1410 },
      { n: "🇷🇺 UralMaster", e: 1310 },
      { n: ST.flag + " " + ST.nick + " (Вы)", e: ST.elo }
    ];
    list.sort(function(a, b) { return b.e - a.e; });
    box.innerHTML = list.map(function(p, idx) {
      return '<div class="row-item"><b>#' + (idx + 1) + ' ' + p.n + '</b><span class="gold-txt">' + p.e + ' ELO</span></div>';
    }).join("");
  }

  function renderAchievements() {
    var box = document.getElementById("ach-list");
    if (!box) return;
    var achs = [
      { t: "Первая победа", ok: ST.wins >= 1 },
      { t: "Серия из 3 побед", ok: ST.streak >= 3 },
      { t: "Тактик (решена 1 задача)", ok: ST.puzzlesSolved.length >= 1 },
      { t: "Рейтинг 1300+ ELO", ok: ST.elo >= 1300 }
    ];
    box.innerHTML = achs.map(function(a) {
      return '<div class="row-item"><span>' + a.t + '</span><span>' + (a.ok ? "✅" : "🔒") + '</span></div>';
    }).join("");
  }

  function renderClub() {
    var box = document.getElementById("club-log");
    if (!box) return;
    box.innerHTML = ST.club.map(function(m) {
      return '<div class="chat-msg">' + m + '</div>';
    }).join("");
  }

  function renderHistory() {
    var box = document.getElementById("hist-list");
    if (!box) return;
    if (!ST.hist.length) {
      box.innerHTML = "Матчей пока нет";
      return;
    }
    box.innerHTML = ST.hist.map(function(h) {
      return '<div class="row-item"><span>' + h + '</span></div>';
    }).join("");
  }

  function renderQuests() {
    var box = document.getElementById("quest-list");
    if (!box) return;
    var qs = [
      { id: "q1", t: "Сыграть 1 партию", cur: ST.games, g: 1, rew: 30 },
      { id: "q2", t: "Одержать 1 победу", cur: ST.wins, g: 1, rew: 50 },
      { id: "q3", t: "Решить 1 тактическую задачу", cur: ST.puzzlesSolved.length, g: 1, rew: 40 }
    ];
    box.innerHTML = qs.map(function(q) {
      var done = ST.claimedQuests.indexOf(q.id) !== -1;
      var ready = !done && q.cur >= q.g;
      return '<div class="row-item">' +
        '<div><b>' + q.t + '</b><div class="gold-txt">+' + q.rew + ' DEMO</div></div>' +
        '<button type="button" class="opt-btn small-btn ' + (ready ? "on" : "") + '" data-act="claimQuest" data-arg="' + q.id + '">' +
        (done ? "Получено ✅" : (ready ? "Забрать" : q.cur + "/" + q.g)) + '</button></div>';
    }).join("");
  }

  function updateEval() {
    var fill = document.getElementById("eval-fill");
    if (!fill) return;
    var score = 0;
    if (game === "chs" && chs && window.EchelonGames) {
      score = window.EchelonGames.evalChess(chs);
    } else if (window.EchelonGames) {
      score = window.EchelonGames.evalCheckers(board, game);
    }
    var pct = 50 + Math.max(-42, Math.min(42, score * 2));
    fill.style.width = pct + "%";
  }

  function initBoard() {
    over = false;
    turn = "w";
    sel = null;
    moves = [];
    hintSq = null;
    if (game === "chs") {
      chs = typeof Chess !== "undefined" ? new Chess() : null;
      if (!chs) {
        toast("Ошибка загрузки движка шахмат");
        return;
      }
    } else {
      chs = null;
      board = window.EchelonGames ? window.EchelonGames.createCheckersBoard() : [];
    }
    startClock();
    drawBoard();
  }

  function startClock() {
    clearInterval(tmr);
    sec = tc;
    updateClockText();
    tmr = setInterval(function() {
      if (over) return;
      sec--;
      updateClockText();
      if (sec <= 0) {
        finishMatch(turn === "w" ? "b" : "w", "Время вышло!");
      }
    }, 1000);
  }

  function updateClockText() {
    var box = document.getElementById("tmr-box");
    if (!box) return;
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    box.innerText = (m < 10 ? "0" + m : m) + ":" + (s < 10 ? "0" + s : s);
  }

  function drawBoard() {
    var el = document.getElementById("board");
    if (!el) return;
    el.innerHTML = "";
    var wc = 0;
    var bc = 0;
    var chMap = {
      p: "♟", r: "♜", n: "♞", b: "♝", q: "♛", k: "♚",
      P: "♙", R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔"
    };
    var cBoard = (game === "chs" && chs) ? chs.board() : null;

    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement("button");
        sq.type = "button";
        sq.className = "sq " + ((r + c) % 2 === 0 ? "l" : "d");
        sq.setAttribute("data-r", r);
        sq.setAttribute("data-c", c);

        if (sel && sel.r === r && sel.c === c) sq.classList.add("sel");
        if (hintSq && hintSq.r === r && hintSq.c === c) sq.classList.add("hint-sq");
        if (moves.some(function(m) { return m.r === r && m.c === c; })) sq.classList.add("mov");

        if (game === "chs" && cBoard) {
          var cp = cBoard[r][c];
          if (cp) {
            var key = cp.color === "w" ? cp.type.toUpperCase() : cp.type;
            var sp = document.createElement("span");
            sp.className = "chs-pc";
            sp.innerText = chMap[key] || "";
            sq.appendChild(sp);
          }
        } else if (board[r] && board[r][c]) {
          var p = board[r][c];
          if (p.s === "w") wc++; else bc++;
          var pc = document.createElement("div");
          pc.className = "pc " + p.s + (p.k ? " k" : "");
          sq.appendChild(pc);
        }
        el.appendChild(sq);
      }
    }

    var tLbl = document.getElementById("turn-lbl");
    var sLbl = document.getElementById("score-lbl");
    if (tLbl) tLbl.innerText = turn === "w" ? "Ваш ход (Белые)" : "Ход соперника (Чёрные)";
    if (sLbl) sLbl.innerText = game === "chs" ? "FIDE" : (wc + " : " + bc);
    updateEval();
  }

  function execMove(fr, fc, mv, promoPiece) {
    hintSq = null;
    if (game === "chs" && chs) {
      var cols = "abcdefgh";
      var sqF = cols.charAt(fc) + (8 - fr);
      var sqT = cols.charAt(mv.c) + (8 - mv.r);
      var moved = chs.move({ from: sqF, to: sqT, promotion: promoPiece || "q" });
      if (!moved) return;
      if (window.EchelonAI) window.EchelonAI.playSound(moved.captured ? "cap" : "move", ST.sound);
      sel = null;
      moves = [];
      if (chs.game_over()) {
        drawBoard();
        if (chs.in_checkmate()) finishMatch(turn, "Шах и мат!");
        else finishMatch("draw", "Ничья / Пат");
        return;
      }
      turn = turn === "w" ? "b" : "w";
    } else {
      var p = board[fr][fc];
      board[mv.r][mv.c] = p;
      board[fr][fc] = null;
      var wasCap = !!mv.cap;
      if (wasCap) board[mv.cap.r][mv.cap.c] = null;

      var promoted = false;
      if (!p.k && ((p.s === "w" && mv.r === 0) || (p.s === "b" && mv.r === 7))) {
        p.k = true;
        promoted = true;
      }

      if (window.EchelonAI) {
        window.EchelonAI.playSound(promoted ? "king" : (wasCap ? "cap" : "move"), ST.sound);
      }

      sel = null;
      moves = [];

      if (wasCap && window.EchelonGames) {
        var canContinue = !promoted || game === "rus";
        if (canContinue) {
          var nextCaps = window.EchelonGames.getCheckersPieceMoves(board, mv.r, mv.c, game).filter(function(x) {
            return !!x.cap;
          });
          if (nextCaps.length) {
            sel = { r: mv.r, c: mv.c };
            moves = nextCaps;
            drawBoard();
            if (mode === "bot" && turn === "b") {
              setTimeout(function() {
                execMove(mv.r, mv.c, nextCaps[0]);
              }, 400);
            }
            return;
          }
        }
      }

      turn = turn === "w" ? "b" : "w";
      var rem = window.EchelonGames ? window.EchelonGames.getAllCheckersMoves(board, turn, game) : [];
      if (!rem.length) {
        drawBoard();
        var winner = game === "giv" ? turn : (turn === "w" ? "b" : "w");
        finishMatch(winner, game === "giv" ? "Все шашки отданы!" : "У соперника не осталось ходов!");
        return;
      }
    }

    if (tc < 60) sec = tc;
    drawBoard();

    if (mode === "bot" && turn === "b" && !over) {
      setTimeout(botTurn, spd * 1000);
    }
  }

  function botTurn() {
    if (over || turn !== "b" || !window.EchelonGames) return;
    if (game === "chs" && chs) {
      var bestCh = window.EchelonGames.pickBotChessMove(chs, lvl);
      if (!bestCh) return;
      var cols = "abcdefgh";
      var fc = cols.indexOf(bestCh.from.charAt(0));
      var fr = 8 - parseInt(bestCh.from.charAt(1), 10);
      var tc2 = cols.indexOf(bestCh.to.charAt(0));
      var tr = 8 - parseInt(bestCh.to.charAt(1), 10);
      execMove(fr, fc, { r: tr, c: tc2 }, "q");
    } else {
      var bestCk = window.EchelonGames.pickBotCheckersMove(board, "b", game, lvl);
      if (!bestCk) return;
      execMove(bestCk.fr, bestCk.fc, bestCk.to);
    }
  }

  function finishMatch(winner, reason) {
    over = true;
    clearInterval(tmr);
    ST.games++;
    var isWin = winner === "w";
    if (isWin) {
      ST.wins++;
      ST.streak++;
      ST.elo += 15;
      ST.demo += 25;
      if (window.EchelonAI) window.EchelonAI.playSound("win", ST.sound);
      if (tourRun) {
        ST.tourStep++;
        if (ST.tourStep > 3) {
          ST.tourStep = 1;
          ST.demo += 150;
          ST.elo += 40;
          reason = "КУБОК ECHELON ВАШ! +150 DEMO и +40 ELO";
        }
      }
    } else if (winner === "b") {
      ST.streak = 0;
      ST.elo = Math.max(800, ST.elo - 10);
      if (tourRun) ST.tourStep = 1;
    }

    ST.hist.unshift((isWin ? "🏆 Победа" : (winner === "draw" ? "🤝 Ничья" : "❌ Поражение")) + " • " + reason);
    if (ST.hist.length > 10) ST.hist.pop();
    saveState();

    document.getElementById("res-ico").innerText = isWin ? "🏆" : (winner === "draw" ? "🤝" : "⚔️");
    document.getElementById("res-ttl").innerText = isWin ? "ПОБЕДА!" : (winner === "draw" ? "НИЧЬЯ" : "МАТЧ ЗАВЕРШЁН");
    document.getElementById("res-sub").innerText = reason;
    document.getElementById("m-res").classList.add("show");
  }

  function loadPuzzle(idx) {
    if (!window.EchelonGames) return;
    var list = window.EchelonGames.PUZZLES;
    pzIdx = idx % list.length;
    var pz = list[pzIdx];
    pzSel = null;
    pzMoves = [];
    pzBoard = [];
    for (var r = 0; r < 8; r++) {
      pzBoard[r] = [];
      for (var c = 0; c < 8; c++) pzBoard[r][c] = null;
    }
    pz.pieces.forEach(function(item) {
      pzBoard[item.r][item.c] = { s: item.s, k: !!item.k };
    });
    document.getElementById("pz-title").innerText = "Задача #" + (pzIdx + 1) + ": " + pz.title;
    document.getElementById("pz-desc").innerText = pz.desc + " (Награда: +" + pz.reward + " DEMO)";
    drawPuzzleBoard();
  }

  function drawPuzzleBoard() {
    var el = document.getElementById("pz-board");
    if (!el) return;
    el.innerHTML = "";
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement("button");
        sq.type = "button";
        sq.className = "sq " + ((r + c) % 2 === 0 ? "l" : "d");
        sq.setAttribute("data-pzr", r);
        sq.setAttribute("data-pzc", c);
        if (pzSel && pzSel.r === r && pzSel.c === c) sq.classList.add("sel");
        if (pzMoves.some(function(m) { return m.r === r && m.c === c; })) sq.classList.add("mov");
        if (pzBoard[r][c]) {
          var p = pzBoard[r][c];
          var pc = document.createElement("div");
          pc.className = "pc " + p.s + (p.k ? " k" : "");
          sq.appendChild(pc);
        }
        el.appendChild(sq);
      }
    }
  }

  function askAI(question) {
    var log = document.getElementById("ai-chat-log");
    if (!log) return;
    var q = question.trim();
    if (!q) return;
    log.innerHTML += '<div class="chat-msg"><b>Вы:</b> ' + q + '</div>';
    var ans = window.EchelonAI ? window.EchelonAI.answer(q, ST) : "ИИ готов помочь!";
    log.innerHTML += '<div class="chat-msg ai"><b>🤖 Echelon AI:</b> ' + ans + '</div>';
    log.scrollTop = log.scrollHeight;
  }

  function switchScreen(name) {
    document.querySelectorAll(".scr").forEach(function(s) { s.classList.remove("act"); });
    document.querySelectorAll(".nav-btn").forEach(function(b) { b.classList.remove("on"); });
    var target = document.getElementById("scr-" + name);
    var nav = document.getElementById("n-" + name);
    if (target) target.classList.add("act");
    if (nav) nav.classList.add("on");
    if (name === "puzzles") loadPuzzle(pzIdx);
  }

  document.addEventListener("click", function(e) {
    var sq = e.target.closest("[data-r]");
    if (sq && !over && !(mode === "bot" && turn === "b")) {
      var r = parseInt(sq.getAttribute("data-r"), 10);
      var c = parseInt(sq.getAttribute("data-c"), 10);
      var hit = moves.find(function(m) { return m.r === r && m.c === c; });
      if (sel && hit) {
        if (game === "chs" && chs) {
          var cols = "abcdefgh";
          var piece = chs.get(cols.charAt(sel.c) + (8 - sel.r));
          if (piece && piece.type === "p" && (r === 0 || r === 7)) {
            pendingPromo = { fr: sel.r, fc: sel.c, mv: hit };
            document.getElementById("m-promo").classList.add("show");
            return;
          }
        }
        execMove(sel.r, sel.c, hit);
        return;
      }

      if (game === "chs" && chs) {
        var f = "abcdefgh".charAt(c) + (8 - r);
        var p = chs.get(f);
        if (p && p.color === turn) {
          sel = { r: r, c: c };
          moves = chs.moves({ square: f, verbose: true }).map(function(m) {
            return { r: 8 - parseInt(m.to.charAt(1), 10), c: "abcdefgh".indexOf(m.to.charAt(0)) };
          });
          drawBoard();
        }
      } else if (window.EchelonGames) {
        var all = window.EchelonGames.getAllCheckersMoves(board, turn, game);
        var my = all.filter(function(x) { return x.fr === r && x.fc === c; });
        if (my.length) {
          sel = { r: r, c: c };
          moves = my.map(function(x) { return x.to; });
          drawBoard();
        }
      }
      return;
    }

    var pzSq = e.target.closest("[data-pzr]");
    if (pzSq && window.EchelonGames) {
      var pr = parseInt(pzSq.getAttribute("data-pzr"), 10);
      var pc = parseInt(pzSq.getAttribute("data-pzc"), 10);
      var pzHit = pzMoves.find(function(m) { return m.r === pr && m.c === pc; });
      if (pzSel && pzHit) {
        var pz = window.EchelonGames.PUZZLES[pzIdx];
        if (pzHit.r === pz.solTo.r && pzHit.c === pz.solTo.c) {
          pzBoard[pzHit.r][pzHit.c] = pzBoard[pzSel.r][pzSel.c];
          pzBoard[pzSel.r][pzSel.c] = null;
          if (pzHit.cap) pzBoard[pzHit.cap.r][pzHit.cap.c] = null;
          pzSel = null;
          pzMoves = [];
          drawPuzzleBoard();
          if (window.EchelonAI) window.EchelonAI.playSound("win", ST.sound);
          if (ST.puzzlesSolved.indexOf(pz.id) === -1) {
            ST.puzzlesSolved.push(pz.id);
            ST.demo += pz.reward;
            ST.elo += 10;
            saveState();
            toast("🎉 Верно! +" + pz.reward + " DEMO и +10 ELO!");
          } else {
            toast("✅ Задача решена верно!");
          }
        } else {
          toast("❌ Есть более сильный удар! Попробуйте снова.");
          pzSel = null;
          pzMoves = [];
          drawPuzzleBoard();
        }
        return;
      }
      if (pzBoard[pr][pc] && pzBoard[pr][pc].s === "w") {
        pzSel = { r: pr, c: pc };
        pzMoves = window.EchelonGames.getCheckersPieceMoves(pzBoard, pr, pc, "rus");
        drawPuzzleBoard();
      }
      return;
    }

    var btn = e.target.closest("[data-act]");
    if (!btn) return;
    var act = btn.getAttribute("data-act");
    var arg = btn.getAttribute("data-arg");

    if (act === "nav") switchScreen(arg);
    else if (act === "openModal") {
      if (arg === "m-quest") renderQuests();
      var m = document.getElementById(arg);
      if (m) m.classList.add("show");
    } else if (act === "closeModal") {
      var cm = document.getElementById(arg);
      if (cm) cm.classList.remove("show");
    } else if (act === "setGame") {
      game = arg;
      ["int", "rus", "giv", "chs"].forEach(function(x) {
        var el = document.getElementById("g-" + x);
        if (el) el.classList.toggle("on", x === arg);
      });
    } else if (act === "setMode") {
      mode = arg;
      ["bot", "frd"].forEach(function(x) {
        var el = document.getElementById("m-" + x);
        if (el) el.classList.toggle("on", x === arg);
      });
      var cfg = document.getElementById("bot-cfg");
      if (cfg) cfg.classList.toggle("hide", arg !== "bot");
    } else if (act === "setTC") {
      tc = parseInt(arg, 10);
      ["15", "30", "180"].forEach(function(x) {
        var el = document.getElementById("tc-" + x);
        if (el) el.classList.toggle("on", x === arg);
      });
    } else if (act === "setLvl") {
      lvl = parseInt(arg, 10);
      ["1", "2", "3"].forEach(function(x) {
        var el = document.getElementById("lv-" + x);
        if (el) el.classList.toggle("on", x === arg);
      });
    } else if (act === "setSpd") {
      spd = parseInt(arg, 10);
      ["1", "2", "3", "4", "5"].forEach(function(x) {
        var el = document.getElementById("spd-" + x);
        if (el) el.classList.toggle("on", x === arg);
      });
    } else if (act === "startMatch" || act === "startTour") {
      tourRun = (act === "startTour");
      var opp = document.getElementById("opp-title");
      if (opp) opp.innerText = tourRun ? "🏆 Соперник Кубка" : (mode === "frd" ? "👥 Игрок 2" : "🤖 Echelon AI");
      switchScreen("arena");
      initBoard();
    } else if (act === "toggleZen") {
      var ap = document.getElementById("arena-panel");
      if (ap) ap.classList.toggle("hide");
    } else if (act === "useHint") {
      if (game === "chs" && chs && window.EchelonGames) {
        var bm = window.EchelonGames.pickBotChessMove(chs, 2);
        if (bm) {
          hintSq = { r: 8 - parseInt(bm.from.charAt(1), 10), c: "abcdefgh".indexOf(bm.from.charAt(0)) };
          drawBoard();
          toast("💡 Подсвечена лучшая фигура для хода!");
        }
      } else if (window.EchelonGames) {
        var bc = window.EchelonGames.pickBotCheckersMove(board, turn, game, 2);
        if (bc) {
          hintSq = { r: bc.fr, c: bc.fc };
          drawBoard();
          toast("💡 Подсвечена лучшая шашка для хода!");
        }
      }
    } else if (act === "offerDraw") {
      if (mode === "bot") toast("🤖 ИИ отклонил предложение ничьей!");
      else finishMatch("draw", "Ничья по соглашению");
    } else if (act === "exitArena") {
      clearInterval(tmr);
      switchScreen("home");
    } else if (act === "pickPromo") {
      document.getElementById("m-promo").classList.remove("show");
      if (pendingPromo) {
        execMove(pendingPromo.fr, pendingPromo.fc, pendingPromo.mv, arg);
        pendingPromo = null;
      }
    } else if (act === "nextPuzzle") {
      loadPuzzle(pzIdx + 1);
    } else if (act === "buyTheme") {
      var th = THEMES[arg];
      if (!th) return;
      if (ST.ownedThemes.indexOf(arg) !== -1) {
        ST.theme = arg;
        applyLook();
        saveState();
        toast("🎨 Тема «" + th.name + "» применена!");
      } else if (ST.demo >= th.cost) {
        ST.demo -= th.cost;
        ST.ownedThemes.push(arg);
        ST.theme = arg;
        applyLook();
        saveState();
        toast("🎉 Тема «" + th.name + "» куплена!");
      } else {
        toast("Недостаточно DEMO! Нужно " + th.cost + " DEMO.");
      }
    } else if (act === "buySkin") {
      var sk = SKINS[arg];
      if (!sk) return;
      if (ST.ownedSkins.indexOf(arg) !== -1) {
        ST.skin = arg;
        applyLook();
        saveState();
        toast("✨ Стиль «" + sk.name + "» применён!");
      } else if (ST.demo >= sk.cost) {
        ST.demo -= sk.cost;
        ST.ownedSkins.push(arg);
        ST.skin = arg;
        applyLook();
        saveState();
        toast("🎉 Стиль «" + sk.name + "» куплен!");
      } else {
        toast("Недостаточно DEMO! Нужно " + sk.cost + " DEMO.");
      }
    } else if (act === "saveNick") {
      var v = document.getElementById("in-nick").value.trim();
      if (v.length >= 2) {
        ST.nick = v;
        ST.flag = document.getElementById("in-flag").value;
        saveState();
        toast("✅ Профиль сохранён!");
      } else {
        toast("Введите ник минимум из 2 символов");
      }
    } else if (act === "toggleSound") {
      ST.sound = !ST.sound;
      saveState();
    } else if (act === "sendClub") {
      var ci = document.getElementById("club-in");
      if (ci && ci.value.trim()) {
        ST.club.unshift(ST.flag + " " + ST.nick + ": " + ci.value.trim());
        if (ST.club.length > 15) ST.club.pop();
        ci.value = "";
        saveState();
      }
    } else if (act === "askAiChip") {
      askAI(arg);
    } else if (act === "sendAi") {
      var aiIn = document.getElementById("ai-in");
      if (aiIn && aiIn.value.trim()) {
        askAI(aiIn.value);
        aiIn.value = "";
      }
    } else if (act === "doSpin") {
      var today = new Date().toDateString();
      if (ST.spinDate === today) {
        toast("Вы уже крутили колесо сегодня!");
        return;
      }
      var wh = document.getElementById("wheel-ico");
      if (wh) wh.style.transform = "rotate(1080deg)";
      ST.spinDate = today;
      setTimeout(function() {
        ST.demo += 60;
        ST.elo += 10;
        saveState();
        var sm = document.getElementById("spin-msg");
        if (sm) sm.innerText = "🎉 Выигрыш: +60 DEMO и +10 ELO!";
        toast("🎡 +60 DEMO зачислено!");
      }, 1100);
    } else if (act === "addDemo") {
      ST.demo += 100;
      saveState();
      toast("💰 +100 DEMO зачислено на баланс!");
    } else if (act === "claimQuest") {
      if (ST.claimedQuests.indexOf(arg) === -1) {
        ST.claimedQuests.push(arg);
        ST.demo += 40;
        saveState();
        renderQuests();
        toast("🎉 Награда +40 DEMO получена!");
      }
    } else if (act === "rematch") {
      document.getElementById("m-res").classList.remove("show");
      initBoard();
    } else if (act === "closeRes") {
      document.getElementById("m-res").classList.remove("show");
      switchScreen("home");
    }
  });

  applyLook();
  updateUI();
})();
