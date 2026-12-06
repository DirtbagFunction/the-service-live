// Contact address behind a press-and-hold check, so address-harvesting bots never see it.
// The page holds only the two halves, reversed; the address is built here after a 1.2 s hold.
// No network, no cookies, no innerHTML.
(function () {
  "use strict";
  var HOLD_MS = 1200;
  function rev(s) { return s.split("").reverse().join(""); }
  function wire(btn) {
    var label = btn.querySelector(".mh-label") || btn;
    var fill = btn.querySelector(".mh-fill");
    var start = 0, timer = null;
    function reset() {
      if (timer) { clearInterval(timer); timer = null; }
      if (fill) { fill.style.width = "0"; }
    }
    function reveal() {
      reset();
      var addr = rev(btn.getAttribute("data-u") || "") + "@" + rev(btn.getAttribute("data-d") || "");
      var a = document.createElement("a");
      a.setAttribute("href", "mailto:" + addr);
      a.textContent = addr;
      btn.parentNode.replaceChild(a, btn);
    }
    function down(e) {
      if (timer) { return; }
      if (e && e.preventDefault) { e.preventDefault(); }
      start = Date.now();
      label.textContent = "Keep holding…";
      timer = setInterval(function () {
        var held = Date.now() - start;
        if (fill) { fill.style.width = Math.min(100, held / HOLD_MS * 100) + "%"; }
        if (held >= HOLD_MS) { reveal(); }
      }, 30);
    }
    function up() {
      if (!timer) { return; }
      reset();
      label.textContent = "Press & hold to show the email";
    }
    btn.addEventListener("pointerdown", down);
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (t) { btn.addEventListener(t, up); });
    btn.addEventListener("keydown", function (e) {
      if ((e.key === " " || e.key === "Enter") && !e.repeat) { down(e); }
    });
    btn.addEventListener("keyup", function (e) { if (e.key === " " || e.key === "Enter") { up(); } });
    btn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  }
  var list = document.querySelectorAll("button.mailhold");
  for (var i = 0; i < list.length; i++) { wire(list[i]); }
})();
