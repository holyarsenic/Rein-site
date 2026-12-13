import { ArrowLeft, BookOpen, ExternalLink, Gamepad2, Shield, Terminal, Wifi } from "lucide-react";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import { RELEASES_PAGE_URL, REPO_URL } from "@/lib/releases";

export default function DocsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-purple-50">
      <ScrollProgress />
      <Navbar />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-8 pb-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-lg border-2 border-zinc-900 bg-white px-3 py-1.5 text-xs font-bold text-zinc-900 transition hover:bg-purple-100"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-zinc-900 bg-purple-100 px-3 py-1 text-xs font-bold text-zinc-900">
            <img src="./aossie-logo.png" alt="AOSSIE" className="h-4 w-4 object-contain" />
            <span>Official Rein Documentation • Under AOSSIE</span>
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="lg:col-span-4">
            <div className="sticky top-20 rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-white p-5">
              <div className="mb-3 flex items-center gap-2 border-b-2 border-zinc-900 pb-2">
                <BookOpen className="h-4 w-4 text-violet-700" />
                <h2 className="text-sm font-black text-zinc-950 uppercase">Documentation</h2>
              </div>
              <nav className="space-y-1.5 text-sm font-semibold text-zinc-700">
                <a
                  href="#prerequisites"
                  className="block rounded-lg px-3 py-1.5 transition hover:bg-purple-100 hover:text-zinc-950"
                >
                  1. Prerequisites (GStreamer)
                </a>
                <a
                  href="#windows-install"
                  className="block rounded-lg px-3 py-1.5 transition hover:bg-purple-100 hover:text-zinc-950"
                >
                  2. Windows Setup &amp; Firewall
                </a>
                <a
                  href="#linux-install"
                  className="block rounded-lg px-3 py-1.5 transition hover:bg-purple-100 hover:text-zinc-950"
                >
                  3. Linux Setup (.AppImage / .deb)
                </a>
                <a
                  href="#pairing"
                  className="block rounded-lg px-3 py-1.5 transition hover:bg-purple-100 hover:text-zinc-950"
                >
                  4. QR Pairing &amp; Connection
                </a>
                <a
                  href="#controls"
                  className="block rounded-lg px-3 py-1.5 transition hover:bg-purple-100 hover:text-zinc-950"
                >
                  5. Gaming &amp; Input Modes
                </a>
                <a
                  href="#troubleshooting"
                  className="block rounded-lg px-3 py-1.5 transition hover:bg-purple-100 hover:text-zinc-950"
                >
                  6. Troubleshooting
                </a>
              </nav>
            </div>
          </aside>

          {/* Main Documentation Content */}
          <div className="space-y-6 lg:col-span-8">
            <section className="rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-violet-600 p-6 text-white">
              <h1 className="text-3xl font-black tracking-tight">Rein Setup &amp; User Guide</h1>
              <p className="mt-2 text-sm font-medium text-purple-100">
                Everything you need to install Rein on Windows or Linux, configure your network,
                and play PC games from any browser.
              </p>
            </section>

            {/* 1. Prerequisites */}
            <section
              id="prerequisites"
              className="rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-white p-6"
            >
              <div className="mb-3 flex items-center gap-2">
                <Terminal className="h-5 w-5 text-violet-700" />
                <h2 className="text-xl font-black text-zinc-950">1. Prerequisites (GStreamer)</h2>
              </div>
              <p className="text-sm leading-relaxed text-zinc-700">
                Rein uses <strong>GStreamer</strong> on the host PC to capture your screen and audio
                with ultra-low latency before streaming via WebRTC. Install GStreamer once before
                running Rein.
              </p>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border-2 border-zinc-900 bg-stone-50 p-4">
                  <h3 className="text-sm font-bold text-zinc-950">Windows (Winget or MSVC)</h3>
                  <code className="mt-2 block overflow-x-auto rounded-lg bg-zinc-900 p-3 font-mono text-xs text-purple-200">
                    winget install GStreamer.GStreamer
                  </code>
                  <p className="mt-2 text-xs text-zinc-600">
                    If installing manually from{" "}
                    <a
                      href="https://gstreamer.freedesktop.org/download/"
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-violet-700 underline"
                    >
                      gstreamer.freedesktop.org
                    </a>
                    , choose the <strong>MSVC 64-bit Runtime</strong> and ensure{" "}
                    <code className="rounded bg-stone-200 px-1">bin\</code> is added to your system
                    PATH.
                  </p>
                </div>

                <div className="rounded-xl border-2 border-zinc-900 bg-stone-50 p-4">
                  <h3 className="text-sm font-bold text-zinc-950">Ubuntu / Debian Linux</h3>
                  <code className="mt-2 block overflow-x-auto rounded-lg bg-zinc-900 p-3 font-mono text-xs text-purple-200">
                    sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-base
                    gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-plugins-ugly
                  </code>
                </div>
              </div>
            </section>

            {/* 2. Windows Setup */}
            <section
              id="windows-install"
              className="rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-white p-6"
            >
              <div className="mb-3 flex items-center gap-2">
                <Shield className="h-5 w-5 text-violet-700" />
                <h2 className="text-xl font-black text-zinc-950">
                  2. Windows Installation &amp; Firewall
                </h2>
              </div>
              <ol className="list-inside list-decimal space-y-2 text-sm text-zinc-700">
                <li>
                  Download the latest <code className="rounded bg-stone-200 px-1">.exe</code>{" "}
                  installer from{" "}
                  <a
                    href={RELEASES_PAGE_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-violet-700 underline"
                  >
                    GitHub Releases
                  </a>
                  .
                </li>
                <li>Run the installer and launch Rein from the Start Menu or Desktop.</li>
                <li>
                  When Windows Defender Firewall prompts you, check{" "}
                  <strong>Private networks</strong> (your home Wi-Fi) and click{" "}
                  <strong>Allow access</strong>.
                </li>
                <li>
                  For virtual Xbox gamepad support in games, Rein bundles ViGEmBus/virtual input
                  support on x64 Windows.
                </li>
              </ol>
            </section>

            {/* 3. Linux Setup */}
            <section
              id="linux-install"
              className="rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-white p-6"
            >
              <h2 className="mb-3 text-xl font-black text-zinc-950">3. Linux Installation</h2>
              <div className="space-y-3 text-sm text-zinc-700">
                <div>
                  <h3 className="font-bold text-zinc-950">Option A: AppImage (Any Distro)</h3>
                  <code className="mt-1.5 block overflow-x-auto rounded-lg bg-zinc-900 p-3 font-mono text-xs text-purple-200">
                    chmod +x Rein-*.AppImage &amp;&amp; ./Rein-*.AppImage
                  </code>
                </div>
                <div>
                  <h3 className="font-bold text-zinc-950">Option B: Debian / Ubuntu (.deb)</h3>
                  <code className="mt-1.5 block overflow-x-auto rounded-lg bg-zinc-900 p-3 font-mono text-xs text-purple-200">
                    sudo dpkg -i Rein-*.deb
                  </code>
                </div>
                <p className="text-xs text-zinc-600">
                  Note: For virtual mouse/keyboard/gamepad injection on Linux, ensure your user has
                  access to <code className="rounded bg-stone-200 px-1">/dev/uinput</code>.
                </p>
              </div>
            </section>

            {/* 4. QR Pairing */}
            <section
              id="pairing"
              className="rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-white p-6"
            >
              <div className="mb-3 flex items-center gap-2">
                <Wifi className="h-5 w-5 text-violet-700" />
                <h2 className="text-xl font-black text-zinc-950">
                  4. QR Pairing &amp; Local Connection
                </h2>
              </div>
              <ol className="list-inside list-decimal space-y-2 text-sm text-zinc-700">
                <li>Make sure your PC and phone/tablet are on the same Wi-Fi network.</li>
                <li>Open Rein on your PC — a QR code and local URL will appear automatically.</li>
                <li>
                  Scan the QR code with your phone camera to open the Rein controller in Chrome or
                  Safari.
                </li>
                <li>
                  Your connection is secured with a pairing token so unauthorized devices cannot
                  control your PC.
                </li>
              </ol>
            </section>

            {/* 5. Gaming & Input Modes */}
            <section
              id="controls"
              className="rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-white p-6"
            >
              <div className="mb-3 flex items-center gap-2">
                <Gamepad2 className="h-5 w-5 text-violet-700" />
                <h2 className="text-xl font-black text-zinc-950">5. Gaming &amp; Input Modes</h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border-2 border-zinc-900 bg-stone-50 p-4">
                  <h3 className="text-sm font-bold text-zinc-950">Virtual Gamepad</h3>
                  <p className="mt-1 text-xs text-zinc-600">
                    Dual analog sticks, ABXY, D-pad, LB/RB, LT/RT triggers, and Start/Select for
                    PC controller games.
                  </p>
                </div>
                <div className="rounded-xl border-2 border-zinc-900 bg-stone-50 p-4">
                  <h3 className="text-sm font-bold text-zinc-950">Trackpad &amp; Gestures</h3>
                  <p className="mt-1 text-xs text-zinc-600">
                    One-finger tap (left click), two-finger tap (right click), two-finger scroll,
                    drag, and pinch-to-zoom.
                  </p>
                </div>
              </div>
            </section>

            {/* 6. Troubleshooting */}
            <section
              id="troubleshooting"
              className="rounded-2xl border-2 border-b-4 border-r-4 border-zinc-900 bg-white p-6"
            >
              <h2 className="mb-3 text-xl font-black text-zinc-950">6. Troubleshooting</h2>
              <div className="space-y-3 text-sm text-zinc-700">
                <div>
                  <h3 className="font-bold text-zinc-950">Phone cannot reach the QR URL</h3>
                  <p className="text-xs text-zinc-600">
                    Check that both devices are on the same Wi-Fi (disable guest network isolation)
                    and allow Rein / port 3000 through your PC firewall.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-zinc-950">Black screen or no video stream</h3>
                  <p className="text-xs text-zinc-600">
                    Verify GStreamer is installed and <code className="rounded bg-stone-200 px-1">gst-launch-1.0</code>{" "}
                    is available in your terminal PATH.
                  </p>
                </div>
                <div className="pt-2">
                  <a
                    href={`${REPO_URL}/issues`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border-2 border-zinc-900 bg-purple-100 px-3.5 py-2 text-xs font-bold text-zinc-900 transition hover:bg-purple-200"
                  >
                    <span>Still stuck? Open an issue on GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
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
