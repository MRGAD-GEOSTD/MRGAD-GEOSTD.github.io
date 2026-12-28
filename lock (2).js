/* شاشة إغلاق الألعاب — ملف واحد بيتحكم في الأربع ألعاب.
   المفتاح في lock.json: {"locked": true} = مقفول، {"locked": false} = مفتوح. */
(function () {
  var FLAG_URL = 'https://mrgad-geostd.github.io/lock.json';
  var CSS = `
  #games-lock{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;touch-action:none;overscroll-behavior:contain;
    padding:26px 20px;background:#0b2233;font-family:'Cairo','Tajawal',system-ui,sans-serif;direction:rtl;
    -webkit-tap-highlight-color:transparent;overflow:hidden}
  #games-lock .bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 18%,rgba(242,201,76,.20),transparent 58%),
    radial-gradient(circle at 12% 92%,rgba(27,79,114,.75),transparent 60%),linear-gradient(180deg,#0b2233 0%,#12364f 55%,#0b2233 100%)}
  #games-lock .card{position:relative;width:100%;max-width:420px;border-radius:26px;padding:30px 24px 24px;text-align:center;
    background:linear-gradient(170deg,#FDF8EE 0%,#F7EEDC 100%);border:3px solid #D4AC0D;
    box-shadow:0 26px 60px rgba(0,0,0,.45),inset 0 0 0 6px rgba(212,172,13,.10)}
  #games-lock .lock-ic{width:88px;height:88px;margin:0 auto 16px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(circle at 35% 30%,#F2C94C,#D4AC0D);box-shadow:0 10px 26px rgba(212,172,13,.42)}
  #games-lock .lock-ic svg{width:44px;height:44px;display:block}
  #games-lock h2{font-family:'Baloo Bhaijaan 2','Cairo',sans-serif;font-weight:800;font-size:34px;line-height:1.25;
    color:#12364f;margin:0 0 8px}
  #games-lock p.sub{font-family:'Cairo',sans-serif;font-weight:900;font-size:22px;line-height:1.5;color:#1B4F72;margin:0 0 6px}
  #games-lock p.hint{font-family:'Cairo',sans-serif;font-weight:600;font-size:15px;line-height:1.7;color:#5f7280;margin:0 0 18px}
  #games-lock .rule{height:2px;background:linear-gradient(90deg,transparent,#D4AC0D,transparent);margin:0 0 16px;opacity:.7}
  #games-lock .who{font-family:'Cairo',sans-serif;font-weight:900;font-size:17px;color:#12364f;line-height:1.5}
  #games-lock .who span{display:block;font-weight:700;font-size:13.5px;color:#5f7280;margin-top:3px}
  #games-lock .ph{margin-top:10px;font-family:'Cairo',sans-serif;font-weight:900;font-size:16px;color:#1B4F72}
  #games-lock .ph b{direction:ltr;unicode-bidi:bidi-override;display:inline-block}
  `;
  function build() {
    var d = document.createElement('div');
    d.id = 'games-lock';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="bg"></div><div class="card">'
      + '<div class="lock-ic"><svg viewBox="0 0 24 24" fill="none" stroke="#12364f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
      + '<rect x="4" y="10" width="16" height="11" rx="2.5"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path>'
      + '<circle cx="12" cy="15.5" r="1.4" fill="#12364f" stroke="none"></circle></svg></div>'
      + '<h2>الألعاب مغلقة الآن</h2>'
      + '<p class="sub">استعدوا لحصة المراجعة النهائية</p>'
      + '<p class="hint">هيتم فتح الألعاب تاني قريب — تابع مع مستر جاد.</p>'
      + '<div class="rule"></div>'
      + '<div class="who">مهندس الدراسات · أ. محمد جمال جاد<span>الدراسات الاجتماعية</span></div>'
      + '<div class="ph">للتواصل: <b>+٢٠ ١١ ٥٥٦٦ ١٢٦٤</b></div>'
      + '</div>';
    return d;
  }
  function show() {
    if (document.getElementById('games-lock')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var mount = function () {
      document.body.appendChild(build());
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      var block = function (e) { if (document.getElementById('games-lock')) { e.preventDefault(); e.stopPropagation(); } };
      document.addEventListener('touchmove', block, { passive: false });
      document.addEventListener('click', block, true);
    };
    if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  }
  var __t0 = Date.now();
  var __u = FLAG_URL.indexOf('data:') === 0 ? FLAG_URL : FLAG_URL + '?t=' + Date.now();
  fetch(__u, { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (j && j.locked === true) {
        var wait = Math.max(0, 5000 - (Date.now() - __t0));
        setTimeout(show, wait);
      }
    })
    .catch(function () { /* لو الملف مش متاح، الألعاب تفضل شغالة زي ما هي */ });
})();
