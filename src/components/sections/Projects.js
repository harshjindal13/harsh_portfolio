import ExternalLink from "@/components/ExternalLink";
import { projects } from "@/config/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section reveal">
      <h2 className="sectionTitle">Projects</h2>
      <div className="projectList">
        {projects.map((project) => (
          <article key={project.title} className="projectItem">
            <h3 className="projectTitle">{project.title}</h3>
            <p className="projectDesc">{project.description}</p>
            <div className="projectFooter">
              <div className="projectTech">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <div className="projectLinks">
                {project.liveLink && (
                  <ExternalLink
                    href={project.liveLink}
                    aria-label={`${project.title} live site`}
                    title="Live site"
                  >
                    <i aria-hidden="true" className="fas fa-external-link-alt"></i>
                  </ExternalLink>
                )}
                {project.githubLink && (
                  <ExternalLink
                    href={project.githubLink}
                    aria-label={`${project.title} source on GitHub`}
                    title="GitHub"
                  >
                    <i aria-hidden="true" className="fab fa-github"></i>
                  </ExternalLink>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
