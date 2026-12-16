"use client";

import {
  BookOpen,
  Download,
  Gamepad2,
  Github,
  Layers,
  Menu,
  Play,
  Star,
  Wrench,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import SectionLink from "@/components/ui/SectionLink";
import { BASE_PATH } from "@/lib/paths";
import { REPO_URL } from "@/lib/releases";

interface NavbarProps {
  stars?: number | null;
  downloadHref?: string;
}

const NAV_ITEMS = [
  { label: "Features", href: "/#features", icon: Gamepad2 },
  { label: "Demo", href: "/#demo", icon: Play },
  { label: "Stack", href: "/#stack", icon: Layers },
  { label: "Setup", href: "/#install", icon: Wrench },
  { label: "Docs", href: "/docs", icon: BookOpen },
];

// Plain <a> tags don't get Next.js's base path added, so include it for the fallback link
const DEFAULT_DOWNLOAD_HREF = `${BASE_PATH}/#downloads`;

export default function Navbar({ stars, downloadHref = DEFAULT_DOWNLOAD_HREF }: NavbarProps) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close the mobile menu with Escape or when the screen grows to desktop width
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);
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
      className="sticky top-3 z-40 mx-auto w-full max-w-6xl px-4 drop-shadow-xl sm:px-6"
    >
      <div
        className={`chamfer-box p-0.5 shadow-lg transition-colors duration-200 ${
          scrolled ? "rein-frame-accent" : "rein-frame"
        }`}
      >
        <div className="chamfer-box-inner rein-surface relative px-5 py-2.5 sm:px-7">
          <div className="flex items-center justify-between gap-2">
            {/* Brand */}
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <motion.img
                src={`${BASE_PATH}/app_icon/Icon.svg`}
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
              className="rein-surface-alt rein-divider hidden items-center gap-1 border p-1 font-mono text-xs font-bold lg:flex"
            >
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isHovered = hovered === item.label;
                return (
                  <SectionLink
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
                  </SectionLink>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-1.5 font-mono text-xs font-bold sm:gap-2">
              <ThemeSwitcher />

              <motion.a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -1 }}
                whileTap={{ y: 1 }}
                className="chamfer-btn rein-frame inline-block p-0.5 transition-colors"
                aria-label="GitHub repository"
              >
                <span className="chamfer-btn-inner rein-surface-alt rein-text inline-flex items-center gap-1.5 px-2.5 py-1.5 uppercase sm:px-3">
                  <Github className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">GITHUB</span>
                  {typeof stars === "number" && stars > 0 && (
                    <span className="rein-accent-bg hidden items-center gap-1 px-1.5 py-0.5 sm:inline-flex">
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
                className="chamfer-btn rein-accent-bg inline-flex items-center gap-1.5 px-3 py-2 uppercase transition-colors sm:px-4"
                aria-label="Download Rein"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">DOWNLOAD</span>
              </motion.a>

              <button
                type="button"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                className="chamfer-btn rein-frame inline-block p-0.5 transition-colors lg:hidden"
              >
                <span className="chamfer-btn-inner rein-surface-alt rein-text inline-flex items-center justify-center px-2.5 py-1.5">
                  {menuOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
                </span>
              </button>
            </div>
          </div>

          <motion.span
            aria-hidden="true"
            style={{ scaleX }}
            className="rein-pink-bg pointer-events-none absolute right-0 bottom-0 left-0 h-0.5 origin-left"
          />
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40 lg:hidden"
                  aria-hidden="true"
                  onClick={() => setMenuOpen(false)}
                />
                <motion.nav
                  id="mobile-nav"
                  key="mobile-nav"
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="fixed inset-x-4 top-20 z-50 mx-auto max-w-6xl drop-shadow-2xl lg:hidden"
                >
                  <div className="chamfer-box rein-frame-accent p-0.5">
                    <div className="chamfer-box-inner rein-surface p-4">
                      <ul className="grid grid-cols-2 gap-2 font-mono text-xs font-bold">
                        {NAV_ITEMS.map((item) => {
                          const Icon = item.icon;
                          return (
                            <li key={item.label}>
                              <SectionLink
                                href={item.href}
                                onBeforeNavigate={() => setMenuOpen(false)}
                                className="rein-surface-alt rein-divider rein-text flex items-center gap-2 border px-3 py-2.5 uppercase"
                              >
                                <Icon className="rein-pink-text h-3.5 w-3.5" />
                                {item.label}
                              </SectionLink>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </motion.nav>
              </>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </motion.header>
  );
}
