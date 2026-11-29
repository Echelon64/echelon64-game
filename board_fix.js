(function(){
  function injectStyles() {
    if (document.getElementById('bf-style')) return;
    var s = document.createElement('style');
    s.id = 'bf-style';
    s.textContent = [
      '.bf-grid8 { display: grid !important; grid-template-columns: repeat(8, 1fr) !important; grid-template-rows: repeat(8, 1fr) !important; width: 100% !important; aspect-ratio: 1 / 1 !important; overflow: hidden !important; border-radius: 10px !important; }',
      '.bf-grid4 { display: grid !important; grid-template-columns: repeat(4, 1fr) !important; grid-template-rows: repeat(4, 1fr) !important; width: 160px !important; height: 160px !important; margin: 0 auto 12px !important; overflow: hidden !important; border-radius: 10px !important; border: 2px solid #f5c542 !important; }',
      '.bf-sq { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; width: 100% !important; height: 100% !important; padding: 0 !important; border: none !important; cursor: pointer !important; user-select: none !important; }',
      '.bf-sq.l { background: var(--sqL, #e2e8f0) !important; }',
      '.bf-sq.d { background: var(--sqD, #334155) !important; }',
      '.bf-sq.sel { box-shadow: inset 0 0 0 3px #f5c542 !important; }',
      '.bf-sq.mov::after { content: "" !important; width: 32% !important; height: 32% !important; border-radius: 50% !important; background: rgba(245, 197, 66, 0.85) !important; box-shadow: 0 0 8px #f5c542 !important; }',
      '.bf-pc { width: 76% !important; height: 76% !important; border-radius: 50% !important; display: flex !important; align-items: center !important; justify-content: center !important; font-size: 16px !important; font-weight: 900 !important; transition: transform 0.15s !important; pointer-events: none !important; }',
      '.bf-pc.w { background: radial-gradient(circle at 30% 30%, var(--pW1, #ffffff), var(--pW2, #cbd5e1)) !important; border: 2px solid #94a3b8 !important; box-shadow: 0 3px 6px rgba(0,0,0,0.5) !important; color: #b45309 !important; }',
      '.bf-pc.b { background: radial-gradient(circle at 30% 30%, var(--pB1, #334155), var(--pB2, #0f172a)) !important; border: 2px solid #475569 !important; box-shadow: 0 3px 6px rgba(0,0,0,0.6) !important; color: #f5c542 !important; }',
      '.bf-pc.k::after { content: "👑" !important; font-size: 14px !important; }',
      '.bf-chs { font-size: clamp(20px, 6vw, 30px) !important; line-height: 1 !important; pointer-events: none !important; filter: drop-shadow(0 2px 2px rgba(0,0,0,0.6)) !important; }'
    ].join('\n');
    document.head.appendChild(s);
  }

  function findArenaBoard() {
    var ids = ['board', 'arena-board', 'game-board', 'main-board'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) return el;
    }
    var arena = document.getElementById('scr-arena');
    if (arena) {
      var boxes = arena.querySelectorAll('div');
      for (var j = 0; j < boxes.length; j++) {
        var st = window.getComputedStyle(boxes[j]);
        if (st.borderColor && st.borderColor.indexOf('245') !== -1 && boxes[j].offsetHeight > 180) {
          return boxes[j];
        }
      }
    }
    return null;
  }

  function ensureSquareClasses(container, cols) {
    if (!container) return;
    var children = container.children;
    if (!children || !children.length) return;
    container.classList.add(cols === 4 ? 'bf-grid4' : 'bf-grid8');
    for (var i = 0; i < children.length; i++) {
      var sq = children[i];
      var r = Math.floor(i / cols);
      var c = i % cols;
      sq.classList.add('bf-sq');
      if (!sq.classList.contains('l') && !sq.classList.contains('d')) {
        sq.classList.add((r + c) % 2 === 0 ? 'l' : 'd');
      }
      var inner = sq.firstElementChild;
      if (inner && !inner.classList.contains('bf-pc') && !inner.classList.contains('bf-chs')) {
        if (inner.classList.contains('pc') || inner.classList.contains('piece')) {
          inner.classList.add('bf-pc');
        } else if (inner.textContent && inner.textContent.trim().length === 1) {
          inner.classList.add('bf-chs');
        }
      }
    }
  }

  function renderFallbackBoard(el) {
    if (!el || el.children.length >= 64) return;
    el.innerHTML = '';
    el.classList.add('bf-grid8');
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var sq = document.createElement('button');
        sq.type = 'button';
        sq.className = 'bf-sq ' + ((r + c) % 2 === 0 ? 'l' : 'd');
        if ((r + c) % 2 === 1 && (r < 3 || r > 4)) {
          var pc = document.createElement('span');
          pc.className = 'bf-pc ' + (r < 3 ? 'b' : 'w');
          sq.appendChild(pc);
        }
        el.appendChild(sq);
      }
    }
  }

  function syncBoards() {
    injectStyles();
    var b = findArenaBoard();
    if (b) {
      if (b.children.length === 0) renderFallbackBoard(b);
      else ensureSquareClasses(b, 8);
    }
    var puz = document.getElementById('puz-board') || document.getElementById('puzzle-board');
    if (puz) {
      if (puz.children.length === 0) renderFallbackBoard(puz);
      else ensureSquareClasses(puz, 8);
    }
    var prev = document.getElementById('preview-board') || document.getElementById('skin-preview');
    if (prev && prev.children.length > 0) {
      ensureSquareClasses(prev, 4);
    }
  }

  setInterval(syncBoards, 400);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncBoards);
  } else {
    syncBoards();
  }
})();
