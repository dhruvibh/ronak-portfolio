/* =========================================================
   CA RONAK DAGLIYA — SHARED INTERACTION SCRIPT
   Navbar scroll elevation, mobile drawer, dropdown, reveals
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-list");

  /* Sticky navbar subtle elevation on scroll */
  if (navbar) {
    const updateScroll = () => {
      navbar.classList.toggle("scrolled", window.scrollY > 12);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
  }

  /* Mobile hamburger drawer */
  if (toggle && nav) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = nav.classList.toggle("mobile-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "✕" : "☰";
    });

    /* Close mobile menu when clicking outside */
    document.addEventListener("click", (e) => {
      if (
        nav.classList.contains("mobile-open") &&
        !nav.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        nav.classList.remove("mobile-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });

    /* Reset menu state on desktop resize */
    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && nav.classList.contains("mobile-open")) {
        nav.classList.remove("mobile-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });
  }

  /* Mobile Expertise dropdown toggle */
  document.querySelectorAll(".expertise-toggle").forEach((arrow) => {
    arrow.addEventListener("click", function (e) {
      if (window.innerWidth <= 860) {
        e.preventDefault();
        e.stopPropagation();
        const dropdown = this.closest(".dropdown");
        if (dropdown) {
          const isOpen = dropdown.classList.toggle("open");
          this.setAttribute("aria-expanded", String(isOpen));
        }
      }
    });
  });

  /* Non-blocking below-the-fold scroll reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length > 0 && "IntersectionObserver" in window) {
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -20px 0px" }
    );

    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > viewportH * 0.98) {
        el.classList.add("reveal-pending");
        observer.observe(el);
      }
    });
  }
});
