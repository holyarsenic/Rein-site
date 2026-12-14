import { ExternalLink, Github, MessageCircle } from "lucide-react";
import Link from "next/link";
import { AOSSIE_URL, DISCORD_URL, REPO_URL } from "@/lib/releases";

export default function Footer() {
  return (
    <footer className="mx-auto mb-10 w-full max-w-6xl px-4 sm:px-6">
      <div className="chamfer-box bg-zinc-900 p-0.5">
        <div className="chamfer-box-inner bg-white p-8 text-zinc-800">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <img src="./app_icon/Icon.svg" alt="Rein" className="h-8 w-8" />
                <div className="h-6 w-px bg-zinc-300" />
                <img src="./aossie-logo.png" alt="AOSSIE" className="h-8 w-8 object-contain" />
                <div>
                  <span className="font-display text-base font-bold tracking-wide text-zinc-950 uppercase">
                    REIN
                  </span>
                  <p className="font-mono text-xs font-semibold text-violet-700">
                    OPEN SOURCE PROJECT UNDER AOSSIE
                  </p>
                </div>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-600">
                View and control your Windows or Linux PC from a phone, tablet, or laptop browser —
                screen mirroring, trackpad, keyboard, and virtual gamepad over your local network.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-950 uppercase">
                EXPLORE
              </h3>
              <ul className="mt-3 space-y-2 font-mono text-xs font-semibold text-zinc-600">
                <li>
                  <Link href="/#downloads" className="hover:text-violet-700">
                    &gt; DOWNLOAD REIN
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="hover:text-violet-700">
                    &gt; FEATURES
                  </Link>
                </li>
                <li>
                  <Link href="/#demo" className="hover:text-violet-700">
                    &gt; DEMO VIDEO
                  </Link>
                </li>
                <li>
                  <Link href="/#more-features" className="hover:text-violet-700">
                    &gt; MORE FEATURES
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="text-violet-700 hover:underline">
                    &gt; DOCUMENTATION
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-950 uppercase">
                COMMUNITY
              </h3>
              <ul className="mt-3 space-y-2 font-mono text-xs font-semibold text-zinc-600">
                <li>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-violet-700"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>AOSSIE DISCORD</span>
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
                    <span>GITHUB REPO</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`${REPO_URL}/issues`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-violet-700"
                  >
                    <span>REPORT ISSUE</span>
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
                    <span>AOSSIE.ORG</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-zinc-200 pt-5 font-mono text-xs text-zinc-500 sm:flex-row">
            <span>REIN • BUILT UNDER AOSSIE</span>
            <span>WINDOWS &amp; LINUX HOSTS • BROWSER CLIENT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
