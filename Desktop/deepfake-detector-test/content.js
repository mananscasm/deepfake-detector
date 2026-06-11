console.log("🔵 CONTENT SCRIPT LOADED on:", window.location.href);

// Simple video detection
function checkForVideo() {
  const videos = document.querySelectorAll('video');
  console.log(`Found ${videos.length} videos`);
  
  if (videos.length > 0) {
    // Create a visible indicator
    const indicator = document.createElement('div');
    indicator.innerHTML = '🎭 Deepfake Test Active';
    indicator.style.position = 'fixed';
    indicator.style.top = '10px';
    indicator.style.right = '10px';
    indicator.style.background = 'green';
    indicator.style.color = 'white';
    indicator.style.padding = '10px';
    indicator.style.zIndex = '999999';
    indicator.style.borderRadius = '5px';
    document.body.appendChild(indicator);
    
    // Send message to popup
    chrome.runtime.sendMessage({
      type: 'VIDEO_FOUND',
      count: videos.length
    });
  }
}

// Run immediately and after delay
checkForVideo();
setTimeout(checkForVideo, 3000);

// Watch for new videos
new MutationObserver(() => checkForVideo()).observe(document.body, {
  childList: true,
  subtree: true
});