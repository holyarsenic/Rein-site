"use client";

import { BookOpen, Download, Gamepad2, Github, Layers, Play, Sparkles, Star, Wrench } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { REPO_URL } from "@/lib/releases";

interface NavbarProps {
  version?: string;
  stars?: number | null;
  downloadHref?: string;
}

const NAV_ITEMS = [
  { label: "Features", href: "/#features", icon: Gamepad2 },
  { label: "Demo", href: "/#demo", icon: Play },
  { label: "More", href: "/#more-features", icon: Sparkles },
  { label: "Stack", href: "/#stack", icon: Layers },
  { label: "Setup", href: "/#install", icon: Wrench },
  { label: "Docs", href: "/docs", icon: BookOpen },
];

export default function Navbar({ version, stars, downloadHref = "/#downloads" }: NavbarProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6"
    >
      <div
        className={`chamfer-box p-0.5 transition-colors duration-200 ${
          scrolled
            ? "bg-violet-600 shadow-lg shadow-violet-950/15"
            : "bg-zinc-900 shadow-md shadow-violet-950/10"
        }`}
      >
        <div className="chamfer-box-inner relative flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-2.5 sm:px-5">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <motion.img
              src="./app_icon/Icon.svg"
              alt="Rein"
              animate={{ rotate: scrolled ? -8 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="h-7 w-7"
            />
            <span className="font-display text-lg font-bold tracking-wider text-zinc-950 uppercase">
              REIN
            </span>
            {version && (
              <span className="hidden items-center gap-1.5 border border-zinc-300 bg-cyan-700 px-2 py-0.5 font-mono text-xs font-bold text-white sm:inline-flex">
                <Gamepad2 className="h-3 w-3 text-white" />
                {version}
              </span>
            )}
          </Link>

          {/* Animated Sliding-Pill Nav Links */}
          <nav
            onMouseLeave={() => setHovered(null)}
            className="hidden items-center gap-1 bg-purple-50 p-1 font-mono text-xs font-bold text-zinc-800 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isHovered = hovered === item.label;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHovered(item.label)}
                  className="relative inline-flex items-center gap-1.5 px-3 py-1.5 uppercase transition-colors hover:text-violet-800"
                >
                  {isHovered && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-purple-200"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <motion.a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ y: 1 }}
              className="chamfer-btn inline-block bg-zinc-900 p-0.5 transition-colors hover:bg-violet-600"
            >
              <span className="chamfer-btn-inner inline-flex items-center gap-1.5 bg-purple-50 px-3 py-1.5 text-zinc-900 uppercase">
                <Github className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">GITHUB</span>
                {typeof stars === "number" && stars > 0 && (
                  <span className="inline-flex items-center gap-1 bg-violet-600 px-1.5 py-0.5 text-white">
                    <Star className="h-3 w-3 fill-white text-white" />
                    {stars}
                  </span>
                )}
              </span>
            </motion.a>

            <motion.a
              href={downloadHref}
              whileHover={{ y: -1 }}
              whileTap={{ y: 1 }}
              className="chamfer-btn inline-flex items-center gap-1.5 bg-violet-600 px-4 py-2 text-white uppercase transition-colors hover:bg-violet-700"
            >
              <Download className="h-3.5 w-3.5" />
              <span>DOWNLOAD</span>
            </motion.a>
          </div>

          {/* Live Scroll Progress Underline */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX }}
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-0.5 origin-left bg-violet-600"
          />
        </div>
      </div>
    </motion.header>
  );
}
