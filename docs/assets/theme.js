(function () {
  var KEY = "pmtoolbox-theme";
  var root = document.documentElement;

  function apply(theme) {
    if (theme === "light" || theme === "dark") {
      root.setAttribute("data-theme", theme);
    } else {
      root.removeAttribute("data-theme");
    }
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved);

  function current() {
    var attr = root.getAttribute("data-theme");
    if (attr) return attr;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");
    var nav = header && header.querySelector("nav.primary");
    var themeBtn = header && header.querySelector(".theme-toggle");
    if (!themeBtn) return;

    // Second theme button that lives inside the mobile menu.
    var menuThemeBtn = null;
    if (nav) {
      menuThemeBtn = document.createElement("button");
      menuThemeBtn.type = "button";
      menuThemeBtn.className = "menu-theme-toggle";
      nav.appendChild(menuThemeBtn);
    }

    function paintTheme() {
      var dark = current() === "dark";
      themeBtn.textContent = dark ? "☀️" : "🌙";
      if (menuThemeBtn) menuThemeBtn.textContent = dark ? "☀️  Light mode" : "🌙  Dark mode";
    }
    paintTheme();

    function toggleTheme() {
      var next = current() === "dark" ? "light" : "dark";
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      paintTheme();
    }
    themeBtn.addEventListener("click", toggleTheme);
    if (menuThemeBtn) menuThemeBtn.addEventListener("click", toggleTheme);

    if (!nav) return;

    // Mobile hamburger menu: injected so pages without JS keep the plain wrapped nav.
    nav.id = nav.id || "primary-nav";
    var toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "nav-toggle";
    toggle.setAttribute("aria-controls", nav.id);

    function setOpen(open) {
      header.classList.toggle("nav-open", open);
      root.classList.toggle("nav-locked", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.textContent = open ? "✕" : "☰";
    }
    setOpen(false);

    toggle.addEventListener("click", function () {
      setOpen(!header.classList.contains("nav-open"));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && header.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    // Close when a link is followed, and when a page is restored from the back/forward cache.
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    window.addEventListener("pageshow", function () { setOpen(false); });
    // Close if the window grows past the mobile breakpoint.
    var mobile = window.matchMedia("(max-width: 640px)");
    var onChange = function (e) { if (!e.matches) setOpen(false); };
    if (mobile.addEventListener) mobile.addEventListener("change", onChange);
    else if (mobile.addListener) mobile.addListener(onChange);

    themeBtn.insertAdjacentElement("afterend", toggle);
    root.classList.add("js-nav");
  });
})();
