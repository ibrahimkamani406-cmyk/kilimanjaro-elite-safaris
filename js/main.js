/* Navbar changes on scroll */
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 60);
  }
});

/* Mobile menu */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });
}

/* GSAP animations */
if (typeof gsap !== "undefined") {
  /* Hero entrance animation */
  gsap.from(".navbar", { y: -100, opacity: 0, duration: 1 });
  gsap.from(".hero-tag", { y: 30, opacity: 0, duration: 0.8, delay: 0.4 });
  gsap.from(".hero-title", { y: 50, opacity: 0, duration: 1, delay: 0.6 });
  gsap.from(".hero-text", { y: 30, opacity: 0, duration: 0.8, delay: 1 });
  gsap.from(".hero-buttons .btn", { y: 30, opacity: 0, duration: 0.7, delay: 1.2, stagger: 0.15 });

  if (typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    /* Section headings */
    gsap.utils.toArray(".section-head").forEach(head => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: head, start: "top 85%" }
      });
      tl.from(head.querySelector(".eyebrow"), { y: 20, opacity: 0, duration: 0.6 })
        .from(head.querySelector("h2"), { y: 40, opacity: 0, duration: 0.8 }, "-=0.3")
        .from(head.querySelector(".gold-line"), { scaleX: 0, duration: 0.8 }, "-=0.4");
    });

    /* Destination cards: staggered reveal */
    gsap.from(".dest-card", {
      y: 80,
      opacity: 0,
      duration: 0.9,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: ".dest-grid", start: "top 80%" }
    });

    /* Parallax inside destination cards */
    gsap.utils.toArray(".dest-img").forEach(img => {
      gsap.to(img, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: img.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });

    /* Package cards */
    gsap.from(".pack-card", {
      y: 80,
      opacity: 0,
      duration: 0.9,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: { trigger: ".pack-grid", start: "top 80%" }
    });

    /* Animated counters */
    document.querySelectorAll(".counter").forEach(el => {
      const target = +el.dataset.target;
      const obj = { value: 0 };
      gsap.to(obj, {
        value: target,
        duration: 2.2,
        ease: "power2.out",
        scrollTrigger: { trigger: ".stats", start: "top 85%", once: true },
        onUpdate: () => {
          el.textContent = Math.floor(obj.value).toLocaleString();
        }
      });
    });
  }
}
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js"></script>
<script src="script.js"></script>
