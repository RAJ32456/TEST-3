// Premium Headphones Scene JS

document.addEventListener("DOMContentLoaded", () => {
  // Set particles to elegant slow stars
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'setParticleType', particleType: 'stars' }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.setParticleType === 'function') {
      parent.setParticleType('stars');
    }
  } catch (e) {
    console.warn('Could not set parent particle type:', e);
  }

  // Animate subtitle words sequentially
  const subtitleEl = document.getElementById("subtitle-text");
  
  const lines = [
    "Please use headphones for a better experience",
    "and to fully feel my emotions."
  ];

  let wordIndex = 0;
  lines.forEach((line, lineIndex) => {
    const words = line.split(" ");
    words.forEach((word) => {
      const span = document.createElement("span");
      span.className = "word";
      span.innerText = word;
      subtitleEl.appendChild(span);
      
      // Add a trailing space text node for proper wrapping
      subtitleEl.appendChild(document.createTextNode(" "));
      
      // Staggered reveal effect
      setTimeout(() => {
        span.classList.add("visible");
        
        // Let it glow bright for a second, then soften back to normal white
        setTimeout(() => {
          span.style.color = "rgba(255, 255, 255, 0.7)";
          span.style.textShadow = "none";
        }, 800);
        
      }, 1000 + (wordIndex * 180)); // Start after 1s, each word 180ms apart
      
      wordIndex++;
    });
    
    // Add a line break after the first line
    if (lineIndex < lines.length - 1) {
      subtitleEl.appendChild(document.createElement("br"));
    }
  });

  const continueBtn = document.getElementById("continue-btn");
  continueBtn.addEventListener("click", () => {
    // Start music early so it plays softly during the cinematic entry scene
    try {
      if (parent && parent !== window) {
        parent.postMessage({ type: 'playMusic' }, '*');
      }
    } catch (e) {}
    try {
      if (parent && typeof parent.playMusic === 'function') {
        parent.playMusic();
      }
    } catch (e) {
      console.warn('Parent music playback blocked or failed:', e);
    }
    
    // Navigate to Cinematic Entry Scene
    safeNavigate('pages/1-entry/index.html');
  });
});

function safeNavigate(targetUrl) {
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'nextPage', pageUrl: targetUrl }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.nextPage === "function") {
      parent.nextPage(targetUrl);
      return;
    }
  } catch (e) {
    console.warn("Parent shell transition failed, navigating directly:", e);
  }
  // Standalone fallback: convert 'pages/x-xxx/index.html' to relative path '../x-xxx/index.html'
  const relativeUrl = targetUrl.replace('pages/', '../');
  window.location.href = relativeUrl;
}
