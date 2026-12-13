import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body className="bg-purple-50 text-zinc-900 antialiased selection:bg-violet-200 selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}
