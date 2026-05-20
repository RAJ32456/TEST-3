// Ultra Premium Cinematic Memories Logic

document.addEventListener("DOMContentLoaded", () => {
  const bg = document.getElementById("memory-bg");
  
  const spark = document.getElementById("golden-spark");
  const ripple = document.getElementById("golden-ripple");
  
  const text1 = document.getElementById("text-seq-1");
  const text2 = document.getElementById("text-seq-2");
  
  const godRays = document.getElementById("god-rays");
  const frame = document.getElementById("memory-frame");
  const caption = document.getElementById("memory-caption");
  const btn = document.getElementById("next-btn");
  
  // ─── THE HOLLYWOOD CINEMATIC SEQUENCE ──────────────────────────────────────
  
  // 0.5s: The Golden Spark Falls from the heavens
  setTimeout(() => { 
    spark.classList.add("fall"); 
  }, 500);

  // 1.6s: Spark hits the center, explodes into a golden ripple
  setTimeout(() => { 
    ripple.classList.add("expand"); 
  }, 1600);
  
  // 1.8s: The ripple blasts the first text into sharp focus!
  setTimeout(() => { 
    text1.classList.add("show"); 
  }, 1800);
  
  // 4.8s: First text blurs away
  setTimeout(() => { 
    text1.classList.remove("show"); 
    text1.classList.add("hide"); 
  }, 4800);
  
  // 5.8s: Second text blurs into focus
  setTimeout(() => { 
    text2.classList.add("show"); 
  }, 5800);
  
  // 8.5s: Second text blurs away
  setTimeout(() => { 
    text2.classList.remove("show"); 
    text2.classList.add("hide"); 
  }, 8500);
  
  // 9.5s: The Grand Image Reveal Preparation (Ambient light & God Rays)
  setTimeout(() => { 
    bg.classList.add("show");
    godRays.classList.add("show");
  }, 9500);

  // 10.0s: The 3D Glass Frame blasts into reality!
  setTimeout(() => {
    frame.classList.add("reveal");
    startEmberStorm(); // Launch the glowing embers
  }, 10000);

  // 12.5s: The elegant caption fades in softly
  setTimeout(() => {
    caption.classList.add("show");
  }, 12500);

  // 14.0s: The final button appears
  setTimeout(() => {
    btn.classList.add("show");
  }, 14000);

  // ─── PARALLAX HOVER EFFECT ON FRAME ───────────────────────────────────────
  // Adds an extra layer of premium interactivity once the frame has revealed
  document.addEventListener('mousemove', (e) => {
    if(!frame.classList.contains('reveal')) return;
    
    const xAxis = (window.innerWidth / 2 - e.pageX) / 40;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 40;
    
    // We apply it gently so we don't break the CSS class transform
    frame.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) scale(1)`;
  });


  // ─── NEXT SCENE LOGIC ─────────────────────────────────────────────────────
  btn.addEventListener("click", () => {
    safeNavigate('pages/9-gallery/index.html'); 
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

// ─── MAGICAL EMBER STORM ──────────────────────────────────────────────────
function startEmberStorm() {
  const container = document.getElementById("particles-container");
  
  setInterval(() => {
    const p = document.createElement("div");
    p.className = "ember-particle";
    
    // Varying tiny sizes for realistic glowing ash
    const size = 3 + Math.random() * 5;
    p.style.width = size + "px";
    p.style.height = size + "px";
    
    p.style.left = (Math.random() * 100) + "vw";
    
    // Random float duration between 4 and 8 seconds
    const duration = 4 + Math.random() * 4;
    p.style.animationDuration = duration + "s";
    
    container.appendChild(p);
    
    setTimeout(() => {
      p.remove();
    }, duration * 1000);
    
  }, 150); // Spawn rapidly for a "storm/campfire" effect
}
