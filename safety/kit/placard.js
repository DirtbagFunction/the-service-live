/* Shared placard maker and sign-off sheet for the /safety/ modules. Words and pictures come from KIT.placard / KIT.signoff (data.js).
   What you type stays on this page: it is not sent or saved anywhere. */
(function () {
  'use strict';
  var D = window.KIT, P = D.placard, S = D.signoff, $ = function (s, r) { return (r || document).querySelector(s); }, form = $('#plForm'), so = $('#soForm'), fit = 1;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function qr(url) { var q = qrcode(0, 'M'), n, d = '', r, c; q.addData(url); q.make(); n = q.getModuleCount(); for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (q.isDark(r, c)) d += 'M' + (c + 4) + ' ' + (r + 4) + 'h1v1h-1z'; return '<svg viewBox="0 0 ' + (n + 8) + ' ' + (n + 8) + '" shape-rendering="crispEdges" role="img" aria-label="QR code to this page"><path fill="#fff" d="M0 0h' + (n + 8) + 'v' + (n + 8) + 'H0z"/><path d="' + d + '"/></svg>'; }
  var val = function (n) { return form.elements[n].value.trim(); }, QR = P ? qr(D.url + P.qr) : '';
  var def = {}; if (P) P.fields.forEach(function (f) { def[f.name] = f.value || ''; });
  function fill(t) { return esc(t).replace(/\{(\w+)\}/g, function (_, n) { return esc(val(n) || def[n]); }); }
  function placard() {
    var on = P.ticks ? P.ticks.opts.filter(function (o) { return form.elements['tick_' + o.k].checked; }) : [], h = '<div class="pl k-pl k-' + (P.color || 'green') + '"><div class="pl-in"><div class="pl-head">' + esc(P.head) + '</div><div class="pl-body"><h4>' + fill(P.h) + '</h4>';
    if (P.first) h += '<p class="first">' + fill(P.first.t) + '</p>';
    if (P.steps) h += '<div class="pl-pass">' + P.steps.map(function (s) { return '<div>' + s.pic + '<div><b>' + esc(s.b) + '</b><span>' + fill(s.t) + '</span></div></div>'; }).join('') + '</div>';
    if (P.boxes) h += '<div class="pl-two">' + P.boxes.map(function (b) { return '<p><b>' + esc(b.h) + '</b>' + fill(b.t) + '</p>'; }).join('') + '</div>';
    if (P.ticks) h += on.length ? (P.ticks.look === 'pics' ? '<div class="k-tick' + (on.length > 5 ? ' many' : '') + '">' + on.map(function (o) { return '<div>' + o.pic + '<b>' + esc(o.label) + '</b><span>' + esc(o.t) + '</span></div>'; }).join('') + '</div>' : '<ul class="k-lines">' + on.map(function (o) { return '<li>' + fill(o.t) + '</li>'; }).join('') + '</ul>') : P.ticks.none ? '<p class="cls"><b>' + fill(P.ticks.none.t) + '</b></p>' : '';
    h += '<div class="pl-foot"><dl>' + P.fields.map(function (f) { var v = val(f.name) || def[f.name]; return f.row && (v || !f.optional) ? '<dt>' + esc(f.row) + '</dt><dd' + (v ? '' : ' class="blank"') + '>' + esc(v) + '</dd>' : ''; }).join('') + (P.fixed || []).map(function (x) { return '<dt>' + esc(x.row) + '</dt><dd>' + esc(x.t) + '</dd>'; }).join('') + '</dl><div class="pl-qr">' + QR + esc(P.qrText) + '</div></div>';
    return h + '<p class="fine">Training aid, not a certification. ' + (document.querySelector('meta[name=robots]') ? 'Not yet reviewed by a qualified professional. ' : '') + 'Follow your workplace\u2019s plan.' + (P.fine ? ' ' + esc(P.fine) : '') + '</p></div></div></div>';
  }
  function size() { return form.elements.size.value; }
  function draw() { var h = $('#placardHost'); h.classList.toggle('s4', size() === '4x6'); h.innerHTML = '<div class="pl-frame">' + placard() + '</div>';
    // shrink the text a little until everything fits inside the frame with air between the parts
    var f = h.firstChild, b = $('.pl-body', h), gap = function () { var c = b.children, m = 1e9, w = b.clientWidth; for (var i = 1; i < c.length; i++) m = Math.min(m, c[i].getBoundingClientRect().top - c[i - 1].getBoundingClientRect().bottom); return m / w; };
    fit = 1; while (fit > .56 && (b.scrollHeight > b.clientHeight || gap() < .008)) { fit = Math.round((fit - .02) * 100) / 100; f.style.setProperty('--k', fit); } }
  function sheet() { var v = function (n) { return esc(so.elements[n].value.trim()); }, rows = '', cols = [['Name (print)', 29], ['Signature', 27], ['Date', 13], ['Quiz score', 15], [S.col, 16]]; for (var i = 0; i < 14; i++) rows += '<tr>' + cols.map(function () { return '<td></td>'; }).join('') + '</tr>';
    return '<div class="so"><h4>' + esc(S.h) + '</h4><p>Topic: ' + esc(S.topic) + ' Online module: ' + esc(D.url.replace('https://', '')) + '</p><div class="ln"><div>Employer: ' + v('employer') + '</div><div>Trainer: ' + v('trainer') + '</div><div>Workplace or site: ' + v('site') + '</div><div>Date: ' + v('date') + '</div></div><table><thead><tr>' + cols.map(function (c) { return '<th style="width:' + c[1] + '%">' + esc(c[0]) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows + '</tbody></table><p class="fine">For the employer\u2019s own records. This is a training aid, not a certification. Follow your workplace\u2019s plan. ' + (document.querySelector('meta[name=robots]') ? 'Not yet reviewed by a qualified professional. ' : '') + esc(S.fine.t) + '</p></div>'; }
  function drawSo() { $('#signHost').innerHTML = '<div class="pl-frame">' + sheet() + '</div>'; }
  function print_(what) {
    var root = $('#printRoot'), st = $('#pageSize'), small = what === 'placard' && size() === '4x6';
    if (!root) { root = document.createElement('div'); root.id = 'printRoot'; document.body.appendChild(root); st = document.createElement('style'); st.id = 'pageSize'; document.head.appendChild(st); }
    root.className = small ? 's4' : ''; root.innerHTML = '<div class="pl-frame" style="--k:' + (what === 'sign' ? 1 : fit) + '">' + (what === 'sign' ? sheet() : placard()) + '</div>';
    st.textContent = '@page{size:' + (small ? '4in 6in' : '8.5in 11in') + ';margin:0}@media print{#printRoot{width:' + (small ? '4in' : '8.5in') + ';height:' + (small ? '5.99in' : '10.99in') + '}}';
    document.body.classList.add('print-one'); window.print();
  }
  window.addEventListener('afterprint', function () { document.body.classList.remove('print-one'); });
  if (form && P) { form.addEventListener('input', draw); form.addEventListener('change', draw); form.addEventListener('submit', function (e) { e.preventDefault(); print_('placard'); }); draw(); window.addEventListener('resize', draw); }
  if (so && S) { so.addEventListener('input', drawSo); so.addEventListener('submit', function (e) { e.preventDefault(); print_('sign'); }); drawSo(); }
})();
