// Interactive behaviors for «Всего Одна Привычка» (Seed Editorial × Sky Blue)
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const darkBands = Array.from(document.querySelectorAll(".band-dark"));
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  // Adaptive glass capsule contrast over dark bands
  function updateHeaderTone() {
    if (!header || darkBands.length === 0) return;
    const headerY = 44;
    const overDark = darkBands.some((band) => {
      const rect = band.getBoundingClientRect();
      return rect.top <= headerY && rect.bottom >= headerY;
    });
    header.classList.toggle("is-over-dark", overDark);
  }

  function updateScrollTop() {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle("is-visible", window.scrollY > 500);
  }

  window.addEventListener("scroll", () => {
    updateHeaderTone();
    updateScrollTop();
  }, { passive: true });
  updateHeaderTone();
  updateScrollTop();

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileMenu.hidden = expanded;
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileMenu.hidden = true;
      });
    });
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});

function toggleAccordion(btn) {
  const panel = btn.nextElementSibling;
  const plus = btn.querySelector(".accordion-plus");
  const isHidden = panel.hidden;
  panel.hidden = !isHidden;
  btn.setAttribute("aria-expanded", String(isHidden));
  if (plus) plus.textContent = isHidden ? "−" : "+";
}

function toggleCrisis(btn) {
  const panel = document.getElementById("crisisPanel");
  const plus = btn.querySelector(".accordion-plus");
  const isHidden = panel.hidden;
  panel.hidden = !isHidden;
  btn.setAttribute("aria-expanded", String(isHidden));
  if (plus) plus.textContent = isHidden ? "−" : "+";
}

function slideCourses(direction) {
  const track = document.getElementById("coursesTrack");
  if (track) track.scrollBy({ left: direction * 380, behavior: "smooth" });
}

function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.hidden = true;
  document.body.style.overflow = "";
}

function handleFormSubmit(e, feedbackId) {
  e.preventDefault();
  const fb = document.getElementById(feedbackId);
  if (fb) fb.hidden = false;
  e.target.reset();
}
