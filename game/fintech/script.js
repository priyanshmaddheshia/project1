/**
 * PayFlex — Interactive Functionality (Vanilla JS)
 */
(() => {
  "use strict";

  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");
  const billingSwitch = document.getElementById("billing-switch");
  const monthlyLabel = document.getElementById("monthly-label");
  const yearlyLabel = document.getElementById("yearly-label");
  const priceAmounts = document.querySelectorAll(".price-amount");
  const faqItems = document.querySelectorAll(".faq-item");
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const backToTop = document.getElementById("back-to-top");
  const yearEl = document.getElementById("year");

  /* 1. Mobile Hamburger Navigation */
  const setMenuOpen = (open) => {
    if (!navMenu || !hamburger) return;
    navMenu.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  };

  hamburger?.addEventListener("click", () => {
    const isOpen = navMenu?.classList.contains("open");
    setMenuOpen(!isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });

  /* 2. Pricing Toggle (Monthly / Yearly) */
  billingSwitch?.addEventListener("click", () => {
    const isYearly = billingSwitch.getAttribute("aria-checked") === "true";
    const nextYearly = !isYearly;
    billingSwitch.setAttribute("aria-checked", String(nextYearly));

    monthlyLabel?.classList.toggle("active", !nextYearly);
    yearlyLabel?.classList.toggle("active", nextYearly);

    priceAmounts.forEach((el) => {
      const nextPrice = nextYearly ? el.dataset.yearly : el.dataset.monthly;
      if (nextPrice) el.textContent = nextPrice;
    });
  });

  /* 3. FAQ Accordion */
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    btn?.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      faqItems.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* 4. Contact Form Validation & Submission */
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!formStatus) return;

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formStatus.className = "form-status";

    if (name.length < 2) {
      formStatus.textContent = "Please enter your full name.";
      formStatus.classList.add("error");
      return;
    }

    if (!emailRegex.test(email)) {
      formStatus.textContent = "Please enter a valid work email address.";
      formStatus.classList.add("error");
      return;
    }

    if (message.length < 10) {
      formStatus.textContent = "Please enter a message (at least 10 characters).";
      formStatus.classList.add("error");
      return;
    }

    formStatus.textContent = `Thanks, ${name}! Our PayFlex team will get back to you shortly.`;
    formStatus.classList.add("success");
    contactForm.reset();
  });

  /* 5. Scroll Animations & Back-to-Top Visibility */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  window.addEventListener(
    "scroll",
    () => {
      backToTop?.classList.toggle("visible", window.scrollY > 350);
    },
    { passive: true }
  );

  /* 6. Dynamic Footer Year */
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

