"use client";

import {
  BookOpen,
  Clock,
  ChevronDown,
  Download,
  ExternalLink,
  Gamepad2,
  GitFork,
  Github,
  Globe,
  Keyboard,
  Layers,
  Lock,
  MessageCircle,
  Monitor,
  MousePointer2,
  Play,
  QrCode,
  Star,
  Store,
  Terminal,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import CopyCodeBlock from "@/components/ui/CopyCodeBlock";
import CountUp from "@/components/ui/CountUp";
import DemoVideoPlayer from "@/components/ui/DemoVideoPlayer";
import FlipWords from "@/components/ui/FlipWords";
import SpotlightCard from "@/components/ui/SpotlightCard";
import TiltFrame from "@/components/ui/TiltFrame";
import { BASE_PATH } from "@/lib/paths";
import {
  AOSSIE_URL,
  detectHostOS,
  DISCORD_URL,
  FLATHUB_URL,
  FLATPAK_COMMAND,
  fetchLatestRelease,
  fetchRepoStats,
  formatBytes,
  MICROSOFT_STORE_URL,
  RELEASES_PAGE_URL,
  REPO_URL,
  type HostOS,
  type LatestReleaseInfo,
  type RepoStats,
  WINGET_COMMAND,
} from "@/lib/releases";

function StoreCard({
  store,
  platform,
  href,
  command,
  commandLabel,
  recommended,
}: {
  store: string;
  platform: string;
  href: string | null;
  command: string | null;
  commandLabel: string;
  recommended: boolean;
}) {
  const live = Boolean(href);
  return (
    <div className={`chamfer-box p-0.5 ${recommended ? "rein-frame-accent" : "rein-frame"}`}>
      <div className="chamfer-box-inner rein-surface-alt flex h-full flex-col gap-4 p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="font-display rein-text inline-flex items-center gap-2 text-lg font-bold uppercase">
              <Store className="rein-pink-text h-5 w-5" />
              {store}
            </span>
            <p className="rein-muted mt-1 text-xs">
              {platform} • installs and updates automatically
            </p>
          </div>
          <span
            className={`rein-divider border px-2 py-0.5 font-mono text-xs font-bold ${
              live ? "rein-accent-bg" : "rein-inset"
            }`}
          >
            {live ? "AVAILABLE" : "COMING SOON"}
          </span>
        </div>

        {live && command ? (
          <CopyCodeBlock label={commandLabel} command={command} />
        ) : (
          <p className="rein-muted text-xs leading-relaxed">
            Rein is on its way to {store}. Until then, use the direct download below.
          </p>
        )}

        {live ? (
          <a
            href={href ?? undefined}
            target="_blank"
            rel="noreferrer"
            className="chamfer-btn rein-pink-bg mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs font-bold uppercase"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            GET IT ON {store}
          </a>
        ) : (
          <span
            aria-disabled="true"
            className="chamfer-btn rein-inset rein-divider mt-auto inline-flex cursor-not-allowed items-center justify-center gap-2 border px-4 py-2.5 font-mono text-xs font-bold uppercase"
          >
            <Clock className="rein-accent-text h-3.5 w-3.5" />
            {store.toUpperCase()} • COMING SOON
          </span>
        )}
      </div>
    </div>
  );
}

const DEMO_VIDEO_SRC = `${BASE_PATH}/demo.mp4`;
const DEMO_IS_EMBED = DEMO_VIDEO_SRC.startsWith("http");

const SHOWCASE_FEATURES = [
  {
    id: "gamepad",
    number: "01",
    icon: Gamepad2,
    title: "Customisable Virtual Gamepad",
    subtitle: "Xbox-style controls on your phone",
    description:
      "Play PC games from your couch with dual analog sticks, D-pad, LB/RB, LT/RT triggers, and a drag-and-resize layout saved in your browser.",
    highlights: ["Dual Analog + Triggers", "Custom Button Layout", "ViGEmBus & uinput"],
    image: `${BASE_PATH}/marketing/3.webp`,
    diagram: `${BASE_PATH}/readme/gamepad.webp`,
    alt: "Rein virtual Xbox-style gamepad running a PC game on mobile",
  },
  {
    id: "touchpad",
    number: "02",
    icon: MousePointer2,
    title: "Trackpad & Direct Touch",
    subtitle: "Multi-finger gestures + screen tap control",
    description:
      "Use 1/2/3-finger taps for left, right, or middle click, two-finger scroll, pinch-to-zoom, or tap directly on the mirrored screen.",
    highlights: ["1/2/3-Finger Taps", "Pinch & Scroll Mode", "Direct Touch Mapping"],
    image: `${BASE_PATH}/marketing/2.webp`,
    diagram: `${BASE_PATH}/readme/trackpad.webp`,
    alt: "Rein touchpad and direct touch screen mirroring on mobile",
  },
  {
    id: "keyboard",
    number: "03",
    icon: Keyboard,
    title: "Keyboard, Clipboard & Files",
    subtitle: "Mobile keyboard, sticky modifiers & 512 MB file share",
    description:
      "Type with your phone's own keyboard (glide typing and IME work too) or a physical keyboard, use F1–F12 and sticky Ctrl/Alt/Shift keys, sync clipboard text, and upload/download files.",
    highlights: ["F1–F12 & Sticky Keys", "Host/Client Clipboard", "512 MB File Sharing"],
    image: `${BASE_PATH}/marketing/1.webp`,
    diagram: `${BASE_PATH}/readme/keyboard-mouse.webp`,
    alt: "Rein mobile keyboard typing onto a desktop monitor",
  },
  {
    id: "browser",
    number: "04",
    icon: Globe,
    title: "60–120 FPS Mirror & QR Pairing",
    subtitle: "Desktop host + instant mobile browser client",
    description:
      "Stream desktop video (24–120 FPS) and Opus audio over local Wi-Fi. Scan the QR code in Chrome or Safari with token-protected access and 8 themes.",
    highlights: ["Up to 120 FPS + Audio", "QR Token Security", "Zero Phone App"],
    image: `${BASE_PATH}/readme/banner.webp`,
    diagram: `${BASE_PATH}/marketing/4.webp`,
    alt: "Rein desktop host and mobile browser client connected over local Wi-Fi",
  },
];

const INPUT_MODES = [
  {
    title: "Trackpad",
    caption: "Pointer movement, scroll & multi-finger clicks",
    image: `${BASE_PATH}/readme/trackpad.webp`,
    featureIndex: 1,
  },
  {
    title: "Keyboard & Mouse",
    caption: "On-screen key dock or physical input",
    image: `${BASE_PATH}/readme/keyboard-mouse.webp`,
    featureIndex: 2,
  },
  {
    title: "Direct Touch",
    caption: "Tap and drag directly on the screen",
    image: `${BASE_PATH}/readme/touchscreen.webp`,
    featureIndex: 1,
  },
  {
    title: "Virtual Gamepad",
    caption: "Dual analog sticks, D-pad & triggers",
    image: `${BASE_PATH}/readme/gamepad.webp`,
    featureIndex: 0,
  },
];

const TECH_STACK = [
  {
    name: "GStreamer",
    role: "H.264 Video & Opus Audio",
    detail:
      "Captures the host desktop (DXGI on Windows, X11 or PipeWire on Linux) and encodes video and audio.",
  },
  {
    name: "WebRTC",
    role: "Real-Time LAN Transport",
    detail: "Delivers video, audio, and input channels to the browser over your local network.",
  },
  {
    name: "Electron + React",
    role: "Desktop Host & Browser Client",
    detail: "Electron host app for Windows and Linux; React (TanStack Start) client in any modern browser.",
  },
  {
    name: "Native Input",
    role: "ViGEmBus & uinput",
    detail:
      "System-level mouse, keyboard, and virtual gamepad input — ViGEmBus on Windows, /dev/uinput on Linux.",
  },
];

const FAQS = [
  {
    question: "Do I need to install an app on my phone?",
    answer:
      "No. Rein's client runs in a modern browser on your phone, tablet, or another computer. Only the host PC needs Rein installed.",
  },
  {
    question: "Which operating systems can run the Rein host?",
    answer:
      "Windows and Linux. macOS is not supported as a host. On Linux Wayland, screen capture needs a working PipeWire + XDG Desktop Portal setup.",
  },
  {
    question: "Why do I need GStreamer on my host PC?",
    answer:
      "Rein uses a system-installed GStreamer 1.0 (with the good, bad, and ugly plugin sets) to capture and encode your desktop and audio before streaming it over WebRTC. gst-launch-1.0 must be on your PATH.",
  },
  {
    question: "Does Rein work with PC controller games?",
    answer:
      "Yes. On Windows, Rein emulates an Xbox 360 controller — install the ViGEmBus driver first, otherwise virtual gamepad input is disabled. On Linux, your user needs access to /dev/uinput.",
  },
  {
    question: "Is my connection private and local?",
    answer:
      "Rein runs on your local network with no cloud relay or account. Other devices connect with the access token from the QR code on the host's Settings page, so others on your network can't control your PC.",
  },
  {
    question: "Can more than one device connect?",
    answer:
      "Yes. Multiple clients can connect to the same host and share its existing desktop session.",
  },
  {
    question: "My phone can't connect or shows a black screen. What now?",
    answer:
      "Put both devices on the same network (not an isolated guest network), allow 3000/TCP and 4000–4050/UDP through the host firewall, and check that gst-launch-1.0 runs. If you open the Rein address without scanning the QR code, you'll see \"Disconnected from host\" — scan the QR code from Settings.",
  },
];

const HERO_PREVIEWS = [
  {
    id: "overview",
    tab: "OVERVIEW",
    image: `${BASE_PATH}/marketing/rein/overview.webp`,
    alt: "Rein mirrors the same Windows desktop in its laptop and phone browser interfaces.",
    summary:
      "Rein turns your phone or tablet into a wireless PC controller and screen mirror over your home Wi-Fi.",
    rows: [
      { label: "WHAT IT IS", value: "PC HOST → WI-FI → BROWSER" },
      { label: "PHONE APP", value: "NONE (CHROME OR SAFARI)" },
      { label: "LATENCY", value: "DIRECT LAN (NO CLOUD)" },
    ],
  },
  {
    id: "host",
    tab: "1. HOST",
    image: `${BASE_PATH}/marketing/rein/host.webp`,
    alt: "Rein Settings on a laptop with the Connect Mobile panel and a sample QR code.",
    summary:
      "Step 1: Open Rein on your Windows or Linux PC. Your desktop generates a private QR code and link.",
    rows: [
      { label: "STEP 01", value: "INSTALL & LAUNCH ON PC" },
      { label: "PLATFORMS", value: "WINDOWS 10/11 & LINUX" },
      { label: "SETTINGS UI", value: "LOCALHOST:3000/SETTINGS" },
    ],
  },
  {
    id: "pair",
    tab: "2. PAIR",
    image: `${BASE_PATH}/marketing/rein/pair.webp`,
    alt: "Rein's pairing screen on the laptop beside the connected Trackpad and screen mirror on the phone.",
    summary:
      "Step 2: Scan the QR code with your phone camera to control your PC or play games in the browser.",
    rows: [
      { label: "STEP 02", value: "SCAN QR IN PHONE BROWSER" },
      { label: "SECURITY", value: "TOKEN-LOCKED ACCESS" },
      { label: "DEVICES", value: "PHONE, TABLET OR LAPTOP" },
    ],
  },
] as const;

export default function LandingPage() {
  const [hostOS, setHostOS] = useState<HostOS>("unknown");
  const [release, setRelease] = useState<LatestReleaseInfo | null>(null);
  const [repoStats, setRepoStats] = useState<RepoStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [heroMode, setHeroMode] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [setupTab, setSetupTab] = useState<"windows" | "linux">("windows");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const detected = detectHostOS();
    setHostOS(detected);
    if (detected === "linux") setSetupTab("linux");

    const controller = new AbortController();
    Promise.allSettled([
      fetchLatestRelease(controller.signal),
      fetchRepoStats(controller.signal),
    ]).then(([releaseRes, statsRes]) => {
      if (releaseRes.status === "fulfilled") {
        setRelease(releaseRes.value);
      }
      if (statsRes.status === "fulfilled") {
        setRepoStats(statsRes.value);
      }
      setLoading(false);
    });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const urls = [
      ...HERO_PREVIEWS.map((item) => item.image),
      ...SHOWCASE_FEATURES.map((item) => item.image),
      ...SHOWCASE_FEATURES.map((item) => item.diagram),
    ];
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  const primaryAsset =
    hostOS === "linux"
      ? release?.linuxAppImage ?? null
      : release?.windowsInstaller ?? null;

  const primaryHref = primaryAsset?.browser_download_url ?? release?.releaseUrl ?? RELEASES_PAGE_URL;

  const tabDownloadHref =
    setupTab === "windows"
      ? release?.windowsInstaller?.browser_download_url ?? release?.releaseUrl ?? RELEASES_PAGE_URL
      : release?.linuxAppImage?.browser_download_url ??
        release?.releaseUrl ??
        RELEASES_PAGE_URL;

  const currentShowcase = SHOWCASE_FEATURES[activeFeature];
  const currentHeroPreview = HERO_PREVIEWS[heroMode];

  return (
    <div className="gaming-grid-bg rein-text relative flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgress />
      <Navbar stars={repoStats?.stars} downloadHref={primaryHref} />

      <main className="mx-auto mt-4 w-full max-w-6xl flex-1 space-y-16 px-4 pt-8 pb-16 sm:space-y-20 sm:px-8">
        <div className="space-y-5">
          <p className="rein-muted font-mono text-xs font-bold tracking-wider uppercase">
            WIRELESS PC GAMEPAD, TRACKPAD &amp; SCREEN MIRROR • ZERO PHONE APP
          </p>

          {/* PadParty-Style 2-Box Chamfered Hero */}
          <section className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Featured Box */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="chamfer-box rein-frame-accent p-0.5 shadow-lg lg:col-span-7"
          >
            <div className="chamfer-box-inner rein-surface relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-8">
              {/* Animated Signal Bars Backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 bottom-0 flex items-end gap-1.5"
              >
                {[38, 62, 48, 84, 56, 96, 68, 44, 76, 52].map((height, idx) => (
                  <motion.span
                    key={idx}
                    animate={{ scaleY: [0.55, 1, 0.65, 0.9, 0.55] }}
                    transition={{
                      duration: 2.2 + idx * 0.18,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    style={{ height: `${height}px` }}
                    className="rein-surface-alt w-3 origin-bottom"
                  />
                ))}
              </div>

              <div className="relative z-10">
                <div className="rein-divider mb-4 flex flex-wrap items-center justify-between gap-2 border-b-2 pb-3 sm:mb-5 sm:pb-4">
                  <div className="hidden items-center gap-2.5 sm:flex">
                    <span className="rein-surface-alt rein-divider inline-flex h-9 w-9 items-center justify-center border p-1.5">
                      <img src={`${BASE_PATH}/app_icon/Icon.svg`} alt="" className="h-5 w-5" />
                    </span>
                    <span className="rein-accent-text font-mono text-xs font-bold tracking-wider">
                      WIRELESS PC HOST
                    </span>
                  </div>
                  <motion.a
                    href="https://aossie.org"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ y: 1, scale: 0.98 }}
                    className="chamfer-btn rein-pink-bg group relative inline-flex items-center gap-2 overflow-hidden px-3.5 py-1.5 font-mono text-xs font-bold shadow-md transition"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ["-140%", "260%"] }}
                      transition={{
                        duration: 1.4,
                        repeat: Infinity,
                        repeatDelay: 2.8,
                        ease: "easeInOut",
                      }}
                      className="rein-accent-bg pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 opacity-40"
                    />
                    <span className="relative z-10 inline-flex h-5 w-5 items-center justify-center rounded-sm bg-white p-0.5 shadow-xs">
                      <img
                        src={`${BASE_PATH}/aossie-logo.png`}
                        alt="AOSSIE"
                        className="h-4 w-4 object-contain"
                      />
                    </span>
                    <span className="relative z-10 tracking-wide">AOSSIE OPEN SOURCE</span>
                    <ExternalLink className="relative z-10 h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.a>
                </div>

                <h1 className="font-display rein-text text-3xl leading-tight font-bold tracking-tight uppercase sm:text-5xl">
                  REIN{" "}
                  <span className="rein-pink-text block">
                    <FlipWords
                      words={[
                        "WIRELESS GAMEPAD",
                        "SCREEN MIRROR",
                        "POCKET TRACKPAD",
                        "REMOTE KEYBOARD",
                      ]}
                    />
                  </span>
                </h1>

                <p className="rein-muted mt-4 max-w-xl text-sm leading-relaxed sm:text-base">
                  Turn your phone, tablet, or laptop into a wireless PC controller, trackpad,
                  keyboard, and 120 FPS screen mirror over local Wi-Fi. Scan the QR code and run it
                  straight in Chrome or Safari with no phone app required.
                </p>

                <div className="mt-6 hidden grid-cols-2 gap-2.5 font-mono text-xs sm:grid sm:grid-cols-4">
                  <div className="rein-surface-alt rein-divider border px-3 py-2">
                    <p className="rein-accent-text font-bold">WIN / LINUX</p>
                    <p className="rein-muted">Host App</p>
                  </div>
                  <div className="rein-surface-alt rein-divider border px-3 py-2">
                    <p className="rein-pink-text font-bold">UP TO 120 FPS</p>
                    <p className="rein-muted">H.264 Stream</p>
                  </div>
                  <div className="rein-surface-alt rein-divider border px-3 py-2">
                    <p className="rein-tertiary-text font-bold">MULTI-CLIENT</p>
                    <p className="rein-muted">Same Desktop</p>
                  </div>
                  <div className="rein-surface-alt rein-divider border px-3 py-2">
                    <p className="rein-pink-text font-bold">0 APPS</p>
                    <p className="rein-muted">Browser Only</p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <div className="relative w-full sm:w-auto">
                  {release?.version && (
                    <span className="rein-tertiary-bg pointer-events-none absolute -top-2.5 -left-1.5 z-20 -rotate-6 px-2 py-0.5 font-mono text-xs font-bold shadow-md sm:-top-3 sm:-left-2">
                      {release.version}
                    </span>
                  )}
                  <motion.a
                    href="#downloads"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 1 }}
                    className="chamfer-btn rein-pink-bg inline-flex w-full items-center justify-center gap-2 px-6 py-3 font-mono text-xs font-bold tracking-wide uppercase transition sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    <span>DOWNLOAD HOST ▸</span>
                  </motion.a>
                </div>

                <Link
                  href="/docs"
                  className="chamfer-btn rein-frame-accent block w-full p-0.5 transition sm:inline-block sm:w-auto"
                >
                  <span className="chamfer-btn-inner rein-surface-alt rein-text inline-flex w-full items-center justify-center gap-2 px-5 py-2.5 font-mono text-xs font-bold tracking-wide uppercase transition sm:w-auto">
                    <BookOpen className="rein-accent-text h-4 w-4" />
                    <span>SETUP DOCS</span>
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right Interactive Connection Walkthrough Box */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
            className="chamfer-box rein-frame-accent p-0.5 shadow-lg lg:col-span-5"
          >
            <div className="chamfer-box-inner rein-surface-alt flex h-full flex-col justify-between p-5 sm:p-6">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rein-pink-text inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase">
                    <Wifi className="h-3.5 w-3.5" />
                    HOW IT CONNECTS
                  </span>

                  <div className="rein-surface rein-divider inline-flex border p-0.5 font-mono text-xs font-bold">
                    {HERO_PREVIEWS.map((mode, idx) => {
                      const isActive = idx === heroMode;
                      return (
                        <button
                          key={mode.id}
                          type="button"
                          onClick={() => setHeroMode(idx)}
                          className={`cursor-pointer px-2.5 py-0.5 transition ${
                            isActive ? "rein-accent-bg" : "rein-muted hover:opacity-100"
                          }`}
                        >
                          {mode.tab}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <TiltFrame>
                  <div className="rein-divider overflow-hidden border bg-zinc-950 shadow-lg">
                    <AnimatePresence initial={false} mode="wait">
                      <motion.img
                        key={currentHeroPreview.id}
                        src={currentHeroPreview.image}
                        alt={currentHeroPreview.alt}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.18 }}
                        className="aspect-video h-auto w-full object-cover"
                      />
                    </AnimatePresence>
                  </div>
                </TiltFrame>

                <p className="rein-text mt-3 text-xs leading-relaxed font-medium">
                  {currentHeroPreview.summary}
                </p>
              </div>

              <div className="rein-divider mt-3 divide-y font-mono text-xs">
                {currentHeroPreview.rows.map((row, idx) => (
                  <div key={row.label} className="flex justify-between gap-2 py-2">
                    <span
                      className={`shrink-0 font-bold ${
                        idx === 0
                          ? "rein-pink-text"
                          : idx === 1
                            ? "rein-accent-text"
                            : "rein-tertiary-text"
                      }`}
                    >
                      {row.label}
                    </span>
                    <span className="rein-text truncate font-semibold">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
          </section>
        </div>

        {/* Highlighted Download Dock */}
        <section id="downloads" className="chamfer-box rein-frame-accent p-0.5 shadow-xl">
          <div className="chamfer-box-inner rein-surface p-6 sm:p-10">
            <div className="rein-divider mb-8 flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-center">
              <div>
                <div className="rein-pink-text mb-1.5 inline-flex items-center gap-2 font-mono text-xs font-bold">
                  <Download className="h-3.5 w-3.5" />
                  <span>GET REIN HOST • FREE &amp; OPEN SOURCE</span>
                </div>
                <h2 className="font-display rein-text text-2xl font-bold tracking-wide uppercase sm:text-3xl">
                  Download Rein for Your PC {release?.version ? `(${release.version})` : ""}
                </h2>
              </div>
              <a
                href={release?.releaseUrl ?? RELEASES_PAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="rein-surface-alt rein-text rein-divider inline-flex items-center gap-1.5 self-start border px-3.5 py-2 font-mono text-xs font-bold transition sm:self-auto"
              >
                <span>ALL RELEASES</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* App stores (recommended: automatic updates) */}
            <p className="rein-pink-text mb-3 font-mono text-xs font-bold tracking-wider uppercase">
              App stores • recommended
            </p>
            <div className={`mb-8 flex flex-col gap-5 sm:grid sm:grid-cols-2`}>
              {(hostOS === "linux"
                ? (["flathub", "msstore"] as const)
                : (["msstore", "flathub"] as const)
              ).map((id, index) =>
                id === "msstore" ? (
                  <StoreCard
                    key={id}
                    store="Microsoft Store"
                    platform="Windows 10 / 11"
                    href={MICROSOFT_STORE_URL}
                    command={WINGET_COMMAND}
                    commandLabel="Or install with winget"
                    recommended={index === 0}
                  />
                ) : (
                  <StoreCard
                    key={id}
                    store="Flathub"
                    platform="Linux (Flatpak)"
                    href={FLATHUB_URL}
                    command={FLATPAK_COMMAND}
                    commandLabel="Or install with flatpak"
                    recommended={index === 0}
                  />
                ),
              )}
            </div>

            <p className="rein-muted mb-3 font-mono text-xs font-bold tracking-wider uppercase">
              Direct download • GitHub releases
            </p>
            {loading ? (
              <div className="chamfer-box rein-frame p-0.5">
                <div className="chamfer-box-inner rein-surface-alt rein-muted p-5 font-mono text-xs">
                  FETCHING LATEST GITHUB RELEASE ASSETS...
                </div>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-3">
                <motion.a
                  href={
                    release?.windowsInstaller?.browser_download_url ??
                    release?.releaseUrl ??
                    RELEASES_PAGE_URL
                  }
                  whileHover={{ y: -4 }}
                  whileTap={{ y: 1 }}
                  className="chamfer-box rein-frame-accent block p-0.5 transition"
                >
                  <div className="chamfer-box-inner rein-surface-alt flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display rein-text inline-flex items-center gap-2 text-lg font-bold">
                          <Monitor className="rein-pink-text h-5 w-5" />
                          WINDOWS
                        </span>
                        <span className="rein-surface rein-pink-text rein-divider border px-2 py-0.5 font-mono text-xs font-bold">
                          .EXE
                        </span>
                      </div>
                      <p className="rein-muted mt-1.5 text-xs">Windows 10 / 11 Installer</p>
                    </div>
                    <div className="rein-divider mt-5 flex items-center justify-between border-t pt-3 font-mono text-xs">
                      <span className="rein-muted font-bold">
                        {release?.windowsInstaller
                          ? formatBytes(release.windowsInstaller.size)
                          : "INSTALLER"}
                      </span>
                      <span className="chamfer-btn rein-pink-bg inline-flex items-center gap-1.5 px-3.5 py-2 font-bold">
                        <Download className="h-3.5 w-3.5" />
                        DOWNLOAD
                      </span>
                    </div>
                  </div>
                </motion.a>

                <motion.a
                  href={
                    release?.linuxAppImage?.browser_download_url ??
                    release?.releaseUrl ??
                    RELEASES_PAGE_URL
                  }
                  whileHover={{ y: -4 }}
                  whileTap={{ y: 1 }}
                  className="chamfer-box rein-frame block p-0.5 transition"
                >
                  <div className="chamfer-box-inner rein-surface-alt flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display rein-text inline-flex items-center gap-2 text-lg font-bold">
                          <Terminal className="rein-accent-text h-5 w-5" />
                          LINUX
                        </span>
                        <span className="rein-surface rein-accent-text rein-divider border px-2 py-0.5 font-mono text-xs font-bold">
                          .APPIMAGE
                        </span>
                      </div>
                      <p className="rein-muted mt-1.5 text-xs">Portable for any distro</p>
                    </div>
                    <div className="rein-divider mt-5 flex items-center justify-between border-t pt-3 font-mono text-xs">
                      <span className="rein-muted font-bold">
                        {release?.linuxAppImage
                          ? formatBytes(release.linuxAppImage.size)
                          : "PORTABLE"}
                      </span>
                      <span className="chamfer-btn rein-accent-bg inline-flex items-center gap-1.5 px-3.5 py-2 font-bold">
                        <Download className="h-3.5 w-3.5" />
                        DOWNLOAD
                      </span>
                    </div>
                  </div>
                </motion.a>

                <div className="chamfer-box rein-frame block p-0.5">
                  <div className="chamfer-box-inner rein-surface-alt flex h-full flex-col justify-between p-5">
                    <div>
                      <span className="font-display rein-text inline-flex items-center gap-2 text-lg font-bold">
                        <Wrench className="rein-pink-text h-5 w-5" />
                        BEFORE YOU INSTALL
                      </span>
                      <ul className="rein-muted mt-3 space-y-1.5 text-xs leading-relaxed">
                        <li>
                          • Install <strong className="rein-text">GStreamer 1.0</strong> on the host
                          PC
                        </li>
                        <li>
                          • Windows gamepad: install{" "}
                          <a
                            href="https://github.com/nefarius/ViGEmBus/releases"
                            target="_blank"
                            rel="noreferrer"
                            className="rein-pink-text font-semibold underline"
                          >
                            ViGEmBus driver
                          </a>
                        </li>
                        <li>
                          • Linux: grant access to{" "}
                          <code className="rein-surface rein-accent-text px-1">/dev/uinput</code>
                        </li>
                        <li>
                          • Open <strong className="rein-text">3000/TCP</strong> and{" "}
                          <strong className="rein-text">4000–4050/UDP</strong>
                        </li>
                      </ul>
                    </div>
                    <Link
                      href="/docs"
                      className="rein-accent-text mt-4 inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase hover:underline"
                    >
                      FULL SETUP GUIDE →
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Gaming Stats & Architecture Highlights */}
        <section className="grid gap-6 sm:grid-cols-3">
          <motion.div
            whileHover={{ y: -4 }}
            className="chamfer-box rein-frame p-0.5 transition-colors"
          >
            <SpotlightCard className="chamfer-box-inner rein-surface group h-full p-6">
              <div className="mb-3 flex items-center justify-between">
                <div className="rein-surface-alt rein-divider rein-accent-text inline-flex border p-2.5 transition-transform duration-300 group-hover:scale-110">
                  <Wifi className="h-5 w-5" />
                </div>
                <span className="font-display rein-pink-text text-2xl font-bold">
                  <CountUp target={100} suffix="%" />
                </span>
              </div>
              <h2 className="font-display rein-text text-lg font-bold uppercase">
                Local Wi-Fi LAN
              </h2>
              <p className="rein-muted mt-1.5 text-sm">
                Streams directly between your PC and your devices on the local network — no cloud
                relay or account required.
              </p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="chamfer-box rein-frame p-0.5 transition-colors"
          >
            <SpotlightCard className="chamfer-box-inner rein-surface group h-full p-6">
              <div className="mb-3 flex items-center justify-between">
                <div className="rein-surface-alt rein-divider rein-pink-text inline-flex border p-2.5 transition-transform duration-300 group-hover:scale-110">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="font-display rein-accent-text text-2xl font-bold">
                  <CountUp target={120} suffix=" FPS" />
                </span>
              </div>
              <h2 className="font-display rein-text text-lg font-bold uppercase">
                Low-Latency Streaming
              </h2>
              <p className="rein-muted mt-1.5 text-sm">
                GStreamer H.264 and WebRTC, with Performance, Balanced, or Quality presets and up to
                120 FPS (or unlimited).
              </p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="chamfer-box rein-frame p-0.5 transition-colors"
          >
            <SpotlightCard className="chamfer-box-inner rein-surface group h-full p-6">
              <div className="mb-3 flex items-center justify-between">
                <div className="rein-surface-alt rein-divider rein-tertiary-text inline-flex border p-2.5 transition-transform duration-300 group-hover:scale-110">
                  <Lock className="h-5 w-5" />
                </div>
                <span className="font-display rein-tertiary-text text-2xl font-bold">
                  <CountUp target={0} suffix=" APPS" />
                </span>
              </div>
              <h2 className="font-display rein-text text-lg font-bold uppercase">
                QR Token Security
              </h2>
              <p className="rein-muted mt-1.5 text-sm">
                Devices pair by scanning the QR code on the host&apos;s Settings page, which carries
                an access token.
              </p>
            </SpotlightCard>
          </motion.div>
        </section>

        {/* Demo Video Section */}
        <section id="demo" className="chamfer-box rein-frame p-0.5">
          <div className="chamfer-box-inner rein-surface p-6 sm:p-10">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="rein-pink-text font-mono text-xs font-bold tracking-widest uppercase">
                  VIDEO WALKTHROUGH
                </span>
                <h2 className="font-display rein-text mt-1 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                  See Rein in Action
                </h2>
              </div>
              <p className="rein-muted font-mono text-xs font-semibold">
                QR PAIRING • GAMEPAD • SCREEN MIRROR
              </p>
            </div>

            {DEMO_VIDEO_SRC ? (
              DEMO_IS_EMBED ? (
                <div className="rein-divider rein-surface-alt overflow-hidden border-2">
                  <iframe
                    src={DEMO_VIDEO_SRC}
                    title="Rein demo video"
                    className="aspect-video w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <DemoVideoPlayer
                  src={DEMO_VIDEO_SRC}
                  poster={`${BASE_PATH}/marketing/rein/overview.webp`}
                />
              )
            ) : (
              <div className="rein-divider rein-surface-alt overflow-hidden border-2">
                <div className="rein-text flex aspect-video w-full flex-col items-center justify-center p-6 text-center">
                  <div className="chamfer-btn rein-pink-bg mb-3 flex h-14 w-14 items-center justify-center">
                    <Play className="ml-0.5 h-6 w-6" />
                  </div>
                  <h3 className="font-display text-lg font-bold uppercase">Demo Video Coming Soon</h3>
                  <p className="rein-muted mt-1 max-w-md text-xs">
                    A walkthrough of pairing, trackpad, gamepad, and screen mirroring will be
                    available here shortly.
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Interactive Feature Showcase */}
        <section id="features" className="chamfer-box rein-frame p-0.5">
          <div className="chamfer-box-inner rein-surface p-6 sm:p-10">
            <div className="rein-divider flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-end">
              <div>
                <span className="rein-pink-text font-mono text-xs font-bold tracking-widest uppercase">
                  CORE CAPABILITIES
                </span>
                <h2 className="font-display rein-text mt-1.5 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                  Everything you need to play &amp; control
                </h2>
                <p className="rein-muted mt-2 max-w-2xl text-sm leading-relaxed">
                  One host app on Windows or Linux gives your phone a virtual gamepad, trackpad,
                  keyboard, screen mirror, clipboard sync, and local file sharing.
                </p>
              </div>
              <div className="rein-surface-alt rein-divider rein-accent-text shrink-0 border px-3.5 py-2 font-mono text-xs font-bold">
                4 MODES • ZERO PHONE APP
              </div>
            </div>

            <div className="mt-8 grid items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-5">
                {SHOWCASE_FEATURES.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeFeature;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveFeature(idx)}
                      className="rein-surface-alt rein-divider relative w-full cursor-pointer border p-4 text-left transition-colors"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="feature-active-bg"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="rein-surface absolute inset-0 border-2"
                          style={{ borderColor: "var(--rein-pink)" }}
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="feature-active-bar"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="rein-pink-bg absolute top-0 bottom-0 left-0 w-1"
                        />
                      )}
                      <div className="relative z-10 flex items-start gap-3.5">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center font-mono text-xs font-bold transition-colors ${
                            isActive ? "rein-pink-bg" : "rein-surface rein-muted"
                          }`}
                        >
                          {item.number}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? "rein-pink-text" : "rein-muted"
                              }`}
                            />
                            <h3 className="rein-text text-sm font-bold">{item.title}</h3>
                          </div>
                          <p className="rein-muted mt-1.5 text-xs leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="min-w-0 lg:col-span-7">
                <TiltFrame>
                  <div className="rein-divider overflow-hidden border-2 bg-zinc-950 shadow-lg">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentShowcase.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22 }}
                      >
                        <div className="relative aspect-video w-full overflow-hidden bg-zinc-950">
                          <img
                            src={currentShowcase.image}
                            alt={currentShowcase.alt}
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                          <span className="rein-pink-bg absolute top-3 left-3 px-2.5 py-1 font-mono text-xs font-bold uppercase shadow">
                            MODE {currentShowcase.number}
                          </span>
                        </div>
                        <div className="rein-surface-alt rein-divider rein-text space-y-3 border-t px-5 py-4">
                          <div className="flex items-center justify-between gap-4">
                            <div className="flex min-w-0 items-center gap-3">
                              <img
                                src={currentShowcase.diagram}
                                alt=""
                                decoding="async"
                                className="rein-divider hidden h-11 w-14 shrink-0 border object-cover sm:block"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-bold">{currentShowcase.title}</p>
                                <p className="rein-muted truncate text-xs">
                                  {currentShowcase.subtitle}
                                </p>
                              </div>
                            </div>
                            <span className="rein-accent-bg shrink-0 px-2.5 py-0.5 font-mono text-xs font-bold">
                              {currentShowcase.number} / 04
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {currentShowcase.highlights.map((tag) => (
                              <span
                                key={tag}
                                className="rein-surface rein-divider rein-accent-text border px-2.5 py-1 font-mono text-xs font-semibold"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </TiltFrame>
              </div>
            </div>

            {/* Supported Input Modes */}
            <div className="rein-divider mt-10 border-t pt-8">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display rein-text text-lg font-bold tracking-tight uppercase">
                  Supported Input Modes
                </h3>
                <span className="rein-muted font-mono text-xs">
                  Click any mode to inspect
                </span>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {INPUT_MODES.map((mode, idx) => {
                  const isModeActive = activeFeature === mode.featureIndex;
                  return (
                    <button
                      key={mode.title}
                      type="button"
                      onClick={() => setActiveFeature(mode.featureIndex)}
                      className={`chamfer-box group cursor-pointer p-0.5 text-left transition hover:-translate-y-1 ${
                        isModeActive ? "rein-frame-accent" : "rein-frame"
                      }`}
                    >
                      <div className="chamfer-box-inner rein-surface-alt flex h-full flex-col justify-between p-4">
                        <div>
                          <div className="mb-3 flex items-center justify-between font-mono text-xs font-bold">
                            <span
                              className={`px-2 py-0.5 ${
                                isModeActive
                                  ? "rein-pink-bg"
                                  : "rein-surface rein-muted rein-divider border"
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <span className={isModeActive ? "rein-pink-text" : "rein-muted"}>
                              {isModeActive ? "ACTIVE" : "PREVIEW →"}
                            </span>
                          </div>

                          <div className="rein-surface rein-divider overflow-hidden border p-2.5">
                            <div className="aspect-4/3 w-full overflow-hidden rounded-lg">
                              <img
                                src={mode.image}
                                alt={mode.title}
                                loading="lazy"
                                className="h-full w-full scale-105 object-cover transition-transform duration-300 group-hover:scale-110"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="mt-3.5">
                          <p className="font-display rein-text text-sm font-bold uppercase">
                            {mode.title}
                          </p>
                          <p className="rein-muted mt-1 text-xs leading-relaxed">
                            {mode.caption}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section id="stack" className="chamfer-box rein-frame p-0.5">
          <div className="chamfer-box-inner rein-surface p-6 sm:p-10">
            <div className="mb-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <div>
                <span className="rein-pink-text font-mono text-xs font-bold tracking-widest uppercase">
                  ARCHITECTURE
                </span>
                <h2 className="font-display rein-text mt-1 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                  Built on Proven Open-Source Tech
                </h2>
              </div>
              <div className="rein-surface-alt rein-divider rein-text inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs font-bold">
                <span>CAPTURE</span>
                <span className="rein-pink-text">→</span>
                <span>WEBRTC</span>
                <span className="rein-pink-text">→</span>
                <span>BROWSER</span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TECH_STACK.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.25, delay: index * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="chamfer-box rein-frame p-0.5 transition-colors"
                >
                  <SpotlightCard className="chamfer-box-inner rein-surface-alt group h-full p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="rein-surface rein-divider rein-accent-text inline-flex border p-2 transition-transform duration-300 group-hover:scale-110">
                        <Layers className="h-4 w-4" />
                      </div>
                      <span className="rein-muted font-mono text-xs font-bold">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-display rein-text text-base font-bold">{tech.name}</h3>
                    <p className="rein-pink-text mt-0.5 font-mono text-xs font-bold">
                      {tech.role}
                    </p>
                    <p className="rein-muted mt-2 text-xs leading-relaxed">{tech.detail}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Setup Guide */}
        <section id="install" className="chamfer-box rein-frame p-0.5">
          <div className="chamfer-box-inner rein-surface">
            <div className="rein-divider flex flex-col justify-between gap-4 border-b-2 p-6 sm:flex-row sm:items-center sm:px-8">
              <div>
                <h2 className="font-display rein-text text-2xl font-bold uppercase sm:text-3xl">
                  Quick Installation Guide
                </h2>
                <p className="rein-muted mt-1 text-sm">
                  3 steps to get Rein running on a Windows or Linux host.
                </p>
              </div>
              <div className="rein-surface-alt rein-divider inline-flex self-start border-2 p-1 font-mono text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setSetupTab("windows")}
                  className={`cursor-pointer px-3.5 py-1.5 transition ${
                    setupTab === "windows"
                      ? "rein-pink-bg"
                      : "rein-text"
                  }`}
                >
                  WINDOWS
                </button>
                <button
                  type="button"
                  onClick={() => setSetupTab("linux")}
                  className={`cursor-pointer px-3.5 py-1.5 transition ${
                    setupTab === "linux"
                      ? "rein-pink-bg"
                      : "rein-text"
                  }`}
                >
                  LINUX
                </button>
              </div>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <div className="rein-surface-alt rein-divider flex gap-4 border-2 p-4 shadow-sm">
                <span className="rein-accent-bg flex h-8 w-8 shrink-0 items-center justify-center font-mono text-sm font-bold">
                  01
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="rein-text font-bold">Install GStreamer (One-Time Setup)</h3>
                  <p className="rein-muted mt-1 mb-3 text-xs">
                    Required on the host PC for low-latency screen and audio capture.
                  </p>
                  <AnimatePresence mode="wait">
                    {setupTab === "windows" ? (
                      <motion.div
                        key="windows"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-2"
                      >
                        <p className="rein-muted text-xs">
                          Download the <strong className="rein-text">MSVC 64-bit</strong> runtime
                          and development installers from{" "}
                          <a
                            href="https://gstreamer.freedesktop.org/download/"
                            target="_blank"
                            rel="noreferrer"
                            className="rein-pink-text font-semibold underline"
                          >
                            gstreamer.freedesktop.org
                          </a>
                          , choose the <strong className="rein-text">Complete</strong> install type,
                          and add the GStreamer{" "}
                          <code className="rein-surface rein-accent-text px-1">bin</code> folder to
                          your PATH:
                        </p>
                        <CopyCodeBlock
                          label="GStreamer PATH (Windows)"
                          command="C:\gstreamer\1.0\msvc_x86_64\bin"
                          showPrompt={false}
                        />
                        <CopyCodeBlock label="Verify" command="gst-launch-1.0 --version" />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="linux"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="space-y-2"
                      >
                        <CopyCodeBlock
                          label="Ubuntu / Debian"
                          command={"sudo apt-get install -y \\\n  gstreamer1.0-tools \\\n  gstreamer1.0-plugins-base \\\n  gstreamer1.0-plugins-good \\\n  gstreamer1.0-plugins-bad \\\n  gstreamer1.0-plugins-ugly \\\n  gstreamer1.0-libav"}
                        />
                        <p className="rein-muted text-xs">
                          Arch, Fedora, and NixOS commands are in the{" "}
                          <Link href="/docs#prerequisites" className="rein-accent-text font-semibold underline">
                            setup docs
                          </Link>
                          .
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="rein-surface-alt rein-divider flex gap-4 border-2 p-4 shadow-sm">
                <span className="rein-accent-bg flex h-8 w-8 shrink-0 items-center justify-center font-mono text-sm font-bold">
                  02
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="rein-text font-bold">Download &amp; Launch Rein</h3>
                  <p className="rein-muted mt-1 mb-3 text-xs">
                    {setupTab === "windows"
                      ? "Run the .exe installer and allow Rein through Windows Firewall on private networks. For the virtual gamepad, also install the ViGEmBus driver."
                      : "Make the .AppImage executable and run it. Give your user access to /dev/uinput for mouse, keyboard, and gamepad input."}
                  </p>
                  {setupTab === "linux" && (
                    <div className="mb-3">
                      <CopyCodeBlock
                        label="Run AppImage"
                        command="chmod +x Rein-*.AppImage && ./Rein-*.AppImage"
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={tabDownloadHref}
                      className="chamfer-btn rein-pink-bg inline-flex items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase transition"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {setupTab === "windows"
                          ? "DOWNLOAD WINDOWS (.EXE)"
                          : "DOWNLOAD LINUX (.APPIMAGE)"}
                      </span>
                    </a>
                    <Link
                      href="/docs"
                      className="rein-surface rein-divider rein-text inline-flex items-center gap-1.5 border px-4 py-2 font-mono text-xs font-bold uppercase transition"
                    >
                      <BookOpen className="rein-accent-text h-3.5 w-3.5" />
                      <span>FULL SETUP DOCS</span>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="rein-surface-alt rein-divider flex gap-4 border-2 p-4 shadow-sm">
                <span className="rein-accent-bg flex h-8 w-8 shrink-0 items-center justify-center font-mono text-sm font-bold">
                  03
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="rein-text flex items-center gap-2 font-bold">
                    Scan the QR Code &amp; Connect
                    <QrCode className="rein-pink-text h-4 w-4" />
                  </h3>
                  <p className="rein-muted mt-1 mb-3 text-xs">
                    Make sure 3000/TCP and 4000–4050/UDP are open on the host. Open Rein&apos;s
                    Settings page on the PC, scan the QR code from a device on the same network,
                    then switch to Trackpad or Gamepad.
                  </p>
                  <CopyCodeBlock
                    label="Host Settings URL"
                    command="http://localhost:3000/settings"
                    showPrompt={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="chamfer-box rein-frame p-0.5">
          <div className="chamfer-box-inner rein-surface p-6 sm:p-10">
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="rein-pink-text font-mono text-xs font-bold tracking-widest uppercase">
                  FAQ
                </span>
                <h2 className="font-display rein-text mt-1 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                  Frequently Asked Questions
                </h2>
              </div>
              <Link
                href="/docs"
                className="rein-accent-text font-mono text-xs font-bold hover:underline"
              >
                READ FULL DOCS →
              </Link>
            </div>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className={`border-2 shadow-sm transition-colors ${
                      isOpen ? "rein-surface-alt" : "rein-surface rein-divider"
                    }`}
                    style={isOpen ? { borderColor: "var(--rein-pink)" } : undefined}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left"
                    >
                      <span className="rein-text flex items-center gap-3 font-bold">
                        <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-base">{item.question}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rein-pink-text rotate-180" : "rein-muted"
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="rein-divider rein-muted border-t px-4 pt-3 pb-4 text-xs leading-relaxed sm:text-sm">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* AOSSIE Umbrella & Community Contact Section */}
        <section className="chamfer-box rein-frame-accent p-0.5">
          <div className="chamfer-box-inner rein-surface grid lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-7">
              <div className="rein-surface-alt rein-divider rein-text mb-4 inline-flex items-center gap-2.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold">
                <img
                  src={`${BASE_PATH}/aossie-logo.png`}
                  alt="AOSSIE Logo"
                  className="h-5 w-5 object-contain"
                />
                <span>OPEN SOURCE UNDER AOSSIE</span>
              </div>

              <h2 className="font-display rein-text text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                Join the Rein &amp; AOSSIE Community
              </h2>

              <p className="rein-muted mt-3 text-sm leading-relaxed sm:text-base">
                Rein is built under AOSSIE (Australian Open Source Software Innovation and
                Education), alongside projects like Resonate and PictoPy. Star the repo, join
                Discord for help, or open an issue on GitHub.
              </p>

              {repoStats && (
                <div className="rein-text mt-5 flex flex-wrap items-center gap-3 font-mono text-xs font-bold">
                  <span className="rein-surface-alt rein-divider inline-flex items-center gap-1.5 border px-3 py-1.5">
                    <Star className="rein-pink-text h-3.5 w-3.5" />
                    <span>{repoStats.stars} STARS</span>
                  </span>
                  <span className="rein-surface-alt rein-divider inline-flex items-center gap-1.5 border px-3 py-1.5">
                    <GitFork className="rein-accent-text h-3.5 w-3.5" />
                    <span>{repoStats.forks} FORKS</span>
                  </span>
                </div>
              )}
            </div>

            <div className="rein-surface-alt rein-divider flex flex-col justify-center gap-2.5 border-t-2 p-6 font-mono text-xs font-bold sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l-2">
              <motion.a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="rein-pink-bg flex items-center justify-between px-4 py-3 uppercase shadow-sm transition hover:shadow-md"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4" />
                  <span>STAR ON GITHUB</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>

              <motion.a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="rein-surface rein-divider rein-text flex items-center justify-between border-2 px-4 py-3 uppercase shadow-sm transition hover:shadow-md"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="rein-accent-text h-4 w-4" />
                  <span>JOIN AOSSIE DISCORD</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>

              <motion.a
                href={`${REPO_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="rein-surface rein-divider rein-text flex items-center justify-between border-2 px-4 py-3 uppercase shadow-sm transition hover:shadow-md"
              >
                <span className="inline-flex items-center gap-2">
                  <Monitor className="rein-accent-text h-4 w-4" />
                  <span>REPORT A BUG</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>

              <motion.a
                href={AOSSIE_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="rein-surface rein-divider rein-text flex items-center justify-between border-2 px-4 py-3 uppercase shadow-sm transition hover:shadow-md"
              >
                <span>EXPLORE AOSSIE.ORG</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
