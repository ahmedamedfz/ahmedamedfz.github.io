// Monochrome Neumorphism theme switch (Soft Matte White default <-> Soft Matte Black)
(function initThemeSwitch() {
  const meta = document.querySelector('meta[name="color-scheme"]');
  const toggleBtn = document.getElementById("theme-toggle");
  if (!meta || !toggleBtn) return;

  const syncAria = (scheme) => {
    toggleBtn.setAttribute("aria-checked", scheme === "dark" ? "true" : "false");
  };

  syncAria(meta.content);

  toggleBtn.addEventListener("click", () => {
    const next = meta.content === "dark" ? "light" : "dark";
    meta.content = next;
    syncAria(next);
    try {
      localStorage.setItem("color-scheme", next);
    } catch (_) {}
  });

  window.addEventListener("storage", (e) => {
    if (e.key === "color-scheme" && (e.newValue === "light" || e.newValue === "dark")) {
      meta.content = e.newValue;
      syncAria(e.newValue);
    }
  });
})();
