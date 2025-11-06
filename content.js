// WhatsApp View Once Saver - Content Script
console.log('WhatsApp View Once Saver: Extension loaded');

let isEnabled = true;
let savedMedia = new Map();

// Check if extension is enabled
chrome.storage.sync.get(['enabled'], (result) => {
  isEnabled = result.enabled !== false;
});

// Listen for storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.enabled) {
    isEnabled = changes.enabled.newValue;
  }
});

// Inject script to intercept WhatsApp's internal functions
function injectScript() {
  const script = document.createElement('script');
  script.src = chrome.runtime.getURL('injected.js');
  script.onload = function() {
    this.remove();
  };
  (document.head || document.documentElement).appendChild(script);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', injectScript);
} else {
  injectScript();
}

// Observer to detect view-once messages
const observer = new MutationObserver((mutations) => {
  if (!isEnabled) return;
  
  mutations.forEach((mutation) => {
    mutation.addedNodes.forEach((node) => {
      if (node.nodeType === 1) { // Element node
        processViewOnceMessages(node);
      }
    });
  });
});

// Start observing when the page loads
window.addEventListener('load', () => {
  observer.observe(document.body, {
    childList: true,
    subtree: true
  });
  
  // Process existing messages
  processViewOnceMessages(document.body);
});

function processViewOnceMessages(element) {
  if (!element.querySelectorAll) return;
  
  // Look for view-once message indicators
  const viewOnceMessages = element.querySelectorAll('[data-icon="view-once"], [data-icon="view-once-viewed"], [data-icon="view-once-audio"], [data-icon="view-once-video"]');
  
  viewOnceMessages.forEach(processMessage);
  
  // Also look for messages with view-once text
  const textMessages = element.querySelectorAll('[role="row"], [data-id]');
  textMessages.forEach(msg => {
    const text = msg.textContent || '';
    if (text.toLowerCase().includes('view once') || text.includes('👁')) {
      processMessage(msg);
    }
  });
  
  // Look for opened view-once media
  const mediaElements = element.querySelectorAll('img[src*="blob"], video[src*="blob"], img[src*="mmg"], video[src*="mmg"]');
  mediaElements.forEach(media => {
    const container = media.closest('[data-id]') || media.closest('[role="row"]');
    if (container) {
      processMessage(container);
    }
  });
}

function processMessage(messageElement) {
  // Find the parent message container
  let messageContainer = messageElement.closest('[data-id]') || messageElement.closest('div[role="row"]');
  
  if (!messageContainer) return;
  
  // Check if already processed
  if (messageContainer.dataset.viewOnceSaved) return;
  
  messageContainer.dataset.viewOnceSaved = 'true';
  
  // Try to find media elements (img, video, audio)
  const mediaElements = messageContainer.querySelectorAll('img, video, audio');
  
  mediaElements.forEach((media) => {
    // Clone or capture the media
    captureMedia(media, messageContainer);
  });
  
  // Add a download button
  addDownloadButton(messageContainer);
}

