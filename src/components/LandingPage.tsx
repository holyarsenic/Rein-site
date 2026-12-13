"use client";

import {
  BookOpen,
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
  Package,
  Play,
  QrCode,
  Star,
  Terminal,
  Wifi,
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
import FlipWords from "@/components/ui/FlipWords";
import SpotlightCard from "@/components/ui/SpotlightCard";
import TiltFrame from "@/components/ui/TiltFrame";
import {
  AOSSIE_URL,
  detectHostOS,
  DISCORD_URL,
  fetchLatestRelease,
  fetchRepoStats,
  formatBytes,
  RELEASES_PAGE_URL,
  REPO_URL,
  type HostOS,
  type LatestReleaseInfo,
  type RepoStats,
} from "@/lib/releases";

const SHOWCASE_FEATURES = [
  {
    id: "gamepad",
    number: "01",
    icon: Gamepad2,
    title: "Customisable Virtual Gamepad",
    subtitle: "Xbox-style controller on any phone",
    description:
      "Play PC games from your couch or bed with dual analog sticks, D-pad, triggers (LT/RT, LB/RB), and customisable button layouts.",
    image: "./marketing/3.png",
    alt: "Rein virtual Xbox-style gamepad running a PC game on mobile",
  },
  {
    id: "browser",
    number: "02",
    icon: Globe,
    title: "Runs Straight in Your Browser",
    subtitle: "No Play Store or App Store download",
    description:
      "Just scan the QR code shown on your PC and Rein opens instantly in Chrome or Safari. Connect in seconds with token-protected local pairing.",
    image: "./marketing/4.png",
    alt: "Rein desktop settings and QR code for instant browser connection",
  },
  {
    id: "touchpad",
    number: "03",
    icon: MousePointer2,
    title: "Direct Touch & Trackpad Gestures",
    subtitle: "Precision cursor control + screen mirror",
    description:
      "Switch between direct touch-to-screen mapping and full multi-finger trackpad gestures including two-finger scroll, right-click, drag, and zoom.",
    image: "./marketing/2.png",
    alt: "Rein touchpad and direct touch screen mirroring on mobile",
  },
  {
    id: "keyboard",
    number: "04",
    icon: Keyboard,
    title: "Virtual & Glide Keyboard",
    subtitle: "Type from your phone at 6ms latency",
    description:
      "Use your favourite mobile keyboard with glide typing and modifier holds (Ctrl, Alt, Shift) — or keep using a physical keyboard plugged into your PC.",
    image: "./marketing/1.png",
    alt: "Rein mobile keyboard typing onto a desktop monitor",
  },
];

const TECH_STACK = [
  {
    name: "GStreamer",
    role: "H.264 Video & Opus Audio",
    detail: "Hardware-friendly low-latency desktop and game audio streaming.",
  },
  {
    name: "WebRTC",
    role: "Peer-to-Peer LAN Transport",
    detail: "Sub-frame local network delivery straight to mobile browsers.",
  },
  {
    name: "Electron + React",
    role: "Cross-Platform Host & Client",
    detail: "Runs natively on Windows and Linux with a responsive browser UI.",
  },
  {
    name: "Native Drivers",
    role: "ViGEmBus & uinput",
    detail: "OS-level virtual Xbox gamepad, mouse, and keyboard events.",
  },
];

const FAQS = [
  {
    question: "Do I need to install an app on my phone?",
    answer:
      "No. Rein runs directly in Chrome, Safari, or any modern mobile browser. Just scan the QR code shown on your PC.",
  },
  {
    question: "Why do I need GStreamer on my host PC?",
    answer:
      "Rein uses GStreamer to capture your desktop and game audio with ultra-low latency before streaming it to your phone over WebRTC.",
  },
  {
    question: "Does Rein work with PC controller games?",
    answer:
      "Yes. Rein includes an Xbox-style virtual gamepad with dual analog sticks, triggers, and D-pad powered by ViGEmBus on Windows and uinput on Linux.",
  },
  {
    question: "Is my connection private and local?",
    answer:
      "Everything stays 100% on your local Wi-Fi network with no cloud relay or external account, and every session requires a QR pairing token.",
  },
  {
    question: "What if my phone cannot open the QR code link?",
    answer:
      "Make sure both devices are on the same Wi-Fi network (not an isolated guest network) and allow Rein or port 3000 through your PC firewall.",
  },
];

export default function LandingPage() {
  const [hostOS, setHostOS] = useState<HostOS>("unknown");
  const [release, setRelease] = useState<LatestReleaseInfo | null>(null);
  const [repoStats, setRepoStats] = useState<RepoStats | null>(null);
  const [loading, setLoading] = useState(true);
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

  const primaryAsset =
    hostOS === "linux"
      ? release?.linuxAppImage ?? release?.linuxDeb ?? null
      : release?.windowsInstaller ?? null;

  const primaryHref = primaryAsset?.browser_download_url ?? release?.releaseUrl ?? RELEASES_PAGE_URL;

  const tabDownloadHref =
    setupTab === "windows"
      ? release?.windowsInstaller?.browser_download_url ?? release?.releaseUrl ?? RELEASES_PAGE_URL
      : release?.linuxAppImage?.browser_download_url ??
        release?.linuxDeb?.browser_download_url ??
        release?.releaseUrl ??
        RELEASES_PAGE_URL;

  const currentShowcase = SHOWCASE_FEATURES[activeFeature];

  return (
    <div className="gaming-grid-bg relative flex min-h-screen flex-col overflow-x-clip text-zinc-900">
      <ScrollProgress />
      <Navbar version={release?.version} stars={repoStats?.stars} downloadHref={primaryHref} />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-4 pt-8 pb-10 sm:px-6 mt-5">
        <div className="space-y-4">
          <p className="font-mono text-xs font-bold tracking-wider text-zinc-600 uppercase">
            WIRELESS PC GAMEPAD, TRACKPAD &amp; SCREEN MIRROR • ZERO PHONE APP
          </p>

          {/* PadParty-Style 2-Box Chamfered Hero */}
          <section className="grid gap-6 lg:grid-cols-12">
          {/* Left Featured Box */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="chamfer-box bg-violet-600 p-0.5 shadow-lg shadow-violet-950/10 lg:col-span-7"
          >
            <div className="chamfer-box-inner relative flex h-full flex-col justify-between overflow-hidden bg-white p-6 sm:p-8">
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
                    className="w-3 origin-bottom bg-purple-950"
                  />
                ))}
              </div>

              <div className="relative z-10">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-purple-200 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center border border-violet-300 bg-black p-2">
                      <img src="./app_icon/Icon.svg" alt="" className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-bold tracking-wider text-violet-700">
                      WIRELESS PC HOST
                    </span>
                  </div>
                  <motion.a
                    href="https://aossie.org"
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -1 }}
                    whileTap={{ y: 1 }}
                    className="inline-flex items-center gap-2 border border-violet-700 bg-cyan-700 px-3 py-1.5 font-mono text-xs font-bold text-white shadow-sm transition hover:bg-violet-700"
                  >
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-white p-0.5">
                      <img
                        src="./aossie-logo.png"
                        alt="AOSSIE"
                        className="h-4 w-4 object-contain"
                      />
                    </span>
                    <span>AOSSIE OPEN SOURCE</span>
                  </motion.a>
                </div>

                <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-zinc-950 uppercase sm:text-5xl">
                  REIN{" "}
                  <span className="block text-violet-600">
                    <FlipWords
                      words={[
                        "WIRELESS GAMEPAD",
                        "60FPS SCREEN MIRROR",
                        "POCKET TRACKPAD",
                        "REMOTE KEYBOARD",
                      ]}
                    />
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                  Play PC games, control your desktop, and stream low-latency video and audio over
                  local Wi-Fi. Scan the QR code and play directly in any mobile browser.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2.5 font-mono text-xs sm:grid-cols-4">
                  <div className="border border-zinc-200 bg-purple-50 px-3 py-2">
                    <p className="font-bold text-violet-700">WIN / LINUX</p>
                    <p className="text-zinc-600">Host App</p>
                  </div>
                  <div className="border border-zinc-200 bg-purple-50 px-3 py-2">
                    <p className="font-bold text-violet-700">60 FPS</p>
                    <p className="text-zinc-600">H.264 Stream</p>
                  </div>
                  <div className="border border-zinc-200 bg-purple-50 px-3 py-2">
                    <p className="font-bold text-violet-700">~6 MS</p>
                    <p className="text-zinc-600">LAN Input</p>
                  </div>
                  <div className="border border-zinc-200 bg-purple-50 px-3 py-2">
                    <p className="font-bold text-violet-700">0 APPS</p>
                    <p className="text-zinc-600">Browser Only</p>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3">
                <motion.a
                  href="#downloads"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 1 }}
                  className="chamfer-btn inline-flex items-center gap-2 bg-violet-600 px-6 py-3 font-mono text-xs font-bold tracking-wide text-white uppercase transition hover:bg-violet-700"
                >
                  <Download className="h-4 w-4" />
                  <span>DOWNLOAD HOST ▸</span>
                </motion.a>

                <Link
                  href="/docs"
                  className="chamfer-btn inline-block bg-zinc-900 p-0.5 transition hover:bg-violet-700"
                >
                  <span className="chamfer-btn-inner inline-flex items-center gap-2 bg-purple-100 px-5 py-2.5 font-mono text-xs font-bold tracking-wide text-zinc-950 uppercase transition hover:bg-purple-200">
                    <BookOpen className="h-4 w-4 text-violet-700" />
                    <span>SETUP DOCS</span>
                  </span>
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right SYS://REIN_LINK Status + Gamepad Preview Box */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
            className="chamfer-box bg-cyan-600 p-0.5 shadow-lg shadow-cyan-950/10 lg:col-span-5"
          >
            <div className="chamfer-box-inner flex h-full flex-col justify-between bg-cyan-950 p-5 sm:p-6">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-cyan-300 uppercase">
                    QUICK SPECS
                  </span>
                  <span className="bg-white px-2 py-0.5 font-mono text-xs font-bold text-cyan-800">
                    READY
                  </span>
                </div>

                <TiltFrame>
                  <div className="overflow-hidden border border-zinc-200 bg-zinc-950">
                    <img
                      src="./marketing/3.png"
                      alt="Rein virtual Xbox gamepad playing a PC game on a smartphone"
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </TiltFrame>
              </div>

              <div className="mt-4 divide-y divide-zinc-200 font-mono text-xs">
                <div className="flex justify-between py-2">
                  <span className="font-bold text-violet-400">STREAM</span>
                  <span className="font-semibold text-white/90">H.264 + OPUS 60FPS</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-bold text-cyan-400">INPUT</span>
                  <span className="font-semibold text-white/90">GAMEPAD / TOUCH / KEY</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-bold text-amber-400">CLIENT</span>
                  <span className="font-semibold text-white/90">ANY MOBILE BROWSER</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="font-bold text-indigo-400">NETWORK</span>
                  <span className="font-semibold text-white/90">100% LOCAL WI-FI</span>
                </div>
              </div>
            </div>
          </motion.div>
          </section>
        </div>

        {/* Highlighted Download Dock */}
        <section id="downloads" className="chamfer-box bg-violet-600 p-0.5 shadow-xl shadow-violet-950/15">
          <div className="chamfer-box-inner bg-zinc-950 p-6 sm:p-8">
            <div className="mb-6 flex flex-col justify-between gap-3 border-b border-zinc-800 pb-5 sm:flex-row sm:items-center">
              <div>
                <div className="mb-1.5 inline-flex items-center gap-2 font-mono text-xs font-bold text-violet-300">
                  <Download className="h-3.5 w-3.5 text-violet-400" />
                  <span>GET REIN HOST • FREE &amp; OPEN SOURCE</span>
                </div>
                <h2 className="font-display text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl">
                  Download Rein for Your PC {release?.version ? `(${release.version})` : ""}
                </h2>
              </div>
              <a
                href={release?.releaseUrl ?? RELEASES_PAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 self-start border border-zinc-700 bg-zinc-900 px-3.5 py-2 font-mono text-xs font-bold text-purple-200 transition hover:border-violet-400 hover:text-white sm:self-auto"
              >
                <span>ALL RELEASES</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {loading ? (
              <div className="chamfer-box bg-zinc-800 p-0.5">
                <div className="chamfer-box-inner bg-zinc-900 p-5 font-mono text-xs text-zinc-300">
                  FETCHING LATEST GITHUB RELEASE ASSETS...
                </div>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                <motion.a
                  href={
                    release?.windowsInstaller?.browser_download_url ??
                    release?.releaseUrl ??
                    RELEASES_PAGE_URL
                  }
                  whileHover={{ y: -4 }}
                  whileTap={{ y: 1 }}
                  className="chamfer-box block bg-violet-400 p-0.5 transition hover:bg-white"
                >
                  <div className="chamfer-box-inner flex h-full flex-col justify-between bg-white p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display text-lg font-bold text-zinc-950">
                          <Monitor className="h-5 w-5 text-violet-600" />
                          WINDOWS
                        </span>
                        <span className="border border-zinc-300 bg-purple-50 px-2 py-0.5 font-mono text-xs font-bold text-violet-700">
                          .EXE
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-600">Windows 10 / 11 Installer</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-xs">
                      <span className="font-bold text-zinc-700">
                        {release?.windowsInstaller
                          ? formatBytes(release.windowsInstaller.size)
                          : "INSTALLER"}
                      </span>
                      <span className="chamfer-btn inline-flex items-center gap-1.5 bg-violet-600 px-3.5 py-2 font-bold text-white">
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
                  className="chamfer-box block bg-cyan-400 p-0.5 transition hover:bg-white"
                >
                  <div className="chamfer-box-inner flex h-full flex-col justify-between bg-white p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display text-lg font-bold text-zinc-950">
                          <Terminal className="h-5 w-5 text-cyan-700" />
                          LINUX
                        </span>
                        <span className="border border-zinc-300 bg-cyan-50 px-2 py-0.5 font-mono text-xs font-bold text-cyan-800">
                          .APPIMAGE
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-600">Portable for any distro</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-xs">
                      <span className="font-bold text-zinc-700">
                        {release?.linuxAppImage
                          ? formatBytes(release.linuxAppImage.size)
                          : "PORTABLE"}
                      </span>
                      <span className="chamfer-btn inline-flex items-center gap-1.5 bg-zinc-950 px-3.5 py-2 font-bold text-white">
                        <Download className="h-3.5 w-3.5" />
                        DOWNLOAD
                      </span>
                    </div>
                  </div>
                </motion.a>

                <motion.a
                  href={
                    release?.linuxDeb?.browser_download_url ??
                    release?.releaseUrl ??
                    RELEASES_PAGE_URL
                  }
                  whileHover={{ y: -4 }}
                  whileTap={{ y: 1 }}
                  className="chamfer-box block bg-indigo-400 p-0.5 transition hover:bg-white"
                >
                  <div className="chamfer-box-inner flex h-full flex-col justify-between bg-white p-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 font-display text-lg font-bold text-zinc-950">
                          <Package className="h-5 w-5 text-indigo-700" />
                          DEBIAN / UBUNTU
                        </span>
                        <span className="border border-zinc-300 bg-indigo-50 px-2 py-0.5 font-mono text-xs font-bold text-indigo-800">
                          .DEB
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-zinc-600">Native .deb package</p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-xs">
                      <span className="font-bold text-zinc-700">
                        {release?.linuxDeb ? formatBytes(release.linuxDeb.size) : "PACKAGE"}
                      </span>
                      <span className="chamfer-btn inline-flex items-center gap-1.5 bg-zinc-950 px-3.5 py-2 font-bold text-white">
                        <Download className="h-3.5 w-3.5" />
                        DOWNLOAD
                      </span>
                    </div>
                  </div>
                </motion.a>
              </div>
            )}
          </div>
        </section>

        {/* Gaming Stats & Architecture Highlights */}
        <section className="grid gap-5 sm:grid-cols-3">
          <motion.div
            whileHover={{ y: -4 }}
            className="chamfer-box bg-zinc-900 p-0.5 transition-colors hover:bg-violet-600"
          >
            <SpotlightCard className="chamfer-box-inner group h-full bg-white p-6">
              <div className="mb-3 flex items-center justify-between">
                <div className="inline-flex border border-zinc-300 bg-purple-50 p-2.5 text-violet-700 transition-transform duration-300 group-hover:scale-110 group-hover:border-violet-600">
                  <Wifi className="h-5 w-5" />
                </div>
                <span className="font-display text-2xl font-bold text-violet-700">
                  <CountUp target={100} suffix="%" />
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-zinc-950 uppercase">
                Local Wi-Fi LAN
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Streams directly between your PC and phone on your local network — no cloud relay
                or account required.
              </p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="chamfer-box bg-zinc-900 p-0.5 transition-colors hover:bg-violet-600"
          >
            <SpotlightCard className="chamfer-box-inner group h-full bg-white p-6">
              <div className="mb-3 flex items-center justify-between">
                <div className="inline-flex border border-zinc-300 bg-cyan-50 p-2.5 text-cyan-700 transition-transform duration-300 group-hover:scale-110 group-hover:border-cyan-600">
                  <Zap className="h-5 w-5" />
                </div>
                <span className="font-display text-2xl font-bold text-cyan-700">
                  <CountUp target={60} suffix=" FPS" />
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-zinc-950 uppercase">
                Ultra-Low Latency
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Powered by GStreamer H.264 and WebRTC for smooth mirroring and instant gamepad input.
              </p>
            </SpotlightCard>
          </motion.div>

          <motion.div
            whileHover={{ y: -4 }}
            className="chamfer-box bg-zinc-900 p-0.5 transition-colors hover:bg-violet-600"
          >
            <SpotlightCard className="chamfer-box-inner group h-full bg-white p-6">
              <div className="mb-3 flex items-center justify-between">
                <div className="inline-flex border border-zinc-300 bg-indigo-50 p-2.5 text-indigo-700 transition-transform duration-300 group-hover:scale-110 group-hover:border-indigo-600">
                  <Lock className="h-5 w-5" />
                </div>
                <span className="font-display text-2xl font-bold text-indigo-700">
                  <CountUp target={0} suffix=" APPS" />
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-zinc-950 uppercase">
                QR Token Security
              </h2>
              <p className="mt-1.5 text-sm text-zinc-600">
                Every session pairs via QR code and authentication token straight in your mobile
                browser.
              </p>
            </SpotlightCard>
          </motion.div>
        </section>

        {/* Interactive Feature Showcase */}
        <section id="features" className="chamfer-box bg-zinc-900 p-0.5">
          <div className="chamfer-box-inner bg-white p-6 sm:p-10">
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-xs font-bold tracking-widest text-violet-600 uppercase">
                CORE CAPABILITIES
              </span>
              <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-zinc-950 uppercase sm:text-4xl">
                Everything you need to play &amp; control
              </h2>
              <p className="mt-2 text-sm text-zinc-600">
                Select a mode below to preview how Rein works across mobile and desktop.
              </p>
            </div>

            <div className="mt-8 grid items-center gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-2.5 lg:col-span-5">
                {SHOWCASE_FEATURES.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = idx === activeFeature;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveFeature(idx)}
                      className="relative w-full cursor-pointer border-2 border-zinc-200 bg-white p-3.5 text-left transition-colors hover:border-zinc-900"
                    >
                      {isActive && (
                        <motion.span
                          layoutId="feature-active-bg"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 border-2 border-violet-600 bg-purple-50"
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="feature-active-bar"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute top-0 bottom-0 left-0 w-1 bg-violet-600"
                        />
                      )}
                      <div className="relative z-10 flex items-start gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center font-mono text-xs font-bold transition-colors ${
                            isActive
                              ? "bg-violet-600 text-white"
                              : "bg-zinc-100 text-zinc-700"
                          }`}
                        >
                          {item.number}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? "text-violet-700" : "text-zinc-500"
                              }`}
                            />
                            <h3 className="text-sm font-bold text-zinc-950">{item.title}</h3>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-zinc-600">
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
                  <div className="overflow-hidden border-2 border-zinc-900 bg-zinc-950 shadow-lg">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentShowcase.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.22 }}
                      >
                        <img
                          src={currentShowcase.image}
                          alt={currentShowcase.alt}
                          className="aspect-video w-full object-cover"
                        />
                        <div className="flex items-center justify-between border-t border-zinc-800 bg-zinc-900 px-5 py-3 text-white">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold">{currentShowcase.title}</p>
                            <p className="truncate text-xs text-zinc-400">
                              {currentShowcase.subtitle}
                            </p>
                          </div>
                          <span className="shrink-0 bg-violet-600 px-2.5 py-0.5 font-mono text-xs font-bold">
                            {currentShowcase.number} / 04
                          </span>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </TiltFrame>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <section id="demo" className="chamfer-box bg-zinc-900 p-0.5">
          <div className="chamfer-box-inner bg-white p-6 sm:p-10">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest text-violet-600 uppercase">
                  VIDEO WALKTHROUGH
                </span>
                <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-zinc-950 uppercase sm:text-4xl">
                  See Rein in Action
                </h2>
              </div>
              <p className="font-mono text-xs font-semibold text-zinc-600">
                QR PAIRING • GAMEPAD • SCREEN MIRROR
              </p>
            </div>

            <div className="overflow-hidden border-2 border-zinc-900 bg-zinc-950">
              {/* Replace with <video controls src="./demo.mp4" /> or a YouTube iframe */}
              <div className="flex aspect-video w-full flex-col items-center justify-center p-6 text-center text-white">
                <div className="chamfer-btn mb-3 flex h-14 w-14 items-center justify-center bg-violet-600 text-white">
                  <Play className="ml-0.5 h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-bold uppercase">Demo Video Slot</h3>
                <p className="mt-1 max-w-md text-xs text-zinc-400">
                  Add your gameplay &amp; QR pairing recording at{" "}
                  <code className="bg-zinc-800 px-1.5 py-0.5 text-purple-200">
                    public/demo.mp4
                  </code>{" "}
                  or embed a YouTube video here.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section id="stack" className="chamfer-box bg-zinc-900 p-0.5">
          <div className="chamfer-box-inner bg-white p-6 sm:p-10">
            <div className="mb-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest text-violet-600 uppercase">
                  ARCHITECTURE
                </span>
                <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-zinc-950 uppercase sm:text-4xl">
                  Built on Proven Open-Source Tech
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 border border-zinc-300 bg-purple-50 px-3 py-1.5 font-mono text-xs font-bold text-zinc-700">
                <span>CAPTURE</span>
                <span className="text-violet-600">→</span>
                <span>WEBRTC</span>
                <span className="text-violet-600">→</span>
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
                  className="chamfer-box bg-zinc-900 p-0.5 transition-colors hover:bg-violet-600"
                >
                  <SpotlightCard className="chamfer-box-inner group h-full bg-purple-50 p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="inline-flex border border-zinc-300 bg-white p-2 text-violet-600 transition-transform duration-300 group-hover:scale-110 group-hover:border-violet-600">
                        <Layers className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-xs font-bold text-zinc-400">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-zinc-950">{tech.name}</h3>
                    <p className="mt-0.5 font-mono text-xs font-bold text-violet-700">
                      {tech.role}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">{tech.detail}</p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Setup Guide */}
        <section id="install" className="chamfer-box bg-zinc-900 p-0.5">
          <div className="chamfer-box-inner bg-white">
            <div className="flex flex-col justify-between gap-4 border-b-2 border-zinc-200 p-6 sm:flex-row sm:items-center sm:px-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-zinc-950 uppercase sm:text-3xl">
                  Quick Installation Guide
                </h2>
                <p className="mt-1 text-sm text-zinc-600">
                  3 steps to get Rein running on Windows or Linux.
                </p>
              </div>
              <div className="inline-flex self-start border-2 border-zinc-900 bg-purple-50 p-1 font-mono text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setSetupTab("windows")}
                  className={`cursor-pointer px-3.5 py-1.5 transition ${
                    setupTab === "windows"
                      ? "bg-violet-600 text-white"
                      : "text-zinc-800 hover:bg-purple-100"
                  }`}
                >
                  WINDOWS
                </button>
                <button
                  type="button"
                  onClick={() => setSetupTab("linux")}
                  className={`cursor-pointer px-3.5 py-1.5 transition ${
                    setupTab === "linux"
                      ? "bg-violet-600 text-white"
                      : "text-zinc-800 hover:bg-purple-100"
                  }`}
                >
                  LINUX
                </button>
              </div>
            </div>

            <div className="space-y-4 p-6 sm:p-8">
              <div className="flex gap-4 border-2 border-zinc-200 bg-purple-50 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-violet-600 font-mono text-sm font-bold text-white">
                  01
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-zinc-950">Install GStreamer (One-Time Setup)</h3>
                  <p className="mt-1 mb-3 text-xs text-zinc-600">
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
                        <CopyCodeBlock
                          label="PowerShell (Winget)"
                          command="winget install GStreamer.GStreamer"
                        />
                        <p className="text-xs text-zinc-600">
                          Or download the MSVC runtime installer at{" "}
                          <a
                            href="https://gstreamer.freedesktop.org/download/"
                            target="_blank"
                            rel="noreferrer"
                            className="font-semibold text-violet-700 underline"
                          >
                            gstreamer.freedesktop.org
                          </a>
                          .
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="linux"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                      >
                        <CopyCodeBlock
                          label="Ubuntu / Debian"
                          command="sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex gap-4 border-2 border-zinc-200 bg-purple-50 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-violet-600 font-mono text-sm font-bold text-white">
                  02
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-zinc-950">Download &amp; Launch Rein</h3>
                  <p className="mt-1 mb-3 text-xs text-zinc-600">
                    {setupTab === "windows"
                      ? "Run the .exe installer and allow local network access in Windows Firewall."
                      : "Make the .AppImage executable (chmod +x) or install the .deb package."}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={tabDownloadHref}
                      className="chamfer-btn inline-flex items-center gap-2 bg-violet-600 px-4 py-2 font-mono text-xs font-bold text-white uppercase transition hover:bg-violet-700"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>
                        {setupTab === "windows"
                          ? "DOWNLOAD WINDOWS (.EXE)"
                          : "DOWNLOAD LINUX"}
                      </span>
                    </a>
                    <Link
                      href="/docs"
                      className="inline-flex items-center gap-1.5 border border-zinc-900 bg-white px-4 py-2 font-mono text-xs font-bold text-zinc-900 uppercase transition hover:bg-purple-100"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-violet-600" />
                      <span>FULL SETUP DOCS</span>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 border-2 border-zinc-200 bg-purple-50 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-violet-600 font-mono text-sm font-bold text-white">
                  03
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center gap-2 font-bold text-zinc-950">
                    Scan the QR Code &amp; Play
                    <QrCode className="h-4 w-4 text-violet-600" />
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600">
                    Connect your phone and PC to the same Wi-Fi, scan the QR code in Rein, and
                    switch to Gamepad or Trackpad mode.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="chamfer-box bg-zinc-900 p-0.5">
          <div className="chamfer-box-inner bg-white p-6 sm:p-10">
            <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-xs font-bold tracking-widest text-violet-600 uppercase">
                  FAQ
                </span>
                <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-zinc-950 uppercase sm:text-4xl">
                  Frequently Asked Questions
                </h2>
              </div>
              <Link
                href="/docs"
                className="font-mono text-xs font-bold text-violet-700 hover:underline"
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
                    className={`border-2 transition-colors ${
                      isOpen ? "border-violet-600 bg-purple-50" : "border-zinc-200 bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-4 text-left"
                    >
                      <span className="flex items-center gap-3 font-bold text-zinc-950">
                        <span className="bg-violet-600 px-2 py-0.5 font-mono text-xs text-white">
                          0{idx + 1}
                        </span>
                        <span className="text-sm sm:text-base">{item.question}</span>
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-zinc-700 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-violet-700" : ""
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
                          <p className="border-t border-violet-200 px-4 pt-3 pb-4 text-xs leading-relaxed text-zinc-700 sm:text-sm">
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
        <section className="chamfer-box bg-zinc-900 p-0.5">
          <div className="chamfer-box-inner grid bg-white lg:grid-cols-12">
            <div className="p-8 sm:p-10 lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2.5 rounded-lg border border-violet-300 bg-purple-50 px-3 py-1.5 font-mono text-xs font-bold text-violet-900">
                <img
                  src="./aossie-logo.png"
                  alt="AOSSIE Logo"
                  className="h-5 w-5 object-contain"
                />
                <span>OPEN SOURCE UNDER AOSSIE</span>
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 uppercase sm:text-4xl">
                Join the Rein &amp; AOSSIE Community
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Rein is built under AOSSIE (Australian Open Source Software Innovation and
                Education), alongside projects like Resonate and PictoPy. Star the repo, join
                Discord for help, or open an issue on GitHub.
              </p>

              {repoStats && (
                <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs font-bold text-zinc-900">
                  <span className="inline-flex items-center gap-1.5 border border-zinc-300 bg-purple-100 px-3 py-1.5">
                    <Star className="h-3.5 w-3.5 fill-violet-600 text-violet-600" />
                    <span>{repoStats.stars} STARS</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 border border-zinc-300 bg-purple-100 px-3 py-1.5">
                    <GitFork className="h-3.5 w-3.5 text-violet-700" />
                    <span>{repoStats.forks} FORKS</span>
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-center gap-2.5 border-t-2 border-zinc-900 bg-purple-100 p-6 font-mono text-xs font-bold sm:p-8 lg:col-span-5 lg:border-t-0 lg:border-l-2">
              <motion.a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="flex items-center justify-between border-2 border-zinc-900 bg-zinc-900 px-4 py-3 text-white uppercase transition hover:bg-violet-600"
              >
                <span className="inline-flex items-center gap-2">
                  <Github className="h-4 w-4 text-purple-200" />
                  <span>STAR ON GITHUB</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-purple-200" />
              </motion.a>

              <motion.a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="flex items-center justify-between border-2 border-zinc-900 bg-white px-4 py-3 text-zinc-900 uppercase transition hover:bg-violet-600 hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  <span>JOIN AOSSIE DISCORD</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>

              <motion.a
                href={`${REPO_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="flex items-center justify-between border-2 border-zinc-900 bg-white px-4 py-3 text-zinc-900 uppercase transition hover:bg-violet-600 hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Monitor className="h-4 w-4" />
                  <span>REPORT A BUG</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>

              <motion.a
                href={AOSSIE_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ x: 4 }}
                className="flex items-center justify-between border-2 border-zinc-900 bg-white px-4 py-3 text-zinc-900 uppercase transition hover:bg-violet-600 hover:text-white"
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
