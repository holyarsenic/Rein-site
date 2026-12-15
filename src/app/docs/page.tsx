import {
  ArrowLeft,
  BookOpen,
  Download,
  ExternalLink,
  Gamepad2,
  LifeBuoy,
  type LucideIcon,
  Monitor,
  QrCode,
  Shield,
  Terminal,
  Wifi,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import CopyCodeBlock from "@/components/ui/CopyCodeBlock";
import { BASE_PATH } from "@/lib/paths";
import { DISCORD_URL, RELEASES_PAGE_URL, REPO_URL } from "@/lib/releases";

export const metadata: Metadata = {
  title: "Rein Docs - Setup, GStreamer, Firewall & QR Pairing Guide | AOSSIE",
  description:
    "Step-by-step setup documentation for Rein on Windows and Linux: GStreamer 1.0 prerequisites, ViGEmBus, /dev/uinput, firewall ports (3000/TCP and 4000-4050/UDP), QR pairing, and troubleshooting.",
  keywords: [
    "Rein docs",
    "Rein setup guide",
    "GStreamer 1.0 Windows Linux",
    "ViGEmBus setup",
    "uinput permissions Linux",
    "Rein firewall ports 3000 4000",
    "Rein QR pairing",
    "AOSSIE Rein documentation",
  ],
  openGraph: {
    title: "Rein Docs - Setup, GStreamer, Firewall & QR Pairing Guide",
    description:
      "Install Rein on Windows or Linux, configure GStreamer and firewall ports, and connect any mobile or desktop browser over local Wi-Fi.",
    type: "website",
    siteName: "Rein by AOSSIE",
  },
};

const WIKI_URL = `${REPO_URL}/wiki`;
const VIGEMBUS_URL = "https://github.com/nefarius/ViGEmBus/releases";
const GSTREAMER_DOWNLOAD_URL = "https://gstreamer.freedesktop.org/download/";

const DOC_SECTIONS = [
  { href: "#requirements", label: "01. Requirements" },
  { href: "#prerequisites", label: "02. Install GStreamer" },
  { href: "#windows-install", label: "03. Windows Setup" },
  { href: "#linux-install", label: "04. Linux Setup" },
  { href: "#firewall", label: "05. Firewall & Ports" },
  { href: "#pairing", label: "06. Connect a Device" },
  { href: "#controls", label: "07. Using Rein" },
  { href: "#troubleshooting", label: "08. Troubleshooting" },
];

const UINPUT_SETUP = `sudo groupadd -f uinput

sudo tee /etc/udev/rules.d/99-rein.rules <<EOF
KERNEL=="uinput", MODE="0660", GROUP="uinput"
EOF

sudo usermod -aG uinput $USER

sudo udevadm control --reload-rules
sudo udevadm trigger`;

const NIXOS_GSTREAMER = `gst_all_1.gstreamer
gst_all_1.gst-plugins-base
gst_all_1.gst-plugins-good
gst_all_1.gst-plugins-bad
gst_all_1.gst-plugins-ugly
gst_all_1.gst-libav`;

const NIXOS_FIREWALL = `networking.firewall = {
  allowedTCPPorts = [ 3000 ];
  allowedUDPPortRanges = [
    { from = 4000; to = 4050; }
  ];
};`;

const linkClass = "rein-pink-text font-semibold underline break-words";
const codeClass = "rein-surface-alt rein-accent-text px-1 break-all";

function DocSection({
  id,
  number,
  title,
  icon: Icon,
  children,
}: {
  id: string;
  number: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 chamfer-box rein-frame min-w-0 p-0.5">
      <div className="chamfer-box-inner rein-surface p-4 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2.5">
          <span className="rein-accent-bg px-2 py-0.5 font-mono text-xs font-bold">
            {number}
          </span>
          <Icon className="rein-pink-text h-5 w-5 shrink-0" />
          <h2 className="font-display rein-text text-lg font-bold uppercase sm:text-xl">
            {title}
          </h2>
        </div>
        <div className="rein-muted min-w-0 space-y-3 text-sm leading-relaxed">{children}</div>
      </div>
    </section>
  );
}

function Callout({ children }: { children: ReactNode }) {
  return (
    <div
      className="rein-surface-alt rein-muted border-l-4 p-3 text-xs leading-relaxed"
      style={{ borderColor: "var(--rein-pink)" }}
    >
      {children}
    </div>
  );
}

function FeatureCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rein-surface-alt rein-divider border p-4">
      <h3 className="rein-text text-sm font-bold">{title}</h3>
      <div className="rein-muted mt-1 text-xs leading-relaxed">{children}</div>
    </div>
  );
}

