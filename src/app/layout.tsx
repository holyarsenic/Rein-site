import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rein — Wireless Remote Desktop, Trackpad & Gamepad",
  description:
    "Control your Windows or Linux PC from any phone, tablet, or browser over local Wi-Fi. Screen mirroring, trackpad, keyboard, virtual gamepad, and file sharing.",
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
    <html lang="en" className="dark">
      <body className="bg-[#0d0f14] text-zinc-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        {children}
      </body>
    </html>
  );
}
