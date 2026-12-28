/* ============================================================
   MODARCH STUDIO — navigation.js
   Header behaviour, full-screen menu, custom cursor, back-to-top
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;

  /* ---------- Header: solid + hide-on-scroll ---------- */
  var header = document.querySelector(".site-header");
  if (header) {
    var lastY = window.scrollY;
    var ticking = false;
    function onScroll() {
      var y = window.scrollY;
      header.classList.toggle("is-solid", y > 60);
      if (y > 260 && y > lastY && !document.body.classList.contains("nav-open")) {
        header.classList.add("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
      lastY = y;
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
    }, { passive: true });
    onScroll();
  }

  /* ---------- Full-screen menu overlay ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var overlay = document.querySelector(".nav-overlay");
  function closeMenu() {
    document.body.classList.remove("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
    document.documentElement.style.overflow = "";
    if (overlay) overlay.setAttribute("aria-hidden", "true");
  }
  function openMenu() {
    document.body.classList.add("nav-open");
    if (toggle) toggle.setAttribute("aria-expanded", "true");
    document.documentElement.style.overflow = "hidden";
    if (overlay) overlay.setAttribute("aria-hidden", "false");
  }
  if (toggle && overlay) {
    toggle.addEventListener("click", function () {
      if (document.body.classList.contains("nav-open")) closeMenu(); else openMenu();
    });
    overlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Back to top ---------- */
  document.querySelectorAll("[data-to-top]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* ---------- Custom cursor ---------- */
  if (finePointer && !reduce) {
    var dot = document.createElement("div"); dot.className = "cursor";
    var label = document.createElement("div"); label.className = "cursor__label";
    document.body.appendChild(dot); document.body.appendChild(label);
    var mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my;
    window.addEventListener("mousemove", function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function loop() {
      cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
      dot.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      label.style.transform = "translate(" + cx + "px," + cy + "px) translate(-50%,-50%)";
      requestAnimationFrame(loop);
    })();
    var hoverSel = "a, button, .pcard, [data-cursor]";
    document.querySelectorAll(hoverSel).forEach(function (el) {
      el.addEventListener("mouseenter", function () {
        dot.classList.add("is-hover");
        var t = el.getAttribute("data-cursor-label");
        label.textContent = t || "";
      });
      el.addEventListener("mouseleave", function () {
        dot.classList.remove("is-hover");
        label.textContent = "";
      });
    });
    window.addEventListener("mouseout", function (e) {
      if (!e.relatedTarget) dot.style.opacity = "0";
    });
    window.addEventListener("mouseover", function () { dot.style.opacity = "1"; });
  }

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
