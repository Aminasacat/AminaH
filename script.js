// Bootstrap scrollspy is initialized after page load.
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".navbar");
  const progress = document.getElementById("scrollProgress");
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const updateScroll = () => {
    const y = window.scrollY;
    nav?.classList.toggle("scrolled", y > 30);
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${total > 0 ? (y / total) * 100 : 0}%`;
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Reveal sections as they enter the viewport.
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(item => observer.observe(item));
  } else {
    items.forEach(item => item.classList.add("visible"));
  }

  // Close the mobile menu after choosing a navigation link.
  document.querySelectorAll("#navLinks .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("navLinks");
      if (menu?.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // Start the Bootstrap project carousel.
  const carousel = document.querySelector("#projectCarousel");
  if (carousel && window.bootstrap) {
    bootstrap.Carousel.getOrCreateInstance(carousel, { interval: 6500, ride: "carousel", pause: "hover" });
  }
});
