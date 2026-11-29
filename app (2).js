(function(){
  var COUNTRIES = [
    ['🇷🇺','Россия'],['🇰🇿','Казахстан'],['🇧🇾','Беларусь'],['🇺🇿','Узбекистан'],
    ['🇰🇬','Кыргызстан'],['🇦🇲','Армения'],['🇦🇿','Азербайджан'],['🇬🇪','Грузия'],
    ['🇹🇯','Таджикистан'],['🇹🇲','Туркменистан'],['🇲🇩','Молдова'],['🇺🇸','США'],
    ['🇩🇪','Германия'],['🇫🇷','Франция'],['🇬🇧','Великобритания'],['🇪🇸','Испания'],
    ['🇮🇹','Италия'],['🇹🇷','Турция'],['🇧🇷','Бразилия'],['🇦🇷','Аргентина'],
    ['🇨🇦','Канада'],['🇲🇽','Мексика'],['🇯🇵','Япония'],['🇰🇷','Южная Корея'],
    ['🇨🇳','Китай'],['🇮🇳','Индия'],['🇦🇪','ОАЭ'],['🇸🇦','Саудовская Аравия'],
    ['🇮🇱','Израиль'],['🇪🇬','Египет'],['🇵🇱','Польша'],['🇨🇿','Чехия'],
    ['🇳🇱','Нидерланды'],['🇧🇪','Бельгия'],['🇸🇪','Швеция'],['🇳🇴','Норвегия'],
    ['🇫🇮','Финляндия'],['🇩🇰','Дания'],['🇨🇭','Швейцария'],['🇦🇹','Австрия'],
    ['🇵🇹','Португалия'],['🇬🇷','Греция'],['🇷🇸','Сербия'],['🇭🇷','Хорватия'],
    ['🇧🇬','Болгария'],['🇷🇴','Румыния'],['🇭🇺','Венгрия'],['🇸🇰','Словакия'],
    ['🇸🇮','Словения'],['🇪🇪','Эстония'],['🇱🇻','Латвия'],['🇱🇹','Литва'],
    ['🇦🇺','Австралия'],['🇳🇿','Новая Зеландия'],['🇿🇦','ЮАР'],['🇳🇬','Нигерия'],
    ['🇲🇦','Марокко'],['🇹🇳','Тунис'],['🇩🇿','Алжир'],['🇹🇭','Таиланд'],
    ['🇻🇳','Вьетнам'],['🇮🇩','Индонезия'],['🇲🇾','Малайзия'],['🇵🇭','Филиппины'],
    ['🇸🇬','Сингапур'],['🇵🇰','Пакистан'],['🇧🇩','Бангладеш'],['🇮🇷','Иран'],
    ['🇮🇶','Ирак'],['🇶🇦','Катар'],['🇰🇼','Кувейт'],['🇴🇲','Оман'],
    ['🇯🇴','Иордания'],['🇱🇧','Ливан'],['🇨🇱','Чили'],['🇨🇴','Колумбия'],
    ['🇵🇪','Перу'],['🇻🇪','Венесуэла'],['🇺🇾','Уругвай'],['🇵🇾','Парагвай'],
    ['🇧🇴','Боливия'],['🇪🇨','Эквадор'],['🇨🇷','Коста-Рика'],['🇵🇦','Панама'],
    ['🇨🇺','Куба'],['🇩🇴','Доминикана'],['🇮🇸','Исландия'],['🇮🇪','Ирландия'],
    ['🇱🇺','Люксембург'],['🇲🇹','Мальта'],['🇨🇾','Кипр'],['🇲🇪','Черногория'],
    ['🇧🇦','Босния и Герцеговина'],['🇲🇰','Северная Македония'],['🇦🇱','Албания'],
    ['🇲🇳','Монголия'],['🇳🇵','Непал'],['🇱🇰','Шри-Ланка'],['🇰🇭','Камбоджа'],
    ['🇱🇦','Лаос'],['🇲🇲','Мьянма'],['🇰🇪','Кения'],['🇪🇹','Эфиопия'],
    ['🇬🇭','Гана'],['🇨🇲','Камерун'],['🇸🇳','Сенегал'],['🇨🇮','Кот-д’Ивуар'],
    ['🇺🇬','Уганда'],['🇹🇿','Танзания'],['🇿🇲','Замбия'],['🇿🇼','Зимбабве'],
    ['🇧🇭','Бахрейн'],['🇾🇪','Йемен'],['🇸🇾','Сирия'],['🇵🇸','Палестина']
  ];

  var AVATARS = ['👑','🦁','🐉','🦅','🐺','🦊','🤖','🧙‍♂️','⚔️','🛡️','🏆','🔥'];

  var THEMES = {
    cls: { name:'Классика', l:'#e2e8f0', d:'#334155', cost:0 },
    wood:{ name:'Дерево',   l:'#deb887', d:'#8b4513', cost:0 },
    emr: { name:'Изумруд',  l:'#a7f3d0', d:'#065f46', cost:0 },
    gld: { name:'Золото',   l:'#fef08a', d:'#78350f', cost:0 },
    obs: { name:'Обсидиан', l:'#94a3b8', d:'#0f172a', cost:150 },
    ame: { name:'Аметист',  l:'#e9d5ff', d:'#581c87', cost:200 }
  };

  var SKINS = {
    cls: { name:'Мрамор', w1:'#ffffff', w2:'#cbd5e1', b1:'#334155', b2:'#0f172a', cost:0 },
    gld: { name:'Золото', w1:'#fef08a', w2:'#eab308', b1:'#451a03', b2:'#1c1917', cost:0 },
    cyn: { name:'Неон',   w1:'#bae6fd', w2:'#0284c7', b1:'#1e1b4b', b2:'#090d16', cost:140 },
    rb:  { name:'Рубин',  w1:'#fecdd3', w2:'#e11d48', b1:'#4c0519', b2:'#1f040b', cost:180 }
  };

  var I18N = {
    ru: {
      arena:'Арена', puz:'Задачи', skins:'Скины', friends:'Друзья', cup:'Кубок', prof:'Профиль',
      fight:'⚔️ В БОЙ НА АРЕНУ', disc:'1. ВЫБЕРИТЕ ДИСЦИПЛИНУ', mode:'2. РЕЖИМ И ВРЕМЯ',
      quests:'🎯 Квесты', hint:'💡 Подсказка', draw:'🤝 Ничья', surr:'🏳 Сдаться'
    },
    en: {
      arena:'Arena', puz:'Puzzles', skins:'Skins', friends:'Friends', cup:'Cup', prof:'Profile',
      fight:'⚔️ ENTER ARENA', disc:'1. CHOOSE DISCIPLINE', mode:'2. MODE & TIME',
      quests:'🎯 Quests', hint:'💡 Hint', draw:'🤝 Draw', surr:'🏳 Resign'
    },
    es: {
      arena:'Arena', puz:'Retos', skins:'Skins', friends:'Amigos', cup:'Copa', prof:'Perfil',
      fight:'⚔️ A LA ARENA', disc:'1. ELIGE DISCIPLINA', mode:'2. MODO Y TIEMPO',
      quests:'🎯 Misiones', hint:'💡 Pista', draw:'🤝 Tablas', surr:'🏳 Rendirse'
    },
    de: {
      arena:'Arena', puz:'Rätsel', skins:'Skins', friends:'Freunde', cup:'Pokal', prof:'Profil',
      fight:'⚔️ IN DIE ARENA', disc:'1. DISZIPLIN WÄHLEN', mode:'2. MODUS & ZEIT',
      quests:'🎯 Quests', hint:'💡 Tipp', draw:'🤝 Remis', surr:'🏳 Aufgeben'
    },
    tr: {
      arena:'Arena', puz:'Bulmaca', skins:'Kostüm', friends:'Arkadaş', cup:'Kupa', prof:'Profil',
      fight:'⚔️ ARENAYA GİR', disc:'1. OYUN SEÇİN', mode:'2. MOD VE SÜRE',
      quests:'🎯 Görevler', hint:'💡 İpucu', draw:'🤝 Berabere', surr:'🏳 Pes Et'
    },
    kz: {
      arena:'Арена', puz:'Есептер', skins:'Скиндер', friends:'Достар', cup:'Кубок', prof:'Профиль',
      fight:'⚔️ АРЕНАҒА ШЫҒУ', disc:'1. ОЙЫН ТҮРІН ТАҢДАҢЫЗ', mode:'2. РЕЖИМ ЖӘНЕ УАҚЫТ',
      quests:'🎯 Тапсырмалар', hint:'💡 Кеңес', draw:'🤝 Тең ойын', surr:'🏳 Берілу'
    }
  };

  function makeId(){ return 'ECH-' + Math.floor(100000 + Math.random()*900000); }

  var ST = null;
  try { ST = JSON.parse(localStorage.getItem('ech64_pro_v5')); } catch(e) { ST = null; }
  if (!ST || typeof ST !== 'object') ST = {};
  if (!ST.id) ST.id = makeId();
  if (!ST.nick) ST.nick = 'Игрок';
  if (!ST.flag) ST.flag = '🇷🇺';
  if (!ST.lang) ST.lang = 'ru';
  if (!ST.avatar) ST.avatar = '👑';
  if (!ST.avatarImg) ST.avatarImg = '';
  if (!ST.elo || typeof ST.elo !== 'object') {
    ST.elo = { int: 1200, rus: 1200, chs: 1200 };
  }
  if (typeof ST.demo !== 'number') ST.demo = 100;
  if (typeof ST.wins !== 'number') ST.wins = 0;
  if (typeof ST.streak !== 'number') ST.streak = 0;
  if (typeof ST.games !== 'number') ST.games = 0;
  if (typeof ST.trophies !== 'number') ST.trophies = 0;
  if (!ST.theme) ST.theme = 'cls';
  if (!ST.skin) ST.skin = 'cls';
  if (!Array.isArray(ST.ownedThemes)) ST.ownedThemes = ['cls','wood','emr','gld'];
  if (!Array.isArray(ST.ownedSkins)) ST.ownedSkins = ['cls','gld'];
  if (typeof ST.tourStep !== 'number') ST.tourStep = 1;
  if (!Array.isArray(ST.claimed)) ST.claimed = [];
  if (!Array.isArray(ST.solvedPuz)) ST.solvedPuz = [];
  if (!Array.isArray(ST.hist)) ST.hist = [];
  if (!Array.isArray(ST.club)) ST.club = [];
  if (!Array.isArray(ST.friends)) ST.friends = [];
  if (!Array.isArray(ST.players)) ST.players = [];
  if (typeof ST.sound !== 'boolean') ST.sound = true;

  var game = 'int', mode = 'bot', tc = 15, spd = 1, lvl = 1;
  var board = [], turn = 'w', sel = null, moves = [];
  var chs = null, over = false, tourRun = false, tmr = null, sec = 15;
  var pendingPromo = null, pendingBuy = null;
  var previewTheme = ST.theme, previewSkin = ST.skin;
  var topCat = 'all', puzIdx = 0, puzSel = null, puzMoves = [], puzState = [];

  function totalElo(e){
    if (!e) return 1200;
    return Math.round(((e.int||1200) + (e.rus||1200) + (e.chs||1200)) / 3);
  }

  function getRank(e){
    if (e >= 1600) return 'Гроссмейстер';
    if (e >= 1400) return 'Мастер';
    if (e >= 1250) return 'Кандидат';
    return 'Новичок';
  }

  function renderAvatarHtml(av, img, size){
    var sz = size || 38;
    if (img) {
      return '<img src="' + img + '" style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;object-fit:cover;border:1.5px solid var(--gold)">';
    }
    return '<div style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;background:#1e293b;border:1.5px solid var(--gold);display:flex;align-items:center;justify-content:center;font-size:'+Math.round(sz*0.55)+'px">' + (av||'👑') + '</div>';
  }

  function syncSelfInRegistry(){
    var me = {
      id: ST.id, nick: ST.nick, flag: ST.flag,
      avatar: ST.avatar, avatarImg: ST.avatarImg,
      elo: { int: ST.elo.int, rus: ST.elo.rus, chs: ST.elo.chs },
      demo: ST.demo, trophies: ST.trophies, wins: ST.wins, games: ST.games,
      isSelf: true, online: true
    };
    var idx = -1;
    for (var i = 0; i < ST.players.length; i++){
      if (ST.players[i].id === ST.id || ST.players[i].isSelf) { idx = i; break; }
    }
    if (idx >= 0) ST.players[idx] = me;
    else ST.players.unshift(me);
  }

  function save(){
    syncSelfInRegistry();
    try { localStorage.setItem('ech64_pro_v5', JSON.stringify(ST)); } catch(e) {}
    var tElo = totalElo(ST.elo);
    var elTopElo = document.getElementById('top-elo');
    if (elTopElo) elTopElo.innerText = tElo + ' ELO';
    var elTopBal = document.getElementById('top-bal');
    if (elTopBal) elTopBal.innerText = ST.demo + ' DEMO';

    var hn = document.getElementById('home-nick');
    if (hn) hn.innerHTML = ST.nick + ' ' + ST.flag;
    var hs = document.getElementById('home-stat');
    if (hs) hs.innerText = 'Побед: ' + ST.wins + ' • Кубков: ' + ST.trophies + ' • ' + getRank(tElo);
    var ha = document.getElementById('home-av');
    if (ha) ha.innerHTML = renderAvatarHtml(ST.avatar, ST.avatarImg, 44);

    var pa = document.getElementById('prof-av-preview');
    if (pa) pa.innerHTML = renderAvatarHtml(ST.avatar, ST.avatarImg, 56);
    var pid = document.getElementById('prof-id-lbl');
    if (pid) pid.innerText = 'ID: ' + ST.id + ' • Трофеев: ' + ST.trophies;

    var inNick = document.getElementById('in-nick');
    if (inNick && document.activeElement !== inNick) inNick.value = ST.nick;
    var inFlag = document.getElementById('in-flag');
    if (inFlag) inFlag.value = ST.flag;
    var inLang = document.getElementById('in-lang');
    if (inLang) inLang.value = ST.lang;

    var hl = document.getElementById('hist-list');
    if (hl) {
      hl.innerHTML = ST.hist.length ? ST.hist.map(function(x){
        return '<div class="row-top">' + x + '</div>';
      }).join('') : 'Матчей пока нет';
    }

    var cl = document.getElementById('club-log');
    if (cl) {
      cl.innerHTML = ST.club.length ? ST.club.map(function(m){
        return '<div style="padding:5px 0;border-bottom:1px solid #1e293b">' + m + '</div>';
      }).join('') : '<div style="color:var(--mut)">Чат пока пуст. Напишите первое сообщение!</div>';
    }

    for (var i = 1; i <= 3; i++){
      var trEl = document.getElementById('tr-' + i);
      if (trEl) trEl.classList.toggle('on', i === ST.tourStep);
    }

    renderSkinsUI();
    renderLeaderboard();
    renderFriends();
    applyLang();
  }

  function applyLang(){
    var d = I18N[ST.lang] || I18N.ru;
    var map = {
      'lbl-nav-home': d.arena, 'lbl-nav-puz': d.puz, 'lbl-nav-skins': d.skins,
      'lbl-nav-friends': d.friends, 'lbl-nav-tour': d.cup, 'lbl-nav-prof': d.prof,
      'btn-start-match': d.fight, 'lbl-disc': d.disc, 'lbl-mode': d.mode,
      'btn-open-quest': d.quests, 'btn-hint': d.hint, 'btn-draw': d.draw, 'btn-surr': d.surr
    };
    Object.keys(map).forEach(function(k){
      var el = document.getElementById(k);
      if (el) el.innerText = map[k];
    });
  }

  function toast(txt){
    var t = document.getElementById('toast');
    if (!t) return;
    t.innerText = txt;
    t.classList.add('show');
    clearTimeout(t._tm);
    t._tm = setTimeout(function(){ t.classList.remove('show'); }, 2400);
  }

  function applyLook(thKey, skKey){
    var th = THEMES[thKey || ST.theme] || THEMES.cls;
    var sk = SKINS[skKey || ST.skin] || SKINS.cls;
    var r = document.documentElement.style;
    r.setProperty('--sqL', th.l); r.setProperty('--sqD', th.d);
    r.setProperty('--pW1', sk.w1); r.setProperty('--pW2', sk.w2);
    r.setProperty('--pB1', sk.b1); r.setProperty('--pB2', sk.b2);
  }

  function populateSelects(){
    var fl = document.getElementById('in-flag');
    if (fl && fl.options.length === 0) {
      COUNTRIES.forEach(function(c){
        var opt = document.createElement('option');
        opt.value = c[0];
        opt.textContent = c[0] + ' ' + c[1];
        fl.appendChild(opt);
      });
    }
    var avBox = document.getElementById('av-grid');
    if (avBox) {
      avBox.innerHTML = AVATARS.map(function(a){
        var on = (!ST.avatarImg && ST.avatar === a) ? ' on' : '';
        return '<button type="button" class="opt' + on + '" style="font-size:20px;padding:6px" data-act="pickAv" data-arg="' + a + '">' + a + '</button>';
      }).join('');
    }
  }

  function renderSkinsUI(){
    Object.keys(THEMES).forEach(function(k){
      var btn = document.getElementById('th-' + k);
      if (!btn) return;
      var owned = ST.ownedThemes.indexOf(k) !== -1;
      var active = ST.theme === k;
      var prev = previewTheme === k;
      btn.classList.toggle('on', active || prev);
      var sm = btn.querySelector('small');
      if (sm) {
        if (active) sm.innerText = 'Выбрано ✅';
        else if (owned) sm.innerText = 'Доступно';
        else sm.innerText = THEMES[k].cost + ' DEMO (Примерка)';
      }
    });
    Object.keys(SKINS).forEach(function(k){
      var btn = document.getElementById('ps-' + k);
      if (!btn) return;
      var owned = ST.ownedSkins.indexOf(k) !== -1;
      var active = ST.skin === k;
      var prev = previewSkin === k;
      btn.classList.toggle('on', active || prev);
      var sm = btn.querySelector('small');
      if (sm) {
        if (active) sm.innerText = 'Выбрано ✅';
        else if (owned) sm.innerText = 'Доступно';
        else sm.innerText = SKINS[k].cost + ' DEMO (Примерка)';
      }
    });
    renderSkinPreviewBoard();
  }

  function renderSkinPreviewBoard(){
    var pb = document.getElementById('skin-preview-board');
    if (!pb) return;
    var th = THEMES[previewTheme] || THEMES.cls;
    var sk = SKINS[previewSkin] || SKINS.cls;
    var html = '';
    for (var r = 0; r < 4; r++){
      for (var c = 0; c < 4; c++){
        var bg = ((r + c) % 2 === 0) ? th.l : th.d;
        var inner = '';
        if (r === 0 && c === 1) {
          inner = '<div class="pc b k" style="background:radial-gradient(circle at 30% 30%,'+sk.b1+','+sk.b2+')"></div>';
        } else if (r === 0 && c === 3) {
          inner = '<div class="pc b" style="background:radial-gradient(circle at 30% 30%,'+sk.b1+','+sk.b2+')"></div>';
        } else if (r === 3 && c === 0) {
          inner = '<div class="pc w k" style="background:radial-gradient(circle at 30% 30%,'+sk.w1+','+sk.w2+')"></div>';
        } else if (r === 3 && c === 2) {
          inner = '<div class="pc w" style="background:radial-gradient(circle at 30% 30%,'+sk.w1+','+sk.w2+')"></div>';
        }
        html += '<div style="background:'+bg+';display:flex;align-items:center;justify-content:center;aspect-ratio:1/1">' + inner + '</div>';
      }
    }
    pb.innerHTML = html;

    var bar = document.getElementById('skin-action-bar');
    if (bar) {
      var needTh = ST.ownedThemes.indexOf(previewTheme) === -1;
      var needSk = ST.ownedSkins.indexOf(previewSkin) === -1;
      if (needTh) {
        bar.innerHTML = '<button type="button" class="btn btn-go" data-act="askBuy" data-arg="theme:' + previewTheme + '">🛒 Купить доску «' + THEMES[previewTheme].name + '» за ' + THEMES[previewTheme].cost + ' DEMO</button>';
      } else if (needSk) {
        bar.innerHTML = '<button type="button" class="btn btn-go" data-act="askBuy" data-arg="skin:' + previewSkin + '">🛒 Купить стиль «' + SKINS[previewSkin].name + '» за ' + SKINS[previewSkin].cost + ' DEMO</button>';
      } else {
        bar.innerHTML = '<div style="text-align:center;font-size:12px;color:var(--gold);font-weight:800">✅ Скин применён на игровую доску</div>';
      }
    }
  }

  function renderLeaderboard(){
    var box = document.getElementById('top-list');
    if (!box) return;
    ['all','int','rus','chs'].forEach(function(cat){
      var b = document.getElementById('topcat-' + cat);
      if (b) b.classList.toggle('on', topCat === cat);
    });
    var list = ST.players.slice();
    list.sort(function(a, b){
      var va = topCat === 'all' ? totalElo(a.elo) : (a.elo[topCat] || 1200);
      var vb = topCat === 'all' ? totalElo(b.elo) : (b.elo[topCat] || 1200);
      return vb - va;
    });
    box.innerHTML = list.map(function(p, idx){
      var val = topCat === 'all' ? totalElo(p.elo) : (p.elo[topCat] || 1200);
      return '<button type="button" class="row-top" style="width:100%;background:none;border:none;border-bottom:1px solid #1e293b;color:inherit;text-align:left;cursor:pointer" data-act="viewProfile" data-arg="' + p.id + '">' +
        '<div style="display:flex;align-items:center;gap:8px">' +
          '<b style="color:var(--gold);min-width:24px">#' + (idx + 1) + '</b>' +
          renderAvatarHtml(p.avatar, p.avatarImg, 32) +
          '<div><div style="font-weight:800;font-size:13px">' + p.flag + ' ' + p.nick + (p.isSelf ? ' (Вы)' : '') + '</div>' +
          '<div style="font-size:10px;color:var(--mut)">💰 ' + p.demo + ' DEMO • 🏆 ' + p.trophies + ' кубков</div></div>' +
        '</div>' +
        '<div style="font-weight:900;color:var(--gold);font-size:13px">' + val + ' ELO</div>' +
      '</button>';
    }).join('');
  }

  function renderFriends(){
    var box = document.getElementById('friends-list');
    if (!box) return;
    if (!ST.friends.length) {
      box.innerHTML = '<div style="text-align:center;color:var(--mut);font-size:12px;padding:12px">У вас пока нет добавленных друзей. Пригласите друга по ссылке или найдите по ID!</div>';
      return;
    }
    box.innerHTML = ST.friends.map(function(f){
      return '<div class="row-top">' +
        '<button type="button" style="display:flex;align-items:center;gap:8px;background:none;border:none;color:inherit;text-align:left;cursor:pointer;flex:1" data-act="viewProfile" data-arg="' + f.id + '">' +
          renderAvatarHtml(f.avatar, f.avatarImg, 36) +
          '<div><div style="font-weight:800;font-size:13px">' + f.flag + ' ' + f.nick + '</div>' +
          '<div style="font-size:11px;color:var(--mut)">' + totalElo(f.elo) + ' ELO • 🏆 ' + (f.trophies||0) + '</div></div>' +
        '</button>' +
        '<button type="button" class="opt on" style="padding:6px 10px" data-act="challengeFriend" data-arg="' + f.id + '">⚔️ Бой</button>' +
      '</div>';
    }).join('');
  }

  function openPlayerProfile(pid){
    var p = ST.players.find(function(x){ return x.id === pid; }) || ST.friends.find(function(x){ return x.id === pid; });
    if (!p) return;
    var box = document.getElementById('view-prof-body');
    if (!box) return;
    var isFr = ST.friends.some(function(x){ return x.id === p.id; });
    box.innerHTML =
      '<div style="text-align:center;margin-bottom:12px">' +
        '<div style="display:inline-block">' + renderAvatarHtml(p.avatar, p.avatarImg, 68) + '</div>' +
        '<div style="font-weight:900;font-size:18px;margin-top:6px">' + p.flag + ' ' + p.nick + '</div>' +
        '<div style="font-size:11px;color:var(--mut)">ID: ' + p.id + ' • ' + getRank(totalElo(p.elo)) + '</div>' +
      '</div>' +
      '<div class="g2" style="margin-bottom:10px">' +
        '<div class="opt">🏆 Общий ELO<small style="color:var(--gold);font-size:13px">' + totalElo(p.elo) + '</small></div>' +
        '<div class="opt">🌐 Междунар.<small style="color:var(--gold);font-size:13px">' + (p.elo.int||1200) + '</small></div>' +
        '<div class="opt">🇷🇺 Русские<small style="color:var(--gold);font-size:13px">' + (p.elo.rus||1200) + '</small></div>' +
        '<div class="opt">♟ Шахматы<small style="color:var(--gold);font-size:13px">' + (p.elo.chs||1200) + '</small></div>' +
      '</div>' +
      '<div class="g2" style="margin-bottom:12px">' +
        '<div class="opt">💰 Баланс<small style="color:#fff">' + p.demo + ' DEMO</small></div>' +
        '<div class="opt">🥇 Трофеи<small style="color:#fff">' + p.trophies + ' кубков</small></div>' +
      '</div>' +
      (!p.isSelf ? (
        '<div class="g2">' +
          '<button type="button" class="btn btn-go" data-act="challengeFriend" data-arg="' + p.id + '">⚔️ Вызвать</button>' +
          (!isFr ? '<button type="button" class="btn btn-sub" data-act="addFriendByObj" data-arg="' + p.id + '">➕ В друзья</button>' : '<button type="button" class="btn btn-sub" disabled>✅ В друзьях</button>') +
        '</div>'
      ) : '');
    document.getElementById('m-view-prof').classList.add('show');
  }

  function renderQuests(){
    var tElo = totalElo(ST.elo);
    var qs = [
      { id:'q1', t:'Сыграть 1 партию', cur:ST.games, g:1, rew:30 },
      { id:'q2', t:'Одержать 1 победу', cur:ST.wins, g:1, rew:50 },
      { id:'q3', t:'Набрать 1220 общего ELO', cur:tElo, g:1220, rew:80 }
    ];
    var ql = document.getElementById('quest-list');
    if (!ql) return;
    ql.innerHTML = qs.map(function(q){
      var ok = q.cur >= q.g && ST.claimed.indexOf(q.id) === -1;
      var dn = ST.claimed.indexOf(q.id) !== -1;
      return '<div class="row-top"><div><b>' + q.t + '</b>' +
        '<div style="font-size:11px;color:var(--gold)">+' + q.rew + ' DEMO</div></div>' +
        '<button type="button" class="opt ' + (ok?'on':'') + '" data-act="claimQ" data-arg="' + q.id + ':' + q.rew + '">' +
        (dn ? 'Готово ✅' : (ok ? 'Забрать' : q.cur + '/' + q.g)) + '</button></div>';
    }).join('');
  }

  function loadPuzzle(idx){
    var list = (window.ECH_GAMES && window.ECH_GAMES.PUZZLES) || [];
    if (!list.length) return;
    puzIdx = ((idx % list.length) + list.length) % list.length;
    var p = list[puzIdx];
    puzSel = null; puzMoves = [];
    puzState = [];
    for (var r = 0; r < 8; r++){
      puzState[r] = [];
      for (var c = 0; c < 8; c++){
        var cell = p.board[r][c];
        puzState[r][c] = cell ? { s: cell.s, k: !!cell.k } : null;
      }
    }
    var numEl = document.getElementById('puz-num');
    if (numEl) numEl.innerText = 'Задача #' + (puzIdx + 1) + ' из ' + list.length;
    var descEl = document.getElementById('puz-desc');
    if (descEl) descEl.innerText = p.title + ' (+25 DEMO)';
    drawPuzzle();
  }

  function drawPuzzle(){
    var el = document.getElementById('puz-board');
    if (!el || !puzState.length) return;
    var html = '';
    for (var r = 0; r < 8; r++){
      for (var c = 0; c < 8; c++){
        var cls = 'sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        if (puzSel && puzSel.r === r && puzSel.c === c) cls += ' sel';
        if (puzMoves.some(function(m){ return m.r === r && m.c === c; })) cls += ' mov';
        var p = puzState[r][c];
        var inner = p ? '<div class="pc ' + p.s + (p.k ? ' k' : '') + '"></div>' : '';
        html += '<button type="button" class="' + cls + '" data-pr="' + r + '" data-pc="' + c + '">' + inner + '</button>';
      }
    }
    el.innerHTML = html;
  }

  function initBoard(){
    over = false; turn = 'w'; sel = null; moves = [];
    if (game === 'chs') {
      chs = typeof Chess !== 'undefined' ? new Chess() : null;
      if (!chs) { toast('Ошибка загрузки шахмат'); return; }
    } else {
      chs = null;
      board = window.ECH_GAMES ? window.ECH_GAMES.createCheckersBoard() : [];
    }
    startClock();
    draw();
  }

  function startClock(){
    clearInterval(tmr); sec = tc;
    var tb = document.getElementById('tmr-box');
    if (tb) tb.innerText = '00:' + (sec < 10 ? '0' + sec : sec);
    tmr = setInterval(function(){
      if (over) return;
      sec--;
      if (tb) tb.innerText = '00:' + (sec < 10 ? '0' + sec : sec);
      if (sec <= 0) finish(turn === 'w' ? 'b' : 'w', 'Время вышло!');
    }, 1000);
  }

  function updateEvalBar(){
    var bar = document.getElementById('eval-fill');
    if (!bar || !window.ECH_GAMES) return;
    var sc = game === 'chs' ? window.ECH_GAMES.evalChess(chs) : window.ECH_GAMES.evalCheckers(board, game);
    var pct = Math.max(10, Math.min(90, 50 + sc * 3));
    bar.style.width = pct + '%';
  }

  function draw(){
    var el = document.getElementById('board');
    if (!el) return;
    var wc = 0, bc = 0;
    var chMap = { p:'♟', r:'♜', n:'♞', b:'♝', q:'♛', k:'♚', P:'♙', R:'♖', N:'♘', B:'♗', Q:'♕', K:'♔' };
    var cBoard = game === 'chs' && chs ? chs.board() : null;
    var html = '';
    for (var r = 0; r < 8; r++){
      for (var c = 0; c < 8; c++){
        var cls = 'sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        if (sel && sel.r === r && sel.c === c) cls += ' sel';
        if (moves.some(function(m){ return m.r === r && m.c === c; })) cls += ' mov';
        var inner = '';
        if (game === 'chs' && cBoard) {
          var cp = cBoard[r][c];
          if (cp) {
            var k = cp.color === 'w' ? cp.type.toUpperCase() : cp.type;
            inner = '<span class="chs-pc">' + chMap[k] + '</span>';
          }
        } else if (board[r] && board[r][c]) {
          var p = board[r][c];
          if (p.s === 'w') wc++; else bc++;
          inner = '<div class="pc ' + p.s + (p.k ? ' k' : '') + '"></div>';
        }
        html += '<button type="button" class="' + cls + '" data-r="' + r + '" data-c="' + c + '">' + inner + '</button>';
      }
    }
    el.innerHTML = html;
    var tl = document.getElementById('turn-lbl');
    if (tl) tl.innerText = turn === 'w' ? 'Ваш ход (Белые)' : 'Ход Чёрных';
    var sl = document.getElementById('score-lbl');
    if (sl) sl.innerText = game === 'chs' ? 'FIDE' : (wc + ' : ' + bc);
    updateEvalBar();
  }

  function playSfx(type){
    if (ST.sound && window.ECH_AI && window.ECH_AI.sfx) window.ECH_AI.sfx(type);
  }

  function doMove(fr, fc, mv, promoPiece){
    if (game === 'chs') {
      var cols = 'abcdefgh';
      var sqF = cols.charAt(fc) + (8 - fr);
      var sqT = cols.charAt(mv.c) + (8 - mv.r);
      var piece = chs.get(sqF);
      if (piece && piece.type === 'p' && (mv.r === 0 || mv.r === 7) && !promoPiece) {
        pendingPromo = { fr: fr, fc: fc, mv: mv };
        document.getElementById('m-promo').classList.add('show');
        return;
      }
      var res = chs.move({ from: sqF, to: sqT, promotion: promoPiece || 'q' });
      if (!res) return;
      playSfx(res.captured ? 'cap' : 'move');
      sel = null; moves = [];
      if (chs.game_over()) {
        draw();
        finish(chs.in_checkmate() ? turn : 'draw', chs.in_checkmate() ? 'Шах и мат!' : 'Ничья / Пат');
        return;
      }
      turn = turn === 'w' ? 'b' : 'w';
    } else {
      var p = board[fr][fc];
      board[mv.r][mv.c] = p; board[fr][fc] = null;
      if (mv.cap) { board[mv.cap.r][mv.cap.c] = null; playSfx('cap'); }
      else playSfx('move');
      if ((p.s === 'w' && mv.r === 0) || (p.s === 'b' && mv.r === 7)) {
        if (!p.k) playSfx('king');
        p.k = true;
      }
      sel = null; moves = [];
      if (mv.cap && window.ECH_GAMES) {
        var next = window.ECH_GAMES.getCheckersPieceMoves(board, mv.r, mv.c, game).filter(function(x){ return !!x.cap; });
        if (next.length) {
          sel = { r: mv.r, c: mv.c }; moves = next;
          draw();
          if (mode === 'bot' && turn === 'b') {
            setTimeout(function(){ doMove(mv.r, mv.c, next[0]); }, 350);
          }
          return;
        }
      }
      turn = turn === 'w' ? 'b' : 'w';
      var rem = window.ECH_GAMES ? window.ECH_GAMES.getAllCheckersMoves(board, turn, game) : [];
      if (!rem.length) {
        draw();
        var winSide = game === 'giv' ? turn : (turn === 'w' ? 'b' : 'w');
        finish(winSide, 'Партия завершена!');
        return;
      }
    }
    sec = tc; draw();
    if (mode === 'bot' && turn === 'b' && !over) {
      setTimeout(botStep, spd * 1000);
    }
  }

  function botStep(){
    if (over || turn !== 'b' || !window.ECH_GAMES) return;
    if (game === 'chs') {
      var bm = window.ECH_GAMES.pickChessBotMove(chs, lvl);
      if (!bm) return;
      var cols = 'abcdefgh';
      var fc = cols.indexOf(bm.from.charAt(0)), fr = 8 - parseInt(bm.from.charAt(1), 10);
      var tc2 = cols.indexOf(bm.to.charAt(0)), tr = 8 - parseInt(bm.to.charAt(1), 10);
      doMove(fr, fc, { r: tr, c: tc2 }, bm.promotion || 'q');
    } else {
      var pick = window.ECH_GAMES.pickCheckersBotMove(board, 'b', game, lvl);
      if (!pick) return;
      doMove(pick.fr, pick.fc, pick.to);
    }
  }

  function finish(win, reason){
    over = true; clearInterval(tmr); ST.games++;
    var isWin = win === 'w';
    var catKey = (game === 'chs') ? 'chs' : (game === 'rus' ? 'rus' : 'int');
    if (isWin) {
      playSfx('win');
      ST.wins++; ST.streak++;
      ST.elo[catKey] = (ST.elo[catKey] || 1200) + 15;
      ST.demo += 25;
      if (tourRun) {
        ST.tourStep++;
        if (ST.tourStep > 3) {
          ST.tourStep = 1; ST.trophies++; ST.demo += 150;
          ST.elo[catKey] += 35;
          reason = 'КУБОК ВАШ! +150 DEMO';
        }
      }
    } else if (win === 'b') {
      ST.streak = 0;
      ST.elo[catKey] = Math.max(800, (ST.elo[catKey] || 1200) - 10);
      if (tourRun) ST.tourStep = 1;
    }
    ST.hist.unshift((isWin ? '🏆 Победа' : (win === 'draw' ? '🤝 Ничья' : '❌ Поражение')) + ' • ' + reason);
    if (ST.hist.length > 12) ST.hist.pop();
    save();
    document.getElementById('res-ico').innerText = isWin ? '🏆' : '⚔️';
    document.getElementById('res-ttl').innerText = isWin ? 'ПОБЕДА!' : (win === 'draw' ? 'НИЧЬЯ' : 'ПОРАЖЕНИЕ');
    document.getElementById('res-sub').innerText = reason + (isWin ? ' (+15 ELO • +25 DEMO)' : '');
    document.getElementById('m-res').classList.add('show');
  }

  function askAI(qText){
    var inp = document.getElementById('ai-in');
    var q = (qText || (inp ? inp.value : '')).trim();
    if (!q) return;
    if (inp && !qText) inp.value = '';
    var log = document.getElementById('ai-log');
    if (!log) return;
    log.innerHTML += '<div style="margin-top:8px;color:var(--gold)"><b>Вы:</b> ' + q + '</div>';
    var ans = (window.ECH_AI && window.ECH_AI.reply) ? window.ECH_AI.reply(q, ST) : 'ИИ готов помочь с правилами и тактикой.';
    log.innerHTML += '<div style="margin-top:4px;color:#e2e8f0"><b>🤖 Echelon AI:</b> ' + ans + '</div>';
    log.scrollTop = log.scrollHeight;
  }

  function handleBoardTap(sq){
    if (!sq || over || (mode === 'bot' && turn === 'b')) return;
    var r = parseInt(sq.getAttribute('data-r'), 10);
    var c = parseInt(sq.getAttribute('data-c'), 10);
    var hit = moves.find(function(m){ return m.r === r && m.c === c; });
    if (sel && hit) { doMove(sel.r, sel.c, hit); return; }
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
    } else if (window.ECH_GAMES) {
      var all = window.ECH_GAMES.getAllCheckersMoves(board, turn, game);
      var my = all.filter(function(x){ return x.fr === r && x.fc === c; });
      if (my.length) {
        sel = { r: r, c: c };
        moves = my.map(function(x){ return x.to; });
        draw();
      }
    }
  }

  function handlePuzzleTap(sq){
    var r = parseInt(sq.getAttribute('data-pr'), 10);
    var c = parseInt(sq.getAttribute('data-pc'), 10);
    var hit = puzMoves.find(function(m){ return m.r === r && m.c === c; });
    if (puzSel && hit) {
      var p = puzState[puzSel.r][puzSel.c];
      puzState[hit.r][hit.c] = p; puzState[puzSel.r][puzSel.c] = null;
      if (hit.cap) puzState[hit.cap.r][hit.cap.c] = null;
      puzSel = null; puzMoves = [];
      drawPuzzle();
      var list = (window.ECH_GAMES && window.ECH_GAMES.PUZZLES) || [];
      var curPuz = list[puzIdx];
      if (curPuz && hit.cap) {
        playSfx('win');
        if (ST.solvedPuz.indexOf(puzIdx) === -1) {
          ST.solvedPuz.push(puzIdx);
          ST.demo += 25;
          save();
          toast('🎉 Верно! +25 DEMO начислено!');
        } else {
          toast('✅ Задача решена верно!');
        }
      } else {
        toast('❌ Попробуйте найти ударный ход со взятием!');
        setTimeout(function(){ loadPuzzle(puzIdx); }, 900);
      }
      return;
    }
    if (puzState[r] && puzState[r][c] && puzState[r][c].s === 'w' && window.ECH_GAMES) {
      puzSel = { r: r, c: c };
      puzMoves = window.ECH_GAMES.getCheckersPieceMoves(puzState, r, c, 'int');
      drawPuzzle();
    }
  }

  document.addEventListener('click', function(e){
    var sq = e.target.closest('#board .sq');
    if (sq) { handleBoardTap(sq); return; }

    var psq = e.target.closest('#puz-board .sq');
    if (psq) { handlePuzzleTap(psq); return; }

    var el = e.target.closest('[data-act]');
    if (!el) return;
    var act = el.getAttribute('data-act');
    var arg = el.getAttribute('data-arg');

    if (act === 'nav') {
      document.querySelectorAll('.scr').forEach(function(s){ s.classList.remove('act'); });
      document.querySelectorAll('.nav-i').forEach(function(n){ n.classList.remove('on'); });
      var target = document.getElementById('scr-' + arg);
      if (target) target.classList.add('act');
      var ni = document.getElementById('n-' + arg);
      if (ni) ni.classList.add('on');
      if (arg === 'puz') loadPuzzle(puzIdx);
      if (arg === 'skins') { previewTheme = ST.theme; previewSkin = ST.skin; renderSkinsUI(); }
    } else if (act === 'openModal') {
      if (arg === 'm-quest') renderQuests();
      var m = document.getElementById(arg);
      if (m) m.classList.add('show');
    } else if (act === 'closeModal') {
      var cm = document.getElementById(arg);
      if (cm) cm.classList.remove('show');
    } else if (act === 'setGame') {
      game = arg;
      ['int','rus','giv','chs'].forEach(function(x){
        var b = document.getElementById('g-' + x);
        if (b) b.classList.toggle('on', x === arg);
      });
    } else if (act === 'setMode') {
      mode = arg;
      ['bot','frd'].forEach(function(x){
        var b = document.getElementById('m-' + x);
        if (b) b.classList.toggle('on', x === arg);
      });
      var bc = document.getElementById('bot-cfg');
      if (bc) bc.classList.toggle('hide', arg !== 'bot');
    } else if (act === 'setTC') {
      tc = parseInt(arg, 10);
      ['15','30','180'].forEach(function(x){
        var b = document.getElementById('tc-' + x);
        if (b) b.classList.toggle('on', x === arg);
      });
    } else if (act === 'setLvl') {
      lvl = parseInt(arg, 10);
      ['1','2','3'].forEach(function(x){
        var b = document.getElementById('lv-' + x);
        if (b) b.classList.toggle('on', x === arg);
      });
    } else if (act === 'setSpd') {
      spd = parseInt(arg, 10);
      ['1','2','3','4','5'].forEach(function(x){
        var b = document.getElementById('spd-' + x);
        if (b) b.classList.toggle('on', x === arg);
      });
    } else if (act === 'startMatch' || act === 'startTour') {
      tourRun = (act === 'startTour');
      var ot = document.getElementById('opp-title');
      if (ot) ot.innerText = tourRun ? '🏆 Соперник Кубка' : (mode === 'frd' ? '👥 Игрок 2' : '🤖 Echelon AI');
      document.querySelectorAll('.scr').forEach(function(s){ s.classList.remove('act'); });
      document.getElementById('scr-arena').classList.add('act');
      initBoard();
    } else if (act === 'toggleSound') {
      ST.sound = !ST.sound; save();
      el.innerText = ST.sound ? '🔊 Звук: ВКЛ' : '🔇 Звук: ВЫКЛ';
    } else if (act === 'toggleZen') {
      var ap = document.getElementById('arena-panel');
      if (ap) ap.classList.toggle('hide');
    } else if (act === 'useHint') {
      if (game === 'chs' && chs) {
        var ms = chs.moves({ verbose: true });
        if (ms.length) toast('💡 Попробуйте ход: ' + ms[0].from + ' → ' + ms[0].to);
      } else if (window.ECH_GAMES) {
        var hm = window.ECH_GAMES.pickCheckersBotMove(board, turn, game, 2);
        if (hm) {
          sel = { r: hm.fr, c: hm.fc }; moves = [hm.to]; draw();
          toast('💡 Лучший ход подсвечен на доске!');
        }
      }
    } else if (act === 'offerDraw') {
      if (mode === 'bot') toast('🤖 ИИ отклонил ничью!');
      else finish('draw', 'Ничья по соглашению');
    } else if (act === 'exitArena') {
      clearInterval(tmr);
      document.querySelectorAll('.scr').forEach(function(s){ s.classList.remove('act'); });
      document.getElementById('scr-home').classList.add('act');
    } else if (act === 'promo') {
      document.getElementById('m-promo').classList.remove('show');
      if (pendingPromo) {
        var pp = pendingPromo; pendingPromo = null;
        doMove(pp.fr, pp.fc, pp.mv, arg);
      }
    } else if (act === 'nextPuz') {
      loadPuzzle(puzIdx + 1);
    } else if (act === 'setTheme') {
      previewTheme = arg;
      if (ST.ownedThemes.indexOf(arg) !== -1) {
        ST.theme = arg; applyLook(); save();
        toast('🎨 Тема «' + THEMES[arg].name + '» применена!');
      } else {
        applyLook(previewTheme, previewSkin);
        renderSkinsUI();
        toast('👀 Режим примерки. Нажмите «Купить» ниже, чтобы разблокировать!');
      }
    } else if (act === 'setSkin') {
      previewSkin = arg;
      if (ST.ownedSkins.indexOf(arg) !== -1) {
        ST.skin = arg; applyLook(); save();
        toast('✨ Стиль «' + SKINS[arg].name + '» применён!');
      } else {
        applyLook(previewTheme, previewSkin);
        renderSkinsUI();
        toast('👀 Режим примерки. Нажмите «Купить» ниже, чтобы разблокировать!');
      }
    } else if (act === 'askBuy') {
      var parts = arg.split(':');
      var kind = parts[0], key = parts[1];
      var item = kind === 'theme' ? THEMES[key] : SKINS[key];
      if (!item) return;
      pendingBuy = { kind: kind, key: key, cost: item.cost, name: item.name };
      var bt = document.getElementById('buy-confirm-txt');
      if (bt) bt.innerText = 'Вы действительно хотите купить «' + item.name + '» за ' + item.cost + ' DEMO?';
      document.getElementById('m-buy').classList.add('show');
    } else if (act === 'confirmBuy') {
      document.getElementById('m-buy').classList.remove('show');
      if (!pendingBuy) return;
      if (ST.demo < pendingBuy.cost) {
        toast('❌ Недостаточно DEMO! Крутите колесо или решайте задачи.');
        pendingBuy = null; return;
      }
      ST.demo -= pendingBuy.cost;
      if (pendingBuy.kind === 'theme') {
        ST.ownedThemes.push(pendingBuy.key);
        ST.theme = pendingBuy.key; previewTheme = pendingBuy.key;
      } else {
        ST.ownedSkins.push(pendingBuy.key);
        ST.skin = pendingBuy.key; previewSkin = pendingBuy.key;
      }
      pendingBuy = null;
      applyLook(); save();
      toast('🎉 Покупка подтверждена! Скин активирован.');
    } else if (act === 'setTopCat') {
      topCat = arg; renderLeaderboard();
    } else if (act === 'viewProfile') {
      openPlayerProfile(arg);
    } else if (act === 'inviteFriend') {
      var link = window.location.origin + window.location.pathname + '?ref=' + ST.id;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).catch(function(){});
      }
      ST.demo += 10; save();
      toast('🔗 Ссылка-приглашение скопирована! (+10 DEMO бонус)');
    } else if (act === 'addFriend') {
      var fi = document.getElementById('friend-in');
      var q = fi ? fi.value.trim() : '';
      if (q.length < 2) { toast('Введите ник или ID друга!'); return; }
      var nid = q.toUpperCase().indexOf('ECH-') === 0 ? q.toUpperCase() : makeId();
      var fnick = q.toUpperCase().indexOf('ECH-') === 0 ? ('Игрок_' + nid.slice(-3)) : q;
      var fObj = {
        id: nid, nick: fnick, flag: '🇷🇺', avatar: '🦁', avatarImg: '',
        elo: { int: 1210, rus: 1200, chs: 1205 }, demo: 120, trophies: 1, wins: 3, games: 5
      };
      ST.friends.unshift(fObj);
      if (!ST.players.some(function(x){ return x.id === nid; })) ST.players.push(fObj);
      if (fi) fi.value = '';
      save(); toast('✅ ' + fnick + ' добавлен в друзья!');
    } else if (act === 'addFriendByObj') {
      var pl = ST.players.find(function(x){ return x.id === arg; });
      if (pl && !ST.friends.some(function(x){ return x.id === arg; })) {
        ST.friends.unshift(pl); save(); openPlayerProfile(arg);
        toast('✅ Добавлен в друзья!');
      }
    } else if (act === 'challengeFriend') {
      document.getElementById('m-view-prof').classList.remove('show');
      var pl2 = ST.friends.find(function(x){ return x.id === arg; }) || ST.players.find(function(x){ return x.id === arg; });
      mode = 'frd'; tourRun = false;
      var ot2 = document.getElementById('opp-title');
      if (ot2) ot2.innerText = '⚔️ Матч с ' + (pl2 ? pl2.nick : 'Другом');
      document.querySelectorAll('.scr').forEach(function(s){ s.classList.remove('act'); });
      document.getElementById('scr-arena').classList.add('act');
      initBoard();
    } else if (act === 'pickAv') {
      ST.avatar = arg; ST.avatarImg = '';
      populateSelects(); save(); toast('✅ Аватар обновлён!');
    } else if (act === 'saveNick') {
      var v = document.getElementById('in-nick').value.trim();
      if (v.length >= 2) ST.nick = v;
      ST.flag = document.getElementById('in-flag').value;
      ST.lang = document.getElementById('in-lang').value;
      save(); toast('✅ Профиль сохранён!');
    } else if (act === 'sendClub') {
      var ci = document.getElementById('club-in');
      if (ci && ci.value.trim()) {
        ST.club.unshift(ST.flag + ' <b>' + ST.nick + ':</b> ' + ci.value.trim());
        if (ST.club.length > 20) ST.club.pop();
        ci.value = ''; save();
      }
    } else if (act === 'aiAsk') {
      askAI(arg || '');
    } else if (act === 'doSpin') {
      var d = new Date().toDateString();
      if (ST.spinDate === d) { toast('Вы уже крутили колесо сегодня!'); return; }
      var w = document.getElementById('wheel-ico');
      if (w) w.style.transform = 'rotate(720deg)';
      ST.spinDate = d; ST.demo += 60;
      ST.elo.int += 5; ST.elo.rus += 5; ST.elo.chs += 5;
      save();
      var sm = document.getElementById('spin-msg');
      if (sm) sm.innerText = '🎉 Выигрыш: +60 DEMO и +5 ELO ко всем дисциплинам!';
      toast('🎡 +60 DEMO!');
    } else if (act === 'addDemo') {
      ST.demo += 100; save(); toast('💰 +100 DEMO зачислено!');
    } else if (act === 'claimQ') {
      var qp = arg.split(':');
      if (ST.claimed.indexOf(qp[0]) === -1) {
        ST.claimed.push(qp[0]);
        ST.demo += parseInt(qp[1] || '30', 10);
        save(); renderQuests();
        toast('🎉 Награда получена!');
      }
    } else if (act === 'rematch') {
      document.getElementById('m-res').classList.remove('show');
      initBoard();
    } else if (act === 'closeRes') {
      document.getElementById('m-res').classList.remove('show');
      document.querySelectorAll('.scr').forEach(function(s){ s.classList.remove('act'); });
      document.getElementById('scr-home').classList.add('act');
    }
  });

  var aiInput = document.getElementById('ai-in');
  if (aiInput) {
    aiInput.addEventListener('keydown', function(e){
      if (e.key === 'Enter') askAI('');
    });
  }

  var fileInput = document.getElementById('in-av-file');
  if (fileInput) {
    fileInput.addEventListener('change', function(e){
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(ev){
        var img = new Image();
        img.onload = function(){
          var cv = document.createElement('canvas');
          cv.width = 128; cv.height = 128;
          var ctx = cv.getContext('2d');
          var min = Math.min(img.width, img.height);
          var sx = (img.width - min) / 2, sy = (img.height - min) / 2;
          ctx.drawImage(img, sx, sy, min, min, 0, 0, 128, 128);
          ST.avatarImg = cv.toDataURL('image/jpeg', 0.8);
          populateSelects(); save();
          toast('📷 Фото из галереи установлено как аватар!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  populateSelects();
  applyLook();
  save();
})();
