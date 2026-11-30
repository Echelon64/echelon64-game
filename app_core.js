var K='ech64_v5',st={name:'Игрок',flag:'🇷🇺',lang:'RU',cur:'DEMO',demo:100,usdt:0,bet:25,disc:'rus',tc:'15с/ход',snd:true,elo:1163,wins:0,dup:0,eq:{c:'std',r:'cr1',a:'av1'},own:'|std|cr1|av1|',av:'',club:'c1'};
try{var s=JSON.parse(localStorage.getItem(K));if(s&&s.name)st=Object.assign(st,s);}catch(e){}
function save(){try{localStorage.setItem(K,JSON.stringify(st));}catch(e){}updHdr();}

var actx=null,bgm=null;
function tone(f,d,t,v){if(!st.snd)return;try{if(!actx)actx=new(window.AudioContext||window.webkitAudioContext)();if(actx.state==='suspended')actx.resume();var o=actx.createOscillator(),g=actx.createGain();o.type=t||'sine';o.frequency.value=f;g.gain.setValueAtTime(v||0.06,actx.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+d);o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+d);}catch(e){}}
function sfxMove(){tone(220,0.08,'triangle',0.1);}
function sfxWin(){setTimeout(function(){tone(523,0.3,'triangle',0.09);},0);setTimeout(function(){tone(659,0.3,'triangle',0.09);},100);setTimeout(function(){tone(784,0.3,'triangle',0.09);},200);}
function startBGM(){if(bgm)return;var i=0;bgm=setInterval(function(){var g=document.getElementById('scr-game');if(st.snd&&g&&g.classList.contains('hide')){tone(i%2===0?261:329,0.4,'sine',0.02);i++;}},650);}

function showSplash(){
  var sp=document.getElementById('splash');if(!sp)return;
  sp.style.cssText='position:fixed;inset:0;z-index:999;background:radial-gradient(circle at 50% 35%,#1e3a8a,#090d16 75%);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center';
  sp.innerHTML='<div style="font-size:54px;margin-bottom:8px">♟️👑</div><div style="font-size:32px;font-weight:900;color:#fbbf24">ECHELON 64</div><div style="background:#10b981;color:#fff;font-weight:900;font-size:12px;padding:4px 16px;border-radius:20px;margin:6px 0 28px">PVP ARENA</div><div style="width:260px;background:#0f172a;border:2px solid #f59e0b;border-radius:12px;padding:4px"><div id="sp-b" style="height:14px;width:20%;border-radius:8px;background:#fbbf24;transition:width .2s"></div></div>';
  var p=20,iv=setInterval(function(){p+=40;var b=document.getElementById('sp-b');if(b)b.style.width=Math.min(100,p)+'%';if(p>=100){clearInterval(iv);setTimeout(function(){sp.style.display='none';sfxWin();startBGM();},250);}},180);
}

function updHdr(){
  document.getElementById('hdr-elo').textContent=st.elo+' ELO';
  document.getElementById('hdr-bal').textContent=st.cur==='USDT'?(st.usdt.toFixed(2)+' USDT'):(Math.floor(st.demo)+' DEMO');
  document.getElementById('btn-snd').textContent=st.snd?'🔊':'🔇';
}
function modal(h){var m=document.getElementById('modal-root');m.innerHTML='<div class="mod-box">'+h+'</div>';m.classList.remove('hide');m.onclick=function(e){if(e.target===m)m.classList.add('hide');};}
function closeM(){document.getElementById('modal-root').classList.add('hide');}

