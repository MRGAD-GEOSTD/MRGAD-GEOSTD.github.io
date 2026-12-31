/* ================================================================
   جروب صفك على واتساب — قسم في المنصة
   اللينك بيظهر بس لطالب سجّل في المنصة، وحجزه اتأكد من مستر جاد.
   ================================================================ */
(function () {
  'use strict';

  var LINKS = {
    'رابعة ابتدائي': 'https://chat.whatsapp.com/DOAQdCEzaKxKvpruJNrDSY?s=cl&p=a&iam=2',
    'خامسة ابتدائي': 'https://chat.whatsapp.com/HcdT8MYr60tECgmUo2uYtn?s=cl&p=a&iam=2',
    'سادسة ابتدائي': 'https://chat.whatsapp.com/JGvX9dj3cYfHsJ3gOZ6rLC?s=cl&p=a&iam=2'
  };
  var GRADES = ['رابعة ابتدائي', 'خامسة ابتدائي', 'سادسة ابتدائي'];
  var GROUP_NAME = {
    'رابعة ابتدائي': 'جروب الصف الرابع الابتدائي',
    'خامسة ابتدائي': 'جروب الصف الخامس الابتدائي',
    'سادسة ابتدائي': 'جروب الصف السادس الابتدائي'
  };
  var STUDENT = 'mrGadStudent_v1';
  var TRANSFER = 'mrGadTransfer_v1';
  var WA = '201155661264';
  var BOOKING = 'booking/';
  var EP = 'https://script.google.com/macros/s/AKfycby-Y6yrVi4c7o41tQddJ8I6--3vXloqZwBiShszQtujQbB3-5J9fSF4jNipVudgUNTEmQ/exec';
  var GAME_KEYS = {
    'mrGadGeniusG4_v1': 'رابعة ابتدائي',
    'mrGadGeniusG5_v1': 'خامسة ابتدائي',
    'mrGadGeniusG6_v1': 'سادسة ابتدائي',
    'mrGadGeniusPrep2_v1': 'تانية إعدادي'
  };

  var GRADE_KEY = { 'رابعة ابتدائي': 'g4', 'خامسة ابتدائي': 'g5', 'سادسة ابتدائي': 'g6' };
  function groupName(grade) { return GROUP_NAME[grade] || ('جروب ' + grade); }
  function read(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
  }
  function write(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {}
  }
  function gameName() {
    for (var k in GAME_KEYS) {
      var s = read(k);
      if (s && s.name) return { name: String(s.name).trim(), grade: GAME_KEYS[k] };
    }
    return null;
  }

  /* يسأل سيرفر الحجز: الحجز بتاع الطالب ده اتأكد ولا لسه؟ */
  var seq = 0;
  function checkStatus(name, grade, done) {
    var cb = '__mrGadStatus' + (++seq);
    var script = document.createElement('script');
    var timer = setTimeout(function () { finish(null); }, 12000);

    function finish(data) {
      clearTimeout(timer);
      try { delete window[cb]; } catch (e) { window[cb] = null; }
      if (script.parentNode) script.parentNode.removeChild(script);
      done(data || null);
    }
    window[cb] = finish;
    script.onerror = function () { finish(null); };
    script.src = EP + '?type=status&name=' + encodeURIComponent(name) +
      '&grade=' + encodeURIComponent(grade) + '&callback=' + cb + '&t=' + Date.now();
    document.body.appendChild(script);
  }

  var box = document.getElementById('groups-box');
  if (!box) return;

  function clear() { while (box.firstChild) box.removeChild(box.firstChild); }
  function node(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function who(student) {
    var p = node('p', 'group-who');
    p.appendChild(node('b', null, student.name));
    p.appendChild(document.createTextNode(' — ' + student.grade));
    return p;
  }
  function sampleBlock(grade) {
    var key = GRADE_KEY[grade];
    if (!key) return null;
    var wrap = node('div', 'group-sample');
    wrap.appendChild(node('h3', 'group-sample-title', 'عيّنة من ملزمة ' + grade));
    var thumbs = node('div', 'sample-thumbs');
    [['cover', 'الغلاف'], ['page1', 'أول صفحة']].forEach(function (pair) {
      var src = 'assets/samples/' + key + '-' + pair[0] + '.webp';
      var a = node('a', 'sample-thumb');
      a.href = src;
      a.target = '_blank';
      a.rel = 'noopener';
      a.setAttribute('aria-label', grade + ' — ' + pair[1]);
      var img = node('img');
      img.src = src;
      img.alt = grade + ' — ' + pair[1];
      img.loading = 'lazy';
      a.appendChild(img);
      a.appendChild(node('span', null, pair[1]));
      thumbs.appendChild(a);
    });
    wrap.appendChild(thumbs);
    return wrap;
  }

  function changeBtn() {
    var b = node('button', 'group-change', 'مش صفك؟ غيّر الاسم والصف');
    b.type = 'button';
    b.addEventListener('click', function () { renderForm(read(STUDENT)); });
    return b;
  }

  function renderForm(prefill) {
    clear();
    var card = node('div', 'group-card');
    card.appendChild(node('h3', 'group-title', 'سجّل اسمك وصفك'));
    card.appendChild(node('p', 'group-note', 'جروب صفك على واتساب بيتفتح بعد ما تسجل هنا، وتحجز المراجعة، ويتم تأكيد حجزك.'));
    var form = node('form', 'group-form');

    var nameWrap = node('div', 'group-field');
    nameWrap.appendChild(node('label', null, 'اسم الطالب'));
    var name = node('input');
    name.type = 'text';
    name.maxLength = 60;
    name.placeholder = 'اسم الطالب زي ما هو في المدرسة';
    name.value = (prefill && prefill.name) || '';
    name.required = true;
    nameWrap.appendChild(name);

    var gradeWrap = node('div', 'group-field');
    gradeWrap.appendChild(node('label', null, 'الصف'));
    var grade = node('select');
    var opt0 = node('option', null, 'اختار الصف');
    opt0.value = '';
    grade.appendChild(opt0);
    GRADES.forEach(function (g) {
      var o = node('option', null, g);
      o.value = g;
      grade.appendChild(o);
    });
    if (prefill && prefill.grade && GRADES.indexOf(prefill.grade) > -1) grade.value = prefill.grade;
    gradeWrap.appendChild(grade);

    var err = node('p', 'group-err', 'اكتب الاسم واختار الصف.');
    err.hidden = true;

    var btn = node('button', 'btn btn-gold group-submit', 'سجّل');
    btn.type = 'submit';

    form.appendChild(nameWrap);
    form.appendChild(gradeWrap);
    form.appendChild(err);
    form.appendChild(btn);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = name.value.replace(/\s+/g, ' ').trim();
      if (v.length < 3 || !grade.value) { err.hidden = false; return; }
      write(STUDENT, { name: v, grade: grade.value, at: Date.now() });
      render();
    });

    card.appendChild(form);
    box.appendChild(card);
  }

  function renderChecking(student) {
    clear();
    var card = node('div', 'group-card');
    card.appendChild(node('h3', 'group-title', 'بنتأكد من حجزك'));
    card.appendChild(who(student));
    card.appendChild(node('p', 'group-note', 'بنسأل على حالة حجزك…'));
    box.appendChild(card);
  }

  function renderWaiting(student) {
    clear();
    var card = node('div', 'group-card');
    card.appendChild(node('h3', 'group-title', 'بانتظار تأكيد الدفع'));
    card.appendChild(who(student));
    card.appendChild(node('p', 'group-note',
      'استلمنا حجزك، ومستر جاد لسه بيأكد التحويل. أول ما يتأكد الدفع، لينك جروب صفك هيظهر هنا على طول من غير ما تعمل حاجة.'));
    var again = node('button', 'btn btn-gold', 'حدّث الحالة');
    again.type = 'button';
    again.addEventListener('click', function () { render(); });
    card.appendChild(again);
    var book = node('a', 'btn btn-dark', 'لسه ما حجزتش؟ احجز المراجعة');
    book.href = BOOKING;
    book.style.marginInlineStart = '10px';
    card.appendChild(book);
    card.appendChild(changeBtn());
    box.appendChild(card);
    var smp = sampleBlock(student.grade);
    if (smp) box.appendChild(smp);
  }

  function renderReady(student) {
    clear();
    var card = node('div', 'group-card group-ready');
    card.appendChild(node('h3', 'group-title', 'تم الدفع — ادخل جروب صفك'));
    card.appendChild(who(student));
    card.appendChild(node('p', 'group-note', 'اتأكد الدفع، وده جروب صفك انت بالظبط — اضغط وادخل.'));
    var a = node('a', 'btn btn-wa group-open', groupName(student.grade));
    a.href = LINKS[student.grade];
    a.target = '_blank';
    a.rel = 'noopener';
    card.appendChild(a);
    card.appendChild(changeBtn());
    box.appendChild(card);
    var smp = sampleBlock(student.grade);
    if (smp) box.appendChild(smp);
  }

  function renderSoon(student) {
    clear();
    var card = node('div', 'group-card');
    card.appendChild(node('h3', 'group-title', 'جروب صفك بيتجهز'));
    card.appendChild(who(student));
    card.appendChild(node('p', 'group-note', groupName(student.grade) + ' هيتفتح قريب — أول ما يجهز هيظهر هنا على طول.'));
    var a = node('a', 'btn btn-dark', 'كلّم مستر جاد على واتساب');
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent('أنا ' + student.name + ' في ' + student.grade + ' — مستني لينك جروب الصف');
    a.target = '_blank';
    a.rel = 'noopener';
    card.appendChild(a);
    card.appendChild(changeBtn());
    box.appendChild(card);
    var smp = sampleBlock(student.grade);
    if (smp) box.appendChild(smp);
  }

  var polling = null;
  function render() {
    if (polling) { clearTimeout(polling); polling = null; }
    var student = read(STUDENT);
    if (!student || !student.name || !student.grade) { renderForm(gameName()); return; }

    renderChecking(student);
    checkStatus(student.name, student.grade, function (data) {
      var now = read(STUDENT);
      if (!now || now.name !== student.name || now.grade !== student.grade) return;
      if (!data || data.ok === false) {
        /* السيرفر ما ردّ: نعرض حالة الانتظار ونحاول تاني بعد شوية */
        renderWaiting(student);
        polling = setTimeout(render, 30000);
        return;
      }
      if (!data.confirmed) {
        renderWaiting(student);
        polling = setTimeout(render, 30000);
        return;
      }
      if (LINKS[student.grade]) renderReady(student);
      else renderSoon(student);
    });
  }

  render();
})();
