document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const readingLine = document.getElementById("readingLine");
  const year = document.getElementById("currentYear");

  if (year) year.textContent = new Date().getFullYear();

  const onScroll = () => {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle("scrolled", y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (readingLine) readingLine.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Animate content into view without hiding it when reduced motion is requested.
  const revealItems = document.querySelectorAll(".reveal");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealItems.forEach(el => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(el => observer.observe(el));
  }

  // Close the mobile navigation after selecting a section.
  document.querySelectorAll("#navMenu .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navMenu");
      if (menu && menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Bootstrap ScrollSpy updates the active navigation link as the page moves.
  if (window.bootstrap) {
    bootstrap.ScrollSpy.getOrCreateInstance(document.body, { target: "#siteNav", offset: 120 });
    const carousel = document.getElementById("workCarousel");
    if (carousel) bootstrap.Carousel.getOrCreateInstance(carousel, { interval: 6500, ride: "carousel", pause: "hover" });
  }
});
