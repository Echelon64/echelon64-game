/* ECHELON 64 PRO - ai_support.js (AI Concierge, Tactical Coach & Web Audio SFX) */
window.EchelonAI = (function() {
  var audioCtx = null;
  var soundEnabled = true;

  function initAudio() {
    if (!audioCtx && typeof window !== 'undefined') {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function() {});
    }
  }

  function playTone(freq, type, duration, vol) {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol || 0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {}
  }

  function sfx(kind) {
    if (!soundEnabled) return;
    if (kind === 'move') {
      playTone(320, 'triangle', 0.09, 0.14);
    } else if (kind === 'capture') {
      playTone(190, 'sawtooth', 0.14, 0.16);
      setTimeout(function() { playTone(140, 'sine', 0.12, 0.14); }, 60);
    } else if (kind === 'king') {
      playTone(523.25, 'sine', 0.12, 0.15);
      setTimeout(function() { playTone(659.25, 'sine', 0.14, 0.15); }, 90);
      setTimeout(function() { playTone(783.99, 'sine', 0.22, 0.18); }, 180);
    } else if (kind === 'win') {
      var notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach(function(n, idx) {
        setTimeout(function() { playTone(n, 'triangle', 0.24, 0.16); }, idx * 110);
      });
    } else if (kind === 'lose') {
      playTone(310, 'sawtooth', 0.2, 0.12);
      setTimeout(function() { playTone(220, 'sawtooth', 0.35, 0.12); }, 160);
    } else if (kind === 'click') {
      playTone(620, 'sine', 0.04, 0.06);
    }
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) sfx('click');
    return soundEnabled;
  }

  function isSoundOn() {
    return soundEnabled;
  }

  var knowledgeBase = [
    {
      keys: ['международ', 'шашк', 'дамк', 'летающ'],
      ans: 'В Международных и Русских шашках на доске 8x8 действует обязательное взятие (бить можно и вперёд, и назад). Достигнув последней горизонтали, шашка становится дамокй с короной 👑 и летает на любое число пустых клеток по диагонали!'
    },
    {
      keys: ['поддавк', 'отда', 'проигр'],
      ans: 'В режиме «Поддавки» цель обратная: вам нужно первым избавиться от всех своих шашек или оказаться запертым без единого доступного хода. Взятие по-прежнему обязательно!'
    },
    {
      keys: ['шахмат', 'fide', 'рокиров', 'пешк', 'мат'],
      ans: 'Шахматы FIDE работают по полным официальным правилам: поддерживаются рокировка, взятие на проходе, шах, мат, пат и выбор фигуры (Ферзь, Ладья, Слон, Конь) при доведении пешки до конца доски.'
    },
    {
      keys: ['рейтинг', 'elo', 'эло', 'ранг', 'топ'],
      ans: 'Стартовый рейтинг — 1200 ELO. За каждую победу начисляется +15 ELO и +20 DEMO (а в финале Кубка — сразу +40 ELO и +150 DEMO!). Ранги: Новичок (до 1250), Кандидат (1250+), Мастер (1400+), Гроссмейстер (1600+).'
    },
    {
      keys: ['скин', 'доск', 'тема', 'фигур', 'неон', 'золот'],
      ans: 'Во вкладке «Скины» доступны 6 тем доски (Классика, Дерево, Изумруд, Царское золото, Кибер-ночь, Рубиновый зал) и 4 объёмных стиля шашек. Базовые открыты сразу, премиальные разблокируются за монеты DEMO.'
    },
    {
      keys: ['кубок', 'турнир', 'приз'],
      ans: 'Кубок Echelon 64 состоит из 3 раундов подряд: 1/4 финала, Полуфинал и Финал. Одержите 3 победы подряд без поражений и заберите главный кубок: +150 DEMO и +40 ELO!'
    },
    {
      keys: ['бонус', 'demo', 'демо', 'колес', 'квест'],
      ans: 'Бесплатные DEMO можно получать тремя способами: крутить Колесо Фортуны в шапке раз в день, выполнять Ежедневные квесты (кнопка «Квесты» на главном экране) и решать тактические задачи во вкладке «Задачи».'
    },
    {
      keys: ['тактик', 'совет', 'выигр', 'побед', 'стратег'],
      ans: 'Совет тренера: в шашках старайтесь занимать центральные поля (c3, d4, e5, f4) и не спешите открывать шашки последнего (дамочного) ряда — они защищают тыл от прорыва соперника.'
    }
  ];

  function ask(query) {
    var q = (query || '').toLowerCase().trim();
    if (!q) return 'Задайте любой вопрос по правилам шашек, шахмат FIDE, рейтингу ELO, турнирам или бонусам DEMO!';
    for (var i = 0; i < knowledgeBase.length; i++) {
      var item = knowledgeBase[i];
      for (var k = 0; k < item.keys.length; k++) {
        if (q.indexOf(item.keys[k]) !== -1) {
          return item.ans;
        }
      }
    }
    return 'Я помогу с правилами Международных и Русских шашек, Поддавков, Шахмат FIDE, расчётом ELO, Кубком и получением DEMO. Спросите, например: «Как ходит дамка?» или «Как получить бонус DEMO?».';
  }

  function analyzeBoard(gameType, board, chs, turn) {
    if (!window.EchelonGames) return 'Позиция равная, контролируйте центр доски.';
    var score = window.EchelonGames.evaluate(gameType, board, chs);
    if (gameType === 'giv') {
      if (score > 80) return 'У соперника меньше фигур — старайтесь навязать ему обязательный бой!';
      if (score < -80) return 'Отличная позиция в поддавках! Избавляйтесь от оставшихся шашек.';
      return 'Равная позиция в поддавках: ищите возможность отдать сразу серию шашек.';
    }
    if (score >= 180) return 'У Белых решающий перевес! Упрощайте позицию и ведите фигуры к победе.';
    if (score >= 60) return 'Небольшой перевес на стороне Белых. Укрепляйте центр и ищите тактический удар.';
    if (score <= -180) return 'У Чёрных большой материальный перевес — защищайтесь внимательно и ищите контригру.';
    if (score <= -60) return 'Инициатива у Чёрных. Старайтесь активизировать дальнобойные фигуры.';
    return 'Позиция примерно равная. Контролируйте центральные диагонали и линии.';
  }

  return {
    sfx: sfx,
    toggleSound: toggleSound,
    isSoundOn: isSoundOn,
    ask: ask,
    analyzeBoard: analyzeBoard
  };
})();
