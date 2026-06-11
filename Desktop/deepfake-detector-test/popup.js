console.log("Popup opened");

document.getElementById('checkBtn').addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.tabs.sendMessage(tabs[0].id, { type: 'CHECK' }, (response) => {
      if (chrome.runtime.lastError) {
        document.getElementById('status').innerHTML = '❌ Error: ' + chrome.runtime.lastError.message;
      } else {
        document.getElementById('status').innerHTML = '✅ Message sent! Check console.';
      }
    });
  });
});

document.getElementById('testBtn').addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      func: () => {
        alert('Script injected from popup!');
      }
    });
  });
});

// Get current tab info
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  document.getElementById('status').innerHTML = `Tab: ${tabs[0].url.substring(0, 50)}...`;
});