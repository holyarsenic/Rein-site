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
