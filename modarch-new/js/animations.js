/* ============================================================
   MODARCH STUDIO — animations.js
   Loader, scroll reveals (rect-based, no IntersectionObserver
   dependency), split-text, parallax, counters, page transitions.
   Images can never stay hidden: reveal-in-view + hard failsafe.
   ============================================================ */
(function () {
  "use strict";
  window.__modarchReady = true;               // signals the inline failsafe to stand down
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = window.matchMedia("(hover:none), (pointer:coarse)").matches;

  /* ---------- Split text into words ---------- */
  function splitText(el) {
    var nodes = Array.prototype.slice.call(el.childNodes);
    el.textContent = "";
    el.classList.add("split");
    var line = document.createElement("span");
    line.className = "line";
    var wi = 0;
    function pushText(text) {
      text.split(/(\s+)/).forEach(function (w) {
        if (w === "") return;
        if (w.trim() === "") { line.appendChild(document.createTextNode(w)); return; }
        var span = document.createElement("span");
        span.className = "word";
        span.style.setProperty("--wi", wi++);
        span.textContent = w;
        line.appendChild(span);
      });
    }
    nodes.forEach(function (n) {
      if (n.nodeType === 3) pushText(n.textContent);
      else if (n.nodeName === "BR") line.appendChild(document.createElement("br"));
      else pushText(n.textContent || "");
    });
    el.appendChild(line);
  }
  document.querySelectorAll("[data-split]").forEach(splitText);

  /* ---------- Stagger index on children ---------- */
  document.querySelectorAll("[data-stagger]").forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.style.setProperty("--i", i);
    });
  });

  /* ---------- Counters ---------- */
  function animateCount(el) {
    if (reduce) { el.textContent = el.getAttribute("data-count"); return; }
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-count-suffix") || "";
    var dur = 1400, start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Scroll reveals (rect-based — works everywhere) ---------- */
  var pending = [].slice.call(document.querySelectorAll(
    "[data-reveal], [data-stagger], .reveal-img, .split, [data-count]"
  ));
  function reveal(el) {
    el.classList.add("is-in");
    if (el.hasAttribute("data-count")) animateCount(el);
  }
  function inView(el) {
    var r = el.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    return r.top < vh - vh * 0.06 && r.bottom > 0;
  }
  function check() {
    for (var i = pending.length - 1; i >= 0; i--) {
      if (inView(pending[i])) { reveal(pending[i]); pending.splice(i, 1); }
    }
  }
  // initial pass on next frame so the entrance transition still plays
  requestAnimationFrame(function () { requestAnimationFrame(check); });
  var tick = false;
  window.addEventListener("scroll", function () {
    if (!tick) { requestAnimationFrame(function () { check(); tick = false; }); tick = true; }
  }, { passive: true });
  window.addEventListener("resize", check);
  window.addEventListener("load", check);
  // HARD FAILSAFE: nothing may stay hidden — reveal all after 3s no matter what
  setTimeout(function () { pending.forEach(reveal); pending = []; }, 3000);

  /* ---------- Parallax ---------- */
  var parallaxEls = [].slice.call(document.querySelectorAll("[data-parallax]"));
  if (parallaxEls.length && !reduce && !touch) {
    var pTick = false;
    function parallax() {
      var vh = window.innerHeight;
      parallaxEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        var speed = parseFloat(el.getAttribute("data-parallax")) || 0.12;
        var offset = (rect.top + rect.height / 2 - vh / 2) * speed * -1;
        el.style.transform = "translate3d(0," + offset.toFixed(2) + "px,0)";
      });
      pTick = false;
    }
    window.addEventListener("scroll", function () {
      if (!pTick) { requestAnimationFrame(parallax); pTick = true; }
    }, { passive: true });
    window.addEventListener("resize", parallax);
    parallax();
  }

  /* ---------- Loader ---------- */
  function revealContent() { document.body.classList.add("loaded"); }
  var loader = document.querySelector(".loader");
  if (loader && !reduce && !sessionStorage.getItem("modarchVisited")) {
    var countEl = loader.querySelector(".loader__count"), n = 0;
    var ci = setInterval(function () {
      n += Math.floor(Math.random() * 11) + 4;
      if (n >= 100) { n = 100; clearInterval(ci); }
      if (countEl) countEl.textContent = (n < 10 ? "0" : "") + n;
    }, 90);
    window.addEventListener("load", function () {
      setTimeout(function () {
        if (countEl) countEl.textContent = "100";
        revealContent();
        sessionStorage.setItem("modarchVisited", "1");
      }, 1150);
    });
    setTimeout(revealContent, 2600);          // safety
  } else {
    if (loader) document.body.classList.add("no-loader");
    requestAnimationFrame(revealContent);
  }

  /* ---------- Page transitions ---------- */
  var trans = document.querySelector(".page-trans");
  if (trans && !reduce) {
    if (sessionStorage.getItem("modarchVisited")) {
      trans.classList.add("is-in");
      requestAnimationFrame(function () {
        requestAnimationFrame(function () { trans.classList.add("play-in"); });
      });
      setTimeout(function () { trans.classList.remove("is-in", "play-in"); }, 700);
    }
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (!a) return;
      var href = a.getAttribute("href");
      if (!href || a.target === "_blank" || a.hasAttribute("download")) return;
      if (href.indexOf("#") === 0 || href.indexOf("mailto:") === 0 || href.indexOf("tel:") === 0) return;
      if (a.origin && a.origin !== window.location.origin) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      if (a.href === window.location.href) return;
      e.preventDefault();
      sessionStorage.setItem("modarchVisited", "1");
      trans.classList.add("is-out");
      setTimeout(function () { window.location.href = href; }, 560);
    });
    window.addEventListener("pageshow", function (ev) {
      if (ev.persisted) trans.classList.remove("is-out", "is-in", "play-in");
    });
  }
})();
