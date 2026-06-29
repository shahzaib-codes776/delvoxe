// ===== PRELOADER =====
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 1200);
});

// ===== NAVIGATION =====
const navbar = document.getElementById("navbar");
const navToggle = document.getElementById("navToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileOverlay = document.getElementById("mobileOverlay");
let currentPage = "home";

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  const btn = document.getElementById("backToTop");
  if (window.scrollY > 400) {
    btn.classList.add("visible");
  } else {
    btn.classList.remove("visible");
  }
});

navToggle.addEventListener("click", () => {
  navToggle.classList.toggle("open");
  mobileMenu.classList.toggle("open");
  mobileOverlay.classList.toggle("open");
  document.body.style.overflow = mobileMenu.classList.contains("open")
    ? "hidden"
    : "";
});

function closeMobileMenu() {
  navToggle.classList.remove("open");
  mobileMenu.classList.remove("open");
  mobileOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

mobileOverlay.addEventListener("click", closeMobileMenu);

// ===== PAGE ROUTING =====
function navigateTo(page) {
  if (currentPage === page) return;
  const currentEl = document.getElementById("page-" + currentPage);
  if (currentEl) {
    currentEl.classList.remove("visible");
    setTimeout(() => {
      currentEl.classList.remove("active");
      showPage(page);
    }, 300);
  } else {
    showPage(page);
  }
}

function showPage(page) {
  currentPage = page;
  const pageEl = document.getElementById("page-" + page);
  if (!pageEl) return;
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });
  pageEl.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      pageEl.classList.add("visible");
      initScrollAnimations();
      if (page === "home") initCounters();
    });
  });
  history.pushState(null, "", "#" + page);
}

window.addEventListener("popstate", () => {
  const hash = location.hash.replace("#", "") || "home";
  const currentEl = document.getElementById("page-" + currentPage);
  if (currentEl) {
    currentEl.classList.remove("visible");
    setTimeout(() => {
      currentEl.classList.remove("active");
      showPageDirect(hash);
    }, 300);
  } else {
    showPageDirect(hash);
  }
});

function showPageDirect(page) {
  currentPage = page;
  const pageEl = document.getElementById("page-" + page);
  if (!pageEl) return;
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.dataset.page === page);
  });
  pageEl.classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      pageEl.classList.add("visible");
      initScrollAnimations();
      if (page === "home") initCounters();
    });
  });
}

const initHash = location.hash.replace("#", "") || "home";
if (initHash !== "home") {
  document.getElementById("page-home").classList.remove("active", "visible");
  showPageDirect(initHash);
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const reveals = document.querySelectorAll(
    ".page.active .reveal:not(.revealed)",
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );
  reveals.forEach((el) => observer.observe(el));
}
initScrollAnimations();

// ===== COUNTER ANIMATION =====
function initCounters() {
  const counters = document.querySelectorAll(".page.active .counter");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target);
          animateCounter(el, target);
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((c) => {
    c.textContent = "0";
    counterObserver.observe(c);
  });
}

function animateCounter(el, target) {
  const duration = 2000;
  const start = performance.now();
  function update(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}
initCounters();

// ===== TESTIMONIAL SLIDER =====
const testimonialTrack = document.getElementById("testimonialTrack");
const testimonialNav = document.getElementById("testimonialNav");
let currentSlide = 0;
const totalSlides = testimonialTrack ? testimonialTrack.children.length : 0;

if (testimonialNav) {
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div");
    dot.className = "testimonial-dot" + (i === 0 ? " active" : "");
    dot.addEventListener("click", () => goToSlide(i));
    testimonialNav.appendChild(dot);
  }
}

function goToSlide(index) {
  currentSlide = index;
  testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
  document.querySelectorAll(".testimonial-dot").forEach((d, i) => {
    d.classList.toggle("active", i === index);
  });
}

let autoSlide = setInterval(() => {
  goToSlide((currentSlide + 1) % totalSlides);
}, 5000);

if (testimonialTrack) {
  testimonialTrack.addEventListener("mouseenter", () =>
    clearInterval(autoSlide),
  );
  testimonialTrack.addEventListener("mouseleave", () => {
    autoSlide = setInterval(
      () => goToSlide((currentSlide + 1) % totalSlides),
      5000,
    );
  });
}

// ===== PORTFOLIO FILTER =====
document.getElementById("portfolioFilters")?.addEventListener("click", (e) => {
  const tab = e.target.closest(".filter-tab");
  if (!tab) return;
  document
    .querySelectorAll("#portfolioFilters .filter-tab")
    .forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  const filter = tab.dataset.filter;
  document
    .querySelectorAll("#portfolioGrid .portfolio-full-card")
    .forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "" : "none";
      if (show) {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        requestAnimationFrame(() => {
          card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        });
      }
    });
});

// ===== BLOG FILTER =====
document.getElementById("blogFilters")?.addEventListener("click", (e) => {
  const tab = e.target.closest(".filter-tab");
  if (!tab) return;
  document
    .querySelectorAll("#blogFilters .filter-tab")
    .forEach((t) => t.classList.remove("active"));
  tab.classList.add("active");
  const filter = tab.dataset.filter;
  document.querySelectorAll("#blogGrid .blog-card").forEach((card) => {
    const show = filter === "all" || card.dataset.category === filter;
    card.style.display = show ? "" : "none";
    if (show) {
      card.style.opacity = "0";
      card.style.transform = "translateY(20px)";
      requestAnimationFrame(() => {
        card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      });
    }
  });
});

// ===== CONTACT FORM — FORMSPREE =====
document
  .getElementById("contactForm")
  ?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = document.getElementById("contactForm");
    const success = document.getElementById("formSuccess");
    const submitBtn = form.querySelector('button[type="submit"]');

    // Button loading state
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

    try {
      const response = await fetch("https://formspree.io/f/mjglgpqq", {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.style.display = "none";
        success.classList.add("show");
      } else {
        const data = await response.json();
        alert(data.error || "Something went wrong. Please try again.");
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          'Send Message <i class="fa-solid fa-paper-plane"></i>';
      }
    } catch (error) {
      alert("Network error. Please check your connection and try again.");
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        'Send Message <i class="fa-solid fa-paper-plane"></i>';
    }
  });

function resetForm() {
  const form = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  const submitBtn = form.querySelector('button[type="submit"]');
  form.reset();
  form.style.display = "";
  success.classList.remove("show");
  submitBtn.disabled = false;
  submitBtn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
}

// ===== BACK TO TOP =====
document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
    closeMobileMenu();
  }
});
