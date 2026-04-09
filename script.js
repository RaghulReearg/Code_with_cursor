(function () {
  "use strict";

  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");

  function setNavOpen(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      setNavOpen(open);
    });

    nav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 769px)").matches) {
        setNavOpen(false);
      }
    });
  }

  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");

  function setFieldError(name, message) {
    var input = document.getElementById(name);
    var err = document.querySelector('.field-error[data-for="' + name + '"]');
    if (err) err.textContent = message || "";
    if (input) {
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  if (form && statusEl) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      statusEl.textContent = "";

      var name = document.getElementById("name");
      var email = document.getElementById("email");
      var message = document.getElementById("message");

      setFieldError("name", "");
      setFieldError("email", "");
      setFieldError("message", "");

      var ok = true;
      if (!name || !name.value.trim()) {
        setFieldError("name", "Please enter your name.");
        ok = false;
      }
      if (!email || !email.value.trim()) {
        setFieldError("email", "Please enter your email.");
        ok = false;
      } else if (!validateEmail(email.value)) {
        setFieldError("email", "Please enter a valid email address.");
        ok = false;
      }
      if (!message || !message.value.trim()) {
        setFieldError("message", "Please enter a message.");
        ok = false;
      }

      if (!ok) return;

      statusEl.textContent =
        "Thanks — your message is ready to send. Connect this form to a backend or service to deliver it.";
      form.reset();
      if (name) name.setAttribute("aria-invalid", "false");
      if (email) email.setAttribute("aria-invalid", "false");
      if (message) message.setAttribute("aria-invalid", "false");
    });
  }

  var observerOptions = { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0 };
  var sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    sections.forEach(function (section) {
      section.style.opacity = "0";
      section.style.transform = "translateY(12px)";
      section.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        io.unobserve(entry.target);
      });
    }, observerOptions);

    sections.forEach(function (section) {
      io.observe(section);
    });
  }
})();
