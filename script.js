// Smooth fade-in animation on scroll
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.2 }
);

sections.forEach((section) => {
  section.classList.add("hidden");
  observer.observe(section);
});

// Add animation classes
document.querySelectorAll("section").forEach((sec) => {
  sec.classList.add("transition-section");
});
