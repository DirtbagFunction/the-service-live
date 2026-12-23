/* The placard maker and the sign-off sheet. What you type stays on this page: it is not sent or saved anywhere. */
(function () {
  'use strict';
  var URL_ = 'https://the-service.live/safety/fire-extinguisher/#pass', $ = function (s) { return document.querySelector(s); }, form = $('#plForm'); if (!form) return;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function qr() { var q = qrcode(0, 'M'), n, d = '', r, c; q.addData(URL_); q.make(); n = q.getModuleCount(); for (r = 0; r < n; r++) for (c = 0; c < n; c++) if (q.isDark(r, c)) d += 'M' + (c + 4) + ' ' + (r + 4) + 'h1v1h-1z'; return '<svg viewBox="0 0 ' + (n + 8) + ' ' + (n + 8) + '" shape-rendering="crispEdges" role="img" aria-label="QR code to the PASS refresher"><path fill="#fff" d="M0 0h' + (n + 8) + 'v' + (n + 8) + 'H0z"/><path d="' + d + '"/></svg>'; }
  var FL = 'M0 0C-19-3-22-20-13-33-12-26-9-24-7-24-9-40 1-44 2-57 12-46 9-36 9-30 13-32 14-36 14-40 25-25 20-3 0 0z', QR = qr();
  var ARW = function (x1, y1, x2, y2) { var a = Math.atan2(y2 - y1, x2 - x1), p = function (t, l) { return (x2 + Math.cos(a + t) * l).toFixed(1) + ' ' + (y2 + Math.sin(a + t) * l).toFixed(1); }; return '<path d="M' + x1 + ' ' + y1 + 'L' + p(Math.PI, 8) + '" stroke="#000" stroke-width="5" fill="none"/><path d="M' + x2 + ' ' + y2 + 'L' + p(2.6, 15) + 'L' + p(-2.6, 15) + 'z"/>'; };
  var HEAD = '<path d="M34 100V66q0-14 14-17h12q14 3 14 17v34z"/><path d="M47 38h14v13H47z"/>';
  var P = {
    pull: HEAD + '<path d="M44 36l50-4v7l-50 3z"/><path d="M44 30L88 8l5 6-41 20z"/><path d="M52 36H32" stroke="#000" stroke-width="4"/><circle cx="24" cy="36" r="8" fill="none" stroke="#000" stroke-width="4"/>' + ARW(24, 18, 2, 18),
    aim: '<path d="M2 26l26 10-5 13L-2 40z"/><path d="M30 45L66 84" stroke="#000" stroke-width="4" stroke-dasharray="7 5"/><path transform="translate(76 92) scale(1.1)" d="' + FL + '"/><path d="M50 95h48" stroke="#000" stroke-width="5"/><circle cx="74" cy="88" r="10" fill="#fff" stroke="#000" stroke-width="4"/><circle cx="74" cy="88" r="3.5"/>',
    squeeze: HEAD + '<path d="M44 42l52-2v7l-52 2z"/><path d="M44 36l50-14 3 7-48 13z"/>' + ARW(80, 0, 80, 21) + ARW(80, 72, 80, 50),
    sweep: '<path d="M38 2h22l4 22H34z"/><path d="M40 28L22 60M49 28v32M58 28l18 32" stroke="#000" stroke-width="4" stroke-dasharray="7 5"/><path transform="translate(50 84) scale(.42)" d="' + FL + '"/><path transform="translate(28 84) scale(.36)" d="' + FL + '"/><path transform="translate(72 84) scale(.36)" d="' + FL + '"/>' + ARW(50, 92, 4, 92) + ARW(50, 92, 96, 92)
  };
  var pic = function (k) { return '<svg viewBox="-3 -3 106 106" aria-hidden="true">' + P[k] + '</svg>'; };
  var CN = { A: 'paper, cloth, wood', B: 'flammable liquids', C: 'electrical equipment', D: 'metals', K: 'cooking oils and fats' };
  var val = function (n) { return form.elements[n].value.trim(); };
  function row(t, v) { return '<dt>' + t + '</dt><dd' + (v ? '' : ' class="blank"') + '>' + esc(v) + '</dd>'; }
  function classLine(c) {
    if (!c.length) return '<p class="cls"><b>Check the label for the types of fire it is approved for.</b></p>';
    var has = function (x) { return c.indexOf(x) >= 0; }, no = [];
    if (!has('B')) no.push('flammable liquids like gasoline'); if (!has('C')) no.push('electrical fires'); if (!has('K')) no.push('deep fryer fires');
    no = no.length > 1 ? no.slice(0, -1).join(', ') + ' or ' + no[no.length - 1] : no.join('');
    return '<p class="cls"><b>This extinguisher: class ' + c.join(', ') + '</b><br>' + c.map(function (x) { return x + ': ' + CN[x]; }).join('. ') + '. Use it only on ' + (c.length > 1 ? 'these types' : 'this type') + ' of fire.' + (no ? '<br><b>Do not use on ' + no + '.</b>' : '') +
      (has('B') && has('C') && !has('A') ? '<br>If this is a CO2 extinguisher: do not touch the horn. Never use it in a small closed space with people in it.' : '') +
      (has('K') ? '<br><b>In case of appliance fire, use this extinguisher only after the fixed fire suppression system has been actuated.</b> Shut off power to the appliance first.' : '') + '</p>';
  }
  function placard() {
    var num = val('emergency') || '911', cls = 'ABCDK'.split('').filter(function (c) { return form.elements['c' + c].checked; });
    return '<div class="pl"><div class="pl-in"><div class="pl-head">SAFETY INSTRUCTIONS</div><div class="pl-body"><h4>How to use this fire extinguisher</h4>' +
      '<p class="first">First: sound the alarm. Call ' + esc(num) + '. Keep your way out behind you.</p>' +
      '<div class="pl-two"><p><b>Use it only if</b>you are trained and allowed to, the fire is small and contained, your way out is clear, and this is the right type.</p><p><b>Get out if</b>the fire spreads, smoke is filling the room, it is hard to breathe, the extinguisher is empty, or you have any doubt.</p></div>' +
      '<div class="pl-pass"><div>' + pic('pull') + '<div><b>PULL</b><span>the pin</span></div></div><div>' + pic('aim') + '<div><b>AIM</b><span>low, at the base of the fire</span></div></div><div>' + pic('squeeze') + '<div><b>SQUEEZE</b><span>the handle</span></div></div><div>' + pic('sweep') + '<div><b>SWEEP</b><span>from side to side</span></div></div></div>' +
      classLine(cls) +
      '<div class="pl-foot"><dl>' + (val('company') ? row('Company', val('company')) : '') + row('Extinguisher', val('location')) + row('Meet at', val('assembly')) + row('Emergency', num) + '</dl><div class="pl-qr">' + QR + 'Scan before you need it: 60-second refresher</div></div>' +
      '<p class="fine">Training aid, not a certification. Follow your workplace\u2019s emergency plan.</p></div></div></div>';
  }
  var fit = 1;
  function size() { return form.elements.size.value; }
  function draw() { var h = $('#placardHost'); h.classList.toggle('s4', size() === '4x6'); h.innerHTML = '<div class="pl-frame">' + placard() + '</div>';
    // long entries: shrink the variable parts a little until everything fits inside the frame
    var f = h.firstChild, b = h.querySelector('.pl-body'), gap = function () { var c = b.children, m = 1e9, w = b.clientWidth; for (var i = 1; i < c.length; i++) m = Math.min(m, c[i].getBoundingClientRect().top - c[i - 1].getBoundingClientRect().bottom); return m / w; };
    fit = 1; while (fit > .7 && (b.scrollHeight > b.clientHeight || gap() < .008)) { fit = Math.round((fit - .02) * 100) / 100; f.style.setProperty('--k', fit); } }
  form.addEventListener('input', draw); form.addEventListener('change', draw); form.addEventListener('submit', function (e) { e.preventDefault(); print_('placard'); });

  var so = $('#soForm');
  function sheet() { var v = function (n) { return esc(so.elements[n].value.trim()); }, rows = ''; for (var i = 0; i < 14; i++) rows += '<tr><td></td><td></td><td></td><td></td><td></td></tr>';
    return '<div class="so"><h4>Fire extinguisher training: sign-off sheet</h4><p>Topic: when to fight a fire and when to get out, the classes of fire, and PASS (pull, aim, squeeze, sweep). Online module: the-service.live/safety/fire-extinguisher/</p><div class="ln"><div>Employer: ' + v('employer') + '</div><div>Trainer: ' + v('trainer') + '</div><div>Workplace or site: ' + v('site') + '</div><div>Date: ' + v('date') + '</div></div><table><thead><tr><th style="width:29%">Name (print)</th><th style="width:27%">Signature</th><th style="width:13%">Date</th><th style="width:15%">Quiz score</th><th style="width:16%">Hands-on practice done</th></tr></thead><tbody>' + rows + '</tbody></table><p class="fine">For the employer\u2019s own records. This is a training aid, not a certification, and not a replacement for hands-on practice. Follow your workplace\u2019s emergency plan. Where extinguishers are provided for employees to use, OSHA requires education when employees are first hired and at least annually after that: 29 CFR 1910.157(g).</p></div>'; }
  function drawSo() { $('#signHost').innerHTML = '<div class="pl-frame">' + sheet() + '</div>'; }
  so.addEventListener('input', drawSo); so.addEventListener('submit', function (e) { e.preventDefault(); print_('sign'); });

  function print_(what) {
    var root = $('#printRoot'), st = $('#pageSize'), small = what === 'placard' && size() === '4x6';
    if (!root) { root = document.createElement('div'); root.id = 'printRoot'; document.body.appendChild(root); st = document.createElement('style'); st.id = 'pageSize'; document.head.appendChild(st); }
    root.className = small ? 's4' : ''; root.innerHTML = '<div class="pl-frame" style="--k:' + fit + '">' + (what === 'sign' ? sheet() : placard()) + '</div>';
    st.textContent = '@page{size:' + (small ? '4in 6in' : '8.5in 11in') + ';margin:0}@media print{#printRoot{width:' + (small ? '4in' : '8.5in') + ';height:' + (small ? '5.99in' : '10.99in') + '}}';
    document.body.classList.add('print-one'); window.print();
  }
  window.addEventListener('afterprint', function () { document.body.classList.remove('print-one'); });
  draw(); drawSo(); window.addEventListener('resize', draw);
})();
