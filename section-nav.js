(() => {
  "use strict";

  const nav = document.querySelector(".section-rail");
  if (!nav) return;

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function setActive(sectionId) {
    links.forEach((link) => {
      const active = link.getAttribute("href") === "#" + sectionId;
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => {
          const marker = window.innerHeight * 0.4;
          return Math.abs(a.boundingClientRect.top - marker) -
            Math.abs(b.boundingClientRect.top - marker);
        });

      if (visible[0]) setActive(visible[0].target.id);
    }, {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0
    });

    sections.forEach((section) => observer.observe(section));
  }

  if (sections[0]) setActive(sections[0].id);

  let lastY = window.scrollY;
  let keepVisibleUntil = 0;

  nav.addEventListener("click", (event) => {
    if (event.target.closest('a[href^="#"]')) {
      keepVisibleUntil = performance.now() + 1000;
      nav.classList.remove("is-hidden");
    }
  });

  window.addEventListener("scroll", () => {
    const currentY = window.scrollY;
    if (currentY < 70 || performance.now() < keepVisibleUntil ||
        nav.matches(":hover") || nav.matches(":focus-within")) {
      nav.classList.remove("is-hidden");
    } else if (currentY > lastY + 3) {
      nav.classList.add("is-hidden");
    } else if (currentY < lastY - 3) {
      nav.classList.remove("is-hidden");
    }
    lastY = currentY;
  }, { passive: true });
})();
