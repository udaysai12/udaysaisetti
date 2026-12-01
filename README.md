# Uday Sai Setti — Developer Portfolio

Interactive dual-theme developer portfolio built with **React 18**, **Vite 6**, **GSAP + ScrollTrigger**, **Tailwind CSS + SCSS**, and a custom **60 FPS Living ASCII Portrait** Canvas 2D engine.

**Role:** Full Stack, Mobile Developer & AI/ML Engineer (**Next.js**, **NestJS**, **Flutter**, **React Native**, **PyTorch**, **LangChain**, **DevOps**)  
**Live Links:** [GitHub (@udaysai12)](https://github.com/udaysai12) · [LinkedIn](https://www.linkedin.com/in/uday-sai-setti-a24332275/) · [Instagram (@mr__udaysai)](https://instagram.com/mr__udaysai) · [Spotify](https://open.spotify.com/user/31xhbiq4onpk5vw6tdibvb3gkz54?si=ca1c1e7be55345fc)

---

## Previews

### Build Mode (`/` — Dark Editorial & Agent Engine)
![Build Mode Hero Preview](./preview/hero-portfolio.png)

### About Me (`/about-me` — Paper Theme, Education, Projects & Audio Player)
![About Me Paper Preview](./preview/about-me.png)

### Living ASCII Portrait (`/ascii-portrait` — 176×136 Interactive Canvas)
![Living ASCII Portrait Preview](./preview/ascii-portrait.png)

---

## Features & Routes

- **`/` (`PortfolioPage`)** — Dark "Build Mode" landing experience driven by a 3-agent (`Agent-01` layout, `Agent-02` type, `Agent-03` media) GSAP choreography, hero typography centered around the highlighted `A`, skills knowledge stack, experience timeline (`HEITS`, `Technoji Global`, `Scale Orange 2`, `Code Alpha`, `RGUKT`), B&W-to-color hover work grid, and contact footer.
- **`/about-me` (`PaperPage`)** — Editorial light-paper view with **RGUKT Srikakulam (IIIT)** 6-year integrated **PUC + B.Tech CSE (8.0 CGPA)** background, full skills breakdown, embedded **Living ASCII Portrait** showcase in `SELF - PROJECTS`, full-stack work highlights, and a mobile-ready HTML5 `<audio>` player (`LOSE MY MIND` + Spotify playlist).
- **`/ascii-portrait` (`AsciiPortraitPage`)** — Dedicated full-screen 176×136 HTML5 Canvas ASCII simulation featuring top-to-bottom phase materialization, organic wind hair harmonics, natural blinking & cursor gaze tracking, spring-damper repulsion ripples, and instant replay controls.

---

## Project Structure

```text
udaysaisetti_v2/
├── index.html                  # Critical FOUC theme bootstrap, fonts, and /img/me.jpg favicon
├── netlify.toml                # Netlify build settings and SPA redirect rules
├── preview/                    # README preview screenshots
├── public/
│   ├── _redirects              # Static _redirects copied into dist/
│   ├── audio/                  # MP3 tracks including loosemymind.mp3
│   ├── data/                   # portrait-data.json (176x136 ASCII grid dataset)
│   └── img/                    # Portraits, resume PDF, transparent uni/rgukt.png, mylife/
└── src/
    ├── animations/             # GSAP agent engine, loader timeline, scroll scenes, text splitter
    ├── ascii-portrait/         # Modular 60 FPS Canvas 2D engine (< 500 lines/file)
    ├── components/
    │   ├── common/             # Shared HUD, DoorLoader, TickerBand, AsciiPortraitCanvas
    │   ├── paper/              # Light-theme /about-me sections & AudioPlayer
    │   └── portfolio/          # Dark-theme / sections
    ├── data/                   # Portfolio, Paper & Life Grid structured data
    ├── hooks/                  # usePortfolioEngine & useAudioPlayer
    ├── pages/                  # PortfolioPage, PaperPage, AsciiPortraitPage
    └── styles/                 # Modular SCSS partials + Tailwind paper styles
```

---

## Local Development

```bash
npm install
npm run dev
```

Pass `--host` to preview on mobile devices over your local Wi-Fi network:

```bash
npm run dev -- --host
```

### Production Build & Preview

```bash
npm run build
npm run preview
```

---

## Netlify Deployment

SPA routing for `/`, `/about-me`, and `/ascii-portrait` is preconfigured via [netlify.toml](./netlify.toml) and [public/_redirects](./public/_redirects):

- **Build command:** `npm run build`
- **Publish directory:** `dist`

---

© 2026 [udaysaisetti](https://github.com/udaysai12) — All rights reserved