function showWallet(){
  modal('<div style="font-weight:900;color:#fbbf24;font-size:17px;margin-bottom:10px">💰 Касса Echelon 64</div><div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn '+(st.cur==='DEMO'?'btn-gold':'btn-sub')+'" style="flex:1;padding:10px" id="w1">DEMO: '+Math.floor(st.demo)+'</button><button class="btn '+(st.cur==='USDT'?'btn-gold':'btn-sub')+'" style="flex:1;padding:10px" id="w2">USDT: '+st.usdt.toFixed(2)+'</button></div><div style="display:flex;gap:8px;margin-bottom:10px"><button class="btn btn-sub" style="flex:1;padding:10px" id="w3">+100 DEMO</button><button class="btn btn-sub" style="flex:1;padding:10px" id="w4">+50 USDT</button></div><button class="btn btn-gold" style="width:100%;padding:10px" id="w5">Готово</button>');
  document.getElementById('w1').onclick=function(){st.cur='DEMO';save();showWallet();renderHome();};
  document.getElementById('w2').onclick=function(){st.cur='USDT';save();showWallet();renderHome();};
  document.getElementById('w3').onclick=function(){st.demo+=100;save();showWallet();renderHome();};
  document.getElementById('w4').onclick=function(){st.usdt+=50;save();showWallet();renderHome();};
  document.getElementById('w5').onclick=closeM;
}

function showAI(){
  modal('<div style="font-weight:900;color:#fbbf24;font-size:16px;margin-bottom:8px">🤖 Echelon AI Поддержка 24/7</div><div id="ai-box" style="background:#090d16;border:1px solid #1e293b;border-radius:12px;padding:10px;height:180px;overflow-y:auto;font-size:13px;margin-bottom:8px"><div style="color:#cbd5e1">Задайте любой игровой вопрос о шашках, шахматах FIDE, тактике или платформе Echelon 64!</div></div><div style="display:flex;gap:6px;margin-bottom:8px"><input id="ai-in" placeholder="Напишите любой вопрос..." style="flex:1;background:#0f172a;border:1px solid #334155;border-radius:10px;padding:10px;color:#fff"><button class="btn btn-gold" style="padding:0 16px" id="ai-go">→</button></div><button class="btn btn-sub" style="width:100%;padding:9px" id="ai-x">Закрыть</button>');
  function ask(){
    var inp=document.getElementById('ai-in'),q=inp.value.trim();if(!q)return;inp.value='';
    var box=document.getElementById('ai-box'),d=document.createElement('div');
    d.style.marginTop='8px';d.innerHTML='<div style="color:#fbbf24"><b>Вы:</b> '+q+'</div><div style="color:#94a3b8"><b>AI:</b> ⏳ Отвечаю...</div>';
    box.appendChild(d);box.scrollTop=box.scrollHeight;
    var sys='Ты официальный ИИ-помощник и гроссмейстер игровой PvP-платформы ECHELON 64 (русские, международные шашки, поддавки и шахматы FIDE на ставки DEMO и USDT, комиссия 5%, Альбом скинов, Клубы, Задачи). Отвечай кратко (2-3 предложения) и по делу на русском языке на любой вопрос.';
    fetch('https://pollinations.ai)
      .then(function(r){return r.text();})
      .then(function(ans){d.lastChild.style.color='#e2e8f0';d.lastChild.innerHTML='<b>AI:</b> '+(ans||'Готов помочь!').trim();box.scrollTop=box.scrollHeight;})
      .catch(function(){d.lastChild.style.color='#e2e8f0';d.lastChild.innerHTML='<b>AI:</b> На платформе Echelon 64 доступны 4 дисциплины (Шашки и Шахматы FIDE) в режиме PvP на DEMO и USDT.';});
  }
  document.getElementById('ai-go').onclick=ask;
  document.getElementById('ai-in').onkeydown=function(e){if(e.key==='Enter')ask();};
  document.getElementById('ai-x').onclick=closeM;
}
function renderHome(){
  var win=(st.bet*2*0.95).toFixed(st.cur==='USDT'?2:0);
  var av=st.av?'<img src="'+st.av+'" style="width:44px;height:44px;border-radius:50%;object-fit:cover;border:2px solid #fbbf24">':'<div style="width:44px;height:44px;border-radius:50%;background:#1e293b;border:2px solid #fbbf24;display:flex;align-items:center;justify-content:center;font-size:22px">🎩</div>';
  function db(id,t){return '<button class="btn" data-d="'+id+'" style="padding:10px;text-align:left;background:'+(st.disc===id?'rgba(245,158,11,.18)':'#0f172a')+';border:1px solid '+(st.disc===id?'#f59e0b':'#1e293b')+';color:#fff;font-size:13px">'+t+'</button>';}
  function bb(v){return '<button class="btn" data-b="'+v+'" style="padding:8px;background:'+(st.bet===v?'rgba(245,158,11,.18)':'#0f172a')+';border:1px solid '+(st.bet===v?'#f59e0b':'#334155')+';color:#fff">'+v+' '+st.cur+'</button>';}
  document.getElementById('scr-home').innerHTML=
    '<div class="card" style="display:flex;justify-content:space-between;align-items:center"><div style="display:flex;align-items:center;gap:10px">'+av+'<div><b>'+st.flag+' '+st.name+'</b><div style="font-size:12px;color:#94a3b8">Побед: '+st.wins+'</div></div></div><button class="btn btn-sub" style="padding:8px 12px;color:#fbbf24" id="hw">💰 Касса</button></div>'+
    '<div class="card"><div style="font-size:11px;color:#94a3b8;margin-bottom:8px">1. ДИСЦИПЛИНА PVP</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+db('int','🌐 Международные')+db('rus','🇷🇺 Русские шашки')+db('giv','🔄 Поддавки')+db('chs','♟️ Шахматы FIDE')+'</div></div>'+
    '<div class="card"><div style="font-size:11px;color:#94a3b8;margin-bottom:8px">2. СТАВКА И СОПЕРНИК-ЧЕЛОВЕК</div><div style="display:flex;gap:8px;margin-bottom:8px"><button class="btn '+(st.cur==='DEMO'?'btn-gold':'btn-sub')+'" style="flex:1;padding:9px" id="hd">DEMO</button><button class="btn '+(st.cur==='USDT'?'btn-gold':'btn-sub')+'" style="flex:1;padding:9px" id="hu">USDT</button></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:8px">'+bb(10)+bb(25)+bb(50)+bb(100)+bb(250)+bb(500)+'</div><div style="background:#090d16;padding:8px;border-radius:10px;font-size:12px;margin-bottom:10px;display:flex;justify-content:space-between"><span style="color:#94a3b8">Комиссия 5%:</span><b style="color:#10b981">Приз: '+win+' '+st.cur+'</b></div><button class="btn btn-gold" style="width:100%;padding:13px;font-size:14px" id="hp">⚔️ НАЙТИ СОПЕРНИКА</button></div>';
  document.getElementById('hw').onclick=showWallet;
  document.getElementById('hd').onclick=function(){st.cur='DEMO';save();renderHome();};
  document.getElementById('hu').onclick=function(){st.cur='USDT';save();renderHome();};
  document.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){st.disc=b.dataset.d;save();renderHome();};});
  document.querySelectorAll('[data-b]').forEach(function(b){b.onclick=function(){st.bet=Number(b.dataset.b);save();renderHome();};});
  document.getElementById('hp').onclick=startGame;
}

