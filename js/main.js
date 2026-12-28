/* ==========================================================================
   main.js — entry point. Wires up every renderer and interaction once the
   document is ready. Classic script, so index.html works from file://
   without a build step or a web server.
   ========================================================================== */
(function () {
  "use strict";

  function setupCopyEmail() {
    var button = document.getElementById("copy-email");
    var feedback = document.getElementById("copy-feedback");
    if (!button || !feedback) return;

    var email = button.getAttribute("data-email");
    if (!email) return;

    var timer = null;

    function showCopied() {
      feedback.textContent = "Copied!";
      button.setAttribute("aria-label", "Email address copied");
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        feedback.textContent = "";
        button.removeAttribute("aria-label");
      }, 2200);
    }

    function fallbackCopy(text) {
      var field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try {
        ok = document.execCommand("copy");
      } catch (e) {
        ok = false;
      }
      field.remove();
      return ok;
    }

    button.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(showCopied, function () {
          if (fallbackCopy(email)) showCopied();
        });
      } else if (fallbackCopy(email)) {
        showCopied();
      }
    });
  }

  function boot() {
    var C = window.Components;

    C.renderMetrics();
    C.renderPortrait();
    C.renderCvButtons();
    C.renderAbout();
    C.renderResearchAreas();
    C.renderImpactFlowSteps();
    C.renderResearchImpact();
    C.renderAgenda();
    window.Publications.init();
    C.renderConferences();
    C.renderBooks();
    C.renderProjects();
    C.renderCourses();
    C.renderStudents();
    C.renderAwards();
    C.renderProfiles();
    C.renderExperience();
    C.renderTeachingDetails();
    C.renderEngagement();
    C.renderTestimonials();

    window.Navigation.init();
    setupCopyEmail();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
