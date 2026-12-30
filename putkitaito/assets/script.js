/* Putkitaito Oy — Vanilla JS Interactions */
(function () {
  "use strict";

  // Sticky header shadow
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu drawer
  var menuBtn = document.querySelector(".menu-toggle");
  var drawer = document.querySelector(".mobile-drawer");
  if (menuBtn && drawer) {
    var setOpen = function (open) {
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Sulje valikko" : "Avaa valikko");
      drawer.classList.toggle("is-open", open);
      document.body.classList.toggle("menu-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
    };
    menuBtn.addEventListener("click", function () {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setOpen(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
        menuBtn.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1080 && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var isOpen = item.getAttribute("data-open") === "true";
      var list = item.closest(".faq-list");
      if (list) {
        list.querySelectorAll(".faq-item").forEach(function (other) {
          other.setAttribute("data-open", "false");
          var otherBtn = other.querySelector(".faq-q");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
      }
      if (!isOpen) {
        item.setAttribute("data-open", "true");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  // Scroll reveal animations
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.02, rootMargin: "0px 0px 40px 0px" });
      reveals.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 40) {
          el.classList.add("is-visible");
        } else {
          io.observe(el);
        }
      });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }
  }

  // Demo form validation (Finnish, sends nothing)
  document.querySelectorAll("form[data-demo-form]").forEach(function (form) {
    form.setAttribute("novalidate", "novalidate");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = true;
      var firstInvalid = null;

      var setFieldError = function (fieldWrap, msg) {
        var err = fieldWrap.querySelector(".field-error");
        if (msg) {
          fieldWrap.classList.add("is-invalid");
          if (err) err.textContent = msg;
          valid = false;
          if (!firstInvalid) firstInvalid = fieldWrap.querySelector("input, select, textarea");
        } else {
          fieldWrap.classList.remove("is-invalid");
          if (err) err.textContent = "";
        }
      };

      form.querySelectorAll(".field").forEach(function (wrap) {
        var input = wrap.querySelector("input, select, textarea");
        if (!input) return;
        var val = input.value.trim();

        if (input.hasAttribute("required") && !val) {
          setFieldError(wrap, "Täytä tämä pakollinen kenttä.");
          return;
        }
        if (input.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
          setFieldError(wrap, "Tarkista sähköpostiosoitteen muoto.");
          return;
        }
        if (input.type === "tel" && val && val.replace(/[^\d+]/g, "").length < 7) {
          setFieldError(wrap, "Syötä kelvollinen puhelinnumero.");
          return;
        }
        setFieldError(wrap, "");
      });

      var successBox = form.querySelector(".form-success");
      if (!valid) {
        if (successBox) successBox.classList.remove("is-visible");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (successBox) {
        successBox.classList.add("is-visible");
        successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      form.reset();
    });
  });
})();
