/* Clips, games and the quiz that comes back. No network calls, no accounts. The quiz keeps its dates in this browser (localStorage). */
(function () {
  'use strict';
  var D = window.FX, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  document.documentElement.classList.add('js');
  function el(tag, props, kids) { var e = document.createElement(tag); for (var k in props || {}) { if (k === 'class') e.className = props[k]; else if (k === 'text') e.textContent = props[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), props[k]); else e.setAttribute(k, props[k]); } (kids || []).forEach(function (c) { e.appendChild(c); }); return e; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function say(box, text, src, bad) { box.className = 'say' + (bad ? ' no' : ''); box.textContent = ''; var p = el('p', { text: text + ' ' }); [].concat(src || []).forEach(function (x) { p.appendChild(el('span', { 'class': 's-src' }, [el('a', { href: '#' + x, text: '(' + D.src[x] + ')' })])); }); box.appendChild(p); }

  /* ---- clips ---- */
  var voices = 'speechSynthesis' in window ? window.speechSynthesis : null, stopAll = [];
  function localVoice() { var v = voices ? voices.getVoices().filter(function (x) { return x.localService && /^en/i.test(x.lang); }) : []; return v.filter(function (x) { return /en[-_]US/i.test(x.lang); })[0] || v[0] || null; }
  $$('.clip').forEach(function (clip) {
    var li = $$('li', clip), i = 0, timer = 0, playing = false, aloud = false, t0 = 0, left = 0, wait = false;
    var bar = el('i'), count = el('span', { 'class': 'count' });
    var play = el('button', { 'class': 's-btn', type: 'button', text: 'Play' }), back = el('button', { 'class': 's-btn alt', type: 'button', text: 'Back' }), next = el('button', { 'class': 's-btn alt', type: 'button', text: 'Next' });
    var talk = el('button', { 'class': 's-btn alt', type: 'button', 'aria-pressed': 'false', text: 'Read aloud: off' });
    var secs = li.map(function (x) { return +x.getAttribute('data-s') * 1000; }), total = secs.reduce(function (a, b) { return a + b; }, 0);
    clip.appendChild(el('div', { 'class': 'bar', 'aria-hidden': 'true' }, [bar]));
    clip.appendChild(el('div', { 'class': 's-row' }, [play, back, next, talk, count]));
    talk.hidden = true;
    function voiceReady() { if (localVoice()) talk.hidden = false; }
    if (voices) { voiceReady(); voices.addEventListener && voices.addEventListener('voiceschanged', voiceReady); }
    function show(n) {
      i = Math.max(0, Math.min(li.length - 1, n)); li.forEach(function (x, k) { x.classList.toggle('on', k === i); });
      count.textContent = (i + 1) + ' of ' + li.length; back.disabled = i === 0; next.disabled = i === li.length - 1; left = secs[i]; t0 = Date.now(); paint(); speak();
    }
    function speak() { if (!voices) return; voices.cancel(); wait = false; if (!aloud || !playing) return; var u = new SpeechSynthesisUtterance($('.cap', li[i]).getAttribute('data-say') || $('.cap', li[i]).firstChild.textContent); u.voice = localVoice(); u.rate = .95; wait = true; u.onend = u.onerror = function () { wait = false; }; voices.speak(u); }
    function paint() { var done = 0; for (var k = 0; k < i; k++) done += secs[k]; bar.style.width = Math.min(100, 100 * (done + secs[i] - Math.max(0, left)) / total) + '%'; }
    function stop() { playing = false; clearInterval(timer); play.textContent = i === li.length - 1 && left <= 0 ? 'Play again' : 'Play'; if (voices) voices.cancel(); }
    stopAll.push(stop);
    function start() {
      stopAll.forEach(function (f) { if (f !== stop) f(); }); if (i === li.length - 1 && left <= 0) i = 0; playing = true; play.textContent = 'Pause'; var keep = left > 0 ? left : 0; show(i); if (keep) left = keep; t0 = Date.now();
      clearInterval(timer); timer = setInterval(function () { var n = Date.now(); left -= n - t0; t0 = n; paint(); if (left <= 0 && !wait) { if (i < li.length - 1) show(i + 1); else stop(); } }, 100);
    }
    play.addEventListener('click', function () { playing ? stop() : start(); });
    back.addEventListener('click', function () { show(i - 1); if (!playing) play.textContent = 'Play'; }); next.addEventListener('click', function () { show(i + 1); });
    talk.addEventListener('click', function () { aloud = !aloud; talk.textContent = 'Read aloud: ' + (aloud ? 'on' : 'off'); talk.setAttribute('aria-pressed', aloud); if (aloud && !playing) start(); else speak(); });
    $$('.cap', clip).forEach(function (c) { c.setAttribute('aria-live', 'polite'); });
    show(0);
  });

  /* ---- game 1: spot the hazards ---- */
  (function () {
    var room = $('#room'), out = $('#roomSay'), score = $('#roomScore'); if (!room) return;
    var need = D.room.filter(function (r) { return r.ok; }).length, found = {};
    function tell() { var n = Object.keys(found).length; score.textContent = 'Found ' + n + ' of ' + need + (n === need ? '. You found them all.' : ''); }
    function reset() { found = {}; $$('button', room).forEach(function (b) { b.remove(); }); D.room.forEach(function (r) {
      var b = el('button', { type: 'button', 'aria-label': r.n, style: 'left:' + r.at[0] + '%;top:' + r.at[1] + '%;width:' + r.at[2] + '%;height:' + r.at[3] + '%' });
      b.addEventListener('click', function () { if (r.ok) { found[r.id] = 1; b.classList.add('hit'); b.setAttribute('aria-label', r.n + ' (hazard found)'); } else b.classList.add('fine'); say(out, r.t, r.s, !r.ok && r.id !== 'exit'); tell(); }); room.appendChild(b); });
      say(out, 'Tap anything in the picture that looks unsafe.'); tell(); }
    $('#roomAgain').addEventListener('click', reset); reset();
  })();

  /* ---- game 2: PASS in order, then do it ---- */
  (function () {
    var box = $('#passGame'); if (!box) return;
    var W = ['Pull', 'Aim', 'Squeeze', 'Sweep'], S = ['the pin', 'low, at the base of the fire', 'the handle', 'from side to side'];
    var steps = el('ol', { 'class': 'steps', 'aria-label': 'Steps done' }), area = el('div'), out = el('div', { 'class': 'say', 'aria-live': 'polite' });
    box.appendChild(steps); box.appendChild(area); box.appendChild(out);
    function mark(n) { steps.textContent = ''; W.forEach(function (w, k) { steps.appendChild(el('li', { 'class': k < n ? 'done' : '', text: k < n ? w : String(k + 1) })); }); }
    function img(n, st, c) { return el('img', { src: 'img/' + n + '.webp', alt: '', style: st, 'class': c || '' }); }
    function order() { var n = 0; mark(0); area.textContent = ''; var o = el('div', { 'class': 'opts two' }); say(out, 'Tap the four steps in the right order.');
      shuffle([0, 1, 2, 3]).forEach(function (k) { var b = el('button', { type: 'button', 'class': 'opt', text: W[k] + ' ' + S[k] }); b.addEventListener('click', function () {
        if (k === n) { b.classList.add('good'); b.disabled = true; n++; mark(n); if (n === 4) { say(out, 'That is the order: Pull, Aim, Squeeze, Sweep. Now do it.', 's2'); area.appendChild(el('div', { 'class': 's-row' }, [el('button', { type: 'button', 'class': 's-btn', text: 'Put out the fire', onclick: act })])); } else say(out, 'Yes. What comes next?'); }
        else say(out, 'Not yet. ' + (n === 0 ? 'Start with the pin.' : 'You have done: ' + W.slice(0, n).join(', ') + '.'), null, true); }); o.appendChild(b); }); area.appendChild(o); }
    function act() { mark(0); area.textContent = '';
      var fire = img('flame', 'left:61%;bottom:36%;width:27%', 'flick'), pin = img('pin', 'left:9%;top:20.5%;width:16%'), spray = img('spray', 'left:38%;bottom:38%;width:34%;opacity:0');
      var st = el('div', { 'class': 'burn' }, [img('ext', 'left:9%;bottom:9%;width:29%'), pin, fire, img('bin', 'left:63%;bottom:9%;width:23%'), spray]), low = el('div'); area.appendChild(st); area.appendChild(low);
      function hot(t, s, f) { var b = el('button', { type: 'button', text: t, style: s, onclick: f }); st.appendChild(b); return b; }
      say(out, 'The alarm is on, your exit is behind you. Step 1: pull the pin.');
      var p = hot('Pull', 'left:3%;top:3%', function () { p.remove(); pin.style.transition = 'transform .5s,opacity .5s'; pin.style.transform = 'translateX(-120%)'; pin.style.opacity = 0; mark(1); aim(); }); p.focus({ preventScroll: true });
      function aim() { say(out, 'Step 2: where do you aim?'); var bs = [];
        function done(ok, m) { return function () { if (ok) { bs.forEach(function (b) { b.remove(); }); mark(2); squeeze(); } else say(out, m, 's2', true); }; }
        bs.push(hot('Smoke', 'right:4%;top:3%', done(0, 'Not the smoke. Aim low, at the base of the fire.')), hot('Flames', 'right:4%;top:27%', done(0, 'Not the tips of the flames. Aim low, at the base of the fire.')), hot('Base', 'right:4%;top:52%', done(1))); bs[0].focus({ preventScroll: true }); }
      function squeeze() { say(out, 'Right: low, at the base. Step 3: squeeze the handle.', 's2'); var b = hot('Squeeze', 'left:26%;top:3%', function () { b.remove(); spray.style.opacity = 1; mark(3); sweep(); }); b.focus({ preventScroll: true }); }
      function sweep() { say(out, 'Step 4: sweep. Move the slider from side to side.'); var r = el('input', { type: 'range', min: 0, max: 100, value: 50, step: 5, 'class': 'sw', 'aria-label': 'Sweep from side to side' }), side = 0, n = 0, need = 6; low.appendChild(r); r.focus({ preventScroll: true });
        r.addEventListener('input', function () { var v = +r.value; spray.style.transform = 'translateX(' + (v - 50) * .9 + '%)'; var s = v <= 30 ? -1 : v >= 70 ? 1 : 0;
          if (s && s !== side) { side = s; n++; var k = Math.max(0, 1 - n / need); fire.classList.remove('flick'); fire.style.transformOrigin = '50% 100%'; fire.style.transition = 'transform .3s'; fire.style.transform = 'scale(' + k + ')'; if (n >= need) { r.disabled = true; mark(4); spray.style.opacity = 0; after(); } } }); }
      function after() { say(out, 'The fire looks out. What do you do now?'); low.textContent = ''; var o = el('div', { 'class': 'opts two' }); low.appendChild(o);
        [['Back away and keep watching it', 1], ['Turn around and leave it', 0]].forEach(function (a) { o.appendChild(el('button', { type: 'button', 'class': 'opt', text: a[0], onclick: function () { if (!a[1]) return say(out, 'It can flame up again. Back away and keep watching it.', 's2', true); o.remove(); say(out, 'Yes. Back away in case it flames up again. If the extinguisher is empty and the fire is not out, get out right away.', 's2'); low.appendChild(el('div', { 'class': 's-row' }, [el('button', { type: 'button', 'class': 's-btn alt', text: 'Play again', onclick: order })])); } })); }); o.firstChild.focus({ preventScroll: true }); }
    }
    order();
  })();

  /* ---- game 3: which extinguisher ---- */
  (function () {
    var box = $('#whichGame'); if (!box) return; var list, i, right;
    var names = { A: 'ordinary materials', B: 'flammable liquids', C: 'electrical equipment', D: 'metals', K: 'cooking oils and fats' };
    function start() { list = shuffle(D.which); i = 0; right = 0; card(); }
    function card() { box.textContent = ''; var w = list[i], tried = false, out = el('div', { 'class': 'say', 'aria-live': 'polite' });
      box.appendChild(el('div', { 'class': 'burn', role: 'img', 'aria-label': w.q + ', burning' }, [el('img', { src: 'img/flame.webp', alt: '', 'class': 'flick', style: 'left:' + (w.img === 'bin' ? 38 : 30) + '%;bottom:' + (w.img === 'bin' ? 42 : 30) + '%;width:' + (w.img === 'bin' ? 24 : 40) + '%' }), el('img', { src: 'img/' + w.img + '.webp', alt: '', style: 'left:50%;transform:translateX(-50%);bottom:8%;width:' + ({ bin: 27, fuel: 32, paint: 26, computer: 50, fusebox: 32, metal: 52, fryer: 56, wood: 46 })[w.img] + '%' })]));
      box.appendChild(el('h4', { style: 'font:23px/1.2 var(--ui);margin:12px 0 0', text: w.q }));
      var o = el('div', { 'class': 'opts five' }); 'ABCDK'.split('').forEach(function (c) { var b = el('button', { type: 'button', 'class': 'opt', 'aria-label': 'Class ' + c, text: c }); b.addEventListener('click', function () {
        if (c === w.a) { b.classList.add('good'); $$('button', o).forEach(function (x) { x.disabled = true; }); if (!tried) right++; say(out, w.t, w.s); var n = el('button', { type: 'button', 'class': 's-btn', text: i < list.length - 1 ? 'Next fire' : 'See the result', onclick: function () { i++; i < list.length ? card() : end(); } }); box.appendChild(el('div', { 'class': 's-row' }, [n, el('span', { 'class': 'count', text: (i + 1) + ' of ' + list.length })])); n.focus({ preventScroll: true }); }
        else { tried = true; b.classList.add('bad'); b.disabled = true; say(out, c + ' is for ' + names[c] + '. ' + (w.a === 'K' ? 'Never use water or CO2 on a deep fryer fire. ' : '') + 'Try again.', w.a === 'K' ? ['s6', 's4'] : 's6', true); } }); o.appendChild(b); });
      box.appendChild(o); say(out, 'Which letter do you need on the label?'); box.appendChild(out); }
    function end() { box.textContent = ''; var out = el('div', { 'class': 'say', 'aria-live': 'polite' }); say(out, 'You got ' + right + ' of ' + list.length + ' on the first try. At work, read the label before you need it: a multi-purpose A-B-C one covers classes A, B and C. It is not for D (metals) or K (cooking oils).', ['s4', 's6']); box.appendChild(out); box.appendChild(el('div', { 'class': 's-row' }, [el('button', { type: 'button', 'class': 's-btn alt', text: 'Play again', onclick: start })])); }
    start();
  })();

  /* ---- the quiz that comes back ---- */
  (function () {
    var box = $('#quizBox'), KEY = 'safety-fx-quiz-1'; if (!box) return;
    var st = { first: null, done: {} }, canSave = true;
    try { var raw = localStorage.getItem(KEY); if (raw) { var p = JSON.parse(raw); if (p && typeof p === 'object' && p.done) st = p; } localStorage.setItem(KEY + '-t', '1'); localStorage.removeItem(KEY + '-t'); } catch (e) { canSave = false; }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { canSave = false; } }
    function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
    function plus(s, n) { var a = s.split('-'); return iso(new Date(+a[0], a[1] - 1, +a[2] + n)); }
    function nice(s) { var a = s.split('-'); return new Date(+a[0], a[1] - 1, +a[2]).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); }
    function due(k) { return st.first ? plus(st.first, D.quiz[k].day) : (k ? null : iso(new Date())); }
    function nextSet() { for (var k = 0; k < D.quiz.length; k++) if (!st.done[k]) return k; return -1; }
    function plan() { var u = el('ul', { 'class': 'plan', 'aria-label': 'Your quiz dates' }); D.quiz.forEach(function (s, k) { u.appendChild(el('li', { 'class': st.done[k] ? 'done' : '', text: s.name + ': ' + (st.done[k] ? 'done, ' + st.done[k].r + ' of ' + s.q.length : k === 0 ? s.q.length + ' questions' : due(k) ? nice(due(k)) : s.q.length + ' questions') })); }); return u; }
    function home() { box.textContent = ''; box.appendChild(plan()); var k = nextSet(), row = el('div', { 'class': 's-row' }), msg = el('p', { 'class': 'cap', style: 'min-height:0', id: 'quizMsg' }); box.appendChild(msg);
      if (k < 0) { msg.textContent = 'You have done all four rounds. Come back any time to practice.'; row.appendChild(el('button', { type: 'button', 'class': 's-btn', text: 'Start over', onclick: function () { st = { first: null, done: {} }; save(); home(); } })); }
      else if (due(k) <= iso(new Date())) { msg.textContent = k ? 'Welcome back. ' + D.quiz[k].q.length + ' new questions are ready.' : 'Five questions. Then a few new ones tomorrow, in a week and in a month.'; row.appendChild(el('button', { type: 'button', 'class': 's-btn', id: 'quizGo', text: k ? 'Start' : 'Start the quiz', onclick: function () { run(k, false); } })); }
      else { msg.textContent = 'Nothing to do today. Your next ' + D.quiz[k].q.length + ' questions open on ' + nice(due(k)) + '.'; row.appendChild(el('button', { type: 'button', 'class': 's-btn alt', text: 'Practice the last round again', onclick: function () { run(k - 1, true); } })); }
      if (st.first && k > 0) row.appendChild(el('button', { type: 'button', 'class': 's-btn alt', id: 'icsBtn', text: 'Add reminders to my calendar', onclick: ics }));
      box.appendChild(row); if (!canSave) box.appendChild(el('p', { 'class': 'scoreline', text: 'This browser is not letting the page save, so your dates will be forgotten when you close it.' })); }
    function run(k, practice) { var qs = D.quiz[k].q, i = 0, r = 0; ask();
      function ask() { box.textContent = ''; var q = qs[i], out = el('div', { 'class': 'say', 'aria-live': 'polite' }), h = el('h4', { tabindex: '-1', style: 'font:23px/1.3 var(--ui);margin:0', text: q.q }), o = el('div', { 'class': 'opts' }); out.hidden = true;
        box.appendChild(el('p', { 'class': 'scoreline', style: 'margin:0 0 6px', text: 'Question ' + (i + 1) + ' of ' + qs.length })); box.appendChild(h);
        shuffle(q.o).forEach(function (t) { var b = el('button', { type: 'button', 'class': 'opt', text: t }); b.addEventListener('click', function () { var ok = t === q.o[0]; $$('button', o).forEach(function (x) { x.disabled = true; if (x.textContent === q.o[0]) x.classList.add('good'); }); if (ok) r++; else b.classList.add('bad'); out.hidden = false; say(out, (ok ? 'Right. ' : 'Not quite. ') + q.t, q.s, !ok);
          var n = el('button', { type: 'button', 'class': 's-btn', text: i < qs.length - 1 ? 'Next question' : 'Finish', onclick: function () { i++; i < qs.length ? ask() : fin(); } }); box.appendChild(el('div', { 'class': 's-row' }, [n])); n.focus({ preventScroll: true }); }); o.appendChild(b); });
        box.appendChild(o); box.appendChild(out); if (i) h.focus({ preventScroll: true }); }
      function fin() { if (!practice) { var t = iso(new Date()); if (!st.first) st.first = t; st.done[k] = { on: t, r: r }; save(); } home(); $('#quizMsg').insertAdjacentText('afterbegin', 'You got ' + r + ' of ' + qs.length + '. '); } }
    function ics() { var L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//the-service.live//Fire extinguisher refresher//EN', 'CALSCALE:GREGORIAN'], now = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
      D.quiz.forEach(function (s, k) { if (!k || st.done[k]) return; var d = due(k).replace(/-/g, ''); L.push('BEGIN:VEVENT', 'UID:fx-' + d + '-' + k + '-' + Math.random().toString(36).slice(2, 10) + '@the-service.live', 'DTSTAMP:' + now, 'DTSTART:' + d + 'T090000', 'DTEND:' + d + 'T091000', 'SUMMARY:Fire extinguisher refresher: ' + s.q.length + ' questions', 'DESCRIPTION:Open it in the same browser as last time.', 'URL:https://the-service.live/safety/fire-extinguisher/#quiz', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Fire extinguisher refresher', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'); });
      L.push('END:VCALENDAR'); var a = el('a', { href: URL.createObjectURL(new Blob([L.join('\r\n') + '\r\n'], { type: 'text/calendar' })), download: 'fire-extinguisher-refresher.ics' }); document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); }
    home();
  })();
})();
