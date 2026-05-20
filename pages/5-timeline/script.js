// 3D Romantic Timeline JS

const memories = [
  {
    title: "Hamari Pehli Mulakat 📍",
    subtitle: "Pehli Nazar Ka Pyaar...",
    icon: "📍",
    narrative: "Wo din mujhe aaj bhi yaad hai jab main tumse pehli baar mila tha. Tumne kya pehna tha, tum kaise muskura rahi thi... sab kuch! Usi ek pal mein mujhe pata chal gaya tha ki tumhi meri poori duniya banne wali ho."
  },
  {
    title: "Hamari Pehli Call 📞",
    subtitle: "Raat Bhar Ki Baatein...",
    icon: "📞",
    narrative: "Humne socha tha sirf 5 minute baat karenge... aur phir ghanto kaise nikal gaye pata hi nahi chala. Tumhari wo pyari si awaaz sunkar hi mere saare din ki thakan door ho jati hai."
  },
  {
    title: "Late Night Secrets 🌙",
    subtitle: "Raaton Mein Chupe Raaz...",
    icon: "🌙",
    narrative: "Wo der raat tak jaag kar apne bachpan ki baatein, apne dar aur sapne share karna. Unhi raaton mein hamare dil sabse zyada kareeb aaye. Maine apna sabse sacha dost tumhare andar paaya."
  },
  {
    title: "Pehla 'I Love You' 💖",
    subtitle: "Dil Ki Baat Hothon Par...",
    icon: "💖",
    narrative: "Mera dil itni zor se dhadak raha tha ki lag raha tha seene se bahar aa jayega. Jab tumne bhi mujhe wapas 'I love you' bola, toh laga jaise duniya ki har khushi mujhe ek sath mil gayi ho."
  },
  {
    title: "Hamara Pyar 💍",
    subtitle: "Ek Khoobsurat Safar...",
    icon: "💍",
    narrative: "Humne bohot kuch dekha hai sath mein. Hassna, ladna, aur phir pyaar se maan jana. Meri jaan, main aage ki poori zindagi sirf tumhare sath, tumhara bankar bitana chahta hoon. Disha, I Love You."
  }
];

let currentIndex = 0;
const carouselArea = document.getElementById("carousel-area");
const dotsContainer = document.getElementById("progress-dots");
const petalsContainer = document.getElementById("petals-container");

document.addEventListener("DOMContentLoaded", () => {
  try {
    if (parent && parent !== window) {
      parent.postMessage({ type: 'setParticleType', particleType: 'none' }, '*');
    }
  } catch (e) {}
  try {
    if (parent && typeof parent.setParticleType === 'function') {
      parent.setParticleType('none');
    }
  } catch (e) {
    console.warn('Could not set parent particle type:', e);
  }

  createFallingPetals();
  initCarousel();
  
  document.getElementById("prev-btn").addEventListener("click", goPrev);
  document.getElementById("next-btn").addEventListener("click", goNext);

  let touchStartX = 0;
  carouselArea.addEventListener("touchstart", e => touchStartX = e.changedTouches[0].screenX);
  carouselArea.addEventListener("touchend", e => {
    let touchEndX = e.changedTouches[0].screenX;
    if (touchEndX < touchStartX - 50) goNext();
    if (touchEndX > touchStartX + 50) goPrev();
  });

  document.getElementById("anniversary-btn").addEventListener("click", () => {
    safeNavigate('pages/6-anniversary/index.html');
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

function createFallingPetals() {
  const numPetals = 40; 
  for (let i = 0; i < numPetals; i++) {
    const petal = document.createElement("div");
    petal.classList.add("petal");
    
    const leftPos = Math.random() * 100; 
    const duration = 6 + Math.random() * 8; 
    const delay = Math.random() * 10; 
    const size = 10 + Math.random() * 15; 
    const rotation = Math.random() * 360; 
    
    petal.style.left = `${leftPos}vw`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.3}px`; 
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.transform = `rotate(${rotation}deg)`;
    
    petalsContainer.appendChild(petal);
  }
}

// Wrap text word by word for realistic human typing speed
function wrapWords(text, baseDelay) {
  return text.split(' ').map((word, i) => {
    // Realistic typing speed: ~150ms per word
    const delay = baseDelay + (i * 0.15); 
    return `<span class="word" style="transition-delay: ${delay}s">${word}</span>`;
  }).join(' '); // Real space preserves wrapping boundaries
}

function initCarousel() {
  memories.forEach((mem, index) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.setAttribute("data-index", index);
    
    // The physical card drop-in delay
    card.style.animationDelay = `${index * 0.2 + 0.5}s`;
    
    // For the FIRST card (index 0), wait 1.2s for the card to fully drop in before typing starts
    // For other cards, wait 0.5s for the 3D sliding transition to finish before typing
    let extraDelay = (index === 0) ? 1.2 : 0.5;
    
    card.innerHTML = `
      <div class="card-icon" data-icon-index="${index}">${mem.icon}</div>
      <h3 class="card-title">${mem.title}</h3>
      <p class="card-subtitle">${wrapWords(mem.subtitle, extraDelay)}</p>
      
      <div class="card-narrative-container">
        <p class="card-narrative">${wrapWords(mem.narrative, extraDelay + 1.0)}</p>
      </div>
    `;
    
    card.addEventListener("click", () => {
      if (index === currentIndex - 1) goPrev();
      if (index === currentIndex + 1) goNext();
    });
    
    carouselArea.appendChild(card);
    
    const dot = document.createElement("div");
    dot.className = "dot";
    dot.addEventListener("click", () => jumpTo(index));
    dotsContainer.appendChild(dot);
  });
  
  // Delay the first update by 50ms so the browser registers the initial opacity:0 state
  // This forces the CSS transition to play out for the first card instead of snapping to opacity:1
  setTimeout(updateCarousel, 50);
}

function updateCarousel() {
  const cards = document.querySelectorAll(".memory-card");
  const dots = document.querySelectorAll(".dot");
  
  cards.forEach((card, i) => {
    card.className = "memory-card";
    
    if (i === currentIndex) {
      card.classList.add("active");
    } else if (i === currentIndex - 1) {
      card.classList.add("left-1");
    } else if (i === currentIndex + 1) {
      card.classList.add("right-1");
    } else if (i < currentIndex - 1) {
      card.classList.add("hidden-left");
    } else if (i > currentIndex + 1) {
      card.classList.add("hidden-right");
    }
  });
  
  dots.forEach((dot, i) => {
    dot.className = i === currentIndex ? "dot active" : "dot";
  });
  
  document.getElementById("prev-btn").disabled = currentIndex === 0;
  document.getElementById("next-btn").disabled = currentIndex === memories.length - 1;
  
  const actionFooter = document.getElementById("next-action");
  if (currentIndex === memories.length - 1) {
    actionFooter.classList.add("show");
  } else {
    actionFooter.classList.remove("show");
  }
}

function goNext() {
  if (currentIndex < memories.length - 1) {
    currentIndex++;
    updateCarousel();
  }
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    updateCarousel();
  }
}

function jumpTo(index) {
  currentIndex = index;
  updateCarousel();
}
