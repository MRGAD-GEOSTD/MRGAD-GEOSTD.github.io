/* ============================================================
   تسجيل نتائج الطلاب في شيت «عباقرة الدراسات» — مستر جاد
   بيشتغل في الألعاب الأربعة من غير ما يغيّر أي حاجة في اللعبة.
   لو النت فصل أو الطلب فشل: اللعبة مكمّلة عادي، مفيش أي تعطيل.
   ============================================================ */
(function () {
  'use strict';
  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbzzg-l_xv1I6W9Aosv_GhbYs3yRzhtrAQhq87D-DrU4rf9LJmj4pRqvXpPsJtV2BCOEiw/exec';
  var GAMES = {
    'mr-gad-genius-g4':    { slug: 'g4',    grade: 'رابعة ابتدائي', key: 'mrGadGeniusG4_v1' },
    'mr-gad-genius-g5':    { slug: 'g5',    grade: 'خامسة ابتدائي', key: 'mrGadGeniusG5_v1' },
    'mr-gad-genius-g6':    { slug: 'g6',    grade: 'سادسة ابتدائي', key: 'mrGadGeniusG6_v1' },
    'mr-gad-genius-prep2': { slug: 'prep2', grade: 'تانية إعدادي',  key: 'mrGadGeniusPrep2_v1' }
  };
  var seg = (location.pathname.split('/').filter(Boolean)[0] || '').toLowerCase();
  var G = GAMES[seg];
  if (!G || !ENDPOINT) return;
  var META = 'mrGadReg_' + G.slug;
  var timer = null;

  function num(v, max) {
    v = Number(v);
    return isFinite(v) && v > 0 ? Math.min(Math.round(v), max) : 0;
  }

  function deviceId() {
    var k = 'mrGadDeviceId';
    try {
      var v = localStorage.getItem(k);
      if (!v) { v = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); localStorage.setItem(k, v); }
      return v;
    } catch (e) { return ''; }
  }

  function payload() {
    var s = null;
    try { var raw = localStorage.getItem(G.key); s = raw ? JSON.parse(raw) : null; } catch (e) { return null; }
    if (!s || !s.name) return null;
    var stages = s.stages || {}, done = 0, stars = 0;
    for (var k in stages) {
      if (stages[k] && stages[k].done) { done++; stars += Number(stages[k].stars) || 0; }
    }
    var total = (window.GAME && window.GAME.stages && window.GAME.stages.length) || 0;
    var ex = s.exam || null;
    return {
      v: 1,
      game: G.slug,
      grade: G.grade,
      name: String(s.name).replace(/\s+/g, ' ').trim().slice(0, 40),
      stagesDone: done,
      stagesTotal: total,
      stars: stars,
      points: num(s.points, 1000000),
      examDone: !!ex,
      examScore: ex ? num(ex.score, 200) : 0,
      examTotal: ex ? num(ex.total, 200) : 0,
      eventType: ex ? 'exam' : 'progress',
      deviceId: deviceId(),
      ts: new Date().toISOString()
    };
  }

  function send(force) {
    var p = payload();
    if (!p || !p.name) return;
    /* البصمة: الاسم والمراحل والامتحان بس — النقاط بتتغير كل سؤال فمش تدخل في التكرار */
    var sig = [p.name, p.stagesDone, p.examScore, p.examTotal].join('|');
    var meta = {};
    try { meta = JSON.parse(localStorage.getItem(META) || '{}'); } catch (e) {}
    var now = Date.now();
    /* نفس الحالة بالظبط: مفيش تسجيل جديد إلا لو عدّى وقت كافٍ (يمنع تكرار الصفوف) */
    if (meta.sig === sig && now - (meta.at || 0) < (force ? 120000 : 21600000)) return;
    var url = ENDPOINT + '?d=' + encodeURIComponent(JSON.stringify(p));
    try {
      if (window.fetch) {
        fetch(url, { mode: 'no-cors', keepalive: true, cache: 'no-store' }).catch(function () {});
      } else {
        var im = new Image(); im.src = url;
      }
    } catch (e) {
      try { var im2 = new Image(); im2.src = url; } catch (e2) {}
    }
    try { localStorage.setItem(META, JSON.stringify({ sig: sig, at: now })); } catch (e3) {}
  }

  function schedule(force) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () { send(force); }, 1500);
  }

  /* ١) أي حفظ للتقدم في اللعبة = تسجيل */
  try {
    var orig = localStorage.setItem;
    if (typeof orig === 'function' && !localStorage.__mrGadRegWrapped) {
      localStorage.setItem = function (key, val) {
        var res = orig.apply(this, arguments);
        try { if (key === G.key) schedule(false); } catch (e) {}
        return res;
      };
      localStorage.__mrGadRegWrapped = true;
    }
  } catch (e) {}

  /* ٢) أول ما الصفحة تفتح وفيه اسم مسجّل */
  window.addEventListener('load', function () { schedule(false); });

  /* ٣) قبل ما يقفل الصفحة أو يسيبها */
  window.addEventListener('pagehide', function () { send(true); });
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') send(true);
  });
})();

/* شاشة الإغلاق — بتحمّل lock.js على كل لعبة فيها ملف التسجيل (تظهر بعد ٥ ثواني من فتح اللعبة لو lock.json مقفول) */
(function () {
  if (document.querySelector('script[src*="lock.js"]')) return;
  var s = document.createElement('script');
  s.src = 'https://mrgad-geostd.github.io/lock.js?v=2';
  document.head.appendChild(s);
})();
