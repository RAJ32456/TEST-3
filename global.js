/**
 * Antigravity - global.js
 * Master orchestrator for background particles, continuous audio control,
 * cursor trails, theme handling, and smooth scene loading.
 */

// Global State
let currentTheme = 'romantic';
let currentParticleType = 'rain'; // rain, stars, sakura, hearts, none
let particles = [];
let cursorParticles = [];
let isMusicInitialized = false;

// Audio context & elements
let audioEl;
let audioFadeInterval;

// Canvas setup
let bgCanvas;
let bgCtx;
let trailCanvas;
let trailCtx;

document.addEventListener('DOMContentLoaded', () => {
  initShell();
  initCanvas();
  initCursorTrail();
  animate();
});

// Safely check iframe accessibility and return document or null
function safeGetIframeDocument(iframe) {
  try {
    return iframe ? iframe.contentDocument : null;
  } catch (e) {
    return null;
  }
}

// Safely check iframe accessibility and return window or null
function safeGetIframeWindow(iframe) {
  try {
    return iframe ? iframe.contentWindow : null;
  } catch (e) {
    return null;
  }
}

// ─── INITIALIZATION ──────────────────────────────────────────────────────────

function initShell() {
  audioEl = document.getElementById('shell-audio');
  
  // Expose methods to child iframe pages
  window.playMusic = playMusic;
  window.pauseMusic = pauseMusic;
  window.pauseMusicSmooth = pauseMusicSmooth;
  window.resumeMusic = resumeMusic;
  window.setMusicVolume = setMusicVolume;
  window.setMusicSource = setMusicSource;
  window.setParticleType = setParticleType;
  window.setTheme = setTheme;
  window.nextPage = nextPage;
  window.getAudioElement = () => audioEl;

  // Listen for postMessage from iframes (works perfectly cross-origin and same-origin)
  window.addEventListener('message', (event) => {
    const msg = event.data;
    if (!msg || typeof msg !== 'object') return;
    
    try {
      switch (msg.type) {
        case 'playMusic':
          playMusic();
          break;
        case 'pauseMusic':
          pauseMusic();
          break;
        case 'pauseMusicSmooth':
          pauseMusicSmooth();
          break;
        case 'resumeMusic':
          resumeMusic();
          break;
        case 'setMusicVolume':
          setMusicVolume(msg.volume);
          break;
        case 'setMusicSource':
          setMusicSource(msg.src);
          break;
        case 'setParticleType':
          setParticleType(msg.particleType);
          break;
        case 'setTheme':
          setTheme(msg.themeName);
          break;
        case 'nextPage':
          nextPage(msg.pageUrl);
          break;
      }
    } catch (err) {
      console.warn("Error processing postMessage:", err);
    }
  });

  // Set default theme from localStorage
  const savedTheme = localStorage.getItem('anniversary-theme') || 'romantic';
  setTheme(savedTheme);

  // Bind initial and future page loads for cursor forwarding
  const iframe = document.getElementById('shell-iframe');
  if (iframe) {
    // If iframe is already loaded, bind immediately (safely)
    try {
      const doc = safeGetIframeDocument(iframe);
      if (doc && doc.readyState === 'complete') {
        bindIframeEvents(iframe);
      }
    } catch (err) {
      console.warn("Failed initial iframe readyState check:", err);
    }
    iframe.addEventListener('load', () => {
      bindIframeEvents(iframe);
    });
  }
}

function initCanvas() {
  bgCanvas = document.getElementById('shell-bg-canvas');
  bgCtx = bgCanvas.getContext('2d');
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  
  setParticleType('rain'); // Start with rain for Scene 1
}

function resizeCanvas() {
  if (bgCanvas) {
    bgCanvas.width = window.innerWidth;
    bgCanvas.height = window.innerHeight;
    // Re-initialize particles to fill screen properly
    initParticles(currentParticleType);
  }
  if (trailCanvas) {
    trailCanvas.width = window.innerWidth;
    trailCanvas.height = window.innerHeight;
  }
}

