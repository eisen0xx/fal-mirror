(function () {
  // Ensure API key placeholders in code examples include the "Key " prefix
  // Matches common patterns where Authorization header might be set without the prefix

  function fixAuthorizationInCodeBlock(codeBlock) {
    if (!codeBlock || codeBlock.dataset._keyFormatted === "1") return;

    const content = codeBlock.textContent || codeBlock.innerText;
    
    // Skip if already correctly formatted with Key prefix
    if (content.match(/Key\s+<(api-key|admin-api-key)>/i)) {
      codeBlock.dataset._keyFormatted = "1";
      return;
    }

    // Check if content has api-key placeholders before doing DOM manipulation
    if (!content.match(/<(api-key|admin-api-key)>/i)) {
      codeBlock.dataset._keyFormatted = "1";
      return;
    }

    // Walk through all text nodes to preserve syntax highlighting
    const walker = document.createTreeWalker(
      codeBlock,
      NodeFilter.SHOW_TEXT,
      null
    );

    const textNodes = [];
    let node;
    while (node = walker.nextNode()) {
      textNodes.push(node);
    }

    // Process text nodes to add "Key " prefix to api-key placeholders
    textNodes.forEach(textNode => {
      const text = textNode.textContent;
      
      // Replace <api-key> or <admin-api-key> with Key <api-key> / Key <admin-api-key>
      // Handles: '<api-key>', "<api-key>", <api-key>, etc.
      const newText = text.replace(/(<api-key>|<admin-api-key>)/gi, 'Key $1');
      
      if (newText !== text) {
        textNode.textContent = newText;
      }
    });
    
    codeBlock.dataset._keyFormatted = "1";
  }

  function scanAndFix() {
    // Fix all code blocks within code groups only
    document.querySelectorAll('.code-group code').forEach(fixAuthorizationInCodeBlock);
  }

  // Run once and re-run for dynamic updates
  requestAnimationFrame(scanAndFix);

  const observer = new MutationObserver(scanAndFix);
  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
  });
})();

