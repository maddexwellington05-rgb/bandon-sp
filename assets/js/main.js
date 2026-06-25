/* =============================================================================
   BANDON SUPPLY — main.js
   Vanilla JS, no dependencies. Progressive enhancement: the site is fully
   usable with JS disabled. Honors prefers-reduced-motion.
   ============================================================================= */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var on = function (el, ev, fn, opt) { if (el) el.addEventListener(ev, fn, opt); };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Current year ---------- */
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- Desktop mega menu ---------- */
  $$(".has-mega").forEach(function (li) {
    var btn = $("button", li);
    var closeTimer;
    var setOpen = function (open) {
      clearTimeout(closeTimer);
      li.setAttribute("aria-expanded", open ? "true" : "false");
      if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    on(btn, "click", function (e) { e.preventDefault(); setOpen(li.getAttribute("aria-expanded") !== "true"); });
    on(li, "mouseenter", function () { setOpen(true); });
    on(li, "mouseleave", function () { closeTimer = setTimeout(function () { setOpen(false); }, 120); });
    on(li, "focusin", function () { setOpen(true); });
    on(li, "focusout", function (e) { if (!li.contains(e.relatedTarget)) setOpen(false); });
    on(document, "keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    setOpen(false);
  });

  /* ---------- Mobile drawer ---------- */
  var drawer = $("#mobile-nav");
  var overlay = $(".nav-overlay");
  var toggle = $(".nav-toggle");
  var openDrawer = function () {
    if (!drawer) return;
    drawer.classList.add("open"); if (overlay) overlay.classList.add("open");
    drawer.setAttribute("aria-hidden", "false"); if (toggle) toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    var first = $("a, button", drawer); if (first) first.focus();
  };
  var closeDrawer = function () {
    if (!drawer) return;
    drawer.classList.remove("open"); if (overlay) overlay.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true"); if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.focus(); }
    document.body.style.overflow = "";
  };
  on(toggle, "click", openDrawer);
  on(overlay, "click", closeDrawer);
  on($(".nav-close"), "click", closeDrawer);
  $$("#mobile-nav a").forEach(function (a) { on(a, "click", closeDrawer); });
  on(document, "keydown", function (e) { if (e.key === "Escape" && drawer && drawer.classList.contains("open")) closeDrawer(); });

  /* ---------- Mobile accordion groups ---------- */
  $$(".m-acc-btn").forEach(function (btn) {
    var panel = btn.nextElementSibling;
    on(btn, "click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) panel.style.maxHeight = open ? "0px" : panel.scrollHeight + "px";
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = $$(".reveal, [data-stagger]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- "Open now" status (store-local time, America/Los_Angeles) ----------
     Reflects the main Do-It-Yourself Center hours:
       Mon–Fri 7:30am–5:00pm · Sat 8:30am–4:00pm · Sun closed
     (Outdoor Living & Rental Center keeps slightly different hours — see Visit page.)
     Minutes-from-midnight windows; null = closed that day. */
  var nodes = $$(".js-open-now");
  if (nodes.length) {
    var schedule = { 0: null, 1: [450, 1020], 2: [450, 1020], 3: [450, 1020], 4: [450, 1020], 5: [450, 1020], 6: [510, 960] };
    var now;
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Los_Angeles", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false
      }).formatToParts(new Date());
      var map = {}; parts.forEach(function (p) { map[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var hh = parseInt(map.hour, 10); if (hh === 24) hh = 0;
      now = { day: days[map.weekday], mins: hh * 60 + parseInt(map.minute, 10) };
    } catch (e) { now = null; }
    nodes.forEach(function (node) {
      var dot = $(".dot", node), txt = $(".txt", node);
      if (!now) { if (txt) txt.textContent = "See store hours"; return; }
      var win = schedule[now.day];
      var open = !!win && now.mins >= win[0] && now.mins < win[1];
      if (dot) { dot.classList.remove("dot--open", "dot--closed"); dot.classList.add(open ? "dot--open" : "dot--closed"); }
      if (txt) txt.textContent = open ? "Open now" : "Closed now";
    });
  }

  /* ---------- Accessible product lightbox ---------- */
  var lb = $("#lightbox");
  if (lb) {
    var lbImg = $(".lightbox-fig img", lb), lbCap = $(".lightbox-fig figcaption", lb);
    var triggers = [], idx = 0, lastFocused = null;
    var render = function () {
      var t = triggers[idx]; if (!t) return;
      lbImg.src = t.getAttribute("data-full") || t.querySelector("img").src;
      lbImg.alt = t.querySelector("img") ? t.querySelector("img").alt : "";
      lbCap.textContent = t.getAttribute("data-caption") || "";
    };
    var openLb = function (list, i) {
      triggers = list; idx = i; lastFocused = document.activeElement;
      render(); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden"; $(".lightbox-close", lb).focus();
    };
    var closeLb = function () {
      lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true");
      document.body.style.overflow = ""; if (lastFocused) lastFocused.focus();
    };
    var step = function (d) { idx = (idx + d + triggers.length) % triggers.length; render(); };
    $$("[data-gallery]").forEach(function (gallery) {
      var items = $$(".product-media", gallery);
      items.forEach(function (btn, i) { on(btn, "click", function () { openLb(items, i); }); });
    });
    // standalone triggers (not in a gallery)
    $$(".product-media").forEach(function (btn) {
      if (!btn.closest("[data-gallery]")) on(btn, "click", function () { openLb([btn], 0); });
    });
    on($(".lightbox-close", lb), "click", closeLb);
    on($(".lightbox-nav.prev", lb), "click", function () { step(-1); });
    on($(".lightbox-nav.next", lb), "click", function () { step(1); });
    on(lb, "click", function (e) { if (e.target === lb) closeLb(); });
    on(document, "keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        var f = $$("button", lb);
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Contact / quote form ---------- */
  // PLACEHOLDER: set FORM_ENDPOINT to Bandon Supply's Formspree form id (https://formspree.io).
  // Until then, the form falls back to opening a pre-filled email so no message is lost.
  var FORM_ENDPOINT = "";                          // e.g. "https://formspree.io/f/xxxxxxx"
  var FALLBACK_EMAIL = "info@bandonsupply.com";    // PLACEHOLDER: set to the store's real inbox before launch
  var form = $("#question-form");
  if (form) {
    var status = $(".form-status", form);
    var started = Date.now();
    var say = function (msg, ok) {
      if (!status) return;
      status.textContent = msg; status.className = "form-status show " + (ok ? "ok" : "err");
    };
    on(form, "submit", function (e) {
      e.preventDefault();
      if (form.querySelector('[name="company"]').value) return;          // honeypot
      if (Date.now() - started < 2500) { say("Please take a moment and try again.", false); return; }
      var data = new FormData(form);
      var name = data.get("name") || "", email = data.get("email") || "", message = data.get("message") || "";
      var topic = data.get("topic") || "";
      var mailto = function () {
        var body = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\nAbout: " + topic + "\n\n" + message);
        window.location.href = "mailto:" + FALLBACK_EMAIL + "?subject=" +
          encodeURIComponent("Website message from " + name) + "&body=" + body;
        say("Opening your email app so you can send your message.", true);
      };
      if (!FORM_ENDPOINT) { mailto(); return; }
      var btn = $('button[type="submit"]', form); if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = "Sending…"; }
      fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) {
          if (r.ok) { form.reset(); started = Date.now(); say("Thanks! Your message is on its way. We'll get back to you soon.", true); }
          else { mailto(); }
        })
        .catch(mailto)
        .finally(function () { if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label || "Send message"; } });
    });
  }
})();
