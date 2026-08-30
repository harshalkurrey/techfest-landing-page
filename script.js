/* ==========================================================================
   TECHFEST — LANDING PAGE SCRIPT
   Vanilla JS only. Handles: mobile nav, smooth scroll, scroll reveal,
   active-link tracking, animated counters, navbar shadow, back-to-top.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------------------------------------------------------------------
     1. MOBILE NAVIGATION
     --------------------------------------------------------------------- */
  const hamburger = document.getElementById("hamburger");
  const navLinksEl = document.getElementById("nav-links");

  function closeMenu() {
    navLinksEl.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
  }

  hamburger.addEventListener("click", () => {
    const isOpen = navLinksEl.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the mobile menu whenever a nav link is tapped
  navLinksEl.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close menu on outside click
  document.addEventListener("click", (e) => {
    const clickedInsideNav = navLinksEl.contains(e.target) || hamburger.contains(e.target);
    if (!clickedInsideNav && navLinksEl.classList.contains("open")) closeMenu();
  });

  // Close menu with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  /* ---------------------------------------------------------------------
     2. NAVBAR BACKGROUND ON SCROLL
     --------------------------------------------------------------------- */
  const navbar = document.getElementById("navbar");

  function handleNavbarScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 24);
  }
  handleNavbarScroll();
  window.addEventListener("scroll", handleNavbarScroll, { passive: true });

  /* ---------------------------------------------------------------------
     3. SCROLL REVEAL ANIMATIONS
     --------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------------------------------------------------------------------
     4. ACTIVE NAV-LINK TRACKING (scrollspy)
     --------------------------------------------------------------------- */
  const sections = document.querySelectorAll("main section[id], header + main section[id]");
  const navAnchors = document.querySelectorAll(".nav-link[data-nav]");

  const sectionMap = new Map();
  navAnchors.forEach((a) => {
    const id = a.getAttribute("href").replace("#", "");
    sectionMap.set(id, a);
  });

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = sectionMap.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          navAnchors.forEach((a) => a.classList.remove("active"));
          link.classList.add("active");
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  document.querySelectorAll("main section[id]").forEach((sec) => spyObserver.observe(sec));

  /* ---------------------------------------------------------------------
     5. ANIMATED STAT COUNTERS
     --------------------------------------------------------------------- */
  const counters = document.querySelectorAll(".stat-num");

  function animateCounter(el) {
    const target = parseInt(el.getAttribute("data-count"), 10) || 0;
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1600; // ms
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      // ease-out for a natural "settling" feel
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = value.toLocaleString() + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((el) => counterObserver.observe(el));

  /* ---------------------------------------------------------------------
     6. BACK TO TOP BUTTON
     --------------------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------------------------------------------------------------------
     7. FOOTER YEAR
     --------------------------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();
});
