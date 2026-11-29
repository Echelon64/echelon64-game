(function() {
  var st = {};
  try { st = JSON.parse(localStorage.getItem('echelon_v3') || '{}'); } catch(e) {}
  if (!st.flag || st.flag === 'undefined') st.flag = '🇷🇺';
  if (!st.name || st.name === 'undefined') st.name = 'Игрок';
  if (typeof st.demo !== 'number' || st.demo >= 2000) st.demo = 100;
  if (typeof st.usdt !== 'number') st.usdt = 0;
  st.cur = st.cur || 'DEMO';
  st.bet = st.bet || 25;
  st.pvpType = st.pvpType || 'quick';
  st.timeCtrl = st.timeCtrl || '15с/ход';
  try { localStorage.setItem('echelon_v3', JSON.stringify(st)); } catch(e) {}

  function save() {
    try { localStorage.setItem('echelon_v3', JSON.stringify(st)); } catch(e) {}
    syncUI();
  }

  function syncUI() {
    var bal = st.cur === 'USDT' ? (st.usdt.toFixed(2) + ' USDT') : (Math.floor(st.demo) + ' DEMO');
    document.querySelectorAll('button, div, span').forEach(function(el) {
      if (el.children.length === 0 && /DEMO|USDT/.test(el.textContent) && el.textContent.length < 18) {
        if (!el.closest('#pvp-box')) el.textContent = bal;
      }
      if (el.children.length === 0 && el.textContent.indexOf('undefined Игрок') !== -1) {
        el.textContent = st.flag + ' ' + st.name;
      }
    });
    var av = st.customAvatar || st.avatarUrl;
    if (av) {
      document.querySelectorAll('#arena-av, .hdr-av, .prof-av').forEach(function(box) {
        box.innerHTML = '<img src="' + av + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
      });
    }
  }

  function buildPvP() {
    var arena = document.getElementById('scr-arena');
    if (!arena || document.getElementById('pvp-box')) return;
    var cards = arena.querySelectorAll('.card');
    if (cards.length < 2) return;
    var box = cards[cards.length - 1];
    box.id = 'pvp-box';
    var bets = [10, 25, 50, 100, 250, 500];
    var win = (st.bet * 2 * 0.95).toFixed(st.cur === 'USDT' ? 2 : 0);
    box.innerHTML =
      '<div style="font-size:12px;color:#94a3b8;font-weight:700;margin-bottom:8px;">2. СТАВКА И ФОРМАТ PVP С ЧЕЛОВЕКОМ</div>' +
      '<div style="display:flex;gap:8px;margin-bottom:8px;">' +
        '<button type="button" id="cur-demo" style="flex:1;padding:9px;border-radius:10px;border:1px solid ' + (st.cur==='DEMO'?'#f59e0b':'#334155') + ';background:' + (st.cur==='DEMO'?'rgba(245,158,11,.18)':'#0f172a') + ';color:#fff;font-weight:700;">DEMO (' + Math.floor(st.demo) + ')</button>' +
        '<button type="button" id="cur-usdt" style="flex:1;padding:9px;border-radius:10px;border:1px solid ' + (st.cur==='USDT'?'#10b981':'#334155') + ';background:' + (st.cur==='USDT'?'rgba(16,185,129,.18)':'#0f172a') + ';color:#fff;font-weight:700;">USDT (' + st.usdt.toFixed(2) + ')</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px;" id="bet-grid">' +
        bets.map(function(b) {
          var act = st.bet === b;
          return '<button type="button" data-bet="' + b + '" style="padding:8px;border-radius:9px;border:1px solid ' + (act?'#f59e0b':'#334155') + ';background:' + (act?'rgba(245,158,11,.2)':'#0f172a') + ';color:#fff;font-weight:700;">' + b + ' ' + st.cur + '</button>';
        }).join('') +
      '</div>' +
      '<div style="background:#0f172a;border:1px solid #1e293b;border-radius:10px;padding:8px 10px;margin-bottom:10px;display:flex;justify-content:space-between;font-size:13px;">' +
        '<span style="color:#94a3b8;">Банк (комиссия 5%):</span>' +
        '<b style="color:#10b981;">Выигрыш: ' + win + ' ' + st.cur + '</b>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-bottom:10px;">' +
        '<button type="button" id="pvp-quick" style="flex:1;padding:10px;border-radius:10px;border:1px solid ' + (st.pvpType==='quick'?'#f59e0b':'#334155') + ';background:' + (st.pvpType==='quick'?'rgba(245,158,11,.15)':'#0f172a') + ';color:#fff;font-weight:700;font-size:12px;">🌐 Поиск соперника</button>' +
        '<button type="button" id="pvp-priv" style="flex:1;padding:10px;border-radius:10px;border:1px solid ' + (st.pvpType==='priv'?'#f59e0b':'#334155') + ';background:' + (st.pvpType==='priv'?'rgba(245,158,11,.15)':'#0f172a') + ';color:#fff;font-weight:700;font-size:12px;">🔗 Стол по ссылке</button>' +
      '</div>' +
      '<div style="display:flex;gap:6px;margin-bottom:10px;">' +
        ['15с/ход', '30с/ход', '3 мин'].map(function(t) {
          var act = st.timeCtrl === t;
          return '<button type="button" data-tc="' + t + '" style="flex:1;padding:8px;border-radius:9px;border:1px solid ' + (act?'#f59e0b':'#334155') + ';background:' + (act?'rgba(245,158,11,.18)':'#0f172a') + ';color:#fff;font-size:12px;font-weight:700;">⏱ ' + t + '</button>';
        }).join('') +
      '</div>' +
      '<button type="button" id="pvp-start-btn" style="width:100%;padding:14px;border-radius:12px;border:none;background:linear-gradient(135deg,#f59e0b,#d97706);color:#0f172a;font-weight:900;font-size:15px;">⚔️ НАЙТИ СОПЕРНИКА (' + st.bet + ' ' + st.cur + ')</button>';

    document.getElementById('cur-demo').onclick = function() { st.cur = 'DEMO'; save(); rebuild(); };
    document.getElementById('cur-usdt').onclick = function() { st.cur = 'USDT'; save(); rebuild(); };
    box.querySelectorAll('[data-bet]').forEach(function(btn) {
      btn.onclick = function() { st.bet = Number(btn.getAttribute('data-bet')); save(); rebuild(); };
    });
    box.querySelectorAll('[data-tc]').forEach(function(btn) {
      btn.onclick = function() { st.timeCtrl = btn.getAttribute('data-tc'); save(); rebuild(); };
    });
    document.getElementById('pvp-quick').onclick = function() { st.pvpType = 'quick'; save(); rebuild(); };
    document.getElementById('pvp-priv').onclick = function() {
      st.pvpType = 'priv'; save(); rebuild();
      var link = location.origin + location.pathname + '?table=' + Math.floor(1000 + Math.random()*9000) + '&bet=' + st.bet + '&cur=' + st.cur;
      if (navigator.share) navigator.share({ title: 'Echelon 64 PvP', text: 'Вызов на партию (' + st.bet + ' ' + st.cur + ')', url: link }).catch(function(){});
      else if (navigator.clipboard) navigator.clipboard.writeText(link);
    };
    document.getElementById('pvp-start-btn').onclick = function() {
      if (typeof window.startPvPMatch === 'function') window.startPvPMatch(st);
    };
  }

  function rebuild() {
    var old = document.getElementById('pvp-box');
    if (old) old.id = '';
    buildPvP();
  }

  function cleanEmojiAvatars() {
    var prof = document.getElementById('scr-prof') || document.getElementById('scr-profile');
    if (!prof) return;
    prof.querySelectorAll('div').forEach(function(d) {
      if (d.children.length >= 8 && d.children.length <= 16 && /👑|🦁|🐉|🦊/.test(d.textContent)) {
        d.style.display = 'none';
      }
    });
  }

  setInterval(function() {
    buildPvP();
    cleanEmojiAvatars();
    syncUI();
  }, 500);
})();
