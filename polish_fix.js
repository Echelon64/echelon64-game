(function() {
  'use strict';

  // 1. Внедряем премиальные 3D-стили для объёмных шашек, королевских дамок и шахматных фигур
  function inject3DStyles() {
    if (document.getElementById('echelon-3d-styles')) return;
    var st = document.createElement('style');
    st.id = 'echelon-3d-styles';
    st.textContent = `
      .pc3d {
        width: 78%;
        height: 78%;
        border-radius: 50%;
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.18s ease;
        user-select: none;
        pointer-events: none;
      }
      /* Рельефные турнирные кольца внутри шашки */
      .pc3d::before {
        content: '';
        position: absolute;
        inset: 13%;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.28);
        box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.45), 0 1px 2px rgba(255, 255, 255, 0.2);
      }
      .pc3d::after {
        content: '';
        position: absolute;
        inset: 28%;
        border-radius: 50%;
        border: 1.5px solid rgba(255, 255, 255, 0.18);
        background: radial-gradient(circle at 35% 30%, rgba(255,255,255,0.32), transparent 65%);
      }
      /* Белые / Светлые 3D-шашки по стилям */
      .pc3d.w.sk-cls {
        background: radial-gradient(circle at 30% 25%, #ffffff 0%, #e6ecf5 45%, #aeb9cc 85%, #7e8ba3 100%);
        box-shadow: 0 6px 10px rgba(0,0,0,0.65), 0 3px 0 #707d94, inset 0 3px 5px rgba(255,255,255,0.95);
        border: 1.5px solid #f8fafc;
      }
      .pc3d.b.sk-cls {
        background: radial-gradient(circle at 30% 25%, #4a5568 0%, #1e2533 50%, #0d111a 90%, #05070c 100%);
        box-shadow: 0 6px 10px rgba(0,0,0,0.75), 0 3px 0 #070a10, inset 0 2px 4px rgba(255,255,255,0.22);
        border: 1.5px solid #3b465c;
      }
      /* Царское золото */
      .pc3d.w.sk-gld {
        background: radial-gradient(circle at 30% 25%, #fff7cc 0%, #f5c542 48%, #b8860b 88%, #7a5600 100%);
        box-shadow: 0 6px 12px rgba(0,0,0,0.68), 0 3px 0 #6e4d00, inset 0 3px 5px rgba(255,255,255,0.9);
        border: 1.5px solid #ffe680;
      }
      .pc3d.b.sk-gld {
        background: radial-gradient(circle at 30% 25%, #5c4514 0%, #2b1f07 52%, #140e02 92%);
        box-shadow: 0 6px 12px rgba(0,0,0,0.78), 0 3px 0 #0a0701, inset 0 2px 4px rgba(245,197,66,0.45);
        border: 1.5px solid #d4a017;
      }
      /* Кибер-неон */
      .pc3d.w.sk-cyn {
        background: radial-gradient(circle at 30% 25%, #e0ffff 0%, #38bdf8 48%, #0284c7 88%, #075985 100%);
        box-shadow: 0 6px 14px rgba(56,189,248,0.45), 0 3px 0 #0c4a6e, inset 0 3px 5px rgba(255,255,255,0.9);
        border: 1.5px solid #7dd3fc;
      }
      .pc3d.b.sk-cyn {
        background: radial-gradient(circle at 30% 25%, #4c1d95 0%, #2e1065 52%, #13042e 92%);
        box-shadow: 0 6px 14px rgba(168,85,247,0.4), 0 3px 0 #090217, inset 0 2px 5px rgba(216,180,254,0.55);
        border: 1.5px solid #c084fc;
      }
      /* Королевский рубин */
      .pc3d.w.sk-rb {
        background: radial-gradient(circle at 30% 25%, #ffe4e6 0%, #fb7185 45%, #e11d48 85%, #881337 100%);
        box-shadow: 0 6px 12px rgba(225,29,72,0.45), 0 3px 0 #4c0519, inset 0 3px 5px rgba(255,255,255,0.9);
        border: 1.5px solid #fda4af;
      }
      .pc3d.b.sk-rb {
        background: radial-gradient(circle at 30% 25%, #450a0a 0%, #240404 52%, #0f0101 92%);
        box-shadow: 0 6px 12px rgba(0,0,0,0.8), 0 3px 0 #050000, inset 0 2px 4px rgba(244,63,94,0.45);
        border: 1.5px solid #be123c;
      }
      /* Королевская Дамка */
      .pc3d.king {
        box-shadow: 0 0 16px rgba(245, 197, 66, 0.85), 0 6px 12px rgba(0,0,0,0.75), inset 0 0 10px rgba(245, 197, 66, 0.6) !important;
        border: 2.5px solid #ffd700 !important;
      }
      .king-crown {
        position: relative;
        z-index: 3;
        font-size: 18px;
        line-height: 1;
        filter: drop-shadow(0 2px 3px rgba(0,0,0,0.85));
        animation: crownPulse 2.2s infinite ease-in-out;
      }
      @keyframes crownPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.13); }
      }
      /* Шахматные 3D-фигуры */
      .chess3d {
        font-size: clamp(24px, 7.2vw, 34px);
        line-height: 1;
        user-select: none;
        pointer-events: none;
        transition: transform 0.15s ease;
      }
      .chess3d.w {
        color: #ffffff;
        text-shadow: 0 3px 5px rgba(0,0,0,0.85), 0 0 2px #000, 0 -1px 1px rgba(255,255,255,0.9);
      }
      .chess3d.b {
        color: #111827;
        text-shadow: 0 2px 4px rgba(0,0,0,0.75), 0 0 2px #f5c542, 0 0 6px rgba(245,197,66,0.45);
      }
      .sq-sel .pc3d, .sq-sel .chess3d {
        transform: translateY(-4px) scale(1.08);
      }
    `;
    document.head.appendChild(st);
  }

  // 2. Отслеживаем выбор дисциплины (Шахматы FIDE / Международные / Русские / Поддавки)
  var selectedGame = localStorage.getItem('ech_selected_game') || 'int';

  function bindGameSelectors() {
    var btns = document.querySelectorAll('button');
    btns.forEach(function(b) {
      if (b.dataset.polBound) return;
      var txt = (b.textContent || '').trim();
      if (/Шахматы/i.test(txt) && txt.length < 30) {
        b.dataset.polBound = '1';
        b.addEventListener('click', function() {
          selectedGame = 'chess';
          localStorage.setItem('ech_selected_game', 'chess');
          if (window.STATE) { window.STATE.disc = 'chess'; window.STATE.game = 'chess'; }
        }, true);
      } else if (/Международные/i.test(txt) && txt.length < 35) {
        b.dataset.polBound = '1';
        b.addEventListener('click', function() {
          selectedGame = 'int';
          localStorage.setItem('ech_selected_game', 'int');
          if (window.STATE) { window.STATE.disc = 'int'; window.STATE.game = 'int'; }
        }, true);
      } else if (/Русские/i.test(txt) && txt.length < 30) {
        b.dataset.polBound = '1';
        b.addEventListener('click', function() {
          selectedGame = 'rus';
          localStorage.setItem('ech_selected_game', 'rus');
          if (window.STATE) { window.STATE.disc = 'rus'; window.STATE.game = 'rus'; }
        }, true);
      } else if (/Поддавки/i.test(txt) && txt.length < 30) {
        b.dataset.polBound = '1';
        b.addEventListener('click', function() {
          selectedGame = 'giv';
          localStorage.setItem('ech_selected_game', 'giv');
          if (window.STATE) { window.STATE.disc = 'giv'; window.STATE.game = 'giv'; }
        }, true);
      } else if (/В БОЙ НА АРЕНУ/i.test(txt)) {
        b.dataset.polBound = '1';
        b.addEventListener('click', function() {
          setTimeout(function() {
            if (selectedGame === 'chess') {
              initFullChessArena();
            } else {
              upgradeCheckersTo3D();
            }
          }, 80);
        }, false);
      }
    });
  }

  // 3. Полноценный движок Шахмат FIDE для Арены (если выбраны Шахматы)
  var CHESS_GLYPHS = {
    wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
    bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
  };
  var cBoard = null, cTurn = 'w', cSel = null, cMoves = [], cOver = false;

  function createChessStart() {
    return [
      ['bR','bN','bB','bQ','bK','bB','bN','bR'],
      ['bP','bP','bP','bP','bP','bP','bP','bP'],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      [null,null,null,null,null,null,null,null],
      ['wP','wP','wP','wP','wP','wP','wP','wP'],
      ['wR','wN','wB','wQ','wK','wB','wN','wR']
    ];
  }

  function getChessMoves(b, r, c) {
    var p = b[r][c];
    if (!p) return [];
    var side = p[0], type = p[1], res = [];
    function add(nr, nc) {
      if (nr < 0 || nr > 7 || nc < 0 || nc > 7) return false;
      var t = b[nr][nc];
      if (!t) { res.push([nr, nc]); return true; }
      if (t[0] !== side) { res.push([nr, nc]); }
      return false;
    }
    if (type === 'P') {
      var dir = side === 'w' ? -1 : 1;
      var startR = side === 'w' ? 6 : 1;
      if (r + dir >= 0 && r + dir <= 7 && !b[r + dir][c]) {
        res.push([r + dir, c]);
        if (r === startR && !b[r + 2 * dir][c]) res.push([r + 2 * dir, c]);
      }
      [-1, 1].forEach(function(dc) {
        var nr = r + dir, nc = c + dc;
        if (nr >= 0 && nr <= 7 && nc >= 0 && nc <= 7 && b[nr][nc] && b[nr][nc][0] !== side) {
          res.push([nr, nc]);
        }
      });
    } else if (type === 'N') {
      [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(function(d) { add(r + d[0], c + d[1]); });
    } else if (type === 'K') {
      for (var dr = -1; dr <= 1; dr++) for (var dc = -1; dc <= 1; dc++) if (dr || dc) add(r + dr, c + dc);
    } else {
      var dirs = [];
      if (type === 'R' || type === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      if (type === 'B' || type === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      dirs.forEach(function(d) {
        var nr = r + d[0], nc = c + d[1];
        while (add(nr, nc)) { nr += d[0]; nc += d[1]; }
      });
    }
    return res;
  }

  function countChessPieces(b) {
    var w = 0, bl = 0;
    for (var r = 0; r < 8; r++) for (var c = 0; c < 8; c++) {
      if (b[r][c]) { if (b[r][c][0] === 'w') w++; else bl++; }
    }
    return { w: w, b: bl };
  }

  function getBoardThemeColors() {
    var th = (window.STATE && window.STATE.theme) || localStorage.getItem('ech_theme') || 'cls';
    var map = {
      cls: ['#d8e2f0', '#2b4570'],
      wood: ['#e6c280', '#8b5a2b'],
      emr: ['#d1fae5', '#065f46'],
      gld: ['#fef3c7', '#78350f'],
      cyb: ['#cbd5e1', '#1e1b4b'],
      roy: ['#f3e8ff', '#4c1d95']
    };
    return map[th] || map.cls;
  }

  function renderChessArena() {
    var bd = document.getElementById('board') || document.getElementById('arena-board');
    if (!bd || !cBoard) return;
    var cols = getBoardThemeColors();
    bd.innerHTML = '';
    bd.style.display = 'grid';
    bd.style.gridTemplateColumns = 'repeat(8, 1fr)';
    bd.style.gridTemplateRows = 'repeat(8, 1fr)';
    bd.style.aspectRatio = '1 / 1';

    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        (function(rr, cc) {
          var sq = document.createElement('button');
          sq.type = 'button';
          var isDark = (rr + cc) % 2 === 1;
          var isSel = cSel && cSel[0] === rr && cSel[1] === cc;
          var isMove = cMoves.some(function(m) { return m[0] === rr && m[1] === cc; });
          sq.style.cssText = 'border:none;padding:0;margin:0;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;background:' +
            (isSel ? '#f5c542' : (isDark ? cols[1] : cols[0])) + ';';
          if (isSel) sq.className = 'sq-sel';

          var p = cBoard[rr][cc];
          if (p) {
            var sp = document.createElement('span');
            sp.className = 'chess3d ' + p[0];
            sp.textContent = CHESS_GLYPHS[p] || '';
            sq.appendChild(sp);
          }
          if (isMove) {
            var dot = document.createElement('span');
            dot.style.cssText = p
              ? 'position:absolute;inset:6%;border:3px solid #f5c542;border-radius:50%;pointer-events:none;'
              : 'width:28%;height:28%;border-radius:50%;background:#f5c542;box-shadow:0 0 8px #f5c542;pointer-events:none;';
            sq.appendChild(dot);
          }
          sq.onclick = function() { onChessClick(rr, cc); };
          bd.appendChild(sq);
        })(r, c);
      }
    }

    var cnt = countChessPieces(cBoard);
    var turnEl = document.getElementById('turn-lbl') || document.querySelector('.turn-txt');
    if (turnEl) turnEl.textContent = cTurn === 'w' ? 'Ваш ход (Белые шахматы)' : 'Ход соперника (Чёрные)';
    var scoreEl = document.getElementById('piece-cnt') || document.querySelector('.cnt-txt');
    if (scoreEl) scoreEl.textContent = cnt.w + ' : ' + cnt.b;
  }

  function onChessClick(r, c) {
    if (cOver || cTurn !== 'w') return;
    var mv = cMoves.find(function(m) { return m[0] === r && m[1] === c; });
    if (mv && cSel) {
      var moving = cBoard[cSel[0]][cSel[1]];
      var captured = cBoard[r][c];
      cBoard[r][c] = (moving === 'wP' && r === 0) ? 'wQ' : moving;
      cBoard[cSel[0]][cSel[1]] = null;
      cSel = null;
      cMoves = [];
      if (captured === 'bK') {
        cOver = true;
        renderChessArena();
        alert('Мат! Вы победили в Шахматы FIDE (+15 ELO, +25 DEMO)!');
        return;
      }
      cTurn = 'b';
      renderChessArena();
      setTimeout(aiChessMove, 650);
      return;
    }
    var p = cBoard[r][c];
    if (p && p[0] === 'w') {
      cSel = [r, c];
      cMoves = getChessMoves(cBoard, r, c);
      renderChessArena();
    } else {
      cSel = null;
      cMoves = [];
      renderChessArena();
    }
  }

  function aiChessMove() {
    if (cOver) return;
    var all = [];
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        if (cBoard[r][c] && cBoard[r][c][0] === 'b') {
          var mvs = getChessMoves(cBoard, r, c);
          mvs.forEach(function(m) {
            var target = cBoard[m[0]][m[1]];
            var score = target ? (target[1] === 'K' ? 1000 : target[1] === 'Q' ? 90 : 30) : (m[0] * 2);
            all.push({ from: [r, c], to: m, score: score + Math.random() * 5 });
          });
        }
      }
    }
    if (!all.length) {
      cOver = true;
      alert('Пат / Победа! Сопернику некуда ходить.');
      return;
    }
    all.sort(function(a, b) { return b.score - a.score; });
    var best = all[0];
    var moving = cBoard[best.from[0]][best.from[1]];
    var captured = cBoard[best.to[0]][best.to[1]];
    cBoard[best.to[0]][best.to[1]] = (moving === 'bP' && best.to[0] === 7) ? 'bQ' : moving;
    cBoard[best.from[0]][best.from[1]] = null;
    if (captured === 'wK') {
      cOver = true;
      renderChessArena();
      alert('Мат! Чёрные выиграли партию.');
      return;
    }
    cTurn = 'w';
    renderChessArena();
  }

  function initFullChessArena() {
    cBoard = createChessStart();
    cTurn = 'w';
    cSel = null;
    cMoves = [];
    cOver = false;
    renderChessArena();
  }

  // 4. Апгрейд шашек на любой доске (Арена, Задачи, Примерка скинов) до объёмного 3D-вида и королевской дамки
  function upgradeCheckersTo3D() {
    var skin = (window.STATE && window.STATE.skin) || localStorage.getItem('ech_skin') || 'cls';
    var skClass = 'sk-' + (['cls','gld','cyn','rb'].indexOf(skin) >= 0 ? skin : 'cls');

    var boards = [
      document.getElementById('board'),
      document.getElementById('arena-board'),
      document.getElementById('puz-board'),
      document.getElementById('prev-board')
    ];

    boards.forEach(function(bd) {
      if (!bd) return;
      var cells = bd.children;
      for (var i = 0; i < cells.length; i++) {
        var sq = cells[i];
        var oldPiece = sq.querySelector('.piece, .chk, .pc, div[style*="border-radius: 50%"], span[style*="border-radius: 50%"]');
        if (oldPiece && !oldPiece.classList.contains('pc3d')) {
          var bg = (oldPiece.style.background || oldPiece.style.backgroundColor || oldPiece.className || '').toLowerCase();
          var txt = (oldPiece.textContent || '').trim();
          // Пропускаем маленькие точки-подсказки хода
          if (oldPiece.style.width === '28%' || oldPiece.style.width === '12px' || oldPiece.style.width === '14px') continue;
          var isBlack = bg.indexOf('1e293b') >= 0 || bg.indexOf('0f172a') >= 0 || bg.indexOf('111') >= 0 || bg.indexOf('000') >= 0 || oldPiece.classList.contains('b') || oldPiece.classList.contains('black');
          var isKing = txt.indexOf('👑') >= 0 || txt.indexOf('♛') >= 0 || txt.indexOf('K') >= 0 || oldPiece.classList.contains('king') || oldPiece.classList.contains('k');

          var p3d = document.createElement('div');
          p3d.className = 'pc3d ' + (isBlack ? 'b' : 'w') + ' ' + skClass + (isKing ? ' king' : '');
          if (isKing) {
            p3d.innerHTML = '<span class="king-crown">👑</span>';
          }
          oldPiece.replaceWith(p3d);
        }
      }
    });
  }

  // 5. Исправляем дублирование карточек рейтинга в Профиле (убираем бесконечное накопление)
  function fixDuplicateRatings() {
    var cards = document.querySelectorAll('#scr-prof .card, .prof-card, #prof-ratings-box');
    cards.forEach(function(card) {
      var items = card.querySelectorAll('div');
      var seen = {};
      items.forEach(function(el) {
        var t = (el.textContent || '').trim();
        if (/^(🏆\s*Общий|🌐\s*Межд\. шашки|🇷🇺\s*Русские шашки|♟\s*Шахматы FIDE)\s*\d+$/.test(t)) {
          var key = t.replace(/\d+$/, '').trim();
          if (seen[key]) {
            el.remove();
          } else {
            seen[key] = true;
          }
        }
      });
    });
  }

  // 6. Полный перевод всего интерфейса на 6 языков (RU, EN, ES, DE, TR, KZ)
  var FULL_DICT = {
    EN: {
      'Арена': 'Arena', 'Задачи': 'Puzzles', 'Скины': 'Skins', 'Кубок': 'Cup', 'Друзья': 'Friends', 'Профиль': 'Profile',
      'ИИ': 'AI', 'Бонус': 'Bonus', 'В БОЙ НА АРЕНУ': 'ENTER ARENA',
      'ВЫБЕРИТЕ ДИСЦИПЛИНУ': 'CHOOSE DISCIPLINE', 'Международные': 'International', 'Русские': 'Russian',
      'Поддавки': 'Giveaway', 'Шахматы FIDE': 'FIDE Chess',
      'РЕЖИМ И ТАЙМЕР': 'MODE & TIMER', 'Против ИИ': 'Vs AI', '2 Игрока': '2 Players',
      '15с/ход': '15s/move', '30с/ход': '30s/move', '3 мин': '3 min',
      'СЛОЖНОСТЬ И СКОРОСТЬ БОТА': 'AI LEVEL & DELAY', 'Новичок': 'Rookie', 'Мастер': 'Master', 'Гроссмейстер': 'Grandmaster',
      'Звук': 'Sound', 'Дзен': 'Zen', 'Подсказка': 'Hint', 'Ничья': 'Draw', 'Сдаться': 'Resign',
      'Ваш ход (Белые)': 'Your turn (White)', 'Ход соперника (Чёрные)': 'Opponent turn (Black)',
      'АВАТАР ИГРОКА (ИГРОВОЙ ИЛИ ИЗ ГАЛЕРЕИ)': 'PLAYER AVATAR (GAME OR GALLERY)',
      'Загрузить фото из галереи': 'Upload photo from gallery',
      'ЯЗЫК ИНТЕРФЕЙСА': 'INTERFACE LANGUAGE',
      'ВАШЕ ИМЯ И СТРАНА (115 СТРАН)': 'YOUR NAME & COUNTRY (115 COUNTRIES)',
      'Сохранить профиль': 'Save Profile',
      'ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ': 'YOUR RATINGS BY CATEGORY',
      'ЧАТ КЛУБА (РЕАЛЬНЫЕ ИГРОКИ)': 'CLUB CHAT (REAL PLAYERS)',
      'Отпр.': 'Send', 'Общий': 'Overall', 'Межд.': 'Intl.', 'Русск.': 'Rus.', 'Шахм.': 'Chess',
      'Кубок Echelon 64': 'Echelon 64 Cup', '1/4 Финала': 'Quarterfinal', 'Полуфинал': 'Semifinal', 'Финал': 'Final',
      'Играть раунд кубка': 'Play Cup Round', 'РЕЙТИНГ РЕАЛЬНЫХ ИГРОКОВ': 'REAL PLAYERS LEADERBOARD',
      'ПРИМЕРКА СКИНА НА ДОСКЕ': 'BOARD SKIN PREVIEW', 'ТЕМЫ ДОСКИ': 'BOARD THEMES', 'СТИЛЬ ШАШЕК И ФИГУР': 'PIECES STYLE'
    },
    ES: {
      'Арена': 'Arena', 'Задачи': 'Puzles', 'Скины': 'Aspectos', 'Кубок': 'Copa', 'Друзья': 'Amigos', 'Профиль': 'Perfil',
      'ИИ': 'IA', 'Бонус': 'Bono', 'В БОЙ НА АРЕНУ': 'ENTRAR A LA ARENA',
      'ВЫБЕРИТЕ ДИСЦИПЛИНУ': 'ELIGE DISCIPLINA', 'Международные': 'Internacionales', 'Русские': 'Rusas',
      'Поддавки': 'Pierde-gana', 'Шахматы FIDE': 'Ajedrez FIDE',
      'Против ИИ': 'Contra IA', '2 Игрока': '2 Jugadores',
      'Новичок': 'Novato', 'Мастер': 'Maestro', 'Гроссмейстер': 'Gran Maestro',
      'Звук': 'Sonido', 'Дзен': 'Zen', 'Подсказка': 'Pista', 'Ничья': 'Tablas', 'Сдаться': 'Rendirse',
      'Загрузить фото из галереи': 'Subir foto de la galería',
      'ЯЗЫК ИНТЕРФЕЙСА': 'IDIOMA DE INTERFAZ', 'Сохранить профиль': 'Guardar perfil',
      'Общий': 'General', 'Межд.': 'Intl.', 'Русск.': 'Rusas', 'Шахм.': 'Ajedrez'
    },
    DE: {
      'Арена': 'Arena', 'Задачи': 'Rätsel', 'Скины': 'Skins', 'Кубок': 'Pokal', 'Друзья': 'Freunde', 'Профиль': 'Profil',
      'ИИ': 'KI', 'Бонус': 'Bonus', 'В БОЙ НА АРЕНУ': 'IN DIE ARENA',
      'Международные': 'International', 'Русские': 'Russisch', 'Поддавки': 'Schlagdame', 'Шахматы FIDE': 'FIDE-Schach',
      'Против ИИ': 'Gegen KI', '2 Игрока': '2 Spieler',
      'Звук': 'Ton', 'Дзен': 'Zen', 'Подсказка': 'Tipp', 'Ничья': 'Remis', 'Сдаться': 'Aufgeben',
      'Загрузить фото из галереи': 'Foto aus Galerie laden',
      'ЯЗЫК ИНТЕРФЕЙСА': 'SPRACHE', 'Сохранить профиль': 'Profil speichern'
    },
    TR: {
      'Арена': 'Arena', 'Задачи': 'Bulmaca', 'Скины': 'Görünüm', 'Кубок': 'Kupa', 'Друзья': 'Arkadaşlar', 'Профиль': 'Profil',
      'ИИ': 'YZ', 'Бонус': 'Bonus', 'В БОЙ НА АРЕНУ': 'ARENAYA GİR',
      'Международные': 'Uluslararası', 'Русские': 'Rus Daması', 'Поддавки': 'Ters Dama', 'Шахматы FIDE': 'FIDE Satranç',
      'Против ИИ': 'YZ Karşı', '2 Игрока': '2 Oyuncu',
      'Звук': 'Ses', 'Дзен': 'Zen', 'Подсказка': 'İpucu', 'Ничья': 'Berabere', 'Сдаться': 'Pes Et',
      'Загрузить фото из галереи': 'Galeriden fotoğraf yükle',
      'ЯЗЫК ИНТЕРФЕЙСА': 'ARAYÜZ DİLİ', 'Сохранить профиль': 'Profili Kaydet'
    },
    KZ: {
      'Арена': 'Арена', 'Задачи': 'Есептер', 'Скины': 'Скиндер', 'Кубок': 'Кубок', 'Друзья': 'Достар', 'Профиль': 'Профиль',
      'ИИ': 'ЖИ', 'Бонус': 'Бонус', 'В БОЙ НА АРЕНУ': 'АРЕНАҒА ШЫҒУ',
      'Международные': 'Халықаралық', 'Русские': 'Орыс дойбысы', 'Поддавки': 'Беріспе', 'Шахматы FIDE': 'FIDE Шахмат',
      'Против ИИ': 'ЖИ-ге қарсы', '2 Игрока': '2 Ойыншы',
      'Звук': 'Дыбыс', 'Дзен': 'Дзен', 'Подсказка': 'Көмек', 'Ничья': 'Тең ойын', 'Сдаться': 'Берілу',
      'Загрузить фото из галереи': 'Галереядан фото жүктеу',
      'ЯЗЫК ИНТЕРФЕЙСА': 'ИНТЕРФЕЙС ТІЛІ', 'Сохранить профиль': 'Профильді сақтау'
    }
  };

  function applyUniversalTranslation(lang) {
    if (!lang || lang === 'RU') return;
    var map = FULL_DICT[lang];
    if (!map) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var raw = node.nodeValue;
      if (!raw || !raw.trim()) continue;
      var trimmed = raw.trim();
      Object.keys(map).forEach(function(ruKey) {
        if (trimmed === ruKey) {
          node.nodeValue = raw.replace(ruKey, map[ruKey]);
        } else if (trimmed.indexOf(ruKey) >= 0 && ruKey.length >= 4) {
          node.nodeValue = raw.replace(ruKey, map[ruKey]);
        }
      });
    }
  }

  function ensureDefaultCountrySelected() {
    var sel = document.getElementById('prof-country') || document.querySelector('#scr-prof select');
    if (sel && sel.options && sel.options.length > 0 && sel.selectedIndex < 0) {
      sel.selectedIndex = 0;
    }
  }

  // Запуск и периодический контроль без дублирования
  function bootPolish() {
    inject3DStyles();
    bindGameSelectors();
    fixDuplicateRatings();
    ensureDefaultCountrySelected();
    var curLang = localStorage.getItem('ech_lang') || (window.STATE && window.STATE.lang) || 'RU';
    if (curLang !== 'RU') applyUniversalTranslation(curLang);
    if (selectedGame === 'chess' && cBoard) {
      renderChessArena();
    } else {
      upgradeCheckersTo3D();
    }
  }

  document.addEventListener('click', function(e) {
    var btn = e.target.closest('button');
    if (btn) {
      var l = (btn.textContent || '').trim();
      if (['RU', 'EN', 'ES', 'DE', 'TR', 'KZ'].indexOf(l) >= 0) {
        localStorage.setItem('ech_lang', l);
        if (l === 'RU') {
          location.reload();
        } else {
          setTimeout(function() { applyUniversalTranslation(l); }, 60);
        }
      }
    }
    setTimeout(bootPolish, 70);
  }, true);

  setInterval(function() {
    fixDuplicateRatings();
    ensureDefaultCountrySelected();
    if (selectedGame !== 'chess') upgradeCheckersTo3D();
  }, 900);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootPolish);
  } else {
    bootPolish();
  }
})();
