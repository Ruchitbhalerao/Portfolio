/* ==========================================================================
   navigation.js — sticky header state, active-section scroll-spy, and the
   mobile menu drawer (including scroll lock and anchor-click dismissal).
   ========================================================================== */
(function (global) {
  "use strict";

  function init() {
    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    var menu = document.getElementById("mnav");
    var LABEL_OPEN = toggle ? toggle.getAttribute("data-label-open") || "Menu" : "Menu";
    var LABEL_CLOSE = toggle ? toggle.getAttribute("data-label-close") || "Close" : "Close";

    /* --- Mobile drawer ----------------------------------------------------- */
    function setOpen(open) {
      if (!toggle || !menu) return;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? LABEL_CLOSE : LABEL_OPEN;
      menu.hidden = !open;
      document.documentElement.classList.toggle("nav-open", open);
    }

    if (toggle && menu) {
      setOpen(false);

      toggle.addEventListener("click", function () {
        setOpen(toggle.getAttribute("aria-expanded") !== "true");
      });

      /* Selecting an anchor closes the drawer before the browser jumps. */
      menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) setOpen(false);
      });

      document.addEventListener("click", function (event) {
        if (
          toggle.getAttribute("aria-expanded") === "true" &&
          event.target.closest('a[href^="#"]')
        ) {
          setOpen(false);
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
          setOpen(false);
          toggle.focus();
        }
      });

      var desktop = global.matchMedia("(min-width: 64rem)");
      var onChange = function (event) {
        if (event.matches) setOpen(false);
      };
      if (desktop.addEventListener) desktop.addEventListener("change", onChange);
      else if (desktop.addListener) desktop.addListener(onChange);
    }

    /* --- Scroll-spy & sticky header transition ----------------------------- */
    var desktopLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    var mobileLinks = menu
      ? Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'))
      : [];
    var allLinks = desktopLinks.concat(mobileLinks);

    var targets = [];
    desktopLinks.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var el = document.getElementById(id);
      if (el) targets.push({ id: id, el: el });
    });
    targets.sort(function (a, b) {
      return a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top;
    });

    function updateOnScroll() {
      var y = global.scrollY || document.documentElement.scrollTop || 0;

      if (header) header.classList.toggle("is-scrolled", y > 8);

      if (!targets.length) return;

      var headerHeight = header ? header.offsetHeight : 64;
      var threshold = y + headerHeight + Math.min(global.innerHeight * 0.28, 240);
      var activeId = targets[0].id;
      var atBottom =
        y + global.innerHeight >= document.documentElement.scrollHeight - 2;

      targets.forEach(function (t) {
        if (t.el.getBoundingClientRect().top + y <= threshold) activeId = t.id;
      });
      if (atBottom) activeId = targets[targets.length - 1].id;

      allLinks.forEach(function (link) {
        var isActive = link.getAttribute("href") === "#" + activeId;
        link.classList.toggle("is-active", isActive);
        if (desktopLinks.indexOf(link) !== -1) {
          if (isActive) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      });
    }

    var pending = false;
    function requestUpdate() {
      if (pending) return;
      pending = true;
      global.requestAnimationFrame(function () {
        pending = false;
        updateOnScroll();
      });
    }

    global.addEventListener("scroll", requestUpdate, { passive: true });
    global.addEventListener("resize", requestUpdate);
    global.addEventListener("hashchange", requestUpdate);
    updateOnScroll();
  }

  global.Navigation = { init: init };
})(window);
