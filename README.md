<div align="center">

<img src="public/app_icon/Icon.svg" alt="Rein" width="72" />

# Rein Website

**The official website and setup guide for [Rein](https://github.com/AOSSIE-Org/Rein)**, AOSSIE's browser-based remote desktop tool.

View and control a Windows or Linux PC from a phone, tablet, or laptop browser on your local network: screen mirroring, audio, trackpad, keyboard, and virtual gamepad.

[Live site](https://holyarsenic.github.io/Rein-site/) · [Setup docs](https://holyarsenic.github.io/Rein-site/docs) · [Rein repo](https://github.com/AOSSIE-Org/Rein) · [Download Rein](https://github.com/AOSSIE-Org/Rein/releases/latest) · [Discord](https://discord.gg/hjUhu33uAn)

</div>

---

## What's on the site

**Landing page (`/`)**
- Hero with live version and GitHub star count
- Download cards that pick up the latest release assets (`.exe` for Windows, `.AppImage` for Linux) from the GitHub API, plus a "Before you install" checklist
- Feature showcase (gamepad, browser pairing, touch & trackpad, keyboard)
- Demo video section
- More features (clipboard, file sharing, audio, stream settings, themes, debug page)
- Tech stack, quick installation guide (Windows / Linux tabs), and FAQ

**Docs (`/docs`)**
1. Requirements
2. Install GStreamer (Debian/Ubuntu, Arch, Fedora, NixOS, Windows)
3. Windows setup (installer, firewall, ViGEmBus driver)
4. Linux setup (AppImage, `/dev/uinput` access, Wayland)
5. Firewall & ports (3000/TCP, 4000–4050/UDP)
6. Connecting a device (QR code from `localhost:3000/settings`)
7. Using Rein (gestures, keyboard, gamepad, audio, clipboard, files, settings)
8. Troubleshooting

## Tech stack

| | |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router, static export) |
| UI | React 19, [Tailwind CSS 4](https://tailwindcss.com/) |
| Animation | [Motion](https://motion.dev/) |
| Icons | [Lucide](https://lucide.dev/) |
| Hosting | GitHub Pages via GitHub Actions |

## Run locally

Requires **Node.js 22**.

```bash
git clone https://github.com/holyarsenic/Rein-site.git
cd Rein-site
npm install
npm run dev
```

Open http://localhost:3000. The docs page is at http://localhost:3000/docs.

To check a production build (needs internet access to fetch Google Fonts):

```bash
npm run build
```

The static site is written to `out/`.

## Project structure

```
src/
├── app/
│   ├── layout.tsx          # Fonts, page metadata
│   ├── page.tsx            # Home route → LandingPage
│   ├── docs/page.tsx       # Setup & user guide (/docs)
│   └── globals.css         # Theme, chamfered boxes, grid background
├── components/
│   ├── LandingPage.tsx     # All landing page sections
│   ├── Navbar.tsx          # Sticky header
│   ├── Footer.tsx
│   ├── ScrollProgress.tsx
│   └── ui/                 # CopyCodeBlock, CountUp, FlipWords, SpotlightCard, TiltFrame
└── lib/
    └── releases.ts         # Repo links + GitHub API (latest release assets, stars/forks)
public/
├── app_icon/               # Rein icon
├── marketing/              # Feature images (from Rein's brand/Media-Assets)
└── aossie-logo.png
```

## Common edits

**Add the demo video.** Set `DEMO_VIDEO_SRC` at the top of `src/components/LandingPage.tsx`:

```ts
const DEMO_VIDEO_SRC = "./demo.mp4";                              // file in public/
// or
const DEMO_VIDEO_SRC = "https://www.youtube.com/embed/<VIDEO_ID>"; // YouTube embed
```

While it's empty, the section shows a "coming soon" placeholder.

**Change landing page text.** Feature tabs, extra features, tech stack, and FAQ are arrays at the top of `LandingPage.tsx` (`SHOWCASE_FEATURES`, `MORE_FEATURES`, `TECH_STACK`, `FAQS`).

**Change the docs.** Edit `src/app/docs/page.tsx`. Each section is a `<DocSection>`; add it to `DOC_SECTIONS` too so it shows in the sidebar. Use `<CopyCodeBlock>` for commands (multi-line is supported; pass `showPrompt={false}` for config snippets).

## Keeping the content accurate

The site describes how Rein works, so it has to match the main repo. When Rein changes, check against:

- Rein's [README](https://github.com/AOSSIE-Org/Rein/blob/main/README.md): features, GStreamer setup, `/dev/uinput`, ViGEmBus, firewall ports, connecting a client
- Rein's `package.json` → `build`: which installers are published (currently NSIS `.exe` and `.AppImage`)
- Rein's `src/server-config.json`: default port and stream settings
- Rein's [releases](https://github.com/AOSSIE-Org/Rein/releases): asset file names the download cards look for

Don't add numbers or claims (latency, FPS, platform support) that Rein's repo doesn't back up.

## Contributing

1. Create a branch: `git checkout -b <your-name>/<short-description>`
2. Make your changes and check them with `npm run dev`
3. Run `npm run build` to make sure the static export works
4. Push the branch and open a pull request into `main`, with a short summary of what changed and why

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow sets `NEXT_PUBLIC_BASE_PATH` to `/<repo-name>` so assets load under the repository subpath. **Don't push directly to `main`.** Merging a PR is what publishes the site.

## Credits

Rein is built under [AOSSIE](https://aossie.org) (Australian Open Source Software Innovation and Education). Questions or ideas? Join the [AOSSIE Discord](https://discord.gg/hjUhu33uAn) or [open an issue](https://github.com/AOSSIE-Org/Rein/issues) on the Rein repo.