// ─── PARTICLE ENGINE ──────────────────────────────────────────────────────────

function setParticleType(type) {
  currentParticleType = type;
  initParticles(type);
}

function initParticles(type) {
  particles = [];
  const width = window.innerWidth;
  const height = window.innerHeight;
  
  if (type === 'rain') {
    // Cinematic falling raindrops
    const count = Math.min(100, Math.floor(width / 12));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        vy: 8 + Math.random() * 8,
        length: 15 + Math.random() * 20,
        opacity: 0.15 + Math.random() * 0.25,
        width: 1 + Math.random() * 1.5
      });
    }
  } 
  else if (type === 'stars') {
    // Soft twinkling night stars
    const count = Math.min(150, Math.floor(width / 8));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 0.8 + Math.random() * 1.8,
        opacity: Math.random(),
        twinkleSpeed: 0.01 + Math.random() * 0.02,
        direction: Math.random() > 0.5 ? 1 : -1
      });
    }
  } 
  else if (type === 'sakura') {
    // Drifting cherry blossoms
    const count = Math.min(50, Math.floor(width / 25));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        size: 8 + Math.random() * 10,
        vx: -1.5 + Math.random() * 3,
        vy: 1.5 + Math.random() * 2.5,
        angle: Math.random() * Math.PI * 2,
        spinSpeed: -0.02 + Math.random() * 0.04,
        opacity: 0.4 + Math.random() * 0.4
      });
    }
  } 
  else if (type === 'hearts') {
    // Rising sweet hearts
    const count = Math.min(40, Math.floor(width / 30));
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height + height * 0.2,
        size: 10 + Math.random() * 12,
        vy: -1 - Math.random() * 2,
        vx: -0.5 + Math.random() * 1,
        wiggleSpeed: 0.02 + Math.random() * 0.03,
        wiggleAmplitude: 15 + Math.random() * 20,
        wigglePhase: Math.random() * Math.PI * 2,
        opacity: 0.3 + Math.random() * 0.5
      });
    }
  }
}

function updateAndDrawParticles() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  bgCtx.clearRect(0, 0, width, height);

  if (currentParticleType === 'none') return;

  bgCtx.fillStyle = 'rgba(255, 255, 255, 1)';

  particles.forEach(p => {
    if (currentParticleType === 'rain') {
      // Draw Rain
      bgCtx.strokeStyle = `rgba(174, 219, 255, ${p.opacity})`;
      bgCtx.lineWidth = p.width;
      bgCtx.beginPath();
      bgCtx.moveTo(p.x, p.y);
      bgCtx.lineTo(p.x - 1, p.y + p.length);
      bgCtx.stroke();
      
      // Update position
      p.y += p.vy;
      if (p.y > height) {
        p.y = -p.length;
        p.x = Math.random() * width;
      }
    } 
    else if (currentParticleType === 'stars') {
      // Draw Twinkling Stars
      p.opacity += p.twinkleSpeed * p.direction;
      if (p.opacity >= 1) {
        p.opacity = 1;
        p.direction = -1;
      } else if (p.opacity <= 0.1) {
        p.opacity = 0.1;
        p.direction = 1;
      }
      
      bgCtx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
      bgCtx.beginPath();
      bgCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      bgCtx.fill();
    } 
    else if (currentParticleType === 'sakura') {
      // Draw Sakura Petals
      bgCtx.save();
      bgCtx.translate(p.x, p.y);
      bgCtx.rotate(p.angle);
      
      // Soft pink petal color based on theme
      const petalColor = currentTheme === 'luxury-gold' 
        ? `rgba(243, 229, 171, ${p.opacity})` // Gold leaves
        : `rgba(255, 183, 213, ${p.opacity})`; // Pink sakura
      
      bgCtx.fillStyle = petalColor;
      bgCtx.beginPath();
      // Draw a cute elliptical petal shape
      bgCtx.ellipse(0, 0, p.size * 0.7, p.size, 0, 0, Math.PI * 2);
      bgCtx.fill();
      
      bgCtx.restore();
      
      // Update
      p.y += p.vy;
      p.x += p.vx;
      p.angle += p.spinSpeed;
      
      if (p.y > height || p.x < -p.size || p.x > width + p.size) {
        p.y = -p.size * 2;
        p.x = Math.random() * width;
        p.vy = 1.5 + Math.random() * 2.5;
        p.vx = -1.5 + Math.random() * 3;
      }
    } 
    else if (currentParticleType === 'hearts') {
      // Draw Rising Hearts
      bgCtx.fillStyle = currentTheme === 'luxury-gold'
        ? `rgba(212, 175, 55, ${p.opacity})` // Golden hearts
        : `rgba(255, 77, 141, ${p.opacity})`; // Romantic pink/red hearts
      
      const radX = p.x + Math.sin(p.wigglePhase) * p.wiggleAmplitude;
      
      bgCtx.beginPath();
      // Draw heart path
      const topCurveHeight = p.size * 0.3;
      bgCtx.moveTo(radX, p.y + topCurveHeight);
      // Left side curve
      bgCtx.bezierCurveTo(
        radX - p.size / 2, p.y - p.size / 2, 
        radX - p.size, p.y + p.size / 3, 
        radX, p.y + p.size
      );
      // Right side curve
      bgCtx.bezierCurveTo(
        radX + p.size, p.y + p.size / 3, 
        radX + p.size / 2, p.y - p.size / 2, 
        radX, p.y + topCurveHeight
      );
      bgCtx.closePath();
      bgCtx.fill();
      
      // Update
      p.y += p.vy;
      p.wigglePhase += p.wiggleSpeed;
      
      if (p.y < -p.size) {
        p.y = height + p.size * 2;
        p.x = Math.random() * width;
        p.wigglePhase = Math.random() * Math.PI * 2;
      }
    }
  });
}

