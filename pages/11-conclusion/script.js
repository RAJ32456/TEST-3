// Ultra Premium Cinematic Conclusion Logic - V3

document.addEventListener("DOMContentLoaded", () => {

  // ─── 1. AMBIENT DUST PARTICLES ────────────────────────────────────────────
  const voidContainer = document.getElementById("particle-void");
  for (let i = 0; i < 40; i++) {
    const dust = document.createElement("div");
    dust.className = "dust";
    dust.style.width = dust.style.height = (Math.random() * 6 + 2) + "px";
    dust.style.left = Math.random() * 100 + "vw";
    dust.style.animationDuration = (Math.random() * 10 + 10) + "s";
    dust.style.animationDelay = (Math.random() * 5) + "s";
    voidContainer.appendChild(dust);
  }

  // ─── 2. THE GOLDEN DROP & 3D TEXT INTRO ──────────────────────────────────
  const drop = document.getElementById("golden-drop");
  const ripple = document.getElementById("liquid-ripple");

  const texts = [
    document.getElementById("intro-line-1"),
    document.getElementById("intro-line-2"),
    document.getElementById("intro-line-3")
  ];

  setTimeout(() => { drop.classList.add("drop"); }, 500);
  setTimeout(() => { ripple.classList.add("ripple"); }, 1800);

  let delay = 2000;
  texts.forEach((txt) => {
    setTimeout(() => { txt.classList.add("rise"); }, delay);
    setTimeout(() => {
      txt.classList.remove("rise");
      txt.classList.add("fade");
    }, delay + 2500);
    delay += 3500;
  });

  // ─── 3. THE OBSIDIAN CARD REVEAL ──────────────────────────────────────────
  const introContainer = document.getElementById("cinematic-intro");
  const spotlight = document.getElementById("ambient-spotlight");
  const letterWrapper = document.getElementById("letter-wrapper");
  const card = document.getElementById("obsidian-card");
  const glare = document.getElementById("holo-glare");
  const buttons = document.getElementById("action-buttons");

  setTimeout(() => {
    introContainer.style.display = "none";
    spotlight.classList.add("show");
    letterWrapper.classList.add("reveal");
    setTimeout(animateTextReading, 2000);
  }, delay + 500);


  // ─── 4. HOLOGRAPHIC HOVER ─────────────────────────────────────────────────
  document.addEventListener('mousemove', (e) => {
    if (!letterWrapper.classList.contains('reveal')) return;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const percentX = (e.clientX - centerX) / centerX;
    const percentY = (e.clientY - centerY) / centerY;
    card.style.transform = `rotateX(${percentY * -10}deg) rotateY(${percentX * 10}deg)`;
    glare.style.transform = `translate3d(${percentX * -100}%, ${percentY * -100}%, 0)`;
  });


  // ─── 5. WORD-BY-WORD READING ANIMATION ────────────────────────────────────
  function animateTextReading() {
    const lines = document.querySelectorAll(".dynamic-line");
    let totalDelay = 0;

    lines.forEach((line) => {
      const words = line.innerText.split(" ");
      line.innerHTML = "";
      words.forEach((word) => {
        const span = document.createElement("span");
        span.className = "word-span";
        span.innerText = word + " ";
        line.appendChild(span);
        setTimeout(() => { span.classList.add("show"); }, totalDelay);
        totalDelay += 100;
      });
      totalDelay += 500;
    });

    setTimeout(() => { buttons.classList.add("show"); }, totalDelay + 500);
  }


  // ═══════════════════════════════════════════════════════════════════════════
  // 6. THE ULTIMATE FORGIVENESS CINEMATIC SEQUENCE
  // ═══════════════════════════════════════════════════════════════════════════

  const btnForgive = document.getElementById("btn-forgive");
  const btnWait = document.getElementById("btn-wait");

  btnForgive.addEventListener("click", () => {
    // Hide everything current
    letterWrapper.style.transition = "opacity 1s ease";
    letterWrapper.style.opacity = "0";
    letterWrapper.style.pointerEvents = "none";
    buttons.style.transition = "opacity 0.5s ease";
    buttons.style.opacity = "0";
    buttons.style.pointerEvents = "none";
    spotlight.style.opacity = "0";

    // Activate the forgiveness sequence container
    const seq = document.getElementById("forgive-sequence");
    seq.classList.add("active");

    // ─── Phase 1: WHITE FLASH BANG (0.5s) ────────────────────────
    const flash = document.getElementById("white-flash");
    setTimeout(() => { flash.classList.add("flash"); }, 500);

    // ─── Phase 2: SEQUENTIAL EMOTIONAL MESSAGES ──────────────────
    const messages = [
      { id: "fmsg-1", showAt: 3000,  hideAt: 5500 },
      { id: "fmsg-2", showAt: 6000,  hideAt: 8500 },
      { id: "fmsg-3", showAt: 9000,  hideAt: 11500 },
      { id: "fmsg-4", showAt: 12500, hideAt: 15500 }, // "I Promise..." (big)
      { id: "fmsg-5", showAt: 16500, hideAt: 19000 },
      { id: "fmsg-6", showAt: 19500, hideAt: 22000 },
    ];

    // Start heart rain from message 1 onwards
    setTimeout(() => { spawnForeverHearts(); }, 3000);

    messages.forEach(({ id, showAt, hideAt }) => {
      const el = document.getElementById(id);
      setTimeout(() => { el.classList.add("show"); }, showAt);
      setTimeout(() => {
        el.classList.remove("show");
        el.classList.add("hide");
      }, hideAt);
    });

    // ─── Phase 3: THE GRAND FINALE CARD (23s) ────────────────────
    const finaleWrapper = document.getElementById("finale-card-wrapper");
    setTimeout(() => {
      finaleWrapper.classList.add("show");

      // Stagger the finale body text
      const bodies = document.querySelectorAll(".finale-body");
      bodies.forEach((b, i) => {
        setTimeout(() => { b.classList.add("show"); }, 1500 + (i * 1200));
      });
    }, 23000);
  });


  // ─── GUSSA BUTTON ─────────────────────────────────────────────────────────
  btnWait.addEventListener("click", () => {
    letterWrapper.style.transition = "opacity 1s ease";
    letterWrapper.style.opacity = "0";
    letterWrapper.style.pointerEvents = "none";
    buttons.style.transition = "opacity 0.5s ease";
    buttons.style.opacity = "0";
    buttons.style.pointerEvents = "none";

    const gussaScreen = document.getElementById("gussa-screen");
    setTimeout(() => {
      gussaScreen.classList.add("show");
      spawnGussaVFX();
    }, 1500);
  });


  // ═══════════════════════════════════════════════════════════════════════════
  // VFX FUNCTIONS
  // ═══════════════════════════════════════════════════════════════════════════

  function spawnForeverHearts() {
    const canvas = document.getElementById("vfx-canvas");
    const icons = ["❤️", "✨"];
    let count = 0;

    const interval = setInterval(() => {
      if (count > 65) { clearInterval(interval); return; }
      count++;

      const p = document.createElement("div");
      p.className = "vfx-item";
      p.innerText = icons[Math.floor(Math.random() * icons.length)];
      p.style.left = Math.random() * 100 + "vw";
      p.style.fontSize = (Math.random() * 0.6 + 0.6) + "rem";
      p.style.animationDuration = (Math.random() * 4 + 4) + "s";
      canvas.appendChild(p);

      setTimeout(() => { p.remove(); }, 8000);
    }, 380);
  }

  function spawnGussaVFX() {
    const canvas = document.getElementById("gussa-vfx");
    let count = 0;
    const interval = setInterval(() => {
      if (count > 50) { clearInterval(interval); return; }
      count++;
      const p = document.createElement("div");
      p.className = "vfx-item";
      p.innerText = "✨";
      p.style.left = Math.random() * 100 + "vw";
      p.style.fontSize = (Math.random() * 0.5 + 0.6) + "rem";
      p.style.animationDuration = (Math.random() * 4 + 4) + "s";
      canvas.appendChild(p);
      setTimeout(() => { p.remove(); }, 8000);
    }, 350);
  }
});

