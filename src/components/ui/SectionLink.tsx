"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent, ReactNode } from "react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

interface SectionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** A route ("/docs") or a home-page section ("/#stack"). */
  href: string;
  children: ReactNode;
  /** Runs before scrolling, e.g. to close the mobile menu. Scrolling waits for it to finish. */
  onBeforeNavigate?: () => void;
}

/**
 * Link that works for home-page sections under the GitHub Pages base path.
 * - On the home page, "/#stack" scrolls to the section.
 * - On other pages, it does a normal page load of "<base>/#stack", so the browser
 *   lands on the section (Next.js drops the hash for "/Rein-site#stack").
 * - Other routes use Next.js <Link>.
 */
export default function SectionLink({ href, children, onClick, onBeforeNavigate, ...rest }: SectionLinkProps) {
  const pathname = usePathname();

  if (!href.startsWith("/#")) {
    return (
      <Link
        href={href}
        onClick={(e) => {
          onBeforeNavigate?.();
          onClick?.(e);
        }}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const id = href.slice(2);
  const onHome = pathname === "/";

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (!onHome || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const scroll = () => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    };
    if (onBeforeNavigate) {
      onBeforeNavigate();
      // Wait for layout changes (e.g. the mobile menu collapsing) before measuring
      window.setTimeout(scroll, 260);
    } else {
      scroll();
    }
  };

  return (
    <a href={onHome ? `#${id}` : `${BASE_PATH}/#${id}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
