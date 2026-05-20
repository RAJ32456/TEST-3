# 💖 Cinematic Anniversary & Forgiveness Website 💖

A breathtaking, interactive, and deeply emotional web application designed as a personal anniversary present and cinematic apology letter. Built with rich modern web aesthetics, dynamic glassmorphic card elements, custom particle effects, and synchronized music playbacks.

---

## 🌟 Interactive Cinematic Journey

This website takes the user through an immersive 12-step story-driven experience:

1. **🎧 Audio Gate & Entry**: Prompts a premium click-to-unlock overlay so browsers can safely play background music. Features retro-style typewriter greetings.
2. **⏳ Memory Loader**: A nostalgic developer-style console log list that compiles beautiful, emotional relationship logs.
3. **💔 The Sorry Portal**: An interactive splitting/mending SVG neon heart, floating polaroid memories with hover reveals, and a personalized letter typing panel.
4. **💬 Chat Mockup**: A premium glassmorphic mobile chat interface that dynamically recreates sweet, heart-warming conversations.
5. **📅 Story Timeline**: A horizontal scrolling interactive carousel of memories, featuring golden glows and romantic highlights.
6. **🎆 Happy Anniversary Ceremony**: A luxury gold frame slideshow accompanied by a magical background fireworks particle canvas.
7. **🌌 Relationship Countdown Core**: A 3D parallax-interactive time portal displaying the exact days, hours, minutes, and seconds of the relationship with pulsing arc-reactor rings.
8. **🌸 50 Reasons Grid**: A beautiful 3D-flipping grid panel containing 50 hand-crafted romantic notes, reasons, and promises.
9. **📩 Open When / Recollections**: Highly styled luxury interactive mailbox envelopes containing hidden letters.
10. **🎵 synchronized "Aashiq Tera" Lyrics Player**: A Spotify-style dark music dashboard featuring:
    * A rotating vinyl record that stops/plays in real-time.
    * Glowing dynamic audio equalizer visualizer bars.
    * An **audio-driven timeline synchronization engine** that shows emotional lyrics in perfect sync with *Aashiq Tera's* vocal tracks.
    * Automatic, smooth BGM fade-out and fade-in transitions.
11. **✨ Cinematic Final Choice**: The ultimate emotional finale featuring:
    * Interactive branching choices (Forgive or Angry screens).
    * A stunning white cinematic flash-bang fade effect.
    * Slowly drifting, delicate background bokeh hearts (`❤️`) and gold sparkles (`✨`) designed to look like a starry, dreamy night without clashing with the emotional statements.
    * Holographic Obsidian glass card declarations of forever promises.

---

## 🚀 How to Run Locally

You can run this project locally in two ways:

### Method 1: Using a Simple HTTP Server (No setup needed)
Since this site is built on vanilla HTML/CSS/JS, you can serve it with any local static file server.
If you have Python installed, navigate to the folder in your terminal and run:
```bash
python -m http.server 3000
```
Then, open your web browser and go to: `http://localhost:3000`

### Method 2: Using Vite Dev Server (Optional / For developers)
The project includes a Vite configuration if you prefer a hot-reloading dev environment:
1. Make sure [Node.js](https://nodejs.org/) is installed.
2. Install the dev dependencies:
   ```bash
   npm install
   ```
3. Launch the fast hot-reloading dev server:
   ```bash
   npm run dev
   ```
4. Build a optimized production bundle (to upload to hostings like Vercel/Netlify):
   ```bash
   npm run build
   ```

---

## 📂 Project Structure

```
├── assets/                  # Shared media, images, SVGs, and music tracks
│   └── music/               # Romantic audio loops and Aashiq Tera vocal clip
├── global.css               # Premium design token variables, custom fonts, animations
├── global.js                # Shell logic, background music controllers, and child iframe loader
├── index.html               # Main parent shell viewport & media sync controller
├── package.json             # Node script settings
├── vite.config.js           # Multi-page bundle resolution settings for seamless deployment
└── pages/                   # Storyboard scenes:
    ├── 0-headphones/        # Wear headphones warning page
    ├── 1-entry/             # Typewriter greeting page
    ├── 2-loading/           # Console-log memory loading scene
    ├── 3-sorry/             # SVG heart, polaroids, and apology cards
    ├── 4-chat/              # Interactive mobile chat recreation
    ├── 5-timeline/          # Horizontal story timelines
    ├── 6-anniversary/       # Gold slideshow & canvas fireworks
    ├── 7-countdown/         # 3D portal countdown timer
    ├── 8-reasons/           # 3D flipping reasons list
    ├── 9-gallery/           # Envelope letters & memories
    ├── 10-final/            # Synchronized lyric player (Aashiq Tera)
    └── 11-conclusion/       # Cinematic conclusion, promises, & particle field
```

---

## 🎨 Design Theme & Styling
* **Typography**: Outfit, Inter, and premium handwriting/script fonts from Google Fonts.
* **Themes**: Luxurious dark mode base, blended gold accents, deep warm roses, glassmorphic obsidian containers, and rich box-shadow glows.
* **Layout**: Fully responsive layouts optimized for mobile and desktop screens.
