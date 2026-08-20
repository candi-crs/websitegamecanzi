import { useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* penyimpanan penuh / private mode — abaikan */
    }
  }, [key, value]);

  return [value, setValue] as const;
}

export type LegalPageId = "tentang" | "privasi" | "syarat" | "disclaimer" | "kontak";

export type Route =
  | { name: "home" }
  | { name: "game"; slug: string }
  | { name: "cat"; cat: string }
  | { name: "favs" }
  | { name: "blog" }
  | { name: "post"; slug: string }
  | { name: "page"; page: LegalPageId };

const LEGAL: LegalPageId[] = ["tentang", "privasi", "syarat", "disclaimer", "kontak"];

export function parseHash(): Route {
  const h = window.location.hash.replace(/^#\/?/, "");
  const [a, b] = h.split("/");
  if (a === "game" && b) return { name: "game", slug: b };
  if (a === "kategori" && b) return { name: "cat", cat: b };
  if (a === "favorit") return { name: "favs" };
  if (a === "blog" && b) return { name: "post", slug: b };
  if (a === "blog") return { name: "blog" };
  if (LEGAL.includes(a as LegalPageId)) return { name: "page", page: a as LegalPageId };
  return { name: "home" };
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(parseHash);

  useEffect(() => {
    const onChange = () => setRoute(parseHash());
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}
