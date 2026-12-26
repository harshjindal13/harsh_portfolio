import { projects } from "@/config/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section reveal">
      <h2 className="sectionTitle">Projects</h2>
      <div className="projectList">
        {projects.map((project, i) => (
          <article key={i} className="projectItem">
            <h3 className="projectTitle">{project.title}</h3>
            <p className="projectDesc">{project.description}</p>
            <div className="projectFooter">
              <div className="projectTech">
                {project.tech.map((t, j) => (
                  <span key={j}>{t}</span>
                ))}
              </div>
              <div className="projectLinks">
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live site`}
                    title="Live site"
                  >
                    <i aria-hidden="true" className="fas fa-external-link-alt"></i>
                  </a>
                )}
                {project.githubLink && (
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} source on GitHub`}
                    title="GitHub"
                  >
                    <i aria-hidden="true" className="fab fa-github"></i>
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
