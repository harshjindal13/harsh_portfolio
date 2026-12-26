import ExternalLink from "@/components/ExternalLink";
import { experiences } from "@/config/portfolio";

// Badge text shown when a company has no logo
function initials(company) {
  const words = company.replace(/[–-]/g, " ").split(/\s+/).filter(Boolean);
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return company.slice(0, 3);
}

export default function Experience() {
  return (
    <section id="experience" className="section reveal">
      <h2 className="sectionTitle">Experience</h2>
      <div className="expList">
        {experiences.map((exp) => (
          <div key={`${exp.company}-${exp.role}`} className="expItem">
            <div className="expBadge">
              {exp.logo ? (
                <img src={exp.logo} alt={`${exp.company} logo`} />
              ) : (
                initials(exp.company)
              )}
            </div>
            <div className="expBody">
              <div className="expHeader">
                <div>
                  <div className="expCompany">{exp.company}</div>
                  <div className="expRole">{exp.role}</div>
                </div>
                {exp.duration && (
                  <div className="expDuration">{exp.duration}</div>
                )}
              </div>
              {exp.type && <div className="expType">{exp.type}</div>}
              {exp.tech && <div className="expTech">{exp.tech}</div>}
              <ul className="expPoints">
                {/* Points may contain HTML, such as links */}
                {exp.points.map((point) => (
                  <li key={point} dangerouslySetInnerHTML={{ __html: point }} />
                ))}
              </ul>
              {(exp.proofLink || exp.githubLink) && (
                <div className="expLinks">
                  {exp.proofLink && (
                    <ExternalLink
                      href={exp.proofLink}
                    >
                      <i className="fas fa-external-link-alt"></i>{" "}
                      {exp.githubLink ? "Live" : "View"}
                    </ExternalLink>
                  )}
                  {exp.githubLink && (
                    <ExternalLink
                      href={exp.githubLink}
                    >
                      <i className="fab fa-github"></i> GitHub
                    </ExternalLink>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
