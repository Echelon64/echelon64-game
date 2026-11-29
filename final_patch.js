(function(){
  if (window.__FINAL_PATCH_LOADED__) return;
  window.__FINAL_PATCH_LOADED__ = true;

  var AVATARS = [
    { id: 'av1', name: 'Гроссмейстер', bg: ['#1e293b','#0f172a'], skin: '#f1c27d', hair: '#1e1b18', suit: '#0f172a', accent: '#f5c542', glasses: true, beard: true },
    { id: 'av2', name: 'Королева', bg: ['#31102f','#180818'], skin: '#ffdbac', hair: '#2c1608', suit: '#701a75', accent: '#f472b6', female: true, crown: true },
    { id: 'av3', name: 'Кибер-Стратег', bg: ['#082f49','#020617'], skin: '#e0ac69', hair: '#090d16', suit: '#0369a1', accent: '#38bdf8', visor: true },
    { id: 'av4', name: 'Чемпион', bg: ['#3f2e05','#1a1202'], skin: '#d29b6e', hair: '#3b2314', suit: '#854d0e', accent: '#fde047', beard: true },
    { id: 'av5', name: 'Валькирия', bg: ['#1e1b4b','#090d16'], skin: '#ffe0bd', hair: '#e2e8f0', suit: '#3730a3', accent: '#a5b4fc', female: true },
    { id: 'av6', name: 'Тактик', bg: ['#064e3b','#022c22'], skin: '#c68642', hair: '#111827', suit: '#047857', accent: '#34d399', glasses: true },
    { id: 'av7', name: 'Император', bg: ['#450a0a','#1c0404'], skin: '#f1c27d', hair: '#94a3b8', suit: '#991b1b', accent: '#fbbf24', crown: true, beard: true },
    { id: 'av8', name: 'Амазонка', bg: ['#3b0764','#140324'], skin: '#8d5524', hair: '#090d16', suit: '#6b21a8', accent: '#c084fc', female: true },
    { id: 'av9', name: 'Фантом', bg: ['#18181b','#09090b'], skin: '#e2e8f0', hair: '#18181b', suit: '#27272a', accent: '#f5c542', visor: true },
    { id: 'av10', name: 'Аристократ', bg: ['#172554','#090d16'], skin: '#ffdbac', hair: '#78350f', suit: '#1d4ed8', accent: '#93c5fd', glasses: true },
    { id: 'av11', name: 'Маэстро', bg: ['#27272a','#090d16'], skin: '#e0ac69', hair: '#cbd5e1', suit: '#3f3f46', accent: '#f5c542', beard: true },
    { id: 'av12', name: 'Звезда Клуба', bg: ['#4c0519','#190208'], skin: '#f1c27d', hair: '#991b1b', suit: '#be123c', accent: '#fda4af', female: true }
  ];

  function makeAvatarSVG(a) {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
      '<defs><linearGradient id="g_' + a.id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0%" stop-color="' + a.bg[0] + '"/><stop offset="100%" stop-color="' + a.bg[1] + '"/></linearGradient>' +
      '<radialGradient id="s_' + a.id + '" cx="45%" cy="38%" r="55%">' +
      '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.28"/><stop offset="100%" stop-color="#000000" stop-opacity="0.18"/></radialGradient></defs>' +
      '<rect width="120" height="120" rx="60" fill="url(#g_' + a.id + ')"/>' +
      '<circle cx="60" cy="60" r="56" fill="none" stroke="' + a.accent + '" stroke-width="2.5" stroke-opacity="0.75"/>' +
      '<path d="M18 118 C22 88, 98 88, 102 118 Z" fill="' + a.suit + '"/>' +
      '<path d="M46 86 L60 104 L74 86 Z" fill="' + a.accent + '" opacity="0.9"/>' +
      '<rect x="51" y="70" width="18" height="20" rx="8" fill="' + a.skin + '"/>';
    if (a.female) {
      svg += '<path d="M31 54 C28 24, 92 24, 89 54 L94 92 C82 96, 38 96, 26 92 Z" fill="' + a.hair + '"/>';
    } else {
      svg += '<path d="M34 50 C34 22, 86 22, 86 50 C86 38, 34 38, 34 50 Z" fill="' + a.hair + '"/>';
    }
    svg += '<ellipse cx="60" cy="54" rx="22" ry="26" fill="' + a.skin + '"/>' +
      '<ellipse cx="60" cy="54" rx="22" ry="26" fill="url(#s_' + a.id + ')"/>';
    if (!a.female) {
      svg += '<path d="M37 48 C37 25, 83 25, 83 48 C77 35, 43 35, 37 48 Z" fill="' + a.hair + '"/>';
    } else {
      svg += '<path d="M38 46 C42 28, 78 28, 82 46 C70 36, 50 36, 38 46 Z" fill="' + a.hair + '"/>';
    }
    if (a.beard) {
      svg += '<path d="M39 58 C40 78, 80 78, 81 58 C76 68, 44 68, 39 58 Z" fill="' + a.hair + '" opacity="0.88"/>';
    }
    svg += '<circle cx="51" cy="52" r="2.7" fill="#111827"/><circle cx="69" cy="52" r="2.7" fill="#111827"/>' +
      '<circle cx="51.8" cy="51.2" r="0.9" fill="#ffffff"/><circle cx="69.8" cy="51.2" r="0.9" fill="#ffffff"/>' +
      '<path d="M54 65 Q60 69 66 65" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>';
    if (a.glasses) {
      svg += '<rect x="42" y="46" width="15" height="11" rx="3" fill="#ffffff" fill-opacity="0.12" stroke="' + a.accent + '" stroke-width="1.8"/>' +
        '<rect x="63" y="46" width="15" height="11" rx="3" fill="#ffffff" fill-opacity="0.12" stroke="' + a.accent + '" stroke-width="1.8"/>' +
        '<line x1="57" y1="51" x2="63" y2="51" stroke="' + a.accent + '" stroke-width="1.8"/>';
    }
    if (a.visor) {
      svg += '<rect x="40" y="46" width="40" height="10" rx="5" fill="' + a.accent + '" fill-opacity="0.82"/>' +
        '<line x1="44" y1="51" x2="76" y2="51" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.8"/>';
    }
    if (a.crown) {
      svg += '<path d="M43 27 L47 16 L54 23 L60 13 L66 23 L73 16 L77 27 Z" fill="#f5c542" stroke="#fef08a" stroke-width="1"/>';
    }
    svg += '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  var AVATAR_URLS = {};
  AVATARS.forEach(function(a){ AVATAR_URLS[a.id] = makeAvatarSVG(a); });

  var COUNTRIES_115 = [
    ['🇷🇺','Россия'],['🇰🇿','Казахстан'],['🇧🇾','Беларусь'],['🇺🇿','Узбекистан'],['🇰🇬','Кыргызстан'],
    ['🇦🇲','Армения'],['🇦🇿','Азербайджан'],['🇬🇪','Грузия'],['🇹🇯','Таджикистан'],['🇹🇲','Туркменистан'],
    ['🇲🇩','Молдова'],['🇺🇸','США'],['🇬🇧','Великобритания'],['🇩🇪','Германия'],['🇫🇷','Франция'],
    ['🇪🇸','Испания'],['🇮🇹','Италия'],['🇹🇷','Турция'],['🇨🇳','Китай'],['🇯🇵','Япония'],
    ['🇰🇷','Южная Корея'],['🇮🇳','Индия'],['🇧🇷','Бразилия'],['🇨🇦','Канада'],['🇦🇺','Австралия'],
    ['🇦🇪','ОАЭ'],['🇸🇦','Саудовская Аравия'],['🇶🇦','Катар'],['🇮🇱','Израиль'],['🇪🇬','Египет'],
    ['🇵🇱','Польша'],['🇨🇿','Чехия'],['🇸🇰','Словакия'],['🇭🇺','Венгрия'],['🇷🇴','Румыния'],
    ['🇧🇬','Болгария'],['🇷🇸','Сербия'],['🇭🇷','Хорватия'],['🇸🇮','Словения'],['🇧🇦','Босния и Герцеговина'],
    ['🇲🇪','Черногория'],['🇲🇰','Северная Македония'],['🇦🇱','Албания'],['🇬🇷','Греция'],['🇨🇾','Кипр'],
    ['🇳🇱','Нидерланды'],['🇧🇪','Бельгия'],['🇨🇭','Швейцария'],['🇦🇹','Австрия'],['🇸🇪','Швеция'],
    ['🇳🇴','Норвегия'],['🇫🇮','Финляндия'],['🇩🇰','Дания'],['🇮🇸','Исландия'],['🇮🇪','Ирландия'],
    ['🇵🇹','Португалия'],['🇱🇹','Литва'],['🇱🇻','Латвия'],['🇪🇪','Эстония'],['🇲🇽','Мексика'],
    ['🇦🇷','Аргентина'],['🇨🇱','Чили'],['🇨🇴','Колумбия'],['🇵🇪','Перу'],['🇻🇪','Венесуэла'],
    ['🇺🇾','Уругвай'],['🇪🇨','Эквадор'],['🇧🇴','Боливия'],['🇵🇾','Парагвай'],['🇨🇺','Куба'],
    ['🇩🇴','Доминикана'],['🇨🇷','Коста-Рика'],['🇵🇦','Панама'],['🇹🇭','Таиланд'],['🇻🇳','Вьетнам'],
    ['🇮🇩','Индонезия'],['🇲🇾','Малайзия'],['🇸🇬','Сингапур'],['🇵🇭','Филиппины'],['🇵🇰','Пакистан'],
    ['🇧🇩','Бангладеш'],['🇱🇰','Шри-Ланка'],['🇳🇵','Непал'],['🇲🇳','Монголия'],['🇮🇷','Иран'],
    ['🇮🇶','Ирак'],['🇯🇴','Иордания'],['🇱🇧','Ливан'],['🇰🇼','Кувейт'],['🇴🇲','Оман'],
    ['🇧🇭','Бахрейн'],['🇲🇦','Марокко'],['🇩🇿','Алжир'],['🇹🇳','Тунис'],['🇳🇬','Нигерия'],
    ['🇿🇦','ЮАР'],['🇰🇪','Кения'],['🇪🇹','Эфиопия'],['🇬🇭','Гана'],['🇹🇿','Танзания'],
    ['🇳🇿','Новая Зеландия'],['🇱🇺','Люксембург'],['🇲🇨','Монако'],['🇲🇹','Мальта'],['🇦🇩','Андорра'],
    ['🇱🇮','Лихтенштейн'],['🇸🇲','Сан-Марино'],['🇯🇲','Ямайка'],['🇹🇹','Тринидад и Тобаго'],['🇧🇸','Багамы'],
    ['🇺🇦','Украина'],['🇸🇾','Сирия'],['🇾🇪','Йемен'],['🇦🇫','Афганистан'],['🇺🇬','Уганда']
  ];

  var DICT = {
    'ECHELON 64': { en:'ECHELON 64', es:'ECHELON 64', de:'ECHELON 64', tr:'ECHELON 64', kz:'ECHELON 64' },
    'ИИ': { en:'AI', es:'IA', de:'KI', tr:'YZ', kz:'ЖИ' },
    'Бонус': { en:'Bonus', es:'Bono', de:'Bonus', tr:'Bonus', kz:'Бонус' },
    'Арена': { en:'Arena', es:'Arena', de:'Arena', tr:'Arena', kz:'Арена' },
    'Задачи': { en:'Puzzles', es:'Puzles', de:'Rätsel', tr:'Bulmaca', kz:'Есептер' },
    'Скины': { en:'Skins', es:'Skins', de:'Skins', tr:'Görünüm', kz:'Скиндер' },
    'Кубок': { en:'Cup', es:'Copa', de:'Pokal', tr:'Kupa', kz:'Кубок' },
    'Друзья': { en:'Friends', es:'Amigos', de:'Freunde', tr:'Arkadaşlar', kz:'Достар' },
    'Профиль': { en:'Profile', es:'Perfil', de:'Profil', tr:'Profil', kz:'Профиль' },
    'ВЫБЕРИТЕ ДИСЦИПЛИНУ': { en:'CHOOSE DISCIPLINE', es:'ELIGE DISCIPLINA', de:'DISZIPLIN WÄHLEN', tr:'DİSİPLİN SEÇ', kz:'ОЙЫН ТҮРІН ТАҢДАҢЫЗ' },
    'Международные шашки': { en:'International Draughts', es:'Damas Internacionales', de:'Internationale Dame', tr:'Uluslararası Dama', kz:'Халықаралық дойбы' },
    'Русские шашки': { en:'Russian Draughts', es:'Damas Rusas', de:'Russische Dame', tr:'Rus Daması', kz:'Орыс дойбысы' },
    'Поддавки': { en:'Giveaway Draughts', es:'Damas Pierde-Gana', de:'Schlagdame', tr:'Yemeli Dama', kz:'Беріспей ойнау' },
    'Шахматы FIDE': { en:'FIDE Chess', es:'Ajedrez FIDE', de:'FIDE-Schach', tr:'FIDE Satranç', kz:'FIDE Шахматы' },
    'РЕЖИМ И ТАЙМЕР': { en:'MODE & TIMER', es:'MODO Y TEMPORIZADOR', de:'MODUS & TIMER', tr:'MOD VE SÜRE', kz:'РЕЖИМ ЖӘНЕ ТАЙМЕР' },
    'Против ИИ': { en:'vs AI', es:'Contra IA', de:'Gegen KI', tr:'YZ Karşı', kz:'ЖИ-ге қарсы' },
    '2 Игрока': { en:'2 Players', es:'2 Jugadores', de:'2 Spieler', tr:'2 Oyuncu', kz:'2 Ойыншы' },
    '15с/ход': { en:'15s/move', es:'15s/jug.', de:'15s/Zug', tr:'15sn/hamle', kz:'15с/жүріс' },
    '30с/ход': { en:'30s/move', es:'30s/jug.', de:'30s/Zug', tr:'30sn/hamle', kz:'30с/жүріс' },
    '3 мин': { en:'3 min', es:'3 min', de:'3 Min', tr:'3 dk', kz:'3 мин' },
    'Новичок': { en:'Rookie', es:'Novato', de:'Anfänger', tr:'Çaylak', kz:'Жаңадан бастаушы' },
    'Мастер': { en:'Master', es:'Maestro', de:'Meister', tr:'Usta', kz:'Шебер' },
    'Гроссмейстер': { en:'Grandmaster', es:'Gran Maestro', de:'Großmeister', tr:'Büyükusta', kz:'Гроссмейстер' },
    'В БОЙ НА АРЕНУ': { en:'ENTER THE ARENA', es:'ENTRAR A LA ARENA', de:'IN DIE ARENA', tr:'ARENAYA GİR', kz:'АРЕНАҒА ШЫҒУ' },
    'Звук': { en:'Sound', es:'Sonido', de:'Ton', tr:'Ses', kz:'Дыбыс' },
    'Дзен': { en:'Zen', es:'Zen', de:'Zen', tr:'Zen', kz:'Дзен' },
    'Подсказка': { en:'Hint', es:'Pista', de:'Hinweis', tr:'İpucu', kz:'Көмек' },
    'Ничья': { en:'Draw', es:'Tablas', de:'Remis', tr:'Berabere', kz:'Тең ойын' },
    'Сдаться': { en:'Resign', es:'Rendirse', de:'Aufgeben', tr:'Pes Et', kz:'Берілу' },
    'Ваш ход (Белые)': { en:'Your turn (White)', es:'Tu turno (Blancas)', de:'Dein Zug (Weiß)', tr:'Sıra sende (Beyaz)', kz:'Сіздің жүрісіңіз (Ақ)' },
    'Ход черных': { en:'Black turn', es:'Turno negras', de:'Schwarz am Zug', tr:'Sıra siyahta', kz:'Қаралардың жүрісі' },
    'АВАТАР ИГРОКА (ИГРОВОЙ ИЛИ ИЗ ГАЛЕРЕИ)': { en:'PLAYER AVATAR (PRESET OR GALLERY)', es:'AVATAR (PREDEFINIDO O GALERÍA)', de:'SPIELER-AVATAR (VORLAGE ODER GALERIE)', tr:'OYUNCU AVATARI (HAZIR VEYA GALERİ)', kz:'ОЙЫНШЫ АВАТАРЫ (ДАЙЫН НЕМЕСЕ ГАЛЕРЕЯДАН)' },
    'Загрузить фото из галереи': { en:'Upload photo from gallery', es:'Subir foto de galería', de:'Foto aus Galerie laden', tr:'Galeriden fotoğraf yükle', kz:'Галереядан фото жүктеу' },
    'ЯЗЫК ИНТЕРФЕЙСА': { en:'INTERFACE LANGUAGE', es:'IDIOMA DE INTERFAZ', de:'SPRACHE', tr:'ARAYÜZ DİLİ', kz:'ИНТЕРФЕЙС ТІЛІ' },
    'ВАШЕ ИМЯ И СТРАНА (115 СТРАН)': { en:'YOUR NAME & COUNTRY (115 COUNTRIES)', es:'TU NOMBRE Y PAÍS (115 PAÍSES)', de:'DEIN NAME & LAND (115 LÄNDER)', tr:'ADINIZ VE ÜLKENİZ (115 ÜLKE)', kz:'АТЫҢЫЗ ЖӘНЕ ЕЛІҢІЗ (115 ЕЛ)' },
    'Сохранить профиль': { en:'Save Profile', es:'Guardar perfil', de:'Profil speichern', tr:'Profili Kaydet', kz:'Профильді сақтау' },
    'ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ': { en:'YOUR RATINGS BY CATEGORY', es:'TUS PUNTUACIONES POR CATEGORÍA', de:'DEINE WERTUNGEN NACH KATEGORIE', tr:'KATEGORİYE GÖRE PUANLARINIZ', kz:'САНАТТАР БОЙЫНША РЕЙТИНГТЕРІҢІЗ' },
    'Общий': { en:'Overall', es:'General', de:'Gesamt', tr:'Genel', kz:'Жалпы' },
    'Межд. шашки': { en:'Intl. Draughts', es:'Damas Intl.', de:'Intl. Dame', tr:'Ulusl. Dama', kz:'Хал. дойбы' },
    'Кубок Echelon 64': { en:'Echelon 64 Cup', es:'Copa Echelon 64', de:'Echelon 64 Pokal', tr:'Echelon 64 Kupası', kz:'Echelon 64 Кубогы' },
    'Играть раунд кубка': { en:'Play Cup Round', es:'Jugar ronda de copa', de:'Pokalrunde spielen', tr:'Kupa Turu Oyna', kz:'Кубок раундын ойнау' },
    'РЕЙТИНГ РЕАЛЬНЫХ ИГРОКОВ': { en:'REAL PLAYERS LEADERBOARD', es:'CLASIFICACIÓN DE JUGADORES REALES', de:'ECHTE SPIELER RANGLISTE', tr:'GERÇEK OYUNCULAR SIRALAMASI', kz:'НАҚТЫ ОЙЫНШЫЛАР РЕЙТИНГІ' },
    'ПРИМЕРКА СКИНА НА ДОСКЕ': { en:'BOARD SKIN PREVIEW', es:'VISTA PREVIA DEL TABLERO', de:'BRETT-VORSCHAU', tr:'TAHTA ÖNİZLEMESİ', kz:'ТАҚТА СКИНІН КӨРУ' },
    'ТЕМЫ ДОСКИ': { en:'BOARD THEMES', es:'TEMAS DE TABLERO', de:'BRETT-THEMEN', tr:'TAHTA TEMALARI', kz:'ТАҚТА ТАҚЫРЫПТАРЫ' },
    'СТИЛИ ФИГУР И ШАШЕК': { en:'PIECE & CHECKER STYLES', es:'ESTILOS DE PIEZAS', de:'FIGUREN-STILE', tr:'TAŞ STİLLERİ', kz:'ФИГУРА СТИЛЬДЕРІ' },
    'ПРИГЛАСИТЬ ДРУГА (+50 DEMO)': { en:'INVITE A FRIEND (+50 DEMO)', es:'INVITAR AMIGO (+50 DEMO)', de:'FREUND EINLADEN (+50 DEMO)', tr:'ARKADAŞ DAVET ET (+50 DEMO)', kz:'ДОСЫҢЫЗДЫ ШАҚЫРУ (+50 DEMO)' },
    'Скопировать ссылку-приглашение': { en:'Copy invite link', es:'Copiar enlace de invitación', de:'Einladungslink kopieren', tr:'Davet bağlantısını kopyala', kz:'Шақыру сілтемесін көшіру' }
  };

  function getStoredState() {
    try {
      var raw = localStorage.getItem('echelon64_state_v2') || localStorage.getItem('echelon64_state');
      if (raw) return JSON.parse(raw);
    } catch(e){}
    return {};
  }

  function saveStoredState(patch) {
    try {
      var st = getStoredState();
      for (var k in patch) st[k] = patch[k];
      if (!st.demo || isNaN(st.demo)) st.demo = 100;
      if (!st.elo || isNaN(st.elo)) st.elo = 1200;
      localStorage.setItem('echelon64_state_v2', JSON.stringify(st));
      localStorage.setItem('echelon64_state', JSON.stringify(st));
    } catch(e){}
  }

  function getCurrentAvatarSrc() {
    var st = getStoredState();
    if (st.customAvatar && typeof st.customAvatar === 'string' && st.customAvatar.indexOf('data:image') === 0) {
      return st.customAvatar;
    }
    var id = st.avatarId || 'av1';
    return AVATAR_URLS[id] || AVATAR_URLS['av1'];
  }

  function syncAvatarEverywhere() {
    var src = getCurrentAvatarSrc();
    var targets = document.querySelectorAll('#prof-ava, #cur-ava, .ava-circle, .player-ava, #top-list .ava, #hub-ava');
    targets.forEach(function(el){
      el.innerHTML = '<img src="' + src + '" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;">';
    });

    var hubCard = document.querySelector('#scr-arena .card, #arena-setup');
    if (hubCard && !document.getElementById('hub-player-banner')) {
      var st = getStoredState();
      var banner = document.createElement('div');
      banner.id = 'hub-player-banner';
      banner.style.cssText = 'display:flex;align-items:center;gap:12px;background:#121929;border:1px solid #232f48;border-radius:14px;padding:10px 14px;margin-bottom:12px;';
      banner.innerHTML = '<div id="hub-ava" style="width:46px;height:46px;border-radius:50%;border:2px solid #f5c542;overflow:hidden;flex-shrink:0;"><img src="' + src + '" style="width:100%;height:100%;object-fit:cover;"></div>' +
        '<div style="flex:1;min-width:0;">' +
        '<div id="hub-name" style="font-weight:700;font-size:15px;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (st.flag || '🇷🇺') + ' ' + (st.name || 'Игрок') + '</div>' +
        '<div style="font-size:12px;color:#94a3b8;">ELO: <b style="color:#f5c542;">' + (st.elo || 1200) + '</b> • Баланс: <b style="color:#34d399;">' + (st.demo || 100) + ' DEMO</b></div>' +
        '</div>';
      hubCard.parentNode.insertBefore(banner, hubCard);
    } else if (document.getElementById('hub-ava')) {
      var st2 = getStoredState();
      document.getElementById('hub-ava').innerHTML = '<img src="' + src + '" style="width:100%;height:100%;object-fit:cover;">';
      var hn = document.getElementById('hub-name');
      if (hn) hn.textContent = (st2.flag || '🇷🇺') + ' ' + (st2.name || 'Игрок');
    }
  }

  function enhanceProfileUI() {
    var grid = document.getElementById('ava-grid') || document.querySelector('#scr-prof .ava-grid, #scr-profile .ava-grid');
    if (!grid) {
      var upBtn = document.querySelector('input[type="file"]');
      if (upBtn && upBtn.parentNode) {
        grid = document.createElement('div');
        grid.id = 'ava-grid';
        upBtn.parentNode.insertBefore(grid, upBtn);
      }
    }
    if (grid && !grid.dataset.realisticDone) {
      grid.dataset.realisticDone = '1';
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0;';
      var curId = getStoredState().avatarId || 'av1';
      grid.innerHTML = AVATARS.map(function(a){
        var active = (a.id === curId && !getStoredState().customAvatar) ? '2px solid #f5c542' : '1px solid #232f48';
        return '<button type="button" data-avid="' + a.id + '" style="background:#0f172a;border:' + active + ';border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;">' +
          '<img src="' + AVATAR_URLS[a.id] + '" style="width:52px;height:52px;border-radius:50%;object-fit:cover;">' +
          '<span style="font-size:10px;color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:64px;">' + a.name + '</span>' +
          '</button>';
      }).join('');

      grid.querySelectorAll('button[data-avid]').forEach(function(btn){
        btn.addEventListener('click', function(){
          var id = this.getAttribute('data-avid');
          saveStoredState({ avatarId: id, customAvatar: '' });
          grid.querySelectorAll('button[data-avid]').forEach(function(b){ b.style.border = '1px solid #232f48'; });
          this.style.border = '2px solid #f5c542';
          syncAvatarEverywhere();
        });
      });
    }

    var fileInp = document.querySelector('input[type="file"]');
    if (fileInp && !fileInp.dataset.galBound) {
      fileInp.dataset.galBound = '1';
      fileInp.addEventListener('change', function(ev){
        var file = ev.target.files && ev.target.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function(e){
          var img = new Image();
          img.onload = function(){
            var c = document.createElement('canvas');
            c.width = 160; c.height = 160;
            var ctx = c.getContext('2d');
            var minS = Math.min(img.width, img.height);
            var sx = (img.width - minS) / 2;
            var sy = (img.height - minS) / 2;
            ctx.drawImage(img, sx, sy, minS, minS, 0, 0, 160, 160);
            var dataUrl = c.toDataURL('image/jpeg', 0.82);
            saveStoredState({ customAvatar: dataUrl });
            syncAvatarEverywhere();
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    var sel = document.getElementById('country-sel') || document.querySelector('#scr-prof select, #scr-profile select');
    if (sel && (!sel.dataset.fixed115 || sel.innerHTML.indexOf('undefined') !== -1)) {
      sel.dataset.fixed115 = '1';
      var savedFlag = getStoredState().flag || '🇷🇺';
      sel.innerHTML = COUNTRIES_115.map(function(c){
        var s = (c[0] === savedFlag) ? ' selected' : '';
        return '<option value="' + c[0] + '"' + s + '>' + c[0] + ' ' + c[1] + '</option>';
      }).join('');
      sel.addEventListener('change', function(){
        saveStoredState({ flag: this.value });
        syncAvatarEverywhere();
      });
    }

    var saveBtn = Array.from(document.querySelectorAll('button')).find(function(b){
      return b.textContent.indexOf('Сохранить профиль') !== -1 || b.textContent.indexOf('Save Profile') !== -1;
    });
    if (saveBtn && !saveBtn.dataset.syncBound) {
      saveBtn.dataset.syncBound = '1';
      saveBtn.addEventListener('click', function(){
        var nameInp = document.querySelector('#scr-prof input[type="text"], #scr-profile input[type="text"], #prof-name');
        var patch = {};
        if (nameInp && nameInp.value.trim()) patch.name = nameInp.value.trim();
        if (sel && sel.value) patch.flag = sel.value;
        saveStoredState(patch);
        syncAvatarEverywhere();
      });
    }
  }

  function applyFullTranslation(lang) {
    if (!lang) lang = getStoredState().lang || 'ru';
    saveStoredState({ lang: lang });
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var txt = node.nodeValue;
      if (!txt || !txt.trim()) continue;
      if (!node._origRu) {
        var trimmed = txt.trim();
        for (var ruKey in DICT) {
          if (trimmed.indexOf(ruKey) !== -1) {
            node._origRu = txt;
            break;
          }
        }
      }
      if (node._origRu) {
        var out = node._origRu;
        if (lang !== 'ru') {
          for (var k in DICT) {
            if (out.indexOf(k) !== -1 && DICT[k][lang]) {
              out = out.split(k).join(DICT[k][lang]);
            }
          }
        }
        if (node.nodeValue !== out) node.nodeValue = out;
      }
    }
  }

  function bindLangButtons() {
    var codes = ['RU','EN','ES','DE','TR','KZ'];
    document.querySelectorAll('button').forEach(function(btn){
      var t = btn.textContent.trim().toUpperCase();
      if (codes.indexOf(t) !== -1 && !btn.dataset.langPatch) {
        btn.dataset.langPatch = '1';
        btn.addEventListener('click', function(){
          var code = t.toLowerCase();
          document.querySelectorAll('button[data-lang-patch]').forEach(function(b){
            b.style.borderColor = (b === btn) ? '#f5c542' : '#232f48';
            b.style.color = (b === btn) ? '#f5c542' : '#fff';
          });
          applyFullTranslation(code);
        });
      }
    });
  }

  var CHESS_INIT = [
    ['r','n','b','q','k','b','n','r'],
    ['p','p','p','p','p','p','p','p'],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['P','P','P','P','P','P','P','P'],
    ['R','N','B','Q','K','B','N','R']
  ];
  var CHESS_GLYPHS = {
    'K':'♔','Q':'♕','R':'♖','B':'♗','N':'♘','P':'♙',
    'k':'♚','q':'♛','r':'♜','b':'♝','n':'♞','p':'♟'
  };

  var chessState = null;

  function isChessSelected() {
    if (window.__SELECTED_GAME__ === 'chess') return true;
    var activeBtns = document.querySelectorAll('button.active, button.on, .disc-btn.active');
    for (var i = 0; i < activeBtns.length; i++) {
      var tx = activeBtns[i].textContent.toLowerCase();
      if (tx.indexOf('шахмат') !== -1 || tx.indexOf('chess') !== -1 || tx.indexOf('fide') !== -1 || tx.indexOf('schach') !== -1 || tx.indexOf('satranç') !== -1) {
        return true;
      }
    }
    return false;
  }

  function getChessLegalMoves(board, r, c) {
    var p = board[r][c];
    if (!p) return [];
    var isW = (p === p.toUpperCase());
    var type = p.toLowerCase();
    var moves = [];
    function inside(nr, nc){ return nr>=0 && nr<8 && nc>=0 && nc<8; }
    function isEnemy(nr, nc){
      var t = board[nr][nc];
      if (!t) return false;
      return isW ? (t === t.toLowerCase()) : (t === t.toUpperCase());
    }
    function isEmpty(nr, nc){ return !board[nr][nc]; }

    if (type === 'p') {
      var dir = isW ? -1 : 1;
      var startR = isW ? 6 : 1;
      if (inside(r+dir, c) && isEmpty(r+dir, c)) {
        moves.push([r+dir, c]);
        if (r === startR && isEmpty(r+2*dir, c)) moves.push([r+2*dir, c]);
      }
      [-1, 1].forEach(function(dc){
        if (inside(r+dir, c+dc) && isEnemy(r+dir, c+dc)) moves.push([r+dir, c+dc]);
      });
    } else if (type === 'n') {
      [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(function(d){
        var nr = r+d[0], nc = c+d[1];
        if (inside(nr,nc) && (isEmpty(nr,nc) || isEnemy(nr,nc))) moves.push([nr,nc]);
      });
    } else if (type === 'k') {
      for (var dr=-1; dr<=1; dr++) for (var dc=-1; dc<=1; dc++) {
        if (!dr && !dc) continue;
        var nr = r+dr, nc = c+dc;
        if (inside(nr,nc) && (isEmpty(nr,nc) || isEnemy(nr,nc))) moves.push([nr,nc]);
      }
    } else {
      var dirs = [];
      if (type === 'r' || type === 'q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      if (type === 'b' || type === 'q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      dirs.forEach(function(d){
        var nr = r+d[0], nc = c+d[1];
        while (inside(nr, nc)) {
          if (isEmpty(nr, nc)) { moves.push([nr, nc]); }
          else { if (isEnemy(nr, nc)) moves.push([nr, nc]); break; }
          nr += d[0]; nc += d[1];
        }
      });
    }
    return moves;
  }

  function renderChessBoard() {
    var boardEl = document.getElementById('board') || document.getElementById('arena-board') || document.querySelector('.board');
    if (!boardEl || !chessState) return;
    boardEl.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);width:100%;aspect-ratio:1/1;border:2px solid #f5c542;border-radius:10px;overflow:hidden;';
    boardEl.innerHTML = '';
    var wCount = 0, bCount = 0;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var piece = chessState.grid[r][c];
        if (piece) {
          if (piece === piece.toUpperCase()) wCount++; else bCount++;
        }
        var sq = document.createElement('button');
        sq.type = 'button';
        var isDark = (r + c) % 2 === 1;
        var isSel = chessState.sel && chessState.sel[0] === r && chessState.sel[1] === c;
        var isHint = chessState.hints.some(function(h){ return h[0] === r && h[1] === c; });
        var bg = isDark ? '#334155' : '#cbd5e1';
        if (isSel) bg = '#eab308';
        sq.style.cssText = 'background:' + bg + ';border:none;padding:0;margin:0;display:flex;align-items:center;justify-content:center;position:relative;aspect-ratio:1/1;cursor:pointer;';
        if (piece) {
          var isW = (piece === piece.toUpperCase());
          var span = document.createElement('span');
          span.textContent = CHESS_GLYPHS[piece];
          span.style.cssText = 'font-size:clamp(24px,7.5vw,38px);line-height:1;user-select:none;' +
            (isW ? 'color:#ffffff;text-shadow:0 2px 4px #000, 0 0 2px #000;' : 'color:#090d16;text-shadow:0 1px 2px rgba(255,255,255,0.45);');
          sq.appendChild(span);
        }
        if (isHint) {
          var dot = document.createElement('div');
          dot.style.cssText = 'position:absolute;width:30%;height:30%;border-radius:50%;background:rgba(245,197,66,0.9);box-shadow:0 0 8px #f5c542;pointer-events:none;';
          sq.appendChild(dot);
        }
        (function(rr, cc){
          sq.addEventListener('click', function(ev){
            ev.stopPropagation();
            onChessSquareClick(rr, cc);
          });
        })(r, c);
        boardEl.appendChild(sq);
      }
    }
    var cntEl = document.getElementById('score-cnt') || Array.from(document.querySelectorAll('div,span')).find(function(e){ return /^\d+\s*:\s*\d+$/.test(e.textContent.trim()); });
    if (cntEl) cntEl.textContent = wCount + ' : ' + bCount;
  }

  function onChessSquareClick(r, c) {
    if (!chessState || chessState.over) return;
    var p = chessState.grid[r][c];
    var isTarget = chessState.hints.some(function(h){ return h[0] === r && h[1] === c; });
    if (chessState.sel && isTarget) {
      var sr = chessState.sel[0], sc = chessState.sel[1];
      var moving = chessState.grid[sr][sc];
      chessState.grid[r][c] = moving;
      chessState.grid[sr][sc] = '';
      if (moving === 'P' && r === 0) chessState.grid[r][c] = 'Q';
      if (moving === 'p' && r === 7) chessState.grid[r][c] = 'q';
      chessState.sel = null;
      chessState.hints = [];
      chessState.turn = (chessState.turn === 'w') ? 'b' : 'w';
      renderChessBoard();
      if (chessState.turn === 'b') {
        setTimeout(makeChessAIMove, 650);
      }
      return;
    }
    if (p) {
      var isW = (p === p.toUpperCase());
      if ((chessState.turn === 'w' && isW) || (chessState.turn === 'b' && !isW)) {
        chessState.sel = [r, c];
        chessState.hints = getChessLegalMoves(chessState.grid, r, c);
        renderChessBoard();
      }
    }
  }

  function makeChessAIMove() {
    if (!chessState || chessState.over || chessState.turn !== 'b') return;
    var all = [];
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var p = chessState.grid[r][c];
        if (p && p === p.toLowerCase()) {
          var ms = getChessLegalMoves(chessState.grid, r, c);
          ms.forEach(function(m){
            var score = chessState.grid[m[0]][m[1]] ? 10 : Math.random();
            all.push({ from:[r,c], to:m, score:score });
          });
        }
      }
    }
    if (!all.length) return;
    all.sort(function(a,b){ return b.score - a.score; });
    var best = all[0];
    var mp = chessState.grid[best.from[0]][best.from[1]];
    chessState.grid[best.to[0]][best.to[1]] = mp;
    chessState.grid[best.from[0]][best.from[1]] = '';
    if (mp === 'p' && best.to[0] === 7) chessState.grid[best.to[0]][best.to[1]] = 'q';
    chessState.turn = 'w';
    renderChessBoard();
  }

  function startRealChessMatch() {
    chessState = {
      grid: CHESS_INIT.map(function(row){ return row.slice(); }),
      turn: 'w',
      sel: null,
      hints: [],
      over: false
    };
    var setup = document.getElementById('arena-setup') || document.getElementById('setup-box');
    var play = document.getElementById('arena-play') || document.getElementById('play-box');
    if (setup) setup.classList.add('hide');
    if (play) play.classList.remove('hide');
    setTimeout(renderChessBoard, 30);
  }

  document.addEventListener('click', function(ev){
    var btn = ev.target.closest('button');
    if (!btn) return;
    var tx = btn.textContent.toLowerCase();
    if (tx.indexOf('шахмат') !== -1 || tx.indexOf('chess') !== -1 || tx.indexOf('fide') !== -1 || tx.indexOf('schach') !== -1 || tx.indexOf('satranç') !== -1) {
      window.__SELECTED_GAME__ = 'chess';
    } else if (tx.indexOf('шашки') !== -1 || tx.indexOf('поддавки') !== -1 || tx.indexOf('draughts') !== -1 || tx.indexOf('damas') !== -1) {
      window.__SELECTED_GAME__ = 'draughts';
      chessState = null;
    }

    if (tx.indexOf('в бой') !== -1 || tx.indexOf('enter the arena') !== -1 || tx.indexOf('entrar') !== -1 || tx.indexOf('arena') !== -1 && btn.className.indexOf('gold') !== -1) {
      if (isChessSelected()) {
        ev.stopImmediatePropagation();
        ev.preventDefault();
        startRealChessMatch();
      }
    }
  }, true);

  setInterval(function(){
    document.querySelectorAll('div, span').forEach(function(el){
      if (el.children.length === 0 && el.textContent.indexOf('Шахматный модуль загружается') !== -1) {
        if (el.parentNode) el.parentNode.style.display = 'none';
      }
    });
    enhanceProfileUI();
    bindLangButtons();
    syncAvatarEverywhere();
    if (chessState) renderChessBoard();
  }, 600);

  setTimeout(function(){
    enhanceProfileUI();
    bindLangButtons();
    syncAvatarEverywhere();
    applyFullTranslation(getStoredState().lang || 'ru');
  }, 150);
})();
