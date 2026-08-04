/* ============================================================================
   CORENCORE LIFE — cinematic architectural experience
   Self-contained. No dependencies.
   ========================================================================== */
(function () {
  "use strict";
  var FLAT = /[?&]flat/.test(location.search);           // QA: render final state, no motion
  if (FLAT) document.documentElement.classList.add("flat");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches || FLAT;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ------------------------------------------------ DRAFTING CURSOR + GUIDES */
  (function () {
    if (!finePointer) return;
    var cur = $(".cursor"), dot = $(".cursor-dot"), gx = $(".guide-x"), gy = $(".guide-y");
    if (!cur) return;
    document.body.classList.add("cursor-on");
    var mx = window.innerWidth / 2, my = window.innerHeight / 2, cx = mx, cy = my, shown = false;
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      if (!shown) { shown = true; [cur, dot, gx, gy].forEach(function (el) { el.style.opacity = ""; el.style.opacity = 1; }); }
      dot.style.transform = "translate(" + mx + "px," + my + "px)";
      gx.style.transform = "translateY(" + my + "px)";
      gy.style.transform = "translateX(" + mx + "px)";
    }, { passive: true });
    // smooth trailing crosshair
    (function loop() {
      cx += (mx - cx) * 0.22; cy += (my - cy) * 0.22;
      cur.style.transform = "translate(" + cx + "px," + cy + "px)";
      requestAnimationFrame(loop);
    })();
    document.addEventListener("mouseleave", function () { [cur, dot, gx, gy].forEach(function (el) { el.style.opacity = 0; }); shown = false; });
    // hover state + guides on interactive elements
    document.addEventListener("pointerover", function (e) {
      if (e.target.closest("[data-hover], a, button, input, textarea, [role=button]")) {
        cur.classList.add("is-hover"); document.body.classList.add("guides-on");
      }
    });
    document.addEventListener("pointerout", function (e) {
      if (e.target.closest("[data-hover], a, button, input, textarea, [role=button]")) {
        cur.classList.remove("is-hover"); document.body.classList.remove("guides-on");
      }
    });
  })();

  /* -------------------------------------------------------------- NAV */
  var nav = $("#nav"), navToggle = $("#navToggle"), navLinks = $("#navLinks");
  var lastY = window.scrollY, navHidden = false;
  function navScroll() {
    var y = window.scrollY;
    nav.classList.toggle("solid", y > 40);
    if (!nav.classList.contains("menu-open")) {
      if (y > lastY && y > 220 && !navHidden) { nav.classList.add("hidden"); navHidden = true; }
      else if (y < lastY && navHidden) { nav.classList.remove("hidden"); navHidden = false; }
    }
    lastY = y;
  }
  window.addEventListener("scroll", navScroll, { passive: true });
  navToggle.addEventListener("click", function () {
    var open = nav.classList.toggle("menu-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) { nav.classList.remove("hidden"); navHidden = false; }
  });
  $$(".nav__link", navLinks).forEach(function (l) {
    l.addEventListener("click", function () { nav.classList.remove("menu-open"); navToggle.setAttribute("aria-expanded", "false"); });
  });
  // smooth scrolling handled in JS (CSS scroll is instant, so deep-links/QA land correctly)
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return; }
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });

  /* ------------------------------------------------------- HERO INTRO */
  var hero = $("#hero"), heroSvg = $("#heroSvg");
  if (heroSvg) { $$("[data-draw]", heroSvg).forEach(function (el) { el.setAttribute("pathLength", "1"); }); }
  function playHero() {
    if (reduce) { hero.classList.add("skip"); return; }
    hero.classList.add("run");
    // allow skip on early interaction
    var skip = function () { hero.classList.remove("run"); hero.classList.add("skip"); off(); };
    var off = function () {
      window.removeEventListener("wheel", onIntent); window.removeEventListener("touchmove", onIntent);
      window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onIntent);
    };
    var t0 = Date.now();
    var onIntent = function () { if (Date.now() - t0 > 250) skip(); };
    var onKey = function (e) { if (e.key === "PageDown" || e.key === " " || e.key === "ArrowDown" || e.key === "End") skip(); };
    window.addEventListener("wheel", onIntent, { passive: true });
    window.addEventListener("touchmove", onIntent, { passive: true });
    window.addEventListener("pointerdown", onIntent);
    window.addEventListener("keydown", onKey);
    setTimeout(off, 4000);
  }
  if (document.readyState === "complete") playHero();
  else window.addEventListener("load", playHero);

  /* HERO layer chips */
  $$(".lchip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var name = chip.getAttribute("data-layer");
      var on = chip.getAttribute("aria-pressed") === "true";
      chip.setAttribute("aria-pressed", on ? "false" : "true");
      $$('.dl[data-layer="' + name + '"]', heroSvg).forEach(function (g) { g.classList.toggle("off", on); });
    });
  });

  /* ---------------------------------------------------- REVEAL ON SCROLL */
  var revealEls = $$(".reveal, .g-reveal, .sheet-head");
  function revealCheck() {
    var vh = window.innerHeight;
    for (var i = revealEls.length - 1; i >= 0; i--) {
      var el = revealEls[i], r = el.getBoundingClientRect();
      if (r.top < vh * 0.9 && r.bottom > 0) { el.classList.add("in"); revealEls.splice(i, 1); }
    }
  }
  if (reduce) { revealEls.forEach(function (el) { el.classList.add("in"); }); revealEls = []; }
  else { revealCheck(); setTimeout(revealCheck, 180); window.addEventListener("load", revealCheck); }

  /* ---------------------------------------------------- PARALLAX (subtle) */
  var parEls = $$(".par");
  var ticking = false;
  function parallax() {
    var vh = window.innerHeight;
    parEls.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var mid = r.top + r.height / 2;
      var off = (mid - vh / 2) / vh;               // -0.5..0.5-ish
      el.style.transform = "translate3d(0," + (off * -22).toFixed(2) + "px,0)";
    });
    ticking = false;
  }

  /* ---------------------------------------------------- EXHIBIT SCRUB */
  var scroller = $("#exhibitScroller");
  var steps = scroller ? $$(".exhibit__step", scroller) : [];
  var stepItems = scroller ? $$("#exhibitSteps .s") : [];
  var deskExhibit = window.matchMedia("(min-width:1001px)").matches;
  var curStep = -1;
  function setStep(i) {
    if (i === curStep) return; curStep = i;
    steps.forEach(function (s, k) { s.classList.toggle("active", k === i); });
    stepItems.forEach(function (s, k) { s.classList.toggle("on", k === i); });
  }
  function exhibitScrub() {
    if (!scroller || !deskExhibit) return;
    var r = scroller.getBoundingClientRect();
    var vh = window.innerHeight;
    var total = r.height - vh;                       // scrollable distance
    var p = clamp((-r.top) / total, 0, 0.9999);      // 0..1 progress
    setStep(Math.floor(p * steps.length));
  }

  /* combined scroll handler (rAF) */
  function onScrollRAF() {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { revealCheck(); parallax(); exhibitScrub(); ticking = false; }); }
  }
  window.addEventListener("scroll", onScrollRAF, { passive: true });
  window.addEventListener("resize", function () { deskExhibit = window.matchMedia("(min-width:1001px)").matches; parallax(); exhibitScrub(); });
  if (!reduce) parallax();
  if (scroller) { if (deskExhibit) exhibitScrub(); else setStep(3); }

  /* ------------------------------------------------------- LIGHTBOX */
  var triggers = $$("[data-full]").filter(function (el) { return el.classList.contains("plate__img") || el.classList.contains("gplate"); });
  var lb = $("#lightbox");
  var lbImg = $("#lbImg"), lbTitle = $("#lbTitle"), lbRef = $("#lbRef"), lbCount = $("#lbCount");
  var lbClose = $("#lbClose"), lbPrev = $("#lbPrev"), lbNext = $("#lbNext");
  var current = 0, lastFocus = null;
  function show(i) {
    current = (i + triggers.length) % triggers.length;
    var t = triggers[current], img = t.querySelector("img");
    lbImg.src = t.getAttribute("data-full");
    lbImg.alt = (img ? img.alt : "") || t.getAttribute("data-title") || "";
    lbTitle.textContent = t.getAttribute("data-title") || "";
    lbRef.textContent = t.getAttribute("data-ref") || "";
    lbCount.textContent = ("0" + (current + 1)).slice(-2) + " / " + ("0" + triggers.length).slice(-2);
  }
  function openLB(i) { lastFocus = document.activeElement; show(i); lb.classList.add("open"); document.body.classList.add("noscroll"); lbClose.focus(); }
  function closeLB() { lb.classList.remove("open"); document.body.classList.remove("noscroll"); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  triggers.forEach(function (t, i) {
    t.addEventListener("click", function (e) { e.preventDefault(); openLB(i); });
    t.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(i); } });
  });
  lbClose.addEventListener("click", closeLB);
  lbPrev.addEventListener("click", function () { show(current - 1); });
  lbNext.addEventListener("click", function () { show(current + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__stage")) closeLB(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB();
    else if (e.key === "ArrowLeft") show(current - 1);
    else if (e.key === "ArrowRight") show(current + 1);
  });

  /* ------------------------------------------- LIVE TITLE BLOCK + ACTIVE NAV */
  var sections = $$("main section[data-sheet]");
  var status = $("#status"), stSheet = $("#stSheet"), stTitle = $("#stTitle"), stPage = $("#stPage"), stProg = $("#stProg");
  var total = sections.length;
  var navMap = {};
  $$(".nav__link").forEach(function (l) { navMap[l.getAttribute("href")] = l; });
  var activeIdx = -1;
  function statusScroll() {
    var y = window.scrollY, vh = window.innerHeight, line = y + vh * 0.42, idx = 0;
    for (var i = 0; i < sections.length; i++) { if (sections[i].offsetTop <= line) idx = i; }
    if (idx !== activeIdx) {
      activeIdx = idx;
      var s = sections[idx];
      stSheet.textContent = s.getAttribute("data-sheet");
      stTitle.textContent = s.getAttribute("data-title");
      stPage.textContent = ("0" + (idx + 1)).slice(-2) + " / " + ("0" + total).slice(-2);
      $$(".nav__link").forEach(function (l) { l.classList.remove("active"); });
      var link = navMap["#" + s.id]; if (link) link.classList.add("active");
    }
    var docH = document.documentElement.scrollHeight - vh;
    stProg.style.width = (docH > 0 ? clamp(y / docH, 0, 1) * 100 : 0).toFixed(1) + "%";
    status.classList.toggle("show", y > vh * 0.6);
  }
  window.addEventListener("scroll", statusScroll, { passive: true });
  window.addEventListener("resize", statusScroll, { passive: true });
  statusScroll();

  /* ------------------------------------------------------ RFI VALIDATION */
  var form = $("#rfiForm"), statusMsg = $("#formStatus");
  function validField(field) {
    var input = field.querySelector("input, textarea"); if (!input) return true;
    var v = input.value.trim(), ok = true;
    if (input.hasAttribute("required") && !v) ok = false;
    if (ok && input.type === "email" && v) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    if (ok && input.type === "tel" && v) ok = v.replace(/[^0-9]/g, "").length >= 6;
    field.classList.toggle("invalid", !ok); return ok;
  }
  $$(".field", form).forEach(function (field) {
    var input = field.querySelector("input, textarea"); if (!input) return;
    input.addEventListener("blur", function () { validField(field); });
    input.addEventListener("input", function () { if (field.classList.contains("invalid")) validField(field); });
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = $$(".field", form), allOk = true, firstBad = null;
    fields.forEach(function (f) { var ok = validField(f); if (!ok && !firstBad) firstBad = f; allOk = allOk && ok; });
    if (!allOk) {
      statusMsg.style.color = "var(--red)";
      statusMsg.textContent = "Please complete the highlighted fields.";
      if (firstBad) { var inp = firstBad.querySelector("input, textarea"); if (inp) inp.focus(); }
      return;
    }
    var name = ($("#first").value.trim() + " " + $("#last").value.trim()).trim();
    statusMsg.style.color = "var(--blue)";
    statusMsg.textContent = "Thank you" + (name ? ", " + name : "") + " — request received. We reply within one working day.";
    form.reset();
    fields.forEach(function (f) { f.classList.remove("invalid"); });
  });

  /* deep-link / QA: ?y=<px> jumps to a scroll position */
  var mY = location.search.match(/[?&]y=(\d+)/);
  if (mY) {
    var y = parseInt(mY[1], 10), de = document.documentElement, prev = de.style.scrollBehavior;
    de.style.scrollBehavior = "auto";
    setTimeout(function () { window.scrollTo(0, y); de.style.scrollBehavior = prev; revealCheck(); parallax(); exhibitScrub(); statusScroll(); }, 40);
  }

})();

