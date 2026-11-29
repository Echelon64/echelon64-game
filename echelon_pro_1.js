(function() {
  var st = {};
  try { st = JSON.parse(localStorage.getItem('echelon_v3') || '{}'); } catch(e) {}
  st.sound = st.sound !== false;
  st.bTheme = st.bTheme || 'royal_pattern';
  st.pSkin = st.pSkin || 'crest_gold';
  st.ownedThemes = st.ownedThemes || ['royal_pattern', 'marble_vein', 'obsidian_runes'];
  st.ownedSkins = st.ownedSkins || ['crest_gold', 'obsidian_emblem'];

  function save() {
    try { localStorage.setItem('echelon_v3', JSON.stringify(st)); } catch(e) {}
  }

  // --- 1. PREMIUM WEB AUDIO ENGINE (WELCOME CHORD, MENU MELODY, WOOD CLICK) ---
  var actx = null, menuMusicInt = null, welcomed = false;
  function getCtx() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) actx = new AC();
    }
    if (actx && actx.state === 'suspended') actx.resume();
    return actx;
  }

  window.playEchelonSound = function(type) {
    if (!st.sound) return;
    var ctx = getCtx();
    if (!ctx) return;
    var now = ctx.currentTime;
    if (type === 'welcome') {
      [261.63, 329.63, 392.00, 523.25].forEach(function(freq, i) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.09);
        gain.gain.setValueAtTime(0.001, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.09 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.7);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + i * 0.09); osc.stop(now + i * 0.09 + 0.75);
      });
    } else if (type === 'move') {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(75, now + 0.08);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 0.1);
    } else if (type === 'capture' || type === 'win') {
      [440, 554.37, 659.25].forEach(function(f, idx) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + idx * 0.07);
        gain.gain.setValueAtTime(0.09, now + idx * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.35);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(now + idx * 0.07); osc.stop(now + idx * 0.07 + 0.38);
      });
    }
  };

  function startMenuMelody() {
    if (menuMusicInt) return;
    var notes = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 392.00];
    var step = 0;
    menuMusicInt = setInterval(function() {
      if (!st.sound) return;
      var gameScr = document.getElementById('scr-game') || document.getElementById('scr-play');
      if (gameScr && gameScr.style.display !== 'none' && !gameScr.classList.contains('hide')) return;
      var ctx = getCtx();
      if (!ctx || ctx.state !== 'running') return;
      var now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.exponentialRampToValueAtTime(0.025, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(now); osc.stop(now + 1.15);
      step++;
    }, 1250);
  }

  document.addEventListener('pointerdown', function() {
    if (!welcomed) {
      welcomed = true;
      window.playEchelonSound('welcome');
      startMenuMelody();
    }
  }, { once: false });

  // --- 2. GRAPHICAL SKINS WITH ARTWORK & TEXTURES ---
  var BOARD_SKINS = [
    { id: 'royal_pattern', name: 'Королевский орнамент', price: 0, light: '#f3e5ab', dark: '#5c3a21', art: 'radial-gradient(circle at 50% 50%, rgba(245,158,11,0.22) 2px, transparent 3px), repeating-linear-gradient(45deg, rgba(255,255,255,0.05) 0, rgba(255,255,255,0.05) 4px, transparent 4px, transparent 8px)' },
    { id: 'marble_vein', name: 'Изумрудный мрамор', price: 0, light: '#e2ece9', dark: '#1b4332', art: 'linear-gradient(125deg, rgba(255,255,255,0.16) 0%, transparent 40%, rgba(255,255,255,0.12) 60%, transparent 100%)' },
    { id: 'obsidian_runes', name: 'Руны Обсидиана', price: 0, light: '#cbd5e1', dark: '#1e293b', art: 'radial-gradient(circle, rgba(56,189,248,0.25) 1.5px, transparent 2px)' },
    { id: 'dragon_stone', name: 'Драконий камень', price: 120, light: '#fed7aa', dark: '#7c2d12', art: 'repeating-radial-gradient(circle at 0 0, rgba(251,146,60,0.18) 0, rgba(251,146,60,0.18) 3px, transparent 3px, transparent 9px)' },
    { id: 'cyber_neon', name: 'Кибер-сетка Неон', price: 200, light: '#bae6fd', dark: '#0f172a', art: 'linear-gradient(90deg, rgba(34,211,238,0.22) 1px, transparent 1px), linear-gradient(rgba(34,211,238,0.22) 1px, transparent 1px)' },
    { id: 'imperial_gold', name: 'Императорская чеканка', price: 350, light: '#fef08a', dark: '#451a03', art: 'radial-gradient(circle at center, rgba(250,204,21,0.32) 0%, transparent 65%)' }
  ];

  var PIECE_SKINS = [
    { id: 'crest_gold', name: 'Герб Империи (3D)', price: 0, emblemW: '⚜️', emblemB: '🛡️', wGrad: 'radial-gradient(circle at 32% 28%, #ffffff 0%, #f1f5f9 55%, #94a3b8 100%)', bGrad: 'radial-gradient(circle at 32% 28%, #475569 0%, #1e293b 60%, #020617 100%)' },
    { id: 'obsidian_emblem', name: 'Золотой Слиток (3D)', price: 0, emblemW: '☀️', emblemB: '🌙', wGrad: 'radial-gradient(circle at 32% 28%, #fef9c3 0%, #facc15 58%, #a16207 100%)', bGrad: 'radial-gradient(circle at 32% 28%, #334155 0%, #0f172a 65%, #000000 100%)' },
    { id: 'dragon_eye', name: 'Око Дракона (3D)', price: 150, emblemW: '🐉', emblemB: '🔥', wGrad: 'radial-gradient(circle at 32% 28%, #ffedd5 0%, #fb923c 55%, #9a3412 100%)', bGrad: 'radial-gradient(circle at 32% 28%, #7f1d1d 0%, #450a0a 65%, #1c0505 100%)' },
    { id: 'cyber_core', name: 'Кибер-Ядро (3D)', price: 250, emblemW: '💠', emblemB: '⚡', wGrad: 'radial-gradient(circle at 32% 28%, #e0f2fe 0%, #38bdf8 55%, #0369a1 100%)', bGrad: 'radial-gradient(circle at 32% 28%, #1e1b4b 0%, #090d16 65%, #000000 100%)' }
  ];

  window.getActiveBoardSkin = function() {
    return BOARD_SKINS.find(function(x) { return x.id === st.bTheme; }) || BOARD_SKINS[0];
  };
  window.getActivePieceSkin = function() {
    return PIECE_SKINS.find(function(x) { return x.id === st.pSkin; }) || PIECE_SKINS[0];
  };

  // --- 3. ULTRA-REALISTIC 3D CHECKER PIECE & ROYAL CROWN RENDERER ---
  window.render3DPieceHTML = function(isWhite, isKing) {
    var ps = window.getActivePieceSkin();
    var grad = isWhite ? ps.wGrad : ps.bGrad;
    var rim = isWhite ? '#64748b' : '#020617';
    var innerRing = isWhite ? 'rgba(15,23,42,0.18)' : 'rgba(245,158,11,0.35)';
    var art = isKing ? '👑' : (isWhite ? ps.emblemW : ps.emblemB);
    var glow = isKing ? '0 0 12px rgba(245,158,11,0.85), ' : '';
    return '<div style="width:82%;height:82%;border-radius:50%;background:' + grad + ';' +
      'box-shadow:' + glow + '0 5px 0 ' + rim + ', 0 8px 12px rgba(0,0,0,0.65), inset 0 2px 3px rgba(255,255,255,0.6);' +
      'border:2px solid ' + (isKing ? '#f59e0b' : (isWhite ? '#cbd5e1' : '#475569')) + ';' +
      'display:flex;align-items:center;justify-content:center;position:relative;transform:translateY(-2px);transition:transform .15s;">' +
      '<div style="width:72%;height:72%;border-radius:50%;border:1.5px solid ' + innerRing + ';display:flex;align-items:center;justify-content:center;font-size:' + (isKing ? '17px' : '13px') + ';filter:drop-shadow(0 1px 1px rgba(0,0,0,0.4));">' +
      art + '</div></div>';
  };

  // --- 4. SKINS TAB PREVIEW (4x4 BOARD + GRAPHICAL CARDS) ---
  function renderSkinsPreview() {
    var prev = document.getElementById('prev-board') || document.querySelector('#scr-skins .board-wrap, #scr-skins [id*="prev"]');
    if (!prev) {
      var skinsScr = document.getElementById('scr-skins');
      if (skinsScr) {
        var box = skinsScr.querySelector('div[style*="aspect-ratio"], .card div');
        if (box && box.clientHeight > 120 && box.children.length === 0) prev = box;
      }
    }
    if (prev) {
      var bs = window.getActiveBoardSkin();
      prev.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);width:100%;max-width:240px;aspect-ratio:1/1;margin:0 auto;border:3px solid #f59e0b;border-radius:12px;overflow:hidden;';
      prev.innerHTML = '';
      for (var r = 0; r < 4; r++) {
        for (var c = 0; c < 4; c++) {
          var sq = document.createElement('div');
          var dark = (r + c) % 2 === 1;
          sq.style.cssText = 'display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;background-color:' + (dark ? bs.dark : bs.light) + ';background-image:' + (dark ? bs.art : 'none') + ';background-size:16px 16px;';
          if (dark && r === 0) sq.innerHTML = window.render3DPieceHTML(false, c === 3);
          if (dark && r === 3) sq.innerHTML = window.render3DPieceHTML(true, c === 0);
          prev.appendChild(sq);
        }
      }
    }
  }

  function renderSkinsLists() {
    var scr = document.getElementById('scr-skins');
    if (!scr) return;
    var cards = scr.querySelectorAll('.card');
    if (cards.length >= 2) {
      var bBox = cards[1];
      bBox.innerHTML = '<div style="font-size:12px;color:#94a3b8;font-weight:700;margin-bottom:10px;">ТЕМА ИГРОВОЙ ДОСКИ (С УЗОРАМИ)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">' +
        BOARD_SKINS.map(function(b) {
          var owned = st.ownedThemes.indexOf(b.id) !== -1 || b.price === 0;
          var active = st.bTheme === b.id;
          return '<div data-bskin="' + b.id + '" style="padding:10px;border-radius:12px;border:1.5px solid ' + (active ? '#f59e0b' : '#334155') + ';background:#0f172a;text-align:center;cursor:pointer;">' +
            '<div style="width:44px;height:44px;margin:0 auto 6px;border-radius:8px;border:1px solid #475569;background-color:' + b.dark + ';background-image:' + b.art + ';background-size:12px 12px;"></div>' +
            '<div style="font-weight:700;font-size:12px;color:#fff;">' + b.name + '</div>' +
            '<div style="font-size:11px;color:' + (active ? '#10b981' : '#f59e0b') + ';margin-top:2px;">' + (active ? '✅ Выбрано' : (owned ? 'Куплено' : b.price + ' DEMO')) + '</div></div>';
        }).join('') + '</div>';

      bBox.querySelectorAll('[data-bskin]').forEach(function(el) {
        el.onclick = function() {
          var id = el.getAttribute('data-bskin');
          var item = BOARD_SKINS.find(function(x) { return x.id === id; });
          if (!item) return;
          var owned = st.ownedThemes.indexOf(id) !== -1 || item.price === 0;
          if (!owned) {
            if (!confirm('Купить скин доски «' + item.name + '» за ' + item.price + ' DEMO?')) return;
            if ((st.demo || 0) < item.price) { alert('Недостаточно DEMO'); return; }
            st.demo -= item.price;
            st.ownedThemes.push(id);
          }
          st.bTheme = id;
          save();
          window.playEchelonSound('move');
          renderSkinsPreview();
          renderSkinsLists();
        };
      });
    }

    if (cards.length >= 3) {
      var pBox = cards[2];
      pBox.innerHTML = '<div style="font-size:12px;color:#94a3b8;font-weight:700;margin-bottom:10px;">СТИЛЬ 3D-ШАШЕК И ФИГУР (С ГЕРБАМИ)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">' +
        PIECE_SKINS.map(function(p) {
          var owned = st.ownedSkins.indexOf(p.id) !== -1 || p.price === 0;
          var active = st.pSkin === p.id;
          return '<div data-pskin="' + p.id + '" style="padding:10px;border-radius:12px;border:1.5px solid ' + (active ? '#f59e0b' : '#334155') + ';background:#0f172a;text-align:center;cursor:pointer;">' +
            '<div style="width:42px;height:42px;margin:0 auto 6px;border-radius:50%;background:' + p.wGrad + ';display:flex;align-items:center;justify-content:center;font-size:18px;box-shadow:0 3px 0 #475569;">' + p.emblemW + '</div>' +
            '<div style="font-weight:700;font-size:12px;color:#fff;">' + p.name + '</div>' +
            '<div style="font-size:11px;color:' + (active ? '#10b981' : '#f59e0b') + ';margin-top:2px;">' + (active ? '✅ Выбрано' : (owned ? 'Куплено' : p.price + ' DEMO')) + '</div></div>';
        }).join('') + '</div>';

      pBox.querySelectorAll('[data-pskin]').forEach(function(el) {
        el.onclick = function() {
          var id = el.getAttribute('data-pskin');
          var item = PIECE_SKINS.find(function(x) { return x.id === id; });
          if (!item) return;
          var owned = st.ownedSkins.indexOf(id) !== -1 || item.price === 0;
          if (!owned) {
            if (!confirm('Купить скин фигур «' + item.name + '» за ' + item.price + ' DEMO?')) return;
            if ((st.demo || 0) < item.price) { alert('Недостаточно DEMO'); return; }
            st.demo -= item.price;
            st.ownedSkins.push(id);
          }
          st.pSkin = id;
          save();
          window.playEchelonSound('move');
          renderSkinsPreview();
          renderSkinsLists();
        };
      });
    }
  }

  // --- 5. TACTICAL PUZZLES BOARD RENDERER ---
  var PUZZLES = [
    { title: 'Задача #1 (Шашки): Двойной удар белых с прорывом в дамки!', from: [5,2], to: [1,6], pieces: [[5,2,'w'],[4,3,'b'],[2,5,'b'],[6,1,'w']] },
    { title: 'Задача #2 (Шашки): Ударный комбо-ход за Белых (+25 DEMO)', from: [6,3], to: [2,7], pieces: [[6,3,'w'],[5,4,'b'],[3,6,'b'],[7,0,'w']] },
    { title: 'Задача #3 (Шашки): Прорыв в королевскую дамку по диагонали', from: [4,1], to: [0,5], pieces: [[4,1,'w'],[3,2,'b'],[1,4,'b'],[5,0,'w']] }
  ];
  var puzIdx = 0, puzSel = null, puzSolved = false;

  function renderPuzzleBoard() {
    var pScr = document.getElementById('scr-puz') || document.getElementById('scr-puzzles');
    if (!pScr) return;
    var pBoard = document.getElementById('puz-board') || pScr.querySelector('div[style*="aspect-ratio"], .card div[style*="border"]');
    if (!pBoard) {
      var divs = pScr.querySelectorAll('.card div');
      for (var i = 0; i < divs.length; i++) {
        if (divs[i].clientHeight > 180 && divs[i].children.length === 0) { pBoard = divs[i]; break; }
      }
    }
    if (!pBoard) return;
    var pz = PUZZLES[puzIdx % PUZZLES.length];
    var bs = window.getActiveBoardSkin();
    pBoard.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);width:100%;aspect-ratio:1/1;border:3px solid #f59e0b;border-radius:12px;overflow:hidden;';
    pBoard.innerHTML = '';

    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement('div');
        var dark = (r + c) % 2 === 1;
        var isSel = puzSel && puzSel[0] === r && puzSel[1] === c;
        sq.style.cssText = 'display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;background-color:' +
          (isSel ? '#f59e0b' : (dark ? bs.dark : bs.light)) + ';background-image:' + (dark && !isSel ? bs.art : 'none') + ';background-size:18px 18px;';
        var found = pz.pieces.find(function(p) { return p[0] === r && p[1] === c; });
        if (found) {
          sq.innerHTML = window.render3DPieceHTML(found[2] === 'w', found[2] === 'wK');
        }
        (function(rr, cc) {
          sq.onclick = function() {
            if (puzSolved) return;
            var f = pz.pieces.find(function(p) { return p[0] === rr && p[1] === cc; });
            if (f && f[2] === 'w') {
              puzSel = [rr, cc];
              window.playEchelonSound('move');
              renderPuzzleBoard();
            } else if (puzSel) {
              if (puzSel[0] === pz.from[0] && puzSel[1] === pz.from[1] && rr === pz.to[0] && cc === pz.to[1]) {
                puzSolved = true;
                pz.pieces = pz.pieces.filter(function(p) { return p[2] === 'w' && !(p[0] === puzSel[0] && p[1] === puzSel[1]); });
                pz.pieces.push([rr, cc, 'wK']);
                st.demo = (st.demo || 100) + 25;
                save();
                window.playEchelonSound('win');
                renderPuzzleBoard();
                alert('🎯 Блестяще! Задача решена! Начислено +25 DEMO');
              } else {
                puzSel = null;
                renderPuzzleBoard();
                alert('Попробуйте другой ударный ход белой шашкой!');
              }
            }
          };
        })(r, c);
        pBoard.appendChild(sq);
      }
    }

    var nextBtn = pScr.querySelector('button');
    if (nextBtn && !nextBtn.dataset.puzBound) {
      nextBtn.dataset.puzBound = '1';
      nextBtn.onclick = function() {
        puzIdx++;
        puzSel = null;
        puzSolved = false;
        PUZZLES[0].pieces = [[5,2,'w'],[4,3,'b'],[2,5,'b'],[6,1,'w']];
        PUZZLES[1].pieces = [[6,3,'w'],[5,4,'b'],[3,6,'b'],[7,0,'w']];
        PUZZLES[2].pieces = [[4,1,'w'],[3,2,'b'],[1,4,'b'],[5,0,'w']];
        renderPuzzleBoard();
      };
    }
  }

  setInterval(function() {
    renderSkinsPreview();
    if (!document.querySelector('[data-bskin]')) renderSkinsLists();
    renderPuzzleBoard();
  }, 600);
})();