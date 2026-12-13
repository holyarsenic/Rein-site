import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Rein — Wireless Gamepad & PC Screen Mirror | AOSSIE",
  description:
    "Turn your phone or tablet into a wireless gamepad, trackpad, and low-latency PC screen mirror over local Wi-Fi. Built for gaming under AOSSIE.",
  icons: {
    icon: "./app_icon/Icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="bg-purple-50 font-sans text-zinc-900 antialiased selection:bg-violet-200 selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}
