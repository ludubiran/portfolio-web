import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import ui from "./content/ui.json";
import themeSettings from "./content/themeSettings.json";

export type Lang = "es" | "pt" | "en";
export type L = Record<Lang, string>;
export type LList = Record<Lang, string[]>;
export const LANGS: { id: Lang; flag: string; short: string; name: string }[] = [
  { id: "es", flag: "🇪🇸", short: "ES", name: "Español" },
  { id: "pt", flag: "🇧🇷", short: "PT", name: "Português" },
  { id: "en", flag: "🇬🇧", short: "EN", name: "English" },
];

type Dict = (typeof ui)["es"];
const dictionaries = ui as unknown as Record<Lang, Dict>;

/** URL de un archivo de public/ respetando la base de GitHub Pages. */
export const asset = (path: string) => (path ? `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}` : "");

const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* modo privado: la preferencia no se guarda */
  }
};

interface Ctx {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
  tr: (value: L | undefined) => string;
  trList: (value: LList | undefined) => string[];
  theme: string;
  setTheme: (id: string) => void;
  accent: string;
  setAccent: (id: string) => void;
}
const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = read("pf-lang");
    return saved === "es" || saved === "pt" || saved === "en" ? saved : (themeSettings.defaultLanguage as Lang);
  });
  const [theme, setThemeState] = useState<string>(() => read("pf-theme") ?? themeSettings.defaultTheme);
  const [accent, setAccentState] = useState<string>(() => read("pf-accent") ?? themeSettings.defaultAccent);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.title = dictionaries[lang].meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", dictionaries[lang].meta.description);
  }, [lang]);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const light = theme === "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#FFFFFF" : theme === "blue-dark" ? "#0B1220" : "#0D1117");
  }, [theme]);
  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
  }, [accent]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    write("pf-lang", next);
  }, []);
  const setTheme = useCallback((id: string) => {
    setThemeState(id);
    write("pf-theme", id);
  }, []);
  const setAccent = useCallback((id: string) => {
    setAccentState(id);
    write("pf-accent", id);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: dictionaries[lang],
      tr: (v) => (v ? v[lang] || v.es || "" : ""),
      trList: (v) => (v ? v[lang] || v.es || [] : []),
      theme,
      setTheme,
      accent,
      setAccent,
    }),
    [lang, theme, accent, setLang, setTheme, setAccent],
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("AppProvider ausente");
  return ctx;
}

/** Texto que puede ser un string fijo (nombres de tecnologías) o un objeto con 3 idiomas. */
export function useText() {
  const { tr } = useApp();
  return (value: string | L) => (typeof value === "string" ? value : tr(value));
}

/** Aplica el aviso de la sección activa mientras se hace scroll. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!elements.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

/** Animación de entrada discreta; respeta prefers-reduced-motion (se resuelve en CSS). */
export function useReveal() {
  useEffect(() => {
    const pending = () => document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)");
    if (!("IntersectionObserver" in window)) {
      pending().forEach((el) => el.classList.add("is-in"));
      return;
    }
    const seen = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.05 },
    );
    const scan = () =>
      pending().forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          observer.observe(el);
        }
      });
    scan();
    // Elementos creados después (filtros, cambio de idioma o de ruta) también se observan.
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });
    // Red de seguridad: nada se queda invisible si el observador no responde.
    const fallback = window.setTimeout(() => pending().forEach((el) => el.classList.add("is-in")), 4000);
    return () => {
      observer.disconnect();
      mutations.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
}
