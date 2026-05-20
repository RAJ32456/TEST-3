// Cinematic Photorealistic Proposal Scene JS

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

  initFireworks();
  startCinematicStory();

  document.getElementById("countdown-btn").addEventListener("click", () => {
    safeNavigate('pages/7-countdown/index.html');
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

function startCinematicStory() {
  const cosmicSeal = document.getElementById("cosmic-seal");
  const magicalLock = document.getElementById("magical-lock");
  const sealText = document.getElementById("seal-text");
  const blindingFlash = document.getElementById("blinding-flash");

  const ambientBg = document.getElementById("ambient-bg");
  const cinematicImg = document.getElementById("cinematic-img");
  const header = document.getElementById("anni-header");
  const promiseBox = document.getElementById("promise-text");
  const footer = document.getElementById("action-footer");

  const promiseMessage = "Ek din main bhi aise hi tumhe ring pehnaunga... Happy Anniversary Disha! ❤️";
  
  // Phase 1: The Cosmic Seal spins normally for 2.5 seconds building anticipation.
  setTimeout(() => {
    
    // Phase 2: Overdrive! The rings spin violently fast, text fades out.
    magicalLock.classList.add("overdrive");
    sealText.style.opacity = "0";

    // Phase 3: The Shockwave Blast! (1 second after overdrive starts)
    setTimeout(() => {
      blindingFlash.classList.add("explode");
      
      // Phase 4: Behind the flash, swap the scene! (0.3s after blast starts)
      setTimeout(() => {
        // Hide the pre-loader completely
        cosmicSeal.style.opacity = "0";
        cosmicSeal.style.pointerEvents = "none";
        
        // Setup the beautiful ambient background
        ambientBg.classList.add("show");
        spawnFloatingParticles();
        
        // Trigger the majestic 3D snap into focus!
        cinematicImg.classList.add("show");
        
        // Fade in the header
        header.classList.add("show");
        
        // Launch romantic soft fireworks
        launchSoftFireworks(); 
        
      }, 500); // 0.5s after flash starts (when screen is completely white)

    }, 1500); // 1.5s of overdrive spinning before explosion

  }, 2500); // Initial peaceful spin time
  
  
  // Phase 5: Text types out emotionally after the reveal has fully settled
  setTimeout(() => {
    typePromiseText(promiseMessage, promiseBox, () => {
      // Show Next Button after reading finishes
      setTimeout(() => {
        footer.classList.add("show");
      }, 1200);
    });
  }, 9000); // 9 seconds from page load (gives time for explosion + 4s focus pull)
}

function typePromiseText(text, container, callback) {
  const words = text.split(' ');
  container.innerHTML = '';
  
  words.forEach((word, i) => {
    const span = document.createElement('span');
    span.className = 'promise-word';
    span.innerHTML = word + '&nbsp;';
    container.appendChild(span);
    
    setTimeout(() => {
      span.classList.add('show');
      if (i === words.length - 1 && callback) {
        callback();
      }
    }, i * 350); // Deep, emotional reading pace
  });
}

// ─── AMBIENT PARTICLES ────────────────────────────────────────────────────

function spawnFloatingParticles() {
  const container = document.getElementById("particles-container");
  const colors = ["rgba(255, 100, 180, 0.4)", "rgba(255, 215, 0, 0.3)", "rgba(180, 100, 255, 0.3)"];
  const icons = ["", "❤️", "✨"];
  
  setInterval(() => {
    const el = document.createElement("div");
    
    const type = Math.random();
    if (type > 0.7) {
      el.className = "floating-heart";
      el.innerText = icons[Math.floor(Math.random() * icons.length)];
      el.style.color = "rgba(255, 150, 200, 0.4)";
      el.style.fontSize = (0.8 + Math.random() * 0.8) + "rem";
    } else {
      el.className = "floating-particle";
      const size = Math.random() * 4 + 2;
      el.style.width = size + "px";
      el.style.height = size + "px";
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.boxShadow = `0 0 10px ${el.style.background}`;
    }

    el.style.left = (10 + Math.random() * 80) + "vw";
    el.style.top = (70 + Math.random() * 30) + "vh";
    el.style.animationDuration = (8 + Math.random() * 8) + "s";
    
    container.appendChild(el);
    
    setTimeout(() => {
      el.remove();
    }, 18000);
    
  }, 400); 
}

// ─── SOFT CINEMATIC FIREWORKS ─────────────────────────────────────────────

let fwCanvas, fwCtx;
let fireworks = [], particles = [];
let autoLaunchInterval;

function initFireworks() {
  fwCanvas = document.getElementById("fireworks-canvas");
  fwCtx = fwCanvas.getContext("2d");
  
  resizeFwCanvas();
  window.addEventListener("resize", resizeFwCanvas);
  animateFireworks();
}

function resizeFwCanvas() {
  if (fwCanvas) {
    fwCanvas.width = window.innerWidth;
    fwCanvas.height = window.innerHeight;
  }
}

function launchSoftFireworks() {
  for(let i=0; i<4; i++) {
    setTimeout(launchAutoFirework, i * 1200);
  }
  
  autoLaunchInterval = setInterval(() => {
    if (Math.random() > 0.6) {
      launchAutoFirework();
    }
  }, 2500);
}

class FireworkShell {
  constructor(startX, startY, targetX, targetY) {
    this.x = startX;
    this.y = startY;
    this.targetX = targetX;
    this.targetY = targetY;
    this.speed = 1.5 + Math.random() * 2.0; 
    const angle = Math.atan2(targetY - startY, targetX - startX);
    this.vx = Math.cos(angle) * this.speed;
    this.vy = Math.sin(angle) * this.speed;
    this.trail = [];
  }
  update() {
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 8) this.trail.shift();
    this.x += this.vx;
    this.y += this.vy;
    if (this.vy < 0 && this.y <= this.targetY) {
      createExplosion(this.x, this.y);
      return false; 
    }
    return true;
  }
  draw() {
    fwCtx.beginPath();
    fwCtx.strokeStyle = "rgba(255, 150, 200, 0.4)";
    fwCtx.lineWidth = 1.5;
    for (let i = 0; i < this.trail.length - 1; i++) {
      fwCtx.moveTo(this.trail[i].x, this.trail[i].y);
      fwCtx.lineTo(this.trail[i+1].x, this.trail[i+1].y);
    }
    fwCtx.stroke();
  }
}

class SparkParticle {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.5 + Math.random() * 3.0; 
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.gravity = 0.012; 
    this.drag = 0.95;
    this.opacity = 1;
    this.fadeSpeed = 0.006 + Math.random() * 0.01;
    this.size = 1.5 + Math.random() * 2.5;
  }
  update() {
    this.vx *= this.drag;
    this.vy *= this.drag;
    this.vy += this.gravity;
    this.x += this.vx;
    this.y += this.vy;
    this.opacity -= this.fadeSpeed;
    return this.opacity > 0;
  }
  draw() {
    fwCtx.save();
    fwCtx.globalAlpha = this.opacity;
    fwCtx.fillStyle = this.color;
    fwCtx.shadowBlur = 15;
    fwCtx.shadowColor = this.color;
    fwCtx.beginPath();
    fwCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    fwCtx.fill();
    fwCtx.restore();
  }
}

function launchAutoFirework() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const startX = width * 0.1 + Math.random() * (width * 0.8);
  const startY = height;
  const targetX = startX - 100 + Math.random() * 200;
  const targetY = height * 0.15 + Math.random() * (height * 0.4);
  fireworks.push(new FireworkShell(startX, startY, targetX, targetY));
}

function createExplosion(x, y) {
  const colors = ["rgba(255, 150, 200, 0.9)", "rgba(200, 150, 255, 0.9)", "rgba(255, 230, 100, 0.9)"];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const count = 30 + Math.floor(Math.random() * 20); 
  for (let i = 0; i < count; i++) {
    particles.push(new SparkParticle(x, y, color));
  }
}

function animateFireworks() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  fwCtx.fillStyle = "rgba(0, 0, 0, 0.1)"; 
  fwCtx.fillRect(0, 0, width, height);

  fireworks = fireworks.filter(f => {
    const keep = f.update();
    if (keep) f.draw();
    return keep;
  });

  particles = particles.filter(p => {
    const keep = p.update();
    if (keep) p.draw();
    return keep;
  });

  requestAnimationFrame(animateFireworks);
}
