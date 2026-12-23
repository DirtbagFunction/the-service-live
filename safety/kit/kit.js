/* Shared engine for the /safety/ modules: clips, games and the quiz that comes back. Each module brings its own data.js (window.KIT).
   No network calls, no accounts. The quiz keeps its dates in this browser (localStorage). */
(function () {
  'use strict';
  var D = window.KIT, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  document.documentElement.classList.add('js');
  function el(tag, props, kids) { var e = document.createElement(tag); for (var k in props || {}) { var v = props[k]; if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k === 'html') e.innerHTML = v; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v); else e.setAttribute(k, v); } (kids || []).forEach(function (c) { if (c) e.appendChild(c); }); return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function say(box, text, src, bad) { box.hidden = false; box.className = 'say' + (bad ? ' no' : ''); box.textContent = ''; var p = el('p', { text: text + ' ' }); [].concat(src || []).forEach(function (x) { p.appendChild(el('span', { 'class': 's-src' }, [el('a', { href: '#' + x, text: '(' + D.src[x] + ')' })])); }); box.appendChild(p); }
  function sayBox() { return el('div', { 'class': 'say', 'aria-live': 'polite' }); }
  function btn(text, fn, alt) { return el('button', { type: 'button', 'class': 's-btn' + (alt ? ' alt' : ''), text: text, onclick: fn }); }
  function row() { return el('div', { 'class': 's-row' }, [].slice.call(arguments)); }
  function focus(e) { if (e) e.focus({ preventScroll: true }); }
  // a picture in the data is either "img/name.svg" or inline SVG written by the generator
  function pic(p, cls, alt) { return !p ? null : p.charAt(0) === '<' ? el('span', { 'class': cls, 'aria-hidden': 'true', html: p }) : el('img', { src: p, 'class': cls, alt: alt || '' }); }

  /* ---- clips ---- */
  var voices = 'speechSynthesis' in window ? window.speechSynthesis : null, stopAll = [];
  function localVoice() { var v = voices ? voices.getVoices().filter(function (x) { return x.localService && /^en/i.test(x.lang); }) : []; return v.filter(function (x) { return /en[-_]US/i.test(x.lang); })[0] || v[0] || null; }
  $$('.clip').forEach(function (clip) {
    var li = $$('ol > li', clip), i = 0, timer = 0, playing = false, aloud = false, t0 = 0, left = 0, wait = false;
    var bar = el('i'), count = el('span', { 'class': 'count' });
    var play = btn('Play', function () { playing ? stop() : start(); }), back = btn('Back', function () { show(i - 1); if (!playing) play.textContent = 'Play'; }, 1), next = btn('Next', function () { show(i + 1); }, 1);
    var talk = btn('Read aloud: off', function () { aloud = !aloud; talk.textContent = 'Read aloud: ' + (aloud ? 'on' : 'off'); talk.setAttribute('aria-pressed', aloud); if (aloud && !playing) start(); else speak(); }, 1); talk.setAttribute('aria-pressed', 'false');
    var secs = li.map(function (x) { return +x.getAttribute('data-s') * 1000; }), total = secs.reduce(function (a, b) { return a + b; }, 0);
    clip.appendChild(el('div', { 'class': 'bar', 'aria-hidden': 'true' }, [bar])); clip.appendChild(row(play, back, next, talk, count));
    talk.hidden = true; function voiceReady() { if (localVoice()) talk.hidden = false; }
    if (voices) { voiceReady(); if (voices.addEventListener) voices.addEventListener('voiceschanged', voiceReady); }
    function show(n) { i = Math.max(0, Math.min(li.length - 1, n)); li.forEach(function (x, k) { x.classList.toggle('on', k === i); }); count.textContent = (i + 1) + ' of ' + li.length; back.disabled = i === 0; next.disabled = i === li.length - 1; left = secs[i]; t0 = Date.now(); paint(); speak(); }
    function speak() { if (!voices) return; voices.cancel(); wait = false; if (!aloud || !playing) return; var u = new SpeechSynthesisUtterance($('.cap', li[i]).firstChild.textContent); u.voice = localVoice(); u.rate = .95; wait = true; u.onend = u.onerror = function () { wait = false; }; voices.speak(u); }
    function paint() { var done = 0; for (var k = 0; k < i; k++) done += secs[k]; bar.style.width = Math.min(100, 100 * (done + secs[i] - Math.max(0, left)) / total) + '%'; }
    function stop() { playing = false; clearInterval(timer); play.textContent = i === li.length - 1 && left <= 0 ? 'Play again' : 'Play'; if (voices) voices.cancel(); }
    stopAll.push(stop);
    function start() { stopAll.forEach(function (f) { if (f !== stop) f(); }); if (i === li.length - 1 && left <= 0) i = 0; playing = true; play.textContent = 'Pause'; var keep = left > 0 ? left : 0; show(i); if (keep) left = keep; t0 = Date.now();
      clearInterval(timer); timer = setInterval(function () { var n = Date.now(); left -= n - t0; t0 = n; paint(); if (left <= 0 && !wait) { if (i < li.length - 1) show(i + 1); else stop(); } }, 100); }
    $$('.cap', clip).forEach(function (c) { c.setAttribute('aria-live', 'polite'); });
    show(0);
  });

  /* ---- games: G.<type>(box, data) ---- */
  var G = {};

  // spot the hazards: tap areas over one picture. items: {id, at:[x,y,w,h] in %, n: spoken label, ok: 1 = hazard, t, s}
  G.spot = function (box, g) {
    var room = el('div', { 'class': 'room' }, [el('img', { src: g.img, width: g.iw, height: g.ih, alt: g.alt })]), out = sayBox(), score = el('p', { 'class': 'scoreline' }), need = g.items.filter(function (r) { return r.ok; }).length, found;
    function tell() { var n = Object.keys(found).length; score.textContent = 'Found ' + n + ' of ' + need + (n === need ? '. You found them all.' : ''); }
    function reset() { found = {}; $$('button', room).forEach(function (b) { b.remove(); });
      g.items.forEach(function (r) { var b = el('button', { type: 'button', 'aria-label': r.n, style: 'left:' + r.at[0] + '%;top:' + r.at[1] + '%;width:' + r.at[2] + '%;height:' + r.at[3] + '%' });
        b.addEventListener('click', function () { if (r.ok) { found[r.id] = 1; b.classList.add('hit'); b.setAttribute('aria-label', r.n + ' (hazard found)'); } else b.classList.add('fine'); say(out, r.t, r.s, !r.ok && !r.good); tell(); }); room.appendChild(b); });
      say(out, 'Tap anything in the picture that looks unsafe.'); tell(); }
    box.appendChild(room); box.appendChild(out); box.appendChild(score); box.appendChild(row(btn('Start again', reset, 1))); reset();
  };

  // put in order. steps: [{t, short}], end: {t, s}
  G.order = function (box, g) {
    var steps = el('ol', { 'class': 'steps', 'aria-label': 'Steps done' }), area = el('div'), out = sayBox(); box.appendChild(steps); box.appendChild(area); box.appendChild(out);
    function mark(n) { steps.textContent = ''; g.steps.forEach(function (w, k) { steps.appendChild(el('li', { 'class': k < n ? 'done' : '', text: k < n ? w.short : String(k + 1) })); }); }
    (function start() { var n = 0; mark(0); area.textContent = ''; var o = el('div', { 'class': 'opts' }); say(out, 'Tap the steps in the right order.');
      shuffle(g.steps.map(function (_, k) { return k; })).forEach(function (k) { var b = el('button', { type: 'button', 'class': 'opt', text: g.steps[k].t }); b.addEventListener('click', function () {
        if (k === n) { b.classList.add('good'); b.disabled = true; b.insertBefore(el('b', { text: (n + 1) + '. ' }), b.firstChild); n++; mark(n); if (n === g.steps.length) { say(out, g.end.t, g.end.s); var again = btn('Play again', start, 1); area.appendChild(row(again)); focus(again); } else { say(out, 'Yes. What comes next?'); focus($$('button', o).filter(function (x) { return !x.disabled; })[0]); } }
        else say(out, 'Not yet. ' + (n ? 'Done so far: ' + g.steps.slice(0, n).map(function (w) { return w.short; }).join(', ') + '.' : 'Something else comes first.'), null, true); }); o.appendChild(b); }); area.appendChild(o); })();
  };

  // which one / sort. cards: [{q, pic, a, t, s, o}] ; opts: answers for every card (or o on the card, first one right)
  G.pick = function (box, g) {
    var list, i, right;
    function start() { list = shuffle(g.cards).slice(0, g.n || 99); i = 0; right = 0; card(); }
    function card() { box.textContent = ''; var w = list[i], tried = false, out = sayBox(), ans = w.a || w.o[0], opts = w.o ? shuffle(w.o) : g.opts;
      if (w.pic) box.appendChild(el('div', { 'class': 'show ' + (g.look || '') }, [pic(w.pic, 'show-pic', w.alt)]));
      box.appendChild(el('h4', { 'class': 'ask', text: w.q })); var o = el('div', { 'class': 'opts ' + (g.cols || '') });
      opts.forEach(function (c) { var b = el('button', { type: 'button', 'class': 'opt', text: c }); b.addEventListener('click', function () {
        if (c === ans) { b.classList.add('good'); $$('button', o).forEach(function (x) { x.disabled = true; }); if (!tried) right++; say(out, w.t, w.s); var n = btn(i < list.length - 1 ? 'Next' : 'See the result', function () { i++; i < list.length ? card() : end(); }); box.appendChild(row(n, el('span', { 'class': 'count', text: (i + 1) + ' of ' + list.length }))); focus(n); }
        else { tried = true; b.classList.add('bad'); b.disabled = true; say(out, 'Not that one. Try again.', null, true); focus($$('button', o).filter(function (x) { return !x.disabled; })[0]); } }); o.appendChild(b); });
      box.appendChild(o); say(out, g.ask); box.appendChild(out); }
    function end() { box.textContent = ''; var out = sayBox(), b = btn('Play again', start, 1); say(out, 'You got ' + right + ' of ' + list.length + ' on the first try. ' + g.end.t, g.end.s); box.appendChild(out); box.appendChild(row(b)); focus(b); }
    start();
  };

  // match: tap a picture, then its meaning. pairs: [{pic, name, m, t, s}], n per round
  G.match = function (box, g) {
    var order, at, per = g.n || 3;
    function start() { order = shuffle(g.pairs); at = 0; round(); }
    function round() { box.textContent = ''; var set = order.slice(at, at + per), sel = null, done = 0, out = sayBox(), A = el('div', { 'class': 'm-pics', role: 'group', 'aria-label': 'Pictures' }), B = el('div', { 'class': 'opts m-means', role: 'group', 'aria-label': 'Meanings' });
      set.forEach(function (p) { var b = el('button', { type: 'button', 'class': 'm-pic', 'aria-pressed': 'false' }, [pic(p.pic, 'm-img'), el('span', { text: p.name })]); b.addEventListener('click', function () { if (sel) { sel.b.classList.remove('sel'); sel.b.setAttribute('aria-pressed', 'false'); } sel = { p: p, b: b }; b.classList.add('sel'); b.setAttribute('aria-pressed', 'true'); say(out, p.name + '. What does it mean?'); }); A.appendChild(b); });
      shuffle(set).forEach(function (p) { var b = el('button', { type: 'button', 'class': 'opt', text: p.m }); b.addEventListener('click', function () {
        if (!sel) return say(out, 'Tap a picture first, then its meaning.', null, true);
        if (sel.p !== p) return say(out, 'Not a match. Look again at the ' + sel.p.name.toLowerCase() + '.', null, true);
        b.classList.add('good'); b.disabled = true; sel.b.classList.remove('sel'); sel.b.classList.add('done'); sel.b.disabled = true; sel.b.setAttribute('aria-pressed', 'false'); sel = null; done++; say(out, p.t, p.s);
        if (done === set.length) { at += per; var last = at >= order.length, n = btn(last ? 'Play again' : 'Next ' + Math.min(per, order.length - at), last ? start : round, last); box.appendChild(row(n, el('span', { 'class': 'count', text: Math.min(at, order.length) + ' of ' + order.length }))); if (last) out.appendChild(el('p', { text: 'That is all ' + order.length + '.' })); focus(n); } else focus($$('button', A).filter(function (x) { return !x.disabled; })[0]); }); B.appendChild(b); });
      box.appendChild(A); box.appendChild(B); say(out, 'Tap a picture, then tap what it means.'); box.appendChild(out); }
    start();
  };

  // find it in a document. doc: {name, note, secs: [{h, t, s, body: [lines]}]}, asks: [{q, a: section number, t, s}], n per game
  G.find = function (box, g) {
    var list, i, right;
    function start() { list = shuffle(g.asks).slice(0, g.n || 99); i = 0; right = 0; ask(); }
    function ask() { box.textContent = ''; var w = list[i], tried = false, done = false, out = sayBox(), top = el('div', { 'class': 'f-ask' }, [el('p', { 'class': 'scoreline', text: 'Question ' + (i + 1) + ' of ' + list.length }), el('h4', { 'class': 'ask', tabindex: '-1', text: w.q }), out]);
      var doc = el('div', { 'class': 'f-doc' }, [el('p', { 'class': 'f-name', text: g.doc.name }), el('p', { 'class': 'f-note', text: g.doc.note })]);
      g.doc.secs.forEach(function (x, k) { var body = el('div', { 'class': 'f-body' }, (x.body || []).map(function (l) { return el('p', { text: l }); })), b = el('button', { type: 'button', 'class': 'f-sec', 'aria-expanded': 'false' }, [el('b', { text: String(k + 1) }), el('span', { text: x.h })]); body.hidden = true;
        b.addEventListener('click', function () { if (done) return; body.hidden = false; b.setAttribute('aria-expanded', 'true');
          if (k + 1 === w.a) { done = true; b.classList.add('good'); body.classList.add('good'); if (!tried) right++; say(out, w.t, w.s); var n = btn(i < list.length - 1 ? 'Next question' : 'See the result', function () { i++; i < list.length ? ask() : end(); }); top.appendChild(row(n)); focus(n); top.scrollIntoView({ block: 'nearest' }); }
          else { tried = true; b.classList.add('bad'); say(out, 'Not there. ' + x.t, x.s, true); } });
        doc.appendChild(b); doc.appendChild(body); });
      box.appendChild(top); box.appendChild(doc); say(out, g.ask); if (i) { focus($('.ask', top)); top.scrollIntoView({ block: 'nearest' }); } }
    function end() { box.textContent = ''; var out = sayBox(), b = btn('Play again', start, 1); say(out, 'You got ' + right + ' of ' + list.length + ' on the first try. ' + g.end.t, g.end.s); box.appendChild(out); box.appendChild(row(b)); focus(b); box.scrollIntoView({ block: 'nearest' }); }
    start();
  };
  (D.games || []).forEach(function (g) { var box = $('#' + g.id + '-box'); if (box && G[g.type]) G[g.type](box, g); });

  /* ---- the quiz that comes back ---- */
  (function () {
    var box = $('#quizBox'), KEY = 'safety-' + D.slug + '-quiz-1', Z = D.quiz; if (!box || !Z) return;
    var W = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'], many = function (n) { return W[n] || String(n); }, Cap = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    var st = { first: null, done: {} }, canSave = true, DAY = /^\d{4}-\d\d-\d\d$/;
    try { var raw = localStorage.getItem(KEY); if (raw) { var p = JSON.parse(raw); if (p && typeof p === 'object' && p.done && (p.first === null || DAY.test(p.first))) st = p; } } catch (e) { /* damaged data: start fresh */ }
    try { localStorage.setItem(KEY + '-t', '1'); localStorage.removeItem(KEY + '-t'); } catch (e) { canSave = false; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { canSave = false; } }
    function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function plus(s, n) { var a = s.split('-'); return iso(new Date(+a[0], a[1] - 1, +a[2] + n)); }
    function nice(s) { var a = s.split('-'); return new Date(+a[0], a[1] - 1, +a[2]).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); }
    function due(k) { return st.first ? plus(st.first, Z[k].day) : (k ? null : iso(new Date())); }
    function nextSet() { for (var k = 0; k < Z.length; k++) if (!st.done[k]) return k; return -1; }
    function plan() { var u = el('ul', { 'class': 'plan', 'aria-label': 'Your quiz dates' }); Z.forEach(function (s, k) { u.appendChild(el('li', { 'class': st.done[k] ? 'done' : '', text: s.name + ': ' + (st.done[k] ? 'done, ' + st.done[k].r + ' of ' + s.q.length : k && due(k) ? nice(due(k)) : s.q.length + ' questions') })); }); return u; }
    function home() { box.textContent = ''; box.appendChild(plan()); var k = nextSet(), r = row(), msg = el('p', { 'class': 'cap', style: 'min-height:0', id: 'quizMsg' }); box.appendChild(msg);
      if (k < 0) { msg.textContent = 'You have done all ' + many(Z.length) + ' rounds. Come back any time to practice.'; r.appendChild(btn('Start over', function () { st = { first: null, done: {} }; save(); home(); })); }
      else if (due(k) <= iso(new Date())) { msg.textContent = k ? 'Welcome back. ' + Z[k].q.length + ' new questions are ready.' : Cap(many(Z[0].q.length)) + ' questions. Then a few new ones tomorrow, in a week and in a month.'; r.appendChild(btn(k ? 'Start' : 'Start the quiz', function () { run(k, false); })); }
      else { msg.textContent = 'Nothing to do today. Your next ' + Z[k].q.length + ' questions open on ' + nice(due(k)) + '.'; r.appendChild(btn('Practice the last round again', function () { run(k - 1, true); }, 1)); }
      if (st.first && k > 0) { var c = btn('Add reminders to my calendar', ics, 1); c.id = 'icsBtn'; r.appendChild(c); }
      box.appendChild(r); if (!canSave) box.appendChild(el('p', { 'class': 'scoreline', text: 'This browser is not letting the page save, so your dates will be forgotten when you close it.' })); }
    function run(k, practice) { var qs = Z[k].q, i = 0, r = 0; ask();
      function ask() { box.textContent = ''; var q = qs[i], out = sayBox(), h = el('h4', { tabindex: '-1', 'class': 'ask', text: q.q }), o = el('div', { 'class': 'opts' }); out.hidden = true;
        box.appendChild(el('p', { 'class': 'scoreline', style: 'margin:0 0 6px', text: 'Question ' + (i + 1) + ' of ' + qs.length })); if (q.pic) box.appendChild(el('div', { 'class': 'show q-show' }, [pic(q.pic, 'show-pic', q.alt)])); box.appendChild(h);
        shuffle(q.o).forEach(function (t) { var b = el('button', { type: 'button', 'class': 'opt', text: t }); b.addEventListener('click', function () { var ok = t === q.o[0]; $$('button', o).forEach(function (x) { x.disabled = true; if (x.textContent === q.o[0]) x.classList.add('good'); }); if (ok) r++; else b.classList.add('bad'); say(out, (ok ? 'Right. ' : 'Not quite. ') + q.t, q.s, !ok);
          var n = btn(i < qs.length - 1 ? 'Next question' : 'Finish', function () { i++; i < qs.length ? ask() : fin(); }); box.appendChild(row(n)); focus(n); }); o.appendChild(b); });
        box.appendChild(o); box.appendChild(out); focus(h); }
      function fin() { if (!practice) { var t = iso(new Date()); if (!st.first) st.first = t; st.done[k] = { on: t, r: r }; save(); } home(); $('#quizMsg').insertAdjacentText('afterbegin', 'You got ' + r + ' of ' + qs.length + '. '); focus($('.s-btn', box)); } }
    function ics() { var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//the-service.live//Safety refresher//EN', 'CALSCALE:GREGORIAN'], now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', name = D.short + ' refresher';
      Z.forEach(function (s, k) { if (!k || st.done[k]) return; var d = due(k).replace(/-/g, ''); L.push('BEGIN:VEVENT', 'UID:' + d + '-' + k + '-' + Math.random().toString(36).slice(2, 10) + '@the-service.live', 'DTSTAMP:' + now, 'DTSTART:' + d + 'T090000', 'DTEND:' + d + 'T091000', 'SUMMARY:' + name + ': ' + s.q.length + ' questions', 'DESCRIPTION:Open it in the same browser as last time.', 'URL:' + D.url + '#quiz', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + name, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'); });
      L.push('END:VCALENDAR'); var a = el('a', { href: URL.createObjectURL(new Blob([L.join('\r\n') + '\r\n'], { type: 'text/calendar' })), download: D.slug + '-refresher.ics' }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }
    home();
  })();
})();