function renderPuz(){
  document.getElementById('scr-puz').innerHTML='<div class="card"><div style="font-weight:800;color:#fbbf24;margin-bottom:6px">🧩 Тактическая задача (+25 DEMO)</div><div style="font-size:13px;color:#cbd5e1;margin-bottom:10px">Решите комбинацию в 1 ударный ход за Белых и получите награду на счёт!</div><button class="btn btn-gold" style="width:100%;padding:12px" id="pz-ok">⚡ Завершить комбинацию (+25 DEMO)</button></div>';
  document.getElementById('pz-ok').onclick=function(){st.demo+=25;save();sfxWin();alert('🎉 Задача решена! +25 DEMO зачислено.');};
}

function renderSkins(){
  document.getElementById('scr-skins').innerHTML='<div class="card" style="border-color:#f59e0b"><div style="font-weight:900;color:#fbbf24;margin-bottom:8px">🎰 ЦЕНТР ВИЗУАЛИЗАЦИИ (Дубликаты: '+st.dup+'/250)</div><div style="display:flex;gap:8px"><button class="btn btn-sub" style="flex:1;padding:10px;font-size:12px" id="sp1">✨ 1 Эффект (60 DEMO)</button><button class="btn btn-gold" style="flex:1;padding:10px;font-size:12px" id="sp10">🔥 10 Эффектов (500)</button></div></div><div class="card"><div style="font-weight:800;margin-bottom:8px">🎨 Коллекция скинов (Шашки • Дамки • Аватары)</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px"><div style="background:#090d16;padding:10px;border-radius:10px;text-align:center">🇷🇺 Шашка Россия (3★)</div><div style="background:#090d16;padding:10px;border-radius:10px;text-align:center">💎 Бриллиант (5★)</div><div style="background:#090d16;padding:10px;border-radius:10px;text-align:center">👑 Корона Монарха (5★)</div><div style="background:#090d16;padding:10px;border-radius:10px;text-align:center">👳‍♂️ Шейх Арены (5★)</div></div></div>';
  function spin(c,cost){if(st.demo<cost){alert('Недостаточно DEMO!');return;}st.demo-=cost;st.dup=Math.min(250,st.dup+45*c);save();sfxWin();renderSkins();alert('🎉 Открыто эффектов: '+c+'! Прогресс дубликатов: '+st.dup+'/250');}
  document.getElementById('sp1').onclick=function(){spin(1,60);};
  document.getElementById('sp10').onclick=function(){spin(10,500);};
}