async function captureMedia(mediaElement, container) {
  const src = mediaElement.src || mediaElement.currentSrc;
  
  if (!src || src.startsWith('data:image/svg')) return;
  
  const mediaType = mediaElement.tagName.toLowerCase();
  const messageId = container.dataset.id || `media_${Date.now()}`;
  
  console.log('Capturing media:', src, 'Type:', mediaType);
  
  // Store media info
  const mediaInfo = {
    src: src,
    type: mediaType,
    timestamp: Date.now(),
    messageId: messageId,
    element: mediaElement
  };
  
  // WhatsApp blocks direct fetch with 403 errors, so use canvas capture for images
  if (mediaType === 'img') {
    try {
      // Wait for image to load
      if (!mediaElement.complete) {
        await new Promise((resolve) => {
          mediaElement.onload = resolve;
          setTimeout(resolve, 3000); // Timeout after 3s
        });
      }
      
      // Create canvas and draw image
      const canvas = document.createElement('canvas');
      canvas.width = mediaElement.naturalWidth || mediaElement.width;
      canvas.height = mediaElement.naturalHeight || mediaElement.height;
      const ctx = canvas.getContext('2d');
      
      // Draw the image
      ctx.drawImage(mediaElement, 0, 0);
      
      // Convert to blob
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      mediaInfo.blob = blob;
      mediaInfo.blobUrl = URL.createObjectURL(blob);
      mediaInfo.captureMethod = 'canvas';
      
      console.log('✓ Captured via canvas:', blob.size, 'bytes');
    } catch (err) {
      console.warn('Canvas capture failed, will try alternative:', err);
      mediaInfo.captureMethod = 'failed';
    }
  } else if (mediaType === 'video') {
    // For video, capture current frame as image
    try {
      const canvas = document.createElement('canvas');
      canvas.width = mediaElement.videoWidth || mediaElement.clientWidth;
      canvas.height = mediaElement.videoHeight || mediaElement.clientHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(mediaElement, 0, 0, canvas.width, canvas.height);
      
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      mediaInfo.blob = blob;
      mediaInfo.blobUrl = URL.createObjectURL(blob);
      mediaInfo.captureMethod = 'video-frame';
      mediaInfo.note = 'Video captured as image frame';
      
      console.log('✓ Captured video frame:', blob.size, 'bytes');
    } catch (err) {
      console.warn('Video frame capture failed:', err);
      mediaInfo.captureMethod = 'failed';
    }
  }
  
  savedMedia.set(messageId, mediaInfo);
  container.dataset.mediaId = messageId;
  
  console.log('Stored media with ID:', messageId);
}

function addDownloadButton(container) {
  // Check if button already exists
  if (container.dataset.voSaveButtonAdded) return;
  container.dataset.voSaveButtonAdded = 'true';
  
  // Try to find WhatsApp's message menu button (three dots)
  const menuButton = container.querySelector('[data-icon="down-context"], [data-icon="menu"], [aria-label*="Menu"]');
  
  if (menuButton) {
    // Add to WhatsApp's dropdown menu
    addToDropdownMenu(container, menuButton);
  } else {
    // Fallback: add floating button
    addFloatingButton(container);
  }
}

function addToDropdownMenu(container, menuButton) {
  // Observe for dropdown menu opening
  const observer = new MutationObserver((mutations) => {
    mutations.forEach(() => {
      // Look for the dropdown menu
      const dropdown = document.querySelector('[role="application"], [role="menu"], .menu-dropdown, ._3ioEO, ._2CSSa');
      if (dropdown && !dropdown.querySelector('.vo-save-menu-item')) {
        injectSaveOption(dropdown, container);
      }
    });
  });
  
  observer.observe(document.body, { childList: true, subtree: true });
  
  // Also try to click menu and inject immediately
  menuButton.addEventListener('click', () => {
    setTimeout(() => {
      const dropdown = document.querySelector('[role="application"], [role="menu"]');
      if (dropdown && !dropdown.querySelector('.vo-save-menu-item')) {
        injectSaveOption(dropdown, container);
      }
    }, 100);
  });
}

function injectSaveOption(dropdown, container) {
  // Create menu item matching WhatsApp's style
  const menuItem = document.createElement('div');
  menuItem.className = 'vo-save-menu-item';
  menuItem.innerHTML = `
    <div role="button" style="
      padding: 8px 16px;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 14.5px;
      color: #3b4a54;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
    " class="vo-save-option">
      <span style="font-size: 20px;">💾</span>
      <span>Save view-once media</span>
    </div>
  `;
  
  // Add hover effect
  const btn = menuItem.querySelector('.vo-save-option');
  btn.addEventListener('mouseenter', () => {
    btn.style.backgroundColor = '#f5f6f6';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.backgroundColor = '';
  });
  
  btn.addEventListener('click', async (e) => {
    e.stopPropagation();
    e.preventDefault();
    
    // Close menu
    const overlay = document.querySelector('[data-animate-modal-popup="true"]');
    if (overlay) overlay.click();
    
    await handleSaveClick(container);
  });
  
  // Insert at the top of dropdown
  if (dropdown.firstChild) {
    dropdown.insertBefore(menuItem, dropdown.firstChild);
  } else {
    dropdown.appendChild(menuItem);
  }
}

