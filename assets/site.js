(function () {
  "use strict";

  const config = window.FHIML_SITE_CONFIG || {
    supportEmail: "dibajusan88@icloud.com",
    appVersion: "1.0"
  };

  const email = String(config.supportEmail || "").trim();
  if (email) {
    document.querySelectorAll("[data-support-email]").forEach(function (element) {
      if (element.tagName === "A") {
        element.href = "mailto:" + email;
      }
      element.textContent = email;
    });
  }

  document.querySelectorAll("[data-app-version]").forEach(function (element) {
    element.textContent = config.appVersion || "1.0";
  });

  document.querySelectorAll("[data-year]").forEach(function (element) {
    element.textContent = String(new Date().getFullYear());
  });

  const toggle = document.querySelector(".nav-toggle");
  const navigation = document.querySelector(".site-nav");
  if (toggle && navigation) {
    const closeNavigation = function () {
      toggle.setAttribute("aria-expanded", "false");
      navigation.classList.remove("open");
    };

    toggle.addEventListener("click", function () {
      const willOpen = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(willOpen));
      navigation.classList.toggle("open", willOpen);
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNavigation);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeNavigation();
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!navigation.contains(event.target) && !toggle.contains(event.target)) {
        closeNavigation();
      }
    });
  }

  const copyButton = document.querySelector("[data-copy-support-checklist]");
  const copyStatus = document.querySelector("[data-copy-status]");
  if (copyButton) {
    const checklist = [
      "App: FHIML Rise " + (config.appVersion || "1.0"),
      "Device model:",
      "iOS version:",
      "What happened:",
      "Steps to reproduce:",
      "Screenshot attached: yes / no"
    ].join("\n");

    const showStatus = function (message) {
      if (!copyStatus) return;
      copyStatus.textContent = message;
      window.setTimeout(function () {
        if (copyStatus.textContent === message) copyStatus.textContent = "";
      }, 3200);
    };

    const fallbackCopy = function () {
      const textarea = document.createElement("textarea");
      textarea.value = checklist;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      let succeeded = false;
      try {
        succeeded = document.execCommand("copy");
      } catch (error) {
        succeeded = false;
      }
      textarea.remove();
      showStatus(succeeded ? "Checklist copied." : "Could not copy automatically. Please include your device, iOS version, and steps.");
    };

    copyButton.addEventListener("click", function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(checklist).then(function () {
          showStatus("Checklist copied.");
        }).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }
})();
