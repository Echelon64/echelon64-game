(function() {
  var THEME_PRICES = {
    cls: 0,
    wood: 80,
    emr: 120,
    gld: 180,
    obs: 150,
    sap: 200
  };
  var SKIN_PRICES = {
    cls: 0,
    gld: 100,
    cyn: 140,
    rb: 170
  };
  var THEME_COLORS = {
    cls: { l: '#dbe4f0', d: '#3b4a66' },
    wood: { l: '#e6c89c', d: '#7a4b2a' },
    emr: { l: '#c8f0d8', d: '#1e6b43' },
    gld: { l: '#faecc8', d: '#8a621c' },
    obs: { l: '#8c96a8', d: '#1c2331' },
    sap: { l: '#c4d8fa', d: '#1d3f8a' }
  };
  var SKIN_COLORS = {
    cls: { w: 'radial-gradient(circle at 35% 30%, #ffffff, #cbd5e1 65%, #94a3b8)', b: 'radial-gradient(circle at 35% 30%, #475569, #1e293b 65%, #090d16)', wc: '#f8fafc', bc: '#1e293b' },
    gld: { w: 'radial-gradient(circle at 35% 30%, #fef08a, #eab308 65%, #a16207)', b: 'radial-gradient(circle at 35% 30%, #78350f, #451a03 65%, #1c0a00)', wc: '#fde047', bc: '#713f12' },
    cyn: { w: 'radial-gradient(circle at 35% 30%, #a5f3fc, #06b6d4 65%, #0e7490)', b: 'radial-gradient(circle at 35% 30%, #f472b6, #db2777 65%, #831843)', wc: '#22d3ee', bc: '#ec4899' },
    rb:  { w: 'radial-gradient(circle at 35% 30%, #fecaca, #ef4444 65%, #991b1b)', b: 'radial-gradient(circle at 35% 30%, #64748b, #1e293b 65%, #020617)', wc: '#f87171', bc: '#334155' }
  };

  var activeTheme = 'cls';
  var activeSkin = 'cls';

  function findPreviewBox() {
    var ids = ['prev-board', 'preview-board', 'skin-preview', 'demo-board'];
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el) return el;
    }
    var scr = document.getElementById('scr-skins');
    if (scr) {
      var divs = scr.querySelectorAll('div');
      for (var j = 0; j < divs.length; j++) {
        var st = window.getComputedStyle(divs[j]);
        if (st.borderColor && st.borderColor.indexOf('245') !== -1 && divs[j].offsetHeight > 120) {
          return divs[j];
        }
      }
    }
    return null;
  }

  function renderPreview4x4() {
    var box = findPreviewBox();
    if (!box) return;
    var tc = THEME_COLORS[activeTheme] || THEME_COLORS.cls;
    var sc = SKIN_COLORS[activeSkin] || SKIN_COLORS.cls;

    box.style.display = 'grid';
    box.style.gridTemplateColumns = 'repeat(4, 1fr)';
    box.style.gridTemplateRows = 'repeat(4, 1fr)';
    box.style.overflow = 'hidden';
    box.innerHTML = '';

    var layout = [
      ['b', null, 'b', null],
      [null, '♛', null, '♜'],
      ['♙', null, '♔', null],
      [null, 'w', null, 'w']
    ];

    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 4; c++) {
        var cell = document.createElement('div');
        var isLight = (r + c) % 2 === 0;
        cell.style.background = isLight ? tc.l : tc.d;
        cell.style.display = 'flex';
        cell.style.alignItems = 'center';
        cell.style.justifyContent = 'center';
        cell.style.aspectRatio = '1 / 1';

        var item = layout[r][c];
        if (item === 'w' || item === 'b') {
          var pc = document.createElement('div');
          pc.style.width = '72%';
          pc.style.height = '72%';
          pc.style.borderRadius = '50%';
          pc.style.background = item === 'w' ? sc.w : sc.b;
          pc.style.boxShadow = '0 3px 6px rgba(0,0,0,0.45), inset 0 2px 3px rgba(255,255,255,0.35)';
          pc.style.border = '2px solid ' + (item === 'w' ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.2)');
          cell.appendChild(pc);
        } else if (item) {
          var ch = document.createElement('span');
          ch.textContent = item;
          ch.style.fontSize = '24px';
          ch.style.lineHeight = '1';
          var isWhiteCh = (item === '♙' || item === '♔');
          ch.style.color = isWhiteCh ? sc.wc : sc.bc;
          ch.style.textShadow = isWhiteCh
            ? '0 2px 4px rgba(0,0,0,0.75)'
            : '0 1px 2px rgba(255,255,255,0.55), 0 2px 4px rgba(0,0,0,0.8)';
          cell.appendChild(ch);
        }
        box.appendChild(cell);
      }
    }
  }

  function fixPricesAndBind() {
    var scr = document.getElementById('scr-skins');
    if (!scr) return;

    var cards = scr.querySelectorAll('button, [data-act]');
    cards.forEach(function(btn) {
      var act = btn.getAttribute('data-act') || '';
      var arg = btn.getAttribute('data-arg') || btn.getAttribute('data-id') || '';
      var price = 0;
      if (THEME_PRICES.hasOwnProperty(arg)) price = THEME_PRICES[arg];
      else if (SKIN_PRICES.hasOwnProperty(arg)) price = SKIN_PRICES[arg];

      if (btn.innerHTML.indexOf('undefined') !== -1) {
        var label = price === 0 ? '✅ Бесплатно' : ('💰 ' + price + ' DEMO');
        btn.innerHTML = btn.innerHTML.replace(/💰?\s*undefined\s*DEMO/gi, label);
      }

      if (!btn.getAttribute('data-sf-bound')) {
        btn.setAttribute('data-sf-bound', '1');
        btn.addEventListener('click', function() {
          if (THEME_COLORS[arg]) activeTheme = arg;
          if (SKIN_COLORS[arg]) activeSkin = arg;
          renderPreview4x4();
        });
      }
    });

    if (scr.innerHTML.indexOf('undefined') !== -1) {
      var walker = document.createTreeWalker(scr, NodeFilter.SHOW_TEXT, null, false);
      var node;
      var idx = 0;
      var fallbackList = ['✅ Бесплатно', '💰 80 DEMO', '💰 120 DEMO', '💰 180 DEMO', '💰 150 DEMO', '💰 200 DEMO', '✅ Бесплатно', '💰 100 DEMO', '💰 140 DEMO', '💰 170 DEMO'];
      while ((node = walker.nextNode())) {
        if (node.nodeValue && node.nodeValue.indexOf('undefined') !== -1) {
          node.nodeValue = node.nodeValue.replace(/undefined\s*DEMO/gi, fallbackList[idx % fallbackList.length]);
          idx++;
        }
      }
    }
  }

  function tick() {
    fixPricesAndBind();
    var box = findPreviewBox();
    if (box && box.children.length === 0) {
      renderPreview4x4();
    }
  }

  setInterval(tick, 400);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', tick);
  } else {
    tick();
  }
})();
