(function(){
  'use strict';

  var DEFAULT_STATE = {
    nick: 'Игрок',
    flag: '🇷🇺',
    elo: 1200,
    demo: 150,
    wins: 0,
    streak: 0,
    games: 0,
    puzzlesSolved: [],
    theme: 'cls',
    skin: 'cls',
    ownedThemes: ['cls', 'wood'],
    ownedSkins: ['cls'],
    tourStep: 1,
    claimedQuests: [],
    hist: [],
    spinDate: '',
    sound: true,
    club: [
      '👑 GM_Volkov: Добро пожаловать в элитный клуб ECHELON 64!',
      '⚡ BlitzKing: Кто готов сыграть партию в международные шашки?'
    ]
  };

  function loadState() {
    try {
      var raw = localStorage.getItem('echelon64_pro_v1');
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
      var parsed = JSON.parse(raw);
      for (var k in DEFAULT_STATE) {
        if (parsed[k] === undefined) parsed[k] = DEFAULT_STATE[k];
      }
      return parsed;
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  var ST = loadState();
  var game = 'int';
  var mode = 'bot';
  var tc = 15;
  var lvl = 2;
  var spd = 1;

  var board = [];
  var turn = 'w';
  var sel = null;
  var moves = [];
  var chs = null;
  var over = false;
  var tourRun = false;
  var tmr = null;
  var sec = 15;
  var pendingPromo = null;

  var pzIdx = 0;
  var pzBoard = [];
  var pzSel = null;
  var pzMoves = [];

  var THEMES = {
    cls:  { name: 'Классика', cost: 0,   l: '#e2e8f0', d: '#334155' },
    wood: { name: 'Дуб',      cost: 0,   l: '#deb887', d: '#8b4513' },
    emr:  { name: 'Изумруд',  cost: 80,  l: '#a7f3d0', d: '#065f46' },
    gld:  { name: 'Золото',   cost: 120, l: '#fef08a', d: '#78350f' },
    obs:  { name: 'Обсидиан', cost: 150, l: '#94a3b8', d: '#0f172a' },
    roy:  { name: 'Аметист',  cost: 200, l: '#e9d5ff', d: '#4c1d95' }
  };

  var SKINS = {
    cls: { name: 'Мрамор',  cost: 0,   w1: '#ffffff', w2: '#cbd5e1', wb: '#64748b', b1: '#334155', b2: '#0f172a', bb: '#94a3b8' },
    gld: { name: 'Золото',  cost: 100, w1: '#fef08a', w2: '#eab308', wb: '#a16207', b1: '#451a03', b2: '#1c1917', bb: '#d97706' },
    cyn: { name: 'Неон',    cost: 140, w1: '#bae6fd', w2: '#0284c7', wb: '#38bdf8', b1: '#1e1b4b', b2: '#090d16', bb: '#6366f1' },
    rb:  { name: 'Рубин',   cost: 180, w1: '#fecdd3', w2: '#e11d48', wb: '#fb7185', b1: '#4c0519', b2: '#1f040b', bb: '#f43f5e' }
  };

  function getRank(elo) {
    if (elo >= 1700) return 'Гроссмейстер';
    if (elo >= 1450) return 'Мастер';
    if (elo >= 1280) return 'Кандидат';
    return 'Новичок';
  }

  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.innerText = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function() { el.classList.remove('show'); }, 2300);
  }

  function saveState() {
    try {
      localStorage.setItem('echelon64_pro_v1', JSON.stringify(ST));
    } catch (e) {}
    updateUI();
  }

  function applyLook() {
    var r = document.documentElement.style;
    var th = THEMES[ST.theme] || THEMES.cls;
    r.setProperty('--sqL', th.l);
    r.setProperty('--sqD', th.d);
    var sk = SKINS[ST.skin] || SKINS.cls;
    r.setProperty('--pW1', sk.w1);
    r.setProperty('--pW2', sk.w2);
    r.setProperty('--pWB', sk.wb);
    r.setProperty('--pB1', sk.b1);
    r.setProperty('--pB2', sk.b2);
    r.setProperty('--pBB', sk.bb);
  }

  function updateUI() {
    var topElo = document.getElementById('top-elo');
    var topBal = document.getElementById('top-bal');
    var hNick = document.getElementById('home-nick');
    var hStat = document.getElementById('home-stat');
    if (topElo) topElo.innerText = ST.elo + ' ELO';
    if (topBal) topBal.innerText = ST.demo + ' DEMO';
    if (hNick) hNick.innerText = ST.nick + ' ' + ST.flag;
    if (hStat) {
      hStat.innerText = 'Побед: ' + ST.wins + ' • Серия: ' + ST.streak + ' • ' + getRank(ST.elo);
    }

    var inNick = document.getElementById('in-nick');
    var inFlag = document.getElementById('in-flag');
    if (inNick && document.activeElement !== inNick) inNick.value = ST.nick;
    if (inFlag) inFlag.value = ST.flag;

    var sndBtn = document.getElementById('btn-sound');
    if (sndBtn) sndBtn.innerText = ST.sound ? '🔊 Звук: ВКЛ' : '🔇 Звук: ВЫКЛ';

    for (var i = 1; i <= 3; i++) {
      var tr = document.getElementById('tr-' + i);
      if (tr) tr.classList.toggle('on', i === ST.tourStep);
    }

    renderSkins();
    renderTop();
    renderAchievements();
    renderClub();
    renderHistory();
  }

  function renderSkins() {
    var thBox = document.getElementById('theme-grid');
    if (thBox) {
      thBox.innerHTML = Object.keys(THEMES).map(function(k) {
        var t = THEMES[k];
        var owned = ST.ownedThemes.indexOf(k) !== -1;
        var active = ST.theme === k;
        var sub = active ? 'Выбрано' : (owned ? 'Доступно' : t.cost + ' DEMO');
        return '<button type="button" class="opt ' + (active ? 'on' : '') + '" data-act="buyTheme" data-arg="' + k + '">' +
          '<span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:' + t.d + ';border:1px solid ' + t.l + ';margin-right:5px;vertical-align:middle"></span>' +
          t.name + '<small>' + sub + '</small></button>';
      }).join('');
    }
    var skBox = document.getElementById('skin-grid');
    if (skBox) {
      skBox.innerHTML = Object.keys(SKINS).map(function(k) {
        var s = SKINS[k];
        var owned = ST.ownedSkins.indexOf(k) !== -1;
        var active = ST.skin === k;
        var sub = active ? 'Выбрано' : (owned ? 'Доступно' : s.cost + ' DEMO');
        return '<button type="button" class="opt ' + (active ? 'on' : '') + '" data-act="buySkin" data-arg="' + k + '">' +
          '<span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:' + s.w2 + ';border:1px solid ' + s.wb + ';margin-right:5px;vertical-align:middle"></span>' +
          s.name + '<small>' + sub + '</small></button>';
      }).join('');
    }
  }

  function renderTop() {
    var box = document.getElementById('top-list');
    if (!box) return;
    var list = [
      { n: '🇷🇺 GM_Volkov', e: 1890 },
      { n: '🇺🇸 BlitzKing', e: 1760 },
      { n: '🇩🇪 BerlinWall', e: 1650 },
      { n: '🇰🇿 SteppeWolf', e: 1540 },
      { n: '🇧🇾 MinskTact', e: 1420 },
      { n: '🇷🇺 IronQueen', e: 1330 },
      { n: '🇺🇸 CyberPawn', e: 1260 },
      { n: ST.flag + ' ' + ST.nick + ' (Вы)', e: ST.elo, me: true }
    ];
    list.sort(function(a, b) { return b.e - a.e; });
    box.innerHTML = list.map(function(item, idx) {
      var st = item.me ? 'color:var(--gold);font-weight:900' : '';
      return '<div class="row-item" style="' + st + '"><span>#' + (idx + 1) + ' ' + item.n + '</span><b>' + item.e + ' ELO</b></div>';
    }).join('');
  }

  function renderAchievements() {
    var box = document.getElementById('ach-list');
    if (!box) return;
    var achs = [
      { t: 'Первая победа', ok: ST.wins >= 1 },
      { t: 'Серия из 3 побед', ok: ST.streak >= 3 },
      { t: 'Рейтинг 1300+ ELO', ok: ST.elo >= 1300 },
      { t: 'Решено 3 задачи', ok: ST.puzzlesSolved.length >= 3 },
      { t: 'Коллекционер скинов', ok: (ST.ownedThemes.length + ST.ownedSkins.length) >= 5 }
    ];
    box.innerHTML = achs.map(function(a) {
      return '<div class="row-item"><span>' + a.t + '</span><span>' + (a.ok ? '🏅 Получено' : '🔒 Закрыто') + '</span></div>';
    }).join('');
  }

  function renderClub() {
    var box = document.getElementById('club-log');
    if (!box) return;
    box.innerHTML = ST.club.map(function(msg) {
      return '<div class="row-item" style="font-size:12px">' + msg + '</div>';
    }).join('');
  }

  function renderHistory() {
    var box = document.getElementById('hist-list');
    if (!box) return;
    if (!ST.hist.length) {
      box.innerHTML = '<div style="font-size:12px;color:var(--mut)">Партий пока нет</div>';
      return;
    }
    box.innerHTML = ST.hist.map(function(h) {
      return '<div class="row-item" style="font-size:12px">' + h + '</div>';
    }).join('');
  }

  function renderQuests() {
    var box = document.getElementById('quest-list');
    if (!box) return;
    var qs = [
      { id: 'q_play', t: 'Сыграть 1 матч', cur: ST.games, goal: 1, rew: 30 },
      { id: 'q_win',  t: 'Одержать 1 победу', cur: ST.wins, goal: 1, rew: 50 },
      { id: 'q_puz',  t: 'Решить 1 тактическую задачу', cur: ST.puzzlesSolved.length, goal: 1, rew: 40 },
      { id: 'q_elo',  t: 'Достичь 1245 ELO', cur: ST.elo, goal: 1245, rew: 75 }
    ];
    box.innerHTML = qs.map(function(q) {
      var claimed = ST.claimedQuests.indexOf(q.id) !== -1;
      var ready = !claimed && q.cur >= q.goal;
      var btnTxt = claimed ? 'Забрано ✅' : (ready ? 'Забрать +' + q.rew : Math.min(q.cur, q.goal) + '/' + q.goal);
      return '<div class="row-item"><div><b>' + q.t + '</b><div style="font-size:11px;color:var(--gold)">Награда: +' + q.rew + ' DEMO</div></div>' +
        '<button type="button" class="opt ' + (ready ? 'on' : '') + '" data-act="claimQuest" data-arg="' + q.id + '">' + btnTxt + '</button></div>';
    }).join('');
  }

  function initMatch() {
    over = false;
    turn = 'w';
    sel = null;
    moves = [];
    pendingPromo = null;

    if (game === 'chs') {
      if (typeof Chess === 'undefined') {
        toast('Библиотека шахмат не загружена');
        return;
      }
      chs = new Chess();
      board = [];
    } else {
      chs = null;
      board = window.EchelonGames.createBoard(game);
    }

    startTimer();
    drawArena();
  }

  function startTimer() {
    clearInterval(tmr);
    sec = tc;
    updateClock();
    tmr = setInterval(function() {
      if (over) return;
      sec--;
      updateClock();
      if (sec <= 0) {
        finishMatch(turn === 'w' ? 'b' : 'w', 'Время вышло!');
      }
    }, 1000);
  }

  function updateClock() {
    var box = document.getElementById('tmr-box');
    if (!box) return;
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    box.innerText = (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
  }

  function updateEvalBar() {
    var fill = document.getElementById('eval-fill');
    var lbl = document.getElementById('eval-lbl');
    if (!fill || !lbl) return;
    var score = 0;
    if (game === 'chs' && chs) {
      score = window.EchelonGames.evalChess(chs);
    } else {
      score = window.EchelonGames.evalCheckers(board, game);
    }
    var pct = 50 + Math.max(-45, Math.min(45, score * 4.5));
    fill.style.width = pct + '%';
    var sign = score > 0 ? '+' : '';
    lbl.innerText = 'Оценка: ' + sign + score.toFixed(1);
  }

  function drawArena() {
    var el = document.getElementById('board');
    if (!el) return;
    el.innerHTML = '';
    var wc = 0, bc = 0;
    var chMap = { p:'♟', r:'♜', n:'♞', b:'♝', q:'♛', k:'♚', P:'♙', R:'♖', N:'♘', B:'♗', Q:'♕', K:'♔' };
    var cBoard = (game === 'chs' && chs) ? chs.board() : null;

    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        btn.setAttribute('data-r', r);
        btn.setAttribute('data-c', c);

        if (sel && sel.r === r && sel.c === c) btn.classList.add('sel');
        if (moves.some(function(m) { return m.r === r && m.c === c; })) btn.classList.add('mov');

        if (game === 'chs' && cBoard) {
          var cp = cBoard[r][c];
          if (cp) {
            if (cp.color === 'w') wc++; else bc++;
            var key = cp.color === 'w' ? cp.type.toUpperCase() : cp.type;
            var sp = document.createElement('span');
            sp.className = 'chs-pc';
            sp.innerText = chMap[key];
            btn.appendChild(sp);
          }
        } else {
          var p = board[r][c];
          if (p) {
            if (p.s === 'w') wc++; else bc++;
            var pc = document.createElement('div');
            pc.className = 'pc ' + p.s + (p.k ? ' k' : '');
            btn.appendChild(pc);
          }
        }
        el.appendChild(btn);
      }
    }

    var tLbl = document.getElementById('turn-lbl');
    var sLbl = document.getElementById('score-lbl');
    if (tLbl) tLbl.innerText = turn === 'w' ? 'Ход Белых' : 'Ход Чёрных';
    if (sLbl) sLbl.innerText = wc + ' : ' + bc;
    updateEvalBar();
  }

  function execMove(fr, fc, mv, promoChoice) {
    if (game === 'chs') {
      var cols = 'abcdefgh';
      var fromSq = cols.charAt(fc) + (8 - fr);
      var toSq = cols.charAt(mv.c) + (8 - mv.r);
      var pieceObj = chs.get(fromSq);

      if (pieceObj && pieceObj.type === 'p' && (mv.r === 0 || mv.r === 7) && !promoChoice) {
        if (mode === 'bot' && turn === 'b') {
          promoChoice = 'q';
        } else {
          pendingPromo = { fr: fr, fc: fc, mv: mv };
          document.getElementById('m-promo').classList.add('show');
          return;
        }
      }

      var res = chs.move({ from: fromSq, to: toSq, promotion: promoChoice || 'q' });
      if (!res) return;
      if (ST.sound && window.EchelonAI) window.EchelonAI.playSound(res.captured ? 'cap' : 'move');

      sel = null;
      moves = [];
      if (chs.game_over()) {
        drawArena();
        if (chs.in_checkmate()) {
          finishMatch(turn, 'Шах и мат!');
        } else {
          finishMatch('draw', 'Ничья (пат или недостаточно фигур)');
        }
        return;
      }
      turn = turn === 'w' ? 'b' : 'w';
    } else {
      var out = window.EchelonGames.applyMove(board, fr, fc, mv, game);
      if (ST.sound && window.EchelonAI) {
        window.EchelonAI.playSound(out.promoted ? 'king' : (mv.cap ? 'cap' : 'move'));
      }
      sel = null;
      moves = [];

      if (out.chain.length) {
        sel = { r: mv.r, c: mv.c };
        moves = out.chain;
        drawArena();
        if (mode === 'bot' && turn === 'b') {
          setTimeout(function() { execMove(mv.r, mv.c, out.chain[0]); }, 380);
        }
        return;
      }

      turn = turn === 'w' ? 'b' : 'w';
      var nextMoves = window.EchelonGames.getAllMoves(board, turn, game);
      if (!nextMoves.length) {
        drawArena();
        var winner = game === 'giv' ? turn : (turn === 'w' ? 'b' : 'w');
        finishMatch(winner, game === 'giv' ? 'Все шашки отданы!' : 'У соперника не осталось ходов!');
        return;
      }
    }

    if (tc !== 180) sec = tc;
    drawArena();

    if (mode === 'bot' && turn === 'b' && !over) {
      setTimeout(runBot, spd * 1000);
    }
  }

  function runBot() {
    if (over || turn !== 'b') return;
    if (game === 'chs') {
      var bMove = window.EchelonGames.pickBotChess(chs, lvl);
      if (!bMove) return;
      var cols = 'abcdefgh';
      var fc = cols.indexOf(bMove.from.charAt(0));
      var fr = 8 - parseInt(bMove.from.charAt(1));
      var tc2 = cols.indexOf(bMove.to.charAt(0));
      var tr = 8 - parseInt(bMove.to.charAt(1));
      execMove(fr, fc, { r: tr, c: tc2 }, 'q');
    } else {
      var pick = window.EchelonGames.pickBotCheckers(board, 'b', game, lvl);
      if (!pick) return;
      execMove(pick.fr, pick.fc, pick.to);
    }
  }

  function finishMatch(win, reason) {
    over = true;
    clearInterval(tmr);
    ST.games++;

    var isWin = win === 'w';
    var isDraw = win === 'draw';
    var deltaElo = 0;
    var deltaDemo = 0;

    if (isWin) {
      ST.wins++;
      ST.streak++;
      deltaElo = 15 + (lvl * 3);
      deltaDemo = 25;
      ST.elo += deltaElo;
      ST.demo += deltaDemo;
      if (ST.sound && window.EchelonAI) window.EchelonAI.playSound('win');

      if (tourRun) {
        ST.tourStep++;
        if (ST.tourStep > 3) {
          ST.tourStep = 1;
          ST.demo += 150;
          ST.elo += 40;
          reason = 'ЧЕМПИОН КУБКА! +150 DEMO и +40 ELO';
        }
      }
    } else if (isDraw) {
      deltaElo = 3;
      deltaDemo = 10;
      ST.elo += deltaElo;
      ST.demo += deltaDemo;
    } else {
      ST.streak = 0;
      deltaElo = -10;
      ST.elo = Math.max(800, ST.elo + deltaElo);
      if (tourRun) ST.tourStep = 1;
    }

    var badge = isWin ? '🏆 Победа (+' + deltaElo + ' ELO)' : (isDraw ? '🤝 Ничья (+3 ELO)' : '❌ Поражение (-10 ELO)');
    ST.hist.unshift(badge + ' • ' + reason);
    if (ST.hist.length > 12) ST.hist.pop();
    saveState();

    document.getElementById('res-ico').innerText = isWin ? '🏆' : (isDraw ? '🤝' : '⚔️');
    document.getElementById('res-ttl').innerText = isWin ? 'ПОБЕДА!' : (isDraw ? 'НИЧЬЯ' : 'ПОРАЖЕНИЕ');
    document.getElementById('res-sub').innerText = reason + (deltaDemo ? ' (+' + deltaDemo + ' DEMO)' : '');
    document.getElementById('m-res').classList.add('show');
  }

  function loadPuzzle(idx) {
    var list = window.EchelonGames.PUZZLES;
    pzIdx = idx % list.length;
    var item = list[pzIdx];
    pzBoard = window.EchelonGames.parsePuzzleBoard(item.rows);
    pzSel = null;
    pzMoves = [];
    var ttl = document.getElementById('pz-title');
    var dsc = document.getElementById('pz-desc');
    if (ttl) ttl.innerText = 'Задача #' + (pzIdx + 1) + ': ' + item.title;
    if (dsc) dsc.innerText = item.desc;
    drawPuzzle();
  }

  function drawPuzzle() {
    var el = document.getElementById('pz-board');
    if (!el) return;
    el.innerHTML = '';
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        btn.setAttribute('data-pr', r);
        btn.setAttribute('data-pc', c);
        if (pzSel && pzSel.r === r && pzSel.c === c) btn.classList.add('sel');
        if (pzMoves.some(function(m) { return m.r === r && m.c === c; })) btn.classList.add('mov');
        var p = pzBoard[r][c];
        if (p) {
          var pc = document.createElement('div');
          pc.className = 'pc ' + p.s + (p.k ? ' k' : '');
          btn.appendChild(pc);
        }
        el.appendChild(btn);
      }
    }
  }

  document.getElementById('board').addEventListener('click', function(e) {
    if (over || (mode === 'bot' && turn === 'b')) return;
    var sq = e.target.closest('.sq');
    if (!sq) return;
    var r = parseInt(sq.getAttribute('data-r'));
    var c = parseInt(sq.getAttribute('data-c'));

    var hit = moves.find(function(m) { return m.r === r && m.c === c; });
    if (sel && hit) {
      execMove(sel.r, sel.c, hit);
      return;
    }

    if (game === 'chs' && chs) {
      var cols = 'abcdefgh';
      var f = cols.charAt(c) + (8 - r);
      var p = chs.get(f);
      if (p && p.color === turn) {
        sel = { r: r, c: c };
        moves = chs.moves({ square: f, verbose: true }).map(function(m) {
          return { r: 8 - parseInt(m.to.charAt(1)), c: cols.indexOf(m.to.charAt(0)) };
        });
        drawArena();
      }
    } else {
      var all = window.EchelonGames.getAllMoves(board, turn, game);
      var my = all.filter(function(x) { return x.fr === r && x.fc === c; });
      if (my.length) {
        sel = { r: r, c: c };
        moves = my.map(function(x) { return x.to; });
        drawArena();
      }
    }
  });

  document.getElementById('pz-board').addEventListener('click', function(e) {
    var sq = e.target.closest('.sq');
    if (!sq) return;
    var r = parseInt(sq.getAttribute('data-pr'));
    var c = parseInt(sq.getAttribute('data-pc'));
    var item = window.EchelonGames.PUZZLES[pzIdx];

    var hit = pzMoves.find(function(m) { return m.r === r && m.c === c; });
    if (pzSel && hit) {
      if (pzSel.r === item.sol.fr && pzSel.c === item.sol.fc && r === item.sol.tr && c === item.sol.tc) {
        if (ST.sound && window.EchelonAI) window.EchelonAI.playSound('win');
        if (ST.puzzlesSolved.indexOf(item.id) === -1) {
          ST.puzzlesSolved.push(item.id);
          ST.demo += item.reward;
          ST.elo += 8;
          saveState();
          toast('🎉 Верно! +' + item.reward + ' DEMO и +8 ELO');
        } else {
          toast('✅ Задача решена верно!');
        }
        setTimeout(function() { loadPuzzle(pzIdx + 1); }, 900);
      } else {
        if (ST.sound && window.EchelonAI) window.EchelonAI.playSound('cap');
        toast('❌ Есть более сильный удар! Попробуйте снова');
        pzSel = null;
        pzMoves = [];
        drawPuzzle();
      }
      return;
    }

    var all = window.EchelonGames.getAllMoves(pzBoard, 'w', item.mode);
    var my = all.filter(function(x) { return x.fr === r && x.fc === c; });
    if (my.length) {
      pzSel = { r: r, c: c };
      pzMoves = my.map(function(x) { return x.to; });
      drawPuzzle();
    }
  });

  function addAiMsg(who, text) {
    var log = document.getElementById('ai-chat-log');
    if (!log) return;
    var div = document.createElement('div');
    div.className = 'ai-msg ' + who;
    div.innerText = text;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
  }

  document.addEventListener('click', function(e) {
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var act = btn.getAttribute('data-act');
    var arg = btn.getAttribute('data-arg');

    if (act === 'nav') {
      document.querySelectorAll('.scr').forEach(function(s) { s.classList.remove('act'); });
      document.querySelectorAll('.nav-i').forEach(function(n) { n.classList.remove('on'); });
      var scr = document.getElementById('scr-' + arg);
      if (scr) scr.classList.add('act');
      var ni = document.getElementById('n-' + arg);
      if (ni) ni.classList.add('on');
      if (arg === 'puz') loadPuzzle(pzIdx);
    } else if (act === 'openModal') {
      if (arg === 'm-quest') renderQuests();
      var m = document.getElementById(arg);
      if (m) m.classList.add('show');
    } else if (act === 'closeModal') {
      var mc = document.getElementById(arg);
      if (mc) mc.classList.remove('show');
    } else if (act === 'setGame') {
      game = arg;
      ['int', 'rus', 'giv', 'chs'].forEach(function(x) {
        var el = document.getElementById('g-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setMode') {
      mode = arg;
      ['bot', 'frd'].forEach(function(x) {
        var el = document.getElementById('m-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
      var bCfg = document.getElementById('bot-cfg');
      if (bCfg) bCfg.classList.toggle('hide', arg !== 'bot');
    } else if (act === 'setTC') {
      tc = parseInt(arg);
      ['15', '30', '180'].forEach(function(x) {
        var el = document.getElementById('tc-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setLvl') {
      lvl = parseInt(arg);
      ['1', '2', '3'].forEach(function(x) {
        var el = document.getElementById('lv-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setSpd') {
      spd = parseInt(arg);
      ['1', '2', '3', '4', '5'].forEach(function(x) {
        var el = document.getElementById('spd-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'startMatch' || act === 'startTour') {
      tourRun = (act === 'startTour');
      var opp = document.getElementById('opp-title');
      if (opp) {
        opp.innerText = tourRun ? '🏆 Соперник Кубка (' + ST.tourStep + '/3)' : (mode === 'frd' ? '👥 Игрок 2' : '🤖 Echelon AI');
      }
      document.querySelectorAll('.scr').forEach(function(s) { s.classList.remove('act'); });
      document.getElementById('scr-arena').classList.add('act');
      initMatch();
    } else if (act === 'toggleZen') {
      document.getElementById('arena-panel').classList.toggle('hide');
    } else if (act === 'useHint') {
      var tip = window.EchelonAI ? window.EchelonAI.analyzeBoard(board, chs, turn, game) : 'Ищите выгодный размен!';
      toast(tip);
    } else if (act === 'offerDraw') {
      if (mode === 'bot') toast('🤖 ИИ отклонил предложение ничьей');
      else finishMatch('draw', 'Ничья по обоюдному согласию');
    } else if (act === 'exitArena') {
      clearInterval(tmr);
      document.querySelectorAll('.scr').forEach(function(s) { s.classList.remove('act'); });
      document.getElementById('scr-home').classList.add('act');
    } else if (act === 'pickPromo') {
      document.getElementById('m-promo').classList.remove('show');
      if (pendingPromo) {
        execMove(pendingPromo.fr, pendingPromo.fc, pendingPromo.mv, arg);
        pendingPromo = null;
      }
    } else if (act === 'buyTheme') {
      var th = THEMES[arg];
      if (!th) return;
      if (ST.ownedThemes.indexOf(arg) !== -1) {
        ST.theme = arg;
        applyLook();
        saveState();
      } else if (ST.demo >= th.cost) {
        ST.demo -= th.cost;
        ST.ownedThemes.push(arg);
        ST.theme = arg;
        applyLook();
        saveState();
        toast('🎨 Тема «' + th.name + '» разблокирована!');
      } else {
        toast('Недостаточно DEMO! Нужен баланс ' + th.cost);
      }
    } else if (act === 'buySkin') {
      var sk = SKINS[arg];
      if (!sk) return;
      if (ST.ownedSkins.indexOf(arg) !== -1) {
        ST.skin = arg;
        applyLook();
        saveState();
      } else if (ST.demo >= sk.cost) {
        ST.demo -= sk.cost;
        ST.ownedSkins.push(arg);
        ST.skin = arg;
        applyLook();
        saveState();
        toast('✨ Стиль «' + sk.name + '» разблокирован!');
      } else {
        toast('Недостаточно DEMO! Нужен баланс ' + sk.cost);
      }
    } else if (act === 'nextPuzzle') {
      loadPuzzle(pzIdx + 1);
    } else if (act === 'puzzleHint') {
      var pItem = window.EchelonGames.PUZZLES[pzIdx];
      sel = null;
      pzSel = { r: pItem.sol.fr, c: pItem.sol.fc };
      pzMoves = [{ r: pItem.sol.tr, c: pItem.sol.tc }];
      drawPuzzle();
      toast('💡 Подсвечен решающий удар!');
    } else if (act === 'saveNick') {
      var v = document.getElementById('in-nick').value.trim();
      if (v.length >= 2) {
        ST.nick = v;
        ST.flag = document.getElementById('in-flag').value;
        saveState();
        toast('✅ Профиль сохранён!');
      } else {
        toast('Ник должен быть не короче 2 символов');
      }
    } else if (act === 'toggleSound') {
      ST.sound = !ST.sound;
      saveState();
    } else if (act === 'sendClub') {
      var ci = document.getElementById('club-in');
      if (ci && ci.value.trim()) {
        ST.club.unshift(ST.flag + ' ' + ST.nick + ': ' + ci.value.trim());
        if (ST.club.length > 20) ST.club.pop();
        ci.value = '';
        saveState();
      }
    } else if (act === 'askAI' || act === 'aiQuick') {
      var qText = arg;
      if (act === 'askAI') {
        var aiIn = document.getElementById('ai-input');
        qText = aiIn ? aiIn.value.trim() : '';
        if (aiIn) aiIn.value = '';
      }
      if (qText) {
        addAiMsg('usr', qText);
        var reply = window.EchelonAI ? window.EchelonAI.askSupport(qText, ST) : 'Готов помочь по любым правилам клуба!';
        setTimeout(function() { addAiMsg('bot', reply); }, 250);
      }
    } else if (act === 'doSpin') {
      var today = new Date().toDateString();
      if (ST.spinDate === today) {
        toast('Вы уже крутили колесо сегодня!');
        return;
      }
      ST.spinDate = today;
      var wheel = document.getElementById('wheel-ico');
      if (wheel) wheel.style.transform = 'rotate(1080deg)';
      setTimeout(function() {
        var prizes = [40, 60, 80, 100];
        var winDemo = prizes[Math.floor(Math.random() * prizes.length)];
        ST.demo += winDemo;
        ST.elo += 10;
        saveState();
        if (ST.sound && window.EchelonAI) window.EchelonAI.playSound('win');
        var sm = document.getElementById('spin-msg');
        if (sm) sm.innerText = '🎉 Выигрыш: +' + winDemo + ' DEMO и +10 ELO!';
        toast('🎡 +' + winDemo + ' DEMO зачислено!');
      }, 900);
    } else if (act === 'addDemo') {
      ST.demo += 100;
      saveState();
      toast('💰 +100 DEMO добавлено на баланс!');
    } else if (act === 'claimQuest') {
      if (ST.claimedQuests.indexOf(arg) === -1) {
        var rews = { q_play: 30, q_win: 50, q_puz: 40, q_elo: 75 };
        var gain = rews[arg] || 35;
        ST.claimedQuests.push(arg);
        ST.demo += gain;
        saveState();
        renderQuests();
        if (ST.sound && window.EchelonAI) window.EchelonAI.playSound('win');
        toast('🎉 Награда +' + gain + ' DEMO получена!');
      }
    } else if (act === 'rematch') {
      document.getElementById('m-res').classList.remove('show');
      initMatch();
    } else if (act === 'closeRes') {
      document.getElementById('m-res').classList.remove('show');
      document.querySelectorAll('.scr').forEach(function(s) { s.classList.remove('act'); });
      document.getElementById('scr-home').classList.add('act');
    }
  });

  applyLook();
  saveState();
})();
