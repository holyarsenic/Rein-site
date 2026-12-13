"use client";

import {
  Check,
  Clipboard,
  Copy,
  Download,
  ExternalLink,
  FolderUp,
  Gamepad2,
  Github,
  Monitor,
  MousePointer2,
  QrCode,
  ShieldCheck,
  Smartphone,
  Terminal,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  detectHostOS,
  fetchLatestRelease,
  formatBytes,
  RELEASES_PAGE_URL,
  REPO_URL,
  type HostOS,
  type LatestReleaseInfo,
} from "@/lib/releases";

const FEATURES = [
  {
    icon: Monitor,
    title: "Screen Mirroring + Audio",
    description:
      "Low-latency H.264 video via GStreamer & WebRTC with host Opus audio right in your mobile or desktop browser.",
  },
  {
    icon: MousePointer2,
    title: "Trackpad & Touch Gestures",
    description:
      "Multi-finger taps, two-finger scroll, pinch-to-zoom, drag, and full pointer lock for desktop mouse use.",
  },
  {
    icon: Gamepad2,
    title: "Virtual Gamepad",
    description:
      "Responsive on-screen controller with dual analog sticks, D-pad, triggers, and customizable layouts.",
  },
  {
    icon: FolderUp,
    title: "Fast LAN File Sharing",
    description:
      "Upload and download files between your phone and host PC over local Wi-Fi with real-time sync.",
  },
  {
    icon: Clipboard,
    title: "Clipboard Copy & Paste",
    description:
      "Sync text seamlessly between your phone and Windows or Linux host clipboard in one tap.",
  },
  {
    icon: Smartphone,
    title: "Zero Client App Needed",
    description:
      "Works on iOS, Android, tablets, and laptops straight from the browser — no app store install required.",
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
    <div className="rounded-xl border border-white/10 bg-black/40 p-3">
      <div className="mb-1.5 flex items-center justify-between text-xs text-zinc-400">
        <span className="flex items-center gap-1.5 font-medium">
          <Terminal className="h-3.5 w-3.5 text-emerald-400" />
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs text-zinc-300 transition hover:bg-white/10 hover:text-white cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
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
      <code className="block overflow-x-auto text-xs text-emerald-300 font-mono whitespace-nowrap">
        {command}
      </code>
    </div>
  );
}

