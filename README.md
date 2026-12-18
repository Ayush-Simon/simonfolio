# Simonfolio

[Explore the portfolio](https://simonixfolio.simonbarwa48.workers.dev/) · [Recruiter overview](https://simonixfolio.simonbarwa48.workers.dev/recruiters/) · [Résumé](https://simonixfolio.simonbarwa48.workers.dev/ayush-simon-barwa.pdf)

I’m Ayush Simon Barwa, a product designer and frontend developer. I designed this site around a question from my DJ practice. Can a visitor mix two songs with the same gestures they would use on a controller?

![Simonfolio homepage](public/desktop/simonfolio-home.webp)

## Try the site

- **Design** — Open the [Groove case study](https://simonixfolio.simonbarwa48.workers.dev/groove/) to see how I designed a local music player.
- **DJing** — Load a track on each deck, start playback and move the crossfader. Drag a jog wheel to scratch.
- **Editing** — Watch my [MacBook unboxing](https://simonixfolio.simonbarwa48.workers.dev/editing/) in the browser.

## How it works

Next.js and TypeScript generate a static site. The LCD theme lives in [app/lcd.css](app/lcd.css). The build runs [secure-export.mjs](scripts/secure-export.mjs) after export. Cloudflare serves the generated files from `out/`.

## Run locally

Use Node.js 22 and npm. Run these commands in the repository root.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check the static version, run `npm run build:cloudflare`, then `npm start` with Python 3 installed. Visit http://127.0.0.1:8000 and check the mixer in portrait and landscape.
