import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { BASE_PATH } from "@/lib/paths";
import "./globals.css";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const siteUrl = new URL("https://holyarsenic.github.io/Rein-site/");
const socialCard = {
  url: "./marketing/rein/social-card.png",
  width: 1200,
  height: 630,
  alt: "Rein by AOSSIE. Your PC, from any browser. Pixel-art laptop and phone mirror the same screen.",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Rein - Wireless PC Gamepad, Trackpad & 120 FPS Screen Mirror | AOSSIE",
  description:
    "Turn your phone, tablet, or laptop into a wireless PC gamepad, multi-touch trackpad, keyboard, and 120 FPS screen mirror over local Wi-Fi — right in Chrome or Safari with zero phone app. Open source under AOSSIE.",
  keywords: [
    "Rein",
    "AOSSIE",
    "wireless PC gamepad",
    "phone as PC controller",
    "browser remote desktop",
    "virtual Xbox controller",
    "mobile trackpad for PC",
    "120 FPS screen mirror",
    "local Wi-Fi remote control",
    "GStreamer WebRTC",
    "ViGEmBus",
    "uinput",
    "Wayland remote input",
    "Windows remote desktop",
    "Linux remote desktop",
    "QR code pairing",
    "open source",
  ],
  authors: [{ name: "AOSSIE", url: "https://aossie.org" }],
  openGraph: {
    title: "Rein - Wireless PC Gamepad, Trackpad & Screen Mirror",
    description:
      "Control your Windows or Linux PC and play controller games from any mobile or desktop browser over local Wi-Fi. No phone app required.",
    type: "website",
    siteName: "Rein by AOSSIE",
    url: siteUrl,
    images: [socialCard],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rein - Wireless PC Gamepad, Trackpad & Screen Mirror",
    description:
      "Turn your phone or tablet into a wireless Xbox gamepad, trackpad, keyboard, and 120 FPS screen mirror in any browser.",
    images: [socialCard],
  },
  icons: {
    icon: `${BASE_PATH}/app_icon/Icon.svg`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dracula"
      suppressHydrationWarning
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <head>
        <script
          // Apply the saved theme before first paint so reloads don't flash Dracula
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("rein-theme");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
