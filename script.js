(function () {
  function getSavedTheme() {
    try {
      const stored = localStorage.getItem("site_theme");
      if (stored === "light" || stored === "dark") {
        return stored;
      }
    } catch (_) {
      // Storage may be unavailable in strict privacy contexts
    }
    return "dark";
  }

  function setTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", normalized);
    try {
      localStorage.setItem("site_theme", normalized);
    } catch (_) {}

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute("content", normalized === "light" ? "#FAF8F4" : "#121615");
    }

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.setAttribute("aria-pressed", String(normalized === "dark"));
      themeBtn.setAttribute(
        "aria-label",
        normalized === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
  }

  function updateDate() {
    const liveDateEl = document.getElementById("liveDate");
    if (!liveDateEl) return;
    const now = new Date();
    try {
      const weekday = new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(now);
      const monthDay = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric" }).format(now);
      liveDateEl.textContent = weekday + "\n" + monthDay;
    } catch (_) {
      liveDateEl.textContent = "";
    }
  }

  function initPage() {
    setTheme(getSavedTheme());
    updateDate();

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        setTheme(current === "dark" ? "light" : "dark");
      });
    }

    const expToggle = document.getElementById("expDetailsToggle");
    const expBody = document.getElementById("expDetailsBody");
    const expChevron = document.getElementById("expDetailsChevron");
    const expLabel = document.getElementById("expDetailsLabel");

    if (expToggle && expBody) {
      expToggle.addEventListener("click", () => {
        const isOpen = expBody.classList.toggle("open");
        expToggle.setAttribute("aria-expanded", String(isOpen));
        if (expChevron) {
          expChevron.style.transform = isOpen ? "rotate(180deg)" : "rotate(0deg)";
        }
        if (expLabel) {
          expLabel.textContent = isOpen ? "Hide details" : "Show details";
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPage);
  } else {
    initPage();
  }
})();
