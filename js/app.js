(function () {
  'use strict';
  var A = window.ANAT;
  var main = document.getElementById('main');
  var KEY = 'anat30.v1';
  var COMMONS = 'https://commons.wikimedia.org/wiki/';

  A.lessons.sort(function (a, b) { return a.hour - b.hour; });
  var modById = {};
  A.modules.forEach(function (m) { modById[m.id] = m; });

  /* ---------- state ---------- */
  var S = load();
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && typeof s === 'object') { s.done = s.done || {}; s.secs = s.secs || {}; s.score = s.score || {}; s.box = s.box || {}; return s; }
    } catch (e) { /* first visit or private mode */ }
    return { done: {}, secs: {}, score: {}, box: {} };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* storage unavailable */ } }

  /* ---------- theme ---------- */
  var TKEY = 'anat30.theme';
  try { if (localStorage.getItem(TKEY) === 'dark') document.documentElement.setAttribute('data-theme', 'dark'); } catch (e) { /* storage unavailable */ }
  var themeBtn = document.getElementById('theme');
  function themeLabel() { var dark = document.documentElement.getAttribute('data-theme') === 'dark'; themeBtn.setAttribute('aria-pressed', dark); themeBtn.querySelector('span').textContent = dark ? 'Day mode' : 'Night mode'; }
  if (themeBtn) {
    themeLabel();
    themeBtn.addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', 'dark');
      try { localStorage.setItem(TKEY, dark ? 'light' : 'dark'); } catch (e) { /* storage unavailable */ }
      themeLabel();
    });
  }
  var ARR = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var ARL = '<svg class="arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function strip(h) { return String(h || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function el(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
  function fmt(secs) { var m = Math.floor(secs / 60), s = secs % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function totalSecs() { var t = 0; for (var k in S.secs) t += S.secs[k]; return t; }
  function doneCount() { return A.lessons.filter(function (l) { return S.done[l.id]; }).length; }
  function lessonByHour(h) { for (var i = 0; i < A.lessons.length; i++) if (A.lessons[i].hour === h) return A.lessons[i]; return null; }
  function nextLesson() { for (var i = 0; i < A.lessons.length; i++) if (!S.done[A.lessons[i].id]) return A.lessons[i]; return A.lessons[0]; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function commonsSrc(file, w) { var emb = window.ANAT_IMG && window.ANAT_IMG[file]; if (emb) return emb; return COMMONS + 'Special:FilePath/' + encodeURIComponent(file.replace(/ /g, '_')) + '?width=' + (w || 900); }
  function starBurst(x, y) {
    var s = document.createElement('i'); s.className = 'star'; s.style.left = (x - 14) + 'px'; s.style.top = (y - 14) + 'px';
    document.body.appendChild(s); setTimeout(function () { s.remove(); }, 500);
    var d = document.querySelector('.brand__dot'); if (d) { d.classList.remove('is-pop'); void d.offsetWidth; d.classList.add('is-pop'); }
  }

  function railMeter() {
    var d = doneCount(), n = A.lessons.length, hrs = (totalSecs() / 3600);
    document.getElementById('railMeter').innerHTML =
      '<span class="mono">Hours done</span><br><b>' + d + '</b> <span class="muted">/ ' + n + '</span>' +
      '<div class="bar" role="img" aria-label="' + d + ' of ' + n + ' hours complete"><i style="--p:' + (n ? d / n : 0) + '"></i></div>' +
      '<p class="muted" style="margin:.6rem 0 0;font-size:.8rem">' + hrs.toFixed(1) + ' h on the clock</p>';
  }

  /* ---------- timer ---------- */
  var tick = null, current = null;
  function startClock(lesson) {
    stopClock(); current = lesson;
    tick = setInterval(function () {
      if (document.hidden || !current) return;
      S.secs[current.id] = (S.secs[current.id] || 0) + 1;
      var c = document.getElementById('clock'); if (c) c.textContent = fmt(S.secs[current.id]) + ' / 60:00';
      if (S.secs[current.id] % 15 === 0) save();
    }, 1000);
  }
  function stopClock() { if (tick) { clearInterval(tick); tick = null; save(); } current = null; }

  /* ---------- zoom ---------- */
  var zoom = document.getElementById('zoom'), zoomBody = document.getElementById('zoomBody');
  function openZoom(node) { zoomBody.innerHTML = ''; zoomBody.appendChild(node); if (zoom.showModal) zoom.showModal(); }
  zoom.addEventListener('click', function (e) { if (e.target === zoom || e.target.hasAttribute('data-close')) zoom.close(); });

  /* ---------- block renderers ---------- */
  var R = {};
  R.story = function (b) { return '<div class="story prose">' + b.html + '</div>'; };
  R.text = function (b) { return '<div class="card prose">' + b.html + '</div>'; };
  R.facts = function (b) { return '<div class="card"><ul class="facts prose">' + b.items.map(function (i) { return '<li>' + i + '</li>'; }).join('') + '</ul></div>'; };
  R.table = function (b) {
    return '<div class="tbl-wrap"><table><thead><tr>' + b.head.map(function (h) { return '<th scope="col">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
      b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  };
  R.mnemonic = function (b) { return '<div class="mnemo"><div class="mnemo__text">' + b.text + '</div><div class="prose">' + (b.expand || '') + '</div></div>'; };
  R.clinical = function (b) { return '<div class="clin">' + b.items.map(function (i) { return '<article><h3>' + i.h + '</h3><p>' + i.p + '</p></article>'; }).join('') + '</div>'; };
  R.reveal = function (b) {
    return '<button class="reveal" type="button" aria-expanded="false"><span class="reveal__q">' + b.q + '</span><span class="reveal__hint">Think first, then tap to check</span><span class="reveal__a prose">' + b.a + '</span></button>';
  };
  R.steps = function (b) {
    return '<div class="card steps"><ol class="steps__list">' + b.items.map(function (i, n) { return '<li' + (n ? ' hidden' : '') + '><div><h3>' + i.h + '</h3><p>' + i.p + '</p></div></li>'; }).join('') +
      '</ol><div class="steps__ctl"><button class="btn btn--sm" type="button" data-step>Next step</button><span class="mono muted" data-count>1 / ' + b.items.length + '</span></div></div>';
  };
  R.fig = function (b) {
    var hs = b.hotspots || [];
    return '<figure class="fig" data-fig>' +
      '<div class="fig__bar"><span class="fig__tip">Tap the picture</span><span class="spacer"></span>' +
      (hs.length > 2 ? '<span class="seg"><button type="button" data-mode="explore" aria-pressed="true">Explore</button><button type="button" data-mode="test" aria-pressed="false">Test me</button></span>' : '') +
      '<button class="btn btn--soft btn--sm" type="button" data-zoom>Enlarge</button></div>' +
      '<div class="fig__stage sheet">' + b.svg + '</div>' +
      (hs.length ? '<div class="fig__panel" aria-live="polite"><b>Tap any coloured part</b><p>Each structure tells you what it is and why examiners love it.</p></div>' : '') +
      (b.caption ? '<figcaption>' + b.caption + '</figcaption>' : '') + '</figure>';
  };
  R.photo = function (b) {
    var page = COMMONS + 'File:' + encodeURIComponent(b.file.replace(/ /g, '_'));
    return '<figure class="photo"><button class="photo__img" type="button" data-photo="' + esc(b.file) + '" aria-label="Enlarge: ' + esc(strip(b.caption)) + '">' +
      '<img loading="lazy" decoding="async" alt="' + esc(b.alt || strip(b.caption)) + '" src="' + commonsSrc(b.file, 900) + '"></button>' +
      '<figcaption><b>Real thing.</b> ' + b.caption + '<span class="photo__credit">Image: ' + esc(b.credit || 'Wikimedia Commons') + ' · <a href="' + page + '" target="_blank" rel="noopener">source and licence</a></span></figcaption></figure>';
  };
  var TAGS = { story: ['Start here', 'c-a'], fig: ['Picture', 'c-b'], photo: ['Real image', 'c-d'], steps: ['Build it up', 'c-a'], facts: ['High yield', 'c-c'], table: ['Table', 'c-e'], mnemonic: ['Memory hook', 'c-e'], clinical: ['Clinical', 'c-c'], reveal: ['Check yourself', 'c-b'], text: ['Explain', 'c-a'] };

  function renderBlock(b, i) {
    var fn = R[b.t]; if (!fn) return '';
    var tag = TAGS[b.t] || ['', ''];
    return '<section class="blk" id="b' + i + '">' + (b.title ? '<h2><span class="chip tag ' + tag[1] + '"><i>' + (i < 9 ? '0' : '') + (i + 1) + '</i> ' + tag[0] + '</span> ' + b.title + '</h2>' : '') + fn(b) + '</section>';
  }

  /* ---------- figure behaviour ---------- */
  function wireFig(fig, block) {
    var svg = fig.querySelector('.fig__stage svg'); if (!svg) return;
    svg.setAttribute('role', 'group'); svg.setAttribute('aria-label', strip(block.title || block.caption || 'Diagram'));
    var panel = fig.querySelector('.fig__panel'), stage = fig.querySelector('.fig__stage');
    var map = {}; (block.hotspots || []).forEach(function (h) { map[h.id] = h; });
    var nodes = [].slice.call(svg.querySelectorAll('[data-hs]'));
    var ids = []; nodes.forEach(function (n) { var k = n.getAttribute('data-hs'); if (map[k] && ids.indexOf(k) < 0) ids.push(k); });
    var seen = {};
    nodes.forEach(function (n) {
      var k = n.getAttribute('data-hs'); if (!map[k]) { n.removeAttribute('data-hs'); return; }
      if (!seen[k]) { seen[k] = 1; n.setAttribute('tabindex', '0'); n.setAttribute('role', 'button'); n.setAttribute('aria-label', strip(map[k].label)); }
    });
    var mode = 'explore', queue = [], target = null, right = 0, tries = 0;
    function select(k) {
      svg.classList.toggle('has-sel', !!k);
      nodes.forEach(function (n) { n.classList.toggle('is-on', n.getAttribute('data-hs') === k); });
    }
    function say(cls, title, text) { if (!panel) return; panel.className = 'fig__panel' + (cls ? ' ' + cls : ''); panel.innerHTML = '<b>' + title + '</b><p>' + (text || '') + '</p>'; }
    function ask() {
      if (!queue.length) { say('is-right', 'Done: ' + right + ' of ' + ids.length + ' first try', 'Switch back to Explore, or hit Test me again for a new order.'); target = null; select(null); return; }
      target = queue.shift(); tries = 0; select(null);
      say('', 'Find: ' + map[target].label, 'Labels are hidden. Tap the structure on the picture.');
    }
    function setMode(m) {
      mode = m; fig.classList.toggle('is-test', m === 'test');
      [].forEach.call(fig.querySelectorAll('[data-mode]'), function (b) { var on = b.getAttribute('data-mode') === m; b.setAttribute('aria-pressed', on); b.classList.toggle('is-on', on); });
      if (m === 'test') { queue = shuffle(ids); right = 0; ask(); }
      else { select(null); say('', 'Tap any coloured part', 'Each structure tells you what it is and why examiners love it.'); }
    }
    function hit(k, ev) {
      if (!map[k]) return;
      if (mode === 'explore') { select(k); say('', map[k].label, map[k].text); return; }
      if (!target) return;
      if (k === target) {
        if (tries === 0) right++;
        select(k); say('is-right', 'Yes. ' + map[k].label, map[k].text);
        if (ev && ev.clientX) starBurst(ev.clientX, ev.clientY);
        setTimeout(ask, 1700);
      } else {
        tries++; stage.classList.remove('is-nudge'); void stage.offsetWidth; stage.classList.add('is-nudge');
        say('is-wrong', 'Not that one. That is ' + map[k].label, 'Still looking for: ' + map[target].label);
      }
    }
    svg.addEventListener('click', function (e) { var n = e.target.closest('[data-hs]'); if (n) hit(n.getAttribute('data-hs'), e); });
    svg.addEventListener('keydown', function (e) { if (e.key !== 'Enter' && e.key !== ' ') return; var n = e.target.closest('[data-hs]'); if (n) { e.preventDefault(); hit(n.getAttribute('data-hs'), null); } });
    fig.addEventListener('click', function (e) {
      var m = e.target.closest('[data-mode]'); if (m) setMode(m.getAttribute('data-mode'));
      if (e.target.closest('[data-zoom]')) { var c = svg.cloneNode(true); c.classList.remove('has-sel'); [].forEach.call(c.querySelectorAll('.is-on'), function (n) { n.classList.remove('is-on'); }); openZoom(c); }
    });
    if (fig.querySelector('[data-mode="explore"]')) fig.querySelector('[data-mode="explore"]').classList.add('is-on');
  }

  function wirePhotos(root) {
    [].forEach.call(root.querySelectorAll('.photo img, .atlas__pic img'), function (img) {
      img.addEventListener('error', function () {
        var f = img.closest('.photo');
        if (f) { f.classList.add('is-missing'); img.parentNode.disabled = true; img.parentNode.innerHTML = 'This photo loads from Wikimedia Commons and needs an internet connection. Use the source link below to open it.'; }
        else { img.replaceWith(document.createTextNode('Photo (needs internet)')); }
      });
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-photo]'); if (!b || b.disabled) return;
      var im = new Image(); im.alt = b.getAttribute('aria-label') || ''; im.src = commonsSrc(b.getAttribute('data-photo'), 1600); openZoom(im);
    });
  }

  /* ---------- quiz engine ---------- */
  function runQuiz(host, items, opts) {
    opts = opts || {};
    var i = 0, score = 0, order = items.map(function (q) {
      var idx = shuffle(q.opts.map(function (_, n) { return n; }));
      return { q: q, idx: idx };
    });
    function show() {
      if (i >= order.length) return finish();
      var it = order[i], q = it.q;
      host.innerHTML = '<div class="quiz"><div class="quiz__meta"><span class="mono">Question ' + (i + 1) + ' of ' + order.length + '</span><span class="mono">' + (q.src ? esc(q.src) + ' · ' : '') + 'Score ' + score + '</span></div><div class="bar" aria-hidden="true"><i style="--p:' + (i / order.length) + '"></i></div>' +
        '<p class="quiz__q">' + q.q + '</p><div class="opts">' +
        it.idx.map(function (n, k) { return '<button class="opt" type="button" data-n="' + n + '"><b>' + 'ABCD'.charAt(k) + '</b><span>' + q.opts[n] + '</span></button>'; }).join('') +
        '</div><div class="quiz__after"></div></div>';
    }
    function finish() {
      var pct = Math.round(100 * score / order.length);
      host.innerHTML = '<div class="quiz"><div class="score"><span class="mono">Your score</span><b>' + score + '/' + order.length + '</b><p class="muted">' +
        (pct >= 80 ? 'Solid. This hour is in the bag.' : pct >= 60 ? 'Passed. Skim the red ones once more tonight.' : 'Not yet. Re-read the high-yield boxes and try again.') + '</p>' +
        '<div class="quiz__foot" style="justify-content:center"><button class="btn btn--soft" type="button" data-again>Try again</button></div></div></div>';
      if (opts.onDone) opts.onDone(score, order.length, host);
    }
    host.onclick = function (e) {
      var o = e.target.closest('.opt');
      if (o && !o.disabled) {
        var it = order[i], n = +o.getAttribute('data-n'), ok = n === it.q.ans;
        [].forEach.call(host.querySelectorAll('.opt'), function (b) { b.disabled = true; if (+b.getAttribute('data-n') === it.q.ans) b.classList.add('is-right'); });
        if (ok) { score++; starBurst(e.clientX, e.clientY); } else o.classList.add('is-wrong');
        host.querySelector('.quiz__after').innerHTML = '<div class="quiz__why prose" aria-live="polite"><p><b>' + (ok ? 'Correct.' : 'Not quite.') + '</b> ' + (it.q.why || '') + '</p></div>' +
          '<div class="quiz__foot"><button class="btn" type="button" data-next>' + (i + 1 < order.length ? 'Next question' : 'See score') + '</button></div>';
        host.querySelector('[data-next]').focus();
        return;
      }
      if (e.target.closest('[data-next]')) { i++; show(); return; }
      if (e.target.closest('[data-again]')) { runQuiz(host, items, opts); }
    };
    show();
  }

  /* ---------- views ---------- */
  function bodyMap() {
    function rg(id, shape, px, py, label, lead) {
      var m = modById[id]; if (!m) return '';
      var ls = A.lessons.filter(function (l) { return l.module === id; });
      var d = ls.filter(function (l) { return S.done[l.id]; }).length, n = ls.length, w = 118;
      return '<a class="rg c-' + m.c + (n && d === n ? ' is-full' : '') + '" href="#/hour/' + (ls[0] ? ls[0].hour : 1) + '" aria-label="' + esc(m.name) + ', ' + d + ' of ' + n + ' hours done">' + shape +
        (lead ? '<path class="lead" d="' + lead + '"/>' : '') +
        '<rect class="pill" x="' + (px - w / 2) + '" y="' + (py - 19) + '" width="' + w + '" height="38" rx="19"/>' +
        '<text x="' + px + '" y="' + (py - 2) + '" text-anchor="middle">' + esc(label) + '</text><text class="pc" x="' + px + '" y="' + (py + 12) + '" text-anchor="middle">' + d + ' of ' + n + ' hours</text></a>';
    }
    var arm = 'M171 136c-18 3-29 14-33 34l-17 112c-2 15 17 19 21 5l20-88 13-44z', leg = 'M177 330h41l-3 104-5 78c-1 11-24 11-25 0l-6-78z';
    return '<div class="bodymap sheet"><svg viewBox="0 0 460 540" role="group" aria-label="Body map: choose a region">' +
      '<g transform="translate(10 0)">' +
      rg('lowerlimb', '<path class="shape" d="' + leg + '"/><path class="shape" transform="translate(440 0) scale(-1 1)" d="' + leg + '"/><path class="ink" d="M186 420h24M230 420h24"/>', 64, 440, 'Lower limb', 'M124 440h56') +
      rg('pelvis', '<path class="shape" d="M173 282h94l-3 46h-88z"/><path class="ink" d="M196 300c8 12 40 12 48 0"/>', 386, 330, 'Pelvis', 'M266 308c30 0 40 20 62 22') +
      rg('abdomen', '<path class="shape" d="M176 214h88l3 66h-94z"/><path class="ink" d="M220 228v40M200 244h40"/>', 386, 252, 'Abdomen', 'M266 250h62') +
      rg('thorax', '<path class="shape" d="M168 132c24-10 80-10 104 0l-8 80h-88z"/><path class="ink" d="M190 156c20 8 40 8 60 0M188 174c22 8 42 8 64 0M190 192c20 7 40 7 60 0"/>', 64, 190, 'Thorax', 'M124 190h50') +
      rg('upperlimb', '<path class="shape" d="' + arm + '"/><path class="shape" transform="translate(440 0) scale(-1 1)" d="' + arm + '"/>', 386, 170, 'Upper limb', 'M304 190c10-14 16-20 24-20') +
      rg('headneck', '<path class="shape" d="M206 100h28v26h-28z"/><ellipse class="shape" cx="220" cy="64" rx="36" ry="42"/><path class="ink" d="M206 78c8 8 20 8 28 0"/><circle class="ink" cx="206" cy="62" r="2.5"/><circle class="ink" cx="234" cy="62" r="2.5"/>', 64, 96, 'Head & neck', 'M124 96h60') +
      rg('neuro', '<path class="shape" d="M188 50c2-18 16-28 32-28s30 10 32 28c-20 6-44 6-64 0z"/><path class="ink" d="M204 34c6 6 4 10 10 12M222 28c-2 8 6 10 4 18M238 36c-6 4-2 8-8 10"/>', 386, 40, 'Brain & cord', 'M252 40h76') +
      rg('embryology', '<circle class="shape" cx="64" cy="296" r="24"/><circle class="shape" cx="56" cy="290" r="8"/><circle class="shape" cx="72" cy="302" r="8"/>', 64, 344, 'Embryology', '') +
      rg('histology', '<path class="shape" d="M364 410l22-13 22 13v25l-22 13-22-13z"/><circle class="shape" cx="386" cy="422" r="7"/>', 386, 474, 'Histology', '') +
      '</g></svg><p class="bodymap__hint">Tap a region to open its first hour.</p></div>';
  }

  function thumb(l) { for (var i = 0; i < l.blocks.length; i++) if (l.blocks[i].t === 'fig') return l.blocks[i].svg; return ''; }
  function count(l, t) { return l.blocks.filter(function (b) { return b.t === t; }).length; }

  function viewHome() {
    var n = A.lessons.length, d = doneCount(), nx = nextLesson(), hrs = totalSecs() / 3600;
    var figs = 0, qs = 0; A.lessons.forEach(function (l) { qs += (l.quiz || []).length; (l.blocks || []).forEach(function (b) { if (b.t === 'fig' || b.t === 'photo') figs++; }); });
    var h = '<div class="wrap"><section class="hero"><div>' +
      '<span class="kicker">NEET PG · ' + n + ' hours · ' + A.modules.length + ' regions</span>' +
      '<h1>All of anatomy, <u>one picture</u> at a time.</h1>' +
      '<p>Every hour starts with a plain-words story, shows you the structure, lets you tap it, then checks you with exam-style questions.</p>' +
      '<div class="hero__cta">' + (nx ? '<a class="btn btn--ink btn--lg" href="#/hour/' + nx.hour + '">' + (d ? 'Continue: Hour ' + nx.hour : 'Start Hour 1') + ARR + '</a>' : '') + '<a class="btn btn--soft" href="#/atlas">Browse the atlas</a></div>' +
      '</div>' + bodyMap() + '</section>' +
      '<section class="tiles" aria-label="Your numbers"><div class="tile c-a"><b>' + d + '<small> / ' + n + '</small></b><span>hours finished</span></div>' +
      '<div class="tile c-b"><b>' + hrs.toFixed(1) + '<small> h</small></b><span>on the clock</span></div>' +
      '<div class="tile c-d"><b>' + figs + '</b><span>pictures to tap</span></div><div class="tile c-c"><b>' + qs + '</b><span>practice MCQs</span></div></section>' +
      '<section class="track" aria-label="All thirty hours"><div class="track__head"><h2>Your ' + n + ' hours</h2><span class="mono muted">' + (d === n ? 'All done' : 'Next up: hour ' + nx.hour) + '</span></div><div class="track__dots">' +
      A.lessons.map(function (l) { var m = modById[l.module] || { c: 'a' }; return '<a class="dotn c-' + m.c + (S.done[l.id] ? ' is-done' : '') + (nx && l.id === nx.id && d < n ? ' is-next' : '') + '" href="#/hour/' + l.hour + '" title="Hour ' + l.hour + ': ' + esc(l.title) + '" aria-label="Hour ' + l.hour + ': ' + esc(l.title) + (S.done[l.id] ? ' (done)' : '') + '">' + l.hour + '</a>'; }).join('') +
      '</div></section>';
    var mi = 0;
    A.modules.forEach(function (m) {
      var ls = A.lessons.filter(function (l) { return l.module === m.id; }); if (!ls.length) return;
      var md = ls.filter(function (l) { return S.done[l.id]; }).length; mi++;
      h += '<section class="mod c-' + m.c + '" id="mod-' + m.id + '"><div class="mod__head"><span class="mod__no" aria-hidden="true">' + (mi < 10 ? '0' : '') + mi + '</span><div><h2>' + esc(m.name) + '</h2><p>' + m.blurb + '</p></div>' +
        '<div class="mod__prog"><span class="mono">' + md + ' of ' + ls.length + ' done</span><div class="bar" aria-hidden="true"><i style="--p:' + (md / ls.length) + '"></i></div></div></div><div class="hours">' +
        ls.map(function (l) {
          var sc = S.score[l.id];
          return '<a class="hour' + (S.done[l.id] ? ' is-done' : '') + '" href="#/hour/' + l.hour + '"><div class="hour__thumb sheet" aria-hidden="true">' + thumb(l) + '</div><div class="hour__body"><span class="hour__n" aria-hidden="true">' + l.hour + '</span><h3><span class="vh">Hour ' + l.hour + ': </span>' + esc(l.title) + '</h3><p>' + esc(l.hook) + '</p>' +
            '<div class="hour__meta">' + (S.done[l.id] ? '<span class="ok">Done</span>' : '') + (sc ? '<span class="ok">Quiz ' + sc[0] + '/' + sc[1] + '</span>' : '') + (S.secs[l.id] >= 60 ? '<span>' + Math.round(S.secs[l.id] / 60) + ' min</span>' : '') +
            '<span>' + count(l, 'fig') + ' diagrams</span><span>' + (l.quiz || []).length + ' MCQs</span></div></div></a>';
        }).join('') + '</div></section>';
    });
    h += '</div>';
    main.innerHTML = h;
  }

  var onScroll = null;
  function viewLesson(hour) {
    var L = lessonByHour(hour); if (!L) return viewHome();
    var m = modById[L.module] || { name: '', c: 'a' };
    var titled = L.blocks.map(function (b, i) { return b.title ? '<a class="chip c-' + m.c + '" href="#b' + i + '" data-jump="b' + i + '">' + esc(strip(b.title)) + '</a>' : ''; }).join('');
    var prev = lessonByHour(hour - 1), next = lessonByHour(hour + 1);
    main.innerHTML = '<div class="narrow c-' + m.c + '">' +
      '<div class="lbar"><a class="btn btn--soft btn--sm" href="#/">' + ARL + 'All hours</a><span class="lbar__title">Hour ' + L.hour + ' · ' + esc(L.title) + '</span><span class="clock" id="clock" title="Time spent on this hour">' + fmt(S.secs[L.id] || 0) + ' / 60:00</span><div class="lbar__prog" aria-hidden="true"><i id="readBar"></i></div></div>' +
      '<header class="lesson-head"><span class="lesson-head__n" aria-hidden="true">' + L.hour + '</span><span class="chip">Hour ' + L.hour + ' of ' + A.lessons.length + ' · ' + esc(m.name) + '</span><h1>' + esc(L.title) + '</h1><p class="hook">' + esc(L.hook) + '</p>' +
      '<div class="lesson-head__meta"><span>' + count(L, 'fig') + ' tap-diagrams</span><span>' + count(L, 'photo') + ' real images</span><span>' + (L.quiz || []).length + ' MCQs</span><span>' + (L.cards || []).length + ' flashcards</span></div><details class="tocbox"><summary>In this hour: ' + L.blocks.length + ' short parts, then a quiz</summary><nav class="toc" aria-label="In this hour">' + titled + '<a class="chip c-c" href="#quiz" data-jump="quiz">Quiz</a></nav></details></header>' +
      L.blocks.map(renderBlock).join('') +
      '<section class="blk" id="quiz"><h2><span class="chip tag c-c">Exam check</span> ' + (L.quiz || []).length + ' questions to close the hour</h2><div id="quizHost"></div></section>' +
      '<div class="lesson-nav">' + (prev ? '<a class="btn btn--soft" href="#/hour/' + prev.hour + '">' + ARL + 'Hour ' + prev.hour + '</a>' : '<span></span>') +
      '<button class="btn btn--soft" type="button" id="markDone">' + (S.done[L.id] ? 'Marked done' : 'Mark hour done') + '</button>' +
      (next ? '<a class="btn" href="#/hour/' + next.hour + '">Hour ' + next.hour + ARR + '</a>' : '<a class="btn" href="#/">Back to the path</a>') + '</div></div>';

    [].forEach.call(main.querySelectorAll('[data-fig]'), function (f) { var i = +f.closest('.blk').id.slice(1); wireFig(f, L.blocks[i]); });
    wirePhotos(main);
    main.addEventListener('click', function (e) {
      var j = e.target.closest('[data-jump]'); if (j) { e.preventDefault(); var t = document.getElementById(j.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      var r = e.target.closest('.reveal'); if (r) { r.setAttribute('aria-expanded', r.getAttribute('aria-expanded') !== 'true'); return; }
      var s = e.target.closest('[data-step]');
      if (s) {
        var box = s.closest('.steps'), lis = box.querySelectorAll('li'), hid = box.querySelector('li[hidden]');
        if (hid) { hid.hidden = false; hid.classList.add('is-new'); }
        else { [].forEach.call(lis, function (li, n) { li.hidden = n > 0; li.classList.remove('is-new'); }); }
        var shown = box.querySelectorAll('li:not([hidden])').length;
        box.querySelector('[data-count]').textContent = shown + ' / ' + lis.length;
        s.textContent = shown === lis.length ? 'Start over' : 'Next step';
        return;
      }
      if (e.target.id === 'markDone') { S.done[L.id] = !S.done[L.id]; save(); railMeter(); e.target.textContent = S.done[L.id] ? 'Marked done' : 'Mark hour done'; if (S.done[L.id]) starBurst(e.clientX, e.clientY); }
    });
    runQuiz(document.getElementById('quizHost'), L.quiz || [], {
      onDone: function (sc, n) {
        var best = S.score[L.id]; if (!best || sc >= best[0]) S.score[L.id] = [sc, n];
        if (sc / n >= 0.6) { S.done[L.id] = true; var b = document.getElementById('markDone'); if (b) b.textContent = 'Marked done'; }
        save(); railMeter();
      }
    });
    startClock(L);
    onScroll = function () {
      var bar = document.getElementById('readBar'); if (!bar) return;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  function viewAtlas() {
    var h = '<div class="wrap"><header class="page-head"><h1>Atlas</h1><p class="muted">Every diagram and photo in the course. Open one to jump straight into its lesson.</p></header>';
    A.modules.forEach(function (m) {
      var items = [];
      A.lessons.forEach(function (l) { if (l.module !== m.id) return; l.blocks.forEach(function (b, i) { if (b.t === 'fig' || b.t === 'photo') items.push({ l: l, b: b, i: i }); }); });
      if (!items.length) return;
      h += '<section class="mod c-' + m.c + '"><div class="mod__head"><h2>' + esc(m.name) + '</h2><span class="chip">' + items.length + ' pictures</span></div><div class="atlas">' +
        items.map(function (x) {
          var pic = x.b.t === 'fig' ? x.b.svg : '<img loading="lazy" alt="" src="' + commonsSrc(x.b.file, 480) + '">';
          return '<a class="atlas__item" href="#/hour/' + x.l.hour + '/b' + x.i + '"><div class="atlas__pic sheet">' + pic + '</div><div class="atlas__cap">' + esc(strip(x.b.title || x.b.caption)) + '<small>Hour ' + x.l.hour + ' · ' + (x.b.t === 'fig' ? 'interactive diagram' : 'photo') + '</small></div></a>';
        }).join('') + '</div></section>';
    });
    main.innerHTML = h + '</div>';
    wirePhotos(main);
  }

  function modulePicker(sel) {
    return '<div class="picker" role="group" aria-label="Choose regions"><button class="btn btn--soft btn--sm' + (sel === 'all' ? ' is-on' : '') + '" type="button" data-pick="all" aria-pressed="' + (sel === 'all') + '">Everything</button>' +
      '<button class="btn btn--soft btn--sm' + (sel === 'done' ? ' is-on' : '') + '" type="button" data-pick="done" aria-pressed="' + (sel === 'done') + '">Hours I finished</button>' +
      A.modules.map(function (m) { return '<button class="btn btn--soft btn--sm' + (sel === m.id ? ' is-on' : '') + '" type="button" data-pick="' + m.id + '" aria-pressed="' + (sel === m.id) + '">' + esc(m.short || m.name) + '</button>'; }).join('') + '</div>';
  }
  function pickLessons(sel) {
    return A.lessons.filter(function (l) { return sel === 'all' ? true : sel === 'done' ? S.done[l.id] : l.module === sel; });
  }

  function viewCards(sel) {
    sel = sel || 'all';
    var deck = [];
    pickLessons(sel).forEach(function (l) { (l.cards || []).forEach(function (c, i) { deck.push({ id: l.id + ':' + i, q: c.q, a: c.a, hour: l.hour }); }); });
    deck = shuffle(deck).sort(function (a, b) { return (S.box[a.id] || 0) - (S.box[b.id] || 0); });
    var known = deck.filter(function (c) { return (S.box[c.id] || 0) >= 2; }).length;
    main.innerHTML = '<div class="narrow"><header class="page-head"><h1>Flashcards</h1><p class="muted">Weakest cards come first. Say the answer out loud before you flip.</p></header>' + modulePicker(sel) +
      (deck.length ? '<p class="mono muted" id="cardMeta"></p><div class="flash"><button class="flash__card" type="button" id="card" aria-live="polite"></button></div>' +
        '<div class="flash__ctl"><button class="btn btn--soft" type="button" id="again">Again</button><button class="btn" type="button" id="got">Got it</button></div>'
        : '<div class="empty">No cards here yet. Finish an hour first, or pick another region.</div>') + '</div>';
    main.querySelector('.picker').addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) viewCards(b.getAttribute('data-pick')); });
    if (!deck.length) return;
    var i = 0, back = false, card = document.getElementById('card');
    function show() {
      var c = deck[i % deck.length];
      card.classList.toggle('is-back', back);
      card.innerHTML = '<span>' + (back ? c.a : c.q) + '<small>' + (back ? 'Hour ' + c.hour + ' · tap to see the question' : 'Tap to flip') + '</small></span>';
      document.getElementById('cardMeta').textContent = 'Card ' + ((i % deck.length) + 1) + ' of ' + deck.length + ' · ' + known + ' known';
    }
    card.onclick = function () { back = !back; show(); card.classList.remove('is-flip'); void card.offsetWidth; card.classList.add('is-flip'); };
    function grade(ok, e) {
      var c = deck[i % deck.length], was = S.box[c.id] || 0;
      S.box[c.id] = ok ? Math.min(was + 1, 3) : 0;
      if (ok && was < 2 && S.box[c.id] >= 2) { known++; starBurst(e.clientX, e.clientY); }
      if (!ok && was >= 2) known--;
      save(); i++; back = false; show();
    }
    document.getElementById('got').onclick = function (e) { grade(true, e); };
    document.getElementById('again').onclick = function (e) { grade(false, e); };
    show();
  }

  function viewQuiz(sel) {
    sel = sel || 'all';
    var pool = [];
    pickLessons(sel).forEach(function (l) { (l.quiz || []).forEach(function (q) { pool.push({ q: q.q, opts: q.opts, ans: q.ans, why: q.why, src: 'Hour ' + l.hour }); }); });
    main.innerHTML = '<div class="narrow"><header class="page-head"><h1>Mixed quiz</h1><p class="muted">Twenty random questions from the regions you choose. Every answer explains itself.</p></header>' + modulePicker(sel) +
      (pool.length ? '<div id="mixHost"></div>' : '<div class="empty">No questions here yet. Finish an hour first, or pick another region.</div>') + '</div>';
    main.querySelector('.picker').addEventListener('click', function (e) { var b = e.target.closest('[data-pick]'); if (b) viewQuiz(b.getAttribute('data-pick')); });
    if (pool.length) runQuiz(document.getElementById('mixHost'), shuffle(pool).slice(0, 20));
  }

  var INDEX = null;
  function buildIndex() {
    INDEX = [];
    A.lessons.forEach(function (l) {
      l.blocks.forEach(function (b, i) {
        var parts = [b.title, b.html, b.caption, b.text, b.expand, b.q, b.a];
        (b.items || []).forEach(function (x) { parts.push(typeof x === 'string' ? x : (x.h + ' ' + x.p)); });
        (b.rows || []).forEach(function (r) { parts.push(r.join(' ')); });
        (b.hotspots || []).forEach(function (x) { parts.push(x.label + ' ' + x.text); });
        var txt = strip(parts.join(' '));
        if (txt) INDEX.push({ hour: l.hour, lesson: l.title, i: i, title: strip(b.title) || l.title, txt: txt, low: txt.toLowerCase() });
      });
    });
  }
  function viewSearch() {
    if (!INDEX) buildIndex();
    main.innerHTML = '<div class="narrow"><header class="page-head"><h1>Search</h1><p class="muted">Type a structure, nerve, sign or syndrome.</p></header>' +
      '<label class="vh" for="q">Search the course</label><input class="field" id="q" type="search" placeholder="e.g. Erb, cavernous sinus, femoral ring" autocomplete="off"><ul class="hits" id="hits"></ul></div>';
    var q = document.getElementById('q'), hits = document.getElementById('hits');
    q.addEventListener('input', function () {
      var v = q.value.trim().toLowerCase(); if (v.length < 2) { hits.innerHTML = ''; return; }
      var out = INDEX.filter(function (x) { return x.low.indexOf(v) >= 0; }).slice(0, 40);
      hits.innerHTML = out.length ? out.map(function (x) {
        var p = x.low.indexOf(v), s = Math.max(0, p - 50);
        return '<li><a href="#/hour/' + x.hour + '/b' + x.i + '"><b>' + esc(x.title) + '</b><small>Hour ' + x.hour + ' · ' + esc(x.lesson) + '</small><span class="muted">' + (s ? '…' : '') + esc(x.txt.slice(s, p)) + '<mark>' + esc(x.txt.slice(p, p + v.length)) + '</mark>' + esc(x.txt.slice(p + v.length, p + 110)) + '…</span></a></li>';
      }).join('') : '<li class="empty">Nothing matches that. Try a shorter word.</li>';
    });
    q.focus();
  }

  /* ---------- router ---------- */
  function route() {
    stopClock();
    if (onScroll) { window.removeEventListener('scroll', onScroll); onScroll = null; }
    var parts = location.hash.replace(/^#\/?/, '').split('/'), name = parts[0] || 'home';
    var fresh = main.cloneNode(false); main.parentNode.replaceChild(fresh, main); main = fresh;
    if (name === 'hour') viewLesson(parseInt(parts[1], 10) || 1);
    else if (name === 'atlas') viewAtlas();
    else if (name === 'cards') viewCards();
    else if (name === 'quiz') viewQuiz();
    else if (name === 'search') viewSearch();
    else { name = 'home'; viewHome(); }
    [].forEach.call(document.querySelectorAll('[data-nav]'), function (a) {
      if (a.getAttribute('data-nav') === (name === 'hour' ? 'home' : name)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    railMeter();
    document.title = (name === 'hour' && lessonByHour(parseInt(parts[1], 10)) ? 'Hour ' + parts[1] + ': ' + lessonByHour(parseInt(parts[1], 10)).title + ' · ' : '') + 'Anatomy in 30 Hours';
    var target = name === 'hour' && parts[2] ? document.getElementById(parts[2]) : null;
    if (target) target.scrollIntoView(); else window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('beforeunload', save);
  route();
})();
