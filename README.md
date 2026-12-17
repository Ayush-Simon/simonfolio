# simonfolio

Ayush Simon Barwa's portfolio, built like a DJ set: intro, tracks, B-side, outro.
The background follows the time of day and the weather in Bhubaneswar.

Built with Next.js (App Router), TypeScript, Tailwind CSS, GSAP (ScrollTrigger + SplitText) and Lenis.

## Open it in a browser

You need [Node.js](https://nodejs.org) 20.9 or newer (`.nvmrc` pins 22, so `nvm use` picks it) and git.

```bash
git clone https://github.com/Ayush-Simon/simonfolio.git
cd simonfolio
npm install
npm run dev
```

Then open **http://localhost:3000**.

To run the production build instead:

```bash
npm run build
npm start
```

### Preview the sky

Add `?sky=` and `?weather=` to the URL to see any look without waiting for it:

- `?sky=dawn`, `day`, `dusk` or `night`
- `&weather=clear`, `clouds`, `fog`, `drizzle`, `rain`, `storm` or `snow`

For example: http://localhost:3000/?sky=night&weather=rain

## Edit the content

- `content/site.ts`: all the copy (hero, story, contact, socials, mix URL, city for the sky)
- `content/projects.ts`: projects in each track. Covers go in `public/work/`.

Anything marked `TODO` is a placeholder.

## Avatar

The avatars in `public/avatar/` are drawn by `avatar-src/build.py`, which writes SVGs and renders them to WebP (needs Python 3, Pillow and Google Chrome):

```bash
python3 avatar-src/build.py
```

## Deploy

It's a standard Next.js app, so it deploys to [Vercel](https://vercel.com/new) as is: import the repo and keep the default settings.

## Video editing portfolio

- `/editing`: recruiter-facing video portfolio, using the existing name and contact email.
- `/editing/guide`: footage sources, three independent project briefs, a four-week plan and remote application guidance.
- `content/editing.ts`: add completed project URLs, credits and editing decisions. Empty URLs deliberately show planned briefs, not fabricated work.
- Put local H.264 MP4s and cover images in `public/editing/work/`, or supply a YouTube/Vimeo watch URL (opens externally).

The existing homepage is unchanged. Build with `npm run build`; the static site is emitted to `out/`. Preview the export with `python3 -m http.server 3000 --directory out` (the static export does not use `next start`).

The MacBook unboxing plays inline on the home and editing pages. To stream it from cloud storage, upload the MP4 and set `NEXT_PUBLIC_UNBOXING_VIDEO_URL` to the direct HTTPS MP4 URL before building. Choose a stable URL that allows portfolio visitors to read the object and supports byte ranges for seeking. The local preview uses the compressed copy in `public/editing/work/`.
