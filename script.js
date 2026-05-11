// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () =>
  navbar.classList.toggle("scrolled", window.scrollY > 50),
);

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = document.getElementById("menuIcon");
const closeIcon = document.getElementById("closeIcon");

menuBtn.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.contains("open");
  mobileMenu.classList.toggle("open");
  menuIcon.classList.toggle("hidden", !isOpen);
  closeIcon.classList.toggle("hidden", isOpen);
});

function closeMobileMenu() {
  mobileMenu.classList.remove("open");
  menuIcon.classList.remove("hidden");
  closeIcon.classList.add("hidden");
}

// Scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1, rootMargin: "-50px" },
);

document
  .querySelectorAll(".animate-on-scroll")
  .forEach((el) => observer.observe(el));
