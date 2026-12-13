import { ExternalLink, Github, MessageCircle } from "lucide-react";
import Link from "next/link";
import { AOSSIE_URL, DISCORD_URL, RELEASES_PAGE_URL, REPO_URL } from "@/lib/releases";

export default function Footer() {
  return (
    <footer className="mx-auto mb-8 w-full max-w-5xl px-4 sm:px-6">
      <div className="rounded-3xl border border-purple-200/80 bg-purple-50/80 p-8 shadow-lg shadow-violet-950/5 ring-1 ring-purple-900/5 backdrop-blur-xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src="./app_icon/Icon.svg" alt="Rein" className="h-8 w-8" />
              <div className="h-6 w-px bg-zinc-200" />
              <img src="./aossie-logo.png" alt="AOSSIE" className="h-8 w-8 object-contain" />
              <div>
                <span className="text-base font-extrabold text-zinc-950">Rein</span>
                <p className="text-xs font-semibold text-violet-700">
                  An Open Source Project under AOSSIE
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600">
              Turn your phone, tablet, or laptop into a wireless gamepad, trackpad, keyboard, and
              low-latency screen mirror over local Wi-Fi.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-zinc-900 uppercase">Explore</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-600">
              <li>
                <Link href="/#downloads" className="hover:text-violet-700">
                  Download Rein
                </Link>
              </li>
              <li>
                <Link href="/#features" className="hover:text-violet-700">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#demo" className="hover:text-violet-700">
                  Demo Video
                </Link>
              </li>
              <li>
                <Link href="/docs" className="font-semibold text-violet-700 hover:underline">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold tracking-wider text-zinc-900 uppercase">
              Community &amp; Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-600">
              <li>
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-violet-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>AOSSIE Discord</span>
                </a>
              </li>
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-violet-700"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li>
                <a
                  href={`${REPO_URL}/issues`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-violet-700"
                >
                  <span>Report an Issue</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={AOSSIE_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-violet-700"
                >
                  <span>AOSSIE Website</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-zinc-200/70 pt-6 text-xs text-zinc-500 sm:flex-row">
          <span>Rein • Built under AOSSIE (Australian Open Source Software Innovation and Education)</span>
          <span>Windows &amp; Linux Hosts • Browser Client</span>
        </div>
      </div>
    </footer>
  );
}
