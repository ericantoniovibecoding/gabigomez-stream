(() => {
  "use strict";

  const nav = document.querySelector(".section-rail");
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length) return;

  function setActiveSection() {
    const marker = Math.min(window.innerHeight * 0.34, 260);
    let activeSection = null;
    let nearestSection = sections[0];
    let nearestDistance = Infinity;

    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();

      if (rect.top <= marker && rect.bottom > marker) {
        activeSection = section;
      }

      const distance = Math.abs(rect.top - marker);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestSection = section;
      }
    });

    const current = activeSection || nearestSection;
    links.forEach((link) => {
      if (link.getAttribute("href") === "#" + current.id) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(setActiveSection, {
      root: null,
      rootMargin: "-5% 0px -65% 0px",
      threshold: 0
    });

    sections.forEach((section) => observer.observe(section));
  } else {
    window.addEventListener("scroll", setActiveSection, { passive: true });
    window.addEventListener("resize", setActiveSection);
  }

  setActiveSection();
  window.addEventListener("hashchange", setActiveSection);
})();