function addFloatingButton(container) {
  const downloadBtn = document.createElement('button');
  downloadBtn.className = 'view-once-download-btn';
  downloadBtn.innerHTML = '💾 Save';
  downloadBtn.title = 'Save view-once media';
  
  downloadBtn.addEventListener('click', (e) => handleSaveClick(container, e));
  
  // Insert the button
  const messageContent = container.querySelector('[role="button"]') || container;
  messageContent.style.position = 'relative';
  messageContent.appendChild(downloadBtn);
}

async function handleSaveClick(container, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  
  console.log('Save button clicked');
  console.log('Container:', container);
  
  // STRATEGY: Search for media in multiple ways
  // WhatsApp changes DOM structure when opening messages
  
  const messageId = container.dataset.mediaId || container.dataset.id;
  let mediaInfo = null;
  let media = null;
  
  // 1. Try to find media in the original container
  media = container.querySelector('img[src*="blob"], video[src*="blob"], img[src*="mmg"], video[src*="mmg"], img:not([src*="data:image/svg"]), video, audio');
  
  // 2. If not found, search in parent containers
  if (!media) {
    console.log('No media in container, searching parent...');
    const parent = container.closest('[data-id]') || container.parentElement;
    if (parent) {
      media = parent.querySelector('img[src*="blob"], video[src*="blob"], img[src*="mmg"], video[src*="mmg"], img:not([src*="data:image/svg"]), video');
    }
  }
  
  // 3. If still not found, look for currently focused/open message in entire page
  if (!media) {
    console.log('Searching for focused message viewer...');
    // WhatsApp shows opened media in a viewer/modal
    const viewer = document.querySelector('[data-animate-media-viewer], [role="dialog"] img, [role="dialog"] video');
    if (viewer) {
      media = viewer;
      console.log('Found media in viewer/dialog');
    }
  }
  
  console.log('Media element found:', !!media, 'Type:', media?.tagName);
  
  if (media) {
    const mediaSrc = media.src || media.currentSrc;
    console.log('Found media element in clicked container, src:', mediaSrc?.substring(0, 60) + '...');
    console.log('Media dimensions:', media.naturalWidth || media.width, 'x', media.naturalHeight || media.height);
    
    // Check if we already captured this exact element
    for (const [id, info] of savedMedia.entries()) {
      if (info.element === media && info.blob) {
        mediaInfo = info;
        console.log('✓ Using pre-captured media from same element');
        break;
      }
    }
  }
  
  console.log('Pre-captured media found:', !!mediaInfo);
  
  // If no pre-captured media, capture now from this container
  if (!mediaInfo && media) {
    console.log('No pre-captured media, capturing now from clicked container...');
    
    const mediaType = media.tagName.toLowerCase();
    const src = media.src || media.currentSrc;
    
    if (src && !src.startsWith('data:image/svg')) {
      mediaInfo = {
        src: src,
        type: mediaType,
        element: media
      };
      
      // Use canvas capture (WhatsApp blocks direct fetch)
      if (mediaType === 'img') {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = media.naturalWidth || media.width;
          canvas.height = media.naturalHeight || media.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(media, 0, 0);
          
          const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
          if (blob) {
            mediaInfo.blob = blob;
            mediaInfo.blobUrl = URL.createObjectURL(blob);
            console.log('✓ On-demand canvas capture SUCCESS:', blob.size, 'bytes');
          } else {
            console.error('❌ Canvas toBlob returned null');
          }
        } catch (err) {
          console.error('On-demand capture failed:', err);
        }
      } else if (mediaType === 'video') {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = media.videoWidth || media.clientWidth;
          canvas.height = media.videoHeight || media.clientHeight;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(media, 0, 0, canvas.width, canvas.height);
          
          const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
          mediaInfo.blob = blob;
          mediaInfo.blobUrl = URL.createObjectURL(blob);
          mediaInfo.note = 'Video saved as image frame';
          console.log('✓ Video frame captured on-demand');
        } catch (err) {
          console.error('Video capture failed:', err);
        }
      }
    }
  }
  
  console.log('Final mediaInfo check:', mediaInfo ? 'Has blob: ' + !!mediaInfo.blob : 'null/undefined');
  
  if (mediaInfo && mediaInfo.blob) {
    console.log('✓ Proceeding to download, blob size:', mediaInfo.blob.size);
    downloadMedia(mediaInfo);
  } else if (mediaInfo && !mediaInfo.blob) {
    console.error('Media info exists but no blob:', mediaInfo);
    alert('Media was detected but could not be captured. Try again or reload the page.');
  } else {
    console.error('No media found to download');
    
    // Check if this is an already-viewed message
    const isAlreadyViewed = container.textContent?.toLowerCase().includes('you can only open it on your phone') ||
                           container.textContent?.toLowerCase().includes('view once message') ||
                           !container.querySelector('img, video, audio');
    
    if (isAlreadyViewed) {
      alert('⚠️ This view-once message was already opened!\n\n' +
            'View-once messages can only be saved BEFORE opening them.\n\n' +
            'If you opened this on your phone, it cannot be recovered.\n\n' +
            'For future messages:\n' +
            '1. Don\'t open on phone first\n' +
            '2. Open on WhatsApp Web\n' +
            '3. Click Save button while viewing\n' +
            '4. Media will be saved before it disappears');
    } else {
      alert('Could not find media to download.\n\n' +
            'Make sure:\n' +
            '• Message is opened and visible\n' +
            '• Image/video has loaded\n' +
            '• You haven\'t viewed it on another device yet\n\n' +
            'Try opening the message and clicking Save immediately.');
    }
  }
}

