/* ဘဝမှတ်တမ်း · Soft-Touch Paper Morphism add-on (Steps 2-6).
   Reads/hooks the existing game from outside; game.js is untouched. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var DIG = "\u1040\u1041\u1042\u1043\u1044\u1045\u1046\u1047\u1048\u1049";
  var toMy = function (n) { return String(n).replace(/\d/g, function (d) { return DIG.charAt(+d); }); };
  var toNum = function (s) { return parseFloat(String(s).replace(/[\u1040-\u1049]/g, function (c) { return c.charCodeAt(0) - 0x1040; }).replace(/[^\d.\-]/g, "")); };
  function gameS() { try { return typeof S !== "undefined" && S; } catch (e) { return null; } }
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ready = function (f) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", f) : f(); };

  /* ================= STEP 5 · SoundEngine (Web Audio, no files) ================= */
  function SoundEngine() {
    this.ctx = null; this.master = null; this.noiseBuf = null; this.lastTick = 0;
    this.muted = false; try { this.muted = localStorage.getItem("pm_mute") === "1"; } catch (e) {}
  }
  SoundEngine.prototype.ac = function () {
    if (!this.ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      try {
        this.ctx = new C(); this.master = this.ctx.createGain(); this.master.gain.value = 0.4; this.master.connect(this.ctx.destination);
        var n = this.ctx.sampleRate * 1.5, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0), b0 = 0, b1 = 0, b2 = 0;
        for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
        this.noiseBuf = b;
      } catch (e) { return null; }
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  };
  SoundEngine.prototype.setMuted = function (m) { this.muted = m; try { localStorage.setItem("pm_mute", m ? "1" : "0"); } catch (e) {} };
  SoundEngine.prototype.tone = function (f, at, dur, type, vol, to) {
    var c = this.ac(); if (!c) return; var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  };
  SoundEngine.prototype.noise = function (at, dur, f0, f1, vol, q) {
    var c = this.ac(); if (!c) return; var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at;
    s.buffer = this.noiseBuf; s.loop = true; fl.type = "bandpass"; fl.Q.value = q || 0.8;
    fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(this.master); s.start(t); s.stop(t + dur + 0.05);
  };
  var N = { C5: 523.25, E5: 659.25, G5: 783.99, B5: 987.77, D4: 293.66, Eb4: 311.13, G3: 196, Fs3: 185, F3: 174.61 };
  SoundEngine.prototype.play = function (k) {
    if (this.muted || !this[k]) return; try { this[k](); } catch (e) {}
  };
  SoundEngine.prototype.tick = function () {                       /* fountain-pen tick, pitched randomly, rate-limited */
    var now = performance.now(); if (now - this.lastTick < 45) return; this.lastTick = now;
    this.noise(0, 0.03, 1800 + Math.random() * 1800, 900, 0.05, 2);
  };
  SoundEngine.prototype.page = function () { this.noise(0, 0.5, 700, 3200, 0.16, 0.6); this.noise(0.12, 0.3, 2400, 900, 0.07, 0.7); };
  SoundEngine.prototype.click = function () { this.tone(1500, 0, 0.025, "square", 0.025, 900); this.tone(110, 0, 0.1, "sine", 0.14, 70); this.noise(0, 0.04, 2500, 1200, 0.04, 1.2); };
  SoundEngine.prototype.good = function () {                       /* marimba/bell C5-E5-G5-B5 */
    var self = this; [N.C5, N.E5, N.G5, N.B5].forEach(function (f, i) { self.tone(f, i * 0.11, 0.6, "sine", 0.1); self.tone(f * 3.9, i * 0.11, 0.12, "sine", 0.03); });
  };
  SoundEngine.prototype.uhoh = function () { this.tone(N.G3, 0, 0.2, "sawtooth", 0.05, N.G3); this.tone(N.Fs3, 0.2, 0.2, "sawtooth", 0.05); this.tone(N.F3, 0.4, 0.45, "sawtooth", 0.05, N.F3 * 0.9); };
  SoundEngine.prototype.gossip = function () { var s = this; [N.D4, N.Eb4, N.D4].forEach(function (f, i) { s.tone(f, i * 0.16, 0.22, "triangle", 0.1); s.tone(f * 2, i * 0.16, 0.06, "square", 0.02); }); };
  SoundEngine.prototype.age = function () { this.page(); var s = this; setTimeout(function () { s.play("good"); }, 260); };
  var SE = new SoundEngine(); window.SoundEngine = SoundEngine; window.paperSound = SE;

  /* ================= STEPS 3 + 4 · dock with liquid notch + hero button ================= */
  var dock, busy = false, TABMAP = [[0, "\uD83D\uDCDC", "မှတ်တမ်း"], [1, "\uD83E\uDDCD", "ကိုယ်ရေးအချက်အလက်"], null, [3, "\uD83D\uDC65", "ဆက်ဆံရေး"], [2, "\uD83D\uDEE4\uFE0F", "ဘဝလမ်းကြောင်း"]];
  var NOTCH = "<svg viewBox='0 0 100 34' preserveAspectRatio='xMidYMin meet'><path d='M2 0C16 0 20 1 26 9C32 18 38 25 50 25C62 25 68 18 74 9C80 1 84 0 98 0L98 -2L2 -2Z' fill='#FAF6EE'/><path d='M2 0C16 0 20 1 26 9C32 18 38 25 50 25C62 25 68 18 74 9C80 1 84 0 98 0' fill='none' stroke='rgba(166,158,142,.45)' stroke-width='1.4'/></svg>";
  function buildDock() {
    var app = $("#app"); if (!app || $("#pdock")) return;
    dock = document.createElement("nav"); dock.id = "pdock"; dock.hidden = true; dock.setAttribute("aria-label", "Main navigation");
    var tabs = TABMAP.map(function (t, i) {
      if (!t) return "<div class='pd-hero-slot'><button type='button' class='pd-hero' id='pd-age' aria-label='အသက် +၁ နှစ်'><b>+၁</b><small>နှစ်</small></button><span class='pd-herolb'>အသက်</span></div>";
      return "<button type='button' class='pd-tab' data-t='" + t[0] + "' data-s='" + i + "'><span class='ic'>" + t[1] + "</span><span class='lb'>" + t[2] + "</span></button>";
    }).join("");
    dock.innerHTML = "<div class='pd-strip'><button type='button' class='pd-chip' id='pd-home' title='နေထိုင်မှု'>\uD83C\uDFE0</button><button type='button' class='pd-chip' id='pd-quick' title='မြန်မြန်လှုပ်ရှားမယ်'>\u26A1</button><button type='button' class='pd-chip' id='pd-set' title='ဆက်တင်'>\u2699\uFE0F</button><div class='pd-info'><b></b><small></small></div></div><div class='pd-bar'><div class='pd-liquid'>" + NOTCH + "</div>" + tabs + "</div>";
    app.appendChild(dock);
    dock.addEventListener("click", function (e) {
      var t = e.target.closest(".pd-tab, #pd-home, #pd-quick, #pd-set, #pd-age"); if (!t || !gameS()) return;
      if (t.classList.contains("pd-tab")) { SE.play("page"); window.goTab(+t.dataset.t); }
      else if (t.id === "pd-home") window.goLifestyle();
      else if (t.id === "pd-quick") window.quickActs();
      else if (t.id === "pd-set") window.goTab(4);
      else if (t.id === "pd-age") ageUp(t);
    });
    var hero = $("#pd-age");
    ["pointerdown"].forEach(function (ev) { hero.addEventListener(ev, function () { hero.classList.add("pressing"); }); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { hero.addEventListener(ev, function () { hero.classList.remove("pressing"); }); });
  }
  function readAge() { var m = ($("#hd") || {}).textContent; m = m && m.match(/\u1021\u101E\u1000\u103A\s*([\u1040-\u1049\d]+)/); return m ? toNum(m[1]) : null; }
  function ageUp(btn) {
    if (busy || btn.disabled) return; busy = true; btn.disabled = true;
    var old = readAge(), app = $("#app");
    SE.play("click"); SE.play("age");
    if (!reduce && app) { var f = document.createElement("div"); f.className = "pflip"; app.appendChild(f); setTimeout(function () { f.remove(); }, 700); }
    setTimeout(function () {
      try { window.next(); } catch (e) { console.error(e); }
      var nw = readAge();
      if (!reduce && old !== null && nw !== null && nw !== old) {
        var r = btn.getBoundingClientRect(), roll = document.createElement("div"); roll.className = "age-roll";
        roll.style.left = (r.left + r.width / 2 - 46) + "px"; roll.style.top = (r.top - 46) + "px";
        roll.innerHTML = "<div><span>အသက် " + toMy(old) + "</span><span>အသက် " + toMy(nw) + "</span></div>";
        document.body.appendChild(roll); setTimeout(function () { roll.remove(); }, 1300);
      }
      setTimeout(function () { busy = false; sync(); }, reduce ? 0 : 600);
    }, reduce ? 0 : 330);
  }
  function sync() {
    if (!dock) return;
    var tb = $("#tb"), dk = $("#dk"), kids = tb ? [].slice.call(tb.children) : [];
    if (!kids.length || !gameS()) { dock.hidden = true; return; }
    dock.hidden = false;
    var on = kids.findIndex(function (k) { return k.classList.contains("on"); }); if (on < 0) on = 0;
    var slot = TABMAP.findIndex(function (t) { return t && t[0] === on; });
    [].forEach.call(dock.querySelectorAll(".pd-tab"), function (b) { var a = +b.dataset.s === slot; b.classList.toggle("on", a); b.setAttribute("aria-current", a ? "page" : "false"); });
    var liquid = $(".pd-liquid", dock); liquid.style.display = slot < 0 ? "none" : ""; if (slot >= 0) liquid.style.setProperty("--pi", slot);
    var info = dk && $(".dk-info", dk);
    if (info) { $(".pd-info b", dock).textContent = (info.querySelector("b") || {}).textContent || ""; $(".pd-info small", dock).textContent = (info.querySelector("small") || {}).textContent || ""; }
    var ag = dk && $(".ag", dk), hero = $("#pd-age");
    if (!busy) { hero.disabled = !ag || ag.disabled; }
    hero.classList.toggle("ready", !hero.disabled);
  }
  var syncQ = 0; function qsync() { cancelAnimationFrame(syncQ); syncQ = requestAnimationFrame(sync); }

  /* ================= Paperclip mute button ================= */
  function buildClip() {
    var app = $("#app"); if (!app) return; var b = document.createElement("button"); b.id = "pclip"; b.type = "button";
    b.innerHTML = "<svg viewBox='0 0 28 46' fill='none' stroke='#B8893A' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M9 31V11a5 5 0 0 1 10 0v24a8 8 0 0 1-16 0V13'/></svg>";
    function st() { b.classList.toggle("off", SE.muted); b.setAttribute("aria-pressed", SE.muted ? "true" : "false"); b.setAttribute("aria-label", SE.muted ? "အသံ ပိတ်ထား" : "အသံ ဖွင့်ထား"); b.title = SE.muted ? "အသံ ဖွင့်မည်" : "အသံ ပိတ်မည်"; }
    b.addEventListener("click", function () { SE.setMuted(!SE.muted); st(); if (!SE.muted) { SE.ac(); SE.play("click"); } });
    st(); app.appendChild(b);
  }

  /* ================= Step 2 · pressed ✓ + click sounds ================= */
  document.addEventListener("pointerdown", function () { SE.ac(); }, true);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#ct button, #md button, #pdock .pd-chip");
    if (!b || b.disabled) return;
    if (b.closest(".decision-actions") || b.closest("#md")) { b.classList.add("pressed"); setTimeout(function () { b.classList && b.classList.remove("pressed"); }, 650); }
    SE.play("click");
  }, true);

  /* ================= Step 6 · grapheme-safe typewriter ================= */
  var seg = null; try { if (window.Intl && Intl.Segmenter) seg = new Intl.Segmenter("my", { granularity: "grapheme" }); } catch (e) {}
  function graphemes(s) { return seg ? Array.from(seg.segment(s), function (x) { return x.segment; }) : Array.from(s); }
  var tw = { running: false, finish: null }, lastKey = "";
  function typeRows(rows) {
    var parts = [];
    rows.forEach(function (el) {
      var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode())) { if (n.nodeValue.trim()) { var g = graphemes(n.nodeValue); parts.push({ n: n, g: g, full: n.nodeValue }); n.nodeValue = ""; } }
    });
    if (!parts.length) return;
    var total = parts.reduce(function (a, p) { return a + p.g.length; }, 0), per = total > 260 ? 3 : total > 120 ? 2 : 1;
    var pi = 0, gi = 0, timer = null, ct = $("#ct");
    var last = rows[rows.length - 1]; last.classList.add("tw-cursor");
    function done() {
      clearInterval(timer); parts.forEach(function (p) { p.n.nodeValue = p.full; }); last.classList.remove("tw-cursor");
      tw.running = false; tw.finish = null; if (ct) ct.removeEventListener("click", skip, true);
    }
    function skip() { done(); }
    tw.running = true; tw.finish = done; if (ct) ct.addEventListener("click", skip, true);
    timer = setInterval(function () {
      for (var k = 0; k < per; k++) {
        var p = parts[pi]; if (!p) return done();
        gi++; p.n.nodeValue = p.g.slice(0, gi).join("");
        if (gi >= p.g.length) { pi++; gi = 0; }
      }
      SE.tick();
      if (!parts[pi]) done(); else if (ct && ct.scrollHeight - ct.scrollTop - ct.clientHeight < 140) ct.scrollTop = ct.scrollHeight;
    }, 24);
  }
  function onCt() {
    if (tw.finish) tw.finish();
    var ct = $("#ct"); if (!ct || reduce) return;
    var on = $("#tb .main-tab.on"), tab0 = on && on === $("#tb").children[0];
    if (!tab0) return;
    var rows = [].slice.call(ct.querySelectorAll(":scope > .n")).slice(-5);
    if (!rows.length) return;
    var key = rows.map(function (r) { return r.textContent; }).join("|");
    if (key === lastKey) return; lastKey = key;
    typeRows(rows);
  }

  /* ================= Sitcom cues from the game's own changes ================= */
  var lastAge = null, batch = 0, bt = null;
  function watchHeader() {
    var hd = $("#hd"); if (!hd) return;
    new MutationObserver(function () { var a = readAge(); if (a !== null) { lastAge = a; } }).observe(hd, { childList: true, subtree: true, characterData: true });
  }
  function watchStats() {
    var st = $("#st"); if (!st) return;
    new MutationObserver(function () {
      [].forEach.call(st.querySelectorAll(".b em"), function (em) {
        var v = toNum(em.textContent); if (isNaN(v)) return;
        if (em.__v === undefined) { em.__v = v; return; }
        if (v !== em.__v) { batch += v - em.__v; em.__v = v; clearTimeout(bt); bt = setTimeout(function () { var s = batch; batch = 0; if (s >= 6) SE.play("good"); else if (s <= -6) SE.play("uhoh"); }, 220); }
      });
    }).observe(st, { childList: true, subtree: true, characterData: true });
  }
  function watchPopups() {
    new MutationObserver(function (recs) {
      recs.forEach(function (r) { [].forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1 && n.id === "md" && n.querySelector(".decision-actions")) SE.play("gossip"); }); });
    }).observe(document.body, { childList: true });
  }

  ready(function () {
    buildDock(); buildClip();
    ["#tb", "#dk"].forEach(function (s) { var el = $(s); if (el) new MutationObserver(qsync).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "disabled"] }); });
    var ct = $("#ct"); if (ct) new MutationObserver(onCt).observe(ct, { childList: true });
    watchHeader(); watchStats(); watchPopups(); sync();
  });
})();
