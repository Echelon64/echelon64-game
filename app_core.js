(function(){
  var K = 'ech64_v3';
  var st = {
    name:'Игрок', flag:'🇷🇺', lang:'RU', cur:'DEMO', demo:100, usdt:0, bet:25,
    disc:'rus', tc:'15с/ход', snd:true, elo:{all:1163,int:1150,rus:1180,chs:1160},
    wins:0, cups:0, dup:0,
    eq:{checker:'std', crown:'cr1', avatar:'av1'},
    own:{checker:'|std|', crown:'|cr1|', avatar:'|av1|'},
    customAv:'', clubId:'c1'
  };
  try{ var s = JSON.parse(localStorage.getItem(K)); if(s && s.name) st = Object.assign(st, s); }catch(e){}
  function save(){ try{ localStorage.setItem(K, JSON.stringify(st)); }catch(e){} updHdr(); }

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
  function sfxJingle(){
    setTimeout(function(){ tone(392,0.3,'triangle',0.08); }, 0);
    setTimeout(function(){ tone(494,0.3,'triangle',0.08); }, 110);
    setTimeout(function(){ tone(587,0.3,'triangle',0.08); }, 220);
    setTimeout(function(){ tone(784,0.45,'triangle',0.09); }, 330);
  }
  function sfxMove(){ tone(220, 0.08, 'triangle', 0.12); setTimeout(function(){ tone(145, 0.06, 'sine', 0.09); }, 35); }
  function sfxWin(){
    setTimeout(function(){ tone(523,0.3,'triangle',0.09); }, 0);
    setTimeout(function(){ tone(659,0.3,'triangle',0.09); }, 100);
    setTimeout(function(){ tone(784,0.3,'triangle',0.09); }, 200);
    setTimeout(function(){ tone(1046,0.5,'triangle',0.1); }, 300);
  }
  function startBGM(){
    if(bgmInt) return;
    var step = 0;
    bgmInt = setInterval(function(){
      var gs = document.getElementById('scr-game');
      if(!st.snd || (gs && !gs.classList.contains('hide'))) return;
      var f = step % 4 === 0 ? 261 : (step % 4 === 1 ? 329 : (step % 4 === 2 ? 392 : 329));
      tone(f, 0.4, 'sine', 0.02); step++;
    }, 650);
  }

  function showSplash(){
    var sp = document.getElementById('splash');
    if(!sp) return;
    sp.style.cssText = 'position:fixed;inset:0;z-index:999;background:radial-gradient(circle at 50% 35%,#1e3a8a,#090d16 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center';
    sp.innerHTML =
      '<div style="position:absolute;top:14px;left:14px;background:rgba(0,0,0,.45);border:1px solid #334155;padding:4px 10px;border-radius:8px;font-size:11px;font-weight:800;color:#94a3b8">V 3.0 PRO</div>' +
      '<div style="font-size:56px;margin-bottom:8px">♟️👑</div>' +
      '<div style="font-size:32px;font-weight:900;letter-spacing:1px;color:#fbbf24">ECHELON 64</div>' +
      '<div style="background:linear-gradient(90deg,#059669,#10b981);color:#fff;font-weight:900;font-size:13px;padding:4px 18px;border-radius:20px;margin:6px 0 34px;letter-spacing:2px">PVP ARENA</div>' +
      '<div style="width:100%;max-width:290px;background:#0f172a;border:2px solid #f59e0b;border-radius:14px;padding:4px;margin-bottom:10px">' +
        '<div id="sp-bar" style="height:16px;width:15%;border-radius:9px;background:linear-gradient(90deg,#f59e0b,#fde047);transition:width .2s"></div>' +
      '</div>' +
      '<div id="sp-txt" style="font-size:12px;font-weight:800;color:#fbbf24;letter-spacing:1.5px">LOADING... 15%</div>';
    var p = 15;
    var iv = setInterval(function(){
      p += 25;
      if(p >= 100){
        clearInterval(iv);
        var b = document.getElementById('sp-bar'), t = document.getElementById('sp-txt');
        if(b) b.style.width = '100%';
        if(t) t.textContent = 'READY 100%';
        setTimeout(function(){ sp.style.display = 'none'; sfxJingle(); startBGM(); }, 250);
      } else {
        var b2 = document.getElementById('sp-bar'), t2 = document.getElementById('sp-txt');
        if(b2) b2.style.width = p + '%';
        if(t2) t2.textContent = 'LOADING... ' + p + '%';
      }
    }, 160);
  }

  function getCheckerStyle(id){
    if(id==='ru') return {name:'Флаг России',r:3,pts:300,bg:'linear-gradient(180deg,#fff 33%,#1d4ed8 33%,#1d4ed8 66%,#dc2626 66%)',dk:'linear-gradient(180deg,#fff 33%,#1d4ed8 33%,#1d4ed8 66%,#dc2626 66%)'};
    if(id==='kz') return {name:'Флаг Казахстана',r:3,pts:300,bg:'radial-gradient(circle,#facc15 24%,#0284c7 26%)',dk:'radial-gradient(circle,#facc15 24%,#0284c7 26%)'};
    if(id==='em') return {name:'Изумруд 4★',r:4,pts:600,bg:'radial-gradient(circle at 30% 30%,#6ee7b7,#047857)',dk:'radial-gradient(circle at 30% 30%,#34d399,#064e3b)'};
    if(id==='rb') return {name:'Рубин 4★',r:4,pts:600,bg:'radial-gradient(circle at 30% 30%,#fda4af,#be123c)',dk:'radial-gradient(circle at 30% 30%,#fb7185,#881337)'};
    if(id==='dm') return {name:'Бриллиант 5★',r:5,pts:2500,bg:'conic-gradient(#fef08a,#38bdf8,#f472b6,#fde047)',dk:'conic-gradient(#38bdf8,#818cf8,#f59e0b,#38bdf8)'};
    return {name:'Классика 3D',r:1,pts:50,bg:'radial-gradient(circle at 30% 30%,#fff,#cbd5e1)',dk:'radial-gradient(circle at 30% 30%,#475569,#0f172a)'};
  }
  function getCrownIco(id){ return id==='cr2'?'⚜️':(id==='cr3'?'🔱':(id==='cr4'?'🐉':(id==='cr5'?'💎':'👑'))); }
  function getAvIco(id){ return id==='av2'?'👒':(id==='av3'?'🕶️':(id==='av4'?'🧐':(id==='av5'?'👳‍♂️':'🎩'))); }
  function getAvHTML(sz){
    if(st.customAv) return '<img src="'+st.customAv+'" style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;object-fit:cover;border:2px solid #fbbf24">';
    return '<div style="width:'+sz+'px;height:'+sz+'px;border-radius:50%;background:linear-gradient(135deg,#1e293b,#0f172a);border:2px solid #fbbf24;display:flex;align-items:center;justify-content:center;font-size:'+Math.floor(sz*0.52)+'px">'+getAvIco(st.eq.avatar)+'</div>';
  }
  function updHdr(){
    var e = document.getElementById('hdr-elo'), b = document.getElementById('hdr-bal'), s = document.getElementById('btn-snd');
    if(e) e.textContent = st.elo.all + ' ELO';
    if(b) b.textContent = st.cur === 'USDT' ? (st.usdt.toFixed(2)+' USDT') : (Math.floor(st.demo)+' DEMO');
    if(s) s.textContent = st.snd ? '🔊' : '🔇';
  }
  function openModal(html){
    var m = document.getElementById('modal-root');
    m.innerHTML = '<div class="mod-box">' + html + '</div>';
    m.classList.remove('hide');
    m.onclick = function(e){ if(e.target === m) closeModal(); };
  }
  function closeModal(){ document.getElementById('modal-root').classList.add('hide'); }
function showWallet(){
    openModal(
      '<div style="font-weight:900;font-size:17px;color:#fbbf24;margin-bottom:10px">💰 Касса и игровой счёт</div>' +
      '<div style="display:flex;gap:8px;margin-bottom:12px">' +
        '<button class="btn '+(st.cur==='DEMO'?'btn-gold':'btn-sub')+'" style="flex:1;padding:10px" id="w-demo">DEMO: '+Math.floor(st.demo)+'</button>' +
        '<button class="btn '+(st.cur==='USDT'?'btn-gold':'btn-sub')+'" style="flex:1;padding:10px" id="w-usdt">USDT: '+st.usdt.toFixed(2)+'</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px">' +
        '<button class="btn btn-sub" style="padding:10px" id="w-add-d">+100 DEMO</button>' +
        '<button class="btn btn-sub" style="padding:10px" id="w-add-u">+50 USDT</button>' +
      '</div>' +
      '<button class="btn btn-gold" style="width:100%;padding:11px" id="w-ok">Готово</button>'
    );
    document.getElementById('w-demo').onclick = function(){ st.cur='DEMO'; save(); showWallet(); renderHome(); };
    document.getElementById('w-usdt').onclick = function(){ st.cur='USDT'; save(); showWallet(); renderHome(); };
    document.getElementById('w-add-d').onclick = function(){ st.demo += 100; save(); showWallet(); renderHome(); };
    document.getElementById('w-add-u').onclick = function(){ st.usdt += 50; save(); showWallet(); renderHome(); };
    document.getElementById('w-ok').onclick = closeModal;
  }

  function showAI(){
    openModal(
      '<div style="font-weight:900;font-size:16px;color:#fbbf24;margin-bottom:8px">🤖 Echelon AI Поддержка 24/7</div>' +
      '<div id="ai-chat" style="background:#090d16;border:1px solid #1e293b;border-radius:12px;padding:10px;height:160px;overflow-y:auto;font-size:13px;margin-bottom:8px">' +
        '<div style="color:#cbd5e1">Здравствуйте! Подскажу по правилам шашек/шахмат FIDE, ставкам PvP и турнирам Echelon 64.</div>' +
      '</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:8px">' +
        '<button class="pill ai-q">Правила шашек</button>' +
        '<button class="pill ai-q">Правила шахмат</button>' +
        '<button class="pill ai-q">Комиссия PvP 5%</button>' +
        '<button class="pill ai-q">Как выбить 5★ скин?</button>' +
      '</div>' +
      '<div style="display:flex;gap:6px;margin-bottom:8px">' +
        '<input id="ai-inp" placeholder="Задайте вопрос..." style="flex:1;background:#0f172a;border:1px solid #334155;border-radius:10px;padding:9px;color:#fff">' +
        '<button class="btn btn-gold" style="padding:0 14px" id="ai-send">→</button>' +
      '</div>' +
      '<button class="btn btn-sub" style="width:100%;padding:9px" id="ai-x">Закрыть</button>'
    );
    function ask(q){
      if(!q) return;
      var box = document.getElementById('ai-chat');
      var uid = 'ai_' + Date.now();
      box.innerHTML += '<div style="margin-top:6px;color:#fbbf24"><b>Вы:</b> '+q+'</div>' +
        '<div id="'+uid+'" style="margin-top:4px;color:#94a3b8"><b>AI:</b> ⏳ Думаю над ответом...</div>';
      box.scrollTop = box.scrollHeight;

      var sys = 'Ты — официальный ИИ-помощник и эксперт-гроссмейстер игровой PvP-платформы ECHELON 64 (шашки русские, международные, поддавки и шахматы FIDE на ставки DEMO и USDT, комиссия платформы 5%, есть Альбом скинов и крутки, Клубы, Задачи +25 DEMO, Друзья +50 DEMO). Отвечай кратко, дружелюбно, точно и по делу на русском языке (2-4 предложения) на любой игровой вопрос пользователя.';
      fetch('https://pollinations.ai' + encodeURIComponent(q) + '?system=' + encodeURIComponent(sys))
        .then(function(r){ return r.text(); })
        .then(function(ans){
          var el = document.getElementById(uid);
          if(el){ el.style.color = '#e2e8f0'; el.innerHTML = '<b>AI:</b> ' + (ans || '').trim(); box.scrollTop = box.scrollHeight; }
        })
        .catch(function(){
          var el = document.getElementById(uid);
          if(el){ el.style.color = '#e2e8f0'; el.innerHTML = '<b>AI:</b> В Echelon 64 доступны 4 дисциплины (Международные и Русские шашки, Поддавки, Шахматы FIDE) в режиме PvP на DEMO и USDT с комиссией 5%. Уточните ваш вопрос!'; }
        });
    }
    document.querySelectorAll('.ai-q').forEach(function(b){ b.onclick = function(){ ask(b.textContent); }; });
    document.getElementById('ai-send').onclick = function(){ var i=document.getElementById('ai-inp'); ask(i.value.trim()); i.value=''; };
    document.getElementById('ai-inp').onkeydown = function(e){ if(e.key==='Enter'){ var i=document.getElementById('ai-inp'); ask(i.value.trim()); i.value=''; } };
    document.getElementById('ai-x').onclick = closeModal;

  function renderHome(){
    var win = (st.bet * 2 * 0.95).toFixed(st.cur === 'USDT' ? 2 : 0);
    function dBtn(id, t, s){
      var on = st.disc === id;
      return '<button class="btn" data-d="'+id+'" style="text-align:left;padding:10px;background:'+(on?'rgba(245,158,11,.15)':'#0f172a')+';border:1.5px solid '+(on?'#f59e0b':'#1e293b')+';color:#fff">' +
        '<div style="font-weight:800;font-size:13px">'+t+'</div><div style="font-size:11px;color:#94a3b8;margin-top:2px">'+s+'</div></button>';
    }
    function bBtn(b){
      var on = st.bet === b;
      return '<button class="btn" data-b="'+b+'" style="padding:8px;background:'+(on?'rgba(245,158,11,.18)':'#0f172a')+';border:1px solid '+(on?'#f59e0b':'#334155')+';color:#fff">'+b+' '+st.cur+'</button>';
    }
    function tBtn(t){
      var on = st.tc === t;
      return '<button class="btn" data-tc="'+t+'" style="flex:1;padding:8px;font-size:12px;background:'+(on?'rgba(245,158,11,.18)':'#0f172a')+';border:1px solid '+(on?'#f59e0b':'#334155')+';color:#fff">⏱ '+t+'</button>';
    }
    document.getElementById('scr-home').innerHTML =
      '<div class="card" style="display:flex;align-items:center;justify-content:space-between">' +
        '<div style="display:flex;align-items:center;gap:10px">' + getAvHTML(46) +
          '<div><div style="font-weight:800;font-size:15px">'+st.flag+' '+st.name+'</div>' +
          '<div style="font-size:12px;color:#94a3b8">Побед: '+st.wins+' • Кубков: '+st.cups+'</div></div>' +
        '</div>' +
        '<button class="btn btn-sub" style="padding:8px 12px;font-size:12px;color:#fbbf24;border-color:#f59e0b" id="h-wal">💰 Касса</button>' +
      '</div>' +
      '<div class="card">' +
        '<div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:8px">1. ВЫБЕРИТЕ ДИСЦИПЛИНУ</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">' +
          dBtn('int','🌐 Международные','Летающая дамка') + dBtn('rus','🇷🇺 Русские шашки','Бой назад + дамка') +
          dBtn('giv','🔄 Поддавки','Отдай все шашки') + dBtn('chs','♟️ Шахматы FIDE','Полные правила') +
        '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:8px">2. СТАВКА И ФОРМАТ PVP С ЧЕЛОВЕКОМ</div>' +
        '<div style="display:flex;gap:8px;margin-bottom:8px">' +
          '<button class="btn '+(st.cur==='DEMO'?'btn-gold':'btn-sub')+'" style="flex:1;padding:9px" id="h-demo">DEMO ('+Math.floor(st.demo)+')</button>' +
          '<button class="btn '+(st.cur==='USDT'?'btn-gold':'btn-sub')+'" style="flex:1;padding:9px" id="h-usdt">USDT ('+st.usdt.toFixed(2)+')</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px">' +
          bBtn(10) + bBtn(25) + bBtn(50) + bBtn(100) + bBtn(250) + bBtn(500) +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;background:#090d16;padding:8px 10px;border-radius:10px;font-size:12px;margin-bottom:8px">' +
          '<span style="color:#94a3b8">Банк (комиссия 5%):</span><b style="color:#10b981">Выигрыш: '+win+' '+st.cur+'</b>' +
        '</div>' +
        '<div style="display:flex;gap:6px;margin-bottom:10px">' +
          tBtn('15с/ход') + tBtn('30с/ход') + tBtn('3 мин') +
        '</div>' +
        '<div style="display:flex;gap:8px">' +
          '<button class="btn btn-gold" style="flex:2;padding:13px;font-size:14px" id="h-play">⚔️ НАЙТИ СОПЕРНИКА</button>' +
          '<button class="btn btn-sub" style="flex:1;padding:13px;font-size:12px" id="h-priv">🔗 Стол</button>' +
        '</div>' +
      '</div>';

    document.getElementById('h-wal').onclick = showWallet;
    document.querySelectorAll('[data-d]').forEach(function(b){ b.onclick = function(){ st.disc=b.dataset.d; save(); renderHome(); }; });
    document.getElementById('h-demo').onclick = function(){ st.cur='DEMO'; save(); renderHome(); };
    document.getElementById('h-usdt').onclick = function(){ st.cur='USDT'; save(); renderHome(); };
    document.querySelectorAll('[data-b]').forEach(function(b){ b.onclick = function(){ st.bet=Number(b.dataset.b); save(); renderHome(); }; });
    document.querySelectorAll('[data-tc]').forEach(function(b){ b.onclick = function(){ st.tc=b.dataset.tc; save(); renderHome(); }; });
    document.getElementById('h-priv').onclick = function(){
      var u = location.origin + location.pathname + '?table=' + Math.floor(1000+Math.random()*9000);
      if(navigator.share) navigator.share({title:'Echelon 64 PvP', text:'Вызов на ставку '+st.bet+' '+st.cur, url:u}).catch(function(){});
      else alert('Ссылка на приватный стол:\n' + u);
    };
    document.getElementById('h-play').onclick = startMatch;
  }
  function renderPuz(){
    document.getElementById('scr-puz').innerHTML =
      '<div class="card"><div style="font-weight:800;color:#fbbf24;margin-bottom:4px">🧩 Академия тактики (+25 DEMO)</div>' +
      '<div style="font-size:13px;color:#cbd5e1;margin-bottom:10px">Ударный ход Белых: нажмите на белую шашку c3 (6 ряд, 3 клетка), затем на поле e5 (4 ряд, 5 клетка)!</div>' +
      '<div id="pz-grid" style="display:grid;grid-template-columns:repeat(8,1fr);aspect-ratio:1/1;border:2px solid #f59e0b;border-radius:10px;overflow:hidden;margin-bottom:10px"></div>' +
      '<button class="btn btn-gold" style="width:100%;padding:10px" id="pz-hint">💡 Подсветить ударный ход</button></div>';
    var selP = false;
    function drawPz(hint){
      var g = document.getElementById('pz-grid'); g.innerHTML = '';
      for(var r=0;r<8;r++) for(var c=0;c<8;c++){
        var sq = document.createElement('div'), dk = (r+c)%2===1;
        var isW = (r===5 && c===2) || (r===6 && c===1), isB = (r===4 && c===3) || (r===2 && c===5);
        var isH = hint && ((r===5 && c===2) || (r===3 && c===4));
        sq.style.cssText = 'display:flex;align-items:center;justify-content:center;background:'+(isH?'#10b981':(dk?'#1e3a8a':'#dbeafe'));
        if(isW || isB) sq.innerHTML = '<div style="width:74%;height:74%;border-radius:50%;background:'+(isW?'#fff':'#0f172a')+';border:2px solid #f59e0b;box-shadow:0 3px 5px rgba(0,0,0,.5)"></div>';
        (function(rr,cc){ sq.onclick = function(){ if(rr===5 && cc===2){ selP=true; sfxMove(); } else if(selP && rr===3 && cc===4){ st.demo += 25; save(); sfxWin(); alert('🎉 Верно! Начислено +25 DEMO!'); renderPuz(); } }; })(r,c);
        g.appendChild(sq);
      }
    }
    drawPz(false);
    document.getElementById('pz-hint').onclick = function(){ drawPz(true); };
  }

  var albTab = 'checker';
  function renderSkins(){
    var ch = getCheckerStyle(st.eq.checker), cr = getCrownIco(st.eq.crown), mini = '';
    for(var i=0;i<16;i++){
      var r=Math.floor(i/4), c=i%4, dk=(r+c)%2===1, pc='';
      if(dk && r===0) pc = '<div style="width:74%;height:74%;border-radius:50%;background:'+ch.dk+';border:2px solid #f59e0b;display:flex;align-items:center;justify-content:center;font-size:13px">'+cr+'</div>';
      if(dk && r===3) pc = '<div style="width:74%;height:74%;border-radius:50%;background:'+ch.bg+';border:2px solid #f59e0b;display:flex;align-items:center;justify-content:center;font-size:13px">'+cr+'</div>';
      mini += '<div style="display:flex;align-items:center;justify-content:center;background:'+(dk?'#1e3a8a':'#dbeafe')+'">'+pc+'</div>';
    }
    function cardItem(cat, id, name, r, pts, vis){
      var has = st.own[cat].indexOf('|'+id+'|') !== -1, eq = st.eq[cat] === id;
      return '<div class="card" style="text-align:center;margin:0;border-color:'+(eq?'#fbbf24':'#1f2937')+'">' +
        '<div style="font-size:11px;color:#fbbf24;margin-bottom:4px">'+'★'.repeat(r)+' • '+pts+' очк.</div>' + vis +
        '<div style="font-weight:800;font-size:12px;margin-bottom:6px">'+name+'</div>' +
        '<button class="btn '+(eq?'btn-gold':'btn-sub')+'" style="width:100%;padding:7px;font-size:11px" data-eq="'+id+'">'+(eq?'Надето':(has?'Надеть':'Выбить в паке'))+'</button></div>';
    }
    var grid = '';
    if(albTab==='checker'){
      grid = cardItem('checker','std','Классика 3D',1,50,'<div style="width:40px;height:40px;border-radius:50%;margin:0 auto 6px;background:'+getCheckerStyle('std').bg+';border:2px solid #f59e0b"></div>') +
        cardItem('checker','ru','Флаг России',3,300,'<div style="width:40px;height:40px;border-radius:50%;margin:0 auto 6px;background:'+getCheckerStyle('ru').bg+';border:2px solid #f59e0b"></div>') +
        cardItem('checker','kz','Флаг Казахстана',3,300,'<div style="width:40px;height:40px;border-radius:50%;margin:0 auto 6px;background:'+getCheckerStyle('kz').bg+';border:2px solid #f59e0b"></div>') +
        cardItem('checker','em','Изумруд 4★',4,600,'<div style="width:40px;height:40px;border-radius:50%;margin:0 auto 6px;background:'+getCheckerStyle('em').bg+';border:2px solid #f59e0b"></div>') +
        cardItem('checker','rb','Рубин 4★',4,600,'<div style="width:40px;height:40px;border-radius:50%;margin:0 auto 6px;background:'+getCheckerStyle('rb').bg+';border:2px solid #f59e0b"></div>') +
        cardItem('checker','dm','Бриллиант 5★',5,2500,'<div style="width:40px;height:40px;border-radius:50%;margin:0 auto 6px;background:'+getCheckerStyle('dm').bg+';border:2px solid #f59e0b"></div>');
    } else if(albTab==='crown'){
      grid = cardItem('crown','cr1','Золотая Корона',1,50,'<div style="font-size:32px;margin-bottom:4px">👑</div>') +
        cardItem('crown','cr2','Серебряный Венец',2,150,'<div style="font-size:32px;margin-bottom:4px">⚜️</div>') +
        cardItem('crown','cr3','Императорская 3★',3,300,'<div style="font-size:32px;margin-bottom:4px">🔱</div>') +
        cardItem('crown','cr4','Драконий Венец 4★',4,600,'<div style="font-size:32px;margin-bottom:4px">🐉</div>') +
        cardItem('crown','cr5','Абсолют Монарх 5★',5,2500,'<div style="font-size:32px;margin-bottom:4px">💎</div>');
    } else {
      grid = cardItem('avatar','av1','Гроссмейстер',1,50,'<div style="font-size:32px;margin-bottom:4px">🎩</div>') +
        cardItem('avatar','av2','Леди Арены',2,150,'<div style="font-size:32px;margin-bottom:4px">👒</div>') +
        cardItem('avatar','av3','Кибер-Стратег',3,300,'<div style="font-size:32px;margin-bottom:4px">🕶️</div>') +
        cardItem('avatar','av4','Маэстро',4,600,'<div style="font-size:32px;margin-bottom:4px">🧐</div>') +
        cardItem('avatar','av5','Шейх Арены 5★',5,2500,'<div style="font-size:32px;margin-bottom:4px">👳‍♂️</div>');
    }
    document.getElementById('scr-skins').innerHTML =
      '<div class="card" style="background:linear-gradient(135deg,#1e1b4b,#111827);border-color:#f59e0b"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><div style="font-weight:900;color:#fbbf24">🎰 ЦЕНТР ВИЗУАЛИЗАЦИИ</div><div style="font-size:11px;color:#94a3b8">Дубликаты: <b style="color:#fff">'+st.dup+'/250</b></div></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button class="btn btn-sub" style="padding:10px;font-size:12px" id="spin-1">✨ 1 Эффект (60 DEMO)</button><button class="btn btn-gold" style="padding:10px;font-size:12px" id="spin-10">🔥 10 Эффектов (500 DEMO)</button></div></div>' +
      '<div class="card"><div style="font-size:11px;font-weight:800;color:#94a3b8;margin-bottom:6px;text-align:center">ПРИМЕРКА НА 3D-ДОСКЕ</div><div style="display:grid;grid-template-columns:repeat(4,1fr);width:160px;height:160px;margin:0 auto;border:2px solid #f59e0b;border-radius:10px;overflow:hidden">'+mini+'</div></div>' +
      '<div style="display:flex;gap:6px;margin-bottom:10px"><button class="btn '+(albTab==='checker'?'btn-gold':'btn-sub')+'" style="flex:1;padding:9px;font-size:12px" data-at="checker">⚪ Шашки</button><button class="btn '+(albTab==='crown'?'btn-gold':'btn-sub')+'" style="flex:1;padding:9px;font-size:12px" data-at="crown">👑 Дамки</button><button class="btn '+(albTab==='avatar'?'btn-gold':'btn-sub')+'" style="flex:1;padding:9px;font-size:12px" data-at="avatar">🎭 Аватары</button></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+grid+'</div>';
    document.querySelectorAll('[data-at]').forEach(function(b){ b.onclick = function(){ albTab=b.dataset.at; renderSkins(); }; });
    document.querySelectorAll('[data-eq]').forEach(function(b){ b.onclick = function(){ var id = b.dataset.eq; if(st.own[albTab].indexOf('|'+id+'|') !== -1){ st.eq[albTab]=id; if(albTab==='avatar') st.customAv=''; save(); sfxMove(); renderSkins(); } else alert('Этот скин выбивается в Центре визуализации сверху!'); }; });
    function doSpin(cnt, cost){
      if(st.demo < cost){ alert('Недостаточно DEMO!'); return; }
      st.demo -= cost; var log = '';
      for(var i=0;i<cnt;i++){
        var r = Math.random(), cat = r<0.34?'checker':(r<0.67?'crown':'avatar');
        var id = cat==='checker'?(Math.random()<0.5?'ru':'dm'):(cat==='crown'?(Math.random()<0.5?'cr3':'cr5'):(Math.random()<0.5?'av3':'av5'));
        if(st.own[cat].indexOf('|'+id+'|') === -1){ st.own[cat] += id + '|'; log += '🆕 Открыт редкий скин ('+id.toUpperCase()+')!<br>'; } else { st.dup += 45; log += '♻️ Дубликат (+45 очк.)<br>'; }
      }
      if(st.dup >= 250){ st.dup -= 250; st.own.checker += 'em|'; log = '🎁 ГАРАНТ 250/250: Изумруд 4★!<br>' + log; }
      save(); sfxWin(); renderSkins();
      openModal('<div style="font-weight:900;color:#fbbf24;font-size:16px;margin-bottom:8px">🎉 Результат крутки</div><div style="font-size:13px;line-height:1.6;margin-bottom:12px">'+log+'</div><button class="btn btn-gold" style="width:100%;padding:10px" id="sp-ok">Забрать в Альбом</button>');
      document.getElementById('sp-ok').onclick = closeModal;
    }
    document.getElementById('spin-1').onclick = function(){ doSpin(1, 60); };
    document.getElementById('spin-10').onclick = function(){ doSpin(10, 500); };
  }
  function renderClubs(){
    function cRow(idx, id, tag, name, elo, mem){ var on = st.clubId === id; return '<div style="background:#090d16;border:1px solid '+(on?'#fbbf24':'#1e293b')+';border-radius:12px;padding:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center"><div><div style="font-weight:800;font-size:13px">#'+idx+' ['+tag+'] '+name+'</div><div style="font-size:11px;color:#94a3b8">ELO: '+elo+' • Участников: '+mem+'</div></div><button class="btn '+(on?'btn-gold':'btn-sub')+'" style="padding:7px 10px;font-size:11px" data-join="'+id+'">'+(on?'Ваш клуб':'Вступить')+'</button></div>'; }
    document.getElementById('scr-clubs').innerHTML = '<div class="card"><div style="font-weight:900;color:#fbbf24;margin-bottom:8px">🛡️ Клубы и рейтинг Echelon 64</div>' + cRow(1,'c1','ECH','Echelon Masters',1840,24) + cRow(2,'c2','KING','Королевский Гамбит',1690,18) + cRow(3,'c3','RUS','Русская Школа',1580,31) + '</div>';
    document.querySelectorAll('[data-join]').forEach(function(b){ b.onclick = function(){ st.clubId=b.dataset.join; save(); sfxMove(); renderClubs(); }; });
  }

  function renderFrd(){
    document.getElementById('scr-frd').innerHTML = '<div class="card"><div style="font-weight:900;color:#fbbf24;margin-bottom:6px">🔗 Пригласить друга</div><div style="font-size:12px;color:#94a3b8;margin-bottom:8px">Отправьте ссылку другу. Бонус +50 DEMO зачисляется после его входа по ссылке!</div><button class="btn btn-gold" style="width:100%;padding:11px" id="fr-share">📤 Поделиться ссылкой-приглашением</button></div><div class="card"><div style="font-weight:800;margin-bottom:8px">👥 Список друзей</div><div style="display:flex;justify-content:space-between;align-items:center;background:#090d16;padding:10px;border-radius:10px"><div><b>🇰🇿 Артур М.</b><div style="font-size:11px;color:#94a3b8">ELO: 1290 • 340 DEMO</div></div><button class="btn btn-sub" style="padding:7px 10px;font-size:11px" onclick="alert(\'Вызов на PvP-матч отправлен!\')">⚔️ Вызов</button></div></div>';
    document.getElementById('fr-share').onclick = function(){ var link = location.origin + location.pathname + '?ref=' + encodeURIComponent(st.name); if(navigator.share) navigator.share({title:'Echelon 64', text:'Играй со мной на Echelon 64!', url:link}).catch(function(){}); else alert('Ваша ссылка:\n' + link); };
  }

  function renderProf(){
    function lgBtn(l){ return '<button class="btn '+(st.lang===l?'btn-gold':'btn-sub')+'" style="flex:1;padding:7px;font-size:11px" data-lg="'+l+'">'+l+'</button>'; }
    document.getElementById('scr-prof').innerHTML = '<div class="card" style="text-align:center"><div style="display:flex;justify-content:center;margin-bottom:8px">' + getAvHTML(74) + '</div><label class="btn btn-sub" style="display:inline-block;padding:8px 14px;font-size:12px;margin-bottom:10px">📷 Загрузить фото из галереи<input type="file" accept="image/*" id="pr-file" class="hide"></label><input id="pr-name" value="'+st.name+'" style="width:100%;background:#090d16;border:1px solid #334155;border-radius:10px;padding:10px;color:#fff;margin-bottom:8px;font-weight:700"><select id="pr-cnt" style="width:100%;background:#090d16;border:1px solid #334155;border-radius:10px;padding:10px;color:#fff;margin-bottom:8px"><option value="🇷🇺">🇷🇺 Россия</option><option value="🇰🇿">🇰🇿 Казахстан</option><option value="🇧🇾">🇧🇾 Беларусь</option><option value="🇺🇿">🇺🇿 Узбекистан</option><option value="🇹🇷">🇹🇷 Турция</option><option value="🇩🇪">🇩🇪 Германия</option><option value="🇺🇸">🇺🇸 США</option></select><div style="display:flex;gap:5px;margin-bottom:10px">' + lgBtn('RU')+lgBtn('EN')+lgBtn('ES')+lgBtn('DE')+lgBtn('TR')+lgBtn('KZ') + '</div><button class="btn btn-gold" style="width:100%;padding:11px" id="pr-save">Сохранить профиль</button></div><div class="card"><div style="font-size:12px;font-weight:800;color:#94a3b8;margin-bottom:8px">ВАШИ РЕЙТИНГИ ПО КАТЕГОРИЯМ</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px"><div style="background:#090d16;padding:8px;border-radius:10px">🏆 Общий: <b>'+st.elo.all+'</b></div><div style="background:#090d16;padding:8px;border-radius:10px">🌐 Междунар.: <b>'+st.elo.int+'</b></div><div style="background:#090d16;padding:8px;border-radius:10px">🇷🇺 Русские: <b>'+st.elo.rus+'</b></div><div style="background:#090d16;padding:8px;border-radius:10px">♟️ Шахматы: <b>'+st.elo.chs+'</b></div></div></div>';
    document.getElementById('pr-cnt').value = st.flag;
    document.getElementById('pr-file').onchange = function(e){ var f = e.target.files && e.target.files; if(!f) return; var r = new FileReader(); r.onload = function(ev){ st.customAv = ev.target.result; save(); renderProf(); }; r.readAsDataURL(f); };
    document.querySelectorAll('[data-lg]').forEach(function(b){ b.onclick = function(){ st.lang=b.dataset.lg; save(); renderProf(); }; });
    document.getElementById('pr-save').onclick = function(){ st.name = document.getElementById('pr-name').value.trim() || 'Игрок'; st.flag = document.getElementById('pr-cnt').value; save(); sfxMove(); alert('✅ Профиль сохранён!'); };
  }

  var board = {}, selR = -1, selC = -1, turn = 'w', tmr = null, sec = 15, CH_ICO = {wK:'♔',wQ:'♕',wR:'♖',wB:'♗',wN:'♘',wP:'♙',bK:'♚',bQ:'♛',bR:'♜',bB:'♝',bN:'♞',bP:'♟'};
  function startMatch(){
    if(st.cur==='DEMO' && st.demo<st.bet){ alert('Недостаточно DEMO!'); return; }
    if(st.cur==='USDT' && st.usdt<st.bet){ alert('Пополните USDT в Кассе!'); return; }
    if(st.cur==='DEMO') st.demo -= st.bet; else st.usdt -= st.bet;
    save();
    document.querySelectorAll('.scr').forEach(function(s){ s.classList.add('hide'); });
    document.getElementById('scr-game').classList.remove('hide');
    board = {};
    for(var r=0;r<8;r++) for(var c=0;c<8;c++){
      var k = r+'_'+c;
      if(st.disc === 'chs'){ var bk = c===0||c===7?'R':(c===1||c===6?'N':(c===2||c===5?'B':(c===3?'Q':'K'))); board[k] = r===0?'b'+bk:(r===1?'bP':(r===6?'wP':(r===7?'w'+bk:''))); }
      else { board[k] = ((r+c)%2===1 && r<3)?'b':(((r+c)%2===1 && r>4)?'w':''); }
    }
    turn = 'w'; selR = -1; selC = -1;
    document.getElementById('scr-game').innerHTML = '<div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:10px"><div style="font-weight:800;font-size:13px">🌐 Соперник #'+Math.floor(1000+Math.random()*8999)+'</div><div id="g-tmr" style="background:#f59e0b;color:#090d16;font-weight:900;padding:4px 10px;border-radius:10px">00:15</div></div><div id="g-fx" style="text-align:center;height:26px;font-size:20px;font-weight:800;color:#fbbf24"></div><div id="g-brd" style="display:grid;grid-template-columns:repeat(8,1fr);aspect-ratio:1/1;border:3px solid #f59e0b;border-radius:12px;overflow:hidden;margin-bottom:10px"></div><div class="card" style="padding:10px"><div style="display:flex;justify-content:space-between;margin-bottom:6px"><button class="btn btn-sub g-em" style="padding:5px 10px;font-size:16px">🔥</button><button class="btn btn-sub g-em" style="padding:5px 10px;font-size:16px">👑</button><button class="btn btn-sub g-em" style="padding:5px 10px;font-size:16px">👏</button><button class="btn btn-sub g-em" style="padding:5px 10px;font-size:16px">😎</button><button class="btn btn-sub g-em" style="padding:5px 10px;font-size:16px">⚡</button></div><div style="display:flex;gap:5px;margin-bottom:8px"><button class="pill g-tx" style="font-size:11px">Удачи!</button><button class="pill g-tx" style="font-size:11px">Отличный ход!</button><button class="pill g-tx" style="font-size:11px">Реванш?</button></div><button class="btn btn-sub" style="width:100%;padding:9px;color:#f87171" id="g-quit">🏳️ Сдаться и выйти</button></div>';
    document.querySelectorAll('.g-em').forEach(function(b){ b.onclick = function(){ showFx(b.textContent); }; });
    document.querySelectorAll('.g-tx').forEach(function(b){ b.onclick = function(){ showFx('💬 ' + b.textContent); }; });
    document.getElementById('g-quit').onclick = function(){ clearInterval(tmr); goTab('home'); };
    resetTmr(); drawBrd();
  }
  function showFx(t){ var el = document.getElementById('g-fx'); if(!el) return; el.textContent = t; sfxMove(); setTimeout(function(){ if(el) el.textContent = ''; }, 1800); }
  function resetTmr(){ clearInterval(tmr); sec = st.tc === '3 мин' ? 180 : (st.tc === '30с/ход' ? 30 : 15); updTmr(); tmr = setInterval(function(){ sec--; updTmr(); if(sec <= 0){ clearInterval(tmr); endMatch(turn === 'b'); } }, 1000); }
  function updTmr(){ var el = document.getElementById('g-tmr'); if(!el) return; var m = Math.floor(sec/60), s = sec%60; el.textContent = (m<10?'0':'')+m+':'+(s<10?'0':'')+s; }
  function endMatch(win){ clearInterval(tmr); if(win){ var prize = +(st.bet * 2 * 0.95).toFixed(2); if(st.cur==='DEMO') st.demo += prize; else st.usdt += prize; st.wins++; st.elo.all += 14; save(); sfxWin(); alert('🏆 ПОБЕДА! Выигрыш +' + prize + ' ' + st.cur + ' зачислен!'); } else { st.elo.all = Math.max(800, st.elo.all - 10); save(); alert('Партия завершена. Попробуйте реванш!'); } goTab('home'); }
  function drawBrd(){
    var g = document.getElementById('g-brd'); if(!g) return; g.innerHTML = '';
    var ch = getCheckerStyle(st.eq.checker), cr = getCrownIco(st.eq.crown), wN = 0, bN = 0;
    for(var r=0;r<8;r++) for(var c=0;c<8;c++){
      var sq = document.createElement('div'), dk = (r+c)%2===1, isS = (selR===r && selC===c);
      sq.style.cssText = 'display:flex;align-items:center;justify-content:center;background:'+(isS?'#f59e0b':(dk?'#1e3a8a':'#dbeafe'));
      var p = board[r+'_'+c];
      if(p){
        if(p==='w') wN++; else bN++;
        if(st.disc === 'chs') sq.innerHTML = '<span style="font-size:28px;color:'+(p==='w'?'#fff':'#0f172a')+';text-shadow:0 2px 3px rgba(0,0,0,.6)">'+(CH_ICO[p]||'')+'</span>';
else { var isK = p.length > 1; sq.innerHTML = '<div style="width:76%;height:76%;border-radius:50%;background:'+(p==='w'?ch.bg:ch.dk)+';border:2px solid '+(isK?'#fbbf24':'#64748b')+';box-shadow:0 4px 6px rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;font-size:14px">'+(isK?cr:'')+'</div>'; }
      }
      (function(rr,cc){ sq.onclick = function(){ clickCell(rr,cc); }; })(r,c);
      g.appendChild(sq);
    }
    if(wN === 0) endMatch(st.disc === 'giv'); else if(bN === 0) endMatch(st.disc !== 'giv');
  }
  function clickCell(r,c){
    if(turn !== 'w') return; var p = board[r+'_'+c];
    if(p && p==='w'){ selR=r; selC=c; sfxMove(); drawBrd(); return; }
    if(selR < 0) return; var dr = r - selR, dc = c - selC, ok = false;
    if(st.disc === 'chs'){ if(!p || p==='b') ok = true; }
    else { if(!p && Math.abs(dr)===1 && Math.abs(dc)===1 && (dr<0 || board[selR+'_'+selC].length>1)) ok = true; if(!p && Math.abs(dr)===2 && Math.abs(dc)===2){ var mr=(r+selR)/2, mc=(c+selC)/2; if(board[mr+'_'+mc] && board[mr+'_'+mc]==='b'){ board[mr+'_'+mc]=''; ok=true; } } }
    if(ok){ board[r+'_'+c] = board[selR+'_'+selC]; if(st.disc !== 'chs' && r === 0) board[r+'_'+c] = 'wK'; board[selR+'_'+selC] = ''; selR = -1; selC = -1; turn = 'b'; sfxMove(); if(st.tc !== '3 мин') resetTmr(); drawBrd(); setTimeout(botTurn, 650); }
  }
  function botTurn(){
    var done = false;
    for(var r=0;r<8 && !done;r++) for(var c=0;c<8 && !done;c++){
      var p = board[r+'_'+c];
      if(p && p==='b'){
        var targets = st.disc==='chs' ? [[r+1,c],[r+1,c-1],[r+1,c+1]] : [[r+2,c-2],[r+2,c+2],[r+1,c-1],[r+1,c+1]];
        for(var i=0;i<targets.length && !done;i++){
          var nr=targets[i][0], nc=targets[i][1];
          if(nr>=0 && nr<8 && nc>=0 && nc<8 && !board[nr+'_'+nc]){
            if(Math.abs(nr-r)===2 && st.disc!=='chs'){ var mid = board[(r+nr)/2+'_'+(c+nc)/2]; if(mid && mid==='w'){ board[(r+nr)/2+'_'+(c+nc)/2]=''; board[nr+'_'+nc]=p; board[r+'_'+c]=''; done=true; } }
            else if(Math.abs(nr-r)===1 || st.disc==='chs'){ board[nr+'_'+nc]=p; if(st.disc!=='chs' && nr===7) board[nr+'_'+nc]='bK'; board[r+'_'+c]=''; done=true; }
          }
        }
      }
    }
    turn = 'w'; sfxMove(); if(st.tc !== '3 мин') resetTmr(); drawBrd();
  }

  function goTab(t){
    document.querySelectorAll('.scr').forEach(function(s){ s.classList.add('hide'); });
    document.getElementById('scr-'+t).classList.remove('hide');
    document.querySelectorAll('.nav-i').forEach(function(b){ b.classList.toggle('on', b.dataset.tab===t); });
    if(t==='home') renderHome(); else if(t==='puz') renderPuz(); else if(t==='skins') renderSkins(); else if(t==='clubs') renderClubs(); else if(t==='frd') renderFrd(); else if(t==='prof') renderProf();
  }
  document.querySelectorAll('.nav-i').forEach(function(b){ b.onclick = function(){ goTab(b.dataset.tab); }; });
  document.getElementById('btn-ai').onclick = showAI;
  document.getElementById('hdr-bal').onclick = showWallet;
  document.getElementById('btn-snd').onclick = function(){ st.snd = !st.snd; save(); if(st.snd) sfxMove(); };
  updHdr(); goTab('home'); showSplash();
})();
  
