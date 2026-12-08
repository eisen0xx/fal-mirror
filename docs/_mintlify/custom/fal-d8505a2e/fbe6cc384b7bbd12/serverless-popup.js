// Serverless Access Popup
(function() {
  'use strict';
  
  // Only run on client-side
  if (typeof window === 'undefined') return;
  
  function initServerlessPopup() {
    // Check if we're on a serverless page
    const isServerlessPage = window.location.pathname.startsWith('/serverless');
    
    if (!isServerlessPage) return;
    
    // Check if popup was previously dismissed (session-based)
    const popupDismissed = sessionStorage.getItem('serverless-popup-dismissed');
    
    if (popupDismissed === 'true') return;
    
    // Check if popup already exists
    if (document.getElementById('serverless-access-popup')) return;
    
    // Create popup HTML
    const popupHTML = `
      <div id="serverless-access-popup" class="hidden">
        <div class="popup-header">
          <h3 class="popup-title">🔒 Need Serverless Access?</h3>
          <button class="popup-close" id="close-popup" aria-label="Close">×</button>
        </div>
        <div class="popup-content">
          Don't have access to eisencode Serverless yet? Request access to deploy your custom models with instant GPU scaling.
        </div>
        <a href="https://eisencode.tech/dashboard/serverless-get-started" class="popup-action" target="_blank" rel="noopener noreferrer">
          Request Access
        </a>
      </div>
    `;
    
    // Insert popup into page
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = popupHTML;
    document.body.appendChild(tempDiv.firstElementChild);
    
    // Show popup after a short delay
    setTimeout(function() {
      const popup = document.getElementById('serverless-access-popup');
      if (popup) {
        popup.classList.remove('hidden');
      }
    }, 2000);
    
    // Handle close button
    const closeBtn = document.getElementById('close-popup');
    if (closeBtn) {
      closeBtn.addEventListener('click', function() {
        const popup = document.getElementById('serverless-access-popup');
        if (popup) {
          popup.classList.add('hidden');
          sessionStorage.setItem('serverless-popup-dismissed', 'true');
        }
      });
    }
  }
  
  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServerlessPopup);
  } else {
    initServerlessPopup();
  }
  
  // Re-initialize on route changes (for SPA navigation)
  let lastPath = window.location.pathname;
  setInterval(function() {
    if (window.location.pathname !== lastPath) {
      lastPath = window.location.pathname;
      initServerlessPopup();
    }
  }, 500);
  
})();

