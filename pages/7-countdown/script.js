// Mind-Blowing Interactive Timer Logic

document.addEventListener("DOMContentLoaded", () => {
  
  // ─── 3D PARALLAX INTERACTION ──────────────────────────────────────────────
  const portal = document.getElementById("time-portal");
  const wrapper = document.querySelector(".time-portal-wrapper");

  wrapper.addEventListener("mousemove", (e) => {
    const rect = wrapper.getBoundingClientRect();
    // Calculate mouse position relative to center of the portal
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Rotate portal (Tilt effect)
    const rotateX = -(y / rect.height) * 25; // Max 25 deg tilt
    const rotateY = (x / rect.width) * 25;

    portal.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  wrapper.addEventListener("mouseleave", () => {
    // Snap back to flat when mouse leaves
    portal.style.transform = `rotateX(0deg) rotateY(0deg)`;
  });


  // ─── TIME CALCULATIONS ────────────────────────────────────────────────────
  // The user requested EXACTLY 389 days to be completed on May 19, 2026.
  // May 19, 2026 minus 389 days = April 25, 2025.
  // Setting this fixed date ensures the memory is anchored properly.
  const startDate = new Date('2025-04-25T00:00:00');

  function updateTimer() {
    const now = new Date();
    const diff = now - startDate;
    
    // Break down the time difference
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / 1000 / 60) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    
    // Inject values into HTML
    document.getElementById('days-val').innerText = totalDays;
    document.getElementById('hours-val').innerText = hours.toString().padStart(2, '0');
    document.getElementById('mins-val').innerText = mins.toString().padStart(2, '0');
    document.getElementById('secs-val').innerText = secs.toString().padStart(2, '0');

    // ─── SVG RING CIRCUMFERENCE MATH ────────────────────────────────────────
    // Formulas: Circumference = 2 * PI * r
    // r=240 -> C=1508
    // r=210 -> C=1320
    // r=180 -> C=1131
    const secOffset = 1508 - (1508 * (secs / 60));
    const minOffset = 1320 - (1320 * (mins / 60));
    // For hours, we base the ring on 24 hours.
    const hourOffset = 1131 - (1131 * (hours / 24));
    
    document.getElementById('sec-ring').style.strokeDashoffset = secOffset;
    document.getElementById('min-ring').style.strokeDashoffset = minOffset;
    document.getElementById('hour-ring').style.strokeDashoffset = hourOffset;

    // ─── HEARTBEAT EFFECT ───────────────────────────────────────────────────
    // Every time a second ticks, the main Days number gently pulses
    const daysElement = document.getElementById('days-val');
    daysElement.style.transform = 'scale(1.03)';
    setTimeout(() => {
      daysElement.style.transform = 'scale(1)';
    }, 150);
  }

  // Run the timer every second
  setInterval(updateTimer, 1000);
  updateTimer(); // Initial call to avoid 1-second blank flash


  // ─── AMBIENT STAR GENERATOR ───────────────────────────────────────────────
  const starsContainer = document.getElementById('stars');
  for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.style.position = 'absolute';
    star.style.width = Math.random() > 0.5 ? '2px' : '3px';
    star.style.height = star.style.width;
    star.style.background = '#fff';
    star.style.left = Math.random() * 100 + 'vw';
    star.style.top = Math.random() * 100 + 'vh';
    star.style.opacity = Math.random();
    star.style.borderRadius = '50%';
    star.style.boxShadow = `0 0 ${Math.random() * 8 + 2}px #fff`;
    starsContainer.appendChild(star);
  }

  // ─── NAVIGATION ───────────────────────────────────────────────────────────
  document.getElementById("reasons-btn").addEventListener("click", () => {
    safeNavigate('pages/8-reasons/index.html');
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
