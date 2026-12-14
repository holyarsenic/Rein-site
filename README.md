# Rein Website

Landing page and setup docs for [Rein](https://github.com/AOSSIE-Org/Rein), the AOSSIE browser-based remote desktop tool (screen mirroring, trackpad, keyboard, and virtual gamepad over your local network).

Built with Next.js (static export), React, Tailwind CSS 4, and `motion`.

## Run locally

Requires Node.js 22.

```bash
npm install
npm run dev
```

Open http://localhost:3000. The docs page is at http://localhost:3000/docs.

To check a production build (also needs internet access to fetch Google Fonts):

```bash
npm run build
```

The static site is written to `out/`.

## Project structure

| Path | What it is |
|---|---|
| `src/app/page.tsx` | Home route, renders `LandingPage` |
| `src/components/LandingPage.tsx` | Landing page: hero, downloads, features, tech stack, install guide, FAQ |
| `src/app/docs/page.tsx` | Setup and user guide (`/docs`) |
| `src/components/Navbar.tsx`, `Footer.tsx` | Shared header and footer |
| `src/components/ui/` | Small UI pieces (`CopyCodeBlock`, `CountUp`, `FlipWords`, `SpotlightCard`, `TiltFrame`) |
| `src/lib/releases.ts` | Repo links, plus GitHub API calls for the latest release assets (`.exe`, `.AppImage`) and star/fork counts |
| `public/` | Logos, app icon, marketing images (copied from Rein's `brand/Media-Assets`) |

## Adding the demo video

Set `DEMO_VIDEO_SRC` at the top of `src/components/LandingPage.tsx`:

- a file in `public/`, e.g. `"./demo.mp4"`, or
- a YouTube embed URL, e.g. `"https://www.youtube.com/embed/<VIDEO_ID>"`.

While it's empty, the "See Rein in Action" section shows a "coming soon" placeholder.

## Keeping the content accurate

The docs and landing page describe Rein's behaviour, so they must match the main repo. When Rein changes, check against:

- Rein's [README](https://github.com/AOSSIE-Org/Rein/blob/main/README.md) — features, GStreamer setup, `/dev/uinput`, ViGEmBus, firewall ports, connecting a client
- Rein's `package.json` `build` section — which installers are published (currently NSIS `.exe` for Windows and `.AppImage` for Linux)
- Rein's `src/server-config.json` — default port and stream settings

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through `.github/workflows/deploy.yml`. The workflow sets `NEXT_PUBLIC_BASE_PATH` to `/<repo-name>` so assets work under the repository subpath. Work on a branch and open a pull request instead of pushing to `main` directly.
