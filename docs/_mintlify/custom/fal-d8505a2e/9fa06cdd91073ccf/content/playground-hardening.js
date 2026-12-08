(function () {
  // Match any input whose aria-label or placeholder mentions "Authorization"
  const MATCH =
    'input[aria-label*="Authorization" i], input[placeholder*="Authorization" i]';

  function harden(input) {
    if (!input || input.dataset._hardened === "1") return;

    // Convert to masked password-like input
    input.setAttribute("type", "password");
    input.setAttribute("autocomplete", "off");

    input.dataset._hardened = "1";

    // Protect against reversion by Mintlify’s dynamic rendering
    const attrObserver = new MutationObserver(() => {
      if (input.getAttribute("type") !== "password") {
        input.setAttribute("type", "password");
      }
      if (input.getAttribute("autocomplete") !== "off") {
        input.setAttribute("autocomplete", "off");
      }
    });
    attrObserver.observe(input, {
      attributes: true,
      attributeFilter: ["type", "autocomplete"],
    });
  }

  function scan() {
    document.querySelectorAll(MATCH).forEach(harden);
  }

  // Run once and re-run for dynamic updates
  requestAnimationFrame(scan);

  const observer = new MutationObserver(scan);
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
  });
})();
