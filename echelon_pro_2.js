(function() {
  var st = {};
  try { st = JSON.parse(localStorage.getItem('echelon_v3') || '{}'); } catch(e) {}
  if (!st.flag || st.flag === 'undefined') st.flag = '🇷🇺';
  if (!st.name || st.name === 'undefined') st.name = 'Игрок';
  if (!st.lang) st.lang = 'RU';
  if (!st.elo || typeof st.elo !== 'object') {
    var base = typeof st.elo === 'number' ? st.elo : 1200;
    st.elo = { total: base, int: base, rus: base, chs: base };
  }
  if (!Array.isArray(st.clubMsgs)) st.clubMsgs = [];
  if (!Array.isArray(st.clubs)) st.clubs = [];
  if (!st.myClub) st.myClub = null;

  function save() {
    try { localStorage.setItem('echelon_v3', JSON.stringify(st)); } catch(e) {}
    syncProfileUI();
  }

  var COUNTRIES = [
    ['🇷🇺','Россия'],['🇰🇿','Казахстан'],['🇧🇾','Беларусь'],['🇺🇿','Узбекистан'],['🇰🇬','Кыргызстан'],
    ['🇦🇲','Армения'],['🇦🇿','Азербайджан'],['🇬🇪','Грузия'],['🇹🇯','Таджикистан'],['🇹🇲','Туркменистан'],
    ['🇲🇩','Молдова'],['🇺🇦','Украина'],['🇺🇸','США'],['🇩🇪','Германия'],['🇫🇷','Франция'],
    ['🇬🇧','Великобритания'],['🇪🇸','Испания'],['🇮🇹','Италия'],['🇹🇷','Турция'],['🇨🇳','Китай'],
    ['🇯🇵','Япония'],['🇰🇷','Южная Корея'],['🇮🇳','Индия'],['🇧🇷','Бразилия'],['🇦🇪','ОАЭ'],
    ['🇨🇦','Канада'],['🇦🇺','Австралия'],['🇵🇱','Польша'],['🇳🇱','Нидерланды'],['🇸🇪','Швеция'],
    ['🇳🇴','Норвегия'],['🇫🇮','Финляндия'],['🇩🇰','Дания'],['🇨🇭','Швейцария'],['🇦🇹','Австрия'],
    ['🇧🇪','Бельгия'],['🇵🇹','Португалия'],['🇬🇷','Греция'],['🇨🇿','Чехия'],['🇭🇺','Венгрия'],
    ['🇷🇴','Румыния'],['🇧🇬','Болгария'],['🇷🇸','Сербия'],['🇭🇷','Хорватия'],['🇸🇰','Словакия'],
    ['🇸🇮','Словения'],['🇱🇹','Литва'],['🇱🇻','Латвия'],['🇪🇪','Эстония'],['🇮🇪','Ирландия'],
    ['🇮🇸','Исландия'],['🇲🇽','Мексика'],['🇦🇷','Аргентина'],['🇨🇱','Чили'],['🇨🇴','Колумбия'],
    ['🇵🇪','Перу'],['🇻🇪','Венесуэла'],['🇺🇾','Уругвай'],['🇪🇨','Эквадор'],['🇨🇺','Куба'],
    ['🇸🇦','Саудовская Аравия'],['🇶🇦','Катар'],['🇰🇼','Кувейт'],['🇧🇭','Бахрейн'],['🇴🇲','Оман'],
    ['🇮🇱','Израиль'],['🇯🇴','Иордания'],['🇱🇧','Ливан'],['🇪🇬','Египет'],['🇲🇦','Марокко'],
    ['🇹🇳','Тунис'],['🇩🇿','Алжир'],['🇿🇦','ЮАР'],['🇳🇬','Нигерия'],['🇰🇪','Кения'],
    ['🇪🇹','Эфиопия'],['🇬🇭','Гана'],['🇹🇭','Таиланд'],['🇻🇳','Вьетнам'],['🇮🇩','Индонезия'],
    ['🇲🇾','Малайзия'],['🇸🇬','Сингапур'],['🇵🇭','Филиппины'],['🇵🇰','Пакистан'],['🇧🇩','Бангладеш'],
    ['🇱🇰','Шри-Ланка'],['🇳🇵','Непал'],['🇲🇳','Монголия'],['🇳🇿','Новая Зеландия'],['🇨🇾','Кипр'],
    ['🇲🇹','Мальта'],['🇱🇺','Люксембург'],['🇲🇨','Монако'],['🇦🇩','Андорра'],['🇱🇮','Лихтенштейн'],
    ['🇸🇲','Сан-Марино'],['🇻🇦','Ватикан'],['🇲🇪','Черногория'],['🇧🇦','Босния и Герцеговина'],
    ['🇲🇰','Северная Македония'],['🇦🇱','Албания'],['🇩🇴','Доминикана'],['🇵🇦','Панама'],
    ['🇨🇷','Коста-Рика'],['🇬🇹','Гватемала'],['🇧🇴','Боливия'],['🇵🇾','Парагвай'],['🇸🇻','Сальвадор'],
    ['🇭🇳','Гондурас'],['🇳🇮','Никарагуа'],['🇯🇲','Ямайка'],['🇹🇹','Тринидад и Тобаго'],['🇧🇸','Багамы'],
    ['🇲🇻','Мальдивы'],['🇸🇨','Сейшелы']
  ];

  function makeAvatarSVG(idx) {
    var palettes = [
      ['#f59e0b','#78350f','#fef3c7','Гроссмейстер'],['#ec4899','#831843','#fce7f3','Королева'],
      ['#06b6d4','#164e63','#cffafe','Кибер-Стратег'],['#10b981','#064e3b','#d1fae5','Чемпион'],
      ['#8b5cf6','#4c1d95','#ede9fe','Валькирия'],['#f97316','#7c2d12','#ffedd5','Тактик'],
      ['#eab308','#713f12','#fef9c3','Император'],['#f43f5e','#881337','#ffe4e6','Амазонка'],
      ['#3b82f6','#1e3a8a','#dbeafe','Фантом'],['#14b8a6','#134e4a','#ccfbf1','Аристократ'],
      ['#a855f7','#581c87','#f3e8ff','Маэстро'],['#ef4444','#7f1d1d','#fee2e2','Звезда Клуба']
    ];
    var p = palettes[idx % palettes.length];
    var isFem = idx % 2 === 1;
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
      '<defs><radialGradient id="g' + idx + '" cx="35%" cy="30%"><stop offset="0%" stop-color="' + p[0] + '"/><stop offset="100%" stop-color="' + p[1] + '"/></radialGradient></defs>' +
      '<rect width="120" height="120" rx="60" fill="url(#g' + idx + ')"/>' +
      '<circle cx="60" cy="48" r="22" fill="#fde68a"/>' +
      (isFem
        ? '<path d="M35 55 Q35 22 60 22 Q85 22 85 55 L88 82 L32 82 Z" fill="#1e1b4b"/>'
        : '<path d="M38 42 Q40 20 60 20 Q80 20 82 42 Q72 32 60 32 Q48 32 38 42 Z" fill="#0f172a"/>') +
      '<circle cx="52" cy="48" r="2.6" fill="#0f172a"/><circle cx="68" cy="48" r="2.6" fill="#0f172a"/>' +
      '<path d="M53 58 Q60 64 67 58" stroke="#92400e" stroke-width="2.5" fill="none" stroke-linecap="round"/>' +
      '<path d="M26 112 C28 84 92 84 94 112 Z" fill="' + p[2] + '" opacity="0.92"/>' +
      '<polygon points="46,20 53,10 60,18 67,10 74,20" fill="#fbbf24" stroke="#78350f" stroke-width="1.2"/>' +
      '</svg>';
    return { url: 'data:image/svg+xml;utf8,' + encodeURIComponent(svg), title: p[3] };
  }

  var AVATARS = [];
  for (var i = 0; i < 12; i++) AVATARS.push(makeAvatarSVG(i));
  if (!st.avatarUrl) st.avatarUrl = AVATARS[0].url;

  var DICT = {
    EN: {
      'Арена':'Arena','Задачи':'Puzzles','Скины':'Skins','Кубок':'Cup','Друзья':'Friends','Профиль':'Profile',
      'Сохранить профиль':'Save Profile','Загрузить фото из галереи':'Upload from Gallery',
      'ЯЗЫК ИНТЕРФЕЙСА':'INTERFACE LANGUAGE','ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ':'YOUR CATEGORY RATINGS',
      'ЧАТ КЛУБА (РЕАЛЬНЫЕ ИГРОКИ)':'CLUB CHAT (REAL PLAYERS)','Академия задач':'Puzzle Academy',
      'Следующая задача':'Next Puzzle','ПРИМЕРКА СКИНА НА ДОСКЕ':'SKIN PREVIEW ON BOARD',
      'ТЕМА ИГРОВОЙ ДОСКИ':'BOARD THEME','СТИЛЬ ШАШЕК И ФИГУР':'CHECKERS & PIECES STYLE'
    },
    ES: {
      'Арена':'Arena','Задачи':'Táctica','Скины':'Aspectos','Кубок':'Copa','Друзья':'Amigos','Профиль':'Perfil',
      'Сохранить профиль':'Guardar perfil','Загрузить фото из галереи':'Subir de galería',
      'ЯЗЫК ИНТЕРФЕЙСА':'IDIOMA DE INTERFAZ','ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ':'TUS CLASIFICACIONES',
      'ЧАТ КЛУБА (РЕАЛЬНЫЕ ИГРОКИ)':'CHAT DEL CLUB','Академия задач':'Academia Táctica',
      'Следующая задача':'Siguiente problema','ПРИМЕРКА СКИНА НА ДОСКЕ':'VISTA PREVIA DEL TABLERO'
    },
    DE: {
      'Арена':'Arena','Задачи':'Aufgaben','Скины':'Skins','Кубок':'Pokal','Друзья':'Freunde','Профиль':'Profil',
      'Сохранить профиль':'Profil speichern','Загрузить фото из галереи':'Aus Galerie laden',
      'ЯЗЫК ИНТЕРФЕЙСА':'SPRACHE','ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ':'DEINE WERTUNGEN',
      'ЧАТ КЛУБА (РЕАЛЬНЫЕ ИГРОКИ)':'CLUB-CHAT','Академия задач':'Taktik-Akademie',
      'Следующая задача':'Nächste Aufgabe','ПРИМЕРКА СКИНА НА ДОСКЕ':'BRETT-VORSCHAU'
    },
    TR: {
      'Арена':'Arena','Задачи':'Bulmacalar','Скины':'Görünümler','Кубок':'Kupa','Друзья':'Arkadaşlar','Профиль':'Profil',
      'Сохранить профиль':'Profili Kaydet','Загрузить фото из галереи':'Galeriden Yükle',
      'ЯЗЫК ИНТЕРФЕЙСА':'ARAYÜZ DİLİ','ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ':'KATEGORİ PUANLARINIZ',
      'ЧАТ КЛУБА (РЕАЛЬНЫЕ ИГРОКИ)':'KULÜP SOHBETİ','Академия задач':'Bulmaca Akademisi',
      'Следующая задача':'Sonraki Bulmaca','ПРИМЕРКА СКИНА НА ДОСКЕ':'TAHTA ÖNİZLEMESİ'
    },
    KZ: {
      'Арена':'Арена','Задачи':'Есептер','Скины':'Скиндер','Кубок':'Кубок','Друзья':'Достар','Профиль':'Профиль',
      'Сохранить профиль':'Профильді сақтау','Загрузить фото из галереи':'Галереядан жүктеу',
      'ЯЗЫК ИНТЕРФЕЙСА':'ИНТЕРФЕЙС ТІЛІ','ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ':'САНАТ БОЙЫНША РЕЙТИНГТЕР',
      'ЧАТ КЛУБА (РЕАЛЬНЫЕ ИГРОКИ)':'КЛУБ ЧАТЫ','Академия задач':'Есептер академиясы',
      'Следующая задача':'Келесі есеп','ПРИМЕРКА СКИНА НА ДОСКЕ':'ТАҚТАДА КӨРУ'
    }
  };

  function applyLanguage(lang) {
    st.lang = lang;
    save();
    document.querySelectorAll('#scr-prof button, #scr-profile button').forEach(function(b) {
      var txt = b.textContent.trim();
      if (['RU','EN','ES','DE','TR','KZ'].indexOf(txt) !== -1) {
        b.style.borderColor = txt === lang ? '#f59e0b' : '#334155';
        b.style.background = txt === lang ? 'rgba(245,158,11,.2)' : '#0f172a';
      }
    });
    if (lang === 'RU') return;
    var map = DICT[lang];
    if (!map) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var val = node.nodeValue.trim();
      if (val && map[val]) node.nodeValue = node.nodeValue.replace(val, map[val]);
    }
  }

  function syncProfileUI() {
    var activeAv = st.customAvatar || st.avatarUrl || AVATARS[0].url;
    document.querySelectorAll('#prof-av, .prof-av, #arena-av, .hdr-av').forEach(function(el) {
      el.innerHTML = '<img src="' + activeAv + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
    });
    var mainCircle = document.querySelector('#scr-prof .av-big, #scr-profile .av-big');
    if (!mainCircle) {
      var prof = document.getElementById('scr-prof') || document.getElementById('scr-profile');
      if (prof) {
        prof.querySelectorAll('div').forEach(function(d) {
          if (d.offsetWidth >= 68 && d.offsetWidth <= 110 && d.offsetHeight >= 68 && d.offsetHeight <= 110 && getComputedStyle(d).borderRadius.indexOf('50') !== -1) {
            mainCircle = d;
          }
        });
      }
    }
    if (mainCircle) {
      mainCircle.innerHTML = '<img src="' + activeAv + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
    }
  }

  function enhanceProfile() {
    var prof = document.getElementById('scr-prof') || document.getElementById('scr-profile');
    if (!prof) return;

    if (!document.getElementById('pro-av-grid')) {
      var uploadBtn = null;
      prof.querySelectorAll('button, label').forEach(function(el) {
        if (el.textContent.indexOf('галере') !== -1 || el.textContent.indexOf('Gallery') !== -1) uploadBtn = el;
      });
      if (uploadBtn && uploadBtn.parentNode) {
        var grid = document.createElement('div');
        grid.id = 'pro-av-grid';
        grid.style.cssText = 'display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:12px 0;';
        grid.innerHTML = AVATARS.map(function(a, idx) {
          return '<button type="button" data-av-idx="' + idx + '" title="' + a.title + '" style="padding:2px;border-radius:50%;border:2px solid #334155;background:#0f172a;aspect-ratio:1/1;overflow:hidden;">' +
            '<img src="' + a.url + '" style="width:100%;height:100%;border-radius:50%;display:block;"></button>';
        }).join('');
        uploadBtn.parentNode.insertBefore(grid, uploadBtn);
        grid.querySelectorAll('[data-av-idx]').forEach(function(btn) {
          btn.onclick = function() {
            var idx = Number(btn.getAttribute('data-av-idx'));
            st.customAvatar = null;
            st.avatarUrl = AVATARS[idx].url;
            save();
          };
        });

        var fileInp = prof.querySelector('input[type="file"]');
        if (!fileInp) {
          fileInp = document.createElement('input');
          fileInp.type = 'file';
          fileInp.accept = 'image/*';
          fileInp.style.display = 'none';
          uploadBtn.parentNode.appendChild(fileInp);
        }
        uploadBtn.onclick = function(e) { e.preventDefault(); fileInp.click(); };
        fileInp.onchange = function() {
          var f = fileInp.files && fileInp.files[0];
          if (!f) return;
          var r = new FileReader();
          r.onload = function(ev) {
            var img = new Image();
            img.onload = function() {
              var c = document.createElement('canvas');
              c.width = 160; c.height = 160;
              c.getContext('2d').drawImage(img, 0, 0, 160, 160);
              st.customAvatar = c.toDataURL('image/jpeg', 0.82);
              save();
            };
            img.src = ev.target.result;
          };
          r.readAsDataURL(f);
        };
      }
    }

    var sel = prof.querySelector('select');
    if (sel && (sel.options.length < 50 || sel.innerHTML.indexOf('undefined') !== -1)) {
      sel.innerHTML = COUNTRIES.map(function(c) {
        return '<option value="' + c[0] + '">' + c[0] + ' ' + c[1] + '</option>';
      }).join('');
      sel.value = st.flag || '🇷🇺';
      sel.onchange = function() { st.flag = sel.value; save(); };
    }

    prof.querySelectorAll('button').forEach(function(b) {
      var t = b.textContent.trim();
      if (['RU','EN','ES','DE','TR','KZ'].indexOf(t) !== -1 && !b.dataset.langBound) {
        b.dataset.langBound = '1';
        b.onclick = function() { applyLanguage(t); };
      }
    });

    if (!document.getElementById('pro-elo-box')) {
      prof.querySelectorAll('div').forEach(function(d) {
        if (d.children.length === 0 && d.textContent.indexOf('РЕЙТИНГИ ПО КАТЕГОРИЯМ') !== -1 && d.parentNode) {
          var box = document.createElement('div');
          box.id = 'pro-elo-box';
          box.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px;';
          box.innerHTML =
            '<div style="background:#0f172a;padding:8px;border-radius:9px;border:1px solid #1e293b;font-size:12px;">🏆 Общий: <b>' + st.elo.total + '</b></div>' +
            '<div style="background:#0f172a;padding:8px;border-radius:9px;border:1px solid #1e293b;font-size:12px;">🌐 Межд. шашки: <b>' + st.elo.int + '</b></div>' +
            '<div style="background:#0f172a;padding:8px;border-radius:9px;border:1px solid #1e293b;font-size:12px;">🇷🇺 Русские шашки: <b>' + st.elo.rus + '</b></div>' +
            '<div style="background:#0f172a;padding:8px;border-radius:9px;border:1px solid #1e293b;font-size:12px;">♟ Шахматы FIDE: <b>' + st.elo.chs + '</b></div>';
          d.parentNode.appendChild(box);
        }
      });
    }

    var chatInp = prof.querySelector('input[placeholder*="сообщ"], input[placeholder*="Написать"]');
    if (chatInp && !chatInp.dataset.chatBound) {
      chatInp.dataset.chatBound = '1';
      var sendBtn = chatInp.parentNode.querySelector('button');
      var log = document.createElement('div');
      log.id = 'pro-club-log';
      log.style.cssText = 'max-height:130px;overflow-y:auto;margin-bottom:8px;font-size:12px;color:#e2e8f0;';
      chatInp.parentNode.parentNode.insertBefore(log, chatInp.parentNode);
      function renderClubChat() {
        if (!st.clubMsgs.length) {
          log.innerHTML = '<div style="color:#64748b;">Чат клуба пуст — напишите первое сообщение!</div>';
          return;
        }
        log.innerHTML = st.clubMsgs.slice(-15).map(function(m) {
          return '<div style="padding:4px 0;border-bottom:1px solid #1e293b;"><b>' + m.author + ':</b> ' + m.text + '</div>';
        }).join('');
      }
      renderClubChat();
      if (sendBtn) {
        sendBtn.onclick = function() {
          var v = chatInp.value.trim();
          if (!v) return;
          st.clubMsgs.push({ author: st.flag + ' ' + st.name, text: v });
          chatInp.value = '';
          save();
          renderClubChat();
        };
      }
    }

    buildClubsCard(prof);
    syncProfileUI();
  }

  function buildClubsCard(prof) {
    if (document.getElementById('pro-clubs-card')) return;
    var card = document.createElement('div');
    card.id = 'pro-clubs-card';
    card.className = 'card';
    card.style.cssText = 'background:#1e293b;border:1px solid #334155;border-radius:14px;padding:14px;margin-top:12px;';
    prof.appendChild(card);

    function renderClubs() {
      var q = (document.getElementById('club-search-inp') || {}).value || '';
      var filtered = st.clubs.filter(function(c) {
        return !q || c.name.toLowerCase().indexOf(q.toLowerCase()) !== -1 || c.tag.toLowerCase().indexOf(q.toLowerCase()) !== -1;
      });
      filtered.sort(function(a, b) { return b.elo - a.elo; });
      card.innerHTML =
        '<div style="font-size:12px;font-weight:800;color:#f59e0b;margin-bottom:8px;">🛡️ КЛУБЫ И РЕЙТИНГ КЛУБОВ</div>' +
        (st.myClub
          ? '<div style="background:#0f172a;padding:10px;border-radius:10px;border:1px solid #f59e0b;margin-bottom:10px;font-size:13px;">Ваш клуб: <b>[' + st.myClub.tag + '] ' + st.myClub.name + '</b> • ELO: <b>' + st.myClub.elo + '</b></div>'
          : '<div style="display:flex;gap:6px;margin-bottom:8px;">' +
              '<input id="new-club-name" placeholder="Название клуба" style="flex:2;padding:8px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:12px;">' +
              '<input id="new-club-tag" placeholder="ТЕГ" maxlength="5" style="flex:1;padding:8px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:12px;text-transform:uppercase;">' +
              '<button type="button" id="create-club-btn" style="padding:8px 12px;border-radius:8px;border:none;background:#f59e0b;color:#0f172a;font-weight:800;font-size:12px;">Создать</button>' +
            '</div>') +
        '<input id="club-search-inp" value="' + q + '" placeholder="🔍 Поиск клуба по названию или тегу..." style="width:100%;box-sizing:border-box;padding:8px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:12px;margin-bottom:8px;">' +
        '<div style="font-size:12px;color:#94a3b8;">' +
          (filtered.length
            ? filtered.map(function(c, idx) {
                var joined = st.myClub && st.myClub.tag === c.tag;
                return '<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 8px;background:#0f172a;border-radius:8px;margin-bottom:6px;border:1px solid #1e293b;">' +
                  '<span><b>#' + (idx+1) + ' [' + c.tag + '] ' + c.name + '</b> (' + c.members + ' уч.)</span>' +
                  '<span><b style="color:#f59e0b;margin-right:8px;">' + c.elo + '</b>' +
                  (!joined ? '<button type="button" data-join-tag="' + c.tag + '" style="padding:4px 8px;border-radius:6px;border:none;background:#10b981;color:#fff;font-size:11px;font-weight:700;">Вступить</button>' : '✅') +
                  '</span></div>';
              }).join('')
            : '<div style="text-align:center;padding:8px;">Клубов пока нет — создайте первый клуб!</div>') +
        '</div>';

      var cr = document.getElementById('create-club-btn');
      if (cr) {
        cr.onclick = function() {
          var nm = (document.getElementById('new-club-name').value || '').trim();
          var tg = (document.getElementById('new-club-tag').value || '').trim().toUpperCase();
          if (!nm || !tg) return;
          var club = { name: nm, tag: tg, elo: st.elo.total, members: 1 };
          st.clubs.push(club);
          st.myClub = club;
          save();
          renderClubs();
        };
      }
      var sr = document.getElementById('club-search-inp');
      if (sr) sr.oninput = renderClubs;
      card.querySelectorAll('[data-join-tag]').forEach(function(btn) {
        btn.onclick = function() {
          var tg = btn.getAttribute('data-join-tag');
          var found = st.clubs.find(function(c) { return c.tag === tg; });
          if (found) { found.members++; found.elo += st.elo.total; st.myClub = found; save(); renderClubs(); }
        };
      });
    }
    renderClubs();
  }

  function injectBattleChat() {
    var gScr = document.getElementById('scr-game') || document.getElementById('scr-play');
    if (!gScr || document.getElementById('battle-chat-bar')) return;
    var bar = document.createElement('div');
    bar.id = 'battle-chat-bar';
    bar.style.cssText = 'margin-top:10px;background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px;';
    var stickers = ['🔥','👑','👏','😎','⚡','🏆'];
    var phrases = ['Удачи!','Отличный ход!','Хорошая партия!','Реванш?'];
    bar.innerHTML =
      '<div id="battle-chat-feed" style="max-height:70px;overflow-y:auto;font-size:12px;color:#e2e8f0;margin-bottom:6px;"></div>' +
      '<div style="display:flex;gap:6px;margin-bottom:6px;justify-content:space-between;">' +
        stickers.map(function(s) {
          return '<button type="button" data-stk="' + s + '" style="flex:1;padding:6px;border-radius:8px;border:1px solid #334155;background:#0f172a;font-size:18px;">' + s + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:6px;">' +
        phrases.map(function(p) {
          return '<button type="button" data-phr="' + p + '" style="padding:5px 8px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#cbd5e1;font-size:11px;">' + p + '</button>';
        }).join('') +
      '</div>' +
      '<div style="display:flex;gap:6px;">' +
        '<input id="battle-msg-inp" placeholder="Сообщение сопернику..." style="flex:1;padding:7px 10px;border-radius:8px;border:1px solid #334155;background:#0f172a;color:#fff;font-size:12px;">' +
        '<button type="button" id="battle-msg-send" style="padding:7px 12px;border-radius:8px;border:none;background:#f59e0b;color:#0f172a;font-weight:800;font-size:12px;">Отпр.</button>' +
      '</div>';
    gScr.appendChild(bar);

    function showStickerAnim(emoji) {
      var pop = document.createElement('div');
      pop.textContent = emoji;
      pop.style.cssText = 'position:fixed;left:50%;top:42%;transform:translate(-50%,-50%) scale(0.5);font-size:68px;z-index:9999;pointer-events:none;transition:all 0.8s cubic-bezier(.17,.89,.32,1.49);filter:drop-shadow(0 6px 16px rgba(0,0,0,.6));';
      document.body.appendChild(pop);
      requestAnimationFrame(function() {
        pop.style.transform = 'translate(-50%,-95%) scale(1.35)';
        pop.style.opacity = '0';
      });
      setTimeout(function() { pop.remove(); }, 850);
    }

    function pushBattleMsg(txt) {
      var feed = document.getElementById('battle-chat-feed');
      if (!feed) return;
      var row = document.createElement('div');
      row.innerHTML = '<b style="color:#f59e0b;">' + st.name + ':</b> ' + txt;
      feed.appendChild(row);
      feed.scrollTop = feed.scrollHeight;
    }

    bar.querySelectorAll('[data-stk]').forEach(function(b) {
      b.onclick = function() {
        var s = b.getAttribute('data-stk');
        showStickerAnim(s);
        pushBattleMsg(s);
      };
    });
    bar.querySelectorAll('[data-phr]').forEach(function(b) {
      b.onclick = function() { pushBattleMsg(b.getAttribute('data-phr')); };
    });
    document.getElementById('battle-msg-send').onclick = function() {
      var inp = document.getElementById('battle-msg-inp');
      var v = inp.value.trim();
      if (!v) return;
      inp.value = '';
      pushBattleMsg(v);
    };
  }

  setInterval(function() {
    enhanceProfile();
    injectBattleChat();
  }, 600);
})();
