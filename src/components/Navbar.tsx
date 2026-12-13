"use client";

import { BookOpen, Download, Github, Star } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { REPO_URL } from "@/lib/releases";

interface NavbarProps {
  version?: string;
  stars?: number | null;
  downloadHref?: string;
}

export default function Navbar({ version, stars, downloadHref = "/#downloads" }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="sticky top-3 z-40 mx-auto w-full max-w-5xl px-4 sm:px-6"
    >
      <div className="flex items-center justify-between rounded-2xl border border-purple-200/80 bg-purple-50/80 px-4 py-2.5 shadow-lg shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl">
        <Link href="/" className="flex items-center gap-2.5 font-bold text-zinc-900">
          <img src="./app_icon/Icon.svg" alt="Rein" className="h-8 w-8" />
          <span className="text-lg font-extrabold tracking-tight text-zinc-950">Rein</span>
          {version && (
            <span className="rounded-full border border-violet-200 bg-violet-100/80 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
              {version}
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-1 rounded-xl bg-zinc-900/5 p-1 text-xs font-semibold text-zinc-700 md:flex">
          <Link
            href="/#features"
            className="rounded-lg px-3 py-1.5 transition hover:bg-white/80 hover:text-violet-700"
          >
            Features
          </Link>
          <Link
            href="/#demo"
            className="rounded-lg px-3 py-1.5 transition hover:bg-white/80 hover:text-violet-700"
          >
            Demo
          </Link>
          <Link
            href="/#stack"
            className="rounded-lg px-3 py-1.5 transition hover:bg-white/80 hover:text-violet-700"
          >
            Tech Stack
          </Link>
          <Link
            href="/#install"
            className="rounded-lg px-3 py-1.5 transition hover:bg-white/80 hover:text-violet-700"
          >
            Install
          </Link>
          <Link
            href="/docs"
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition hover:bg-white/80 hover:text-violet-700"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Docs</span>
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-white/80 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition hover:bg-white"
          >
            <Github className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">GitHub</span>
            {typeof stars === "number" && stars > 0 && (
              <span className="inline-flex items-center gap-1 rounded-md bg-violet-100 px-1.5 py-0.5 text-xs font-bold text-violet-700">
                <Star className="h-3 w-3 fill-violet-600 text-violet-600" />
                {stars}
              </span>
            )}
          </a>
          <motion.a
            href={downloadHref}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-violet-700"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
