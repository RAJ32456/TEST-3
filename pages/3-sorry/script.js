// Ultra Premium Sorry Scene JS - Glowing Typewriter Sequence

const letterText = "Galti meri thi... maine tumhe hurt kiya. Aur shayad main maafi ke bhi kaabil nahi hoon.\n\nPar sach batau? Tumhare bina ek pal bhi guzarna bohot muskil hai. Mera har din adhoora hai.\n\nMujhe bas ek aakhri mauka de do, main sab theek kar dunga. Tumhari wo muskurahat wapas laane ke liye main kuch bhi karunga.";

let letterIndex = 0;
const letterEl = document.getElementById("sorry-letter");
const buttonsEl = document.querySelector(".action-buttons");
const containerEl = document.querySelector(".premium-sorry-container");
let isMended = false;
let currentWordSpan = null; // Used to group characters into words to prevent weird line breaks

document.addEventListener("DOMContentLoaded", () => {
  // Set particles to hearts for romantic apologetic mood
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'setParticleType', particleType: 'hearts' }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.setParticleType === 'function') {
      parent.setParticleType('hearts');
    }
  } catch (e) {
    console.warn('Could not set parent particle type:', e);
  }

  // Setup interactive Kintsugi heart click
  const heartArea = document.querySelector(".heart-interaction-area");
  heartArea.addEventListener("click", () => {
    mendHeartAndRevealSequence();
  });

  // Setup Button Click Events
  document.getElementById("angry-btn").addEventListener("click", () => {
    document.getElementById("angry-modal").classList.add("active");
  });

  document.getElementById("hear-btn").addEventListener("click", () => {
    acceptApologyAndNavigate();
  });
});

function mendHeartAndRevealSequence() {
  if (isMended) return;
  isMended = true;

  // 1. Mend the heart visually
  const heart = document.getElementById("kintsugi-heart");
  heart.classList.add("mended");
  
  // Fade out the hint text immediately
  const hint = document.querySelector(".interaction-hint");
  if(hint) {
    hint.style.opacity = "0";
  }
  
  // 2. Trigger the layout shift (moves heart up, reveals letter area)
  // Wait 1 second for the golden Kintsugi crack to glow beautifully before moving
  setTimeout(() => {
    containerEl.classList.add("letter-revealed");
    
    // 3. Start the glowing typewriter effect ONLY AFTER the layout shift completes
    // The CSS transition takes 1.2s, so we wait 1.2s to ensure the heart is at the top
    setTimeout(typeLetter, 1200);
  }, 1000);
}

// Glowing Cinematic Typewriter with Word Wrapping Fix
function typeLetter() {
  if (letterIndex < letterText.length) {
    const char = letterText.charAt(letterIndex);
    
    if (char === "\n") {
      currentWordSpan = null;
      letterEl.appendChild(document.createElement("br"));
    } else if (char === " ") {
      currentWordSpan = null;
      letterEl.appendChild(document.createTextNode(" "));
    } else {
      // Create a word container if it doesn't exist to keep letters of a word together
      if (!currentWordSpan) {
        currentWordSpan = document.createElement('span');
        currentWordSpan.style.display = 'inline-block';
        currentWordSpan.style.whiteSpace = 'nowrap';
        letterEl.appendChild(currentWordSpan);
      }
      
      // Inject character span inside the word container
      const span = document.createElement("span");
      span.className = "char-span";
      span.innerText = char;
      currentWordSpan.appendChild(span);
    }
    
    letterIndex++;
    
    // Varying typing speed for deep emotion
    let speed = 35;
    if (char === '.' || char === '?' || char === '\n') {
      speed = 350; // pause at punctuation
    } else if (char === ',') {
      speed = 150;
    } else {
      speed = 25 + Math.random() * 30; // fast slightly randomized typing
    }
    
    setTimeout(typeLetter, speed);
  } else {
    // Reveal buttons when typing finishes
    setTimeout(() => {
      buttonsEl.classList.add("visible");
    }, 800);
  }
}

function closeAngryModal() {
  document.getElementById("angry-modal").classList.remove("active");
}

function acceptApologyAndNavigate() {
  // Highlight button
  const hearBtn = document.getElementById("hear-btn");
  const btnText = hearBtn.querySelector(".btn-text");
  
  hearBtn.classList.add("success");
  btnText.innerText = "Thank You Disha ❤️";

  setTimeout(() => {
    safeNavigate('pages/4-chat/index.html');
  }, 1500);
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
