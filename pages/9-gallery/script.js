// Perfected Sequential 3D Royal Gallery Logic

document.addEventListener("DOMContentLoaded", () => {
  const laser = document.getElementById("laser-sweep");
  const title = document.getElementById("entry-title");
  const bg = document.getElementById("aurora-bg");
  
  const spread = document.getElementById("photo-spread");
  const card1 = document.getElementById("card-1");
  const card2 = document.getElementById("card-2");
  const card3 = document.getElementById("card-3");
  
  const quote = document.getElementById("final-quote");
  const btn = document.getElementById("next-btn");
  
  // ─── THE PERFECTED TIMING SEQUENCE ────────────────────────────────────────
  
  // 0.5s: The blinding Laser sweeps across the screen!
  setTimeout(() => { 
    laser.classList.add("sweep"); 
  }, 500);

  // 0.8s: As the laser sweeps, it unmasks the text perfectly behind it
  setTimeout(() => { 
    title.classList.add("unmask"); 
  }, 800);

  // 3.5s: The Quantum Leap (Text explodes into a massive blur towards the camera)
  setTimeout(() => { 
    title.classList.add("explode"); 
  }, 3500);
  
  // 4.0s: The universe reveals itself (Aurora blooms, crystals float)
  setTimeout(() => { 
    bg.classList.add("show");
    spawnCrystalParticles();
  }, 4000);

  // 5.5s: Left Photo FLIPS in from the top
  setTimeout(() => {
    card1.classList.add("reveal");
  }, 5500);

  // 7.0s: Right Photo FLIPS up from the bottom
  setTimeout(() => {
    card2.classList.add("reveal");
  }, 7000);

  // 8.5s: Main Photo blasts out from the depths of 3D space!
  setTimeout(() => {
    card3.classList.add("reveal");
  }, 8500);

  // 11.0s: The final loving quote glides in
  setTimeout(() => {
    quote.classList.add("show");
  }, 11000);

  // 12.5s: The Next button appears
  setTimeout(() => {
    btn.classList.add("show");
  }, 12500);

  // ─── EXTREME 3D PARALLAX HOVER (Mouse interaction) ────────────────────────
  // To make it feel completely premium and alive, moving the mouse shifts the entire 3D photo spread
  document.addEventListener('mousemove', (e) => {
    if (!card3.classList.contains('reveal')) return; // Wait until animation finishes
    
    // Calculate mouse position relative to center of screen
    const xAxis = (window.innerWidth / 2 - e.pageX) / 50; // Controls Tilt Y
    const yAxis = (window.innerHeight / 2 - e.pageY) / 50; // Controls Tilt X
    
    // Apply 3D rotation to the entire spread container
    spread.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
  });


  // ─── NAVIGATION ───────────────────────────────────────────────────────────
  btn.addEventListener("click", () => {
    safeNavigate('pages/10-final/index.html'); 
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

// ─── MAGICAL CRYSTAL PARTICLES ────────────────────────────────────────────
function spawnCrystalParticles() {
  const container = document.getElementById("crystal-particles");
  
  setInterval(() => {
    const p = document.createElement("div");
    p.className = "crystal";
    
    const size = 3 + Math.random() * 5; // Slightly larger for better glow
    p.style.width = size + "px";
    p.style.height = size + "px";
    
    p.style.left = (Math.random() * 100) + "vw";
    
    // Faster, more dynamic floating
    const duration = 4 + Math.random() * 4;
    p.style.animationDuration = duration + "s";
    
    container.appendChild(p);
    
    setTimeout(() => {
      p.remove();
    }, duration * 1000);
    
  }, 150); // Very dense crystal field
}
