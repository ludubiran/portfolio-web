import { Icon } from "./icons";
import { Section, goToSection } from "./Layout";
import { asset, useApp, useText, type Lang } from "./lib";
import { dashboardCount, education, experience, mailSubject, profile, projects, skills, socialLinks } from "./data";

function cvLinks(lang: Lang, t: ReturnType<typeof useApp>["t"]) {
  const names: Record<Lang, string> = { es: "ES", pt: "PT", en: "EN" };
  return (["es", "pt", "en"] as Lang[])
    .filter((l) => profile.cv[l])
    .map((l) => ({ lang: l, href: asset(profile.cv[l] as string), label: `${t.resume.downloadIn} (${names[l]})`, current: l === lang }))
    .sort((a, b) => Number(b.current) - Number(a.current));
}

function HeroVisual() {
  const { tr } = useApp();
  return (
    <div className="hero-visual">
      <a className="dash-card dash-shot" href="#/p/dubqia" aria-label={`${tr(projects.find((p) => p.id === "dubqia")?.title)}`}>
        <img src={asset("images/dubqia/site-inicio-sm.jpg")} alt="" width={720} height={405} loading="eager" decoding="async" />
        <span className="dash-shot-cap">DubQIA · dubqia.com.br</span>
      </a>
      <ul className="facts-card hero-facts" aria-hidden="false">
        {education.items.map((e) => <li key={e.id}><Icon name="grad" size={16} /> <span><strong>{tr(e.title)}</strong><br />{tr(e.institution)} · {tr(e.period)}</span></li>)}
        <li><Icon name="globe" size={16} /> <span>{profile.languages.map((l) => `${tr(l.name)}: ${tr(l.level).toLowerCase()}`).join(" · ")}</span></li>
      </ul>
    </div>
  );
}

