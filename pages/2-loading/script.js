// Romantic Loading Scene JS - Circular Ring

const emotions = [
  "Hamari pehli mulakat yaad kar raha hoon...",
  "Wo der raat tak ki meethi baatein...",
  "Galti kahan hui, bas wahi dhoond raha hoon...",
  "Sach kahu... tumhare bina sab adhoora hai."
];

document.addEventListener("DOMContentLoaded", () => {
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'setParticleType', particleType: 'sakura' }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.setParticleType === 'function') {
      parent.setParticleType('sakura');
    }
  } catch (e) {
    console.warn('Could not set parent particle type:', e);
  }
  setTimeout(runRomanticLoader, 500);
});

function runRomanticLoader() {
  const emotionText = document.getElementById("emotion-text");
  const ringFill = document.getElementById("progress-ring-fill");
  const centerText = document.getElementById("progress-center");
  const loadingLabel = document.getElementById("loading-label");

  // Circle math: r=90, circumference = 2 * PI * 90 = 565.5
  const circumference = 565.5;
  ringFill.style.strokeDasharray = circumference;
  ringFill.style.strokeDashoffset = circumference;

  const duration = 13000;
  const intervalTime = 30;
  let elapsed = 0;

  // Emotion text rotation
  let currentEmotionIndex = 0;
  const emotionChangeInterval = duration / emotions.length;

  const updateEmotion = () => {
    if (currentEmotionIndex >= emotions.length) return;
    emotionText.classList.remove("visible");
    emotionText.classList.add("fade-out");
    setTimeout(() => {
      emotionText.innerText = emotions[currentEmotionIndex];
      emotionText.classList.remove("fade-out");
      emotionText.classList.add("visible");
      currentEmotionIndex++;
    }, 700);
  };

  updateEmotion();
  const emotionTimer = setInterval(() => {
    updateEmotion();
    if (currentEmotionIndex >= emotions.length) clearInterval(emotionTimer);
  }, emotionChangeInterval);

  // Circular Progress Ring filling
  const progressInterval = setInterval(() => {
    elapsed += intervalTime;
    let percentage = Math.min(100, (elapsed / duration) * 100);
    let easedPercentage = easeOutQuart(percentage / 100) * 100;

    // Update ring: offset = circumference * (1 - progress/100)
    const offset = circumference * (1 - easedPercentage / 100);
    ringFill.style.strokeDashoffset = offset;

    // Update center text
    centerText.innerText = `${Math.floor(easedPercentage)}%`;

    // Update label
    if (easedPercentage > 90) {
      loadingLabel.innerText = "Bas hone hi wala hai...";
    } else if (easedPercentage > 60) {
      loadingLabel.innerText = "Toote hue tukde jod raha hoon...";
    } else if (easedPercentage > 30) {
      loadingLabel.innerText = "Bite hue lamhein dhoond raha hoon...";
    } else {
      loadingLabel.innerText = "Yaadein ikattha kar raha hoon...";
    }

    if (elapsed >= duration) {
      clearInterval(progressInterval);
      clearInterval(emotionTimer);
      
      loadingLabel.innerText = "Dil khul raha hai ❤️";
      centerText.innerText = "100%";
      ringFill.style.strokeDashoffset = 0;

      setTimeout(() => {
        safeNavigate('pages/3-sorry/index.html');
      }, 1500);
    }
  }, intervalTime);
}

function easeOutQuart(x) {
  return 1 - Math.pow(1 - x, 4);
}

function safeNavigate(targetUrl) {
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'nextPage', pageUrl: targetUrl }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.nextPage === 'function') {
      parent.nextPage(targetUrl);
      return;
    }
  } catch (e) {
    console.warn('Parent shell transition failed, navigating directly:', e);
  }
  const relativeUrl = targetUrl.replace('pages/', '../');
  window.location.href = relativeUrl;
}
