// Ultra Premium Cinematic Lyrics Engine v5 - Audio Synced Edition

document.addEventListener("DOMContentLoaded", () => {
  
  // ─── BGM CONTINUOUS PLAYBACK ───────────────────────────────────────────────
  // We keep the background music running during the romantic intro dialogue text,
  // and only fade it out right before the lyric player starts!

  // Audio elements & references
  const audio = document.getElementById("lyric-audio");
  const vinylRecord = document.getElementById("vinyl-record");
  const eqBars = document.getElementById("eq-bars");
  const npDot = document.getElementById("np-status-dot");
  const playingStatusText = document.getElementById("playing-status-text");
  const vinylStatusIcon = document.getElementById("vinyl-status-icon");

  // Sync state
  let audioUnlocked = false;
  let useAudioSync = false;
  let fallbackTimerInterval = null;
  let noteInterval = null;
  let currentLineIndex = -1;

  // ─── SPAWN INTRO SPARKLE PARTICLES ─────────────────────────────────────────
  const introParticles = document.getElementById("intro-particles");
  if (introParticles) {
    for (let i = 0; i < 40; i++) {
      const s = document.createElement("div");
      s.className = "sparkle";
      s.style.left = Math.random() * 100 + "%";
      s.style.animationDuration = (4 + Math.random() * 6) + "s";
      s.style.animationDelay = (Math.random() * 8) + "s";
      s.style.width = (2 + Math.random() * 3) + "px";
      s.style.height = s.style.width;
      introParticles.appendChild(s);
    }
  }

  // ─── FLOATING MUSIC NOTES ──────────────────────────────────────────────────
  const notesContainer = document.getElementById("notes-container");
  const noteSymbols = ["♪", "♫", "♬", "🎵", "🎶", "♩"];
  
  function spawnNote() {
    if (!notesContainer) return;
    const note = document.createElement("div");
    note.className = "music-note";
    note.innerText = noteSymbols[Math.floor(Math.random() * noteSymbols.length)];
    note.style.left = (10 + Math.random() * 80) + "%";
    note.style.bottom = "-30px";
    note.style.fontSize = (1 + Math.random() * 1.5) + "rem";
    note.style.animationDuration = (6 + Math.random() * 6) + "s";
    
    // Choose dynamic color
    const colors = ["#ff4d8d", "#ffb7d5", "#b388ff", "#e8d7ff", "#ffffff"];
    note.style.color = colors[Math.floor(Math.random() * colors.length)];
    
    notesContainer.appendChild(note);
    setTimeout(() => note.remove(), 12000);
  }

  // ─── AUDIO GATE UNLOCK ────────────────────────────────────────────────────
  const gateOverlay = document.getElementById("audio-gate-overlay");
  const gateStartBtn = document.getElementById("gate-start-btn");

  gateStartBtn.addEventListener("click", () => {
    // 1. Attempt to play and pause immediately to unlock Audio Context
    audio.play().then(() => {
      audio.pause();
      audioUnlocked = true;
      console.log("Audio context successfully unlocked!");
    }).catch(err => {
      console.warn("Audio unlock attempt failed, proceeding with fallback potential:", err);
    });

    // 2. Fade out the gate overlay
    gateOverlay.classList.add("fade-out");

    // 3. Start the intro dialogue sequence
    setTimeout(startIntroSequence, 500);
  });

  // ─── INTRO SEQUENCE LOGIC ─────────────────────────────────────────────────
  const introContainer = document.getElementById("intro-container");
  const intros = [
    document.getElementById("intro-1"),
    document.getElementById("intro-2"),
    document.getElementById("intro-3"),
    document.getElementById("intro-4")
  ];
  const playerContainer = document.getElementById("player-container");
  
  function startIntroSequence() {
    let delay = 500;
    
    intros.forEach((el, index) => {
      if (!el) return;
      setTimeout(() => { el.classList.add("show"); }, delay);
      setTimeout(() => { 
        el.classList.remove("show"); 
        el.classList.add("hide"); 
      }, delay + 3200);
      delay += 4000;
    });

    // Fade out global BGM smoothly exactly 3 seconds before the lyric player shows
    // (This triggers 1 second into Dialogue 4, right before the music begins)
    setTimeout(() => {
      try {
        if (parent && parent !== window) {
          parent.postMessage({ type: 'pauseMusicSmooth' }, '*');
        }
      } catch (e) {}
      try {
        if (parent && typeof parent.pauseMusicSmooth === 'function') {
          parent.pauseMusicSmooth();
        }
      } catch (e) {
        console.warn('Parent music pause failed:', e);
      }
    }, 13500);

    // After intro dialogues finish, reveal the player
    setTimeout(() => {
      if (introContainer) introContainer.classList.add("hide");
      if (playerContainer) playerContainer.classList.add("show");
      
      // Start floating notes
      noteInterval = setInterval(spawnNote, 1400);
      
      // Start the song playback
      setTimeout(startMusicAndLyrics, 1800);
    }, delay + 500);
  }

  // ─── LYRIC DATA WITH EXACT MILLISECOND TIMINGS (42s Clip) ─────────────────
  // We include a global offset variable so the timing can be fine-tuned easily
  const LYRICS_OFFSET = 0.0; // In seconds (positive to delay, negative to advance)

  const lyricsData = [
    { text: "Hosh baaton ka", time: 0.0 },
    { text: "Aksar nahi tha", time: 2.0 },
    { text: "Dil humara toh", time: 4.5 },
    { text: "Shayar nahi tha", time: 7.0 },
    { text: "Tune likh di", time: 9.5 },
    { text: "Ye taqdeer warna", time: 11.2 },
    { text: "Ishq wala muqaddar nahi tha", time: 13.0 },
    { text: "Teri nazron ke kaaran", time: 16.2 },
    { text: "Chhute hain deen-o-dharam", time: 18.5 },
    { text: "Kiye ja tu kiye ja", time: 21.0 },
    { text: "Abhi kuch aur sitam", time: 23.2 },
    { text: "Nahi sambhla dil", time: 25.8 },
    { text: "Mere sambhale", time: 28.0 },
    { text: "Ise kar daala tere hawale", time: 30.2 },
    { text: "Tu mita de ya chahe bacha le", time: 33.2 },
    { text: "Jaa ishq pe mere", time: 36.2 },
    { text: "Chala le apni marziyan", time: 38.2 }
  ];

  const track = document.getElementById("lyrics-track");
  const lineElements = [];

  // Inject lyrics into DOM
  lyricsData.forEach((item, i) => {
    const p = document.createElement("p");
    p.className = "lyric-line";
    p.innerText = item.text;
    p.setAttribute("data-time", item.time);
    track.appendChild(p);
    lineElements.push(p);
  });

  // ─── AUDIO SYNCHRONIZATION ENGINE ──────────────────────────────────────────
  
  function startMusicAndLyrics() {
    console.log("Starting music and lyrics playback...");
    
    // Check if audio file can be played
    let playPromise = audio.play();
    
    if (playPromise !== undefined) {
      playPromise.then(() => {
        // Audio is playing successfully!
        useAudioSync = true;
        console.log("Audio playing successfully, using precise timeline sync.");
        
        // Dynamic volume fade-in
        audio.volume = 0;
        let volInterval = setInterval(() => {
          if (audio.volume < 0.85) {
            audio.volume = Math.min(0.9, audio.volume + 0.05);
          } else {
            clearInterval(volInterval);
          }
        }, 100);

        // Bind playback listeners
        audio.addEventListener("timeupdate", syncLyricsWithAudio);
        audio.addEventListener("ended", onSongFinished);
        
        // Sync equalizer and vinyl animations with play state
        audio.addEventListener("play", resumeVisuals);
        audio.addEventListener("pause", pauseVisuals);

        resumeVisuals();

      }).catch(err => {
        console.warn("Audio playback blocked or failed, falling back to smart timers.", err);
        activateTimerFallback();
      });
    } else {
      activateTimerFallback();
    }
  }

  // Precise sync on audio time update
  function syncLyricsWithAudio() {
    if (!useAudioSync) return;
    
    const currentTime = audio.currentTime;
    
    // Find the correct active line index
    let activeIndex = -1;
    for (let i = 0; i < lyricsData.length; i++) {
      const lineTime = lyricsData[i].time + LYRICS_OFFSET;
      if (currentTime >= lineTime) {
        activeIndex = i;
      } else {
        break;
      }
    }
    
    // If line changed, trigger updates
    if (activeIndex !== currentLineIndex) {
      updateActiveLyricLine(activeIndex);
    }
  }

  // Update classes and perform smooth scrolling
  function updateActiveLyricLine(activeIndex) {
    currentLineIndex = activeIndex;
    
    lineElements.forEach((el, idx) => {
      el.classList.remove("active", "passed");
      
      if (idx === activeIndex) {
        el.classList.add("active");
      } else if (idx < activeIndex) {
        el.classList.add("passed");
      }
    });

    // Smoothly scroll the track
    if (activeIndex >= 0) {
      const activeEl = lineElements[activeIndex];
      const style = window.getComputedStyle(activeEl);
      const elementHeight = activeEl.offsetHeight + parseInt(style.marginTop) + parseInt(style.marginBottom);
      const offset = -(activeIndex * elementHeight);
      track.style.transform = `translateY(${offset}px)`;
    } else {
      track.style.transform = "translateY(0px)";
    }
  }

  // ─── VISUAL CONTROLS (PLAY/PAUSE) ──────────────────────────────────────────
  
  function pauseVisuals() {
    vinylRecord.classList.add("paused");
    eqBars.classList.add("paused");
    npDot.classList.add("paused");
    playingStatusText.innerText = "Paused";
    vinylStatusIcon.innerText = "▶";
  }

  function resumeVisuals() {
    vinylRecord.classList.remove("paused");
    eqBars.classList.remove("paused");
    npDot.classList.remove("paused");
    playingStatusText.innerText = "Now Playing";
    vinylStatusIcon.innerText = "🎵";
  }

  // Play/Pause interaction when clicking vinyl
  vinylRecord.addEventListener("click", () => {
    if (useAudioSync) {
      if (audio.paused) {
        audio.play().catch(err => console.log(err));
      } else {
        audio.pause();
      }
    } else {
      // Fallback toggling
      console.log("Currently running in timer-fallback, vinyl clicking is decorative.");
    }
  });

  // ─── FALLBACK: SMART TIMERS ENGINE ─────────────────────────────────────────
  let fallbackIndex = 0;
  
  function activateTimerFallback() {
    useAudioSync = false;
    resumeVisuals();
    console.log("Smart Timer Fallback activated.");
    
    runNextFallbackLine();
  }

  function runNextFallbackLine() {
    if (fallbackIndex >= lyricsData.length) {
      setTimeout(onSongFinished, 3000);
      return;
    }

    updateActiveLyricLine(fallbackIndex);
    
    // Calculate the duration to display this line based on next line's timestamp
    let lineDuration = 2500; // fallback default
    if (fallbackIndex < lyricsData.length - 1) {
      lineDuration = (lyricsData[fallbackIndex + 1].time - lyricsData[fallbackIndex].time) * 1000;
    }
    
    fallbackIndex++;
    fallbackTimerInterval = setTimeout(runNextFallbackLine, lineDuration);
  }

  // ─── SONG FINISHED REVEAL ──────────────────────────────────────────────────
  let isFinished = false;

  function onSongFinished() {
    if (isFinished) return;
    isFinished = true;
    
    console.log("Song finished, revealing ultra-premium next button...");
    
    // Smoothly stop visualizations
    pauseVisuals();
    playingStatusText.innerText = "Finished";
    npDot.classList.add("paused");
    
    if (noteInterval) clearInterval(noteInterval);

    // Reveal ultra premium button
    setTimeout(() => {
      const btnArea = document.getElementById("next-btn-area");
      if (btnArea) {
        btnArea.style.opacity = "1";
        btnArea.style.pointerEvents = "all";
        btnArea.style.transform = "translateY(0) scale(1)";
      }
    }, 2000);
  }

  // ─── HANDLE NEXT BUTTON ───────────────────────────────────────────────────
  const nextBtn = document.getElementById("next-btn");
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      // Stop local audio
      audio.pause();
      
      // Resume Shell continuous BGM smoothly
      try {
        if (parent && parent !== window) {
          parent.postMessage({ type: 'resumeMusic' }, '*');
        }
      } catch (e) {}
      try {
        if (parent && typeof parent.resumeMusic === 'function') {
          parent.resumeMusic();
        }
      } catch (e) {
        console.warn('Parent music resume failed:', e);
      }
      
      // Navigate to final conclusion screen
      safeNavigate('pages/11-conclusion/index.html'); 
    });
  }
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