// ─── CURSOR TRAIL ENGINE ──────────────────────────────────────────────────────

function initCursorTrail() {
  trailCanvas = document.getElementById('shell-trail-canvas');
  if (!trailCanvas) return;

  // Detect touch device programmatically
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);
  if (isTouchDevice) {
    trailCanvas.style.setProperty('display', 'none', 'important');
    return; // Don't track mousemove or spawn cursor particles on touch screens
  }

  trailCtx = trailCanvas.getContext('2d');
  trailCanvas.width = window.innerWidth;
  trailCanvas.height = window.innerHeight;
  
  window.addEventListener('mousemove', (e) => {
    spawnCursorParticle(e.clientX, e.clientY);
  });
}

// Bind mousemove to capture cursor trail inside the iframe document
function bindIframeEvents(iframe) {
  try {
    const doc = safeGetIframeDocument(iframe);
    if (doc) {
      // Avoid duplicate bindings safely
      try {
        doc.removeEventListener('mousemove', handleIframeMouseMove);
      } catch (e) {}
      
      const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0);
      if (!isTouchDevice) {
        doc.addEventListener('mousemove', handleIframeMouseMove);
      }
    }
  } catch (err) {
    console.warn("Failed to bind iframe events:", err);
  }
}

function handleIframeMouseMove(e) {
  const iframe = document.getElementById('shell-iframe');
  if (!iframe) return;
  const rect = iframe.getBoundingClientRect();
  // Adjust clientY with iframe offset
  spawnCursorParticle(e.clientX + rect.left, e.clientY + rect.top);
}

function spawnCursorParticle(x, y) {
  // Spawn sparkles & tiny hearts
  const isHeart = Math.random() > 0.75;
  const colors = {
    romantic: ['#ff4d8d', '#ffb7d5', '#ffffff'],
    'luxury-gold': ['#d4af37', '#f3e5ab', '#ffffff'],
    'cute-lavender': ['#b388ff', '#e8d7ff', '#ffffff']
  };
  const themeColors = colors[currentTheme] || colors.romantic;
  const color = themeColors[Math.floor(Math.random() * themeColors.length)];

  cursorParticles.push({
    x,
    y,
    size: isHeart ? 6 + Math.random() * 6 : 2 + Math.random() * 3,
    color,
    isHeart,
    vx: -1 + Math.random() * 2,
    vy: -1 - Math.random() * 2,
    opacity: 1,
    fadeSpeed: 0.02 + Math.random() * 0.02,
    angle: Math.random() * Math.PI * 2,
    spinSpeed: -0.1 + Math.random() * 0.2
  });
}