export default function LandingPage() {
  const [hostOS, setHostOS] = useState<HostOS>("unknown");
  const [release, setRelease] = useState<LatestReleaseInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [setupTab, setSetupTab] = useState<"windows" | "linux">("windows");

  useEffect(() => {
    const detected = detectHostOS();
    setHostOS(detected);
    if (detected === "linux") setSetupTab("linux");

    const controller = new AbortController();
    fetchLatestRelease(controller.signal)
      .then((info) => {
        setRelease(info);
        setLoading(false);
      })
      .catch(() => {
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

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0d0f14]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-center gap-2.5 font-semibold tracking-tight text-white">
            <img src="./app_icon/Icon.svg" alt="Rein" className="h-8 w-8 rounded-lg" />
            <span className="text-lg">Rein</span>
            {release?.version && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-300">
                {release.version}
              </span>
            )}
          </a>
          <nav className="flex items-center gap-4 text-sm text-zinc-300">
            <a href="#features" className="hidden hover:text-white sm:inline">
              Features
            </a>
            <a href="#setup" className="hidden hover:text-white sm:inline">
              Setup Guide
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-medium text-white transition hover:bg-white/10"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.16),_transparent_60%)]" />
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-medium text-zinc-300">
              <span>Open Source by AOSSIE</span>
              <span className="text-zinc-600">•</span>
              <span>Windows & Linux Hosts</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Control your PC from{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-300 bg-clip-text text-transparent">
                any browser
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-lg">
              Turn your phone, tablet, or laptop into a wireless trackpad, keyboard, virtual
              gamepad, and low-latency screen mirror over your local Wi-Fi. No client app needed.
            </p>

            {/* Primary Download CTA */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={primaryHref}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 sm:w-auto"
              >
                <Download className="h-5 w-5" />
                <span>{primaryLabel}</span>
                {primaryAsset && (
                  <span className="text-xs font-medium opacity-75">
                    ({formatBytes(primaryAsset.size)})
                  </span>
                )}
              </a>

              <a
                href={release?.releaseUrl ?? RELEASES_PAGE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10 sm:w-auto"
              >
                <span>All Downloads & Release Notes</span>
                <ExternalLink className="h-4 w-4 text-zinc-400" />
              </a>
            </div>

            {/* Direct Platform Asset Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs text-zinc-400">
              {loading ? (
                <span>Checking latest release assets...</span>
              ) : (
                <>
                  {release?.windowsInstaller && (
                    <a
                      href={release.windowsInstaller.browser_download_url}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 transition hover:border-emerald-500/40 hover:text-white"
                    >
                      Windows Installer (.exe) • {formatBytes(release.windowsInstaller.size)}
                    </a>
                  )}
                  {release?.linuxAppImage && (
                    <a
                      href={release.linuxAppImage.browser_download_url}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 transition hover:border-emerald-500/40 hover:text-white"
                    >
                      Linux AppImage • {formatBytes(release.linuxAppImage.size)}
                    </a>
                  )}
                  {release?.linuxDeb && (
                    <a
                      href={release.linuxDeb.browser_download_url}
                      className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 transition hover:border-emerald-500/40 hover:text-white"
                    >
                      Debian / Ubuntu (.deb) • {formatBytes(release.linuxDeb.size)}
                    </a>
                  )}
                </>
              )}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Everything you need in one lightweight host
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Built with GStreamer, WebRTC, and React for low-latency local control.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20"
                >
                  <div className="mb-3 inline-flex rounded-xl bg-emerald-500/10 p-2.5 text-emerald-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3-Step Setup Guide */}
        <section id="setup" className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-2xl font-bold text-white">3-Step Quick Setup</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Install GStreamer once on your host PC, launch Rein, and scan the QR code.
                </p>
              </div>
              <div className="inline-flex rounded-xl border border-white/10 bg-black/40 p-1 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setSetupTab("windows")}
                  className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                    setupTab === "windows"
                      ? "bg-emerald-500 text-zinc-950"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Windows
                </button>
                <button
                  type="button"
                  onClick={() => setSetupTab("linux")}
                  className={`rounded-lg px-3 py-1.5 transition cursor-pointer ${
                    setupTab === "linux"
                      ? "bg-emerald-500 text-zinc-950"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Linux
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3.5 rounded-2xl border border-white/10 bg-black/25 p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-400">
                  1
                </span>
                <div className="w-full">
                  <h3 className="font-semibold text-white">Install GStreamer (Host Prerequisite)</h3>
                  <p className="mt-1 mb-3 text-sm text-zinc-400">
                    Rein uses GStreamer for low-latency screen & audio capture.
                  </p>
                  {setupTab === "windows" ? (
                    <div className="space-y-2">
                      <CopyCommand
                        label="PowerShell (Winget)"
                        command="winget install GStreamer.GStreamer"
                      />
                      <p className="text-xs text-zinc-500">
                        Or download the MSVC runtime installer from{" "}
                        <a
                          href="https://gstreamer.freedesktop.org/download/"
                          target="_blank"
                          rel="noreferrer"
                          className="text-emerald-400 underline hover:text-emerald-300"
                        >
                          gstreamer.freedesktop.org
                        </a>{" "}
                        and ensure <code className="text-zinc-300">bin\</code> is in your PATH.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <CopyCommand
                        label="Ubuntu / Debian"
                        command="sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-3.5 rounded-2xl border border-white/10 bg-black/25 p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-400">
                  2
                </span>
                <div>
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    Launch Rein & Allow Local Network Access
                    <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Open the Rein desktop app. If Windows Firewall or UFW prompts, allow access on
                    your <strong className="text-zinc-200">Private / Local</strong> network so your
                    phone can reach port <code className="text-zinc-300">3000</code>.
                  </p>
                </div>
              </div>

              <div className="flex gap-3.5 rounded-2xl border border-white/10 bg-black/25 p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-sm font-bold text-emerald-400">
                  3
                </span>
                <div>
                  <h3 className="font-semibold text-white flex items-center gap-2">
                    Scan the QR Code from Your Phone
                    <QrCode className="h-4 w-4 text-emerald-400" />
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Make sure both devices are on the same Wi-Fi, scan the QR code shown in Rein,
                    and you’re connected instantly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-xs text-zinc-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6">
          <span>Rein — Open Source Remote Desktop by AOSSIE</span>
          <div className="flex items-center gap-4">
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="hover:text-zinc-300">
              Source Code
            </a>
            <a
              href={RELEASES_PAGE_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-zinc-300"
            >
              Releases
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
