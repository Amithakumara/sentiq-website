// ==========================================================================
// SENTIQ SOLUTION - EDITABLE CONFIGURATION
// Update phone numbers or email address here at any time.
// ==========================================================================
const SENTIQ_CONFIG = {
  whatsappNumber: "94773074565",       // Digits only, international format
  hotlineNumber1: "94773074565",       // Primary hotline
  hotlineNumber2: "94713455788",       // Secondary hotline
  emailAddress: "sentiqsolution@gmail.com"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const navLinks = document.querySelectorAll(".main-nav a");

  menuButton?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      nav?.classList.remove("open");
      menuButton?.setAttribute("aria-expanded", "false");
    });
  });

  // 2. Hero interactive dashboard switcher
  const dashTabs = document.querySelectorAll(".dash-tab");
  const heroImg = document.getElementById("hero-dash-img");
  const heroTitle = document.getElementById("hero-win-title");

  dashTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      dashTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      if (heroImg && tab.dataset.img) {
        heroImg.src = tab.dataset.img;
        heroImg.dataset.caption = tab.dataset.caption || "";
      }
      if (heroTitle && tab.dataset.title) {
        heroTitle.textContent = tab.dataset.title;
      }
    });
  });

  // 3. Lightbox modal for enlarging dashboard screenshots
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  document.querySelectorAll("[data-lightbox]").forEach(img => {
    img.addEventListener("click", () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.src;
      if (lightboxCaption) {
        lightboxCaption.textContent = img.dataset.caption || img.alt || "";
      }
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeLightbox();
  });

  // 4. Configure contact links from SENTIQ_CONFIG
  const whatsappLink = document.getElementById("whatsapp-link");
  if (whatsappLink && SENTIQ_CONFIG.whatsappNumber) {
    const msg = encodeURIComponent("Hello SentiQ Solution, I would like to discuss an energy monitoring or automation project.");
    whatsappLink.href = `https://wa.me/${SENTIQ_CONFIG.whatsappNumber}?text=${msg}`;
  }

  const emailLink = document.getElementById("email-link");
  if (emailLink && SENTIQ_CONFIG.emailAddress) {
    const subject = encodeURIComponent("Project Enquiry - SentiQ Solution");
    emailLink.href = `mailto:${SENTIQ_CONFIG.emailAddress}?subject=${subject}`;
  }

  // 5. Dynamic copyright year & scroll reveal
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // 6. Back-to-top button visibility
  const backTop = document.querySelector(".back-top");
  window.addEventListener("scroll", () => {
    backTop?.classList.toggle("visible", window.scrollY > 450);
  }, { passive: true });
});
