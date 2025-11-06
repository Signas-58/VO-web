// Injected script for WhatsApp View Once Saver
// NOTE: This script is now minimal since we use canvas capture instead of URL interception
(function() {
  'use strict';
  
  console.log('WhatsApp View Once Saver: Injected script running (canvas mode)');
  
  // We no longer intercept fetch/XHR as they cause 403/404 errors
  // Canvas capture happens directly in content.js
  
  // Just log that we're active
  console.log('WhatsApp View Once Saver: Using canvas-based capture method');
})();
