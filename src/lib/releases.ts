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
}

/**
 * Store listings. Fill these in once Rein is published; until then the
 * download section shows the store cards as "Coming soon".
 * - microsoftStoreId: the Store product ID (12 characters, e.g. "9NXXXXXXXXXX")
 * - flathubAppId: the Flatpak app ID (reverse-DNS, e.g. "org.aossie.Rein")
 */
export const STORE_IDS = {
  microsoftStoreId: "",
  flathubAppId: "",
};

export const MICROSOFT_STORE_URL = STORE_IDS.microsoftStoreId
  ? `https://apps.microsoft.com/detail/${STORE_IDS.microsoftStoreId}`
  : null;
export const FLATHUB_URL = STORE_IDS.flathubAppId
  ? `https://flathub.org/apps/${STORE_IDS.flathubAppId}`
  : null;
export const WINGET_COMMAND = STORE_IDS.microsoftStoreId
  ? `winget install ${STORE_IDS.microsoftStoreId} --source msstore`
  : null;
export const FLATPAK_COMMAND = STORE_IDS.flathubAppId
  ? `flatpak install flathub ${STORE_IDS.flathubAppId}`
  : null;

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
    assets.find((a) => a.name.toLowerCase().endsWith(".exe")) ??
    null;
  // Rein's electron-builder config ships an NSIS .exe for Windows and an .AppImage for Linux.
  const linuxAppImage =
    assets.find((a) => a.name.toLowerCase().endsWith(".appimage")) ?? null;

  return {
    version: data.tag_name ?? "Latest",
    releaseUrl: data.html_url ?? RELEASES_PAGE_URL,
    windowsInstaller,
    linuxAppImage,
  };
}

