// Function to remove unwanted elements
function removeUnwantedElements() {
  // Target the gopro dialog specifically
  const goProDialogs = document.querySelectorAll('[data-dialog-name="gopro"]');
  goProDialogs.forEach(dialog => {
    console.log('TradingView Hider: Removing gopro dialog');
    dialog.remove();
  });

  // Also remove the backdrop if it exists
  const backdrops = document.querySelectorAll('.backdrop-VeoIyDt4');
  backdrops.forEach(backdrop => {
    console.log('TradingView Hider: Removing backdrop');
    backdrop.remove();
  });

  // Remove the entire overlap manager if it contains the gopro dialog
  const overlapRoot = document.getElementById('overlap-manager-root');
  if (overlapRoot) {
    const hasGoProDialog = overlapRoot.querySelector('[data-dialog-name="gopro"]');
    if (hasGoProDialog) {
      console.log('TradingView Hider: Removing gopro content from overlap manager');
      hasGoProDialog.closest('[data-id]')?.remove();
    }
  }

  // Remove any modal wraps that might contain the dialog
  const modalWraps = document.querySelectorAll('[data-name="modal-wrap"]');
  modalWraps.forEach(wrap => {
    if (wrap.querySelector('[data-dialog-name="gopro"]')) {
      console.log('TradingView Hider: Removing modal wrap');
      wrap.closest('[data-id]')?.remove();
    }
  });

  // Re-enable body scrolling if it was disabled
  document.body.style.overflow = '';
}

// Run immediately
removeUnwantedElements();

// Watch for dynamically added elements
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === 1) { // Element node
        // Check if the added node or its children contain the gopro dialog
        if (node.matches && node.matches('[data-dialog-name="gopro"]')) {
          removeUnwantedElements();
        } else if (node.querySelector && node.querySelector('[data-dialog-name="gopro"]')) {
          removeUnwantedElements();
        }
      }
    });
  });
});

// Start observing the document with the configured parameters
observer.observe(document.body, {
  childList: true,
  subtree: true
});

console.log('TradingView Hider: Extension loaded and monitoring for popups');
