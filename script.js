(function () {
  "use strict";
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Theme ---------- */
  var themeBtn = $("theme");
  var metaLight = document.querySelector('meta[name="theme-color"][media*="light"]');
  var metaDark = document.querySelector('meta[name="theme-color"][media*="dark"]');
  function applyTheme(mode, remember) {
    root.setAttribute("data-resolved", mode);
    if (remember) { try { localStorage.setItem("theme", mode); } catch (e) {} }
    var color = mode === "dark" ? "#0d1226" : "#f6f7fb";
    if (metaLight) metaLight.setAttribute("content", color);
    if (metaDark) metaDark.setAttribute("content", color);
  }
  applyTheme(root.getAttribute("data-resolved") || "light", false);
  themeBtn.addEventListener("click", function () {
    applyTheme(root.getAttribute("data-resolved") === "dark" ? "light" : "dark", true);
  });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) applyTheme(e.matches ? "dark" : "light", false);
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("menu");
  var nav = $("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); }
  });

  /* ---------- Hero: the code writes the card ---------- */
  var codeEl = $("code");
  var card = $("preview-card");
  var steps = [
    { html: '<span class="t">&lt;section</span> <span class="a">id</span>=<span class="s">"home"</span><span class="t">&gt;</span>\n', show: null },
    { html: '  <span class="t">&lt;h1&gt;</span>Hello, I\u2019m a Web Developer<span class="t">&lt;/h1&gt;</span>\n', show: "title" },
    { html: '  <span class="t">&lt;p&gt;</span>I build responsive websites.<span class="t">&lt;/p&gt;</span>\n', show: "text" },
    { html: '  <span class="t">&lt;button&gt;</span>View Projects<span class="t">&lt;/button&gt;</span>\n', show: "btn" },
    { html: '<span class="t">&lt;/section&gt;</span>', show: null }
  ];
  function reveal(which) {
    card.hidden = false;
    if (which === "title") $("pv-title").textContent = "Hello, I\u2019m a Web Developer";
    if (which === "text") $("pv-text").textContent = "I build responsive websites.";
    if (which === "btn") $("pv-btn").textContent = "View Projects";
  }
  (function runEditor() {
    var i = 0;
    var out = "";
    function next() {
      if (i >= steps.length) return;
      out += steps[i].html;
      codeEl.innerHTML = out;
      reveal(steps[i].show);
      i += 1;
      if (reduceMotion) { next(); } else { setTimeout(next, 650); }
    }
    next();
  })();

  /* ---------- Scroll progress, back to top, active link ---------- */
  var bar = $("progress");
  var toTop = $("to-top");
  var ticking = false;
  function onScroll() {
    var h = root.scrollHeight - window.innerHeight;
    var p = h > 0 ? Math.min(1, window.scrollY / h) : 0;
    bar.style.transform = "scaleX(" + p + ")";
    toTop.hidden = window.scrollY < 600;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  var links = [].slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) {
            if (a.getAttribute("href") === "#" + en.target.id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["about", "skills", "projects", "resume", "contact"].forEach(function (id) { spy.observe($(id)); });

    var skillList = $("skills-list");
    var once = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (en) { if (en.isIntersecting) { skillList.classList.add("in"); o.disconnect(); } });
    }, { threshold: 0.25 });
    once.observe(skillList);
  } else {
    $("skills-list").classList.add("in");
  }

  /* ---------- Project filter ---------- */
  var chips = [].slice.call(document.querySelectorAll(".chip"));
  var projects = [].slice.call(document.querySelectorAll(".project"));
  var empty = $("empty");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c === chip)); });
      var shown = 0;
      projects.forEach(function (p) {
        var match = f === "all" || p.getAttribute("data-tags").split(" ").indexOf(f) !== -1;
        p.hidden = !match;
        if (match) shown += 1;
      });
      empty.hidden = shown !== 0;
    });
  });

  /* ---------- Contact form (opens the visitor's email app) ---------- */
  var OWNER_EMAIL = "babatundeawoyemi91@gmail.com"; /* Add your email address between the quotes to turn the form on. */
  var form = $("contact-form");
  var status = $("form-status");
  var fields = [
    { id: "name", msg: "Enter your name." },
    { id: "email", msg: "Enter a valid email address, like name@example.com.", email: true },
    { id: "message", msg: "Write a short message." }
  ];
  function validate() {
    var firstBad = null;
    fields.forEach(function (f) {
      var el = $(f.id);
      var err = $(f.id + "-err");
      var v = el.value.trim();
      var bad = !v || (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
      el.setAttribute("aria-invalid", String(bad));
      if (bad) { el.setAttribute("aria-describedby", f.id + "-err"); err.textContent = f.msg; err.hidden = false; if (!firstBad) firstBad = el; }
      else { el.removeAttribute("aria-describedby"); err.hidden = true; err.textContent = ""; }
    });
    return firstBad;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.className = "status";
    status.textContent = "";
    var bad = validate();
    if (bad) { bad.focus(); return; }
    if (!OWNER_EMAIL) {
      status.className = "status bad";
      status.textContent = "This form is not connected to an email address yet. Use the GitHub link to reach me.";
      return;
    }
    var subject = encodeURIComponent("Portfolio message from " + $("name").value.trim());
    var body = encodeURIComponent($("message").value.trim() + "\n\nFrom: " + $("name").value.trim() + " (" + $("email").value.trim() + ")");
    window.location.href = "mailto:" + OWNER_EMAIL + "?subject=" + subject + "&body=" + body;
    status.textContent = "Your email app should open with the message ready to send.";
  });

  $("year").textContent = String(new Date().getFullYear());

  /* ---------- Service worker, update toast, install prompt ---------- */
  var toast = $("toast");
  var toastText = $("toast-text");
  var toastAction = $("toast-action");
  var toastClose = $("toast-close");
  function showToast(text, actionLabel, onAction) {
    toastText.textContent = text;
    toastAction.textContent = actionLabel || "";
    toastAction.onclick = onAction || null;
    toast.hidden = false;
  }
  toastClose.addEventListener("click", function () { toast.hidden = true; });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").then(function (reg) {
        function prompt(worker) {
          showToast("A new version is ready.", "Refresh", function () { worker.postMessage("SKIP_WAITING"); });
        }
        if (reg.waiting && navigator.serviceWorker.controller) prompt(reg.waiting);
        reg.addEventListener("updatefound", function () {
          var w = reg.installing;
          if (!w) return;
          w.addEventListener("statechange", function () {
            if (w.state === "installed" && navigator.serviceWorker.controller) prompt(w);
          });
        });
      }).catch(function () {});
      var reloaded = false;
      navigator.serviceWorker.addEventListener("controllerchange", function () {
        if (reloaded) return; reloaded = true; window.location.reload();
      });
    });
  }

  var standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  var dismissed = false;
  try { dismissed = localStorage.getItem("install-dismissed") === "1"; } catch (e) {}
  var deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    if (standalone || dismissed) return;
    setTimeout(function () {
      if (!deferred) return;
      showToast("Install this portfolio on your phone for quick access, even offline.", "Install", function () {
        var d = deferred; deferred = null; toast.hidden = true;
        d.prompt();
      });
      toastClose.onclick = function () { toast.hidden = true; try { localStorage.setItem("install-dismissed", "1"); } catch (err) {} };
    }, 12000);
  });
  window.addEventListener("appinstalled", function () { toast.hidden = true; deferred = null; });

  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
  if (isIOS && !standalone && !dismissed) {
    setTimeout(function () {
      showToast("To install: tap the Share button, then Add to Home Screen.", "", null);
      toastClose.onclick = function () { toast.hidden = true; try { localStorage.setItem("install-dismissed", "1"); } catch (err) {} };
    }, 15000);
  }
})();
