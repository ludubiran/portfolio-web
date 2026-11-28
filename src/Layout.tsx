import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./icons";
import { LANGS, asset, useActiveSection, useApp } from "./lib";
import { profile, themeSettings, type Img } from "./data";

export const SECTIONS = ["home", "about", "experience", "skills", "projects", "education", "resume", "contact"] as const;

export function goToSection(id: string) {
  if (location.hash.startsWith("#/p/")) {
    history.pushState(null, "", `${location.pathname}${location.search}`);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}


/** Banderas dibujadas en SVG (los emojis de bandera no se muestran en Windows). */
function Flag({ id }: { id: string }) {
  const common = { width: 20, height: 14, viewBox: "0 0 20 14", "aria-hidden": true, className: "flag" } as const;
  if (id === "es") return <svg {...common}><rect width="20" height="14" fill="#AA151B" /><rect y="3.5" width="20" height="7" fill="#F1BF00" /></svg>;
  if (id === "pt") return <svg {...common}><rect width="20" height="14" fill="#009C3B" /><path d="M10 2L18 7 10 12 2 7z" fill="#FFDF00" /><circle cx="10" cy="7" r="2.9" fill="#002776" /></svg>;
  return <svg {...common}><rect width="20" height="14" fill="#012169" /><path d="M0 0L20 14M20 0L0 14" stroke="#fff" strokeWidth="2.6" /><path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" strokeWidth="1" /><path d="M10 0V14M0 7H20" stroke="#fff" strokeWidth="4.4" /><path d="M10 0V14M0 7H20" stroke="#C8102E" strokeWidth="2.4" /></svg>;
}

export function Header({ onHome }: { onHome: boolean }) {
  const { t, lang, setLang, theme, setTheme, accent, setAccent, tr } = useApp();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection([...SECTIONS]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    goToSection(id);
  };
  const links = SECTIONS.filter((s) => s !== "home");

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById("main")?.focus(); }}>{t.nav.skip}</a>
      <div className="container header-inner">
        <button className="brand" onClick={() => go("home")} aria-label={`${profile.name} – ${t.nav.home}`}>
          <span className="brand-mark" aria-hidden="true">LM</span>
          <span className="brand-name">{profile.name}</span>
        </button>

        <nav id="main-nav" className={`nav${open ? " is-open" : ""}`} aria-label={t.nav.menu}>
          <ul>
            {links.map((id) => (
              <li key={id}>
                <button className={onHome && active === id ? "nav-link is-active" : "nav-link"} aria-current={onHome && active === id ? "true" : undefined} onClick={() => go(id)}>
                  {t.nav[id]}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-tools">
          <div className="seg" role="group" aria-label={t.ui.language}>
            {LANGS.map((l) => (
              <button key={l.id} className={lang === l.id ? "is-on" : ""} aria-pressed={lang === l.id} onClick={() => setLang(l.id)} title={l.name} lang={l.id}>
                <Flag id={l.id} /> {l.short}
              </button>
            ))}
          </div>
          <div className="dropdown">
            <details>
              <summary aria-label={t.ui.theme} title={t.ui.theme}><Icon name="palette" size={18} /></summary>
              <div className="dropdown-panel" role="group" aria-label={t.ui.theme}>
                <p className="dropdown-title">{t.ui.theme}</p>
                {themeSettings.themes.map((th) => (
                  <label key={th.id} className="radio">
                    <input type="radio" name="theme" checked={theme === th.id} onChange={() => setTheme(th.id)} />
                    <span>{tr(th.label)}</span>
                  </label>
                ))}
                <p className="dropdown-title">{t.ui.accent}</p>
                <div className="swatches">
                  {themeSettings.accents.map((a) => (
                    <button key={a.id} className={accent === a.id ? "swatch is-on" : "swatch"} style={{ background: theme === "light" ? a.light : a.dark }} aria-label={tr(a.label)} aria-pressed={accent === a.id} title={tr(a.label)} onClick={() => setAccent(a.id)} />
                  ))}
                </div>
              </div>
            </details>
          </div>
          <button className="menu-btn" aria-expanded={open} aria-controls="main-nav" aria-label={open ? t.ui.closeMenu : t.ui.openMenu} onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { t, tr } = useApp();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.fullName}. {t.footer.rights}</p>
        <p className="muted">{tr(profile.location)} · {t.footer.demoNote}</p>
        <p className="muted">{t.footer.built}</p>
      </div>
    </footer>
  );
}

export function BackToTop() {
  const { t } = useApp();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button className={`to-top${show ? " is-visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label={t.ui.top} title={t.ui.top} tabIndex={show ? 0 : -1}>
      <Icon name="up" />
    </button>
  );
}

export function Section({ id, title, subtitle, children, alt }: { id: string; title: string; subtitle?: string; children: ReactNode; alt?: boolean }) {
  return (
    <section id={id} className={`section${alt ? " section-alt" : ""}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id={`${id}-title`}>{title}</h2>
          {subtitle && <p className="muted">{subtitle}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

/** Visor ampliado con teclado: Esc cierra, ← → navegan. */
export function Lightbox({ images, index, onClose, onIndex, label }: { images: Img[]; index: number; onClose: () => void; onIndex: (i: number) => void; label: string }) {
  const { t, tr } = useApp();
  const closeRef = useRef<HTMLButtonElement>(null);
  const img = images[index];
  const total = images.length;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && total > 1) onIndex((index + 1) % total);
      if (e.key === "ArrowLeft" && total > 1) onIndex((index - 1 + total) % total);
      if (e.key === "Tab") {
        const focusable = document.querySelectorAll<HTMLElement>(".lightbox button");
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onClose, onIndex]);

  if (!img) return null;
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${t.ui.lightbox}: ${label}`} onClick={onClose}>
      <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-bar">
          <span className="muted">{t.ui.imageOf.replace("{n}", String(index + 1)).replace("{total}", String(total))}</span>
          <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label={t.ui.close}><Icon name="close" /></button>
        </div>
        <div className="lightbox-stage">
          {total > 1 && <button className="icon-btn nav-prev" onClick={() => onIndex((index - 1 + total) % total)} aria-label={t.ui.previous}><Icon name="left" /></button>}
          <img src={asset(img.src)} alt={tr(img.caption) || label} />
          {total > 1 && <button className="icon-btn nav-next" onClick={() => onIndex((index + 1) % total)} aria-label={t.ui.next}><Icon name="right" /></button>}
        </div>
        {img.caption && <p className="lightbox-caption">{tr(img.caption)}</p>}
      </div>
    </div>
  );
}
