/**
 * Ankit Makar Portfolio - Interactive Logic & UI Micro-interactions
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Year in Footer
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Top Nav Scroll State & ScrollSpy
  const topNav = document.getElementById("top-nav");
  const sections = document.querySelectorAll("section[id]");
  const desktopLinks = document.querySelectorAll(".desktop-nav .nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  function updateNavOnScroll() {
    if (topNav) {
      topNav.classList.toggle("scrolled", window.scrollY > 24);
    }

    let currentSectionId = "home";
    const scrollPos = window.scrollY + 130;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    // If scrolled to the very bottom, highlight Contact
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) {
      currentSectionId = "contact";
    }

    const syncActive = (links) => {
      links.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${currentSectionId}`);
      });
    };

    syncActive(desktopLinks);
    syncActive(mobileLinks);
  }

  window.addEventListener("scroll", updateNavOnScroll, { passive: true });
  updateNavOnScroll();

  // 3. Mobile Menu Toggle (with ARIA, Escape, and outside-click support)
  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenuOpen(isOpen) {
    if (!mobileBtn || !mobileMenu) return;
    mobileBtn.classList.toggle("open", isOpen);
    mobileMenu.classList.toggle("open", isOpen);
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  }

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !mobileMenu.classList.contains("open");
      setMobileMenuOpen(willOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMobileMenuOpen(false));
    });

    document.addEventListener("click", (e) => {
      if (
        mobileMenu.classList.contains("open") &&
        !mobileMenu.contains(e.target) &&
        !mobileBtn.contains(e.target)
      ) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
        setMobileMenuOpen(false);
        mobileBtn.focus();
      }
    });
  }

  // 4. Certificate Category Filtering
  const filterTabs = document.querySelectorAll(".filter-tab");
  const certCards = document.querySelectorAll(".cert-card");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const filterValue = tab.getAttribute("data-filter");

      certCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filterValue === "all" || category === filterValue;
        card.classList.toggle("hide", !shouldShow);
      });
    });
  });

  // 5. Copy Buttons (Certificate IDs & Email Address)
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const valueToCopy = btn.getAttribute("data-copy");
      if (valueToCopy) {
        copyTextWithFeedback(valueToCopy, btn);
      }
    });
  });

  // 6. Back-to-top button smooth scroll
  const backToTopBtn = document.getElementById("back-to-top-btn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});

/**
 * Copy text to clipboard with legacy fallback for file:// or restricted contexts
 * @param {string} text
 * @param {HTMLElement} btnElement
 */
function copyTextWithFeedback(text, btnElement) {
  const onSuccess = () => {
    showToast(`Copied "${text}" to clipboard!`);

    if (btnElement && btnElement.classList.contains("copy-btn")) {
      const originalHTML = btnElement.innerHTML;
      btnElement.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
      btnElement.style.transform = "scale(1.15)";

      setTimeout(() => {
        btnElement.innerHTML = originalHTML;
        btnElement.style.transform = "scale(1)";
      }, 1800);
    }
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
  } else {
    fallbackCopy(text, onSuccess);
  }
}

function fallbackCopy(text, onSuccess) {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    if (ok) {
      onSuccess();
    } else {
      showToast("Copy failed — please copy manually.");
    }
  } catch (err) {
    console.error("Fallback copy failed:", err);
    showToast("Copy failed — please copy manually.");
  }
}

/**
 * Trigger Toast Notification
 * @param {string} message
 */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("toast-notification");
  const toastMsg = document.getElementById("toast-message");

  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}
