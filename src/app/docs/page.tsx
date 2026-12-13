import {
  ArrowLeft,
  BookOpen,
  Download,
  ExternalLink,
  Gamepad2,
  Shield,
  Terminal,
  Wifi,
} from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import CopyCodeBlock from "@/components/ui/CopyCodeBlock";
import { RELEASES_PAGE_URL, REPO_URL } from "@/lib/releases";

const DOC_SECTIONS = [
  { href: "#prerequisites", label: "01. Prerequisites (GStreamer)" },
  { href: "#windows-install", label: "02. Windows Setup & Firewall" },
  { href: "#linux-install", label: "03. Linux Setup" },
  { href: "#pairing", label: "04. QR Pairing & Network" },
  { href: "#controls", label: "05. Gaming & Input Modes" },
  { href: "#troubleshooting", label: "06. Troubleshooting" },
];

export default function DocsPage() {
  return (
    <div className="gaming-grid-bg flex min-h-screen flex-col text-zinc-900">
      <ScrollProgress />
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="chamfer-btn inline-block bg-zinc-900 p-0.5 transition hover:bg-violet-600"
          >
            <span className="chamfer-btn-inner inline-flex items-center gap-1.5 bg-white px-4 py-2 font-mono text-xs font-bold text-zinc-900 uppercase">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>BACK TO HOME</span>
            </span>
          </Link>

          <span className="inline-flex items-center gap-2 border border-zinc-300 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-zinc-900">
            <img src="./aossie-logo.png" alt="AOSSIE" className="h-4 w-4 object-contain" />
            <span>OFFICIAL REIN DOCS • UNDER AOSSIE</span>
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 chamfer-box bg-zinc-900 p-0.5">
              <div className="chamfer-box-inner bg-white p-5">
                <div className="mb-3 flex items-center gap-2 border-b-2 border-zinc-200 pb-2.5">
                  <BookOpen className="h-4 w-4 text-violet-600" />
                  <h2 className="font-mono text-xs font-bold tracking-wider text-zinc-950 uppercase">
                    DOCUMENTATION
                  </h2>
                </div>
                <nav className="space-y-1 font-mono text-xs font-bold text-zinc-700">
                  {DOC_SECTIONS.map((sec) => (
                    <a
                      key={sec.href}
                      href={sec.href}
                      className="block px-3 py-2 transition hover:bg-violet-100 hover:text-violet-800"
                    >
                      {sec.label}
                    </a>
                  ))}
                </nav>

                <div className="mt-5 border-t border-zinc-200 pt-4">
                  <a
                    href={RELEASES_PAGE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="chamfer-btn flex w-full items-center justify-center gap-2 bg-violet-600 px-4 py-2.5 font-mono text-xs font-bold text-white uppercase transition hover:bg-violet-700"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>DOWNLOAD LATEST</span>
                  </a>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Documentation Content */}
          <div className="space-y-6 lg:col-span-8">
            <section className="chamfer-box bg-violet-600 p-0.5">
              <div className="chamfer-box-inner bg-zinc-950 p-6 text-white sm:p-8">
                <span className="font-mono text-xs font-bold text-violet-300">
                  REIN DOCUMENTATION
                </span>
                <h1 className="font-display mt-2 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                  Rein Setup &amp; User Guide
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Everything you need to install Rein on Windows or Linux, configure your local
                  firewall, and play PC games from any mobile or desktop browser.
                </p>
              </div>
            </section>

            {/* 1. Prerequisites */}
            <section id="prerequisites" className="chamfer-box bg-zinc-900 p-0.5">
              <div className="chamfer-box-inner bg-white p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="bg-violet-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    01
                  </span>
                  <Terminal className="h-5 w-5 text-violet-600" />
                  <h2 className="font-display text-xl font-bold text-zinc-950 uppercase">
                    Prerequisites (GStreamer)
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-zinc-600">
                  Rein uses <strong>GStreamer</strong> on the host PC to capture your screen and
                  game audio with ultra-low latency before streaming via WebRTC. Install GStreamer
                  once before launching Rein.
                </p>

                <div className="mt-4 space-y-3">
                  <div className="border border-zinc-200 bg-purple-50 p-4">
                    <div className="mb-2">
                      <CopyCodeBlock
                        label="Windows (Winget)"
                        command="winget install GStreamer.GStreamer"
                      />
                    </div>
                    <p className="text-xs text-zinc-600">
                      If installing manually from{" "}
                      <a
                        href="https://gstreamer.freedesktop.org/download/"
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-violet-700 underline"
                      >
                        gstreamer.freedesktop.org
                      </a>
                      , pick the <strong>MSVC 64-bit Runtime</strong> and ensure{" "}
                      <code className="bg-zinc-200 px-1">bin\</code> is in your system PATH.
                    </p>
                  </div>

                  <div className="border border-zinc-200 bg-purple-50 p-4">
                    <CopyCodeBlock
                      label="Ubuntu / Debian Linux"
                      command="sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Windows Setup */}
            <section id="windows-install" className="chamfer-box bg-zinc-900 p-0.5">
              <div className="chamfer-box-inner bg-white p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="bg-violet-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    02
                  </span>
                  <Shield className="h-5 w-5 text-violet-600" />
                  <h2 className="font-display text-xl font-bold text-zinc-950 uppercase">
                    Windows Installation &amp; Firewall
                  </h2>
                </div>
                <ol className="list-inside list-decimal space-y-2 text-sm text-zinc-700">
                  <li>
                    Download the latest <code className="bg-zinc-100 px-1">.exe</code> installer
                    from{" "}
                    <a
                      href={RELEASES_PAGE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-violet-700 underline"
                    >
                      GitHub Releases
                    </a>
                    .
                  </li>
                  <li>Run the installer and open Rein from the Start Menu or Desktop.</li>
                  <li>
                    When Windows Defender Firewall prompts you, check{" "}
                    <strong>Private networks</strong> (your home Wi-Fi) and click{" "}
                    <strong>Allow access</strong>.
                  </li>
                  <li>
                    For virtual Xbox gamepad support in PC games, Rein includes ViGEmBus virtual
                    controller support on x64 Windows.
                  </li>
                </ol>
              </div>
            </section>

            {/* 3. Linux Setup */}
            <section id="linux-install" className="chamfer-box bg-zinc-900 p-0.5">
              <div className="chamfer-box-inner bg-white p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="bg-cyan-700 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    03
                  </span>
                  <h2 className="font-display text-xl font-bold text-zinc-950 uppercase">
                    Linux Installation (.AppImage / .deb)
                  </h2>
                </div>
                <div className="space-y-3 text-sm text-zinc-700">
                  <CopyCodeBlock
                    label="Option A: AppImage (Any Distro)"
                    command="chmod +x Rein-*.AppImage && ./Rein-*.AppImage"
                  />
                  <CopyCodeBlock
                    label="Option B: Debian / Ubuntu (.deb)"
                    command="sudo dpkg -i Rein-*.deb"
                  />
                  <p className="text-xs text-zinc-600">
                    For virtual mouse, keyboard, and gamepad input on Linux, ensure your user has
                    access to <code className="bg-zinc-100 px-1">/dev/uinput</code>.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. QR Pairing */}
            <section id="pairing" className="chamfer-box bg-zinc-900 p-0.5">
              <div className="chamfer-box-inner bg-white p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="bg-violet-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    04
                  </span>
                  <Wifi className="h-5 w-5 text-violet-600" />
                  <h2 className="font-display text-xl font-bold text-zinc-950 uppercase">
                    QR Pairing &amp; Local Connection
                  </h2>
                </div>
                <ol className="list-inside list-decimal space-y-2 text-sm text-zinc-700">
                  <li>Make sure your PC and phone/tablet are on the same Wi-Fi network.</li>
                  <li>Launch Rein on your PC — a QR code and local URL appear automatically.</li>
                  <li>
                    Scan the QR code with your phone camera to open Rein in Chrome or Safari.
                  </li>
                  <li>
                    Every session is protected with a local pairing token so unauthorized devices
                    cannot control your PC.
                  </li>
                </ol>
              </div>
            </section>

            {/* 5. Gaming & Input Modes */}
            <section id="controls" className="chamfer-box bg-zinc-900 p-0.5">
              <div className="chamfer-box-inner bg-white p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="bg-violet-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    05
                  </span>
                  <Gamepad2 className="h-5 w-5 text-violet-600" />
                  <h2 className="font-display text-xl font-bold text-zinc-950 uppercase">
                    Gaming &amp; Input Modes
                  </h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="border border-zinc-200 bg-purple-50 p-4">
                    <h3 className="text-sm font-bold text-zinc-950">Virtual Gamepad</h3>
                    <p className="mt-1 text-xs text-zinc-600">
                      Dual analog sticks, ABXY, D-pad, LB/RB, LT/RT triggers, and Start/Select for
                      PC controller games.
                    </p>
                  </div>
                  <div className="border border-zinc-200 bg-purple-50 p-4">
                    <h3 className="text-sm font-bold text-zinc-950">Trackpad &amp; Keyboard</h3>
                    <p className="mt-1 text-xs text-zinc-600">
                      One-finger tap (left click), two-finger tap (right click), two-finger scroll,
                      pinch-to-zoom, and glide keyboard input.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Troubleshooting */}
            <section id="troubleshooting" className="chamfer-box bg-zinc-900 p-0.5">
              <div className="chamfer-box-inner bg-white p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="bg-zinc-900 px-2 py-0.5 font-mono text-xs font-bold text-white">
                    06
                  </span>
                  <h2 className="font-display text-xl font-bold text-zinc-950 uppercase">
                    Troubleshooting
                  </h2>
                </div>
                <div className="space-y-3 text-sm text-zinc-700">
                  <div>
                    <h3 className="font-bold text-zinc-950">Phone cannot reach the QR URL</h3>
                    <p className="text-xs text-zinc-600">
                      Ensure both devices are on the same Wi-Fi (disable guest/AP isolation) and
                      allow Rein / port 3000 through your PC firewall.
                    </p>
                  </div>
                  <div>
                    <h3 className="font-bold text-zinc-950">Black screen or no video stream</h3>
                    <p className="text-xs text-zinc-600">
                      Verify GStreamer is installed and{" "}
                      <code className="bg-zinc-100 px-1">gst-launch-1.0</code> works in your
                      terminal PATH.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={`${REPO_URL}/issues`}
                      target="_blank"
                      rel="noreferrer"
                      className="chamfer-btn inline-block bg-zinc-900 p-0.5 transition hover:bg-violet-600"
                    >
                      <span className="chamfer-btn-inner inline-flex items-center gap-1.5 bg-purple-100 px-4 py-2 font-mono text-xs font-bold text-zinc-950 uppercase">
                        <span>STILL STUCK? OPEN AN ISSUE</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
