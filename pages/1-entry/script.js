// Cinematic Entry Sequence JS

document.addEventListener("DOMContentLoaded", () => {
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'setParticleType', particleType: 'rain' }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.setParticleType === 'function') {
      parent.setParticleType('rain');
    }
  } catch (e) {
    console.warn('Could not set parent particle type:', e);
  }

  // Split lines 1-3 into individual words for staggered blur animation
  const linesToSplit = ['line-1', 'line-2', 'line-3'];
  
  linesToSplit.forEach(id => {
    const el = document.getElementById(id);
    const words = el.innerText.split(' ');
    el.innerHTML = '';
    words.forEach(word => {
      const span = document.createElement('span');
      span.className = 'word';
      span.innerText = word + ' ';
      el.appendChild(span);
    });
  });

  // Animation timeline
  let globalDelay = 1000; // start delay

  // Sequence words for lines 1-3
  linesToSplit.forEach((id) => {
    const words = document.getElementById(id).querySelectorAll('.word');
    words.forEach(word => {
      setTimeout(() => {
        word.classList.add('show');
      }, globalDelay);
      globalDelay += 200; // 200ms delay per word
    });
    globalDelay += 800; // Pause at end of line before next line
  });

  // Reveal the Cursive line with a smooth mask wipe
  globalDelay += 600;
  setTimeout(() => {
    document.getElementById('line-4').classList.add('show');
  }, globalDelay);

  // Reveal Premium Light-Beam Button
  globalDelay += 3500;
  setTimeout(() => {
    document.getElementById('btn-container').classList.add('show');
  }, globalDelay);

  // Button Click Event
  const btn = document.getElementById('enter-btn');
  btn.addEventListener("click", () => {
    safeNavigate('pages/2-loading/index.html');
  });
});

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
