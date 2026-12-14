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
    <div className="gaming-grid-bg rein-text flex min-h-screen flex-col overflow-x-clip">
      <ScrollProgress />
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="chamfer-btn rein-frame-accent inline-block p-0.5 transition"
          >
            <span className="chamfer-btn-inner rein-surface rein-text inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>BACK TO HOME</span>
            </span>
          </Link>

          <span className="rein-surface rein-divider rein-text inline-flex items-center gap-2 border px-3.5 py-1.5 font-mono text-xs font-bold">
            <img src="./aossie-logo.png" alt="AOSSIE" className="h-4 w-4 object-contain" />
            <span>OFFICIAL REIN DOCS • UNDER AOSSIE</span>
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 chamfer-box rein-frame p-0.5">
              <div className="chamfer-box-inner rein-surface p-5">
                <div className="rein-divider mb-3 flex items-center gap-2 border-b-2 pb-2.5">
                  <BookOpen className="rein-pink-text h-4 w-4" />
                  <h2 className="rein-text font-mono text-xs font-bold tracking-wider uppercase">
                    DOCUMENTATION
                  </h2>
                </div>
                <nav className="rein-muted space-y-1 font-mono text-xs font-bold">
                  {DOC_SECTIONS.map((sec) => (
                    <a
                      key={sec.href}
                      href={sec.href}
                      className="rein-nav-link block px-3 py-2 transition"
                    >
                      {sec.label}
                    </a>
                  ))}
                </nav>

                <div className="rein-divider mt-5 border-t pt-4">
                  <a
                    href={RELEASES_PAGE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="chamfer-btn rein-pink-bg flex w-full items-center justify-center gap-2 px-4 py-2.5 font-mono text-xs font-bold uppercase transition"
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
            <section className="chamfer-box rein-frame-accent p-0.5">
              <div className="chamfer-box-inner rein-surface-alt rein-text p-6 sm:p-8">
                <span className="rein-pink-text font-mono text-xs font-bold">
                  REIN DOCUMENTATION
                </span>
                <h1 className="font-display rein-text mt-2 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                  Rein Setup &amp; User Guide
                </h1>
                <p className="rein-muted mt-2 text-sm leading-relaxed">
                  Everything you need to install Rein on Windows or Linux, configure your local
                  firewall, and play PC games from any mobile or desktop browser.
                </p>
              </div>
            </section>

            {/* 1. Prerequisites */}
            <section id="prerequisites" className="chamfer-box rein-frame p-0.5">
              <div className="chamfer-box-inner rein-surface p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs font-bold">
                    01
                  </span>
                  <Terminal className="rein-pink-text h-5 w-5" />
                  <h2 className="font-display rein-text text-xl font-bold uppercase">
                    Prerequisites (GStreamer)
                  </h2>
                </div>
                <p className="rein-muted text-sm leading-relaxed">
                  Rein uses <strong className="rein-text">GStreamer</strong> on the host PC to capture your screen and
                  game audio with ultra-low latency before streaming via WebRTC. Install GStreamer
                  once before launching Rein.
                </p>

                <div className="mt-4 space-y-3">
                  <div className="rein-surface-alt rein-divider border p-4">
                    <div className="mb-2">
                      <CopyCodeBlock
                        label="Windows (Winget)"
                        command="winget install GStreamer.GStreamer"
                      />
                    </div>
                    <p className="rein-muted text-xs">
                      If installing manually from{" "}
                      <a
                        href="https://gstreamer.freedesktop.org/download/"
                        target="_blank"
                        rel="noreferrer"
                        className="rein-pink-text font-semibold underline"
                      >
                        gstreamer.freedesktop.org
                      </a>
                      , pick the <strong className="rein-text">MSVC 64-bit Runtime</strong> and ensure{" "}
                      <code className="rein-surface rein-accent-text px-1">bin\</code> is in your system PATH.
                    </p>
                  </div>

                  <div className="rein-surface-alt rein-divider border p-4">
                    <CopyCodeBlock
                      label="Ubuntu / Debian Linux"
                      command="sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-base gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly"
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Windows Setup */}
            <section id="windows-install" className="chamfer-box rein-frame p-0.5">
              <div className="chamfer-box-inner rein-surface p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs font-bold">
                    02
                  </span>
                  <Shield className="rein-pink-text h-5 w-5" />
                  <h2 className="font-display rein-text text-xl font-bold uppercase">
                    Windows Installation &amp; Firewall
                  </h2>
                </div>
                <ol className="rein-muted list-inside list-decimal space-y-2 text-sm">
                  <li>
                    Download the latest <code className="rein-surface-alt rein-accent-text px-1">.exe</code> installer
                    from{" "}
                    <a
                      href={RELEASES_PAGE_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="rein-pink-text font-semibold underline"
                    >
                      GitHub Releases
                    </a>
                    .
                  </li>
                  <li>Run the installer and open Rein from the Start Menu or Desktop.</li>
                  <li>
                    When Windows Defender Firewall prompts you, check{" "}
                    <strong className="rein-text">Private networks</strong> (your home Wi-Fi) and click{" "}
                    <strong className="rein-text">Allow access</strong>.
                  </li>
                  <li>
                    For virtual Xbox gamepad support in PC games, Rein includes ViGEmBus virtual
                    controller support on x64 Windows.
                  </li>
                </ol>
              </div>
            </section>

            {/* 3. Linux Setup */}
            <section id="linux-install" className="chamfer-box rein-frame p-0.5">
              <div className="chamfer-box-inner rein-surface p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs font-bold">
                    03
                  </span>
                  <h2 className="font-display rein-text text-xl font-bold uppercase">
                    Linux Installation (.AppImage / .deb)
                  </h2>
                </div>
                <div className="rein-muted space-y-3 text-sm">
                  <CopyCodeBlock
                    label="Option A: AppImage (Any Distro)"
                    command="chmod +x Rein-*.AppImage && ./Rein-*.AppImage"
                  />
                  <CopyCodeBlock
                    label="Option B: Debian / Ubuntu (.deb)"
                    command="sudo dpkg -i Rein-*.deb"
                  />
                  <p className="rein-muted text-xs">
                    For virtual mouse, keyboard, and gamepad input on Linux, ensure your user has
                    access to <code className="rein-surface-alt rein-accent-text px-1">/dev/uinput</code>.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. QR Pairing */}
            <section id="pairing" className="chamfer-box rein-frame p-0.5">
              <div className="chamfer-box-inner rein-surface p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs font-bold">
                    04
                  </span>
                  <Wifi className="rein-pink-text h-5 w-5" />
                  <h2 className="font-display rein-text text-xl font-bold uppercase">
                    QR Pairing &amp; Local Connection
                  </h2>
                </div>
                <ol className="rein-muted list-inside list-decimal space-y-2 text-sm">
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
            <section id="controls" className="chamfer-box rein-frame p-0.5">
              <div className="chamfer-box-inner rein-surface p-6">
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs font-bold">
                    05
                  </span>
                  <Gamepad2 className="rein-pink-text h-5 w-5" />
                  <h2 className="font-display rein-text text-xl font-bold uppercase">
                    Gaming &amp; Input Modes
                  </h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rein-surface-alt rein-divider border p-4">
                    <h3 className="rein-text text-sm font-bold">Virtual Gamepad</h3>
                    <p className="rein-muted mt-1 text-xs">
                      Dual analog sticks, ABXY, D-pad, LB/RB, LT/RT triggers, and Start/Select for
                      PC controller games.
                    </p>
                  </div>
                  <div className="rein-surface-alt rein-divider border p-4">
                    <h3 className="rein-text text-sm font-bold">Trackpad &amp; Keyboard</h3>
                    <p className="rein-muted mt-1 text-xs">
                      One-finger tap (left click), two-finger tap (right click), two-finger scroll,
                      pinch-to-zoom, and glide keyboard input.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. Troubleshooting */}
            <section id="troubleshooting" className="chamfer-box rein-frame p-0.5">
              <div className="chamfer-box-inner rein-surface p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs font-bold">
                    06
                  </span>
                  <h2 className="font-display rein-text text-xl font-bold uppercase">
                    Troubleshooting
                  </h2>
                </div>
                <div className="rein-muted space-y-3 text-sm">
                  <div>
                    <h3 className="rein-text font-bold">Phone cannot reach the QR URL</h3>
                    <p className="text-xs">
                      Ensure both devices are on the same Wi-Fi (disable guest/AP isolation) and
                      allow Rein / port 3000 through your PC firewall.
                    </p>
                  </div>
                  <div>
                    <h3 className="rein-text font-bold">Black screen or no video stream</h3>
                    <p className="text-xs">
                      Verify GStreamer is installed and{" "}
                      <code className="rein-surface-alt rein-accent-text px-1">gst-launch-1.0</code> works in your
                      terminal PATH.
                    </p>
                  </div>
                  <div className="pt-2">
                    <a
                      href={`${REPO_URL}/issues`}
                      target="_blank"
                      rel="noreferrer"
                      className="chamfer-btn rein-frame-accent inline-block p-0.5 transition"
                    >
                      <span className="chamfer-btn-inner rein-surface-alt rein-text inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase">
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
