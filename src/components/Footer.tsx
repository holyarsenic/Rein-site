import { ExternalLink, Github, MessageCircle } from "lucide-react";
import Link from "next/link";
import { AOSSIE_URL, DISCORD_URL, REPO_URL } from "@/lib/releases";
import SectionLink from "@/components/ui/SectionLink";
import { BASE_PATH } from "@/lib/paths";

export default function Footer() {
  return (
    <footer className="mx-auto mb-10 w-full max-w-6xl px-4 drop-shadow-lg sm:px-6">
      <div className="chamfer-box rein-frame p-0.5">
        <div className="chamfer-box-inner rein-surface p-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <img src={`${BASE_PATH}/app_icon/Icon.svg`} alt="Rein" className="h-8 w-8" />
                <div className="rein-divider h-6 w-px border-l" />
                <div className="rounded bg-white p-1">
                  <img src={`${BASE_PATH}/aossie-logo.png`} alt="AOSSIE" className="h-6 w-6 object-contain" />
                </div>
                <div>
                  <span className="font-display rein-text text-base font-bold tracking-wide uppercase">
                    REIN
                  </span>
                  <p className="font-mono text-xs font-semibold rein-pink-text">
                    OPEN SOURCE PROJECT UNDER AOSSIE
                  </p>
                </div>
              </div>
              <p className="rein-muted mt-3 max-w-sm text-sm leading-relaxed">
                View and control your Windows or Linux PC from a phone, tablet, or laptop browser —
                screen mirroring, trackpad, keyboard, and virtual gamepad over your local network.
              </p>
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold tracking-wider rein-text uppercase">
                EXPLORE
              </h3>
              <ul className="rein-muted mt-3 space-y-2.5 font-mono text-xs font-semibold">
                <li>
                  <SectionLink href="/#downloads" className="hover:underline">
                    &gt; DOWNLOAD REIN
                  </SectionLink>
                </li>
                <li>
                  <SectionLink href="/#features" className="hover:underline">
                    &gt; FEATURES
                  </SectionLink>
                </li>
                <li>
                  <SectionLink href="/#demo" className="hover:underline">
                    &gt; DEMO VIDEO
                  </SectionLink>
                </li>
                <li>
                  <Link href="/docs" className="rein-pink-text hover:underline">
                    &gt; DOCUMENTATION
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold tracking-wider rein-text uppercase">
                COMMUNITY
              </h3>
              <ul className="rein-muted mt-3 space-y-2.5 font-mono text-xs font-semibold">
                <li>
                  <a
                    href={DISCORD_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline"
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
                    className="inline-flex items-center gap-1.5 hover:underline"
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
                    className="inline-flex items-center gap-1 hover:underline"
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
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>AOSSIE.ORG</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="rein-divider rein-muted mt-8 flex flex-col items-center justify-between gap-2 border-t pt-5 font-mono text-xs sm:flex-row">
            <span>REIN • BUILT UNDER AOSSIE</span>
            <span>WINDOWS &amp; LINUX HOSTS • BROWSER CLIENT</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
