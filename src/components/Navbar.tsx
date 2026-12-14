"use client";

import { BookOpen, Download, Gamepad2, Github, Layers, Play, Sparkles, Star, Wrench } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { REPO_URL } from "@/lib/releases";

interface NavbarProps {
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

export default function Navbar({ stars, downloadHref = "/#downloads" }: NavbarProps) {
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
        className={`chamfer-box p-0.5 shadow-lg transition-colors duration-200 ${
          scrolled ? "rein-frame-accent" : "rein-frame"
        }`}
      >
        <div className="chamfer-box-inner rein-surface relative flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <motion.img
              src="./app_icon/Icon.svg"
              alt="Rein"
              animate={{ rotate: scrolled ? -8 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="h-7 w-7"
            />
            <span className="font-display rein-text text-lg font-bold tracking-wider uppercase">
              REIN
            </span>
          </Link>

          {/* Animated Sliding-Pill Nav Links */}
          <nav
            onMouseLeave={() => setHovered(null)}
            className="rein-surface-alt rein-divider hidden items-center gap-1 border p-1 font-mono text-xs font-bold md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isHovered = hovered === item.label;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHovered(item.label)}
                  className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 uppercase transition-colors ${
                    isHovered ? "rein-on-accent" : "rein-text"
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="navbar-hover-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="rein-accent-bg absolute inset-0"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-3.5 w-3.5 ${
                      isHovered ? "text-current" : "rein-muted"
                    }`}
                  />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <ThemeSwitcher />

            <motion.a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -1 }}
              whileTap={{ y: 1 }}
              className="chamfer-btn rein-frame inline-block p-0.5 transition-colors"
            >
              <span className="chamfer-btn-inner rein-surface-alt rein-text inline-flex items-center gap-1.5 px-3 py-1.5 uppercase">
                <Github className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">GITHUB</span>
                {typeof stars === "number" && stars > 0 && (
                  <span className="rein-accent-bg inline-flex items-center gap-1 px-1.5 py-0.5">
                    <Star className="h-3 w-3 fill-current" />
                    {stars}
                  </span>
                )}
              </span>
            </motion.a>

            <motion.a
              href={downloadHref}
              whileHover={{ y: -1 }}
              whileTap={{ y: 1 }}
              className="chamfer-btn rein-accent-bg inline-flex items-center gap-1.5 px-4 py-2 uppercase transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>DOWNLOAD</span>
            </motion.a>
          </div>

          {/* Live Scroll Progress Underline */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX }}
            className="rein-pink-bg pointer-events-none absolute right-0 bottom-0 left-0 h-0.5 origin-left"
          />
        </div>
      </div>
    </motion.header>
  );
}
