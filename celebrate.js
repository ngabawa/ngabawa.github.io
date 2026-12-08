/* Milestone celebration: soft confetti + a ribbon. Reads the header only; game.js is untouched. */
(function () {
  "use strict";
  var MM = [10, 18, 21, 30, 40, 50, 60, 70, 80, 90, 100];
  var COL = ["#8fae7b", "#b7d1a3", "#c9b67a", "#d99a78", "#a5ae9d", "#e4e9dd"];
  var lastAge = null, lastGen = null, busy = false;

  function num(s) {
    return parseInt(String(s).replace(/[\u1040-\u1049]/g, function (c) { return c.charCodeAt(0) - 0x1040; }), 10);
  }
  function read() {
    var el = document.querySelector("#hd .nm small");
    if (!el) return null;
    var t = el.textContent, g = t.match(/မျိုးဆက်\s*([\u1040-\u1049\d]+)/), a = t.match(/အသက်\s*([\u1040-\u1049\d]+)/);
    return a ? { age: num(a[1]), gen: g ? num(g[1]) : 1 } : null;
  }
  function burst(title, sub) {
    if (busy) return; busy = true;
    var w = document.createElement("div"); w.className = "cb-wrap";
    for (var i = 0; i < 34; i++) {
      var p = document.createElement("i"); p.className = "cb-piece" + (i % 3 ? "" : " dot");
      p.style.left = (Math.random() * 100) + "%";
      p.style.background = COL[i % COL.length];
      p.style.setProperty("--x", ((Math.random() - .5) * 120) + "px");
      p.style.setProperty("--r", ((Math.random() - .5) * 900) + "deg");
      p.style.setProperty("--d", (1.8 + Math.random() * 1.2) + "s");
      p.style.setProperty("--w", (Math.random() * .5) + "s");
      w.appendChild(p);
    }
    var b = document.createElement("div"); b.className = "cb-banner";
    b.innerHTML = title + (sub ? "<small>" + sub + "</small>" : "");
    document.body.appendChild(w); document.body.appendChild(b);
    setTimeout(function () { w.remove(); b.remove(); busy = false; }, 3200);
  }
  function check() {
    var s = read(); if (!s) return;
    if (lastAge !== null) {
      if (s.gen > lastGen || s.age < lastAge) { /* new life: reset silently */ }
      else if (s.age > lastAge && MM.indexOf(s.age) > -1) {
        var bn = s.age.toString().replace(/\d/g, function (d) { return String.fromCharCode(0x1040 + +d); });
        burst("🎉 အသက် " + bn + " နှစ်", "အရေးကြီးတဲ့ မှတ်တိုင်တစ်ခု ရောက်ပါပြီ");
      }
    }
    lastAge = s.age; lastGen = s.gen;
  }
  function init() {
    var hd = document.getElementById("hd");
    if (!hd) return;
    new MutationObserver(check).observe(hd, { childList: true, subtree: true, characterData: true });
    check();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
  window.celebrate = burst; /* e.g. celebrate("🏅 Title", "subtitle") */
})();
