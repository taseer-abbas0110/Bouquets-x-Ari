
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");
  const navClose = document.getElementById("navClose");
  const navOverlay = document.getElementById("navOverlay");
  const navLinks = document.querySelectorAll(".nav-link");
  const year = document.getElementById("year");

  // Automatic footer year
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Header scroll effect
  const updateHeader = () => {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 35);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile navigation
  const openMenu = () => {
    nav?.classList.add("open");
    navOverlay?.classList.add("active");
    menuToggle?.classList.add("active");
    menuToggle?.setAttribute("aria-expanded", "true");
    menuToggle?.setAttribute("aria-label", "Close navigation");

    document.body.classList.add("menu-open");
  };

  const closeMenu = () => {
    nav?.classList.remove("open");
    navOverlay?.classList.remove("active");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");

    document.body.classList.remove("menu-open");
  };

  menuToggle?.addEventListener("click", () => {
    if (nav?.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navClose?.addEventListener("click", closeMenu);
  navOverlay?.addEventListener("click", closeMenu);

  // Close after selecting a navigation link
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Escape key closes navigation
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  // Reset mobile navigation when returning to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: "smooth"
        });
        return;
      }

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();
        closeMenu();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });

  // Subtle reveal animation for sections
  const revealElements = document.querySelectorAll(
    ".story-layout, .collection-grid, .custom-inner, .step, .location-right"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach((element) => {
      element.classList.add("reveal-ready");
      revealObserver.observe(element);
    });
  }
});
