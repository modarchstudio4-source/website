/* ============================================================
   MODARCH STUDIO — main.js
   Work filtering + contact form (static, no backend)
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Work / portfolio filtering ---------- */
  var filters = document.querySelectorAll(".filter[data-filter]");
  var cards = document.querySelectorAll(".work-grid .pcard[data-cats]");
  if (filters.length && cards.length) {
    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        filters.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
        btn.classList.add("is-active"); btn.setAttribute("aria-pressed", "true");
        cards.forEach(function (card) {
          var cats = card.getAttribute("data-cats") || "";
          var show = (f === "all") || cats.split(" ").indexOf(f) !== -1;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  /* ---------- Contact form (mailto fallback, no backend) ---------- */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = form.getAttribute("data-mailto") || "hello@modarchstudio.com";
      var name = (form.querySelector('[name="name"]') || {}).value || "";
      var email = (form.querySelector('[name="email"]') || {}).value || "";
      var msg = (form.querySelector('[name="message"]') || {}).value || "";
      var subject = encodeURIComponent("Project enquiry — " + (name || "MODARCH website"));
      var body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\n" + msg
      );
      var note = form.querySelector("[data-form-note]");
      if (note) { note.textContent = "Opening your email app…"; note.hidden = false; }
      window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
    });
  }
})();
