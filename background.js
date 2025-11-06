// Background service worker for WhatsApp View Once Saver

console.log('WhatsApp View Once Saver: Background service worker started');

// Handle download requests from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'download') {
    console.log('Background: Received download request for:', request.filename);
    
    // Download the file
    chrome.downloads.download({
      url: request.url,
      filename: request.filename,
      saveAs: true,
      conflictAction: 'uniquify'
    }, (downloadId) => {
      if (chrome.runtime.lastError) {
        console.error('Download failed:', chrome.runtime.lastError);
        sendResponse({ success: false, error: chrome.runtime.lastError.message });
      } else {
        console.log('Download started with ID:', downloadId);
        sendResponse({ success: true, downloadId: downloadId });
        
        // Update statistics
        chrome.storage.sync.get(['totalSaved', 'todaySaved', 'lastSaveDate'], (result) => {
          const today = new Date().toDateString();
          const totalSaved = (result.totalSaved || 0) + 1;
          const todaySaved = (result.lastSaveDate === today) ? (result.todaySaved || 0) + 1 : 1;
          
          chrome.storage.sync.set({
            totalSaved: totalSaved,
            todaySaved: todaySaved,
            lastSaveDate: today
          });
        });
      }
    });
    
    return true; // Keep the message channel open for async response
  }
  
  if (request.action === 'saveMedia') {
    // Store media data
    chrome.storage.local.set({
      [`media_${request.messageId}`]: {
        url: request.url,
        type: request.type,
        timestamp: Date.now()
      }
    }, () => {
      sendResponse({ success: true });
    });
    
    return true;
  }
});

// Initialize default settings
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({
    enabled: true,
    autoSave: false
  });
  
  console.log('Extension installed and initialized');
});
