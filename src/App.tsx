import { useEffect, useState } from "react";
import { AppProvider, useReveal } from "./lib";
import { BackToTop, Footer, Header } from "./Layout";
import { About, Contact, Education, Experience, Hero, Resume, Skills } from "./Sections";
import { ProjectDetail, ProjectsSection } from "./Projects";

type Route = { page: "home"; scroll?: string } | { page: "project"; id: string };

function parse(hash: string): Route {
  const detail = hash.match(/^#\/p\/([\w-]+)/);
  if (detail) return { page: "project", id: detail[1] };
  const section = hash.match(/^#\/([\w-]+)$/);
  return { page: "home", scroll: section ? section[1] : undefined };
}

function Shell() {
  const [route, setRoute] = useState<Route>(() => parse(location.hash));
  useEffect(() => {
    const onHash = () => setRoute(parse(location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (route.page === "project") {
      window.scrollTo({ top: 0 });
    } else if (route.scroll) {
      requestAnimationFrame(() => document.getElementById(route.scroll!)?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  }, [route]);
  useReveal();

  return (
    <>
      <Header onHome={route.page === "home"} />
      {route.page === "home" ? (
        <main id="main" tabIndex={-1}>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <ProjectsSection />
          <Education />
          <Resume />
          <Contact />
        </main>
      ) : (
        <ProjectDetail id={route.id} />
      )}
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
