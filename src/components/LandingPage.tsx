"use client";

import {
  BookOpen,
  Check,
  Copy,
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

function CopyCommand({ label, command }: { label: string; command: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="min-w-0 rounded-xl border border-slate-700 bg-slate-900 p-4 text-slate-100">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs text-slate-300">
        <span className="flex items-center gap-1.5 font-semibold text-white">
          <Terminal className="h-3.5 w-3.5 shrink-0 text-violet-300" />
          <span className="truncate">{label}</span>
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-slate-600 bg-slate-800 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-violet-600"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-violet-300" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <code className="block overflow-x-auto whitespace-nowrap font-mono text-xs text-violet-200">
        {command}
      </code>
    </div>
  );
}

export default function LandingPage() {
  const [hostOS, setHostOS] = useState<HostOS>("unknown");
  const [release, setRelease] = useState<LatestReleaseInfo | null>(null);
  const [repoStats, setRepoStats] = useState<RepoStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeFeature, setActiveFeature] = useState(0);
  const [setupTab, setSetupTab] = useState<"windows" | "linux">("windows");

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
  const primaryLabel =
    hostOS === "linux"
      ? `Download for Linux${release?.linuxAppImage ? " (.AppImage)" : ""}`
      : hostOS === "windows"
        ? "Download for Windows (.exe)"
        : "Download Latest Release";

  const tabDownloadHref =
    setupTab === "windows"
      ? release?.windowsInstaller?.browser_download_url ?? release?.releaseUrl ?? RELEASES_PAGE_URL
      : release?.linuxAppImage?.browser_download_url ??
        release?.linuxDeb?.browser_download_url ??
        release?.releaseUrl ??
        RELEASES_PAGE_URL;

  const currentShowcase = SHOWCASE_FEATURES[activeFeature];

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-purple-50 text-zinc-900">
      {/* Soft Pastel Backdrop for Glassmorphism */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-violet-200/60 blur-3xl" />
        <div className="absolute top-1/3 right-1/6 h-80 w-80 rounded-full bg-fuchsia-200/45 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-indigo-200/50 blur-3xl" />
      </div>

      <ScrollProgress />
      <Navbar version={release?.version} stars={repoStats?.stars} downloadHref={primaryHref} />

      <main className="mx-auto w-full max-w-5xl flex-1 space-y-8 px-4 py-8 sm:px-6">
        {/* Hero Glass Card */}
        <section
          id="downloads"
          className="rounded-3xl border border-purple-200/80 bg-violet-50/75 p-6 shadow-xl shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="min-w-0 lg:col-span-6"
            >
              <a
                href="https://aossie.org"
                target="_blank"
                rel="noreferrer"
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50/90 px-3.5 py-1 text-xs font-semibold text-violet-700 transition hover:bg-violet-100"
              >
                <img src="./aossie-logo.png" alt="AOSSIE" className="h-4 w-4 rounded-sm object-contain" />
                <span>Open Source by AOSSIE</span>
                <span>•</span>
                <span>Windows &amp; Linux</span>
              </a>

              <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl">
                Turn your phone into a{" "}
                <span className="text-violet-600">wireless PC gamepad</span> &amp; screen mirror
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-zinc-600 sm:text-base">
                Play PC games, control your desktop, and stream low-latency video and audio over
                local Wi-Fi. No client app needed — just scan a QR code in your browser.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <motion.a
                  href={primaryHref}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-violet-700"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>{primaryLabel}</span>
                  {primaryAsset && (
                    <span className="shrink-0 whitespace-nowrap rounded-md bg-violet-800 px-2 py-0.5 text-xs font-medium text-purple-100">
                      {formatBytes(primaryAsset.size)}
                    </span>
                  )}
                </motion.a>

                <Link
                  href="/docs"
                  className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-zinc-200 bg-white/80 px-5 py-3 text-sm font-semibold text-zinc-800 transition hover:bg-white"
                >
                  <BookOpen className="h-4 w-4 shrink-0 text-violet-600" />
                  <span>Setup &amp; Docs</span>
                </Link>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-600">
                {loading ? (
                  <span>Fetching latest GitHub release...</span>
                ) : (
                  <>
                    {release?.windowsInstaller && (
                      <a
                        href={release.windowsInstaller.browser_download_url}
                        className="rounded-lg border border-zinc-200/80 bg-white/80 px-3 py-1.5 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"
                      >
                        Windows (.exe) • {formatBytes(release.windowsInstaller.size)}
                      </a>
                    )}
                    {release?.linuxAppImage && (
                      <a
                        href={release.linuxAppImage.browser_download_url}
                        className="rounded-lg border border-zinc-200/80 bg-white/80 px-3 py-1.5 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"
                      >
                        Linux (.AppImage) • {formatBytes(release.linuxAppImage.size)}
                      </a>
                    )}
                    {release?.linuxDeb && (
                      <a
                        href={release.linuxDeb.browser_download_url}
                        className="rounded-lg border border-zinc-200/80 bg-white/80 px-3 py-1.5 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"
                      >
                        Debian (.deb) • {formatBytes(release.linuxDeb.size)}
                      </a>
                    )}
                  </>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08, ease: "easeOut" }}
              whileHover={{ scale: 1.01 }}
              className="min-w-0 lg:col-span-6"
            >
              <div className="overflow-hidden rounded-2xl border border-white/60 bg-zinc-950 shadow-xl ring-1 ring-zinc-900/10">
                <img
                  src="./marketing/3.png"
                  alt="Rein virtual Xbox gamepad playing a PC game on a smartphone"
                  className="h-auto w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Architecture Highlights */}
        <section className="grid gap-5 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-purple-200/80 bg-violet-50/75 p-6 shadow-md shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl"
          >
            <div className="mb-3 inline-flex rounded-xl bg-violet-100 p-2.5 text-violet-700">
              <Wifi className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-zinc-950">100% Local Wi-Fi</h2>
            <p className="mt-1.5 text-sm text-zinc-600">
              Streams directly between your PC and phone on your local network — no cloud relay or
              account required.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3, delay: 0.06 }}
            className="rounded-2xl border border-purple-200/80 bg-violet-50/75 p-6 shadow-md shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl"
          >
            <div className="mb-3 inline-flex rounded-xl bg-violet-100 p-2.5 text-violet-700">
              <Zap className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-zinc-950">Ultra-Low Latency</h2>
            <p className="mt-1.5 text-sm text-zinc-600">
              Powered by GStreamer H.264 and WebRTC for responsive 60fps mirroring and instant
              gamepad input.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="rounded-2xl border border-purple-200/80 bg-violet-50/75 p-6 shadow-md shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl"
          >
            <div className="mb-3 inline-flex rounded-xl bg-violet-100 p-2.5 text-violet-700">
              <Lock className="h-5 w-5" />
            </div>
            <h2 className="text-base font-bold text-zinc-950">QR Token Security</h2>
            <p className="mt-1.5 text-sm text-zinc-600">
              Every session pairs via QR code and authentication token so only your device can
              control your PC.
            </p>
          </motion.div>
        </section>

        {/* Interactive Feature Showcase */}
        <section
          id="features"
          className="rounded-3xl border border-purple-200/80 bg-violet-50/75 p-6 shadow-xl shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl sm:p-10"
        >
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-widest text-violet-600 uppercase">
              Core Capabilities
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              Everything you need to play and control remotely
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
                    className={`w-full cursor-pointer rounded-2xl border p-3.5 text-left transition ${
                      isActive
                        ? "border-violet-500 bg-violet-50/90 shadow-sm"
                        : "border-zinc-200/80 bg-white/70 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                          isActive ? "bg-violet-600 text-white" : "bg-zinc-100 text-zinc-600"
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
              <div className="overflow-hidden rounded-2xl border border-white/60 bg-zinc-950 shadow-lg ring-1 ring-zinc-900/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentShowcase.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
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
                        <p className="truncate text-xs text-zinc-400">{currentShowcase.subtitle}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-violet-600 px-2.5 py-0.5 font-mono text-xs font-semibold">
                        {currentShowcase.number} / 04
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* Demo Video Section */}
        <section
          id="demo"
          className="rounded-3xl border border-purple-200/80 bg-violet-50/75 p-6 shadow-xl shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl sm:p-10"
        >
          <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-widest text-violet-600 uppercase">
                Video Walkthrough
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                See Rein in Action
              </h2>
            </div>
            <p className="text-sm text-zinc-600">
              QR pairing, gamepad controls, and screen mirroring demo
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-950 shadow-lg">
            {/* Replace with <video controls src="./demo.mp4" /> or a YouTube iframe */}
            <div className="flex aspect-video w-full flex-col items-center justify-center p-6 text-center text-white">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-violet-600 text-white shadow-md">
                <Play className="ml-0.5 h-6 w-6" />
              </div>
              <h3 className="text-base font-bold">Demo Video Slot</h3>
              <p className="mt-1 max-w-md text-xs text-zinc-400">
                Add your gameplay &amp; QR pairing recording at{" "}
                <code className="rounded bg-zinc-800 px-1.5 py-0.5 text-purple-200">
                  public/demo.mp4
                </code>{" "}
                or embed a YouTube video here.
              </p>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section
          id="stack"
          className="rounded-3xl border border-purple-200/80 bg-violet-50/75 p-6 shadow-xl shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl sm:p-10"
        >
          <div className="mb-8 text-center">
            <span className="text-xs font-bold tracking-widest text-violet-600 uppercase">
              Architecture
            </span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
              Built on Proven Open-Source Tech
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: index * 0.05 }}
                className="rounded-2xl border border-zinc-200/80 bg-white/80 p-5"
              >
                <Layers className="mb-3 h-5 w-5 text-violet-600" />
                <h3 className="text-base font-bold text-zinc-950">{tech.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-violet-700">{tech.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">{tech.detail}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Quick Setup Guide */}
        <section
          id="install"
          className="overflow-hidden rounded-3xl border border-purple-200/80 bg-violet-50/75 shadow-xl shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200/70 p-6 sm:flex-row sm:items-center sm:px-8">
            <div>
              <h2 className="text-2xl font-extrabold text-zinc-950">Quick Installation Guide</h2>
              <p className="mt-1 text-sm text-zinc-600">
                3 steps to get Rein running on Windows or Linux.
              </p>
            </div>
            <div className="inline-flex self-start rounded-xl border border-zinc-200 bg-white/90 p-1 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setSetupTab("windows")}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 transition ${
                  setupTab === "windows"
                    ? "bg-violet-600 text-white"
                    : "text-zinc-700 hover:text-zinc-950"
                }`}
              >
                Windows
              </button>
              <button
                type="button"
                onClick={() => setSetupTab("linux")}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 transition ${
                  setupTab === "linux"
                    ? "bg-violet-600 text-white"
                    : "text-zinc-700 hover:text-zinc-950"
                }`}
              >
                Linux
              </button>
            </div>
          </div>

          <div className="space-y-4 p-6 sm:p-8">
            <div className="flex gap-4 rounded-2xl border border-zinc-200/80 bg-white/80 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-sm font-bold text-white">
                1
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
                      <CopyCommand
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
                      <CopyCommand
                        label="Ubuntu / Debian"
                        command="sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-zinc-200/80 bg-white/80 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-sm font-bold text-white">
                2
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
                    className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>
                      {setupTab === "windows"
                        ? "Download for Windows (.exe)"
                        : "Download for Linux"}
                    </span>
                  </a>
                  <Link
                    href="/docs"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-violet-600" />
                    <span>Full Setup Docs</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-zinc-200/80 bg-white/80 p-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-sm font-bold text-white">
                3
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="flex items-center gap-2 font-bold text-zinc-950">
                  Scan the QR Code &amp; Play
                  <QrCode className="h-4 w-4 text-violet-600" />
                </h3>
                <p className="mt-1 text-xs text-zinc-600">
                  Connect your phone and PC to the same Wi-Fi, scan the QR code in Rein, and switch
                  to Gamepad or Trackpad mode.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* AOSSIE Umbrella & Community Contact Section */}
        <section className="rounded-3xl bg-violet-600 p-8 text-white shadow-xl shadow-violet-950/10 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-xl">
              <div className="mb-4 inline-flex items-center gap-3 rounded-2xl bg-white px-3.5 py-2 text-xs font-bold text-zinc-900 shadow-sm">
                <img
                  src="./aossie-logo.png"
                  alt="AOSSIE Logo"
                  className="h-7 w-7 object-contain"
                />
                <span>Open Source under AOSSIE</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Join the Rein &amp; AOSSIE Community
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-purple-100 sm:text-base">
                Rein is built under AOSSIE (Australian Open Source Software Innovation and
                Education), alongside projects like Resonate and PictoPy. Star the repo, join
                Discord for help, or open an issue on GitHub.
              </p>

              {repoStats && (
                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-semibold text-purple-100">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5">
                    <Star className="h-3.5 w-3.5 fill-white text-white" />
                    <span>{repoStats.stars} GitHub Stars</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5">
                    <GitFork className="h-3.5 w-3.5 text-white" />
                    <span>{repoStats.forks} Forks</span>
                  </span>
                </div>
              )}
            </div>

            <div className="grid w-full shrink-0 gap-2.5 sm:grid-cols-2 md:w-auto">
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-zinc-950 shadow-sm transition hover:bg-purple-50"
              >
                <Github className="h-4 w-4" />
                <span>Star on GitHub</span>
              </a>
              <a
                href={DISCORD_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-violet-700 px-4 py-3 text-xs font-bold text-white transition hover:bg-violet-800"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Join Discord</span>
              </a>
              <a
                href={`${REPO_URL}/issues`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-violet-700 px-4 py-3 text-xs font-bold text-white transition hover:bg-violet-800"
              >
                <Monitor className="h-4 w-4" />
                <span>Report a Bug</span>
              </a>
              <a
                href={AOSSIE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-violet-700 px-4 py-3 text-xs font-bold text-white transition hover:bg-violet-800"
              >
                <span>AOSSIE.org</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
