import { useCallback } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie, getRequestHeader, setCookie } from "@tanstack/react-start/server";

export type Lang = "es" | "en";

export const LANGS: Lang[] = ["es", "en"];
export const DEFAULT_LANG: Lang = "en";

/** Cookie (read on the server, so SSR renders the right language) + localStorage mirror. */
export const LANG_COOKIE = "ld-lang";
const ONE_YEAR = 60 * 60 * 24 * 365;

export function isLang(value: unknown): value is Lang {
  return value === "es" || value === "en";
}

/** Picks the first of the visitor's preferred languages that the site supports. */
export function langFromPreferences(preferences: readonly string[]): Lang {
  for (const pref of preferences) {
    const base = pref.trim().toLowerCase().split(/[-_;]/)[0];
    if (isLang(base)) return base;
  }
  return DEFAULT_LANG;
}

/** Parses an Accept-Language header such as "es-MX,es;q=0.9,en;q=0.8". */
export function langFromAcceptLanguage(header: string | undefined): Lang {
  if (!header) return DEFAULT_LANG;
  const prefs = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { tag: tag ?? "", q: q ? Number(q.trim().slice(2)) || 0 : 1 };
    })
    .filter((p) => p.tag && p.q > 0)
    .sort((a, b) => b.q - a.q)
    .map((p) => p.tag);
  return langFromPreferences(prefs);
}

function readClientCookie(): Lang | undefined {
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${LANG_COOKIE}=([^;]+)`));
  const value = match?.[1];
  return isLang(value) ? value : undefined;
}

/**
 * Language for the current request/page: the saved choice if there is one,
 * otherwise the browser's preferred language (Accept-Language on the server,
 * navigator.languages on the client).
 */
export const getInitialLang = createIsomorphicFn()
  .server((): Lang => {
    const saved = getCookie(LANG_COOKIE);
    if (isLang(saved)) return saved;
    const detected = langFromAcceptLanguage(getRequestHeader("accept-language"));
    // Remember the detected language so the client hydrates with the same one.
    setCookie(LANG_COOKIE, detected, { path: "/", maxAge: ONE_YEAR, sameSite: "lax" });
    return detected;
  })
  .client((): Lang => {
    const fromCookie = readClientCookie();
    if (fromCookie) return fromCookie;
    try {
      const stored = window.localStorage.getItem(LANG_COOKIE);
      if (isLang(stored)) return stored;
    } catch {
      // localStorage unavailable (private mode, etc.)
    }
    return langFromPreferences(navigator.languages ?? [navigator.language]);
  });

function persistLang(lang: Lang) {
  document.cookie = `${LANG_COOKIE}=${lang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
  try {
    window.localStorage.setItem(LANG_COOKIE, lang);
  } catch {
    // ignore
  }
  document.documentElement.lang = lang;
}

/** Current site language (from the root route context, set by its beforeLoad). */
export function useLang(): Lang {
  const lang = useRouterState({
    select: (s) => (s.matches[0]?.context as { lang?: unknown } | undefined)?.lang,
  });
  return isLang(lang) ? lang : DEFAULT_LANG;
}

/** Returns a setter that saves the choice and re-renders the site in that language. */
export function useSetLang() {
  const router = useRouter();
  return useCallback(
    (lang: Lang) => {
      persistLang(lang);
      // Re-runs the root beforeLoad (which reads the cookie) and every head().
      void router.invalidate();
    },
    [router],
  );
}