export function Hero() {
  const { t, tr, lang } = useApp();
  const links = cvLinks(lang, t);
  const linkedin = socialLinks.find((l) => l.id === "linkedin");
  const visibleProjects = projects.length;
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="pulse" aria-hidden="true" /> {t.hero.available}</p>
          <h1 id="hero-title">{profile.name}</h1>
          <p className="hero-role">{tr(profile.role)}</p>
          <p className="hero-tagline">{tr(profile.tagline)}</p>
          <p className="hero-meta"><Icon name="pin" size={16} /> {tr(profile.location)}</p>
          <p className="hero-summary muted">{tr(profile.heroSummary)}</p>
          <ul className="chips" aria-label="Tech">{profile.mainTech.map((x) => <li key={x}>{x}</li>)}</ul>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => goToSection("projects")}>{t.hero.viewProjects} <Icon name="arrow" size={18} /></button>
            {links[0] && <a className="btn" href={links[0].href} download><Icon name="download" size={18} /> {t.hero.downloadCv}</a>}
            <button className="btn" onClick={() => goToSection("contact")}><Icon name="mail" size={18} /> {t.hero.contact}</button>
            {linkedin && <a className="btn" href={linkedin.url} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" size={18} /> {t.hero.linkedin}</a>}
          </div>
          <dl className="stats">
            <div><dt>{tr(profile.experienceDuration)}</dt><dd>{t.hero.experience}</dd></div>
            {dashboardCount > 0 && <div><dt>{dashboardCount}</dt><dd>{t.hero.dashboardsLabel}</dd></div>}
            <div><dt>{visibleProjects}</dt><dd>{t.hero.projectsLabel}</dd></div>
            <div><dt>{profile.languages.length}</dt><dd>{t.hero.languagesLabel}</dd></div>
          </dl>
        </div>
        <div className="hero-side">
          {profile.photo ? (
            <img className="portrait" src={asset(profile.photo)} alt={tr(profile.photoAlt)} width={320} height={320} />
          ) : (
            <div className="portrait portrait-placeholder" role="img" aria-label={tr(profile.photoAlt)}>LM</div>
          )}
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

export function About() {
  const { t, tr, trList } = useApp();
  return (
    <Section id="about" title={t.about.title} subtitle={t.about.subtitle}>
      <div className="about-grid">
        <div className="prose" data-reveal>{trList(profile.about).map((p, i) => <p key={i}>{p}</p>)}</div>
        <ul className="highlights" data-reveal>
          {profile.aboutHighlights.map((h) => (
            <li key={h.icon}><span className="hl-ico"><Icon name={h.icon} size={20} /></span>{tr(h.label)}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Experience() {
  const { t, tr } = useApp();
  const txt = useText();
  return (
    <Section id="experience" title={t.experience.title} subtitle={t.experience.subtitle} alt>
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.id} className="tl-item" data-reveal>
            <span className="tl-dot" aria-hidden="true" />
            <article className="card">
              <header>
                <p className="tl-period">{tr(e.period)}{e.showDuration && <> · <strong>{tr(profile.experienceDuration)}</strong></>}</p>
                <h3>{tr(e.role)}</h3>
                <p className="tl-company">{e.company} · <span className="muted">{tr(e.location)}</span></p>
              </header>
              <ul className="bullets">{e.bullets.map((b, i) => <li key={i}>{tr(b)}</li>)}</ul>
              <ul className="chips" aria-label={t.projects.technologies}>{e.tech.map((x) => <li key={x}>{txt(x)}</li>)}</ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  const { t, tr } = useApp();
  const txt = useText();
  return (
    <Section id="skills" title={t.skills.title} subtitle={t.skills.subtitle}>
      <div className="skills-grid">
        {skills.map((c) => (
          <article key={c.id} className="card skill-card" data-reveal>
            <h3><span className="hl-ico"><Icon name={c.icon} size={20} /></span>{tr(c.title)}</h3>
            <ul className="skill-list">
              {c.items.map((s, i) => (
                <li key={i} className={`skill s-${s.status}`}>
                  <span className="skill-dot" aria-hidden="true" />
                  <span>{txt(s.name)}</span>
                  <span className="sr-only"> ({t.skills[s.status]})</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <ul className="legend" aria-label={t.skills.legend}>
        <li className="s-professional"><span className="skill-dot" aria-hidden="true" /> {t.skills.professional}</li>
        <li className="s-ownProject"><span className="skill-dot" aria-hidden="true" /> {t.skills.ownProject}</li>
        <li className="s-learning"><span className="skill-dot" aria-hidden="true" /> {t.skills.learning}</li>
      </ul>
    </Section>
  );
}

export function Education() {
  const { t, tr } = useApp();
  return (
    <Section id="education" title={t.education.title} subtitle={t.education.subtitle} alt>
      <ol className="timeline">
        {education.items.map((e) => (
          <li key={e.id} className="tl-item" data-reveal>
            <span className={`tl-dot${e.status === "inProgress" ? " is-live" : ""}`} aria-hidden="true" />
            <article className="card">
              <p className="tl-period">{tr(e.period)} <span className={`badge b-${e.status}`}>{t.status[e.status]}</span></p>
              <h3>{tr(e.title)}</h3>
              <p className="tl-company">{tr(e.institution)}</p>
              <p className="muted">{tr(e.description)}</p>
            </article>
          </li>
        ))}
      </ol>
      {education.future.length > 0 && (
        <div className="future" data-reveal>
          <h3>{t.education.future}</h3>
          <ul>{education.future.map((f) => <li key={f.id}><span className="badge b-planned">{t.status.planned}</span> {tr(f.title)} · {tr(f.institution)} · {tr(f.period)}</li>)}</ul>
        </div>
      )}
    </Section>
  );
}

export function Resume() {
  const { t, tr, trList, lang } = useApp();
  const txt = useText();
  const links = cvLinks(lang, t);
  return (
    <Section id="resume" title={t.resume.title} subtitle={t.resume.subtitle}>
      <div className="resume-grid" data-reveal>
        <article className="card">
          <h3>{t.resume.summary}</h3>
          <p className="muted">{trList(profile.about)[0]}</p>
          <p><strong>{tr(profile.experienceDuration)}</strong> · {experience[0]?.company}</p>
          <h3>{t.resume.skills}</h3>
          <ul className="chips">{skills.flatMap((c) => c.items.filter((s) => s.status === "professional").slice(0, 3)).map((s, i) => <li key={i}>{txt(s.name)}</li>)}</ul>
        </article>
        <article className="card">
          <h3>{t.resume.education}</h3>
          <ul className="bullets">{education.items.map((e) => <li key={e.id}>{tr(e.title)} — {tr(e.institution)} ({tr(e.period)})</li>)}</ul>
          <h3>{t.resume.languages}</h3>
          <ul className="bullets">{profile.languages.map((l, i) => <li key={i}>{tr(l.name)}: {tr(l.level)}</li>)}</ul>
          <div className="cv-actions">
            {links.length === 0 && <p className="notice">{t.resume.unavailable}</p>}
            {links.map((l, i) => <a key={l.lang} className={i === 0 ? "btn btn-primary" : "btn"} href={l.href} download><Icon name="download" size={18} /> {i === 0 && links.length === 1 ? t.resume.download : l.label}</a>)}
          </div>
        </article>
      </div>
    </Section>
  );
}

export function Contact() {
  const { t, tr } = useApp();
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(tr(mailSubject))}`;
  return (
    <Section id="contact" title={t.contact.title} subtitle={t.contact.subtitle} alt>
      <div className="contact-grid" data-reveal>
        <div className="card contact-main">
          <p className="muted">{t.contact.note}</p>
          <a className="btn btn-primary btn-lg" href={mailto}><Icon name="mail" size={20} /> {t.contact.writeMe}</a>
          <p className="hero-meta"><Icon name="pin" size={16} /> {t.contact.location}: {tr(profile.location)}</p>
        </div>
        <ul className="links">
          {socialLinks.map((l) => (
            <li key={l.id}>
              <a className="link-card" href={l.url} {...(l.url.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                <span className="hl-ico"><Icon name={l.icon} size={20} /></span>
                <span><strong>{tr(l.label)}</strong><small>{l.display || l.url}</small></span>
                <Icon name="arrow" size={16} className="link-arrow" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