function updateAndDrawCursorTrail() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  trailCtx.clearRect(0, 0, width, height);
  
  for (let i = cursorParticles.length - 1; i >= 0; i--) {
    const p = cursorParticles[i];
    p.opacity -= p.fadeSpeed;
    
    if (p.opacity <= 0) {
      cursorParticles.splice(i, 1);
      continue;
    }
    
    p.x += p.vx;
    p.y += p.vy;
    p.angle += p.spinSpeed;
    
    trailCtx.save();
    trailCtx.globalAlpha = p.opacity;
    trailCtx.translate(p.x, p.y);
    
    if (p.isHeart) {
      // Draw a tiny trailing heart
      trailCtx.fillStyle = p.color;
      trailCtx.rotate(p.angle * 0.2);
      trailCtx.beginPath();
      const s = p.size;
      trailCtx.moveTo(0, s * 0.3);
      trailCtx.bezierCurveTo(-s / 2, -s / 2, -s, s / 3, 0, s);
      trailCtx.bezierCurveTo(s, s / 3, s / 2, -s / 2, 0, s * 0.3);
      trailCtx.closePath();
      trailCtx.fill();
    } else {
      // Draw a tiny glowing star sparkle
      trailCtx.fillStyle = p.color;
      trailCtx.shadowBlur = 8;
      trailCtx.shadowColor = p.color;
      trailCtx.beginPath();
      // Draw a 4-point star
      const s = p.size;
      trailCtx.moveTo(0, -s);
      trailCtx.lineTo(s * 0.2, -s * 0.2);
      trailCtx.lineTo(s, 0);
      trailCtx.lineTo(s * 0.2, s * 0.2);
      trailCtx.lineTo(0, s);
      trailCtx.lineTo(-s * 0.2, s * 0.2);
      trailCtx.lineTo(-s, 0);
      trailCtx.lineTo(-s * 0.2, -s * 0.2);
      trailCtx.closePath();
      trailCtx.fill();
    }
    trailCtx.restore();
  }
}

// ─── CORE ANIMATION LOOP ──────────────────────────────────────────────────────

function animate() {
  updateAndDrawParticles();
  updateAndDrawCursorTrail();
  requestAnimationFrame(animate);
}

// ─── AUDIO ENGINE ─────────────────────────────────────────────────────────────

const BGM_VOLUME = 0.35; // Soft background volume

function playMusic() {
  if (!audioEl) return;
  
  if (!isMusicInitialized) {
    isMusicInitialized = true;
    audioEl.volume = 0;
    audioEl.play().then(() => {
      // Fade in to soft BGM volume
      clearInterval(audioFadeInterval);
      audioFadeInterval = setInterval(() => {
        if (audioEl.volume < BGM_VOLUME - 0.02) {
          audioEl.volume = Math.min(BGM_VOLUME, audioEl.volume + 0.02);
        } else {
          audioEl.volume = BGM_VOLUME;
          clearInterval(audioFadeInterval);
        }
      }, 80);
    }).catch(e => {
      console.log("Audio play blocked by browser.", e);
    });
  } else {
    clearInterval(audioFadeInterval);
    audioEl.volume = 0;
    audioEl.play().then(() => {
      audioFadeInterval = setInterval(() => {
        if (audioEl.volume < BGM_VOLUME - 0.02) {
          audioEl.volume = Math.min(BGM_VOLUME, audioEl.volume + 0.02);
        } else {
          audioEl.volume = BGM_VOLUME;
          clearInterval(audioFadeInterval);
        }
      }, 80);
    }).catch(err => {
      console.error("Audio error on resume:", err);
    });
  }
}

