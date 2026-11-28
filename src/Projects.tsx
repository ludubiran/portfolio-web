import { useMemo, useState } from "react";
import { Icon } from "./icons";
import { Lightbox, Section } from "./Layout";
import { asset, useApp, useText } from "./lib";
import { projectCategories, projects, type Img, type Project } from "./data";

function Cover({ project, className = "" }: { project: Project; className?: string }) {
  const { t, tr } = useApp();
  if (!project.cover) {
    return (
      <div className={`cover placeholder ${className}`} role="img" aria-label={t.projects.placeholder}>
        <Icon name="image" size={36} />
        <span>{t.projects.placeholder}</span>
      </div>
    );
  }
  return <img className={`cover ${className}`} src={asset(project.coverSmall || project.cover)} alt={tr(project.title)} loading="lazy" decoding="async" />;
}

export function StatusBadge({ status }: { status: Project["status"] }) {
  const { t } = useApp();
  return <span className={`badge b-${status}`}>{t.status[status]}</span>;
}

export function ProjectsSection() {
  const { t, tr } = useApp();
  const txt = useText();
  const [filter, setFilter] = useState("all");
  const categories = projectCategories; // todas las categorías configuradas; las vacías muestran un aviso
  const list = projects.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <Section id="projects" title={t.projects.title} subtitle={t.projects.subtitle}>
      <div className="filters" role="group" aria-label={t.ui.filters}>
        {categories.map((c) => (
          <button key={c.id} className={filter === c.id ? "chip-btn is-on" : "chip-btn"} aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {tr(c.label)}
          </button>
        ))}
      </div>
      <div className="project-grid" aria-live="polite">
        {list.map((p) => (
          <article key={p.id} className={`card project-card${p.featured ? " is-featured" : ""}`} data-reveal>
            <a className="project-media" href={`#/p/${p.id}`} aria-label={`${t.projects.open}: ${tr(p.title)}`} tabIndex={-1}>
              <Cover project={p} />
              {p.featured && <span className="ribbon">★ DubQIA</span>}
            </a>
            <div className="project-body">
              <div className="project-meta">
                <StatusBadge status={p.status} />
                {p.categories.filter((c) => c !== "all").slice(0, 3).map((c) => (
                  <span key={c} className="muted small">{tr(projectCategories.find((x) => x.id === c)?.label)}</span>
                ))}
              </div>
              <h3><a href={`#/p/${p.id}`}>{tr(p.title)}</a></h3>
              <p className="muted">{tr(p.summary)}</p>
              <ul className="chips">{p.tech.slice(0, 6).map((x) => <li key={x}>{txt(x)}</li>)}</ul>
              <a className="btn btn-sm" href={`#/p/${p.id}`}>{t.projects.open} <Icon name="arrow" size={16} /></a>
            </div>
          </article>
        ))}
        {list.length === 0 && <p className="muted">{t.projects.noResults}</p>}
      </div>
    </Section>
  );
}

