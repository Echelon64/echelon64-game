(function() {
  var STORE_KEY = 'echelon_album_v1';
  var state = {
    owned: ['chk_classic', 'chk_ru', 'crn_gold', 'av_1'],
    equipped: { chk: 'chk_classic', crn: 'crn_gold', av: 'av_1' },
    dupPts: 45,
    freeReadyAt: 0,
    customAvatar: ''
  };

  try {
    var saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    if (Array.isArray(saved.owned)) state.owned = saved.owned;
    if (saved.equipped) state.equipped = Object.assign(state.equipped, saved.equipped);
    if (typeof saved.dupPts === 'number') state.dupPts = saved.dupPts;
    if (typeof saved.freeReadyAt === 'number') state.freeReadyAt = saved.freeReadyAt;
    if (saved.customAvatar) state.customAvatar = saved.customAvatar;
  } catch (e) {}

  function saveAlbum() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
    applyEquippedToGame();
  }

  function getDemoBalance() {
    try {
      var v3 = JSON.parse(localStorage.getItem('echelon_v3') || '{}');
      if (typeof v3.demo === 'number') return Math.floor(v3.demo);
    } catch (e) {}
    return 100;
  }

  function setDemoBalance(val) {
    val = Math.max(0, Math.floor(val));
    try {
      var v3 = JSON.parse(localStorage.getItem('echelon_v3') || '{}');
      v3.demo = val;
      localStorage.setItem('echelon_v3', JSON.stringify(v3));
    } catch (e) {}
    document.querySelectorAll('button, div, span').forEach(function(el) {
      if (el.children.length === 0 && /^\d+\s*DEMO$/.test(el.textContent.trim())) {
        el.textContent = val + ' DEMO';
      }
    });
  }

  function makeCheckerSVG(type, c1, c2, accent, label) {
    var inner = '';
    if (type === 'flag_h') {
      inner = '<clipPath id="cl_' + label + '"><circle cx="50" cy="50" r="32"/></clipPath>' +
              '<g clip-path="url(#cl_' + label + ')">' +
              '<rect x="18" y="18" width="64" height="21.3" fill="' + c1 + '"/>' +
              '<rect x="18" y="39.3" width="64" height="21.3" fill="' + c2 + '"/>' +
              '<rect x="18" y="60.6" width="64" height="21.4" fill="' + accent + '"/></g>';
    } else if (type === 'flag_v') {
      inner = '<clipPath id="cl_' + label + '"><circle cx="50" cy="50" r="32"/></clipPath>' +
              '<g clip-path="url(#cl_' + label + ')">' +
              '<rect x="18" y="18" width="21.3" height="64" fill="' + c1 + '"/>' +
              '<rect x="39.3" y="18" width="21.3" height="64" fill="' + c2 + '"/>' +
              '<rect x="60.6" y="18" width="21.4" height="64" fill="' + accent + '"/></g>';
    } else if (type === 'crystal') {
      inner = '<circle cx="50" cy="50" r="32" fill="url(#g_' + label + ')"/>' +
              '<polygon points="50,20 74,38 66,72 34,72 26,38" fill="none" stroke="#fff" stroke-opacity="0.75" stroke-width="2"/>' +
              '<polygon points="50,28 65,42 58,64 42,64 35,42" fill="#fff" fill-opacity="0.28"/>';
    } else if (type === 'vortex') {
      inner = '<circle cx="50" cy="50" r="32" fill="' + c1 + '"/>' +
              '<circle cx="50" cy="50" r="24" fill="none" stroke="' + c2 + '" stroke-width="4" stroke-dasharray="12 6"/>' +
              '<circle cx="50" cy="50" r="14" fill="none" stroke="' + accent + '" stroke-width="3"/>' +
              '<circle cx="50" cy="50" r="6" fill="' + accent + '"/>';
    } else {
      inner = '<circle cx="50" cy="50" r="32" fill="' + c1 + '"/>' +
              '<circle cx="50" cy="50" r="23" fill="none" stroke="' + c2 + '" stroke-width="2.5"/>' +
              '<polygon points="50,30 55,44 70,44 58,53 62,67 50,58 38,67 42,53 30,44 45,44" fill="' + accent + '"/>';
    }
    return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block;">' +
           '<defs><radialGradient id="g_' + label + '" cx="35%" cy="30%" r="70%">' +
           '<stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="' + c1 + '"/><stop offset="100%" stop-color="' + c2 + '"/></radialGradient></defs>' +
           '<circle cx="50" cy="53" r="42" fill="rgba(0,0,0,0.45)"/>' +
           '<circle cx="50" cy="50" r="42" fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
           '<circle cx="50" cy="50" r="36" fill="#1e293b"/>' + inner +
           '<ellipse cx="42" cy="34" rx="16" ry="7" fill="rgba(255,255,255,0.32)" transform="rotate(-20 42 34)"/></svg>';
  }

  function makeCrownSVG(stars, colorA, colorB, gem) {
    var arch = stars >= 4 ? '<path d="M24,62 Q50,14 76,62" fill="none" stroke="' + colorA + '" stroke-width="5"/><circle cx="50" cy="24" r="5" fill="' + gem + '"/>' : '';
    var spikes = stars === 1
      ? 'M22,68 L26,42 L40,56 L50,36 L60,56 L74,42 L78,68 Z'
      : 'M20,68 L22,36 L35,52 L50,30 L65,52 L78,36 L80,68 Z';
    return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block;">' +
           '<ellipse cx="50" cy="76" rx="30" ry="7" fill="rgba(0,0,0,0.4)"/>' + arch +
           '<path d="' + spikes + '" fill="' + colorA + '" stroke="' + colorB + '" stroke-width="3" stroke-linejoin="round"/>' +
           '<rect x="20" y="64" width="60" height="10" rx="4" fill="' + colorB + '"/>' +
           '<circle cx="50" cy="56" r="4.5" fill="' + gem + '"/>' +
           '<circle cx="34" cy="69" r="2.8" fill="' + gem + '"/><circle cx="50" cy="69" r="3.2" fill="' + gem + '"/><circle cx="66" cy="69" r="2.8" fill="' + gem + '"/></svg>';
  }

  function makeAvatarSVG(seed, stars, bg1, bg2, acc, hat, glasses) {
    var hatSvg = hat === 'fedora'
      ? '<ellipse cx="50" cy="30" rx="30" ry="6" fill="#1e293b"/><path d="M30,30 Q50,12 70,30 Z" fill="#334155"/>'
      : (hat === 'keffiyeh' ? '<path d="M24,34 Q50,14 76,34 L80,78 L66,78 L64,44 L36,44 L34,78 L20,78 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/><ellipse cx="50" cy="29" rx="22" ry="4" fill="#0f172a"/>' : '');
    var glSvg = glasses
      ? '<rect x="33" y="43" width="14" height="9" rx="3" fill="#0f172a" stroke="' + acc + '" stroke-width="1.8"/>' +
        '<rect x="53" y="43" width="14" height="9" rx="3" fill="#0f172a" stroke="' + acc + '" stroke-width="1.8"/>' +
        '<line x1="47" y1="47" x2="53" y2="47" stroke="' + acc + '" stroke-width="1.8"/>'
      : '<circle cx="40" cy="47" r="2.3" fill="#0f172a"/><circle cx="60" cy="47" r="2.3" fill="#0f172a"/>';
    return '<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block;">' +
           '<defs><linearGradient id="av_' + seed + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + bg1 + '"/><stop offset="100%" stop-color="' + bg2 + '"/></linearGradient></defs>' +
           '<rect width="100" height="100" rx="14" fill="url(#av_' + seed + ')"/>' +
           '<path d="M22,94 Q50,68 78,94 Z" fill="#1e293b" stroke="' + acc + '" stroke-width="1.5"/>' +
           '<ellipse cx="50" cy="48" rx="17" ry="21" fill="#e2e8f0"/>' +
           '<path d="M33,42 Q50,24 67,42 Q64,30 50,29 Q36,30 33,42 Z" fill="#0f172a"/>' +
           glSvg + '<path d="M44,58 Q50,62 56,58" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"/>' +
           hatSvg + '</svg>';
  }

  var CATALOG = [
    // CHECKERS (1..5 stars + country flags)
    { id: 'chk_classic', cat: 'chk', name: 'Классика Арены', stars: 1, pts: 50, svg: makeCheckerSVG('star', '#f8fafc', '#94a3b8', '#f59e0b', 'c1') },
    { id: 'chk_ru', cat: 'chk', name: 'Флаг: Россия', stars: 3, pts: 300, svg: makeCheckerSVG('flag_h', '#ffffff', '#1d4ed8', '#dc2626', 'fru') },
    { id: 'chk_kz', cat: 'chk', name: 'Флаг: Казахстан', stars: 3, pts: 300, svg: makeCheckerSVG('flag_h', '#0ea5e9', '#facc15', '#0ea5e9', 'fkz') },
    { id: 'chk_by', cat: 'chk', name: 'Флаг: Беларусь', stars: 3, pts: 300, svg: makeCheckerSVG('flag_h', '#dc2626', '#dc2626', '#16a34a', 'fby') },
    { id: 'chk_uz', cat: 'chk', name: 'Флаг: Узбекистан', stars: 3, pts: 300, svg: makeCheckerSVG('flag_h', '#0284c7', '#ffffff', '#16a34a', 'fuz') },
    { id: 'chk_de', cat: 'chk', name: 'Флаг: Германия', stars: 3, pts: 300, svg: makeCheckerSVG('flag_h', '#0f172a', '#dc2626', '#facc15', 'fde') },
    { id: 'chk_fr', cat: 'chk', name: 'Флаг: Франция', stars: 3, pts: 300, svg: makeCheckerSVG('flag_v', '#1d4ed8', '#ffffff', '#dc2626', 'ffr') },
    { id: 'chk_it', cat: 'chk', name: 'Флаг: Италия', stars: 3, pts: 300, svg: makeCheckerSVG('flag_v', '#16a34a', '#ffffff', '#dc2626', 'fit') },
    { id: 'chk_ae', cat: 'chk', name: 'Флаг: ОАЭ', stars: 3, pts: 300, svg: makeCheckerSVG('flag_h', '#16a34a', '#ffffff', '#0f172a', 'fae') },
    { id: 'chk_vortex', cat: 'chk', name: 'Хром-Турбина', stars: 2, pts: 175, svg: makeCheckerSVG('vortex', '#334155', '#e2e8f0', '#38bdf8', 'cvx') },
    { id: 'chk_dragon', cat: 'chk', name: 'Драконий Вихрь', stars: 4, pts: 790, svg: makeCheckerSVG('vortex', '#7f1d1d', '#f59e0b', '#fef08a', 'cdr') },
    { id: 'chk_sapphire', cat: 'chk', name: 'Хрустальный Сапфир', stars: 5, pts: 1990, svg: makeCheckerSVG('crystal', '#2563eb', '#0f172a', '#93c5fd', 'csp') },
    { id: 'chk_obsidian', cat: 'chk', name: 'Чёрный Бриллиант', stars: 5, pts: 2387, svg: makeCheckerSVG('crystal', '#475569', '#020617', '#f8fafc', 'cob') },
    { id: 'chk_diamond', cat: 'chk', name: 'Бриллиант Абсолюта', stars: 5, pts: 2500, svg: makeCheckerSVG('crystal', '#fef08a', '#d97706', '#ffffff', 'cdm') },

    // CROWNS / KINGS (1..5 stars)
    { id: 'crn_gold', cat: 'crn', name: 'Золотой Венец', stars: 1, pts: 60, svg: makeCrownSVG(1, '#fbbf24', '#b45309', '#ef4444') },
    { id: 'crn_silver', cat: 'crn', name: 'Серебряная Диадема', stars: 2, pts: 155, svg: makeCrownSVG(2, '#e2e8f0', '#64748b', '#38bdf8') },
    { id: 'crn_emerald', cat: 'crn', name: 'Тиара Стража', stars: 3, pts: 299, svg: makeCrownSVG(3, '#34d399', '#065f46', '#fbbf24') },
    { id: 'crn_ruby', cat: 'crn', name: 'Барочная Корона', stars: 4, pts: 560, svg: makeCrownSVG(4, '#f59e0b', '#78350f', '#dc2626') },
    { id: 'crn_royal', cat: 'crn', name: 'Императорский Купол', stars: 5, pts: 1450, svg: makeCrownSVG(5, '#fde047', '#92400e', '#ec4899') },
    { id: 'crn_monarch', cat: 'crn', name: 'Абсолютный Монарх', stars: 5, pts: 2200, svg: makeCrownSVG(5, '#ffffff', '#475569', '#38bdf8') },

    // STUDIO AVATARS (1..5 stars)
    { id: 'av_1', cat: 'av', name: 'Дебютант Арены', stars: 1, pts: 55, svg: makeAvatarSVG('1', 1, '#334155', '#0f172a', '#94a3b8', '', false) },
    { id: 'av_2', cat: 'av', name: 'Тактик Клуба', stars: 2, pts: 178, svg: makeAvatarSVG('2', 2, '#1e3a8a', '#0f172a', '#38bdf8', '', true) },
    { id: 'av_3', cat: 'av', name: 'Мастер Блица', stars: 3, pts: 368, svg: makeAvatarSVG('3', 3, '#065f46', '#0f172a', '#34d399', '', false) },
    { id: 'av_4', cat: 'av', name: 'Детектив Доски', stars: 4, pts: 540, svg: makeAvatarSVG('4', 4, '#78350f', '#0f172a', '#f59e0b', 'fedora', true) },
    { id: 'av_5', cat: 'av', name: 'Леди Шляпа', stars: 4, pts: 903, svg: makeAvatarSVG('5', 4, '#581c87', '#0f172a', '#e879f9', 'fedora', false) },
    { id: 'av_6', cat: 'av', name: 'Неоновый Босс', stars: 5, pts: 1931, svg: makeAvatarSVG('6', 5, '#b45309', '#0f172a', '#fde047', '', true) },
    { id: 'av_7', cat: 'av', name: 'Шейх Арены', stars: 5, pts: 2499, svg: makeAvatarSVG('7', 5, '#92400e', '#1e293b', '#fbbf24', 'keffiyeh', false) }
  ];

  function getItem(id) {
    return CATALOG.find(function(x) { return x.id === id; }) || CATALOG[0];
  }

  function starsStr(n) {
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }

  function applyEquippedToGame() {
    var chk = getItem(state.equipped.chk);
    var crn = getItem(state.equipped.crn);
    var av = getItem(state.equipped.av);
    window.ECHELON_EQUIPPED = { checker: chk, crown: crn, avatar: av, customAvatar: state.customAvatar };

    if (!state.customAvatar && av) {
      document.querySelectorAll('#arena-av, .hdr-av, .prof-av').forEach(function(el) {
        el.innerHTML = av.svg;
      });
    }
    var prev = document.getElementById('prev-board') || document.getElementById('preview-board');
    if (prev) {
      prev.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);width:180px;height:180px;margin:0 auto;border:3px solid #f59e0b;border-radius:12px;overflow:hidden;';
      prev.innerHTML = '';
      for (var r = 0; r < 4; r++) {
        for (var c = 0; c < 4; c++) {
          var cell = document.createElement('div');
          var dark = (r + c) % 2 === 1;
          cell.style.cssText = 'display:flex;align-items:center;justify-content:center;position:relative;background:' + (dark ? '#1e3a8a' : '#dbeafe') + ';';
          if (dark && (r === 0 || r === 3)) {
            var wrap = document.createElement('div');
            wrap.style.cssText = 'width:82%;height:82%;position:relative;';
            wrap.innerHTML = chk.svg + (r === 3 ? '<div style="position:absolute;inset:12%;pointer-events:none;">' + crn.svg + '</div>' : '');
            cell.appendChild(wrap);
          }
          prev.appendChild(cell);
        }
      }
    }
  }

  function openSpinOverlay(packType, count) {
    var cost = packType === 'free' ? 0 : (packType === 'rare' ? (count === 10 ? 200 : 25) : (count === 10 ? 500 : 60));
    var bal = getDemoBalance();
    if (cost > 0 && bal < cost) {
      alert('Недостаточно DEMO! Требуется: ' + cost + ' DEMO');
      return;
    }
    if (packType === 'free') {
      if (Date.now() < state.freeReadyAt) {
        alert('Бесплатный пак перезаряжается! Попробуйте позже.');
        return;
      }
      state.freeReadyAt = Date.now() + 4 * 3600 * 1000;
    } else {
      setDemoBalance(bal - cost);
    }

    var pool = CATALOG.filter(function(it) {
      if (packType === 'free') return it.stars <= 2;
      if (packType === 'rare') return it.stars <= 3;
      return it.stars >= 3;
    });

    var drops = [];
    for (var i = 0; i < count; i++) {
      var pick = pool[Math.floor(Math.random() * pool.length)];
      var isDup = state.owned.indexOf(pick.id) !== -1;
      if (!isDup) state.owned.push(pick.id);
      else state.dupPts = Math.min(250, state.dupPts + pick.stars * 15);
      drops.push({ item: pick, dup: isDup });
    }
    saveAlbum();

    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(2,6,23,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px;';
    ov.innerHTML =
      '<div style="color:#fbbf24;font-weight:900;font-size:20px;margin-bottom:12px;text-align:center;">✨ РЕЗУЛЬТАТ ОТКРЫТИЯ (' + count + ')</div>' +
      '<div style="display:grid;grid-template-columns:repeat(' + (count > 1 ? 3 : 1) + ',1fr);gap:10px;max-width:360px;width:100%;max-height:65vh;overflow-y:auto;">' +
      drops.map(function(d) {
        var gold = d.item.stars >= 4;
        return '<div style="background:' + (gold ? 'linear-gradient(180deg,#78350f,#1e293b)' : '#1e293b') + ';border:2px solid ' + (gold ? '#fbbf24' : '#475569') + ';border-radius:14px;padding:10px;text-align:center;">' +
               '<div style="width:68px;height:68px;margin:0 auto 6px;">' + d.item.svg + '</div>' +
               '<div style="color:#fff;font-weight:700;font-size:12px;">' + d.item.name + '</div>' +
               '<div style="color:#fbbf24;font-size:11px;">' + starsStr(d.item.stars) + '</div>' +
               '<div style="color:' + (d.dup ? '#94a3b8' : '#10b981') + ';font-size:10px;margin-top:3px;">' + (d.dup ? 'Дубликат (+очки)' : 'НОВЫЙ СКИН!') + '</div></div>';
      }).join('') +
      '</div>' +
      '<button type="button" id="close-spin-btn" style="margin-top:16px;padding:12px 32px;border-radius:12px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#0f172a;font-weight:900;font-size:15px;">ЗАБРАТЬ В АЛЬБОМ</button>';
    document.body.appendChild(ov);
    document.getElementById('close-spin-btn').onclick = function() { ov.remove(); renderAlbumHub(); };
  }

  function renderAlbumHub() {
    var scr = document.getElementById('scr-skins') || document.getElementById('scr-shop');
    if (!scr) return;
    var hub = document.getElementById('echelon-album-hub');
    if (!hub) {
      hub = document.createElement('div');
      hub.id = 'echelon-album-hub';
      hub.style.cssText = 'margin-top:12px;';
      scr.appendChild(hub);
    }
    var activeTab = hub.dataset.tab || 'chk';
    var totalPts = state.owned.reduce(function(s, id) { return s + getItem(id).pts; }, 0);
    var freeAvail = Date.now() >= state.freeReadyAt;

    hub.innerHTML =
      '<div style="background:linear-gradient(180deg,#1e293b,#0f172a);border:2px solid #f59e0b;border-radius:16px;padding:12px;margin-bottom:12px;">' +
        '<div style="text-align:center;color:#fbbf24;font-weight:900;font-size:15px;margin-bottom:10px;">🎰 ЦЕНТР ВИЗУАЛИЗАЦИИ (ПАКИ)</div>' +
        '<div style="background:linear-gradient(135deg,#d97706,#92400e);border:2px solid #fde047;border-radius:12px;padding:10px;margin-bottom:8px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<div><div style="color:#fff;font-weight:900;font-size:14px;">ЛЕГЕНДАРНЫЙ ЭФФЕКТ</div><div style="color:#fde047;font-size:12px;">★★★ — ★★★★★ (5★ Шашки, Дамки, Аватары)</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;margin-top:8px;">' +
            '<button type="button" id="spin-leg-1" style="flex:1;padding:9px;border-radius:10px;border:none;background:#16a34a;color:#fff;font-weight:800;font-size:12px;">1 Эффект • 60 DEMO</button>' +
            '<button type="button" id="spin-leg-10" style="flex:1;padding:9px;border-radius:10px;border:2px solid #fde047;background:#15803d;color:#fff;font-weight:900;font-size:12px;">10 Эффектов • 500 DEMO (Выгодно!)</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;margin-bottom:8px;">' +
          '<button type="button" id="spin-rare-1" style="flex:1;padding:10px;border-radius:11px;border:1px solid #38bdf8;background:#0369a1;color:#fff;font-weight:800;font-size:12px;">РЕДКИЙ (★-★★★)<br>25 DEMO</button>' +
          '<button type="button" id="spin-free-1" style="flex:1;padding:10px;border-radius:11px;border:1px solid #94a3b8;background:#334155;color:#fff;font-weight:800;font-size:12px;position:relative;">БЕСПЛАТНЫЙ (★-★★)<br>' + (freeAvail ? '<span style="color:#4ade80;">ОТКРЫТЬ!</span>' : 'Раз в 4ч') +
          (freeAvail ? '<span style="position:absolute;top:-5px;right:-5px;background:#ef4444;color:#fff;border-radius:50%;width:18px;height:18px;font-size:11px;line-height:18px;">!</span>' : '') + '</button>' +
        '</div>' +
        '<div style="background:#0f172a;border:1px solid #334155;border-radius:10px;padding:8px;">' +
          '<div style="display:flex;justify-content:space-between;font-size:11px;color:#cbd5e1;margin-bottom:4px;"><span>Гарантированный уникальный эффект (дубликаты)</span><b>' + state.dupPts + ' / 250</b></div>' +
          '<div style="height:8px;background:#1e293b;border-radius:6px;overflow:hidden;"><div style="height:100%;width:' + Math.min(100, (state.dupPts / 250) * 100) + '%;background:linear-gradient(90deg,#f59e0b,#fde047);"></div></div>' +
          (state.dupPts >= 250 ? '<button type="button" id="claim-unique-btn" style="width:100%;margin-top:6px;padding:7px;border-radius:8px;border:none;background:#f59e0b;color:#0f172a;font-weight:900;font-size:12px;">🎁 ЗАБРАТЬ УНИКАЛЬНЫЙ СКИН</button>' : '') +
        '</div>' +
      '</div>' +

      '<div style="background:#1e293b;border:2px solid #f59e0b;border-radius:16px;padding:12px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<span style="color:#fbbf24;font-weight:900;font-size:15px;">📖 АЛЬБОМ КОЛЛЕКЦИИ</span>' +
          '<span style="color:#fde047;font-size:12px;font-weight:700;">Очки альбома: ' + totalPts + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:6px;margin-bottom:10px;">' +
          [['chk', 'ШАШКИ'], ['crn', 'ДАМКИ'], ['av', 'АВАТАРЫ']].map(function(t) {
            var act = activeTab === t[0];
            return '<button type="button" data-atab="' + t[0] + '" style="flex:1;padding:9px;border-radius:10px;border:none;background:' + (act ? 'linear-gradient(180deg,#facc15,#eab308)' : '#0f172a') + ';color:' + (act ? '#0f172a' : '#cbd5e1') + ';font-weight:900;font-size:12px;">' + t[1] + '</button>';
          }).join('') +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">' +
          CATALOG.filter(function(it) { return it.cat === activeTab; }).map(function(it) {
            var owned = state.owned.indexOf(it.id) !== -1;
            var eq = state.equipped[it.cat] === it.id;
            return '<div data-pick="' + it.id + '" style="background:' + (eq ? 'rgba(245,158,11,.22)' : '#0f172a') + ';border:2px solid ' + (eq ? '#fbbf24' : (owned ? '#475569' : '#1e293b')) + ';border-radius:12px;padding:7px;text-align:center;opacity:' + (owned ? '1' : '0.55') + ';">' +
                   '<div style="width:58px;height:58px;margin:0 auto 4px;">' + it.svg + '</div>' +
                   '<div style="color:#fff;font-size:10px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + it.name + '</div>' +
                   '<div style="color:#fbbf24;font-size:10px;">' + starsStr(it.stars) + '</div>' +
                   '<div style="margin-top:3px;font-size:10px;font-weight:800;color:' + (eq ? '#4ade80' : (owned ? '#38bdf8' : '#94a3b8')) + ';">' + (eq ? '✓ НАДЕТО' : (owned ? it.pts + ' очк.' : '🔒 В паке')) + '</div></div>';
          }).join('') +
        '</div>' +
      '</div>';

    document.getElementById('spin-leg-1').onclick = function() { openSpinOverlay('leg', 1); };
    document.getElementById('spin-leg-10').onclick = function() { openSpinOverlay('leg', 10); };
    document.getElementById('spin-rare-1').onclick = function() { openSpinOverlay('rare', 1); };
    document.getElementById('spin-free-1').onclick = function() { openSpinOverlay('free', 1); };
    var clm = document.getElementById('claim-unique-btn');
    if (clm) {
      clm.onclick = function() {
        var missing = CATALOG.filter(function(it) { return state.owned.indexOf(it.id) === -1; });
        if (!missing.length) { alert('Вы уже собрали всю коллекцию!'); return; }
        var prize = missing[Math.floor(Math.random() * missing.length)];
        state.owned.push(prize.id);
        state.dupPts = 0;
        saveAlbum();
        alert('🎁 Вы получили уникальный скин: ' + prize.name + ' (' + starsStr(prize.stars) + ')!');
        renderAlbumHub();
      };
    }
    hub.querySelectorAll('[data-atab]').forEach(function(b) {
      b.onclick = function() { hub.dataset.tab = b.getAttribute('data-atab'); renderAlbumHub(); };
    });
    hub.querySelectorAll('[data-pick]').forEach(function(card) {
      card.onclick = function() {
        var id = card.getAttribute('data-pick');
        var it = getItem(id);
        if (state.owned.indexOf(id) === -1) {
          alert('Скин «' + it.name + '» можно выбить в Центре визуализации выше!');
          return;
        }
        state.equipped[it.cat] = id;
        saveAlbum();
        renderAlbumHub();
      };
    });
  }

  setInterval(function() {
    applyEquippedToGame();
    if (!document.getElementById('echelon-album-hub')) renderAlbumHub();
  }, 600);
})();