function pauseMusic() {
  if (!audioEl) return;
  
  clearInterval(audioFadeInterval);
  audioFadeInterval = setInterval(() => {
    if (audioEl.volume > 0.02) {
      audioEl.volume = Math.max(0, audioEl.volume - 0.02);
    } else {
      audioEl.volume = 0;
      audioEl.pause();
      clearInterval(audioFadeInterval);
    }
  }, 60);
}

// Smooth fade-out without stopping (for lyrics page)
function pauseMusicSmooth() {
  if (!audioEl) return;
  clearInterval(audioFadeInterval);
  audioFadeInterval = setInterval(() => {
    if (audioEl.volume > 0.02) {
      audioEl.volume = Math.max(0, audioEl.volume - 0.02);
    } else {
      audioEl.volume = 0;
      audioEl.pause();
      clearInterval(audioFadeInterval);
    }
  }, 50);
}

// Resume BGM from where it left off
function resumeMusic() {
  if (!audioEl) return;
  clearInterval(audioFadeInterval);
  audioEl.volume = 0;
  audioEl.play().then(() => {
    audioFadeInterval = setInterval(() => {
      if (audioEl.volume < BGM_VOLUME - 0.02) {
        audioEl.volume = Math.min(BGM_VOLUME, audioEl.volume + 0.02);
      } else {
        audioEl.volume = BGM_VOLUME;
        clearInterval(audioFadeInterval);
      }
    }, 80);
  }).catch(err => {
    console.error("Resume error:", err);
  });
}

function setMusicVolume(volume) {
  if (!audioEl) return;
  clearInterval(audioFadeInterval);
  audioEl.volume = volume;
}

function setMusicSource(src) {
  if (!audioEl) return;
  const isPlaying = !audioEl.paused;
  audioEl.src = src;
  audioEl.load();
  if (isPlaying) {
    playMusic();
  }
}

// ─── THEME & SCENE SCROLLING ──────────────────────────────────────────────────

function setTheme(themeName) {
  currentTheme = themeName;
  document.documentElement.setAttribute('data-theme', themeName);
  localStorage.setItem('anniversary-theme', themeName);
  
  // Propagate theme to inside the iframe (if loaded)
  const iframe = document.getElementById('shell-iframe');
  if (iframe) {
    try {
      const doc = safeGetIframeDocument(iframe);
      if (doc) {
        doc.documentElement.setAttribute('data-theme', themeName);
      }
    } catch (e) {
      console.warn("Theme propagation to iframe document blocked:", e);
    }
    
    try {
      const win = safeGetIframeWindow(iframe);
      if (win && typeof win.onThemeChanged === 'function') {
        win.onThemeChanged(themeName);
      }
    } catch (e) {
      console.warn("Theme callback propagation to iframe window blocked:", e);
    }
  }
}

function nextPage(pageUrl) {
  const iframe = document.getElementById('shell-iframe');
  if (!iframe) return;

  // Apply cinematic camera-defocus blur transition
  iframe.classList.add('defocus');
  
  setTimeout(() => {
    iframe.src = pageUrl.includes('?') ? pageUrl + '&v=2' : pageUrl + '?v=2';
    
    // Wait for frame to load, then clear blur and apply new theme config to child
    iframe.onload = () => {
      try {
        const doc = safeGetIframeDocument(iframe);
        if (doc) {
          doc.documentElement.setAttribute('data-theme', currentTheme);
        }
      } catch (e) {
        console.warn("Theme setting inside newly loaded iframe blocked:", e);
      }
      
      // Always remove defocus to unblock interactions
      iframe.classList.remove('defocus');
      
      bindIframeEvents(iframe);
      
      try {
        const win = safeGetIframeWindow(iframe);
        if (win && typeof win.initPage === 'function') {
          win.initPage();
        }
      } catch (e) {
        console.warn("Init page trigger inside iframe blocked:", e);
      }
    };
  }, 800); // Syncs with CSS transition speed
}
