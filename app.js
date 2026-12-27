/* ================================================================
   منصة مستر جاد — كود الصفحة
   المحتوى كله في data.js. الملف ده بيقرا البيانات ويرسمها على الشاشة.
   ================================================================ */
(function () {
  'use strict';

  var D = window.MRGAD_DATA || {};
  var site = D.site || {};

  /* ---------- أدوات صغيرة ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ar(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }
  function list(v) { return Array.isArray(v) ? v : []; }
  function waLink(customText) {
    var base = 'https://wa.me/' + (site.whatsapp || '');
    var msg = customText || site.whatsappMessage;
    return msg ? base + '?text=' + encodeURIComponent(msg) : base;
  }
  function ytThumb(id) { return 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'; }
  function ytUrl(id) { return 'https://youtu.be/' + id; }


  /* ---------- أيقونات SVG للملفات ---------- */
  var ICONS = {
    doc: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4"/><path d="M10 12h5M10 15.5h5"/>',
    exam: '<rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9 10h6M9 13.5h6M9 17h3"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r=".6"/>',
    bulb: '<path d="M12 3.2a6 6 0 0 0-3.6 10.8v2.2h7.2v-2.2A6 6 0 0 0 12 3.2z"/><path d="M9.8 19.2h4.4M10.6 21.3h2.8"/>',
    play: '<path d="M9 6.5v11l9-5.5z"/>',
    link: '<path d="M10 13.5a4 4 0 0 0 5.7 0l2.6-2.6a4 4 0 0 0-5.7-5.7l-1.3 1.3"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-2.6 2.6a4 4 0 0 0 5.7 5.7l1.3-1.3"/>'
  };
  function icon(name) {
    var path = ICONS[name] || ICONS.doc;
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  }

  /* ---------- نصوص ثابتة من البيانات ---------- */
  if (site.brand) $('#brand-name').textContent = site.brand;
  if (site.brandLine) $('#brand-line').textContent = site.brandLine;
  if (site.title) document.title = site.title;
  var wa = waLink();
  $('#nav-whatsapp').href = wa;
  $('#year').textContent = ar(new Date().getFullYear());

  /* ---------- الهيرو ---------- */
  var hero = D.hero || {};
  if (hero.eyebrow) $('#hero-eyebrow').textContent = hero.eyebrow;
  if (hero.title) $('#hero-title').textContent = hero.title;
  if (hero.tagline) {
    var tag = el('p', 'hero-tagline', esc(hero.tagline));
    var h1 = $('#hero-title');
    h1.parentNode.insertBefore(tag, h1.nextSibling);
  }
  if (hero.lead) $('#hero-lead').textContent = hero.lead;

  var heroActions = $('#hero-actions');
  [hero.primaryCta, hero.secondaryCta].forEach(function (cta, i) {
    if (!cta || !cta.label) return;
    var a = el('a', 'btn ' + (i === 0 ? 'btn-gold' : 'btn-ghost'), esc(cta.label));
    a.href = cta.href || '#';
    heroActions.appendChild(a);
  });

  var games = list((D.games || {}).items);
  var interviews = list((D.interviews || {}).items);
  var lessons = list((D.lessons || {}).items);
  var filesItems = list((D.files || {}).items);

  var stats = [];
  if (games.length) stats.push([ar(games.length), 'ألعاب تفاعلية']);
  if (lessons.length) stats.push([ar(lessons.length), 'فيديوهات شرح']);
  if (interviews.length) stats.push([ar(interviews.length), 'لقاء تلفزيوني']);
  var statsBox = $('#hero-stats');
  stats.forEach(function (s) {
    var li = document.createElement('li');
    li.appendChild(el('b', null, esc(s[0])));
    li.appendChild(document.createTextNode(' ' + s[1]));
    statsBox.appendChild(li);
  });

  /* مروحة الأغلفة في الهيرو */
  var fan = $('#hero-fan');
  var fanCount = Math.max(1, Math.min(3, hero.fanCovers || 3));
  games.filter(function (g) { return g.cover; }).slice(0, fanCount).forEach(function (g, i) {
    var fig = document.createElement('figure');
    var img = document.createElement('img');
    img.src = g.cover;
    img.alt = '';
    img.loading = i === 0 ? 'eager' : 'lazy';
    fig.appendChild(img);
    fan.appendChild(fig);
  });
  if (!fan.children.length) fan.style.display = 'none';

  /* ---------- التعريف ---------- */
  var about = D.about || {};
  if (about.eyebrow) $('#about-eyebrow').textContent = about.eyebrow;
  if (about.title) $('#about-title').textContent = about.title;
  var aboutText = $('#about-text');
  list(about.paragraphs).forEach(function (p) { aboutText.appendChild(el('p', null, esc(p))); });
  var factsBox = $('#about-facts');
  list(about.facts).forEach(function (f) {
    var li = document.createElement('li');
    li.appendChild(el('span', 'k', esc(f.label)));
    li.appendChild(el('span', 'v', esc(f.value)));
    factsBox.appendChild(li);
  });

  /* ---------- قسم نصّي عام ---------- */
  function head(prefix, cfg) {
    if (!cfg) return;
    var e = $('#' + prefix + '-eyebrow');
    var t = $('#' + prefix + '-title');
    var l = $('#' + prefix + '-lead');
    if (e && cfg.eyebrow) e.textContent = cfg.eyebrow;
    if (t && cfg.title) t.textContent = cfg.title;
    if (l && cfg.lead) l.textContent = cfg.lead;
  }

  /* ---------- معرض الشهادات ---------- */
  var certsCfg = D.certificates || {};
  var certsSection = $('#certificates');
  if (certsSection) {
    if (certsCfg.hidden || !certsCfg.title) {
      certsSection.hidden = true;
    } else {
      head('certificates', certsCfg);
      var certsCta = $('#certificates-cta');
      if (certsCta) {
        certsCta.href = certsCfg.href || 'certificates/';
        if (certsCfg.ctaLabel) certsCta.textContent = certsCfg.ctaLabel;
      }
    }
  }

  /* ---------- الألعاب ---------- */
  var gamesCfg = D.games || {};
  head('games', gamesCfg);
  if (!games.length) $('#games').hidden = true;

  var coming = $('#games-coming');
  if (coming) {
    if (gamesCfg.comingSoon) {
      coming.textContent = gamesCfg.comingSoon;
      coming.hidden = false;
    } else {
      coming.hidden = true;
    }
  }

  var grid = $('#games-grid');
  var stages = [];
  games.forEach(function (g) {
    if (g.stage && stages.indexOf(g.stage) === -1) stages.push(g.stage);
  });

  function gameCard(g) {
    var card = el('a', 'game-card');
    card.href = g.url || '#';
    card.target = '_blank';
    card.rel = 'noopener';
    card.dataset.stage = g.stage || '';

    var media = el('div', 'game-media');
    if (g.cover) {
      var img = document.createElement('img');
      img.src = g.cover;
      img.alt = 'غلاف لعبة ' + (g.grade || '');
      img.loading = 'lazy';
      img.addEventListener('error', function () {
        media.classList.add('no-cover');
        media.innerHTML = '<span>' + esc(g.grade || '') + '</span>';
      });
      media.appendChild(img);
    }
    var body = el('div', 'game-body');
    if (g.grade) body.appendChild(el('span', 'game-grade', esc(g.grade)));
    if (g.title) body.appendChild(el('h3', null, esc(g.title)));
    if (g.note) body.appendChild(el('p', 'note', esc(g.note)));
    body.appendChild(el('span', 'game-play', 'العب الآن <span class="arrow">←</span>'));

    card.appendChild(media);
    card.appendChild(body);
    return card;
  }

  function paintGames(stage) {
    grid.innerHTML = '';
    games.filter(function (g) { return !stage || g.stage === stage; })
      .forEach(function (g) { grid.appendChild(gameCard(g)); });
    revealScan();
  }
  paintGames('');

  if (stages.length > 1) {
    var filter = $('#game-filter');
    var opts = [{ label: 'كل الصفوف', value: '' }].concat(
      stages.map(function (s) { return { label: s, value: s }; })
    );
    opts.forEach(function (o, i) {
      var b = el('button', 'chip', esc(o.label));
      b.type = 'button';
      b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false');
      b.addEventListener('click', function () {
        Array.prototype.forEach.call(filter.children, function (c) {
          c.setAttribute('aria-pressed', 'false');
        });
        b.setAttribute('aria-pressed', 'true');
        paintGames(o.value);
      });
      filter.appendChild(b);
    });
  } else {
    $('#game-filter').hidden = true;
  }

  /* ---------- كارت فيديو (يوتيوب) ---------- */
  function videoCard(item, kind) {
    var card = el('article', 'video-card');
    var frame = el('div', 'video-frame');

    var img = document.createElement('img');
    img.src = ytThumb(item.youtubeId);
    img.alt = '';
    img.loading = 'lazy';
    frame.appendChild(img);

    var btn = el('button', 'video-play');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'شغّل: ' + (item.title || ''));
    btn.appendChild(el('span'));
    btn.addEventListener('click', function () {
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.youtube-nocookie.com/embed/' + item.youtubeId +
        '?autoplay=1&rel=0&modestbranding=1';
      iframe.title = item.title || 'فيديو';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      frame.innerHTML = '';
      frame.appendChild(iframe);
    });
    frame.appendChild(btn);

    var meta = el('div', 'video-meta');
    if (item.program) meta.appendChild(el('span', 'video-program', esc(item.program)));
    if (item.grade) meta.appendChild(el('span', 'video-program', esc(item.grade)));
    if (item.title) meta.appendChild(el('h3', null, esc(item.title)));

    card.appendChild(frame);
    card.appendChild(meta);
    card.dataset.kind = kind || '';
    return card;
  }

  /* ---------- اللقاءات ---------- */
  var interviewsCfg = D.interviews || {};
  head('interviews', interviewsCfg);
  var interviewsGrid = $('#interviews-grid');
  interviews.forEach(function (it) { interviewsGrid.appendChild(videoCard(it, 'interview')); });
  if (!interviews.length) $('#interviews').hidden = true;

  /* ---------- الشروحات ---------- */
  var lessonsCfg = D.lessons || {};
  head('lessons', lessonsCfg);
  var lessonsGrid = $('#lessons-grid');
  lessons.forEach(function (it) { lessonsGrid.appendChild(videoCard(it, 'lesson')); });
  if (!lessons.length) $('#lessons').hidden = true;
  var channel = $('#lessons-channel');
  if (site.youtube) {
    channel.href = site.youtube;
    channel.target = '_blank';
    channel.rel = 'noopener';
  } else {
    channel.parentNode.hidden = true;
  }

  /* ---------- تيك توك ---------- */
  var ttCfg = D.tiktok || {};
  var ttItems = list(ttCfg.items);
  var ttSection = $('#tiktok');
  if (!ttItems.length) {
    if (ttSection) ttSection.hidden = true;
  } else {
    head('tiktok', ttCfg);
    var ttGrid = $('#tiktok-grid');
    var ttHandle = String(ttCfg.handle || '').replace(/^@/, '') || 'gemygad97';
    ttItems.forEach(function (it) {
      var card = el('article', 'tt-card reveal');
      var frame = el('div', 'tt-frame');
      var iframe = document.createElement('iframe');
      iframe.src = 'https://www.tiktok.com/player/v1/' + it.videoId +
        '?autoplay=0&loop=0&rel=0&music_info=0&description=0';
      iframe.title = it.title || 'فيديو تيك توك';
      iframe.loading = 'lazy';
      iframe.allow = 'encrypted-media; picture-in-picture; fullscreen; clipboard-write';
      iframe.allowFullscreen = true;
      frame.appendChild(iframe);
      card.appendChild(frame);

      var meta = el('div', 'tt-meta');
      if (it.type) meta.appendChild(el('span', 'tt-type', esc(it.type)));
      if (it.title) meta.appendChild(el('h3', null, esc(it.title)));
      var open = el('a', 'tt-open', 'افتح على تيك توك <span class="arrow">←</span>');
      open.href = 'https://www.tiktok.com/@' + ttHandle + '/video/' + it.videoId;
      open.target = '_blank';
      open.rel = 'noopener';
      meta.appendChild(open);
      card.appendChild(meta);
      ttGrid.appendChild(card);
    });
    var ttChannel = $('#tiktok-channel');
    if (ttChannel) {
      ttChannel.href = ttCfg.url || site.tiktok || '#';
      ttChannel.target = '_blank';
      ttChannel.rel = 'noopener';
      if (ttCfg.ctaLabel) ttChannel.textContent = ttCfg.ctaLabel;
    }
  }

  /* ---------- الملفات ---------- */
  var filesCfg = D.files || {};
  head('files', filesCfg);
  var filesGrid = $('#files-grid');
  filesItems.forEach(function (f) {
    var card = el('article', 'file-card reveal');
    card.appendChild(el('div', 'file-icon', icon(f.icon)));
    if (f.title) card.appendChild(el('h3', null, esc(f.title)));
    if (f.note) card.appendChild(el('p', null, esc(f.note)));
    filesGrid.appendChild(card);
  });
  if (!filesItems.length) $('#files').hidden = true;

  /* ---------- عيّنات مجانية ---------- */
  var samplesCfg = D.samples || {};
  var sampleItems = list(samplesCfg.items);
  var samplesSection = $('#samples');
  if (!sampleItems.length) {
    if (samplesSection) samplesSection.hidden = true;
  } else {
    head('samples', samplesCfg);
    var samplesGrid = $('#samples-grid');
    sampleItems.forEach(function (it) {
      var card = el('article', 'sample-card reveal');

      var link = el('a', 'sample-media');
      link.href = it.image || '#';
      link.target = '_blank';
      link.rel = 'noopener';
      var img = document.createElement('img');
      img.src = it.image || '';
      img.alt = 'عينة مطوية ' + (it.grade || '');
      img.loading = 'lazy';
      link.appendChild(img);
      link.appendChild(el('span', 'sample-zoom', 'افتح بالحجم الكامل'));
      card.appendChild(link);

      var body = el('div', 'sample-body');
      if (it.grade) body.appendChild(el('span', 'sample-grade', esc(it.grade)));
      if (it.title) body.appendChild(el('h3', null, esc(it.title)));
      var cta = el('a', 'btn btn-dark sample-cta', esc(samplesCfg.ctaLabel || 'اطلب النسخة الكاملة'));
      cta.href = waLink(it.grade ? 'السلام عليكم مستر جاد، عايز النسخة الكاملة — ' + it.grade : '');
      cta.target = '_blank';
      cta.rel = 'noopener';
      body.appendChild(cta);
      card.appendChild(body);

      samplesGrid.appendChild(card);
    });
    var samplesNote = $('#samples-note');
    if (samplesNote) {
      if (samplesCfg.note) samplesNote.textContent = samplesCfg.note;
      else samplesNote.hidden = true;
    }
  }

  /* ---------- التواصل ---------- */
  var contact = D.contact || {};
  head('contact', contact);
  var contactActions = $('#contact-actions');
  var waBtn = el('a', 'btn btn-wa', esc(contact.ctaLabel || 'واتساب'));
  waBtn.href = wa;
  waBtn.target = '_blank';
  waBtn.rel = 'noopener';
  contactActions.appendChild(waBtn);
  if (site.youtube) {
    var ytBtn = el('a', 'btn btn-ghost', esc(contact.youtubeLabel || 'يوتيوب'));
    ytBtn.href = site.youtube;
    ytBtn.target = '_blank';
    ytBtn.rel = 'noopener';
    contactActions.appendChild(ytBtn);
  }
  if (site.tiktok) {
    var tkBtn = el('a', 'btn btn-ghost', esc(contact.tiktokLabel || 'تيك توك'));
    tkBtn.href = site.tiktok;
    tkBtn.target = '_blank';
    tkBtn.rel = 'noopener';
    contactActions.appendChild(tkBtn);
  }
  if (site.facebook) {
    var fbBtn = el('a', 'btn btn-ghost', esc(contact.facebookLabel || 'فيسبوك'));
    fbBtn.href = site.facebook;
    fbBtn.target = '_blank';
    fbBtn.rel = 'noopener';
    contactActions.appendChild(fbBtn);
  }
  if (site.phone) {
    var ph = el('a', 'contact-phone', esc(site.phone));
    ph.href = 'tel:' + String(site.phone).replace(/\s/g, '');
    ph.dir = 'ltr';
    contactActions.appendChild(ph);
  }

  /* ---------- الفوتر ---------- */
  var footer = D.footer || {};
  if (site.name) $('#footer-name').textContent = site.name;
  if (footer.line) $('#footer-line').textContent = footer.line;
  if (footer.rights) $('#footer-rights').textContent = footer.rights;
  var fl = $('#footer-links');
  var navLinks = [['#about', 'التعريف'], ['#games', 'الألعاب'], ['#certificates', 'الشهادات'], ['#interviews', 'اللقاءات'], ['#lessons', 'الشروحات'], ['#files', 'المراجعات']];
  navLinks.forEach(function (l) {
    var a = el('a', null, esc(l[1]));
    a.href = l[0];
    fl.appendChild(a);
  });
  var waFoot = el('a', null, 'واتساب');
  waFoot.href = wa;
  waFoot.target = '_blank';
  waFoot.rel = 'noopener';
  fl.appendChild(waFoot);
  if (site.youtube) {
    var ytFoot = el('a', null, 'يوتيوب');
    ytFoot.href = site.youtube;
    ytFoot.target = '_blank';
    ytFoot.rel = 'noopener';
    fl.appendChild(ytFoot);
  }
  if (site.tiktok) {
    var tkFoot = el('a', null, 'تيك توك');
    tkFoot.href = site.tiktok;
    tkFoot.target = '_blank';
    tkFoot.rel = 'noopener';
    fl.appendChild(tkFoot);
  }

  if (site.facebook) {
    var fbFoot = el('a', null, 'فيسبوك');
    fbFoot.href = site.facebook;
    fbFoot.target = '_blank';
    fbFoot.rel = 'noopener';
    fl.appendChild(fbFoot);
  }

  /* ---------- الهيدر والقائمة ---------- */
  var header = $('#site-header');
  var burger = $('#burger');
  burger.addEventListener('click', function () {
    var open = header.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  Array.prototype.forEach.call(document.querySelectorAll('#nav a'), function (a) {
    a.addEventListener('click', function () {
      header.classList.remove('nav-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
  var onScroll = function () {
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- ظهور العناصر مع السكرول ---------- */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  }
  function revealScan() {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal, .game-card'), function (n) {
      if (n.classList.contains('in')) return;
      if (io) io.observe(n); else n.classList.add('in');
    });
  }
  revealScan();
})();
