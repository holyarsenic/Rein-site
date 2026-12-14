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
  title: "Rein — Browser-Based Remote Desktop, Trackpad & Gamepad | AOSSIE",
  description:
    "View and control your Windows or Linux PC from any browser on your local network: screen mirroring, audio, touch gestures, keyboard, virtual gamepad, clipboard, and file sharing. An AOSSIE open-source project.",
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
