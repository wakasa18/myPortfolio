import { extraProjects, pharmacyProject } from "@/app/lib/portfolio-profile";

/** Real screenshots of the live system. Renders nothing until screenshots are listed in portfolio-profile.ts. */
export function RealScreens() {
  if (pharmacyProject.screenshots.length === 0) return null;
  return <section className="work-real-screens" aria-label="Screenshots of the live Pharxmaco system">
    <h4>From the live system</h4>
    <div className="work-real-grid">
      {pharmacyProject.screenshots.map(shot => <figure key={shot.src}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" />
        <figcaption>{shot.caption}</figcaption>
      </figure>)}
    </div>
  </section>;
}

/** Extra projects. Renders nothing until projects are listed in portfolio-profile.ts. */
export function MoreProjects() {
  if (extraProjects.length === 0) return null;
  return <section className="more-projects" aria-labelledby="more-projects-title">
    <h3 id="more-projects-title">More projects</h3>
    <div className="more-projects-grid">
      {extraProjects.map(project => <article key={project.name} className="more-project-card">
        <h4>{project.name}</h4>
        <p>{project.summary}</p>
        <p className="more-project-stack">{project.technologies.join(" / ")}</p>
        <div className="more-project-links">
          {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer">Live site<span className="sr-only"> for {project.name} (opens in a new tab)</span></a>}
          {project.repoHref && <a href={project.repoHref} target="_blank" rel="noopener noreferrer">Code<span className="sr-only"> for {project.name} (opens in a new tab)</span></a>}
        </div>
      </article>)}
    </div>
  </section>;
}