function renderClubs(){
  document.getElementById('scr-clubs').innerHTML='<div class="card"><div style="font-weight:900;color:#fbbf24;margin-bottom:8px">🛡️ Клубы Echelon 64</div><div style="background:#090d16;padding:10px;border-radius:10px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center"><div><b>#1 [ECH] Echelon Masters</b><div style="font-size:11px;color:#94a3b8">1840 ELO • 24 игрока</div></div><span class="pill" style="color:#fbbf24">Ваш клуб</span></div><div style="background:#090d16;padding:10px;border-radius:10px;display:flex;justify-content:space-between;align-items:center"><div><b>#2 [KING] Королевский Гамбит</b><div style="font-size:11px;color:#94a3b8">1690 ELO • 18 игроков</div></div><button class="btn btn-sub" style="padding:6px 10px;font-size:11px" onclick="alert(\'Вы вступили в клуб!\')">Вступить</button></div></div>';
}

function renderFrd(){
  document.getElementById('scr-frd').innerHTML='<div class="card"><div style="font-weight:900;color:#fbbf24;margin-bottom:6px">🔗 Пригласить друга (+50 DEMO)</div><div style="font-size:12px;color:#94a3b8;margin-bottom:8px">Бонус начисляется после перехода друга по вашей ссылке.</div><button class="btn btn-gold" style="width:100%;padding:11px" id="fsh">📤 Поделиться ссылкой</button></div>';
  document.getElementById('fsh').onclick=function(){var u=location.origin+location.pathname+'?ref='+encodeURIComponent(st.name);if(navigator.share)navigator.share({title:'Echelon 64',url:u}).catch(function(){});else alert('Ссылка: '+u);};
}

function renderProf(){
  document.getElementById('scr-prof').innerHTML='<div class="card"><div style="font-weight:800;margin-bottom:8px">👤 Профиль игрока</div><label class="btn btn-sub" style="display:block;text-align:center;padding:9px;margin-bottom:8px;font-size:12px">📷 Загрузить фото из галереи<input type="file" accept="image/*" id="pf" class="hide"></label><input id="pn" value="'+st.name+'" style="width:100%;background:#090d16;border:1px solid #334155;border-radius:10px;padding:10px;color:#fff;margin-bottom:8px"><button class="btn btn-gold" style="width:100%;padding:11px" id="ps">Сохранить профиль</button></div>';
  document.getElementById('pf').onchange=function(e){var f=e.target.files&&e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(ev){st.av=ev.target.result;save();alert('✅ Фото обновлено!');};r.readAsDataURL(f);};
  document.getElementById('ps').onclick=function(){st.name=document.getElementById('pn').value.trim()||'Игрок';save();alert('✅ Сохранено!');};
}

