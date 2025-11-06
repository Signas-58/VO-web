// Popup script for WhatsApp View Once Saver

document.addEventListener('DOMContentLoaded', () => {
  const enabledToggle = document.getElementById('enabled');
  const autoSaveToggle = document.getElementById('autoSave');
  const mediaSavedElement = document.getElementById('mediaSaved');
  const todaySavedElement = document.getElementById('todaySaved');
  const clearDataButton = document.getElementById('clearData');
  
  // Load settings
  chrome.storage.sync.get(['enabled', 'autoSave'], (result) => {
    enabledToggle.checked = result.enabled !== false;
    autoSaveToggle.checked = result.autoSave === true;
  });
  
  // Load statistics
  loadStatistics();
  
  // Save settings on change
  enabledToggle.addEventListener('change', () => {
    chrome.storage.sync.set({ enabled: enabledToggle.checked });
  });
  
  autoSaveToggle.addEventListener('change', () => {
    chrome.storage.sync.set({ autoSave: autoSaveToggle.checked });
  });
  
  // Clear data
  clearDataButton.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all saved data?')) {
      chrome.storage.local.clear(() => {
        chrome.storage.sync.set({
          totalSaved: 0,
          todaySaved: 0,
          lastSaveDate: null
        });
        loadStatistics();
        alert('Data cleared successfully!');
      });
    }
  });
  
  function loadStatistics() {
    chrome.storage.sync.get(['totalSaved', 'todaySaved', 'lastSaveDate'], (result) => {
      const totalSaved = result.totalSaved || 0;
      let todaySaved = result.todaySaved || 0;
      const lastSaveDate = result.lastSaveDate;
      
      // Reset today's count if it's a new day
      const today = new Date().toDateString();
      if (lastSaveDate !== today) {
        todaySaved = 0;
      }
      
      mediaSavedElement.textContent = totalSaved;
      todaySavedElement.textContent = todaySaved;
    });
  }
});
