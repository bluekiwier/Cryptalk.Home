document.addEventListener("DOMContentLoaded", () => {
  // Scroll animations using Intersection Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Avoid re-triggering
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll(".animate-up, .animate-fade-in");
  animateElements.forEach((el) => observer.observe(el));

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80, // Offset for navbar
          behavior: "smooth",
        });
      }
    });
  });

  // Glassmorphism effect on scroll
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
      navbar.style.backgroundColor = "rgba(255, 255, 255, 0.95)";
    } else {
      navbar.style.boxShadow = "none";
      navbar.style.backgroundColor = "rgba(248, 249, 250, 0.85)";
    }
  });

  // Simple interaction for platform chips
  const platforms = document.querySelectorAll(".platform");
  platforms.forEach((p) => {
    p.addEventListener("mouseenter", () => {
      p.style.cursor = "pointer";
    });
  });
  // Sliding logic for hero mockup
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  let currentSlide = 0;

  function showSlide(index) {
    slides.forEach((slide) => slide.classList.remove("active"));
    dots.forEach((dot) => dot.classList.remove("active"));

    slides[index].classList.add("active");
    dots[index].classList.add("active");
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }

  // Auto cycle
  setInterval(nextSlide, 3500);

  // Initial dot interaction
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index;
      showSlide(index);
    });
  });
});
