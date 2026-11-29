(function() {
  var STORAGE_KEY = 'echelon64_state_v3';

  var COUNTRIES = [
    ['🇷🇺', 'Россия'], ['🇰🇿', 'Казахстан'], ['🇧🇾', 'Беларусь'], ['🇺🇿', 'Узбекистан'],
    ['🇰🇬', 'Кыргызстан'], ['🇦🇲', 'Армения'], ['🇦🇿', 'Азербайджан'], ['🇬🇪', 'Грузия'],
    ['🇹🇯', 'Таджикистан'], ['🇹🇲', 'Туркменистан'], ['🇲🇩', 'Молдова'], ['🇺🇦', 'Украина'],
    ['🇺🇸', 'США'], ['🇩🇪', 'Германия'], ['🇫🇷', 'Франция'], ['🇬🇧', 'Великобритания'],
    ['🇪🇸', 'Испания'], ['🇮🇹', 'Италия'], ['🇹🇷', 'Турция'], ['🇧🇷', 'Бразилия'],
    ['🇦🇷', 'Аргентина'], ['🇨🇦', 'Канада'], ['🇲🇽', 'Мексика'], ['🇯🇵', 'Япония'],
    ['🇰🇷', 'Южная Корея'], ['🇨🇳', 'Китай'], ['🇮🇳', 'Индия'], ['🇦🇪', 'ОАЭ'],
    ['🇸🇦', 'Саудовская Аравия'], ['🇮🇱', 'Израиль'], ['🇵🇱', 'Польша'], ['🇨🇿', 'Чехия'],
    ['🇳🇱', 'Нидерланды'], ['🇧🇪', 'Бельгия'], ['🇸🇪', 'Швеция'], ['🇳🇴', 'Норвегия'],
    ['🇫🇮', 'Финляндия'], ['🇩🇰', 'Дания'], ['🇨🇭', 'Швейцария'], ['🇦🇹', 'Австрия'],
    ['🇵🇹', 'Португалия'], ['🇬🇷', 'Греция'], ['🇷🇸', 'Сербия'], ['🇭🇷', 'Хорватия'],
    ['🇧🇬', 'Болгария'], ['🇷🇴', 'Румыния'], ['🇭🇺', 'Венгрия'], ['🇸🇰', 'Словакия'],
    ['🇸🇮', 'Словения'], ['🇱🇹', 'Литва'], ['🇱🇻', 'Латвия'], ['🇪🇪', 'Эстония'],
    ['🇮🇪', 'Ирландия'], ['🇮🇸', 'Исландия'], ['🇦🇺', 'Австралия'], ['🇳🇿', 'Новая Зеландия'],
    ['🇿🇦', 'ЮАР'], ['🇪🇬', 'Египет'], ['🇲🇦', 'Марокко'], ['🇳🇬', 'Нигерия'],
    ['🇰🇪', 'Кения'], ['🇹🇭', 'Таиланд'], ['🇻🇳', 'Вьетнам'], ['🇮🇩', 'Индонезия'],
    ['🇲🇾', 'Малайзия'], ['🇸🇬', 'Сингапур'], ['🇵🇭', 'Филиппины'], ['🇵🇰', 'Пакистан'],
    ['🇧🇩', 'Бангладеш'], ['🇮🇷', 'Иран'], ['🇮🇶', 'Ирак'], ['🇶🇦', 'Катар'],
    ['🇰🇼', 'Кувейт'], ['🇴🇲', 'Оман'], ['🇧🇭', 'Бахрейн'], ['🇯🇴', 'Иордания'],
    ['🇱🇧', 'Ливан'], ['🇨🇱', 'Чили'], ['🇨🇴', 'Колумбия'], ['🇵🇪', 'Перу'],
    ['🇻🇪', 'Венесуэла'], ['🇪🇨', 'Эквадор'], ['🇺🇾', 'Уругвай'], ['🇵🇾', 'Парагвай'],
    ['🇧🇴', 'Боливия'], ['🇨🇷', 'Коста-Рика'], ['🇵🇦', 'Панама'], ['🇨🇺', 'Куба'],
    ['🇩🇴', 'Доминикана'], ['🇯🇲', 'Ямайка'], ['🇲🇳', 'Монголия'], ['🇳🇵', 'Непал'],
    ['🇱🇰', 'Шри-Ланка'], ['🇰🇭', 'Камбоджа'], ['🇱🇦', 'Лаос'], ['🇲🇲', 'Мьянма'],
    ['🇹🇼', 'Тайвань'], ['🇭🇰', 'Гонконг'], ['🇲🇴', 'Макао'], ['🇦🇱', 'Албания'],
    ['🇲🇰', 'Северная Македония'], ['🇲🇪', 'Черногория'], ['🇧🇦', 'Босния и Герцеговина'],
    ['🇱🇺', 'Люксембург'], ['🇲🇹', 'Мальта'], ['🇨🇾', 'Кипр'], ['🇩🇿', 'Алжир'],
    ['🇹🇳', 'Тунис'], ['🇱🇾', 'Ливия'], ['🇪🇹', 'Эфиопия'], ['🇬🇭', 'Гана'],
    ['🇹🇿', 'Танзания'], ['🇺🇬', 'Уганда'], ['🇸🇳', 'Сенегал'], ['🇨🇮', 'Кот-д’Ивуар']
  ];

  var GAME_AVATARS = ['👑', '🦁', '🐉', '🦅', '🐺', '🦊', '🤖', '⚔️', '🛡️', '💎', '🔥', '⚡'];

  var I18N = {
    ru: {
      nav: ['Арена', 'Задачи', 'Скины', 'Кубок', 'Друзья', 'Профиль'],
      fightBtn: '⚔️ В БОЙ НА АРЕНУ',
      cupBtn: '⚔️ Играть раунд кубка',
      saveBtn: '💾 Сохранить профиль',
      uploadBtn: '📷 Загрузить фото из галереи',
      savedMsg: '✅ Профиль сохранён!',
      langMsg: '🌐 Язык: Русский'
    },
    en: {
      nav: ['Arena', 'Puzzles', 'Skins', 'Cup', 'Friends', 'Profile'],
      fightBtn: '⚔️ ENTER ARENA',
      cupBtn: '⚔️ Play Cup Match',
      saveBtn: '💾 Save Profile',
      uploadBtn: '📷 Upload from Gallery',
      savedMsg: '✅ Profile saved!',
      langMsg: '🌐 Language: English'
    },
    es: {
      nav: ['Arena', 'Puzles', 'Aspectos', 'Copa', 'Amigos', 'Perfil'],
      fightBtn: '⚔️ ENTRAR A LA ARENA',
      cupBtn: '⚔️ Jugar Ronda de Copa',
      saveBtn: '💾 Guardar perfil',
      uploadBtn: '📷 Subir de galería',
      savedMsg: '✅ ¡Perfil guardado!',
      langMsg: '🌐 Idioma: Español'
    },
    de: {
      nav: ['Arena', 'Rätsel', 'Skins', 'Pokal', 'Freunde', 'Profil'],
      fightBtn: '⚔️ IN DIE ARENA',
      cupBtn: '⚔️ Pokalrunde spielen',
      saveBtn: '💾 Profil speichern',
      uploadBtn: '📷 Aus Galerie laden',
      savedMsg: '✅ Profil gespeichert!',
      langMsg: '🌐 Sprache: Deutsch'
    },
    tr: {
      nav: ['Arena', 'Bulmaca', 'Kostüm', 'Kupa', 'Arkadaş', 'Profil'],
      fightBtn: '⚔️ ARENAYA GİR',
      cupBtn: '⚔️ Kupa Maçı Oyna',
      saveBtn: '💾 Profili Kaydet',
      uploadBtn: '📷 Galeriden Yükle',
      savedMsg: '✅ Profil kaydedildi!',
      langMsg: '🌐 Dil: Türkçe'
    },
    kz: {
      nav: ['Арена', 'Есептер', 'Скиндер', 'Кубок', 'Достар', 'Профиль'],
      fightBtn: '⚔️ АРЕНАҒА ШЫҒУ',
      cupBtn: '⚔️ Кубок ойыны',
      saveBtn: '💾 Профильді сақтау',
      uploadBtn: '📷 Галереядан жүктеу',
      savedMsg: '✅ Профиль сақталды!',
      langMsg: '🌐 Тіл: Қазақша'
    }
  };

  function loadState() {
    var st = {};
    try {
      var raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('echelon64_state_v2') || localStorage.getItem('echelon64_v1');
      if (raw) st = JSON.parse(raw) || {};
    } catch (e) { st = {}; }

    if (typeof st.demo !== 'number' || isNaN(st.demo)) st.demo = 100;
    if (!st.nick || st.nick === 'undefined') st.nick = 'Игрок';
    if (!st.flag || st.flag === 'undefined') st.flag = '🇷🇺';
    if (!st.avatar || st.avatar === 'undefined') st.avatar = '👑';
    if (!st.avatarImg) st.avatarImg = '';
    if (!st.lang || !I18N[st.lang]) st.lang = 'ru';
    if (!st.elo || typeof st.elo !== 'object') {
      st.elo = { int: 1200, rus: 1200, chs: 1200 };
    } else {
      if (typeof st.elo.int !== 'number') st.elo.int = 1200;
      if (typeof st.elo.rus !== 'number') st.elo.rus = 1200;
      if (typeof st.elo.chs !== 'number') st.elo.chs = 1200;
    }
    if (typeof st.trophies !== 'number') st.trophies = 0;
    if (typeof st.wins !== 'number') st.wins = 0;
    if (typeof st.games !== 'number') st.games = 0;
    if (!Array.isArray(st.friends)) st.friends = [];
    if (!Array.isArray(st.club)) st.club = [];
    if (!st.id) st.id = 'ID-' + Math.floor(1000 + Math.random() * 9000);
    return st;
  }

  var ST = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ST));
      localStorage.setItem('echelon64_state_v2', JSON.stringify(ST));
    } catch (e) {}
  }

  function totalElo() {
    return Math.round((ST.elo.int + ST.elo.rus + ST.elo.chs) / 3);
  }

  function showToast(msg) {
    var t = document.getElementById('gf-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'gf-toast';
      t.style.cssText = 'position:fixed;top:68px;left:50%;transform:translateX(-50%);background:#162035;color:#f5c542;border:1px solid #f5c542;padding:9px 16px;border-radius:12px;font-weight:700;font-size:13px;z-index:99999;box-shadow:0 6px 20px rgba(0,0,0,0.6);transition:opacity 0.25s;pointer-events:none;';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.opacity = '1';
    clearTimeout(t._tm);
    t._tm = setTimeout(function() { t.style.opacity = '0'; }, 2200);
  }

  function renderAvatarHtml(el, sizePx) {
    if (!el) return;
    if (ST.avatarImg) {
      el.innerHTML = '<img src="' + ST.avatarImg + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;">';
    } else {
      el.textContent = ST.avatar || '👑';
      if (sizePx) el.style.fontSize = sizePx + 'px';
    }
  }

  function updateHeaderAndProfile() {
    var badges = document.querySelectorAll('header button, .top button, .hdr button');
    badges.forEach(function(b) {
      var txt = b.textContent || '';
      if (txt.indexOf('ELO') !== -1) b.textContent = totalElo() + ' ELO';
      if (txt.indexOf('DEMO') !== -1) b.textContent = ST.demo + ' DEMO';
    });

    var avMain = document.getElementById('prof-av') || document.querySelector('#scr-prof .av-big');
    if (avMain) {
      avMain.style.overflow = 'hidden';
      renderAvatarHtml(avMain, 38);
    }

    var nickIn = document.getElementById('in-nick') || document.querySelector('#scr-prof input[type="text"]');
    if (nickIn && !nickIn.dataset.touched) nickIn.value = ST.nick;

    var catBox = document.getElementById('prof-elos') || document.getElementById('cat-elos');
    if (!catBox) {
      var profTitles = document.querySelectorAll('#scr-prof div');
      profTitles.forEach(function(d) {
        if (d.textContent && d.textContent.indexOf('ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ') !== -1 && d.children.length === 0) {
          catBox = document.createElement('div');
          catBox.id = 'gf-cat-box';
          d.parentNode.appendChild(catBox);
        }
      });
    }
    if (catBox) {
      catBox.style.cssText = 'display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-top:10px;';
      catBox.innerHTML =
        '<div style="background:#0d1424;border:1px solid #232f48;border-radius:10px;padding:8px;text-align:center;"><div style="font-size:11px;color:#94a3b8;">🏆 Общий</div><div style="font-weight:800;color:#f5c542;font-size:15px;">' + totalElo() + '</div></div>' +
        '<div style="background:#0d1424;border:1px solid #232f48;border-radius:10px;padding:8px;text-align:center;"><div style="font-size:11px;color:#94a3b8;">🌐 Межд. шашки</div><div style="font-weight:800;color:#fff;font-size:15px;">' + ST.elo.int + '</div></div>' +
        '<div style="background:#0d1424;border:1px solid #232f48;border-radius:10px;padding:8px;text-align:center;"><div style="font-size:11px;color:#94a3b8;">🇷🇺 Русские шашки</div><div style="font-weight:800;color:#fff;font-size:15px;">' + ST.elo.rus + '</div></div>' +
        '<div style="background:#0d1424;border:1px solid #232f48;border-radius:10px;padding:8px;text-align:center;"><div style="font-size:11px;color:#94a3b8;">♟ Шахматы FIDE</div><div style="font-weight:800;color:#fff;font-size:15px;">' + ST.elo.chs + '</div></div>';
    }
  }

  function setupProfileControls() {
    var prof = document.getElementById('scr-prof');
    if (!prof) return;

    var avMain = document.getElementById('prof-av') || prof.querySelector('.av-big');
    if (avMain && !document.getElementById('gf-av-grid')) {
      var grid = document.createElement('div');
      grid.id = 'gf-av-grid';
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:12px 0;';
      GAME_AVATARS.forEach(function(em) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = em;
        b.style.cssText = 'background:#0d1424;border:1px solid #232f48;border-radius:10px;padding:7px 0;font-size:20px;cursor:pointer;';
        b.onclick = function() {
          ST.avatar = em;
          ST.avatarImg = '';
          saveState();
          updateHeaderAndProfile();
          renderLeaderboard(currentRankCat);
          showToast('Аватар выбран: ' + em);
        };
        grid.appendChild(b);
      });
      avMain.parentNode.insertBefore(grid, avMain.nextSibling);
    }

    var fileIn = document.getElementById('in-av-file') || prof.querySelector('input[type="file"]');
    var uploadBtn = null;
    prof.querySelectorAll('button').forEach(function(b) {
      if (b.textContent && (b.textContent.indexOf('галере') !== -1 || b.textContent.indexOf('Gallery') !== -1)) uploadBtn = b;
    });

    if (!fileIn) {
      fileIn = document.createElement('input');
      fileIn.type = 'file';
      fileIn.accept = 'image/*';
      fileIn.style.display = 'none';
      prof.appendChild(fileIn);
    }

    fileIn.onchange = function(e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(ev) {
        var img = new Image();
        img.onload = function() {
          var canvas = document.createElement('canvas');
          var sz = 160;
          canvas.width = sz;
          canvas.height = sz;
          var ctx = canvas.getContext('2d');
          var minSide = Math.min(img.width, img.height);
          var sx = (img.width - minSide) / 2;
          var sy = (img.height - minSide) / 2;
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, sz, sz);
          ST.avatarImg = canvas.toDataURL('image/jpeg', 0.82);
          saveState();
          updateHeaderAndProfile();
          renderLeaderboard(currentRankCat);
          showToast('📷 Фото профиля обновлено!');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };

    if (uploadBtn) {
      uploadBtn.onclick = function(e) {
        e.preventDefault();
        fileIn.click();
      };
    }

    var sel = document.getElementById('in-flag') || prof.querySelector('select');
    if (sel && sel.options.length < 20) {
      sel.innerHTML = '';
      COUNTRIES.forEach(function(c) {
        var opt = document.createElement('option');
        opt.value = c[0];
        opt.textContent = c[0] + ' ' + c[1];
        if (c[0] === ST.flag) opt.selected = true;
        sel.appendChild(opt);
      });
    }

    var nickIn = document.getElementById('in-nick') || prof.querySelector('input[type="text"]');
    if (nickIn) {
      nickIn.oninput = function() { nickIn.dataset.touched = '1'; };
    }

    prof.querySelectorAll('button').forEach(function(b) {
      var t = (b.textContent || '').trim().toLowerCase();
      if (I18N[t]) {
        b.onclick = function() {
          ST.lang = t;
          saveState();
          applyLanguage();
          prof.querySelectorAll('button').forEach(function(x) {
            var xt = (x.textContent || '').trim().toLowerCase();
            if (I18N[xt]) x.classList.toggle('on', xt === t);
          });
          showToast(I18N[t].langMsg);
        };
      }
      if (b.textContent && (b.textContent.indexOf('Сохранить') !== -1 || b.textContent.indexOf('Save') !== -1)) {
        b.onclick = function() {
          if (nickIn && nickIn.value.trim().length >= 2) ST.nick = nickIn.value.trim();
          if (sel && sel.value) ST.flag = sel.value;
          saveState();
          updateHeaderAndProfile();
          renderLeaderboard(currentRankCat);
          showToast(I18N[ST.lang].savedMsg);
        };
      }
    });

    var clubIn = document.getElementById('club-in');
    var clubBtn = null;
    prof.querySelectorAll('button').forEach(function(b) {
      if (b.textContent && b.textContent.indexOf('Отпр') !== -1) clubBtn = b;
    });
    if (clubIn && clubBtn) {
      var sendMsg = function() {
        var v = clubIn.value.trim();
        if (!v) return;
        ST.club.unshift({ flag: ST.flag, nick: ST.nick, text: v });
        if (ST.club.length > 20) ST.club.pop();
        clubIn.value = '';
        saveState();
        renderClub();
      };
      clubBtn.onclick = sendMsg;
      clubIn.onkeydown = function(e) { if (e.key === 'Enter') sendMsg(); };
    }
    renderClub();
  }

  function renderClub() {
    var box = document.getElementById('club-list');
    if (!box) {
      var ci = document.getElementById('club-in');
      if (ci && ci.parentNode && ci.parentNode.parentNode) {
        box = ci.parentNode.parentNode.querySelector('div');
      }
    }
    if (!box) return;
    if (!ST.club.length) {
      box.innerHTML = '<div style="font-size:12px;color:#94a3b8;padding:6px 0;">Чат клуба пуст — напишите первое сообщение!</div>';
      return;
    }
    box.innerHTML = ST.club.map(function(m) {
      return '<div style="padding:6px 8px;background:#0d1424;border-radius:8px;margin-bottom:6px;font-size:13px;"><b>' + m.flag + ' ' + m.nick + ':</b> ' + m.text + '</div>';
    }).join('');
  }

  function applyLanguage() {
    var L = I18N[ST.lang] || I18N.ru;
    var navBtns = document.querySelectorAll('.nav button');
    navBtns.forEach(function(b, idx) {
      if (L.nav[idx]) {
        var sp = b.querySelectorAll('span');
        if (sp.length > 1) sp[1].textContent = L.nav[idx];
      }
    });
    document.querySelectorAll('button').forEach(function(b) {
      var txt = b.textContent || '';
      if (txt.indexOf('В БОЙ НА АРЕНУ') !== -1 || txt.indexOf('ENTER ARENA') !== -1 || txt.indexOf('ENTRAR') !== -1 || txt.indexOf('IN DIE ARENA') !== -1 || txt.indexOf('ARENAYA') !== -1 || txt.indexOf('АРЕНАҒА') !== -1) {
        b.textContent = L.fightBtn;
      }
      if (txt.indexOf('Играть раунд кубка') !== -1 || txt.indexOf('Cup Match') !== -1) {
        b.textContent = L.cupBtn;
      }
      if (txt.indexOf('Сохранить профиль') !== -1 || txt.indexOf('Save Profile') !== -1) {
        b.textContent = L.saveBtn;
      }
      if (txt.indexOf('Загрузить фото из галереи') !== -1 || txt.indexOf('Upload from Gallery') !== -1) {
        b.textContent = L.uploadBtn;
      }
    });
  }

  var currentRankCat = 'total';

  function openPlayerModal(p) {
    var mod = document.getElementById('m-plr');
    if (!mod) {
      mod = document.createElement('div');
      mod.id = 'm-plr';
      mod.style.cssText = 'position:fixed;inset:0;background:rgba(4,7,15,0.85);display:none;align-items:center;justify-content:center;z-index:9999;padding:16px;';
      document.body.appendChild(mod);
    }
    var avHtml = p.avatarImg
      ? '<img src="' + p.avatarImg + '" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:2px solid #f5c542;margin:0 auto 10px;display:block;">'
      : '<div style="width:68px;height:68px;border-radius:50%;background:#162035;border:2px solid #f5c542;display:flex;align-items:center;justify-content:center;font-size:34px;margin:0 auto 10px;">' + (p.avatar || '👑') + '</div>';

    mod.innerHTML =
      '<div style="background:#121929;border:1px solid #2b3a59;border-radius:18px;padding:18px;width:100%;max-width:360px;text-align:center;color:#fff;">' +
        avHtml +
        '<div style="font-size:18px;font-weight:800;">' + p.flag + ' ' + p.nick + '</div>' +
        '<div style="font-size:12px;color:#94a3b8;margin:4px 0 12px;">' + p.id + ' • 🏆 Кубков: ' + p.trophies + ' • 💰 ' + p.demo + ' DEMO</div>' +
        '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;margin-bottom:14px;">' +
          '<div style="background:#0d1424;padding:8px;border-radius:10px;"><div style="font-size:11px;color:#94a3b8;">Общий ELO</div><div style="font-weight:800;color:#f5c542;">' + p.total + '</div></div>' +
          '<div style="background:#0d1424;padding:8px;border-radius:10px;"><div style="font-size:11px;color:#94a3b8;">Межд. шашки</div><div style="font-weight:800;">' + p.elo.int + '</div></div>' +
          '<div style="background:#0d1424;padding:8px;border-radius:10px;"><div style="font-size:11px;color:#94a3b8;">Русские шашки</div><div style="font-weight:800;">' + p.elo.rus + '</div></div>' +
          '<div style="background:#0d1424;padding:8px;border-radius:10px;"><div style="font-size:11px;color:#94a3b8;">Шахматы FIDE</div><div style="font-weight:800;">' + p.elo.chs + '</div></div>' +
        '</div>' +
        '<button type="button" id="gf-plr-fight" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,#f5c542,#e0a81e);color:#090d16;font-weight:800;margin-bottom:8px;cursor:pointer;">⚔️ Вызвать на бой</button>' +
        '<button type="button" id="gf-plr-close" style="width:100%;padding:10px;border-radius:12px;border:1px solid #2b3a59;background:#182238;color:#fff;font-weight:700;cursor:pointer;">Закрыть</button>' +
      '</div>';
    mod.style.display = 'flex';
    document.getElementById('gf-plr-close').onclick = function() { mod.style.display = 'none'; };
    document.getElementById('gf-plr-fight').onclick = function() {
      mod.style.display = 'none';
      startBattle(p.nick);
    };
  }

  function getPlayersPool() {
    var me = {
      id: ST.id,
      nick: ST.nick + ' (Вы)',
      flag: ST.flag,
      avatar: ST.avatar,
      avatarImg: ST.avatarImg,
      demo: ST.demo,
      trophies: ST.trophies,
      elo: ST.elo,
      total: totalElo(),
      isMe: true
    };
    var list = [me];
    ST.friends.forEach(function(f) {
      list.push({
        id: f.id || 'ID-2048',
        nick: f.nick,
        flag: f.flag || '🇷🇺',
        avatar: f.avatar || '🦁',
        avatarImg: f.avatarImg || '',
        demo: f.demo || 100,
        trophies: f.trophies || 0,
        elo: f.elo || { int: 1200, rus: 1200, chs: 1200 },
        total: f.total || 1200,
        isMe: false
      });
    });
    return list;
  }

  function renderLeaderboard(cat) {
    currentRankCat = cat || 'total';
    var tour = document.getElementById('scr-tour');
    if (!tour) return;

    var filterBtns = [];
    tour.querySelectorAll('button').forEach(function(b) {
      var t = b.textContent || '';
      if (t.indexOf('Общий') !== -1 || t.indexOf('Межд') !== -1 || t.indexOf('Русск') !== -1 || t.indexOf('Шахм') !== -1) {
        filterBtns.push(b);
      }
    });

    filterBtns.forEach(function(b) {
      var t = b.textContent || '';
      var c = t.indexOf('Межд') !== -1 ? 'int' : (t.indexOf('Русск') !== -1 ? 'rus' : (t.indexOf('Шахм') !== -1 ? 'chs' : 'total'));
      b.classList.toggle('on', c === currentRankCat);
      b.onclick = function() { renderLeaderboard(c); };
    });

    var listBox = document.getElementById('top-list');
    if (!listBox && filterBtns.length) {
      listBox = filterBtns[0].parentNode.nextElementSibling;
    }
    if (!listBox) return;

    var pool = getPlayersPool().sort(function(a, b) {
      var va = currentRankCat === 'total' ? a.total : a.elo[currentRankCat];
      var vb = currentRankCat === 'total' ? b.total : b.elo[currentRankCat];
      return vb - va;
    });

    listBox.innerHTML = '';
    pool.forEach(function(p, idx) {
      var val = currentRankCat === 'total' ? p.total : p.elo[currentRankCat];
      var row = document.createElement('button');
      row.type = 'button';
      row.style.cssText = 'width:100%;display:flex;align-items:center;justify-content:space-between;background:#0d1424;border:1px solid ' + (p.isMe ? '#f5c542' : '#232f48') + ';border-radius:12px;padding:10px 12px;margin-top:8px;color:#fff;cursor:pointer;text-align:left;';
      var av = p.avatarImg
        ? '<img src="' + p.avatarImg + '" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1px solid #f5c542;">'
        : '<div style="width:36px;height:36px;border-radius:50%;background:#182238;border:1px solid #f5c542;display:flex;align-items:center;justify-content:center;font-size:18px;">' + p.avatar + '</div>';
      row.innerHTML =
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<b style="color:#f5c542;font-size:14px;">#' + (idx + 1) + '</b>' +
          av +
          '<div><div style="font-weight:800;font-size:14px;">' + p.flag + ' ' + p.nick + '</div>' +
          '<div style="font-size:11px;color:#94a3b8;">🏆 ' + p.trophies + ' • 💰 ' + p.demo + ' DEMO</div></div>' +
        '</div>' +
        '<div style="font-weight:900;color:#f5c542;font-size:14px;">' + val + ' ELO</div>';
      row.onclick = function() { openPlayerModal(p); };
      listBox.appendChild(row);
    });
  }

  function setupFriendsScreen() {
    var frd = document.getElementById('scr-frd');
    if (!frd) return;

    frd.querySelectorAll('button').forEach(function(b) {
      var t = b.textContent || '';
      if (t.indexOf('Пригласить') !== -1 || t.indexOf('Invite') !== -1) {
        b.onclick = function() {
          var link = window.location.origin + window.location.pathname + '?ref=' + ST.id;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).catch(function() {});
          }
          ST.demo += 50;
          saveState();
          updateHeaderAndProfile();
          showToast('🔗 Ссылка скопирована! +50 DEMO бонус');
        };
      }
      if (t.indexOf('Добавить') !== -1 || t.indexOf('Найти') !== -1) {
        b.onclick = function() {
          var inp = frd.querySelector('input[type="text"]');
          var name = inp ? inp.value.trim() : '';
          if (!name) { showToast('Введите ник или ID друга'); return; }
          ST.friends.push({
            id: 'ID-' + Math.floor(1000 + Math.random() * 9000),
            nick: name,
            flag: '🇷🇺',
            avatar: '🦁',
            demo: 100,
            trophies: 1,
            elo: { int: 1200, rus: 1200, chs: 1200 },
            total: 1200
          });
          if (inp) inp.value = '';
          saveState();
          renderFriendsList();
          renderLeaderboard(currentRankCat);
          showToast('✅ Игрок ' + name + ' добавлен в друзья!');
        };
      }
    });
    renderFriendsList();
  }

  function renderFriendsList() {
    var frd = document.getElementById('scr-frd');
    if (!frd) return;
    var box = document.getElementById('frd-list');
    if (!box) {
      box = document.createElement('div');
      box.id = 'frd-list';
      frd.appendChild(box);
    }
    if (!ST.friends.length) {
      box.innerHTML = '<div style="text-align:center;color:#94a3b8;font-size:13px;padding:16px;">Список друзей пока пуст. Пригласите друга по ссылке или добавьте по нику!</div>';
      return;
    }
    box.innerHTML = '';
    ST.friends.forEach(function(f) {
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;background:#121929;border:1px solid #232f48;border-radius:12px;padding:10px 12px;margin-top:8px;';
      row.innerHTML =
        '<div style="display:flex;align-items:center;gap:10px;">' +
          '<div style="width:36px;height:36px;border-radius:50%;background:#182238;border:1px solid #f5c542;display:flex;align-items:center;justify-content:center;font-size:18px;">' + (f.avatar || '🦁') + '</div>' +
          '<div><div style="font-weight:800;font-size:14px;">' + (f.flag || '🇷🇺') + ' ' + f.nick + '</div>' +
          '<div style="font-size:11px;color:#94a3b8;">' + f.id + ' • ' + (f.total || 1200) + ' ELO</div></div>' +
        '</div>' +
        '<button type="button" style="padding:7px 11px;border-radius:10px;border:1px solid #f5c542;background:#182238;color:#f5c542;font-weight:700;font-size:12px;cursor:pointer;">Профиль</button>';
      row.querySelector('button').onclick = function() { openPlayerModal(f); };
      box.appendChild(row);
    });
  }

  /* === LIVE ARENA ENGINE (CHECKERS & CHESS + WORKING TIMER) === */
  var gameType = 'int';
  var boardGrid = [];
  var turn = 'w';
  var selected = null;
  var validMoves = [];
  var timerSec = 15;
  var timerInt = null;
  var battleActive = false;

  var CHESS_INIT = [
    ['bR','bN','bB','bQ','bK','bB','bN','bR'],
    ['bP','bP','bP','bP','bP','bP','bP','bP'],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    [null,null,null,null,null,null,null,null],
    ['wP','wP','wP','wP','wP','wP','wP','wP'],
    ['wR','wN','wB','wQ','wK','wB','wN','wR']
  ];
  var CHESS_GLYPHS = {
    wK:'♔', wQ:'♕', wR:'♖', wB:'♗', wN:'♘', wP:'♙',
    bK:'♚', bQ:'♛', bR:'♜', bB:'♝', bN:'♞', bP:'♟'
  };

  function detectGameType() {
    var onBtn = document.querySelector('#scr-home .opt.on');
    if (onBtn) {
      var t = onBtn.textContent || '';
      if (t.indexOf('Русск') !== -1) return 'rus';
      if (t.indexOf('Поддав') !== -1) return 'giv';
      if (t.indexOf('Шахмат') !== -1) return 'chs';
    }
    return 'int';
  }

  function initBoardState() {
    gameType = detectGameType();
    boardGrid = [];
    for (var r = 0; r < 8; r++) {
      boardGrid[r] = [];
      for (var c = 0; c < 8; c++) {
        if (gameType === 'chs') {
          boardGrid[r][c] = CHESS_INIT[r][c];
        } else {
          if ((r + c) % 2 === 1 && r < 3) boardGrid[r][c] = 'b';
          else if ((r + c) % 2 === 1 && r > 4) boardGrid[r][c] = 'w';
          else boardGrid[r][c] = null;
        }
      }
    }
    turn = 'w';
    selected = null;
    validMoves = [];
    battleActive = true;
    timerSec = 15;
    startBattleTimer();
    renderArenaBoard();
  }

  function startBattleTimer() {
    clearInterval(timerInt);
    timerInt = setInterval(function() {
      var arena = document.getElementById('scr-arena');
      if (!arena || !arena.classList.contains('act') || !battleActive) return;
      timerSec--;
      if (timerSec <= 0) {
        timerSec = 15;
        if (turn === 'w') {
          botMove();
        } else {
          turn = 'w';
        }
      }
      var mm = Math.floor(timerSec / 60);
      var ss = timerSec % 60;
      var str = (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
      arena.querySelectorAll('div, span').forEach(function(el) {
        if (el.children.length === 0 && /^\d{2}:\d{2}$/.test(el.textContent.trim())) {
          el.textContent = str;
        }
      });
    }, 1000);
  }

  function getPieceSide(p) {
    if (!p) return null;
    return p.charAt(0).toLowerCase();
  }

  function computeMoves(r, c) {
    var p = boardGrid[r][c];
    if (!p) return [];
    var side = getPieceSide(p);
    var res = [];
    if (gameType === 'chs') {
      var dirs = [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
      if (p.charAt(1) === 'P') {
        var step = side === 'w' ? -1 : 1;
        if (r + step >= 0 && r + step < 8 && !boardGrid[r + step][c]) {
          res.push({ r: r + step, c: c });
          if ((side === 'w' && r === 6 || side === 'b' && r === 1) && !boardGrid[r + 2 * step][c]) {
            res.push({ r: r + 2 * step, c: c });
          }
        }
        [-1, 1].forEach(function(dc) {
          var nr = r + step, nc = c + dc;
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && boardGrid[nr][nc] && getPieceSide(boardGrid[nr][nc]) !== side) {
            res.push({ r: nr, c: nc, cap: { r: nr, c: nc } });
          }
        });
      } else if (p.charAt(1) === 'N') {
        [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(function(d) {
          var nr = r + d[0], nc = c + d[1];
          if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && getPieceSide(boardGrid[nr][nc]) !== side) {
            res.push({ r: nr, c: nc, cap: boardGrid[nr][nc] ? { r: nr, c: nc } : null });
          }
        });
      } else {
        var maxDist = (p.charAt(1) === 'K') ? 1 : 7;
        dirs.forEach(function(d) {
          if (p.charAt(1) === 'R' && d[0] !== 0 && d[1] !== 0) return;
          if (p.charAt(1) === 'B' && (d[0] === 0 || d[1] === 0)) return;
          for (var k = 1; k <= maxDist; k++) {
            var nr = r + d[0] * k, nc = c + d[1] * k;
            if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) break;
            if (!boardGrid[nr][nc]) res.push({ r: nr, c: nc });
            else {
              if (getPieceSide(boardGrid[nr][nc]) !== side) res.push({ r: nr, c: nc, cap: { r: nr, c: nc } });
              break;
            }
          }
        });
      }
      return res;
    }

    var isKing = (p === 'W' || p === 'B');
    var diag = [[-1,-1],[-1,1],[1,-1],[1,1]];
    diag.forEach(function(d) {
      if (isKing) {
        var enemy = null;
        for (var k = 1; k < 8; k++) {
          var nr = r + d[0] * k, nc = c + d[1] * k;
          if (nr < 0 || nr >= 8 || nc < 0 || nc >= 8) break;
          var cell = boardGrid[nr][nc];
          if (!cell) {
            res.push({ r: nr, c: nc, cap: enemy });
          } else if (getPieceSide(cell) === side) {
            break;
          } else {
            if (enemy) break;
            enemy = { r: nr, c: nc };
          }
        }
      } else {
        var mr = r + d[0], mc = c + d[1];
        var jr = r + d[0] * 2, jc = c + d[1] * 2;
        if (jr >= 0 && jr < 8 && jc >= 0 && jc < 8 && boardGrid[mr][mc] && getPieceSide(boardGrid[mr][mc]) !== side && !boardGrid[jr][jc]) {
          res.push({ r: jr, c: jc, cap: { r: mr, c: mc } });
        }
        var fwd = side === 'w' ? -1 : 1;
        if (d[0] === fwd && mr >= 0 && mr < 8 && mc >= 0 && mc < 8 && !boardGrid[mr][mc]) {
          res.push({ r: mr, c: mc });
        }
      }
    });
    var caps = res.filter(function(m) { return !!m.cap; });
    return caps.length ? caps : res;
  }

  function applyMove(fr, fc, mv) {
    var p = boardGrid[fr][fc];
    boardGrid[fr][fc] = null;
    if (mv.cap) boardGrid[mv.cap.r][mv.cap.c] = null;
    if (gameType !== 'chs') {
      if (p === 'w' && mv.r === 0) p = 'W';
      if (p === 'b' && mv.r === 7) p = 'B';
    } else {
      if (p === 'wP' && mv.r === 0) p = 'wQ';
      if (p === 'bP' && mv.r === 7) p = 'bQ';
    }
    boardGrid[mv.r][mv.c] = p;
    selected = null;
    validMoves = [];
    timerSec = 15;

    var wCnt = 0, bCnt = 0;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        if (getPieceSide(boardGrid[r][c]) === 'w') wCnt++;
        if (getPieceSide(boardGrid[r][c]) === 'b') bCnt++;
      }
    }
    var arena = document.getElementById('scr-arena');
    if (arena) {
      arena.querySelectorAll('div, span').forEach(function(el) {
        if (el.children.length === 0 && /^\d+\s*:\s*\d+$/.test(el.textContent.trim())) {
          el.textContent = wCnt + ' : ' + bCnt;
        }
      });
    }

    if (wCnt === 0 || bCnt === 0) {
      battleActive = false;
      clearInterval(timerInt);
      var won = (gameType === 'giv') ? (wCnt === 0) : (bCnt === 0);
      if (won) {
        ST.demo += 25;
        ST.trophies += 1;
        ST.wins += 1;
        var k = gameType === 'chs' ? 'chs' : (gameType === 'rus' ? 'rus' : 'int');
        ST.elo[k] += 15;
        saveState();
        updateHeaderAndProfile();
        renderLeaderboard(currentRankCat);
        showToast('🏆 Победа! +15 ELO и +25 DEMO');
      } else {
        showToast('⚔️ Партия окончена!');
      }
      renderArenaBoard();
      return;
    }

    turn = (turn === 'w') ? 'b' : 'w';
    renderArenaBoard();
    if (turn === 'b' && battleActive) {
      setTimeout(botMove, 650);
    }
  }

  function botMove() {
    if (!battleActive || turn !== 'b') return;
    var all = [];
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        if (getPieceSide(boardGrid[r][c]) === 'b') {
          computeMoves(r, c).forEach(function(m) {
            all.push({ fr: r, fc: c, mv: m });
          });
        }
      }
    }
    if (!all.length) {
      turn = 'w';
      renderArenaBoard();
      return;
    }
    var caps = all.filter(function(x) { return !!x.mv.cap; });
    var pick = (caps.length ? caps : all)[Math.floor(Math.random() * (caps.length ? caps.length : all.length))];
    applyMove(pick.fr, pick.fc, pick.mv);
  }

  function renderArenaBoard() {
    var arena = document.getElementById('scr-arena');
    if (!arena) return;
    var container = document.getElementById('board');
    if (!container) {
      arena.querySelectorAll('div').forEach(function(d) {
        var cs = window.getComputedStyle(d);
        if (cs.borderColor && cs.borderColor.indexOf('245') !== -1 && d.offsetHeight > 180) container = d;
      });
    }
    if (!container) return;

    container.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:100%;aspect-ratio:1/1;border:2px solid #f5c542;border-radius:10px;overflow:hidden;';
    container.innerHTML = '';

    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        (function(rr, cc) {
          var sq = document.createElement('button');
          sq.type = 'button';
          var isLight = (rr + cc) % 2 === 0;
          var isSel = selected && selected.r === rr && selected.c === cc;
          var targetMove = validMoves.find(function(m) { return m.r === rr && m.c === cc; });

          sq.style.cssText = 'border:none;padding:0;margin:0;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;background:' +
            (isLight ? '#e8edf5' : '#26334d') + ';' +
            (isSel ? 'box-shadow:inset 0 0 0 3px #f5c542;' : '');

          var p = boardGrid[rr] ? boardGrid[rr][cc] : null;
          if (p) {
            if (gameType === 'chs') {
              var span = document.createElement('span');
              span.textContent = CHESS_GLYPHS[p] || '';
              span.style.cssText = 'font-size:28px;line-height:1;color:' + (p.charAt(0) === 'w' ? '#ffffff' : '#0b0f19') + ';text-shadow:' + (p.charAt(0) === 'w' ? '0 1px 3px #000' : '0 0 2px #fff') + ';pointer-events:none;';
              sq.appendChild(span);
            } else {
              var pc = document.createElement('span');
              var isW = getPieceSide(p) === 'w';
              var isK = (p === 'W' || p === 'B');
              pc.style.cssText = 'width:76%;height:76%;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;pointer-events:none;background:' +
                (isW ? 'radial-gradient(circle at 30% 30%,#ffffff,#cbd5e1)' : 'radial-gradient(circle at 30% 30%,#475569,#0f172a)') +
                ';border:2px solid ' + (isW ? '#94a3b8' : '#f5c542') + ';box-shadow:0 3px 6px rgba(0,0,0,0.45);';
              if (isK) pc.textContent = '👑';
              sq.appendChild(pc);
            }
          } else if (targetMove) {
            var dot = document.createElement('span');
            dot.style.cssText = 'width:32%;height:32%;border-radius:50%;background:#f5c542;box-shadow:0 0 8px #f5c542;pointer-events:none;';
            sq.appendChild(dot);
          }

          sq.onclick = function() {
            if (!battleActive || turn !== 'w') return;
            if (selected && targetMove) {
              applyMove(selected.r, selected.c, targetMove);
              return;
            }
            if (p && getPieceSide(p) === 'w') {
              selected = { r: rr, c: cc };
              validMoves = computeMoves(rr, cc);
              renderArenaBoard();
            }
          };

          container.appendChild(sq);
        })(r, c);
      }
    }
  }

  function startBattle(oppName) {
    document.querySelectorAll('.scr').forEach(function(s) { s.classList.remove('act'); });
    var arena = document.getElementById('scr-arena');
    if (arena) arena.classList.add('act');
    if (oppName) {
      var ot = document.getElementById('opp-title');
      if (ot) ot.textContent = '⚔️ ' + oppName;
    }
    initBoardState();
  }

  function bindGlobalActions() {
    document.querySelectorAll('button').forEach(function(b) {
      var t = b.textContent || '';
      if (t.indexOf('В БОЙ НА АРЕНУ') !== -1 || t.indexOf('ENTER ARENA') !== -1 || t.indexOf('Играть раунд кубка') !== -1 || t.indexOf('Cup Match') !== -1) {
        b.onclick = function() { startBattle(t.indexOf('кубка') !== -1 ? 'Соперник Кубка' : 'Echelon AI'); };
      }
      if (t.indexOf('Сдаться') !== -1) {
        b.onclick = function() {
          battleActive = false;
          clearInterval(timerInt);
          document.querySelectorAll('.scr').forEach(function(s) { s.classList.remove('act'); });
          var home = document.getElementById('scr-home');
          if (home) home.classList.add('act');
          showToast('Вы вышли с арены');
        };
      }
      if (t.indexOf('Подсказка') !== -1) {
        b.onclick = function() {
          for (var r = 0; r < 8; r++) {
            for (var c = 0; c < 8; c++) {
              if (getPieceSide(boardGrid[r][c]) === 'w') {
                var ms = computeMoves(r, c);
                if (ms.length) {
                  selected = { r: r, c: c };
                  validMoves = ms;
                  renderArenaBoard();
                  showToast('💡 Подсвечен доступный ход!');
                  return;
                }
              }
            }
          }
        };
      }
    });
  }

  function boot() {
    updateHeaderAndProfile();
    setupProfileControls();
    setupFriendsScreen();
    renderLeaderboard('total');
    applyLanguage();
    bindGlobalActions();
    setInterval(function() {
      updateHeaderAndProfile();
    }, 1500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
