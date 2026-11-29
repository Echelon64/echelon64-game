(function(){
  'use strict';

  function $(id) {
    return document.getElementById(id) || document.createElement('div');
  }
  function byId(id) {
    return document.getElementById(id);
  }
  function setText(id, txt) {
    var el = byId(id);
    if (el) el.textContent = txt;
  }
  function setHTML(id, html) {
    var el = byId(id);
    if (el) el.innerHTML = html;
  }

  var DATA = window.ECHELON_DATA || {};
  var COUNTRIES = DATA.COUNTRIES || [
    {c:'RU',f:'🇷🇺',n:'Россия'},{c:'KZ',f:'🇰🇿',n:'Казахстан'},{c:'BY',f:'🇧🇾',n:'Беларусь'},
    {c:'UZ',f:'🇺🇿',n:'Узбекистан'},{c:'US',f:'🇺🇸',n:'США'},{c:'DE',f:'🇩🇪',n:'Германия'}
  ];
  var LANGS = DATA.LANGS || {
    ru: {
      arena:'Арена', puzzles:'Задачи', skins:'Скины', cup:'Кубок', friends:'Друзья', profile:'Профиль',
      battle:'⚔️ В БОЙ НА АРЕНУ', yourTurn:'Ваш ход (Белые)', aiTurn:'Ход соперника (Чёрные)',
      hint:'💡 Подсказка', draw:'🤝 Ничья', resign:'🏳 Сдаться', win:'ПОБЕДА!', lose:'ПОРАЖЕНИЕ', drawRes:'НИЧЬЯ'
    }
  };
  var THEMES = DATA.THEMES || {
    cls:  {name:'Классика',   l:'#e2e8f0', d:'#334155', cost:0},
    wood: {name:'Дерево',     l:'#deb887', d:'#8b4513', cost:50},
    emr:  {name:'Изумруд',    l:'#a7f3d0', d:'#065f46', cost:80},
    gld:  {name:'Золото',     l:'#fef08a', d:'#78350f', cost:120},
    roy:  {name:'Королевский',l:'#ddd6fe', d:'#4c1d95', cost:150},
    obs:  {name:'Обсидиан',   l:'#94a3b8', d:'#0f172a', cost:200}
  };
  var SKINS = DATA.SKINS || {
    cls: {name:'Мрамор',        w1:'#ffffff',w2:'#cbd5e1',wb:'#64748b', b1:'#334155',b2:'#0f172a',bb:'#94a3b8', cost:0},
    gld: {name:'Царское золото',w1:'#fef08a',w2:'#eab308',wb:'#a16207', b1:'#451a03',b2:'#1c1917',bb:'#f59e0b', cost:90},
    cyn: {name:'Кибер-неон',    w1:'#bae6fd',w2:'#0284c7',wb:'#38bdf8', b1:'#1e1b4b',b2:'#090d16',bb:'#6366f1', cost:130},
    rb:  {name:'Рубин',         w1:'#fecdd3',w2:'#e11d48',wb:'#fb7185', b1:'#4c0519',b2:'#1f040b',bb:'#f43f5e', cost:170}
  };
  var AVATARS = DATA.AVATARS || ['👑','🦁','🐉','🦅','🐺','🦊','⚔️','🛡️','🏆','💎','🔥','⚡'];
  var PUZZLES = DATA.PUZZLES || [
    {
      id:1, title:'Двойной удар', desc:'Белые начинают и выигрывают 2 шашки за один ход!', rew:30,
      board:[
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,2,0,2,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,2,0,0,0,0],
        [0,0,1,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0]
      ],
      sol:{fr:5,fc:2,tr:3,tc:4}
    },
    {
      id:2, title:'Прорыв в дамки', desc:'Сделайте точный ход белой шашкой на поле превращения!', rew:35,
      board:[
        [0,0,0,0,0,0,0,0],
        [0,0,1,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,2,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0],
        [0,0,0,0,0,0,0,0]
      ],
      sol:{fr:1,fc:2,tr:0,tc:1}
    }
  ];

  var DEFAULT_ST = {
    id: 'ECH-' + Math.floor(1000 + Math.random() * 9000),
    nick: 'Игрок',
    country: 'RU',
    lang: 'ru',
    av: '👑',
    avImg: '',
    demo: 100,
    cups: 0,
    elo: { int: 1200, rus: 1200, chs: 1200 },
    wins: 0,
    games: 0,
    streak: 0,
    theme: 'cls',
    skin: 'cls',
    ownedThemes: ['cls'],
    ownedSkins: ['cls'],
    tourStep: 1,
    claimed: [],
    solvedPuz: [],
    friends: [],
    hist: [],
    club: [],
    spinDate: '',
    sound: true
  };

  var ST = DEFAULT_ST;
  try {
    var raw = localStorage.getItem('ech64_ultra_v1');
    if (raw) {
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        for (var k in DEFAULT_ST) {
          if (parsed[k] === undefined) parsed[k] = DEFAULT_ST[k];
        }
        if (!parsed.elo || typeof parsed.elo !== 'object') parsed.elo = { int:1200, rus:1200, chs:1200 };
        ST = parsed;
      }
    }
  } catch (e) {}

  var game = 'int', mode = 'bot', tc = 15, lvl = 1, spd = 1;
  var board = [], turn = 'w', sel = null, moves = [];
  var chs = null, over = false, tourRun = false, tmr = null, sec = 15;
  var prevTheme = ST.theme, prevSkin = ST.skin, pendingBuy = null;
  var rankCat = 'all', puzIdx = 0, puzBoard = [], puzSel = null;
  var promoCb = null;

  function totalElo(eObj) {
    var e = eObj || ST.elo;
    return Math.round(((e.int || 1200) + (e.rus || 1200) + (e.chs || 1200)) / 3);
  }

  function getCountryObj(code) {
    for (var i = 0; i < COUNTRIES.length; i++) {
      if (COUNTRIES[i].c === code) return COUNTRIES[i];
    }
    return COUNTRIES[0] || {c:'RU',f:'🇷🇺',n:'Россия'};
  }

  function beep(freq, dur) {
    if (!ST.sound) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq || 440;
      gain.gain.value = 0.08;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setTimeout(function(){ osc.stop(); ctx.close(); }, dur || 80);
    } catch (e) {}
  }

  function toast(msg) {
    var t = byId('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(function(){ t.classList.remove('show'); }, 2300);
  }

  function save() {
    try { localStorage.setItem('ech64_ultra_v1', JSON.stringify(ST)); } catch (e) {}
    updateUI();
  }

  function applyThemeVars(thKey, skKey) {
    var th = THEMES[thKey] || THEMES.cls;
    var sk = SKINS[skKey] || SKINS.cls;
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

  function avatarHTML(av, img, size) {
    var s = size || 38;
    if (img) {
      return '<img src="' + img + '" style="width:' + s + 'px;height:' + s + 'px;border-radius:50%;object-fit:cover;border:2px solid var(--gold)">';
    }
    return '<span style="display:inline-flex;align-items:center;justify-content:center;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:#1e293b;border:1.5px solid var(--gold);font-size:' + Math.round(s*0.52) + 'px">' + (av || '👑') + '</span>';
  }

  function updateUI() {
    var cObj = getCountryObj(ST.country);
    var tElo = totalElo();
    setText('top-elo', tElo + ' ELO');
    setText('top-bal', ST.demo + ' DEMO');
    setText('home-nick', cObj.f + ' ' + ST.nick);
    setText('home-stat', 'Побед: ' + ST.wins + ' • Кубков: ' + ST.cups + ' • ID: ' + ST.id);
    setHTML('home-av', avatarHTML(ST.av, ST.avImg, 42));
    setHTML('prof-av-box', avatarHTML(ST.av, ST.avImg, 64));

    var inNick = byId('in-nick');
    if (inNick && document.activeElement !== inNick) inNick.value = ST.nick;
    var inFlag = byId('in-flag');
    if (inFlag) inFlag.value = ST.country;
    var inLang = byId('in-lang');
    if (inLang) inLang.value = ST.lang;

    setText('prof-elos', 'Общий: ' + tElo + ' • Межд: ' + ST.elo.int + ' • Рус: ' + ST.elo.rus + ' • Шахм: ' + ST.elo.chs);

    for (var i = 1; i <= 3; i++) {
      var trEl = byId('tr-' + i);
      if (trEl) trEl.classList.toggle('on', i === ST.tourStep);
    }

    var hl = byId('hist-list');
    if (hl) {
      hl.innerHTML = ST.hist.length ? ST.hist.map(function(h){
        return '<div class="row-top">' + h + '</div>';
      }).join('') : '<div style="color:var(--mut);font-size:12px">Сыгранных матчей пока нет</div>';
    }

    var cl = byId('club-log');
    if (cl) {
      cl.innerHTML = ST.club.length ? ST.club.map(function(m){
        return '<div style="padding:5px 0;border-bottom:1px solid #1e293b">' + m + '</div>';
      }).join('') : '<div style="color:var(--mut);font-size:12px">Чат клуба пуст — напишите первое сообщение!</div>';
    }

    applyLang();
    renderSkins();
    renderTop();
    renderFriends();
  }

  function applyLang() {
    var dict = LANGS[ST.lang] || LANGS.ru || {};
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function populateSelects() {
    var fSel = byId('in-flag');
    if (fSel && fSel.options.length < 10) {
      fSel.innerHTML = COUNTRIES.map(function(c){
        return '<option value="' + c.c + '">' + c.f + ' ' + c.n + '</option>';
      }).join('');
      fSel.value = ST.country;
    }
    var lSel = byId('in-lang');
    if (lSel && lSel.options.length < 2) {
      var lNames = {ru:'🇷🇺 Русский', en:'🇺🇸 English', es:'🇪🇸 Español', de:'🇩🇪 Deutsch', tr:'🇹🇷 Türkçe', kz:'🇰🇿 Қазақша'};
      lSel.innerHTML = Object.keys(lNames).map(function(k){
        return '<option value="' + k + '">' + lNames[k] + '</option>';
      }).join('');
      lSel.value = ST.lang;
    }
    var avGrid = byId('av-grid');
    if (avGrid) {
      avGrid.innerHTML = AVATARS.map(function(a){
        var on = (!ST.avImg && ST.av === a) ? ' on' : '';
        return '<button type="button" class="opt' + on + '" data-act="pickAv" data-arg="' + a + '" style="font-size:20px;padding:6px">' + a + '</button>';
      }).join('');
    }
  }

  /* ================= СКИНЫ И ПРИМЕРКА 4x4 ================= */
  function renderPreviewBoard() {
    var pb = byId('preview-board');
    if (!pb) return;
    var th = THEMES[prevTheme] || THEMES.cls;
    var sk = SKINS[prevSkin] || SKINS.cls;
    pb.style.display = 'grid';
    pb.style.gridTemplateColumns = 'repeat(4, 1fr)';
    pb.style.aspectRatio = '1 / 1';
    pb.style.width = '180px';
    pb.style.margin = '0 auto 8px auto';
    pb.style.border = '2px solid var(--gold)';
    pb.style.borderRadius = '10px';
    pb.style.overflow = 'hidden';

    var html = '';
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 4; c++) {
        var isDark = (r + c) % 2 === 1;
        var bg = isDark ? th.d : th.l;
        var piece = '';
        if (isDark && r === 0) {
          piece = '<div style="width:74%;height:74%;border-radius:50%;background:radial-gradient(circle at 30% 30%,' + sk.b1 + ',' + sk.b2 + ');border:2px solid ' + sk.bb + ';display:flex;align-items:center;justify-content:center;font-size:12px">👑</div>';
        } else if (isDark && r === 3) {
          piece = '<div style="width:74%;height:74%;border-radius:50%;background:radial-gradient(circle at 30% 30%,' + sk.w1 + ',' + sk.w2 + ');border:2px solid ' + sk.wb + '"></div>';
        }
        html += '<div style="background:' + bg + ';display:flex;align-items:center;justify-content:center">' + piece + '</div>';
      }
    }
    pb.innerHTML = html;
    setText('preview-lbl', th.name + ' • ' + sk.name);
  }

  function renderSkins() {
    renderPreviewBoard();
    var tg = byId('theme-grid');
    if (tg) {
      tg.innerHTML = Object.keys(THEMES).map(function(k){
        var t = THEMES[k];
        var owned = ST.ownedThemes.indexOf(k) !== -1;
        var active = ST.theme === k;
        var tag = active ? '✅ Выбрано' : (owned ? 'Куплено' : '💰 ' + t.cost + ' DEMO');
        return '<button type="button" class="opt' + (active ? ' on' : '') + '" data-act="tryTheme" data-arg="' + k + '">' +
          '<div style="display:flex;justify-content:center;gap:4px;margin-bottom:4px">' +
          '<span style="width:14px;height:14px;border-radius:3px;background:' + t.l + ';border:1px solid #64748b"></span>' +
          '<span style="width:14px;height:14px;border-radius:3px;background:' + t.d + ';border:1px solid #64748b"></span></div>' +
          '<b>' + t.name + '</b><small>' + tag + '</small></button>';
      }).join('');
    }
    var sg = byId('skin-grid');
    if (sg) {
      sg.innerHTML = Object.keys(SKINS).map(function(k){
        var s = SKINS[k];
        var owned = ST.ownedSkins.indexOf(k) !== -1;
        var active = ST.skin === k;
        var tag = active ? '✅ Выбрано' : (owned ? 'Куплено' : '💰 ' + s.cost + ' DEMO');
        return '<button type="button" class="opt' + (active ? ' on' : '') + '" data-act="trySkin" data-arg="' + k + '">' +
          '<div style="display:flex;justify-content:center;gap:4px;margin-bottom:4px">' +
          '<span style="width:14px;height:14px;border-radius:50%;background:' + s.w1 + ';border:1px solid ' + s.wb + '"></span>' +
          '<span style="width:14px;height:14px;border-radius:50%;background:' + s.b1 + ';border:1px solid ' + s.bb + '"></span></div>' +
          '<b>' + s.name + '</b><small>' + tag + '</small></button>';
      }).join('');
    }
  }

  /* ================= ЛИДЕРБОРД И ДРУЗЬЯ (ТОЛЬКО РЕАЛЬНЫЕ ИГРОКИ) ================= */
  function getAllRealPlayers() {
    var list = [{
      id: ST.id, nick: ST.nick + ' (Вы)', country: ST.country, av: ST.av, avImg: ST.avImg,
      demo: ST.demo, cups: ST.cups, elo: ST.elo, isMe: true
    }];
    (ST.friends || []).forEach(function(f){
      list.push(f);
    });
    return list;
  }

  function renderTop() {
    var tl = byId('top-list');
    if (!tl) return;
    var players = getAllRealPlayers();
    players.sort(function(a, b){
      var ea = rankCat === 'all' ? totalElo(a.elo) : (a.elo[rankCat] || 1200);
      var eb = rankCat === 'all' ? totalElo(b.elo) : (b.elo[rankCat] || 1200);
      return eb - ea;
    });
    tl.innerHTML = players.map(function(p, idx){
      var cObj = getCountryObj(p.country);
      var val = rankCat === 'all' ? totalElo(p.elo) : (p.elo[rankCat] || 1200);
      return '<button type="button" class="row-top" style="width:100%;background:transparent;border:none;border-bottom:1px solid #1e293b;color:#fff;cursor:pointer;text-align:left" data-act="viewPlayer" data-arg="' + p.id + '">' +
        '<div style="display:flex;align-items:center;gap:8px">' +
        '<b style="color:var(--gold);min-width:24px">#' + (idx + 1) + '</b>' +
        avatarHTML(p.av, p.avImg, 32) +
        '<div><b>' + cObj.f + ' ' + p.nick + '</b>' +
        '<div style="font-size:10px;color:var(--mut)">🏆 ' + (p.cups || 0) + ' • 💰 ' + (p.demo || 0) + ' DEMO</div></div></div>' +
        '<span style="color:var(--gold);font-weight:900">' + val + ' ELO</span></button>';
    }).join('');
  }

  function renderFriends() {
    var fl = byId('friends-list');
    if (!fl) return;
    if (!ST.friends || !ST.friends.length) {
      fl.innerHTML = '<div style="font-size:12px;color:var(--mut);text-align:center;padding:12px">У вас пока нет добавленных друзей. Пригласите друга по ссылке или добавьте по нику/ID!</div>';
      return;
    }
    fl.innerHTML = ST.friends.map(function(f){
      var cObj = getCountryObj(f.country);
      return '<div class="row-top">' +
        '<button type="button" style="display:flex;align-items:center;gap:8px;background:transparent;border:none;color:#fff;cursor:pointer;text-align:left" data-act="viewPlayer" data-arg="' + f.id + '">' +
        avatarHTML(f.av, f.avImg, 36) +
        '<div><b>' + cObj.f + ' ' + f.nick + '</b>' +
        '<div style="font-size:11px;color:var(--mut)">ELO: ' + totalElo(f.elo) + ' • 🏆 ' + (f.cups || 0) + '</div></div></button>' +
        '<button type="button" class="opt on" style="padding:6px 10px" data-act="challengePlr" data-arg="' + f.id + '">⚔️ Бой</button></div>';
    }).join('');
  }

  /* ================= ЗАДАЧИ (ГОЛОВОЛОМКИ 8x8) ================= */
  function loadPuzzle(idx) {
    puzIdx = (idx + PUZZLES.length) % PUZZLES.length;
    var pz = PUZZLES[puzIdx];
    puzSel = null;
    puzBoard = pz.board.map(function(row){ return row.slice(); });
    setText('puz-title', 'Задача #' + pz.id + ': ' + pz.title);
    setText('puz-desc', pz.desc + ' (Награда: +' + pz.rew + ' DEMO)');
    drawPuzzle();
  }

  function drawPuzzle() {
    var el = byId('puz-board');
    if (!el) return;
    el.style.display = 'grid';
    el.style.gridTemplateColumns = 'repeat(8, 1fr)';
    el.style.aspectRatio = '1 / 1';
    el.style.width = '100%';
    el.style.maxWidth = '400px';
    el.style.margin = '8px auto';
    el.style.border = '3px solid var(--gold)';
    el.style.borderRadius = '10px';
    el.style.overflow = 'hidden';

    var html = '';
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sqCls = (r + c) % 2 === 0 ? 'l' : 'd';
        var selCls = (puzSel && puzSel.r === r && puzSel.c === c) ? ' sel' : '';
        var v = puzBoard[r][c];
        var pc = '';
        if (v === 1 || v === 3) pc = '<div class="pc w' + (v === 3 ? ' k' : '') + '"></div>';
        else if (v === 2 || v === 4) pc = '<div class="pc b' + (v === 4 ? ' k' : '') + '"></div>';
        html += '<button type="button" class="sq ' + sqCls + selCls + '" data-puz-r="' + r + '" data-puz-c="' + c + '" style="border:none;padding:0;cursor:pointer">' + pc + '</button>';
      }
    }
    el.innerHTML = html;
  }

  /* ================= ИГРОВОЙ ДВИЖОК 8x8 ================= */
  function initBoard() {
    over = false; turn = 'w'; sel = null; moves = [];
    if (game === 'chs') {
      chs = typeof window.Chess !== 'undefined' ? new window.Chess() : null;
      if (!chs) {
        toast('Шахматный модуль загружается, попробуйте через секунду');
        return;
      }
    } else {
      chs = null;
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
    startClock();
    draw();
  }

  function startClock() {
    clearInterval(tmr);
    sec = tc;
    updateClockText();
    tmr = setInterval(function(){
      if (over) return;
      sec--;
      updateClockText();
      if (sec <= 0) finish(turn === 'w' ? 'b' : 'w', 'Время вышло!');
    }, 1000);
  }

  function updateClockText() {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    setText('tmr-box', (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s));
  }

  function getPieceMoves(r, c) {
    var p = board[r][c];
    if (!p) return [];
    var caps = [], steps = [];
    var drs = [-1, -1, 1, 1];
    var dcs = [-1, 1, -1, 1];
    var fly = p.k && (game === 'int' || game === 'rus');

    for (var i = 0; i < 4; i++) {
      var dr = drs[i], dc = dcs[i];
      if (fly) {
        var nr = r + dr, nc = c + dc, met = null;
        while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
          var cell = board[nr][nc];
          if (!cell) {
            if (!met) steps.push({ r: nr, c: nc });
            else caps.push({ r: nr, c: nc, cap: met });
          } else if (cell.s !== p.s && !met) {
            met = { r: nr, c: nc };
          } else {
            break;
          }
          nr += dr; nc += dc;
        }
      } else {
        var r1 = r + dr, c1 = c + dc;
        if (r1 >= 0 && r1 < 8 && c1 >= 0 && c1 < 8) {
          if (!board[r1][c1]) {
            if (p.k || (p.s === 'w' && dr < 0) || (p.s === 'b' && dr > 0)) {
              steps.push({ r: r1, c: c1 });
            }
          } else if (board[r1][c1].s !== p.s) {
            var r2 = r1 + dr, c2 = c1 + dc;
            if (r2 >= 0 && r2 < 8 && c2 >= 0 && c2 < 8 && !board[r2][c2]) {
              if (p.k || game === 'rus' || game === 'int' || (p.s === 'w' && dr < 0) || (p.s === 'b' && dr > 0)) {
                caps.push({ r: r2, c: c2, cap: { r: r1, c: c1 } });
              }
            }
          }
        }
      }
    }
    return caps.length ? caps : steps;
  }

  function getAllMoves(side) {
    if (game === 'chs') return chs ? chs.moves({ verbose: true }) : [];
    var all = [], hasCap = false;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        if (board[r][c] && board[r][c].s === side) {
          var pm = getPieceMoves(r, c);
          for (var j = 0; j < pm.length; j++) {
            if (pm[j].cap) hasCap = true;
            all.push({ fr: r, fc: c, to: pm[j] });
          }
        }
      }
    }
    return hasCap ? all.filter(function(x){ return !!x.to.cap; }) : all;
  }

  function draw() {
    var el = byId('board');
    if (!el) return;
    el.style.display = 'grid';
    el.style.gridTemplateColumns = 'repeat(8, 1fr)';
    el.style.aspectRatio = '1 / 1';
    el.style.width = '100%';
    el.style.maxWidth = '420px';
    el.style.margin = '8px auto';
    el.style.border = '3px solid var(--gold)';
    el.style.borderRadius = '10px';
    el.style.overflow = 'hidden';

    var wc = 0, bc = 0;
    var chMap = { p:'♟', r:'♜', n:'♞', b:'♝', q:'♛', k:'♚', P:'♙', R:'♖', N:'♘', B:'♗', Q:'♕', K:'♔' };
    var cBoard = (game === 'chs' && chs) ? chs.board() : null;
    var html = '';

    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sqCls = (r + c) % 2 === 0 ? 'l' : 'd';
        var isSel = (sel && sel.r === r && sel.c === c) ? ' sel' : '';
        var isMov = moves.some(function(m){ return m.r === r && m.c === c; }) ? ' mov' : '';
        var inner = '';

        if (game === 'chs' && cBoard) {
          var cp = cBoard[r][c];
          if (cp) {
            if (cp.color === 'w') wc++; else bc++;
            var k = cp.color === 'w' ? cp.type.toUpperCase() : cp.type;
            inner = '<span class="chs-pc">' + (chMap[k] || '') + '</span>';
          }
        } else if (board[r] && board[r][c]) {
          var p = board[r][c];
          if (p.s === 'w') wc += (p.k ? 3 : 1);
          else bc += (p.k ? 3 : 1);
          inner = '<div class="pc ' + p.s + (p.k ? ' k' : '') + '"></div>';
        }
        html += '<button type="button" class="sq ' + sqCls + isSel + isMov + '" data-r="' + r + '" data-c="' + c + '" style="border:none;padding:0;cursor:pointer">' + inner + '</button>';
      }
    }
    el.innerHTML = html;

    var bar = byId('eval-bar');
    if (bar) {
      var tot = (wc + bc) || 1;
      bar.style.width = Math.max(10, Math.min(90, Math.round((wc / tot) * 100))) + '%';
    }
    setText('turn-lbl', turn === 'w' ? 'Ваш ход (Белые)' : 'Ход соперника (Чёрные)');
    setText('score-lbl', wc + ' : ' + bc);
  }

  function doMove(fr, fc, mv) {
    beep(520, 65);
    if (game === 'chs' && chs) {
      var cols = 'abcdefgh';
      var sqF = cols.charAt(fc) + (8 - fr);
      var sqT = cols.charAt(mv.c) + (8 - mv.r);
      var pieceObj = chs.get(sqF);
      var isPromo = pieceObj && pieceObj.type === 'p' && (mv.r === 0 || mv.r === 7);

      if (isPromo && !(mode === 'bot' && turn === 'b')) {
        promoCb = function(pr){
          chs.move({ from: sqF, to: sqT, promotion: pr || 'q' });
          afterChessMove();
        };
        var pm = byId('m-promo');
        if (pm) pm.classList.add('show');
        return;
      }
      chs.move({ from: sqF, to: sqT, promotion: 'q' });
      afterChessMove();
      return;
    }

    var p = board[fr][fc];
    board[mv.r][mv.c] = p;
    board[fr][fc] = null;
    if (mv.cap) {
      board[mv.cap.r][mv.cap.c] = null;
      beep(320, 110);
    }
    if ((p.s === 'w' && mv.r === 0) || (p.s === 'b' && mv.r === 7)) {
      if (!p.k) { p.k = true; beep(760, 140); }
    }
    sel = null; moves = [];

    if (mv.cap) {
      var next = getPieceMoves(mv.r, mv.c).filter(function(x){ return !!x.cap; });
      if (next.length) {
        sel = { r: mv.r, c: mv.c };
        moves = next;
        draw();
        if (mode === 'bot' && turn === 'b') {
          setTimeout(function(){ doMove(mv.r, mv.c, next[0]); }, 350);
        }
        return;
      }
    }

    turn = turn === 'w' ? 'b' : 'w';
    var rem = getAllMoves(turn);
    if (!rem.length) {
      draw();
      var winSide = game === 'giv' ? turn : (turn === 'w' ? 'b' : 'w');
      finish(winSide, 'Партия окончена!');
      return;
    }

    if (tc < 100) sec = tc;
    draw();
    if (mode === 'bot' && turn === 'b' && !over) {
      setTimeout(botStep, spd * 1000);
    }
  }

  function afterChessMove() {
    sel = null; moves = [];
    if (chs.game_over()) {
      draw();
      finish(chs.in_checkmate() ? turn : 'draw', chs.in_checkmate() ? 'Шах и мат!' : 'Ничья');
      return;
    }
    turn = turn === 'w' ? 'b' : 'w';
    if (tc < 100) sec = tc;
    draw();
    if (mode === 'bot' && turn === 'b' && !over) {
      setTimeout(botStep, spd * 1000);
    }
  }

  function botStep() {
    if (over || turn !== 'b') return;
    var cols = 'abcdefgh';
    if (game === 'chs' && chs) {
      var ms = chs.moves({ verbose: true });
      if (!ms.length) return;
      var caps = ms.filter(function(x){ return !!x.captured; });
      var pool = (lvl > 1 && caps.length) ? caps : ms;
      var m = pool[Math.floor(Math.random() * pool.length)];
      var fc = cols.indexOf(m.from.charAt(0)), fr = 8 - parseInt(m.from.charAt(1), 10);
      var tc2 = cols.indexOf(m.to.charAt(0)), tr = 8 - parseInt(m.to.charAt(1), 10);
      doMove(fr, fc, { r: tr, c: tc2 });
    } else {
      var all = getAllMoves('b');
      if (!all.length) return;
      var pick = all[Math.floor(Math.random() * all.length)];
      doMove(pick.fr, pick.fc, pick.to);
    }
  }

  function finish(win, reason) {
    over = true;
    clearInterval(tmr);
    ST.games++;
    var cat = (game === 'rus') ? 'rus' : ((game === 'chs') ? 'chs' : 'int');
    var isWin = win === 'w';

    if (isWin) {
      beep(880, 220);
      ST.wins++;
      ST.streak++;
      ST.elo[cat] = (ST.elo[cat] || 1200) + 15;
      ST.demo += 20;
      if (tourRun) {
        ST.tourStep++;
        if (ST.tourStep > 3) {
          ST.tourStep = 1;
          ST.cups++;
          ST.demo += 150;
          ST.elo[cat] += 40;
          reason = 'КУБОК ВАШ! +150 DEMO • +1 Трофей';
        }
      }
    } else if (win === 'b') {
      ST.streak = 0;
      ST.elo[cat] = Math.max(800, (ST.elo[cat] || 1200) - 10);
      if (tourRun) ST.tourStep = 1;
    }

    ST.hist.unshift((isWin ? '🏆 Победа' : (win === 'draw' ? '🤝 Ничья' : '❌ Поражение')) + ' • ' + reason);
    if (ST.hist.length > 12) ST.hist.pop();
    save();

    setText('res-ico', isWin ? '🏆' : (win === 'draw' ? '🤝' : '⚔️'));
    setText('res-ttl', isWin ? 'ПОБЕДА!' : (win === 'draw' ? 'НИЧЬЯ' : 'ПОРАЖЕНИЕ'));
    setText('res-sub', reason + (isWin ? ' (+15 ELO • +20 DEMO)' : ''));
    var mr = byId('m-res');
    if (mr) mr.classList.add('show');
  }

  /* ================= КВЕСТЫ И ИИ-ПОДДЕРЖКА ================= */
  function renderQuests() {
    var ql = byId('quest-list');
    if (!ql) return;
    var qs = [
      { id: 'q1', t: 'Сыграть 1 партию', cur: ST.games, g: 1, rew: 25 },
      { id: 'q2', t: 'Одержать 1 победу', cur: ST.wins, g: 1, rew: 40 },
      { id: 'q3', t: 'Набрать 1220 общего ELO', cur: totalElo(), g: 1220, rew: 60 }
    ];
    ql.innerHTML = qs.map(function(q){
      var done = ST.claimed.indexOf(q.id) !== -1;
      var ready = q.cur >= q.g && !done;
      return '<div class="row-top"><div><b>' + q.t + '</b>' +
        '<div style="font-size:11px;color:var(--gold)">+' + q.rew + ' DEMO</div></div>' +
        '<button type="button" class="opt' + (ready ? ' on' : '') + '" data-act="claimQ" data-arg="' + q.id + '">' +
        (done ? 'Готово ✅' : (ready ? 'Забрать' : q.cur + '/' + q.g)) + '</button></div>';
    }).join('');
  }

  function askAI(qText) {
    var log = byId('ai-log');
    if (!log) return;
    var q = (qText || '').trim();
    if (!q) return;

    var low = q.toLowerCase();
    var ans = 'Я Echelon AI! Спросите меня о правилах шашек и шахмат, расчёте рейтинга ELO по категориям, покупке скинов или Кубке Echelon 64.';
    if (low.indexOf('шахмат') !== -1 || low.indexOf('fide') !== -1) {
      ans = '♟ В Шахматах FIDE действуют полные правила: рокировка, взятие на проходе и превращение пешки на 8-й горизонтали с выбором фигуры (Ферзь, Ладья, Слон, Конь).';
    } else if (low.indexOf('шашк') !== -1 || low.indexOf('дамк') !== -1) {
      ans = '🌐 В Международных и Русских шашках взятие обязательно (в том числе назад). Дамка «летает» на любое количество пустых клеток по диагонали. В Поддавках цель — отдать все свои шашки.';
    } else if (low.indexOf('elo') !== -1 || low.indexOf('рейтинг') !== -1) {
      ans = '📊 В ECHELON 64 рейтинг разделён на 4 категории: Международные шашки, Русские шашки, Шахматы и Общий рейтинг. Победа даёт +15 ELO в текущей дисциплине.';
    } else if (low.indexOf('кубок') !== -1 || low.indexOf('турнир') !== -1 || low.indexOf('приз') !== -1) {
      ans = '🏆 Кубок Echelon 64 состоит из 3 раундов подряд (1/4, Полуфинал, Финал). За победу в финале вы получаете +150 DEMO, +40 ELO и +1 Трофей в профиль!';
    } else if (low.indexOf('скин') !== -1 || low.indexOf('доск') !== -1) {
      ans = '🎨 Во вкладке «Скины» вы можете примерить любую тему доски и стиль фигур на мини-доске 4×4 перед покупкой за DEMO.';
    } else if (low.indexOf('друг') !== -1 || low.indexOf('друз') !== -1) {
      ans = '👥 Во вкладке «Друзья» можно пригласить друга по ссылке (+50 DEMO), добавить по нику/ID и открыть профиль любого игрока из лидерборда.';
    }

    log.innerHTML += '<div style="margin-bottom:6px;text-align:right"><span style="display:inline-block;background:#1e293b;padding:6px 10px;border-radius:10px">' + q + '</span></div>' +
      '<div style="margin-bottom:8px;text-align:left"><span style="display:inline-block;background:rgba(245,197,66,0.14);border:1px solid var(--gold);padding:6px 10px;border-radius:10px;color:#fff">🤖 ' + ans + '</span></div>';
    log.scrollTop = log.scrollHeight;
  }

  /* ================= НАВИГАЦИЯ И ОБРАБОТКА ВСЕХ КЛИКОВ ================= */
  function showScreen(name) {
    document.querySelectorAll('.scr').forEach(function(s){ s.classList.remove('act'); });
    document.querySelectorAll('.nav-i').forEach(function(n){ n.classList.remove('on'); });
    var scr = byId('scr-' + name);
    if (scr) scr.classList.add('act');
    var nav = byId('n-' + name);
    if (nav) nav.classList.add('on');
    if (name === 'puz') loadPuzzle(puzIdx);
    if (name === 'skins') renderSkins();
    if (name === 'tour') renderTop();
    if (name === 'frd') renderFriends();
  }

  document.addEventListener('click', function(e){
    /* 1. Клик по клетке игровой доски */
    var sq = e.target.closest('[data-r][data-c]');
    if (sq && !over && !(mode === 'bot' && turn === 'b')) {
      var r = parseInt(sq.getAttribute('data-r'), 10);
      var c = parseInt(sq.getAttribute('data-c'), 10);
      var hit = moves.find(function(m){ return m.r === r && m.c === c; });
      if (sel && hit) {
        doMove(sel.r, sel.c, hit);
        return;
      }
      var cols = 'abcdefgh';
      if (game === 'chs' && chs) {
        var f = cols.charAt(c) + (8 - r);
        var p = chs.get(f);
        if (p && p.color === turn) {
          sel = { r: r, c: c };
          moves = chs.moves({ square: f, verbose: true }).map(function(m){
            return { r: 8 - parseInt(m.to.charAt(1), 10), c: cols.indexOf(m.to.charAt(0)) };
          });
          draw();
        }
      } else {
        var all = getAllMoves(turn);
        var my = all.filter(function(x){ return x.fr === r && x.fc === c; });
        if (my.length) {
          sel = { r: r, c: c };
          moves = my.map(function(x){ return x.to; });
          draw();
        }
      }
      return;
    }

    /* 2. Клик по клетке доски задач */
    var psq = e.target.closest('[data-puz-r][data-puz-c]');
    if (psq) {
      var pr = parseInt(psq.getAttribute('data-puz-r'), 10);
      var pc = parseInt(psq.getAttribute('data-puz-c'), 10);
      var pz = PUZZLES[puzIdx];
      if (puzBoard[pr][pc] === 1 || puzBoard[pr][pc] === 3) {
        puzSel = { r: pr, c: pc };
        drawPuzzle();
      } else if (puzSel) {
        if (puzSel.r === pz.sol.fr && puzSel.c === pz.sol.fc && pr === pz.sol.tr && pc === pz.sol.tc) {
          beep(880, 180);
          if (ST.solvedPuz.indexOf(pz.id) === -1) {
            ST.solvedPuz.push(pz.id);
            ST.demo += pz.rew;
            save();
            toast('🎉 Задача решена! +' + pz.rew + ' DEMO');
          } else {
            toast('✅ Верный ход!');
          }
          loadPuzzle(puzIdx + 1);
        } else {
          beep(220, 150);
          toast('❌ Неточный ход, попробуйте ещё раз!');
          puzSel = null;
          drawPuzzle();
        }
      }
      return;
    }

    /* 3. Клик по любой кнопке с data-act */
    var btn = e.target.closest('[data-act]');
    if (!btn) return;
    var act = btn.getAttribute('data-act');
    var arg = btn.getAttribute('data-arg');

    if (act === 'nav') {
      showScreen(arg);
    } else if (act === 'openModal') {
      if (arg === 'm-quest') renderQuests();
      var md = byId(arg);
      if (md) md.classList.add('show');
    } else if (act === 'closeModal') {
      var mc = byId(arg);
      if (mc) mc.classList.remove('show');
    } else if (act === 'setGame') {
      game = arg;
      ['int','rus','giv','chs'].forEach(function(x){
        var el = byId('g-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setMode') {
      mode = arg;
      ['bot','frd'].forEach(function(x){
        var el = byId('m-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
      var bc = byId('bot-cfg');
      if (bc) bc.classList.toggle('hide', arg !== 'bot');
    } else if (act === 'setTC') {
      tc = parseInt(arg, 10);
      ['15','30','180'].forEach(function(x){
        var el = byId('tc-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setLvl') {
      lvl = parseInt(arg, 10);
      ['1','2','3'].forEach(function(x){
        var el = byId('lv-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'setSpd') {
      spd = parseInt(arg, 10);
      ['1','2','3','4','5'].forEach(function(x){
        var el = byId('spd-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
    } else if (act === 'startMatch' || act === 'startTour') {
      tourRun = (act === 'startTour');
      setText('opp-title', tourRun ? '🏆 Соперник Кубка' : (mode === 'frd' ? '👥 Игрок 2' : '🤖 Echelon AI'));
      showScreen('arena');
      initBoard();
    } else if (act === 'toggleZen') {
      var ap = byId('arena-panel');
      if (ap) ap.classList.toggle('hide');
    } else if (act === 'toggleSound') {
      ST.sound = !ST.sound;
      btn.textContent = ST.sound ? '🔊 Звук' : '🔇 Без звука';
      save();
    } else if (act === 'useHint') {
      var am = getAllMoves(turn);
      if (am.length) {
        var h = am[0];
        if (game === 'chs') toast('💡 Ход: ' + h.from + ' → ' + h.to);
        else {
          sel = { r: h.fr, c: h.fc };
          moves = [h.to];
          draw();
          toast('💡 Подсвечен лучший ход!');
        }
      }
    } else if (act === 'offerDraw') {
      if (mode === 'bot') toast('🤖 ИИ отклонил ничью!');
      else finish('draw', 'Ничья по соглашению');
    } else if (act === 'exitArena') {
      clearInterval(tmr);
      showScreen('home');
    } else if (act === 'tryTheme') {
      prevTheme = arg;
      renderPreviewBoard();
      var th = THEMES[arg];
      if (ST.ownedThemes.indexOf(arg) !== -1) {
        ST.theme = arg;
        applyThemeVars(ST.theme, ST.skin);
        save();
        toast('✅ Тема «' + th.name + '» применена!');
      } else {
        pendingBuy = { type: 'theme', key: arg, name: th.name, cost: th.cost };
        setText('buy-title', 'Тема доски: ' + th.name);
        setText('buy-desc', 'Примерили на мини-доске? Купить за ' + th.cost + ' DEMO?');
        var mb = byId('m-buy');
        if (mb) mb.classList.add('show');
      }
    } else if (act === 'trySkin') {
      prevSkin = arg;
      renderPreviewBoard();
      var sk = SKINS[arg];
      if (ST.ownedSkins.indexOf(arg) !== -1) {
        ST.skin = arg;
        applyThemeVars(ST.theme, ST.skin);
        save();
        toast('✅ Стиль «' + sk.name + '» применён!');
      } else {
        pendingBuy = { type: 'skin', key: arg, name: sk.name, cost: sk.cost };
        setText('buy-title', 'Стиль фигур: ' + sk.name);
        setText('buy-desc', 'Примерили на мини-доске? Купить за ' + sk.cost + ' DEMO?');
        var mb2 = byId('m-buy');
        if (mb2) mb2.classList.add('show');
      }
    } else if (act === 'confirmBuy') {
      var mBuy = byId('m-buy');
      if (mBuy) mBuy.classList.remove('show');
      if (!pendingBuy) return;
      if (ST.demo < pendingBuy.cost) {
        toast('❌ Недостаточно DEMO! Пополните баланс в Кошельке.');
        return;
      }
      ST.demo -= pendingBuy.cost;
      if (pendingBuy.type === 'theme') {
        ST.ownedThemes.push(pendingBuy.key);
        ST.theme = pendingBuy.key;
      } else {
        ST.ownedSkins.push(pendingBuy.key);
        ST.skin = pendingBuy.key;
      }
      applyThemeVars(ST.theme, ST.skin);
      save();
      toast('🎉 Куплено: ' + pendingBuy.name + '!');
      pendingBuy = null;
    } else if (act === 'setRankCat') {
      rankCat = arg;
      ['all','int','rus','chs'].forEach(function(x){
        var el = byId('rc-' + x);
        if (el) el.classList.toggle('on', x === arg);
      });
      renderTop();
    } else if (act === 'viewPlayer') {
      var allP = getAllRealPlayers();
      var pl = allP.find(function(x){ return x.id === arg; });
      if (!pl) return;
      var cObj = getCountryObj(pl.country);
      setHTML('plr-av', avatarHTML(pl.av, pl.avImg, 64));
      setText('plr-nick', cObj.f + ' ' + pl.nick);
      setText('plr-sub', 'ID: ' + pl.id + ' • 🏆 Кубков: ' + (pl.cups || 0) + ' • 💰 ' + (pl.demo || 0) + ' DEMO');
      setHTML('plr-elos',
        '<div class="opt">Общий<b>' + totalElo(pl.elo) + '</b></div>' +
        '<div class="opt">Межд.<b>' + (pl.elo.int || 1200) + '</b></div>' +
        '<div class="opt">Русские<b>' + (pl.elo.rus || 1200) + '</b></div>' +
        '<div class="opt">Шахматы<b>' + (pl.elo.chs || 1200) + '</b></div>'
      );
      var mp = byId('m-plr');
      if (mp) mp.classList.add('show');
    } else if (act === 'addFriend') {
      var fIn = byId('frd-in');
      var val = fIn ? fIn.value.trim() : '';
      if (!val) { toast('Введите ник или ID друга'); return; }
      var nf = {
        id: 'ECH-' + Math.floor(1000 + Math.random() * 9000),
        nick: val,
        country: 'RU',
        av: '⚔️',
        avImg: '',
        demo: 100,
        cups: 0,
        elo: { int: 1200, rus: 1200, chs: 1200 }
      };
      ST.friends.push(nf);
      if (fIn) fIn.value = '';
      save();
      toast('✅ Игрок ' + val + ' добавлен в друзья!');
    } else if (act === 'inviteFriend') {
      var link = window.location.origin + window.location.pathname + '?ref=' + ST.id;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link);
      }
      ST.demo += 50;
      save();
      toast('🔗 Ссылка скопирована! +50 DEMO бонус');
    } else if (act === 'challengePlr' || act === 'challengeCurrent') {
      var mp2 = byId('m-plr');
      if (mp2) mp2.classList.remove('show');
      mode = 'frd';
      setText('opp-title', '👥 Дружеский матч');
      showScreen('arena');
      initBoard();
    } else if (act === 'pickAv') {
      ST.av = arg;
      ST.avImg = '';
      populateSelects();
      save();
      toast('✅ Аватар обновлён!');
    } else if (act === 'saveNick') {
      var nv = byId('in-nick') ? byId('in-nick').value.trim() : '';
      if (nv.length >= 2) ST.nick = nv;
      if (byId('in-flag')) ST.country = byId('in-flag').value;
      if (byId('in-lang')) ST.lang = byId('in-lang').value;
      save();
      toast('✅ Профиль сохранён!');
    } else if (act === 'sendClub') {
      var ci = byId('club-in');
      if (ci && ci.value.trim()) {
        var cObj2 = getCountryObj(ST.country);
        ST.club.unshift(cObj2.f + ' <b>' + ST.nick + ':</b> ' + ci.value.trim());
        if (ST.club.length > 20) ST.club.pop();
        ci.value = '';
        save();
      }
    } else if (act === 'askAI') {
      var aiIn = byId('ai-in');
      if (aiIn && aiIn.value.trim()) {
        askAI(aiIn.value);
        aiIn.value = '';
      }
    } else if (act === 'quickAI') {
      askAI(arg);
    } else if (act === 'nextPuz') {
      loadPuzzle(puzIdx + 1);
    } else if (act === 'pickPromo') {
      var pm2 = byId('m-promo');
      if (pm2) pm2.classList.remove('show');
      if (promoCb) { promoCb(arg); promoCb = null; }
    } else if (act === 'doSpin') {
      var dStr = new Date().toDateString();
      if (ST.spinDate === dStr) {
        toast('Вы уже крутили колесо сегодня!');
        return;
      }
      ST.spinDate = dStr;
      ST.demo += 50;
      ST.elo.int += 10;
      save();
      setText('spin-msg', '🎉 Выигрыш: +50 DEMO и +10 ELO!');
      toast('🎡 +50 DEMO!');
    } else if (act === 'addDemo') {
      ST.demo += 100;
      save();
      toast('💰 +100 DEMO зачислено!');
    } else if (act === 'claimQ') {
      if (ST.claimed.indexOf(arg) === -1) {
        ST.claimed.push(arg);
        ST.demo += 35;
        save();
        renderQuests();
        toast('🎉 Награда +35 DEMO получена!');
      }
    } else if (act === 'rematch') {
      var mr2 = byId('m-res');
      if (mr2) mr2.classList.remove('show');
      initBoard();
    } else if (act === 'closeRes') {
      var mr3 = byId('m-res');
      if (mr3) mr3.classList.remove('show');
      showScreen('home');
    }
  });

  /* Загрузка фото аватара из галереи телефона */
  var avFile = byId('av-file');
  if (avFile) {
    avFile.addEventListener('change', function(e){
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(ev){
        var img = new Image();
        img.onload = function(){
          var cv = document.createElement('canvas');
          cv.width = 128; cv.height = 128;
          var ctx = cv.getContext('2d');
          ctx.drawImage(img, 0, 0, 128, 128);
          ST.avImg = cv.toDataURL('image/jpeg', 0.8);
          populateSelects();
          save();
          toast('📷 Фото из галереи установлено!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* Enter в поле ИИ-поддержки */
  var aiInput = byId('ai-in');
  if (aiInput) {
    aiInput.addEventListener('keydown', function(e){
      if (e.key === 'Enter' && aiInput.value.trim()) {
        askAI(aiInput.value);
        aiInput.value = '';
      }
    });
  }

  populateSelects();
  applyThemeVars(ST.theme, ST.skin);
  save();
})();
