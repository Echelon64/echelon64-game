(function(){
  var K = 'ech64_clean_v1';
  var st = {
    name:'Игрок', flag:'🇷🇺', lang:'RU', cur:'DEMO', demo:100, usdt:0, bet:25,
    disc:'rus', tc:'15с/ход', snd:true, elo:{all:1163,int:1150,rus:1180,chs:1160},
    wins:0, cups:0, dup:0,
    eq:{checker:'std', crown:'cr1', avatar:'av1'},
    own:{checker:['std'], crown:['cr1'], avatar:['av1']},
    customAv:'', clubId:'',
    clubs:[
      {id:'c1',tag:'ECH',name:'Echelon Masters',elo:1840,members:24,desc:'Элитный клуб шашек и шахмат'},
      {id:'c2',tag:'KING',name:'Королевский Гамбит',elo:1690,members:18,desc:'Ежедневные турниры на ставки'},
      {id:'c3',tag:'RUS',name:'Русская Школа',elo:1580,members:31,desc:'Классика 64 и летающие дамки'}
    ],
    friends:[{id:'ECH-4092',name:'Артур М.',flag:'🇰🇿',elo:1290,bal:'340 DEMO'}]
  };
  try{ var s = JSON.parse(localStorage.getItem(K)); if(s && s.name) st = Object.assign(st, s); }catch(e){}
  function save(){ try{ localStorage.setItem(K, JSON.stringify(st)); }catch(e){} updHdr(); }

  /* --- ЗВУК И МЕЛОДИЯ --- */
  var actx = null, bgmInt = null;
  function tone(f, d, t, v){
    if(!st.snd) return;
    try{
      if(!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if(actx.state === 'suspended') actx.resume();
      var o = actx.createOscillator(), g = actx.createGain();
      o.type = t || 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(v || 0.06, actx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d);
      o.connect(g); g.connect(actx.destination);
      o.start(); o.stop(actx.currentTime + d);
    }catch(e){}
  }
  function sfxJingle(){ [523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ tone(f,0.35,'triangle',0.08); }, i*110); }); }
  function sfxMove(){ tone(210, 0.08, 'triangle', 0.12); setTimeout(function(){ tone(140, 0.06, 'sine', 0.09); }, 35); }
  function sfxWin(){ [523,659,784,1046,1318].forEach(function(f,i){ setTimeout(function(){ tone(f,0.4,'triangle',0.09); }, i*95); }); }
  function startBGM(){
    if(bgmInt) return;
    var notes =, idx = 0;
    bgmInt = setInterval(function(){
      if(!st.snd || document.getElementById('scr-game').className.indexOf('hide') === -1) return;
      tone(notes[idx % notes.length], 0.45, 'sine', 0.02); idx++;
    }, 650);
  }

  /* --- ЗАГРУЗОЧНЫЙ ЭКРАН --- */
  function showSplash(){
    var sp = document.getElementById('splash');
    sp.style.cssText = 'position:fixed;inset:0;z-index:999;background:radial-gradient(circle at 50% 35%,#1e3a8a,#090d16 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center';
    sp.innerHTML =
      '<div style="position:absolute;top:14px;left:14px;background:rgba(0,0,0,.45);border:1px solid #334155;padding:4px 10px;border-radius:8px;font-size:11px;font-weight:800;color:#94a3b8">V 3.0 PRO</div>' +
      '<div style="font-size:56px;margin-bottom:8px;filter:drop-shadow(0 8px 18px rgba(251,191,36,.45))">♟️👑</div>' +
      '<div style="font-size:32px;font-weight:900;letter-spacing:1px;background:linear-gradient(180deg,#fff,#fbbf24);-webkit-background-clip:text;-webkit-text-fill-color:transparent">ECHELON 64</div>' +
      '<div style="background:linear-gradient(90deg,#059669,#10b981);color:#fff;font-weight:900;font-size:13px;padding:4px 18px;border-radius:20px;margin:6px 0 34px;letter-spacing:2px">PVP ARENA</div>' +
      '<div style="width:100%;max-width:290px;background:#0f172a;border:2px solid #f59e0b;border-radius:14px;padding:4px;margin-bottom:10px">' +
        '<div id="sp-bar" style="height:16px;width:10%;border-radius:9px;background:linear-gradient(90deg,#f59e0b,#fde047);transition:width .25s"></div>' +
      '</div>' +
      '<div id="sp-txt" style="font-size:12px;font-weight:800;color:#fbbf24;letter-spacing:1.5px">LOADING... 10%</div>';
    var p = 10;
    var iv = setInterval(function(){
      p += 18;
      if(p >= 100){
        p = 100; clearInterval(iv);
        document.getElementById('sp-bar').style.width = '100%';
        document.getElementById('sp-txt').textContent = 'READY 100%';
        setTimeout(function(){ sp.style.display = 'none'; sfxJingle(); startBGM(); }, 300);
      } else {
        document.getElementById('sp-bar').style.width = p + '%';
        document.getElementById('sp-txt').textContent = 'LOADING... ' + p + '%';
      }
    }, 180);
  }

  /* --- ДАННЫЕ КАТАЛОГОВ --- */
  var ITEMS = {
    checker:[
      {id:'std',name:'Классика 3D',r:1,pts:50,bg:'radial-gradient(circle at 30% 30%,#fff,#cbd5e1)',dark:'radial-gradient(circle at 30% 30%,#475569,#0f172a)'},
      {id:'ru',name:'Флаг России',r:3,pts:300,bg:'linear-gradient(180deg,#fff 33%,#1d4ed8 33%,#1d4ed8 66%,#dc2626 66%)',dark:'linear-gradient(180deg,#fff 33%,#1d4ed8 33%,#1d4ed8 66%,#dc2626 66%)'},
      {id:'kz',name:'Флаг Казахстана',r:3,pts:300,bg:'radial-gradient(circle,#facc15 24%,#0284c7 26%)',dark:'radial-gradient(circle,#facc15 24%,#0284c7 26%)'},
      {id:'emerald',name:'Изумруд 4★',r:4,pts:600,bg:'radial-gradient(circle at 30% 30%,#6ee7b7,#047857)',dark:'radial-gradient(circle at 30% 30%,#34d399,#064e3b)'},
      {id:'ruby',name:'Рубин 4★',r:4,pts:600,bg:'radial-gradient(circle at 30% 30%,#fda4af,#be123c)',dark:'radial-gradient(circle at 30% 30%,#fb7185,#881337)'},
      {id:'diamond',name:'Бриллиант 5★',r:5,pts:2500,bg:'conic-gradient(#fef08a,#38bdf8,#f472b6,#fde047)',dark:'conic-gradient(#38bdf8,#818cf8,#f59e0b,#38bdf8)'}
    ],
    crown:[
      {id:'cr1',name:'Золотая Корона',r:1,pts:50,ico:'👑'},
      {id:'cr2',name:'Серебряный Венец',r:2,pts:150,ico:'⚜️'},
      {id:'cr3',name:'Императорская 3★',r:3,pts:300,ico:'🔱'},
      {id:'cr4',name:'Драконий Венец 4★',r:4,pts:600,ico:'🐉'},
      {id:'cr5',name:'Абсолют Монарх 5★',r:5,pts:2500,ico:'💎'}
    ],
    avatar:[
      {id:'av1',name:'Гроссмейстер',r:1,pts:50,ico:'🎩'},
      {id:'av2',name:'Леди Арены',r:2,pts:150,ico:'👒'},
      {id:'av3',name:'Кибер-Стратег',r:3,pts:300,ico:'🕶️'},
      {id:'av4',name:'Маэстро',r:4,pts:600,ico:'🧐'},
      {id:'av5',name:'Шейх Арены 5★',r:5,pts:2500,ico:'👳‍♂️'}
    ]
  };
  var COUNTRIES = ['🇷🇺 Россия','🇰🇿 Казахстан','🇧🇾 Беларусь','🇺🇿 Узбекистан','🇰🇬 Кыргызстан','🇦🇲 Армения','🇦🇿 Азербайджан','🇬🇪 Грузия','🇹🇯 Таджикистан','🇹🇷 Турция','🇩🇪 Германия','🇺🇸 США','🇬🇧 Великобритания','🇫🇷 Франция','🇪🇸 Испания','🇮🇹 Италия','🇦🇪 ОАЭ','🇨🇳 Китай','🇯🇵 Япония','🇰🇷 Южная Корея','🇧🇷 Бразилия','🇮🇳 Индия'];

  function getAvHTML(sz){
    if(st.customAv) return '<img src="'+st.customAv+'" style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;object-fit:cover;border:2px solid #fbbf24">';
    var a = ITEMS.avatar.find(function(x){return x.id===st.eq.avatar;}) || ITEMS.avatar;
    return '<div style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;background:linear-gradient(135deg,#1e293b,#0f172a);border:2px solid #fbbf24;display:flex;align-items:center;justify-content:center;font-size:'+Math.floor(sz*0.52)+'px">'+a.ico+'</div>';
  }

  function updHdr(){
    document.getElementById('hdr-elo').textContent = st.elo.all + ' ELO';
    document.getElementById('hdr-bal').textContent = st.cur === 'USDT' ? (st.usdt.toFixed(2)+' USDT') : (Math.floor(st.demo)+' DEMO');
    document.getElementById('btn-snd').textContent = st.snd ? '🔊' : '🔇';
  }

  function openModal(html){
    var m = document.getElementById('modal-root');
    m.innerHTML = '<div class="mod-box">' + html + '</div>';
    m.classList.remove('hide');
    m.onclick = function(e){ if(e.target === m) closeModal(); };
  }
  function closeModal(){ document.getElementById('modal-root').classList.add('hide'); }

  /* --- КАССА / КОШЕЛЁК --- */
  function showWallet(){
    openModal(
      '<div style="font-weight:900;font-size:17px;color:#fbbf24;margin-bottom:10px">💰 Касса и игровой счёт</div>' +
      '<div style="display:flex;gap:8px;margin-bottom:12px">' +
        '<button class="btn '+(st.cur==='DEMO'?'btn-gold':'btn-sub')+'" style="flex:1;padding:10px" id="w-c-demo">DEMO: '+Math.floor(st.demo)+'</button>' +
        '<button class="btn '+(st.cur==='USDT'?'btn-gold':'btn-sub')+'" style="flex:1;padding:10px" id="w-c-usdt">USDT: '+st.usdt.toFixed(2)+'</button>' +
      '</div>' +
      '<div style="font-size:12px;color:#94a3b8;margin-bottom:8px">Пополнение и вывод (тестовый шлюз платформы):</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">' +
        '<button class="btn btn-sub" style="padding:10px" id="w-add-demo">+100 DEMO</button>' +
        '<button class="btn btn-sub" style="padding:10px" id="w-add-usdt">+50 USDT</button>' +
      '</div>' +
      '<button class="btn btn-gold" style="width:100%;padding:11px" id="w-close">Готово</button>'
    );
    document.getElementById('w-c-demo').onclick = function(){ st.cur='DEMO'; save(); showWallet(); renderHome(); };
    document.getElementById('w-c-usdt').onclick = function(){ st.cur='USDT'; save(); showWallet(); renderHome(); };
    document.getElementById('w-add-demo').onclick = function(){ st.demo += 100; save(); showWallet(); renderHome(); };
    document.getElementById('w-add-usdt').onclick = function(){ st.usdt += 50; save(); showWallet(); renderHome(); };
    document.getElementById('w-close').onclick = closeModal;
  }

  /* --- ИИ ПОДДЕРЖКА 24/7 --- */
  function showAI(){
    openModal(
      '<div style="font-weight:900;font-size:16px;color:#fbbf24;margin-bottom:8px">🤖 Echelon AI Поддержка 24/7</div>' +
      '<div id="ai-chat" style="background:#090d16;border:1px solid #1e293b;border-radius:12px;padding:10px;height:180px;overflow-y:auto;font-size:13px;margin-bottom:8px">' +
        '<div style="color:#cbd5e1">Здравствуйте! Подскажу по правилам шашек/шахмат FIDE, расчёту PvP-ставок, рейтингам ELO и клубам.</div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px">' +
