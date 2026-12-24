/* Live + workbench widgets for the-service.live (2026-12-24).
   Reads /live/now.json (same site, written every 30 min by a script on the owner's PC) and fills
   #home-live (home page) and #live-streams / #live-now / #live-shorts / #live-bench (/live/).
   Preview pictures load from YouTube's image server (i.ytimg.com). Nothing is sent anywhere. */
(function () {
  "use strict";
  var OK = /^(https:\/\/(www\.youtube\.com|i\.ytimg\.com|energenai\.itch\.io|www\.roblox\.com|bsky\.app|www\.pinterest\.com)\/|\/[a-z0-9\-\/]*)/;
  function safe(u) { return typeof u === "string" && OK.test(u) ? u : ""; }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function tile(item, kind) {
    var a = el("a", "lv-tile lv-" + kind);
    var href = safe(item.url);
    if (href) { a.href = href; if (href.charAt(0) !== "/") a.rel = "noopener"; }
    var thumb = safe(item.thumb);
    if (thumb) {
      var fr = el("span", "lv-pic");
      var img = el("img");
      img.src = thumb; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
      if (item.live) { img.setAttribute("data-live", thumb); fr.appendChild(el("span", "lv-badge", "LIVE")); }
      fr.appendChild(img);
      a.appendChild(fr);
    }
    if (item.label) a.appendChild(el("span", "lv-label", item.label));
    a.appendChild(el("span", "lv-title", item.title || ""));
    if (item.note) a.appendChild(el("span", "lv-note", item.note));
    return a;
  }
  function fill(id, items, kind) {
    var box = document.getElementById(id);
    if (!box || !items || !items.length) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    items.forEach(function (it) { box.appendChild(tile(it, kind)); });
  }
  function refreshLive() {   // live thumbnails change on YouTube's side; ask again every 2 minutes
    var imgs = document.querySelectorAll("img[data-live]");
    for (var i = 0; i < imgs.length; i++) {
      var u = imgs[i].getAttribute("data-live");
      imgs[i].src = u + (u.indexOf("?") < 0 ? "?" : "&") + "t=" + Date.now();
    }
  }
  fetch("/live/now.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d) return;
    var streams = (d.streams || []).map(function (s) { s.live = true; return s; });
    var nowBox = document.getElementById("live-now");
    if (nowBox && d.now) nowBox.textContent = d.now;
    var upd = document.getElementById("live-updated");
    if (upd && d.updated_text) upd.textContent = d.updated_text;
    if (streams.length) fill("live-streams", streams, "stream");
    else {
      var sb = document.getElementById("live-streams");
      if (sb) { while (sb.firstChild) sb.removeChild(sb.firstChild); sb.appendChild(el("p", "lv-off", "Nothing is live this minute. The streams usually come back within the hour.")); }
    }
    fill("live-shorts", d.shorts, "short");
    fill("live-bench", d.workbench, "bench");
    var home = document.getElementById("home-live");
    if (home && streams.length) {
      while (home.firstChild) home.removeChild(home.firstChild);
      home.appendChild(tile(streams[0], "stream"));
      if (d.now) home.appendChild(el("p", "lv-now", d.now));
    }
    if (streams.length) setInterval(refreshLive, 120000);
  }).catch(function () {});
})();
