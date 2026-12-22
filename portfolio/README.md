# Bade Nandini — Portfolio

Pure HTML, CSS, and JavaScript. No frameworks, no build step, no external scripts at runtime. Fonts are self-hosted.

## Structure

```
portfolio/
├── index.html          # Markup & content for all sections
├── styles.css          # Fonts, design tokens, layout, animations & responsive rules
├── script.js           # Smooth scroll, reveals, nav, hero video, lanyard physics,
│                       # skills filter/inspector, accordion, timeline & contact
├── assets/
│   ├── fonts/          # Self-hosted WOFF2 fonts (Inter Tight, Instrument Serif, JetBrains Mono)
│   ├── hero/           # Looping hero video (hero.mp4, hero.webm)
│   ├── logos/          # Devicon brand SVGs (MIT, see LICENSE-devicon.txt)
│   ├── Bade_Nandini_Resume.pdf
│   ├── favicon.svg
│   ├── og.jpg
│   └── portrait-bust.webp
└── scripts/
    ├── build-hero-assets.py
    └── intro.mp4
```

## Run

Open `index.html` directly in a browser, or serve it locally:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Sections

| # | Section | Motion & Interaction |
|---|---|---|
| – | Hero | Looping intro video (multiply-blended), sound button, pauses off-screen |
| 01 | About | Lanyard ID card: damped pendulum, 3D flip (hover / tap / Enter / Space) |
| 02 | Skills | Periodic-table grid, diagonal wave reveal, family filter, inspector |
| 03 | Work | Expanding accordion; vertical accordion on mobile |
| 04 | Certifications | Ink-flood rows |
| 05 | Experience | Scroll-drawn timeline (education + experience) |
| 06 | Contact | Hopping letters, copy-email chip, spinning badge |

## Rebuilding the hero video

Requires `ffmpeg`, `ffprobe`, Python 3, and `numpy`.

```bash
python3 scripts/build-hero-assets.py scripts/intro.mp4
# or force a crop:  --crop=W:H:X:Y
```

Outputs `assets/hero/hero.mp4`, `assets/hero/hero.webm`, `assets/portrait-bust.webp`, and `assets/og.jpg`.

## Credits

Brand logos in `assets/logos/` are from [Devicon](https://github.com/devicons/devicon) (MIT, see `LICENSE-devicon.txt`). Logos remain trademarks of their owners. Fonts: Inter Tight, Instrument Serif, and JetBrains Mono (SIL OFL 1.1).
