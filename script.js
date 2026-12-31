(function () {
  function updateDate() {
    const now = new Date();
    let shortDate = "";
    let fullDate = "";
    try {
      shortDate = new Intl.DateTimeFormat("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric"
      }).format(now);
      fullDate = new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
      }).format(now);
    } catch (_) {}

    const liveDateEl = document.getElementById("liveDate");
    if (liveDateEl && shortDate) {
      liveDateEl.textContent = shortDate;
    }

    const drawerDateEl = document.getElementById("drawerDate");
    if (drawerDateEl && fullDate) {
      drawerDateEl.textContent = fullDate;
    }

    const footerYearEl = document.getElementById("footerYear");
    if (footerYearEl) {
      footerYearEl.textContent = String(now.getFullYear());
    }
  }

  function initScrollReveal() {
    const targets = Array.from(document.querySelectorAll("[data-reveal]"));
    if (targets.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches || typeof IntersectionObserver !== "function") {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    document.documentElement.classList.add("reveal-ready");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -6% 0px",
        threshold: 0.08
      }
    );

    targets.forEach((el) => observer.observe(el));

    // Safety net so above-the-fold items never remain hidden
    setTimeout(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add("is-visible");
        }
      });
    }, 350);
  }

  function initExperienceToggle() {
    const expToggle = document.getElementById("expDetailsToggle");
    const expBody = document.getElementById("expDetailsBody");
    const expLabel = document.getElementById("expDetailsLabel");
    const expCard = document.getElementById("expCard");

    if (!expToggle || !expBody) return;

    expToggle.addEventListener("click", () => {
      const isOpen = expBody.classList.toggle("open");
      expToggle.setAttribute("aria-expanded", String(isOpen));
      if (expCard) {
        expCard.classList.toggle("is-open", isOpen);
      }
      if (expLabel) {
        expLabel.textContent = isOpen ? "Hide responsibilities" : "Show responsibilities";
      }
    });
  }

  function initDrawer() {
    const menuToggle = document.getElementById("menuToggle");
    const drawer = document.getElementById("navDrawer");
    const drawerClose = document.getElementById("drawerClose");
    const backdrop = document.getElementById("navBackdrop");
    if (!menuToggle || !drawer || !backdrop) return;

    let closeTimer = null;

    function getFocusable() {
      return Array.from(
        drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.hidden && el.offsetParent !== null);
    }

    function openDrawer() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      drawer.hidden = false;
      backdrop.hidden = false;
      document.body.classList.add("menu-open");
      menuToggle.setAttribute("aria-expanded", "true");

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          drawer.classList.add("is-open");
          backdrop.classList.add("is-open");
          if (drawerClose) {
            drawerClose.focus();
          }
        });
      });
    }

    function closeDrawer(restoreFocus) {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.classList.remove("menu-open");
      menuToggle.setAttribute("aria-expanded", "false");

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const delay = reduceMotion ? 0 : 260;

      if (closeTimer) clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        if (!drawer.classList.contains("is-open")) {
          drawer.hidden = true;
          backdrop.hidden = true;
        }
        closeTimer = null;
      }, delay);

      if (restoreFocus) {
        menuToggle.focus();
      }
    }

    menuToggle.addEventListener("click", () => {
      if (drawer.classList.contains("is-open")) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    if (drawerClose) {
      drawerClose.addEventListener("click", () => closeDrawer(true));
    }

    backdrop.addEventListener("click", () => closeDrawer(true));

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeDrawer(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!drawer.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer(true);
        return;
      }

      if (event.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && drawer.classList.contains("is-open")) {
        closeDrawer(false);
      }
    });
  }

  function initPage() {
    updateDate();
    initScrollReveal();
    initExperienceToggle();
    initDrawer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPage);
  } else {
    initPage();
  }
})();