function Gallery({ images, label }: { images: Img[]; label: string }) {
  const { t, tr } = useApp();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="gallery">
        {images.map((img, i) => (
          <li key={img.src}>
            <button className="thumb" onClick={() => setOpen(i)} aria-label={`${t.ui.enlarge}: ${tr(img.caption) || label}`}>
              <img src={asset(img.small || img.src)} alt={tr(img.caption) || label} loading="lazy" decoding="async" />
              <span className="thumb-zoom" aria-hidden="true"><Icon name="zoom" size={18} /></span>
            </button>
            {img.caption && <p className="caption">{tr(img.caption)}</p>}
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox images={images} index={open} onIndex={setOpen} onClose={() => setOpen(null)} label={label} />}
    </>
  );
}

function ListBlock({ title, items, icon }: { title: string; items: string[]; icon: string }) {
  if (!items.length) return null;
  return (
    <div className="list-block">
      <h4><Icon name={icon} size={16} /> {title}</h4>
      <ul className="bullets">{items.map((x, i) => <li key={i}>{x}</li>)}</ul>
    </div>
  );
}

export function ProjectDetail({ id }: { id: string }) {
  const { t, tr, trList } = useApp();
  const txt = useText();
  const project = projects.find((p) => p.id === id);
  const allImages = useMemo(() => (project?.dashboards ? project.dashboards.flatMap((d) => d.images) : []), [project]);
  const [lightbox, setLightbox] = useState<number | null>(null);

  if (!project) {
    return (
      <main id="main" tabIndex={-1} className="container detail">
        <a className="back" href="#/"><Icon name="back" size={18} /> {t.projects.back}</a>
        <h1>{t.projects.notFound}</h1>
      </main>
    );
  }
  const links = project.links.filter((l) => l.url);
  return (
    <main id="main" tabIndex={-1} className="detail">
      <div className="container">
        <a className="back" href="#/projects"><Icon name="back" size={18} /> {t.projects.back}</a>
        <header className="detail-head">
          <div className="project-meta"><StatusBadge status={project.status} />{project.categories.map((c) => <span key={c} className="muted small">{tr(projectCategories.find((x) => x.id === c)?.label)}</span>)}</div>
          <h1>{tr(project.title)}</h1>
          <p className="lead">{tr(project.summary)}</p>
          <p className="muted">{tr(project.description)}</p>
          <ul className="chips" aria-label={t.projects.technologies}>{project.tech.map((x) => <li key={x}>{txt(x)}</li>)}</ul>
          {links.length > 0 && (
            <div className="hero-actions">
              {links.map((l) => <a key={l.url} className="btn btn-primary" href={l.url} target="_blank" rel="noopener noreferrer"><Icon name="globe" size={18} /> {tr(l.label)}</a>)}
            </div>
          )}
        </header>

        {project.privacyNote && <p className="notice"><strong>{t.projects.privacy}:</strong> {tr(project.privacyNote)}</p>}

        {project.dashboards?.map((d, di) => {
          const offset = project.dashboards!.slice(0, di).reduce((n, x) => n + x.images.length, 0);
          return (
            <section key={d.id} className="dash-block" aria-labelledby={`d-${d.id}`}>
              <h2 id={`d-${d.id}`}><span className="num">{String(di + 1).padStart(2, "0")}</span> {tr(d.name)}</h2>
              <ul className="gallery gallery-wide">
                {d.images.map((img, i) => (
                  <li key={img.src}>
                    <button className="thumb" onClick={() => setLightbox(offset + i)} aria-label={`${t.ui.enlarge}: ${tr(img.caption)}`}>
                      <img src={asset(img.small || img.src)} alt={tr(img.caption)} loading="lazy" decoding="async" />
                      <span className="thumb-zoom" aria-hidden="true"><Icon name="zoom" size={18} /></span>
                    </button>
                    <p className="caption">{tr(img.caption)}</p>
                  </li>
                ))}
              </ul>
              <div className="dash-info">
                <div className="list-block"><h4><Icon name="target" size={16} /> {t.projects.problem}</h4><p>{tr(d.problem)}</p></div>
                <ListBlock title={t.projects.indicators} items={trList(d.indicators)} icon="chart" />
                <ListBlock title={t.projects.features} items={trList(d.features)} icon="check" />
              </div>
              <ul className="chips">{d.tech.map((x) => <li key={x}>{txt(x)}</li>)}</ul>
            </section>
          );
        })}
        {lightbox !== null && <Lightbox images={allImages} index={lightbox} onIndex={setLightbox} onClose={() => setLightbox(null)} label={tr(project.title)} />}

        {project.gallery.length > 0 && (
          <section className="dash-block" aria-labelledby="gal-title">
            <h2 id="gal-title">{t.projects.gallery} <span className="muted small">· {project.gallery.length} {t.projects.images}</span></h2>
            <Gallery images={project.gallery} label={tr(project.title)} />
          </section>
        )}
        {project.gallery.length === 0 && !project.dashboards && project.placeholderNote && (
          <div className="placeholder-gallery"><Icon name="image" size={32} /><p>{tr(project.placeholderNote)}</p></div>
        )}

        {(project.implemented || project.planned) && (
          <div className="status-lists">
            {project.implemented && <ListBlock title={t.projects.implemented} items={trList(project.implemented)} icon="check" />}
            {project.planned && <ListBlock title={t.projects.planned} items={trList(project.planned)} icon="clock" />}
          </div>
        )}
      </div>
    </main>
  );
}
