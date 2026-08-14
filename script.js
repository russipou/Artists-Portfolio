(function () {
  "use strict";

  /* -----------------------------------------------------------
     Footer year
  ----------------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  /* -----------------------------------------------------------
     Sticky header shrink on scroll
  ----------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  function onScrollHeader() {
    header.classList.toggle("scrolled", window.scrollY > 24);
  }
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* -----------------------------------------------------------
     Mobile menu toggle
  ----------------------------------------------------------- */
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* -----------------------------------------------------------
     Scroll-reveal animations (staggered within each group)
  ----------------------------------------------------------- */
  const revealEls = document.querySelectorAll("[data-reveal]");

  revealEls.forEach((el) => {
    const explicitDelay = el.getAttribute("data-reveal-delay");
    const index = el.getAttribute("data-index");
    let delay = 0;
    if (explicitDelay) {
      delay = parseInt(explicitDelay, 10);
    } else if (index) {
      delay = (parseInt(index, 10) - 1) * 90;
    }
    el.style.setProperty("--reveal-delay", delay + "ms");
  });

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* -----------------------------------------------------------
     Scrollspy — highlight nav link for the section in view
  ----------------------------------------------------------- */
  const sections = ["home", "about", "gallery", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll("[data-nav]");

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === "#" + id);
          });
        }
      });
    },
    { threshold: 0.4, rootMargin: "-30% 0px -40% 0px" }
  );

  sections.forEach((section) => spyObserver.observe(section));

  /* -----------------------------------------------------------
     Lightbox gallery
  ----------------------------------------------------------- */
  const triggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function updateLightbox() {
    const trigger = triggers[currentIndex];
    lightboxImage.src = trigger.getAttribute("data-full");
    lightboxImage.alt = trigger.getAttribute("data-caption") || "";
    lightboxCaption.textContent = trigger.getAttribute("data-caption") || "";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function showNext() {
    currentIndex = (currentIndex + 1) % triggers.length;
    updateLightbox();
  }

  function showPrev() {
    currentIndex = (currentIndex - 1 + triggers.length) % triggers.length;
    updateLightbox();
  }

  triggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => openLightbox(index));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxNext.addEventListener("click", showNext);
  lightboxPrev.addEventListener("click", showPrev);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showNext();
    if (e.key === "ArrowLeft") showPrev();
  });

  /* -----------------------------------------------------------
     Back to top button
  ----------------------------------------------------------- */
  const backToTop = document.getElementById("backToTop");

  function onScrollTopBtn() {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  }
  onScrollTopBtn();
  window.addEventListener("scroll", onScrollTopBtn, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* -----------------------------------------------------------
     Contact form (front-end only — wire up to a real endpoint,
     e.g. Formspree or EmailJS, before going live)
  ----------------------------------------------------------- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      formStatus.textContent = "Please fill in every field before sending.";
      return;
    }

    const submitBtn = form.querySelector("button[type='submit']");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    // Placeholder for a real submission — replace with a fetch() call
    // to your form backend of choice.
    setTimeout(() => {
      formStatus.textContent = "Thank you — your message has been sent.";
      form.reset();
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Inquiry";
    }, 700);
  });
})();
