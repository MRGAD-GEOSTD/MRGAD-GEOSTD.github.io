/* العد التنازلي لامتحان الدراسات — ملف واحد بيشتغل في الست ألعاب وصفحة المنصة.
   الاستخدام: <script src="https://mrgad-geostd.github.io/countdown.js?v=1" data-exam="2027-01-09"></script>
   data-exam  = يوم الامتحان (بتوقيت القاهرة) بصيغة YYYY-MM-DD
   data-target= سيلكتور اختياري يحط الشريط قبله (لصفحة المنصة)
   يوم الامتحان نفسه: الصفحة تتقفل برسالة استعدادًا للترم الثاني. */
(function () {
  var me = document.currentScript || (function () {
    var a = document.querySelectorAll('script[data-exam]');
    return a[a.length - 1];
  })();
  var raw = (me && me.getAttribute('data-exam')) || '2027-01-09';
  var target = me && me.getAttribute('data-target');

  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!m) return;
  var Y = +m[1], MO = +m[2] - 1, D = +m[3];
  /* القاهرة في يناير = UTC+2، فمنتصف ليل يوم الامتحان = 22:00 UTC اليوم اللي قبله */
  var EXAM = Date.UTC(Y, MO, D, -2, 0, 0);

  var AR = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  function ar(n) { return String(n).replace(/\d/g, function (d) { return AR[+d]; }); }
  var WD = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  var MON = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
  var wdName = WD[new Date(Date.UTC(Y, MO, D)).getUTCDay()];
  var dateTxt = wdName + ' ' + ar(D) + ' ' + MON[MO] + ' ' + ar(Y);

  var CSS = ''
    + '.cd-card{position:relative;margin:18px auto;max-width:620px;border-radius:20px;padding:16px 16px 14px;text-align:center;'
    + 'background:linear-gradient(180deg,#0A0E24 0%,#141B3D 100%);border:1px solid rgba(245,197,66,.42);'
    + 'box-shadow:0 16px 40px rgba(10,14,36,.35),inset 0 1px 0 rgba(245,197,66,.18);color:#F7F3E8;'
    + 'font-family:"Cairo","Tajawal",system-ui,sans-serif;direction:rtl}'
    + '.cd-card .cd-label{display:inline-block;font-size:12.5px;font-weight:800;letter-spacing:.2px;color:#FFE9A8;'
    + 'background:rgba(245,197,66,.13);border:1px solid rgba(245,197,66,.35);border-radius:999px;padding:4px 14px;margin-bottom:10px}'
    + '.cd-card .cd-line{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}'
    + '.cd-card .cd-num{font-family:"Baloo Bhaijaan 2","Cairo",sans-serif;font-weight:800;font-size:46px;line-height:1;'
    + 'color:#F5C542;text-shadow:0 6px 18px rgba(245,197,66,.35)}'
    + '.cd-card .cd-unit{font-size:19px;font-weight:900;color:#F7F3E8}'
    + '.cd-card .cd-sub{margin:8px 0 0;font-size:13.5px;font-weight:700;color:#C8D4E6;line-height:1.7}'
    + '.cd-card .cd-sub b{color:#FFE9A8}'
    + '#games-lock .cd-mini{margin:10px 0 2px;border-radius:14px;padding:10px 12px;background:linear-gradient(180deg,#0A0E24,#141B3D);'
    + 'border:1px solid rgba(245,197,66,.45);text-align:center;font-family:"Cairo",sans-serif;direction:rtl}'
    + '#games-lock .cd-mini .n{font-family:"Baloo Bhaijaan 2","Cairo",sans-serif;font-weight:800;font-size:26px;color:#F5C542;line-height:1.1}'
    + '#games-lock .cd-mini .t{font-size:12.5px;font-weight:800;color:#F7F3E8;margin-top:2px;line-height:1.5}'
    + '#exam-closed{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;padding:20px 16px;'
    + 'background:radial-gradient(circle at 50% 14%,rgba(245,197,66,.20),transparent 58%),linear-gradient(180deg,#080B1C 0%,#111935 55%,#080B1C 100%);'
    + 'font-family:"Cairo","Tajawal",system-ui,sans-serif;direction:rtl;overflow:auto}'
    + '#exam-closed .ec{position:relative;width:100%;max-width:430px;border-radius:24px;padding:26px 20px 22px;text-align:center;'
    + 'background:linear-gradient(180deg,#0F1630 0%,#182347 100%);border:1px solid rgba(245,197,66,.45);'
    + 'box-shadow:0 26px 60px rgba(0,0,0,.5)}'
    + '#exam-closed .ec-ic{width:64px;height:64px;margin:0 auto 12px;border-radius:50%;display:flex;align-items:center;justify-content:center;'
    + 'background:radial-gradient(circle at 35% 30%,#FFE9A8,#F5C542);box-shadow:0 10px 26px rgba(245,197,66,.4);font-size:30px}'
    + '#exam-closed h2{margin:0 0 8px;font-size:24px;font-weight:900;color:#F5C542;line-height:1.35}'
    + '#exam-closed p{margin:0 0 10px;font-size:15px;line-height:1.9;color:#D5DEEC}'
    + '#exam-closed .ec-name{margin-top:16px;font-size:15px;font-weight:900;color:#F7F3E8}'
    + '#exam-closed .ec-name span{display:block;font-size:12.5px;font-weight:700;color:#93A6C2;margin-top:3px}';

  function style() {
    if (document.getElementById('cd-style')) return;
    var st = document.createElement('style');
    st.id = 'cd-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function daysLeft() {
    return Math.ceil((EXAM - Date.now()) / 86400000);
  }

  function parts(d) {
    if (d <= 1) return { num: '', unit: 'يوم واحد' };
    if (d === 2) return { num: '', unit: 'يومين' };
    return { num: ar(d), unit: d <= 10 ? 'أيام' : 'يوم' };
  }

  function cardHtml() {
    var p = parts(daysLeft());
    return '<div class="cd-card" id="cd-card">'
      + '<div class="cd-label">العد التنازلي للامتحان</div>'
      + '<div class="cd-line"><span class="cd-num">' + p.num + '</span><span class="cd-unit">' + p.unit + '</span></div>'
      + '<p class="cd-sub">فاضل على امتحان الدراسات — <b>' + dateTxt + '</b></p>'
      + '</div>';
  }

  function miniHtml() {
    var p = parts(daysLeft());
    return '<div class="cd-mini" id="cd-mini"><div class="n">' + (p.num ? p.num + ' ' + p.unit : p.unit) + '</div>'
      + '<div class="t">فاضل على امتحان الدراسات<br>' + dateTxt + '</div></div>';
  }

  function place() {
    style();
    var host = target ? document.querySelector(target) : document.getElementById('screen-intro');
    if (host) {
      if (target) {
        host.parentNode.insertBefore(el(cardHtml()), host);
      } else {
        var act = host.querySelector('.intro-actions');
        var node = el(cardHtml());
        if (act && act.parentNode) act.parentNode.insertBefore(node, act);
        else host.appendChild(node);
      }
    }
    /* شاشة الإغلاق الحالية (lock.js) بتظهر بعد ما lock.json يرد — بنستناها ونحط الشريط جواها */
    var tries = 0;
    var t = setInterval(function () {
      var card = document.querySelector('#games-lock .card');
      if (card) {
        clearInterval(t);
        if (!document.getElementById('cd-mini')) {
          var hint = card.querySelector('p.hint');
          var node = el(miniHtml());
          if (hint && hint.parentNode) hint.parentNode.insertBefore(node, hint.nextSibling);
          else card.appendChild(node);
        }
      } else if (++tries > 40) { clearInterval(t); }
    }, 250);
  }

  function el(html) {
    var d = document.createElement('div');
    d.innerHTML = html.trim();
    return d.firstChild;
  }

  function refresh() {
    var p = parts(daysLeft());
    var c = document.getElementById('cd-card');
    if (c) {
      var n = c.querySelector('.cd-num'), u = c.querySelector('.cd-unit');
      if (n) n.textContent = p.num;
      if (u) u.textContent = p.unit;
    }
    var mi = document.getElementById('cd-mini');
    if (mi) {
      var mn = mi.querySelector('.n');
      if (mn) mn.textContent = p.num ? p.num + ' ' + p.unit : p.unit;
    }
    if (Date.now() >= EXAM) closed();
  }

  function closed() {
    if (document.getElementById('exam-closed')) return;
    var d = document.createElement('div');
    d.id = 'exam-closed';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="ec">'
      + '<div class="ec-ic">🎓</div>'
      + '<h2>اللعبة اتقفلت استعدادًا للترم الثاني</h2>'
      + '<p>شكرًا لكل طالب لعب وذاكر معانا في «عباقرة الدراسات». ربنا يوفقكم في الامتحان، ونشوفكم في الترم الثاني بإذن الله.</p>'
      + '<div class="ec-name">مهندس الدراسات · أ. محمد جمال جاد<span>الدراسات الاجتماعية</span></div>'
      + '</div>';
    document.body.appendChild(d);
    var lock = document.getElementById('games-lock');
    if (lock) lock.style.display = 'none';
  }

  function boot() {
    if (Date.now() >= EXAM) { style(); closed(); return; }
    place();
    setInterval(refresh, 20000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
