/* =========================================================
   KILIMANJARO ELITE SAFARIS - MAIN SCRIPT
   ========================================================= */

const hasGSAP = typeof gsap !== "undefined";
const hasST = typeof ScrollTrigger !== "undefined";
const isTouch = window.matchMedia("(hover: none)").matches;

if (hasGSAP && hasST) gsap.registerPlugin(ScrollTrigger);

/* ---------- 1. SMOOTH SCROLL (LENIS) ---------- */
let lenis = null;

if (typeof Lenis !== "undefined" && hasGSAP) {
  lenis = new Lenis({ duration: 1.2, smoothWheel: true });

  if (hasST) lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(time => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Smooth scroll for menu and button links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", e => {
      const id = link.getAttribute("href");
      const target = id.length > 1 ? document.querySelector(id) : null;
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -70, duration: 1.6 });
      }
    });
  });
}

/* ---------- 2. NAVBAR + MOBILE MENU ---------- */
const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 60);
});

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
  navLinks.querySelectorAll("a").forEach(link =>
    link.addEventListener("click", () => navLinks.classList.remove("active"))
  );
}

/* ---------- 3. HERO INTRO (runs after preloader) ---------- */
function playHeroIntro() {
  if (!hasGSAP) return;
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
  tl.from(".navbar", { y: -100, opacity: 0, duration: 1 })
    .from(".hero-tag", { y: 30, opacity: 0, duration: 0.8 }, 0.2)
    .from(".hero-title", { y: 60, opacity: 0, duration: 1.1 }, 0.4)
    .from(".hero-text", { y: 30, opacity: 0, duration: 0.8 }, 0.9)
    .from(".hero-buttons .btn", { y: 30, opacity: 0, duration: 0.7, stagger: 0.15 }, 1.1);
}

/* ---------- 4. PRELOADER ---------- */
const preloader = document.getElementById("preloader");

if (preloader && hasGSAP) {
  if (lenis) lenis.stop(); // lock scrolling while loading

  const bar = document.getElementById("preloaderBar");
  const percent = document.getElementById("preloaderPercent");
  const counter = { value: 0 };

  gsap.to(counter, {
    value: 100,
    duration: 2.2,
    ease: "power2.inOut",
    onUpdate: () => {
      const v = Math.round(counter.value);
      bar.style.width = v + "%";
      percent.textContent = v + "%";
    },
    onComplete: () => {
      gsap.to(".preloader-inner", { opacity: 0, y: -30, duration: 0.5 });
      gsap.to(preloader, {
        yPercent: -100,
        duration: 1,
        delay: 0.4,
        ease: "power4.inOut",
        onComplete: () => {
          preloader.style.display = "none";
          if (lenis) lenis.start();
          playHeroIntro();
        }
      });
    }
  });
} else {
  playHeroIntro();
}

/* ---------- 5. SCROLL PROGRESS BAR ---------- */
if (hasGSAP && hasST) {
  gsap.to("#scrollProgress", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3
    }
  });
}

/* ---------- 6. CUSTOM CURSOR ---------- */
const dot = document.getElementById("cursorDot");
const ring = document.getElementById("cursorRing");

if (dot && ring && hasGSAP && !isTouch) {
  const moveDotX = gsap.quickTo(dot, "x", { duration: 0.1 });
  const moveDotY = gsap.quickTo(dot, "y", { duration: 0.1 });
  const moveRingX = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
  const moveRingY = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });

  window.addEventListener("mousemove", e => {
    gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
    moveDotX(e.clientX);
    moveDotY(e.clientY);
    moveRingX(e.clientX);
    moveRingY(e.clientY);
  });

  document.querySelectorAll("a, button, .dest-card, .pack-card").forEach(el => {
    el.addEventListener("mouseenter", () => ring.classList.add("hovering"));
    el.addEventListener("mouseleave", () => ring.classList.remove("hovering"));
  });
}

/* ---------- 7. MAGNETIC BUTTONS ---------- */
if (hasGSAP && !isTouch) {
  document.querySelectorAll(".btn").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.4, duration: 0.4, ease: "power3.out" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
    });
  });
}

/* ---------- 8. 3D TILT ON DESTINATION CARDS ---------- */
if (hasGSAP && !isTouch) {
  document.querySelectorAll(".dest-card").forEach(card => {
    card.style.transformStyle = "preserve-3d";

    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotationY: px * 12,
        rotationX: -py * 12,
        transformPerspective: 900,
        duration: 0.5,
        ease: "power2.out"
      });
    });
    card.addEventListener("mouseleave", () => {
      gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power3.out" });
    });
  });
}

/* ---------- 9. SCROLL ANIMATIONS ---------- */
if (hasGSAP && hasST) {

  /* Hero parallax */
  gsap.to(".hero-content", {
    yPercent: 25,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "center center",
      end: "bottom top",
      scrub: true
    }
  });

  /* Section headings */
  gsap.utils.toArray(".section-head").forEach(head => {
    const tl = gsap.timeline({
      scrollTrigger: { trigger: head, start: "top 85%" }
    });
    tl.from(head.querySelector(".eyebrow"), { y: 20, opacity: 0, duration: 0.6 })
      .from(head.querySelector("h2"), { y: 40, opacity: 0, duration: 0.8 }, "-=0.3")
      .from(head.querySelector(".gold-line"), { scaleX: 0, duration: 0.8 }, "-=0.4");
  });

  /* Destination cards: alternate rise from left and right */
  gsap.utils.toArray(".dest-card").forEach((card, i) => {
    gsap.from(card, {
      y: 90,
      x: i % 2 === 0 ? -40 : 40,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: card, start: "top 88%" }
    });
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
    y: 90,
    opacity: 0,
    scale: 0.92,
    duration: 1,
    stagger: 0.2,
    ease: "back.out(1.4)",
    clearProps: "transform",
    scrollTrigger: { trigger: ".pack-grid", start: "top 82%" }
  });

  /* Animated counters */
  document.querySelectorAll(".counter").forEach(el => {
    const target = +el.dataset.target;
    const obj = { value: 0 };
    gsap.to(obj, {
      value: target,
      duration: 2.4,
      ease: "power2.out",
      scrollTrigger: { trigger: ".stats", start: "top 85%", once: true },
      onUpdate: () => {
        el.textContent = Math.floor(obj.value).toLocaleString();
      }
    });
  });

  /* Active menu link follows the section on screen */
  const menuAnchors = document.querySelectorAll(".nav-links a");
  menuAnchors.forEach(link => {
    const id = link.getAttribute("href");
    const section = id && id.length > 1 ? document.querySelector(id) : null;
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top 50%",
      end: "bottom 50%",
      onToggle: self => {
        if (self.isActive) {
          menuAnchors.forEach(a => a.classList.remove("active"));
          link.classList.add("active");
        }
      }
    });
  });
}