async function downloadMedia(mediaInfo) {
  console.log('Attempting to download media:', mediaInfo);
  
  try {
    // Use captured blob if available, otherwise try original source
    if (mediaInfo.blob) {
      const url = mediaInfo.blobUrl || URL.createObjectURL(mediaInfo.blob);
      const extension = mediaInfo.captureMethod === 'canvas' || mediaInfo.captureMethod === 'video-frame' ? '.png' : getExtension(mediaInfo.type);
      const filename = `whatsapp_viewonce_${Date.now()}${extension}`;
      
      console.log('Downloading from blob:', filename);
      
      // Try Chrome download API first
      chrome.runtime.sendMessage({
        action: 'download',
        url: url,
        filename: filename
      }, (response) => {
        if (chrome.runtime.lastError) {
          console.warn('Chrome API failed, using fallback:', chrome.runtime.lastError);
          fallbackDownload(mediaInfo.blob, filename);
        } else {
          console.log('✓ Download initiated via Chrome API');
          console.log('✓ File should be downloading:', filename);
          // Show success notification
          if (Notification.permission === 'granted') {
            new Notification('WhatsApp View Once Saved!', {
              body: 'Media has been saved to your Downloads folder',
              icon: chrome.runtime.getURL('icon48.png')
            });
          }
        }
      });
    } else {
      // No blob available, show error
      console.error('No blob data available for download');
      alert('Could not capture media. The image may not have loaded yet. Please wait and try again.');
    }
  } catch (error) {
    console.error('Download failed:', error);
    alert('Download failed: ' + error.message);
  }
}

function fallbackDownload(blob, filename) {
  console.log('Using fallback download method');
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 100);
  console.log('✓ Fallback download completed:', filename);
  
  // Show success message
  setTimeout(() => {
    if (Notification.permission === 'granted') {
      new Notification('WhatsApp View Once Saved!', {
        body: 'Media has been saved: ' + filename,
        icon: chrome.runtime.getURL('icon48.png')
      });
    }
  }, 500);
}

function getExtension(mediaType) {
  switch (mediaType) {
    case 'img':
    case 'image':
      return '.jpg';
    case 'video':
      return '.mp4';
    case 'audio':
      return '.mp3';
    default:
      return '';
  }
}

// NOTE: No longer listening for messages from injected script
// We now use canvas capture directly instead of URL interception

console.log('WhatsApp View Once Saver: Content script initialized (canvas mode)');
