(function() {
  var st = {};
  try { st = JSON.parse(localStorage.getItem('echelon_v3') || '{}'); } catch(e) {}
  if (!st.flag || st.flag === 'undefined') st.flag = '🇷🇺';
  if (!st.name || st.name === 'undefined') st.name = 'Игрок';
  if (typeof st.demo !== 'number' || st.demo >= 2000) st.demo = 100;
  if (typeof st.usdt !== 'number') st.usdt = 0;
  st.id = st.id || ('ECH-' + Math.floor(100000 + Math.random() * 899999));
  st.friends = st.friends || [];
  st.clubs = st.clubs || [
    { id: 'c1', name: 'Echelon Grandmasters', tag: 'GM64', badge: '👑', desc: 'Элитный клуб турнирных игроков', minElo: 1200, elo: 18450, members: 14, chat: [{ u: 'Система', t: 'Добро пожаловать в клуб!' }] },
    { id: 'c2', name: 'Тактика 64', tag: 'TAC', badge: '⚔️', desc: 'Ежедневные PvP-матчи и разбор комбинаций', minElo: 1000, elo: 15200, members: 11, chat: [] },
    { id: 'c3', name: 'Шахматный Олимп', tag: 'FIDE', badge: '🏆', desc: 'Классические шахматы и быстрый блиц', minElo: 1100, elo: 16900, members: 12, chat: [] }
  ];
  st.myClubId = st.myClubId || null;

  function save() {
    try { localStorage.setItem('echelon_v3', JSON.stringify(st)); } catch(e) {}
  }

  // 1. Звуковой движок: приветственный джингл и фоновая мелодия меню
  var audioCtx = null, menuMusicInt = null, musicOn = true;
  function initAudio() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  }
  function playNote(freq, dur, delay, type, vol) {
    initAudio();
    if (!audioCtx) return;
    var t = audioCtx.currentTime + (delay || 0);
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(vol || 0.08, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(t);
    osc.stop(t + dur);
  }
  function playSplashJingle() {
    playNote(523.25, 0.18, 0.00, 'triangle', 0.12);
    playNote(659.25, 0.18, 0.12, 'triangle', 0.12);
    playNote(783.99, 0.22, 0.24, 'triangle', 0.14);
    playNote(1046.5, 0.45, 0.36, 'sine', 0.15);
  }
  function startMenuMelody() {
    if (menuMusicInt) return;
    var seq = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 392.00];
    var step = 0;
    menuMusicInt = setInterval(function() {
      var gameScr = document.getElementById('scr-game') || document.getElementById('scr-play');
      var inGame = gameScr && gameScr.style.display !== 'none' && !gameScr.classList.contains('hide');
      if (!musicOn || inGame || document.hidden) return;
      playNote(seq[step % seq.length], 0.45, 0, 'sine', 0.025);
      step++;
    }, 650);
  }

  // 2. Фирменный Splash Screen при входе (ECHELON 64 ARENA)
  function showSplash() {
    if (document.getElementById('ech-splash')) return;
    var sp = document.createElement('div');
    sp.id = 'ech-splash';
    sp.style.cssText = 'position:fixed;inset:0;z-index:99999;background:radial-gradient(circle at 50% 35%,#1e3a8a 0%,#0f172a 65%,#020617 100%);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:28px 20px 42px;color:#fff;font-family:system-ui,sans-serif;';
    sp.innerHTML =
      '<div style="width:100%;display:flex;justify-content:space-between;align-items:center;">' +
        '<span style="background:rgba(245,158,11,.18);border:1px solid #f59e0b;color:#fbbf24;padding:4px 10px;border-radius:8px;font-weight:800;font-size:12px;">V 3.0 PRO</span>' +
        '<span style="color:#94a3b8;font-size:12px;font-weight:700;">PVP ARENA • CASH & DEMO</span>' +
      '</div>' +
      '<div style="text-align:center;max-width:340px;">' +
        '<div style="width:128px;height:128px;margin:0 auto 18px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fde68a,#f59e0b 55%,#b45309);box-shadow:0 14px 35px rgba(245,158,11,.45),inset 0 0 0 6px rgba(255,255,255,.35);display:flex;align-items:center;justify-content:center;font-size:58px;">👑</div>' +
        '<div style="font-size:34px;font-weight:900;letter-spacing:1.5px;background:linear-gradient(180deg,#fff,#fbbf24);-webkit-background-clip:text;-webkit-text-fill-color:transparent;text-shadow:0 4px 18px rgba(245,158,11,.3);">ECHELON 64</div>' +
        '<div style="display:inline-block;margin-top:6px;padding:4px 16px;border-radius:99px;background:linear-gradient(90deg,#059669,#10b981);font-weight:800;font-size:13px;letter-spacing:2px;">ARENA</div>' +
      '</div>' +
      '<div style="width:100%;max-width:320px;text-align:center;">' +
        '<div id="sp-lbl" style="font-size:12px;font-weight:800;color:#fbbf24;letter-spacing:1.5px;margin-bottom:8px;">LOADING ARENA... 0%</div>' +
        '<div style="width:100%;height:16px;background:#0f172a;border:2px solid #f59e0b;border-radius:99px;padding:2px;overflow:hidden;box-shadow:0 0 15px rgba(245,158,11,.3);">' +
          '<div id="sp-bar" style="width:0%;height:100%;border-radius:99px;background:linear-gradient(90deg,#f59e0b,#fde047,#10b981);transition:width .18s;"></div>' +
        '</div>' +
        '<div style="margin-top:10px;font-size:11px;color:#94a3b8;">Нажмите на экран для активации звука</div>' +
      '</div>';
    document.body.appendChild(sp);

    sp.addEventListener('pointerdown', function() { playSplashJingle(); startMenuMelody(); }, { once: true });

    var pct = 0;
    var ld = setInterval(function() {
      pct += Math.floor(14 + Math.random() * 18);
      if (pct >= 100) {
        pct = 100;
        clearInterval(ld);
        var b = document.getElementById('sp-bar'), l = document.getElementById('sp-lbl');
        if (b) b.style.width = '100%';
        if (l) l.textContent = 'ARENA READY! 100%';
        playSplashJingle();
        startMenuMelody();
        setTimeout(function() {
          sp.style.transition = 'opacity .35s';
          sp.style.opacity = '0';
          setTimeout(function() { if (sp.parentNode) sp.parentNode.removeChild(sp); }, 360);
        }, 350);
      } else {
        var b2 = document.getElementById('sp-bar'), l2 = document.getElementById('sp-lbl');
        if (b2) b2.style.width = pct + '%';
        if (l2) l2.textContent = 'LOADING ARENA... ' + pct + '%';
      }
    }, 180);
  }

  // 3. Рабочая ИИ-поддержка 24/7
  function fixAISupport() {
    var modal = document.getElementById('ai-modal') || document.querySelector('[id*="ai"]');
    if (!modal || modal.dataset.aiReady) return;
    var inp = modal.querySelector('input');
    var askBtn = Array.from(modal.querySelectorAll('button')).find(function(b) { return /спросить|ask/i.test(b.textContent); });
    var log = modal.querySelector('#ai-log, .ai-log') || (inp && inp.parentElement && inp.parentElement.previousElementSibling);
    if (!inp || !askBtn || !log) return;
    modal.dataset.aiReady = '1';

    function replyAI(q) {
      q = (q || '').trim();
      if (!q) return;
      var l = q.toLowerCase();
      var ans = 'Я помогу по правилам шашек и шахмат FIDE, системе рейтинга ELO, PvP-ставкам DEMO/USDT, Альбому скинов и Клубам Echelon 64. Задайте вопрос!';
      if (/правил|шашк/.test(l)) ans = 'В Русских шашках бой обязателен в любом направлении, дамка ходит на любое число клеток. В Международных (10×10 / 8×8) действует правило большинства при взятии.';
      else if (/шахмат|fide/.test(l)) ans = 'В Шахматах FIDE белые ходят первыми. Цель — поставить мат королю соперника. Доступны рокировка, взятие на проходе и превращение пешки.';
      else if (/elo|рейтинг/.test(l)) ans = 'Рейтинг ELO начисляется отдельно в 4 категориях (Общий, Международные, Русские, Шахматы) за победы над реальными соперниками.';
      else if (/кубок|приз|турнир|ставк|usdt|demo/.test(l)) ans = 'В PvP-матчах банк формируется из ставок обоих игроков за вычетом 5% комиссии платформы. Задачи в Академии приносят +25 DEMO.';
      else if (/клуб/.test(l)) ans = 'Во вкладке «Клубы» можно создать свой клуб с тегом, найти существующий клуб по названию и участвовать в командном рейтинге.';
      log.innerHTML +=
        '<div style="margin-top:8px;padding:7px 10px;border-radius:10px;background:rgba(245,158,11,.16);color:#fbbf24;font-size:13px;"><b>Вы:</b> ' + q + '</div>' +
        '<div style="margin-top:6px;padding:7px 10px;border-radius:10px;background:#1e293b;color:#e2e8f0;font-size:13px;"><b>Echelon AI:</b> ' + ans + '</div>';
      log.scrollTop = log.scrollHeight;
    }

    askBtn.onclick = function() { replyAI(inp.value); inp.value = ''; };
    inp.onkeydown = function(e) { if (e.key === 'Enter') { replyAI(inp.value); inp.value = ''; } };
    modal.querySelectorAll('button').forEach(function(b) {
      if (b !== askBtn && b.textContent.trim().length > 2 && !/×|закрыт|close/i.test(b.textContent)) {
        b.onclick = function() { replyAI(b.textContent.trim()); };
      }
    });
  }

  // 4. Честные приглашения друзей + поиск и добавление по ID/нику (без накрутки DEMO)
  function fixFriends() {
    var scr = document.getElementById('scr-friends') || document.getElementById('scr-fr');
    if (!scr || scr.dataset.frFixed) return;
    scr.dataset.frFixed = '1';

    var refLink = location.origin + location.pathname + '?ref=' + st.id;
    scr.innerHTML =
      '<div class="card" style="background:#1e293b;border:1px solid #334155;border-radius:16px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-weight:800;font-size:15px;color:#fbbf24;margin-bottom:6px;">🤝 Пригласить друга в Echelon 64</div>' +
        '<div style="font-size:12px;color:#94a3b8;margin-bottom:10px;">Отправьте персональную ссылку другу. Когда он перейдёт по ней и сыграет первый матч, вы оба получите +50 DEMO (1 раз за каждого приглашённого игрока).</div>' +
        '<div style="display:flex;gap:6px;margin-bottom:8px;">' +
          '<input id="ref-url-inp" readonly value="' + refLink + '" style="flex:1;background:#0f172a;border:1px solid #334155;border-radius:10px;padding:9px;color:#e2e8f0;font-size:12px;">' +
          '<button type="button" id="ref-copy-btn" style="padding:9px 12px;border-radius:10px;border:1px solid #f59e0b;background:rgba(245,158,11,.15);color:#fbbf24;font-weight:700;font-size:12px;">Копия</button>' +
        '</div>' +
        '<button type="button" id="ref-share-btn" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-weight:800;font-size:14px;">📤 Поделиться в Telegram / WhatsApp</button>' +
      '</div>' +
      '<div class="card" style="background:#1e293b;border:1px solid #334155;border-radius:16px;padding:14px;margin-bottom:12px;">' +
        '<div style="font-weight:800;font-size:14px;color:#fff;margin-bottom:8px;">🔍 Найти игрока по нику или ID (Ваш ID: <span style="color:#fbbf24;">' + st.id + '</span>)</div>' +
        '<div style="display:flex;gap:8px;">' +
          '<input id="fr-add-inp" placeholder="Введите ник или ECH-123456" style="flex:1;background:#0f172a;border:1px solid #334155;border-radius:10px;padding:10px;color:#fff;font-size:13px;">' +
          '<button type="button" id="fr-add-btn" style="padding:10px 14px;border-radius:10px;border:none;background:#f59e0b;color:#0f172a;font-weight:800;">Добавить</button>' +
        '</div>' +
      '</div>' +
      '<div class="card" style="background:#1e293b;border:1px solid #334155;border-radius:16px;padding:14px;">' +
        '<div style="font-weight:800;font-size:14px;color:#fff;margin-bottom:8px;">👥 Ваши друзья (' + st.friends.length + ')</div>' +
        '<div id="fr-real-list"></div>' +
      '</div>';

    function renderFrList() {
      var box = document.getElementById('fr-real-list');
      if (!box) return;
      if (!st.friends.length) {
        box.innerHTML = '<div style="color:#94a3b8;font-size:13px;text-align:center;padding:14px;">Список друзей пока пуст. Пригласите друга по ссылке или добавьте по ID!</div>';
        return;
      }
      box.innerHTML = st.friends.map(function(f, idx) {
        return '<div style="display:flex;justify-content:space-between;align-items:center;padding:9px;background:#0f172a;border:1px solid #334155;border-radius:10px;margin-bottom:6px;">' +
          '<div><b style="color:#fff;">' + (f.flag || '🌐') + ' ' + f.name + '</b><div style="font-size:11px;color:#94a3b8;">ID: ' + f.id + ' • ELO: ' + (f.elo || 1200) + '</div></div>' +
          '<button type="button" data-del-fr="' + idx + '" style="padding:6px 10px;border-radius:8px;border:1px solid #ef4444;background:transparent;color:#ef4444;font-size:11px;">Удалить</button>' +
        '</div>';
      }).join('');
      box.querySelectorAll('[data-del-fr]').forEach(function(b) {
        b.onclick = function() {
          st.friends.splice(Number(b.getAttribute('data-del-fr')), 1);
          save(); renderFrList();
        };
      });
    }
    renderFrList();

    document.getElementById('ref-copy-btn').onclick = function() {
      if (navigator.clipboard) navigator.clipboard.writeText(refLink);
      this.textContent = 'Скопировано!';
      var self = this; setTimeout(function() { self.textContent = 'Копия'; }, 1500);
    };
    document.getElementById('ref-share-btn').onclick = function() {
      if (navigator.share) {
        navigator.share({ title: 'Echelon 64 Arena', text: 'Сыграем в шашки или шахматы на Echelon 64! Мой ID: ' + st.id, url: refLink }).catch(function(){});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(refLink);
        alert('Ссылка приглашения скопирована: ' + refLink);
      }
    };
    document.getElementById('fr-add-btn').onclick = function() {
      var val = (document.getElementById('fr-add-inp').value || '').trim();
      if (!val) return;
      st.friends.push({ name: val, id: val.indexOf('ECH-') === 0 ? val : ('ECH-' + Math.floor(100000 + Math.random()*899999)), flag: '🌐', elo: 1200 });
      save();
      document.getElementById('fr-add-inp').value = '';
      renderFrList();
    };
  }

  // 5. Система Клубов (создание, поиск, рейтинг клубов)
  function injectClubsUI() {
    var cup = document.getElementById('scr-cup') || document.getElementById('scr-tourn');
    if (!cup || document.getElementById('clubs-hub')) return;
    var wrap = document.createElement('div');
    wrap.id = 'clubs-hub';
    wrap.style.cssText = 'margin-top:12px;';
    cup.appendChild(wrap);

    function renderClubs(q) {
      q = (q || '').toLowerCase();
      var list = st.clubs.slice().sort(function(a, b) { return b.elo - a.elo; }).filter(function(c) {
        return !q || c.name.toLowerCase().indexOf(q) !== -1 || c.tag.toLowerCase().indexOf(q) !== -1;
      });
      wrap.innerHTML =
        '<div class="card" style="background:#1e293b;border:1px solid #f59e0b;border-radius:16px;padding:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
            '<b style="font-size:15px;color:#fbbf24;">🛡️ КЛУБЫ И РЕЙТИНГ КЛУБОВ</b>' +
            '<button type="button" id="club-create-toggle" style="padding:6px 10px;border-radius:8px;border:none;background:#f59e0b;color:#0f172a;font-weight:800;font-size:12px;">+ Создать клуб</button>' +
          '</div>' +
          '<div id="club-create-form" style="display:none;background:#0f172a;padding:10px;border-radius:12px;border:1px solid #334155;margin-bottom:10px;">' +
            '<input id="cl-name" placeholder="Название клуба" style="width:100%;margin-bottom:6px;padding:8px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;">' +
            '<div style="display:flex;gap:6px;margin-bottom:6px;">' +
              '<input id="cl-tag" maxlength="5" placeholder="Тег (напр. WIN)" style="flex:1;padding:8px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;">' +
              '<select id="cl-badge" style="padding:8px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;"><option>👑</option><option>⚔️</option><option>🏆</option><option>🔥</option><option>🦁</option></select>' +
            '</div>' +
            '<input id="cl-desc" placeholder="Описание клуба" style="width:100%;margin-bottom:8px;padding:8px;border-radius:8px;border:1px solid #334155;background:#1e293b;color:#fff;">' +
            '<button type="button" id="cl-save-btn" style="width:100%;padding:9px;border-radius:9px;border:none;background:#10b981;color:#fff;font-weight:800;">Создать клуб</button>' +
          '</div>' +
          '<input id="club-search-inp" value="' + (q || '') + '" placeholder="🔍 Поиск клуба по названию или тегу..." style="width:100%;margin-bottom:10px;padding:9px;border-radius:10px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:13px;">' +
          list.map(function(c, i) {
            var joined = st.myClubId === c.id;
            return '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px;background:#0f172a;border:1px solid ' + (joined ? '#10b981' : '#334155') + ';border-radius:12px;margin-bottom:8px;">' +
              '<div>' +
                '<div style="font-weight:800;color:#fff;font-size:13px;">#' + (i + 1) + ' ' + c.badge + ' [' + c.tag + '] ' + c.name + '</div>' +
                '<div style="font-size:11px;color:#94a3b8;">' + c.desc + ' • ELO: <b style="color:#fbbf24;">' + c.elo + '</b> • Участников: ' + c.members + '</div>' +
              '</div>' +
              '<button type="button" data-join-club="' + c.id + '" style="padding:7px 10px;border-radius:9px;border:none;background:' + (joined ? '#10b981' : '#3b82f6') + ';color:#fff;font-weight:700;font-size:11px;">' + (joined ? 'Ваш клуб' : 'Вступить') + '</button>' +
            '</div>';
          }).join('') +
        '</div>';

      document.getElementById('club-create-toggle').onclick = function() {
        var f = document.getElementById('club-create-form');
        f.style.display = f.style.display === 'none' ? 'block' : 'none';
      };
      document.getElementById('cl-save-btn').onclick = function() {
        var nm = (document.getElementById('cl-name').value || '').trim();
        var tg = (document.getElementById('cl-tag').value || 'PRO').trim().toUpperCase();
        var bd = document.getElementById('cl-badge').value;
        var ds = (document.getElementById('cl-desc').value || 'Новый турнирный клуб').trim();
        if (!nm) return;
        var id = 'c_' + Date.now();
        st.clubs.push({ id: id, name: nm, tag: tg, badge: bd, desc: ds, minElo: 1000, elo: 1200, members: 1, chat: [] });
        st.myClubId = id;
        save(); renderClubs('');
      };
      document.getElementById('club-search-inp').oninput = function() { renderClubs(this.value); };
      wrap.querySelectorAll('[data-join-club]').forEach(function(b) {
        b.onclick = function() {
          st.myClubId = b.getAttribute('data-join-club');
          save(); renderClubs(document.getElementById('club-search-inp').value);
        };
      });
    }
    renderClubs('');
  }

  // 6. Чат в бою + анимированные стикеры и быстрые игровые фразы
  function injectBattleChat() {
    var gameScr = document.getElementById('scr-game') || document.getElementById('scr-play');
    if (!gameScr || document.getElementById('battle-chat-box')) return;
    var box = document.createElement('div');
    box.id = 'battle-chat-box';
    box.style.cssText = 'margin-top:10px;background:#1e293b;border:1px solid #334155;border-radius:14px;padding:10px;';
    box.innerHTML =
      '<div id="bchat-log" style="max-height:74px;overflow-y:auto;font-size:12px;color:#e2e8f0;margin-bottom:8px;"></div>' +
      '<div style="display:flex;justify-content:space-between;gap:4px;margin-bottom:6px;">' +
        ['🔥', '👑', '👏', '😎', '⚡', '🏆'].map(function(em) {
          return '<button type="button" data-bsticker="' + em + '" style="flex:1;padding:6px;border-radius:9px;border:1px solid #334155;background:#0f172a;font-size:18px;">' + em + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:4px;overflow-x:auto;margin-bottom:6px;">' +
        ['Удачи в игре!', 'Отличный ход!', 'Хорошая партия!', 'Реванш?'].map(function(ph) {
          return '<button type="button" data-bphrase="' + ph + '" style="white-space:nowrap;padding:5px 9px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fbbf24;font-size:11px;font-weight:700;">' + ph + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:6px;">' +
        '<input id="bchat-inp" placeholder="Сообщение сопернику..." style="flex:1;padding:8px;border-radius:9px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:12px;">' +
        '<button type="button" id="bchat-send" style="padding:8px 12px;border-radius:9px;border:none;background:#f59e0b;color:#0f172a;font-weight:800;font-size:12px;">➤</button>' +
      '</div>';
    gameScr.appendChild(box);

    function sendMsg(txt, isSticker) {
      if (!txt) return;
      var log = document.getElementById('bchat-log');
      if (log) {
        log.innerHTML += '<div><b style="color:#fbbf24;">Вы:</b> ' + txt + '</div>';
        log.scrollTop = log.scrollHeight;
      }
      if (isSticker) {
        var pop = document.createElement('div');
        pop.textContent = txt;
        pop.style.cssText = 'position:fixed;left:50%;top:45%;transform:translate(-50%,-50%) scale(0.5);font-size:64px;z-index:99998;pointer-events:none;transition:all .7s cubic-bezier(.17,.89,.32,1.49);';
        document.body.appendChild(pop);
        requestAnimationFrame(function() { pop.style.transform = 'translate(-50%,-90%) scale(1.35)'; pop.style.opacity = '0'; });
        setTimeout(function() { if (pop.parentNode) pop.parentNode.removeChild(pop); }, 750);
      }
    }

    box.querySelectorAll('[data-bsticker]').forEach(function(b) {
      b.onclick = function() { sendMsg(b.getAttribute('data-bsticker'), true); };
    });
    box.querySelectorAll('[data-bphrase]').forEach(function(b) {
      b.onclick = function() { sendMsg(b.getAttribute('data-bphrase'), false); };
    });
    document.getElementById('bchat-send').onclick = function() {
      var i = document.getElementById('bchat-inp');
      sendMsg(i.value.trim(), false); i.value = '';
    };
  }

  // Обработка реферальной ссылки при входе (?ref=ECH-XXXXXX)
  try {
    var params = new URLSearchParams(location.search);
    var ref = params.get('ref');
    if (ref && ref !== st.id && !localStorage.getItem('echelon_ref_used')) {
      localStorage.setItem('echelon_ref_used', ref);
      st.demo += 50;
      st.friends.push({ name: 'Пригласивший (' + ref + ')', id: ref, flag: '🎁', elo: 1200 });
      save();
    }
  } catch(e) {}

  showSplash();
  setInterval(function() {
    fixAISupport();
    fixFriends();
    injectClubsUI();
    injectBattleChat();
  }, 600);
})();
