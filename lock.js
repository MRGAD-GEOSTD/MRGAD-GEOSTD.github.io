/* شاشة إغلاق الألعاب — ملف واحد بيتحكم في الست ألعاب.
   المفتاح في lock.json: {"locked": true} = مقفول، {"locked": false} = مفتوح.
   السلوك: الشاشة بتظهر فورًا، وبتتشال بس لو lock.json رجّع locked:false.
   يعني لو الملف مش متاح لأي سبب، الألعاب تفضل مقفولة. */
(function () {
  var FLAG_URL = 'https://mrgad-geostd.github.io/lock.json';
  var WA_NUMBER = '201155661264';
  var PHONE_AR = '+٢٠ ١١ ٥٥٦٦ ١٢٦٤';

  var CSS = `
  #games-lock{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;touch-action:none;overscroll-behavior:contain;
    padding:18px 16px;background:#0b2233;font-family:'Cairo','Tajawal',system-ui,sans-serif;direction:rtl;
    -webkit-tap-highlight-color:transparent;overflow:auto}
  #games-lock .bg{position:absolute;inset:0;background:radial-gradient(circle at 50% 16%,rgba(242,201,76,.22),transparent 58%),
    radial-gradient(circle at 10% 94%,rgba(27,79,114,.8),transparent 60%),linear-gradient(180deg,#0b2233 0%,#12364f 55%,#0b2233 100%)}
  #games-lock .card{position:relative;width:100%;max-width:430px;border-radius:26px;padding:20px 18px 18px;text-align:center;
    background:linear-gradient(170deg,#FDF8EE 0%,#F7EEDC 100%);border:3px solid #D4AC0D;
    box-shadow:0 26px 60px rgba(0,0,0,.45),inset 0 0 0 6px rgba(212,172,13,.10)}
  #games-lock .lock-ic{width:66px;height:66px;margin:0 auto 10px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    background:radial-gradient(circle at 35% 30%,#F2C94C,#D4AC0D);box-shadow:0 10px 26px rgba(212,172,13,.42)}
  #games-lock .lock-ic svg{width:40px;height:40px;display:block}
  #games-lock h2{font-family:'Baloo Bhaijaan 2','Cairo',sans-serif;font-weight:800;font-size:29px;line-height:1.25;
    color:#12364f;margin:0 0 6px}
  #games-lock p.sub{font-family:'Cairo',sans-serif;font-weight:900;font-size:20px;line-height:1.5;color:#1B4F72;margin:0 0 6px}
  #games-lock p.hint{font-family:'Cairo',sans-serif;font-weight:600;font-size:13.5px;line-height:1.6;color:#5f7280;margin:0 0 12px}
  #games-lock .rule{height:2px;background:linear-gradient(90deg,transparent,#D4AC0D,transparent);margin:0 0 14px;opacity:.7}
  #games-lock .covers{display:flex;gap:12px;justify-content:center;margin:2px 0 12px}
  #games-lock .cv{width:110px}
  #games-lock .cv-img{height:160px;background:#fff;border:2px solid #e3d9bf;border-radius:12px;display:flex;align-items:center;justify-content:center;
    overflow:hidden;box-shadow:0 8px 18px rgba(18,54,79,.14)}
  #games-lock .cv-img img{max-height:100%;max-width:100%;object-fit:contain;display:block}
  #games-lock .cv-lbl{margin-top:6px;font-family:'Cairo',sans-serif;font-weight:900;font-size:12.5px;color:#12364f;
    background:linear-gradient(180deg,#F2C94C,#E8B931);border-radius:999px;padding:3px 0;box-shadow:0 3px 8px rgba(232,185,49,.35)}
  #games-lock .book{background:#fff;border:2px solid #e3d9bf;border-radius:18px;padding:12px 12px 10px;margin:0 0 12px}
  #games-lock .book .lbl{font-family:'Cairo',sans-serif;font-weight:900;font-size:16px;color:#12364f;margin:0 0 8px}
  #games-lock .book input{width:100%;box-sizing:border-box;border:2px solid #dfd3b6;border-radius:12px;padding:11px 12px;
    font-family:'Cairo',sans-serif;font-weight:700;font-size:16px;color:#12364f;text-align:right;background:#FFFDF7;outline:none}
  #games-lock .book input:focus{border-color:#D4AC0D;box-shadow:0 0 0 3px rgba(212,172,13,.18)}
  #games-lock .grade{font-family:'Cairo',sans-serif;font-weight:700;font-size:13px;color:#7b8a94;margin:6px 2px 0}
  #games-lock a.btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;box-sizing:border-box;
    text-decoration:none;border-radius:14px;padding:14px 12px;font-family:'Cairo',sans-serif;font-weight:900;font-size:17px;line-height:1.2}
  #games-lock a.wa{background:linear-gradient(180deg,#25D366,#1DA851);color:#fff;box-shadow:0 10px 22px rgba(29,168,81,.34);margin:0 0 10px}
  #games-lock a.wa svg{width:22px;height:22px;flex:0 0 22px}
  #games-lock a.ghost{background:#12364f;color:#FDF8EE;box-shadow:0 8px 18px rgba(18,54,79,.28)}
  #games-lock .who{margin-top:14px;font-family:'Cairo',sans-serif;font-weight:900;font-size:15px;color:#12364f;line-height:1.5}
  #games-lock .who span{display:block;font-weight:700;font-size:12.5px;color:#7b8a94;margin-top:2px}
  #games-lock .ph{margin-top:8px;font-family:'Cairo',sans-serif;font-weight:900;font-size:14px;color:#1B4F72}
  #games-lock .ph b{direction:ltr;unicode-bidi:bidi-override;display:inline-block}
  `;

  var WA_ICON = '<svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.06c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.03.24-3.47-.72-2.94-1.16-4.8-4.2-4.95-4.4-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.02-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.14-.3.3-.13.59.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.19.73-.85.93-1.14.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.71-.17 1.39z"/></svg>';

  function grade() {
    var t = (document.title || '').split('—').pop().trim();
    return t || '';
  }

  var COVER_KEY = { 'g4': 'g4', 'g5': 'g5', 'g6': 'g6', 'prep2': 'prep2' };
  function gradeKey() {
    var m = (location.pathname || '').match(/mr-gad-genius-(g4|g5|g6|prep1|prep2|prep3)/);
    if (m) return COVER_KEY[m[1]] || '';
    var t = grade();
    if (t.indexOf('رابعة') >= 0) return 'g4';
    if (t.indexOf('خامسة') >= 0) return 'g5';
    if (t.indexOf('سادسة') >= 0) return 'g6';
    if (t.indexOf('تانية') >= 0) return 'prep2';
    return '';
  }
  var COVER_BASE = 'https://mrgad-geostd.github.io/covers/';

  function coversHtml() {
    var k = gradeKey();
    if (!k) return '';
    return '<div class="covers">'
      + '<div class="cv"><div class="cv-img"><img src="' + COVER_BASE + k + '-book.webp" alt="الملزمة" loading="eager"></div>'
      + '<div class="cv-lbl">الملزمة</div></div>'
      + '<div class="cv"><div class="cv-img"><img src="' + COVER_BASE + k + '-fold.webp" alt="المطوية" loading="eager"></div>'
      + '<div class="cv-lbl">المطوية</div></div>'
      + '</div>';
  }

  function build() {
    var d = document.createElement('div');
    d.id = 'games-lock';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-modal', 'true');
    var g = grade();
    d.innerHTML = '<div class="bg"></div><div class="card">'
      + '<div class="lock-ic"><svg viewBox="0 0 24 24" fill="none" stroke="#12364f" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
      + '<rect x="4" y="10" width="16" height="11" rx="2.5"></rect><path d="M8 10V7a4 4 0 0 1 8 0v3"></path>'
      + '<circle cx="12" cy="15.5" r="1.4" fill="#12364f" stroke="none"></circle></svg></div>'
      + '<h2>الألعاب مقفولة دلوقتي</h2>'
      + '<p class="sub">دلوقتي دور المراجعة النهائية</p>'
      + '<p class="hint">فتح الألعاب بإذن مستر جاد بس. احجز مكانك في المراجعة النهائية من هنا على طول.</p>'
      + coversHtml()
      + '<div class="rule"></div>'
      + '<div class="book"><div class="lbl">احجز مكانك في المراجعة النهائية</div>'
      + '<input id="lock-name" type="text" inputmode="text" autocomplete="name" placeholder="اكتب اسمك هنا" maxlength="40">'
      + (g ? '<div class="grade">الصف: ' + g + '</div>' : '')
      + '</div>'
      + '<a class="btn wa" id="lock-book" href="#" target="_blank" rel="noopener">' + WA_ICON + 'احجز على واتساب</a>'
      + '<a class="btn ghost" id="lock-wa" href="#" target="_blank" rel="noopener">تواصل مع مستر جاد</a>'
      + '<div class="who">مهندس الدراسات · أ. محمد جمال جاد<span>الدراسات الاجتماعية</span></div>'
      + '<div class="ph">واتساب: <b>' + PHONE_AR + '</b></div>'
      + '</div>';
    return d;
  }

  function waHref(text) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  function wire(root) {
    var g = grade();
    var nameEl = root.querySelector('#lock-name');
    var bookEl = root.querySelector('#lock-book');
    var waEl = root.querySelector('#lock-wa');
    var plain = 'السلام عليكم مستر جاد، عايز أحجز في المراجعة النهائية' + (g ? ' — ' + g : '');
    waEl.setAttribute('href', waHref(plain));
    bookEl.setAttribute('href', waHref(plain));
    var sync = function () {
      var n = (nameEl.value || '').trim();
      var msg = 'السلام عليكم مستر جاد، عايز أحجز في المراجعة النهائية'
        + (g ? ' — ' + g : '')
        + (n ? '\nالاسم: ' + n : '');
      bookEl.setAttribute('href', waHref(msg));
    };
    nameEl.addEventListener('input', sync);
    bookEl.addEventListener('click', sync);
    sync();
  }

  function show() {
    if (document.getElementById('games-lock')) return;
    if (!document.getElementById('games-lock-css')) {
      var st = document.createElement('style'); st.id = 'games-lock-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var root = build();
    document.body.appendChild(root);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    wire(root);
    var inside = function (e) {
      var t = e.target;
      while (t && t !== document) { if (t.id === 'games-lock') return true; t = t.parentNode; }
      return false;
    };
    var block = function (e) { if (!inside(e)) { e.preventDefault(); e.stopPropagation(); } };
    document.addEventListener('touchmove', block, { passive: false });
    document.addEventListener('click', block, true);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.key === 'Backspace') { e.preventDefault(); e.stopPropagation(); }
    }, true);
  }

  function hide() {
    var el = document.getElementById('games-lock');
    if (el) el.parentNode.removeChild(el);
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
  }

  function start() { show(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  var u = FLAG_URL.indexOf('data:') === 0 ? FLAG_URL : FLAG_URL + '?t=' + Date.now();
  fetch(u, { cache: 'no-store' })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (j && j.locked === false) hide(); })
    .catch(function () { /* الملف مش متاح؟ تفضل مقفولة */ });
})();