function Problem({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="rein-text font-bold">{title}</h3>
      <div className="rein-muted text-xs leading-relaxed">{children}</div>
    </div>
  );
}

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
            <img src={`${BASE_PATH}/aossie-logo.png`} alt="AOSSIE" className="h-4 w-4 object-contain" />
            <span>OFFICIAL REIN DOCS • UNDER AOSSIE</span>
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Sidebar Navigation */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="sticky top-24 space-y-4">
              <div className="chamfer-box rein-frame p-0.5">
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
                        className="rein-nav-link block px-3 py-1.5 transition"
                      >
                        {sec.label}
                      </a>
                    ))}
                  </nav>

                  <div className="rein-divider mt-4 border-t pt-4">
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

              {/* Quick reference — fills the sidebar column on desktop */}
              <div className="hidden chamfer-box rein-frame-accent p-0.5 lg:block">
                <div className="chamfer-box-inner rein-surface-alt rein-text p-5">
                  <div className="rein-divider mb-3 flex items-center gap-2 border-b pb-2.5">
                    <LifeBuoy className="rein-pink-text h-4 w-4" />
                    <h2 className="font-mono text-xs font-bold tracking-wider uppercase">
                      QUICK REFERENCE
                    </h2>
                  </div>
                  <dl className="space-y-2 font-mono text-xs">
                    <div>
                      <dt className="rein-accent-text font-bold">PAIRING (QR CODE)</dt>
                      <dd className="rein-muted">localhost:3000/settings</dd>
                    </div>
                    <div>
                      <dt className="rein-accent-text font-bold">OPEN PORTS</dt>
                      <dd className="rein-muted">3000/TCP · 4000–4050/UDP</dd>
                    </div>
                    <div>
                      <dt className="rein-accent-text font-bold">DIAGNOSTICS</dt>
                      <dd className="rein-muted">localhost:3000/debug</dd>
                    </div>
                  </dl>
                  <div className="rein-divider mt-4 grid grid-cols-3 gap-2 border-t pt-3 font-mono text-xs font-bold uppercase">
                    <a
                      href={WIKI_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="rein-surface rein-divider rein-text inline-flex items-center justify-center gap-1.5 border px-2 py-2 transition"
                    >
                      WIKI
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={DISCORD_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="rein-surface rein-divider rein-text inline-flex items-center justify-center gap-1.5 border px-2 py-2 transition"
                    >
                      DISCORD
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <a
                      href={`${REPO_URL}/issues`}
                      target="_blank"
                      rel="noreferrer"
                      className="rein-surface rein-divider rein-text inline-flex items-center justify-center gap-1.5 border px-2 py-2 transition"
                    >
                      ISSUES
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Documentation Content */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            <section className="chamfer-box rein-frame-accent p-0.5">
              <div className="chamfer-box-inner rein-surface-alt rein-text p-5 sm:p-8">
                <span className="rein-pink-text font-mono text-xs font-bold">
                  REIN DOCUMENTATION
                </span>
                <h1 className="font-display rein-text mt-2 text-3xl font-bold tracking-tight uppercase sm:text-4xl">
                  Rein Setup &amp; User Guide
                </h1>
                <p className="rein-muted mt-2 text-sm leading-relaxed">
                  Install Rein on a Windows or Linux PC, open the right firewall ports, and connect
                  from a browser on your phone, tablet, or another computer to view and control the
                  host&apos;s desktop.
                </p>
              </div>
            </section>

            {/* 1. Requirements */}
            <DocSection id="requirements" number="01" title="Requirements" icon={Monitor}>
              <ul className="list-inside list-disc space-y-1.5">
                <li>
                  <strong className="rein-text">Host:</strong> Windows or Linux. macOS is not supported as a host.
                </li>
                <li>
                  <strong className="rein-text">GStreamer 1.0</strong> installed on the host, with{" "}
                  <code className={codeClass}>gst-launch-1.0</code> on your PATH.
                </li>
                <li>
                  <strong className="rein-text">Client:</strong> any modern web browser on a phone, tablet, or computer.
                  No separate client app is needed.
                </li>
                <li>Host and client on the same local network.</li>
                <li>
                  <strong className="rein-text">Virtual gamepad:</strong> the ViGEmBus driver on Windows, or access to{" "}
                  <code className={codeClass}>/dev/uinput</code> on Linux.
                </li>
                <li>
                  <strong className="rein-text">Linux on Wayland:</strong> a working PipeWire + XDG Desktop Portal setup
                  for screen capture (usually provided by your desktop environment).
                </li>
              </ul>
            </DocSection>

            {/* 2. GStreamer */}
            <DocSection id="prerequisites" number="02" title="Install GStreamer" icon={Terminal}>
              <p>
                Rein uses a system-installed <strong className="rein-text">GStreamer 1.0</strong> to capture your screen
                and encode H.264 video and Opus audio before sending it over WebRTC. You need the{" "}
                <strong className="rein-text">base, good, bad, and ugly</strong> plugin sets, plus libav.
              </p>
              <CopyCodeBlock
                label="Debian / Ubuntu"
                command={"sudo apt-get install -y \\\n  gstreamer1.0-tools \\\n  gstreamer1.0-plugins-base \\\n  gstreamer1.0-plugins-good \\\n  gstreamer1.0-plugins-bad \\\n  gstreamer1.0-plugins-ugly \\\n  gstreamer1.0-libav"}
              />
              <CopyCodeBlock
                label="Arch / Manjaro"
                command={"sudo pacman -S --needed \\\n  gstreamer \\\n  gst-plugins-base \\\n  gst-plugins-good \\\n  gst-plugins-bad \\\n  gst-plugins-ugly \\\n  gst-libav"}
              />
              <CopyCodeBlock
                label="Fedora / RHEL"
                command={"sudo dnf install -y \\\n  gstreamer1 \\\n  gstreamer1-plugins-base \\\n  gstreamer1-plugins-good \\\n  gstreamer1-plugins-bad-free \\\n  gstreamer1-plugins-ugly \\\n  gstreamer1-libav"}
              />
              <CopyCodeBlock
                label="NixOS (shell.nix / devShell packages)"
                command={NIXOS_GSTREAMER}
                showPrompt={false}
              />
              <div className="rein-surface-alt rein-divider rein-muted border p-4 text-xs leading-relaxed">
                <p className="rein-text mb-1 text-sm font-bold">Windows</p>
                Download the official <strong className="rein-text">MSVC 64-bit</strong> installers from{" "}
                <a href={GSTREAMER_DOWNLOAD_URL} target="_blank" rel="noreferrer" className={linkClass}>
                  gstreamer.freedesktop.org
                </a>
                . Install both the <strong className="rein-text">runtime</strong> and <strong className="rein-text">development</strong>{" "}
                packages and choose the <strong className="rein-text">Complete</strong> install type so all plugins are
                included. Then add{" "}
                <code className={codeClass}>C:\gstreamer\1.0\msvc_x86_64\bin</code> (or your
                install path) to your system PATH.
              </div>
              <CopyCodeBlock label="Verify the installation" command="gst-launch-1.0 --version" />
            </DocSection>

            {/* 3. Windows Setup */}
            <DocSection id="windows-install" number="03" title="Windows Setup" icon={Shield}>
              <ol className="list-inside list-decimal space-y-2">
                <li>
                  Download the latest <code className={codeClass}>.exe</code> installer from{" "}
                  <a href={RELEASES_PAGE_URL} target="_blank" rel="noreferrer" className={linkClass}>
                    GitHub Releases
                  </a>
                  .
                </li>
                <li>Run the installer and open Rein from the Start Menu or Desktop.</li>
                <li>
                  If Windows Defender Firewall prompts you, allow Rein on{" "}
                  <strong className="rein-text">Private networks</strong>. Make sure the ports in{" "}
                  <a href="#firewall" className={linkClass}>
                    Firewall &amp; Ports
                  </a>{" "}
                  are allowed.
                </li>
                <li>
                  For the virtual gamepad, install the{" "}
                  <a href={VIGEMBUS_URL} target="_blank" rel="noreferrer" className={linkClass}>
                    ViGEmBus driver
                  </a>
                  . Rein emulates an Xbox 360 controller through it.
                </li>
              </ol>
              <Callout>
                ViGEmBus is a separate kernel driver and is <strong className="rein-text">not</strong> installed with
                Rein. Without it, virtual gamepad input is disabled. Mouse and keyboard still work.
              </Callout>
            </DocSection>

            {/* 4. Linux Setup */}
            <DocSection id="linux-install" number="04" title="Linux Setup (.AppImage)" icon={Terminal}>
              <p>
                Download the <code className={codeClass}>.AppImage</code> from{" "}
                <a href={RELEASES_PAGE_URL} target="_blank" rel="noreferrer" className={linkClass}>
                  GitHub Releases
                </a>
                , make it executable, and run it:
              </p>
              <CopyCodeBlock
                label="Run the AppImage"
                command="chmod +x Rein-*.AppImage && ./Rein-*.AppImage"
              />
              <p>
                Rein injects mouse, keyboard, and gamepad input through the virtual input device{" "}
                <code className={codeClass}>/dev/uinput</code>, so your user needs permission to
                access it. A recommended setup:
              </p>
              <CopyCodeBlock label="Grant /dev/uinput access" command={UINPUT_SETUP} />
              <p>
                <strong className="rein-text">Log out and back in</strong> afterwards, then check the permissions:
              </p>
              <CopyCodeBlock label="Verify" command="ls -l /dev/uinput" />
              <p className="rein-muted text-xs">
                The output should look like{" "}
                <code className={codeClass}>crw-rw---- 1 root uinput ... /dev/uinput</code>.
              </p>
              <Callout>
                On <strong className="rein-text">Wayland</strong>, screen capture goes through PipeWire and the XDG
                Desktop Portal. On <strong className="rein-text">X11</strong>, Rein captures the display directly.
              </Callout>
            </DocSection>

            {/* 5. Firewall */}
            <DocSection id="firewall" number="05" title="Firewall & Ports" icon={Wifi}>
              <p>Allow these incoming connections on the host:</p>
              <ul className="list-inside list-disc space-y-1">
                <li>
                  <strong className="rein-text">3000/TCP</strong> — web client, HTTP API, and signaling
                </li>
                <li>
                  <strong className="rein-text">4000–4050/UDP</strong> — WebRTC media and input channels
                </li>
              </ul>
              <CopyCodeBlock
                label="Linux (UFW)"
                command={"sudo ufw allow 3000/tcp\nsudo ufw allow 4000:4050/udp"}
              />
              <CopyCodeBlock
                label="NixOS (configuration.nix)"
                command={NIXOS_FIREWALL}
                showPrompt={false}
              />
              <Callout>
                If 3000/TCP is open but the UDP range is blocked, the page loads but video and input
                won&apos;t connect. Port <strong className="rein-text">5004/UDP</strong> is an internal loopback relay
                between GStreamer and Rein — do <strong className="rein-text">not</strong> expose it.
              </Callout>
              <p className="rein-muted text-xs">
                You can change the server port in the host settings. If you do, open that port
                instead of 3000.
              </p>
            </DocSection>

            {/* 6. Pairing */}
            <DocSection id="pairing" number="06" title="Connect a Device" icon={QrCode}>
              <ol className="list-inside list-decimal space-y-2">
                <li>Put the host PC and your phone, tablet, or laptop on the same network.</li>
                <li>
                  On the host, open Rein&apos;s Settings page:{" "}
                  <code className={codeClass}>http://localhost:3000/settings</code>.
                </li>
                <li>
                  Scan the QR code with your device, or copy the connection link shown there and
                  open it on any device on the same network.
                </li>
                <li>Rein opens in the browser. Choose Trackpad or Gamepad to start.</li>
              </ol>
              <Callout>
                The QR code and link carry an <strong className="rein-text">access token</strong> that marks the device
                as yours, so others on your network can&apos;t control your PC. Opening the Rein
                address directly on a new device shows <em>&quot;Disconnected from host&quot;</em> —
                scan the QR code first.
              </Callout>
              <p className="rein-muted text-xs">
                Several devices can connect at once. They all share the host&apos;s existing
                desktop session.
              </p>
            </DocSection>

            {/* 7. Using Rein */}
            <DocSection id="controls" number="07" title="Using Rein" icon={Gamepad2}>
              <div className="grid gap-3 sm:grid-cols-2">
                <FeatureCard title="Trackpad & Gestures">
                  Move the pointer with relative trackpad gestures. Tap with one, two, or three
                  fingers for left, right, or middle click; two-finger scroll; pinch to zoom; and
                  double-tap and drag. A separate scroll mode allows one-finger scrolling.
                </FeatureCard>
                <FeatureCard title="Direct Touch & Mouse">
                  Tap the mirrored screen to click at that exact spot. From a desktop browser you
                  can use your mouse with pointer lock.
                </FeatureCard>
                <FeatureCard title="Keyboard">
                  Type with your device&apos;s on-screen keyboard (IME composition supported) or a
                  physical keyboard in a desktop browser. The key dock has sticky Ctrl/Alt/Shift/Meta
                  modifiers, navigation keys, F1–F12, and media keys.
                </FeatureCard>
                <FeatureCard title="Virtual Gamepad">
                  Two analog sticks with stick clicks, D-pad, face buttons, LB/RB, LT/RT, and
                  Start/Select. Move and resize control groups; the layout is saved in your
                  browser.
                </FeatureCard>
                <FeatureCard title="Screen Mirror & Audio">
                  Show or hide the mirrored view, go full screen, and mute or unmute without
                  disabling input. Desktop audio streams with Opus and starts muted because of
                  browser autoplay rules.
                </FeatureCard>
                <FeatureCard title="Clipboard & Files">
                  Copy host clipboard text to your device or paste device text into the host
                  (reading the device clipboard needs browser permission and a secure context).
                  Browse the host&apos;s shared folder, upload files up to 512 MB each, and
                  download files.
                </FeatureCard>
                <FeatureCard title="Client Settings">
                  Eight light and dark themes, pointer sensitivity, scroll direction, gamepad
                  layout, audio, mirror visibility, and Keep Awake (needs browser wake-lock
                  support).
                </FeatureCard>
                <FeatureCard title="Host Settings">
                  Server port, shared directory, stream quality (Performance, Balanced, or
                  Quality), and frame-rate limit (24, 30, 60, 120 FPS, or unlimited). Some changes
                  need a host restart.
                </FeatureCard>
              </div>
            </DocSection>

            {/* 8. Troubleshooting */}
            <DocSection id="troubleshooting" number="08" title="Troubleshooting" icon={Wrench}>
              <Problem title='Device shows "Disconnected from host"'>
                You opened the Rein address without the access token. Scan the QR code (or use the
                link) from <code className={codeClass}>localhost:3000/settings</code> on the host.
              </Problem>
              <Problem title="Device can't reach the Rein page">
                Make sure both devices are on the same network and that it isn&apos;t a guest
                network with client (AP) isolation. Allow 3000/TCP through the host firewall.
              </Problem>
              <Problem title="Page loads but there's a black screen or no input">
                Open 4000–4050/UDP on the host for WebRTC. Check that GStreamer is installed with
                all plugin sets and that <code className={codeClass}>gst-launch-1.0 --version</code>{" "}
                works in a terminal. On Wayland, check that PipeWire and the XDG Desktop Portal are
                running.
              </Problem>
              <Problem title="No sound">
                Audio starts muted because of browser autoplay rules — tap unmute in the client.
              </Problem>
              <Problem title="Gamepad doesn't work in games">
                On Windows, install the ViGEmBus driver. On Linux, set up{" "}
                <code className={codeClass}>/dev/uinput</code> access as described in Linux Setup.
              </Problem>
              <Problem title="Mouse or keyboard doesn't move on Linux">
                Your user can&apos;t access <code className={codeClass}>/dev/uinput</code>. Run the
                setup commands above and log out and back in.
              </Problem>
              <Problem title="Testing inside a virtual machine">
                Set the VM&apos;s network adapter to <strong>Bridged Adapter</strong> (not NAT) on
                your active Wi-Fi or Ethernet interface so other devices can reach it.
              </Problem>
              <Problem title="Need more detail?">
                Open Rein&apos;s <code className={codeClass}>/debug</code> page for connection
                status, throughput and latency charts, and server/client logs.
              </Problem>
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={`${REPO_URL}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  className="chamfer-btn rein-frame inline-block p-0.5 transition"
                >
                  <span className="chamfer-btn-inner rein-accent-bg inline-flex items-center gap-1.5 px-4 py-2 font-mono text-xs font-bold uppercase">
                    <span>STILL STUCK? OPEN AN ISSUE</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
                <a
                  href={WIKI_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="rein-surface-alt rein-divider rein-text inline-flex items-center gap-1.5 border px-4 py-2 font-mono text-xs font-bold uppercase transition hover:opacity-80"
                >
                  <span>ARCHITECTURE WIKI</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </DocSection>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
