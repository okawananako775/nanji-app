export type AppLanguage = "ja" | "en";

const STORAGE_KEY = "nanji_v2";

export function detectBrowserLanguage(): AppLanguage {
  if (typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("ja")) {
    return "ja";
  }
  return "en";
}

export function readStoredLanguage(): AppLanguage | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { settings?: { language?: string } };
    if (parsed.settings?.language === "ja") return "ja";
    if (parsed.settings?.language === "en") return "en";
  } catch {
    /* ignore */
  }
  return null;
}

export function getPreferredLanguage(): AppLanguage {
  return readStoredLanguage() ?? detectBrowserLanguage();
}

export function isJapanesePath(pathname = typeof window !== "undefined" ? window.location.pathname : "/"): boolean {
  return pathname === "/ja" || pathname === "/ja/" || pathname.startsWith("/ja/");
}

export function getHomePath(language: AppLanguage): "/" | "/ja" {
  return language === "ja" ? "/ja" : "/";
}

export function getInitialLanguage(): AppLanguage {
  if (typeof window !== "undefined" && isJapanesePath()) return "ja";
  return getPreferredLanguage();
}

export function syncLanguageUrlBeforeRender(): boolean {
  if (typeof window === "undefined") return false;

  const { pathname, search, hash } = window.location;

  if (pathname === "/ja/") {
    window.location.replace(`/ja${search}${hash}`);
    return true;
  }

  if (pathname === "/" && getPreferredLanguage() === "ja") {
    window.location.replace(`/ja${search}${hash}`);
    return true;
  }

  return false;
}
