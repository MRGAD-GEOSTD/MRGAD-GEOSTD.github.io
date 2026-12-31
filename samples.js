/* ================================================================
   «شوف عيّنة من الملزمة» — الغلاف وأول صفحة لكل صف
   ================================================================ */
(function () {
  'use strict';
  var GRADES = [
    { key: 'g4', name: 'الصف الرابع الابتدائي' },
    { key: 'g5', name: 'الصف الخامس الابتدائي' },
    { key: 'g6', name: 'الصف السادس الابتدائي' }
  ];
  var BASE = 'assets/samples/';
  var grid = document.getElementById('samples-book-grid');
  if (!grid) return;

  var box = null;

  function openLightbox(src, alt) {
    if (!box) {
      box = document.createElement('div');
      box.className = 'lightbox';
      box.innerHTML = '<button class="lightbox-close" type="button" aria-label="إغلاق">×</button><img alt="">';
      box.addEventListener('click', function (ev) {
        if (ev.target === box || ev.target.className === 'lightbox-close') closeLightbox();
      });
      document.body.appendChild(box);
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') closeLightbox();
      });
    }
    box.querySelector('img').src = src;
    box.querySelector('img').alt = alt || '';
    box.classList.add('on');
  }
  function closeLightbox() { if (box) box.classList.remove('on'); }

  GRADES.forEach(function (g) {
    var card = document.createElement('div');
    card.className = 'sample-card';

    var h = document.createElement('h3');
    h.textContent = g.name;
    card.appendChild(h);

    var thumbs = document.createElement('div');
    thumbs.className = 'sample-thumbs';

    [['cover', 'الغلاف'], ['page1', 'أول صفحة']].forEach(function (pair) {
      var src = BASE + g.key + '-' + pair[0] + '.webp';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sample-thumb';
      b.setAttribute('aria-label', g.name + ' — ' + pair[1]);

      var img = document.createElement('img');
      img.src = src;
      img.alt = g.name + ' — ' + pair[1];
      img.loading = 'lazy';
      img.decoding = 'async';
      b.appendChild(img);

      var cap = document.createElement('span');
      cap.textContent = pair[1];
      b.appendChild(cap);

      b.addEventListener('click', function () { openLightbox(src, g.name + ' — ' + pair[1]); });
      thumbs.appendChild(b);
    });

    card.appendChild(thumbs);
    grid.appendChild(card);
  });
})();
