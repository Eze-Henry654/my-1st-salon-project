document.addEventListener("DOMContentLoaded", () => {
  // --- Mobile Navigation System ---
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  const toggleMenu = () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
    // Prevent background scrolling while mobile panel is open
    document.body.style.overflow = navMenu.classList.contains("active")
      ? "hidden"
      : "";
  };

  menuToggle.addEventListener("click", toggleMenu);

  // Close menu when cross-linking tabs inside the page are triggered
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu.classList.contains("active")) toggleMenu();
    });
  });

  // --- Active Component Scroll Monitor ---
  const sections = document.querySelectorAll("section");

  const scrollObserverOptions = {
    root: null,
    threshold: 0.3, // Highlight section when 30% visible
    rootMargin: "-10% 0px -40% 0px",
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${currentId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, scrollObserverOptions);

  sections.forEach((section) => sectionObserver.observe(section));

  // --- Dynamic Navbar Background Density Adjuster ---
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.padding = "12px 0";
      navbar.style.background = "rgba(5, 5, 7, 0.92)";
    } else {
      navbar.style.padding = "20px 0";
      navbar.style.background = "rgba(5, 5, 7, 0.75)";
    }
  });
});
