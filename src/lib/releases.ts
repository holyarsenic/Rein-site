export type HostOS = "windows" | "linux" | "unknown";

export interface ReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

export interface LatestReleaseInfo {
  version: string;
  releaseUrl: string;
  windowsInstaller: ReleaseAsset | null;
  linuxAppImage: ReleaseAsset | null;
  linuxDeb: ReleaseAsset | null;
}

export const REPO_URL = "https://github.com/AOSSIE-Org/Rein";
export const RELEASES_PAGE_URL = "https://github.com/AOSSIE-Org/Rein/releases/latest";
export const DISCORD_URL = "https://discord.gg/hjUhu33uAn";
export const AOSSIE_URL = "https://aossie.org";
const LATEST_RELEASE_API = "https://api.github.com/repos/AOSSIE-Org/Rein/releases/latest";
const REPO_API = "https://api.github.com/repos/AOSSIE-Org/Rein";

export interface RepoStats {
  stars: number;
  forks: number;
}

export async function fetchRepoStats(signal?: AbortSignal): Promise<RepoStats> {
  const res = await fetch(REPO_API, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  });

  if (!res.ok) {
    throw new Error(`GitHub API returned ${res.status}`);
  }

  const data = (await res.json()) as {
    stargazers_count?: number;
    forks_count?: number;
  };

  return {
    stars: data.stargazers_count ?? 0,
    forks: data.forks_count ?? 0,
  };
}

export function detectHostOS(): HostOS {
  if (typeof navigator === "undefined") return "unknown";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "unknown";
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export async function fetchLatestRelease(signal?: AbortSignal): Promise<LatestReleaseInfo> {
  const res = await fetch(LATEST_RELEASE_API, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  });

  if (!res.ok) {
    throw new Error(`GitHub API returned ${res.status}`);
  }

  const data = (await res.json()) as {
    tag_name?: string;
    html_url?: string;
    assets?: ReleaseAsset[];
  };

  const assets = data.assets ?? [];
  const windowsInstaller =
    assets.find((a) => a.name.toLowerCase().endsWith(".exe") && !a.name.includes("blockmap")) ??
    null;
  const linuxAppImage =
    assets.find((a) => a.name.toLowerCase().endsWith(".appimage")) ?? null;
  const linuxDeb =
    assets.find((a) => a.name.toLowerCase().endsWith(".deb")) ?? null;

  return {
    version: data.tag_name ?? "Latest",
    releaseUrl: data.html_url ?? RELEASES_PAGE_URL,
    windowsInstaller,
    linuxAppImage,
    linuxDeb,
  };
}