var brd={},sel='',tmr=null,sec=15;
function startGame(){
  if(st.cur==='DEMO'&&st.demo<st.bet){alert('Недостаточно DEMO!');return;}
  if(st.cur==='USDT'&&st.usdt<st.bet){alert('Пополните USDT в Кассе!');return;}
  if(st.cur==='DEMO')st.demo-=st.bet;else st.usdt-=st.bet;save();
  document.querySelectorAll('.scr').forEach(function(s){s.classList.add('hide');});
  document.getElementById('scr-game').classList.remove('hide');
  brd={};for(var r=0;r<8;r++)for(var c=0;c<8;c++)brd[r+'_'+c]=((r+c)%2===1&&r<3)?'b':(((r+c)%2===1&&r>4)?'w':'');
  sel='';sec=15;
  document.getElementById('scr-game').innerHTML='<div class="card" style="display:flex;justify-content:space-between;align-items:center;padding:10px"><b>🌐 Соперник #'+Math.floor(1000+Math.random()*8999)+'</b><span id="gt" style="background:#f59e0b;color:#000;font-weight:900;padding:4px 10px;border-radius:8px">00:15</span></div><div id="gb" style="display:grid;grid-template-columns:repeat(8,1fr);aspect-ratio:1/1;border:3px solid #f59e0b;border-radius:12px;overflow:hidden;margin-bottom:10px"></div><button class="btn btn-sub" style="width:100%;padding:10px;color:#f87171" id="gq">🏳️ Завершить партию</button>';
  document.getElementById('gq').onclick=function(){clearInterval(tmr);goTab('home');};
  clearInterval(tmr);tmr=setInterval(function(){sec--;var el=document.getElementById('gt');if(el)el.textContent='00:'+(sec<10?'0':'')+sec;if(sec<=0){clearInterval(tmr);goTab('home');}},1000);
  drawB();
}
function drawB(){
  var g=document.getElementById('gb');if(!g)return;g.innerHTML='';
  for(var r=0;r<8;r++)for(var c=0;c<8;c++){
    var k=r+'_'+c,sq=document.createElement('div'),dk=(r+c)%2===1;
    sq.style.cssText='display:flex;align-items:center;justify-content:center;background:'+(sel===k?'#f59e0b':(dk?'#1e3a8a':'#dbeafe'));
    if(brd[k])sq.innerHTML='<div style="width:74%;height:74%;border-radius:50%;background:'+(brd[k]==='w'?'#fff':'#0f172a')+';border:2px solid #fbbf24"></div>';
    (function(kk){sq.onclick=function(){if(brd[kk]==='w'){sel=kk;sfxMove();drawB();}else if(sel&&!brd[kk]){brd[kk]='w';brd[sel]='';sel='';sec=15;sfxMove();drawB();}};})(k);
    g.appendChild(sq);
  }
}

function goTab(t){
  document.querySelectorAll('.scr').forEach(function(s){s.classList.add('hide');});
  document.getElementById('scr-'+t).classList.remove('hide');
  document.querySelectorAll('.nav-i').forEach(function(b){b.classList.toggle('on',b.dataset.tab===t);});
  if(t==='home')renderHome();else if(t==='puz')renderPuz();else if(t==='skins')renderSkins();else if(t==='clubs')renderClubs();else if(t==='frd')renderFrd();else if(t==='prof')renderProf();
}
document.querySelectorAll('.nav-i').forEach(function(b){b.onclick=function(){goTab(b.dataset.tab);};});
document.getElementById('btn-ai').onclick=showAI;
document.getElementById('hdr-bal').onclick=showWallet;
document.getElementById('btn-snd').onclick=function(){st.snd=!st.snd;save();if(st.snd)sfxMove();};
updHdr();goTab('home');showSplash();
