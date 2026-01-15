(() => {
  const root = document.documentElement;
  const toggle = document.querySelector("[data-pricing-toggle]");
  const priceNodes = Array.from(document.querySelectorAll("[data-price]"));
  const suffixNodes = Array.from(document.querySelectorAll("[data-price-suffix]"));

  if (!toggle || priceNodes.length === 0) return;

  const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

  function setBilling(billing) {
    root.dataset.billing = billing;
    toggle.setAttribute("aria-pressed", billing === "yearly" ? "true" : "false");
    const suffix = billing === "yearly" ? "/yr" : "/mo";
    suffixNodes.forEach((n) => (n.textContent = suffix));

    priceNodes.forEach((el) => {
      const next = el.getAttribute(billing === "yearly" ? "data-price-yearly" : "data-price-monthly");
      if (!next) return;

      if (prefersReducedMotion) {
        el.textContent = next;
        return;
      }

      el.classList.remove("is-animating");
      // Force reflow to restart animation
      void el.offsetWidth;
      el.textContent = next;
      el.classList.add("is-animating");
      window.setTimeout(() => el.classList.remove("is-animating"), 320);
    });
  }

  function getBilling() {
    return root.dataset.billing === "yearly" ? "yearly" : "monthly";
  }

  // Initialize
  if (!root.dataset.billing) setBilling("monthly");

  toggle.addEventListener("click", () => {
    setBilling(getBilling() === "monthly" ? "yearly" : "monthly");
  });

  // Optional microinteraction: track pointer position for button highlight
  document.addEventListener(
    "pointermove",
    (e) => {
      const target = e.target?.closest?.(".btn");
      if (!target) return;
      const r = target.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      target.style.setProperty("--x", `${x}%`);
      target.style.setProperty("--y", `${y}%`);
    },
    { passive: true }
  );
})();


