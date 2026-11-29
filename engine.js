(function(){
  'use strict';

  var CD = window.CORE_DATA || {};
  var COUNTRIES = CD.COUNTRIES || [['🇷🇺','Россия']];
  var LANGS = CD.LANGS || { ru: {} };
  var THEMES = CD.THEMES || { cls: { name: 'Классика', price: 0, l: '#e2e8f0', d: '#334155' } };
  var SKINS = CD.SKINS || { cls: { name: 'Мрамор', price: 0, w1: '#ffffff', w2: '#cbd5e1', wb: '#64748b', b1: '#334155', b2: '#0f172a', bb: '#94a3b8' } };
  var AVATARS = CD.AVATARS || ['👑','♟','🦁','🐉','🤖','🔥'];
  var PUZZLES = CD.PUZZLES || [];

  var DEFAULT_ST = {
    id: 'EC-' + Math.floor(100000 + Math.random() * 900000),
    nick: 'Игрок',
    flag: '🇷🇺',
    country: 'Россия',
    avatar: '👑',
    customAvatar: '',
    lang: 'ru',
    eloInt: 1200,
    eloRus: 1200,
    eloChs: 1200,
    demo: 100,
    wins: 0,
    streak: 0,
    games: 0,
    trophies: 0,
    theme: 'cls',
    skin: 'cls',
    ownedThemes: ['cls'],
    ownedSkins: ['cls'],
    tourStep: 1,
    claimed: [],
    hist: [],
    club: [],
    friends: [],
    players: [],
    spinDate: '',
    sound: true
  };

  function loadState() {
    try {
      var raw = localStorage.getItem('ech64_pro_v5');
      if (!raw) return JSON.parse(JSON.stringify(DEFAULT_ST));
      var parsed = JSON.parse(raw);
      for (var k in DEFAULT_ST) {
        if (parsed[k] === undefined) parsed[k] = DEFAULT_ST[k];
      }
      return parsed;
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_ST));
    }
  }

  var ST = loadState();
  var game = 'int', mode = 'bot', tc = 15, lvl = 1, spd = 1;
  var board = [], turn = 'w', sel = null, moves = [];
  var over = false, tourRun = false, tmr = null, sec = 15;
  var puzIdx = 0, puzBoard = [], puzSel = null, puzMoves = [], puzSolved = false;
  var lbCat = 'all';
  var previewTheme = ST.theme, previewSkin = ST.skin, pendingBuy = null;
  var activeOpp = null, promoTarget = null;

  function totalElo(p) {
    var ei = p.eloInt || 1200;
    var er = p.eloRus || 1200;
    var ec = p.eloChs || 1200;
    return Math.round((ei + er + ec) / 3);
  }

  function getRank(e) {
    if (e >= 1650) return 'Гроссмейстер';
    if (e >= 1450) return 'Мастер';
    if (e >= 1280) return 'Кандидат';
    return 'Новичок';
  }

  function snd(type) {
    if (ST.sound && CD.playSound) CD.playSound(type);
  }

  function toast(txt) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = txt;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(function() { el.classList.remove('show'); }, 2300);
  }

  function syncSelfToPlayers() {
    var found = false;
    for (var i = 0; i < ST.players.length; i++) {
      if (ST.players[i].id === ST.id) {
        ST.players[i].nick = ST.nick;
        ST.players[i].flag = ST.flag;
        ST.players[i].country = ST.country;
        ST.players[i].avatar = ST.customAvatar || ST.avatar;
        ST.players[i].eloInt = ST.eloInt;
        ST.players[i].eloRus = ST.eloRus;
        ST.players[i].eloChs = ST.eloChs;
        ST.players[i].demo = ST.demo;
        ST.players[i].trophies = ST.trophies;
        ST.players[i].wins = ST.wins;
        found = true;
        break;
      }
    }
    if (!found) {
      ST.players.push({
        id: ST.id,
        nick: ST.nick,
        flag: ST.flag,
        country: ST.country,
        avatar: ST.customAvatar || ST.avatar,
        eloInt: ST.eloInt,
        eloRus: ST.eloRus,
        eloChs: ST.eloChs,
        demo: ST.demo,
        trophies: ST.trophies,
        wins: ST.wins,
        isSelf: true
      });
    }
  }

  function save() {
    syncSelfToPlayers();
    try {
      localStorage.setItem('ech64_pro_v5', JSON.stringify(ST));
    } catch (e) {}
    updateUI();
  }

  function applyLook(thKey, skKey) {
    var th = THEMES[thKey || ST.theme] || THEMES.cls;
    var sk = SKINS[skKey || ST.skin] || SKINS.cls;
    var r = document.documentElement.style;
    r.setProperty('--sqL', th.l);
    r.setProperty('--sqD', th.d);
    r.setProperty('--pW1', sk.w1);
    r.setProperty('--pW2', sk.w2);
    r.setProperty('--pWB', sk.wb);
    r.setProperty('--pB1', sk.b1);
    r.setProperty('--pB2', sk.b2);
    r.setProperty('--pBB', sk.bb);
  }

  function applyLang() {
    var dict = LANGS[ST.lang] || LANGS.ru;
    document.querySelectorAll('[data-i18n]').forEach(function(el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
  }

  function renderAvatarNode(av, sizePx) {
    var sz = sizePx || 36;
    if (av && av.indexOf('data:image') === 0) {
      return '<img src="' + av + '" style="width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;object-fit:cover;border:1.5px solid var(--gold);vertical-align:middle">';
    }
    return '<span style="display:inline-flex;align-items:center;justify-content:center;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:#1e293b;border:1.5px solid var(--gold);font-size:' + Math.round(sz * 0.55) + 'px">' + (av || '👑') + '</span>';
  }

  function updateUI() {
    var tElo = totalElo(ST);
    var topElo = document.getElementById('top-elo');
    var topBal = document.getElementById('top-bal');
    if (topElo) topElo.textContent = tElo + ' ELO';
    if (topBal) topBal.textContent = ST.demo + ' DEMO';

    var hNick = document.getElementById('home-nick');
    var hStat = document.getElementById('home-stat');
    if (hNick) hNick.innerHTML = renderAvatarNode(ST.customAvatar || ST.avatar, 28) + ' ' + ST.nick + ' ' + ST.flag;
    if (hStat) hStat.textContent = 'Побед: ' + ST.wins + ' • Серия: ' + ST.streak + ' • ' + getRank(tElo) + ' • ID: ' + ST.id;

    var inNick = document.getElementById('in-nick');
    if (inNick && document.activeElement !== inNick) inNick.value = ST.nick;

    var pPrev = document.getElementById('prof-av-preview');
    if (pPrev) pPrev.innerHTML = renderAvatarNode(ST.customAvatar || ST.avatar, 54);

    var pId = document.getElementById('prof-id-lbl');
    if (pId) pId.textContent = 'ID: ' + ST.id + ' • Трофеи: 🏆 ' + ST.trophies;

    var sndBtn = document.getElementById('btn-snd');
    if (sndBtn) sndBtn.textContent = ST.sound ? '🔊 Звук' : '🔇 Без зв.';

    for (var i = 1; i <= 3; i++) {
      var tr = document.getElementById('tr-' + i);
      if (tr) tr.classList.toggle('on', i === ST.tourStep);
    }

    var hl = document.getElementById('hist-list');
    if (hl) {
      hl.innerHTML = ST.hist.length ? ST.hist.map(function(x) {
        return '<div class="row-top">' + x + '</div>';
      }).join('') : 'Матчей пока нет';
    }

    var cl = document.getElementById('club-log');
    if (cl) {
      cl.innerHTML = ST.club.length ? ST.club.map(function(m) {
        return '<div style="padding:5px 0;border-bottom:1px solid #1e293b">' + m + '</div>';
      }).join('') : '<div style="color:var(--mut)">Сообщений пока нет. Напишите первым!</div>';
    }

    renderLeaderboard();
    renderFriends();
    renderSkinsShop();
    applyLang();
  }

  function populateSelects() {
    var fSel = document.getElementById('in-flag');
    if (fSel && fSel.options.length === 0) {
      COUNTRIES.forEach(function(pair, idx) {
        var opt = document.createElement('option');
        opt.value = idx;
        opt.textContent = pair[0] + ' ' + pair[1];
        if (pair[0] === ST.flag && pair[1] === ST.country) opt.selected = true;
        fSel.appendChild(opt);
      });
    }
    var lSel = document.getElementById('in-lang');
    if (lSel) lSel.value = ST.lang;

    var avGrid = document.getElementById('av-grid');
    if (avGrid) {
      avGrid.innerHTML = AVATARS.map(function(a) {
        var active = (!ST.customAvatar && ST.avatar === a) ? ' on' : '';
        return '<button type="button" class="opt' + active + '" data-act="pickAvatar" data-arg="' + a + '" style="font-size:20px;padding:6px">' + a + '</button>';
      }).join('');
    }
  }

  function renderLeaderboard() {
    var box = document.getElementById('top-list');
    if (!box) return;
    var list = ST.players.slice();
    list.sort(function(a, b) {
      if (lbCat === 'int') return (b.eloInt || 1200) - (a.eloInt || 1200);
      if (lbCat === 'rus') return (b.eloRus || 1200) - (a.eloRus || 1200);
      if (lbCat === 'chs') return (b.eloChs || 1200) - (a.eloChs || 1200);
      return totalElo(b) - totalElo(a);
    });
    box.innerHTML = list.map(function(p, idx) {
      var val = lbCat === 'int' ? p.eloInt : (lbCat === 'rus' ? p.eloRus : (lbCat === 'chs' ? p.eloChs : totalElo(p)));
      return '<button type="button" class="row-top" data-act="openPlayer" data-arg="' + p.id + '" style="width:100%;background:none;border:none;border-bottom:1px solid #1e293b;color:var(--txt);text-align:left;cursor:pointer">' +
        '<div style="display:flex;align-items:center;gap:8px">' +
        '<b style="color:var(--gold);min-width:22px">#' + (idx + 1) + '</b>' +
        renderAvatarNode(p.avatar, 32) +
        '<div><div style="font-weight:800;font-size:13px">' + p.flag + ' ' + p.nick + '</div>' +
        '<div style="font-size:10px;color:var(--mut)">💰 ' + p.demo + ' DEMO • 🏆 ' + (p.trophies || 0) + '</div></div></div>' +
        '<div style="font-weight:900;color:var(--gold);font-size:13px">' + val + ' ELO</div></button>';
    }).join('');
  }

  function renderFriends() {
    var box = document.getElementById('friends-list');
    if (!box) return;
    if (!ST.friends.length) {
      box.innerHTML = '<div style="font-size:12px;color:var(--mut);padding:8px 0">Список друзей пуст. Найдите игрока по нику или ID либо отправьте приглашение!</div>';
      return;
    }
    box.innerHTML = ST.friends.map(function(fid) {
      var p = ST.players.find(function(x) { return x.id === fid; });
      if (!p) return '';
      return '<div class="row-top">' +
        '<button type="button" data-act="openPlayer" data-arg="' + p.id + '" style="display:flex;align-items:center;gap:8px;background:none;border:none;color:var(--txt);cursor:pointer;text-align:left">' +
        renderAvatarNode(p.avatar, 34) +
        '<div><div style="font-weight:800;font-size:13px">' + p.flag + ' ' + p.nick + '</div>' +
        '<div style="font-size:11px;color:var(--gold)">' + totalElo(p) + ' ELO • 🏆 ' + (p.trophies || 0) + '</div></div></button>' +
        '<button type="button" class="opt on" data-act="challengePlayer" data-arg="' + p.id + '" style="padding:6px 10px">⚔️ Бой</button></div>';
    }).join('');
  }

  function openPlayerModal(pid) {
    var p = ST.players.find(function(x) { return x.id === pid; });
    if (!p) return;
    var box = document.getElementById('player-card-body');
    if (!box) return;
    var isSelf = p.id === ST.id;
    var isFr = ST.friends.indexOf(p.id) !== -1;
    box.innerHTML =
      '<div style="text-align:center;margin-bottom:12px">' +
      renderAvatarNode(p.avatar, 68) +
      '<div style="font-weight:900;font-size:18px;margin-top:6px">' + p.flag + ' ' + p.nick + '</div>' +
      '<div style="font-size:11px;color:var(--mut)">' + (p.country || '') + ' • ID: ' + p.id + '</div>' +
      '</div>' +
      '<div class="g2" style="margin-bottom:10px">' +
      '<div class="opt">🏆 Общий ELO<small>' + totalElo(p) + '</small></div>' +
      '<div class="opt">🌐 Междунар.<small>' + (p.eloInt || 1200) + '</small></div>' +
      '<div class="opt">🇷🇺 Русские<small>' + (p.eloRus || 1200) + '</small></div>' +
      '<div class="opt">♟ Шахматы<small>' + (p.eloChs || 1200) + '</small></div>' +
      '</div>' +
      '<div class="g2" style="margin-bottom:12px">' +
      '<div class="opt">💰 Баланс<small>' + p.demo + ' DEMO</small></div>' +
      '<div class="opt">🏅 Трофеи<small>' + (p.trophies || 0) + ' кубков</small></div>' +
      '</div>' +
      (isSelf ? '' :
        '<div class="g2">' +
        '<button type="button" class="btn btn-go" data-act="challengePlayer" data-arg="' + p.id + '">⚔️ Вызвать на бой</button>' +
        '<button type="button" class="btn btn-sub" data-act="toggleFriend" data-arg="' + p.id + '">' + (isFr ? '❌ Удалить' : '➕ В друзья') + '</button>' +
        '</div>');
    document.getElementById('m-player').classList.add('show');
  }

  function renderSkinsShop() {
    var thBox = document.getElementById('themes-grid');
    if (thBox) {
      thBox.innerHTML = Object.keys(THEMES).map(function(k) {
        var t = THEMES[k];
        var owned = ST.ownedThemes.indexOf(k) !== -1;
        var equipped = ST.theme === k;
        var onPrev = previewTheme === k;
        var tag = equipped ? 'Надето ✅' : (owned ? 'Куплено' : t.price + ' DEMO');
        return '<button type="button" class="opt' + (onPrev ? ' on' : '') + '" data-act="selectTheme" data-arg="' + k + '">' +
          t.name + '<small>' + tag + '</small></button>';
      }).join('');
    }
    var skBox = document.getElementById('skins-grid');
    if (skBox) {
      skBox.innerHTML = Object.keys(SKINS).map(function(k) {
        var s = SKINS[k];
        var owned = ST.ownedSkins.indexOf(k) !== -1;
        var equipped = ST.skin === k;
        var onPrev = previewSkin === k;
        var tag = equipped ? 'Надето ✅' : (owned ? 'Куплено' : s.price + ' DEMO');
        return '<button type="button" class="opt' + (onPrev ? ' on' : '') + '" data-act="selectSkin" data-arg="' + k + '">' +
          s.name + '<small>' + tag + '</small></button>';
      }).join('');
    }
    renderPreviewBoard();
  }

  function renderPreviewBoard() {
    var el = document.getElementById('preview-board');
    if (!el) return;
    applyLook(previewTheme, previewSkin);
    el.innerHTML = '';
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 4; c++) {
        var sq = document.createElement('div');
        sq.className = 'sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        if (r === 0 && c === 1) sq.innerHTML = '<div class="pc b k"></div>';
        else if (r === 1 && c === 2) sq.innerHTML = '<div class="pc b"></div>';
        else if (r === 2 && c === 1) sq.innerHTML = '<div class="pc w"></div>';
        else if (r === 3 && c === 2) sq.innerHTML = '<div class="pc w k"></div>';
        el.appendChild(sq);
      }
    }
  }

  function askConfirmBuy(type, key, name, price) {
    pendingBuy = { type: type, key: key, price: price };
    var txt = document.getElementById('buy-confirm-txt');
    if (txt) txt.textContent = 'Купить стиль «' + name + '» за ' + price + ' DEMO?';
    document.getElementById('m-buy').classList.add('show');
  }

  function initCheckersBoard() {
    board = [];
    for (var r = 0; r < 8; r++) {
      board[r] = [];
      for (var c = 0; c < 8; c++) {
        if ((r + c) % 2 === 1 && r < 3) board[r][c] = { s: 'b', k: false };
        else if ((r + c) % 2 === 1 && r > 4) board[r][c] = { s: 'w', k: false };
        else board[r][c] = null;
      }
    }
  }

  function initChessBoard() {
    var backB = ['r','n','b','q','k','b','n','r'];
    var backW = ['R','N','B','Q','K','B','N','R'];
    board = [];
    for (var r = 0; r < 8; r++) {
      board[r] = [];
      for (var c = 0; c < 8; c++) {
        if (r === 0) board[r][c] = { t: backB[c], s: 'b', m: false };
        else if (r === 1) board[r][c] = { t: 'p', s: 'b', m: false };
        else if (r === 6) board[r][c] = { t: 'P', s: 'w', m: false };
        else if (r === 7) board[r][c] = { t: backW[c], s: 'w', m: false };
        else board[r][c] = null;
      }
    }
  }

  function getCheckerMoves(b, r, c, ruleGame) {
    var p = b[r][c];
    if (!p) return [];
    var caps = [], steps = [];
    var drs = [-1, -1, 1, 1];
    var dcs = [-1, 1, -1, 1];
    var fly = p.k && (ruleGame === 'int' || ruleGame === 'rus');
    for (var i = 0; i < 4; i++) {
      var dr = drs[i], dc = dcs[i];
      if (fly) {
        var nr = r + dr, nc = c + dc, met = null;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          var cell = b[nr][nc];
          if (!cell) {
            if (!met) steps.push({ r: nr, c: nc });
            else caps.push({ r: nr, c: nc, cap: met });
          } else if (cell.s !== p.s && !met) {
            met = { r: nr, c: nc };
          } else break;
          nr += dr; nc += dc;
        }
      } else {
        var r1 = r + dr, c1 = c + dc;
        if (r1 >= 0 && r1 < 8 && c1 >= 0 && c1 < 8) {
          if (!b[r1][c1]) {
            if (p.k || (p.s === 'w' && dr < 0) || (p.s === 'b' && dr > 0)) {
              steps.push({ r: r1, c: c1 });
            }
          } else if (b[r1][c1].s !== p.s) {
            var r2 = r1 + dr, c2 = c1 + dc;
            if (r2 >= 0 && r2 < 8 && c2 >= 0 && c2 < 8 && !b[r2][c2]) {
              caps.push({ r: r2, c: c2, cap: { r: r1, c: c1 } });
            }
          }
        }
      }
    }
    return caps.length ? caps : steps;
  }

  function getChessPseudoMoves(b, r, c) {
    var p = b[r][c];
    if (!p) return [];
    var res = [], s = p.s, up = p.t.toUpperCase();
    function add(nr, nc) {
      if (nr < 0 || nr > 7 || nc < 0 || nc > 7) return false;
      if (!b[nr][nc]) { res.push({ r: nr, c: nc }); return true; }
      if (b[nr][nc].s !== s) res.push({ r: nr, c: nc });
      return false;
    }
    if (up === 'P') {
      var dir = s === 'w' ? -1 : 1;
      var startR = s === 'w' ? 6 : 1;
      if (r + dir >= 0 && r + dir < 8 && !b[r + dir][c]) {
        res.push({ r: r + dir, c: c });
        if (r === startR && !b[r + 2 * dir][c]) res.push({ r: r + 2 * dir, c: c });
      }
      [-1, 1].forEach(function(dc) {
        var nr = r + dir, nc = c + dc;
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc] && b[nr][nc].s !== s) {
          res.push({ r: nr, c: nc });
        }
      });
    } else if (up === 'N') {
      [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(function(d) { add(r + d[0], c + d[1]); });
    } else if (up === 'K') {
      for (var dr = -1; dr <= 1; dr++) {
        for (var dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) add(r + dr, c + dc);
        }
      }
    } else {
      var dirs = [];
      if (up === 'R' || up === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      if (up === 'B' || up === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      dirs.forEach(function(d) {
        var nr = r + d[0], nc = c + d[1];
        while (add(nr, nc)) { nr += d[0]; nc += d[1]; }
      });
    }
    return res;
  }

  function getAllMoves(side) {
    var all = [], hasCap = false;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        if (board[r][c] && board[r][c].s === side) {
          var pm = game === 'chs' ? getChessPseudoMoves(board, r, c) : getCheckerMoves(board, r, c, game);
          pm.forEach(function(m) {
            if (m.cap) hasCap = true;
            all.push({ fr: r, fc: c, to: m });
          });
        }
      }
    }
    if (game !== 'chs' && hasCap) {
      return all.filter(function(x) { return !!x.to.cap; });
    }
    return all;
  }

  function evalPosition() {
    var wVal = 0, bVal = 0;
    var chVals = { P: 1, N: 3, B: 3, R: 5, Q: 9, K: 40 };
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var p = board[r][c];
        if (!p) continue;
        var v = game === 'chs' ? (chVals[p.t.toUpperCase()] || 1) : (p.k ? 3 : 1);
        if (p.s === 'w') wVal += v; else bVal += v;
      }
    }
    var sum = wVal + bVal || 1;
    var pct = Math.max(10, Math.min(90, Math.round((wVal / sum) * 100)));
    var bar = document.getElementById('eval-fill');
    if (bar) bar.style.width = pct + '%';
    var sc = document.getElementById('score-lbl');
    if (sc) sc.textContent = wVal + ' : ' + bVal;
  }

  function drawBoard() {
    var el = document.getElementById('board');
    if (!el) return;
    applyLook(ST.theme, ST.skin);
    el.innerHTML = '';
    var chMap = { p:'♟', r:'♜', n:'♞', b:'♝', q:'♛', k:'♚', P:'♙', R:'♖', N:'♘', B:'♗', Q:'♕', K:'♔' };
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement('button');
        sq.type = 'button';
        sq.className = 'sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        sq.setAttribute('data-r', r);
        sq.setAttribute('data-c', c);
        if (sel && sel.r === r && sel.c === c) sq.classList.add('sel');
        if (moves.some(function(m) { return m.r === r && m.c === c; })) sq.classList.add('mov');
        var p = board[r][c];
        if (p) {
          if (game === 'chs') {
            sq.innerHTML = '<span class="chs-pc">' + (chMap[p.t] || '') + '</span>';
          } else {
            var d = document.createElement('div');
            d.className = 'pc ' + p.s + (p.k ? ' k' : '');
            sq.appendChild(d);
          }
        }
        el.appendChild(sq);
      }
    }
    var tl = document.getElementById('turn-lbl');
    if (tl) tl.textContent = turn === 'w' ? 'Ваш ход (Белые)' : 'Ход соперника (Чёрные)';
    evalPosition();
  }

  function startMatch(oppObj) {
    activeOpp = oppObj || null;
    over = false;
    turn = 'w';
    sel = null;
    moves = [];
    if (game === 'chs') initChessBoard();
    else initCheckersBoard();

    var oppLbl = document.getElementById('opp-title');
    if (oppLbl) {
      if (activeOpp) oppLbl.textContent = activeOpp.flag + ' ' + activeOpp.nick;
      else if (tourRun) oppLbl.textContent = '🏆 Соперник Кубка';
      else if (mode === 'frd') oppLbl.textContent = '👥 Игрок 2';
      else oppLbl.textContent = '🤖 Echelon AI';
    }
    showScreen('arena');
    startClock();
    drawBoard();
    snd('move');
  }

  function startClock() {
    clearInterval(tmr);
    sec = tc;
    var box = document.getElementById('tmr-box');
    if (box) box.textContent = '00:' + (sec < 10 ? '0' + sec : sec);
    tmr = setInterval(function() {
      if (over) return;
      sec--;
      if (box) box.textContent = '00:' + (sec < 10 ? '0' + sec : sec);
      if (sec <= 0) finishMatch(turn === 'w' ? 'b' : 'w', 'Время вышло!');
    }, 1000);
  }

  function execMove(fr, fc, mv) {
    var p = board[fr][fc];
    if (!p) return;
    var captured = false;

    if (game === 'chs') {
      if (board[mv.r][mv.c]) captured = true;
      var targetKing = board[mv.r][mv.c] && board[mv.r][mv.c].t.toUpperCase() === 'K';
      board[mv.r][mv.c] = p;
      board[fr][fc] = null;
      p.m = true;
      if (p.t === 'P' && mv.r === 0) {
        if (mode === 'bot' && turn === 'b') p.t = 'q';
        else {
          promoTarget = { r: mv.r, c: mv.c };
          drawBoard();
          document.getElementById('m-promo').classList.add('show');
          return;
        }
      }
      if (p.t === 'p' && mv.r === 7) p.t = 'q';
      snd(captured ? 'cap' : 'move');
      sel = null;
      moves = [];
      if (targetKing) {
        drawBoard();
        finishMatch(turn, 'Король повержен! Мат!');
        return;
      }
    } else {
      board[mv.r][mv.c] = p;
      board[fr][fc] = null;
      if (mv.cap) {
        board[mv.cap.r][mv.cap.c] = null;
        captured = true;
      }
      var becameKing = false;
      if ((p.s === 'w' && mv.r === 0 && !p.k) || (p.s === 'b' && mv.r === 7 && !p.k)) {
        p.k = true;
        becameKing = true;
      }
      snd(becameKing ? 'king' : (captured ? 'cap' : 'move'));
      sel = null;
      moves = [];
      if (mv.cap) {
        var chain = getCheckerMoves(board, mv.r, mv.c, game).filter(function(x) { return !!x.cap; });
        if (chain.length) {
          sel = { r: mv.r, c: mv.c };
          moves = chain;
          drawBoard();
          if (mode === 'bot' && turn === 'b') {
            setTimeout(function() { execMove(mv.r, mv.c, chain[0]); }, 380);
          }
          return;
        }
      }
    }

    turn = turn === 'w' ? 'b' : 'w';
    var nextAll = getAllMoves(turn);
    if (!nextAll.length) {
      drawBoard();
      var winner = game === 'giv' ? turn : (turn === 'w' ? 'b' : 'w');
      finishMatch(winner, 'Нет доступных ходов!');
      return;
    }

    sec = tc;
    drawBoard();
    if (mode === 'bot' && turn === 'b' && !over) {
      setTimeout(botThink, spd * 1000);
    }
  }

  function botThink() {
    if (over || turn !== 'b') return;
    var all = getAllMoves('b');
    if (!all.length) return;
    var pick = all[Math.floor(Math.random() * all.length)];
    if (lvl >= 2) {
      var caps = all.filter(function(x) {
        return !!x.to.cap || (game === 'chs' && board[x.to.r][x.to.c]);
      });
      if (caps.length) pick = caps[Math.floor(Math.random() * caps.length)];
    }
    execMove(pick.fr, pick.fc, pick.to);
  }

  function finishMatch(winSide, reason) {
    over = true;
    clearInterval(tmr);
    ST.games++;
    var isWin = winSide === 'w';
    var delta = isWin ? 15 : (winSide === 'b' ? -10 : 0);

    if (game === 'int') ST.eloInt = Math.max(800, ST.eloInt + delta);
    else if (game === 'rus') ST.eloRus = Math.max(800, ST.eloRus + delta);
    else if (game === 'chs') ST.eloChs = Math.max(800, ST.eloChs + delta);

    if (isWin) {
      ST.wins++;
      ST.streak++;
      ST.demo += 20;
      snd('win');
      if (tourRun) {
        ST.tourStep++;
        if (ST.tourStep > 3) {
          ST.tourStep = 1;
          ST.demo += 150;
          ST.trophies++;
          reason = 'КУБОК ВАШ! +150 DEMO и Трофей 🏆';
        }
      }
    } else if (winSide === 'b') {
      ST.streak = 0;
      if (tourRun) ST.tourStep = 1;
    }

    var gName = game === 'int' ? 'Междунар.' : (game === 'rus' ? 'Русские' : (game === 'chs' ? 'Шахматы' : 'Поддавки'));
    ST.hist.unshift((isWin ? '🏆 Победа' : '⚔️ Матч') + ' (' + gName + ') • ' + reason);
    if (ST.hist.length > 12) ST.hist.pop();
    save();

    document.getElementById('res-ico').textContent = isWin ? '🏆' : '⚔️';
    document.getElementById('res-ttl').textContent = isWin ? 'ПОБЕДА!' : 'ПАРТИЯ ОКОНЧЕНА';
    document.getElementById('res-sub').textContent = (isWin ? '+15 ELO • +20 DEMO • ' : '') + reason;
    document.getElementById('m-res').classList.add('show');
  }

  function loadPuzzle(idx) {
    if (!PUZZLES.length) return;
    puzIdx = ((idx % PUZZLES.length) + PUZZLES.length) % PUZZLES.length;
    var pz = PUZZLES[puzIdx];
    puzSolved = false;
    puzSel = null;
    puzMoves = [];
    puzBoard = [];
    for (var r = 0; r < 8; r++) {
      puzBoard[r] = [];
      for (var c = 0; c < 8; c++) puzBoard[r][c] = null;
    }
    pz.pieces.forEach(function(it) {
      puzBoard[it[0]][it[1]] = { s: it[2], k: !!it[3] };
    });
    var numEl = document.getElementById('puz-num');
    var txtEl = document.getElementById('puz-text');
    if (numEl) numEl.textContent = 'Задача #' + (puzIdx + 1) + ' из ' + PUZZLES.length;
    if (txtEl) txtEl.textContent = pz.title + ' (Награда: +' + pz.reward + ' DEMO)';
    drawPuzzleBoard();
  }

  function drawPuzzleBoard() {
    var el = document.getElementById('puz-board');
    if (!el) return;
    applyLook(ST.theme, ST.skin);
    el.innerHTML = '';
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement('button');
        sq.type = 'button';
        sq.className = 'sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        sq.setAttribute('data-pr', r);
        sq.setAttribute('data-pc', c);
        if (puzSel && puzSel.r === r && puzSel.c === c) sq.classList.add('sel');
        if (puzMoves.some(function(m) { return m.r === r && m.c === c; })) sq.classList.add('mov');
        var p = puzBoard[r][c];
        if (p) {
          var d = document.createElement('div');
          d.className = 'pc ' + p.s + (p.k ? ' k' : '');
          sq.appendChild(d);
        }
        el.appendChild(sq);
      }
    }
  }

  function renderQuests() {
    var qs = [
      { id: 'q1', t: 'Сыграть 1 партию', cur: ST.games, g: 1, rew: 25 },
      { id: 'q2', t: 'Одержать 1 победу', cur: ST.wins, g: 1, rew: 40 },
      { id: 'q3', t: 'Набрать 1220 Общего ELO', cur: totalElo(ST), g: 1220, rew: 60 }
    ];
    var box = document.getElementById('quest-list');
    if (!box) return;
    box.innerHTML = qs.map(function(q) {
      var done = ST.claimed.indexOf(q.id) !== -1;
      var ready = q.cur >= q.g && !done;
      return '<div class="row-top"><div><b>' + q.t + '</b>' +
        '<div style="font-size:11px;color:var(--gold)">+' + q.rew + ' DEMO</div></div>' +
        '<button type="button" class="opt' + (ready ? ' on' : '') + '" data-act="claimQ" data-arg="' + q.id + '">' +
        (done ? 'Готово ✅' : (ready ? 'Забрать' : q.cur + '/' + q.g)) + '</button></div>';
    }).join('');
  }

  function askAiConcierge(qText) {
    var log = document.getElementById('ai-chat-log');
    if (!log) return;
    var ans = CD.askAI ? CD.askAI(qText) : 'Я готов помочь по правилам и тактике!';
    log.innerHTML += '<div style="margin-bottom:6px;text-align:right"><span style="display:inline-block;background:#1e293b;padding:6px 10px;border-radius:10px">' + qText + '</span></div>';
    log.innerHTML += '<div style="margin-bottom:8px"><span style="display:inline-block;background:rgba(245,197,66,0.14);border:1px solid var(--gold);padding:7px 10px;border-radius:10px">🤖 ' + ans + '</span></div>';
    log.scrollTop = log.scrollHeight;
  }

  function showScreen(name) {
    document.querySelectorAll('.scr').forEach(function(s) { s.classList.remove('act'); });
    document.querySelectorAll('.nav-i').forEach(function(n) { n.classList.remove('on'); });
    var target = document.getElementById('scr-' + name);
    if (target) target.classList.add('act');
    var navBtn = document.getElementById('n-' + name);
    if (navBtn) navBtn.classList.add('on');
    if (name === 'puz') loadPuzzle(puzIdx);
    if (name === 'skins') {
      previewTheme = ST.theme;
      previewSkin = ST.skin;
      renderSkinsShop();
    }
  }

  document.addEventListener('click', function(e) {
    var sq = e.target.closest('[data-r]');
    if (sq && !over && !(mode === 'bot' && turn === 'b')) {
      var r = parseInt(sq.getAttribute('data-r'));
      var c = parseInt(sq.getAttribute('data-c'));
      var hit = moves.find(function(m) { return m.r === r && m.c === c; });
      if (sel && hit) {
        execMove(sel.r, sel.c, hit);
        return;
      }
      var all = getAllMoves(turn);
      var my = all.filter(function(x) { return x.fr === r && x.fc === c; });
      if (my.length) {
        sel = { r: r, c: c };
        moves = my.map(function(x) { return x.to; });
        drawBoard();
      }
      return;
    }

    var psq = e.target.closest('[data-pr]');
    if (psq && !puzSolved) {
      var pr = parseInt(psq.getAttribute('data-pr'));
      var pc = parseInt(psq.getAttribute('data-pc'));
      var phit = puzMoves.find(function(m) { return m.r === pr && m.c === pc; });
      if (puzSel && phit) {
        var pz = PUZZLES[puzIdx];
        if (puzSel.r === pz.sol[0] && puzSel.c === pz.sol[1] && pr === pz.sol[2] && pc === pz.sol[3]) {
          puzBoard[pr][pc] = puzBoard[puzSel.r][puzSel.c];
          puzBoard[puzSel.r][puzSel.c] = null;
          if (phit.cap) puzBoard[phit.cap.r][phit.cap.c] = null;
          puzSel = null;
          puzMoves = [];
          puzSolved = true;
          ST.demo += pz.reward;
          save();
          drawPuzzleBoard();
          snd('win');
          toast('🎉 Верно! +' + pz.reward + ' DEMO');
        } else {
          snd('cap');
          toast('❌ Неточный ход, попробуйте ещё раз!');
          puzSel = null;
          puzMoves = [];
          drawPuzzleBoard();
        }
        return;
      }
      if (puzBoard[pr][pc] && puzBoard[pr][pc].s === 'w') {
        puzSel = { r: pr, c: pc };
        puzMoves = getCheckerMoves(puzBoard, pr, pc, 'int');
        drawPuzzleBoard();
      }
      return;
    }

    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var act = btn.getAttribute('data-act');
    var arg = btn.getAttribute('data-arg');

    if (act === 'nav') showScreen(arg);
    else if (act === 'openModal') {
      if (arg === 'm-quest') renderQuests();
      var m = document.getElementById(arg);
      if (m) m.classList.add('show');
    } else if (act === 'closeModal') {
      var mc = document.getElementById(arg);
      if (mc) mc.classList.remove('show');
    } else if (act === 'setGame') {
      game = arg;
      ['int','rus','giv','chs'].forEach(function(x) {
        var el = document.getElementById('g-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setMode') {
      mode = arg;
      ['bot','frd'].forEach(function(x) {
        var el = document.getElementById('m-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
      var bc = document.getElementById('bot-cfg');
      if (bc) bc.classList.toggle('hide', arg !== 'bot');
    } else if (act === 'setTC') {
      tc = parseInt(arg);
      ['15','30','180'].forEach(function(x) {
        var el = document.getElementById('tc-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setLvl') {
      lvl = parseInt(arg);
      ['1','2','3'].forEach(function(x) {
        var el = document.getElementById('lv-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setSpd') {
      spd = parseInt(arg);
      ['1','2','3','4','5'].forEach(function(x) {
        var el = document.getElementById('spd-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'startMatch') {
      tourRun = false;
      startMatch(null);
    } else if (act === 'startTour') {
      tourRun = true;
      startMatch(null);
    } else if (act === 'toggleZen') {
      var ap = document.getElementById('arena-panel');
      if (ap) ap.classList.toggle('hide');
    } else if (act === 'toggleSound') {
      ST.sound = !ST.sound;
      save();
    } else if (act === 'useHint') {
      var allH = getAllMoves(turn);
      if (allH.length) {
        sel = { r: allH[0].fr, c: allH[0].fc };
        moves = [allH[0].to];
        drawBoard();
        toast('💡 Лучший ход подсвечен на доске!');
      }
    } else if (act === 'offerDraw') {
      if (mode === 'bot') toast('🤖 ИИ отклонил ничью!');
      else finishMatch('draw', 'Ничья по соглашению');
    } else if (act === 'exitArena') {
      clearInterval(tmr);
      showScreen('home');
    } else if (act === 'promoPick') {
      if (promoTarget && board[promoTarget.r][promoTarget.c]) {
        board[promoTarget.r][promoTarget.c].t = arg;
      }
      promoTarget = null;
      document.getElementById('m-promo').classList.remove('show');
      turn = 'b';
      drawBoard();
      if (mode === 'bot') setTimeout(botThink, spd * 1000);
    } else if (act === 'nextPuz') {
      loadPuzzle(puzIdx + 1);
    } else if (act === 'selectTheme') {
      previewTheme = arg;
      renderSkinsShop();
      var th = THEMES[arg];
      if (ST.ownedThemes.indexOf(arg) !== -1) {
        ST.theme = arg;
        save();
        toast('✅ Тема «' + th.name + '» применена!');
      } else {
        askConfirmBuy('theme', arg, th.name, th.price);
      }
    } else if (act === 'selectSkin') {
      previewSkin = arg;
      renderSkinsShop();
      var sk = SKINS[arg];
      if (ST.ownedSkins.indexOf(arg) !== -1) {
        ST.skin = arg;
        save();
        toast('✅ Стиль «' + sk.name + '» применён!');
      } else {
        askConfirmBuy('skin', arg, sk.name, sk.price);
      }
    } else if (act === 'confirmBuy') {
      if (!pendingBuy) return;
      if (ST.demo < pendingBuy.price) {
        toast('❌ Недостаточно DEMO!');
      } else {
        ST.demo -= pendingBuy.price;
        if (pendingBuy.type === 'theme') {
          ST.ownedThemes.push(pendingBuy.key);
          ST.theme = pendingBuy.key;
        } else {
          ST.ownedSkins.push(pendingBuy.key);
          ST.skin = pendingBuy.key;
        }
        snd('win');
        save();
        toast('🎉 Покупка успешно совершена!');
      }
      pendingBuy = null;
      document.getElementById('m-buy').classList.remove('show');
    } else if (act === 'cancelBuy') {
      pendingBuy = null;
      previewTheme = ST.theme;
      previewSkin = ST.skin;
      renderSkinsShop();
      document.getElementById('m-buy').classList.remove('show');
    } else if (act === 'setLbCat') {
      lbCat = arg;
      ['all','int','rus','chs'].forEach(function(x) {
        var el = document.getElementById('lb-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
      renderLeaderboard();
    } else if (act === 'openPlayer') {
      openPlayerModal(arg);
    } else if (act === 'toggleFriend') {
      var idxF = ST.friends.indexOf(arg);
      if (idxF === -1) {
        ST.friends.push(arg);
        toast('✅ Игрок добавлен в друзья!');
      } else {
        ST.friends.splice(idxF, 1);
        toast('Игрок удалён из друзей');
      }
      save();
      openPlayerModal(arg);
    } else if (act === 'challengePlayer') {
      var opp = ST.players.find(function(x) { return x.id === arg; });
      document.getElementById('m-player').classList.remove('show');
      tourRun = false;
      startMatch(opp || null);
    } else if (act === 'addFriendByQuery') {
      var qIn = document.getElementById('friend-search-in');
      var q = qIn ? qIn.value.trim() : '';
      if (!q) return;
      var ex = ST.players.find(function(x) {
        return x.id.toLowerCase() === q.toLowerCase() || x.nick.toLowerCase() === q.toLowerCase();
      });
      if (ex && ex.id !== ST.id) {
        if (ST.friends.indexOf(ex.id) === -1) ST.friends.push(ex.id);
        save();
        toast('✅ ' + ex.nick + ' добавлен в друзья!');
      } else {
        toast('Игрок с таким ником или ID ещё не заходил в клуб');
      }
      if (qIn) qIn.value = '';
    } else if (act === 'inviteFriend') {
      var url = window.location.origin + window.location.pathname + '?ref=' + ST.id;
      if (navigator.clipboard) navigator.clipboard.writeText(url);
      toast('🔗 Ссылка-приглашение скопирована! +50 DEMO за друга');
    } else if (act === 'pickAvatar') {
      ST.avatar = arg;
      ST.customAvatar = '';
      save();
      populateSelects();
      toast('✅ Аватар обновлён!');
    } else if (act === 'saveNick') {
      var ni = document.getElementById('in-nick');
      var fi = document.getElementById('in-flag');
      var li = document.getElementById('in-lang');
      if (ni && ni.value.trim().length >= 2) ST.nick = ni.value.trim();
      if (fi && COUNTRIES[fi.value]) {
        ST.flag = COUNTRIES[fi.value][0];
        ST.country = COUNTRIES[fi.value][1];
      }
      if (li) ST.lang = li.value;
      save();
      toast('✅ Профиль сохранён!');
    } else if (act === 'sendClub') {
      var ci = document.getElementById('club-in');
      if (ci && ci.value.trim()) {
        ST.club.unshift(ST.flag + ' ' + ST.nick + ': ' + ci.value.trim());
        if (ST.club.length > 20) ST.club.pop();
        ci.value = '';
        save();
      }
    } else if (act === 'aiQuick') {
      askAiConcierge(arg);
    } else if (act === 'aiAskSend') {
      var aiIn = document.getElementById('ai-ask-in');
      if (aiIn && aiIn.value.trim()) {
        askAiConcierge(aiIn.value.trim());
        aiIn.value = '';
      }
    } else if (act === 'doSpin') {
      var today = new Date().toDateString();
      if (ST.spinDate === today) {
        toast('Вы уже крутили колесо сегодня!');
        return;
      }
      ST.spinDate = today;
      ST.demo += 50;
      ST.eloInt += 10;
      ST.eloRus += 10;
      ST.eloChs += 10;
      snd('win');
      save();
      var sm = document.getElementById('spin-msg');
      if (sm) sm.textContent = '🎉 Выигрыш: +50 DEMO и +10 ELO во всех категориях!';
      toast('🎡 +50 DEMO!');
    } else if (act === 'addDemo') {
      ST.demo += 100;
      save();
      toast('💰 +100 DEMO зачислено!');
    } else if (act === 'claimQ') {
      if (ST.claimed.indexOf(arg) === -1) {
        ST.claimed.push(arg);
        ST.demo += 35;
        snd('win');
        save();
        renderQuests();
        toast('🎉 +35 DEMO получено!');
      }
    } else if (act === 'rematch') {
      document.getElementById('m-res').classList.remove('show');
      startMatch(activeOpp);
    } else if (act === 'closeRes') {
      document.getElementById('m-res').classList.remove('show');
      showScreen('home');
    }
  });

  var avFile = document.getElementById('in-av-file');
  if (avFile) {
    avFile.addEventListener('change', function(e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(ev) {
        var img = new Image();
        img.onload = function() {
          var cvs = document.createElement('canvas');
          cvs.width = 96;
          cvs.height = 96;
          var ctx = cvs.getContext('2d');
          ctx.drawImage(img, 0, 0, 96, 96);
          ST.customAvatar = cvs.toDataURL('image/jpeg', 0.8);
          save();
          populateSelects();
          toast('📷 Фото из галереи установлено!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  var aiInput = document.getElementById('ai-ask-in');
  if (aiInput) {
    aiInput.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && aiInput.value.trim()) {
        askAiConcierge(aiInput.value.trim());
        aiInput.value = '';
      }
    });
  }

  populateSelects();
  applyLook(ST.theme, ST.skin);
  save();
})();
